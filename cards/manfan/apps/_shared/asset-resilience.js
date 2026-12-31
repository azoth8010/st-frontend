// ============================================================
// 迷宫饭 · 远端分发、本地优先与离线资源弹性模块
//
// 提供四项能力：
//   1. 图片多级候选链：本地 /user/files/manfan/ 优先 → 主图床 → st-assets 备线 → 额外备用
//   2. IndexedDB 图片离线缓存（dmk-asset-cache-v1 / images，上限 200 张，失败静默）
//   3. 远端更新检查与一键离线缓存（st-assets 清单 SHA-256 增量同步，零主图床额度消耗）
//   4. 共享设置页 UI 块（版本信息、检查更新、一键离线缓存、本地包开关+探测、缓存开关、清缓存）
//
// 约束：零 innerHTML 拼动态值；跨 iframe/离线/隐私模式一律 try/catch 静默降级。
// ============================================================

import { 图床, 取图地址 } from '../../map-config.js';

export const LOCAL_PREFIX = '/user/files/manfan/';
export const LOCAL_KEY = 'dmk:localPack';
export const IMG_CACHE_KEY = 'dmk:imgCache';
export const AUTO_UPDATE_KEY = 'dmk:autoUpdate';
export const IDB_NAME = 'dmk-asset-cache-v1';
export const IDB_VER = 1;
export const MAX_IMG_CACHE = 200;
export const MAX_IMG_BYTES = 45 * 1024 * 1024;
export const ASSETS_REPO = 'azoth8010/st-assets';
export const ASSETS_FILES_REL = 'cards/manfan/files/';
export const ASSETS_MANIFEST_REL = 'cards/manfan/manifest.json';

const ASSETS_FALLBACK_HOSTS = [
  'https://testingcf.jsdelivr.net/gh/',
  'https://gcore.jsdelivr.net/gh/',
  'https://cdn.jsdelivr.net/gh/',
  'https://fastly.jsdelivr.net/gh/',
];

const MANIFEST_HOSTS = [
  { prefix: 'https://testingcf.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://gcore.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://cdn.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://fastly.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://raw.githubusercontent.com/', raw: true },
];

const 组件清单 = [
  { repo: 'azoth8010/st-frontend', label: '前端外壳' },
  { repo: 'azoth8010/jinshouzhi', label: '金手指' },
  { repo: 'azoth8010/st-setup', label: '建档向导' },
];

const 会话Blob缓存 = new Map();
let dbPromise = null;

function 取宿主(win) {
  if (win) return win;
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return typeof window !== 'undefined' ? window : globalThis;
}

function 读存储(win, key, fallback = '') {
  try {
    const w = 取宿主(win);
    const v = w && w.localStorage ? w.localStorage.getItem(key) : null;
    return v === null || v === undefined ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

function 写存储(win, key, val) {
  try {
    const w = 取宿主(win);
    if (!w || !w.localStorage) return false;
    if (val === '' || val === null || val === undefined) w.localStorage.removeItem(key);
    else w.localStorage.setItem(key, String(val));
    return true;
  } catch (e) {
    return false;
  }
}

export function 读本地包开关(win) {
  return 读存储(win, LOCAL_KEY, '0') === '1';
}

export function 设本地包开关(win, on) {
  return 写存储(win, LOCAL_KEY, on ? '1' : '0');
}

export function 读图片缓存开关(win) {
  return 读存储(win, IMG_CACHE_KEY, '1') !== '0';
}

export function 设图片缓存开关(win, on) {
  return 写存储(win, IMG_CACHE_KEY, on ? '1' : '0');
}

export function 读自动更新开关(win) {
  return 读存储(win, AUTO_UPDATE_KEY, '0') === '1';
}

export function 设自动更新开关(win, on) {
  return 写存储(win, AUTO_UPDATE_KEY, on ? '1' : '0');
}

function 取宿主Fetch(win) {
  const w = 取宿主(win);
  if (w && typeof w.fetch === 'function') return w.fetch.bind(w);
  return typeof fetch === 'function' ? fetch : null;
}

function 解析本地址(path, win) {
  const s = String(path || '');
  if (!s.startsWith('/')) return s;
  try {
    const proto = typeof location !== 'undefined' ? String(location.protocol || '') : '';
    const w = 取宿主(win);
    const origin = w && w.location ? String(w.location.origin || '') : '';
    if (/^(about|blob):$/i.test(proto) && /^https?:\/\//i.test(origin)) return origin + s;
  } catch (e) { /* 忽略 */ }
  return s;
}

export function 提取文件名(relOrUrl) {
  const s = String(relOrUrl || '').trim();
  if (!s) return '';
  const clean = s.split('#')[0].split('?')[0];
  const m = clean.match(/\/([^/]+)$/);
  return m ? m[1] : clean;
}

export function 取图片候选链(relOrUrl, 额外备用 = [], win) {
  const raw = String(relOrUrl || '').trim();
  const 出 = [];
  const 加 = (u) => {
    const s = String(u || '').trim();
    if (s && !出.includes(s)) 出.push(s);
  };
  if (!raw) return 出;

  const 文件名 = 提取文件名(raw);
  if (读本地包开关(win) && 文件名) {
    加(解析本地址(LOCAL_PREFIX + 文件名, win));
  }

  加(取图地址(raw));

  if (文件名) {
    ASSETS_FALLBACK_HOSTS.forEach((h) => 加(h + ASSETS_REPO + '@main/' + ASSETS_FILES_REL + 文件名));
  }

  if (Array.isArray(额外备用)) {
    额外备用.forEach((item) => {
      if (!item) return;
      const fn = 提取文件名(item);
      if (读本地包开关(win) && fn) 加(解析本地址(LOCAL_PREFIX + fn, win));
      加(取图地址(item));
      if (fn) ASSETS_FALLBACK_HOSTS.forEach((h) => 加(h + ASSETS_REPO + '@main/' + ASSETS_FILES_REL + fn));
    });
  }
  return 出;
}

function 取IDB(win) {
  const w = 取宿主(win);
  const idb = w && w.indexedDB ? w.indexedDB : (typeof indexedDB !== 'undefined' ? indexedDB : null);
  return idb && typeof idb.open === 'function' ? idb : null;
}

function 开库(win) {
  if (dbPromise) return dbPromise;
  const idb = 取IDB(win);
  if (!idb) return Promise.resolve(null);
  dbPromise = new Promise((resolve) => {
    try {
      const req = idb.open(IDB_NAME, IDB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('bundles')) db.createObjectStore('bundles', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('images')) db.createObjectStore('images', { keyPath: 'key' });
      };
      req.onsuccess = () => {
        const db = req.result;
        if (db) {
          db.onversionchange = () => {
            try { db.close(); } catch (e) {}
            dbPromise = null;
          };
          db.onclose = () => { dbPromise = null; };
        }
        resolve(db);
      };
      req.onerror = () => { dbPromise = null; resolve(null); };
      req.onblocked = () => { dbPromise = null; resolve(null); };
    } catch (e) {
      dbPromise = null;
      resolve(null);
    }
  });
  return dbPromise;
}

async function 读缓存图(key, win) {
  if (!key || !读图片缓存开关(win)) return null;
  if (会话Blob缓存.has(key)) return 会话Blob缓存.get(key);
  const db = await 开库(win);
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('images', 'readonly');
      const req = tx.objectStore('images').get(key);
      req.onsuccess = () => {
        const rec = req.result;
        if (!rec || !rec.blob) return resolve(null);
        const w = 取宿主(win);
        const URLCtor = (w && w.URL) || URL;
        if (!URLCtor || typeof URLCtor.createObjectURL !== 'function') return resolve(null);
        const burl = URLCtor.createObjectURL(rec.blob);
        会话Blob缓存.set(key, burl);
        resolve(burl);
      };
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

function 纯JS_SHA256(bytes) {
  const src = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const K = new Uint32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
  ]);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const len = src.length;
  const bitLen = len * 8;
  const paddedLen = Math.ceil((len + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(src);
  buf[len] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  dv.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);
  for (let i = 0; i < paddedLen; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let j = 0; j < 64; j++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((x) => x.toString(16).padStart(8, '0')).join('');
}

async function 计算BlobSHA256(buf, win) {
  try {
    const w = 取宿主(win);
    const subtle = (w && w.crypto && w.crypto.subtle) || (typeof crypto !== 'undefined' && crypto.subtle);
    if (subtle && typeof subtle.digest === 'function') {
      const dig = await subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(dig)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) { /* 退回纯 JS */ }
  try {
    return 纯JS_SHA256(buf);
  } catch (e) {
    return null;
  }
}

async function 读所有缓存图索引(win) {
  const map = new Map();
  const db = await 开库(win);
  if (!db) return map;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('images', 'readonly');
      const req = tx.objectStore('images').getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        list.forEach((rec) => {
          if (rec && rec.key) map.set(rec.key, { sha256: String(rec.sha256 || '').toLowerCase(), size: Number(rec.size) || 0 });
        });
        resolve(map);
      };
      req.onerror = () => resolve(map);
    } catch (e) {
      resolve(map);
    }
  });
}

async function 删缓存记录(key, win) {
  if (!key) return false;
  const db = await 开库(win);
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('images', 'readwrite');
      tx.objectStore('images').delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

async function 写缓存记录(rec, win) {
  const db = await 开库(win);
  if (!db || !rec || !rec.key || !rec.blob) return false;
  const w = 取宿主(win);
  if (会话Blob缓存.has(rec.key)) {
    const oldUrl = 会话Blob缓存.get(rec.key);
    会话Blob缓存.delete(rec.key);
    try { ((w && w.URL) || URL).revokeObjectURL(oldUrl); } catch (e) {}
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('images', 'readwrite');
      const store = tx.objectStore('images');
      store.put(rec);
      const 淘汰 = () => {
        const allReq = store.getAll();
        allReq.onsuccess = () => {
          const list = Array.isArray(allReq.result) ? allReq.result : [];
          let totalBytes = list.reduce((sum, item) => sum + (Number(item && item.size) || (item && item.blob && item.blob.size) || 0), 0);
          if (list.length > MAX_IMG_CACHE || totalBytes > MAX_IMG_BYTES) {
            list.sort((a, b) => (a.at || 0) - (b.at || 0));
            let remain = list.length;
            for (const old of list) {
              if (remain <= MAX_IMG_CACHE && totalBytes <= MAX_IMG_BYTES) break;
              if (old && old.key) {
                store.delete(old.key);
                remain -= 1;
                totalBytes -= (Number(old.size) || (old.blob && old.blob.size) || 0);
              }
            }
          }
        };
      };
      淘汰();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

async function 写缓存图(key, url, win) {
  if (!key || !url || !/^https?:\/\//i.test(url) || !读图片缓存开关(win)) return;
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return;
  // 若图片来自主图床，后台缓存优先走 st-assets，避免冷缓存首次浏览产生双倍主图床流量
  const fn = 提取文件名(key) || 提取文件名(url);
  const isMainHost = 图床 && String(url).startsWith(图床);
  const targets = isMainHost && fn
    ? ASSETS_FALLBACK_HOSTS.map((h) => h + ASSETS_REPO + '@main/' + ASSETS_FILES_REL + fn).concat([url])
    : [url];
  for (const target of targets) {
    try {
      const res = await fetchFn(target, { mode: 'cors', credentials: 'omit' });
      if (!res || !res.ok) continue;
      const blob = await res.blob();
      if (!blob || blob.size < 16 || blob.size > 4 * 1024 * 1024) continue;
      let sha256 = '';
      if (typeof blob.arrayBuffer === 'function') {
        const dig = await 计算BlobSHA256(await blob.arrayBuffer(), w);
        if (dig) sha256 = dig;
      }
      await 写缓存记录({ key, blob, sha256, url: target, size: blob.size, at: Date.now() }, w);
      return;
    } catch (e) { /* 离线或跨域限制，试下一源 */ }
  }
}

function 拼素材地址(host, rel, bust) {
  const base = host.raw
    ? `${host.prefix}${ASSETS_REPO}/main/${rel}`
    : `${host.prefix}${ASSETS_REPO}@main/${rel}`;
  return bust ? `${base}?t=${Date.now()}` : base;
}

async function 拉素材清单(win) {
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return null;
  const results = await Promise.all(MANIFEST_HOSTS.map(async (h, idx) => {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : 0;
    try {
      const res = await fetchFn(拼素材地址(h, ASSETS_MANIFEST_REL, true), {
        cache: 'no-store', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined,
      });
      clearTimeout(timer);
      if (!res || !res.ok) return null;
      const json = await res.json();
      if (json && json.schema === 1 && json.repo === ASSETS_REPO && Array.isArray(json.files) && json.files.length > 0) {
        return {
          idx,
          version: String(json.version || ''),
          builtAt: Number(json.builtAt) || 0,
          count: json.files.length,
          files: json.files,
          host: h,
        };
      }
    } catch (e) {
      clearTimeout(timer);
    }
    return null;
  }));
  const valid = results.filter(Boolean);
  if (!valid.length) return null;
  valid.sort((a, b) => (b.builtAt - a.builtAt) || (a.idx - b.idx));
  const best = valid[0];
  const preferredHosts = valid
    .filter((r) => r.builtAt === best.builtAt && r.version === best.version && r.count === best.count)
    .map((r) => r.host);
  return {
    version: best.version,
    builtAt: best.builtAt,
    files: best.files,
    preferredHost: best.host,
    preferredHosts,
  };
}

export async function 一键离线缓存(win, 选项 = {}) {
  const { onProgress = null, signal = null } = 选项;
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return { ok: false, total: 0, skipped: 0, downloaded: 0, failed: 0, aborted: false, error: '当前环境无 fetch' };

  const mf = await 拉素材清单(w);
  if (!mf) return { ok: false, total: 0, skipped: 0, downloaded: 0, failed: 0, aborted: false, error: '素材清单暂不可达' };

  const total = mf.files.length;
  const pref = Array.isArray(mf.preferredHosts) && mf.preferredHosts.length ? mf.preferredHosts : [mf.preferredHost];
  const prefPrefixes = new Set(pref.map((h) => h.prefix));
  const hosts = pref.concat(MANIFEST_HOSTS.filter((h) => !prefPrefixes.has(h.prefix)));
  const idxMap = await 读所有缓存图索引(w);
  const 待下 = [];
  let skipped = 0;
  let downloaded = 0;
  let failed = 0;

  for (const item of mf.files) {
    if (!item || !item.file || !/^[0-9a-f]{64}$/i.test(String(item.sha256 || '')) || !(Number(item.bytes) > 0)) {
      failed += 1;
      continue;
    }
    const wantSha = String(item.sha256).toLowerCase();
    const hit = idxMap.get(item.file);
    if (hit && hit.sha256 && hit.sha256 === wantSha) {
      skipped += 1;
    } else {
      待下.push({ file: item.file, bytes: Number(item.bytes), sha256: wantSha });
    }
  }

  let done = skipped + failed;
  const 汇报 = () => {
    if (typeof onProgress === 'function') onProgress({ done, total, skipped, downloaded, failed });
  };
  汇报();

  let cursor = 0;
  const 并发 = 4;
  const 工人 = async () => {
    while (cursor < 待下.length) {
      if (signal && signal.aborted) return;
      const item = 待下[cursor++];
      let 成了 = false;
      for (const h of hosts) {
        if (signal && signal.aborted) return;
        const url = 拼素材地址(h, ASSETS_FILES_REL + item.file, false);
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const onExtAbort = () => { if (ctrl) ctrl.abort(); };
        if (signal && typeof signal.addEventListener === 'function') signal.addEventListener('abort', onExtAbort, { once: true });
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 10000) : 0;
        try {
          const res = await fetchFn(url, { mode: 'cors', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined });
          clearTimeout(timer);
          if (!res || !res.ok) continue;
          const ab = await res.arrayBuffer();
          const u8 = new Uint8Array(ab);
          if (u8.byteLength !== item.bytes) continue;
          const gotSha = await 计算BlobSHA256(u8, w);
          if (gotSha !== null && gotSha !== item.sha256) continue;
          const BlobCtor = (w && w.Blob) || Blob;
          const blob = new BlobCtor([u8], { type: 'image/webp' });
          const saved = await 写缓存记录({
            key: item.file, blob, sha256: item.sha256, url, size: u8.byteLength, at: Date.now(),
          }, w);
          if (saved) { 成了 = true; break; }
        } catch (e) {
          clearTimeout(timer);
        } finally {
          if (signal && typeof signal.removeEventListener === 'function') signal.removeEventListener('abort', onExtAbort);
        }
      }
      if (成了) downloaded += 1;
      else failed += 1;
      done += 1;
      汇报();
    }
  };

  if (待下.length > 0 && !(signal && signal.aborted)) {
    const workers = [];
    for (let i = 0; i < Math.min(并发, 待下.length); i++) workers.push(工人());
    await Promise.all(workers);
  }
  const aborted = !!(signal && signal.aborted);
  return { ok: !aborted && failed === 0, total, skipped, downloaded, failed, aborted, version: mf.version };
}

export function 挂载弹性图(img, relOrUrl, 选项 = {}) {
  const { 额外备用 = [], 回调失败 = null, 回调成功 = null, win = null } = 选项;
  if (!img) return;
  const 候选 = 取图片候选链(relOrUrl, 额外备用, win);
  if (!候选.length) {
    if (typeof 回调失败 === 'function') 回调失败();
    return;
  }
  const 缓存键 = 提取文件名(relOrUrl) || String(relOrUrl);
  let idx = 0;
  let 已用缓存 = false;
  let 已试离线兜底 = false;
  let 已结束 = false;
  const 当前令牌 = String(Date.now()) + ':' + Math.random().toString(36).slice(2, 7);
  img._dmkImgTok = 当前令牌;

  const 结束失败 = () => {
    if (img._dmkImgTok !== 当前令牌 || 已结束) return;
    已结束 = true;
    if (typeof 回调失败 === 'function') 回调失败();
  };

  const 走下一个 = () => {
    if (img._dmkImgTok !== 当前令牌 || 已结束) return;
    idx += 1;
    if (idx < 候选.length) {
      img.src = 候选[idx];
      return;
    }
    if (!已试离线兜底 && 读图片缓存开关(win)) {
      已试离线兜底 = true;
      读缓存图(缓存键, win).then((burl) => {
        if (img._dmkImgTok !== 当前令牌 || 已结束) return;
        if (burl) {
          已用缓存 = true;
          img.src = burl;
        } else {
          结束失败();
        }
      });
      return;
    }
    结束失败();
  };

  img.onerror = () => {
    if (img._dmkImgTok !== 当前令牌 || 已结束) return;
    if (已用缓存) {
      已用缓存 = false;
      会话Blob缓存.delete(缓存键);
      删缓存记录(缓存键, win);
      if (已试离线兜底) {
        结束失败();
        return;
      }
      已试离线兜底 = true;
      idx = 0;
      img.src = 候选[0];
      return;
    }
    走下一个();
  };

  img.onload = () => {
    if (img._dmkImgTok !== 当前令牌) return;
    已结束 = true;
    if (typeof 回调成功 === 'function') 回调成功(img.src);
    if (!已用缓存 && /^https?:\/\//i.test(String(img.src || '')) && 读图片缓存开关(win)) {
      写缓存图(缓存键, img.src, win);
    }
  };

  if (读图片缓存开关(win) && !读本地包开关(win)) {
    const mem = 会话Blob缓存.get(缓存键);
    if (mem) {
      已用缓存 = true;
      img.src = mem;
      return;
    }
    if (取IDB(win)) {
      读缓存图(缓存键, win).then((burl) => {
        if (img._dmkImgTok !== 当前令牌 || 已结束) return;
        if (burl) {
          已用缓存 = true;
          img.src = burl;
        } else {
          已试离线兜底 = true;
          img.src = 候选[0];
        }
      });
      return;
    }
  }

  img.src = 候选[0];
}

export async function 探测本地目录(win) {
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return { ok: false, status: 0, error: '当前环境无 fetch' };
  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : 0;
  try {
    const res = await fetchFn(解析本地址(LOCAL_PREFIX + 'world-s.webp', w), {
      method: 'HEAD',
      cache: 'no-store',
      credentials: 'same-origin',
      signal: ctrl ? ctrl.signal : undefined,
    });
    clearTimeout(timer);
    const ct = String((res && res.headers && typeof res.headers.get === 'function' && res.headers.get('content-type')) || '').toLowerCase();
    if (res && res.ok && ct.includes('text/html')) {
      return { ok: false, status: res.status || 0, error: '返回了 HTML 页面（可能未放置文件或被登录拦截）' };
    }
    return { ok: !!(res && res.ok), status: (res && res.status) || 0 };
  } catch (e) {
    clearTimeout(timer);
    return { ok: false, status: 0, error: String((e && e.message) || e) };
  }
}

async function 拉取清单(repo, win) {
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return null;
  const results = await Promise.all(MANIFEST_HOSTS.map(async (h, idx) => {
    const url = h.raw
      ? `${h.prefix}${repo}/main/dist/manifest.json?t=${Date.now()}`
      : `${h.prefix}${repo}@main/dist/manifest.json?t=${Date.now()}`;
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : 0;
    try {
      const res = await fetchFn(url, { cache: 'no-store', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined });
      clearTimeout(timer);
      if (!res || !res.ok) return null;
      const json = await res.json();
      const art = json && json.artifacts && json.artifacts.manfan;
      if (json && json.schema === 1 && json.repo === repo && art && /^[0-9a-f]{64}$/i.test(String(art.sha256 || ''))) {
        return {
          idx,
          version: String(art.version || json.version || ''),
          sha256: String(art.sha256).toLowerCase(),
          bytes: Number(art.bytes) || 0,
          builtAt: Number(art.builtAt || json.builtAt) || 0,
          file: String(art.file || 'dist/manfan.bundle.js'),
          hostObj: h,
          host: h.prefix,
        };
      }
    } catch (e) {
      clearTimeout(timer);
    }
    return null;
  }));
  const valid = results.filter(Boolean);
  if (!valid.length) return null;
  valid.sort((a, b) => (b.builtAt - a.builtAt) || (a.idx - b.idx));
  const best = valid[0];
  const freshHosts = valid
    .filter((r) => r.sha256 === best.sha256 && r.builtAt === best.builtAt)
    .map((r) => r.hostObj);
  return {
    version: best.version,
    sha256: best.sha256,
    bytes: best.bytes,
    builtAt: best.builtAt,
    file: best.file,
    host: best.host,
    freshHosts,
  };
}

function 取本地版本表(win) {
  const out = {};
  const 合并 = (src) => {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach((k) => { if (src[k]) out[k] = src[k]; });
  };
  try { if (typeof window !== 'undefined' && window.__DMK_VERSIONS__) 合并(window.__DMK_VERSIONS__); } catch (e) {}
  try { const w = 取宿主(win); if (w && w.__DMK_VERSIONS__) 合并(w.__DMK_VERSIONS__); } catch (e) {}
  return out;
}

export async function 读缓存脚本包(repo, win) {
  const db = await 开库(win);
  if (!db || !repo) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('bundles', 'readonly');
      const req = tx.objectStore('bundles').get(repo);
      req.onsuccess = () => {
        const rec = req.result;
        if (!rec || !rec.sha256) { resolve(null); return; }
        resolve({
          repo,
          version: String(rec.version || '未知'),
          sha256: String(rec.sha256).toLowerCase(),
          bytes: rec.bytes ? (rec.bytes.byteLength || 0) : 0,
          builtAt: Number(rec.builtAt) || 0,
          source: 'idb-cached',
        });
      };
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

export async function 检查远端更新(win) {
  const w = 取宿主(win);
  const locals = 取本地版本表(w);
  const items = [];
  for (const c of 组件清单) {
    let loc = locals[c.repo] || null;
    if (!loc || !loc.sha256) {
      const cached = await 读缓存脚本包(c.repo, w);
      if (cached && cached.sha256) loc = cached;
    }
    const rem = await 拉取清单(c.repo, w);
    let status = 'unreachable';
    if (rem) {
      if (!loc || !loc.sha256) status = 'unknown-local';
      else if (String(loc.sha256).toLowerCase() === rem.sha256) status = 'latest';
      else status = 'update';
    }
    items.push({
      repo: c.repo,
      label: c.label,
      localVersion: loc ? String(loc.version || '未知') : '未登记',
      localSha: loc && loc.sha256 ? String(loc.sha256).slice(0, 7) : '—',
      localSource: loc ? String(loc.source || '') : '',
      remoteVersion: rem ? (rem.version || '未知') : '—',
      remoteSha: rem ? rem.sha256.slice(0, 7) : '—',
      remoteFullSha: rem ? rem.sha256 : '',
      remoteBytes: rem ? rem.bytes : 0,
      remoteBuiltAt: rem ? rem.builtAt : 0,
      remoteFile: rem ? rem.file : 'dist/manfan.bundle.js',
      freshHosts: rem ? rem.freshHosts : [],
      status,
    });
  }
  return { ok: items.some((x) => x.status !== 'unreachable'), items };
}

export async function 写缓存脚本包(rec, win) {
  const db = await 开库(win);
  if (!db || !rec || !rec.key || !rec.bytes) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('bundles', 'readwrite');
      tx.objectStore('bundles').put(rec);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

export async function 升级远端脚本(win, items) {
  const w = 取宿主(win);
  const fetchFn = 取宿主Fetch(w);
  if (!fetchFn) return { ok: false, updated: 0, failed: 0, results: [], error: '当前环境无 fetch' };
  const list = Array.isArray(items) ? items : (await 检查远端更新(w)).items;
  const targets = list.filter((it) => it && it.status === 'update' && it.remoteFullSha && it.remoteBytes > 0);
  if (!targets.length) return { ok: true, updated: 0, failed: 0, results: [] };

  let updated = 0;
  let failed = 0;
  const results = [];
  for (const it of targets) {
    const seen = new Set();
    const hosts = [];
    const add = (h) => { if (h && !seen.has(h.prefix)) { seen.add(h.prefix); hosts.push(h); } };
    if (Array.isArray(it.freshHosts)) it.freshHosts.forEach(add);
    MANIFEST_HOSTS.forEach(add);
    const rel = it.remoteFile || 'dist/manfan.bundle.js';
    let 成了 = false;
    for (const h of hosts) {
      const url = h.raw
        ? `${h.prefix}${it.repo}/main/${rel}?t=${Date.now()}`
        : `${h.prefix}${it.repo}@main/${rel}?t=${Date.now()}`;
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : 0;
      try {
        const res = await fetchFn(url, { cache: 'no-store', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined });
        clearTimeout(timer);
        if (!res || !res.ok) continue;
        const u8 = new Uint8Array(await res.arrayBuffer());
        if (u8.byteLength !== it.remoteBytes) continue;
        const gotSha = await 计算BlobSHA256(u8, w);
        if (!gotSha || gotSha !== it.remoteFullSha.toLowerCase()) continue;
        const saved = await 写缓存脚本包({
          key: it.repo,
          version: it.remoteVersion,
          sha256: gotSha,
          builtAt: it.remoteBuiltAt || 0,
          bytes: u8,
          at: Date.now(),
        }, w);
        if (saved) {
          成了 = true;
          break;
        }
      } catch (e) {
        clearTimeout(timer);
      }
    }
    if (成了) updated += 1;
    else failed += 1;
    results.push({ repo: it.repo, label: it.label, ok: 成了, version: it.remoteVersion, sha: it.remoteSha });
  }
  return { ok: failed === 0, updated, failed, results };
}

export async function 退回卡内锁版(win) {
  const w = 取宿主(win);
  设自动更新开关(w, false);
  const db = await 开库(w);
  if (!db) return { ok: true, idb: false };
  await new Promise((resolve) => {
    try {
      const tx = db.transaction('bundles', 'readwrite');
      tx.objectStore('bundles').clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
  });
  return { ok: true, idb: true };
}

export async function 清空离线缓存(win) {
  const w = 取宿主(win);
  let revoked = 0;
  会话Blob缓存.forEach((burl) => {
    try { ((w && w.URL) || URL).revokeObjectURL(burl); revoked += 1; } catch (e) {}
  });
  会话Blob缓存.clear();
  try {
    if (w && w.localStorage) {
      ['dmk:cdn:frontend', 'dmk:cdn:jinshouzhi', 'dmk:cdn:setup', 'dmk:cdn:mvu', 'dmk:cdn:mvu_zod'].forEach((k) => {
        w.localStorage.removeItem(k);
      });
    }
  } catch (e) {}
  const db = await 开库(w);
  if (!db) return { ok: true, idb: false, revoked };
  await new Promise((resolve) => {
    try {
      const tx = db.transaction(['bundles', 'images'], 'readwrite');
      tx.objectStore('bundles').clear();
      tx.objectStore('images').clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
  });
  return { ok: true, idb: true, revoked };
}

export function 构建离线与更新块({ doc, 元素, 提示, win }) {
  const w = 取宿主(win);
  const box = 元素('div', 'dmk-ar-box');
  box.style.cssText = 'display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;';

  const hd = 元素('div', 'dmk-ar-hd');
  hd.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
  const title = 元素('b', null, '离线资源与更新');
  title.style.cssText = 'font-size:12.5px;letter-spacing:.04em;';
  hd.appendChild(title);

  const btnStyle = 'min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;';
  const hdBtns = 元素('div', 'dmk-ar-hd-btns');
  hdBtns.style.cssText = 'display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;';
  const upgradeBtn = 元素('button', 'dmk-ar-btn dmk-ar-upgrade', '升级到最新版');
  upgradeBtn.type = 'button';
  upgradeBtn.style.cssText = btnStyle + 'display:none;border-color:var(--ok,var(--im-ok,#2b6b3e));color:var(--ok,var(--im-ok,#2b6b3e));';
  const updBtn = 元素('button', 'dmk-ar-btn', '检查更新');
  updBtn.type = 'button';
  updBtn.style.cssText = btnStyle;
  hdBtns.appendChild(upgradeBtn);
  hdBtns.appendChild(updBtn);
  hd.appendChild(hdBtns);
  box.appendChild(hd);

  // 当前已加载版本摘要
  const verInfo = 元素('div', 'dmk-ar-vers');
  verInfo.style.cssText = 'display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;';
  const 缓存补录 = {};
  let 最近清单项 = null;
  const 绘版本 = (items) => {
    while (verInfo.firstChild) verInfo.removeChild(verInfo.firstChild);
    if (items && items.length) {
      const autoOn = 读自动更新开关(w);
      items.forEach((it) => {
        const tag = it.status === 'latest' ? '已最新'
          : it.status === 'upgraded'
            ? `已写入新版 ${it.remoteVersion} (${it.remoteSha})，刷新生效`
            : it.status === 'update'
              ? (autoOn
                ? `有新版 ${it.remoteVersion} (${it.remoteSha})，刷新生效`
                : `有新版 ${it.remoteVersion} (${it.remoteSha})，点「升级到最新版」写入`)
              : it.status === 'unknown-local' ? `远端 ${it.remoteVersion} (${it.remoteSha})`
                : '远端不可达';
        const srcTxt = it.localSource ? ` · ${it.localSource}` : '';
        const line = 元素('div', null, `${it.label}：${it.localVersion} (${it.localSha}${srcTxt}) · ${tag}`);
        verInfo.appendChild(line);
      });
      return;
    }
    const locals = 取本地版本表(w);
    组件清单.forEach((c) => {
      const loc = locals[c.repo] || 缓存补录[c.repo] || null;
      const txt = loc
        ? `${c.label}：${loc.version || '未知'} (${String(loc.sha256 || '').slice(0, 7) || '—'}${loc.source ? ' · ' + loc.source : ''})`
        : `${c.label}：未登记（当前页面未运行该组件或无本地缓存）`;
      verInfo.appendChild(元素('div', null, txt));
    });
  };
  绘版本(null);
  box.appendChild(verInfo);
  // 若当前楼层未运行某个组件（如在预制开场上未加载 st-setup），后台静默补读一次 IDB bundles 版本信息
  Promise.all(组件清单.map(async (c) => {
    const locals = 取本地版本表(w);
    if (locals[c.repo] && locals[c.repo].sha256) return false;
    const cached = await 读缓存脚本包(c.repo, w);
    if (cached && cached.sha256) { 缓存补录[c.repo] = cached; return true; }
    return false;
  })).then((hits) => {
    if (!最近清单项 && hits.some(Boolean)) 绘版本(null);
  }).catch(() => {});

  updBtn.addEventListener('click', async () => {
    updBtn.disabled = true;
    updBtn.textContent = '检查中…';
    try {
      const res = await 检查远端更新(w);
      最近清单项 = res.items;
      绘版本(res.items);
      const hasUpd = res.items.some((x) => x.status === 'update');
      upgradeBtn.style.display = hasUpd ? 'inline-flex' : 'none';
      if (typeof 提示 === 'function') {
        提示(hasUpd
          ? (读自动更新开关(w) ? '发现组件新版本，点「升级到最新版」或刷新页面即可切换' : '发现组件新版本，点「升级到最新版」后刷新生效')
          : (res.ok ? '已核对远端清单' : '远端清单暂不可达'));
      }
    } finally {
      updBtn.disabled = false;
      updBtn.textContent = '检查更新';
    }
  });

  upgradeBtn.addEventListener('click', async () => {
    upgradeBtn.disabled = true;
    updBtn.disabled = true;
    upgradeBtn.textContent = '升级中…';
    try {
      const r = await 升级远端脚本(w, 最近清单项);
      if (r.updated > 0 && r.failed === 0) {
        upgradeBtn.style.display = 'none';
        if (Array.isArray(最近清单项)) {
          const okRepos = new Set(r.results.filter((x) => x.ok).map((x) => x.repo));
          最近清单项 = 最近清单项.map((it) => (okRepos.has(it.repo) ? Object.assign({}, it, { status: 'upgraded' }) : it));
          绘版本(最近清单项);
        }
        if (typeof 提示 === 'function') 提示(`已下载并验签 ${r.updated} 个组件，刷新网页即生效`);
      } else if (r.updated > 0) {
        if (typeof 提示 === 'function') 提示(`已更新 ${r.updated} 个组件，另有 ${r.failed} 个失败，可重试`);
      } else {
        if (typeof 提示 === 'function') 提示(r.error || '升级失败（远端不可达或验签未通过），请稍后重试');
      }
    } finally {
      upgradeBtn.disabled = false;
      updBtn.disabled = false;
      upgradeBtn.textContent = '升级到最新版';
    }
  });

  const 造滑块 = (初始开, 标签文案, onToggle) => {
    let on = !!初始开;
    const wrap = 元素('div', 'dmk-ar-toggle');
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;';
    const sw = 元素('button', 'dmk-ar-switch');
    sw.type = 'button';
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-label', 标签文案);
    const knob = 元素('span', 'dmk-ar-knob');
    const 刷视觉 = () => {
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      sw.style.cssText = 'width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;' +
        (on
          ? 'background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));'
          : 'background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));');
      knob.style.cssText = 'position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;' +
        (on ? 'left:20px;background:#fff;' : 'left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));');
    };
    sw.appendChild(knob);
    刷视觉();
    const 切换 = () => {
      on = !on;
      刷视觉();
      onToggle(on);
    };
    sw.addEventListener('click', (e) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      切换();
    });
    const lbl = 元素('span', null, 标签文案);
    lbl.style.cssText = 'user-select:none;line-height:1.3;';
    lbl.addEventListener('click', 切换);
    wrap.appendChild(sw);
    wrap.appendChild(lbl);
    return wrap;
  };

  // 自动更新脚本开关（默认关：锁定当前已验签版本）
  const autoRow = 元素('div', 'dmk-ar-row');
  autoRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
  const autoSwitch = 造滑块(读自动更新开关(w), '自动更新脚本（关闭即锁定当前版本）', (checked) => {
    设自动更新开关(w, checked);
    if (最近清单项) 绘版本(最近清单项);
    if (typeof 提示 === 'function') {
      提示(checked ? '已开启自动更新脚本：下次刷新将自动拉取最新版' : '已锁定当前脚本版本：仅手动点「升级到最新版」才会更新');
    }
  });
  const rollbackBtn = 元素('button', 'dmk-ar-btn dmk-ar-rollback', '退回卡内版本');
  rollbackBtn.type = 'button';
  rollbackBtn.style.cssText = btnStyle;
  rollbackBtn.title = '关闭自动更新并清除已升级脚本缓存（保留已缓存图片），刷新后恢复卡内锁定版本';
  rollbackBtn.addEventListener('click', async () => {
    rollbackBtn.disabled = true;
    await 退回卡内锁版(w);
    最近清单项 = null;
    Object.keys(缓存补录).forEach((k) => { delete 缓存补录[k]; });
    绘版本(null);
    upgradeBtn.style.display = 'none';
    rollbackBtn.disabled = false;
    if (typeof 提示 === 'function') 提示('已清除脚本缓存并锁定版本（图片缓存保留），刷新页面即退回卡内版本');
  });
  autoRow.appendChild(autoSwitch);
  autoRow.appendChild(rollbackBtn);
  box.appendChild(autoRow);

  // 图片离线缓存开关
  const cacheRow = 元素('div', 'dmk-ar-row');
  cacheRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
  const cacheSwitch = 造滑块(读图片缓存开关(w), '图片离线缓存（IndexedDB）', (checked) => {
    设图片缓存开关(w, checked);
    if (typeof 提示 === 'function') 提示(checked ? '已开启图片离线缓存' : '已关闭图片离线缓存');
  });
  const clrBtn = 元素('button', 'dmk-ar-btn', '清空离线缓存');
  clrBtn.type = 'button';
  clrBtn.style.cssText = btnStyle;
  clrBtn.addEventListener('click', async () => {
    clrBtn.disabled = true;
    await 清空离线缓存(w);
    clrBtn.disabled = false;
    if (typeof 提示 === 'function') 提示('已清空离线脚本、图片缓存与镜像测速记忆');
  });
  cacheRow.appendChild(cacheSwitch);
  cacheRow.appendChild(clrBtn);
  box.appendChild(cacheRow);

  // 一键离线缓存全部图片（仅走 st-assets，零主图床额度消耗）
  const packRow = 元素('div', 'dmk-ar-row');
  packRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
  const packNote = 元素('span', 'dmk-ar-note', '增量同步自 st-assets，不消耗主图床额度');
  packNote.style.cssText = 'font-size:11px;opacity:.78;line-height:1.4;flex:1 1 180px;min-width:0;';
  const packBtn = 元素('button', 'dmk-ar-btn', '一键离线缓存');
  packBtn.type = 'button';
  packBtn.style.cssText = btnStyle;
  let 当前中止 = null;
  packBtn.addEventListener('click', async () => {
    if (当前中止) {
      当前中止.abort();
      packBtn.textContent = '正在停止…';
      return;
    }
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    当前中止 = ctrl;
    packBtn.textContent = '停止缓存';
    packNote.textContent = '正在读取素材清单…';
    try {
      const r = await 一键离线缓存(w, {
        signal: ctrl ? ctrl.signal : undefined,
        onProgress: ({ done, total, skipped, downloaded, failed }) => {
          packNote.textContent = `缓存中 ${done}/${total}（跳过 ${skipped}，下载 ${downloaded}${failed ? `，失败 ${failed}` : ''}）…`;
        },
      });
      if (r.error) {
        packNote.textContent = r.error;
        if (typeof 提示 === 'function') 提示(r.error);
      } else if (r.aborted) {
        packNote.textContent = `已暂停（已下载 ${r.downloaded}，跳过 ${r.skipped}）`;
        if (typeof 提示 === 'function') 提示('已停止离线缓存，下次点会跳过已完成项');
      } else {
        const msg = r.failed
          ? `缓存完成 ${r.downloaded + r.skipped}/${r.total}（失败 ${r.failed}，可重试续传）`
          : `已离线缓存 ${r.total}/${r.total}（下载 ${r.downloaded}，跳过 ${r.skipped}）`;
        packNote.textContent = msg;
        if (typeof 提示 === 'function') 提示(msg);
      }
    } finally {
      当前中止 = null;
      packBtn.textContent = '一键离线缓存';
    }
  });
  packRow.appendChild(packNote);
  packRow.appendChild(packBtn);
  box.appendChild(packRow);

  return box;
}
