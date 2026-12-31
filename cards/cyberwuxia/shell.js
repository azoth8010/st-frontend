// ============================================================
// 赛博武侠 · v8 悬浮球与可展开大面板外壳
// 交互边界：
//   · 严禁侧滑抽屉
//   · 桌面端（>640px）：悬浮球与大面板均可自由拖拽（面板由顶栏拖动）
//   · 移动端（<=640px）：仅悬浮球可拖拽，面板固定居中自适应不可拖拽
// ============================================================

import { 宿主窗, 宿主文档, 读当前角色键, 读快照 } from './adapter.js';
import { 注入样式, 移除样式 } from './styles.js';
import {
  渲染玩家页,
  渲染武囊页,
  渲染据点页,
  渲染舆图页,
  渲染人物页,
  渲染任务页,
  渲染设置页,
} from './pages.js';
import { 挂载暗骰, 销毁暗骰 } from './dice.js';
import { 播放微音 } from './audio.js';
import { 释放所有图片对象URL } from './assets.js';

const ROOT_ID = 'cwx-root';
const LS_THEME = 'cwx:theme';
const LS_ORB_POS = 'cwx:orb-pos';
const LS_PANEL_POS = 'cwx:panel-pos';

const 页签表 = [
  { id: 'player', num: '01', name: '玩家', fn: 渲染玩家页 },
  { id: 'bag', num: '02', name: '武囊', fn: 渲染武囊页 },
  { id: 'base', num: '03', name: '据点', fn: 渲染据点页 },
  { id: 'map', num: '04', name: '舆图', fn: 渲染舆图页 },
  { id: 'npc', num: '05', name: '人物', fn: 渲染人物页 },
  { id: 'quest', num: '06', name: '任务', fn: 渲染任务页 },
  { id: 'setting', num: '07', name: '设置', fn: 渲染设置页 },
];

function 读JSON(win, key, fallback) {
  try {
    const raw = (win.localStorage || localStorage).getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function 写JSON(win, key, val) {
  try { (win.localStorage || localStorage).setItem(key, JSON.stringify(val)); } catch (_) {}
}

function 是移动端(win) {
  try { return Number(win.innerWidth || 1280) <= 640; } catch (_) { return false; }
}

function 夹位置(x, y, w, h, win) {
  const vw = Math.max(320, Number(win.innerWidth || 1280));
  const vh = Math.max(320, Number(win.innerHeight || 800));
  return {
    x: Math.max(4, Math.min(Math.max(4, vw - w - 4), Math.round(x))),
    y: Math.max(4, Math.min(Math.max(4, vh - h - 4), Math.round(y))),
  };
}

export function 挂载() {
  const win = 宿主窗();
  const doc = 宿主文档();
  if (!doc || !doc.body) return null;

  if (win.__CWX_SHELL__ && doc.getElementById(ROOT_ID)) {
    return win.__CWX_SHELL__;
  }

  注入样式(doc);
  挂载暗骰();

  const existing = doc.getElementById(ROOT_ID);
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

  let theme = 'ink';
  try {
    const saved = (win.localStorage || localStorage).getItem(LS_THEME);
    if (saved === 'paper' || saved === 'ink') theme = saved;
  } catch (_) {}

  let open = false;
  let activeTab = 'player';
  let ownerKey = 读当前角色键(win);
  const uiState = {
    bagQuery: '',
    baseFilter: '全部',
    questFilter: '全部',
    mapZoom: 100,
    selectedCity: '',
    cacheMsg: '',
    backupText: '',
    backupMsg: '',
  };

  const root = doc.createElement('div');
  root.id = ROOT_ID;
  root.setAttribute('data-theme', theme);

  // 悬浮球
  const orb = doc.createElement('button');
  orb.id = 'cwx-orb';
  orb.type = 'button';
  orb.setAttribute('aria-label', '打开赛博武侠面板');
  const orbZh = doc.createElement('span');
  orbZh.className = 'cwx-orb-zh';
  orbZh.textContent = '侠';
  const orbEn = doc.createElement('span');
  orbEn.className = 'cwx-orb-en';
  orbEn.textContent = 'CWX';
  orb.appendChild(orbZh);
  orb.appendChild(orbEn);

  const vw0 = Number(win.innerWidth || 1280);
  const vh0 = Number(win.innerHeight || 800);
  const savedOrb = 读JSON(win, LS_ORB_POS, null);
  const orbPos = 夹位置(
    savedOrb ? savedOrb.x : (vw0 - 72),
    savedOrb ? savedOrb.y : Math.round(vh0 * 0.42),
    54, 54, win,
  );
  if (orb.style) {
    orb.style.left = orbPos.x + 'px';
    orb.style.top = orbPos.y + 'px';
  }

  // 可展开大面板
  const panel = doc.createElement('div');
  panel.id = 'cwx-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', '赛博武侠卷宗面板');
  const savedPanel = 读JSON(win, LS_PANEL_POS, null);
  const pw0 = Math.min(940, Math.round(vw0 * 0.94));
  const ph0 = Math.min(680, Math.round(vh0 * 0.88));
  const panelPos = 夹位置(
    savedPanel ? savedPanel.x : Math.round((vw0 - pw0) / 2),
    savedPanel ? savedPanel.y : Math.round((vh0 - ph0) / 2),
    pw0, ph0, win,
  );
  if (panel.style) {
    panel.style.left = panelPos.x + 'px';
    panel.style.top = panelPos.y + 'px';
  }

  // 顶栏（兼桌面端拖拽手柄；移动端排成两行，零裁切零隐藏）
  const top = doc.createElement('div');
  top.className = 'cwx-top';
  const clockEl = doc.createElement('div');
  clockEl.className = 'cwx-clock';
  const metaEl = doc.createElement('div');
  metaEl.className = 'cwx-top-meta';
  const locEl = doc.createElement('div');
  locEl.className = 'cwx-loc';
  const envEl = doc.createElement('div');
  envEl.className = 'cwx-env';
  metaEl.appendChild(locEl);
  metaEl.appendChild(envEl);

  const topActs = doc.createElement('div');
  topActs.className = 'cwx-top-actions';
  const themeBtn = doc.createElement('button');
  themeBtn.type = 'button';
  themeBtn.className = 'cwx-tbtn';
  themeBtn.textContent = theme === 'ink' ? '素纸' : '暗墨';
  const closeBtn = doc.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'cwx-tbtn';
  closeBtn.setAttribute('aria-label', '收起面板');
  closeBtn.textContent = '×';
  topActs.appendChild(themeBtn);
  topActs.appendChild(closeBtn);
  top.appendChild(clockEl);
  top.appendChild(metaEl);
  top.appendChild(topActs);

  // 导航栏
  const nav = doc.createElement('div');
  nav.className = 'cwx-nav';
  nav.setAttribute('role', 'tablist');
  const tabButtons = [];
  页签表.forEach((tab) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'cwx-tab' + (tab.id === activeTab ? ' is-on' : '');
    b.setAttribute('role', 'tab');
    b.setAttribute('data-tab', tab.id);
    b.setAttribute('aria-selected', String(tab.id === activeTab));
    const num = doc.createElement('span');
    num.className = 'cwx-tn';
    num.textContent = tab.num;
    b.appendChild(num);
    b.appendChild(doc.createTextNode(tab.name));
    b.addEventListener('click', () => {
      播放微音('tap');
      activeTab = tab.id;
      更新页签高亮();
      渲染内容();
    });
    tabButtons.push(b);
    nav.appendChild(b);
  });

  const body = doc.createElement('div');
  body.className = 'cwx-body';

  panel.appendChild(top);
  panel.appendChild(nav);
  panel.appendChild(body);
  root.appendChild(orb);
  root.appendChild(panel);
  doc.body.appendChild(root);

  function 更新页签高亮() {
    tabButtons.forEach((b) => {
      const on = b.getAttribute('data-tab') === activeTab;
      b.className = 'cwx-tab' + (on ? ' is-on' : '');
      b.setAttribute('aria-selected', String(on));
    });
  }

  function 更新顶栏(snap) {
    const w = snap.世界;
    clockEl.textContent = `${String(w.日期 || '2187-07-02').replace(/-/g, '.')} ${w.时间 || '09:00'}`;
    locEl.innerHTML = '';
    const citySpan = doc.createElement('span');
    citySpan.textContent = w.所在城市 || '霓渊市';
    locEl.appendChild(citySpan);
    if (w.当前区域) {
      const areaSpan = doc.createElement('span');
      areaSpan.className = 'cwx-loc-area';
      areaSpan.textContent = w.当前区域;
      locEl.appendChild(areaSpan);
    }
    envEl.innerHTML = '';
    const wt = doc.createElement('span');
    wt.textContent = `${w.时段 || '上午'} · ${w.天气 || '晴'}`;
    envEl.appendChild(wt);
    const sec = doc.createElement('span');
    const isAlert = w.治安态 === '戒严' || w.治安态 === '暴乱';
    sec.className = 'cwx-sec' + (isAlert ? ' is-alert' : '');
    sec.textContent = w.治安态 || '常规';
    envEl.appendChild(sec);
  }

  function 渲染内容() {
    const snap = 读快照();
    更新顶栏(snap);
    body.innerHTML = '';
    const tab = 页签表.find((t) => t.id === activeTab) || 页签表[0];
    tab.fn(doc, body, snap, uiState, 渲染内容, api);
  }

  function 设主题(nextTheme) {
    theme = nextTheme === 'paper' ? 'paper' : 'ink';
    root.setAttribute('data-theme', theme);
    themeBtn.textContent = theme === 'ink' ? '素纸' : '暗墨';
    try { (win.localStorage || localStorage).setItem(LS_THEME, theme); } catch (_) {}
    try {
      win.dispatchEvent(new (win.CustomEvent || CustomEvent)('mz-theme-change', { detail: { theme: theme === 'paper' ? 'light' : 'dark' } }));
    } catch (_) {}
  }

  function 开() {
    open = true;
    panel.classList.add('is-open');
    播放微音('open');
    渲染内容();
  }

  function 关() {
    open = false;
    panel.classList.remove('is-open');
    播放微音('close');
  }

  function 切换() {
    if (open) 关(); else 开();
  }

  themeBtn.addEventListener('click', (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    播放微音('toggle');
    设主题(theme === 'ink' ? 'paper' : 'ink');
  });
  closeBtn.addEventListener('click', (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    关();
  });

  // 悬浮球拖拽（桌面与移动端均支持；统一由 click 触发开关避免 pointerup+click 双触发）
  let orbDragging = false;
  let orbMoved = false;
  let justDragged = false;
  let orbStart = { x: 0, y: 0, lx: 0, ly: 0 };
  const onOrbDown = (e) => {
    orbDragging = true;
    orbMoved = false;
    justDragged = false;
    const rect = typeof orb.getBoundingClientRect === 'function' ? orb.getBoundingClientRect() : { left: orbPos.x, top: orbPos.y };
    orbStart = { x: e.clientX || 0, y: e.clientY || 0, lx: rect.left, ly: rect.top };
    if (typeof orb.setPointerCapture === 'function' && e.pointerId != null) {
      try { orb.setPointerCapture(e.pointerId); } catch (_) {}
    }
  };
  const onOrbMove = (e) => {
    if (!orbDragging) return;
    const dx = (e.clientX || 0) - orbStart.x;
    const dy = (e.clientY || 0) - orbStart.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) orbMoved = true;
    const p = 夹位置(orbStart.lx + dx, orbStart.ly + dy, 54, 54, win);
    if (orb.style) { orb.style.left = p.x + 'px'; orb.style.top = p.y + 'px'; }
    写JSON(win, LS_ORB_POS, p);
  };
  const onOrbUp = () => {
    if (!orbDragging) return;
    orbDragging = false;
    if (orbMoved) justDragged = true;
  };
  const onOrbCancel = () => {
    orbDragging = false;
  };
  orb.addEventListener('pointerdown', onOrbDown);
  orb.addEventListener('pointermove', onOrbMove);
  orb.addEventListener('pointerup', onOrbUp);
  orb.addEventListener('pointercancel', onOrbCancel);
  orb.addEventListener('click', () => {
    if (justDragged) { justDragged = false; return; }
    切换();
  });

  // 面板顶栏拖拽（仅桌面端生效；移动端严格固定居中不可拖拽）
  let panelDragging = false;
  let panelStart = { x: 0, y: 0, lx: 0, ly: 0 };
  const onPanelDown = (e) => {
    if (是移动端(win)) return;
    if (e && e.target && e.target.tagName === 'BUTTON') return;
    panelDragging = true;
    const rect = typeof panel.getBoundingClientRect === 'function' ? panel.getBoundingClientRect() : { left: panelPos.x, top: panelPos.y };
    panelStart = { x: e.clientX || 0, y: e.clientY || 0, lx: rect.left, ly: rect.top };
  };
  const onWinMove = (e) => {
    if (!panelDragging || 是移动端(win)) return;
    const dx = (e.clientX || 0) - panelStart.x;
    const dy = (e.clientY || 0) - panelStart.y;
    const rect = typeof panel.getBoundingClientRect === 'function' ? panel.getBoundingClientRect() : { width: pw0, height: ph0 };
    const p = 夹位置(panelStart.lx + dx, panelStart.ly + dy, rect.width || pw0, rect.height || ph0, win);
    if (panel.style) { panel.style.left = p.x + 'px'; panel.style.top = p.y + 'px'; }
    写JSON(win, LS_PANEL_POS, p);
  };
  const onWinUp = () => { panelDragging = false; };
  top.addEventListener('pointerdown', onPanelDown);
  win.addEventListener('pointermove', onWinMove);
  win.addEventListener('pointerup', onWinUp);

  const onKeyDown = (e) => {
    if (e && e.key === 'Escape' && open) 关();
  };
  doc.addEventListener('keydown', onKeyDown);

  const onResize = () => {
    const rOrb = typeof orb.getBoundingClientRect === 'function' ? orb.getBoundingClientRect() : { left: orbPos.x, top: orbPos.y };
    const np = 夹位置(rOrb.left, rOrb.top, 54, 54, win);
    if (orb.style) { orb.style.left = np.x + 'px'; orb.style.top = np.y + 'px'; }
  };
  win.addEventListener('resize', onResize);

  // ST 事件自动刷新与跨卡隔离（兼容 characterId === 0）
  const stUnbinds = [];
  const evs = (typeof tavern_events !== 'undefined' && tavern_events) || (win && win.tavern_events);
  if (typeof eventOn === 'function' && evs) {
    const bind = (ev, fn) => {
      if (!ev) return;
      try {
        const r = eventOn(ev, fn);
        if (r && typeof r.stop === 'function') stUnbinds.push(() => r.stop());
      } catch (_) {}
    };
    bind(evs.CHAT_CHANGED, () => {
      const cur = 读当前角色键(win);
      if (cur === undefined) return;
      if (!ownerKey && cur) ownerKey = cur;
      const isMine = !ownerKey || cur === ownerKey;
      if (root.style) root.style.display = isMine ? '' : 'none';
      if (!isMine && open) 关();
      else if (isMine && open) 渲染内容();
    });
    [evs.MESSAGE_RECEIVED, evs.MESSAGE_EDITED, evs.MESSAGE_DELETED, evs.GENERATION_ENDED].forEach((ev) => {
      bind(ev, () => { if (open) 渲染内容(); });
    });
  }

  let destroyed = false;
  function 销毁() {
    if (destroyed) return;
    destroyed = true;
    stUnbinds.forEach((fn) => { try { fn(); } catch (_) {} });
    stUnbinds.length = 0;
    try { doc.removeEventListener('keydown', onKeyDown); } catch (_) {}
    try { win.removeEventListener('pointermove', onWinMove); } catch (_) {}
    try { win.removeEventListener('pointerup', onWinUp); } catch (_) {}
    try { win.removeEventListener('resize', onResize); } catch (_) {}
    销毁暗骰();
    释放所有图片对象URL();
    移除样式(doc);
    if (root.parentNode) root.parentNode.removeChild(root);
    try { if (win.__CWX_SHELL__ === api) delete win.__CWX_SHELL__; } catch (_) {}
  }

  const selfWin = typeof window !== 'undefined' ? window : win;
  const onLeave = () => 销毁();
  try { selfWin.addEventListener('pagehide', onLeave, { once: true }); } catch (_) {}
  try { selfWin.addEventListener('unload', onLeave, { once: true }); } catch (_) {}

  const api = {
    开,
    关,
    切换,
    refresh: () => { if (open) 渲染内容(); },
    刷新: () => { if (open) 渲染内容(); },
    设主题,
    切页签: (id) => {
      if (!页签表.some((t) => t.id === id)) return;
      activeTab = id;
      更新页签高亮();
      渲染内容();
    },
    销毁,
  };
  win.__CWX_SHELL__ = api;
  更新顶栏(读快照());
  return api;
}
