// ============================================================
// 赛博武侠 · 江湖终端商店（速递外卖 / 黑市网购 / 置业据点三合一）
// 严格遵循：本城特色置顶 → 全境通用在后；扣款/收货/买房/卖房走乐观锁原子写入
// ============================================================

import { 安全更新最新楼层变量, 填入酒馆输入框, 读聊天作用域键 } from '../adapter.js';
import {
  获取速递列表,
  获取网购列表,
  获取据点挂牌,
  估算据点售价,
  生成锁价网购槽位,
  生成城邦动态房源,
} from './catalog.js';
import { 请求副API } from './ai-client.js';
import { 渲染顶栏 } from './apps-social.js';

function el(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function 按钮(doc, cls, text, onClick) {
  const b = el(doc, 'button', cls, text);
  b.type = 'button';
  if (typeof onClick === 'function') b.addEventListener('click', onClick);
  return b;
}

export function 购买普通物品(win, item, autoSettle = true) {
  if (!item || !item.name) return { ok: false, error: '商品数据无效' };
  const price = Math.max(0, Math.round(Number(item.price) || 0));
  if (!autoSettle) return { ok: true, settled: false, price };
  return 安全更新最新楼层变量((sd) => {
    if (!sd.玩家 || typeof sd.玩家 !== 'object') sd.玩家 = {};
    const cur = Number(sd.玩家.信用点) || 0;
    if (cur < price) return { __abort: true, error: `信用点不足（当前 ${cur}，需 ${price}）` };
    sd.玩家.信用点 = cur - price;
  }, { win });
}

export function 收货入背包(win, order) {
  if (!order || !order.name) return { ok: false, error: '订单信息无效' };
  return 安全更新最新楼层变量((sd) => {
    if (!sd.玩家 || typeof sd.玩家 !== 'object') sd.玩家 = {};
    if (!sd.玩家.背包 || typeof sd.玩家.背包 !== 'object') sd.玩家.背包 = {};
    const existing = sd.玩家.背包[order.name];
    if (existing && typeof existing === 'object') {
      existing.数量 = (Number(existing.数量) || 0) + 1;
    } else {
      sd.玩家.背包[order.name] = {
        类型: String(order.cat || '杂项'),
        数量: 1,
        描述: String(order.desc || '购自江湖终端'),
      };
    }
  }, { win });
}

export function 购置据点(win, listing) {
  if (!listing || !listing.name) return { ok: false, error: '房源信息无效' };
  const price = Math.max(0, Math.round(Number(listing.price) || 0));
  return 安全更新最新楼层变量((sd) => {
    if (!sd.玩家 || typeof sd.玩家 !== 'object') sd.玩家 = {};
    if (!sd.据点 || typeof sd.据点 !== 'object') sd.据点 = {};
    const cur = Number(sd.玩家.信用点) || 0;
    if (cur < price) return { __abort: true, error: `信用点不足（当前 ${cur}，需 ${price}）` };
    const dup = Object.values(sd.据点).some((b) => b && String(b.名称 || '').trim() === listing.name);
    if (dup) return { __abort: true, error: '名下已有同名据点' };
    const uid = Math.max(1, Number(sd._nextUid) || 1);
    sd._nextUid = uid + 1;
    sd.玩家.信用点 = cur - price;
    sd.据点[`b_${uid}`] = {
      名称: String(listing.name),
      城市: String(listing.city || sd.世界?.所在城市 || '霓渊市'),
      类型: String(listing.type || '公寓'),
      规模: String(listing.tier || '简陋'),
      功能: Array.isArray(listing.funcs) && listing.funcs.length ? listing.funcs.slice() : ['休息'],
      状态: '正常',
      简介: String(listing.desc || '经江湖终端购置'),
    };
  }, { win });
}

export function 出售据点(win, baseKey, sellRate = 0.72) {
  if (!baseKey) return { ok: false, error: '缺少据点标识' };
  let soldName = '';
  let refund = 0;
  const res = 安全更新最新楼层变量((sd) => {
    if (!sd.据点 || !sd.据点[baseKey]) return { __abort: true, error: '未找到该据点，请刷新' };
    const target = sd.据点[baseKey];
    soldName = String(target.名称 || baseKey);
    refund = 估算据点售价(target, sellRate);
    delete sd.据点[baseKey];
    if (!sd.玩家 || typeof sd.玩家 !== 'object') sd.玩家 = {};
    sd.玩家.信用点 = (Number(sd.玩家.信用点) || 0) + refund;
  }, { win });
  return Object.assign(res, { soldName, refund });
}

export function 渲染商店页(ctx) {
  const { doc, mount, snap, data, ui, cfg, apiKey, win, saveData, toast, rerender, renderDock, getSignal } = ctx;
  const city = String(snap.世界?.所在城市 || '霓渊市');
  const sec = String(snap.世界?.治安态 || '常规');

  mount.appendChild(渲染顶栏(doc, '商店', { onBack: () => { ui.app = 'home'; rerender(); } }));
  const sc = el(doc, 'div', 't-scroll');

  const bal = el(doc, 'div', 't-bal-card');
  const balL = el(doc, 'div');
  balL.appendChild(el(doc, 'small', '', `${city} · 可用信用点${cfg.shopAutoSettle ? '' : '（仅记单不扣款）'}`));
  balL.appendChild(el(doc, 'b', '', String(snap.玩家?.信用点 ?? 0)));
  bal.appendChild(balL);
  bal.appendChild(el(doc, 'span', 't-tag lime', '三合一'));
  sc.appendChild(bal);

  const tabs = el(doc, 'div', 't-seg');
  [
    ['delivery', '速递外卖'],
    ['online', '黑市网购'],
    ['prop', '置业据点'],
  ].forEach(([id, label]) => {
    tabs.appendChild(按钮(doc, 't-chip' + (ui.shopTab === id ? ' is-on' : ''), label, () => { ui.shopTab = id; rerender(); }));
  });
  sc.appendChild(tabs);

  const renderItemCard = (it, buyLabel, isOnline) => {
    const card = el(doc, 'div', 't-card' + (it.market === '黑市' ? ' is-danger' : (it.isLocal ? ' is-accent' : '')));
    const hd = el(doc, 'div', 't-card-hd');
    hd.appendChild(el(doc, 'b', '', it.name));
    const tags = el(doc, 'div', 't-row');
    if (it.isLocal) tags.appendChild(el(doc, 'span', 't-tag lime', '本城'));
    if (it.isDynamic) tags.appendChild(el(doc, 'span', 't-tag purple', '现货'));
    if (it.market === '黑市') tags.appendChild(el(doc, 'span', 't-tag red', '黑市'));
    else if (it.cat) tags.appendChild(el(doc, 'span', 't-tag cyan', it.cat));
    hd.appendChild(tags);
    card.appendChild(hd);
    card.appendChild(el(doc, 'span', 't-muted', it.desc || ''));
    const ft = el(doc, 'div', 't-row-sp');
    ft.appendChild(el(doc, 'span', 't-price', `${it.price} 点`));
    ft.appendChild(按钮(doc, 't-btn is-lime', buyLabel, () => {
      const res = 购买普通物品(win, it, cfg.shopAutoSettle);
      if (!res.ok) { toast(res.error); return; }
      data.orders = data.orders || [];
      data.orders.unshift({
        oid: `od-${Date.now()}`,
        name: it.name,
        cat: it.cat || (isOnline ? '道具' : '餐饮'),
        desc: it.desc || '',
        price: it.price,
        done: false,
      });
      data.orders = data.orders.slice(0, 20);
      saveData();
      toast(cfg.shopAutoSettle ? `已下单「${it.name}」，扣款 ${it.price} 点` : `已记录订单「${it.name}」（未自动扣款）`);
      rerender();
    }));
    card.appendChild(ft);
    return card;
  };

  if (ui.shopTab === 'delivery') {
    const list = 获取速递列表(city);
    const localItems = list.filter((x) => x.isLocal);
    const commonItems = list.filter((x) => !x.isLocal);
    if (localItems.length) {
      sc.appendChild(el(doc, 'div', 't-sec-lbl', `${city}特供`));
      const g1 = el(doc, 'div', 't-shop-grid');
      localItems.forEach((it) => g1.appendChild(renderItemCard(it, '下单', false)));
      sc.appendChild(g1);
    }
    sc.appendChild(el(doc, 'div', 't-sec-lbl', '全境通用'));
    const g2 = el(doc, 'div', 't-shop-grid');
    commonItems.forEach((it) => g2.appendChild(renderItemCard(it, '下单', false)));
    sc.appendChild(g2);
  } else if (ui.shopTab === 'online') {
    const topBar = el(doc, 'div', 't-row-sp');
    const mSeg = el(doc, 'div', 't-seg');
    ['全部', '常规', '黑市'].forEach((m) => mSeg.appendChild(按钮(doc, 't-chip' + (ui.shopMarket === m ? ' is-on' : ''), m, () => { ui.shopMarket = m; rerender(); })));
    topBar.appendChild(mSeg);
    const rerollBtn = 按钮(doc, 't-btn is-mini', ui.busy ? '刷新中' : '换一批货', async () => {
      const locked = 生成锁价网购槽位(snap, 3);
      if (cfg.apiMode !== 'offline') {
        ui.busy = true; rerender();
        try {
          const res = await 请求副API({
            win, cfg, apiKey, expectedScope: 读聊天作用域键(win), signal: getSignal(),
            systemPrompt: '你是赛博武侠网购商品文案生成器。只改写每个槽位的 name(2~5字) 与 desc(≤26字)，禁止改变 price 与 market。返回 {"items":[{"name":"","desc":""}]}。',
            userPayload: { city, slots: locked.map((s) => ({ market: s.market, cat: s.cat, price: s.price })) },
          });
          if (res.ok && res.data && Array.isArray(res.data.items)) {
            res.data.items.forEach((ai, i) => {
              if (locked[i] && ai && ai.name) {
                locked[i].name = String(ai.name).slice(0, 10);
                if (ai.desc) locked[i].desc = String(ai.desc).slice(0, 60);
              }
            });
          }
        } finally { ui.busy = false; }
      }
      data.dynOnline = locked;
      saveData();
      rerender();
      toast(cfg.apiMode !== 'offline' ? `已按「${city}」锁价刷新现货` : '离线模式：已从本地货池轮换现货');
    });
    rerollBtn.disabled = Boolean(ui.busy);
    topBar.appendChild(rerollBtn);
    sc.appendChild(topBar);

    const all = 获取网购列表(city, sec, data.dynOnline).filter((x) => ui.shopMarket === '全部' || x.market === ui.shopMarket);
    const localItems = all.filter((x) => x.isLocal);
    const dynItems = all.filter((x) => x.isDynamic);
    const commonItems = all.filter((x) => !x.isLocal && !x.isDynamic);
    if (localItems.length) {
      sc.appendChild(el(doc, 'div', 't-sec-lbl', `${city}特产`));
      const g1 = el(doc, 'div', 't-shop-grid');
      localItems.forEach((it) => g1.appendChild(renderItemCard(it, '下单', true)));
      sc.appendChild(g1);
    }
    if (dynItems.length) {
      sc.appendChild(el(doc, 'div', 't-sec-lbl', '本期现货（已锁价）'));
      const gd = el(doc, 'div', 't-shop-grid');
      dynItems.forEach((it) => gd.appendChild(renderItemCard(it, '下单', true)));
      sc.appendChild(gd);
    }
    if (commonItems.length) {
      sc.appendChild(el(doc, 'div', 't-sec-lbl', '全境通用'));
      const g2 = el(doc, 'div', 't-shop-grid');
      commonItems.forEach((it) => g2.appendChild(renderItemCard(it, '下单', true)));
      sc.appendChild(g2);
    }
  } else {
    const ownedEntries = Object.entries(snap.据点 || {});
    const pBar = el(doc, 'div', 't-row-sp');
    const pSeg = el(doc, 'div', 't-seg');
    pSeg.appendChild(按钮(doc, 't-chip' + (ui.propTab === 'buy' ? ' is-on' : ''), '挂牌购置', () => { ui.propTab = 'buy'; rerender(); }));
    pSeg.appendChild(按钮(doc, 't-chip' + (ui.propTab === 'sell' ? ' is-on' : ''), `名下据点 (${ownedEntries.length})`, () => { ui.propTab = 'sell'; rerender(); }));
    pBar.appendChild(pSeg);
    if (ui.propTab === 'buy') {
      pBar.appendChild(按钮(doc, 't-btn is-mini', '刷新房源', () => {
        data.dynProps = 生成城邦动态房源(city, 2);
        saveData();
        rerender();
        toast(`已按「${city}」据点价位段刷新房源`);
      }));
    }
    sc.appendChild(pBar);

    if (ui.propTab === 'buy') {
      const listings = 获取据点挂牌(city, snap.据点, data.dynProps);
      const grid = el(doc, 'div', 't-shop-grid');
      listings.forEach((pr) => {
        const card = el(doc, 'div', 't-card' + (pr.isLocal ? ' is-accent' : ''));
        const hd = el(doc, 'div', 't-card-hd');
        hd.appendChild(el(doc, 'b', '', pr.name));
        hd.appendChild(el(doc, 'span', 't-tag purple', `${pr.type}·${pr.tier}`));
        card.appendChild(hd);
        const tags = el(doc, 'div', 't-row');
        if (pr.isLocal) tags.appendChild(el(doc, 'span', 't-tag lime', '本城'));
        tags.appendChild(el(doc, 'span', 't-tag', pr.city));
        if (pr.funcs.includes('收入')) tags.appendChild(el(doc, 'span', 't-tag lime', `+${pr.dailyIncome}/日`));
        pr.funcs.forEach((f) => tags.appendChild(el(doc, 'span', 't-tag cyan', f)));
        card.appendChild(tags);
        card.appendChild(el(doc, 'span', 't-muted', pr.desc));
        const ft = el(doc, 'div', 't-row-sp');
        ft.appendChild(el(doc, 'span', 't-price', `${pr.price} 点`));
        ft.appendChild(按钮(doc, 't-btn is-lime', '购置落户', () => {
          const res = 购置据点(win, pr);
          if (!res.ok) { toast(res.error); return; }
          toast(`已购置「${pr.name}」，同步写入名下据点`);
          rerender();
        }));
        card.appendChild(ft);
        grid.appendChild(card);
      });
      sc.appendChild(grid);
    } else {
      const grid = el(doc, 'div', 't-shop-grid');
      ownedEntries.forEach(([key, b]) => {
        if (!b || typeof b !== 'object') return;
        const sellVal = 估算据点售价(b, cfg.sellRate);
        const card = el(doc, 'div', 't-card is-accent');
        const hd = el(doc, 'div', 't-card-hd');
        hd.appendChild(el(doc, 'b', '', b.名称 || key));
        hd.appendChild(el(doc, 'span', 't-tag cyan', b.状态 || '正常'));
        card.appendChild(hd);
        const tags = el(doc, 'div', 't-row');
        tags.appendChild(el(doc, 'span', 't-tag', b.城市 || city));
        tags.appendChild(el(doc, 'span', 't-tag purple', `${b.类型 || '公寓'}·${b.规模 || '简陋'}`));
        tags.appendChild(el(doc, 'span', 't-tag lime', `估价 ${sellVal} 点`));
        card.appendChild(tags);
        const ft = el(doc, 'div', 't-row-sp');
        ft.appendChild(el(doc, 'span', 't-muted', `功能：${Array.isArray(b.功能) ? b.功能.join('/') : '休息'}`));
        ft.appendChild(按钮(doc, 't-btn is-danger', '挂牌出售', () => {
          const res = 出售据点(win, key, cfg.sellRate);
          if (!res.ok) { toast(res.error); return; }
          toast(`已出售「${res.soldName}」，到账 ${res.refund} 点`);
          rerender();
        }));
        card.appendChild(ft);
        grid.appendChild(card);
      });
      if (!ownedEntries.length) sc.appendChild(el(doc, 'div', 't-muted', '名下暂无据点，可切到「挂牌购置」挑选落脚处。'));
      else sc.appendChild(grid);
    }
  }

  // 订单进度与收货入包（仅在速递/网购且存在订单时展示）
  if (ui.shopTab !== 'prop' && Array.isArray(data.orders) && data.orders.length) {
    const oc = el(doc, 'div', 't-card');
    oc.appendChild(el(doc, 'b', '', `近期订单 (${data.orders.length})`));
    data.orders.slice(0, 6).forEach((o) => {
      const row = el(doc, 'div');
      row.style && (row.style.borderTop = '1px solid var(--t-line)', row.style.paddingTop = '6px', row.style.display = 'flex', row.style.flexDirection = 'column', row.style.gap = '5px');
      const top = el(doc, 'div', 't-row-sp');
      top.appendChild(el(doc, 'span', '', `${o.name}（${o.price} 点）`));
      const acts = el(doc, 'div', 't-row');
      if (o.done) {
        acts.appendChild(el(doc, 'span', 't-tag lime', '已入背包'));
      } else {
        acts.appendChild(按钮(doc, 't-btn is-mini is-lime', '收进背包', () => {
          const res = 收货入背包(win, o);
          if (!res.ok) { toast(res.error); return; }
          o.done = true;
          saveData();
          toast(`「${o.name}」已收入背包`);
          rerender();
        }));
      }
      acts.appendChild(按钮(doc, 't-btn is-mini', '带入正文', () => {
        填入酒馆输入框(`[终端订单] 在${city}购入「${o.name}」（${o.price} 信用点）。`);
        toast('已将订单回执填入输入框');
      }));
      top.appendChild(acts);
      row.appendChild(top);
      const prog = el(doc, 'div', 't-prog');
      const bar = el(doc, 'i');
      bar.style && (bar.style.width = o.done ? '100%' : '70%');
      prog.appendChild(bar);
      row.appendChild(prog);
      oc.appendChild(row);
    });
    sc.appendChild(oc);
  }

  mount.appendChild(sc);
  mount.appendChild(renderDock());
}
