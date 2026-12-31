// ============================================================
// 迷宫饭 · 冒险面板外壳（v2：冷素白宣纸 / 深石青蓝洗底 · 斜切构图）
//
// 双模式入口：
//   · 原生模式：保留双悬浮球与本抽屉面板（日/夜双主题）
//   · 沉浸模式：按需动态加载 ../immersion/index.js，隐藏双悬浮球并原位复用 _shared/pages.js
//
// 约束（sillytavern-embedded-ui）：
//   · 模型/用户内容一律 textContent，不用 innerHTML 拼动态值
//   · 单例、防重复挂载；销毁完整解绑监听与清理 DOM
//   · 双主题 data-theme 只挂在 #dmk-root 上，不污染宿主 :root
//   · 100vh + 100dvh 回退 + safe-area-inset
//   · 键盘可用：Esc 关闭、Focus 可见
// ============================================================

import { 样式Token } from '../_shared/tokens.js';
import * as 交互 from '../_shared/interaction.js';
import { 骰子已开, 设骰子开关, 挂载骰子, 销毁骰子, 读池, 掷一轮, 订阅骰池 } from '../../dice.js';
import { 销毁快掷弹窗, 构建暗骰池预览块, 挂载宿主快捷入口, 卸载宿主快捷入口 } from '../_shared/quick-actions.js';
import { 主页表, 页面样式, 创建页面渲染器, 创建灯箱控制器 } from '../_shared/pages.js';
import { 构建离线与更新块 } from '../_shared/asset-resilience.js';
import { 获取音频引擎, 构建音频控制块, 设为音频活跃, 销毁音频, 更新音频场景 } from '../_shared/audio.js';
import { NPC头像事件名 } from '../_shared/npc-avatars.js';

const 根ID = 'dmk-root';
const 胶囊ID = 'dmk-capsule';
const 位置键 = 'dmk:shell:pos';
const 页面键 = 'dmk:shell:page';
const 主题键 = 'dmk:theme';
const 模式键 = 'dmk:mode';

const 图标SVG = {
  锅: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',
  日: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',
  夜: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  齿轮: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  关: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

const 样式 = `
#${根ID}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${根ID}[data-theme="dark"]{color-scheme:dark}
#${根ID}[data-theme="light"]{color-scheme:light}
#${根ID} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${胶囊ID}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${胶囊ID}:active{cursor:grabbing}
#${胶囊ID}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${胶囊ID} svg{width:20px;height:20px;display:block;pointer-events:none}

/* ===== 整幅幕布（日间清透冷素白 / 夜间深石青蓝洗底） ===== */
.dmk-scrim{position:fixed;inset:0;pointer-events:none;
  background-color:var(--canvas);background-image:var(--grain),var(--veil);
  backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  opacity:0;visibility:hidden;transition:opacity 180ms ease,visibility 180ms}
.dmk-scrim::before{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(520px 360px at 96% 8%,var(--splash-a),transparent 65%),
             radial-gradient(480px 320px at 4% 94%,var(--splash-b),transparent 65%)}
.dmk-scrim.dmk-on{opacity:1;visibility:visible;pointer-events:auto}

/* 超大号水印底字 */
.dmk-wm{position:fixed;right:26px;bottom:-18px;pointer-events:none;user-select:none;
  font:700 clamp(78px,15vw,186px)/.9 var(--serif);letter-spacing:.12em;
  color:var(--wm-color);font-style:italic;transform:rotate(-2deg);
  opacity:0;transition:opacity 180ms ease}
.dmk-wm.dmk-on{opacity:1}

/* ===== 主舞台（固定视口高度防切页签顶栏上下跳；inset:0 + margin:auto 免 transform 半像素模糊） ===== */
.dmk-drawer{position:fixed;inset:0;margin:auto;
  width:min(1040px,calc(100vw - 148px));
  height:min(760px,calc(100vh - 56px));
  height:min(760px,calc(100dvh - 56px));
  display:flex;flex-direction:column;gap:12px;color:var(--ink);
  opacity:0;visibility:hidden;pointer-events:none;
  transition:opacity 160ms ease,visibility 160ms}
.dmk-drawer.dmk-on{opacity:1;visibility:visible;pointer-events:auto}

/* ===== 顶部无标题：浮空斜切缎带 + 沉浸切换 + 日/夜/齿轮/关闭 ===== */
.dmk-top{display:flex;align-items:flex-end;gap:10px;border-bottom:1px solid var(--hairline-strong);
  padding-bottom:6px;flex:0 0 auto}
.dmk-tabs{display:flex;align-items:flex-end;gap:6px;flex:1;overflow-x:auto;
  -webkit-overflow-scrolling:touch;scrollbar-width:none}
.dmk-tabs::-webkit-scrollbar{display:none}
.dmk-tab{flex:0 0 auto;border:0;min-height:36px;padding:7px 22px 6px;cursor:pointer;white-space:nowrap;
  background:var(--tab-idle);color:var(--tab-idle-ink);
  font:600 15px/1.1 var(--serif);letter-spacing:.14em;
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  transition:background 120ms,color 120ms,transform 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-tab:hover{background:var(--teal);color:var(--teal-ink);transform:translateY(-1px)}
.dmk-tab[aria-selected="true"]{background:var(--crimson);color:var(--crimson-ink);
  padding:9px 26px 8px;font-size:16px;font-weight:700;transform:translateY(-1px) rotate(-1deg)}

.dmk-tools{display:flex;gap:6px;flex:0 0 auto;margin-left:auto;align-items:center}
.dmk-mode-btn{height:36px;flex:0 0 auto;padding:0 12px;border:1px solid var(--crimson);
  background:transparent;color:var(--crimson);cursor:pointer;
  font:700 12.5px/1 var(--serif);letter-spacing:.12em;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  transition:background 120ms,color 120ms;white-space:nowrap;
  -webkit-tap-highlight-color:transparent}
.dmk-mode-btn:hover{background:var(--crimson);color:var(--crimson-ink)}
.dmk-ico,.dmk-gear,.dmk-close{width:36px;height:36px;flex:0 0 auto;
  border:1px solid var(--hairline-strong);background:var(--slip);color:var(--ink);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;
  clip-path:polygon(16% 0,100% 0,100% 84%,84% 100%,0 100%,0 16%);
  transition:background 120ms,color 120ms,border-color 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-ico:hover,.dmk-gear:hover,.dmk-close:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
.dmk-ico svg,.dmk-gear svg,.dmk-close svg{width:16px;height:16px;display:block;pointer-events:none}

/* ===== GM 锐评（始终展开、不折叠） ===== */
.dmk-gm{display:flex;align-items:baseline;gap:12px;flex:0 0 auto;
  padding:5px 18px 5px 10px;align-self:flex-start;max-width:100%;
  background:var(--slip);border-left:4px solid var(--crimson);box-shadow:var(--panel-shadow);
  clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
.dmk-gm b{font:700 11.5px var(--serif);letter-spacing:.14em;color:var(--crimson);white-space:nowrap;
  padding:1px 6px;border:1px solid var(--crimson);transform:skewX(-8deg)}
.dmk-gm span{font:600 13.5px/1.55 var(--serif);color:var(--ink);word-break:break-word}

/* ===== 正文滚动画布（4px 细滚动条） ===== */
.dmk-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:6px 6px 14px;min-height:0;
  scrollbar-width:thin;scrollbar-color:var(--crimson) transparent}
.dmk-body::-webkit-scrollbar{width:4px;height:4px}
.dmk-body::-webkit-scrollbar-thumb{background:var(--crimson);border-radius:2px}
.dmk-body::-webkit-scrollbar-track{background:transparent}

/* ===== 设置覆盖层（独立全屏遮罩 + margin:auto 居中 + 粘性顶栏，避免移动端视口偏移裁掉 ×） ===== */
.dmk-set-scrim{position:fixed;inset:0;z-index:2147483645;pointer-events:auto;
  display:flex;flex-direction:column;overflow-y:auto;-webkit-overflow-scrolling:touch;
  padding:max(16px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px))
          max(16px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
  background:rgba(6,10,14,.58);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}
.dmk-set{position:relative;margin:auto;width:min(420px,100%);max-height:100%;overflow:auto;
  background:var(--slip);color:var(--ink);border-top:4px solid var(--crimson);
  box-shadow:var(--panel-shadow);display:none;flex-direction:column}
.dmk-set.dmk-on{display:flex}
.dmk-set-hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;
  padding:12px 16px;background:var(--ribbon);color:var(--ribbon-ink)}
.dmk-set-hd b{font:700 14.5px var(--serif);letter-spacing:.12em}
.dmk-set-tabs{display:flex;gap:0;background:var(--slip);border-bottom:1px solid var(--hairline-strong);padding:0 12px}
.dmk-set-tab{flex:1;min-height:36px;padding:6px 4px;border:0;border-bottom:2px solid transparent;background:transparent;
  color:var(--ink-3,var(--ink-2));font:700 12.5px/1.2 var(--serif);letter-spacing:.06em;cursor:pointer;white-space:nowrap;
  transition:color 120ms,border-color 120ms;-webkit-tap-highlight-color:transparent}
.dmk-set-tab:hover{color:var(--ink)}
.dmk-set-tab[aria-selected="true"]{color:var(--crimson);border-bottom-color:var(--crimson)}
.dmk-set-bd{padding:12px 16px 16px}
.dmk-set-pane{display:none;flex-direction:column;gap:8px}
.dmk-set-pane.is-active{display:flex}
.dmk-set .dmk-row{align-items:center;justify-content:space-between}
.dmk-set .dmk-row .v{text-align:right}
.dmk-switch{width:52px;height:30px;border-radius:15px;border:1px solid var(--hairline-strong);
  background:var(--tint);position:relative;cursor:pointer;flex:0 0 auto;padding:0;
  -webkit-tap-highlight-color:transparent}
.dmk-switch::after{content:"";position:absolute;top:2px;left:2px;width:24px;height:24px;
  border-radius:50%;background:var(--ink-2);transition:left 120ms ease}
.dmk-switch.dmk-on{background:var(--ok);border-color:var(--ok)}
.dmk-switch.dmk-on::after{left:24px;background:#fff}

/* ===== 手机端（<760px）：无边框铺满 + 顶栏 5 导航 ===== */
@media(max-width:759px){
  .dmk-drawer{width:auto;height:auto;max-height:none;inset:0;margin:0;
    transform:none;gap:8px;
    padding:max(10px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px))
            max(10px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
    background-color:var(--canvas);background-image:var(--grain),var(--veil)}
  .dmk-drawer.dmk-on{transform:none}
  .dmk-wm{display:none}
  .dmk-top{gap:6px 8px;padding-bottom:6px;align-items:center;flex-wrap:wrap}
  .dmk-tabs{display:flex;flex-wrap:wrap;gap:4px 6px;flex:1 1 auto;overflow:visible;align-items:center}
  .dmk-tab{padding:5px 11px;font-size:13px;letter-spacing:.04em;min-height:32px;text-align:center;
    clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%)}
  .dmk-tab[aria-selected="true"]{padding:5px 13px;font-size:13px;transform:none}
  .dmk-tools{gap:4px;margin-left:auto}
  .dmk-mode-btn{height:30px;padding:0 9px;font-size:12px;letter-spacing:.06em}
  .dmk-ico,.dmk-gear,.dmk-close{width:30px;height:30px}
  .dmk-ico svg,.dmk-gear svg,.dmk-close svg{width:14px;height:14px}
  .dmk-gm{font-size:12.5px;padding:4px 12px 4px 8px}
  .dmk-body{flex:1;padding:2px 0 18px;scrollbar-width:none}
  .dmk-body::-webkit-scrollbar{display:none}
}
`;

let 单例 = null;

function 宿主() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return window;
}

function 读当前角色键(win) {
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

function 元素(标签, 类名, 文本) {
  const n = 宿主().document.createElement(标签);
  if (类名) n.className = 类名;
  if (文本 !== undefined && 文本 !== null) n.textContent = String(文本);
  return n;
}

function 静态图标(名) {
  const span = 元素('span');
  span.style.display = 'inline-flex';
  span.innerHTML = 图标SVG[名] || '';
  return span.firstChild || span;
}

function 清空(n) {
  while (n.firstChild) n.removeChild(n.firstChild);
}

function 读位置() {
  try {
    const raw = 宿主().localStorage.getItem(位置键);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p.x === 'number' && typeof p.y === 'number') return p;
    }
  } catch (e) { /* 默认 */ }
  return { x: 0.96, y: 0.42 };
}

function 存位置(p) {
  try { 宿主().localStorage.setItem(位置键, JSON.stringify(p)); } catch (e) { /* 忽略 */ }
}

function 读主题() {
  try { return 宿主().localStorage.getItem(主题键) === 'dark' ? 'dark' : 'light'; }
  catch (e) { return 'light'; }
}

function 存主题(v) {
  try { 宿主().localStorage.setItem(主题键, v === 'dark' ? 'dark' : 'light'); } catch (e) { /* 忽略 */ }
}

function 读记忆页() {
  try {
    const v = 宿主().localStorage.getItem(页面键) || '';
    if (v === '角色' || v === '里程碑') return '玩家';
    if (v === '传闻') return '世界';
    return 主页表.includes(v) ? v : '';
  } catch (e) { return ''; }
}

function 存记忆页(键) {
  try { 宿主().localStorage.setItem(页面键, 键); } catch (e) { /* 忽略 */ }
}

function 读模式(win) {
  try { return win.localStorage.getItem(模式键) === 'immersion' ? 'immersion' : 'native'; }
  catch (e) { return 'native'; }
}

/* ---------------- 挂载 ---------------- */

export function 挂载() {
  const win = 宿主();
  const 旧 = win.__DMK_SHELL__;
  if (旧) {
    if (win.document.getElementById(根ID)) return 旧;
    旧.销毁();
  }
  const doc = win.document;

  const root = 元素('div');
  root.id = 根ID;
  const style = 元素('style');
  style.textContent = 样式Token + '\n' + 页面样式 + '\n' + 样式;
  root.appendChild(style);

  const 状态 = {
    开: false,
    页: 读记忆页() || '玩家',
    主题: 读主题(),
    骰子: 骰子已开(),
    滚: 0,
    地图视图: '迷宫',      // 双端默认先看迷宫剖面
    地图缩放: 100,
    选中地点: null,
    手机玩家页: '状态',
    手机世界页: '地图',
    手机料理页: '灶台',
    灶台主材: '',
    灶台辅材: '无',
    灶台做法: 交互.做法清单[0] || '煮',
  };

  function 应用主题(t, 通知) {
    状态.主题 = t === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', 状态.主题);
    if (主题钮) {
      清空(主题钮);
      主题钮.appendChild(静态图标(状态.主题 === 'dark' ? '日' : '夜'));
      主题钮.title = 状态.主题 === 'dark' ? '切换日间' : '切换夜间';
      主题钮.setAttribute('aria-label', 主题钮.title);
    }
    if (通知) {
      存主题(状态.主题);
      try { win.dispatchEvent(new (win.Event || Event)('mz-theme-change')); } catch (e) { /* 忽略 */ }
    }
  }

  /* 悬浮球 */
  const 胶囊 = 元素('button', null);
  胶囊.id = 胶囊ID;
  胶囊.title = '打开迷宫饭面板';
  胶囊.setAttribute('aria-label', '打开迷宫饭面板');
  胶囊.appendChild(静态图标('锅'));
  root.appendChild(胶囊);

  /* 幕布 + 水印 + 舞台 */
  const scrim = 元素('div', 'dmk-scrim');
  const 水印 = 元素('div', 'dmk-wm', 状态.页);
  const 抽屉 = 元素('div', 'dmk-drawer');
  抽屉.setAttribute('role', 'dialog');
  抽屉.setAttribute('aria-modal', 'true');
  抽屉.setAttribute('aria-label', '迷宫饭');
  root.appendChild(scrim);
  root.appendChild(水印);
  root.appendChild(抽屉);

  /* 顶栏（无标题：5 导航 + 沉浸切换 + 日/夜 + 齿轮 + 关闭） */
  const top = 元素('div', 'dmk-top');
  const tabs = 元素('div', 'dmk-tabs');
  tabs.setAttribute('role', 'tablist');
  const tools = 元素('div', 'dmk-tools');
  const 沉浸钮 = 元素('button', 'dmk-mode-btn', '沉浸');
  沉浸钮.type = 'button';
  沉浸钮.title = '进入全屏沉浸模式';
  沉浸钮.setAttribute('aria-label', '进入全屏沉浸模式');
  const 主题钮 = 元素('button', 'dmk-ico');
  const gear = 元素('button', 'dmk-gear');
  gear.title = '设置';
  gear.setAttribute('aria-label', '设置');
  gear.appendChild(静态图标('齿轮'));
  const close = 元素('button', 'dmk-close');
  close.title = '关闭';
  close.setAttribute('aria-label', '关闭面板');
  close.appendChild(静态图标('关'));
  tools.appendChild(沉浸钮);
  tools.appendChild(主题钮);
  tools.appendChild(gear);
  tools.appendChild(close);
  top.appendChild(tabs);
  top.appendChild(tools);

  /* GM 锐评（始终展开、不折叠；空则隐藏） */
  const gmBar = 元素('div', 'dmk-gm');
  gmBar.appendChild(元素('b', null, 'GM'));
  const gmText = 元素('span');
  gmBar.appendChild(gmText);

  const body = 元素('div', 'dmk-body dmk-pages-scope');
  抽屉.appendChild(top);
  抽屉.appendChild(gmBar);
  抽屉.appendChild(body);
  doc.body.appendChild(root);

  /* 共享灯箱与共享五页渲染器 */
  const 灯箱 = 创建灯箱控制器({ root, 元素, 清空 });
  const 页面渲染器 = 创建页面渲染器({
    win,
    容器: body,
    根容器: root,
    状态,
    请求渲染: 渲染,
    切页: function (页名) {
      状态.页 = 页名;
      存记忆页(页名);
      body.scrollTop = 0;
      渲染();
    },
    元素,
    清空,
    开灯箱: 灯箱.开灯箱,
  });

  应用主题(状态.主题, false);
  挂载宿主快捷入口(win, doc);
  获取音频引擎(win);

  主题钮.addEventListener('click', function () {
    应用主题(状态.主题 === 'dark' ? 'light' : 'dark', true);
    if (设置层) 刷新设置主题字();
  });

  async function 进入沉浸模式() {
    if (已销毁 || 已隐藏) return;
    try { win.localStorage.setItem(模式键, 'immersion'); } catch (e) { /* 忽略 */ }
    开合(false);
    try {
      const mod = await import('../immersion/index.js');
      const im = mod && typeof mod.挂载沉浸 === 'function' ? mod.挂载沉浸() : win.__DMK_IMMERSION__;
      if (im && typeof im.显示 === 'function') {
        im.显示();
        try { win.dispatchEvent(new (win.Event || Event)('mz-mode-change')); } catch (e) { /* 忽略 */ }
        return;
      }
      throw new Error('沉浸模块未返回挂载接口');
    } catch (e) {
      try { win.localStorage.setItem(模式键, 'native'); } catch (err) { /* 忽略 */ }
      if (doc.body.getAttribute('data-dmk-mode') === 'immersion') {
        doc.body.removeAttribute('data-dmk-mode');
      }
      交互.轻提示('沉浸模式加载失败，已保留原生模式。');
      console.warn('[迷宫饭·前端] 沉浸模式加载失败：', e && e.message);
    }
  }

  沉浸钮.addEventListener('click', 进入沉浸模式);

  const 同步模式 = function () {
    if (已销毁) return;
    const isIm = 读模式(win) === 'immersion';
    if (isIm && 状态.开) 开合(false);
    if (!isIm) 摆放();
  };
  try { win.addEventListener('mz-mode-change', 同步模式); } catch (e) { /* 忽略 */ }

  /* ---- 胶囊拖动（44×44 + resize 夹取） ---- */
  const 尺寸 = 44, 半 = 22, 留边 = 6;
  let 缩放计时 = null, 缩放处理 = null, 摆放 = function () {};
  let 已隐藏 = false, 已销毁 = false;
  (function () {
    const 位 = 读位置();
    const 夹取 = function (l, t) {
      const W = win.innerWidth || 1280, H = win.innerHeight || 800;
      return { l: Math.max(留边, Math.min(W - 尺寸 - 留边, l)), t: Math.max(留边, Math.min(H - 尺寸 - 留边, t)) };
    };
    摆放 = function () {
      const W = win.innerWidth || 1280, H = win.innerHeight || 800;
      const p = 夹取(位.x * W - 半, 位.y * H - 半);
      胶囊.style.left = p.l + 'px';
      胶囊.style.top = p.t + 'px';
    };
    摆放();
    缩放处理 = function () {
      if (已隐藏 || 已销毁) return;
      clearTimeout(缩放计时);
      缩放计时 = setTimeout(摆放, 120);
    };
    try { win.addEventListener('resize', 缩放处理); } catch (e) { /* 忽略 */ }
    let 拖 = null;
    胶囊.addEventListener('pointerdown', function (e) {
      拖 = { x: e.clientX, y: e.clientY, l: parseFloat(胶囊.style.left) || 0, t: parseFloat(胶囊.style.top) || 0, moved: false };
      try { 胶囊.setPointerCapture(e.pointerId); } catch (err) { /* 老浏览器 */ }
    });
    胶囊.addEventListener('pointermove', function (e) {
      if (!拖) return;
      const dx = e.clientX - 拖.x, dy = e.clientY - 拖.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) 拖.moved = true;
      const p = 夹取(拖.l + dx, 拖.t + dy);
      胶囊.style.left = p.l + 'px';
      胶囊.style.top = p.t + 'px';
    });
    胶囊.addEventListener('pointerup', function () {
      if (!拖) return;
      if (拖.moved) {
        const W = win.innerWidth || 1280, H = win.innerHeight || 800;
        const p = 夹取(parseFloat(胶囊.style.left) || 0, parseFloat(胶囊.style.top) || 0);
        胶囊.style.left = p.l + 'px';
        胶囊.style.top = p.t + 'px';
        位.x = (p.l + 半) / W;
        位.y = (p.t + 半) / H;
        存位置(位);
      } else {
        开合(!状态.开);
      }
      拖 = null;
    });
    胶囊.addEventListener('pointercancel', function () { 拖 = null; });
    胶囊.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); 开合(!状态.开); }
    });
  })();

  function 开合(开) {
    if (已销毁 || (已隐藏 && 开)) return;
    状态.开 = 开;
    抽屉.classList.toggle('dmk-on', 开);
    scrim.classList.toggle('dmk-on', 开);
    水印.classList.toggle('dmk-on', 开);
    if (开) {
      try { win.dispatchEvent(new (win.Event || Event)('mz-jsz-close')); } catch (e) { /* 忽略 */ }
      渲染();
      try { 抽屉.setAttribute('tabindex', '-1'); 抽屉.focus(); } catch (e) { /* 忽略 */ }
    } else {
      灯箱.关灯箱();
      页面渲染器.关头像弹窗();
      关设置();
      销毁快掷弹窗(doc);
      状态.滚 = body.scrollTop || 0;
    }
  }

  const 互斥关 = function () { if (状态.开) 开合(false); };
  const 同步主题 = function () {
    const t = 读主题();
    if (t !== 状态.主题) 应用主题(t, false);
  };
  const 同步NPC头像 = function () {
    if (状态.开 && !已隐藏 && !已销毁 && 状态.页 === '关系') 渲染();
  };
  try { win.addEventListener('mz-shell-close', 互斥关); } catch (e) { /* 忽略 */ }
  try { win.addEventListener('mz-theme-change', 同步主题); } catch (e) { /* 忽略 */ }
  try { win.addEventListener(NPC头像事件名, 同步NPC头像); } catch (e) { /* 忽略 */ }

  scrim.addEventListener('click', function () {
    if (设置层) { 关设置(); return; }
    开合(false);
  });
  close.addEventListener('click', function () { 开合(false); });
  const 键盘关处理 = function (e) {
    if (!已隐藏 && e.key === 'Escape' && 状态.开) {
      e.stopPropagation();
      if (页面渲染器.头像弹窗已开()) { 页面渲染器.关头像弹窗(); return; }
      if (灯箱.已开()) { 灯箱.关灯箱(); return; }
      if (设置层) { 关设置(); return; }
      开合(false);
    }
  };
  doc.addEventListener('keydown', 键盘关处理);

  function 渲染页签() {
    清空(tabs);
    主页表.forEach(function (p) {
      const b = 元素('button', 'dmk-tab', p);
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(状态.页 === p));
      b.addEventListener('click', function () {
        状态.页 = p;
        存记忆页(p);
        body.scrollTop = 0;
        渲染();
      });
      tabs.appendChild(b);
    });
    水印.textContent = 状态.页;
  }

  function 渲染() {
    const s = 交互.读();
    更新音频场景(s, win);
    渲染页签();
    if (s.GM锐评) {
      gmBar.style.display = 'flex';
      gmText.textContent = s.GM锐评;
    } else {
      gmBar.style.display = 'none';
      gmText.textContent = '';
    }
    const 滚 = body.scrollTop || 0;
    清空(body);
    if (!s.就绪) {
      body.appendChild(元素('div', 'dmk-empty', '变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。'));
      return;
    }
    页面渲染器.渲染页(状态.页, s);
    body.scrollTop = Math.max(滚, 状态.滚);
    状态.滚 = 0;
  }

  /* ---- 设置弹窗 ---- */
  let 设置层 = null;
  let 设置主题Btn = null;
  let 设置骰池块 = null;
  let 设置音频块 = null;
  function 刷新设置主题字() {
    if (设置主题Btn) 设置主题Btn.textContent = 状态.主题 === 'dark' ? '切回日间（素白）' : '切到夜间（石青）';
  }
  gear.addEventListener('click', function () {
    if (设置层) { 关设置(); return; }
    设置层 = 元素('div', 'dmk-set-scrim');
    设置层.addEventListener('click', function (e) { if (e.target === 设置层) 关设置(); });
    const card = 元素('div', 'dmk-set dmk-on');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', '设置');
    const hd = 元素('div', 'dmk-set-hd');
    hd.appendChild(元素('b', null, '设置'));
    const back = 元素('button', 'dmk-ico');
    back.setAttribute('aria-label', '返回');
    back.appendChild(静态图标('关'));
    back.addEventListener('click', 关设置);
    hd.appendChild(back);

    const setTabs = 元素('div', 'dmk-set-tabs');
    setTabs.setAttribute('role', 'tablist');
    setTabs.setAttribute('aria-label', '设置分组');
    const tabDefs = [
      { id: 'general', label: '常规' },
      { id: 'dice', label: '骰池' },
      { id: 'audio', label: '音频' },
      { id: 'cache', label: '缓存与更新' },
    ];
    const paneMap = Object.create(null);
    const tabBtnMap = Object.create(null);
    const bd = 元素('div', 'dmk-set-bd');

    function 切设置页(id) {
      tabDefs.forEach(function (t) {
        const on = t.id === id;
        if (tabBtnMap[t.id]) tabBtnMap[t.id].setAttribute('aria-selected', String(on));
        if (paneMap[t.id]) paneMap[t.id].classList.toggle('is-active', on);
      });
    }

    tabDefs.forEach(function (t) {
      const b = 元素('button', 'dmk-set-tab', t.label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('data-set-tab', t.id);
      b.setAttribute('aria-selected', String(t.id === 'general'));
      b.addEventListener('click', function () { 切设置页(t.id); });
      tabBtnMap[t.id] = b;
      setTabs.appendChild(b);

      const pane = 元素('div', 'dmk-set-pane' + (t.id === 'general' ? ' is-active' : ''));
      pane.setAttribute('role', 'tabpanel');
      pane.setAttribute('data-set-pane', t.id);
      paneMap[t.id] = pane;
      bd.appendChild(pane);
    });

    // 1. 常规：界面模式、外观
    const 行模 = 元素('div', 'dmk-row');
    行模.appendChild(元素('span', 'k', '界面模式'));
    const 模钮 = 元素('button', 'dmk-btn', '切到沉浸模式');
    模钮.addEventListener('click', function () { 关设置(); 进入沉浸模式(); });
    行模.appendChild(模钮);
    paneMap.general.appendChild(行模);

    const 行主 = 元素('div', 'dmk-row');
    行主.appendChild(元素('span', 'k', '外观'));
    设置主题Btn = 元素('button', 'dmk-btn is-ghost');
    刷新设置主题字();
    设置主题Btn.addEventListener('click', function () {
      应用主题(状态.主题 === 'dark' ? 'light' : 'dark', true);
      刷新设置主题字();
    });
    行主.appendChild(设置主题Btn);
    paneMap.general.appendChild(行主);

    // 2. 骰池：暗骰池开关 + 16 格预览
    const 开关 = 元素('button', 'dmk-switch' + (状态.骰子 ? ' dmk-on' : ''));
    开关.setAttribute('aria-label', '骰子开关');
    开关.setAttribute('aria-pressed', String(!!状态.骰子));
    交互.可点按(开关, function () {
      状态.骰子 = 设骰子开关(!状态.骰子);
      开关.classList.toggle('dmk-on', 状态.骰子);
      开关.setAttribute('aria-pressed', String(状态.骰子));
      if (设置骰池块) 设置骰池块.刷新();
    });
    const 行骰 = 元素('div', 'dmk-row');
    行骰.appendChild(元素('span', 'k', '暗骰池'));
    行骰.appendChild(开关);
    paneMap.dice.appendChild(行骰);

    设置骰池块 = 构建暗骰池预览块({ doc, 元素, 清空, 读池, 掷一轮, 订阅骰池, 骰子已开 });
    设置骰池块.node.style.borderBottom = '0';
    paneMap.dice.appendChild(设置骰池块.node);

    // 3. 音频
    设置音频块 = 构建音频控制块({ doc, 元素, win, 提示: 交互.轻提示 });
    paneMap.audio.appendChild(设置音频块.node);

    // 4. 缓存与更新
    paneMap.cache.appendChild(构建离线与更新块({ doc, 元素, 提示: 交互.轻提示, win }));

    card.appendChild(hd);
    card.appendChild(setTabs);
    card.appendChild(bd);
    设置层.appendChild(card);
    root.appendChild(设置层);
  });

  function 关设置() {
    if (设置骰池块) { 设置骰池块.销毁(); 设置骰池块 = null; }
    if (设置音频块) { 设置音频块.销毁(); 设置音频块 = null; }
    if (设置层 && 设置层.parentNode) 设置层.parentNode.removeChild(设置层);
    设置层 = null;
    设置主题Btn = null;
  }

  /* ---- 订阅与双层生命周期（CHAT_CHANGED 隐藏/恢复 + pagehide/unload 彻底销毁） ---- */
  const 取消订阅 = 交互.订阅刷新(function () { if (状态.开 && !已隐藏 && !已销毁) 渲染(); });

  let 挂载角色键 = 读当前角色键(win);
  let 切聊解绑 = null;
  let 切聊重试计时 = null;
  let 切聊重试次数 = 0;

  function 设可见(可见) {
    if (已销毁) return;
    已隐藏 = !可见;
    root.style.display = 可见 ? '' : 'none';
    设为音频活跃(可见, win);
    if (!可见) {
      if (状态.开) 开合(false);
      else 关设置();
    } else {
      摆放();
      if (状态.开) 渲染();
    }
  }

  function 绑切聊() {
    if (已销毁 || 切聊解绑) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || win.tavern_events;
    if (typeof eventOn !== 'function' || !ev || !ev.CHAT_CHANGED) {
      if (切聊重试次数 < 20) {
        切聊重试次数 += 1;
        切聊重试计时 = setTimeout(绑切聊, 500);
      }
      return;
    }
    try {
      const r = eventOn(ev.CHAT_CHANGED, function () {
        if (已销毁) return;
        const 当前 = 读当前角色键(win);
        if (当前 === undefined) return;
        if (!挂载角色键 && 当前) { 挂载角色键 = 当前; 设可见(true); return; }
        if (挂载角色键) 设可见(当前 === 挂载角色键);
      });
      切聊解绑 = function () { if (r && typeof r.stop === 'function') r.stop(); };
    } catch (e) { /* 忽略 */ }
  }
  绑切聊();

  const 自身窗 = typeof window !== 'undefined' ? window : win;
  const 卸载处理 = function () { if (!已销毁) api.销毁(); };
  try { 自身窗.addEventListener('pagehide', 卸载处理, { once: true }); } catch (e) { /* 忽略 */ }
  try { 自身窗.addEventListener('unload', 卸载处理, { once: true }); } catch (e) { /* 忽略 */ }

  const api = {
    开: function () { 开合(true); },
    关: function () { 开合(false); },
    切换: function () { 开合(!状态.开); },
    进入沉浸: 进入沉浸模式,
    刷新: 渲染,
    状态: 状态,
    销毁: function () {
      if (已销毁) return;
      已销毁 = true;
      try { 取消订阅(); } catch (e) { /* 忽略 */ }
      try { clearTimeout(切聊重试计时); 切聊重试计时 = null; } catch (e) { /* 忽略 */ }
      try { if (切聊解绑) { 切聊解绑(); 切聊解绑 = null; } } catch (e) { /* 忽略 */ }
      try { clearTimeout(缩放计时); if (缩放处理) win.removeEventListener('resize', 缩放处理); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener('mz-shell-close', 互斥关); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener('mz-theme-change', 同步主题); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener('mz-mode-change', 同步模式); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener(NPC头像事件名, 同步NPC头像); } catch (e) { /* 忽略 */ }
      try { doc.removeEventListener('keydown', 键盘关处理); } catch (e) { /* 忽略 */ }
      try { 自身窗.removeEventListener('pagehide', 卸载处理); } catch (e) { /* 忽略 */ }
      try { 自身窗.removeEventListener('unload', 卸载处理); } catch (e) { /* 忽略 */ }
      灯箱.关灯箱();
      页面渲染器.关头像弹窗();
      关设置();
      销毁骰子();
      销毁音频(win);
      卸载宿主快捷入口(win, doc);
      try {
        const 提示 = doc.querySelector('.dmk-toast');
        if (提示 && 提示.parentNode) 提示.parentNode.removeChild(提示);
      } catch (e) { /* 忽略 */ }
      if (root.parentNode) root.parentNode.removeChild(root);
      try { delete win.__DMK_SHELL__; } catch (e) { win.__DMK_SHELL__ = undefined; }
      单例 = null;
    },
  };
  win.__DMK_SHELL__ = api;
  单例 = api;

  /* 记住上次模式：若上次停留在沉浸模式，自动唤醒 */
  if (读模式(win) === 'immersion') {
    setTimeout(function () {
      if (!已销毁 && !已隐藏 && 读模式(win) === 'immersion') 进入沉浸模式();
    }, 0);
  }
  return api;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  挂载();
  挂载骰子();
}

export default 挂载;
