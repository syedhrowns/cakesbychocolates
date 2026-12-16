import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild-wasm';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function build() {
  await fs.rm(distDir, { recursive: true, force: true });
  await fs.mkdir(distDir, { recursive: true });

  // 1. Copy public assets (images)
  const publicDir = path.join(rootDir, 'public');
  await copyDir(publicDir, distDir);

  // 2. Compile Tailwind CSS (+ bundle Leaflet CSS cleanly before custom overrides)
  const leafletCssPath = path.join(rootDir, 'node_modules', 'leaflet', 'dist', 'leaflet.css');
  const leafletCss = await fs.readFile(leafletCssPath, 'utf8');
  const cssPath = path.join(rootDir, 'src', 'index.css');
  const rawCss = await fs.readFile(cssPath, 'utf8');
  const cssResult = await postcss([
    tailwindcss(path.join(rootDir, 'tailwind.config.cjs')),
    autoprefixer(),
  ]).process(rawCss, {
    from: cssPath,
    to: path.join(distDir, 'styles.css'),
  });
  await fs.writeFile(
    path.join(distDir, 'styles.css'),
    `${leafletCss}\n${cssResult.css}`,
    'utf8'
  );

  // 3. Bundle TypeScript + React via pure-WASM esbuild
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
    bundle: true,
    minify: true,
    sourcemap: false,
    format: 'esm',
    target: ['es2020'],
    jsx: 'automatic',
    outfile: path.join(distDir, 'app.js'),
    loader: { '.css': 'empty' },
    define: {
      'process.env.NODE_ENV': '"production"',
    },
  });

  // 4. Write production index.html
  const htmlRaw = await fs.readFile(path.join(rootDir, 'index.html'), 'utf8');
  const prodHtml = htmlRaw
    .replace(
      '</head>',
      '    <link rel="stylesheet" href="/styles.css" />\n  </head>'
    )
    .replace(
      '<script type="module" src="/src/main.tsx"></script>',
      '<script type="module" src="/app.js"></script>'
    );
  await fs.writeFile(path.join(distDir, 'index.html'), prodHtml, 'utf8');

  console.log('Build complete: dist/styles.css, dist/app.js, dist/index.html');
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
