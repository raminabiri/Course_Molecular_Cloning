import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const desktopDir = resolve(scriptDir, '..');
const courseDir = resolve(desktopDir, '..');
const generatedPath = resolve(desktopDir, 'src/course.generated.json');
const contentDirs = ['modules', 'protocols', 'vectors', 'exercises'];

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const absolute = resolve(directory, entry.name);
    if (entry.isDirectory()) paths.push(...await collectFiles(absolute));
    else if (entry.isFile()) paths.push(absolute);
  }
  return paths;
}

function repoPath(path) {
  return relative(courseDir, path).split(sep).join('/');
}

function firstHeading(markdown, fallback) {
  return markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? fallback;
}

function numberedItems(section, answerSection = false) {
  const items = [];
  let current = null;
  for (const rawLine of section.split(/\r?\n/)) {
    const line = rawLine.replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
      .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
    const match = line.match(/^(\d+)\.\s+(.*)$/);
    if (match) {
      if (current) items.push(current);
      current = { number: Number(match[1]), text: match[2].trim() };
    } else if (current && line.trim()) {
      current.text += ` ${line.trim()}`;
    }
  }
  if (current) items.push(current);
  if (answerSection) return items.map(item => ({ ...item, answer: item.text }));
  return items.map(item => {
    const match = item.text.match(/^\*\*\((\d+)\s+نمره\)\*\*\s*(.*)$/);
    if (!match) throw new Error(`امتیاز پرسش ${item.number} در ASSESSMENT.md خوانده نشد.`);
    return { number: item.number, points: Number(match[1]), prompt: match[2] };
  });
}

function parseExam(markdown) {
  const questionsStart = markdown.indexOf('## پرسش‌ها');
  const answersStart = markdown.indexOf('## پاسخ‌نامه تشریحی');
  if (questionsStart < 0 || answersStart <= questionsStart) {
    throw new Error('بخش‌های پرسش‌ها و پاسخ‌نامه در ASSESSMENT.md پیدا نشد.');
  }
  const questions = numberedItems(markdown.slice(questionsStart, answersStart));
  const answerBody = markdown.slice(answersStart + '## پاسخ‌نامه تشریحی'.length);
  const nextSection = answerBody.search(/^## /m);
  const answers = numberedItems(nextSection < 0 ? answerBody : answerBody.slice(0, nextSection), true);
  if (!questions.length || questions.length !== answers.length) {
    throw new Error('تعداد پرسش‌ها و پاسخ‌های ASSESSMENT.md برابر نیست.');
  }
  const answerByNumber = new Map(answers.map(item => [item.number, item.answer]));
  const exam = questions.map(question => {
    const answer = answerByNumber.get(question.number);
    if (!answer) throw new Error(`پاسخ پرسش ${question.number} پیدا نشد.`);
    return { ...question, answer };
  });
  if (exam.some((item, index) => item.number !== index + 1)) {
    throw new Error('شمارهٔ پرسش‌های آزمون باید پیوسته باشد.');
  }
  return exam;
}

const rootFiles = (await readdir(courseDir, { withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
  .map(entry => resolve(courseDir, entry.name));
const allContentFiles = [
  ...rootFiles,
  ...(await Promise.all(contentDirs.map(directory => collectFiles(resolve(courseDir, directory))))).flat(),
].sort((a, b) => repoPath(a).localeCompare(repoPath(b)));

const pages = {};
const assets = {};
for (const path of allContentFiles) {
  const relativePath = repoPath(path);
  if (relativePath.endsWith('.md')) pages[relativePath] = await readFile(path, 'utf8');
  else if (/\.(csv|fasta|gb|tsv|txt|py)$/.test(relativePath)) {
    assets[relativePath] = await readFile(path, 'utf8');
  } else if (/\.(ab1|png|svg)$/.test(relativePath)) {
    assets[relativePath] = await readFile(path, 'base64');
  }
}

// The repository preview is redundant inside the application.
pages['README.md'] = pages['README.md'].replace(/<img src="desktop\/overview\.png"[^>]*>/, '');

const modulePaths = [
  { path: 'FOUNDATIONS.md', phase: 0 },
  ...Object.keys(pages)
    .filter(path => /^modules\/phase-\d+-.+\.md$/.test(path))
    .map(path => ({ path, phase: Number(path.match(/phase-(\d+)-/)?.[1]) }))
    .sort((a, b) => a.phase - b.phase),
];
const modules = modulePaths.map(({ path, phase }) => {
  const title = firstHeading(pages[path], path);
  return {
    id: `phase-${String(phase).padStart(2, '0')}`,
    phase,
    code: String(phase).padStart(2, '0'),
    title,
    path,
  };
});

const vectorCsv = assets['vectors/vector_catalog.csv'];
if (!vectorCsv) throw new Error('vectors/vector_catalog.csv پیدا نشد.');
const vectors = parse(vectorCsv, {
  bom: true,
  columns: true,
  skip_empty_lines: true,
  trim: true,
});
if (!vectors.length) throw new Error('بانک وکتورها خالی است.');

const assessment = pages['ASSESSMENT.md'];
if (!assessment) throw new Error('ASSESSMENT.md پیدا نشد.');

const generated = {
  title: 'دورهٔ کلونینگ مولکولی',
  modules,
  protocols: Object.keys(pages).filter(path => path.startsWith('protocols/')),
  pages,
  assets,
  vectors,
  exam: parseExam(assessment),
};
await writeFile(generatedPath, `${JSON.stringify(generated)}\n`, 'utf8');
console.log(`آماده‌سازی محتوا: ${modules.length} فاز، ${Object.keys(pages).length} صفحه، ${vectors.length} وکتور.`);
