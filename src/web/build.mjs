import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '..', '..', 'ui');
const outFile = path.join(outDir, 'studio.html');

// Resolve dependencies from local node_modules or optional SHIORI_NODE_MODULES env path
const searchPaths = [
  path.join(__dirname, 'node_modules'),
  ...(process.env.SHIORI_NODE_MODULES
    ? process.env.SHIORI_NODE_MODULES.split(path.delimiter).filter(Boolean)
    : []),
].filter((p) => fs.existsSync(p));

const require = createRequire(import.meta.url);
const esbuildPath = require.resolve('esbuild', { paths: searchPaths });
const esbuild = await import(`file://${esbuildPath.replace(/\\/g, '/')}`);

const jsResult = await esbuild.build({
  entryPoints: [path.join(__dirname, 'app.ts')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2022'],
  nodePaths: searchPaths,
  write: false,
});

const cssRaw = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
const cssResult = await esbuild.transform(cssRaw, {
  loader: 'css',
  minify: true,
});

const template = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const jsCode = jsResult.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
const cssCode = cssResult.code.replace(/<\/style>/gi, '<\\/style>');

const html = template
  .replace('/*__INLINE_CSS__*/', () => cssCode)
  .replace('/*__INLINE_JS__*/', () => jsCode);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');
const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Built ${outFile} (${kb} KiB)`);
