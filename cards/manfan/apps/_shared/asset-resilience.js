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
export const IDB_NAME = 'dmk-asset-cache-v1';
export const IDB_VER = 1;
export const MAX_IMG_CACHE = 200;
export const ASSETS_REPO = 'azoth8010/st-assets';
export const ASSETS_FILES_REL = 'cards/manfan/files/';
export const ASSETS_MANIFEST_REL = 'cards/manfan/manifest.json';

const ASSETS_FALLBACK_HOSTS = [
  'https://testingcf.jsdelivr.net/gh/',
  'https://gcore.jsdelivr.net/gh/',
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
      req.onsuccess = () => resolve(req.result);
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

async function 计算BlobSHA256(buf, win) {
  try {
    const w = 取宿主(win);
    const subtle = (w && w.crypto && w.crypto.subtle) || (typeof crypto !== 'undefined' && crypto.subtle);
    if (!subtle || typeof subtle.digest !== 'function') return null;
    const dig = await subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(dig)).map((b) => b.toString(16).padStart(2, '0')).join('');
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
          if (list.length > MAX_IMG_CACHE) {
            list.sort((a, b) => (a.at || 0) - (b.at || 0));
            list.slice(0, list.length - MAX_IMG_CACHE).forEach((old) => {
              if (old && old.key) store.delete(old.key);
            });
          }
        };
      };
      if (typeof store.count === 'function') {
        const cntReq = store.count();
        cntReq.onsuccess = () => {
          if ((Number(cntReq.result) || 0) > MAX_IMG_CACHE) 淘汰();
        };
      } else {
        淘汰();
      }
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
  try {
    const res = await fetchFn(url, { mode: 'cors', credentials: 'omit' });
    if (!res || !res.ok) return;
    const blob = await res.blob();
    if (!blob || blob.size < 16 || blob.size > 4 * 1024 * 1024) return;
    let sha256 = '';
    if (typeof blob.arrayBuffer === 'function') {
      const dig = await 计算BlobSHA256(await blob.arrayBuffer(), w);
      if (dig) sha256 = dig;
    }
    await 写缓存记录({ key, blob, sha256, url, size: blob.size, at: Date.now() }, w);
  } catch (e) { /* 离线或跨域限制，静默跳过 */ }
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
          version: String(json.version || ''),
          sha256: String(art.sha256).toLowerCase(),
          bytes: Number(art.bytes) || 0,
          builtAt: Number(json.builtAt) || 0,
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
  return { version: best.version, sha256: best.sha256, bytes: best.bytes, builtAt: best.builtAt, host: best.host };
}

export async function 检查远端更新(win) {
  const w = 取宿主(win);
  const locals = (w && w.__DMK_VERSIONS__) || {};
  const items = [];
  for (const c of 组件清单) {
    const loc = locals[c.repo] || null;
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
      status,
    });
  }
  return { ok: items.some((x) => x.status !== 'unreachable'), items };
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
      ['dmk:cdn:frontend', 'dmk:cdn:jinshouzhi', 'dmk:cdn:setup', 'dmk:cdn:mvu', 'dmk:cdn:zod'].forEach((k) => {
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
  const updBtn = 元素('button', 'dmk-ar-btn', '检查更新');
  updBtn.type = 'button';
  updBtn.style.cssText = btnStyle;
  hd.appendChild(updBtn);
  box.appendChild(hd);

  // 当前已加载版本摘要
  const verInfo = 元素('div', 'dmk-ar-vers');
  verInfo.style.cssText = 'display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;';
  const locals = (w && w.__DMK_VERSIONS__) || {};
  const 绘版本 = (items) => {
    while (verInfo.firstChild) verInfo.removeChild(verInfo.firstChild);
    if (items && items.length) {
      items.forEach((it) => {
        const tag = it.status === 'latest' ? '已最新'
          : it.status === 'update' ? `有新版 ${it.remoteVersion} (${it.remoteSha})，刷新生效`
            : it.status === 'unknown-local' ? `远端 ${it.remoteVersion} (${it.remoteSha})`
              : '远端不可达';
        const line = 元素('div', null, `${it.label}：${it.localVersion} (${it.localSha}) · ${tag}`);
        verInfo.appendChild(line);
      });
      return;
    }
    组件清单.forEach((c) => {
      const loc = locals[c.repo];
      const txt = loc
        ? `${c.label}：${loc.version || '未知'} (${String(loc.sha256 || '').slice(0, 7) || '—'}${loc.source ? ' · ' + loc.source : ''})`
        : `${c.label}：未登记（旧版 loader 或未加载）`;
      verInfo.appendChild(元素('div', null, txt));
    });
  };
  绘版本(null);
  box.appendChild(verInfo);

  updBtn.addEventListener('click', async () => {
    updBtn.disabled = true;
    updBtn.textContent = '检查中…';
    try {
      const res = await 检查远端更新(w);
      绘版本(res.items);
      const hasUpd = res.items.some((x) => x.status === 'update');
      if (typeof 提示 === 'function') {
        提示(hasUpd ? '发现组件新版本，刷新页面即可验证切换' : (res.ok ? '已核对远端清单' : '远端清单暂不可达'));
      }
    } finally {
      updBtn.disabled = false;
      updBtn.textContent = '检查更新';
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

  // 本地目录开关 + 探测
  const localRow = 元素('div', 'dmk-ar-row');
  localRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
  const localSwitch = 造滑块(读本地包开关(w), '优先本地 /user/files/manfan/', (checked) => {
    设本地包开关(w, checked);
    if (typeof 提示 === 'function') 提示(checked ? '已开启本地 /user/files/manfan/ 优先，刷新生效' : '已切回线上优先');
  });
  const probeBtn = 元素('button', 'dmk-ar-btn', '探测本地');
  probeBtn.type = 'button';
  probeBtn.style.cssText = btnStyle;
  probeBtn.addEventListener('click', async () => {
    probeBtn.disabled = true;
    const r = await 探测本地目录(w);
    probeBtn.disabled = false;
    const msg = r.ok
      ? '探测成功：找到本地资源（HTTP ' + r.status + '）'
      : (r.error || '未找到 /user/files/manfan/world-s.webp（请放到 SillyTavern/data/<用户>/user/files/manfan/）');
    if (typeof 提示 === 'function') 提示(msg);
  });
  localRow.appendChild(localSwitch);
  localRow.appendChild(probeBtn);
  box.appendChild(localRow);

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
