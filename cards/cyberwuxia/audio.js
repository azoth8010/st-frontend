// ============================================================
// 赛博武侠 · 零依赖 WebAudio 轻交互音效（默认关闭，设置可开）
// ============================================================

import { 宿主窗 } from './adapter.js';

const LS_KEY = 'cwx:sfx';
let audioCtx = null;

export function 音效已开() {
  try { return (宿主窗().localStorage || localStorage).getItem(LS_KEY) === '1'; } catch (_) { return false; }
}

export function 设音效开关(on) {
  try { (宿主窗().localStorage || localStorage).setItem(LS_KEY, on ? '1' : '0'); } catch (_) {}
  if (on) 播放微音('toggle');
  return !!on;
}

export function 播放微音(kind = 'tap') {
  if (!音效已开()) return;
  try {
    const w = 宿主窗();
    const AC = w.AudioContext || w.webkitAudioContext || (typeof AudioContext !== 'undefined' ? AudioContext : null);
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = kind === 'open' ? 'triangle' : 'square';
    const f0 = kind === 'open' ? 280 : (kind === 'close' ? 210 : (kind === 'toggle' ? 520 : 410));
    const f1 = kind === 'open' ? 420 : (kind === 'close' ? 140 : f0 * 0.78);
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(80, f1), now + 0.045);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch (_) {}
}
