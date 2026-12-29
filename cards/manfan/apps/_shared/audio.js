// ============================================================
// 迷宫饭 · 零外链 WebAudio 音频层（M1-a）
//
// 约束与设计原则：
//   · 全程浏览器原生 WebAudio 实时合成，零外链、零音频文件、不占 st-assets 预算
//   · 宿主窗单例 win.__DMK_AUDIO__，原生模式与沉浸模式共享且通过 mz-audio-change 同步
//   · 默认全关闭（尊重浏览器自动播放策略，捕获 NotAllowedError 绝不抛错）
//   · 仅给高仪式感冒险动作配声（掷骰 / 灶台 / 扎营 / 地图前往），阅读导航保持安静
//   · 回合结算轻提示仅在 MVU 更新 / 生成结束后做增量比对，流式期间与历史楼层绝不误响
//   · 6 种迷宫地貌底噪支持「跟随场景」自动平滑过渡（精准同层营地匹配，防常驻营地误触）
//   · 切后台自动淡出暂停（visibilitychange）、切卡自动静音（CHAT_CHANGED）、销毁零节点残留
// ============================================================

import * as 交互 from './interaction.js';

const 配置键 = 'dmk:audio';
const 样式ID = 'dmk-audio-css';

export const 底噪档表 = [
  { id: 'off', label: '关闭' },
  { id: 'auto', label: '跟随场景' },
  { id: 'campfire', label: '营火微响' },
  { id: 'breeze', label: '林风叶响' },
  { id: 'rain', label: '轻雨落檐' },
  { id: 'water', label: '湖水滴答' },
  { id: 'blizzard', label: '冰道寒风' },
  { id: 'clockwork', label: '古代机械' },
  { id: 'garden', label: '静园鸟鸣' },
  { id: 'hush', label: '静谧空廊' },
];

const 有效底噪模式 = new Set(底噪档表.map(function (x) { return x.id; }));
const 有效播放层 = new Set(['campfire', 'breeze', 'rain', 'water', 'blizzard', 'clockwork', 'garden', 'hush']);

export const 默认音频配置 = {
  enabled: false,
  sfx: true,
  sfxVol: 0.65,
  cue: true,
  ambientMode: 'off',
  ambientVol: 0.35,
};

const 音频样式 = `
.dmk-aud-box{display:flex;flex-direction:column;gap:10px;padding:4px 0 6px;
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.dmk-aud-lbl{display:flex;flex-direction:column;gap:2px;min-width:0}
.dmk-aud-lbl b{font:700 13px/1.35 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-lbl small{font:500 11.5px/1.45 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;
  color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-aud-sw{width:48px;height:26px;border-radius:13px;flex:0 0 48px;padding:0;cursor:pointer;position:relative;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.4)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.18)));
  -webkit-tap-highlight-color:transparent;transition:background 120ms ease,border-color 120ms ease}
.dmk-aud-sw::after{content:"";position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;
  background:var(--ink-2,var(--im-ivory-2,#555));transition:left 120ms ease,background 120ms ease}
.dmk-aud-sw[aria-pressed="true"]{background:var(--ok,#2e8555);border-color:var(--ok,#2e8555)}
.dmk-aud-sw[aria-pressed="true"]::after{left:24px;background:#fff}
.dmk-aud-sub{display:flex;flex-direction:column;gap:9px;padding-top:6px;
  border-top:1px dashed var(--hairline,var(--im-outline-var,rgba(128,128,128,.22)))}
.dmk-aud-sub.is-off{opacity:.58}
.dmk-aud-vol{display:flex;align-items:center;gap:8px;font:12px/1.2 sans-serif}
.dmk-aud-vol span{flex:0 0 auto;font-size:11.5px;color:var(--im-ivory-2,var(--ink-2,#3d4146))}
.dmk-aud-vol input[type="range"]{flex:1;min-width:0;accent-color:var(--crimson,var(--im-crimson,#bd1f46));cursor:pointer}
.dmk-aud-vol em{flex:0 0 34px;text-align:right;font-style:normal;font-variant-numeric:tabular-nums;
  font-size:11.5px;color:var(--im-muted,var(--ink-3,#5c6166))}
.dmk-aud-chips{display:flex;flex-wrap:wrap;gap:5px}
.dmk-aud-chip{min-height:26px;padding:0 9px;cursor:pointer;font:600 11.5px/1 sans-serif;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:var(--im-ivory,var(--ink,#1d2024));
  transition:background 120ms,color 120ms,border-color 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-aud-chip[aria-pressed="true"]{background:var(--crimson,var(--im-crimson,#bd1f46));
  border-color:var(--crimson,var(--im-crimson,#bd1f46));color:#fff}
.dmk-aud-status{font:500 11.5px/1.45 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-aud-tests{display:flex;flex-wrap:wrap;gap:6px;padding-top:2px}
.dmk-aud-test{min-height:26px;padding:0 9px;cursor:pointer;font:600 11.5px/1 sans-serif;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.10)));
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-test:hover{border-color:var(--crimson,var(--im-crimson,#bd1f46))}
`;

function 注入音频样式(doc) {
  if (!doc || !doc.head) return;
  try {
    const old = doc.getElementById(样式ID);
    if (old) {
      if (old.textContent !== 音频样式) old.textContent = 音频样式;
      return;
    }
    const st = doc.createElement('style');
    st.id = 样式ID;
    st.textContent = 音频样式;
    doc.head.appendChild(st);
  } catch (e) { /* 忽略 */ }
}

function 夹(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function 规整配置(raw) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const mode = 有效底噪模式.has(src.ambientMode) ? src.ambientMode : 默认音频配置.ambientMode;
  return {
    enabled: !!src.enabled,
    sfx: src.sfx === undefined ? 默认音频配置.sfx : !!src.sfx,
    sfxVol: 夹(src.sfxVol === undefined ? 默认音频配置.sfxVol : src.sfxVol, 0, 1),
    cue: src.cue === undefined ? 默认音频配置.cue : !!src.cue,
    ambientMode: mode,
    ambientVol: 夹(src.ambientVol === undefined ? 默认音频配置.ambientVol : src.ambientVol, 0, 1),
  };
}

export function 读音频配置(win) {
  const w = win || 交互.宿主窗();
  try {
    const raw = w && w.localStorage ? w.localStorage.getItem(配置键) : '';
    if (raw) return 规整配置(JSON.parse(raw));
  } catch (e) { /* 默认 */ }
  return 规整配置(null);
}

function 存音频配置(win, cfg) {
  const w = win || 交互.宿主窗();
  try {
    if (w && w.localStorage) w.localStorage.setItem(配置键, JSON.stringify(cfg));
  } catch (e) { /* 忽略 */ }
}

function 偏好减弱动效(win) {
  try {
    const w = win || 交互.宿主窗();
    return !!(w && w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) { return false; }
}

/* ============================================================
 * 场景 → 环境底噪推理（纯函数，不新增 MVU 字段）
 * ============================================================ */

const 汉字层表 = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8 };

function 提取文本层号(str) {
  const s = String(str || '').trim();
  if (!s) return null;
  if (s.indexOf('黄金之乡') >= 0 || s.indexOf('黄金乡') >= 0) return '黄金之乡';
  const mNum = /第\s*([1-8])\s*层/.exec(s);
  if (mNum) return Number(mNum[1]);
  const mCn = /第\s*([一二三四五六七八])\s*层/.exec(s);
  if (mCn) return 汉字层表[mCn[1]] || null;
  return null;
}

function 规范深度值(d) {
  if (typeof d === 'number' && d >= 1 && d <= 8) return Math.round(d);
  if (d === '黄金之乡') return '黄金之乡';
  const s = String(d || '').trim();
  if (!s || s === '无') return '无';
  const num = Number(s);
  if (Number.isInteger(num) && num >= 1 && num <= 8) return num;
  return 提取文本层号(s) || '无';
}

function 是泛指层词(seg) {
  const s = String(seg || '').trim();
  if (!s || s.length < 2) return true;
  if (/^(迷宫|迷宫第[一二三四五六七八1-8]层|第[一二三四五六七八1-8]层|黄金之乡|黄金乡|黄金国|岛|地面|地上|野外|无|未设|未设营地)$/.test(s)) return true;
  return false;
}

function 互相包含(a, b) {
  const x = String(a || '').trim();
  const y = String(b || '').trim();
  if (x.length < 2 || y.length < 2) return false;
  return x.indexOf(y) >= 0 || y.indexOf(x) >= 0;
}

/**
 * 精准判断玩家此刻是否正身处营地（防止「世界.营地」常驻非空导致一直播营火）。
 * 规则：
 *   1. 当前小地点本身明含「营地 / 篝火 / 营火 / 扎营」→ true；
 *   2. 否则比对「世界.营地」与当前「世界.位置」：
 *      - 若营地名里带层号，必须与当前「世界.深度」同层；
 *      - 拆出营地的具体地名段（排除“第一层/迷宫”等泛词），必须与当前小地点（或非泛指小区域）互相命中。
 */
export function 判定身处营地(世界) {
  const w = (世界 && typeof 世界 === 'object') ? 世界 : {};
  const 位 = (w.位置 && typeof w.位置 === 'object') ? w.位置 : {};
  const 小地点 = String(位.小地点 || '').trim();
  const 小区域 = String(位.小区域 || '').trim();
  const 营地 = String(w.营地 || '').trim();

  if (小地点 && /(营地|篝火|营火|扎营)/.test(小地点)) return true;
  if (!营地 || /^(无|没有|未设|未设营地|null|none|-|—)$/i.test(营地)) return false;

  const 营地层 = 提取文本层号(营地);
  const 当前深 = 规范深度值(w.深度);
  if (营地层 !== null && 当前深 !== 营地层) return false;

  const 营地段 = 营地
    .split(/[·・•/／\-\s,，]+/)
    .map(function (x) { return x.trim(); })
    .filter(function (x) { return !是泛指层词(x); });

  if (!营地段.length) return false;

  const 当前非泛 = [];
  if (小地点 && !是泛指层词(小地点)) 当前非泛.push(小地点);
  if (小区域 && !是泛指层词(小区域)) 当前非泛.push(小区域);
  if (!当前非泛.length) return false;

  for (let i = 0; i < 营地段.length; i++) {
    for (let j = 0; j < 当前非泛.length; j++) {
      if (互相包含(当前非泛[j], 营地段[i])) return true;
    }
  }
  return false;
}

/**
 * 根据世界状态（对齐 B-场景 全部 10 份设定）推理「跟随场景」应播放的环境底噪。
 * 返回 { key, label, gainScale }
 */
export function 推理自动底噪(世界) {
  const w = (世界 && typeof 世界 === 'object') ? 世界 : {};
  if (判定身处营地(w)) {
    return { key: 'campfire', label: '营火微响（营地）', gainScale: 1 };
  }
  const 深 = 规范深度值(w.深度);
  if (深 === 1) {
    return { key: 'hush', label: '静谧空廊（第1层·新手广场）', gainScale: 0.9 };
  }
  if (深 === 2) {
    return { key: 'breeze', label: '林风叶响（第2层·尖塔之森）', gainScale: 1 };
  }
  if (深 === 3) {
    return { key: 'hush', label: '静谧空廊（第3层·黄金城入口）', gainScale: 1 };
  }
  if (深 === 4) {
    return { key: 'water', label: '湖水滴答（第4层·湖）', gainScale: 1 };
  }
  if (深 === 5) {
    return { key: 'hush', label: '静谧空廊（第5层·城下町）', gainScale: 1 };
  }
  if (深 === 6) {
    return { key: 'blizzard', label: '冰道寒风（第6层·暴风雪坑道）', gainScale: 1 };
  }
  if (深 === '黄金之乡') {
    return { key: 'hush', label: '静谧空廊（黄金之乡·风停结界村）', gainScale: 0.85 };
  }
  if (深 === 7) {
    return { key: 'clockwork', label: '古代机械（第7层·古代矮人都市）', gainScale: 1 };
  }
  if (深 === 8) {
    return { key: 'garden', label: '静园鸟鸣（第8层·希斯路之家）', gainScale: 1 };
  }
  const 天气 = String(w.天气 || '');
  if (/(雨|雷)/.test(天气)) {
    return { key: 'rain', label: '轻雨落檐（地面雨天）', gainScale: 0.92 };
  }
  return { key: 'breeze', label: '林风叶响（地面微风）', gainScale: 0.72 };
}

function 取底噪中文名(key) {
  const hit = 底噪档表.find(function (x) { return x.id === key; });
  return hit ? hit.label : '关闭';
}

/* ============================================================
 * WebAudio 单例引擎
 * ============================================================ */

function 建噪声缓冲(ctx, 类型, 秒数) {
  const sr = ctx.sampleRate || 44100;
  const len = Math.max(1024, Math.floor(sr * (秒数 || 2)));
  const buf = ctx.createBuffer(1, len, sr);
  const data = buf.getChannelData(0);
  if (类型 === 'white') {
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }
  if (类型 === 'brown') {
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.025 * w) / 1.025;
      data[i] = Math.max(-1, Math.min(1, last * 3.2));
    }
    return buf;
  }
  // 粉红噪声（Paul Kellet 近似，柔和自然）
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    const v = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
    data[i] = Math.max(-1, Math.min(1, v));
  }
  return buf;
}

function 安全连线(a, b) {
  try { if (a && b && typeof a.connect === 'function') a.connect(b); } catch (e) { /* 忽略 */ }
}

function 安全断线(n) {
  try { if (n && typeof n.disconnect === 'function') n.disconnect(); } catch (e) { /* 忽略 */ }
}

function 安全停源(n) {
  try { if (n && typeof n.stop === 'function') n.stop(); } catch (e) { /* 忽略 */ }
  安全断线(n);
}

function 线性渐变(param, target, now, dur) {
  if (!param) return;
  try {
    if (typeof param.cancelScheduledValues === 'function') param.cancelScheduledValues(now);
    if (typeof param.setValueAtTime === 'function') param.setValueAtTime(param.value, now);
    if (typeof param.linearRampToValueAtTime === 'function') param.linearRampToValueAtTime(target, now + dur);
    else param.value = target;
  } catch (e) {
    try { param.value = target; } catch (err) { /* 忽略 */ }
  }
}

function 创建音频引擎(win) {
  const w = win || 交互.宿主窗();
  const doc = (w && w.document) || 交互.宿主文档();
  const 设时 = (w && typeof w.setTimeout === 'function') ? w.setTimeout.bind(w) : setTimeout;
  const 清时 = (w && typeof w.clearTimeout === 'function') ? w.clearTimeout.bind(w) : clearTimeout;

  let cfg = 读音频配置(w);
  let ctx = null;
  let masterGain = null;
  let sfxGain = null;
  let ambGain = null;
  let 噪声库 = null;
  let 活跃 = true;
  let 已销毁 = false;
  let 暂停于后台 = false;

  let 当前环境层 = null; // { key, stop, gainNode, scale }
  let 最近世界 = null;
  let 期望层信息 = { key: 'off', label: '关闭', gainScale: 1 };
  const 节流表 = Object.create(null);
  const 活跃SFX节点 = new Set();

  // 回合结算增量基线
  let 事件已绑 = false;
  let 事件解绑 = [];
  let 事件重试计时 = 0;
  let 事件重试次数 = 0;
  let 结算基线 = null;
  let 上次播报楼ID = null;

  function 确保上下文(允许创建) {
    if (已销毁) return null;
    if (!ctx) {
      if (!允许创建) return null;
      const AC = (w && (w.AudioContext || w.webkitAudioContext)) || (typeof AudioContext !== 'undefined' ? AudioContext : null);
      if (!AC) return null;
      try {
        ctx = new AC();
        masterGain = ctx.createGain();
        sfxGain = ctx.createGain();
        ambGain = ctx.createGain();
        masterGain.gain.value = 0.85;
        sfxGain.gain.value = cfg.sfxVol;
        ambGain.gain.value = cfg.ambientVol;
        安全连线(sfxGain, masterGain);
        安全连线(ambGain, masterGain);
        安全连线(masterGain, ctx.destination);
      } catch (e) {
        ctx = null;
        return null;
      }
    }
    if (ctx && ctx.state === 'suspended' && typeof ctx.resume === 'function' && !暂停于后台 && 活跃) {
      try {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) { /* 捕获 NotAllowedError */ }
    }
    return ctx;
  }

  function 取噪声(类型) {
    const c = 确保上下文(false);
    if (!c) return null;
    if (!噪声库) 噪声库 = Object.create(null);
    if (!噪声库[类型]) {
      try { 噪声库[类型] = 建噪声缓冲(c, 类型, 类型 === 'white' ? 1.2 : 2.5); }
      catch (e) { return null; }
    }
    return 噪声库[类型];
  }

  function 播音调(opt) {
    const c = ctx;
    if (!c || !sfxGain) return;
    const t0 = c.currentTime + (opt.delay || 0);
    const dur = Math.max(0.025, opt.dur || 0.12);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = opt.type || 'sine';
    const f0 = Math.max(40, opt.freq || 440);
    const f1 = Math.max(40, opt.freqEnd || f0);
    try {
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 !== f0 && typeof osc.frequency.exponentialRampToValueAtTime === 'function') {
        osc.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      }
    } catch (e) { osc.frequency.value = f0; }

    const peak = Math.max(0.001, Math.min(0.45, opt.gain || 0.12));
    const atk = opt.attack !== undefined ? opt.attack : Math.min(0.022, dur * 0.25);
    try {
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    } catch (e) { g.gain.value = peak; }

    let 尾 = osc;
    let flt = null;
    if (opt.filterFreq && typeof c.createBiquadFilter === 'function') {
      flt = c.createBiquadFilter();
      flt.type = opt.filterType || 'lowpass';
      flt.frequency.value = opt.filterFreq;
      if (opt.filterQ) flt.Q.value = opt.filterQ;
      安全连线(osc, flt);
      尾 = flt;
    }
    安全连线(尾, g);
    安全连线(g, sfxGain);

    const 清理 = function () {
      活跃SFX节点.delete(清理);
      安全断线(osc);
      安全断线(flt);
      安全断线(g);
    };
    活跃SFX节点.add(清理);
    osc.onended = 清理;
    try {
      osc.start(t0);
      osc.stop(t0 + dur + 0.015);
    } catch (e) { 清理(); }
  }

  function 播噪声脉冲(opt) {
    const c = ctx;
    if (!c || !sfxGain) return;
    const buf = 取噪声(opt.noise || 'white');
    if (!buf) return;
    const t0 = c.currentTime + (opt.delay || 0);
    const dur = Math.max(0.02, opt.dur || 0.08);
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = typeof c.createBiquadFilter === 'function' ? c.createBiquadFilter() : null;
    if (flt) {
      flt.type = opt.filterType || 'bandpass';
      flt.frequency.value = opt.filterFreq || 1200;
      flt.Q.value = opt.filterQ || 2.0;
    }
    const g = c.createGain();
    const peak = Math.max(0.001, Math.min(0.4, opt.gain || 0.12));
    const atk = opt.attack !== undefined ? opt.attack : Math.min(0.018, dur * 0.22);
    try {
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    } catch (e) { g.gain.value = peak; }

    if (flt) { 安全连线(src, flt); 安全连线(flt, g); }
    else 安全连线(src, g);
    安全连线(g, sfxGain);

    const 清理 = function () {
      活跃SFX节点.delete(清理);
      安全断线(src);
      安全断线(flt);
      安全断线(g);
    };
    活跃SFX节点.add(清理);
    src.onended = 清理;
    try {
      const off = Math.random() * Math.max(0, (buf.duration || 1) - dur - 0.05);
      src.start(t0, off, dur + 0.01);
    } catch (e) { 清理(); }
  }

  function 播硬质敲击(opt) {
    // 非谐波硬质瞬态（无乐音音高，用于真实骨骰/木桌/干柴碰撞，避免木琴或鼓点味）
    const c = ctx;
    if (!c || !sfxGain) return;
    const buf = 取噪声('white');
    if (!buf) return;
    const t0 = c.currentTime + (opt.delay || 0);
    const k = opt.gain || 1;
    // 1. 高频硬棱角碰撞瞬态（6–12ms）
    const clickDur = opt.clickDur || 0.011;
    const s1 = c.createBufferSource();
    s1.buffer = buf;
    const f1 = c.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.value = opt.clickFreq || 3100;
    f1.Q.value = opt.clickQ || 2.8;
    const g1 = c.createGain();
    try {
      g1.gain.setValueAtTime(0.0001, t0);
      g1.gain.linearRampToValueAtTime(0.26 * k, t0 + 0.0018);
      g1.gain.exponentialRampToValueAtTime(0.0001, t0 + clickDur);
    } catch (e) { g1.gain.value = 0.22 * k; }
    安全连线(s1, f1);
    安全连线(f1, g1);
    安全连线(g1, sfxGain);
    const 清理1 = function () { 活跃SFX节点.delete(清理1); 安全断线(s1); 安全断线(f1); 安全断线(g1); };
    活跃SFX节点.add(清理1);
    s1.onended = 清理1;
    try { s1.start(t0, Math.random() * 0.7, clickDur + 0.008); } catch (e) { 清理1(); }

    // 2. 中频树脂/骨骰壳体共鸣（16–26ms）
    const bodyDur = opt.bodyDur || 0.022;
    const s2 = c.createBufferSource();
    s2.buffer = buf;
    const f2 = c.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.value = opt.bodyFreq || 1350;
    f2.Q.value = opt.bodyQ || 4.2;
    const g2 = c.createGain();
    try {
      g2.gain.setValueAtTime(0.0001, t0);
      g2.gain.linearRampToValueAtTime(0.22 * k, t0 + 0.0022);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + bodyDur);
    } catch (e) { g2.gain.value = 0.18 * k; }
    安全连线(s2, f2);
    安全连线(f2, g2);
    安全连线(g2, sfxGain);
    const 清理2 = function () { 活跃SFX节点.delete(清理2); 安全断线(s2); 安全断线(f2); 安全断线(g2); };
    活跃SFX节点.add(清理2);
    s2.onended = 清理2;
    try { s2.start(t0, Math.random() * 0.7, bodyDur + 0.008); } catch (e) { 清理2(); }

    // 3. 轻木桌面板受震（可选）
    if (opt.woodGain) {
      const wDur = 0.032;
      const s3 = c.createBufferSource();
      s3.buffer = buf;
      const f3 = c.createBiquadFilter();
      f3.type = 'bandpass';
      f3.frequency.value = opt.woodFreq || 430;
      f3.Q.value = 2.4;
      const g3 = c.createGain();
      try {
        g3.gain.setValueAtTime(0.0001, t0);
        g3.gain.linearRampToValueAtTime(opt.woodGain * k, t0 + 0.003);
        g3.gain.exponentialRampToValueAtTime(0.0001, t0 + wDur);
      } catch (e) { g3.gain.value = opt.woodGain * k; }
      安全连线(s3, f3);
      安全连线(f3, g3);
      安全连线(g3, sfxGain);
      const 清理3 = function () { 活跃SFX节点.delete(清理3); 安全断线(s3); 安全断线(f3); 安全断线(g3); };
      活跃SFX节点.add(清理3);
      s3.onended = 清理3;
      try { s3.start(t0, Math.random() * 0.7, wDur + 0.008); } catch (e) { 清理3(); }
    }
  }

  function 播放音效(类型, 选项) {
    const opt = 选项 || {};
    if (已销毁 || !活跃 || 暂停于后台) return false;
    if (!cfg.enabled) return false;
    const 是提示 = String(类型 || '').indexOf('cue_') === 0;
    if (!opt.force) {
      if (是提示 && !cfg.cue) return false;
      if (!是提示 && !cfg.sfx) return false;
    }
    const nowMs = Date.now();
    const gap = opt.cooldown === undefined ? 65 : opt.cooldown;
    if (gap > 0 && 节流表[类型] && (nowMs - 节流表[类型]) < gap) return false;
    节流表[类型] = nowMs;

    const c = 确保上下文(true);
    if (!c) return false;

    switch (类型) {
      case 'dice_roll':
        // 双十面棱骰砸落木桌并弹跳翻滚（0.76s 放慢节奏、提亮响度，清晰双骰重力回弹）
        [
          { d: 0.000, k: 1.15, cf: 2950, bf: 1280, wg: 0.17 },
          { d: 0.044, k: 1.05, cf: 3420, bf: 1510, wg: 0.14 },
          { d: 0.142, k: 0.90, cf: 3180, bf: 1380, wg: 0.11 },
          { d: 0.194, k: 0.82, cf: 3600, bf: 1560, wg: 0.10 },
          { d: 0.285, k: 0.68, cf: 2880, bf: 1220, wg: 0.08 },
          { d: 0.352, k: 0.62, cf: 3320, bf: 1460, wg: 0.07 },
          { d: 0.445, k: 0.52, cf: 3050, bf: 1320, wg: 0.055 },
          { d: 0.542, k: 0.44, cf: 3480, bf: 1490, wg: 0.045 },
          { d: 0.648, k: 0.36, cf: 2820, bf: 1180, wg: 0.038 },
          { d: 0.745, k: 0.28, cf: 3120, bf: 1300, wg: 0.03 },
        ].forEach(function (st) {
          播硬质敲击({ delay: st.d, gain: st.k, clickFreq: st.cf, bodyFreq: st.bf, woodGain: st.wg });
        });
        return true;

      case 'dice_hit':
        // 普通落定（0.26s）：两颗硬质骰子错落翻面定格在木桌上
        播硬质敲击({ delay: 0.000, gain: 1.12, clickFreq: 3150, bodyFreq: 1360, woodGain: 0.18, bodyDur: 0.025 });
        播硬质敲击({ delay: 0.078, gain: 0.95, clickFreq: 3480, bodyFreq: 1520, woodGain: 0.14, bodyDur: 0.023 });
        播硬质敲击({ delay: 0.182, gain: 0.55, clickFreq: 2920, bodyFreq: 1260, woodGain: 0.06, bodyDur: 0.019 });
        return true;

      case 'dice_crit':
        // 大成功（01–05）：温润暖金四音竖琴和弦（降八度去刺耳高频，耳机顺耳）
        [440, 554.37, 659.25, 880].forEach(function (f, i) {
          播音调({ type: 'triangle', delay: i * 0.075, dur: 0.42, attack: 0.018, freq: f, filterFreq: 1550, gain: 0.088 - i * 0.006 });
          播音调({ type: 'sine', delay: i * 0.075, dur: 0.48, attack: 0.022, freq: f * 1.5, filterFreq: 1650, gain: 0.022 });
        });
        return true;

      case 'dice_fumble':
        // 大失败（96–00）：克制清晰的木管下行双音（带中频清晰度，不沉闷不刺耳）
        播音调({ type: 'triangle', delay: 0, dur: 0.24, attack: 0.014, freq: 261.6, freqEnd: 233.1, filterFreq: 860, gain: 0.115 });
        播音调({ type: 'triangle', delay: 0.18, dur: 0.36, attack: 0.014, freq: 196, freqEnd: 164.8, filterFreq: 720, gain: 0.125 });
        return true;

      case 'dice_pool':
        // 重摇暗骰池（0.84s 放慢节奏、提亮响度）：两波从容摇骰盅 + 末拍扣桌
        [
          // 第一摇
          { d: 0.000, k: 0.70, cf: 3300, bf: 1480 },
          { d: 0.036, k: 0.90, cf: 3750, bf: 1680 },
          { d: 0.072, k: 1.05, cf: 3100, bf: 1360 },
          { d: 0.112, k: 0.96, cf: 3920, bf: 1750 },
          { d: 0.156, k: 0.78, cf: 3420, bf: 1520 },
          { d: 0.205, k: 0.60, cf: 2980, bf: 1320 },
          // 换手微停后第二摇
          { d: 0.360, k: 0.80, cf: 3500, bf: 1560 },
          { d: 0.398, k: 1.08, cf: 3880, bf: 1720 },
          { d: 0.438, k: 1.12, cf: 3180, bf: 1400 },
          { d: 0.482, k: 0.98, cf: 3650, bf: 1620 },
          { d: 0.528, k: 0.80, cf: 3260, bf: 1440 },
          { d: 0.580, k: 0.58, cf: 2920, bf: 1280 },
          // 轻扣落盅
          { d: 0.705, k: 0.95, cf: 2680, bf: 1120, wg: 0.17 },
          { d: 0.778, k: 0.54, cf: 3250, bf: 1420, wg: 0.06 },
        ].forEach(function (st) {
          播硬质敲击({
            delay: st.d, gain: st.k,
            clickFreq: st.cf, clickDur: 0.010,
            bodyFreq: st.bf, bodyDur: 0.019,
            woodGain: st.wg || 0.032,
          });
        });
        return true;

      case 'cook_canon':
        // 灶台命中原作菜（0.64s）：温润铸铁锅盖轻叩 + 柔和有锅气的热油滋啦（响度与其他 SFX 统一）
        播音调({ type: 'sine', delay: 0, dur: 0.24, attack: 0.008, freq: 523.25, freqEnd: 510, filterFreq: 1500, gain: 0.115 });
        播音调({ type: 'triangle', delay: 0, dur: 0.18, attack: 0.008, freq: 783.99, filterFreq: 1450, gain: 0.055 });
        播噪声脉冲({ noise: 'pink', delay: 0.09, dur: 0.48, attack: 0.08, filterType: 'bandpass', filterFreq: 1950, filterQ: 1.3, gain: 0.145 });
        播噪声脉冲({ noise: 'white', delay: 0.14, dur: 0.36, attack: 0.07, filterType: 'bandpass', filterFreq: 2450, filterQ: 1.8, gain: 0.065 });
        return true;

      case 'cook_orig':
        // 灶台原创菜（0.34s）：柔和木勺轻敲锅沿两声（响度统一）
        播音调({ type: 'triangle', delay: 0, dur: 0.14, attack: 0.01, freq: 392, freqEnd: 350, filterFreq: 1150, gain: 0.11 });
        播音调({ type: 'triangle', delay: 0.125, dur: 0.19, attack: 0.01, freq: 466.16, freqEnd: 430, filterFreq: 1250, gain: 0.105 });
        return true;

      case 'camp':
        // 扎营（1.24s 从容不急促）：轻缓两次打火石擦碰 → 柔和火绒升腾 → 惬意小火星收尾
        播噪声脉冲({ noise: 'white', delay: 0.00, dur: 0.07, attack: 0.012, filterType: 'bandpass', filterFreq: 2150, filterQ: 2.0, gain: 0.085 });
        播噪声脉冲({ noise: 'white', delay: 0.27, dur: 0.08, attack: 0.012, filterType: 'bandpass', filterFreq: 2350, filterQ: 2.0, gain: 0.095 });
        播噪声脉冲({ noise: 'pink', delay: 0.42, dur: 0.72, attack: 0.18, filterType: 'lowpass', filterFreq: 480, filterQ: 0.75, gain: 0.115 });
        播噪声脉冲({ noise: 'brown', delay: 0.45, dur: 0.68, attack: 0.20, filterType: 'lowpass', filterFreq: 220, filterQ: 0.7, gain: 0.10 });
        播硬质敲击({ delay: 0.78, gain: 0.32, clickFreq: 2900, clickDur: 0.008, bodyFreq: 1650, bodyDur: 0.012 });
        播硬质敲击({ delay: 0.96, gain: 0.26, clickFreq: 3300, clickDur: 0.007, bodyFreq: 1900, bodyDur: 0.010 });
        播硬质敲击({ delay: 1.12, gain: 0.20, clickFreq: 2700, clickDur: 0.007, bodyFreq: 1550, bodyDur: 0.010 });
        return true;

      case 'travel':
        // 地图「前往」（0.96s）：去掉车轮滚动，只留石板路上两两成组渐远的清脆马蹄声
        [
          { d: 0.00, k: 1.00, cf: 2250, bf: 960, wg: 0.17 },
          { d: 0.14, k: 0.84, cf: 2520, bf: 1120, wg: 0.13 },
          { d: 0.34, k: 0.74, cf: 2180, bf: 920, wg: 0.12 },
          { d: 0.48, k: 0.58, cf: 2440, bf: 1060, wg: 0.09 },
          { d: 0.68, k: 0.42, cf: 2120, bf: 880, wg: 0.06 },
          { d: 0.82, k: 0.26, cf: 2350, bf: 980, wg: 0.035 },
        ].forEach(function (st) {
          播硬质敲击({ delay: st.d, gain: st.k, clickFreq: st.cf, clickDur: 0.010, bodyFreq: st.bf, bodyDur: 0.022, woodGain: st.wg, woodFreq: 340 });
        });
        return true;

      case 'card_open':
        // 点开图鉴 CG / 场景全图灯箱：轻柔展开插画纸页沙沙声（提亮增益追平其他交互音）
        播噪声脉冲({ noise: 'pink', delay: 0.00, dur: 0.22, attack: 0.05, filterType: 'bandpass', filterFreq: 1380, filterQ: 1.4, gain: 0.21 });
        播噪声脉冲({ noise: 'white', delay: 0.055, dur: 0.15, attack: 0.035, filterType: 'bandpass', filterFreq: 2200, filterQ: 1.8, gain: 0.095 });
        return true;

      case 'recipe_pick':
        // 料理页点「原作菜推荐 → 选用」：轻快纸签落定 + 柔和木点（响度统一）
        播噪声脉冲({ noise: 'pink', delay: 0.00, dur: 0.085, attack: 0.014, filterType: 'bandpass', filterFreq: 1650, filterQ: 1.9, gain: 0.145 });
        播音调({ type: 'triangle', delay: 0.012, dur: 0.115, attack: 0.008, freq: 523.25, freqEnd: 587.33, filterFreq: 1350, gain: 0.105 });
        return true;

      case 'cue_recipe_canon':
        // 回合结算新解锁原作菜：温润马林巴式开锅四音短旋律（降亮度不刺耳）
        [349.23, 440, 523.25, 659.25].forEach(function (f, i) {
          播音调({ type: 'triangle', delay: i * 0.095, dur: 0.40, attack: 0.018, freq: f, filterFreq: 1450, gain: 0.092 });
          播音调({ type: 'sine', delay: i * 0.095, dur: 0.46, attack: 0.024, freq: f * 1.5, filterFreq: 1550, gain: 0.02 });
        });
        return true;

      case 'cue_recipe_orig':
        // 回合结算新解锁原创菜：温和两音提示（响度与原作菜齐平）
        播音调({ type: 'triangle', delay: 0, dur: 0.28, attack: 0.018, freq: 392, filterFreq: 1350, gain: 0.092 });
        播音调({ type: 'triangle', delay: 0.13, dur: 0.36, attack: 0.018, freq: 523.25, filterFreq: 1450, gain: 0.092 });
        return true;

      case 'cue_warn':
        // 低饱食 / 新增异常（0.52s）：清晰克制的中低音木质下行提醒（不再闷成低音炮）
        播音调({ type: 'triangle', delay: 0, dur: 0.24, attack: 0.015, freq: 329.63, freqEnd: 311.13, filterFreq: 980, gain: 0.092 });
        播音调({ type: 'triangle', delay: 0.22, dur: 0.30, attack: 0.015, freq: 246.94, freqEnd: 220, filterFreq: 860, gain: 0.095 });
        return true;

      default:
        return false;
    }
  }

  /* ---------------- 程序化环境底噪（6 种地貌） ---------------- */

  function 停止当前底噪(立即) {
    if (!当前环境层) return;
    const old = 当前环境层;
    当前环境层 = null;
    try { old.stop(!!立即); } catch (e) { /* 忽略 */ }
  }

  function 启动底噪层(key, gainScale) {
    const c = 确保上下文(true);
    if (!c || !ambGain || !有效播放层.has(key)) return;

    const layerGain = c.createGain();
    const scale = 夹(gainScale === undefined ? 1 : gainScale, 0.2, 1.2);
    const now = c.currentTime;
    try { layerGain.gain.setValueAtTime(0.0001, now); } catch (e) { layerGain.gain.value = 0.0001; }
    安全连线(layerGain, ambGain);
    线性渐变(layerGain.gain, scale, now, 0.48);

    const sources = [];
    const nodes = [layerGain];
    const timers = [];
    let 已停 = false;

    function 挂循环噪声(noiseType, filterType, freq, q, gainVal, lfoHz, lfoDepth) {
      const buf = 取噪声(noiseType);
      if (!buf) return null;
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const flt = c.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.value = freq;
      if (q) flt.Q.value = q;
      const g = c.createGain();
      g.gain.value = gainVal;
      安全连线(src, flt);
      安全连线(flt, g);
      安全连线(g, layerGain);
      sources.push(src);
      nodes.push(flt, g);
      if (lfoHz && lfoDepth) {
        const lfo = c.createOscillator();
        const lfoG = c.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = lfoHz;
        lfoG.gain.value = lfoDepth;
        安全连线(lfo, lfoG);
        安全连线(lfoG, flt.frequency);
        sources.push(lfo);
        nodes.push(lfoG);
        try { lfo.start(now); } catch (e) { /* 忽略 */ }
      }
      try { src.start(now); } catch (e) { /* 忽略 */ }
      return { src, flt, g };
    }

    function 排程粒子(最小ms, 最大ms, fn) {
      function 下一拍() {
        if (已停 || 已销毁) return;
        const span = Math.max(0, 最大ms - 最小ms);
        const wait = 最小ms + (span > 0 ? Math.random() * span : 0);
        const tid = 设时(function () {
          const idx = timers.indexOf(tid);
          if (idx >= 0) timers.splice(idx, 1);
          if (已停 || 已销毁 || 暂停于后台 || !活跃) return;
          try { fn(); } catch (e) { /* 忽略 */ }
          下一拍();
        }, wait);
        timers.push(tid);
      }
      下一拍();
    }

    function 自然水滴(强, 带回声) {
      // 清亮不闷的自然水滴：1.6–2.4kHz 清脆湿润水花瞬态 + 极轻极短气泡余点（零电子滑音）
      if (!ctx || 已停) return;
      const buf = 取噪声('white');
      if (!buf) return;
      const base = 1650 + Math.random() * 750;
      const t0 = ctx.currentTime;
      const echoes = 带回声 ? [[0, 1.0], [0.22, 0.34], [0.46, 0.14]] : [[0, 1.0]];
      echoes.forEach(function (echo) {
        const t = t0 + echo[0];
        const amp = (强 || 0.11) * echo[1];
        const s = ctx.createBufferSource();
        s.buffer = buf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.value = base;
        flt.Q.value = 6.5;
        const g = ctx.createGain();
        try {
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(amp * 1.25, t + 0.0022);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
        } catch (e) { /* 忽略 */ }
        安全连线(s, flt);
        安全连线(flt, g);
        安全连线(g, layerGain);
        s.onended = function () { 安全断线(s); 安全断线(flt); 安全断线(g); };
        try { s.start(t, Math.random() * 0.8, 0.028); } catch (e) { 安全断线(s); 安全断线(flt); 安全断线(g); }

        // 极短清脆水面共振点（固定音高微上扬 1.04 倍，仅 18ms，彻底不闷不电子）
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = 'sine';
        try {
          osc.frequency.setValueAtTime(base * 0.82, t + 0.002);
          osc.frequency.exponentialRampToValueAtTime(base * 0.85, t + 0.018);
          og.gain.setValueAtTime(0.0001, t + 0.002);
          og.gain.linearRampToValueAtTime(amp * 0.36, t + 0.005);
          og.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
        } catch (e) { /* 忽略 */ }
        安全连线(osc, og);
        安全连线(og, layerGain);
        osc.onended = function () { 安全断线(osc); 安全断线(og); };
        try { osc.start(t + 0.002); osc.stop(t + 0.032); } catch (e) { 安全断线(osc); 安全断线(og); }
      });
    }

    function 湖面暗涌() {
      // 极稀疏的深水低沉暗涌（纯 135Hz 以下极柔和低频，绝无“沙地拖动物体”的中高频摩擦声）
      if (!ctx || 已停) return;
      const buf = 取噪声('brown');
      if (!buf) return;
      const t0 = ctx.currentTime;
      const dur = 1.6 + Math.random() * 0.8;
      const s = ctx.createBufferSource();
      s.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = 135;
      flt.Q.value = 0.7;
      const g = ctx.createGain();
      try {
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.045, t0 + dur * 0.45);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      } catch (e) { /* 忽略 */ }
      安全连线(s, flt);
      安全连线(flt, g);
      安全连线(g, layerGain);
      s.onended = function () { 安全断线(s); 安全断线(flt); 安全断线(g); };
      try { s.start(t0, Math.random() * 0.8, dur + 0.05); } catch (e) { 安全断线(s); 安全断线(flt); 安全断线(g); }
    }

    let 钟摆奇偶 = 0;
    function 机械钟摆() {
      // 第7层古代矮人都市：沉稳（1.15s 单拍）老式大型座钟机械擒纵（清脆金属齿 + 厚重机箱底盘，不薄不塑料）
      if (!ctx || 已停) return;
      const wBuf = 取噪声('white');
      const bBuf = 取噪声('brown');
      if (!wBuf) return;
      const 是滴 = (钟摆奇偶 % 2) === 0;
      钟摆奇偶 += 1;
      const t = ctx.currentTime;

      // 1. 中高频精钢擒纵齿（3.4–4.2kHz，取清脆与厚实中点）
      const s1 = ctx.createBufferSource();
      s1.buffer = wBuf;
      const bp1 = ctx.createBiquadFilter();
      bp1.type = 'bandpass';
      bp1.frequency.value = 是滴 ? 4150 : 3420;
      bp1.Q.value = 5.0;
      const g1 = ctx.createGain();
      try {
        g1.gain.setValueAtTime(0.0001, t);
        g1.gain.linearRampToValueAtTime(0.17, t + 0.001);
        g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.011);
      } catch (e) { /* 忽略 */ }
      安全连线(s1, bp1);
      安全连线(bp1, g1);
      安全连线(g1, layerGain);
      s1.onended = function () { 安全断线(s1); 安全断线(bp1); 安全断线(g1); };
      try { s1.start(t, Math.random() * 0.8, 0.016); } catch (e) { 安全断线(s1); 安全断线(bp1); 安全断线(g1); }

      // 2. 极短实心金属泛音微点（2.6–3.2kHz）
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 是滴 ? 3180 : 2620;
      try {
        og.gain.setValueAtTime(0.0001, t);
        og.gain.linearRampToValueAtTime(0.026, t + 0.0012);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
      } catch (e) { /* 忽略 */ }
      安全连线(osc, og);
      安全连线(og, layerGain);
      osc.onended = function () { 安全断线(osc); 安全断线(og); };
      try { osc.start(t); osc.stop(t + 0.024); } catch (e) { 安全断线(osc); 安全断线(og); }

      // 3. 轻量实心机箱托底（收轻 60% 并缩至 20ms，只托实体感不闷厚）
      if (bBuf) {
        const s2 = ctx.createBufferSource();
        s2.buffer = bBuf;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 是滴 ? 580 : 480;
        const g2 = ctx.createGain();
        try {
          g2.gain.setValueAtTime(0.0001, t);
          g2.gain.linearRampToValueAtTime(0.068, t + 0.002);
          g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.020);
        } catch (e) { /* 忽略 */ }
        安全连线(s2, lp);
        安全连线(lp, g2);
        安全连线(g2, layerGain);
        s2.onended = function () { 安全断线(s2); 安全断线(lp); 安全断线(g2); };
        try { s2.start(t, Math.random() * 0.8, 0.045); } catch (e) { 安全断线(s2); 安全断线(lp); 安全断线(g2); }
      }
    }

    function 远方鸟鸣() {
      // 第8层希斯路之家：反常晴朗春日里的稀疏遥远鸟啼（柔化在 1.6–2.3kHz 不刺耳）
      if (!ctx || 已停) return;
      const t0 = ctx.currentTime;
      const notes = Math.random() > 0.45
        ? [[0, 1760, 1980, 0.085], [0.13, 1980, 1680, 0.11]]
        : [[0, 1620, 1860, 0.07], [0.10, 1860, 2090, 0.075], [0.22, 1760, 1560, 0.10]];
      notes.forEach(function (nt) {
        const t = t0 + nt[0];
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        try {
          osc.frequency.setValueAtTime(nt[1], t);
          osc.frequency.exponentialRampToValueAtTime(nt[2], t + nt[3]);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.068, t + 0.018);
          g.gain.exponentialRampToValueAtTime(0.0001, t + nt[3]);
        } catch (e) { /* 忽略 */ }
        安全连线(osc, g);
        安全连线(g, layerGain);
        osc.onended = function () { 安全断线(osc); 安全断线(g); };
        try { osc.start(t); osc.stop(t + nt[3] + 0.015); } catch (e) { 安全断线(osc); 安全断线(g); }
      });
    }

    function 挂阵风或波浪(noiseType, filterType, baseFreq, q, minGain, maxGain, lfoHz, freqSwing) {
      const buf = 取噪声(noiseType);
      if (!buf) return;
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const flt = c.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.value = baseFreq;
      if (q) flt.Q.value = q;
      const g = c.createGain();
      const mid = (minGain + maxGain) * 0.5;
      const amp = Math.max(0.001, (maxGain - minGain) * 0.5);
      g.gain.value = mid;
      安全连线(src, flt);
      安全连线(flt, g);
      安全连线(g, layerGain);
      sources.push(src);
      nodes.push(flt, g);
      const lfo = c.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = lfoHz;
      const lfoG = c.createGain();
      lfoG.gain.value = amp;
      安全连线(lfo, lfoG);
      安全连线(lfoG, g.gain);
      sources.push(lfo);
      nodes.push(lfoG);
      if (freqSwing) {
        const fG = c.createGain();
        fG.gain.value = freqSwing;
        安全连线(lfo, fG);
        安全连线(fG, flt.frequency);
        nodes.push(fG);
      }
      try { lfo.start(now); src.start(now); } catch (e) { /* 忽略 */ }
    }

    function 火星噼啪(干柴裂) {
      // 纯无音高瞬态噼啪簇（彻底删掉三角波下扫，杜绝任何“鼓点感”）
      if (!ctx || 已停) return;
      const buf = 取噪声('white');
      if (!buf) return;
      const t0 = ctx.currentTime;
      const grains = 干柴裂
        ? [[0, 1.0, 2100, 0.012], [0.014, 0.72, 3200, 0.009], [0.031, 0.45, 2500, 0.008]]
        : [[0, 0.65, 2900 + Math.random() * 1600, 0.008]];
      grains.forEach(function (gr) {
        const t = t0 + gr[0];
        const dur = gr[3] + Math.random() * 0.005;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.value = gr[2] + (Math.random() - 0.5) * 400;
        flt.Q.value = 干柴裂 ? 2.4 : 3.6;
        const g = ctx.createGain();
        const pk = (0.082 + Math.random() * 0.062) * gr[1];
        try {
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(pk, t + 0.0018);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        } catch (e) { /* 忽略 */ }
        安全连线(src, flt);
        安全连线(flt, g);
        安全连线(g, layerGain);
        src.onended = function () { 安全断线(src); 安全断线(flt); 安全断线(g); };
        try { src.start(t, Math.random() * 0.8, dur + 0.008); } catch (e) { 安全断线(src); 安全断线(flt); 安全断线(g); }
      });
    }

    function 檐角雨点(大颗) {
      // 柔和雨滴落在石板/树叶/屋檐上的纯水花小点（不用滑音振荡器）
      if (!ctx || 已停) return;
      const buf = 取噪声('pink');
      if (!buf) return;
      const t = ctx.currentTime;
      const dur = 大颗 ? (0.022 + Math.random() * 0.014) : (0.012 + Math.random() * 0.014);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = 大颗 ? (820 + Math.random() * 480) : (1250 + Math.random() * 1050);
      flt.Q.value = 大颗 ? 3.2 : 2.2;
      const g = ctx.createGain();
      const pk = 大颗 ? (0.082 + Math.random() * 0.042) : (0.046 + Math.random() * 0.042);
      try {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(pk, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      } catch (e) { /* 忽略 */ }
      安全连线(src, flt);
      安全连线(flt, g);
      安全连线(g, layerGain);
      src.onended = function () { 安全断线(src); 安全断线(flt); 安全断线(g); };
      try { src.start(t, Math.random() * 1.4, dur + 0.008); } catch (e) { 安全断线(src); 安全断线(flt); 安全断线(g); }
    }

    if (key === 'campfire') {
      // 营火微响（营地）：彻底砍掉大风底，炭火暖底温和托底 + 清晰火星噼啪与干柴连珠微爆
      挂循环噪声('brown', 'lowpass', 100, 0.7, 0.036, 0.24, 14);
      timers.push(设时(function () { if (!已停 && !已销毁) 火星噼啪(false); }, 180));
      timers.push(设时(function () { if (!已停 && !已销毁) 火星噼啪(true); }, 680));
      排程粒子(240, 820, function () { 火星噼啪(false); });
      排程粒子(1800, 4100, function () { 火星噼啪(true); });
    } else if (key === 'breeze') {
      // 林风叶响（第2层尖塔之森 / 地面晴阴）：双层互质慢周期连续高频轻纱平滑呼吸（拉齐底噪响度）
      挂阵风或波浪('pink', 'bandpass', 2450, 1.35, 0.005, 0.046, 0.073, 420);
      挂阵风或波浪('pink', 'bandpass', 3600, 1.55, 0.003, 0.032, 0.113, 480);
    } else if (key === 'rain') {
      // 轻雨落檐（地面雨/雷天）：柔和细雨底幕 + 点状屋檐大小雨珠（拉齐底噪响度）
      挂循环噪声('pink', 'bandpass', 1250, 0.65, 0.046, 0.11, 130);
      挂循环噪声('pink', 'lowpass', 320, 0.7, 0.026, 0.07, 40);
      排程粒子(150, 480, function () { 檐角雨点(false); });
      排程粒子(1400, 3200, function () { 檐角雨点(true); });
    } else if (key === 'water') {
      // 湖水滴答（第4层湖）：极静谧地下湖洞窟 + 清亮带回声的自然滴水 + 稀疏深水低暗涌
      挂循环噪声('brown', 'lowpass', 115, 0.6, 0.018, 0.06, 12);
      timers.push(设时(function () { if (!已停 && !已销毁) 自然水滴(0.125, true); }, 260));
      排程粒子(1250, 2900, function () { 自然水滴(0.105 + Math.random() * 0.04, true); });
      排程粒子(5800, 10500, 湖面暗涌);
    } else if (key === 'blizzard') {
      // 冰道寒风（第6层暴风雪地下水道）：收轻防切层震耳，与其他底噪保持同一舒适档位
      挂阵风或波浪('pink', 'bandpass', 480, 1.8, 0.018, 0.078, 0.16, 220);
      挂阵风或波浪('brown', 'lowpass', 240, 0.8, 0.022, 0.072, 0.09, 80);
    } else if (key === 'clockwork') {
      // 古代机械（第7层古代矮人都市）：温暖极轻空气底 + 缓慢沉稳（1.15s 单拍）冷钢钟表走时
      挂循环噪声('brown', 'lowpass', 92, 0.65, 0.024, 0.05, 10);
      timers.push(设时(function () { if (!已停 && !已销毁) 机械钟摆(); }, 250));
      排程粒子(1150, 1150, 机械钟摆);
    } else if (key === 'garden') {
      // 静园鸟鸣（第8层希斯路之家）：轻柔空气底 + 清晰遥远的鸟啼
      挂阵风或波浪('pink', 'bandpass', 680, 1.5, 0.003, 0.022, 0.10, 110);
      timers.push(设时(function () { if (!已停 && !已销毁) 远方鸟鸣(); }, 480));
      排程粒子(2600, 5600, 远方鸟鸣);
    } else if (key === 'hush') {
      // 静谧空廊（第1/3/5层 & 黄金之乡风停结界村）：温和可感知的极轻干燥空气静谧感
      挂循环噪声('brown', 'lowpass', 145, 0.65, 0.055, 0.05, 18);
    }

    const stop = function (立即) {
      if (已停) return;
      已停 = true;
      timers.forEach(function (id) { try { 清时(id); } catch (e) { /* 忽略 */ } });
      timers.length = 0;
      const 拆 = function () {
        sources.forEach(安全停源);
        nodes.forEach(安全断线);
      };
      if (立即 || !ctx) {
        拆();
        return;
      }
      线性渐变(layerGain.gain, 0.0001, ctx.currentTime, 0.32);
      设时(拆, 360);
    };

    当前环境层 = { key: key, scale: scale, gainNode: layerGain, stop: stop };
  }

  function 同步环境底噪(立即停止) {
    if (已销毁) return;
    if (!cfg.enabled || !活跃 || 暂停于后台 || cfg.ambientMode === 'off') {
      期望层信息 = cfg.ambientMode === 'auto'
        ? 推理自动底噪(最近世界)
        : { key: cfg.ambientMode, label: 取底噪中文名(cfg.ambientMode), gainScale: 1 };
      停止当前底噪(!!立即停止);
      return;
    }

    const 目标 = cfg.ambientMode === 'auto'
      ? 推理自动底噪(最近世界)
      : { key: cfg.ambientMode, label: 取底噪中文名(cfg.ambientMode), gainScale: 1 };
    期望层信息 = 目标;

    if (!有效播放层.has(目标.key)) {
      停止当前底噪(!!立即停止);
      return;
    }
    if (当前环境层 && 当前环境层.key === 目标.key) {
      if (当前环境层.scale !== 目标.gainScale && ctx && 当前环境层.gainNode) {
        当前环境层.scale = 目标.gainScale;
        线性渐变(当前环境层.gainNode.gain, 目标.gainScale, ctx.currentTime, 0.35);
      }
      return;
    }
    停止当前底噪(false);
    启动底噪层(目标.key, 目标.gainScale);
  }

  function 更新音量增益() {
    if (!ctx) return;
    const now = ctx.currentTime;
    if (sfxGain) 线性渐变(sfxGain.gain, cfg.sfxVol, now, 0.06);
    if (ambGain) 线性渐变(ambGain.gain, cfg.ambientVol, now, 0.12);
  }

  function 更新配置(补丁, 广播) {
    cfg = 规整配置(Object.assign({}, cfg, 补丁 || {}));
    存音频配置(w, cfg);
    if (cfg.enabled) {
      确保上下文(true);
      绑事件();
    }
    更新音量增益();
    同步环境底噪(!cfg.enabled);
    if (广播 !== false) {
      try { w.dispatchEvent(new (w.Event || Event)('mz-audio-change')); } catch (e) { /* 忽略 */ }
    }
    return Object.assign({}, cfg);
  }

  function 更新场景(状态) {
    const s = 状态 || 交互.读();
    if (s && s.世界) 最近世界 = s.世界;
    if (cfg.ambientMode === 'auto') 同步环境底噪(false);
  }

  /* ---------------- 回合结算增量提示 ---------------- */

  function 提取状态快照(s) {
    if (!s || !s.就绪) return null;
    const 图 = (s.料理 && s.料理.图鉴) || {};
    const 异 = (s.玩家 && s.玩家.状态 && s.玩家.状态.异常) || {};
    return {
      原作: new Set(Object.keys(图.原作 || {})),
      原创: new Set(Object.keys(图.原创 || {})),
      饱食: Number(s.饱食度 || 0),
      异常: new Set(Object.keys(异)),
    };
  }

  function 查末楼判定结果() {
    try {
      if (!doc || typeof doc.querySelectorAll !== 'function') return null;
      const list = doc.querySelectorAll('#chat .mes');
      if (!list || !list.length) return null;
      const last = list[list.length - 1];
      if (!last || (typeof last.getAttribute === 'function' && last.getAttribute('is_user') === 'true')) return null;
      const id = (typeof last.getAttribute === 'function' && last.getAttribute('mesid')) || String(list.length - 1);
      if (id === 上次播报楼ID) return null;
      const nodes = typeof last.querySelectorAll === 'function' ? last.querySelectorAll('.mz-d, .custom-mz-d') : [];
      if (!nodes || !nodes.length) return null;
      let hit = null;
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i] && typeof nodes[i].getAttribute === 'function' ? nodes[i].getAttribute('data-r') : '';
        if (r === '大成功') { hit = 'dice_crit'; break; }
        if (r === '大失败') hit = 'dice_fumble';
      }
      if (hit) 上次播报楼ID = id;
      return hit;
    } catch (e) { return null; }
  }

  function 处理回合结算(状态, 含楼层判定) {
    if (已销毁) return null;
    const s = 状态 || 交互.读();
    if (s && s.世界) {
      最近世界 = s.世界;
      if (cfg.ambientMode === 'auto') 同步环境底噪(false);
    }
    const 新 = 提取状态快照(s);
    if (!新) return null;
    if (!结算基线) {
      结算基线 = 新;
      return null;
    }
    const 旧 = 结算基线;
    结算基线 = 新;

    let 新增原作 = false;
    新.原作.forEach(function (k) { if (!旧.原作.has(k)) 新增原作 = true; });
    if (新增原作) {
      播放音效('cue_recipe_canon');
      return 'cue_recipe_canon';
    }

    let 新增原创 = false;
    新.原创.forEach(function (k) { if (!旧.原创.has(k)) 新增原创 = true; });
    if (新增原创) {
      播放音效('cue_recipe_orig');
      return 'cue_recipe_orig';
    }

    if (含楼层判定) {
      const 判 = 查末楼判定结果();
      if (判) {
        播放音效(判);
        return 判;
      }
    }

    let 新增异常 = false;
    新.异常.forEach(function (k) { if (!旧.异常.has(k)) 新增异常 = true; });
    const 跌破饱食 = 旧.饱食 >= 35 && 新.饱食 < 35;
    if (跌破饱食 || 新增异常) {
      播放音效('cue_warn');
      return 'cue_warn';
    }
    return null;
  }

  function 重置结算基线() {
    const s = 交互.读();
    if (s && s.世界) 最近世界 = s.世界;
    结算基线 = 提取状态快照(s);
    上次播报楼ID = null;
  }

  function 绑事件() {
    if (已销毁 || 事件已绑) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || (w && w.tavern_events);
    const hasMvu = typeof Mvu !== 'undefined' && Mvu && Mvu.events;
    if (typeof eventOn !== 'function' || (!ev && !hasMvu)) {
      if (事件重试次数 < 12) {
        事件重试次数 += 1;
        事件重试计时 = 设时(绑事件, 500);
      }
      return;
    }
    事件已绑 = true;
    重置结算基线();
    function 记(r) { if (r && typeof r.stop === 'function') 事件解绑.push(function () { r.stop(); }); }
    try {
      if (hasMvu && Mvu.events.VARIABLE_UPDATE_ENDED) {
        记(eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, function () { 处理回合结算(null, false); }));
      }
      if (hasMvu && Mvu.events.VARIABLE_INITIALIZED) {
        记(eventOn(Mvu.events.VARIABLE_INITIALIZED, function () { 重置结算基线(); if (cfg.ambientMode === 'auto') 同步环境底噪(false); }));
      }
      if (ev && ev.GENERATION_ENDED) {
        记(eventOn(ev.GENERATION_ENDED, function () { 处理回合结算(null, true); }));
      }
      if (ev && ev.CHAT_CHANGED) {
        记(eventOn(ev.CHAT_CHANGED, function () {
          重置结算基线();
          if (cfg.ambientMode === 'auto') 同步环境底噪(false);
        }));
      }
    } catch (e) { /* 忽略 */ }
  }

  const 可见性处理 = function () {
    if (已销毁) return;
    const hidden = !!(doc && doc.hidden);
    暂停于后台 = hidden;
    if (hidden) {
      停止当前底噪(true);
      if (ctx && typeof ctx.suspend === 'function') {
        try {
          const p = ctx.suspend();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (e) { /* 忽略 */ }
      }
    } else if (活跃 && cfg.enabled) {
      确保上下文(false);
      同步环境底噪(false);
    }
  };
  try { if (doc && typeof doc.addEventListener === 'function') doc.addEventListener('visibilitychange', 可见性处理); } catch (e) { /* 忽略 */ }

  function 设活跃(on) {
    if (已销毁) return;
    活跃 = !!on;
    if (!活跃) {
      停止当前底噪(true);
      if (ctx && typeof ctx.suspend === 'function') {
        try {
          const p = ctx.suspend();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (e) { /* 忽略 */ }
      }
    } else {
      更新场景(null);
      if (cfg.enabled && !暂停于后台) {
        确保上下文(false);
        同步环境底噪(false);
      }
    }
  }

  function 销毁() {
    if (已销毁) return;
    已销毁 = true;
    try { 清时(事件重试计时); 事件重试计时 = 0; } catch (e) { /* 忽略 */ }
    事件解绑.forEach(function (fn) { try { fn(); } catch (e) { /* 忽略 */ } });
    事件解绑 = [];
    try { if (doc && typeof doc.removeEventListener === 'function') doc.removeEventListener('visibilitychange', 可见性处理); } catch (e) { /* 忽略 */ }
    停止当前底噪(true);
    活跃SFX节点.forEach(function (fn) { try { fn(); } catch (e) { /* 忽略 */ } });
    活跃SFX节点.clear();
    if (ctx) {
      try {
        if (typeof ctx.close === 'function') {
          const p = ctx.close();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        }
      } catch (e) { /* 忽略 */ }
      ctx = null;
    }
    masterGain = null;
    sfxGain = null;
    ambGain = null;
    噪声库 = null;
    结算基线 = null;
    try { if (w && w.__DMK_AUDIO__ === api) delete w.__DMK_AUDIO__; } catch (e) { if (w) w.__DMK_AUDIO__ = undefined; }
  }

  const api = {
    读配置: function () { return Object.assign({}, cfg); },
    更新配置: 更新配置,
    播放音效: 播放音效,
    更新场景: 更新场景,
    处理回合结算: 处理回合结算,
    重置结算基线: 重置结算基线,
    设活跃: 设活跃,
    绑事件: 绑事件,
    取状态摘要: function () {
      const 目标 = cfg.ambientMode === 'auto'
        ? 推理自动底噪(最近世界)
        : { key: cfg.ambientMode, label: 取底噪中文名(cfg.ambientMode), gainScale: 1 };
      return {
        enabled: cfg.enabled,
        ambientMode: cfg.ambientMode,
        activeAmbient: 当前环境层 ? 当前环境层.key : 'off',
        resolvedLabel: 目标.label,
        reducedMotion: 偏好减弱动效(w),
        pausedHidden: 暂停于后台,
        active: 活跃,
        hasContext: !!ctx,
        destroyed: 已销毁,
      };
    },
    销毁: 销毁,
  };

  try { if (w) w.__DMK_AUDIO__ = api; } catch (e) { /* 忽略 */ }
  if (cfg.enabled) 绑事件();
  return api;
}

export function 获取音频引擎(win) {
  const w = win || 交互.宿主窗();
  if (w && w.__DMK_AUDIO__ && !w.__DMK_AUDIO__.取状态摘要().destroyed) {
    return w.__DMK_AUDIO__;
  }
  return 创建音频引擎(w);
}

export function 播放音效(类型, 选项) {
  try {
    const w = 交互.宿主窗();
    const eng = w && w.__DMK_AUDIO__;
    if (eng && !eng.取状态摘要().destroyed) return eng.播放音效(类型, 选项);
    const cfg = 读音频配置(w);
    if (!cfg.enabled) return false;
    return 获取音频引擎(w).播放音效(类型, 选项);
  } catch (e) { return false; }
}

export function 更新音频场景(状态, win) {
  try {
    const w = win || 交互.宿主窗();
    const eng = w && w.__DMK_AUDIO__;
    if (eng && !eng.取状态摘要().destroyed) eng.更新场景(状态);
  } catch (e) { /* 忽略 */ }
}

export function 设为音频活跃(可见, win) {
  try {
    const w = win || 交互.宿主窗();
    const eng = w && w.__DMK_AUDIO__;
    if (eng && !eng.取状态摘要().destroyed) eng.设活跃(可见);
  } catch (e) { /* 忽略 */ }
}

export function 销毁音频(win) {
  try {
    const w = win || 交互.宿主窗();
    const eng = w && w.__DMK_AUDIO__;
    if (eng) eng.销毁();
  } catch (e) { /* 忽略 */ }
}

/* ============================================================
 * 共享音频控制块（原生设置页 / 沉浸设置页 / 沉浸音乐浮层共用）
 * ============================================================ */

export function 构建音频控制块({ doc, 元素, win, 提示 }) {
  const w = win || 交互.宿主窗();
  const d = doc || 交互.宿主文档();
  注入音频样式(d);
  const eng = 获取音频引擎(w);
  eng.更新场景(交互.读());

  const box = 元素('div', 'dmk-aud-box');

  // 1. 总开关
  const rMain = 元素('div', 'dmk-aud-row');
  const lMain = 元素('div', 'dmk-aud-lbl');
  lMain.appendChild(元素('b', null, '迷宫音频'));
  const subHint = 元素('small', null, '默认关闭，仅含关键动作音效与可选环境底噪');
  lMain.appendChild(subHint);
  const swMain = 元素('button', 'dmk-aud-sw');
  swMain.type = 'button';
  swMain.setAttribute('aria-label', '音频总开关');
  rMain.appendChild(lMain);
  rMain.appendChild(swMain);
  box.appendChild(rMain);

  // 2. 子区
  const sub = 元素('div', 'dmk-aud-sub');

  // 2a. 主动交互音效
  const rSfx = 元素('div', 'dmk-aud-row');
  const lSfx = 元素('div', 'dmk-aud-lbl');
  lSfx.appendChild(元素('b', null, '冒险交互音效'));
  lSfx.appendChild(元素('small', null, '掷骰 / 灶台 / 扎营 / 地图 / 图鉴与选菜'));
  const swSfx = 元素('button', 'dmk-aud-sw');
  swSfx.type = 'button';
  swSfx.setAttribute('aria-label', '冒险交互音效开关');
  rSfx.appendChild(lSfx);
  rSfx.appendChild(swSfx);
  sub.appendChild(rSfx);

  const vSfx = 元素('div', 'dmk-aud-vol');
  vSfx.appendChild(元素('span', null, '音效音量'));
  const rngSfx = 元素('input');
  rngSfx.type = 'range';
  rngSfx.min = '0';
  rngSfx.max = '100';
  rngSfx.step = '5';
  rngSfx.setAttribute('aria-label', '交互音效音量');
  const pctSfx = 元素('em', null, '65%');
  vSfx.appendChild(rngSfx);
  vSfx.appendChild(pctSfx);
  sub.appendChild(vSfx);

  // 2b. 回合结算提示
  const rCue = 元素('div', 'dmk-aud-row');
  const lCue = 元素('div', 'dmk-aud-lbl');
  lCue.appendChild(元素('b', null, '回合结算轻提示'));
  lCue.appendChild(元素('small', null, '解锁新菜谱 / 新楼大成功大失败 / 低饱食'));
  const swCue = 元素('button', 'dmk-aud-sw');
  swCue.type = 'button';
  swCue.setAttribute('aria-label', '回合结算轻提示开关');
  rCue.appendChild(lCue);
  rCue.appendChild(swCue);
  sub.appendChild(rCue);

  // 2c. 环境底噪选单
  const lAmb = 元素('div', 'dmk-aud-lbl');
  lAmb.appendChild(元素('b', null, '地下城环境底噪'));
  const ambStatus = 元素('small', 'dmk-aud-status', '当前：关闭');
  lAmb.appendChild(ambStatus);
  sub.appendChild(lAmb);

  const chips = 元素('div', 'dmk-aud-chips');
  const chipMap = Object.create(null);
  底噪档表.forEach(function (item) {
    const b = 元素('button', 'dmk-aud-chip', item.label);
    b.type = 'button';
    b.setAttribute('data-amb', item.id);
    b.addEventListener('click', function () {
      const cur = eng.读配置();
      const patch = { ambientMode: item.id };
      if (item.id !== 'off' && !cur.enabled) patch.enabled = true;
      eng.更新配置(patch);
      刷新();
    });
    chipMap[item.id] = b;
    chips.appendChild(b);
  });
  sub.appendChild(chips);

  const vAmb = 元素('div', 'dmk-aud-vol');
  vAmb.appendChild(元素('span', null, '底噪音量'));
  const rngAmb = 元素('input');
  rngAmb.type = 'range';
  rngAmb.min = '0';
  rngAmb.max = '100';
  rngAmb.step = '5';
  rngAmb.setAttribute('aria-label', '环境底噪音量');
  const pctAmb = 元素('em', null, '35%');
  vAmb.appendChild(rngAmb);
  vAmb.appendChild(pctAmb);
  sub.appendChild(vAmb);

  // 2d. 试听按钮
  const tests = 元素('div', 'dmk-aud-tests');
  [
    { label: '试听掷骰', id: 'dice_roll' },
    { label: '试听大成功', id: 'dice_crit' },
    { label: '试听灶台成菜', id: 'cue_recipe_canon' },
  ].forEach(function (t) {
    const b = 元素('button', 'dmk-aud-test', t.label);
    b.type = 'button';
    b.addEventListener('click', function () {
      const cur = eng.读配置();
      if (!cur.enabled) eng.更新配置({ enabled: true });
      eng.播放音效(t.id, { force: true, cooldown: 0 });
      刷新();
    });
    tests.appendChild(b);
  });
  sub.appendChild(tests);
  box.appendChild(sub);

  function 刷新() {
    const c = eng.读配置();
    const st = eng.取状态摘要();
    swMain.setAttribute('aria-pressed', String(!!c.enabled));
    swSfx.setAttribute('aria-pressed', String(!!c.sfx));
    swCue.setAttribute('aria-pressed', String(!!c.cue));
    sub.classList.toggle('is-off', !c.enabled);
    rngSfx.value = String(Math.round(c.sfxVol * 100));
    pctSfx.textContent = Math.round(c.sfxVol * 100) + '%';
    rngAmb.value = String(Math.round(c.ambientVol * 100));
    pctAmb.textContent = Math.round(c.ambientVol * 100) + '%';
    Object.keys(chipMap).forEach(function (id) {
      chipMap[id].setAttribute('aria-pressed', String(c.ambientMode === id));
    });
    if (!c.enabled) {
      ambStatus.textContent = st.reducedMotion
        ? '当前：已静音（已检测到系统减弱动效，可手动开启）'
        : '当前：已静音';
    } else if (c.ambientMode === 'off') {
      ambStatus.textContent = '当前：关闭底噪（仅开启交互与回合音效）';
    } else if (c.ambientMode === 'auto') {
      ambStatus.textContent = '当前：跟随场景 → ' + st.resolvedLabel;
    } else {
      ambStatus.textContent = '当前：手动锁定 → ' + 取底噪中文名(c.ambientMode);
    }
  }

  swMain.addEventListener('click', function () {
    const next = !eng.读配置().enabled;
    eng.更新配置({ enabled: next });
    刷新();
    if (typeof 提示 === 'function') 提示(next ? '已开启迷宫音频' : '已静音迷宫音频');
  });

  swSfx.addEventListener('click', function () {
    const cur = eng.读配置();
    eng.更新配置({ sfx: !cur.sfx });
    刷新();
  });

  swCue.addEventListener('click', function () {
    const cur = eng.读配置();
    eng.更新配置({ cue: !cur.cue });
    刷新();
  });

  rngSfx.addEventListener('input', function () {
    const val = 夹(Number(rngSfx.value) / 100, 0, 1);
    eng.更新配置({ sfxVol: val });
    pctSfx.textContent = Math.round(val * 100) + '%';
  });

  rngAmb.addEventListener('input', function () {
    const val = 夹(Number(rngAmb.value) / 100, 0, 1);
    eng.更新配置({ ambientVol: val });
    pctAmb.textContent = Math.round(val * 100) + '%';
  });

  const 同步事件 = function () { 刷新(); };
  try { if (w && typeof w.addEventListener === 'function') w.addEventListener('mz-audio-change', 同步事件); } catch (e) { /* 忽略 */ }
  刷新();

  return {
    node: box,
    刷新: 刷新,
    销毁: function () {
      try { if (w && typeof w.removeEventListener === 'function') w.removeEventListener('mz-audio-change', 同步事件); } catch (e) { /* 忽略 */ }
    },
  };
}
