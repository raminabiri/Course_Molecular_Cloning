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
