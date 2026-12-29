// ============================================================
// 迷宫饭 · 共享快捷动作（扎营 / 单颗 D100 快掷 / 设置页暗骰池预览）
//
// 原生状态条（.mz-sb）与沉浸模式底栏（.im-composer）共用本模块：
//   · 扎营：把中性行动语填进输入框（不写变量、不自动发送、不含「生火守夜」）
//   · 投掷：仅允许 D100，真随机（crypto.getRandomValues），双十面棱骰旋转动画（满值显示 00）
//   · 设置页暗骰池预览：只读展示骰1~骰16 + 重摇本轮骰池（复用 dice.js）
// ============================================================

import * as 交互 from './interaction.js';
import { 播放音效 } from './audio.js';

const 弹窗ID = 'dmk-d100-pop';
const 样式ID = 'dmk-quick-actions-css';
const 主题键 = 'dmk:theme';

const 快捷样式 = `
#${弹窗ID}{
  --qa-bg:#ebeae6;--qa-card:#f6f5f1;--qa-head:#23272c;--qa-head-ink:#f5f4f0;
  --qa-ink:#1d2024;--qa-muted:#5c6166;--qa-line:rgba(29,32,36,.20);
  --qa-crimson:#bd1f46;--qa-gold:#a26e1c;--qa-crit-tag:#593e0e;
  --qa-gold-bg:linear-gradient(135deg,#f8e3a1 0%,#e8bc55 100%);
  --qa-fumble-bg:#962231;--qa-fumble-ink:#fff5f6;--qa-cyan:#24697d;
  --qa-die-fill:#f0eee8;--qa-die-facet:#e2dfd6;--qa-die-stroke:#23272c;
  --qa-d10-front:#f6f4ee;--qa-d10-ul:#eae7de;--qa-d10-ur:#e0dcd1;
  --qa-d10-ll:#d3cec2;--qa-d10-lr:#c5bfb2;--qa-d10-hi:rgba(255,255,255,.72);
  --qa-shadow:6px 6px 0 rgba(35,39,44,.28);
  position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;
  padding:max(16px,env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px))
          max(16px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px));
  background:rgba(10,14,18,.48);
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  box-sizing:border-box;
}
#${弹窗ID}[data-theme="dark"]{
  --qa-bg:#131b21;--qa-card:#1b262e;--qa-head:#0f151a;--qa-head-ink:#f2ede1;
  --qa-ink:#f2ede1;--qa-muted:#90a0a7;--qa-line:rgba(242,237,225,.20);
  --qa-crimson:#d6285a;--qa-gold:#e2a832;--qa-crit-tag:#fae6ad;
  --qa-gold-bg:linear-gradient(135deg,#5a4212 0%,#3a290b 100%);
  --qa-fumble-bg:#6f1826;--qa-fumble-ink:#fff2f4;--qa-cyan:#35bdf2;
  --qa-die-fill:#202d36;--qa-die-facet:#162027;--qa-die-stroke:#e2d8c3;
  --qa-d10-front:#263640;--qa-d10-ul:#1f2d36;--qa-d10-ur:#19252d;
  --qa-d10-ll:#131d24;--qa-d10-lr:#0e161c;--qa-d10-hi:rgba(242,237,225,.24);
  --qa-shadow:6px 6px 0 rgba(0,0,0,.48);
}
#${弹窗ID} *{box-sizing:border-box}
#${弹窗ID} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${弹窗ID} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${弹窗ID} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${弹窗ID} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${弹窗ID} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${弹窗ID} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${弹窗ID} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${弹窗ID} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${弹窗ID} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${弹窗ID} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${弹窗ID} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${弹窗ID} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${弹窗ID} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${弹窗ID} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${弹窗ID} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${弹窗ID} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${弹窗ID} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${弹窗ID} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${弹窗ID} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${弹窗ID} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${弹窗ID} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${弹窗ID} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${弹窗ID} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${弹窗ID} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${弹窗ID} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${弹窗ID} .qa-slip.is-crit .qa-die-num{color:#543400}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${弹窗ID} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
@keyframes qaSpinSvgL{
  0%{transform:translate3d(0,0,0) rotate(-360deg) scale3d(.92,.92,1)}
  24%{transform:translate3d(0,-11px,0) rotate(-175deg) scale3d(1.06,1.06,1)}
  56%{transform:translate3d(0,2px,0) rotate(-34deg) scale3d(1.02,.97,1)}
  78%{transform:translate3d(0,-3px,0) rotate(5deg) scale3d(1.01,1.01,1)}
  100%{transform:translate3d(0,0,0) rotate(0deg) scale3d(1,1,1)}
}
@keyframes qaSpinSvgR{
  0%{transform:translate3d(0,0,0) rotate(360deg) scale3d(.92,.92,1)}
  24%{transform:translate3d(0,-11px,0) rotate(175deg) scale3d(1.06,1.06,1)}
  56%{transform:translate3d(0,2px,0) rotate(34deg) scale3d(1.02,.97,1)}
  78%{transform:translate3d(0,-3px,0) rotate(-5deg) scale3d(1.01,1.01,1)}
  100%{transform:translate3d(0,0,0) rotate(0deg) scale3d(1,1,1)}
}
@keyframes qaNumHop{
  0%{opacity:.78;transform:translate3d(0,0,0)}
  24%{opacity:.78;transform:translate3d(0,-11px,0)}
  56%{opacity:.92;transform:translate3d(0,2px,0)}
  78%{opacity:1;transform:translate3d(0,-3px,0)}
  100%{opacity:1;transform:translate3d(0,0,0)}
}
#${弹窗ID} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${弹窗ID} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${弹窗ID} .qa-die-wrap.spin-l .qa-die-num,
#${弹窗ID} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${弹窗ID} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${弹窗ID} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${弹窗ID} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${弹窗ID} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${弹窗ID} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${弹窗ID} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${弹窗ID} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${弹窗ID} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${弹窗ID} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

/* ===== 设置页暗骰池预览（原生 / 沉浸共用） ===== */
.dmk-pool-box{
  display:flex;flex-direction:column;gap:8px;
  padding:8px 0 10px;border-bottom:1px solid var(--hairline,var(--im-outline-var,rgba(128,128,128,.2)));
}
.dmk-pool-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.dmk-pool-hd small{font:500 11.5px/1.3 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-pool-reroll{
  min-height:28px;padding:0 10px;font:700 11.5px/1 sans-serif;cursor:pointer;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:var(--im-ivory,var(--ink,#1d2024));
}
.dmk-pool-reroll:disabled{opacity:.42;cursor:not-allowed}
.dmk-pool-grid{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;
}
.dmk-pool-cell{
  display:flex;align-items:baseline;justify-content:space-between;gap:3px;
  padding:4px 6px;font-variant-numeric:tabular-nums;
  border:1px solid var(--hairline,var(--im-outline-var,rgba(128,128,128,.2)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.08)));
}
.dmk-pool-cell span{font:10.5px/1 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-pool-cell b{font:700 12.5px/1 ui-monospace,Consolas,monospace;color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-pool-empty{font:12px/1.5 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}

@media(prefers-reduced-motion:reduce){
  #${弹窗ID} .qa-slip,#${弹窗ID} .qa-sheen,#${弹窗ID} .qa-rays,
  #${弹窗ID} .qa-die-svg,#${弹窗ID} .qa-die-num{animation:none !important;transition:none !important}
}
`;

function 注入样式(doc) {
  if (!doc || !doc.head) return;
  try {
    const old = doc.getElementById(样式ID);
    if (old) {
      if (old.textContent !== 快捷样式) old.textContent = 快捷样式;
      return;
    }
    const st = doc.createElement('style');
    st.id = 样式ID;
    st.textContent = 快捷样式;
    doc.head.appendChild(st);
  } catch (e) { /* 忽略 */ }
}

function 读主题(win) {
  try { return win.localStorage.getItem(主题键) === 'dark' ? 'dark' : 'light'; }
  catch (e) { return 'light'; }
}

export function 扎营文案() {
  const s = 交互.读() || {};
  const 位 = (s.世界 && s.世界.位置) || {};
  const 名 = String(位.小地点 || '').trim();
  return 名 ? '就在「' + 名 + '」扎营休整。' : '就地扎营休整。';
}

export function 触发扎营(填入回调) {
  const 文案 = 扎营文案();
  播放音效('camp');
  if (typeof 填入回调 === 'function') {
    填入回调(文案, '已填入扎营行动，可按需补充后发送');
    return 文案;
  }
  交互.写入输入框(文案, { 提示: '已填入扎营行动，可按需补充后发送' });
  return 文案;
}

function 掷D100(win) {
  try {
    const c = (win && win.crypto) || (typeof crypto !== 'undefined' ? crypto : null);
    if (c && typeof c.getRandomValues === 'function') {
      const b = new Uint32Array(1);
      c.getRandomValues(b);
      return (b[0] % 100) + 1;
    }
  } catch (e) { /* 回退 */ }
  return Math.floor(Math.random() * 100) + 1;
}

function 格式化D100(v) {
  return v === 100 ? '00' : String(v).padStart(2, '0');
}

function 判定结果签(v) {
  if (v <= 5) return { cls: 'is-crit', text: '★ 大成功', color: 'var(--qa-crit-tag)' };
  if (v >= 96) return { cls: 'is-fumble', text: '大失败', color: '#fff5f6' };
  return { cls: '', text: '已落定', color: 'var(--qa-muted)' };
}

function 建SVG(doc, tag, attrs) {
  const el = doc.createElementNS
    ? doc.createElementNS('http://www.w3.org/2000/svg', tag)
    : doc.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
  }
  return el;
}

function 建十面骰SVG(doc) {
  const svg = 建SVG(doc, 'svg', { class: 'qa-die-svg', viewBox: '0 0 84 84', 'aria-hidden': 'true' });
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-ul', points: '42,4 22,39 7,46 11,28' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-ur', points: '42,4 73,28 77,46 62,39' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-ll', points: '22,39 42,57 42,80 7,46' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-lr', points: '62,39 77,46 42,80 42,57' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-front', points: '42,4 62,39 42,57 22,39' }));
  svg.appendChild(建SVG(doc, 'polyline', { class: 'qa-d10-hi', points: '24,38 42,7 60,38' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-d10-outline', points: '42,4 73,28 77,46 42,80 7,46 11,28' }));
  return svg;
}

function 建星芒SVG(doc) {
  const svg = 建SVG(doc, 'svg', { class: 'qa-rays', viewBox: '0 0 120 120', 'aria-hidden': 'true' });
  const g = 建SVG(doc, 'g', { stroke: '#e2a832', 'stroke-width': '2', 'stroke-linecap': 'round' });
  [['60', '2', '60', '16'], ['60', '104', '60', '118'], ['2', '60', '16', '60'], ['104', '60', '118', '60'],
   ['19', '19', '29', '29'], ['91', '91', '101', '101'], ['101', '19', '91', '29'], ['29', '91', '19', '101']].forEach(function (ln) {
    g.appendChild(建SVG(doc, 'line', { x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3] }));
  });
  svg.appendChild(g);
  return svg;
}

let 当前清理 = null;

export function 销毁快掷弹窗(doc) {
  if (typeof 当前清理 === 'function') {
    const fn = 当前清理;
    当前清理 = null;
    try { fn(); } catch (e) { /* 忽略 */ }
  }
  try {
    const old = doc && doc.getElementById ? doc.getElementById(弹窗ID) : null;
    if (old && old.parentNode) old.parentNode.removeChild(old);
  } catch (e) { /* 忽略 */ }
}

/**
 * 打开双十面棱骰 D100 快掷弹窗（方案 2 · 0–9 双骰面 · 满值 00）。
 * 选项：{ 填入?: (text, msg) => void, 主题?: 'light'|'dark' }
 */
export function 打开D100快掷(doc, win, 选项) {
  const 配置 = 选项 || {};
  const d = doc || 交互.宿主文档();
  const w = win || 交互.宿主窗();
  注入样式(d);
  销毁快掷弹窗(d);

  const root = d.createElement('div');
  root.id = 弹窗ID;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', '投掷 D100');
  root.setAttribute('data-theme', 配置.主题 || 读主题(w));

  const slip = d.createElement('div');
  slip.className = 'qa-slip';

  const sheen = d.createElement('div');
  sheen.className = 'qa-sheen';
  slip.appendChild(sheen);

  const hd = d.createElement('div');
  hd.className = 'qa-hd';
  const left = d.createElement('div');
  left.style.cssText = 'display:flex;align-items:center;gap:8px';
  const badge = d.createElement('span');
  badge.className = 'qa-badge';
  badge.textContent = 'D100';
  const tag = d.createElement('span');
  tag.className = 'qa-tag';
  tag.textContent = '掷出中…';
  left.appendChild(badge);
  left.appendChild(tag);
  const closeBtn = d.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'qa-close';
  closeBtn.setAttribute('aria-label', '关闭');
  closeBtn.textContent = '×';
  hd.appendChild(left);
  hd.appendChild(closeBtn);
  slip.appendChild(hd);

  const stage = d.createElement('div');
  stage.className = 'qa-stage';
  stage.title = '点击可跳过动画直接定格';
  stage.appendChild(建星芒SVG(d));

  const wrapT = d.createElement('div');
  wrapT.className = 'qa-die-wrap';
  const dieT = 建十面骰SVG(d);
  const numT = d.createElement('span');
  numT.className = 'qa-die-num';
  numT.textContent = '0';
  wrapT.appendChild(dieT);
  wrapT.appendChild(numT);

  const wrapU = d.createElement('div');
  wrapU.className = 'qa-die-wrap';
  const dieU = 建十面骰SVG(d);
  const numU = d.createElement('span');
  numU.className = 'qa-die-num';
  numU.textContent = '0';
  wrapU.appendChild(dieU);
  wrapU.appendChild(numU);

  stage.appendChild(wrapT);
  stage.appendChild(wrapU);
  slip.appendChild(stage);

  const ft = d.createElement('div');
  ft.className = 'qa-ft';
  const hint = d.createElement('span');
  hint.className = 'qa-hint';
  hint.textContent = '点骰面可跳过';
  const acts = d.createElement('div');
  acts.className = 'qa-acts';
  const fillBtn = d.createElement('button');
  fillBtn.type = 'button';
  fillBtn.className = 'qa-btn';
  fillBtn.textContent = '填入';
  const rollBtn = d.createElement('button');
  rollBtn.type = 'button';
  rollBtn.className = 'qa-btn is-pri';
  rollBtn.textContent = '再掷';
  acts.appendChild(fillBtn);
  acts.appendChild(rollBtn);
  ft.appendChild(hint);
  ft.appendChild(acts);
  slip.appendChild(ft);

  root.appendChild(slip);
  d.body.appendChild(root);

  let raf1 = 0;
  let raf2 = 0;
  let timers = [];
  let endListener = null;
  let running = false;
  let target = 100;
  let lastStr = '00';
  const reduceMotion = (() => {
    try { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  })();
  const 设时 = (typeof w.setTimeout === 'function') ? w.setTimeout.bind(w) : setTimeout;
  const 清时 = (typeof w.clearTimeout === 'function') ? w.clearTimeout.bind(w) : clearTimeout;

  function 停动画() {
    if (typeof w.cancelAnimationFrame === 'function') {
      if (raf1) { try { w.cancelAnimationFrame(raf1); } catch (e) { /* 忽略 */ } }
      if (raf2) { try { w.cancelAnimationFrame(raf2); } catch (e) { /* 忽略 */ } }
    }
    raf1 = 0;
    raf2 = 0;
    timers.forEach(function (id) { try { 清时(id); } catch (e) { /* 忽略 */ } });
    timers = [];
    if (endListener) {
      try {
        if (typeof dieT.removeEventListener === 'function') dieT.removeEventListener('animationend', endListener);
      } catch (e) { /* 忽略 */ }
      endListener = null;
    }
  }

  function 收尾(val) {
    停动画();
    running = false;
    const str = 格式化D100(val);
    lastStr = str;
    wrapT.classList.remove('spin-l');
    wrapU.classList.remove('spin-r');
    numT.textContent = str[0];
    numU.textContent = str[1];
    const r = 判定结果签(val);
    slip.classList.remove('is-crit', 'is-fumble', 'anim-settle', 'anim-nudge');
    if (r.cls) slip.classList.add(r.cls);
    const animCls = r.cls === 'is-fumble' ? 'anim-nudge' : 'anim-settle';
    if (typeof w.requestAnimationFrame === 'function') {
      w.requestAnimationFrame(function () { slip.classList.add(animCls); });
    } else {
      slip.classList.add(animCls);
    }
    tag.textContent = r.text;
    tag.style.color = r.color;
    hint.textContent = '结果：' + str + (val === 100 ? '（视作 100）' : '');
    if (val <= 5) 播放音效('dice_crit');
    else if (val >= 96) 播放音效('dice_fumble');
    else 播放音效('dice_hit');
  }

  function 开始() {
    停动画();
    target = 掷D100(w);
    const str = 格式化D100(target);
    slip.classList.remove('is-crit', 'is-fumble', 'anim-settle', 'anim-nudge');
    wrapT.classList.remove('spin-l');
    wrapU.classList.remove('spin-r');
    if (reduceMotion || typeof w.requestAnimationFrame !== 'function') {
      收尾(target);
      return;
    }
    播放音效('dice_roll');
    running = true;
    tag.textContent = '掷出中…';
    tag.style.color = 'var(--qa-cyan)';
    hint.textContent = '点骰面可跳过';

    // 双 rAF 确保重新挂上纯 CSS GPU 合成层动画（640ms 双骰同停，不占主线程逐帧算坐标）
    raf1 = w.requestAnimationFrame(function () {
      raf1 = 0;
      raf2 = w.requestAnimationFrame(function () {
        raf2 = 0;
        if (!running) return;
        wrapT.classList.add('spin-l');
        wrapU.classList.add('spin-r');

        // 仅在高速自转段少量切字，在落地触桌瞬间（390ms）同时锁死真结果，杜绝停稳后跳字
        [55, 125, 205, 295].forEach(function (ms) {
          timers.push(设时(function () {
            if (!running) return;
            numT.textContent = String(Math.floor(Math.random() * 10));
            numU.textContent = String(Math.floor(Math.random() * 10));
          }, ms));
        });
        timers.push(设时(function () {
          if (!running) return;
          numT.textContent = str[0];
          numU.textContent = str[1];
        }, 390));

        endListener = function () { if (running) 收尾(target); };
        try {
          if (typeof dieT.addEventListener === 'function') dieT.addEventListener('animationend', endListener);
        } catch (e) { /* 忽略 */ }
        timers.push(设时(function () { if (running) 收尾(target); }, 690));
      });
    });
  }

  function 关() { 销毁快掷弹窗(d); }

  const onKey = function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); 关(); }
  };
  try { d.addEventListener('keydown', onKey); } catch (e) { /* 忽略 */ }

  root.addEventListener('click', function (e) { if (e.target === root) 关(); });
  closeBtn.addEventListener('click', 关);
  stage.addEventListener('click', function () { if (running) 收尾(target); });
  rollBtn.addEventListener('click', 开始);
  fillBtn.addEventListener('click', function () {
    if (running) 收尾(target);
    const 文案 = '（自掷 D100 = ' + lastStr + '）';
    if (typeof 配置.填入 === 'function') {
      配置.填入(文案, '已填入自掷结果：' + lastStr);
    } else {
      交互.写入输入框(文案, { 提示: '已填入自掷结果：' + lastStr });
    }
    关();
  });

  当前清理 = function () {
    停动画();
    try { d.removeEventListener('keydown', onKey); } catch (e) { /* 忽略 */ }
    if (root.parentNode) root.parentNode.removeChild(root);
  };

  开始();
  return { 关, 重掷: 开始 };
}

/**
 * 构建设置页暗骰池只读预览块（原生 / 沉浸共用）。
 */
export function 构建暗骰池预览块({ doc, 元素, 清空, 读池, 掷一轮, 订阅骰池, 骰子已开 }) {
  注入样式(doc);
  const box = 元素('div', 'dmk-pool-box');
  const hd = 元素('div', 'dmk-pool-hd');
  const info = 元素('small');
  const reroll = 元素('button', 'dmk-pool-reroll', '重摇本轮骰池');
  reroll.type = 'button';
  hd.appendChild(info);
  hd.appendChild(reroll);
  box.appendChild(hd);

  const gridWrap = 元素('div');
  box.appendChild(gridWrap);

  function 刷() {
    清空(gridWrap);
    const 开 = typeof 骰子已开 === 'function' ? !!骰子已开() : true;
    reroll.disabled = !开;
    if (!开) {
      info.textContent = '暗骰池已关闭';
      gridWrap.appendChild(元素('div', 'dmk-pool-empty', '开启后每轮发送自动生成 D100 × 16 暗骰池。'));
      return;
    }
    const p = typeof 读池 === 'function' ? 读池() : null;
    const rolls = p && Array.isArray(p.rolls) ? p.rolls : [];
    if (!rolls.length) {
      info.textContent = '本轮尚未生成';
      gridWrap.appendChild(元素('div', 'dmk-pool-empty', '发送消息后自动掷，也可点右上重摇。'));
      return;
    }
    info.textContent = '本轮 D' + (p.faces || 100) + ' × ' + rolls.length + '（只读）';
    const grid = 元素('div', 'dmk-pool-grid');
    rolls.forEach(function (v, i) {
      const cell = 元素('div', 'dmk-pool-cell');
      cell.appendChild(元素('span', null, '骰' + (i + 1)));
      cell.appendChild(元素('b', null, String(v)));
      grid.appendChild(cell);
    });
    gridWrap.appendChild(grid);
  }

  reroll.addEventListener('click', function () {
    const out = typeof 掷一轮 === 'function' ? 掷一轮() : null;
    if (out) 播放音效('dice_pool');
    刷();
    交互.轻提示(out ? '已重摇本轮 D100 暗骰池' : '暗骰池已关闭，未重摇');
  });

  刷();
  const 退订 = typeof 订阅骰池 === 'function' ? 订阅骰池(刷) : function () {};
  return {
    node: box,
    刷新: 刷,
    销毁: function () { try { 退订(); } catch (e) { /* 忽略 */ } },
  };
}

/** 挂到宿主窗口，供原生每轮 .mz-sb 状态条 iframe 调用。 */
export function 挂载宿主快捷入口(win, doc) {
  if (!win) return;
  try {
    win.__DMK_ACTIONS__ = {
      扎营: function () { return 触发扎营(); },
      投掷: function () { return 打开D100快掷(doc, win); },
    };
  } catch (e) { /* 忽略 */ }
}

export function 卸载宿主快捷入口(win, doc) {
  销毁快掷弹窗(doc);
  try {
    if (win && win.__DMK_ACTIONS__) delete win.__DMK_ACTIONS__;
  } catch (e) { /* 忽略 */ }
}
