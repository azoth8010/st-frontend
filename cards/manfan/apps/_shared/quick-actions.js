// ============================================================
// 迷宫饭 · 共享快捷动作（扎营 / 单颗 D100 快掷 / 设置页暗骰池预览）
//
// 原生状态条（.mz-sb）与沉浸模式底栏（.im-composer）共用本模块：
//   · 扎营：把中性行动语填进输入框（不写变量、不自动发送、不含「生火守夜」）
//   · 投掷：仅允许 D100，真随机（crypto.getRandomValues），双十面棱骰旋转动画（满值显示 00）
//   · 设置页暗骰池预览：只读展示骰1~骰16 + 重摇本轮骰池（复用 dice.js）
// ============================================================

import * as 交互 from './interaction.js';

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
}
#${弹窗ID} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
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
  position:relative;display:flex;align-items:center;justify-content:center;gap:14px;
  min-height:92px;cursor:pointer;user-select:none;
}
#${弹窗ID} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${弹窗ID} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${弹窗ID} .qa-die-wrap{position:relative;width:72px;height:72px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${弹窗ID} .qa-die-wrap::after{content:"";position:absolute;bottom:2px;width:42px;height:8px;border-radius:50%;background:rgba(0,0,0,.18);pointer-events:none;z-index:0}
#${弹窗ID} .qa-die-svg{position:relative;z-index:1;width:68px;height:68px;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${弹窗ID} .qa-die-poly{fill:var(--qa-die-fill);stroke:var(--qa-die-stroke);stroke-width:2.2;stroke-linejoin:round}
#${弹窗ID} .qa-die-facet{fill:var(--qa-die-facet);stroke:var(--qa-die-stroke);stroke-width:1.3;stroke-linejoin:round}
#${弹窗ID} .qa-die-line{stroke:var(--qa-die-stroke);stroke-width:1.15}
#${弹窗ID} .qa-slip.is-crit .qa-die-poly{fill:#fae5a5;stroke:#8a5e0c}
#${弹窗ID} .qa-slip.is-crit .qa-die-facet{fill:#edd07a;stroke:#8a5e0c}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-crit .qa-die-poly{fill:#513a0e;stroke:#e2a832}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-crit .qa-die-facet{fill:#3a290b;stroke:#e2a832}
#${弹窗ID} .qa-slip.is-fumble .qa-die-poly{fill:#7a1c29;stroke:#2b2e33}
#${弹窗ID} .qa-slip.is-fumble .qa-die-facet{fill:#5f131e;stroke:#2b2e33}
#${弹窗ID} .qa-slip.is-fumble .qa-die-line{stroke:#f2c9cf}
#${弹窗ID} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  font:900 italic 22px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;
}
#${弹窗ID} .qa-slip.is-crit .qa-die-num{color:#5e3b00}
#${弹窗ID}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fae6ad}
#${弹窗ID} .qa-slip.is-fumble .qa-die-num{color:#fff}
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
.dmk-pool-hd small{font:11.5px/1.3 sans-serif;opacity:.72}
.dmk-pool-reroll{
  min-height:28px;padding:0 10px;font:700 11.5px/1 sans-serif;cursor:pointer;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:inherit;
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
.dmk-pool-cell span{font:10.5px/1 sans-serif;opacity:.62}
.dmk-pool-cell b{font:700 12.5px/1 ui-monospace,Consolas,monospace}
.dmk-pool-empty{font:12px/1.5 sans-serif;opacity:.68}

@media(prefers-reduced-motion:reduce){
  #${弹窗ID} .qa-slip,#${弹窗ID} .qa-sheen,#${弹窗ID} .qa-rays{animation:none !important;transition:none !important}
}
`;

function 注入样式(doc) {
  if (!doc || !doc.head) return;
  try {
    if (doc.getElementById(样式ID)) return;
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
  if (v === 100) return { cls: 'is-fumble', text: '大失败（00 必中）', color: '#fff5f6' };
  if (v >= 96) return { cls: 'is-fumble', text: '大失败？（线<50）', color: '#ffd6dc' };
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
  const svg = 建SVG(doc, 'svg', { class: 'qa-die-svg', viewBox: '0 0 80 80', 'aria-hidden': 'true' });
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-die-poly', points: '40,4 70,22 76,46 40,76 4,46 10,22' }));
  svg.appendChild(建SVG(doc, 'polygon', { class: 'qa-die-facet', points: '40,4 60,30 40,56 20,30' }));
  [['40', '4', '40', '14'], ['70', '22', '60', '30'], ['10', '22', '20', '30'],
   ['76', '46', '60', '30'], ['4', '46', '20', '30'], ['40', '56', '40', '76'],
   ['76', '46', '40', '56'], ['4', '46', '40', '56']].forEach(function (ln) {
    svg.appendChild(建SVG(doc, 'line', { class: 'qa-die-line', x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3] }));
  });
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

  let raf = 0;
  let running = false;
  let target = 100;
  let lastStr = '00';
  const reduceMotion = (() => {
    try { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  })();

  function 停动画() {
    if (raf && typeof w.cancelAnimationFrame === 'function') {
      try { w.cancelAnimationFrame(raf); } catch (e) { /* 忽略 */ }
    }
    raf = 0;
  }

  function 收尾(val) {
    停动画();
    running = false;
    const str = 格式化D100(val);
    lastStr = str;
    dieT.style.transform = 'translate3d(0,0,0) rotate(0deg)';
    dieU.style.transform = 'translate3d(0,0,0) rotate(0deg)';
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
  }

  function 开始() {
    停动画();
    target = 掷D100(w);
    const str = 格式化D100(target);
    slip.classList.remove('is-crit', 'is-fumble', 'anim-settle', 'anim-nudge');
    if (reduceMotion || typeof w.requestAnimationFrame !== 'function') {
      收尾(target);
      return;
    }
    running = true;
    tag.textContent = '掷出中…';
    tag.style.color = 'var(--qa-cyan)';
    hint.textContent = '点骰面可跳过';
    const t0 = (w.performance && typeof w.performance.now === 'function') ? w.performance.now() : Date.now();
    const durT = 860, durU = 1280;
    let lastFlipT = 0, lastFlipU = 0;

    function tick(now) {
      const el = now - t0;
      const pT = Math.min(1, el / durT);
      const pU = Math.min(1, el / durU);
      const eT = 1 - Math.pow(1 - pT, 3);
      const eU = 1 - Math.pow(1 - pU, 3);
      const bT = pT < 1 ? -Math.abs(Math.sin(pT * Math.PI * 2.2)) * 8 * (1 - pT) : 0;
      const bU = pU < 1 ? -Math.abs(Math.sin(pU * Math.PI * 2.6)) * 10 * (1 - pU) : 0;
      dieT.style.transform = 'translate3d(0,' + bT.toFixed(1) + 'px,0) rotate(' + ((1 - eT) * -420).toFixed(1) + 'deg)';
      dieU.style.transform = 'translate3d(0,' + bU.toFixed(1) + 'px,0) rotate(' + ((1 - eU) * 540).toFixed(1) + 'deg)';

      if (pT < 1 && now - lastFlipT > 45 + pT * 110) {
        numT.textContent = String(Math.floor(Math.random() * 10));
        lastFlipT = now;
      } else if (pT >= 1) numT.textContent = str[0];

      if (pU < 1 && now - lastFlipU > 45 + pU * 130) {
        numU.textContent = String(Math.floor(Math.random() * 10));
        lastFlipU = now;
      } else if (pU >= 1) numU.textContent = str[1];

      if (pU < 1) raf = w.requestAnimationFrame(tick);
      else 收尾(target);
    }
    raf = w.requestAnimationFrame(tick);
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
