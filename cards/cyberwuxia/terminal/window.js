// ============================================================
// 赛博武侠 · 江湖终端独立双悬浮球与手机/平板外壳
// 挂载 #cwx-term-orb 与 #cwx-term-root，与主面板 #cwx-orb / #cwx-panel 并存互不顶掉
// ============================================================

import { 宿主窗, 宿主文档, 读快照, 读聊天作用域键 } from '../adapter.js';
import { 动态事件顺序 } from '../map-config.js';
import { 播放微音 } from '../audio.js';
import { 注入终端样式, 移除终端样式 } from './styles.js';
import { 读终端配置, 读密钥, 读档数据, 写档数据, 清档数据 } from './store.js';
import {
  同步私信备忘注入,
  渲染密讯页,
  渲染百晓页,
  渲染悬赏页,
  渲染快报页,
  渲染人物速改抽屉,
} from './apps-social.js';
import { 渲染商店页 } from './app-shop.js';
import { 渲染底层覆写页 } from './app-root.js';
import { 渲染设置页 } from './app-settings.js';

const TERM_ORB_ID = 'cwx-term-orb';
const TERM_ROOT_ID = 'cwx-term-root';
const LS_TERM_ORB_POS = 'cwx:term-orb-pos';
const LS_TERM_POS = 'cwx:term-pos';

const SVG_NS = 'http://www.w3.org/2000/svg';

function 造SVG(doc, paths, viewBox = '0 0 24 24') {
  const svg = typeof doc.createElementNS === 'function' ? doc.createElementNS(SVG_NS, 'svg') : doc.createElement('svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  paths.forEach(([tag, attrs]) => {
    const child = typeof doc.createElementNS === 'function' ? doc.createElementNS(SVG_NS, tag) : doc.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => child.setAttribute(k, String(v)));
    svg.appendChild(child);
  });
  return svg;
}

const 图标定义 = {
  phone: [['rect', { x: 6, y: 2.5, width: 12, height: 19, rx: 3 }], ['path', { d: 'M10 18h4' }], ['path', { d: 'M10 6h4' }]],
  msg: [['path', { d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' }]],
  forum: [['rect', { x: 3, y: 4, width: 18, height: 16, rx: 3 }], ['path', { d: 'M7 9h10' }], ['path', { d: 'M7 13h6' }], ['path', { d: 'M7 17h4' }]],
  bounty: [['circle', { cx: 12, cy: 12, r: 8 }], ['circle', { cx: 12, cy: 12, r: 3 }], ['path', { d: 'M12 2v4M12 18v4M2 12h4M18 12h4' }]],
  news: [['path', { d: 'M13 2 3 14h8l-1 8 10-12h-8l1-8z' }]],
  shop: [['path', { d: 'M6 8h12l1 12H5L6 8z' }], ['path', { d: 'M9 8V6a3 3 0 0 1 6 0v2' }]],
  root: [['path', { d: 'm4 17 6-6-6-6' }], ['path', { d: 'M12 19h8' }]],
  gear: [['circle', { cx: 12, cy: 12, r: 3 }], ['circle', { cx: 12, cy: 12, r: 8, 'stroke-dasharray': '3 3' }]],
  chevDown: [['path', { d: 'm6 9 6 6 6-6' }]],
};

function el(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function 读JSON(win, key, fb) {
  try {
    const raw = (win.localStorage || localStorage).getItem(key);
    return raw ? JSON.parse(raw) : fb;
  } catch (_) {
    return fb;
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

export function 挂载江湖终端(options = {}) {
  const win = 宿主窗();
  const doc = 宿主文档();
  if (!doc || !doc.body) return null;

  if (win.__CWX_TERMINAL__ && doc.getElementById(TERM_ROOT_ID)) {
    return win.__CWX_TERMINAL__;
  }

  注入终端样式(doc);
  [TERM_ORB_ID, TERM_ROOT_ID].forEach((id) => {
    const old = doc.getElementById(id);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  });

  let theme = options.theme === 'paper' ? 'paper' : 'ink';
  let isMineCard = true;
  let open = false;
  let scope = 读聊天作用域键(win);
  let cfg = 读终端配置(win);
  let data = 读档数据(win, scope, 读快照());
  let reqCtrl = null;
  let toastTimer = 0;

  const ui = {
    app: 'home',
    mode: 'phone', // 'phone' | 'wide'
    msgTab: 'dm',
    activeChatId: null,
    forumBoard: '武林热议',
    activePostId: null,
    shopTab: 'delivery',
    shopMarket: '全部',
    propTab: 'buy',
    rootTab: '玩家',
    rootDraft: null,
    rootBaseSnap: null,
    sheetNpc: null,
    sheetCity: '',
    showKey: false,
    models: [],
    busy: false,
  };

  // 第二悬浮球（端）
  const orb = el(doc, 'button', '');
  orb.id = TERM_ORB_ID;
  orb.type = 'button';
  orb.setAttribute('aria-label', '打开江湖终端');
  orb.appendChild(造SVG(doc, 图标定义.phone));
  orb.appendChild(el(doc, 'span', 't-orb-lbl', '端'));
  const badge = el(doc, 'i', 't-orb-badge', '0');
  orb.appendChild(badge);

  const vw0 = Number(win.innerWidth || 1280);
  const vh0 = Number(win.innerHeight || 800);
  const savedOrb = 读JSON(win, LS_TERM_ORB_POS, null);
  const orbPos = 夹位置(
    savedOrb ? savedOrb.x : (vw0 - 72),
    savedOrb ? savedOrb.y : Math.round(vh0 * 0.42) + 68,
    54, 54, win,
  );
  if (orb.style) {
    orb.style.left = orbPos.x + 'px';
    orb.style.top = orbPos.y + 'px';
  }

  // 终端手机/平板外壳
  const root = el(doc, 'section', '');
  root.id = TERM_ROOT_ID;
  root.setAttribute('data-theme', theme);
  root.setAttribute('aria-label', '江湖终端');
  root.appendChild(el(doc, 'span', 't-hw-btn b1'));
  root.appendChild(el(doc, 'span', 't-hw-btn b2'));
  root.appendChild(el(doc, 'span', 't-hw-btn b3'));

  const screen = el(doc, 'div', 't-screen');
  const statusBar = el(doc, 'div', 't-statusbar');
  const sbTime = el(doc, 'span', 't-sb-time', '18:30');
  const island = el(doc, 'span', 't-island');
  const islandDot = el(doc, 'i', 't-island-dot');
  const islandTxt = el(doc, 'span', 't-island-txt', '霓渊市 · 离线');
  island.appendChild(islandDot);
  island.appendChild(islandTxt);

  const sbRight = el(doc, 'div', 't-sb-right');
  const wideBtn = el(doc, 'button', 't-win-btn t-win-wide', '平板');
  wideBtn.type = 'button';
  wideBtn.title = '切换手机 / 横屏平板';
  const closeBtn = el(doc, 'button', 't-win-btn is-close', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', '收起终端');
  sbRight.appendChild(wideBtn);
  sbRight.appendChild(closeBtn);
  statusBar.appendChild(sbTime);
  statusBar.appendChild(island);
  statusBar.appendChild(sbRight);

  const appMount = el(doc, 'div', 't-app-mount');

  const homeDock = el(doc, 'div', 't-home-dock');
  const homePill = el(doc, 'button', 't-home-pill');
  homePill.type = 'button';
  homePill.setAttribute('aria-label', '回到主屏');
  homePill.appendChild(el(doc, 'i'));
  const minExit = el(doc, 'button', 't-min-exit');
  minExit.type = 'button';
  minExit.setAttribute('aria-label', '收起终端');
  minExit.appendChild(造SVG(doc, 图标定义.chevDown));
  homeDock.appendChild(homePill);
  homeDock.appendChild(minExit);

  const sheetMount = el(doc, 'div');
  const toastEl = el(doc, 'div', 't-toast');
  toastEl.setAttribute('role', 'status');

  screen.appendChild(statusBar);
  screen.appendChild(appMount);
  screen.appendChild(homeDock);
  screen.appendChild(sheetMount);
  screen.appendChild(toastEl);
  root.appendChild(screen);

  const savedPos = 读JSON(win, LS_TERM_POS, null);
  const initPos = 夹位置(
    savedPos ? savedPos.x : Math.round((vw0 - 342) / 2) + 80,
    savedPos ? savedPos.y : Math.round(Math.max(20, (vh0 - 670) / 2)),
    342, 670, win,
  );
  if (root.style) {
    root.style.left = initPos.x + 'px';
    root.style.top = initPos.y + 'px';
  }

  doc.body.appendChild(orb);
  doc.body.appendChild(root);

  function toast(msg) {
    toastEl.textContent = String(msg || '');
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
  }

  function 取消在途请求() {
    if (reqCtrl) {
      try { reqCtrl.abort(); } catch (_) {}
      reqCtrl = null;
    }
    ui.busy = false;
  }

  function 获取Signal() {
    if (reqCtrl) { try { reqCtrl.abort(); } catch (_) {} }
    reqCtrl = typeof AbortController === 'function' ? new AbortController() : null;
    return reqCtrl ? reqCtrl.signal : undefined;
  }

  function 保存档数据() {
    写档数据(win, scope, data);
    同步私信备忘注入(win, cfg, data, isMineCard);
  }

  function 置顶终端() {
    if (typeof options.onFocus === 'function') options.onFocus('terminal');
    if (root.style) root.style.zIndex = '2147483643';
  }

  function 更新状态栏(snap) {
    const city = String(snap.世界?.所在城市 || '霓渊市');
    sbTime.textContent = String(snap.世界?.时间 || '18:30');
    const isOnline = cfg.apiMode !== 'offline';
    if (isOnline) islandDot.classList.remove('is-off');
    else islandDot.classList.add('is-off');
    islandTxt.textContent = `${city} · ${cfg.apiMode === 'custom' ? '副API' : (cfg.apiMode === 'host' ? '主接口' : '离线')}`;
    wideBtn.textContent = ui.mode === 'wide' ? '手机' : '平板';
    if (ui.mode === 'wide') root.classList.add('is-wide');
    else root.classList.remove('is-wide');
    const openBounties = (data.bounties || []).filter((b) => !b.accepted).length;
    badge.textContent = String(openBounties);
    if (openBounties > 0) badge.classList.add('is-show');
    else badge.classList.remove('is-show');
  }

  function 渲染Dock() {
    const wrap = el(doc, 'div', 't-dock-wrap');
    const nav = el(doc, 'nav', 't-dock');
    nav.setAttribute('aria-label', '常用应用');
    [
      ['msg', '密讯', 图标定义.msg],
      ['forum', '百晓', 图标定义.forum],
      ['bounty', '悬赏', 图标定义.bounty],
      ['shop', '商店', 图标定义.shop],
    ].forEach(([id, lbl, paths]) => {
      const btn = el(doc, 'button', 't-dock-btn' + (ui.app === id ? ' is-on' : ''));
      btn.type = 'button';
      btn.appendChild(造SVG(doc, paths));
      btn.appendChild(el(doc, 'span', '', lbl));
      btn.addEventListener('click', () => {
        播放微音('tap');
        ui.app = id;
        ui.activeChatId = null;
        ui.activePostId = null;
        渲染();
      });
      nav.appendChild(btn);
    });
    wrap.appendChild(nav);
    return wrap;
  }

  function 渲染主屏(snap) {
    const sc = el(doc, 'div', 't-scroll');
    const layout = el(doc, 'div', 't-home-layout');
    const left = el(doc, 'div', 't-home-left');
    const right = el(doc, 'div', 't-home-right');

    const hero = el(doc, 'section', 't-hero');
    const ht = el(doc, 'div', 't-hero-top');
    const hl = el(doc, 'div');
    hl.appendChild(el(doc, 'div', 't-hero-city', snap.世界?.所在城市 || '霓渊市'));
    hl.appendChild(el(doc, 'div', 't-hero-sub', `${snap.世界?.日期 || ''} · ${snap.世界?.天气 || '晴'} · ${snap.世界?.治安态 || '常规'}`));
    ht.appendChild(hl);
    ht.appendChild(el(doc, 'span', 't-hero-tag', `暗流 ${snap.世界演进?.暗流阶段 ?? 0} 阶`));
    hero.appendChild(ht);

    const hs = el(doc, 'div', 't-hero-stats');
    const makeStat = (lbl, val, cls) => {
      const box = el(doc, 'div');
      box.appendChild(el(doc, 'small', '', lbl));
      box.appendChild(el(doc, 'b', cls || '', val));
      hs.appendChild(box);
    };
    makeStat('信用点', String(snap.玩家?.信用点 ?? 0), 'is-lime');
    makeStat('在场熟人', `${Array.isArray(snap.在场) ? snap.在场.length : 0} 人`, 'is-cyan');
    makeStat('接口状态', cfg.apiMode === 'offline' ? '离线降级' : '按需在线', '');
    hero.appendChild(hs);
    left.appendChild(hero);

    // 快捷条 1：密讯
    const firstDmName = Object.keys(data.threads || {})[0];
    const firstDmMsg = firstDmName && data.threads[firstDmName]?.slice(-1)[0];
    const s1 = el(doc, 'button', 't-home-strip');
    s1.type = 'button';
    s1.appendChild(el(doc, 'i', 't-hs-mark is-cyan'));
    const b1 = el(doc, 'div', 't-hs-body');
    b1.appendChild(el(doc, 'b', '', firstDmMsg ? `${firstDmName}：${firstDmMsg.text}` : '密讯加密信道就绪'));
    b1.appendChild(el(doc, 'small', '', '密讯 · 点击直达并支持人物速改'));
    s1.appendChild(b1);
    s1.appendChild(el(doc, 'span', 't-hs-go', '›'));
    s1.addEventListener('click', () => { ui.app = 'msg'; ui.activeChatId = firstDmName || null; 渲染(); });
    left.appendChild(s1);

    // 快捷条 2：快报摘要
    const activeEv = 动态事件顺序.filter((k) => {
      const v = snap.世界演进?.动态事件?.[k];
      return v && v !== '潜伏' && v !== '已落幕';
    }).slice(0, 2).map((k) => `${k}·${snap.世界演进.动态事件[k]}`).join('｜');
    const s2 = el(doc, 'button', 't-home-strip');
    s2.type = 'button';
    s2.appendChild(el(doc, 'i', 't-hs-mark'));
    const b2 = el(doc, 'div', 't-hs-body');
    b2.appendChild(el(doc, 'b', '', activeEv || '江湖暂无显著异动'));
    b2.appendChild(el(doc, 'small', '', '快报 · 由当前 MVU 零消耗汇总'));
    s2.appendChild(b2);
    s2.appendChild(el(doc, 'span', 't-hs-go', '›'));
    s2.addEventListener('click', () => { ui.app = 'news'; 渲染(); });
    left.appendChild(s2);

    const grid = el(doc, 'section', 't-grid-apps');
    const openBounties = (data.bounties || []).filter((b) => !b.accepted).length;
    const pendingOrders = (data.orders || []).filter((o) => !o.done).length;
    [
      { id: 'msg', name: '密讯', cls: 'c-cyan', icon: 图标定义.msg, badge: Array.isArray(snap.在场) ? snap.在场.length : 0 },
      { id: 'forum', name: '百晓', cls: 'c-lime', icon: 图标定义.forum, badge: 0 },
      { id: 'bounty', name: '悬赏', cls: 'c-amber', icon: 图标定义.bounty, badge: openBounties },
      { id: 'news', name: '快报', cls: 'c-ink', icon: 图标定义.news, badge: 0 },
      { id: 'shop', name: '商店', cls: 'c-purple', icon: 图标定义.shop, badge: pendingOrders },
      { id: 'root', name: '底层覆写', cls: 'c-root', icon: 图标定义.root, badge: 0 },
      { id: 'settings', name: '设置', cls: 'c-gear', icon: 图标定义.gear, badge: 0 },
    ].forEach((a) => {
      const tile = el(doc, 'button', 't-app-tile');
      tile.type = 'button';
      tile.setAttribute('data-term-app', a.id);
      const ico = el(doc, 'span', `t-app-icon ${a.cls}`);
      ico.appendChild(造SVG(doc, a.icon));
      if (a.badge > 0) ico.appendChild(el(doc, 'i', 't-app-badge', String(a.badge)));
      tile.appendChild(ico);
      tile.appendChild(el(doc, 'span', 't-app-name', a.name));
      tile.addEventListener('click', () => {
        播放微音('tap');
        ui.app = a.id;
        ui.activeChatId = null;
        ui.activePostId = null;
        if (a.id === 'root') {
          ui.rootDraft = null;
          ui.rootBaseSnap = null;
        }
        渲染();
      });
      grid.appendChild(tile);
    });
    right.appendChild(grid);

    layout.appendChild(left);
    layout.appendChild(right);
    sc.appendChild(layout);
    appMount.appendChild(sc);
    appMount.appendChild(渲染Dock());
  }

  function 渲染() {
    const snap = 读快照();
    更新状态栏(snap);
    appMount.innerHTML = '';
    sheetMount.innerHTML = '';

    const ctx = {
      win, doc, mount: appMount, snap, data, ui, cfg,
      apiKey: 读密钥(win),
      saveData: 保存档数据,
      toast,
      rerender: 渲染,
      renderDock: 渲染Dock,
      getSignal: 获取Signal,
      onToggleMode: () => {
        ui.mode = ui.mode === 'wide' ? 'phone' : 'wide';
        渲染();
      },
      onConfigChange: (next) => {
        cfg = next;
        同步私信备忘注入(win, cfg, data, isMineCard);
      },
      onClearData: () => {
        data = 清档数据(win, scope, snap);
        同步私信备忘注入(win, cfg, data, isMineCard);
      },
    };

    if (ui.app === 'home') 渲染主屏(snap);
    else if (ui.app === 'msg') 渲染密讯页(ctx);
    else if (ui.app === 'forum') 渲染百晓页(ctx);
    else if (ui.app === 'bounty') 渲染悬赏页(ctx);
    else if (ui.app === 'news') 渲染快报页(ctx);
    else if (ui.app === 'shop') 渲染商店页(ctx);
    else if (ui.app === 'root') 渲染底层覆写页(ctx);
    else if (ui.app === 'settings') 渲染设置页(ctx);

    if (ui.sheetNpc) {
      sheetMount.appendChild(渲染人物速改抽屉({
        win, doc, snap, ui, toast, rerender: 渲染,
        onClose: () => { ui.sheetNpc = null; 渲染(); },
      }, ui.sheetNpc, ui.sheetCity));
    }
  }

  function 开() {
    open = true;
    root.classList.add('is-open');
    orb.classList.add('is-open');
    置顶终端();
    播放微音('open');
    渲染();
  }

  function 关() {
    open = false;
    root.classList.remove('is-open');
    orb.classList.remove('is-open');
    ui.sheetNpc = null;
    播放微音('close');
  }

  function 切换() {
    if (open) 关(); else 开();
  }

  function 响应切卡(mine) {
    isMineCard = Boolean(mine);
    取消在途请求();
    const nextScope = 读聊天作用域键(win);
    if (nextScope !== scope) {
      scope = nextScope;
      data = 读档数据(win, scope, 读快照());
      ui.activeChatId = null;
      ui.activePostId = null;
      ui.rootDraft = null;
      ui.rootBaseSnap = null;
      ui.sheetNpc = null;
    }
    if (orb.style) orb.style.display = isMineCard ? '' : 'none';
    if (root.style) root.style.display = isMineCard ? '' : 'none';
    if (!isMineCard) {
      if (open) 关();
      同步私信备忘注入(win, cfg, data, false);
    } else {
      同步私信备忘注入(win, cfg, data, true);
      if (open) 渲染();
      else 更新状态栏(读快照());
    }
  }

  function 设主题(nextTheme) {
    theme = nextTheme === 'paper' ? 'paper' : 'ink';
    root.setAttribute('data-theme', theme);
  }

  wideBtn.addEventListener('click', (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    ui.mode = ui.mode === 'wide' ? 'phone' : 'wide';
    渲染();
  });
  closeBtn.addEventListener('click', (e) => { if (e && e.stopPropagation) e.stopPropagation(); 关(); });
  minExit.addEventListener('click', (e) => { if (e && e.stopPropagation) e.stopPropagation(); 关(); });
  homePill.addEventListener('click', () => {
    ui.app = 'home'; ui.activeChatId = null; ui.activePostId = null; ui.sheetNpc = null;
    渲染();
  });
  root.addEventListener('pointerdown', 置顶终端);

  // 独立悬浮球拖拽 + 单击切换
  let orbDrag = false;
  let orbMoved = false;
  let justDragged = false;
  let orbStart = { x: 0, y: 0, lx: 0, ly: 0 };
  orb.addEventListener('pointerdown', (e) => {
    orbDrag = true; orbMoved = false; justDragged = false;
    const r = typeof orb.getBoundingClientRect === 'function' ? orb.getBoundingClientRect() : { left: orbPos.x, top: orbPos.y };
    orbStart = { x: e.clientX || 0, y: e.clientY || 0, lx: r.left, ly: r.top };
    if (typeof orb.setPointerCapture === 'function' && e.pointerId != null) {
      try { orb.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });
  orb.addEventListener('pointermove', (e) => {
    if (!orbDrag) return;
    const dx = (e.clientX || 0) - orbStart.x;
    const dy = (e.clientY || 0) - orbStart.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) orbMoved = true;
    const p = 夹位置(orbStart.lx + dx, orbStart.ly + dy, 54, 54, win);
    if (orb.style) { orb.style.left = p.x + 'px'; orb.style.top = p.y + 'px'; }
    写JSON(win, LS_TERM_ORB_POS, p);
  });
  orb.addEventListener('pointerup', () => { if (!orbDrag) return; orbDrag = false; if (orbMoved) justDragged = true; });
  orb.addEventListener('pointercancel', () => { orbDrag = false; });
  orb.addEventListener('click', () => {
    if (justDragged) { justDragged = false; return; }
    切换();
  });

  // 顶栏拖拽（桌面端生效）
  let winDrag = false;
  let winStart = { x: 0, y: 0, lx: 0, ly: 0 };
  const onBarDown = (e) => {
    if (是移动端(win)) return;
    if (e && e.target && e.target.tagName === 'BUTTON') return;
    winDrag = true;
    root.classList.add('is-dragging');
    const r = typeof root.getBoundingClientRect === 'function' ? root.getBoundingClientRect() : { left: initPos.x, top: initPos.y };
    winStart = { x: e.clientX || 0, y: e.clientY || 0, lx: r.left, ly: r.top };
  };
  const onWinMove = (e) => {
    if (!winDrag || 是移动端(win)) return;
    const dx = (e.clientX || 0) - winStart.x;
    const dy = (e.clientY || 0) - winStart.y;
    const w = ui.mode === 'wide' ? 800 : 342;
    const h = ui.mode === 'wide' ? 540 : 670;
    const p = 夹位置(winStart.lx + dx, winStart.ly + dy, w, h, win);
    if (root.style) { root.style.left = p.x + 'px'; root.style.top = p.y + 'px'; }
    写JSON(win, LS_TERM_POS, p);
  };
  const onWinUp = () => {
    if (!winDrag) return;
    winDrag = false;
    root.classList.remove('is-dragging');
  };
  statusBar.addEventListener('pointerdown', onBarDown);
  win.addEventListener('pointermove', onWinMove);
  win.addEventListener('pointerup', onWinUp);

  const onKeyDown = (e) => {
    if (e && e.key === 'Escape' && open) {
      if (ui.sheetNpc) { ui.sheetNpc = null; 渲染(); }
      else 关();
    }
  };
  doc.addEventListener('keydown', onKeyDown);

  const onThemeEvent = (e) => {
    if (!e || !e.detail) return;
    设主题(e.detail.theme === 'light' ? 'paper' : 'ink');
  };
  win.addEventListener('mz-theme-change', onThemeEvent);

  const onResize = () => {
    const r = typeof orb.getBoundingClientRect === 'function' ? orb.getBoundingClientRect() : { left: orbPos.x, top: orbPos.y };
    const p = 夹位置(r.left, r.top, 54, 54, win);
    if (orb.style) { orb.style.left = p.x + 'px'; orb.style.top = p.y + 'px'; }
  };
  win.addEventListener('resize', onResize);

  let destroyed = false;
  function 销毁() {
    if (destroyed) return;
    destroyed = true;
    clearTimeout(toastTimer);
    取消在途请求();
    同步私信备忘注入(win, cfg, data, false);
    try { doc.removeEventListener('keydown', onKeyDown); } catch (_) {}
    try { win.removeEventListener('pointermove', onWinMove); } catch (_) {}
    try { win.removeEventListener('pointerup', onWinUp); } catch (_) {}
    try { win.removeEventListener('resize', onResize); } catch (_) {}
    try { win.removeEventListener('mz-theme-change', onThemeEvent); } catch (_) {}
    移除终端样式(doc);
    if (orb.parentNode) orb.parentNode.removeChild(orb);
    if (root.parentNode) root.parentNode.removeChild(root);
    try { if (win.__CWX_TERMINAL__ === api) delete win.__CWX_TERMINAL__; } catch (_) {}
  }

  const api = {
    开,
    关,
    切换,
    refresh: () => {
      if (!isMineCard) return;
      if (open) 渲染();
      else 更新状态栏(读快照());
    },
    设主题,
    切模式: (m) => { ui.mode = m === 'wide' ? 'wide' : 'phone'; if (open) 渲染(); else 更新状态栏(读快照()); },
    切应用: (id) => { ui.app = id || 'home'; ui.activeChatId = null; ui.activePostId = null; if (open) 渲染(); },
    响应切卡,
    置顶: 置顶终端,
    降级层叠: () => { if (root.style) root.style.zIndex = '2147483641'; },
    销毁,
  };
  win.__CWX_TERMINAL__ = api;
  同步私信备忘注入(win, cfg, data, isMineCard);
  更新状态栏(读快照());
  return api;
}
