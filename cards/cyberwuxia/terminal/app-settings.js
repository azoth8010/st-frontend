// ============================================================
// 赛博武侠 · 江湖终端设置页
// 独立副 API / 复用主接口 / 离线降级；API Key 独立槽存储并强制脱敏
// ============================================================

import { 写终端配置, 读密钥, 写密钥, 脱敏密钥显示 } from './store.js';
import { 拉取模型列表, 测试连通 } from './ai-client.js';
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

export function 渲染设置页(ctx) {
  const { doc, mount, win, cfg, ui, toast, rerender, onConfigChange, onClearData } = ctx;
  const apiKey = 读密钥(win);

  mount.appendChild(渲染顶栏(doc, '设置', { onBack: () => { ui.app = 'home'; rerender(); } }));
  const sc = el(doc, 'div', 't-scroll');

  // 副 API 模式卡片
  const apiCard = el(doc, 'div', 't-card');
  apiCard.appendChild(el(doc, 'b', '', '副 API 模式'));
  const seg = el(doc, 'div', 't-seg');
  [
    ['offline', '离线降级'],
    ['custom', '独立 OpenAI 兼容'],
    ['host', '复用酒馆主接口'],
  ].forEach(([m, lbl]) => {
    seg.appendChild(按钮(doc, 't-chip' + (cfg.apiMode === m ? ' is-on' : ''), lbl, () => {
      onConfigChange(写终端配置(win, { apiMode: m }));
      rerender();
    }));
  });
  apiCard.appendChild(seg);

  if (cfg.apiMode === 'custom') {
    const urlF = el(doc, 'div', 't-field');
    urlF.appendChild(el(doc, 'label', '', '接口地址（例如 https://api.example.com/v1）'));
    const urlInp = el(doc, 'input', 't-input');
    urlInp.value = cfg.apiUrl || '';
    urlInp.placeholder = 'https://api.example.com/v1';
    urlInp.addEventListener('change', () => onConfigChange(写终端配置(win, { apiUrl: urlInp.value })));
    urlF.appendChild(urlInp);
    apiCard.appendChild(urlF);

    const keyF = el(doc, 'div', 't-field');
    keyF.appendChild(el(doc, 'label', '', `API Key（独立槽存储 · 当前：${脱敏密钥显示(apiKey)}）`));
    const keyRow = el(doc, 'div', 't-row');
    const keyInp = el(doc, 'input', 't-input');
    keyInp.style && (keyInp.style.flex = '1', keyInp.style.minWidth = '0');
    keyInp.type = ui.showKey ? 'text' : 'password';
    keyInp.placeholder = '输入新 Key 后点保存；留空不变';
    keyInp.value = ui.showKey ? apiKey : '';
    keyRow.appendChild(keyInp);
    keyRow.appendChild(按钮(doc, 't-btn is-mini', ui.showKey ? '隐藏' : '查看', () => {
      ui.showKey = !ui.showKey; rerender();
    }));
    keyRow.appendChild(按钮(doc, 't-btn is-mini is-lime', '保存 Key', () => {
      写密钥(win, keyInp.value);
      ui.showKey = false;
      toast(String(keyInp.value || '').trim() ? 'API Key 已存入独立槽（不进备份）' : '已清除 API Key');
      rerender();
    }));
    keyF.appendChild(keyRow);
    apiCard.appendChild(keyF);

    const modF = el(doc, 'div', 't-field');
    modF.appendChild(el(doc, 'label', '', '模型名'));
    const modRow = el(doc, 'div', 't-row');
    const modInp = el(doc, 'input', 't-input');
    modInp.style && (modInp.style.flex = '1', modInp.style.minWidth = '0');
    modInp.value = cfg.apiModel || '';
    modInp.placeholder = '如 gemini-2.5-flash';
    modInp.addEventListener('change', () => onConfigChange(写终端配置(win, { apiModel: modInp.value })));
    modRow.appendChild(modInp);
    modRow.appendChild(按钮(doc, 't-btn is-mini', '拉模型', async () => {
      const r = await 拉取模型列表(win, urlInp.value || cfg.apiUrl, 读密钥(win));
      if (!r.ok) { toast(r.error); return; }
      ui.models = r.models;
      toast(`已拉取 ${r.models.length} 个模型`);
      rerender();
    }));
    modRow.appendChild(按钮(doc, 't-btn is-mini', '清 Key', () => {
      写密钥(win, '');
      toast('已清空 API Key');
      rerender();
    }));
    modF.appendChild(modRow);
    if (Array.isArray(ui.models) && ui.models.length) {
      const sel = el(doc, 'select', 't-select');
      const ph = el(doc, 'option', '', '从列表选择模型…');
      ph.value = '';
      sel.appendChild(ph);
      ui.models.forEach((m) => {
        const op = el(doc, 'option', '', m);
        op.value = m;
        if (m === cfg.apiModel) op.selected = true;
        sel.appendChild(op);
      });
      sel.addEventListener('change', () => {
        if (!sel.value) return;
        onConfigChange(写终端配置(win, { apiModel: sel.value }));
        rerender();
      });
      modF.appendChild(sel);
    }
    apiCard.appendChild(modF);
  } else if (cfg.apiMode === 'host') {
    apiCard.appendChild(el(doc, 'span', 't-muted', '将复用酒馆当前主模型静默生成 JSON（会消耗主接口额度，不占用独立密钥）。'));
  } else {
    apiCard.appendChild(el(doc, 'span', 't-muted', '离线降级：零额外请求。仍可浏览本地快报、手动发帖、逛商店与使用底层覆写。'));
  }

  const testRow = el(doc, 'div', 't-row');
  testRow.appendChild(按钮(doc, 't-btn is-lime', '测试连通', async () => {
    const r = await 测试连通(win, cfg, 读密钥(win));
    if (r.ok) toast(`副 API 连通正常（${r.ms}ms）`);
    else toast(r.error || '当前不可达');
  }));
  testRow.appendChild(el(doc, 'span', 't-muted', cfg.apiMode === 'offline' ? '状态：离线降级' : '状态：按需发起'));
  apiCard.appendChild(testRow);
  sc.appendChild(apiCard);

  // 互通与结算开关
  const swCard = el(doc, 'div', 't-card');
  const makeSwitch = (title, desc, checked, onToggle) => {
    const row = el(doc, 'div', 't-row-sp');
    const left = el(doc, 'div');
    left.style && (left.style.flex = '1', left.style.minWidth = '160px');
    left.appendChild(el(doc, 'b', '', title));
    left.appendChild(el(doc, 'div', 't-muted', desc));
    const sw = el(doc, 'button', 't-switch' + (checked ? ' is-on' : ''));
    sw.type = 'button';
    sw.setAttribute('aria-pressed', String(Boolean(checked)));
    sw.addEventListener('click', onToggle);
    row.appendChild(left);
    row.appendChild(sw);
    swCard.appendChild(row);
  };
  makeSwitch('私信备忘附带主线', '默认关闭。开启后将近期几条私信摘要附加到主剧情上下文。', cfg.memoSync, () => {
    const next = 写终端配置(win, { memoSync: !cfg.memoSync });
    onConfigChange(next);
    toast(next.memoSync ? '已开启私信备忘附带主线' : '已关闭并清除备忘注入');
    rerender();
  });
  makeSwitch('商店自动扣款结算', '默认开启。关闭后商店下单仅记账，不直接扣减信用点。', cfg.shopAutoSettle, () => {
    const next = 写终端配置(win, { shopAutoSettle: !cfg.shopAutoSettle });
    onConfigChange(next);
    rerender();
  });
  sc.appendChild(swCard);

  // 隐私与清档
  const privCard = el(doc, 'div', 't-card');
  privCard.appendChild(el(doc, 'b', '', '数据与隐私边界'));
  privCard.appendChild(el(doc, 'span', 't-muted', '终端社交记录按存档独立分桶存储在本地，不污染主 MVU。API Key 存放在独立密钥槽，绝不会出现在导出的备份 JSON 中。'));
  privCard.appendChild(按钮(doc, 't-btn is-danger', '清空本档终端记录', () => {
    onClearData();
    toast('已清空当前存档的终端社交记录');
    rerender();
  }));
  sc.appendChild(privCard);

  mount.appendChild(sc);
}
