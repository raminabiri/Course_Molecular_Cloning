import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { createRoot, type Root } from 'react-dom/client';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { openUrl } from '@tauri-apps/plugin-opener';
import courseData from './course.generated.json';
import {
  calculateDilutionVolume,
  calculateDnaFemtomoles,
  emptyProgress,
  isProgress,
  loadProgress,
  normalizeSearch,
  rcfToRpm,
  rpmToRcf,
  type Progress,
} from './domain';
import './styles.css';
import 'katex/dist/katex.min.css';

type View = 'home' | 'page' | 'vectors' | 'exam' | 'tools' | 'notes';
type Module = { id: string; phase: number; code: string; title: string; path: string };
type ExamQuestion = { number: number; points: number; prompt: string; answer: string };
type CourseData = {
  title: string;
  modules: Module[];
  protocols: string[];
  pages: Record<string, string>;
  assets: Record<string, string>;
  vectors: Array<Record<string, string>>;
  exam: ExamQuestion[];
};
const course: CourseData = courseData;
type Vector = (typeof course.vectors)[number];
type SearchHit =
  | { kind: 'page'; path: string; title: string }
  | { kind: 'vector'; vector: Vector };

const coursePages = Object.entries(course.pages).map(([path, markdown]) => ({
  path,
  markdown,
  title: markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? path,
}));

function fa(value: number): string {
  return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(value);
}

function moduleTitle(title: string): string {
  return title.replace(/^فاز\s*(?:صفر|[\d۰-۹]+)\s*[—–\-:：]?\s*/, '').trim();
}

function vectorSize(value: string): string {
  const size = value.trim();
  if (!size) return 'ثبت نشده';
  return /^\d+$/.test(size) ? `${size} bp` : size;
}

function resolveLocalPath(currentPath: string, href: string): string {
  const target = href.split(/[?#]/, 1)[0];
  const pieces = target.startsWith('/') ? [] : currentPath.split('/').slice(0, -1);
  for (const piece of target.replace(/^\/+/, '').split('/')) {
    if (!piece || piece === '.') continue;
    if (piece === '..') pieces.pop();
    else pieces.push(piece);
  }
  return pieces.join('/');
}

function downloadFile(name: string, content: BlobPart, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const initial = useMemo(loadProgress, []);
  const [saved, setSaved] = useState<Progress>(initial.progress);
  const [view, setView] = useState<View>('home');
  const [page, setPage] = useState(
    initial.progress.lastPage && course.pages[initial.progress.lastPage]
      ? initial.progress.lastPage
      : 'README.md',
  );
  const [search, setSearch] = useState('');
  const [vectorFilter, setVectorFilter] = useState('');
  const [appError, setAppError] = useState<string | null>(initial.error);
  const [saveError, setSaveError] = useState<string | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.theme = saved.dark ? 'dark' : 'light';
  }, [saved.dark]);

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    try {
      localStorage.setItem('molecular-cloning-course-progress-v1', JSON.stringify(saved));
      setSaveError(null);
    } catch (error) {
      setSaveError(`ذخیرهٔ تغییرها ناموفق بود: ${error instanceof Error ? error.message : String(error)}`);
    }
  }, [saved]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const [zoom, setZoom] = useState(100);
  const reading = useRef<HTMLDivElement>(null);
  const currentMarkdown = course.pages[page] ?? '';
  const lessonList = Array.from(currentMarkdown.matchAll(/^## (.+)$/gm), (match, index) => ({
    index, title: match[1], code: match[1].match(/^درس ([۰-۹]+٫[۰-۹]+)/)?.[1],
  })).filter(item => item.code);
  const completedLessons = new Set(saved.lessons);
  const figure = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState({src: '', caption: ''});
  const currentTitle = currentMarkdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? page;
  const readCount = course.modules.filter(module => saved.read.includes(module.path)).length;
  const overallProgress = course.modules.length ? Math.round(readCount * 100 / course.modules.length) : 0;
  const examMaximum = course.exam.reduce((total, question) => total + question.points, 0);
  const examScore = Object.values(saved.scores).reduce((total, score) => total + score, 0);
  const searchHits = useMemo<SearchHit[]>(() => {
    const query = normalizeSearch(search.trim());
    if (query.length < 2) return [];
    const pageHits = coursePages
      .filter(item => normalizeSearch(`${item.title} ${item.path} ${item.markdown}`).includes(query))
      .slice(0, 7)
      .map(item => ({ kind: 'page' as const, path: item.path, title: item.title }));
    const vectorHits = course.vectors
      .filter(vector => normalizeSearch(Object.values(vector).join(' ')).includes(query))
      .slice(0, 4)
      .map(vector => ({ kind: 'vector' as const, vector }));
    return [...pageHits, ...vectorHits];
  }, [search]);

  function openPage(path: string) {
    if (!course.pages[path]) {
      setAppError(`صفحهٔ «${path}» در محتوای همراه برنامه پیدا نشد.`);
      return;
    }
    setPage(path);
    setView('page');
    setSearch('');
    setAppError(null);
    setSaved(previous => ({ ...previous, lastPage: path }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openExternal(url: string) {
    if (!/^https?:\/\//i.test(url)) return;
    if (!('__TAURI_INTERNALS__' in window)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    void openUrl(url).catch(error => {
      setAppError(`بازکردن پیوند بیرونی ناموفق بود: ${error instanceof Error ? error.message : String(error)}`);
    });
  }

  function downloadAsset(path: string) {
    const content = course.assets[path];
    if (content === undefined) {
      setAppError(`فایل «${path}» در بستهٔ برنامه پیدا نشد.`);
      return;
    }
    const name = path.split('/').pop() ?? 'course-data';
    if (/\.(ab1|png)$/.test(path)) {
      const bytes = Uint8Array.from(atob(content), character => character.charCodeAt(0));
      downloadFile(name, bytes, path.endsWith('.png') ? 'image/png' : 'application/octet-stream');
      return;
    }
    const mimeType = path.endsWith('.csv') ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8';
    downloadFile(name, content, mimeType);
  }

  function handleMarkdownLink(event: MouseEvent<HTMLAnchorElement>, href: string | undefined) {
    if (!href) return;
    if (/^https?:\/\//i.test(href)) {
      event.preventDefault();
      openExternal(href);
      return;
    }
    if (href.startsWith('#')) return;
    event.preventDefault();
    const localPath = resolveLocalPath(page, href);
    if (course.pages[localPath]) {
      const fragment = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
      openPage(localPath);
      if (fragment) window.setTimeout(() => document.getElementById(decodeURIComponent(fragment))?.scrollIntoView(), 80);
    } else if (course.assets[localPath] !== undefined) {
      downloadAsset(localPath);
    } else {
      setAppError(`پیوند محلی «${localPath}» همراه این نسخه نیست.`);
    }
  }

  function markRead(path: string) {
    setSaved(previous => previous.read.includes(path)
      ? previous
      : { ...previous, read: [...previous.read, path] });
  }

  function toggleBookmark(path: string) {
    setSaved(previous => ({
      ...previous,
      bookmarks: previous.bookmarks.includes(path)
        ? previous.bookmarks.filter(item => item !== path)
        : [...previous.bookmarks, path],
    }));
  }

  function updateAnswer(id: string, answer: string) {
    setSaved(previous => ({ ...previous, answers: { ...previous.answers, [id]: answer } }));
  }

  function updateScore(id: string, rawValue: string, maximum: number) {
    if (rawValue === '') {
      setSaved(previous => {
        const scores = { ...previous.scores };
        delete scores[id];
        return { ...previous, scores };
      });
      return;
    }
    const score = Number(rawValue);
    if (!Number.isFinite(score) || score < 0 || score > maximum) {
      setAppError(`نمره باید بین صفر و ${fa(maximum)} باشد.`);
      return;
    }
    setAppError(null);
    setSaved(previous => ({ ...previous, scores: { ...previous.scores, [id]: score } }));
  }

  function toggleAnswer(id: string) {
    setSaved(previous => ({
      ...previous,
      revealed: previous.revealed.includes(id)
        ? previous.revealed.filter(item => item !== id)
        : [...previous.revealed, id],
    }));
  }

  async function restoreBackup(event: FormEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isProgress(parsed)) throw new TypeError('ساختار فایل پشتیبان با این نسخه سازگار نیست.');
      if (!window.confirm('بازیابی، پیشرفت و یادداشت‌های کنونی را جایگزین می‌کند. ادامه می‌دهید؟')) return;
      setSaved(parsed);
      setAppError(null);
    } catch (error) {
      setAppError(`بازیابی فایل پشتیبان ناموفق بود: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      input.value = '';
    }
  }

  const pageComponents = {
    img: ({ src, alt }: { src?: string; alt?: string }) => {
      const path = resolveLocalPath(page, src ?? '');
      const data = course.assets[path];
      if (!data || !/\.(svg|png)$/.test(path)) return <span>{alt}</span>;
      const mime = path.endsWith('.svg') ? 'svg+xml' : 'png';
      const source = 'data:image/' + mime + ';base64,' + data;
      return <button type="button" className="figure-preview" aria-label={'بزرگ‌نمایی ' + alt}
        onClick={() => {
          setPreview({src: source, caption: alt ?? ''});
          figure.current?.showModal();
        }}><img alt={alt ?? ''} src={source} /></button>;
    },
    a: ({ href, children }: { href?: string; children?: ReactNode }) => (
      <a href={href} onClick={event => handleMarkdownLink(event, href)}>{children}</a>
    ),
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => setView('home')} aria-label="صفحهٔ آغاز">
          <span className="brand-mark" aria-hidden="true">DNA</span>
          <span>دورهٔ کلونینگ مولکولی<small>همراه آموزشی آفلاین</small></span>
        </button>
        <div className="search-wrap">
          <span aria-hidden="true">⌕</span>
          <input
            ref={searchInput}
            value={search}
            onChange={event => setSearch(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Escape') setSearch('');
              if (event.key === 'Enter' && searchHits[0]) {
                const hit = searchHits[0];
                if (hit.kind === 'page') openPage(hit.path);
                else {
                  setVectorFilter(search);
                  setView('vectors');
                  setSearch('');
                }
              }
            }}
            placeholder="جست‌وجوی درس، روش یا وکتور…"
            aria-label="جست‌وجو در دوره"
          />
          <kbd>Ctrl K</kbd>
          {search.trim().length >= 2 && (
            <div className="search-results" role="listbox" aria-label="نتیجه‌های جست‌وجو">
              {searchHits.length ? searchHits.map((hit, index) => hit.kind === 'page'
                ? <button type="button" role="option" key={`page-${hit.path}`} onClick={() => openPage(hit.path)}>
                    <span>{hit.title}</span><small>{hit.path}</small>
                  </button>
                : <button type="button" role="option" key={`vector-${index}`} onClick={() => {
                    setVectorFilter(search);
                    setView('vectors');
                    setSearch('');
                  }}>
                    <span>{hit.vector.canonical_name}</span><small>بانک وکتورها · {hit.vector.vector_class}</small>
                  </button>)
                : <p>نتیجه‌ای پیدا نشد.</p>}
            </div>
          )}
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label={saved.dark ? 'پوستهٔ روشن' : 'پوستهٔ تیره'}
          title={saved.dark ? 'پوستهٔ روشن' : 'پوستهٔ تیره'}
          onClick={() => setSaved(previous => ({ ...previous, dark: !previous.dark }))}
        >{saved.dark ? '☼' : '◐'}</button>
      </header>

      <div className="layout">
        <aside className="sidebar" aria-label="راهنمای دوره">
          <button type="button" className={view === 'home' ? 'nav-item selected' : 'nav-item'} onClick={() => setView('home')}>
            <span aria-hidden="true">⌂</span> نمای کلی
          </button>
          <p className="nav-heading">فازهای دوره</p>
          <nav className="phase-list" aria-label="فازهای آموزشی">
            {course.modules.map(module => (
              <button
                type="button"
                key={module.id}
                className={view === 'page' && page === module.path ? 'nav-item selected' : 'nav-item'}
                onClick={() => openPage(module.path)}
              >
                <span className="phase-number">{fa(module.phase)}</span>
                <span className="nav-label">{moduleTitle(module.title)}</span>
                {saved.read.includes(module.path) && <span className="nav-check" aria-label="خوانده شده">✓</span>}
              </button>
            ))}
          </nav>
          <p className="nav-heading">کتابخانه و ابزارها</p>
          <button type="button" className={view === 'vectors' ? 'nav-item selected' : 'nav-item'} onClick={() => setView('vectors')}>
            <span aria-hidden="true">▦</span> بانک وکتورها
          </button>
          <button type="button" className={view === 'exam' ? 'nav-item selected' : 'nav-item'} onClick={() => setView('exam')}>
            <span aria-hidden="true">☷</span> آزمون و خودسنجی
          </button>
          <button type="button" className={view === 'tools' ? 'nav-item selected' : 'nav-item'} onClick={() => setView('tools')}>
            <span aria-hidden="true">∑</span> محاسبه‌گرها
          </button>
          <button type="button" className={view === 'notes' ? 'nav-item selected' : 'nav-item'} onClick={() => setView('notes')}>
            <span aria-hidden="true">▤</span> نشان‌ها و یادداشت‌ها
          </button>
          <p className="nav-heading">منابع دوره</p>
          {[
            ['CURRICULUM.md', 'نقشهٔ درس‌ها'],
            ['GLOSSARY.md', 'واژه‌نامه'],
            ['REFERENCES.md', 'منابع و فیلم‌ها'],
            ['SOFTWARE.md', 'کارگاه نرم‌افزار'],
            ['protocols/README.md', 'دفترچهٔ پروتکل‌ها'],
          ].map(([path, title]) => (
            <button type="button" key={path} className={view === 'page' && page === path ? 'nav-item selected' : 'nav-item'} onClick={() => openPage(path)}>
              <span aria-hidden="true">↗</span> {title}
            </button>
          ))}
          <div className="sidebar-progress">
            <span>پیشرفت مطالعه</span>
            <strong>{fa(overallProgress)}٪</strong>
            <progress value={readCount} max={course.modules.length} aria-label="پیشرفت مطالعه" />
          </div>
        </aside>

        <main>
          {(appError || saveError) && (
            <div className="app-alert" role="alert">
              <span>{appError ?? saveError}</span>
              <button type="button" onClick={() => { setAppError(null); setSaveError(null); }} aria-label="بستن پیام">×</button>
            </div>
          )}

          {view === 'home' && (
            <Home
              readCount={readCount}
              overallProgress={overallProgress}
              readPages={saved.read}
              lastPage={saved.lastPage}
              onOpenPage={openPage}
              onOpenView={setView}
            />
          )}

          {view === 'page' && (
            <article className="card lesson">
              <div className="breadcrumbs">
                <button type="button" onClick={() => setView('home')}>نمای کلی</button>
                <span aria-hidden="true">/</span>
                <span>{currentTitle}</span>
              </div>
              <div className="lesson-tools">
                <span className="eyebrow">{page}</span>
                <div className="actions">
                  <button type="button" className="outline" onClick={() => markRead(page)}>
                    {saved.read.includes(page) ? 'مطالعه ثبت شد ✓' : 'ثبت مطالعه'}
                  </button>
                  <button
                    type="button"
                    className="outline"
                    aria-pressed={saved.bookmarks.includes(page)}
                    onClick={() => toggleBookmark(page)}
                  >{saved.bookmarks.includes(page) ? 'نشان‌دار شد ★' : 'نشان‌گذاری ☆'}</button>
                </div>
              </div>
              <div className="reader-bar">
                <select key={page} aria-label="پرش به بخش" defaultValue="" onChange={event => {
                  const value = event.target.value;
                  if (value) reading.current?.querySelectorAll('h2')[Number(value)]?.scrollIntoView();
                  event.target.value = '';
                }}>
                  <option value="">پرش به بخش…</option>
                  {Array.from(currentMarkdown.matchAll(/^## (.+)$/gm), (match, index) =>
                    <option key={index} value={index}>{match[1]}</option>)}
                </select>
                <button className="outline" aria-label="کوچک‌تر" disabled={zoom <= 80} onClick={() => setZoom(zoom - 10)}>−</button>
                <button className="outline" aria-label="اندازهٔ اصلی" onClick={() => setZoom(100)}>{fa(zoom)}٪</button>
                <button className="outline" aria-label="بزرگ‌تر" disabled={zoom >= 160} onClick={() => setZoom(zoom + 10)}>+</button>
              </div>
              {lessonList.length > 0 && <details className="lesson-list" key={page}>
                <summary>فهرست و پیگیری درس‌ها · {fa(lessonList.filter(item => completedLessons.has(item.code!)).length)} از {fa(lessonList.length)}</summary>
                {lessonList.map(({code, title, index}) => <div key={code}>
                  <input type="checkbox" checked={completedLessons.has(code!)}
                    aria-label={'ثبت مطالعهٔ ' + title}
                    onChange={() => setSaved(previous => {
                      const next = new Set(previous.lessons);
                      if (next.has(code!)) next.delete(code!);
                      else next.add(code!);
                      return {...previous, lessons: [...next]};
                    })} />
                  <button type="button" onClick={() => reading.current?.querySelectorAll('h2')[index]?.scrollIntoView()}>{title}</button>
                </div>)}
              </details>}
              <dialog ref={figure} aria-label="نمای بزرگ شکل" className="figure-dialog" onClose={() => setPreview({src: '', caption: ''})}>
                <button className="outline" type="button" onClick={() => figure.current?.close()}>بستن</button>
                {preview.src && <img src={preview.src} alt={preview.caption} />}
                <p>{preview.caption}</p>
              </dialog>
              <div className="reading" ref={reading} style={{fontSize: zoom + '%'}}>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkMath]}
                  rehypePlugins={[rehypeSlug, rehypeKatex]}
                  components={pageComponents}
                >{currentMarkdown}</ReactMarkdown>
              </div>
              <section className="note-editor">
                <label htmlFor="page-note">یادداشت این صفحه</label>
                <textarea
                  id="page-note"
                  value={saved.notes[page] ?? ''}
                  onChange={event => setSaved(previous => ({
                    ...previous,
                    notes: { ...previous.notes, [page]: event.target.value },
                  }))}
                  placeholder="یادداشت شخصی روی همین دستگاه ذخیره می‌شود."
                />
              </section>
              <div className="page-nav">
                <button type="button" className="outline" onClick={() => setView('home')}>بازگشت به نمای کلی</button>
                <small>پیوندهای بیرونی تنها هنگام اتصال به اینترنت باز می‌شوند.</small>
              </div>
            </article>
          )}

          {view === 'vectors' && (
            <VectorCatalog
              filter={vectorFilter}
              setFilter={setVectorFilter}
              onOpenExternal={openExternal}
            />
          )}

          {view === 'exam' && (
            <section className="section-content">
              <div className="section-heading">
                <div><p className="eyebrow">خودسنجی</p><h1>آزمون پایانی مفهومی</h1></div>
                <div className="score-pill">نمرهٔ ثبت‌شده: {fa(examScore)} از {fa(examMaximum)}</div>
              </div>
              <p className="muted">پاسخ خود را بنویسید، سپس پاسخ راهنما را ببینید و نمره را خودتان ثبت کنید. نرم‌افزار پاسخ‌ها را خودکار ارزیابی نمی‌کند.</p>
              <button type="button" className="secondary" onClick={() => openPage('ASSESSMENT.md')}>
                مسئله‌های پروژهٔ پایانی و معیار نمره‌دهی
              </button>
              <div className="exam-list">
                {course.exam.map((question: ExamQuestion) => {
                  const key = `exam-${question.number}`;
                  const revealed = saved.revealed.includes(key);
                  return (
                    <article className="card exam-question" key={key}>
                      <div className="question-title">
                        <h2>پرسش {fa(question.number)}</h2>
                        <span>{fa(question.points)} نمره</span>
                      </div>
                      <div className="reading"><ReactMarkdown remarkPlugins={[remarkGfm]}>{question.prompt}</ReactMarkdown></div>
                      <label htmlFor={`${key}-answer`}>پاسخ من</label>
                      <textarea
                        id={`${key}-answer`}
                        value={saved.answers[key] ?? ''}
                        onChange={event => updateAnswer(key, event.target.value)}
                        placeholder="پاسخ خود را اینجا ثبت کنید."
                      />
                      <div className="actions">
                        <button type="button" className="outline" aria-expanded={revealed} onClick={() => toggleAnswer(key)}>
                          {revealed ? 'پنهان‌کردن پاسخ راهنما' : 'نمایش پاسخ راهنما'}
                        </button>
                        <label className="score-input" htmlFor={`${key}-score`}>
                          نمرهٔ خودسنجی
                          <input
                            id={`${key}-score`}
                            type="number"
                            min="0"
                            max={question.points}
                            step="0.5"
                            value={saved.scores[key] ?? ''}
                            onChange={event => updateScore(key, event.target.value, question.points)}
                          />
                        </label>
                      </div>
                      {revealed && (
                        <div className="answer reading">
                          <strong>پاسخ راهنما</strong>
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{question.answer}</ReactMarkdown>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {view === 'tools' && <Calculators />}

          {view === 'notes' && (
            <Notes
              saved={saved}
              setSaved={setSaved}
              onOpenPage={openPage}
              onRestore={restoreBackup}
              onReset={() => {
                if (window.confirm('همهٔ یادداشت‌ها، نشان‌ها و پیشرفت این دستگاه پاک شود؟')) {
                  setSaved({ ...emptyProgress });
                  setAppError(null);
                }
              }}
            />
          )}
        </main>
      </div>
      <footer className="app-footer">
        محتوای آموزشی آفلاین است؛ منابع بیرونی به اینترنت نیاز دارند. محاسبه‌گرها جای SOP مصوب یا بازبینی مسئول آزمایشگاه را نمی‌گیرند.
      </footer>
    </div>
  );
}

function Home({
  readCount,
  overallProgress,
  readPages,
  lastPage,
  onOpenPage,
  onOpenView,
}: {
  readCount: number;
  overallProgress: number;
  readPages: string[];
  lastPage: string;
  onOpenPage: (path: string) => void;
  onOpenView: (view: View) => void;
}) {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="eyebrow">راهنمای یادگیری مستقل</p>
          <h1>از طراحی سازه تا تأیید کلون</h1>
          <p>درس‌ها، پروتکل‌های مرجع، بانک وکتورها و ابزارهای خودسنجی در یک برنامهٔ دسکتاپ آفلاین.</p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => onOpenPage(lastPage || 'FOUNDATIONS.md')}>
              {lastPage ? 'ادامهٔ مطالعه' : 'شروع از فاز صفر'}
            </button>
            <button type="button" className="secondary" onClick={() => onOpenView('exam')}>رفتن به آزمون</button>
          </div>
        </div>
        <div className="hero-mark" aria-hidden="true"><span>DNA</span><i>01 · 14</i></div>
      </section>

      <section className="stats">
        <div className="card stat"><span>فازهای مطالعه‌شده</span><strong>{fa(readCount)}<small> از {fa(course.modules.length)}</small></strong></div>
        <div className="card stat"><span>پیشرفت دوره</span><strong>{fa(overallProgress)}<small>٪</small></strong><progress value={overallProgress} max="100" /></div>
        <div className="card stat"><span>رکوردهای بانک وکتور</span><strong>{fa(course.vectors.length)}</strong><small>داده‌های گزینش‌شدهٔ آموزشی</small></div>
      </section>

      <section className="modules">
        <div className="section-heading"><h2>مسیر یادگیری</h2><span className="muted">{fa(course.modules.length)} فاز</span></div>
        <div className="module-grid">
          {course.modules.map(module => {
            const done = readPages.includes(module.path);
            return (
              <button type="button" className="card module-card" key={module.id} onClick={() => onOpenPage(module.path)}>
                <span className="module-index">فاز {fa(module.phase)}</span>
                <strong>{moduleTitle(module.title)}</strong>
                <small>{done ? 'مطالعه‌شده' : 'بازکردن درس'} <span aria-hidden="true">←</span></small>
              </button>
            );
          })}
        </div>
      </section>

      <section className="quick-links">
        <button type="button" className="card quick-card" onClick={() => onOpenView('vectors')}>
          <strong>بانک وکتورها</strong><span>جست‌وجو و مقایسهٔ فیلدهای ثبت‌شده</span>
        </button>
        <button type="button" className="card quick-card" onClick={() => onOpenPage('protocols/README.md')}>
          <strong>دفترچهٔ پروتکل‌ها</strong><span>دسترسی به پروتکل‌ها و محاسبات مرجع</span>
        </button>
        <button type="button" className="card quick-card" onClick={() => onOpenPage('GLOSSARY.md')}>
          <strong>واژه‌نامه</strong><span>جست‌وجوی اصطلاحات فارسی و انگلیسی</span>
        </button>
        <button type="button" className="card quick-card" onClick={() => onOpenView('tools')}>
          <strong>محاسبه‌گرها</strong><span>رقیق‌سازی، مقدار مولی DNA و RCF/RPM</span>
        </button>
      </section>

      <section className="notice">
        این برنامه ابزار مطالعه و مرور است. داده‌های بانک وکتور کامل نیستند؛ ویژگی‌های گزارش‌نشده را از روی نام وکتور حدس نزنید. دستورالعمل جاری سازنده و SOP مصوب آزمایشگاه بر محتوای آموزشی اولویت دارند.
      </section>
    </div>
  );
}

function VectorCatalog({
  filter,
  setFilter,
  onOpenExternal,
}: {
  filter: string;
  setFilter: (value: string) => void;
  onOpenExternal: (url: string) => void;
}) {
  const classes = Array.from(new Set(course.vectors.map(vector => vector.vector_class).filter(Boolean))).sort();
  const [selectedClass, setSelectedClass] = useState('');
  const query = normalizeSearch(filter.trim());
  const rows = course.vectors.filter(vector => {
    const matchesText = !query || normalizeSearch(Object.values(vector).join(' ')).includes(query);
    return matchesText && (!selectedClass || vector.vector_class === selectedClass);
  });
  return (
    <section className="section-content">
      <div className="section-heading">
        <div><p className="eyebrow">کتابخانهٔ محلی</p><h1>بانک وکتورها</h1></div>
        <span className="score-pill">{fa(rows.length)} از {fa(course.vectors.length)} رکورد</span>
      </div>
      <p className="muted">داده‌ها به همان صورتی نمایش داده می‌شوند که در CSV دوره ثبت شده‌اند. خانهٔ خالی یا «تأیید نشده» به معنای دادهٔ نامعلوم است، نه ویژگی منفی.</p>
      <div className="catalog-controls">
        <label>جست‌وجو در نام، کاربرد و ویژگی‌ها
          <input value={filter} onChange={event => setFilter(event.target.value)} placeholder="نام، میزبان، نشانگر…" />
        </label>
        <label>خانوادهٔ وکتور
          <select value={selectedClass} onChange={event => setSelectedClass(event.target.value)}>
            <option value="">همهٔ خانواده‌ها</option>
            {classes.map(vectorClass => <option key={vectorClass} value={vectorClass}>{vectorClass}</option>)}
          </select>
        </label>
      </div>
      <div className="table-scroll card">
        <table className="vector-table">
          <thead><tr>
            <th>نام وکتور</th><th>رده</th><th>کاربرد ثبت‌شده</th><th>میزبان</th><th>نشانگر باکتری</th><th>اندازه</th><th>منبع نقشه</th><th>جزئیات</th>
          </tr></thead>
          <tbody>
            {rows.map((vector, index) => (
              <tr key={vector.record_id || `${vector.canonical_name}-${index}`}>
                <td><strong>{vector.canonical_name || 'بدون نام'}</strong><small>{vector.catalog_id}</small></td>
                <td dir="ltr">{vector.vector_class || '—'}</td>
                <td>{vector.primary_application || 'ثبت نشده'}</td>
                <td>{[vector.propagation_host, vector.target_host].filter(Boolean).join(' → ') || 'ثبت نشده'}</td>
                <td>{vector.bacterial_marker || 'ثبت نشده'}</td>
                <td dir="ltr">{vectorSize(vector.size_bp)}</td>
                <td>{vector.map_url
                  ? <button type="button" className="text-button" onClick={() => onOpenExternal(vector.map_url)}>بازکردن منبع ↗</button>
                  : 'ثبت نشده'}</td>
                <td className="vector-details"><details><summary>جزئیات</summary><dl>
                  {[
                    ['مبدأ همانندسازی', vector.origin_of_replication],
                    ['تعداد نسخه', vector.copy_number],
                    ['نشانگر میزبان هدف', vector.target_marker],
                    ['پروموتر یا تنظیم‌گر', vector.promoter_or_regulator],
                    ['تگ یا گزارشگر', vector.tags_or_reporters],
                    ['ویژگی کلونینگ', vector.cloning_features],
                    ['وضعیت backbone', vector.backbone_status],
                    ['یادداشت', vector.notes],
                  ].map(([label, value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl></details></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={8} className="empty-row">رکوردی با این فیلتر پیدا نشد.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="catalog-footnote">برای تصمیم پژوهشی، نقشه، توالی، مقالهٔ اولیه و شرایط دسترسی را در منبع اصلی بازبینی کنید. فهرست کنونی گزینش‌شده است و بانک جامع همهٔ وکتورها نیست.</p>
    </section>
  );
}

function Calculators() {
  const [stock, setStock] = useState('100');
  const [target, setTarget] = useState('10');
  const [finalVolume, setFinalVolume] = useState('500');
  const [dilutionResult, setDilutionResult] = useState<number | null>(null);
  const [dilutionError, setDilutionError] = useState('');
  const [mass, setMass] = useState('10');
  const [length, setLength] = useState('1000');
  const [molarResult, setMolarResult] = useState<number | null>(null);
  const [molarError, setMolarError] = useState('');
  const [rpm, setRpm] = useState('10000');
  const [radius, setRadius] = useState('10');
  const [rcfResult, setRcfResult] = useState<number | null>(null);
  const [rcfError, setRcfError] = useState('');
  const [rcfInput, setRcfInput] = useState('11180');
  const [rpmResult, setRpmResult] = useState<number | null>(null);

  function calculateDilution(event: FormEvent) {
    event.preventDefault();
    try {
      setDilutionResult(calculateDilutionVolume(Number(stock), Number(target), Number(finalVolume)));
      setDilutionError('');
    } catch (error) {
      setDilutionResult(null);
      setDilutionError(error instanceof Error ? error.message : String(error));
    }
  }

  function calculateMoles(event: FormEvent) {
    event.preventDefault();
    try {
      setMolarResult(calculateDnaFemtomoles(Number(mass), Number(length)));
      setMolarError('');
    } catch (error) {
      setMolarResult(null);
      setMolarError(error instanceof Error ? error.message : String(error));
    }
  }

  function calculateCentrifuge(event: FormEvent) {
    event.preventDefault();
    try {
      setRcfResult(rpmToRcf(Number(rpm), Number(radius)));
      setRpmResult(rcfToRpm(Number(rcfInput), Number(radius)));
      setRcfError('');
    } catch (error) {
      setRcfResult(null);
      setRpmResult(null);
      setRcfError(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <section className="section-content">
      <div className="section-heading"><div><p className="eyebrow">ابزارهای آموزشی</p><h1>محاسبه‌گرها</h1></div></div>
      <p className="muted">واحدها را پیش از محاسبه هم‌خوان کنید. خروجی برای کنترل محاسبات آموزشی است و جای برگهٔ سازنده، SOP یا بازبینی دوم را نمی‌گیرد.</p>
      <div className="calculator-grid">
        <form className="card calculator" onSubmit={calculateDilution}>
          <h2>رقیق‌سازی C₁V₁ = C₂V₂</h2>
          <label>غلظت محلول مادر (µM)<input type="number" min="0" step="any" value={stock} onChange={event => setStock(event.target.value)} required /></label>
          <label>غلظت نهایی (µM)<input type="number" min="0" step="any" value={target} onChange={event => setTarget(event.target.value)} required /></label>
          <label>حجم نهایی (µL)<input type="number" min="0" step="any" value={finalVolume} onChange={event => setFinalVolume(event.target.value)} required /></label>
          <button className="primary" type="submit">محاسبه</button>
          {dilutionResult !== null && <p className="result">حجم محلول مادر: <strong>{fa(dilutionResult)} µL</strong></p>}
          {dilutionError && <p className="field-error" role="alert">{dilutionError}</p>}
          <small>غلظت‌ها و حجم‌ها باید به‌ترتیب واحد یکسان داشته باشند.</small>
        </form>

        <form className="card calculator" onSubmit={calculateMoles}>
          <h2>جرم DNA به مقدار مولی</h2>
          <label>جرم DNA دو‌رشته‌ای (ng)<input type="number" min="0" step="any" value={mass} onChange={event => setMass(event.target.value)} required /></label>
          <label>طول قطعه (bp)<input type="number" min="0" step="any" value={length} onChange={event => setLength(event.target.value)} required /></label>
          <button className="primary" type="submit">محاسبه</button>
          {molarResult !== null && <p className="result">مقدار تقریبی: <strong>{fa(molarResult)} fmol</strong></p>}
          {molarError && <p className="field-error" role="alert">{molarError}</p>}
          <small>با میانگین تقریبی ۶۶۰ دالتون به‌ازای هر جفت‌باز محاسبه می‌شود.</small>
        </form>

        <form className="card calculator" onSubmit={calculateCentrifuge}>
          <h2>تبدیل RCF و RPM</h2>
          <label>سرعت (RPM)<input type="number" min="0" step="any" value={rpm} onChange={event => setRpm(event.target.value)} required /></label>
          <label>شعاع مؤثر روتور (cm)<input type="number" min="0" step="any" value={radius} onChange={event => setRadius(event.target.value)} required /></label>
          <label>RCF برای تبدیل معکوس (×g)<input type="number" min="0" step="any" value={rcfInput} onChange={event => setRcfInput(event.target.value)} required /></label>
          <button className="primary" type="submit">محاسبهٔ هر دو</button>
          {rcfResult !== null && <p className="result">سرعت واردشده: <strong>{fa(rcfResult)} ×g</strong><br />سرعت متناظر: <strong>{fa(rpmResult ?? 0)} RPM</strong></p>}
          {rcfError && <p className="field-error" role="alert">{rcfError}</p>}
          <small>فرمول RCF = 1.118×10⁻⁵ × r(cm) × RPM² است. شعاع بر اساس تعریف سازندهٔ روتور تعیین شود.</small>
        </form>
      </div>
      <aside className="notice">این ابزارها اطلاعاتی دربارهٔ شرایط مناسب یک پروتکل خاص تعیین نمی‌کنند. مقدار نهایی را با منبع معتبر و دستگاه خود تطبیق دهید.</aside>
    </section>
  );
}

function Notes({
  saved,
  setSaved,
  onOpenPage,
  onRestore,
  onReset,
}: {
  saved: Progress;
  setSaved: Dispatch<SetStateAction<Progress>>;
  onOpenPage: (path: string) => void;
  onRestore: (event: FormEvent<HTMLInputElement>) => void;
  onReset: () => void;
}) {
  const notePaths = Object.keys(saved.notes).filter(path => saved.notes[path].trim());
  const paths = [...new Set([...saved.bookmarks, ...notePaths])];

  function exportBackup() {
    downloadFile(
      'molecular-cloning-course-progress.json',
      JSON.stringify(saved, null, 2),
      'application/json;charset=utf-8',
    );
  }

  return (
    <section className="section-content">
      <div className="section-heading"><div><p className="eyebrow">ذخیرهٔ محلی</p><h1>نشان‌ها و یادداشت‌ها</h1></div></div>
      <p className="muted">پیشرفت و یادداشت‌ها فقط در این برنامه و روی همین دستگاه نگه‌داری می‌شوند.</p>
      <div className="actions backup-actions">
        <button type="button" className="primary" onClick={exportBackup}>دریافت پشتیبان JSON</button>
        <label className="file-button">بازیابی پشتیبان
          <input type="file" accept="application/json,.json" onChange={event => void onRestore(event)} />
        </label>
        <button type="button" className="outline danger" onClick={onReset}>پاک‌کردن پیشرفت این دستگاه</button>
      </div>
      <div className="card saved-list">
        <h2>صفحه‌های نشان‌دار یا یادداشت‌دار</h2>
        {paths.length ? paths.map(path => (
          <article className="saved-row" key={path}>
            <button type="button" className="text-button" onClick={() => onOpenPage(path)}>
              {course.pages[path]?.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? path}
            </button>
            <div className="saved-row-actions">
              {saved.bookmarks.includes(path) && <span className="tag">نشان‌دار</span>}
              {saved.notes[path]?.trim() && <span className="tag">یادداشت</span>}
              <button type="button" className="text-button" onClick={() => setSaved(previous => ({
                ...previous,
                bookmarks: previous.bookmarks.filter(item => item !== path),
                notes: { ...previous.notes, [path]: '' },
              }))}>حذف</button>
            </div>
            {saved.notes[path]?.trim() && <p>{saved.notes[path]}</p>}
          </article>
        )) : <p className="empty-state">هنوز نشان یا یادداشتی ثبت نشده است.</p>}
      </div>
      <p className="notice">فایل پشتیبان می‌تواند یادداشت‌های شخصی شما را دربر داشته باشد؛ آن را در مخزن عمومی یا دستگاه مشترک قرار ندهید.</p>
    </section>
  );
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('The application root element is missing.');

function isReactRoot(value: unknown): value is Root {
  return typeof value === 'object' && value !== null &&
    'render' in value && typeof value.render === 'function';
}

const retainedRoot: unknown = import.meta.hot?.data.root;
const root = isReactRoot(retainedRoot) ? retainedRoot : createRoot(rootElement);
root.render(<App />);
if (import.meta.hot) {
  import.meta.hot.dispose(data => {
    data.root = root;
  });
}
