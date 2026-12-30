// ============================================================
// 赛博武侠 · 单值破绽 / 义体过载暗骰（默认开启，防 Swipe 重洗）
// 严格遵循 [系统]战斗细节.md：
//   · 日常非交战且义体负荷 < 50 时零注入、零 token 消耗；
//   · 交战中或义体负荷 >= 50 时，按 chatId + 末条用户消息 ID 锁定唯一 1~100 骰值；
//   · 同一楼层 Swipe/重生成复用同一颗骰子，切新用户消息或换档才掷新骰。
// ============================================================

import { 宿主窗, 读当前角色键, 读快照 } from './adapter.js';

const 配置键 = 'cwx_dice_config';
const 锁键 = 'cwx_dice_lock';
const 注入ID = 'cwx-combat-die';
const 默认配置 = { enabled: true };

let 已绑定 = false;
let 挂载角色键 = null;
let 解绑列表 = [];
let 卸载监听 = null;
let 观察者 = [];

function 读ChatVars() {
  try {
    const w = 宿主窗();
    const gv = typeof getVariables === 'function' ? getVariables : (w && typeof w.getVariables === 'function' ? w.getVariables : null);
    if (!gv) return {};
    return gv({ type: 'chat' }) || {};
  } catch (_) {
    return {};
  }
}

function 写ChatVars(patch) {
  try {
    const w = 宿主窗();
    const fn = typeof insertOrAssignVariables === 'function'
      ? insertOrAssignVariables
      : (w && typeof w.insertOrAssignVariables === 'function' ? w.insertOrAssignVariables : null);
    if (!fn) return false;
    fn(patch, { type: 'chat' });
    return true;
  } catch (_) {
    return false;
  }
}

function 读当前存档锚点() {
  const w = 宿主窗();
  let chatId = 'default';
  let userFloor = 0;
  try {
    const ctx = w && w.SillyTavern && typeof w.SillyTavern.getContext === 'function'
      ? w.SillyTavern.getContext()
      : null;
    if (ctx) {
      if (ctx.chatId) chatId = String(ctx.chatId);
      if (Array.isArray(ctx.chat)) {
        for (let i = ctx.chat.length - 1; i >= 0; i--) {
          if (ctx.chat[i] && ctx.chat[i].is_user) { userFloor = i; break; }
        }
      }
    }
  } catch (_) {}
  return { chatId, userFloor, lockKey: `${chatId}::${userFloor}` };
}

function 当前属本卡() {
  const cur = 读当前角色键(宿主窗());
  if (cur === undefined) return true;
  if (!挂载角色键 && cur) { 挂载角色键 = cur; return true; }
  if (!挂载角色键) return true;
  return cur === 挂载角色键;
}

function 真随机100() {
  try {
    const buf = new Uint32Array(1);
    (globalThis.crypto || window.crypto).getRandomValues(buf);
    return (buf[0] % 100) + 1;
  } catch (_) {
    return Math.floor(Math.random() * 100) + 1;
  }
}

function 通知() {
  观察者.forEach((fn) => { try { fn(); } catch (_) {} });
}

export function 订阅暗骰(fn) {
  观察者.push(fn);
  return () => { 观察者 = 观察者.filter((f) => f !== fn); };
}

export function 读暗骰配置() {
  const raw = 读ChatVars()[配置键];
  if (raw && typeof raw === 'object' && typeof raw.enabled === 'boolean') {
    return { enabled: raw.enabled };
  }
  return Object.assign({}, 默认配置);
}

export function 暗骰已开() {
  return !!读暗骰配置().enabled;
}

export function 设暗骰开关(on) {
  写ChatVars({ [配置键]: { enabled: !!on } });
  if (!on) 撤注入();
  通知();
  return !!on;
}

export function 读锁定骰() {
  const raw = 读ChatVars()[锁键];
  return (raw && typeof raw === 'object' && Number.isFinite(Number(raw.roll))) ? raw : null;
}

export function 解释骰值(roll, load) {
  const r = Number(roll) || 0;
  const ld = Math.max(0, Math.min(100, Number(load) || 0));
  if (ld > 0 && r <= ld) return '义体过载红线命中';
  if (r >= 85) return '致命破绽（大优）';
  if (r >= 50) return '占优压制';
  if (r >= 20) return '僵持拉锯';
  return '露怯吃亏';
}

export function 需要注入(snap) {
  const s = snap || 读快照();
  const inCombat = !!(s.战斗 && s.战斗.交战中);
  const load = Number(s.玩家?.状态?.义体负荷 || 0);
  return inCombat || load >= 50;
}

export function 撤注入() {
  try {
    const w = 宿主窗();
    const fn = typeof uninjectPrompts === 'function'
      ? uninjectPrompts
      : (w && typeof w.uninjectPrompts === 'function' ? w.uninjectPrompts : null);
    if (fn) fn([注入ID]);
  } catch (_) {}
}

export function 获取或锁定本轮骰(forceNew = false) {
  const anchor = 读当前存档锚点();
  const prev = 读锁定骰();
  if (!forceNew && prev && prev.lockKey === anchor.lockKey && Number(prev.roll) >= 1 && Number(prev.roll) <= 100) {
    return { roll: Number(prev.roll), lockKey: anchor.lockKey, reused: true, at: prev.at || Date.now() };
  }
  const roll = 真随机100();
  const rec = { roll, lockKey: anchor.lockKey, chatId: anchor.chatId, userFloor: anchor.userFloor, at: Date.now() };
  写ChatVars({ [锁键]: rec });
  通知();
  return { ...rec, reused: false };
}

export function 生成注入文本(roll, load, inCombat) {
  const ld = Math.max(0, Math.min(100, Number(load) || 0));
  const hint = 解释骰值(roll, ld);
  return '\n<cwx_combat_rng>\n'
    + `[本轮单值暗骰 D100 = ${roll}｜触发源：${inCombat ? '交战中' : '高义体负荷'}｜义体负荷：${ld}/100｜参考区间：${hint}]\n`
    + '1. 仅在交锋或义体超频/受 EMP 影响时使用本骰，同一用户楼层 Swipe 不重洗。\n'
    + (ld === 0
      ? '2. 当前义体负荷为 0（纯武零改造），完全免疫义体过载与 EMP 失灵。\n'
      : `2. 过载红线：本骰 ${roll} ${roll <= ld ? '≤' : '>'} 负荷 ${ld}，${roll <= ld ? '须兑现义体过热/神经噪点或局部失灵' : '本轮未触发过载'}。\n`)
    + '3. 常规区间：85-100 致命破绽 / 50-84 占优压制 / 20-49 僵持拉锯 / 1-19 露怯吃亏。只作叙事参考，正文自然兑现。\n'
    + '</cwx_combat_rng>';
}

export function 执行本轮暗骰判定() {
  if (!当前属本卡()) { 撤注入(); return { injected: false, reason: 'other-card' }; }
  if (!暗骰已开()) { 撤注入(); return { injected: false, reason: 'disabled' }; }
  const snap = 读快照();
  if (!需要注入(snap)) {
    撤注入();
    return { injected: false, reason: 'idle' };
  }
  const locked = 获取或锁定本轮骰(false);
  const load = Number(snap.玩家?.状态?.义体负荷 || 0);
  const inCombat = !!snap.战斗?.交战中;
  const content = 生成注入文本(locked.roll, load, inCombat);
  const w = 宿主窗();
  const inj = typeof injectPrompts === 'function'
    ? injectPrompts
    : (w && typeof w.injectPrompts === 'function' ? w.injectPrompts : null);
  if (inj) {
    撤注入();
    try {
      inj([{ id: 注入ID, position: 'in_chat', depth: 0, role: 'system', content, should_scan: false }], { once: true });
    } catch (_) {}
  }
  return { injected: true, roll: locked.roll, reused: locked.reused, content };
}

export function 销毁暗骰() {
  解绑列表.forEach((fn) => { try { fn(); } catch (_) {} });
  解绑列表 = [];
  if (卸载监听) { try { 卸载监听(); } catch (_) {} 卸载监听 = null; }
  撤注入();
  挂载角色键 = null;
  已绑定 = false;
}

export function 挂载暗骰() {
  if (已绑定) return 销毁暗骰;
  已绑定 = true;
  const w = 宿主窗();
  挂载角色键 = 读当前角色键(w);
  const evs = (typeof tavern_events !== 'undefined' && tavern_events) || (w && w.tavern_events);
  if (typeof eventOn !== 'function' || !evs) return 销毁暗骰;

  const track = (r) => { if (r && typeof r.stop === 'function') 解绑列表.push(() => r.stop()); };
  if (evs.MESSAGE_SENT) {
    const first = typeof eventMakeFirst === 'function' ? eventMakeFirst : eventOn;
    try { track(first(evs.MESSAGE_SENT, () => { 执行本轮暗骰判定(); })); } catch (_) {}
  }
  if (evs.GENERATION_ENDED) {
    try { track(eventOn(evs.GENERATION_ENDED, 撤注入)); } catch (_) {}
  }
  if (evs.CHAT_CHANGED) {
    try { track(eventOn(evs.CHAT_CHANGED, () => { 撤注入(); 通知(); })); } catch (_) {}
  }

  const selfWin = typeof window !== 'undefined' ? window : w;
  const onLeave = () => 销毁暗骰();
  try { selfWin.addEventListener('pagehide', onLeave, { once: true }); } catch (_) {}
  try { selfWin.addEventListener('unload', onLeave, { once: true }); } catch (_) {}
  卸载监听 = () => {
    try { selfWin.removeEventListener('pagehide', onLeave); } catch (_) {}
    try { selfWin.removeEventListener('unload', onLeave); } catch (_) {}
  };
  return 销毁暗骰;
}
