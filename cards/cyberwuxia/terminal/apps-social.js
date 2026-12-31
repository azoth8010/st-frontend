// ============================================================
// 赛博武侠 · 江湖终端社交模块（密讯 / 百晓 / 悬赏 / 快报 + 轻量人物速改抽屉）
// 数据按存档分桶存侧车，绝不直接污染主 MVU；仅「接单 / 人物速改」走乐观锁写 MVU
// ============================================================

import {
  填入酒馆输入框,
  安全更新最新楼层变量,
  读近期正文上下文,
  读聊天作用域键,
} from '../adapter.js';
import { 十城数据, 动态事件顺序 } from '../map-config.js';
import { 请求副API } from './ai-client.js';
import { 构建私信备忘文本 } from './store.js';

const MEMO_PROMPT_ID = 'cwx_term_memo';
const 城市列表 = 十城数据.map((c) => c.id);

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

export function 同步私信备忘注入(win, cfg, data, isMineCard) {
  const uninj = (typeof uninjectPrompts === 'function' && uninjectPrompts)
    || (win && typeof win.uninjectPrompts === 'function' && win.uninjectPrompts.bind(win));
  const inj = (typeof injectPrompts === 'function' && injectPrompts)
    || (win && typeof win.injectPrompts === 'function' && win.injectPrompts.bind(win));

  if (!isMineCard || !cfg || !cfg.memoSync) {
    try { uninj && uninj([MEMO_PROMPT_ID]); } catch (_) {}
    return false;
  }
  const memo = 构建私信备忘文本(data);
  if (!memo) {
    try { uninj && uninj([MEMO_PROMPT_ID]); } catch (_) {}
    return false;
  }
  try {
    if (inj) {
      inj([{ id: MEMO_PROMPT_ID, position: 'in_chat', depth: 2, role: 'system', content: memo }], { once: false });
      return true;
    }
  } catch (_) {}
  return false;
}

export function 渲染顶栏(doc, title, opts = {}) {
  const bar = el(doc, 'div', 't-appbar');
  bar.appendChild(按钮(doc, 't-back', '‹ 返回', opts.onBack));
  const tw = el(doc, 'div', 't-appbar-title');
  tw.appendChild(el(doc, 'h2', '', title));
  if (opts.isRoot) tw.appendChild(el(doc, 'span', 't-root-pill', 'ROOT'));
  bar.appendChild(tw);
  if (Array.isArray(opts.actions)) opts.actions.forEach((a) => bar.appendChild(a));
  return bar;
}

export function 渲染人物速改抽屉(ctx, npcName, defaultCity) {
  const { doc, snap, ui, toast, rerender, onClose } = ctx;
  const rawNpc = (snap.人物 && snap.人物[npcName]) || {
    性别: '未知',
    阵营: '暗网中间人',
    战力值: 120,
    境界: '初窥境',
    所在城市: defaultCity || snap.世界.所在城市 || '霓渊市',
    关系: '初识',
    好感度: 0,
    性欲值: 0,
    性器官状态: '常规',
    置顶: false,
    近期记忆: '',
  };
  const isHere = Array.isArray(snap.在场) && snap.在场.includes(npcName);
  const expectedSnap = JSON.stringify(rawNpc);

  const mask = el(doc, 'div', 't-sheet-mask');
  const sheet = el(doc, 'div', 't-sheet');
  sheet.appendChild(el(doc, 'i', 't-sheet-grip'));

  const hd = el(doc, 'div', 't-row-sp');
  const title = el(doc, 'b', '', `人物速改 · ${npcName}`);
  title.style && (title.style.fontSize = '14.5px');
  hd.appendChild(title);
  hd.appendChild(按钮(doc, 't-btn is-mini', '取消', onClose));
  sheet.appendChild(hd);
  sheet.appendChild(el(doc, 'div', 't-lock-bar', '乐观锁写回 MVU「人物 / 在场」，不改动世界书本体'));

  const grid = el(doc, 'div', 't-form-grid');
  const makeInput = (lbl, val, type = 'text') => {
    const f = el(doc, 'div', 't-field');
    f.appendChild(el(doc, 'label', '', lbl));
    const inp = el(doc, 'input', 't-input');
    inp.type = type;
    inp.value = String(val ?? '');
    f.appendChild(inp);
    grid.appendChild(f);
    return inp;
  };
  const favInp = makeInput('好感度 (-100~100)', rawNpc.好感度 ?? 0, 'number');
  favInp.min = '-100';
  favInp.max = '100';
  const relInp = makeInput('关系', rawNpc.关系 || '初识');
  const facInp = makeInput('阵营', rawNpc.阵营 || '散人');

  const cityField = el(doc, 'div', 't-field');
  cityField.appendChild(el(doc, 'label', '', '所在城市'));
  const citySel = el(doc, 'select', 't-select');
  城市列表.forEach((c) => {
    const op = el(doc, 'option', '', c);
    op.value = c;
    if (c === (rawNpc.所在城市 || defaultCity)) op.selected = true;
    citySel.appendChild(op);
  });
  cityField.appendChild(citySel);
  grid.appendChild(cityField);
  sheet.appendChild(grid);

  const noteField = el(doc, 'div', 't-field');
  noteField.appendChild(el(doc, 'label', '', '近期记忆'));
  const noteInp = el(doc, 'input', 't-input');
  noteInp.value = String(rawNpc.近期记忆 || '');
  noteField.appendChild(noteInp);
  sheet.appendChild(noteField);

  const checks = el(doc, 'div', 't-row-sp');
  const hereLbl = el(doc, 'label', 't-check-row');
  const hereChk = el(doc, 'input');
  hereChk.type = 'checkbox';
  hereChk.checked = isHere;
  hereLbl.appendChild(hereChk);
  hereLbl.appendChild(doc.createTextNode('列入当前在场'));

  const pinLbl = el(doc, 'label', 't-check-row');
  const pinChk = el(doc, 'input');
  pinChk.type = 'checkbox';
  pinChk.checked = Boolean(rawNpc.置顶);
  pinLbl.appendChild(pinChk);
  pinLbl.appendChild(doc.createTextNode('置顶展示'));
  checks.appendChild(hereLbl);
  checks.appendChild(pinLbl);
  sheet.appendChild(checks);

  const saveBtn = 按钮(doc, 't-btn is-lime', '校验并保存', () => {
    const res = 安全更新最新楼层变量((sd) => {
      if (!sd.人物 || typeof sd.人物 !== 'object') sd.人物 = {};
      if (!Array.isArray(sd.在场)) sd.在场 = [];
      const cur = sd.人物[npcName];
      if (snap.人物 && snap.人物[npcName] && JSON.stringify(cur) !== expectedSnap) {
        return { __abort: true, error: `「${npcName}」档案刚发生变化，请重新打开` };
      }
      sd.人物[npcName] = Object.assign({}, rawNpc, cur || {}, {
        好感度: Math.max(-100, Math.min(100, Math.round(Number(favInp.value) || 0))),
        关系: String(relInp.value || '').trim() || '初识',
        阵营: String(facInp.value || '').trim() || '散人',
        所在城市: citySel.value || snap.世界.所在城市 || '霓渊市',
        近期记忆: String(noteInp.value || '').trim(),
        置顶: Boolean(pinChk.checked),
      });
      sd.在场 = sd.在场.filter((x) => x !== npcName);
      if (hereChk.checked) sd.在场.push(npcName);
    }, { win: ctx.win });
    if (!res.ok) {
      toast(res.error);
      return;
    }
    ui.sheetNpc = null;
    toast(`已保存「${npcName}」（乐观锁校验通过）`);
    rerender();
  });
  sheet.appendChild(saveBtn);

  mask.addEventListener('click', (e) => { if (e.target === mask) onClose(); });
  mask.appendChild(sheet);
  return mask;
}

export function 接单写入任务(win, bounty) {
  if (!bounty || !bounty.title) return { ok: false, error: '悬赏信息不完整' };
  return 安全更新最新楼层变量((sd) => {
    if (!sd.任务 || typeof sd.任务 !== 'object') sd.任务 = {};
    const exists = Object.values(sd.任务).some((t) => t && String(t.名称 || '').trim() === String(bounty.title).trim());
    if (exists) return { __abort: true, error: '该悬赏已在任务列表中' };
    const nextUid = Math.max(1, Number(sd._nextUid) || 1);
    const key = `q_bounty_${bounty.id || nextUid}`;
    sd._nextUid = nextUid + 1;
    sd.任务[key] = {
      名称: String(bounty.title),
      类型: '悬赏',
      状态: '进行中',
      来源: `${bounty.issuer || '暗网'}（${bounty.city || sd.世界?.所在城市 || '霓渊市'}）`,
      报酬: `${Number(bounty.reward) || 0} 信用点`,
      进度: String(bounty.desc || '已从江湖终端接取').slice(0, 60),
    };
  }, { win });
}

export function 渲染密讯页(ctx) {
  const { doc, mount, snap, data, ui, cfg, apiKey, win, saveData, toast, rerender, renderDock } = ctx;
  const isTablet = ui.mode === 'wide';
  const npcs = Object.keys(snap.人物 || {});
  const extraContacts = Object.keys(data.threads || {}).filter((n) => !npcs.includes(n));
  const allDm = npcs.concat(extraContacts);

  if (isTablet && !ui.activeChatId) {
    ui.activeChatId = ui.msgTab === 'grp' ? (data.groups[0]?.id || null) : (allDm[0] || null);
  }

  const buildList = () => {
    const wrap = el(doc, 'div', isTablet ? 't-msg-side' : 't-scroll');
    const seg = el(doc, 'div', 't-seg');
    seg.appendChild(按钮(doc, 't-chip' + (ui.msgTab === 'dm' ? ' is-on' : ''), `私聊 (${allDm.length})`, () => {
      ui.msgTab = 'dm';
      if (isTablet) ui.activeChatId = allDm[0] || null;
      rerender();
    }));
    seg.appendChild(按钮(doc, 't-chip' + (ui.msgTab === 'grp' ? ' is-on' : ''), `频道 (${data.groups.length})`, () => {
      ui.msgTab = 'grp';
      if (isTablet) ui.activeChatId = data.groups[0]?.id || null;
      rerender();
    }));
    wrap.appendChild(seg);

    if (ui.msgTab === 'dm') {
      allDm.forEach((name) => {
        const info = (snap.人物 && snap.人物[name]) || { 阵营: '联络人', 好感度: 0, 近期记忆: '' };
        const list = data.threads[name] || [];
        const last = list[list.length - 1];
        const isHere = Array.isArray(snap.在场) && snap.在场.includes(name);
        const sel = isTablet && ui.activeChatId === name ? ' is-selected' : '';
        const btn = 按钮(doc, 't-contact' + sel, '', () => {
          ui.activeChatId = name;
          rerender();
        });
        btn.appendChild(el(doc, 'span', 't-avatar' + (isHere ? ' is-cyan' : ''), name[0] || '侠'));
        const mid = el(doc, 'div', 't-c-mid');
        const top = el(doc, 'div', 't-c-top');
        top.appendChild(el(doc, 'b', '', name));
        if (isHere) top.appendChild(el(doc, 'span', 't-tag lime', '在场'));
        const tm = el(doc, 'span', 't-muted', last?.time || '');
        tm.style && (tm.style.marginLeft = 'auto', tm.style.fontSize = '10.5px');
        top.appendChild(tm);
        mid.appendChild(top);
        mid.appendChild(el(doc, 'div', 't-c-last', `${info.阵营 || '散人'} · ${last?.text || info.近期记忆 || '点击开启私聊'}`));
        btn.appendChild(mid);
        wrap.appendChild(btn);
      });
      if (!allDm.length) wrap.appendChild(el(doc, 'div', 't-muted', '暂无已登记人物，可在悬赏页点「联络中间人」新增。'));
    } else {
      data.groups.forEach((g) => {
        const last = g.msgs && g.msgs[g.msgs.length - 1];
        const sel = isTablet && ui.activeChatId === g.id ? ' is-selected' : '';
        const btn = 按钮(doc, 't-contact' + sel, '', () => { ui.activeChatId = g.id; rerender(); });
        btn.appendChild(el(doc, 'span', 't-avatar is-group', '频'));
        const mid = el(doc, 'div', 't-c-mid');
        const top = el(doc, 'div', 't-c-top');
        top.appendChild(el(doc, 'b', '', g.name));
        mid.appendChild(top);
        mid.appendChild(el(doc, 'div', 't-c-last', last ? `${last.from}：${last.text}` : g.members || ''));
        btn.appendChild(mid);
        wrap.appendChild(btn);
      });
    }
    return wrap;
  };

  const buildThread = (chatId, showBack) => {
    const pane = el(doc, 'div', isTablet ? 't-msg-main' : 't-app-mount');
    if (!chatId) {
      const empty = el(doc, 'div', 't-scroll');
      empty.appendChild(el(doc, 'span', 't-muted', '点击左侧联系人或频道开始对话'));
      pane.appendChild(empty);
      return pane;
    }

    const isGroup = chatId.startsWith('grp-');
    if (isGroup) {
      const g = data.groups.find((x) => x.id === chatId);
      if (!g) return pane;
      const lastTxt = g.msgs && g.msgs.length ? g.msgs[g.msgs.length - 1].text : '';
      const injectBtn = 按钮(doc, 't-ab-btn', '带入正文', () => {
        填入酒馆输入框(`[密讯频道·${g.name}] ${lastTxt}`);
        toast('已填入酒馆输入框');
      });
      if (showBack) {
        pane.appendChild(渲染顶栏(doc, g.name, { onBack: () => { ui.activeChatId = null; rerender(); }, actions: [injectBtn] }));
      } else {
        const hd = el(doc, 'div', 't-msg-main-hd');
        hd.appendChild(el(doc, 'b', '', g.name));
        hd.appendChild(el(doc, 'span', 't-muted', g.members || '频道'));
        injectBtn.style && (injectBtn.style.marginLeft = 'auto');
        hd.appendChild(injectBtn);
        pane.appendChild(hd);
      }
      const sc = el(doc, 'div', 't-scroll');
      const cl = el(doc, 'div', 't-chat-list');
      (g.msgs || []).forEach((m) => {
        const bw = el(doc, 'div', 't-bubble-wrap ' + (m.from === 'me' ? 'is-me' : 'is-them'));
        bw.appendChild(el(doc, 'span', 't-bubble-meta', `${m.from === 'me' ? '我' : m.from} · ${m.time || ''}`));
        bw.appendChild(el(doc, 'div', 't-bubble', m.text));
        cl.appendChild(bw);
      });
      sc.appendChild(cl);
      pane.appendChild(sc);

      const form = el(doc, 'form', 't-chat-composer');
      const inp = el(doc, 'input', 't-input');
      inp.placeholder = '往频道发消息…';
      const send = el(doc, 'button', 't-btn is-lime', ui.busy ? '生成中' : '发送');
      send.type = 'submit';
      send.disabled = Boolean(ui.busy);
      form.appendChild(inp);
      form.appendChild(send);
      form.addEventListener('submit', async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const txt = String(inp.value || '').trim();
        if (!txt) return;
        g.msgs = g.msgs || [];
        g.msgs.push({ from: 'me', text: txt, time: snap.世界.时间 || '18:30' });
        saveData();
        rerender();
        if (cfg.apiMode !== 'offline') {
          await 触发频道回复(ctx, g, txt);
        }
      });
      pane.appendChild(form);
      return pane;
    }

    const npc = (snap.人物 && snap.人物[chatId]) || { 所在城市: snap.世界.所在城市, 好感度: 0, 阵营: '散人' };
    const msgs = data.threads[chatId] || [];
    const isHere = Array.isArray(snap.在场) && snap.在场.includes(chatId);
    const editBtn = 按钮(doc, 't-ab-btn', '人物速改', () => { ui.sheetNpc = chatId; rerender(); });
    const injectBtn = 按钮(doc, 't-btn is-mini', '带入正文', () => {
      const last = msgs[msgs.length - 1];
      填入酒馆输入框(`[密讯·${chatId}] ${last ? last.text : ''}`);
      toast('已填入酒馆输入框');
    });

    if (showBack) {
      pane.appendChild(渲染顶栏(doc, chatId, { onBack: () => { ui.activeChatId = null; rerender(); }, actions: [editBtn] }));
    } else {
      const hd = el(doc, 'div', 't-msg-main-hd');
      hd.appendChild(el(doc, 'b', '', chatId));
      hd.appendChild(el(doc, 'span', 't-tag cyan', npc.所在城市 || snap.世界.所在城市));
      hd.appendChild(el(doc, 'span', 't-tag' + (isHere ? ' lime' : ''), isHere ? '在场' : '离场'));
      hd.appendChild(el(doc, 'span', 't-tag', `好感 ${npc.好感度 ?? 0}`));
      editBtn.style && (editBtn.style.marginLeft = 'auto');
      hd.appendChild(editBtn);
      hd.appendChild(injectBtn);
      pane.appendChild(hd);
    }

    const sc = el(doc, 'div', 't-scroll');
    if (showBack) {
      const infoRow = el(doc, 'div', 't-row-sp');
      const tags = el(doc, 'div', 't-row');
      tags.appendChild(el(doc, 'span', 't-tag cyan', npc.所在城市 || snap.世界.所在城市));
      tags.appendChild(el(doc, 'span', 't-tag' + (isHere ? ' lime' : ''), isHere ? '在场' : '离场'));
      tags.appendChild(el(doc, 'span', 't-tag', `好感 ${npc.好感度 ?? 0}`));
      infoRow.appendChild(tags);
      infoRow.appendChild(injectBtn);
      sc.appendChild(infoRow);
    }
    const cl = el(doc, 'div', 't-chat-list');
    msgs.forEach((m) => {
      const bw = el(doc, 'div', 't-bubble-wrap ' + (m.from === 'me' ? 'is-me' : 'is-them'));
      bw.appendChild(el(doc, 'span', 't-bubble-meta', `${m.from === 'me' ? '我' : chatId} · ${m.time || ''}`));
      bw.appendChild(el(doc, 'div', 't-bubble', m.text));
      cl.appendChild(bw);
    });
    if (!msgs.length) cl.appendChild(el(doc, 'div', 't-muted', '暂无私信，发一句话开启暗号联络。'));
    sc.appendChild(cl);
    pane.appendChild(sc);

    const form = el(doc, 'form', 't-chat-composer');
    const inp = el(doc, 'input', 't-input');
    inp.placeholder = `发给 ${chatId}…`;
    const send = el(doc, 'button', 't-btn is-lime', ui.busy ? '等待' : '发送');
    send.type = 'submit';
    send.disabled = Boolean(ui.busy);
    form.appendChild(inp);
    form.appendChild(send);
    form.addEventListener('submit', async (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const txt = String(inp.value || '').trim();
      if (!txt) return;
      data.threads[chatId] = data.threads[chatId] || [];
      data.threads[chatId].push({ from: 'me', text: txt, time: snap.世界.时间 || '18:30' });
      saveData();
      rerender();
      if (cfg.apiMode !== 'offline') {
        await 触发私聊回复(ctx, chatId, txt);
      } else {
        toast('离线模式已记录；如需回复请在「设置」开启副 API');
      }
    });
    pane.appendChild(form);
    return pane;
  };

  if (isTablet) {
    mount.appendChild(渲染顶栏(doc, '密讯', { onBack: () => { ui.app = 'home'; ui.activeChatId = null; rerender(); } }));
    const split = el(doc, 'div', 't-msg-split');
    split.appendChild(buildList());
    split.appendChild(buildThread(ui.activeChatId, false));
    mount.appendChild(split);
    return;
  }

  if (ui.activeChatId) {
    mount.appendChild(buildThread(ui.activeChatId, true));
    return;
  }

  mount.appendChild(渲染顶栏(doc, '密讯', { onBack: () => { ui.app = 'home'; rerender(); } }));
  mount.appendChild(buildList());
  mount.appendChild(renderDock());
}

async function 触发私聊回复(ctx, npcName, userMsg) {
  const { win, cfg, apiKey, snap, data, ui, saveData, toast, rerender, getSignal } = ctx;
  const scope = 读聊天作用域键(win);
  ui.busy = true;
  rerender();
  try {
    const npc = (snap.人物 && snap.人物[npcName]) || {};
    const recent = 读近期正文上下文(win, 6);
    const res = await 请求副API({
      win, cfg, apiKey,
      expectedScope: scope,
      signal: getSignal(),
      systemPrompt: '你是赛博武侠世界里角色通讯终端的私聊回复器。严格返回 {"reply":"角色回复(10~80字，贴合口吻与处境)"}。',
      userPayload: {
        role: npcName,
        profile: { 阵营: npc.阵营, 关系: npc.关系, 好感度: npc.好感度, 所在城市: npc.所在城市, 在场: (snap.在场 || []).includes(npcName) },
        world: { 城市: snap.世界.所在城市, 天气: snap.世界.天气, 时间: snap.世界.时间 },
        recentStory: recent,
        history: (data.threads[npcName] || []).slice(-6),
        playerMessage: userMsg,
      },
    });
    if (res.ok && res.data && res.data.reply) {
      data.threads[npcName] = data.threads[npcName] || [];
      data.threads[npcName].push({ from: npcName, text: String(res.data.reply).slice(0, 200), time: snap.世界.时间 || '18:30' });
      saveData();
    } else if (!res.aborted && !res.stale) {
      toast(res.error || '回复生成失败');
    }
  } finally {
    ui.busy = false;
    rerender();
  }
}

async function 触发频道回复(ctx, group, userMsg) {
  const { win, cfg, apiKey, snap, ui, saveData, toast, rerender, getSignal } = ctx;
  const scope = 读聊天作用域键(win);
  ui.busy = true;
  rerender();
  try {
    const res = await 请求副API({
      win, cfg, apiKey,
      expectedScope: scope,
      signal: getSignal(),
      systemPrompt: '你是赛博武侠江湖频道群聊生成器。严格返回 {"msgs":[{"from":"代号","text":"消息(8~60字)"}]}，生成 1~2 条回应。',
      userPayload: { channel: group.name, world: snap.世界, history: (group.msgs || []).slice(-5), playerMessage: userMsg },
    });
    if (res.ok && res.data) {
      const list = Array.isArray(res.data.msgs) ? res.data.msgs : (Array.isArray(res.data.items) ? res.data.items : []);
      list.slice(0, 2).forEach((m) => {
        if (m && m.text) group.msgs.push({ from: String(m.from || '匿名客').slice(0, 14), text: String(m.text).slice(0, 160), time: snap.世界.时间 || '18:30' });
      });
      saveData();
    } else if (!res.aborted && !res.stale) {
      toast(res.error || '频道响应失败');
    }
  } finally {
    ui.busy = false;
    rerender();
  }
}

export function 渲染百晓页(ctx) {
  const { doc, mount, snap, data, ui, cfg, apiKey, win, saveData, toast, rerender, renderDock, getSignal } = ctx;
  const boards = ['武林热议', '城邦风闻', '江湖八卦'];

  if (ui.activePostId) {
    const p = (data.posts || []).find((x) => x.id === ui.activePostId);
    if (!p) { ui.activePostId = null; rerender(); return; }
    const injBtn = 按钮(doc, 't-ab-btn', '带入正文', () => {
      填入酒馆输入框(`[百晓·${p.board}] ${p.title}`);
      toast('已填入酒馆输入框');
    });
    mount.appendChild(渲染顶栏(doc, '百晓', { onBack: () => { ui.activePostId = null; rerender(); }, actions: [injBtn] }));
    const sc = el(doc, 'div', 't-scroll');
    const mainCard = el(doc, 'div', 't-card is-accent');
    const meta = el(doc, 'div', 't-row');
    meta.appendChild(el(doc, 'span', 't-tag lime', p.board));
    meta.appendChild(el(doc, 'span', 't-muted', `${p.author} · ${p.time} · 热度 ${p.heat || 100}`));
    mainCard.appendChild(meta);
    mainCard.appendChild(el(doc, 'b', '', p.title));
    mainCard.appendChild(el(doc, 'div', 't-muted', p.body));
    sc.appendChild(mainCard);

    const cmHd = el(doc, 'div', 't-row-sp');
    cmHd.appendChild(el(doc, 'b', '', `回帖盖楼 (${(p.comments || []).length})`));
    cmHd.appendChild(按钮(doc, 't-btn is-mini', ui.busy ? '生成中…' : '求副 API 续评', async () => {
      if (cfg.apiMode === 'offline') { toast('离线降级中：请在「设置」开启副 API 或手动回帖'); return; }
      ui.busy = true; rerender();
      try {
        const res = await 请求副API({
          win, cfg, apiKey, expectedScope: 读聊天作用域键(win), signal: getSignal(),
          systemPrompt: '你是赛博武侠匿名论坛回帖生成器。严格返回 {"comments":[{"author":"代号","text":"回帖(8~60字)"}]}，生成 2 条风格各异的评论。',
          userPayload: { post: p, city: snap.世界.所在城市 },
        });
        if (res.ok && res.data) {
          const arr = Array.isArray(res.data.comments) ? res.data.comments : (Array.isArray(res.data.items) ? res.data.items : []);
          p.comments = p.comments || [];
          arr.slice(0, 3).forEach((c) => {
            if (c && c.text) p.comments.push({ author: String(c.author || '江湖路人').slice(0, 14), text: String(c.text).slice(0, 160) });
          });
          saveData();
        } else if (!res.aborted && !res.stale) toast(res.error || '续评失败');
      } finally { ui.busy = false; rerender(); }
    }));
    sc.appendChild(cmHd);

    (p.comments || []).forEach((c, idx) => {
      const cc = el(doc, 'div', 't-card');
      cc.appendChild(el(doc, 'span', 't-muted', `#${idx + 1} · ${c.author}`));
      cc.appendChild(el(doc, 'span', '', c.text));
      sc.appendChild(cc);
    });
    if (!(p.comments || []).length) sc.appendChild(el(doc, 'div', 't-muted', '暂无评论，抢先盖楼。'));
    mount.appendChild(sc);

    const form = el(doc, 'form', 't-chat-composer');
    const inp = el(doc, 'input', 't-input');
    inp.placeholder = '写一条回帖…';
    const sub = el(doc, 'button', 't-btn is-lime', '回帖');
    sub.type = 'submit';
    form.appendChild(inp);
    form.appendChild(sub);
    form.addEventListener('submit', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const txt = String(inp.value || '').trim();
      if (!txt) return;
      p.comments = p.comments || [];
      p.comments.push({ author: snap.玩家?.档案?.姓名 || '无名行客', text: txt });
      saveData();
      rerender();
    });
    mount.appendChild(form);
    return;
  }

  const refreshBtn = 按钮(doc, 't-ab-btn', ui.busy ? '刷新中' : '刷新', async () => {
    if (cfg.apiMode === 'offline') {
      data.posts.unshift({
        id: 'p-' + Date.now(), board: ui.forumBoard, author: '匿名散客', time: '刚刚', heat: 88,
        title: `${snap.世界.所在城市}今晚暗巷风声紧吗？`,
        body: '刚准备出门办点私事，有知道巡查路线的兄弟通个气。',
        comments: [],
      });
      saveData(); rerender(); toast('离线模式：已从本地模板刷新 1 帖');
      return;
    }
    ui.busy = true; rerender();
    try {
      const res = await 请求副API({
        win, cfg, apiKey, expectedScope: 读聊天作用域键(win), signal: getSignal(),
        systemPrompt: '你是赛博武侠公开论坛「百晓」帖子生成器。严格返回 {"posts":[{"title":"≤24字","author":"代号","body":"30~100字","heat":100}]}，生成 2 条。',
        userPayload: { board: ui.forumBoard, city: snap.世界.所在城市, weather: snap.世界.天气, recentStory: 读近期正文上下文(win, 5) },
      });
      if (res.ok && res.data) {
        const arr = Array.isArray(res.data.posts) ? res.data.posts : (Array.isArray(res.data.items) ? res.data.items : []);
        arr.slice(0, 3).forEach((x, idx) => {
          if (x && x.title) {
            data.posts.unshift({
              id: `p-${Date.now()}-${idx}`, board: ui.forumBoard, author: String(x.author || '江湖耳目').slice(0, 14),
              time: '刚刚', heat: Number(x.heat) || 120, title: String(x.title).slice(0, 40), body: String(x.body || '').slice(0, 200), comments: [],
            });
          }
        });
        data.posts = data.posts.slice(0, 24);
        saveData();
      } else if (!res.aborted && !res.stale) toast(res.error || '刷新失败');
    } finally { ui.busy = false; rerender(); }
  });
  refreshBtn.disabled = Boolean(ui.busy);

  mount.appendChild(渲染顶栏(doc, '百晓', { onBack: () => { ui.app = 'home'; rerender(); }, actions: [refreshBtn] }));
  const sc = el(doc, 'div', 't-scroll');
  const seg = el(doc, 'div', 't-seg');
  boards.forEach((b) => seg.appendChild(按钮(doc, 't-chip' + (ui.forumBoard === b ? ' is-on' : ''), b, () => { ui.forumBoard = b; rerender(); })));
  sc.appendChild(seg);

  const list = (data.posts || []).filter((p) => p.board === ui.forumBoard);
  list.forEach((p) => {
    const card = el(doc, 'div', 't-card');
    card.style && (card.style.cursor = 'pointer');
    const hd = el(doc, 'div', 't-row-sp');
    hd.appendChild(el(doc, 'span', 't-muted', `${p.author} · ${p.time}`));
    hd.appendChild(el(doc, 'span', 't-tag cyan', `热度 ${p.heat || 100}`));
    card.appendChild(hd);
    card.appendChild(el(doc, 'b', '', p.title));
    card.appendChild(el(doc, 'div', 't-muted', p.body));
    const ft = el(doc, 'div', 't-row-sp');
    ft.appendChild(el(doc, 'span', 't-muted', `${(p.comments || []).length} 条评论`));
    ft.appendChild(el(doc, 'span', 't-link-lime', '展开盖楼 ›'));
    card.appendChild(ft);
    card.addEventListener('click', () => { ui.activePostId = p.id; rerender(); });
    sc.appendChild(card);
  });
  if (!list.length) sc.appendChild(el(doc, 'div', 't-muted', '本版块暂无帖子，点右上「刷新」获取。'));
  mount.appendChild(sc);
  mount.appendChild(renderDock());
}

export function 渲染悬赏页(ctx) {
  const { doc, mount, snap, data, ui, cfg, apiKey, win, saveData, toast, rerender, renderDock, getSignal } = ctx;
  const refreshBtn = 按钮(doc, 't-ab-btn', ui.busy ? '刷新中' : '刷新', async () => {
    if (cfg.apiMode === 'offline') {
      const id = 'B-' + Math.floor(10 + Math.random() * 89);
      data.bounties.unshift({
        id, title: `夜间护送药箱入${snap.世界.所在城市}暗门`, city: snap.世界.所在城市, reward: 720, risk: '中危', issuer: '青灯',
        desc: '沿途避开巡检探头，两小时内送达。', accepted: false,
      });
      saveData(); rerender(); toast('离线模式：已从本地模板刷新 1 单');
      return;
    }
    ui.busy = true; rerender();
    try {
      const res = await 请求副API({
        win, cfg, apiKey, expectedScope: 读聊天作用域键(win), signal: getSignal(),
        systemPrompt: '你是赛博武侠暗网悬赏生成器。严格返回 {"bounties":[{"title":"≤18字","city":"城邦名","reward":800,"risk":"低危|中危|高危","issuer":"代号","desc":"≤50字"}]}，生成 2 条。',
        userPayload: { city: snap.世界.所在城市, power: snap.玩家?.派生?.战力值 || 60, recentStory: 读近期正文上下文(win, 5) },
      });
      if (res.ok && res.data) {
        const arr = Array.isArray(res.data.bounties) ? res.data.bounties : (Array.isArray(res.data.items) ? res.data.items : []);
        arr.slice(0, 3).forEach((x, idx) => {
          if (x && x.title) {
            data.bounties.unshift({
              id: `B-${Date.now().toString().slice(-3)}${idx}`, title: String(x.title).slice(0, 30),
              city: String(x.city || snap.世界.所在城市), reward: Math.max(100, Math.round(Number(x.reward) || 600)),
              risk: ['低危', '中危', '高危'].includes(x.risk) ? x.risk : '中危',
              issuer: String(x.issuer || '匿客').slice(0, 12), desc: String(x.desc || '').slice(0, 120), accepted: false,
            });
          }
        });
        data.bounties = data.bounties.slice(0, 16);
        saveData();
      } else if (!res.aborted && !res.stale) toast(res.error || '悬赏刷新失败');
    } finally { ui.busy = false; rerender(); }
  });
  refreshBtn.disabled = Boolean(ui.busy);

  mount.appendChild(渲染顶栏(doc, '悬赏', { onBack: () => { ui.app = 'home'; rerender(); }, actions: [refreshBtn] }));
  const sc = el(doc, 'div', 't-scroll');
  const tip = el(doc, 'div', 't-card is-danger');
  const tipHd = el(doc, 'div', 't-row-sp');
  tipHd.appendChild(el(doc, 'b', '', '加密暗单通道'));
  tipHd.appendChild(el(doc, 'span', 't-tag red', `已挂 ${(data.bounties || []).length} 单`));
  tip.appendChild(tipHd);
  tip.appendChild(el(doc, 'span', 't-muted', '接单走乐观锁直写 MVU「任务」并自动防重；联络中间人可快捷建档。'));
  sc.appendChild(tip);

  (data.bounties || []).forEach((b) => {
    const card = el(doc, 'div', 't-card' + (b.accepted ? ' is-accent' : ''));
    const hd = el(doc, 'div', 't-card-hd');
    hd.appendChild(el(doc, 'b', '', b.title));
    hd.appendChild(el(doc, 'span', 't-tag ' + (b.risk === '高危' ? 'red' : b.risk === '中危' ? 'amber' : 'cyan'), b.risk || '中危'));
    card.appendChild(hd);
    const meta = el(doc, 'div', 't-row');
    meta.appendChild(el(doc, 'span', 't-tag', b.city || snap.世界.所在城市));
    meta.appendChild(el(doc, 'span', 't-tag lime', `${b.reward} 点`));
    meta.appendChild(el(doc, 'span', 't-muted', `委托：${b.issuer}`));
    card.appendChild(meta);
    card.appendChild(el(doc, 'div', 't-muted', b.desc));
    const acts = el(doc, 'div', 't-row');
    const accBtn = 按钮(doc, 't-btn' + (b.accepted ? '' : ' is-lime'), b.accepted ? '已接单' : '接单写入任务', () => {
      if (b.accepted) return;
      const res = 接单写入任务(win, b);
      if (!res.ok) { toast(res.error); return; }
      b.accepted = true;
      saveData();
      toast(`已接单并写入「任务」：${b.title}`);
      rerender();
    });
    accBtn.disabled = Boolean(b.accepted);
    acts.appendChild(accBtn);
    acts.appendChild(按钮(doc, 't-btn', '联络中间人', () => {
      ui.sheetNpc = b.issuer || '暗网中间人';
      ui.sheetCity = b.city || snap.世界.所在城市;
      rerender();
    }));
    card.appendChild(acts);
    sc.appendChild(card);
  });

  mount.appendChild(sc);
  mount.appendChild(renderDock());
}

export function 渲染快报页(ctx) {
  const { doc, mount, snap, data, ui, cfg, apiKey, win, saveData, toast, rerender, renderDock, getSignal } = ctx;
  const refreshBtn = 按钮(doc, 't-ab-btn', ui.busy ? '刷新中' : '刷新电报', async () => {
    if (cfg.apiMode === 'offline') {
      data.bulletins.unshift({
        id: 'n-' + Date.now(), tag: '江湖电报', time: snap.世界.时间 || '18:30',
        title: `${snap.世界.所在城市}西门临时抽检未登记芯片`,
        body: '携异常义体者建议暂避主干道或备妥通行证。',
      });
      saveData(); rerender(); toast('离线模式：已更新本地电报');
      return;
    }
    ui.busy = true; rerender();
    try {
      const res = await 请求副API({
        win, cfg, apiKey, expectedScope: 读聊天作用域键(win), signal: getSignal(),
        systemPrompt: '你是赛博武侠快报生成器。严格返回 {"bulletins":[{"tag":"城邦通告|江湖电报","title":"≤20字","body":"20~70字"}]}，生成 2 条。',
        userPayload: { world: snap.世界, evo: snap.世界演进, recentStory: 读近期正文上下文(win, 5) },
      });
      if (res.ok && res.data) {
        const arr = Array.isArray(res.data.bulletins) ? res.data.bulletins : (Array.isArray(res.data.items) ? res.data.items : []);
        arr.slice(0, 3).forEach((x, idx) => {
          if (x && x.title) {
            data.bulletins.unshift({
              id: `n-${Date.now()}-${idx}`, tag: x.tag === '城邦通告' ? '城邦通告' : '江湖电报',
              time: snap.世界.时间 || '18:30', title: String(x.title).slice(0, 36), body: String(x.body || '').slice(0, 180),
            });
          }
        });
        data.bulletins = data.bulletins.slice(0, 18);
        saveData();
      } else if (!res.aborted && !res.stale) toast(res.error || '快报刷新失败');
    } finally { ui.busy = false; rerender(); }
  });
  refreshBtn.disabled = Boolean(ui.busy);

  mount.appendChild(渲染顶栏(doc, '快报', { onBack: () => { ui.app = 'home'; rerender(); }, actions: [refreshBtn] }));
  const sc = el(doc, 'div', 't-scroll');

  const sum = el(doc, 'div', 't-card is-accent');
  const sumHd = el(doc, 'div', 't-row-sp');
  sumHd.appendChild(el(doc, 'b', '', '当前局势摘要（0 Token）'));
  sumHd.appendChild(el(doc, 'span', 't-tag lime', `暗流 ${snap.世界演进?.暗流阶段 ?? 0} 阶`));
  sum.appendChild(sumHd);
  const tags = el(doc, 'div', 't-row');
  动态事件顺序.forEach((k) => {
    const v = (snap.世界演进?.动态事件 && snap.世界演进.动态事件[k]) || '潜伏';
    tags.appendChild(el(doc, 'span', 't-tag ' + (v === '爆发' ? 'red' : v === '发酵' ? 'amber' : v === '已干预' ? 'cyan' : ''), `${k}·${v}`));
  });
  sum.appendChild(tags);
  sc.appendChild(sum);

  (data.bulletins || []).forEach((n) => {
    const card = el(doc, 'div', 't-card');
    const hd = el(doc, 'div', 't-row-sp');
    hd.appendChild(el(doc, 'span', 't-tag ' + (n.tag === '城邦通告' ? 'cyan' : 'purple'), n.tag || '快报'));
    hd.appendChild(el(doc, 'span', 't-muted', n.time || ''));
    card.appendChild(hd);
    card.appendChild(el(doc, 'b', '', n.title));
    card.appendChild(el(doc, 'div', 't-muted', n.body));
    card.appendChild(按钮(doc, 't-btn is-mini', '带入正文', () => {
      填入酒馆输入框(`[江湖快报] ${n.title}`);
      toast('已填入酒馆输入框');
    }));
    sc.appendChild(card);
  });

  mount.appendChild(sc);
  mount.appendChild(renderDock());
}
