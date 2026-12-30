import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIST = path.join(ROOT, 'dist');
const SHARED_ESBUILD = 'D:/ST-Workspace/.test-deps/dmk-test/node_modules/esbuild/lib/main.js';

const ENTRIES = [
  { card: 'manfan', entry: path.join(ROOT, 'cards', 'manfan', 'apps', 'shell', 'index.js') },
  { card: 'cyberwuxia', entry: path.join(ROOT, 'cards', 'cyberwuxia', 'index.js') },
];

async function loadEsbuild() {
  try {
    return await import('esbuild');
  } catch (e) {
    if (fs.existsSync(SHARED_ESBUILD)) {
      return await import(pathToFileURL(SHARED_ESBUILD).href);
    }
    throw new Error('未找到 esbuild，请先运行 npm install 或在 .test-deps/dmk-test 安装 esbuild');
  }
}

const esbuild = await loadEsbuild();
fs.mkdirSync(DIST, { recursive: true });

const manifestPath = path.join(DIST, 'manifest.json');
let prevManifest = null;
try { prevManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch (e) {}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const version = String(pkg.version || '').trim();
if (!version) throw new Error('package.json 缺少 version 字段');

const artifacts = {};
let changed = false;

for (const item of ENTRIES) {
  const outfile = path.join(DIST, `${item.card}.bundle.js`);
  await esbuild.build({
    entryPoints: [item.entry],
    outfile,
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2020'],
    charset: 'utf8',
    legalComments: 'none',
  });

  const buf = fs.readFileSync(outfile);
  const code = buf.toString('utf8');
  if (/import\(\s*['"]\.\.?\//.test(code)) {
    throw new Error(`${item.card} 打包产物仍残留相对路径动态 import()，未完全内联`);
  }
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  artifacts[item.card] = {
    file: `dist/${item.card}.bundle.js`,
    bytes: buf.length,
    sha256,
  };
  const prev = prevManifest && prevManifest.artifacts && prevManifest.artifacts[item.card];
  if (!prev || prev.sha256 !== sha256) changed = true;
  console.log(`[st-frontend] built dist/${item.card}.bundle.js (${buf.length} bytes, sha256=${sha256.slice(0, 12)}...)`);
}

const builtAt = (!changed && prevManifest && typeof prevManifest.builtAt === 'number')
  ? prevManifest.builtAt
  : Date.now();

const manifest = {
  schema: 1,
  repo: 'azoth8010/st-frontend',
  version,
  builtAt,
  artifacts,
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
