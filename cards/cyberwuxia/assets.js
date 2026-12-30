// ============================================================
// 赛博武侠 · 多源资产解析与 IndexedDB 离线缓存
// 严格从 st-assets / 本地素材包 / IDB 读取 WebP，绝不内联 Base64
// ============================================================

import { 宿主窗 } from './adapter.js';

const REPO = 'azoth8010/st-assets';
const ASSET_PREFIX = 'cards/cyberwuxia/files/';
const LOCAL_PREFIX = '/user/files/cyberwuxia/';
const IDB_NAME = 'cwx-asset-cache-v1';
const IDB_VER = 1;
const STORE_IMAGES = 'images';
const LS_LOCAL_KEY = 'cwx:localPack';
const LS_CDN_KEY = 'cwx:cdn:assets';
const LS_AUTO_UPDATE = 'cwx:autoUpdate';

const CDN_HOSTS = [
  { prefix: 'https://testingcf.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://gcore.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://cdn.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://fastly.jsdelivr.net/gh/', raw: false },
  { prefix: 'https://raw.githubusercontent.com/', raw: true },
];

const memoryUrlMap = new Map();
let activeRef = 'main';

function 读LS(k) {
  try { return (宿主窗().localStorage || localStorage).getItem(k) || ''; } catch (_) { return ''; }
}
function 写LS(k, v) {
  try { (宿主窗().localStorage || localStorage).setItem(k, v); } catch (_) {}
}

export function 本地包已开() {
  return 读LS(LS_LOCAL_KEY) === '1';
}

export function 设本地包开关(on) {
  写LS(LS_LOCAL_KEY, on ? '1' : '0');
  return !!on;
}

export function 自动更新已开() {
  return 读LS(LS_AUTO_UPDATE) === '1';
}

export function 设自动更新开关(on) {
  写LS(LS_AUTO_UPDATE, on ? '1' : '0');
  return !!on;
}

export function 排好源表() {
  const last = 读LS(LS_CDN_KEY);
  if (!last) return CDN_HOSTS.slice();
  const hit = CDN_HOSTS.find((h) => h.prefix === last);
  if (!hit) return CDN_HOSTS.slice();
  return [hit].concat(CDN_HOSTS.filter((h) => h.prefix !== last));
}

export function 构造远程地址(host, file, ref = activeRef) {
  const rel = ASSET_PREFIX + String(file || '').replace(/^\/+/, '');
  return host.raw
    ? `${host.prefix}${REPO}/${ref}/${rel}`
    : `${host.prefix}${REPO}@${ref}/${rel}`;
}

export function 构造候选地址表(file) {
  const clean = String(file || '').replace(/^\/+/, '');
  const list = [];
  if (本地包已开()) list.push(LOCAL_PREFIX + clean);
  for (const h of 排好源表()) list.push(构造远程地址(h, clean));
  return list;
}

function 打开库() {
  return new Promise((resolve) => {
    try {
      const idb = 宿主窗().indexedDB || (typeof indexedDB !== 'undefined' ? indexedDB : null);
      if (!idb || typeof idb.open !== 'function') return resolve(null);
      const req = idb.open(IDB_NAME, IDB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('bundles')) db.createObjectStore('bundles', { keyPath: 'key' });
        if (!db.objectStoreNames.contains(STORE_IMAGES)) db.createObjectStore(STORE_IMAGES, { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
}

async function 读图片缓存(file) {
  const db = await 打开库();
  if (!db) return null;
  return new Promise((resolve) => {
    const done = (v) => { try { db.close(); } catch (_) {} resolve(v); };
    try {
      const req = db.transaction(STORE_IMAGES, 'readonly').objectStore(STORE_IMAGES).get(file);
      req.onsuccess = () => done(req.result || null);
      req.onerror = () => done(null);
    } catch (_) { done(null); }
  });
}

async function 写图片缓存(file, blob) {
  const db = await 打开库();
  if (!db) return;
  return new Promise((resolve) => {
    const done = () => { try { db.close(); } catch (_) {} resolve(); };
    try {
      const tx = db.transaction(STORE_IMAGES, 'readwrite');
      tx.objectStore(STORE_IMAGES).put({ key: file, blob, size: blob.size || 0, at: Date.now() });
      tx.oncomplete = done;
      tx.onerror = done;
    } catch (_) { done(); }
  });
}

export async function 统计图片缓存() {
  const db = await 打开库();
  if (!db) return { count: 0, bytes: 0 };
  return new Promise((resolve) => {
    const done = (v) => { try { db.close(); } catch (_) {} resolve(v); };
    try {
      const req = db.transaction(STORE_IMAGES, 'readonly').objectStore(STORE_IMAGES).getAll();
      req.onsuccess = () => {
        const arr = Array.isArray(req.result) ? req.result : [];
        const bytes = arr.reduce((sum, x) => sum + (Number(x?.size) || 0), 0);
        done({ count: arr.length, bytes });
      };
      req.onerror = () => done({ count: 0, bytes: 0 });
    } catch (_) { done({ count: 0, bytes: 0 }); }
  });
}

export async function 清空图片缓存() {
  memoryUrlMap.forEach((url) => {
    try { URL.revokeObjectURL(url); } catch (_) {}
  });
  memoryUrlMap.clear();
  const db = await 打开库();
  if (!db) return true;
  return new Promise((resolve) => {
    const done = (ok) => { try { db.close(); } catch (_) {} resolve(ok); };
    try {
      const tx = db.transaction(STORE_IMAGES, 'readwrite');
      tx.objectStore(STORE_IMAGES).clear();
      tx.oncomplete = () => done(true);
      tx.onerror = () => done(false);
    } catch (_) { done(false); }
  });
}

export async function 检查远端资产清单() {
  const urls = 排好源表().map((h) => (h.raw
    ? `${h.prefix}${REPO}/main/cards/cyberwuxia/manifest.json?t=${Date.now()}`
    : `${h.prefix}${REPO}@main/cards/cyberwuxia/manifest.json?t=${Date.now()}`));
  for (const u of urls) {
    try {
      const res = await fetch(u, { cache: 'no-store' });
      if (!res || !res.ok) continue;
      const j = await res.json();
      if (j && j.card === 'cyberwuxia' && Array.isArray(j.files)) {
        return { ok: true, count: j.count, totalBytes: j.totalBytes, version: j.version || '1.0.0' };
      }
    } catch (_) {}
  }
  return { ok: false };
}

/** 渐进式挂载图片：先查内存/IDB，未命中则按 本地包 -> 多源 CDN 顺序尝试。 */
export function 挂载渐进图(img, file, opts = {}) {
  if (!img || !file) return;
  const clean = String(file).replace(/^\/+/, '');
  const onFail = typeof opts.onFail === 'function' ? opts.onFail : null;
  const onOk = typeof opts.onOk === 'function' ? opts.onOk : null;

  if (memoryUrlMap.has(clean)) {
    img.src = memoryUrlMap.get(clean);
    if (onOk) onOk(img);
    return;
  }

  const candidates = 构造候选地址表(clean);
  let idx = 0;
  let cancelled = false;

  const tryDirectFallback = () => {
    if (cancelled) return;
    if (idx >= candidates.length) {
      if (onFail) onFail(img);
      return;
    }
    const url = candidates[idx++];
    img.onerror = tryDirectFallback;
    img.onload = () => { if (onOk) onOk(img); };
    img.src = url;
  };

  if (typeof fetch !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    tryDirectFallback();
    return;
  }

  读图片缓存(clean).then((rec) => {
    if (cancelled) return;
    if (rec && rec.blob) {
      const objUrl = URL.createObjectURL(rec.blob);
      memoryUrlMap.set(clean, objUrl);
      img.onload = () => { if (onOk) onOk(img); };
      img.src = objUrl;
      return;
    }
    tryDirectFallback();
    // 异步静默补写 IDB 缓存（仅在在线环境有效）
    const remoteFirst = 构造远程地址(排好源表()[0], clean);
    fetch(remoteFirst, { cache: 'default' }).then((r) => {
      if (r && r.ok) return r.blob().then((b) => { if (b && b.size > 0) 写图片缓存(clean, b); });
    }).catch(() => {});
  }).catch(() => tryDirectFallback());

  return () => { cancelled = true; };
}

export function 释放所有图片对象URL() {
  memoryUrlMap.forEach((url) => {
    try { URL.revokeObjectURL(url); } catch (_) {}
  });
  memoryUrlMap.clear();
}
