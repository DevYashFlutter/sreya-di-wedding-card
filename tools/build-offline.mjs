/**
 * Offline fallback build (no Vite needed).
 *
 * The normal way to build is `npm run build` (Vite). This script produces an
 * equivalent static `dist/` using only esbuild, for machines where npm packages
 * cannot be downloaded. Usage:
 *
 *   ESBUILD=/path/to/esbuild NODE_PATH=/path/to/node_modules node tools/build-offline.mjs
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const esbuild = require(process.env.ESBUILD ?? 'esbuild');
const nodePaths = (process.env.NODE_PATH ?? '').split(':').filter(Boolean);
const out = join(root, process.env.OUT_DIR ?? 'dist');

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });

const env = {};
for (const [k, v] of Object.entries(process.env)) if (k.startsWith('VITE_')) env[k] = v;

await esbuild.build({
  entryPoints: [join(root, 'src/main.tsx')],
  bundle: true,
  outdir: join(out, 'assets'),
  entryNames: 'invitation',
  format: 'esm',
  target: 'es2019',
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  nodePaths,
  loader: { '.woff': 'file', '.woff2': 'file', '.png': 'file', '.jpg': 'file', '.webp': 'file', '.svg': 'file' },
  assetNames: '[name]-[hash]',
  define: {
    'process.env.NODE_ENV': '"production"',
    'import.meta.env': JSON.stringify({ ...env, MODE: 'production', PROD: true, DEV: false }),
  },
  logLevel: 'info',
});

cpSync(join(root, 'public'), out, { recursive: true });

const html = readFileSync(join(root, 'index.html'), 'utf8')
  .replace('<script type="module" src="/src/main.tsx"></script>', '<script type="module" src="./assets/invitation.js"></script>')
  .replace('</head>', '    <link rel="stylesheet" href="./assets/invitation.css" />\n  </head>');
writeFileSync(join(out, 'index.html'), html);
console.log(`Built → ${out}`);
