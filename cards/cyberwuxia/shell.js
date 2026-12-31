// ============================================================
// 赛博武侠 · v9 悬浮球、可展开大面板与独立战斗快捷条外壳
// 交互边界：
//   · 严禁侧滑抽屉
//   · 桌面端（>640px）：悬浮球与大面板均可自由拖拽（面板由顶栏拖动）
//   · 移动端（<=640px）：仅悬浮球可拖拽，面板固定居中自适应不可拖拽
//   · 交战快捷条 + 过载红线赌命骰独立挂载于酒馆输入框上方，无需展开悬浮球
// ============================================================

import {
  宿主窗,
  宿主文档,
  读当前角色键,
  读快照,
  已装义体,
  构建战斗快捷指令,
  填入酒馆输入框,
} from './adapter.js';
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
import { 挂载暗骰, 销毁暗骰, 获取或锁定本轮骰, 解释骰值 } from './dice.js';
import { 播放微音 } from './audio.js';
import { 释放所有图片对象URL } from './assets.js';
import { 挂载江湖终端 } from './terminal/window.js';

const ROOT_ID = 'cwx-root';
const DOCK_ID = 'cwx-combat-dock';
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

  [ROOT_ID, DOCK_ID].forEach((id) => {
    const existing = doc.getElementById(id);
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
  });

  let theme = 'ink';
  try {
    const saved = (win.localStorage || localStorage).getItem(LS_THEME);
    if (saved === 'paper' || saved === 'ink') theme = saved;
  } catch (_) {}

  let open = false;
  let activeTab = 'player';
  let ownerKey = 读当前角色键(win);
  let dockCollapsed = false;
  let dieOpen = false;
  let currentRoll = null;
  let currentLoad = 0;
  let isMineCard = true;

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
  root.setAttribute('data-combat', '0');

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

  // 顶栏（兼桌面端拖拽手柄；移动端两行展示零裁切）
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

  // 导航栏（无红线）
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

  let termApi = null;
  const 置顶主面板 = () => {
    if (root.style) root.style.zIndex = '2147483643';
    if (termApi && typeof termApi.降级层叠 === 'function') termApi.降级层叠();
  };
  panel.addEventListener('pointerdown', 置顶主面板);

  termApi = 挂载江湖终端({
    theme,
    onFocus: (who) => {
      if (who === 'terminal' && root.style) root.style.zIndex = '2147483640';
    },
  });

  // 独立挂载在输入框正上方的战斗快捷条 + 紧凑赌命骰弹窗
  const dock = doc.createElement('div');
  dock.id = DOCK_ID;
  dock.setAttribute('data-combat', '0');
  dock.setAttribute('aria-label', '战斗战术快捷条');

  const dieModal = doc.createElement('div');
  dieModal.className = 'cwx-dock-die';
  dieModal.setAttribute('role', 'dialog');
  dieModal.setAttribute('aria-label', '破绽与过载赌命骰');

  const dcHd = doc.createElement('div');
  dcHd.className = 'cwx-dc-hd';
  const dcTitle = doc.createElement('b');
  dcTitle.textContent = '// OVERLOAD D100 · 过载红线';
  const dcClose = doc.createElement('button');
  dcClose.type = 'button';
  dcClose.className = 'cwx-dc-btn';
  dcClose.textContent = '关闭';
  dcHd.appendChild(dcTitle);
  dcHd.appendChild(dcClose);

  const dcBarWrap = doc.createElement('div');
  dcBarWrap.className = 'cwx-dc-bar-wrap';
  const dcBar = doc.createElement('div');
  dcBar.className = 'cwx-dc-bar';
  const dcBad = doc.createElement('div');
  dcBad.className = 'cwx-dc-zone-bad';
  const dcOk = doc.createElement('div');
  dcOk.className = 'cwx-dc-zone-ok';
  const dcNeedle = doc.createElement('div');
  dcNeedle.className = 'cwx-dc-needle';
  dcBar.appendChild(dcBad);
  dcBar.appendChild(dcOk);
  dcBar.appendChild(dcNeedle);
  const dcLegend = doc.createElement('div');
  dcLegend.className = 'cwx-dc-legend';
  const dcLegBad = doc.createElement('span');
  const dcLegOk = doc.createElement('span');
  dcLegend.appendChild(dcLegBad);
  dcLegend.appendChild(dcLegOk);
  dcBarWrap.appendChild(dcBar);
  dcBarWrap.appendChild(dcLegend);

  const dcRes = doc.createElement('div');
  dcRes.className = 'cwx-dc-res';
  const dcNum = doc.createElement('strong');
  dcNum.textContent = '--';
  const dcDesc = doc.createElement('span');
  dcDesc.textContent = '点击「立即掷骰」锁定本轮 D100，同楼层 Swipe 不重洗。';
  dcRes.appendChild(dcNum);
  dcRes.appendChild(dcDesc);

  const dcActs = doc.createElement('div');
  dcActs.className = 'cwx-dc-acts';
  const dcRollBtn = doc.createElement('button');
  dcRollBtn.type = 'button';
  dcRollBtn.className = 'cwx-dc-btn';
  dcRollBtn.textContent = '立即掷骰';
  const dcSendBtn = doc.createElement('button');
  dcSendBtn.type = 'button';
  dcSendBtn.className = 'cwx-dc-btn is-on';
  dcSendBtn.textContent = '写入输入框';
  dcSendBtn.disabled = true;
  dcActs.appendChild(dcRollBtn);
  dcActs.appendChild(dcSendBtn);

  dieModal.appendChild(dcHd);
  dieModal.appendChild(dcBarWrap);
  dieModal.appendChild(dcRes);
  dieModal.appendChild(dcActs);

  const dockHd = doc.createElement('div');
  dockHd.className = 'cwx-dock-hd';
  const dockTitle = doc.createElement('strong');
  const dockHint = doc.createElement('span');
  dockHint.className = 'cwx-dock-hint';
  const dockFold = doc.createElement('button');
  dockFold.type = 'button';
  dockFold.className = 'cwx-dock-fold';
  dockFold.textContent = '收起';
  dockHd.appendChild(dockTitle);
  dockHd.appendChild(dockHint);
  dockHd.appendChild(dockFold);

  const dockActs = doc.createElement('div');
  dockActs.className = 'cwx-dock-acts';

  dock.appendChild(dieModal);
  dock.appendChild(dockHd);
  dock.appendChild(dockActs);

  function 挂载战斗栏位置() {
    const anchor = (doc.querySelector && (doc.querySelector('#send_form') || doc.querySelector('#send_textarea'))) || null;
    if (anchor && anchor.parentNode && typeof anchor.parentNode.insertBefore === 'function') {
      anchor.parentNode.insertBefore(dock, anchor);
    } else {
      doc.body.appendChild(dock);
    }
  }
  挂载战斗栏位置();

  function 关闭赌命骰() {
    dieOpen = false;
    dieModal.classList.remove('is-open');
    dock.classList.remove('is-die-open');
  }

  function 更新赌命骰说明(snap) {
    currentLoad = Math.max(0, Math.min(100, Number(snap?.玩家?.状态?.义体负荷 || 0)));
    const hasCyber = 已装义体(snap);
    if (dcBad.style) dcBad.style.width = currentLoad + '%';
    if (currentLoad > 0) {
      dcLegBad.textContent = `1~${currentLoad} 过载红区`;
      if (dcLegBad.style) dcLegBad.style.color = '#ff5c66';
      dcLegOk.textContent = currentLoad >= 100 ? '必触发过载红线' : `${currentLoad + 1}~100 安全 / 破绽大优`;
      if (dcLegOk.style) dcLegOk.style.color = '#d4ff00';
    } else {
      dcLegBad.textContent = hasCyber ? '当前负荷 0 · 稳态区间' : '纯武零负荷 · 免疫义体过载与 EMP';
      if (dcLegBad.style) dcLegBad.style.color = '#00e0cf';
      dcLegOk.textContent = '1~100 仅判招式破绽';
      if (dcLegOk.style) dcLegOk.style.color = '#d4ff00';
    }
    if (currentRoll !== null) {
      dcNum.textContent = String(currentRoll);
      if (dcNeedle.style) { dcNeedle.style.display = 'block'; dcNeedle.style.left = currentRoll + '%'; }
      const isBad = currentLoad > 0 && currentRoll <= currentLoad;
      if (isBad) dcRes.classList.add('is-bad');
      else dcRes.classList.remove('is-bad');
      dcDesc.textContent = isBad
        ? `触发过载红线（${currentRoll} ≤ ${currentLoad}）：义体过热/神经噪点爆发！`
        : `${解释骰值(currentRoll, currentLoad)}（${currentRoll}/100）`;
      dcSendBtn.disabled = false;
    } else {
      dcNum.textContent = '--';
      if (dcNeedle.style) dcNeedle.style.display = 'none';
      dcRes.classList.remove('is-bad');
      dcDesc.textContent = '点击「立即掷骰」锁定本轮 D100，同楼层 Swipe 不重洗。';
      dcSendBtn.disabled = true;
    }
  }

  function 更新战斗栏(snap) {
    const inCombat = isMineCard && !!(snap && snap.战斗 && snap.战斗.交战中);
    root.setAttribute('data-combat', inCombat ? '1' : '0');
    dock.setAttribute('data-combat', inCombat ? '1' : '0');
    if (!inCombat) {
      关闭赌命骰();
      return;
    }

    const brief = String(snap.战斗?.敌方简报 || '').trim();
    const envMod = String(snap.战斗?.环境修正 || '').trim();
    dockTitle.textContent = '◆ 交战中' + (brief ? ' · ' + brief : '');
    dockHint.textContent = envMod || '';
    dockHint.style && (dockHint.style.display = envMod ? '' : 'none');

    dockActs.innerHTML = '';
    const cmds = 构建战斗快捷指令(snap);
    cmds.forEach((cmd) => {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'cwx-tac-btn';
      btn.setAttribute('data-tac-id', cmd.id);
      btn.textContent = cmd.label;
      btn.addEventListener('click', () => {
        播放微音('tap');
        填入酒馆输入框(cmd.text);
      });
      dockActs.appendChild(btn);
    });
    const dieBtn = doc.createElement('button');
    dieBtn.type = 'button';
    dieBtn.className = 'cwx-tac-btn is-die';
    dieBtn.setAttribute('data-open-die', '1');
    dieBtn.textContent = '🎲 赌命骰';
    dieBtn.addEventListener('click', () => {
      播放微音('tap');
      dieOpen = !dieOpen;
      if (dieOpen) {
        更新赌命骰说明(读快照());
        dieModal.classList.add('is-open');
        dock.classList.add('is-die-open');
      } else {
        dieModal.classList.remove('is-open');
        dock.classList.remove('is-die-open');
      }
    });
    dockActs.appendChild(dieBtn);
    更新赌命骰说明(snap);
  }

  dockFold.addEventListener('click', () => {
    播放微音('tap');
    dockCollapsed = !dockCollapsed;
    if (dockCollapsed) {
      dock.classList.add('is-collapsed');
      dockFold.textContent = '展开';
      关闭赌命骰();
    } else {
      dock.classList.remove('is-collapsed');
      dockFold.textContent = '收起';
    }
  });
  dcClose.addEventListener('click', () => 关闭赌命骰());
  dcRollBtn.addEventListener('click', () => {
    播放微音('tap');
    const locked = 获取或锁定本轮骰(false);
    currentRoll = Number(locked.roll);
    更新赌命骰说明(读快照());
  });
  dcSendBtn.addEventListener('click', () => {
    if (currentRoll === null) return;
    播放微音('tap');
    const tag = (currentLoad > 0 && currentRoll <= currentLoad)
      ? `（破绽/过载骰 D100=${currentRoll}｜触及义体负荷红线 ${currentLoad}%）`
      : `（破绽/过载骰 D100=${currentRoll}｜${解释骰值(currentRoll, currentLoad)}）`;
    填入酒馆输入框(tag);
    关闭赌命骰();
  });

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
    const pill = doc.createElement('span');
    pill.className = 'cwx-combat-pill';
    pill.textContent = '◆ 交战中';
    envEl.appendChild(pill);
    更新战斗栏(snap);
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
    if (termApi && typeof termApi.设主题 === 'function') termApi.设主题(theme);
    try { (win.localStorage || localStorage).setItem(LS_THEME, theme); } catch (_) {}
    try {
      win.dispatchEvent(new (win.CustomEvent || CustomEvent)('mz-theme-change', { detail: { theme: theme === 'paper' ? 'light' : 'dark' } }));
    } catch (_) {}
  }

  function 开() {
    open = true;
    panel.classList.add('is-open');
    置顶主面板();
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

  // 悬浮球拖拽（统一由 click 触发开关避免 pointerup+click 双触发）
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
  const onOrbCancel = () => { orbDragging = false; };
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
    if (e && e.key === 'Escape') {
      if (dieOpen) 关闭赌命骰();
      else if (open) 关();
    }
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
      isMineCard = !ownerKey || cur === ownerKey;
      currentRoll = null;
      if (root.style) root.style.display = isMineCard ? '' : 'none';
      if (!isMineCard) {
        if (open) 关();
        dock.setAttribute('data-combat', '0');
        关闭赌命骰();
      } else {
        const snap = 读快照();
        更新顶栏(snap);
        if (open) 渲染内容();
      }
      if (termApi && typeof termApi.响应切卡 === 'function') termApi.响应切卡(isMineCard);
    });
    [evs.MESSAGE_RECEIVED, evs.MESSAGE_EDITED, evs.MESSAGE_DELETED, evs.GENERATION_ENDED].forEach((ev) => {
      bind(ev, () => {
        if (!isMineCard) return;
        const snap = 读快照();
        更新顶栏(snap);
        if (open) 渲染内容();
        if (termApi && typeof termApi.refresh === 'function') termApi.refresh();
      });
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
    if (termApi && typeof termApi.销毁 === 'function') termApi.销毁();
    销毁暗骰();
    释放所有图片对象URL();
    移除样式(doc);
    if (dock.parentNode) dock.parentNode.removeChild(dock);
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
    refresh: () => {
      const snap = 读快照();
      更新顶栏(snap);
      if (open) 渲染内容();
    },
    刷新: () => {
      const snap = 读快照();
      更新顶栏(snap);
      if (open) 渲染内容();
    },
    设主题,
    切页签: (id) => {
      if (!页签表.some((t) => t.id === id)) return;
      activeTab = id;
      更新页签高亮();
      渲染内容();
    },
    同步战斗栏: () => 更新战斗栏(读快照()),
    销毁,
  };
  win.__CWX_SHELL__ = api;
  更新顶栏(读快照());
  return api;
}
