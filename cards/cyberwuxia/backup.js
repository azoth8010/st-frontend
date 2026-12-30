// ============================================================
// 赛博武侠 · 脱敏 JSON 备份导出与校验导入
// 只导出 stat_data 游戏存档字段，绝不包含 API Key / Token / 宿主秘钥
// ============================================================

import { 读原生变量, 读快照, 写入最新楼层存档 } from './adapter.js';

const 敏感键正则 = /(api[_-]?key|token|secret|password|cookie|authorization|credential)/i;

function 脱敏克隆(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(脱敏克隆);
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (敏感键正则.test(k)) continue;
    out[k] = 脱敏克隆(v);
  }
  return out;
}

export function 生成脱敏备份对象() {
  const raw = 读原生变量() || 读快照();
  return {
    schema: 'cyberwuxia/backup/v1',
    card: 'cyberwuxia',
    exportedAt: new Date().toISOString(),
    stat_data: 脱敏克隆(raw),
  };
}

export function 导出脱敏备份JSON() {
  return JSON.stringify(生成脱敏备份对象(), null, 2);
}

export function 校验并导入备份JSON(jsonText) {
  let parsed;
  try { parsed = JSON.parse(String(jsonText || '')); }
  catch (e) { return { ok: false, error: 'JSON 解析失败：' + (e?.message || e) }; }
  if (!parsed || typeof parsed !== 'object') return { ok: false, error: '备份内容必须是 JSON 对象' };
  const sd = parsed.stat_data && typeof parsed.stat_data === 'object' ? parsed.stat_data : null;
  if (!sd || (!sd.玩家 && !sd.世界)) return { ok: false, error: '缺少有效的 stat_data.玩家 或 stat_data.世界 字段' };
  const clean = 脱敏克隆(sd);
  const saved = 写入最新楼层存档(clean);
  if (!saved) return { ok: false, error: '当前环境不可写回楼层变量（请在真实酒馆对话内导入）' };
  return { ok: true, data: clean };
}
