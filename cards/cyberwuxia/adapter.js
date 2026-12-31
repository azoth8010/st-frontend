// ============================================================
// 赛博武侠 · 数据适配与宿主读写层
// 严格对齐 src/variable-schema.js 字段真源
// ============================================================

import { 据点收入表 } from './map-config.js';

export const 境界阶梯 = [
  { min: 0, name: '凡躯境' },
  { min: 100, name: '初窥境' },
  { min: 500, name: '贯通境' },
  { min: 1500, name: '大成境' },
  { min: 3500, name: '宗师境' },
  { min: 6000, name: '天极境' },
];

export function 宿主窗() {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document) {
      return window.parent;
    }
  } catch (_) {}
  return typeof window !== 'undefined' ? window : globalThis;
}

export function 宿主文档() {
  try {
    const w = 宿主窗();
    if (w && w.document) return w.document;
  } catch (_) {}
  return typeof document !== 'undefined' ? document : null;
}

export function 读当前角色键(win = 宿主窗()) {
  try {
    const st = win && win.SillyTavern;
    const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
    if (!ctx) return undefined;
    if (ctx.groupId != null && ctx.groupId !== '') return 'group:' + String(ctx.groupId);
    const id = ctx.characterId;
    if (id === undefined || id === null || id === '') return null;
    const list = ctx.characters;
    const ch = Array.isArray(list) ? list[id] : (list && list[id]);
    if (ch && ch.avatar) return 'char:' + String(ch.avatar);
    return 'charId:' + String(id);
  } catch (_) {
    return undefined;
  }
}

export function 计算境界信息(power) {
  const v = Math.max(0, Math.round(Number(power) || 0));
  let curIdx = 0;
  for (let i = 0; i < 境界阶梯.length; i++) {
    if (v >= 境界阶梯[i].min) curIdx = i;
  }
  const cur = 境界阶梯[curIdx];
  const next = 境界阶梯[curIdx + 1] || null;
  return {
    name: cur.name,
    chars: cur.name.split(''),
    nextName: next ? next.name : null,
    diff: next ? Math.max(0, next.min - v) : 0,
  };
}

export function 默认状态() {
  return {
    世界: {
      日期: '2187-07-02',
      时段: '黄昏',
      时间: '18:30',
      天气: '酸雨',
      所在城市: '霓渊市',
      当前区域: '下城九号街角',
      治安态: '黑市活跃',
    },
    玩家: {
      档案: { 姓名: '未建档', 性别: '女', 出身: '江湖散人', 所属势力: '散人', 称号: '' },
      属性: { 力量: 60, 敏捷: 60, 内力: 60, 体质: 60, 精神: 60 },
      派生: { 战力值: 60, 境界: '凡躯境', 最大生命: 220, 最大内力: 220, 最大精神: 220, 最大体力: 220 },
      状态: { 生命: 220, 内力: 220, 精神: 220, 体力: 220, 义体负荷: 0, 异常状态: [] },
      功法: {},
      义体: { 神经: null, 躯干: null, 四肢: null, 感官: null },
      装备: { 武器: null, 防具: null, 饰品: null },
      背包: {},
      信用点: 0,
      江湖声望: 0,
    },
    战斗: { 交战中: false, 敌方简报: '', 环境修正: '' },
    在场: [],
    人物: {},
    势力关系: {},
    任务: {},
    据点: {},
    世界演进: {
      暗流阶段: 0,
      动态事件: { 荒原变异潮: '潜伏', 天工秘研: '潜伏', 影杀契约: '潜伏', 古武遗迹: '潜伏', 锈钉城暴动: '潜伏' },
      节点: {},
    },
    _nextUid: 1,
  };
}

function 读最新楼层号() {
  try {
    if (typeof getLastMessageId === 'function') {
      const n = Number(getLastMessageId());
      if (Number.isInteger(n) && n >= 0) return n;
    }
  } catch (_) {}
  try {
    const w = 宿主窗();
    if (w && typeof w.getLastMessageId === 'function') {
      const n = Number(w.getLastMessageId());
      if (Number.isInteger(n) && n >= 0) return n;
    }
  } catch (_) {}
  return -1;
}

export function 读原生变量() {
  const msgId = 读最新楼层号();
  const w = 宿主窗();
  try {
    const mvu = (typeof Mvu !== 'undefined' && Mvu) || (w && w.Mvu);
    if (mvu && typeof mvu.getMvuData === 'function') {
      const d = mvu.getMvuData(msgId >= 0 ? { type: 'message', message_id: msgId } : { type: 'message' });
      const sd = (d && d.stat_data) || (d && d.data && d.data.stat_data);
      if (sd && typeof sd === 'object') return sd;
    }
  } catch (_) {}
  try {
    const gv = typeof getVariables === 'function' ? getVariables : (w && typeof w.getVariables === 'function' ? w.getVariables : null);
    if (gv) {
      const v = gv(msgId >= 0 ? { type: 'message', message_id: msgId } : { type: 'message' });
      if (v && v.stat_data && typeof v.stat_data === 'object') return v.stat_data;
      if (v && (v.玩家 || v.世界)) return v;
    }
  } catch (_) {}
  return null;
}

export function 读快照() {
  const raw = 读原生变量();
  const base = 默认状态();
  if (!raw || typeof raw !== 'object') return base;
  const s = {
    世界: Object.assign({}, base.世界, raw.世界 || {}),
    玩家: {
      档案: Object.assign({}, base.玩家.档案, raw.玩家?.档案 || {}),
      属性: Object.assign({}, base.玩家.属性, raw.玩家?.属性 || {}),
      派生: Object.assign({}, base.玩家.派生, raw.玩家?.派生 || {}),
      状态: Object.assign({}, base.玩家.状态, raw.玩家?.状态 || {}),
      功法: raw.玩家?.功法 && typeof raw.玩家.功法 === 'object' ? raw.玩家.功法 : {},
      义体: Object.assign({}, base.玩家.义体, raw.玩家?.义体 || {}),
      装备: Object.assign({}, base.玩家.装备, raw.玩家?.装备 || {}),
      背包: raw.玩家?.背包 && typeof raw.玩家.背包 === 'object' ? raw.玩家.背包 : {},
      信用点: Number.isFinite(Number(raw.玩家?.信用点)) ? Number(raw.玩家.信用点) : 0,
      江湖声望: Number.isFinite(Number(raw.玩家?.江湖声望)) ? Number(raw.玩家.江湖声望) : 0,
    },
    战斗: Object.assign({}, base.战斗, raw.战斗 || {}),
    在场: Array.isArray(raw.在场) ? raw.在场.slice() : [],
    人物: raw.人物 && typeof raw.人物 === 'object' ? raw.人物 : {},
    势力关系: raw.势力关系 && typeof raw.势力关系 === 'object' ? raw.势力关系 : {},
    任务: raw.任务 && typeof raw.任务 === 'object' ? raw.任务 : {},
    据点: raw.据点 && typeof raw.据点 === 'object' ? raw.据点 : {},
    世界演进: {
      暗流阶段: Math.max(0, Math.min(3, Math.round(Number(raw.世界演进?.暗流阶段) || 0))),
      动态事件: Object.assign({}, base.世界演进.动态事件, raw.世界演进?.动态事件 || {}),
      节点: raw.世界演进?.节点 && typeof raw.世界演进.节点 === 'object' ? raw.世界演进.节点 : {},
    },
    _nextUid: Number(raw._nextUid) || 1,
  };
  if (!Array.isArray(s.玩家.状态.异常状态)) s.玩家.状态.异常状态 = [];
  const a = s.玩家.属性;
  const avg = Math.round(((+a.力量 || 0) + (+a.敏捷 || 0) + (+a.内力 || 0) + (+a.体质 || 0) + (+a.精神 || 0)) / 5);
  s.玩家.派生.战力值 = Number.isFinite(Number(raw.玩家?.派生?.战力值)) ? Number(raw.玩家.派生.战力值) : avg;
  s.玩家.派生.境界 = raw.玩家?.派生?.境界 || 计算境界信息(s.玩家.派生.战力值).name;
  return s;
}

export function 计算据点汇总(basesObj) {
  const entries = Object.entries(basesObj && typeof basesObj === 'object' ? basesObj : {});
  let active = 0;
  let dailyIncome = 0;
  for (const [, b] of entries) {
    if (!b || typeof b !== 'object') continue;
    const isOk = (b.状态 || '正常') === '正常';
    if (isOk) active += 1;
    const funcs = Array.isArray(b.功能) ? b.功能 : [];
    if (isOk && funcs.includes('收入')) {
      dailyIncome += 据点收入表[b.规模] || 0;
    }
  }
  return { total: entries.length, active, dailyIncome };
}

export function 计算单据点日收(base) {
  if (!base || (base.状态 || '正常') !== '正常') return 0;
  const funcs = Array.isArray(base.功能) ? base.功能 : [];
  if (!funcs.includes('收入')) return 0;
  return 据点收入表[base.规模] || 0;
}

export function 切换人物置顶(npcName) {
  const msgId = 读最新楼层号();
  const w = 宿主窗();
  const gv = typeof getVariables === 'function' ? getVariables : (w && typeof w.getVariables === 'function' ? w.getVariables : null);
  const sv = typeof setVariables === 'function' ? setVariables : (w && typeof w.setVariables === 'function' ? w.setVariables : null);
  if (!gv || !sv || !npcName) return false;
  try {
    const opt = msgId >= 0 ? { type: 'message', message_id: msgId } : { type: 'message' };
    const full = gv(opt) || {};
    const sd = full.stat_data ? JSON.parse(JSON.stringify(full.stat_data)) : null;
    if (!sd || !sd.人物 || !sd.人物[npcName]) return false;
    sd.人物[npcName].置顶 = !sd.人物[npcName].置顶;
    sv({ ...full, stat_data: sd }, opt);
    return true;
  } catch (_) {
    return false;
  }
}

export function 写入最新楼层存档(newStatData) {
  const msgId = 读最新楼层号();
  const w = 宿主窗();
  const gv = typeof getVariables === 'function' ? getVariables : (w && typeof w.getVariables === 'function' ? w.getVariables : null);
  const sv = typeof setVariables === 'function' ? setVariables : (w && typeof w.setVariables === 'function' ? w.setVariables : null);
  if (!gv || !sv) return false;
  try {
    const opt = msgId >= 0 ? { type: 'message', message_id: msgId } : { type: 'message' };
    const full = gv(opt) || {};
    const next = Object.assign({}, full, { stat_data: newStatData, display_data: newStatData });
    sv(next, opt);
    return true;
  } catch (_) {
    return false;
  }
}

export function 填入酒馆输入框(text) {
  const line = String(text || '').trim();
  if (!line) return false;
  const doc = 宿主文档();
  if (!doc || !doc.querySelector) return false;
  const ta = doc.querySelector('#send_textarea');
  if (!ta) return false;
  const prev = String(ta.value || '').trim();
  ta.value = prev ? (prev + '\n' + line) : line;
  try {
    const w = 宿主窗();
    const Ev = (w && w.Event) || Event;
    ta.dispatchEvent(new Ev('input', { bubbles: true }));
  } catch (_) {}
  try { if (typeof ta.focus === 'function') ta.focus(); } catch (_) {}
  return true;
}

export function 是女性角色(gender) {
  const g = String(gender || '').trim().toLowerCase();
  if (g === '男' || g.includes('男') || g === 'male' || g === 'm') return false;
  return true;
}

export function 已装义体(snap) {
  const cy = snap?.玩家?.义体;
  if (!cy || typeof cy !== 'object') return false;
  return ['神经', '躯干', '四肢', '感官'].some((slot) => {
    const v = String(cy[slot] ?? '').trim();
    if (!v || v === '无' || v === 'null' || v === 'undefined' || v.startsWith('空槽') || v === '未植入') {
      return false;
    }
    return true;
  });
}

const 恶劣天气关键词 = ['酸雨', '暴雨', '雷暴', '雾霾', '沙暴', '大雾', '暴雪'];

export function 构建战斗快捷指令(snap) {
  const hasCyber = 已装义体(snap);
  const load = Number(snap?.玩家?.状态?.义体负荷 || 0);
  const weather = String(snap?.世界?.天气 || '').trim();
  const isHarsh = 恶劣天气关键词.some((k) => weather.includes(k));
  return [
    hasCyber
      ? {
          id: 'burst',
          label: '⚡ 超频',
          text: '[战术·义体超频] 强行超频义体拉高出力，换取本轮临时战力 +35%（义体负荷飙升，承担过载风险）。',
        }
      : {
          id: 'burst',
          label: '⚡ 凝意',
          text: '[战术·蓄势凝意] 运转内劲/体力蓄势凝意，消耗双倍内力或体力打出穿透重击（免疫过载与 EMP）。',
        },
    {
      id: 'counter',
      label: '⚔ 破招',
      text: '[战术·寻隙破招] 紧盯敌方上轮暴露的起手征兆与破绽切入拆招。',
    },
    (hasCyber || load > 0)
      ? {
          id: 'recover',
          label: '🧪 维护',
          text: '[战术·散热维护] 借掩体为义体紧急降温/注入冷却剂，或调息止血稳住状态。',
        }
      : {
          id: 'recover',
          label: '🧪 调息',
          text: '[战术·调息稳势] 借掩体调息回气、包扎止血，稳住伤势与阵脚。',
        },
    {
      id: 'escape',
      label: '💨 脱战',
      text: isHarsh
        ? `[战术·借势脱战] 借当前地形与${weather}掩护寻机抽身撤离。`
        : '[战术·借势脱战] 借当前地形与周遭掩护寻机抽身撤离。',
    },
  ];
}

export function 正在生成中(win = 宿主窗()) {
  try {
    const st = win && win.SillyTavern;
    const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
    if (ctx && ctx.streamingProcessor) return true;
  } catch (_) {}
  try { if (win && win.is_send_press) return true; } catch (_) {}
  try { if (win && win.builtin && typeof win.builtin.duringGenerating === 'function' && win.builtin.duringGenerating()) return true; } catch (_) {}
  return false;
}

export function 读聊天作用域键(win = 宿主窗()) {
  const charKey = 读当前角色键(win) || 'default-char';
  let chatId = 'default';
  try {
    const st = win && win.SillyTavern;
    const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
    const rawId = ctx && (typeof ctx.getCurrentChatId === 'function' ? ctx.getCurrentChatId() : ctx.chatId);
    if (rawId !== undefined && rawId !== null && String(rawId).trim() !== '') {
      chatId = String(rawId).trim().slice(0, 180);
    }
  } catch (_) {}
  return `${charKey}::${chatId}`;
}

export function 重算派生数据(sd) {
  if (!sd || typeof sd !== 'object') return sd;
  if (!sd.玩家 || typeof sd.玩家 !== 'object') sd.玩家 = {};
  const attr = sd.玩家.属性 && typeof sd.玩家.属性 === 'object' ? sd.玩家.属性 : {};
  const num = (v, fb = 60) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(9999, Math.round(n))) : fb;
  };
  const str = num(attr.力量);
  const agi = num(attr.敏捷);
  const qi = num(attr.内力);
  const con = num(attr.体质);
  const spi = num(attr.精神);
  const avg = Math.max(0, Math.min(9999, Math.round((str + agi + qi + con + spi) / 5)));
  const realm = 计算境界信息(avg).name;
  sd.玩家.派生 = Object.assign({}, sd.玩家.派生 || {}, {
    最大生命: 40 + con * 3,
    最大内力: 40 + qi * 3,
    最大精神: 40 + spi * 3,
    最大体力: 40 + str * 3,
    战力值: avg,
    境界: realm,
  });
  return sd;
}

export function 安全更新最新楼层变量(mutateFn, options = {}) {
  const win = options.win || 宿主窗();
  if (正在生成中(win)) {
    return { ok: false, error: '主线正在生成回复，请稍后再保存' };
  }
  const raw = 读原生变量();
  let current = raw && typeof raw === 'object' ? JSON.parse(JSON.stringify(raw)) : 读快照();
  if (options.expectedSnapshot !== undefined && options.expectedSnapshot !== null) {
    if (typeof options.expectedSnapshot === 'function') {
      if (!options.expectedSnapshot(current)) {
        return { ok: false, error: '楼层数据刚发生变化，请刷新后再试' };
      }
    } else if (typeof options.expectedSnapshot === 'string') {
      if (JSON.stringify(current) !== options.expectedSnapshot) {
        return { ok: false, error: '楼层数据刚发生变化，请刷新后再试' };
      }
    }
  }
  try {
    const res = mutateFn(current);
    if (res && typeof res === 'object' && res.__abort) {
      return { ok: false, error: String(res.error || '操作已取消') };
    }
    if (res && typeof res === 'object' && !res.__abort) {
      current = res;
    }
  } catch (e) {
    return { ok: false, error: String((e && e.message) || e || '更新失败') };
  }
  重算派生数据(current);
  const ok = 写入最新楼层存档(current);
  if (!ok) {
    return { ok: false, error: '当前环境不可写回楼层变量（请在酒馆对话内操作）' };
  }
  try { win.__CWX_SHELL__ && typeof win.__CWX_SHELL__.refresh === 'function' && win.__CWX_SHELL__.refresh(); } catch (_) {}
  try { win.__CWX_TERMINAL__ && typeof win.__CWX_TERMINAL__.refresh === 'function' && win.__CWX_TERMINAL__.refresh(); } catch (_) {}
  return { ok: true, stat: current };
}

export function 读近期正文上下文(win = 宿主窗(), maxMsgs = 8) {
  try {
    const st = win && win.SillyTavern;
    const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
    const chat = ctx && Array.isArray(ctx.chat) ? ctx.chat : [];
    if (!chat.length) return '';
    const slice = chat.slice(-Math.max(1, Math.min(20, maxMsgs)));
    const lines = [];
    for (const m of slice) {
      if (!m || m.is_system) continue;
      let txt = String(m.mes || '');
      txt = txt
        .replace(/<UpdateVariable[\s\S]*?<\/UpdateVariable>/gi, '')
        .replace(/<thinking[\s\S]*?<\/thinking>/gi, '')
        .replace(/<thought[\s\S]*?<\/thought>/gi, '')
        .replace(/<StatusPlaceHolderImpl\s*\/?>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!txt) continue;
      const role = m.is_user ? '玩家' : String(m.name || '叙事');
      lines.push(`${role}：${txt.slice(0, 320)}`);
    }
    return lines.join('\n').slice(-1800);
  } catch (_) {
    return '';
  }
}
