// 赛博武侠 st-frontend v9 离线冒烟测试（零外部依赖）
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let pass = 0;
let fail = 0;

function test(name, fn) {
  try { fn(); pass += 1; console.log('  ✓ ' + name); }
  catch (e) { fail += 1; console.error('  ✗ ' + name + ' -> ' + (e?.message || e)); }
}

// 轻量 DOM 桩（严格校验标签名，拦截非法 createElement 调用）
function makeEl(tag = 'div') {
  if (!/^[a-z][a-z0-9-]*$/i.test(String(tag))) {
    throw new Error(`InvalidCharacterError: invalid tag name "${tag}"`);
  }
  const n = {
    tagName: String(tag).toUpperCase(), id: '', _cls: '', type: '', value: '', title: '', src: '', alt: '', loading: '',
    disabled: false, style: {}, children: [], parentNode: null, _attrs: {}, _h: {}, _text: '',
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); n._cls = Array.from(this._s).join(' '); },
      remove(c) { this._s.delete(c); n._cls = Array.from(this._s).join(' '); },
      contains(c) { return this._s.has(c); },
    },
    setAttribute(k, v) { this._attrs[k] = String(v); if (k === 'id') this.id = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return this._attrs[k]; },
    removeAttribute(k) { delete this._attrs[k]; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    insertBefore(c, ref) {
      c.parentNode = this;
      const idx = this.children.indexOf(ref);
      if (idx >= 0) this.children.splice(idx, 0, c);
      else this.children.push(c);
      return c;
    },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); return c; },
    addEventListener(t, fn) { (this._h[t] = this._h[t] || []).push(fn); },
    removeEventListener(t, fn) { if (this._h[t]) this._h[t] = this._h[t].filter((f) => f !== fn); },
    dispatchEvent(ev) { (this._h[ev?.type] || []).slice().forEach((fn) => fn(ev)); },
    click() { this.dispatchEvent({ type: 'click', target: this, stopPropagation() {}, preventDefault() {} }); },
    getBoundingClientRect() { return { left: 100, top: 100, width: 54, height: 54 }; },
    setPointerCapture() {}, focus() {},
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    querySelectorAll(sel) {
      const out = [];
      const walk = (x) => {
        for (const c of x.children || []) {
          if (sel.startsWith('#') && c.id === sel.slice(1)) out.push(c);
          else if (sel.startsWith('.') && String(c.className || '').split(/\s+/).includes(sel.slice(1))) out.push(c);
          else if (sel.startsWith('[') && sel.endsWith(']')) {
            const m = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
            if (m && (m[2] !== undefined ? c._attrs[m[1]] === m[2] : c._attrs[m[1]] !== undefined)) out.push(c);
          }
          walk(c);
        }
      };
      walk(this);
      return out;
    },
  };
  Object.defineProperty(n, 'className', {
    get() { return this._cls; },
    set(v) {
      this._cls = String(v || '');
      this.classList._s.clear();
      this._cls.split(/\s+/).filter(Boolean).forEach((c) => this.classList._s.add(c));
    },
  });
  Object.defineProperty(n, 'textContent', {
    get() { return this._text !== '' ? this._text : this.children.map((c) => c.textContent || '').join(''); },
    set(v) { this._text = String(v); if (v === '') this.children = []; },
  });
  Object.defineProperty(n, 'innerHTML', {
    get() { return this._html || ''; },
    set(v) { this._html = String(v); if (v === '') { this.children = []; this._text = ''; } },
  });
  return n;
}
function allText(n) {
  const arr = [];
  (function w(x) { if (x._text) arr.push(x._text); (x.children || []).forEach(w); })(n);
  return arr.join(' ');
}

const head = makeEl('head');
const body = makeEl('body');
const sendForm = makeEl('form');
sendForm.id = 'send_form';
const inputBox = makeEl('textarea');
inputBox.id = 'send_textarea';
sendForm.appendChild(inputBox);
body.appendChild(sendForm);

const doc = {
  head, body,
  createElement: makeEl,
  createElementNS: (_ns, t) => makeEl(t),
  createTextNode: (t) => ({ _text: String(t), textContent: String(t), children: [] }),
  getElementById: (id) => head.querySelector('#' + id) || body.querySelector('#' + id),
  querySelector: (sel) => {
    if (sel === '#send_form') return sendForm;
    if (sel === '#send_textarea') return inputBox;
    return body.querySelector(sel);
  },
  addEventListener: (t, fn) => { (doc._h = doc._h || {}); (doc._h[t] = doc._h[t] || []).push(fn); },
  removeEventListener: (t, fn) => { if (doc._h && doc._h[t]) doc._h[t] = doc._h[t].filter((f) => f !== fn); },
};

const lsStore = {};
const chatVars = {};
let injectedPrompts = [];
const stEvents = {};
const winListeners = {};
const ctxObj = {
  chatId: 'chat-a',
  chat: [{ is_user: true, mes: 'hi' }],
  characterId: 0,
  characters: [{ avatar: 'cyberwuxia.png', name: '赛博武侠' }, { avatar: 'other.png', name: '其他' }],
  groupId: null,
};
const win = {
  document: doc,
  innerWidth: 1280,
  innerHeight: 800,
  localStorage: {
    getItem: (k) => (k in lsStore ? lsStore[k] : null),
    setItem: (k, v) => { lsStore[k] = String(v); },
    removeItem: (k) => { delete lsStore[k]; },
  },
  addEventListener: (t, fn) => { (winListeners[t] = winListeners[t] || []).push(fn); },
  removeEventListener: (t, fn) => { if (winListeners[t]) winListeners[t] = winListeners[t].filter((f) => f !== fn); },
  dispatchEvent: (ev) => { (winListeners[ev?.type] || []).slice().forEach((fn) => fn(ev)); },
  SillyTavern: { getContext: () => ctxObj },
  tavern_events: {
    MESSAGE_SENT: 'message_sent',
    GENERATION_ENDED: 'generation_ended',
    CHAT_CHANGED: 'chat_changed',
    MESSAGE_RECEIVED: 'message_received',
  },
};
win.parent = win;

let statData = {
  世界: { 日期: '2187-07-02', 时段: '黄昏', 时间: '18:30', 天气: '酸雨', 所在城市: '霓渊市', 当前区域: '下城九号街角', 治安态: '黑市活跃' },
  玩家: {
    档案: { 姓名: '苏晚晴', 性别: '', 出身: '街头义体客', 所属势力: '散人', 称号: '夜雨孤刃' },
    属性: { 力量: 160, 敏捷: 180, 内力: 150, 体质: 160, 精神: 170 },
    派生: { 战力值: 164, 境界: '初窥境', 最大生命: 520, 最大内力: 490, 最大精神: 550, 最大体力: 520 },
    状态: { 生命: 460, 内力: 420, 精神: 500, 体力: 480, 义体负荷: 0, 异常状态: ['轻伤'] },
    功法: { sk_1: { 名称: '断流十三式', 流派: '武道', 阶位: '初阶', 熟练度: 35, 简介: '纯武剑诀' } },
    义体: { 神经: null, 躯干: null, 四肢: null, 感官: null },
    装备: { 武器: '高频震动刃（精良）', 防具: null, 饰品: null },
    背包: { 止血散: { 类型: '药品', 数量: 2, 描述: '外伤急救' } },
    信用点: 1850, 江湖声望: 35,
  },
  战斗: { 交战中: false, 敌方简报: '', 环境修正: '' },
  在场: ['沈焰'],
  人物: {
    沈焰: { 性别: '女', 阵营: '焰心宗', 战力值: 580, 境界: '贯通境', 所在城市: '霓渊市', 关系: '偶遇', 好感度: 28, 性欲值: 0, 性器官状态: '常规', 置顶: false, 近期记忆: '同行避雨' },
  },
  势力关系: { 焰心宗: { 声望: 35, 立场: '友善', 职务: '外客' } },
  任务: { q1: { 名称: '九号街黑箱芯片', 类型: '主线', 状态: '进行中', 来源: '沈焰', 报酬: '1200', 进度: '街头接头' } },
  据点: {
    b1: { 名称: '地下工坊', 城市: '霓渊市', 类型: '工坊', 规模: '普通', 功能: ['休息', '锻造'], 状态: '正常', 简介: '改装间' },
    b2: { 名称: '临水商号', 城市: '碎星渡', 类型: '商号', 规模: '精良', 功能: ['休息', '收入'], 状态: '正常', 简介: '铺面' },
    b3: { 名称: '停业当铺', 城市: '锈钉城', 类型: '商号', 规模: '豪华', 功能: ['收入'], 状态: '修缮中', 简介: '维修中不计收入' },
  },
  世界演进: {
    暗流阶段: 1,
    动态事件: { 荒原变异潮: '潜伏', 天工秘研: '发酵', 影杀契约: '潜伏', 古武遗迹: '潜伏', 锈钉城暴动: '爆发' },
    节点: { n1: '霓渊夜遇' },
  },
};

globalThis.document = doc;
globalThis.window = win;
globalThis.localStorage = win.localStorage;
globalThis.Event = class { constructor(t) { this.type = t; } };
globalThis.CustomEvent = class { constructor(t, o) { this.type = t; this.detail = o?.detail; } };
globalThis.getLastMessageId = () => 0;
globalThis.getVariables = (opt) => (opt?.type === 'chat' ? { ...chatVars } : { stat_data: statData, api_key: 'SECRET_SHOULD_STRIP' });
globalThis.setVariables = (data) => { if (data?.stat_data) statData = data.stat_data; };
globalThis.insertOrAssignVariables = (patch) => { Object.assign(chatVars, patch); };
globalThis.injectPrompts = (arr) => { injectedPrompts = arr; };
globalThis.uninjectPrompts = () => { injectedPrompts = []; };
globalThis.eventOn = (ev, fn) => {
  (stEvents[ev] = stEvents[ev] || []).push(fn);
  return { stop() { stEvents[ev] = (stEvents[ev] || []).filter((f) => f !== fn); } };
};

const mod = await import('../cards/cyberwuxia/index.js');
const api = win.__CWX_SHELL__;

test('挂载悬浮球、大面板与独立战斗栏，v9 样式无全局 :root 与页签红线', () => {
  assert.ok(api && doc.getElementById('cwx-root'));
  assert.ok(doc.getElementById('cwx-orb'));
  assert.ok(doc.getElementById('cwx-panel'));
  const dock = doc.getElementById('cwx-combat-dock');
  assert.ok(dock, '必须挂载 #cwx-combat-dock');
  assert.equal(dock.parentNode, body, '#cwx-combat-dock 应挂在 #send_form 之前（独立于 #cwx-root）');
  assert.ok(body.children.indexOf(dock) < body.children.indexOf(sendForm));
  const cssText = head.querySelector('#cwx-v9-style')?.textContent || '';
  assert.ok(!/(?:^|\n)\s*:root\s*\{/.test(cssText), '严禁写全局 :root');
  assert.ok(!cssText.includes('.cwx-tab.is-on::after'), '必须删除页签红色底横线');
  assert.ok(cssText.includes('text-shadow:none !important'));
  assert.ok(cssText.includes('Noto Sans SC'));
  assert.ok(cssText.includes('translateY(4.4%)'));
  assert.ok(cssText.includes('@media (max-width:640px)'));
  assert.ok(cssText.includes('grid-template-columns:repeat(7,minmax(0,1fr))'));
});

test('默认暗墨主题，可切换素纸并派发 mz-theme-change', () => {
  const root = doc.getElementById('cwx-root');
  assert.equal(root.getAttribute('data-theme'), 'ink');
  let evTheme = '';
  win.addEventListener('mz-theme-change', (e) => { evTheme = e.detail?.theme; });
  api.设主题('paper');
  assert.equal(root.getAttribute('data-theme'), 'paper');
  assert.equal(evTheme, 'light');
  api.设主题('ink');
});

test('无档案/空性别默认渲染女侠客剪影，展开后含 7 页签与 4 条信息带', () => {
  assert.equal(mod.是女性角色(''), true);
  assert.equal(mod.是女性角色('男'), false);
  api.开();
  const root = doc.getElementById('cwx-root');
  const tabs = root.querySelectorAll('.cwx-tab');
  assert.equal(tabs.length, 7);
  assert.deepEqual(tabs.map((t) => allText(t).replace(/\s+/g, '')), ['01玩家', '02武囊', '03据点', '04舆图', '05人物', '06任务', '07设置']);
  const sil = root.querySelector('.cwx-poster-sil');
  assert.ok(sil && sil.getAttribute('data-asset') === 'silhouette-female.webp');
  assert.ok(sil.className.includes('is-female'));
  assert.ok(root.querySelector('.cwx-poster-realm-svg'));
  assert.ok(allText(root).includes('苏晚晴'));
  assert.ok(allText(root).includes('外置装备速览'));
});

test('动态战斗快捷指令：区分纯武/义体与恶劣/常规天气，且不写死散热口', () => {
  const pureSunny = mod.构建战斗快捷指令({
    世界: { 天气: '晴' },
    玩家: { 义体: { 神经: null, 躯干: null, 四肢: null, 感官: null }, 状态: { 义体负荷: 0 } },
  });
  assert.ok(pureSunny[0].text.includes('[战术·蓄势凝意]'));
  assert.ok(!pureSunny[1].text.includes('散热口'));
  assert.ok(pureSunny[2].text.includes('[战术·调息稳势]'));
  assert.ok(!pureSunny[3].text.includes('酸雨'));

  const cyberRain = mod.构建战斗快捷指令({
    世界: { 天气: '酸雨' },
    玩家: { 义体: { 四肢: '液压义臂' }, 状态: { 义体负荷: 55 } },
  });
  assert.ok(cyberRain[0].text.includes('[战术·义体超频]'));
  assert.ok(cyberRain[2].text.includes('[战术·散热维护]'));
  assert.ok(cyberRain[3].text.includes('酸雨掩护'));
});

test('03 据点页正确汇总每日预计收入（仅计正常且含收入，修缮中不计）', () => {
  api.切页签('base');
  const txt = allText(doc.getElementById('cwx-panel'));
  assert.ok(txt.includes('+100'), '精良商号=+100，停业豪华不计入，实际：' + txt);
  assert.ok(txt.includes('2/3'));
  assert.ok(txt.includes('◆ 收入'));
});

test('04 舆图页包含 10 城精确节点并支持点击前往写入输入框', () => {
  api.切页签('map');
  const panel = doc.getElementById('cwx-panel');
  const dots = panel.querySelectorAll('.cwx-city-dot');
  assert.equal(dots.length, 10);
  const target = dots.find((d) => d.getAttribute('data-city') === '铁锋城');
  target.click();
  const goBtn = panel.querySelectorAll('.cwx-btn').find((b) => allText(b).includes('前往铁锋城'));
  assert.ok(goBtn);
  goBtn.click();
  assert.ok(inputBox.value.includes('前往铁锋城'));
});

test('05 人物页支持置顶切换与独立默认折叠隐私区', () => {
  api.切页签('npc');
  const panel = doc.getElementById('cwx-panel');
  const pin = panel.querySelector('.cwx-pin-btn');
  assert.ok(pin && pin.textContent === '置顶');
  pin.click();
  assert.equal(statData.人物.沈焰.置顶, true);
  assert.ok(panel.querySelector('.cwx-priv'));
  assert.ok(allText(panel).includes('私密与好感档案（默认折叠）'));
});

test('06 任务页暗流阶段 3 为「江湖新纪」且含 5 大动态事件', () => {
  api.切页签('quest');
  const txt = allText(doc.getElementById('cwx-panel'));
  assert.ok(txt.includes('3 江湖新纪'));
  assert.ok(!txt.includes('破局终章'));
  ['荒原变异潮', '天工秘研', '影杀契约', '古武遗迹', '锈钉城暴动'].forEach((k) => assert.ok(txt.includes(k)));
});

test('独立战斗栏显隐联动 + 赌命骰共享防 Swipe 锁定骰', () => {
  const dock = doc.getElementById('cwx-combat-dock');
  assert.equal(dock.getAttribute('data-combat'), '0');
  statData.战斗.交战中 = true;
  statData.战斗.敌方简报 = '测试敌手';
  statData.玩家.义体.感官 = '二手义眼';
  statData.玩家.状态.义体负荷 = 40;
  api.refresh();
  assert.equal(dock.getAttribute('data-combat'), '1');
  assert.ok(allText(dock).includes('测试敌手'));

  const dieBtn = dock.querySelector('[data-open-die="1"]');
  assert.ok(dieBtn);
  dieBtn.click();
  const rAuto = mod.执行本轮暗骰判定();
  const rollBtn = dock.querySelectorAll('.cwx-dc-btn').find((b) => b.textContent === '立即掷骰');
  assert.ok(rollBtn);
  rollBtn.click();
  assert.ok(allText(dock).includes(String(rAuto.roll)), '赌命骰须与自动暗骰共享同一颗锁定骰');
  const sendBtn = dock.querySelectorAll('.cwx-dc-btn').find((b) => b.textContent === '写入输入框');
  inputBox.value = '';
  sendBtn.click();
  assert.ok(inputBox.value.includes(`D100=${rAuto.roll}`));

  statData.战斗.交战中 = false;
  statData.玩家.义体.感官 = null;
  statData.玩家.状态.义体负荷 = 0;
  api.refresh();
  assert.equal(dock.getAttribute('data-combat'), '0');
  mod.撤注入();
});

test('单值暗骰默认开启：日常零注入，交战时锁定 D100 且同楼层防 Swipe 重洗', () => {
  assert.equal(mod.暗骰已开(), true);
  const r0 = mod.执行本轮暗骰判定();
  assert.equal(r0.injected, false);
  assert.equal(injectedPrompts.length, 0);

  statData.战斗.交战中 = true;
  const r1 = mod.执行本轮暗骰判定();
  assert.equal(r1.injected, true);
  assert.ok(r1.roll >= 1 && r1.roll <= 100);
  assert.equal(injectedPrompts.length, 1);

  const r2 = mod.执行本轮暗骰判定();
  assert.equal(r2.reused, true);
  assert.equal(r2.roll, r1.roll, '同一用户楼层 Swipe 不得重洗骰子');

  ctxObj.chat.push({ is_user: false, mes: 'reply' }, { is_user: true, mes: 'next turn' });
  const r3 = mod.执行本轮暗骰判定();
  assert.equal(r3.reused, false);
  statData.战斗.交战中 = false;
  mod.撤注入();
});

test('脱敏 JSON 备份剔除敏感键且保留 stat_data', () => {
  const bk = mod.生成脱敏备份对象();
  assert.equal(bk.schema, 'cyberwuxia/backup/v1');
  assert.ok(!JSON.stringify(bk).includes('SECRET_SHOULD_STRIP'));
  assert.equal(bk.stat_data.玩家.档案.姓名, '苏晚晴');
});

test('双层生命周期：CHAT_CHANGED 同步隐藏面板与战斗栏 + pagehide 销毁清理', () => {
  const root = doc.getElementById('cwx-root');
  const dock = doc.getElementById('cwx-combat-dock');
  statData.战斗.交战中 = true;
  api.refresh();
  assert.equal(dock.getAttribute('data-combat'), '1');
  ctxObj.characterId = 1;
  (stEvents.chat_changed || []).slice().forEach((fn) => fn());
  assert.equal(root.style.display, 'none');
  assert.equal(dock.getAttribute('data-combat'), '0');
  ctxObj.characterId = 0;
  (stEvents.chat_changed || []).slice().forEach((fn) => fn());
  assert.equal(root.style.display, '');
  assert.equal(dock.getAttribute('data-combat'), '1');
  api.销毁();
  assert.equal(doc.getElementById('cwx-root'), null);
  assert.equal(doc.getElementById('cwx-combat-dock'), null);
  assert.equal(win.__CWX_SHELL__, undefined);
});

test('dist/cyberwuxia.bundle.js 与 dist/manifest.json 完整且无内联 Base64 图像', () => {
  const mf = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
  const art = mf.artifacts.cyberwuxia;
  assert.ok(art && art.file === 'dist/cyberwuxia.bundle.js');
  const buf = fs.readFileSync(path.join(ROOT, art.file));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  assert.equal(buf.length, art.bytes);
  assert.equal(sha, art.sha256);
  const code = buf.toString('utf8');
  assert.ok(!/data:image\//i.test(code), '生产包严禁内联 Base64 图像');
  assert.ok(mf.artifacts.manfan, 'manfan artifact 必须保留');
});

console.log(`\n[赛博武侠 st-frontend 冒烟] 通过 ${pass}，失败 ${fail}`);
if (fail > 0) process.exit(1);
