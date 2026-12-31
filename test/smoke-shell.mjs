// 冒险面板外壳冒烟测试：离线 DOM 桩 + 真实模块加载
// 用法：node test/smoke-shell.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const CARD = path.join(ROOT, 'cards', 'manfan');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'dmk-shell-'));

function 复制(源相对, 目标相对) {
  const 源 = path.join(CARD, 源相对);
  const 目标 = path.join(TMP, 目标相对);
  fs.mkdirSync(path.dirname(目标), { recursive: true });
  let 文 = fs.readFileSync(源, 'utf8');
  文 = 文.replace(/from '([^']+)\.js'/g, "from '$1.mjs'");
  文 = 文.replace(/import\('([^']+)\.js'\)/g, "import('$1.mjs')");
  fs.writeFileSync(目标, 文);
}
复制('adapter.js', 'adapter.mjs');
复制('map-config.js', 'map-config.mjs');
复制('dice.js', 'dice.mjs');
复制(path.join('apps', '_shared', 'tokens.js'), path.join('apps', '_shared', 'tokens.mjs'));
复制(path.join('apps', '_shared', 'interaction.js'), path.join('apps', '_shared', 'interaction.mjs'));
复制(path.join('apps', '_shared', 'quick-actions.js'), path.join('apps', '_shared', 'quick-actions.mjs'));
复制(path.join('apps', '_shared', 'asset-resilience.js'), path.join('apps', '_shared', 'asset-resilience.mjs'));
复制(path.join('apps', '_shared', 'audio.js'), path.join('apps', '_shared', 'audio.mjs'));
复制(path.join('apps', '_shared', 'npc-avatars.js'), path.join('apps', '_shared', 'npc-avatars.mjs'));
复制(path.join('apps', '_shared', 'pages.js'), path.join('apps', '_shared', 'pages.mjs'));
复制(path.join('apps', 'immersion', 'tokens.js'), path.join('apps', 'immersion', 'tokens.mjs'));
复制(path.join('apps', 'immersion', 'styles.js'), path.join('apps', 'immersion', 'styles.mjs'));
复制(path.join('apps', 'immersion', 'helpers.js'), path.join('apps', 'immersion', 'helpers.mjs'));
复制(path.join('apps', 'immersion', 'index.js'), path.join('apps', 'immersion', 'index.mjs'));
复制(path.join('apps', 'shell', 'index.js'), path.join('apps', 'shell', 'index.mjs'));

function makeEl(tag) {
  const n = {
    tagName: String(tag).toUpperCase(), id: '', _cls: '', title: '', src: '', alt: '', loading: '',
    style: {}, children: [], parentNode: null, _attrs: {}, _h: {}, _text: '',
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); },
      remove(c) { this._s.delete(c); },
      contains(c) { return this._s.has(c); },
      toggle(c, on) {
        if (on === undefined) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); }
        else { on ? this._s.add(c) : this._s.delete(c); }
      },
    },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    insertBefore(c, ref) {
      c.parentNode = this;
      const i = ref ? this.children.indexOf(ref) : -1;
      if (i >= 0) this.children.splice(i, 0, c);
      else this.children.push(c);
      return c;
    },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    replaceChild(neu, old) { const i = this.children.indexOf(old); if (i >= 0) { neu.parentNode = this; this.children[i] = neu; } return old; },
    remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    addEventListener(t, fn) { (this._h[t] = this._h[t] || []).push(fn); },
    removeEventListener(t, fn) {
      if (!this._h[t]) return;
      this._h[t] = this._h[t].filter((f) => f !== fn);
    },
    click() { (this._h.click || []).forEach((fn) => fn({ target: this, stopPropagation() {}, preventDefault() {} })); },
    dispatchEvent(ev) { ((this._h[ev && ev.type]) || []).forEach((fn) => fn(ev)); },
    setAttribute(k, v) { this._attrs[k] = String(v); if (k === 'id') this.id = v; if (k === 'src') this.src = v; },
    getAttribute(k) { return this._attrs[k]; },
    removeAttribute(k) { delete this._attrs[k]; },
    focus() {}, setPointerCapture() {}, releasePointerCapture() {},
    getBoundingClientRect() { return { left: 0, top: 0, width: 44, height: 44 }; },
    querySelector() { return null; }, querySelectorAll() { return []; },
  };
  Object.defineProperty(n, 'className', {
    get() { return this._cls; },
    set(v) {
      this._cls = String(v || '');
      this.classList._s.clear();
      this._cls.split(/\s+/).filter(Boolean).forEach((c) => this.classList._s.add(c));
    },
  });
  Object.defineProperty(n, 'nodeType', { get() { return 1; } });
  Object.defineProperty(n, 'childNodes', { get() { return this.children; } });
  Object.defineProperty(n, 'textContent', {
    get() { return this._text !== '' ? this._text : this.children.map((c) => c.textContent || '').join(''); },
    set(v) { this._text = String(v); if (v === '') this.children.length = 0; },
  });
  Object.defineProperty(n, 'firstChild', { get() { return this.children[0] || null; } });
  return n;
}

function 遍历(root, 判断, 出) {
  (function w(n) {
    for (const c of n.children) { if (判断(c)) 出.push(c); w(c, 判断, 出); }
  })(root, 判断, 出);
  return 出;
}
function 全文(n) {
  const 出 = [];
  (function w(x) { if (x._text) 出.push(x._text); x.children.forEach(w); })(n);
  return 出.join(' ');
}

const body = makeEl('body');
const head = makeEl('head');
const 输入框 = makeEl('textarea');
输入框.id = 'send_textarea';
输入框.value = '';
body.appendChild(输入框);
const doc = {
  readyState: 'complete', head, body,
  createElement: makeEl,
  createTextNode(t) { return { nodeType: 3, _text: String(t), textContent: String(t), children: [], parentNode: null }; },
  getElementById(id) { return 遍历(body, (n) => n.id === id, [])[0] || 遍历(head, (n) => n.id === id, [])[0] || null; },
  addEventListener(t, fn) { (doc._h = doc._h || {}), (doc._h[t] = doc._h[t] || []).push(fn); },
  removeEventListener(t, fn) {
    if (!doc._h || !doc._h[t]) return;
    doc._h[t] = doc._h[t].filter((f) => f !== fn);
  },
  querySelector(sel) {
    if (sel === '#send_textarea') return 输入框;
    if (sel === '#dmk-immersion .im-input') {
      const im = 遍历(body, (n) => n.id === 'dmk-immersion', [])[0];
      return im ? (遍历(im, (n) => String(n.className).includes('im-input'), [])[0] || null) : null;
    }
    return 遍历(body, (n) => n.id === sel.slice(1), [])[0] || null;
  },
};

const stat = {
  世界: {
    时刻: { 年: 514, 月: 2, 日: 23, 时间: '09:00' },
    位置: { 大区域: '岛', 小区域: '迷宫第二层', 小地点: '尖塔之森' },
    深度: 2, 天气: '阴冷', 营地: '尖塔之森旧营地', 成长度: 1,
    迷宫之主: '无', 君主: '无',
    节点: { E01: { 状态: true, 路径: '开局既定' }, E05: { 状态: 'changed', 路径: '玩家提前引开红龙' } },
    里程碑: { M02: true },
    账本: { 法琳未被吞: { 涉及节点: ['E04', 'E05'], 影响人物: ['莱欧斯'], 连锁: '希斯路提前出手' } },
    传闻: ['王都来的讨伐队又招人了，听说是冲着红龙去的，报酬开得比往年高'],
  },
  玩家: {
    身份: { 种族: '半身人', 年龄: 24, 战斗职业: '陷阱师', 生活职业: '剥金人', 副业: null },
    属性: { 体魄: 55, 敏捷: 60, 学识: 45, 洞察: 50, 意志: 45, 魅力: 45 },
    生命: { 当前HP: 41, 最大HP: 48, 当前MP: 34, 最大MP: 34 },
    技能: [{ uid: 'sk_1', name: '拆陷阱', value: 15, source: '陷阱师·主职' }],
    装备: { 武器: '短剑', 防具: '皮甲', 饰品: null },
    背包: { 短剑: { type: '装备', qty: 1, 品质: '普通' }, 走路菇: { type: '食材', qty: 2 }, 大蝎子肉: { type: '食材', qty: 1 } },
    状态: { 体虚: false, 异常: { 灼伤: { 级: 2, 部位: '左臂', 剩余: '1 天' } } },
    金钱: 50, 欲念: '想知道迷宫最深处有什么',
  },
  人物: { 森西: { 身份: '战士·厨师', 好感: 35, 关系: '同队', 欲念: '想再煮一锅不后悔的汤', 同行: true } },
  在场: { 森西: { 此刻状态: '蹲在锅边撇沫', 心声: '水还没开' } },
  委托: { 清理广场史莱姆: { 委托人: '剥金团', 目标: '史莱姆 ×3', 报酬: '30 G', 期限: '514年2月25日', 状态: '进行中' } },
  料理: { 图鉴: { 原作: { 烤走路菇: { best: 2, times: 1, firstDate: '514年3月1日' } }, 原创: { 煮史莱姆: { best: 3, times: 2, firstDate: '514年3月2日', 配方: { 主材: '史莱姆', 做法: '煮', 辅材: ['盐'] } } } } },
  饱食度: 24, 士气: 60, GM锐评: '一锅汤要三样东西：火、水，和一个不挑食的人。',
};

const 模拟事件监听 = {};
const 模拟ST事件 = {};
const 模拟上下文 = {
  characterId: 0,
  characters: [{ avatar: 'manfan.png', name: '迷宫饭' }, { avatar: 'other.png', name: '别的角色' }],
  groupId: null,
};
const win = {
  document: doc, innerWidth: 1280, innerHeight: 800,
  localStorage: { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
  addEventListener(t, fn) { (模拟事件监听[t] = 模拟事件监听[t] || []).push(fn); },
  removeEventListener(t, fn) {
    if (!模拟事件监听[t]) return;
    模拟事件监听[t] = 模拟事件监听[t].filter((f) => f !== fn);
  },
  dispatchEvent(ev) {
    const t = ev && ev.type;
    if (t && 模拟事件监听[t]) 模拟事件监听[t].slice().forEach((fn) => fn(ev));
  },
  SillyTavern: { getContext: () => 模拟上下文 },
  tavern_events: {
    MESSAGE_RECEIVED: 'message_received',
    CHAT_CHANGED: 'chat_changed',
    MESSAGE_EDITED: 'message_edited',
    MESSAGE_DELETED: 'message_deleted',
    CHARACTER_MESSAGE_RENDERED: 'character_message_rendered',
    USER_MESSAGE_RENDERED: 'user_message_rendered',
    GENERATION_ENDED: 'generation_ended',
    STREAM_TOKEN_RECEIVED: 'stream_token_received',
    MESSAGE_SWIPED: 'message_swiped',
  },
};
win.parent = win;
global.document = doc;
global.window = win;
global.localStorage = win.localStorage;
global.getVariables = () => ({ stat_data: stat });
global.eventOn = (ev, fn) => {
  (模拟ST事件[ev] = 模拟ST事件[ev] || []).push(fn);
  return { stop() { 模拟ST事件[ev] = (模拟ST事件[ev] || []).filter((f) => f !== fn); } };
};
global.Event = class { constructor(t) { this.type = t; } };

const mod = await import(pathToFileURL(path.join(TMP, 'apps', 'shell', 'index.mjs')).href);

let 通过 = 0;
const 失败 = [];
function ok(名, 条件, 实际) {
  if (条件) 通过++;
  else 失败.push(名 + (实际 === undefined ? '' : ' → ' + JSON.stringify(实际)));
}

/* 源码与令牌回归 */
const 源码 = fs.readFileSync(path.join(TMP, 'apps', 'shell', 'index.mjs'), 'utf8');
function 规则(选择器) {
  const i = 源码.indexOf(选择器 + '{');
  if (i < 0) return '';
  return 源码.slice(i, 源码.indexOf('}', i));
}
const 设计侧令牌路径 = path.join(ROOT, '..', '前端平台', 'tokens.css');
const 仓库侧令牌 = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'tokens.mjs'), 'utf8');
if (fs.existsSync(设计侧令牌路径)) {
  const 设计侧令牌 = fs.readFileSync(设计侧令牌路径, 'utf8');
  ok('令牌与 04-Toolkit/前端平台/tokens.css 一致', 仓库侧令牌.includes(设计侧令牌));
} else {
  console.log('  [skip] 独立仓库 CI 环境不含 ../前端平台/tokens.css，跳过同级目录对比');
}
ok('遮罩默认 pointer-events:none', 规则('.dmk-scrim').includes('pointer-events:none'));
ok('遮罩默认 visibility:hidden', 规则('.dmk-scrim').includes('visibility:hidden'));
ok('遮罩打开才 pointer-events:auto', 规则('.dmk-scrim.dmk-on').includes('pointer-events:auto'));
ok('设置层改用独立 inset:0 遮罩且不用 top:50% 偏移居中',
  规则('.dmk-set-scrim').includes('inset:0') &&
  !规则('.dmk-set').includes('top:50%') &&
  !规则('.dmk-set').includes('translate(-50%,-50%)') &&
  规则('.dmk-set-hd').includes('position:sticky'));
ok('抽屉默认 pointer-events:none', 规则('.dmk-drawer').includes('pointer-events:none'));
ok('抽屉打开才 pointer-events:auto', 规则('.dmk-drawer.dmk-on').includes('pointer-events:auto'));
ok('根节点 pointer-events:none', 源码.includes('z-index:2147483640;pointer-events:none'));
ok('未使用旧词 世界舆图', !源码.includes('世界舆图'));
ok('GM 标签不含旧词 旁白', 源码.includes("元素('b', null, 'GM')") && !源码.includes("元素('b', null, '旁白')"));
ok('无写死 总计 300', !源码.includes('总计 300'));

const api = win.__DMK_SHELL__;
ok('自动挂载并暴露 api', !!api);
const root = body.children.filter((c) => c.id === 'dmk-root')[0];
ok('根节点已插入 body', !!root);
ok('默认日间主题 light', root.getAttribute('data-theme') === 'light');
const 胶囊 = 遍历(root, (n) => n.id === 'dmk-capsule', [])[0];
ok('胶囊存在', !!胶囊);
ok('胶囊默认在右侧', parseFloat(胶囊.style.left) > 900, 胶囊.style.left);

const drawer = 遍历(root, (n) => n.className === 'dmk-drawer', [])[0];
ok('抽屉存在', !!drawer);
ok('初始是关着的', !drawer.classList.contains('dmk-on'));

api.开();
ok('打开后带 dmk-on', drawer.classList.contains('dmk-on'));

/* 日/夜主题切换 */
const 主题钮 = 遍历(root, (n) => n.className === 'dmk-ico' && /夜间/.test(n.title), [])[0];
ok('顶栏有日/夜切换钮', !!主题钮);
主题钮.click();
ok('切换后为 dark', root.getAttribute('data-theme') === 'dark' && win.localStorage.getItem('dmk:theme') === 'dark');
主题钮.click();
ok('再切换回 light', root.getAttribute('data-theme') === 'light');

/* 5 个一级页签（无标题栏） */
const tabs = 遍历(root, (n) => n.className === 'dmk-tab', []);
ok('一级页 5 个（玩家/背包/世界/关系/料理）',
  tabs.length === 5 && JSON.stringify(tabs.map((t) => t.textContent)) === JSON.stringify(['玩家', '背包', '世界', '关系', '料理']),
  tabs.map((t) => t.textContent));
ok('默认停在玩家页', tabs[0].getAttribute('aria-selected') === 'true');

const gmText = 全文(遍历(root, (n) => n.className === 'dmk-gm', [])[0]);
ok('GM 锐评始终展开可见', gmText.includes('GM') && gmText.includes('一锅汤'));

/* 玩家页 */
const bodyEl = 遍历(root, (n) => /(?:^|\s)dmk-body(?:\s|$)/.test(String(n.className)), [])[0];
const 文玩家 = 全文(bodyEl);
ok('显示种族', 文玩家.includes('半身人'));
ok('显示六维数值', 文玩家.includes('55') && 文玩家.includes('60'));
ok('显示金钱', 文玩家.includes('50 G'));
ok('显示异常', 文玩家.includes('灼伤') && 文玩家.includes('左臂') && 文玩家.includes('1 天'));
ok('显示装备与技能', 文玩家.includes('短剑') && 文玩家.includes('拆陷阱'));
ok('显示里程碑', 文玩家.includes('M02') && 文玩家.includes('达成'));
ok('低饱食带预警', 文玩家.includes('低'));

/* 背包页（与料理独立） */
tabs[1].click();
const 文包 = 全文(bodyEl);
ok('背包页显示物品与食材存量', 文包.includes('行囊物品') && 文包.includes('食材存量') && 文包.includes('走路菇'));
ok('背包页不含灶台', !文包.includes('填进输入框'));

/* 世界页（默认迷宫剖面） */
tabs[2].click();
const 图1 = 遍历(root, (n) => n.tagName === 'IMG', []);
ok('世界页默认显示迷宫剖面 maze-s.webp', 图1.length === 1 && String(图1[0].src).includes('maze-s.webp'), 图1.map((x) => x.src));
ok('迷宫剖面 9 段层带齐全', 遍历(root, (n) => String(n.className).includes('dmk-band'), []).length === 9);
const 文世 = 全文(bodyEl);
ok('世界页文案使用世界地图', 文世.includes('世界') && !文世.includes('世界舆图'));
ok('世界页含独立编年/传闻/委托', 文世.includes('世界编年') && 文世.includes('讨伐队') && 文世.includes('清理广场史莱姆'));
ok('迷宫详情展示关键魔物', 文世.includes('关键魔物'));

/* 地图缩放控件（迷宫剖面） */
const 放大 = 遍历(root, (n) => n.className === 'dmk-zoom-btn' && n.textContent === '+', [])[0];
const 缩小 = 遍历(root, (n) => n.className === 'dmk-zoom-btn' && n.textContent === '−', [])[0];
const 复位 = 遍历(root, (n) => n.className === 'dmk-zoom-btn' && n.textContent === '1:1', [])[0];
const 地图内 = 遍历(root, (n) => n.className === 'dmk-map-inner', [])[0];
ok('地图含缩放控件与内层容器', !!放大 && !!缩小 && !!复位 && !!地图内);
放大.click();
ok('点击 + 后缩放为 125%', 地图内.style.width === '125%' && 遍历(root, (n) => n.className === 'dmk-zoom-lvl', [])[0].textContent === '125%');
复位.click();
ok('点击 1:1 后复位 100%', 地图内.style.width === '100%');

/* 切到世界地图视图并点击节点前往 */
const 世界切 = 遍历(root, (n) => n.className === 'dmk-sub' && n.textContent === '世界', [])[0];
世界切.click();
const 图2 = 遍历(root, (n) => n.tagName === 'IMG', []);
ok('切换后显示世界地图 world-s.webp', 图2.length === 1 && String(图2[0].src).includes('world-s.webp'));
ok('切换地图视图后缩放自动复位', 遍历(root, (n) => n.className === 'dmk-zoom-lvl', [])[0].textContent === '100%');
const 节点 = 遍历(root, (n) => String(n.className).includes('dmk-node'), []);
ok('世界图 8 个可点节点', 节点.length === 8);
节点[0].click();
ok('详情板展示北方大陆', 全文(bodyEl).includes('北方大陆') && 全文(bodyEl).includes('冰天雪地'));
const 去按钮 = 遍历(root, (n) => n.tagName === 'BUTTON' && /前往此处/.test(n.textContent), [])[0];
去按钮.click();
ok('前往写入输入框', 输入框.value.includes('前往北方大陆'));

/* 关系页（保留原名，不塞委托） */
tabs[3].click();
const 文关 = 全文(bodyEl);
ok('关系页有在场与已结识', 文关.includes('此刻在场') && 文关.includes('已结识') && 文关.includes('森西') && 文关.includes('+35'));
ok('关系页未混入委托', !文关.includes('清理广场史莱姆'));

/* 料理页（灶台 + 可点回填 + 动态 26 道图鉴槽） */
tabs[4].click();
const 文料 = 全文(bodyEl);
ok('料理页列出灶台与原作菜推荐', 文料.includes('灶台') && 文料.includes('原作菜推荐') && 文料.includes('大蝎子与走路菇水炊'));
ok('动态原作菜单图鉴含 26 格', 遍历(root, (n) => /^dmk-dish(\s|$)/.test(String(n.className)), []).length === 26, 遍历(root, (n) => /^dmk-dish(\s|$)/.test(String(n.className)), []).length);
ok('已做成菜品高亮标出', 文料.includes('烤走路菇') && 文料.includes('2★'));
const 菜格 = 遍历(root, (n) => /^dmk-dish(\s|$)/.test(String(n.className)), []);
const 已解锁图 = 遍历(root, (n) => n.tagName === 'IMG' && String(n.src).includes('-s.webp'), []);
ok('仅已解锁菜品加载 -s.webp 缩略图', 已解锁图.length === 1 && String(已解锁图[0].src).includes('grilled-walking-mushroom-s.webp'), 已解锁图.map((x) => x.src));
const 已解锁钮 = 菜格.filter((n) => String(n.className).includes('done'))[0];
已解锁钮.click();
const 灯箱 = 遍历(root, (n) => String(n.className) === 'dmk-lightbox', []);
const 灯箱图 = 灯箱.length ? 遍历(灯箱[0], (n) => n.tagName === 'IMG', []) : [];
ok('点击已解锁菜品打开原图灯箱', 灯箱.length === 1 && 灯箱图.length === 1 && String(灯箱图[0].src).includes('grilled-walking-mushroom.webp') && !String(灯箱图[0].src).includes('-s.webp'), 灯箱图.map((x) => x.src));
const 灯箱关 = 灯箱.length ? 遍历(灯箱[0], (n) => n.getAttribute && n.getAttribute('aria-label') === '关闭大图', [])[0] : null;
if (灯箱关) 灯箱关.click();
ok('关闭大图灯箱后移除节点', 遍历(root, (n) => String(n.className) === 'dmk-lightbox', []).length === 0);
ok('原创菜显示星级、配方、辅材、次数与首次日期',
  文料.includes('原创菜') && 文料.includes('煮史莱姆') && 文料.includes('3★') &&
  文料.includes('史莱姆 · 煮（辅：盐）') && 文料.includes('做过 2 次') && 文料.includes('首作 514年3月2日'),
  文料.slice(文料.indexOf('原创菜')));
const 选用 = 遍历(root, (n) => n.className === 'dmk-can' && /烤走路菇/.test(全文(n)), [])[0];
ok('现在能做含可点烤走路菇', !!选用);
const 选用蝎 = 遍历(root, (n) => n.className === 'dmk-can' && /大蝎子与走路菇水炊/.test(全文(n)), [])[0];
ok('大蝎子肉也能识别大蝎子与走路菇水炊', !!选用蝎);
选用蝎.click();
const 预览蝎 = 全文(遍历(root, (n) => n.className === 'dmk-cook-preview', [])[0]);
ok('大蝎子肉点选后线索行判原作且保留原名扣料', 预览蝎.includes('〔料理｜大蝎子与走路菇水炊｜原作｜主材 大蝎子肉｜做法 煮'), 预览蝎);
选用.click();
const 预览 = 全文(遍历(root, (n) => n.className === 'dmk-cook-preview', [])[0]);
ok('点选用后自动更新为烤走路菇线索行', 预览.includes('〔料理｜烤走路菇｜原作｜主材 走路菇｜做法 烤'), 预览);

/* 归一与边界：前缀/别名/特判默认烤/保护腌肉/不误伤史莱姆 */
const 交互mod = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'interaction.mjs')).href);
const 混料 = 交互mod.可做原作菜(['已处理的炎龙排', '晒干的宝物虫', '腌肉', '史莱姆'], 交互mod.做法清单);
ok('已处理的炎龙排识别为红龙餐且默认烤', 混料.some((x) => x.菜名 === '红龙餐' && x.主材 === '已处理的炎龙排' && x.做法 === '烤'), 混料);
ok('晒干的宝物虫识别为宝藏虫零食且默认烤', 混料.some((x) => x.菜名 === '宝藏虫零食' && x.主材 === '晒干的宝物虫' && x.做法 === '烤'), 混料);
ok('腌肉不被误剥状态前缀', 混料.some((x) => x.菜名 === '冒险者便携套餐' && x.主材 === '腌肉'), 混料);
ok('史莱姆不误判为原作菜', 交互mod.料理输入({ 主材: '史莱姆', 做法: '煮', 消耗: { 史莱姆: 1 } }).includes('｜原创｜'));
const 发送 = 遍历(root, (n) => n.tagName === 'BUTTON' && /填进输入框/.test(n.textContent), [])[0];
发送.click();
ok('做菜线索行写入输入框且不覆盖前文', 输入框.value.includes('前往北方大陆') && 输入框.value.includes('〔料理｜烤走路菇｜原作'), 输入框.value);

/* 设置与关闭 */
const gear = 遍历(root, (n) => n.className === 'dmk-gear', [])[0];
gear.click();
const 设置层 = 遍历(root, (n) => /(?:^|\s)dmk-set(?:\s|$)/.test(String(n.className)), []);
ok('设置层打开', 设置层.length === 1 && String(设置层[0].className).includes('dmk-on'));
const 开关 = 遍历(root, (n) => String(n.className).includes('dmk-switch'), [])[0];
ok('设置层有暗骰开关', !!开关);
开关.click();
ok('开关可切换 aria-pressed', 开关.getAttribute('aria-pressed') === 'false');

const 设置遮罩 = 遍历(root, (n) => /(?:^|\s)dmk-set-scrim(?:\s|$)/.test(String(n.className)), []);
ok('设置层带独立遮罩且点击空白可关闭', 设置遮罩.length === 1);
if (设置遮罩[0]) 设置遮罩[0].click();
ok('点击设置遮罩后关闭设置层', 遍历(root, (n) => /(?:^|\s)dmk-set(?:\s|$)/.test(String(n.className)), []).length === 0);
gear.click();
const 关闭钮 = 遍历(root, (n) => n.className === 'dmk-close', [])[0];
关闭钮.click();
ok('关闭后收起面板', !drawer.classList.contains('dmk-on'));

/* 双层生命周期：CHAT_CHANGED 隐藏/恢复（兼容 characterId === 0）+ pagehide 彻底销毁 */
模拟上下文.characterId = undefined;
(模拟ST事件.chat_changed || []).slice().forEach((fn) => fn());
ok('切回欢迎页后根节点隐藏', root.style.display === 'none');
模拟上下文.characterId = 1;
(模拟ST事件.chat_changed || []).slice().forEach((fn) => fn());
ok('切到别的角色后保持隐藏', root.style.display === 'none');
模拟上下文.characterId = 0;
(模拟ST事件.chat_changed || []).slice().forEach((fn) => fn());
ok('切回本卡(characterId=0)后恢复显示', root.style.display === '');

/* 自愈与单例 */
root.parentNode.removeChild(root);
ok('root 已移除', !doc.getElementById('dmk-root'));
const 再挂 = mod.挂载();
ok('重建后回到 body', !!再挂 && !!doc.getElementById('dmk-root'));
ok('重复挂载不新建', body.children.filter((c) => c.id === 'dmk-root').length === 1);

/* pagehide 彻底销毁：移除 DOM 并解绑监听 */
(模拟事件监听.pagehide || []).slice().forEach((fn) => fn());
ok('pagehide 后移除 #dmk-root 并清单例', !doc.getElementById('dmk-root') && !win.__DMK_SHELL__);
ok('pagehide 后解绑 keydown 与 resize',
  (!doc._h || !doc._h.keydown || doc._h.keydown.length === 0) &&
  (!模拟事件监听.resize || 模拟事件监听.resize.length === 0) &&
  (!模拟事件监听['mz-shell-close'] || 模拟事件监听['mz-shell-close'].length === 0) &&
  (!模拟事件监听['mz-theme-change'] || 模拟事件监听['mz-theme-change'].length === 0) &&
  (!模拟事件监听['mz-mode-change'] || 模拟事件监听['mz-mode-change'].length === 0) &&
  (!模拟事件监听['mz-npc-avatar-change'] || 模拟事件监听['mz-npc-avatar-change'].length === 0));

/* ===== 沉浸模式专项冒烟 ===== */
const 沉浸前事件计数 = {
  message_edited: (模拟ST事件.message_edited || []).length,
  message_deleted: (模拟ST事件.message_deleted || []).length,
  character_message_rendered: (模拟ST事件.character_message_rendered || []).length,
  user_message_rendered: (模拟ST事件.user_message_rendered || []).length,
  generation_ended: (模拟ST事件.generation_ended || []).length,
  stream_token_received: (模拟ST事件.stream_token_received || []).length,
  message_swiped: (模拟ST事件.message_swiped || []).length,
};
const imMod = await import(pathToFileURL(path.join(TMP, 'apps', 'immersion', 'index.mjs')).href);
const im = imMod.挂载沉浸();
ok('沉浸模式模块可独立挂载', !!im && !!doc.getElementById('dmk-immersion'));
const imRoot = doc.getElementById('dmk-immersion');
ok('注入隐藏双悬浮球样式规则', !!doc.getElementById('dmk-immersion-hide-orbs'));

/* 模拟多名在场角色 + 故事楼层 */
stat.在场 = {
  森西: { 此刻状态: '蹲在锅边撇沫', 心声: '水还没开' },
  奇尔查克: { 此刻状态: '盯着石砖接缝', 心声: '这地方像有陷阱' },
  玛露希尔: { 此刻状态: '捂着鼻子往后退', 心声: '真的要吃这个吗' },
};
const chatBox = makeEl('div');
chatBox.id = 'chat';
const mes1 = makeEl('div');
mes1.className = 'mes';
mes1.setAttribute('mesid', '1');
mes1.setAttribute('is_user', 'false');
const mes1Text = makeEl('div');
mes1Text.className = 'mes_text';
mes1Text.textContent = '石阶往下第三层拐角，风里飘着焦香。\n森西：「水快开了，把蘑菇递过来。」';
mes1.appendChild(mes1Text);
mes1.querySelector = (s) => (s === '.mes_text' ? mes1Text : null);
const mes2 = makeEl('div');
mes2.className = 'mes';
mes2.setAttribute('mesid', '2');
mes2.setAttribute('is_user', 'true');
const mes2Text = makeEl('div');
mes2Text.className = 'mes_text';
mes2Text.textContent = '我把走路菇切成厚片放进锅里。';
mes2.appendChild(mes2Text);
mes2.querySelector = (s) => (s === '.mes_text' ? mes2Text : null);
chatBox.appendChild(mes1);
chatBox.appendChild(mes2);
chatBox.querySelectorAll = (s) => (s === '.mes' ? [mes1, mes2] : []);
body.appendChild(chatBox);

im.显示();
ok('显示沉浸模式后设置 body[data-dmk-mode=immersion]', body.getAttribute('data-dmk-mode') === 'immersion');
ok('顶栏显示三级地点（岛·迷宫第二层·尖塔之森）', 全文(imRoot).includes('岛') && 全文(imRoot).includes('迷宫第二层') && 全文(imRoot).includes('尖塔之森'));
ok('左栏顶端显示迷宫饭徽章且不含旧 B2 角标', 全文(imRoot).includes('迷宫饭') && !全文(imRoot).includes('B2'));

const imRail = 遍历(imRoot, (n) => n.className === 'im-rail', [])[0];
const imRailText = 全文(imRail);
ok('右栏等权列出所有在场角色的状态与心声',
  imRailText.includes('森西') && imRailText.includes('水还没开') &&
  imRailText.includes('奇尔查克') && imRailText.includes('这地方像有陷阱') &&
  imRailText.includes('玛露希尔') && imRailText.includes('真的要吃这个吗'));
ok('右栏此刻在场不含头像 img', 遍历(imRail, (n) => n.tagName === 'IMG', []).length === 0);
ok('右栏不含重复日期', !imRailText.includes('02/23') && !imRailText.includes('514年'));

const imNavText = 全文(遍历(imRoot, (n) => n.className === 'im-spine', [])[0]);
ok('左栏包含音乐占位与改变量及设置', imNavText.includes('音乐') && imNavText.includes('改变量') && imNavText.includes('设置'));

/* 在沉浸模式内原位切换到共享五页 */
im.切换页面('关系');
const imPageHost = 遍历(imRoot, (n) => String(n.className).includes('im-page-host'), [])[0];
ok('沉浸模式原位渲染关系页且复用共享组件', !imPageHost.classList.contains('is-hide') && 全文(imPageHost).includes('已结识') && 全文(imPageHost).includes('森西'));

im.切换页面('剧情');
ok('切回剧情后隐藏子页容器', imPageHost.classList.contains('is-hide'));

/* 消息事件注册（不含 swipe，按挂载前基线计增量） */
ok('注册 6 项消息事件且不注册 swipe',
  (模拟ST事件.message_edited || []).length === 沉浸前事件计数.message_edited + 1 &&
  (模拟ST事件.message_deleted || []).length === 沉浸前事件计数.message_deleted + 1 &&
  (模拟ST事件.character_message_rendered || []).length === 沉浸前事件计数.character_message_rendered + 1 &&
  (模拟ST事件.user_message_rendered || []).length === 沉浸前事件计数.user_message_rendered + 1 &&
  (模拟ST事件.generation_ended || []).length === 沉浸前事件计数.generation_ended + 1 &&
  (模拟ST事件.stream_token_received || []).length === 沉浸前事件计数.stream_token_received + 1 &&
  (模拟ST事件.message_swiped || []).length === 沉浸前事件计数.message_swiped,
  Object.fromEntries(Object.keys(沉浸前事件计数).map((k) => [k, (模拟ST事件[k] || []).length - 沉浸前事件计数[k]])));

/* 等长正文改动靠 FNV-1a 指纹也能触发局部重绘 */
mes2Text.textContent = '我把走路菇切成薄片放进锅里。';
(模拟ST事件.stream_token_received || []).slice().forEach((fn) => fn());
const imStream = 遍历(imRoot, (n) => n.className === 'im-stream', [])[0];
ok('等长修改正文后流式事件能触发指纹重绘', 全文(imStream).includes('薄片放进锅里'));

/* 在非剧情页打开设置保存头像 URL，切回剧情后应立即出现 */
im.切换页面('玩家');
const imSetBtn = 遍历(imRoot, (n) => n.tagName === 'BUTTON' && 全文(n).includes('设置'), [])[0];
ok('沉浸模式存在设置按钮', !!imSetBtn);
imSetBtn.click();
const imSetInput = 遍历(imRoot, (n) => n.className === 'im-set-url', [])[0];
const imSaveAva = 遍历(imRoot, (n) => String(n.className).includes('im-set-btn') && n.textContent === '保存头像', [])[0];
const imClearAva = 遍历(imRoot, (n) => String(n.className).includes('im-set-btn') && n.textContent === '清空', [])[0];
ok('头像输入框改为 text + url 输入模式', !!imSetInput && imSetInput.type === 'text' && imSetInput.inputMode === 'url');

/* 非法协议拒绝保存 */
imSetInput.value = 'javascript:alert(1)';
imSaveAva.click();
ok('拒绝 javascript: 协议头像 URL', !win.localStorage.getItem('dmk:playerAvatar'));

/* 双斜杠协议相对路径拒绝保存 */
imSetInput.value = '//evil.example/a.png';
imSaveAva.click();
ok('拒绝双斜杠协议相对路径头像 URL', !win.localStorage.getItem('dmk:playerAvatar'));

/* 合法同源相对路径保存后，从玩家页切回剧情页应渲染出玩家头像 */
imSetInput.value = '/user/images/me.png';
imSaveAva.click();
ok('允许同源 / 相对路径保存头像', win.localStorage.getItem('dmk:playerAvatar') === '/user/images/me.png');
im.切换页面('剧情');
const userBubbleImgs = 遍历(imStream, (n) => n.tagName === 'IMG' && String(n.src).includes('/user/images/me.png'), []);
ok('在玩家页保存头像后切回剧情页真实渲染且带 no-referrer',
  userBubbleImgs.length === 1 && userBubbleImgs[0].referrerPolicy === 'no-referrer' && userBubbleImgs[0].loading === 'eager',
  userBubbleImgs.map((x) => ({ src: x.src, rp: x.referrerPolicy, loading: x.loading })));

/* 清空头像后恢复为「我」 */
imClearAva.click();
ok('清空头像后恢复文字「我」且移除 img',
  !win.localStorage.getItem('dmk:playerAvatar') &&
  遍历(imStream, (n) => n.tagName === 'IMG' && String(n.src).includes('/user/images/me.png'), []).length === 0);

const imSetClose = 遍历(imRoot, (n) => n.className === 'im-set-x', [])[0];
if (imSetClose) imSetClose.click();

/* 自然小说体对白识别 + 过滤酒馆助手前端代码块（不漏出 mz-sb 源码） */
const mes3 = makeEl('div');
mes3.className = 'mes';
mes3.setAttribute('mesid', '3');
mes3.setAttribute('is_user', 'false');
const mes3Text = makeEl('div');
mes3Text.className = 'mes_text';
const pDlg1 = makeEl('p');
pDlg1.textContent = '“啊，抱歉。”莱欧斯说，眼神却没从背囊上移开，“你一个人下去？”';
const pDlg2 = makeEl('p');
pDlg2.textContent = '“他没买干粮。”齐尔查克用拇指朝莱欧斯那边比划了一下，声音干巴巴的，“别理他。”';
const pDlg3 = makeEl('p');
pDlg3.textContent = '玛露希尔深吸了一口气，压低声音冲着队长喊了一句：“莱欧斯！”';
const pNarr1 = makeEl('p');
pNarr1.textContent = '被称为莱欧斯的男人转过身，顺着半身人的视线看了过来。';
const pNarr2 = makeEl('p');
pNarr2.textContent = '大约是想起刚才那句“吃迷宫里的东西”可能已经传进了外人耳朵里。';
const thWrap = makeEl('div');
thWrap.className = 'TH-render';
thWrap.classList.add('TH-render');
const thPre = makeEl('pre');
thPre.textContent = '显示前端代码块<body><div class="mz-sb"></div><script>function 扫(){}</script>';
thWrap.appendChild(thPre);
[pDlg1, pDlg2, pDlg3, pNarr1, pNarr2, thWrap].forEach((c) => mes3Text.appendChild(c));
mes3Text.querySelector = (sel) => (sel && sel.includes('.TH-render') ? thWrap : null);
mes3.appendChild(mes3Text);
mes3.querySelector = (s) => (s === '.mes_text' ? mes3Text : null);

const mes4 = makeEl('div');
mes4.className = 'mes';
mes4.setAttribute('mesid', '4');
mes4.setAttribute('is_user', 'false');
const mes4Text = makeEl('div');
mes4Text.className = 'mes_text';
const rawBtn = makeEl('div');
rawBtn.textContent = '显示前端代码块<body>';
const rawPre = makeEl('pre');
rawPre.textContent = '<div class="mz-sb" data-sat="0"></div><script>function 扫(){}</script>';
mes4Text.appendChild(rawBtn);
mes4Text.appendChild(rawPre);
mes4.appendChild(mes4Text);
mes4.querySelector = (s) => (s === '.mes_text' ? mes4Text : null);

chatBox.appendChild(mes3);
chatBox.appendChild(mes4);
chatBox.querySelectorAll = (s) => (s === '.mes' ? [mes1, mes2, mes3, mes4] : []);
stat.人物 = {
  ...stat.人物,
  莱欧斯: { 身份: '战士', 好感: 20, 关系: '初遇', 同行: false },
  齐尔查克: { 身份: '锁匠', 好感: 15, 关系: '初遇', 同行: false },
  玛露希尔: { 身份: '法师', 好感: 10, 关系: '初遇', 同行: false },
};
im.刷新();
const imNpcRows = 遍历(imStream, (n) => n.className === 'im-dlg is-npc', []);
const imNpcSummary = imNpcRows.map((row) => ({
  spk: 全文(遍历(row, (n) => n.className === 'im-spk-tag', [])[0]),
  tx: 全文(遍历(row, (n) => n.className === 'im-bubble-npc', [])[0]),
}));
ok('自然小说体 3 句均准确匹配说话人且不丢半句',
  imNpcSummary.some((x) => x.spk === '莱欧斯' && x.tx.includes('啊，抱歉') && x.tx.includes('你一个人下去')) &&
  imNpcSummary.some((x) => x.spk === '齐尔查克' && x.tx.includes('他没买干粮') && x.tx.includes('别理他')) &&
  imNpcSummary.some((x) => x.spk === '玛露希尔' && x.tx.includes('深吸了一口气') && x.tx.includes('莱欧斯！')),
  imNpcSummary);
ok('非对白旁白与内嵌引用不误挂 NPC 头像',
  !imNpcSummary.some((x) => x.tx.includes('被称为莱欧斯的男人')) &&
  !imNpcSummary.some((x) => x.tx.includes('吃迷宫里的东西')));
const imStreamAll = 全文(imStream);
ok('过滤 TH-render / pre / 显示前端代码块<body> / mz-sb 源码（含纯代码块楼层）',
  !imStreamAll.includes('显示前端代码块') && !imStreamAll.includes('mz-sb') && !imStreamAll.includes('function 扫'));

/* HP 红色与分母对比度 + 快捷按钮（扎营/投掷） + 设置页暗骰池预览 */
const imStyleAll = 遍历(imRoot, (n) => n.tagName === 'STYLE', []).map((s) => s.textContent).join('\n');
ok('沉浸模式 HP 当前值使用朱绯红且分母提高对比度',
  imStyleAll.includes('.im-vg.hp .im-vg-n{color:var(--im-crimson)}') &&
  imStyleAll.includes('.im-vg-n small{font:700 12px/1 var(--display);color:var(--im-ivory-2);opacity:.84'));
const imComp = 遍历(imRoot, (n) => n.className === 'im-composer', [])[0];
const imCompRight = imComp ? 遍历(imComp, (n) => n.className === 'im-comp-right', [])[0] : null;
const imCompIcons = imCompRight ? 遍历(imCompRight, (n) => n.className === 'im-comp-ico', []) : [];
ok('沉浸模式底栏右侧依次为 扎营 / 投掷 / 发送',
  !!imCompRight && imCompIcons.length === 2 &&
  imCompRight.children[2] && imCompRight.children[2].className === 'im-send');
ok('宿主窗口挂载 __DMK_ACTIONS__ 供原生状态条调用',
  !!win.__DMK_ACTIONS__ && typeof win.__DMK_ACTIONS__.扎营 === 'function' && typeof win.__DMK_ACTIONS__.投掷 === 'function');
const imInputEl = 遍历(imRoot, (n) => n.className === 'im-input', [])[0];
if (imCompIcons[0] && imInputEl) {
  imInputEl.value = '';
  imCompIcons[0].click();
  ok('扎营填入中性行动语且不含「生火守夜」',
    imInputEl.value.includes('扎营休整') && !imInputEl.value.includes('生火守夜'));
}
if (imCompIcons[1]) {
  imCompIcons[1].click();
  const d100Pop = doc.getElementById('dmk-d100-pop');
  const d100Dice = d100Pop ? 遍历(d100Pop, (n) => n.className === 'qa-die-wrap', []) : [];
  ok('投掷打开双十面棱骰 D100 弹窗（仅 D100）', !!d100Pop && d100Dice.length === 2 && 全文(d100Pop).includes('D100'));
  const d100Close = d100Pop ? 遍历(d100Pop, (n) => n.className === 'qa-close', [])[0] : null;
  if (d100Close) d100Close.click();
  ok('关闭 D100 弹窗后清除 DOM', !doc.getElementById('dmk-d100-pop'));
}
/* 关闭原生抽屉不得注销 __DMK_ACTIONS__（避免原生状态条投掷按钮失效） */
const qaModSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'quick-actions.mjs'), 'utf8');
ok('D100 旋转骰 SVG 移除逐帧 drop-shadow 滤镜并启用 translate3d',
  !qaModSrc.includes('filter:drop-shadow(') && qaModSrc.includes('translate3d('));
api.开();
api.关();
ok('关闭原生抽屉后宿主快捷入口 __DMK_ACTIONS__ 仍可用',
  !!win.__DMK_ACTIONS__ && typeof win.__DMK_ACTIONS__.投掷 === 'function' && typeof win.__DMK_ACTIONS__.扎营 === 'function');
const imSetOpen2 = 遍历(imRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute('aria-label') === '设置', [])[0];
if (imSetOpen2) {
  imSetOpen2.click();
  const poolBox = 遍历(imRoot, (n) => n.className === 'dmk-pool-box', [])[0];
  const poolReroll = poolBox ? 遍历(poolBox, (n) => n.className === 'dmk-pool-reroll', [])[0] : null;
  ok('沉浸模式设置页含暗骰池预览与重摇按钮', !!poolBox && !!poolReroll);
  const imSetX2 = 遍历(imRoot, (n) => n.className === 'im-set-x', [])[0];
  if (imSetX2) imSetX2.click();
}

/* 返回原生模式时清理 data-dmk-mode 并恢复 */
const 原生钮 = 遍历(imRoot, (n) => n.tagName === 'BUTTON' && 全文(n).trim() === '原生', [])[0];
ok('顶栏存在原生切换按钮', !!原生钮);
原生钮.click();
ok('切回原生模式后移除 data-dmk-mode 且保存 native', !body.getAttribute('data-dmk-mode') && win.localStorage.getItem('dmk:mode') === 'native');

/* 10 张场景背景映射完整性 */
const 应有场景 = {
  岛: 'bg-island.webp', B1: 'bg-b1.webp', B2: 'bg-b2.webp', B3: 'bg-b3.webp',
  B4: 'bg-b4.webp', B5: 'bg-b5.webp', B6: 'bg-b6.webp', 黄金之乡: 'bg-golden.webp',
  B7: 'bg-b7.webp', B8: 'bg-b8.webp',
};
ok('场景背景映射包含全部 10 个键与 bg-*.webp 地址',
  Object.keys(应有场景).every((k) => String((imMod.场景背景映射 || {})[k] || '').endsWith('/file/manfan/' + 应有场景[k])));

/* 销毁清理 */
im.销毁();
ok('销毁沉浸模式后移除节点并清单例', !doc.getElementById('dmk-immersion') && !win.__DMK_IMMERSION__);
ok('销毁沉浸模式后解绑全部消息事件',
  (模拟ST事件.message_edited || []).length === 沉浸前事件计数.message_edited &&
  (模拟ST事件.message_deleted || []).length === 沉浸前事件计数.message_deleted &&
  (模拟ST事件.character_message_rendered || []).length === 沉浸前事件计数.character_message_rendered &&
  (模拟ST事件.user_message_rendered || []).length === 沉浸前事件计数.user_message_rendered &&
  (模拟ST事件.generation_ended || []).length === 沉浸前事件计数.generation_ended &&
  (模拟ST事件.stream_token_received || []).length === 沉浸前事件计数.stream_token_received);

/* B1：沉浸模式内嵌 Shadow DOM 向导挂载、主题同步、预置 initvar 与销毁 */
{
  const 原getVars = globalThis.getVariables;
  const 原qsa = chatBox.querySelectorAll;
  const mes0 = makeEl('div');
  mes0.className = 'mes';
  mes0.setAttribute('mesid', '0');
  mes0.setAttribute('is_user', 'false');
  const mes0Text = makeEl('div');
  mes0Text.className = 'mes_text';
  const mfSetup = makeEl('div');
  mfSetup.id = 'mf-setup';
  mes0Text.appendChild(mfSetup);
  mes0.appendChild(mes0Text);
  mes0.querySelector = (s) => (s === '.mes_text' ? mes0Text : (s === '#mf-setup' ? mfSetup : null));
  /* 模拟真机：stat_data 已自动初始化，但尚未发建档消息 */
  globalThis.getVariables = (opt) => (opt && opt.type === 'chat' ? {} : { stat_data: stat });
  chatBox.querySelectorAll = () => [mes0];
  let 挂载选项 = null;
  let 收到主题 = [];
  let 销毁次数 = 0;
  win.__DMK_SETUP_LOADER__ = {
    版本: 'test',
    挂载(el, opt) {
      挂载选项 = { el, opt };
      return {
        设定主题(t) { 收到主题.push(t); },
        销毁() { 销毁次数 += 1; },
      };
    },
  };
  const im2 = imMod.挂载沉浸();
  im2.显示();
  im2.切换页面('剧情');
  ok('即使 stat_data 已预填，仅 #0 未发建档消息仍挂载 B1 内嵌向导',
    !!挂载选项 && 挂载选项.opt.影子根 === true && 挂载选项.opt.内嵌 === true);
  const im2Root = doc.getElementById('dmk-immersion');
  ok('已移除顶部场景横幅且保留放大图标按钮',
    !!im2Root &&
    遍历(im2Root, (n) => String(n.className).includes('im-scene-banner'), []).length === 0 &&
    遍历(im2Root, (n) => String(n.className).includes('im-bg-view'), []).length === 1);
  const bgWrap2 = im2Root ? 遍历(im2Root, (n) => String(n.className).includes('im-backdrop'), [])[0] : null;
  ok('B2 场景亮度标记为 dark', !!bgWrap2 && bgWrap2.getAttribute('data-bg-tone') === 'dark');
  const bgBtn2 = im2Root ? 遍历(im2Root, (n) => String(n.className).includes('im-bg-view'), [])[0] : null;
  if (bgBtn2) bgBtn2.click();
  const bgLb = im2Root ? 遍历(im2Root, (n) => String(n.className).includes('dmk-lightbox'), [])[0] : null;
  const bgLbImg = bgLb ? 遍历(bgLb, (n) => n.tagName === 'IMG', [])[0] : null;
  ok('点击放大图标打开场景全图灯箱', !!bgLb && !!bgLbImg && String(bgLbImg.src).includes('bg-b2.webp'));
  const 主题钮 = im2Root ? 遍历(im2Root, (n) => n.className === 'im-theme-head', [])[0] : null;
  if (主题钮) 主题钮.click();
  ok('沉浸模式切主题会同步通知内嵌向导', 收到主题.length >= 1);
  const pagesSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'pages.mjs'), 'utf8');
  ok('灯箱顶栏随日/夜主题（不再用反色 --ribbon）',
    pagesSrc.includes('background:var(--slip);color:var(--ink);') && !pagesSrc.includes('padding:10px 14px;background:var(--ribbon)'));

  /* 已结识头像保持蓝绿（不挂 is-here），此刻在场保持红 */
  im2.切换页面('关系');
  const im2RelSecs = 遍历(im2Root, (n) => String(n.className).includes('dmk-rel-sec'), []);
  const knownSec = im2RelSecs.find((sec) => 全文(sec).includes('已结识'));
  const hereSec = im2RelSecs.find((sec) => 全文(sec).includes('此刻在场'));
  ok('关系页已结识卡片保留蓝绿（不带 is-here），此刻在场保留红（带 is-here）',
    !!knownSec && !!hereSec &&
    遍历(knownSec, (n) => String(n.className).includes('dmk-who is-here'), []).length === 0 &&
    遍历(hereSec, (n) => String(n.className).includes('dmk-who is-here'), []).length > 0);

  im2.销毁();
  ok('销毁沉浸模式会一并销毁内嵌向导', 销毁次数 === 1);

  /* 模拟真机 #0 iframe 壳（父文档看不到 #mf-setup，仅含 iframe 且 textContent 为空） */
  挂载选项 = null;
  const mes0Iframe = makeEl('div');
  mes0Iframe.className = 'mes';
  mes0Iframe.setAttribute('mesid', '0');
  mes0Iframe.setAttribute('is_user', 'false');
  const mes0IframeText = makeEl('div');
  mes0IframeText.className = 'mes_text';
  const iframeStub = makeEl('iframe');
  mes0IframeText.appendChild(iframeStub);
  mes0Iframe.appendChild(mes0IframeText);
  mes0Iframe.querySelector = (s) => (s === '.mes_text' ? mes0IframeText : (s.includes('iframe') ? iframeStub : null));
  chatBox.querySelectorAll = () => [mes0Iframe];
  const imIf = imMod.挂载沉浸();
  imIf.显示();
  imIf.切换页面('剧情');
  ok('真机 #0 iframe 壳（父文档无 #mf-setup）且 stat_data 已预填仍挂载 B1 向导',
    !!挂载选项 && 挂载选项.opt.影子根 === true && 挂载选项.opt.内嵌 === true);
  imIf.销毁();

  /* 已发建档消息且仅 #0：不显示查看原生提示 */
  chatBox.querySelectorAll = () => [mes0];
  globalThis.getVariables = (opt) => (opt && opt.type === 'chat' ? { 迷宫饭_已发建档消息: 1 } : { stat_data: stat });
  const im3 = imMod.挂载沉浸();
  im3.显示();
  im3.切换页面('剧情');
  const im3Root = doc.getElementById('dmk-immersion');
  const im3Text = im3Root ? 全文(im3Root) : '';
  ok('已发建档消息等待首楼时不再提示查看首楼（原生）',
    im3Text.includes('建档已完成') && !im3Text.includes('查看首楼（原生）'));
  const arMod = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs')).href);
  arMod.设本地包开关(win, false);
  const chainDefault = arMod.取图片候选链('file/manfan/world-s.webp', ['file/manfan/world.webp'], win);
  ok('默认图片候选链主图床居首且含 st-assets 备线',
    chainDefault[0] === 'https://cloudflare-imgbed-6au.pages.dev/file/manfan/world-s.webp' &&
    chainDefault.some((u) => u.includes('azoth8010/st-assets@main/cards/manfan/files/world-s.webp')) &&
    !chainDefault.some((u) => u.startsWith('/user/files/')));
  arMod.设本地包开关(win, true);
  const chainFull = arMod.取图片候选链('file/manfan/world-s.webp', ['file/manfan/world.webp'], win);
  ok('开启本地包后候选链本地优先且保留主图床与 st-assets 备线',
    chainFull[0] === '/user/files/manfan/world-s.webp' &&
    chainFull[1] === 'https://cloudflare-imgbed-6au.pages.dev/file/manfan/world-s.webp' &&
    chainFull.some((u) => u.includes('azoth8010/st-assets@main/cards/manfan/files/world-s.webp')) &&
    chainFull.includes('https://cloudflare-imgbed-6au.pages.dev/file/manfan/world.webp'));
  arMod.设本地包开关(win, false);
  const arBlock = arMod.构建离线与更新块({ doc, 元素: (t, c, x) => { const n = makeEl(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }, 提示: () => {}, win });
  const arTxt = 全文(arBlock);
  const arSwitches = 遍历(arBlock, (n) => n.tagName === 'BUTTON' && n.getAttribute('role') === 'switch', []);
  const swBefore = arSwitches[0] ? arSwitches[0].getAttribute('aria-checked') : '';
  if (arSwitches[0]) arSwitches[0].click();
  const swAfter = arSwitches[0] ? arSwitches[0].getAttribute('aria-checked') : '';
  if (arSwitches[0]) arSwitches[0].click();
  ok('离线与更新设置块移除备用图床与本地探测行、含一键离线缓存与默认关闭的自动更新滑块',
    arTxt.includes('离线资源与更新') &&
    arTxt.includes('检查更新') &&
    arTxt.includes('自动更新脚本') &&
    arTxt.includes('一键离线缓存') &&
    !arTxt.includes('探测本地') &&
    !arTxt.includes('优先本地') &&
    arTxt.includes('清空离线缓存') &&
    !arTxt.includes('备用图床') &&
    arSwitches.length === 2 &&
    swBefore === 'false' &&
    swAfter === 'true' &&
    arSwitches[1].getAttribute('aria-checked') === 'true' &&
    arMod.读自动更新开关(win) === false);
  const shellSrc = fs.readFileSync(path.join(TMP, 'apps', 'shell', 'index.mjs'), 'utf8');
  ok('原生设置页已移除图床与数据两行调试信息',
    !shellSrc.includes('cloudflare-imgbed（自建）') && !shellSrc.includes('MVU stat_data（只读）'));
  const origWinFetch = win.fetch;
  let lastProbeOpts = null;
  win.fetch = async (url, opts) => { lastProbeOpts = { url, opts }; return { ok: true, status: 200, headers: { get: () => 'text/html; charset=utf-8' } }; };
  const probeHtml = await arMod.探测本地目录(win);
  win.fetch = async () => ({ ok: true, status: 200, headers: { get: () => 'image/webp' } });
  const probeWebp = await arMod.探测本地目录(win);
  win.fetch = origWinFetch;
  ok('探测本地目录携带 same-origin 并拒绝 HTML 200 假阳性',
    !!lastProbeOpts && lastProbeOpts.opts && lastProbeOpts.opts.credentials === 'same-origin' &&
    !probeHtml.ok && probeWebp.ok);
  /* 回归：一键离线缓存增量跳过 + 字节/SHA 校验 */
  {
    const { createHash } = await import('node:crypto');
    const savedMap = new Map();
    const origIDB2 = win.indexedDB;
    const origFetch2 = win.fetch;
    const origCrypto = win.crypto;
    const goodBytes = Buffer.from('RIFF\x10\x00\x00\x00WEBPVP8 mock-ok-data');
    const goodSha = createHash('sha256').update(goodBytes).digest('hex');
    const skipBytes = Buffer.from('RIFF\x10\x00\x00\x00WEBPVP8 mock-skip-me');
    const skipSha = createHash('sha256').update(skipBytes).digest('hex');
    const badBytes = Buffer.from('RIFF\x05\x00\x00\x00BAD');
    savedMap.set('skip.webp', { key: 'skip.webp', blob: new Blob([skipBytes]), sha256: skipSha, size: skipBytes.length, at: 1 });
    savedMap.set('rescue.webp', { key: 'rescue.webp', blob: new Blob(['webp']), sha256: '', size: 4, at: 1 });
    win.indexedDB = {
      open: () => {
        const db = {
          objectStoreNames: { contains: () => true },
          transaction: () => {
            const tx = {
              oncomplete: null, onerror: null,
              objectStore: () => ({
                getAll: () => { const r = { result: Array.from(savedMap.values()) }; queueMicrotask(() => { r.onsuccess && r.onsuccess(); tx.oncomplete && tx.oncomplete(); }); return r; },
                count: () => { const r = { result: savedMap.size }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                get: (k) => { const r = { result: savedMap.get(k) }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                put: (rec) => { savedMap.set(rec.key, rec); queueMicrotask(() => tx.oncomplete && tx.oncomplete()); },
                delete: (k) => { savedMap.delete(k); },
              }),
            };
            return tx;
          },
        };
        const req = { result: db };
        queueMicrotask(() => req.onsuccess && req.onsuccess());
        return req;
      },
    };
    win.fetch = async (url) => {
      if (String(url).includes('manifest.json')) {
        return {
          ok: true,
          json: async () => ({
            schema: 1, repo: 'azoth8010/st-assets', card: 'manfan', version: '1.1.0',
            files: [
              { file: 'skip.webp', bytes: skipBytes.length, sha256: skipSha, group: 'core' },
              { file: 'good.webp', bytes: goodBytes.length, sha256: goodSha, group: 'core' },
              { file: 'bad.webp', bytes: 999, sha256: 'b'.repeat(64), group: 'core' },
            ],
          }),
        };
      }
      if (String(url).includes('good.webp')) return { ok: true, arrayBuffer: async () => goodBytes.buffer.slice(goodBytes.byteOffset, goodBytes.byteOffset + goodBytes.byteLength) };
      if (String(url).includes('bad.webp')) return { ok: true, arrayBuffer: async () => badBytes.buffer.slice(badBytes.byteOffset, badBytes.byteOffset + badBytes.byteLength) };
      return { ok: false, status: 404 };
    };
    const syncRes = await arMod.一键离线缓存(win, {});
    win.indexedDB = origIDB2;
    win.fetch = origFetch2;
    win.crypto = origCrypto;
    ok('一键离线缓存支持 SHA-256 增量跳过并拦截字节不符文件',
      syncRes.total === 3 && syncRes.skipped === 1 && syncRes.downloaded === 1 && syncRes.failed === 1 && savedMap.has('good.webp') && !savedMap.has('bad.webp'));
  }
  /* 回归：严格校验 window.fetch this 绑定 + 并发比较 builtAt 选取最新清单 + onload 写入缓存不报 Illegal invocation */
  {
    const savedMap = new Map();
    const origIDB3 = win.indexedDB;
    const origFetch3 = win.fetch;
    const origVers = win.__DMK_VERSIONS__;
    const oldSha = '1'.repeat(64);
    const newSha = '2'.repeat(64);
    const sampleBytes = new Blob([Buffer.from('RIFF\x18\x00\x00\x00WEBPVP8 strict-bind-ok')]);
    let illegalInvoked = false;
    let putCalled = false;
    win.__DMK_VERSIONS__ = {
      'azoth8010/st-frontend': { version: '1.1.0', sha256: oldSha, source: 'pin' },
    };
    win.indexedDB = {
      open: () => {
        const db = {
          objectStoreNames: { contains: () => true },
          transaction: () => {
            const tx = {
              oncomplete: null, onerror: null,
              objectStore: () => ({
                get: (k) => { const r = { result: savedMap.get(k) }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                put: (rec) => { putCalled = true; savedMap.set(rec.key, rec); queueMicrotask(() => tx.oncomplete && tx.oncomplete()); },
                count: () => { const r = { result: savedMap.size }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                getAll: () => { const r = { result: Array.from(savedMap.values()) }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                delete: (k) => { savedMap.delete(k); },
              }),
            };
            return tx;
          },
        };
        const req = { result: db };
        queueMicrotask(() => req.onsuccess && req.onsuccess());
        return req;
      },
    };
    win.fetch = async function (url) {
      if (this !== win) {
        illegalInvoked = true;
        throw new TypeError("Failed to execute 'fetch' on 'Window': Illegal invocation");
      }
      const u = String(url);
      if (u.includes('manifest.json')) {
        const m = u.match(/gh\/([^@/]+(?:\/[^@/]+)?)/);
        const repoName = m ? m[1] : (u.includes('st-frontend') ? 'azoth8010/st-frontend' : (u.includes('jinshouzhi') ? 'azoth8010/jinshouzhi' : 'azoth8010/st-setup'));
        if (u.includes('testingcf.jsdelivr.net')) {
          return { ok: true, json: async () => ({ schema: 1, repo: repoName, version: '1.1.0', builtAt: 1000, artifacts: { manfan: { file: 'dist/manfan.bundle.js', bytes: 100, sha256: oldSha } } }) };
        }
        if (u.includes('cdn.jsdelivr.net')) {
          return { ok: true, json: async () => ({ schema: 1, repo: repoName, version: '1.1.1', builtAt: 2000, artifacts: { manfan: { file: 'dist/manfan.bundle.js', bytes: 200, sha256: newSha } } }) };
        }
        return { ok: false, status: 503 };
      }
      if (u.includes('strict-bind.webp')) {
        return { ok: true, blob: async () => sampleBytes };
      }
      return { ok: false, status: 404 };
    };
    const arModStrict = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs')).href + '?strict=1');
    const updRes = await arModStrict.检查远端更新(win);
    const sfItem = updRes.items.find((x) => x.repo === 'azoth8010/st-frontend');
    arModStrict.设本地包开关(win, false);
    arModStrict.设图片缓存开关(win, true);
    const strictImg = makeEl('img');
    arModStrict.挂载弹性图(strictImg, 'https://cloudflare-imgbed-6au.pages.dev/file/manfan/strict-bind.webp', { win });
    await new Promise((r) => setTimeout(r, 15));
    if (typeof strictImg.onload === 'function') strictImg.onload();
    await new Promise((r) => setTimeout(r, 40));
    win.indexedDB = origIDB3;
    win.fetch = origFetch3;
    win.__DMK_VERSIONS__ = origVers;
    ok('严格 window.fetch this 绑定下检查远端更新并发取最新 builtAt 且写缓存图正常落盘',
      !illegalInvoked &&
      !!sfItem && sfItem.status === 'update' && sfItem.remoteVersion === '1.1.1' && sfItem.remoteSha === newSha.slice(0, 7) &&
      putCalled && savedMap.has('strict-bind.webp'),
      { illegalInvoked, sfItem, putCalled, hasKey: savedMap.has('strict-bind.webp'), src: strictImg.src });
  }
  /* 回归：默认关闭自动更新 + 手动检查更新后一键升级脚本验签写入 IndexedDB bundles（含纯 JS SHA-256 兜底） */
  {
    const { createHash } = await import('node:crypto');
    const savedBundles = new Map();
    const origIDB4 = win.indexedDB;
    const origFetch4 = win.fetch;
    const origCrypto4 = win.crypto;
    const origVers4 = win.__DMK_VERSIONS__;
    const payloadBuf = Buffer.from('export const ok=1;//bundle-upgrade-test');
    const payloadSha = createHash('sha256').update(payloadBuf).digest('hex');
    const oldSha = '0'.repeat(64);
    win.__DMK_VERSIONS__ = {
      'azoth8010/st-frontend': { version: '1.1.0', sha256: oldSha, source: 'pin' },
    };
    win.crypto = undefined; // 强制走纯 JS SHA-256 兜底
    win.indexedDB = {
      open: () => {
        const db = {
          objectStoreNames: { contains: () => true },
          transaction: () => {
            const tx = {
              oncomplete: null, onerror: null,
              objectStore: () => ({
                put: (rec) => { savedBundles.set(rec.key, rec); queueMicrotask(() => tx.oncomplete && tx.oncomplete()); },
              }),
            };
            return tx;
          },
        };
        const req = { result: db };
        queueMicrotask(() => req.onsuccess && req.onsuccess());
        return req;
      },
    };
    win.fetch = async function (url) {
      if (this !== win) throw new TypeError("Failed to execute 'fetch' on 'Window': Illegal invocation");
      const u = String(url);
      if (u.includes('manifest.json')) {
        if (u.includes('st-frontend')) {
          if (u.includes('testingcf.jsdelivr.net')) {
            return { ok: true, json: async () => ({ schema: 1, repo: 'azoth8010/st-frontend', version: '1.1.0', builtAt: 1000, artifacts: { manfan: { file: 'dist/manfan.bundle.js', bytes: 10, sha256: oldSha } } }) };
          }
          if (u.includes('cdn.jsdelivr.net')) {
            return { ok: true, json: async () => ({ schema: 1, repo: 'azoth8010/st-frontend', version: '1.1.2', builtAt: 2000, artifacts: { manfan: { file: 'dist/manfan.bundle.js', bytes: payloadBuf.length, sha256: payloadSha } } }) };
          }
        }
        return { ok: false, status: 404 };
      }
      if (u.includes('manfan.bundle.js') && u.includes('cdn.jsdelivr.net')) {
        return { ok: true, arrayBuffer: async () => payloadBuf.buffer.slice(payloadBuf.byteOffset, payloadBuf.byteOffset + payloadBuf.byteLength) };
      }
      return { ok: false, status: 404 };
    };
    const arModUpg = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs')).href + '?upg=1');
    arModUpg.设自动更新开关(win, false);
    const upd2 = await arModUpg.检查远端更新(win);
    const upgRes = await arModUpg.升级远端脚本(win, upd2.items);
    const stored = savedBundles.get('azoth8010/st-frontend');
    win.indexedDB = origIDB4;
    win.fetch = origFetch4;
    win.crypto = origCrypto4;
    win.__DMK_VERSIONS__ = origVers4;
    ok('默认关闭自动更新且手动升级脚本在无 crypto.subtle 时仍用纯 JS SHA-256 验签并写入 bundles',
      arModUpg.读自动更新开关(win) === false &&
      upgRes.ok && upgRes.updated === 1 && upgRes.failed === 0 &&
      !!stored && stored.sha256 === payloadSha && stored.builtAt === 2000 && stored.bytes.byteLength === payloadBuf.length,
      { upgRes, hasStored: !!stored, shaOk: stored && stored.sha256 === payloadSha, builtAt: stored && stored.builtAt });

    /* 回归：当前楼层未运行 st-setup（__DMK_VERSIONS__ 缺失）时，检查远端更新应回退读取 IDB bundles 并识别旧版为 update */
    const oldSetupSha = 'a'.repeat(64);
    const newSetupSha = 'b'.repeat(64);
    const origIDB5 = win.indexedDB;
    const origFetch5 = win.fetch;
    const origVers5 = win.__DMK_VERSIONS__;
    win.__DMK_VERSIONS__ = {};
    win.indexedDB = {
      open: () => {
        const dbObj = {
          objectStoreNames: { contains: () => true },
          transaction: () => ({
            objectStore: () => ({
              get: (k) => {
                const r = {
                  result: k === 'azoth8010/st-setup'
                    ? { key: k, version: '1.1.0', sha256: oldSetupSha, builtAt: 1000, bytes: new Uint8Array([1, 2, 3]) }
                    : undefined,
                };
                queueMicrotask(() => r.onsuccess && r.onsuccess());
                return r;
              },
            }),
          }),
        };
        const req = { result: dbObj };
        queueMicrotask(() => req.onsuccess && req.onsuccess());
        return req;
      },
    };
    win.fetch = async (url) => {
      const u = String(url);
      if (u.includes('azoth8010/st-setup') && u.includes('manifest.json')) {
        return { ok: true, json: async () => ({ schema: 1, repo: 'azoth8010/st-setup', version: '1.2.1', builtAt: 2000, artifacts: { manfan: { file: 'dist/manfan.bundle.js', bytes: 10, sha256: newSetupSha } } }) };
      }
      return { ok: false, status: 404 };
    };
    const arModFb = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs')).href + '?fb=1');
    const updFb = await arModFb.检查远端更新(win);
    const setupFb = updFb.items.find((x) => x.repo === 'azoth8010/st-setup');
    win.indexedDB = origIDB5;
    win.fetch = origFetch5;
    win.__DMK_VERSIONS__ = origVers5;
    ok('组件未在当前楼层运行时检查远端更新回退读 IDB bundles 识别旧版并标记 update',
      !!setupFb && setupFb.localVersion === '1.1.0' && setupFb.localSha === oldSetupSha.slice(0, 7) &&
      setupFb.localSource === 'idb-cached' && setupFb.status === 'update' && setupFb.remoteVersion === '1.2.1',
      { setupFb });

    /* 回归：manifest 顶层 version/builtAt 被他卡抬高时，优先采用 artifacts.manfan 自身字段；旧格式回退顶层 */
    const origFetch6 = win.fetch;
    const origVers6 = win.__DMK_VERSIONS__;
    const mfLocalSha = 'c'.repeat(64);
    const mfOldSha = 'd'.repeat(64);
    const mfNewSha = 'e'.repeat(64);
    win.__DMK_VERSIONS__ = {
      'azoth8010/st-frontend': { version: '1.3.2', sha256: mfLocalSha, source: 'pin' },
    };
    win.fetch = async (url) => {
      const u = String(url);
      if (u.includes('azoth8010/st-frontend') && u.includes('manifest.json')) {
        if (u.includes('testingcf.jsdelivr.net')) {
          return {
            ok: true,
            json: async () => ({
              schema: 1,
              repo: 'azoth8010/st-frontend',
              version: '9.9.9',
              builtAt: 999999,
              artifacts: {
                manfan: { file: 'dist/manfan.bundle.js', version: '1.3.3', bytes: 100, sha256: mfNewSha, builtAt: 2000 },
              },
            }),
          };
        }
        if (u.includes('cdn.jsdelivr.net')) {
          return {
            ok: true,
            json: async () => ({
              schema: 1,
              repo: 'azoth8010/st-frontend',
              version: '1.3.0',
              builtAt: 1000,
              artifacts: {
                manfan: { file: 'dist/manfan.bundle.js', bytes: 100, sha256: mfOldSha },
              },
            }),
          };
        }
        if (u.includes('azoth8010/st-setup') && u.includes('manifest.json')) {
          return {
            ok: true,
            json: async () => ({
              schema: 1,
              repo: 'azoth8010/st-setup',
              version: '1.2.4',
              builtAt: 1500,
              artifacts: {
                manfan: { file: 'dist/manfan.bundle.js', bytes: 100, sha256: mfOldSha },
              },
            }),
          };
        }
      }
      return { ok: false, status: 404 };
    };
    const arModPerCard = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs')).href + '?percard=1');
    const updPerCard = await arModPerCard.检查远端更新(win);
    const sfPerCard = updPerCard.items.find((x) => x.repo === 'azoth8010/st-frontend');
    const distMf = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
    win.fetch = origFetch6;
    win.__DMK_VERSIONS__ = origVers6;
    ok('检查远端更新优先采用 artifacts.manfan 的独立 version/builtAt 且兼容旧顶层结构',
      !!sfPerCard && sfPerCard.remoteVersion === '1.3.3' && sfPerCard.remoteBuiltAt === 2000 && sfPerCard.remoteSha === mfNewSha.slice(0, 7) &&
      !!distMf.artifacts.manfan.version && distMf.artifacts.manfan.builtAt > 0 &&
      !!distMf.artifacts.cyberwuxia.version && distMf.artifacts.cyberwuxia.builtAt > 0,
      { sfPerCard, manfan: distMf.artifacts.manfan, cyberwuxia: distMf.artifacts.cyberwuxia });
  }
  const origIDB = win.indexedDB;
  const fakeBlob = new Blob(['webp']);
  let createdBlobCount = 0;
  const origCreateObj = win.URL && win.URL.createObjectURL;
  if (!win.URL) win.URL = {};
  win.URL.createObjectURL = (b) => { createdBlobCount += 1; return 'blob:mock/' + createdBlobCount; };
  win.URL.revokeObjectURL = () => {};
  win.indexedDB = {
    open: () => {
      const req = { result: { objectStoreNames: { contains: () => true }, transaction: () => ({ objectStore: () => ({ get: () => { const r = { result: { key: 'rescue.webp', blob: fakeBlob } }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; } }) }) } };
      queueMicrotask(() => req.onsuccess && req.onsuccess());
      return req;
    },
  };
  arMod.设本地包开关(win, true);
  arMod.设图片缓存开关(win, true);
  const rescueImg = makeEl('img');
  let rescueFailed = false;
  arMod.挂载弹性图(rescueImg, 'file/manfan/rescue.webp', { win, 回调失败: () => { rescueFailed = true; } });
  // 本地 + 主图床 + st-assets 双备线全部失败后应回退 IndexedDB 缓存 blob 而不是直接报错
  const rescueChainLen = arMod.取图片候选链('file/manfan/rescue.webp', [], win).length;
  for (let i = 0; i < rescueChainLen; i++) rescueImg.onerror();
  await new Promise((r) => setTimeout(r, 20));
  arMod.设本地包开关(win, false);
  win.indexedDB = origIDB;
  if (origCreateObj) win.URL.createObjectURL = origCreateObj;
  ok('挂载弹性图在本地与线上均失败后仍能从 IndexedDB 缓存兜底恢复',
    !rescueFailed && String(rescueImg.src || '').startsWith('blob:mock/'));

  // 回归：默认线上模式下优先读 IndexedDB 缓存（零网络请求），缓存图损坏时自动回退主图床
  win.indexedDB = { open: () => ({}) };
  arMod.设本地包开关(win, false);
  arMod.设图片缓存开关(win, true);
  const cacheFirstImg = makeEl('img');
  arMod.挂载弹性图(cacheFirstImg, 'file/manfan/rescue.webp', { win });
  await new Promise((r) => setTimeout(r, 20));
  const hitBlob = String(cacheFirstImg.src || '').startsWith('blob:mock/');
  if (typeof cacheFirstImg.onerror === 'function') cacheFirstImg.onerror();
  const fellBackToPrimary = cacheFirstImg.src === 'https://cloudflare-imgbed-6au.pages.dev/file/manfan/rescue.webp';
  win.indexedDB = origIDB;
  ok('默认模式优先从 IndexedDB 秒开图片，缓存图损坏自动回退主图床',
    hitBlob && fellBackToPrimary);

  /* P1/P2 回归：清空离线缓存删 dmk:cdn:mvu_zod、退回卡内版本、IDB onversionchange/onclose 与双倍流量防呆 */
  const arSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'asset-resilience.mjs'), 'utf8');
  ok('清空离线缓存清理正确的 dmk:cdn:mvu_zod 键名且不再残留错误键 dmk:cdn:zod',
    arSrc.includes("'dmk:cdn:mvu_zod'") && !arSrc.includes("'dmk:cdn:zod'"));
  ok('asset-resilience 支持退回卡内锁版、onversionchange/onclose、字节上限与 4 源 st-assets',
    arSrc.includes('export async function 退回卡内锁版') &&
    arSrc.includes('退回卡内版本') &&
    arSrc.includes('db.onversionchange') &&
    arSrc.includes('db.onclose') &&
    arSrc.includes('MAX_IMG_BYTES') &&
    arSrc.includes('cdn.jsdelivr.net') &&
    arSrc.includes('fastly.jsdelivr.net') &&
    arSrc.includes('isMainHost && fn') &&
    arSrc.includes('ASSETS_FALLBACK_HOSTS.map(') &&
    arSrc.includes('最近清单项 = null;\n    Object.keys(缓存补录)') &&
    arSrc.includes('绘版本(null);'));

  im3.销毁();

  /* P0/P1 回归：tokens 收敛、手机多行输入、setup:done 不报错、内嵌向导滚顶不弹 jumpBottom、dice 切卡隔离与销毁 */
  const imSrc = [
    fs.readFileSync(path.join(TMP, 'apps', 'immersion', 'styles.mjs'), 'utf8'),
    fs.readFileSync(path.join(TMP, 'apps', 'immersion', 'helpers.mjs'), 'utf8'),
    fs.readFileSync(path.join(TMP, 'apps', 'immersion', 'index.mjs'), 'utf8'),
  ].join('\n');
  ok('tokens 收敛到 #dmk-root，不定义全局 :root 与裸通配动画覆盖',
    仓库侧令牌.includes('#dmk-root, [data-dmk-tokens]') &&
    !仓库侧令牌.includes(':root {') &&
    !仓库侧令牌.includes('\n  *, *::before, *::after'));
  ok('沉浸模式 setup:done 改为调用 刷新全部(true)，不再调不存在的 交互.刷新',
    !imSrc.includes('交互.刷新(') && imSrc.includes('刷新全部(true)'));
  ok('手机端沉浸输入框支持多行自增与滚动（不锁死单行裁切）',
    imSrc.includes('max-height:84px') && imSrc.includes('overflow-y:auto') && !imSrc.includes('max-height:34px'));
  ok('沉浸模式移除 Google Fonts 直连，改用多源 @fontsource 降级',
    !imSrc.includes('fonts.googleapis.com') && imSrc.includes('@fontsource/crimson-pro'));
  ok('沉浸模式缓存已知角色名列表并透传解析对白行',
    imSrc.includes('角色名单缓存键') && imSrc.includes('预设名单 || 收集已知角色名'));
  ok('沉浸模式流式期合并为单调度器并仅重算末楼指纹',
    imSrc.includes('流式活跃截止') && imSrc.includes('渲染故事流(交互.读(), false, true)') && imSrc.includes('仅末楼 && 重叠长 === slice.length && 重叠长 > 0'));
  ok('沉浸模式过滤 .mz-var 与「变量结算 · 完成」避免漏进剧情流',
    imSrc.includes("'mz-var'") && imSrc.includes('变量结算'));
  ok('沉浸模式地点名取消单行省略与负左外边距（避免 4 字折行）并加大角色台词字号',
    !imSrc.includes('.im-loc-text{\n  display:inline-block;max-width:100%;align-self:flex-start;\n  font:900 22px/1.12 var(--display);color:var(--im-ivory);letter-spacing:.03em;\n  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;') &&
    imSrc.includes('padding:1px 10px 2px 4px;margin:0;') &&
    !imSrc.includes('overflow-wrap:anywhere') &&
    imSrc.includes('.im-bubble-npc p{margin:0;font:600 17px/1.72') &&
    imSrc.includes('.im-dlg-act{color:var(--im-muted);font-size:13.5px;font-weight:400}'));
  const qaSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'quick-actions.mjs'), 'utf8');
  ok('快掷样式注入在已存在旧 style 时自动覆写更新（免 F5 残留旧样式致十面骰变黑）',
    qaSrc.includes('if (old.textContent !== 快捷样式) old.textContent = 快捷样式;'));
  ok('快掷 D100 大失败统一为固定 96–00（不再显示线<50不确定文案）',
    qaSrc.includes("if (v >= 96) return { cls: 'is-fumble', text: '大失败'") && !qaSrc.includes('线<50'));
  ok('快掷 D100 使用五面立体十面骰与 640ms 双骰同步纯 CSS GPU 自转动画（无定格光晕）',
    qaSrc.includes('qa-d10-front') &&
    qaSrc.includes('qa-d10-outline') &&
    qaSrc.includes('@keyframes qaSpinSvgL') &&
    qaSrc.includes('@keyframes qaSpinSvgR') &&
    qaSrc.includes('640ms cubic-bezier(.18,.88,.32,1)') &&
    !qaSrc.includes('d10-pulse') &&
    !qaSrc.includes('durT = 860'));
  ok('料理图鉴未制作过的原作菜显示「未解锁」标签',
    pagesSrc.includes("元素('span', 'lk', '未解锁')"));
  ok('沉浸模式移除 .im-floor content-visibility:auto 避免 scrollHeight 跳变导致滚回顶部',
    !imSrc.includes('content-visibility:auto;contain-intrinsic-size:0 160px;'));

  /* 回归：沉浸楼层分档（5/10/20/50，默认 10）、增量追加不清空旧楼、切页与切模式保位不回顶 */
  {
    const 造多楼 = (n) => Array.from({ length: n }, (_, i) => {
      const m = makeEl('div');
      m.className = 'mes';
      m.setAttribute('mesid', String(i + 1));
      m.setAttribute('is_user', i % 2 === 0 ? 'true' : 'false');
      const mt = makeEl('div');
      mt.className = 'mes_text';
      mt.appendChild(doc.createTextNode('楼层内容 ' + (i + 1)));
      m.appendChild(mt);
      m.querySelector = (s) => (s === '.mes_text' ? mt : null);
      return m;
    });
    const list12 = 造多楼(12);
    chatBox.querySelectorAll = () => list12;
    globalThis.getVariables = () => ({ stat_data: stat });
    win.localStorage.removeItem('dmk:immersion:pageSize');
    const imSc = imMod.挂载沉浸();
    imSc.显示();
    imSc.切换页面('剧情');
    const scRoot = doc.getElementById('dmk-immersion');
    const scStream = scRoot ? 遍历(scRoot, (n) => String(n.className).includes('im-stream') && !String(n.className).includes('wrap'), [])[0] : null;
    const floors10 = scStream ? 遍历(scStream, (n) => String(n.className).includes('im-floor'), []) : [];
    const more10 = scStream ? 遍历(scStream, (n) => n.className === 'im-load-more', [])[0] : null;
    ok('沉浸模式默认显示 10 层楼并提示剩余 2 楼',
      imSc.状态.每页楼数 === 10 && floors10.length === 10 && !!more10 && 全文(more10).includes('剩余 2 楼'),
      { per: imSc.状态.每页楼数, len: floors10.length, more: more10 ? 全文(more10) : null });

    /* 设置弹窗切换楼层分档 5 / 10 / 20 / 50 */
    const setBtnSc = 遍历(scRoot, (n) => n.tagName === 'BUTTON' && String(n.className).includes('is-set'), [])[0];
    if (setBtnSc) setBtnSc.click();
    const segBtns = 遍历(scRoot, (n) => n.className === 'im-set-seg', []);
    ok('沉浸设置页提供 5 / 10 / 20 / 50 楼层快捷分档且默认选中 10',
      segBtns.map((b) => b.textContent).join(',') === '5,10,20,50' &&
      segBtns[1] && segBtns[1].getAttribute('aria-pressed') === 'true',
      { hasSetBtn: !!setBtnSc, segs: segBtns.map((b) => b.textContent + ':' + b.getAttribute('aria-pressed')) });
    if (segBtns[0]) segBtns[0].click();
    const floors5 = scStream ? 遍历(scStream, (n) => String(n.className).includes('im-floor'), []) : [];
    ok('切换至 5 层后立即生效并写入 localStorage',
      imSc.状态.每页楼数 === 5 && win.localStorage.getItem('dmk:immersion:pageSize') === '5' && floors5.length === 5);
    const setXSc = 遍历(scRoot, (n) => n.className === 'im-set-x', [])[0];
    if (setXSc) setXSc.click();

    /* 新增一条消息走增量追加：旧楼 DOM 节点复用不被清空，且滚到底部不回顶 */
    scStream.scrollHeight = 1200;
    scStream.clientHeight = 500;
    scStream.scrollTop = 700;
    const keptFloorNode = floors5[floors5.length - 1];
    const extraM = 造多楼(1)[0];
    extraM.setAttribute('mesid', '13');
    extraM.querySelector('.mes_text').children[0].textContent = '最新一楼 13';
    extraM.querySelector('.mes_text').children[0]._text = '最新一楼 13';
    list12.push(extraM);
    imSc.切换页面('剧情');
    const floorsAfter = 遍历(scStream, (n) => String(n.className).includes('im-floor'), []);
    ok('新消息追加复用旧楼节点且保持滚在底部（不回顶）',
      floorsAfter.length === 5 && floorsAfter[floorsAfter.length - 2] === keptFloorNode && scStream.scrollTop === 1200);

    /* 翻看旧楼时切去其他页再回剧情、切原生再切沉浸：恢复原滚动位置而非回顶 0 */
    scStream.scrollHeight = 1400;
    scStream.clientHeight = 500;
    scStream.scrollTop = 320;
    scStream.dispatchEvent({ type: 'scroll' });
    imSc.切换页面('背包');
    scStream.scrollTop = 0;
    imSc.切换页面('剧情');
    ok('翻看旧楼时切去其他页再回剧情，恢复原滚动位置而非回顶 0', scStream.scrollTop === 320);

    imSc.隐藏();
    scStream.scrollTop = 0;
    imSc.显示();
    ok('翻看旧楼时切原生再回沉浸，恢复原滚动位置而非回顶 0', scStream.scrollTop === 320);

    /* 在底部状态切页/切模式保持贴底 */
    scStream.scrollTop = 900;
    scStream.dispatchEvent({ type: 'scroll' });
    imSc.切换页面('关系');
    scStream.scrollTop = 0;
    imSc.切换页面('剧情');
    ok('在底部切去其他页再回剧情保持贴底', scStream.scrollTop === 1400);
    imSc.隐藏();
    scStream.scrollTop = 0;
    imSc.显示();
    ok('在底部切原生再回沉浸保持贴底', scStream.scrollTop === 1400);

    win.localStorage.removeItem('dmk:immersion:pageSize');
    imSc.销毁();
  }

  chatBox.querySelectorAll = () => [mes0];
  globalThis.getVariables = 原getVars;
  const imWiz = imMod.挂载沉浸();
  imWiz.显示();
  imWiz.切换页面('剧情');
  const imWizRoot = doc.getElementById('dmk-immersion');
  const wizStream = imWizRoot ? 遍历(imWizRoot, (n) => String(n.className).includes('im-stream'), [])[0] : null;
  const wizJump = imWizRoot ? 遍历(imWizRoot, (n) => String(n.className).includes('im-jump-bottom'), [])[0] : null;
  if (wizStream) {
    wizStream.scrollHeight = 1600;
    wizStream.clientHeight = 600;
    wizStream.scrollTop = 40;
    wizStream.dispatchEvent({ type: 'scroll' });
  }
  ok('内嵌向导在顶部滚动时不显示「回到最新 ↓」浮条', !!wizJump && !wizJump.classList.contains('is-on'));
  const wizHost = imWizRoot ? 遍历(imWizRoot, (n) => String(n.className).includes('im-wizard-host'), [])[0] : null;
  let doneThrew = false;
  try { if (wizHost) wizHost.dispatchEvent({ type: 'setup:done' }); } catch (e) { doneThrew = true; }
  ok('触发内嵌向导 setup:done 回调不抛错', !doneThrew);
  imWiz.销毁();

  /* 回归：alternate_greetings 预制开场白（#0 含大段正文 + 状态栏 iframe + stat_data 就绪，未发建档消息）不得误弹向导 */
  {
    const ag0 = makeEl('div');
    ag0.className = 'mes';
    ag0.setAttribute('mesid', '0');
    ag0.setAttribute('is_user', 'false');
    const ag0Text = makeEl('div');
    ag0Text.className = 'mes_text';
    const ag0Long = '海风翻过梅里尼村低矮的石墙，吹散广场角落滞留的潮气。上午的阳光斜落在墓园中央的灰白石门上，门楣原有的雕纹已被海风磨平，门洞下的石阶一路向下收窄，没入清冷的阴影。石墙边钉着几块旧木牌，贴着失踪者名单、寄存价目表和边角微翘的告示。'.repeat(2);
    ag0Text.appendChild(doc.createTextNode(ag0Long));
    const fakeIframe = makeEl('iframe');
    ag0Text.appendChild(fakeIframe);
    ag0.appendChild(ag0Text);
    ag0.querySelector = (s) => (s === '.mes_text' ? ag0Text : (s.includes('iframe') ? fakeIframe : null));
    let agMountCount = 0;
    win.__DMK_SETUP_LOADER__ = {
      版本: 'test',
      挂载() { agMountCount += 1; return { 设定主题() {}, 销毁() {} }; },
    };
    globalThis.getVariables = (opt) => (opt && opt.type === 'chat' ? {} : { stat_data: stat });
    chatBox.querySelectorAll = () => [ag0];
    const imAg = imMod.挂载沉浸();
    imAg.显示();
    imAg.切换页面('剧情');
    const imAgRoot = doc.getElementById('dmk-immersion');
    const agHasWiz = imAgRoot ? 遍历(imAgRoot, (n) => String(n.className).includes('im-wizard-host'), []).length > 0 : false;
    const agHasStory = imAgRoot ? 全文(imAgRoot).includes('梅里尼村') : false;
    ok('预制开场白 #0（大段正文 + 状态栏 iframe + 变量就绪）直接渲染剧情且不误弹向导',
      agMountCount === 0 && !agHasWiz && agHasStory,
      { agMountCount, agHasWiz, agHasStory });
    imAg.销毁();

    /* 回归：真实宿主 #0 向导带时间戳/按钮/.TH-render/<script>/mf-precheck 长噪音时仍必须挂载向导 */
    const wz0 = makeEl('div');
    wz0.className = 'mes';
    wz0.setAttribute('mesid', '0');
    wz0.setAttribute('is_user', 'false');
    const wzMeta = makeEl('div');
    wzMeta.appendChild(doc.createTextNode('迷宫饭 December 28, 2026 7:27 PM '.repeat(5)));
    wz0.appendChild(wzMeta);
    const wzText = makeEl('div');
    wzText.className = 'mes_text';
    const thWrap = makeEl('div');
    thWrap.className = 'TH-render';
    thWrap.appendChild(doc.createTextNode('正在载入脚本与页面内容，请稍候片刻...'.repeat(8)));
    wzText.appendChild(thWrap);
    wz0.appendChild(wzText);
    wz0.querySelector = (s) => (s === '.mes_text' ? wzText : (s.includes('.TH-render') ? thWrap : null));
    let wzMountCount = 0;
    win.__DMK_SETUP_LOADER__ = {
      版本: 'test',
      挂载() { wzMountCount += 1; return { 设定主题() {}, 销毁() {} }; },
    };
    chatBox.querySelectorAll = () => [wz0];
    const imWz2 = imMod.挂载沉浸();
    imWz2.显示();
    imWz2.切换页面('剧情');
    ok('向导 #0 外壳带时间戳与 TH-render 长噪音（且 stat_data 已预填）仍正常挂载内嵌向导',
      wzMountCount === 1,
      { wzMountCount });
    imWz2.销毁();
  }

  const diceMod = await import(pathToFileURL(path.join(TMP, 'dice.mjs')).href);
  let injectCount = 0;
  let uninjectCount = 0;
  globalThis.injectPrompts = () => { injectCount += 1; };
  globalThis.uninjectPrompts = () => { uninjectCount += 1; };
  globalThis.insertOrAssignVariables = () => {};
  win.tavern_events.MESSAGE_SENT = 'message_sent';
  模拟上下文.characterId = 0;
  diceMod.销毁骰子();
  diceMod.挂载骰子();
  (模拟ST事件['message_sent'] || []).forEach((fn) => fn());
  const hitOwn = injectCount;
  模拟上下文.characterId = 1;
  (模拟ST事件['chat_changed'] || []).forEach((fn) => fn());
  (模拟ST事件['message_sent'] || []).forEach((fn) => fn());
  const hitOther = injectCount - hitOwn;
  diceMod.销毁骰子();
  ok('dice.js 本卡发消息正常注入、切到别的角色卡后不跨卡注入', hitOwn === 1 && hitOther === 0, [hitOwn, hitOther]);
  ok('销毁骰子() 完整解绑 MESSAGE_SENT 并撤注入', (模拟ST事件['message_sent'] || []).length === 0 && uninjectCount >= 1);
  模拟上下文.characterId = 0;

  delete win.__DMK_SETUP_LOADER__;
  chatBox.querySelectorAll = 原qsa;
  globalThis.getVariables = 原getVars;
}

/* ==================== M1-a 零外链 WebAudio 音频层测试 ==================== */
{
  const audioMod = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'audio.mjs')).href);

  let acCreated = 0;
  let acClosed = 0;
  let acSuspended = 0;
  let acResumed = 0;
  let oscCreated = 0;
  let bufSrcCreated = 0;
  let disconnectedCount = 0;

  class MockAudioContext {
    constructor() {
      acCreated += 1;
      this.state = 'running';
      this.sampleRate = 44100;
      this.currentTime = 1.0;
      this.destination = { _dest: true };
    }
    _param(v) {
      return {
        value: v,
        setValueAtTime(val) { this.value = val; },
        linearRampToValueAtTime(val) { this.value = val; },
        exponentialRampToValueAtTime(val) { this.value = val; },
        cancelScheduledValues() {},
      };
    }
    createGain() {
      return { gain: this._param(1), connect() {}, disconnect() { disconnectedCount += 1; } };
    }
    createOscillator() {
      oscCreated += 1;
      return {
        type: 'sine',
        frequency: this._param(440),
        connect() {},
        disconnect() { disconnectedCount += 1; },
        start() {},
        stop() { if (typeof this.onended === 'function') this.onended(); },
      };
    }
    createBiquadFilter() {
      return {
        type: 'lowpass',
        frequency: this._param(350),
        Q: this._param(1),
        connect() {},
        disconnect() { disconnectedCount += 1; },
      };
    }
    createBuffer(ch, len) {
      const arr = new Float32Array(len);
      return { duration: len / 44100, getChannelData() { return arr; } };
    }
    createBufferSource() {
      bufSrcCreated += 1;
      return {
        buffer: null,
        loop: false,
        connect() {},
        disconnect() { disconnectedCount += 1; },
        start() {},
        stop() { if (typeof this.onended === 'function') this.onended(); },
      };
    }
    suspend() { acSuspended += 1; this.state = 'suspended'; return Promise.resolve(); }
    resume() { acResumed += 1; this.state = 'running'; return Promise.resolve(); }
    close() { acClosed += 1; this.state = 'closed'; return Promise.resolve(); }
  }

  const prevAC = win.AudioContext;
  win.AudioContext = MockAudioContext;
  audioMod.销毁音频(win);
  try { win.localStorage.removeItem('dmk:audio'); } catch (e) {}

  // 1. 默认全关闭，零 AudioContext 创建
  const eng = audioMod.获取音频引擎(win);
  ok('音频默认关闭且未主动创建 AudioContext',
    eng.读配置().enabled === false && acCreated === 0 && eng.取状态摘要().hasContext === false);
  ok('关闭状态下播放音效返回 false 且不唤醒上下文',
    audioMod.播放音效('dice_roll') === false && acCreated === 0);

  // 2. 精准营地判定与对齐世界书的 8 种迷宫地貌细分映射
  ok('营地非空但人已离开营地时，不误判为营火而归回第1层静谧空廊',
    audioMod.判定身处营地({ 深度: 1, 营地: '第一层·旧墓室', 位置: { 小地点: '新手广场入口' } }) === false
    && audioMod.推理自动底噪({ 深度: 1, 营地: '第一层·旧墓室', 位置: { 小地点: '新手广场入口' } }).key === 'hush');
  ok('营地与当前位置跨层时不误判为营火（第2层切林风叶响）',
    audioMod.判定身处营地({ 深度: 2, 营地: '第一层·旧墓室', 位置: { 小地点: '旧墓室' } }) === false
    && audioMod.推理自动底噪({ 深度: 2, 营地: '第一层·旧墓室', 位置: { 小地点: '旧墓室' } }).key === 'breeze');
  ok('同层且当前小地点命中营地名时，精准切入营火微响',
    audioMod.判定身处营地({ 深度: 1, 营地: '第一层·旧墓室', 位置: { 小地点: '旧墓室' } }) === true
    && audioMod.推理自动底噪({ 深度: 1, 营地: '第一层·旧墓室', 位置: { 小地点: '旧墓室' } }).key === 'campfire');
  ok('全层对齐 B-场景 设定（1/3/5/黄金之乡静谧、2林风、4湖水、6冰道寒风、7古代机械、8静园鸟鸣、地面晴雨）',
    audioMod.推理自动底噪({ 深度: 1 }).key === 'hush'
    && audioMod.推理自动底噪({ 深度: 2 }).key === 'breeze'
    && audioMod.推理自动底噪({ 深度: 3 }).key === 'hush'
    && audioMod.推理自动底噪({ 深度: 4 }).key === 'water'
    && audioMod.推理自动底噪({ 深度: 5 }).key === 'hush'
    && audioMod.推理自动底噪({ 深度: 6 }).key === 'blizzard'
    && audioMod.推理自动底噪({ 深度: '黄金之乡' }).key === 'hush'
    && audioMod.推理自动底噪({ 深度: 7 }).key === 'clockwork'
    && audioMod.推理自动底噪({ 深度: 8 }).key === 'garden'
    && audioMod.推理自动底噪({ 深度: '无', 天气: '小雨' }).key === 'rain'
    && audioMod.推理自动底噪({ 深度: '无', 天气: '晴' }).key === 'breeze'
    && audioMod.推理自动底噪({ 深度: '无', 天气: '晴' }).gainScale < 0.8);

  // 3. 开启音频、交互 SFX 与 65ms 节流
  eng.更新配置({ enabled: true, sfx: true, cue: true, ambientMode: 'auto' });
  eng.更新场景({ 世界: { 深度: 4, 营地: '第一层·旧墓室', 位置: { 小地点: '湖心塔顶' } } });
  ok('开启后自动底噪按当前层启动湖水暗流',
    acCreated === 1 && eng.取状态摘要().activeAmbient === 'water');
  const oscBeforeSfx = oscCreated;
  const p1 = audioMod.播放音效('dice_crit');
  const p2 = audioMod.播放音效('dice_crit');
  ok('交互 SFX 正常合成且 65ms 内同音防抖生效',
    p1 === true && p2 === false && oscCreated > oscBeforeSfx);
  ok('灶台原作菜/原创菜、扎营、地图前往、暗骰池重摇、图鉴灯箱与推荐选菜音效均正常触发',
    audioMod.播放音效('cook_canon') === true
    && audioMod.播放音效('cook_orig') === true
    && audioMod.播放音效('camp') === true
    && audioMod.播放音效('travel') === true
    && audioMod.播放音效('dice_pool') === true
    && audioMod.播放音效('card_open') === true
    && audioMod.播放音效('recipe_pick') === true);

  // 3b. 日间模式小字对比度回归：audio.js 与 quick-actions.js 均显式指定 small 颜色防深色宿主染白
  const audioSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'audio.mjs'), 'utf8');
  const qaSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'quick-actions.mjs'), 'utf8');
  ok('音频块与暗骰池预览小字显式指定主题颜色，不被深色宿主全局 small 染白',
    audioSrc.includes('.dmk-aud-lbl small{') && audioSrc.includes('color:var(--im-muted,var(--ink-3,#5c6166))')
    && qaSrc.includes('.dmk-pool-hd small{') && qaSrc.includes('color:var(--im-muted,var(--ink-3,#5c6166))'));

  // 4. 回合结算增量比对：首次只记基线不乱响，增量才响
  eng.重置结算基线();
  const baseStat = {
    就绪: true,
    世界: { 深度: 1, 营地: '', 位置: { 小地点: '新手广场' } },
    饱食度: 50,
    玩家: { 状态: { 异常: {} } },
    料理: { 图鉴: { 原作: { 烤走路菇: { best: 2, times: 1 } }, 原创: {} } },
  };
  eng.重置结算基线();
  // 清掉初始基线后模拟首次读到状态
  const snap0 = eng.处理回合结算(baseStat, false);
  const snap1 = eng.处理回合结算({
    ...baseStat,
    料理: { 图鉴: { 原作: { 烤走路菇: { best: 2, times: 1 }, 大蝎子与走路菇水炊: { best: 3, times: 1 } }, 原创: {} } },
  }, false);
  const snap2 = eng.处理回合结算({
    ...baseStat,
    饱食度: 30,
    料理: { 图鉴: { 原作: { 烤走路菇: { best: 2, times: 1 }, 大蝎子与走路菇水炊: { best: 3, times: 1 } }, 原创: {} } },
  }, false);
  const snap3 = eng.处理回合结算({
    ...baseStat,
    饱食度: 28,
    料理: { 图鉴: { 原作: { 烤走路菇: { best: 2, times: 1 }, 大蝎子与走路菇水炊: { best: 3, times: 1 } }, 原创: {} } },
  }, false);
  ok('回合结算增量提示准确（同态不响 / 新原作菜响 / 首次跌破饱食35响 / 持续低饱食不重复响）',
    snap0 === null && snap1 === 'cue_recipe_canon' && snap2 === 'cue_warn' && snap3 === null,
    { snap0, snap1, snap2, snap3 });

  // 5. 切后台自动 suspend 与切离本卡静音
  doc.hidden = true;
  (doc._h.visibilitychange || []).forEach((fn) => fn());
  ok('切到后台（visibilitychange）自动暂停底噪并 suspend AudioContext',
    acSuspended >= 1 && eng.取状态摘要().activeAmbient === 'off');
  doc.hidden = false;
  (doc._h.visibilitychange || []).forEach((fn) => fn());
  ok('切回前台后自动恢复 AudioContext 与当前场景底噪',
    acResumed >= 1 && eng.取状态摘要().activeAmbient === 'hush');

  eng.设活跃(false);
  ok('切离本角色卡时自动暂停底噪不串音', eng.取状态摘要().activeAmbient === 'off');
  eng.设活跃(true);
  const expectedResumeKey = audioMod.推理自动底噪(stat.世界).key;
  ok('切回本角色卡时按当前聊天场景恢复底噪',
    eng.取状态摘要().activeAmbient === expectedResumeKey && expectedResumeKey !== 'off',
    { got: eng.取状态摘要().activeAmbient, expected: expectedResumeKey });

  // 6. 沉浸模式左栏「音乐」入口与面板切换不吵耳
  const imMod2 = await import(pathToFileURL(path.join(TMP, 'apps', 'immersion', 'index.mjs')).href);
  const imAud = imMod2.挂载沉浸();
  imAud.显示();
  const imAudRoot = doc.getElementById('dmk-immersion');
  const oscBeforeNav = oscCreated;
  const bufBeforeNav = bufSrcCreated;
  imAud.切换页面('背包');
  imAud.切换页面('料理');
  ok('阅读导航切页保持完全安静，不额外产生音效节点',
    oscCreated === oscBeforeNav && bufSrcCreated === bufBeforeNav);
  const musBtn = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('is-music'), [])[0] : null;
  ok('沉浸模式左栏音乐按钮已接入并同步高亮态', !!musBtn && musBtn.classList.contains('is-on'));
  if (musBtn) musBtn.click();
  const audDialog = imAudRoot ? 遍历(imAudRoot, (n) => typeof n.getAttribute === 'function' && n.getAttribute('aria-label') === '迷宫音频', [])[0] : null;
  ok('点击沉浸左栏音乐按钮弹出迷宫音频控制面板', !!audDialog && 全文(audDialog).includes('跟随场景'));
  const testCritBtn = audDialog ? 遍历(audDialog, (n) => n.tagName === 'BUTTON' && 全文(n) === '试听大成功', [])[0] : null;
  const oscBeforeTest = oscCreated;
  if (testCritBtn) testCritBtn.click();
  ok('音频控制面板「试听大成功」按钮正常合成发声', !!testCritBtn && oscCreated > oscBeforeTest);

  // 沉浸设置页 4 页签分组切换
  const imSetBtn = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('is-set'), [])[0] : null;
  if (imSetBtn) imSetBtn.click();
  const imSetTabs = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('im-set-tab') && typeof n.getAttribute === 'function' && n.getAttribute('role') === 'tab', []) : [];
  const imSetPanes = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('im-set-pane'), []) : [];
  const imAudioTab = imSetTabs.find((b) => b.getAttribute('data-set-tab') === 'audio');
  if (imAudioTab) imAudioTab.click();
  const imAudioPane = imSetPanes.find((p) => p.getAttribute('data-set-pane') === 'audio');
  const imGenPane = imSetPanes.find((p) => p.getAttribute('data-set-pane') === 'general');
  ok('沉浸设置页已分为 4 个页签且点击「音频」可切换显示对应分组',
    imSetTabs.length === 4 && imSetPanes.length === 4
    && !!imAudioPane && imAudioPane.classList.contains('is-active')
    && !!imGenPane && !imGenPane.classList.contains('is-active'),
    { tabs: imSetTabs.length, panes: imSetPanes.length });

  // 回归：沉浸模式下在「料理 / 世界」页点做菜或前往，写入沉浸底栏 .im-input（不写原生 #send_textarea）且自动切回「剧情」页并聚焦
  {
    const imCloseSet = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('im-set-x'), [])[0] : null;
    if (imCloseSet) imCloseSet.click();
    输入框.value = '';
    const imInput = imAudRoot ? 遍历(imAudRoot, (n) => String(n.className).includes('im-input'), [])[0] : null;
    let imInputFocused = 0;
    if (imInput) {
      imInput.value = '';
      imInput.focus = () => { imInputFocused += 1; };
      imInput.setSelectionRange = () => {};
    }
    imAud.切换页面('料理');
    const cookSendBtn = imAudRoot ? 遍历(imAudRoot, (n) => n.tagName === 'BUTTON' && 全文(n).includes('填进输入框'), [])[0] : null;
    if (cookSendBtn) cookSendBtn.click();
    const afterCookVal = imInput ? imInput.value : '';
    const afterCookNative = 输入框.value;
    const afterCookPage = imAud.状态.页;
    ok('沉浸模式灶台「填进输入框」写进沉浸底栏 .im-input（不污染原生输入框）并自动切回剧情页聚焦',
      afterCookVal.includes('〔料理｜') && afterCookNative === '' && afterCookPage === '剧情' && imInputFocused >= 1,
      { afterCookVal, afterCookNative, afterCookPage, imInputFocused });

    imAud.切换页面('世界');
    const goBtn = imAudRoot ? 遍历(imAudRoot, (n) => n.tagName === 'BUTTON' && 全文(n).includes('前往此处'), [])[0] : null;
    if (goBtn) goBtn.click();
    ok('沉浸模式地图「前往此处」追加写进沉浸底栏 .im-input 且自动切回剧情页',
      !!imInput && imInput.value.includes('我前往') && 输入框.value === '' && imAud.状态.页 === '剧情' && imInputFocused >= 2,
      { imVal: imInput && imInput.value, nativeVal: 输入框.value, page: imAud.状态.页, imInputFocused });
  }

  imAud.销毁();

  // 原生设置页 4 页签分组切换
  const shSet = mod.挂载();
  shSet.开();
  const shRoot = doc.getElementById('dmk-root');
  const shGear = shRoot ? 遍历(shRoot, (n) => String(n.className).includes('dmk-gear'), [])[0] : null;
  if (shGear) shGear.click();
  const shSetTabs = shRoot ? 遍历(shRoot, (n) => String(n.className).includes('dmk-set-tab') && typeof n.getAttribute === 'function' && n.getAttribute('role') === 'tab', []) : [];
  const shSetPanes = shRoot ? 遍历(shRoot, (n) => String(n.className).includes('dmk-set-pane'), []) : [];
  const shCacheTab = shSetTabs.find((b) => b.getAttribute('data-set-tab') === 'cache');
  if (shCacheTab) shCacheTab.click();
  const shCachePane = shSetPanes.find((p) => p.getAttribute('data-set-pane') === 'cache');
  const shGenPane = shSetPanes.find((p) => p.getAttribute('data-set-pane') === 'general');
  ok('原生设置页已分为 4 个页签且点击「缓存与更新」可切换显示对应分组',
    shSetTabs.length === 4 && shSetPanes.length === 4
    && !!shCachePane && shCachePane.classList.contains('is-active')
    && !!shGenPane && !shGenPane.classList.contains('is-active'),
    { tabs: shSetTabs.length, panes: shSetPanes.length });
  shSet.销毁();

  // 7. 彻底销毁释放上下文与节点
  audioMod.销毁音频(win);
  ok('销毁音频() 关闭 AudioContext、断开节点并清除宿主单例',
    acClosed >= 1 && disconnectedCount > 0 && !win.__DMK_AUDIO__ && eng.取状态摘要().destroyed === true);

  win.AudioContext = prevAC;
  try { win.localStorage.removeItem('dmk:audio'); } catch (e) {}
}

/* ==================== SQ-7 阶段 A：自定义角色（NPC）头像测试 ==================== */
{
  const npcMod = await import(pathToFileURL(path.join(TMP, 'apps', '_shared', 'npc-avatars.mjs')).href);
  const helpersMod = await import(pathToFileURL(path.join(TMP, 'apps', 'immersion', 'helpers.mjs')).href);
  const imModNpc = await import(pathToFileURL(path.join(TMP, 'apps', 'immersion', 'index.mjs')).href);

  const origIDBNpc = win.indexedDB;
  const origFetchNpc = win.fetch;
  const origStatCharacters = stat.人物;
  const origStatPresent = stat.在场;
  const origQsaNpc = chatBox.querySelectorAll;

  win.localStorage.removeItem('dmk:npcAvatars');
  win.localStorage.setItem('dmk:mode', 'native');

  // 1. 别名归一到同一 slug + 原创 NPC 支持 + 非法 URL 拒绝
  const rAlias = npcMod.存自定义头像('莱欧斯·托登', 'https://example.com/laios-custom.webp', win);
  const storedRaw = JSON.parse(win.localStorage.getItem('dmk:npcAvatars') || '{}');
  ok('别名归一：莱欧斯·托登以 laios 为键存储，且莱欧斯 / 莱奥斯读到同一自定义 URL',
    rAlias.ok && rAlias.key === 'laios' &&
    storedRaw.laios === 'https://example.com/laios-custom.webp' &&
    npcMod.读自定义头像('莱欧斯', win) === 'https://example.com/laios-custom.webp' &&
    npcMod.读自定义头像('莱欧斯·托登', win) === 'https://example.com/laios-custom.webp' &&
    npcMod.读自定义头像('莱奥斯', win) === 'https://example.com/laios-custom.webp',
    { rAlias, storedRaw });

  const rOrig = npcMod.存自定义头像('  原创酒馆老板  ', '/user/images/boss.png', win);
  ok('原创 NPC 支持去首尾空白后的中文名作键',
    rOrig.ok && rOrig.key === '原创酒馆老板' &&
    npcMod.读自定义头像('原创酒馆老板', win) === '/user/images/boss.png' &&
    npcMod.解析角色头像('原创酒馆老板', win).isCustom === true,
    rOrig);

  const badUrls = [
    'javascript:alert(1)',
    '//evil.example/a.png',
    'file:///C:/a.png',
    'data:image/svg+xml;base64,PHN2Zz4=',
  ];
  const badRes = badUrls.map((u) => npcMod.存自定义头像('森西', u, win));
  ok('非法协议与 svg data URL 全部拒绝且不污染存储',
    badRes.every((r) => !r.ok && r.reason === 'invalid-url') &&
    npcMod.读自定义头像('森西', win) === '',
    badRes);

  const dataUrl = 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=';
  const rData = npcMod.存自定义头像('玛露希尔', dataUrl, win);
  const rHttp = npcMod.存自定义头像('齐尔查克', 'http://127.0.0.1:8080/ch.png', win);
  ok('合法 https / http / 相对路径 / 位图 data:image 均放行', rData.ok && rHttp.ok, { rData, rHttp });

  // 2. 楼层指纹随自定义头像版本号变化
  const fp1 = helpersMod.计算楼层指纹(mes1, '');
  npcMod.存自定义头像('森西', 'https://example.com/senshi-fp1.webp', win);
  const fp2 = helpersMod.计算楼层指纹(mes1, '');
  npcMod.恢复默认头像('森西', win);
  const fp3 = helpersMod.计算楼层指纹(mes1, '');
  ok('沉浸楼层指纹随自定义头像写入与恢复默认实时变化',
    fp1 !== fp2 && fp2 !== fp3,
    { fp1, fp2, fp3 });

  // 3. 关系页弹窗编辑 + 底部微提示逐字一致 + 跳过 st-assets / 官方 IDB + 失败平滑回退
  let idbOpenCount = 0;
  let fetchCalls = [];
  win.indexedDB = {
    open: () => { idbOpenCount += 1; return {}; },
  };
  win.fetch = async (url) => { fetchCalls.push(String(url)); return { ok: false, status: 404 }; };

  stat.人物 = {
    森西: { 身份: '战士·厨师', 好感: 35, 关系: '同队', 同行: true },
    原创酒馆老板: { 身份: '老板', 好感: 10, 关系: '熟人', 同行: false },
  };
  stat.在场 = {
    森西: { 此刻状态: '看锅', 心声: '火候刚好' },
  };

  const shNpc = mod.挂载();
  shNpc.开();
  const shNpcRoot = doc.getElementById('dmk-root');
  const relTab = 遍历(shNpcRoot, (n) => n.className === 'dmk-tab' && n.textContent === '关系', [])[0];
  if (relTab) relTab.click();

  const senshiAvaBtn = 遍历(shNpcRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute && n.getAttribute('data-npc-name') === '森西', [])[0];
  ok('关系页头像为可点击按钮并带 data-npc-key=senshi',
    !!senshiAvaBtn && senshiAvaBtn.getAttribute('data-npc-key') === 'senshi' && senshiAvaBtn.getAttribute('data-custom') === '0');
  if (senshiAvaBtn) senshiAvaBtn.click();

  const avaModal = 遍历(shNpcRoot, (n) => String(n.className).includes('dmk-ava-scrim'), [])[0];
  const avaNotice = avaModal ? 遍历(avaModal, (n) => n.className === 'dmk-ava-notice', [])[0] : null;
  const expectNotice = '仅存于当前浏览器本地，作者无法查看且不知情；本卡不含原作官方头像，请自行确认所用图片的合规性。';
  ok('关系页点击头像弹出编辑框且底部微提示逐字一致',
    !!avaModal && !!avaNotice && avaNotice.textContent === expectNotice,
    { notice: avaNotice && avaNotice.textContent });

  const avaInput = avaModal ? 遍历(avaModal, (n) => n.className === 'dmk-ava-url', [])[0] : null;
  const avaSave = avaModal ? 遍历(avaModal, (n) => String(n.className).includes('dmk-ava-save'), [])[0] : null;
  if (avaInput && avaSave) {
    avaInput.value = 'javascript:alert(1)';
    avaSave.click();
  }
  ok('弹窗内输入非法 URL 被拦截且保留弹窗不写存储',
    !!遍历(shNpcRoot, (n) => String(n.className).includes('dmk-ava-scrim'), [])[0] &&
    npcMod.读自定义头像('森西', win) === '');

  idbOpenCount = 0;
  fetchCalls = [];
  if (avaInput && avaSave) {
    avaInput.value = 'https://example.com/senshi-custom.webp';
    avaSave.click();
  }
  const senshiBtnAfterSave = 遍历(shNpcRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute && n.getAttribute('data-npc-name') === '森西', [])[0];
  const senshiCustomImg = senshiBtnAfterSave ? 遍历(senshiBtnAfterSave, (n) => n.tagName === 'IMG', [])[0] : null;
  if (senshiCustomImg && typeof senshiCustomImg.onload === 'function') senshiCustomImg.onload();
  await new Promise((r) => setTimeout(r, 20));
  ok('关系页保存自定义头像后立即生效且完全跳过 st-assets 与官方 IndexedDB images 缓存',
    !!senshiBtnAfterSave && senshiBtnAfterSave.getAttribute('data-custom') === '1' &&
    !!senshiCustomImg && senshiCustomImg.src === 'https://example.com/senshi-custom.webp' &&
    senshiCustomImg.referrerPolicy === 'no-referrer' &&
    senshiCustomImg.getAttribute('data-avatar-source') === 'custom' &&
    idbOpenCount === 0 &&
    !fetchCalls.some((u) => u.includes('st-assets')),
    { src: senshiCustomImg && senshiCustomImg.src, idbOpenCount, fetchCalls });

  // 原作 NPC 自定义图 onerror 回退默认图 senshi.webp
  if (senshiCustomImg && typeof senshiCustomImg.onerror === 'function') senshiCustomImg.onerror();
  await new Promise((r) => setTimeout(r, 10));
  const senshiFallbackImg = senshiBtnAfterSave ? 遍历(senshiBtnAfterSave, (n) => n.tagName === 'IMG', [])[0] : null;
  ok('原作 NPC 自定义图加载失败时平滑回退官方默认头像 senshi.webp',
    !!senshiFallbackImg && String(senshiFallbackImg.src).includes('senshi.webp') &&
    senshiFallbackImg.getAttribute('data-avatar-source') === 'default',
    { src: senshiFallbackImg && senshiFallbackImg.src });

  // 原创 NPC 自定义图 onerror 回退首字占位「原」
  const bossBtn = 遍历(shNpcRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute && n.getAttribute('data-npc-name') === '原创酒馆老板', [])[0];
  const bossImg = bossBtn ? 遍历(bossBtn, (n) => n.tagName === 'IMG', [])[0] : null;
  if (bossImg && typeof bossImg.onerror === 'function') bossImg.onerror();
  const bossMedia = bossBtn ? 遍历(bossBtn, (n) => n.className === 'dmk-ava-media', [])[0] : null;
  ok('原创 NPC 自定义图加载失败时平滑回退首字占位并保留角标',
    !!bossMedia && bossMedia.textContent === '原' &&
    遍历(bossMedia, (n) => n.tagName === 'IMG', []).length === 0 &&
    !!遍历(bossBtn, (n) => n.className === 'dmk-ava-badge', [])[0],
    { mediaText: bossMedia && bossMedia.textContent });

  // 点击恢复默认后清除键并恢复内置头像
  const senshiBtnForReset = 遍历(shNpcRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute && n.getAttribute('data-npc-name') === '森西', [])[0];
  if (senshiBtnForReset) senshiBtnForReset.click();
  const resetModal = 遍历(shNpcRoot, (n) => String(n.className).includes('dmk-ava-scrim'), [])[0];
  const resetBtn = resetModal ? 遍历(resetModal, (n) => String(n.className).includes('dmk-ava-reset'), [])[0] : null;
  if (resetBtn) resetBtn.click();
  await new Promise((r) => setTimeout(r, 15));
  const senshiAfterReset = 遍历(shNpcRoot, (n) => n.tagName === 'BUTTON' && n.getAttribute && n.getAttribute('data-npc-name') === '森西', [])[0];
  const senshiAfterResetImg = senshiAfterReset ? 遍历(senshiAfterReset, (n) => n.tagName === 'IMG', [])[0] : null;
  ok('弹窗点击「恢复默认」后清除该角色键并回退默认头像',
    npcMod.读自定义头像('森西', win) === '' &&
    !!senshiAfterReset && senshiAfterReset.getAttribute('data-custom') === '0' &&
    !!senshiAfterResetImg && String(senshiAfterResetImg.src).includes('senshi.webp'));

  // 4. 沉浸模式对白气泡自定义优先 + 事件实时重绘 + 跳过 st-assets/IDB + 销毁解绑
  const mNpc = makeEl('div');
  mNpc.className = 'mes';
  mNpc.setAttribute('mesid', '9');
  mNpc.setAttribute('is_user', 'false');
  const mNpcText = makeEl('div');
  mNpcText.className = 'mes_text';
  mNpcText.appendChild(doc.createTextNode('森西：「先尝尝这锅汤。」'));
  mNpc.appendChild(mNpcText);
  mNpc.querySelector = (s) => (s === '.mes_text' ? mNpcText : null);
  chatBox.querySelectorAll = () => [mNpc];

  const imNpc = imModNpc.挂载沉浸();
  imNpc.显示();
  imNpc.切换页面('剧情');
  const imNpcRoot = doc.getElementById('dmk-immersion');
  const imNpcStream = 遍历(imNpcRoot, (n) => n.className === 'im-stream', [])[0];
  idbOpenCount = 0;
  fetchCalls = [];
  npcMod.存自定义头像('森西', 'https://example.com/senshi-im.webp', win);
  const imBubbleImg = 遍历(imNpcStream, (n) => n.tagName === 'IMG' && n.getAttribute && n.getAttribute('data-avatar-source') === 'custom', [])[0];
  if (imBubbleImg && typeof imBubbleImg.onload === 'function') imBubbleImg.onload();
  await new Promise((r) => setTimeout(r, 20));
  ok('沉浸对白气泡监听 mz-npc-avatar-change 实时切换自定义头像且跳过 st-assets/IDB',
    !!imBubbleImg && imBubbleImg.src === 'https://example.com/senshi-im.webp' &&
    idbOpenCount === 0 && !fetchCalls.some((u) => u.includes('st-assets')),
    { src: imBubbleImg && imBubbleImg.src, idbOpenCount, fetchCalls });

  npcMod.恢复默认头像('森西', win);
  await new Promise((r) => setTimeout(r, 15));
  const imBubbleRestored = 遍历(imNpcStream, (n) => n.tagName === 'IMG' && n.getAttribute && n.getAttribute('data-avatar-source') === 'default', [])[0];
  ok('恢复默认头像后沉浸对白气泡实时回退默认图',
    !!imBubbleRestored && String(imBubbleRestored.src).includes('senshi.webp'),
    { src: imBubbleRestored && imBubbleRestored.src });

  // 5. 销毁解绑监听
  imNpc.销毁();
  shNpc.销毁();
  ok('销毁原生外壳与沉浸模式后完整解绑 mz-npc-avatar-change 监听',
    !模拟事件监听['mz-npc-avatar-change'] || 模拟事件监听['mz-npc-avatar-change'].length === 0,
    { remain: (模拟事件监听['mz-npc-avatar-change'] || []).length });

  // 6. 安全自检：npc-avatars.js 无 innerHTML，pages.js 弹窗仅用静态 SVG 关图标
  const npcSrc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'npc-avatars.mjs'), 'utf8');
  const pagesSrcNpc = fs.readFileSync(path.join(TMP, 'apps', '_shared', 'pages.mjs'), 'utf8');
  const modalStart = pagesSrcNpc.indexOf('function 打开头像弹窗');
  const modalEnd = pagesSrcNpc.indexOf('function 标头(', modalStart);
  const modalBlock = pagesSrcNpc.slice(modalStart, modalEnd);
  ok('npc-avatars.js 零 innerHTML，关系页头像弹窗不拼动态 innerHTML',
    !npcSrc.includes('innerHTML') &&
    modalStart > 0 && modalEnd > modalStart &&
    (modalBlock.match(/innerHTML/g) || []).length === 1 &&
    modalBlock.includes('ic.innerHTML = 关图标SVG;'));

  win.localStorage.removeItem('dmk:npcAvatars');
  win.localStorage.setItem('dmk:mode', 'native');
  win.indexedDB = origIDBNpc;
  win.fetch = origFetchNpc;
  stat.人物 = origStatCharacters;
  stat.在场 = origStatPresent;
  chatBox.querySelectorAll = origQsaNpc;
}

console.log('[冒险面板外壳] 通过 ' + 通过 + ' 项，失败 ' + 失败.length + ' 项');
if (失败.length) {
  失败.forEach((f) => console.log('  ✗ ' + f));
  process.exit(1);
}
console.log('✅ 全部通过');
