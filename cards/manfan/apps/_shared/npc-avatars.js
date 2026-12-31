// ============================================================
// 迷宫饭 · 自定义角色（NPC）头像共享模块（阶段 A：URL / 相对路径）
//
// 职责：
//   1. localStorage['dmk:npcAvatars'] 存储与读取（键名按 角色slug 归一，原创 NPC 用去空白中文名）
//   2. 唯一真源 校验头像URL()（仅放行 http(s)://、/ 相对路径、data:image/(png|jpeg|jpg|webp|gif|avif);base64,）
//   3. 版本号与宿主事件派发（mz-npc-avatar-change），供沉浸指纹与实时重绘使用
//   4. 统一解析与挂载：自定义头像 → 原 头像地址(名) → 首字占位
//      自定义图严禁走 st-assets 备线与官方 IndexedDB images 缓存，onerror 平滑回退。
// ============================================================

import { 角色slug, 头像地址 } from '../../map-config.js';

export const NPC头像存储键 = 'dmk:npcAvatars';
export const NPC头像事件名 = 'mz-npc-avatar-change';
export const 自定义头像微提示 = '仅存于当前浏览器本地，作者无法查看且不知情；本卡不含原作官方头像，请自行确认所用图片的合规性。';

const 原型保留键 = new Set(['__proto__', 'constructor', 'prototype']);

let 版本号 = 0;
let 上次原始串 = null;
let 上次映射 = Object.create(null);
let 上次原始哈希 = '0';

function 取宿主(win) {
  if (win) return win;
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return typeof window !== 'undefined' ? window : globalThis;
}

function 计算短哈希(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** 校验头像 URL 白名单：仅放行 http(s)://、同源单斜杠 / 相对路径、常见位图 data:image/。 */
export function 校验头像URL(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^\/(?!\/)/.test(s)) return s;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(s)) return s;
  return '';
}

/** 角色键名归一：原作别名统一映射到 角色slug；原创 NPC 用去首尾空白后的中文名。 */
export function 归一角色键(名) {
  const clean = String(名 || '').trim();
  if (!clean || 原型保留键.has(clean)) return '';
  if (角色slug && Object.prototype.hasOwnProperty.call(角色slug, clean)) {
    const slug = String(角色slug[clean] || '').trim();
    if (slug && !原型保留键.has(slug)) return slug;
  }
  return clean;
}

function 读原始串(win) {
  try {
    const w = 取宿主(win);
    const v = w && w.localStorage ? w.localStorage.getItem(NPC头像存储键) : null;
    return typeof v === 'string' ? v : '';
  } catch (e) {
    return '';
  }
}

function 同步缓存(win) {
  const raw = 读原始串(win);
  if (raw === 上次原始串) return raw;
  上次原始串 = raw;
  上次原始哈希 = raw ? 计算短哈希(raw) : '0';
  const map = Object.create(null);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        Object.keys(parsed).forEach((k) => {
          const nk = 归一角色键(k);
          const nv = 校验头像URL(parsed[k]);
          if (nk && nv) map[nk] = nv;
        });
      }
    } catch (e) { /* 损坏 JSON 按空表处理 */ }
  }
  上次映射 = map;
  return raw;
}

function 写映射并通知(win, map) {
  const w = 取宿主(win);
  const out = Object.create(null);
  const keys = Object.keys(map || {});
  keys.forEach((k) => {
    const nk = 归一角色键(k);
    const nv = 校验头像URL(map[k]);
    if (nk && nv) out[nk] = nv;
  });
  const outKeys = Object.keys(out);
  try {
    if (w && w.localStorage) {
      if (outKeys.length > 0) w.localStorage.setItem(NPC头像存储键, JSON.stringify(out));
      else w.localStorage.removeItem(NPC头像存储键);
    }
  } catch (e) { /* 存储不可用时仍更新版本并通知 */ }
  上次原始串 = null;
  上次映射 = Object.create(null);
  上次原始哈希 = '0';
  版本号 += 1;
  try {
    if (w && typeof w.dispatchEvent === 'function') {
      const Ev = (w.Event || Event);
      w.dispatchEvent(new Ev(NPC头像事件名));
    }
  } catch (e) { /* 忽略派发失败 */ }
}

/** 读取全部有效的自定义角色头像映射（返回无原型浅拷贝）。 */
export function 读全部自定义头像(win) {
  同步缓存(win);
  const copy = Object.create(null);
  Object.keys(上次映射).forEach((k) => { copy[k] = 上次映射[k]; });
  return copy;
}

/** 读取单个角色的自定义头像 URL（无则返回空串）。 */
export function 读自定义头像(名, win) {
  const key = 归一角色键(名);
  if (!key) return '';
  同步缓存(win);
  return 上次映射[key] || '';
}

/** 返回自定义头像版本号 + 当前存储哈希，供沉浸楼层指纹使用。 */
export function 读自定义头像版本(win) {
  const raw = 同步缓存(win);
  return String(版本号) + ':' + (raw ? raw.length + ':' + 上次原始哈希 : '0');
}

/** 写入自定义角色头像；空串等价于恢复默认；非法 URL 拒绝写入。 */
export function 存自定义头像(名, url, win) {
  const key = 归一角色键(名);
  if (!key) return { ok: false, key: '', url: '', reason: 'empty-name' };
  const raw = String(url || '').trim();
  if (!raw) {
    恢复默认头像(名, win);
    return { ok: true, key, url: '' };
  }
  const clean = 校验头像URL(raw);
  if (!clean) return { ok: false, key, url: '', reason: 'invalid-url' };
  const map = 读全部自定义头像(win);
  map[key] = clean;
  写映射并通知(win, map);
  return { ok: true, key, url: clean };
}

/** 删除单个角色的自定义头像，恢复内置默认图或首字占位。 */
export function 恢复默认头像(名, win) {
  const key = 归一角色键(名);
  if (!key) return { ok: false, key: '', changed: false };
  const map = 读全部自定义头像(win);
  const had = Object.prototype.hasOwnProperty.call(map, key);
  if (had) {
    delete map[key];
    写映射并通知(win, map);
  }
  return { ok: true, key, changed: had };
}

/** 统一解析角色头像优先级：自定义头像 → 原 头像地址(名) → 首字占位。 */
export function 解析角色头像(名, win) {
  const key = 归一角色键(名);
  const customUrl = 读自定义头像(名, win);
  const defaultUrl = 头像地址(名) || '';
  return {
    key,
    customUrl,
    defaultUrl,
    url: customUrl || defaultUrl || '',
    isCustom: !!customUrl,
  };
}

/**
 * 将角色头像安全挂载到容器元素：
 *   · 自定义 URL 跳过 挂载弹性图()（不拼 st-assets 备线、不写官方 IndexedDB 缓存）
 *   · 自定义图加载失败平滑回退到默认官方图（若有），再失败回退首字占位
 */
export function 挂载角色头像图({ 容器, 名, 元素, 清空, win, 挂载弹性图, loading = 'lazy' }) {
  const info = 解析角色头像(名, win);
  const 首字 = String(名 || '？').slice(0, 1);

  const 退回首字 = () => {
    清空(容器);
    容器.textContent = 首字;
  };

  const 挂默认 = (defUrl) => {
    const fb = 元素('img');
    fb.alt = String(名 || '');
    fb.loading = loading;
    fb.decoding = 'async';
    fb.setAttribute('data-avatar-source', 'default');
    清空(容器);
    容器.appendChild(fb);
    挂载弹性图(fb, defUrl, { 回调失败: 退回首字, win });
  };

  if (info.isCustom) {
    const img = 元素('img');
    img.alt = String(名 || '');
    img.loading = loading;
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.setAttribute('data-avatar-source', 'custom');
    let handled = false;
    const 处理失败 = () => {
      if (handled) return;
      handled = true;
      if (info.defaultUrl) 挂默认(info.defaultUrl);
      else 退回首字();
    };
    img.onerror = 处理失败;
    img.addEventListener('error', 处理失败);
    清空(容器);
    容器.appendChild(img);
    img.src = info.customUrl;
    return info;
  }

  if (info.defaultUrl) {
    挂默认(info.defaultUrl);
    return info;
  }

  退回首字();
  return info;
}
