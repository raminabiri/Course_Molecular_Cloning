import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// A single classic script also runs from file:// without a local HTTP server.
const bundle = await build({
  configFile: false,
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: 10000000,
    rollupOptions: {
      input: 'src/main.tsx',
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
});
const files = bundle.output;
const script = files.find(item => item.type === 'chunk').code;
const css = files.find(item => item.fileName.endsWith('.css')).source;
if (files.length !== 2) throw new Error('Unexpected external assets in offline build');
const template = await readFile('index.html', 'utf8');
const html = template.replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(/<script type="module".*?<\/script>/, () =>
    '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>');
await mkdir('portable', { recursive: true });
await writeFile('portable/Molecular-Cloning.html', html);
