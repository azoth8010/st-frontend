// ============================================================
// 赛博武侠 · v9 面板 7 页签渲染器（Swiss 潮牌信息带统一语言）
//   01 玩家 · 02 武囊 · 03 据点 · 04 舆图 · 05 人物 · 06 任务 · 07 设置
// ============================================================

import {
  资产文件,
  十城数据,
  暗流阶段表,
  动态事件顺序,
  据点类型列表,
  据点功能列表,
  人物头像拼音,
} from './map-config.js';
import {
  计算境界信息,
  计算据点汇总,
  计算单据点日收,
  切换人物置顶,
  填入酒馆输入框,
  是女性角色,
} from './adapter.js';
import {
  挂载渐进图,
  本地包已开,
  设本地包开关,
  自动更新已开,
  设自动更新开关,
  统计图片缓存,
  清空图片缓存,
  检查远端资产清单,
} from './assets.js';
import { 暗骰已开, 设暗骰开关, 读锁定骰, 解释骰值 } from './dice.js';
import { 音效已开, 设音效开关, 播放微音 } from './audio.js';
import { 导出脱敏备份JSON, 校验并导入备份JSON } from './backup.js';

function el(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function 构造分节头(doc, idx, title, metaText, isWarn = false) {
  const hd = el(doc, 'div', 'cwx-band-hd');
  const left = el(doc, 'div', 'cwx-bh-l');
  left.appendChild(el(doc, 'span', 'cwx-bh-idx', idx));
  left.appendChild(el(doc, 'span', 'cwx-bh-t', title));
  hd.appendChild(left);
  if (metaText) {
    hd.appendChild(el(doc, 'span', 'cwx-bh-meta' + (isWarn ? ' is-warn' : ''), metaText));
  }
  return hd;
}

function 槽位已用(val) {
  const v = String(val ?? '').trim();
  return !!(v && v !== '无' && v !== 'null' && v !== 'undefined' && !v.startsWith('空槽') && v !== '未植入');
}

function 构造竖排空心境界SVG(doc, realmName) {
  const chars = String(realmName || '凡躯境').split('').slice(0, 3);
  const svgNS = 'http://www.w3.org/2000/svg';
  const create = (t) => (typeof doc.createElementNS === 'function' ? doc.createElementNS(svgNS, t) : doc.createElement(t));
  const svg = create('svg');
  svg.setAttribute('viewBox', '0 0 72 224');
  svg.setAttribute('class', 'cwx-poster-realm-svg');
  svg.setAttribute('aria-hidden', 'true');
  chars.forEach((ch, idx) => {
    const t = create('text');
    t.setAttribute('x', '36');
    t.setAttribute('y', String(58 + idx * 70));
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-family', '"Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif');
    t.setAttribute('font-size', '58');
    t.setAttribute('font-weight', '700');
    t.setAttribute('fill', 'none');
    t.setAttribute('stroke', '#f3f4f1');
    t.setAttribute('stroke-width', '1.8');
    t.textContent = ch;
    svg.appendChild(t);
  });
  return svg;
}

function pct(cur, max) {
  const m = Math.max(1, Number(max) || 1);
  return Math.max(0, Math.min(100, Math.round((Number(cur) || 0) * 100 / m)));
}

/* ==================== 01 玩家 ==================== */
export function 渲染玩家页(doc, body, snap) {
  const p = snap.玩家;
  const a = p.档案;
  const attr = p.属性;
  const st = p.状态;
  const der = p.派生;
  const realmInfo = 计算境界信息(der.战力值);
  const female = 是女性角色(a.性别);

  const grid = el(doc, 'div', 'cwx-player-grid');

  // 左侧海报卡片（默认女侠客，COMBAT POWER // 战力值 保持原样）
  const poster = el(doc, 'aside', 'cwx-poster');
  poster.appendChild(el(doc, 'div', 'cwx-poster-grid-bg'));
  const sil = el(doc, 'img', 'cwx-poster-sil' + (female ? ' is-female' : ''));
  sil.alt = female ? '女侠客剪影' : '男侠客剪影';
  sil.setAttribute('data-asset', female ? 资产文件.silhouetteFemale : 资产文件.silhouetteMale);
  挂载渐进图(sil, female ? 资产文件.silhouetteFemale : 资产文件.silhouetteMale);
  poster.appendChild(sil);
  poster.appendChild(el(doc, 'div', 'cwx-poster-vig'));
  poster.appendChild(el(doc, 'div', 'cwx-poster-slash'));
  poster.appendChild(构造竖排空心境界SVG(doc, realmInfo.name));

  const pTop = el(doc, 'div', 'cwx-poster-top');
  pTop.appendChild(el(doc, 'span', 'cwx-poster-kicker', 'CWX // PLAYER'));
  pTop.appendChild(el(doc, 'div', 'cwx-poster-name', a.姓名 || '无名行客'));
  const badges = el(doc, 'div', 'cwx-poster-badges');
  if (a.称号) badges.appendChild(el(doc, 'span', 'cwx-pbadge', a.称号));
  badges.appendChild(el(doc, 'span', 'cwx-pbadge is-ghost', a.所属势力 || '散人'));
  badges.appendChild(el(doc, 'span', 'cwx-pbadge is-ghost', female ? '女' : '男'));
  pTop.appendChild(badges);
  if (a.出身) pTop.appendChild(el(doc, 'div', 'cwx-poster-meta', a.出身));
  poster.appendChild(pTop);

  const pBot = el(doc, 'div', 'cwx-poster-bot');
  const pow = el(doc, 'div', 'cwx-poster-pow');
  pow.appendChild(el(doc, 'div', 'cwx-poster-pow-l', 'COMBAT POWER // 战力值'));
  pow.appendChild(el(doc, 'div', 'cwx-poster-pow-v', String(der.战力值)));
  pow.appendChild(el(doc, 'div', 'cwx-poster-pow-d', realmInfo.nextName ? `距${realmInfo.nextName} +${realmInfo.diff}` : '已臻天极之巅'));
  pBot.appendChild(pow);
  const ft = el(doc, 'div', 'cwx-poster-ft');
  const cBox = el(doc, 'div');
  cBox.appendChild(el(doc, 'small', '', '信用点'));
  cBox.appendChild(el(doc, 'b', '', Number(p.信用点 || 0).toLocaleString('en-US')));
  const rBox = el(doc, 'div');
  rBox.appendChild(el(doc, 'small', '', '江湖声望'));
  rBox.appendChild(el(doc, 'b', '', (p.江湖声望 > 0 ? '+' : '') + p.江湖声望));
  ft.appendChild(cBox);
  ft.appendChild(rBox);
  pBot.appendChild(ft);
  poster.appendChild(pBot);
  grid.appendChild(poster);

  // 右侧四条 Swiss 信息带（严格与左海报等高齐平，战斗条已移至输入框上方）
  const stack = el(doc, 'section', 'cwx-right-stack');

  const statBand = el(doc, 'div', 'cwx-band');
  statBand.appendChild(构造分节头(doc, '01', '五维基础', 'SCALE 0~9999'));
  const sr = el(doc, 'div', 'cwx-stats-row');
  ['力量', '敏捷', '内力', '体质', '精神'].forEach((k) => {
    const b = el(doc, 'div', 'cwx-stat-box');
    b.appendChild(el(doc, 'div', 'cwx-stat-l', k));
    b.appendChild(el(doc, 'div', 'cwx-stat-v', String(attr[k] ?? 0)));
    sr.appendChild(b);
  });
  statBand.appendChild(sr);
  stack.appendChild(statBand);

  const loadNum = Number(st.义体负荷 || 0);
  const gBand = el(doc, 'div', 'cwx-band');
  gBand.appendChild(构造分节头(
    doc,
    '02',
    '气血与义体红线',
    loadNum >= 80 ? `负荷 ${loadNum}% · 红区反噬` : (loadNum >= 50 ? `负荷 ${loadNum}% · 过热警戒` : `负荷 ${loadNum}% · 运转平稳`),
    loadNum >= 50,
  ));
  const gs = el(doc, 'div', 'cwx-gauges');
  const addGauge = (label, cur, max, cls) => {
    const row = el(doc, 'div', 'cwx-g-row');
    row.appendChild(el(doc, 'span', 'cwx-g-l', label));
    const tr = el(doc, 'div', 'cwx-g-track');
    const fl = el(doc, 'div', 'cwx-g-fill ' + cls);
    if (fl.style) fl.style.width = pct(cur, max) + '%';
    tr.appendChild(fl);
    row.appendChild(tr);
    const valEl = el(doc, 'span', 'cwx-g-val');
    valEl.appendChild(el(doc, 'b', '', String(cur)));
    valEl.appendChild(doc.createTextNode('/' + String(max)));
    row.appendChild(valEl);
    gs.appendChild(row);
  };
  addGauge('生命', st.生命, der.最大生命, 'is-hp');
  addGauge('内力', st.内力, der.最大内力, 'is-mp');
  addGauge('精神', st.精神, der.最大精神, 'is-sp');
  addGauge('体力', st.体力, der.最大体力, 'is-stm');
  addGauge('义体负荷', loadNum, 100, 'is-load' + (loadNum >= 50 ? ' is-high' : ''));
  gBand.appendChild(gs);
  if (Array.isArray(st.异常状态) && st.异常状态.length) {
    const dbs = el(doc, 'div', 'cwx-debuffs');
    st.异常状态.forEach((d) => dbs.appendChild(el(doc, 'span', 'cwx-debuff', d)));
    gBand.appendChild(dbs);
  }
  stack.appendChild(gBand);

  const cyBand = el(doc, 'div', 'cwx-band');
  cyBand.appendChild(构造分节头(doc, '03', '四槽植入义体', 'NEURAL / TORSO / LIMBS / OPTICS'));
  const cg = el(doc, 'div', 'cwx-cyber-grid');
  [['神经', 'NEURAL'], ['躯干', 'TORSO'], ['四肢', 'LIMBS'], ['感官', 'OPTICS']].forEach(([k, en]) => {
    const used = 槽位已用(p.义体[k]);
    const box = el(doc, 'div', 'cwx-cyber-slot' + (used ? ' is-used' : ''));
    box.appendChild(el(doc, 'small', '', `${k} // ${en}`));
    box.appendChild(el(doc, 'b', '', used ? p.义体[k] : '空槽（0负荷）'));
    cg.appendChild(box);
  });
  cyBand.appendChild(cg);
  stack.appendChild(cyBand);

  const eqBand = el(doc, 'div', 'cwx-band');
  eqBand.appendChild(构造分节头(doc, '04', '外置装备速览', '零义体负荷'));
  const eg = el(doc, 'div', 'cwx-eq-grid');
  ['武器', '防具', '饰品'].forEach((k) => {
    const tile = el(doc, 'div', 'cwx-eq-tile');
    tile.appendChild(el(doc, 'small', '', k));
    tile.appendChild(el(doc, 'b', '', p.装备[k] || '未佩戴'));
    eg.appendChild(tile);
  });
  eqBand.appendChild(eg);
  stack.appendChild(eqBand);

  grid.appendChild(stack);
  body.appendChild(grid);
}

/* ==================== 02 武囊 ==================== */
export function 渲染武囊页(doc, body, snap, uiState, rerender) {
  const p = snap.玩家;

  const eqBand = el(doc, 'div', 'cwx-band');
  eqBand.appendChild(构造分节头(doc, '01', '外置装备', '穿脱不产生义体负荷'));
  const eg = el(doc, 'div', 'cwx-eq-grid');
  ['武器', '防具', '饰品'].forEach((k) => {
    const box = el(doc, 'div', 'cwx-cyber-slot' + (p.装备[k] ? ' is-used' : ''));
    box.appendChild(el(doc, 'small', '', k));
    box.appendChild(el(doc, 'b', '', p.装备[k] || '未佩戴'));
    eg.appendChild(box);
  });
  eqBand.appendChild(eg);
  body.appendChild(eqBand);

  const skills = Object.entries(p.功法 || {});
  const skBand = el(doc, 'div', 'cwx-band');
  skBand.appendChild(构造分节头(doc, '02', `功法卷宗`, `${skills.length} 门`));
  if (!skills.length) {
    skBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', '暂未修习功法。'));
  } else {
    const sg = el(doc, 'div', 'cwx-skill-grid');
    skills.forEach(([, sk]) => {
      const box = el(doc, 'div', 'cwx-cyber-slot is-used');
      box.appendChild(el(doc, 'small', '', `${sk.流派 || '武道'} · ${sk.阶位 || '初阶'} · 熟练 ${sk.熟练度 ?? 0}%`));
      box.appendChild(el(doc, 'b', '', sk.名称 || '未命名功法'));
      if (sk.简介) box.appendChild(el(doc, 'div', 'cwx-muted', sk.简介));
      const pg = el(doc, 'div', 'cwx-prog');
      const bar = el(doc, 'i');
      if (bar.style) bar.style.width = pct(sk.熟练度 ?? 0, 100) + '%';
      pg.appendChild(bar);
      box.appendChild(pg);
      sg.appendChild(box);
    });
    skBand.appendChild(sg);
  }
  body.appendChild(skBand);

  const bagEntries = Object.entries(p.背包 || {});
  const bagBand = el(doc, 'div', 'cwx-band');
  const bh = 构造分节头(doc, '03', `随身行囊`, `${bagEntries.length} 类`);
  const kw = el(doc, 'input', 'cwx-search');
  kw.type = 'text';
  kw.placeholder = '筛选物品名或类型…';
  kw.value = uiState.bagQuery || '';
  kw.addEventListener('input', () => {
    uiState.bagQuery = kw.value;
    rerender();
  });
  bh.appendChild(kw);
  bagBand.appendChild(bh);

  const q = String(uiState.bagQuery || '').trim();
  const filtered = bagEntries.filter(([name, info]) => !q || name.includes(q) || String(info?.类型 || '').includes(q));
  if (!filtered.length) {
    bagBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', q ? '没有匹配的物品。' : '行囊空空如也。'));
  } else {
    const bl = el(doc, 'div', 'cwx-bag-list');
    filtered.forEach(([name, info]) => {
      const it = el(doc, 'div', 'cwx-bag-item');
      const left = el(doc, 'div');
      left.appendChild(el(doc, 'b', '', name));
      left.appendChild(el(doc, 'div', 'cwx-muted', `${info?.类型 || '杂物'}${info?.描述 ? ' · ' + info.描述 : ''}`));
      it.appendChild(left);
      it.appendChild(el(doc, 'span', 'cwx-bag-qty', '×' + (info?.数量 ?? 1)));
      bl.appendChild(it);
    });
    bagBand.appendChild(bl);
  }
  body.appendChild(bagBand);
}

/* ==================== 03 据点 ==================== */
export function 渲染据点页(doc, body, snap, uiState, rerender) {
  const sum = 计算据点汇总(snap.据点);
  const bBand = el(doc, 'div', 'cwx-band');
  bBand.appendChild(构造分节头(doc, '01', '名下据点', `${sum.active}/${sum.total} 正常 · +${sum.dailyIncome}/日`));
  const bar = el(doc, 'div', 'cwx-base-bar');
  const metrics = el(doc, 'div', 'cwx-base-metrics');
  const m1 = el(doc, 'span');
  m1.appendChild(el(doc, 'b', '', String(sum.total)));
  m1.appendChild(doc.createTextNode(' 处据点'));
  const m2 = el(doc, 'span', 'is-inc');
  m2.appendChild(el(doc, 'b', '', `+${sum.dailyIncome}`));
  m2.appendChild(doc.createTextNode('/日'));
  const tip = el(doc, 'span', 'cwx-help-tip', '?');
  tip.title = '每日收入汇总：仅统计「正常」且含「收入」功能的据点（简陋 +20 / 普通 +50 / 精良 +100 / 豪华 +200）。';
  m2.appendChild(tip);
  const m3 = el(doc, 'span');
  m3.appendChild(el(doc, 'b', '', `${sum.active}/${sum.total}`));
  m3.appendChild(doc.createTextNode(' 正常运转'));
  metrics.appendChild(m1);
  metrics.appendChild(m2);
  metrics.appendChild(m3);
  bar.appendChild(metrics);

  const filters = el(doc, 'div');
  if (filters.style) { filters.style.display = 'flex'; filters.style.gap = '5px'; filters.style.flexWrap = 'wrap'; }
  ['全部', ...据点类型列表].forEach((t) => {
    const b = el(doc, 'button', 'cwx-chip' + ((uiState.baseFilter || '全部') === t ? ' is-on' : ''), t);
    b.type = 'button';
    b.addEventListener('click', () => { 播放微音('tap'); uiState.baseFilter = t; rerender(); });
    filters.appendChild(b);
  });
  bar.appendChild(filters);
  bBand.appendChild(bar);

  const entries = Object.entries(snap.据点 || {}).filter(([, b]) => {
    const flt = uiState.baseFilter || '全部';
    return flt === '全部' || b?.类型 === flt;
  });
  if (!entries.length) {
    bBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', '当前名下暂无符合筛选条件的据点。'));
    body.appendChild(bBand);
    return;
  }

  const grid = el(doc, 'div', 'cwx-base-grid');
  entries.forEach(([key, b]) => {
    const card = el(doc, 'div', 'cwx-base-card');
    const art = el(doc, 'div', 'cwx-base-art');
    art.appendChild(el(doc, 'span', 'cwx-base-art-tag', `${b.类型 || '据点'} // ${b.规模 || '普通'}`));
    const isOk = (b.状态 || '正常') === '正常';
    art.appendChild(el(doc, 'span', 'cwx-base-art-st' + (isOk ? '' : ' is-fix'), b.状态 || '正常'));
    art.appendChild(el(doc, 'span', 'cwx-base-art-ph', '图槽预留 · 建筑影像'));
    card.appendChild(art);

    const info = el(doc, 'div', 'cwx-base-body');
    const hd = el(doc, 'div', 'cwx-base-head');
    hd.appendChild(el(doc, 'b', '', b.名称 || key));
    const inc = 计算单据点日收(b);
    hd.appendChild(el(doc, 'span', 'cwx-base-inc', inc > 0 ? `+${inc}/日` : '无日收'));
    info.appendChild(hd);
    info.appendChild(el(doc, 'div', 'cwx-muted', `${b.城市 || '未知城市'} · ${b.规模 || '普通'}规模`));
    if (b.简介) info.appendChild(el(doc, 'div', '', b.简介));

    const funcs = el(doc, 'div', 'cwx-base-funcs');
    const have = Array.isArray(b.功能) ? b.功能 : [];
    据点功能列表.forEach((fn) => {
      const on = have.includes(fn);
      funcs.appendChild(el(doc, 'span', on ? 'is-on' : '', `${on ? '◆' : '◇'} ${fn}`));
    });
    info.appendChild(funcs);
    card.appendChild(info);
    grid.appendChild(card);
  });
  bBand.appendChild(grid);
  body.appendChild(bBand);
}

/* ==================== 04 舆图 ==================== */
export function 渲染舆图页(doc, body, snap, uiState, rerender) {
  const curCity = snap.世界.所在城市 || '霓渊市';
  const selCityId = uiState.selectedCity || curCity;
  const selCity = 十城数据.find((c) => c.id === selCityId) || 十城数据[0];
  const zoomLevels = [100, 150, 220];
  const zoom = zoomLevels.includes(uiState.mapZoom) ? uiState.mapZoom : 100;

  const band = el(doc, 'div', 'cwx-band');
  band.appendChild(构造分节头(doc, '01', '十城舆图', `当前所在 · ${curCity}`));

  const grid = el(doc, 'div', 'cwx-map-grid');
  const wrap = el(doc, 'div', 'cwx-map-wrap');
  const tb = el(doc, 'div', 'cwx-map-toolbar');
  tb.appendChild(el(doc, 'span', 'cwx-map-title', 'MAP // 比例缩放'));
  const zBtns = el(doc, 'div');
  if (zBtns.style) { zBtns.style.display = 'flex'; zBtns.style.gap = '4px'; zBtns.style.flexWrap = 'wrap'; }
  zoomLevels.forEach((lv) => {
    const b = el(doc, 'button', 'cwx-tbtn', lv === 100 ? '全图' : `${lv}%`);
    b.type = 'button';
    if (lv === zoom && b.style) { b.style.borderColor = '#d4ff00'; b.style.color = '#d4ff00'; }
    b.addEventListener('click', () => { 播放微音('tap'); uiState.mapZoom = lv; rerender(); });
    zBtns.appendChild(b);
  });
  const reset = el(doc, 'button', 'cwx-tbtn', '复位');
  reset.type = 'button';
  reset.addEventListener('click', () => { 播放微音('tap'); uiState.mapZoom = 100; uiState.selectedCity = curCity; rerender(); });
  zBtns.appendChild(reset);
  tb.appendChild(zBtns);
  wrap.appendChild(tb);

  const sc = el(doc, 'div', 'cwx-map-scroll');
  const canvas = el(doc, 'div', 'cwx-map-canvas');
  canvas.setAttribute('data-zoom', String(zoom));
  if (canvas.style) canvas.style.width = zoom + '%';
  const mapImg = el(doc, 'img');
  mapImg.alt = '赛博武侠十城舆图';
  mapImg.setAttribute('data-asset', 资产文件.map);
  挂载渐进图(mapImg, 资产文件.map);
  canvas.appendChild(mapImg);

  十城数据.forEach((city) => {
    const btn = el(
      doc,
      'button',
      'cwx-city-dot' + (city.id === curCity ? ' is-cur' : '') + (city.id === selCity.id ? ' is-sel' : ''),
    );
    btn.type = 'button';
    btn.setAttribute('data-city', city.id);
    if (btn.style) { btn.style.left = city.x + '%'; btn.style.top = city.y + '%'; }
    btn.appendChild(el(doc, 'i', 'cwx-dot'));
    btn.appendChild(el(doc, 'span', '', city.id));
    btn.addEventListener('click', () => { 播放微音('tap'); uiState.selectedCity = city.id; rerender(); });
    canvas.appendChild(btn);
  });
  sc.appendChild(canvas);
  wrap.appendChild(sc);

  // 十城快速点选条（方便移动端直点切换）
  const pills = el(doc, 'div', 'cwx-city-pills');
  十城数据.forEach((city) => {
    const pBtn = el(
      doc,
      'button',
      'cwx-city-pill' + (city.id === curCity ? ' is-cur' : '') + (city.id === selCity.id ? ' is-sel' : ''),
      city.id === curCity ? `● ${city.id}` : city.id,
    );
    pBtn.type = 'button';
    pBtn.setAttribute('data-city-pill', city.id);
    pBtn.addEventListener('click', () => { 播放微音('tap'); uiState.selectedCity = city.id; rerender(); });
    pills.appendChild(pBtn);
  });
  wrap.appendChild(pills);
  grid.appendChild(wrap);

  // 右侧城市详情
  const cp = el(doc, 'div', 'cwx-city-panel');
  cp.appendChild(el(doc, 'div', 'cwx-muted', `${selCity.tag} // ${selCity.id === curCity ? '当前所在' : selCity.slogan}`));
  cp.appendChild(el(doc, 'h3', '', selCity.id));
  cp.appendChild(el(doc, 'div', '', selCity.desc));
  cp.appendChild(el(doc, 'div', 'cwx-muted', '驻城势力：' + selCity.factions.join(' / ')));

  const cityNpcs = Object.entries(snap.人物 || {}).filter(([, n]) => n && n.所在城市 === selCity.id).map(([k]) => k);
  cp.appendChild(el(doc, 'div', 'cwx-muted', '已知在城人物：' + (cityNpcs.length ? cityNpcs.join('、') : '暂无记录')));
  const cityBases = Object.entries(snap.据点 || {}).filter(([, b]) => b && b.城市 === selCity.id).map(([k, b]) => b.名称 || k);
  if (cityBases.length) cp.appendChild(el(doc, 'div', 'cwx-muted', '名下据点：' + cityBases.join('、')));

  const goBtn = el(doc, 'button', 'cwx-btn' + (selCity.id === curCity ? '' : ' is-lime'), selCity.id === curCity ? '已身处此城' : `前往${selCity.id}`);
  goBtn.type = 'button';
  goBtn.disabled = selCity.id === curCity;
  goBtn.addEventListener('click', () => {
    播放微音('tap');
    const ok = 填入酒馆输入框(`我动身前往${selCity.id}。`);
    goBtn.textContent = ok ? `已填入：前往${selCity.id}` : '当前环境无输入框';
  });
  cp.appendChild(goBtn);
  grid.appendChild(cp);
  band.appendChild(grid);
  body.appendChild(band);
}

/* ==================== 05 人物与势力 ==================== */
export function 渲染人物页(doc, body, snap, uiState, rerender) {
  const hereSet = new Set(snap.在场 || []);
  const npcEntries = Object.entries(snap.人物 || {}).sort(([na, a], [nb, b]) => {
    const ha = hereSet.has(na) ? 0 : 1;
    const hb = hereSet.has(nb) ? 0 : 1;
    if (ha !== hb) return ha - hb;
    const pa = a?.置顶 ? 0 : 1;
    const pb = b?.置顶 ? 0 : 1;
    if (pa !== pb) return pa - pb;
    return (Number(b?.好感度) || 0) - (Number(a?.好感度) || 0);
  });

  const npcBand = el(doc, 'div', 'cwx-band');
  npcBand.appendChild(构造分节头(doc, '01', `人物档案`, `在场 → 置顶 → 好感 · 共 ${npcEntries.length} 人`));

  if (!npcEntries.length) {
    npcBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', '暂未结识任何人物。'));
  } else {
    const ng = el(doc, 'div', 'cwx-npc-grid');
    npcEntries.forEach(([name, npc]) => {
      const isHere = hereSet.has(name);
      const card = el(doc, 'div', 'cwx-npc-card' + (isHere ? ' is-here' : ''));
      const top = el(doc, 'div', 'cwx-npc-top');
      const ava = el(doc, 'div', 'cwx-npc-ava');
      ava.appendChild(el(doc, 'span', '', name.slice(0, 1)));
      const slug = 人物头像拼音[name];
      if (slug) {
        const img = el(doc, 'img');
        img.alt = name;
        img.loading = 'lazy';
        挂载渐进图(img, `portraits/${slug}.webp`, {
          onFail: () => { if (img.parentNode) img.parentNode.removeChild(img); },
        });
        ava.appendChild(img);
      }
      top.appendChild(ava);

      const hd = el(doc, 'div', 'cwx-npc-head');
      const tr = el(doc, 'div', 'cwx-npc-title');
      const nm = el(doc, 'b', '', name + (isHere ? ' · 在场' : ''));
      const pinBtn = el(doc, 'button', 'cwx-pin-btn' + (npc?.置顶 ? ' is-on' : ''), npc?.置顶 ? '已置顶' : '置顶');
      pinBtn.type = 'button';
      pinBtn.setAttribute('data-pin', name);
      pinBtn.addEventListener('click', () => {
        播放微音('tap');
        const changed = 切换人物置顶(name);
        if (!changed) npc.置顶 = !npc.置顶;
        rerender();
      });
      tr.appendChild(nm);
      tr.appendChild(pinBtn);
      hd.appendChild(tr);
      hd.appendChild(el(doc, 'div', 'cwx-muted', `${npc?.阵营 || '散人'} · ${npc?.境界 || '凡躯境'} · ${npc?.所在城市 || '未知'}`));
      hd.appendChild(el(doc, 'div', 'cwx-muted', `关系：${npc?.关系 || '陌生'}${npc?.近期记忆 ? ' · ' + npc.近期记忆 : ''}`));
      top.appendChild(hd);
      card.appendChild(top);

      // 默认折叠独立隐私区（含成人向字段）
      const priv = el(doc, 'details', 'cwx-priv');
      priv.appendChild(el(doc, 'summary', '', '私密与好感档案（默认折叠）'));
      const pb = el(doc, 'div', 'cwx-priv-body');
      pb.appendChild(el(doc, 'span', '', `好感度：${npc?.好感度 ?? 0}`));
      pb.appendChild(el(doc, 'span', '', `性欲值：${npc?.性欲值 ?? 0}`));
      pb.appendChild(el(doc, 'span', '', `状态：${npc?.性器官状态 || '常规'}`));
      priv.appendChild(pb);
      card.appendChild(priv);
      ng.appendChild(card);
    });
    npcBand.appendChild(ng);
  }
  body.appendChild(npcBand);

  const facs = Object.entries(snap.势力关系 || {});
  const facBand = el(doc, 'div', 'cwx-band');
  facBand.appendChild(构造分节头(doc, '02', `势力关系`, `${facs.length} 个势力`));
  if (!facs.length) {
    facBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', '暂无已建立关系的势力。'));
  } else {
    const fl = el(doc, 'div', 'cwx-fac-table');
    facs.forEach(([name, f]) => {
      const rep = Math.max(-100, Math.min(100, Number(f?.声望) || 0));
      const row = el(doc, 'div', 'cwx-fac-row' + (rep < 0 ? ' is-bad' : ''));
      const bar = el(doc, 'div', 'cwx-fac-bar' + (rep < 0 ? ' is-bad' : ''));
      if (bar.style) bar.style.width = Math.max(4, Math.abs(rep)) + '%';
      row.appendChild(bar);
      const left = el(doc, 'div');
      left.appendChild(el(doc, 'b', '', name));
      if (f?.职务) left.appendChild(el(doc, 'span', 'cwx-muted', ' · ' + f.职务));
      row.appendChild(left);
      row.appendChild(el(doc, 'span', '', `${f?.立场 || '中立'} · ${(rep > 0 ? '+' : '') + rep}`));
      fl.appendChild(row);
    });
    facBand.appendChild(fl);
  }
  body.appendChild(facBand);
}

/* ==================== 06 任务与暗流 ==================== */
export function 渲染任务页(doc, body, snap, uiState, rerender) {
  const evo = snap.世界演进;

  const tBand = el(doc, 'div', 'cwx-band');
  tBand.appendChild(构造分节头(doc, '01', '主线暗流', `STAGE 0${evo.暗流阶段}`));
  const track = el(doc, 'div', 'cwx-track');
  暗流阶段表.forEach((st) => {
    const cls = 'cwx-track-step' + (st.idx < evo.暗流阶段 ? ' is-done' : (st.idx === evo.暗流阶段 ? ' is-cur' : ''));
    const box = el(doc, 'div', cls);
    box.appendChild(el(doc, 'div', 'cwx-diamond'));
    box.appendChild(el(doc, 'b', '', st.label));
    track.appendChild(box);
  });
  tBand.appendChild(track);
  body.appendChild(tBand);

  const eBand = el(doc, 'div', 'cwx-band');
  eBand.appendChild(构造分节头(doc, '02', '五大动态事件', 'WORLD PULSE'));
  const eg = el(doc, 'div', 'cwx-ev-grid');
  动态事件顺序.forEach((k) => {
    const s = evo.动态事件[k] || '潜伏';
    const cls = s === '爆发' ? 'is-hot' : (s === '发酵' ? 'is-mid' : (s === '已干预' || s === '已落幕' ? 'is-ok' : ''));
    const box = el(doc, 'div', 'cwx-ev-box');
    box.appendChild(el(doc, 'b', '', k));
    box.appendChild(el(doc, 'span', 'cwx-ev-state ' + cls, s));
    eg.appendChild(box);
  });
  eBand.appendChild(eg);
  body.appendChild(eBand);

  const qBand = el(doc, 'div', 'cwx-band');
  const qh = 构造分节头(doc, '03', '任务卷宗');
  const qf = el(doc, 'div');
  if (qf.style) { qf.style.display = 'flex'; qf.style.gap = '4px'; qf.style.flexWrap = 'wrap'; }
  ['全部', '主线', '支线', '委托', '悬赏'].forEach((t) => {
    const b = el(doc, 'button', 'cwx-chip' + ((uiState.questFilter || '全部') === t ? ' is-on' : ''), t);
    b.type = 'button';
    b.addEventListener('click', () => { 播放微音('tap'); uiState.questFilter = t; rerender(); });
    qf.appendChild(b);
  });
  qh.appendChild(qf);
  qBand.appendChild(qh);

  const quests = Object.entries(snap.任务 || {}).filter(([, q]) => (uiState.questFilter || '全部') === '全部' || q?.类型 === uiState.questFilter);
  if (!quests.length) {
    qBand.appendChild(el(doc, 'div', 'cwx-card cwx-muted', '当前暂无符合筛选的任务。'));
  } else {
    const ql = el(doc, 'div', 'cwx-quest-list');
    quests.forEach(([key, q]) => {
      const isMain = q?.类型 === '主线';
      const item = el(doc, 'div', 'cwx-quest-item' + (isMain ? ' is-main' : ''));
      const top = el(doc, 'div');
      top.appendChild(el(doc, 'span', 'cwx-q-tag' + (isMain ? ' is-main' : ''), q?.类型 || '支线'));
      top.appendChild(el(doc, 'b', '', q?.名称 || key));
      item.appendChild(top);
      item.appendChild(el(doc, 'div', 'cwx-muted', `状态：${q?.状态 || '进行中'}${q?.来源 ? ' · 来源：' + q.来源 : ''}${q?.报酬 ? ' · 报酬：' + q.报酬 : ''}`));
      if (q?.进度) item.appendChild(el(doc, 'div', '', q.进度));
      ql.appendChild(item);
    });
    qBand.appendChild(ql);
  }
  body.appendChild(qBand);

  const nodes = Object.entries(evo.节点 || {});
  if (nodes.length) {
    const nBand = el(doc, 'div', 'cwx-band');
    nBand.appendChild(构造分节头(doc, '04', '已触发世界演进节点', `${nodes.length} 项`));
    const card = el(doc, 'div', 'cwx-card');
    nodes.forEach(([k, v]) => card.appendChild(el(doc, 'div', 'cwx-muted', `· ${k}：${v}`)));
    nBand.appendChild(card);
    body.appendChild(nBand);
  }
}

/* ==================== 07 设置 ==================== */
export function 渲染设置页(doc, body, snap, uiState, rerender, ctx) {
  const sBand = el(doc, 'div', 'cwx-band');
  sBand.appendChild(构造分节头(doc, '01', '核心开关', 'RUNTIME OPTIONS'));
  const grid = el(doc, 'div', 'cwx-set-grid');

  // 暗骰开关（默认开启，防 Swipe 重洗）
  const dRow = el(doc, 'div', 'cwx-set-row');
  const dInfo = el(doc, 'div');
  dInfo.appendChild(el(doc, 'b', '', '单值破绽 / 义体过载暗骰'));
  const lock = 读锁定骰();
  dInfo.appendChild(el(doc, 'div', 'cwx-muted', lock
    ? `已锁定本轮 D100=${lock.roll}（${解释骰值(lock.roll, snap.玩家.状态.义体负荷)}）· 防 Swipe 重洗`
    : '默认开启 · 仅交战或义体负荷 ≥50 时注入，日常零消耗'));
  const dBtn = el(doc, 'button', 'cwx-switch', 暗骰已开() ? '已开启' : '已关闭');
  dBtn.type = 'button';
  dBtn.setAttribute('aria-pressed', String(暗骰已开()));
  dBtn.addEventListener('click', () => {
    const next = 设暗骰开关(!暗骰已开());
    播放微音('toggle');
    dBtn.setAttribute('aria-pressed', String(next));
    dBtn.textContent = next ? '已开启' : '已关闭';
  });
  dRow.appendChild(dInfo);
  dRow.appendChild(dBtn);
  grid.appendChild(dRow);

  // 轻交互音效开关
  const sRow = el(doc, 'div', 'cwx-set-row');
  const sInfo = el(doc, 'div');
  sInfo.appendChild(el(doc, 'b', '', '轻交互音效'));
  sInfo.appendChild(el(doc, 'div', 'cwx-muted', '纯 WebAudio 合成短音，无外部音频文件'));
  const sBtn = el(doc, 'button', 'cwx-switch', 音效已开() ? '已开启' : '已关闭');
  sBtn.type = 'button';
  sBtn.setAttribute('aria-pressed', String(音效已开()));
  sBtn.addEventListener('click', () => {
    const next = 设音效开关(!音效已开());
    sBtn.setAttribute('aria-pressed', String(next));
    sBtn.textContent = next ? '已开启' : '已关闭';
  });
  sRow.appendChild(sInfo);
  sRow.appendChild(sBtn);
  grid.appendChild(sRow);

  // 自动更新开关
  const uRow = el(doc, 'div', 'cwx-set-row');
  const uInfo = el(doc, 'div');
  uInfo.appendChild(el(doc, 'b', '', '远端自动更新'));
  uInfo.appendChild(el(doc, 'div', 'cwx-muted', '关闭时严格锁定验签版本，避免静默漂移'));
  const uBtn = el(doc, 'button', 'cwx-switch', 自动更新已开() ? '已开启' : '已锁版');
  uBtn.type = 'button';
  uBtn.setAttribute('aria-pressed', String(自动更新已开()));
  uBtn.addEventListener('click', () => {
    const next = 设自动更新开关(!自动更新已开());
    播放微音('toggle');
    uBtn.setAttribute('aria-pressed', String(next));
    uBtn.textContent = next ? '已开启' : '已锁版';
  });
  uRow.appendChild(uInfo);
  uRow.appendChild(uBtn);
  grid.appendChild(uRow);

  // 本地素材包开关
  const lRow = el(doc, 'div', 'cwx-set-row');
  const lInfo = el(doc, 'div');
  lInfo.appendChild(el(doc, 'b', '', '优先本地素材包'));
  lInfo.appendChild(el(doc, 'div', 'cwx-muted', '优先读取 /user/files/cyberwuxia/ 离线图片'));
  const lBtn = el(doc, 'button', 'cwx-switch', 本地包已开() ? '已开启' : '未启用');
  lBtn.type = 'button';
  lBtn.setAttribute('aria-pressed', String(本地包已开()));
  lBtn.addEventListener('click', () => {
    const next = 设本地包开关(!本地包已开());
    播放微音('toggle');
    lBtn.setAttribute('aria-pressed', String(next));
    lBtn.textContent = next ? '已开启' : '未启用';
  });
  lRow.appendChild(lInfo);
  lRow.appendChild(lBtn);
  grid.appendChild(lRow);
  sBand.appendChild(grid);
  body.appendChild(sBand);

  // 缓存与版本检查
  const cBand = el(doc, 'div', 'cwx-band');
  cBand.appendChild(构造分节头(doc, '02', '离线缓存与资产校验', 'IDB CACHE'));
  const cacheCard = el(doc, 'div', 'cwx-card');
  cacheCard.appendChild(el(doc, 'div', 'cwx-muted', uiState.cacheMsg || '点击下方按钮查看当前缓存占用或检查远端素材清单。'));
  const cActs = el(doc, 'div');
  if (cActs.style) { cActs.style.display = 'flex'; cActs.style.gap = '8px'; cActs.style.flexWrap = 'wrap'; cActs.style.marginTop = '8px'; }
  const chkBtn = el(doc, 'button', 'cwx-btn', '检查远端清单');
  chkBtn.type = 'button';
  chkBtn.addEventListener('click', async () => {
    chkBtn.disabled = true;
    const r = await 检查远端资产清单();
    uiState.cacheMsg = r.ok
      ? `远端资产清单正常：v${r.version}，共 ${r.count} 个文件（${(r.totalBytes / 1024).toFixed(1)} KB）。`
      : '未能访问远端资产清单，离线缓存或本地包仍可继续使用。';
    rerender();
  });
  const statBtn = el(doc, 'button', 'cwx-btn', '统计缓存');
  statBtn.type = 'button';
  statBtn.addEventListener('click', async () => {
    const st = await 统计图片缓存();
    uiState.cacheMsg = `当前已缓存 ${st.count} 张图片，约 ${(st.bytes / 1024).toFixed(1)} KB。`;
    rerender();
  });
  const clrBtn = el(doc, 'button', 'cwx-btn', '清空图片缓存');
  clrBtn.type = 'button';
  clrBtn.addEventListener('click', async () => {
    await 清空图片缓存();
    uiState.cacheMsg = '已清空 IndexedDB 图片缓存。';
    rerender();
  });
  cActs.appendChild(chkBtn);
  cActs.appendChild(statBtn);
  cActs.appendChild(clrBtn);
  cacheCard.appendChild(cActs);
  cBand.appendChild(cacheCard);
  body.appendChild(cBand);

  // 脱敏 JSON 备份导入导出
  const bBand = el(doc, 'div', 'cwx-band');
  bBand.appendChild(构造分节头(doc, '03', '脱敏 JSON 备份', '仅含 stat_data'));
  const bakCard = el(doc, 'div', 'cwx-card');
  const ta = el(doc, 'textarea', 'cwx-backup-ta');
  ta.placeholder = '点击导出生成脱敏存档 JSON，或粘贴备份 JSON 后点导入…';
  ta.value = uiState.backupText || '';
  ta.addEventListener('input', () => { uiState.backupText = ta.value; });
  const bActs = el(doc, 'div');
  if (bActs.style) { bActs.style.display = 'flex'; bActs.style.gap = '8px'; bActs.style.marginTop = '8px'; bActs.style.flexWrap = 'wrap'; }
  const expBtn = el(doc, 'button', 'cwx-btn is-lime', '导出当前存档');
  expBtn.type = 'button';
  expBtn.addEventListener('click', () => {
    uiState.backupText = 导出脱敏备份JSON();
    uiState.backupMsg = '已生成脱敏 JSON 备份，可复制保存。';
    rerender();
  });
  const impBtn = el(doc, 'button', 'cwx-btn', '导入并覆写当前楼层');
  impBtn.type = 'button';
  impBtn.addEventListener('click', () => {
    const r = 校验并导入备份JSON(uiState.backupText || ta.value);
    uiState.backupMsg = r.ok ? '备份已校验并写入当前楼层。' : ('导入失败：' + r.error);
    if (r.ok && ctx && typeof ctx.refresh === 'function') ctx.refresh();
    else rerender();
  });
  bActs.appendChild(expBtn);
  bActs.appendChild(impBtn);
  bakCard.appendChild(ta);
  bakCard.appendChild(bActs);
  if (uiState.backupMsg) bakCard.appendChild(el(doc, 'div', 'cwx-muted', uiState.backupMsg));
  bBand.appendChild(bakCard);
  body.appendChild(bBand);

  // 沉浸模式预留位
  const imBand = el(doc, 'div', 'cwx-band');
  imBand.appendChild(构造分节头(doc, '04', '沉浸模式', 'COMING SOON'));
  const imRow = el(doc, 'div', 'cwx-set-row');
  const imInfo = el(doc, 'div');
  imInfo.appendChild(el(doc, 'b', '', '全屏沉浸视角'));
  imInfo.appendChild(el(doc, 'div', 'cwx-muted', '预留接口 · 待独立视觉定稿后接入'));
  const imBtn = el(doc, 'button', 'cwx-btn', '即将推出');
  imBtn.type = 'button';
  imBtn.disabled = true;
  imRow.appendChild(imInfo);
  imRow.appendChild(imBtn);
  imBand.appendChild(imRow);
  body.appendChild(imBand);
}
