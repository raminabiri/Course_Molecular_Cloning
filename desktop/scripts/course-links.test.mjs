import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Markdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

const modules = new URL('../../modules/', import.meta.url);
const phases = (await readdir(modules)).filter(name => /^phase-\d+-.+\.md$/.test(name));
const links = [];
for (const name of phases) {
  const file = new URL(name, modules);
  const markdown = await readFile(file, 'utf8');
  for (const [, title, href] of markdown.matchAll(/\[([^\]\n]+)\]\(([^)\s]+)\)/g)) {
    links.push({ name, title, url: new URL(href, file) });
  }
}

it('resolves local phase links relative to the source document', async () => {
  const paths = new Set(links.filter(({ url }) => url.protocol === 'file:')
    .map(({ url }) => fileURLToPath(url)));
  expect(paths.size).toBeGreaterThan(0);
  for (const path of paths) await expect(stat(path), path).resolves.toBeDefined();
});

it('uses a consistent title for each YouTube video across phases', () => {
  const titles = new Map();
  for (const { name, title, url } of links) {
    const host = url.hostname.replace(/^www\./, '');
    const id = host === 'youtu.be' ? url.pathname.slice(1)
      : host === 'youtube.com' && url.pathname === '/watch' ? url.searchParams.get('v') : null;
    if (!id) continue;
    if (titles.has(id)) expect(title, name + ' / ' + id).toBe(titles.get(id));
    titles.set(id, title);
  }
  expect(titles.size).toBeGreaterThan(0);
});

it('links all 168 outline rows to the numbered lesson in the rendered module', async () => {
  const outline = await readFile(new URL('../OUTLINE_CROSSWALK.md', modules), 'utf8');
  const rows = outline.split(/\r?\n/).filter(line => /^\|\s*\d+\s*\|/.test(line));
  expect(rows).toHaveLength(168);
  const headings = new Map();
  for (const row of rows) {
    const link = row.match(/\[([\d.]+)\]\(modules\/([^#)]+)#([^)]+)\)/);
    expect(link, row).toBeTruthy();
    const [, number, file, fragment] = link;
    if (!headings.has(file)) {
      const markdown = await readFile(new URL(file, modules), 'utf8');
      const lessons = new Map();
      renderToStaticMarkup(createElement(Markdown, {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [rehypeSlug],
        components: {
          h2({ id, children }) {
            const label = String(children).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
            const lesson = label.match(/^درس (\d+)٫(\d+)/);
            if (lesson) lessons.set(id, lesson[1] + '.' + lesson[2]);
            return null;
          },
        },
      }, markdown));
      headings.set(file, lessons);
    }
    expect(headings.get(file).get(decodeURIComponent(fragment)), row).toBe(number);
  }
});
