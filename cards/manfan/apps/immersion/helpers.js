// ============================================================
// 迷宫饭 · 沉浸模式 · 读写持久化、对白解析与 DOM 纯辅助函数
// ============================================================

import { 深度名 } from '../../adapter.js';
import { 角色slug } from '../../map-config.js';
import { 主页表 } from '../_shared/pages.js';
import { 隐藏球样式ID, 字体样式ID, 场景亮度映射, 场景背景映射, 图标SVG, 隐藏球规则 } from './styles.js';

export const 模式键 = 'dmk:mode';
export const 主题键 = 'dmk:theme';
export const 玩家头像键 = 'dmk:playerAvatar';
export const 沉浸页键 = 'dmk:immersion:page';
export const 楼数键 = 'dmk:immersion:pageSize';
export const 楼数档位 = [5, 10, 20, 50];
export const 默认每页楼数 = 10;
export const 全部页签 = ['剧情'].concat(主页表);

export function 宿主() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域 */ }
  return window;
}

export function 挂载字体(doc) {
  try {
    if (doc.getElementById(字体样式ID)) return;
    const hosts = [
      'https://testingcf.jsdelivr.net/npm/',
      'https://gcore.jsdelivr.net/npm/',
      'https://cdn.jsdelivr.net/npm/',
      'https://fastly.jsdelivr.net/npm/',
    ];
    const pkg = '@fontsource/crimson-pro@5.2.5/700.css';
    let idx = 0;
    const link = doc.createElement('link');
    link.id = 字体样式ID;
    link.rel = 'stylesheet';
    link.href = hosts[0] + pkg;
    link.addEventListener('error', function () {
      idx += 1;
      if (idx < hosts.length) link.href = hosts[idx] + pkg;
      else if (link.parentNode) link.parentNode.removeChild(link);
    });
    (doc.head || doc.documentElement).appendChild(link);
  } catch (e) { /* 离线自动回退系统衬线 */ }
}

export function 读当前角色键(win) {
  try {
    const st = (win.SillyTavern && typeof win.SillyTavern.getContext === 'function')
      ? win.SillyTavern
      : ((typeof window !== 'undefined' && window.SillyTavern && typeof window.SillyTavern.getContext === 'function') ? window.SillyTavern : null);
    if (!st) return undefined;
    const ctx = st.getContext();
    if (!ctx) return undefined;
    if (ctx.groupId) return 'g:' + String(ctx.groupId);
    if (ctx.characterId !== undefined && ctx.characterId !== null && ctx.characterId !== '') {
      const ch = ctx.characters && ctx.characters[ctx.characterId];
      return 'c:' + String((ch && ch.avatar) || ctx.characterId);
    }
    return '';
  } catch (e) {
    return undefined;
  }
}

export function 校验头像URL(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^\/(?!\/)/.test(s)) return s;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(s)) return s;
  return '';
}

export function 计算哈希(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export function 统计元素(el, sel) {
  try { return el && el.querySelectorAll ? el.querySelectorAll(sel).length : 0; } catch (e) { return 0; }
}

export function 计算楼层指纹(mesEl, 玩家头像) {
  const mesid = (mesEl && mesEl.getAttribute && mesEl.getAttribute('mesid')) || '';
  const isUser = (mesEl && mesEl.getAttribute && mesEl.getAttribute('is_user')) || '';
  const txt = String((mesEl && mesEl.textContent) || '');
  const cgN = 统计元素(mesEl, 'figure[data-id]');
  const qN = 统计元素(mesEl, '.mz-qw, .custom-mz-qw');
  const dN = 统计元素(mesEl, '.mz-d, .custom-mz-d');
  const sig = mesid + '|' + isUser + '|' + (玩家头像 || '') + '|' + cgN + ',' + qN + ',' + dN + '|' + txt;
  return txt.length + ':' + 计算哈希(sig);
}

export function 读玩家头像(win) {
  try { return 校验头像URL(win.localStorage.getItem(玩家头像键)); } catch (e) { return ''; }
}

export function 存玩家头像(win, url) {
  const clean = 校验头像URL(url);
  try {
    if (clean) win.localStorage.setItem(玩家头像键, clean);
    else win.localStorage.removeItem(玩家头像键);
  } catch (e) { /* 忽略 */ }
  return clean;
}

export function 读记忆页(win) {
  try {
    const v = win.localStorage.getItem(沉浸页键) || '';
    return 全部页签.includes(v) ? v : '剧情';
  } catch (e) { return '剧情'; }
}

export function 存记忆页(win, p) {
  try { win.localStorage.setItem(沉浸页键, p); } catch (e) { /* 忽略 */ }
}

export function 读每页楼数(win) {
  try {
    const n = Number(win.localStorage.getItem(楼数键));
    return 楼数档位.includes(n) ? n : 默认每页楼数;
  } catch (e) { return 默认每页楼数; }
}

export function 存每页楼数(win, n) {
  const v = 楼数档位.includes(Number(n)) ? Number(n) : 默认每页楼数;
  try { win.localStorage.setItem(楼数键, String(v)); } catch (e) { /* 忽略 */ }
  return v;
}

export function 三级地点文本(世界) {
  const 位 = (世界 && 世界.位置) || {};
  const parts = [位.大区域, 位.小区域, 位.小地点].filter(Boolean);
  return parts.length ? parts : ['位置未定'];
}

export function 深度徽章字(深度) {
  if (深度 === '黄金之乡') return '黄金之乡';
  if (深度 === '无' || 深度 === undefined || 深度 === null || 深度 === '') return '地面';
  return 'B' + String(深度);
}

export function 提取背景信息(世界) {
  if (!世界) return { key: '', url: '', tone: 'dark' };
  const key = 世界.深度 === '黄金之乡' ? '黄金之乡' : (世界.深度 && 世界.深度 !== '无' ? 'B' + 世界.深度 : (世界.位置 && 世界.位置.大区域) || '');
  return {
    key,
    url: 场景背景映射[key] || '',
    tone: 场景亮度映射[key] || 'dark',
  };
}

const 对白正则 = /^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/;

const 跳过类名列表 = [
  'mz-sb',
  'mz-var',
  'TH-render',
  'TH-collapse-code-block-button',
  'TH-code-block',
  'code-block-wrapper',
  'code-block-header',
  'code-copy',
  'mes_code',
  'mes_iframe',
];

export const 跳过子选择器 = [
  'figure[data-id]', '.mz-cgw', '.custom-mz-cgw', '.mz-qw', '.custom-mz-qw', '.mz-d', '.custom-mz-d',
  'pre', 'iframe', 'style', 'script', 'textarea', 'noscript',
].concat(跳过类名列表.flatMap((c) => ['.' + c, '.custom-' + c])).join(', ');

let 角色名单缓存键 = '';
let 角色名单缓存值 = [];

export function 收集已知角色名(人物表, 在场表) {
  const 键 = (人物表 ? Object.keys(人物表).join('\x01') : '') + '\x02' + (在场表 ? Object.keys(在场表).join('\x01') : '');
  if (角色名单缓存值.length && 键 === 角色名单缓存键) return 角色名单缓存值;
  const 集合 = new Set();
  Object.keys(角色slug || {}).forEach((k) => { if (k) 集合.add(k); });
  if (人物表) Object.keys(人物表).forEach((k) => { if (k) 集合.add(k); });
  if (在场表) Object.keys(在场表).forEach((k) => { if (k) 集合.add(k); });
  角色名单缓存键 = 键;
  角色名单缓存值 = Array.from(集合).sort((a, b) => b.length - a.length);
  return 角色名单缓存值;
}

export function 查最早角色名(片段, 名单, 最大偏移) {
  let 命中 = '';
  let 最早 = Infinity;
  let 最长 = 0;
  for (let i = 0; i < 名单.length; i++) {
    const 名 = 名单[i];
    const idx = 片段.indexOf(名);
    if (idx < 0 || idx > 最大偏移) continue;
    if (idx < 最早 || (idx === 最早 && 名.length > 最长)) {
      最早 = idx;
      最长 = 名.length;
      命中 = 名;
    }
  }
  return 命中;
}

export function 解析对白行(line, 人物表, 在场表, 预设名单) {
  const t = String(line || '').trim();
  if (!t) return null;
  const m1 = t.match(对白正则);
  if (m1 && 是已知角色(m1[1], 人物表, 在场表)) {
    return { speaker: m1[1], content: m1[2], mixed: false };
  }
  const 名单 = 预设名单 || 收集已知角色名(人物表, 在场表);
  if (!名单.length) return null;

  const openRe = /[「『“"]/;
  const closeRe = /[」』”"]/;
  const openMatch = t.match(openRe);
  if (!openMatch) return null;
  const openIdx = openMatch.index;

  /* 规则 2：段首角色名 + 动作 + 冒号 + 引号对白（例：玛露希尔深吸一口气……喊了一句：“莱欧斯！”） */
  if (openIdx > 0) {
    const prefix = t.slice(0, openIdx).replace(/\s+$/, '');
    if (/[：:]$/.test(prefix) && closeRe.test(t.slice(openIdx + 1))) {
      for (let i = 0; i < 名单.length; i++) {
        const 名 = 名单[i];
        if (prefix.startsWith(名)) {
          return { speaker: 名, content: t, mixed: true };
        }
      }
    }
    return null;
  }

  /* 规则 3：引号起头 + 句中/句尾归属（例：“他没买干粮。”齐尔查克……，“别理他。”） */
  const rest = t.slice(1);
  const closeMatch = rest.match(closeRe);
  if (!closeMatch) return null;
  const tail = rest.slice(closeMatch.index + 1);
  if (!tail.trim()) return null;
  const nextOpen = tail.search(openRe);
  const gap = (nextOpen >= 0 ? tail.slice(0, nextOpen) : tail).trim();
  if (!gap) return null;
  const hit = 查最早角色名(gap, 名单, 18);
  if (!hit) return null;
  return { speaker: hit, content: t, mixed: true };
}

export function 是代码提示文本(txt) {
  const s = String(txt || '').trim();
  if (!s) return false;
  if (/^变量结算\s*·\s*(?:完成|进行中)$/.test(s)) return true;
  if (/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(s) && s.length < 80) return true;
  if (/^<div\s+class=["']mz-sb["']/i.test(s)) return true;
  if (/^function\s+扫\s*\(\)/.test(s)) return true;
  return false;
}

export function 节点匹配类(el, name) {
  if (!el || !el.classList) return false;
  return el.classList.contains(name) || el.classList.contains('custom-' + name);
}

export function 是前端代码块节点(node, tag) {
  if (tag === 'STYLE' || tag === 'SCRIPT' || tag === 'PRE' || tag === 'IFRAME' || tag === 'TEXTAREA' || tag === 'NOSCRIPT') {
    return true;
  }
  for (let i = 0; i < 跳过类名列表.length; i++) {
    if (节点匹配类(node, 跳过类名列表[i])) return true;
  }
  if (tag === 'CODE') {
    const c = String(node.textContent || '');
    if (/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(c)) return true;
  }
  if (是代码提示文本(node.textContent)) return true;
  return false;
}

export function 是已知角色(名, 人物表, 在场表) {
  const n = String(名 || '').trim();
  if (!n) return false;
  if (角色slug[n]) return true;
  if (人物表 && 人物表[n]) return true;
  if (在场表 && 在场表[n]) return true;
  return false;
}

export function 元素生成(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

export function 静态图标(doc, 名) {
  const span = 元素生成(doc, 'span');
  span.style.display = 'inline-flex';
  span.innerHTML = 图标SVG[名] || '';
  return span.firstChild || span;
}

export function 清空节点(n) {
  while (n.firstChild) n.removeChild(n.firstChild);
}

export function 挂载隐藏球样式(doc) {
  if (doc.getElementById(隐藏球样式ID)) return;
  const st = doc.createElement('style');
  st.id = 隐藏球样式ID;
  st.textContent = 隐藏球规则;
  (doc.head || doc.documentElement || doc.body).appendChild(st);
}

export function 切到原生模式() {
  const win = 宿主();
  try { win.localStorage.setItem(模式键, 'native'); } catch (e) { /* 忽略 */ }
  if (win.__DMK_IMMERSION__) win.__DMK_IMMERSION__.隐藏();
  try { win.dispatchEvent(new (win.Event || Event)('mz-mode-change')); } catch (e) { /* 忽略 */ }
}
