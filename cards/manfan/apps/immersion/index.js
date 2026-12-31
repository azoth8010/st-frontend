// ============================================================
// 迷宫饭 · 沉浸模式（全屏 · 不对称三区杂志 · 对齐 Stitch 2++ 定稿）
//
// 模块拆分：
//   · styles.js  — 场景背景映射、罪色表、图标 SVG 与布局 CSS
//   · helpers.js — 持久化读写、楼层指纹、对白解析与代码块过滤
//   · index.js   — 主挂载、事件同步、故事流与设置弹窗
// ============================================================

import { 深度名, 格式化时刻 } from '../../adapter.js';
import * as 交互 from '../_shared/interaction.js';
import { 角色slug, 菜原图地址, 菜缩略图地址 } from '../../map-config.js';
import { 骰子已开, 设骰子开关, 读池, 掷一轮, 订阅骰池 } from '../../dice.js';
import { 触发扎营, 打开D100快掷, 销毁快掷弹窗, 构建暗骰池预览块, 挂载宿主快捷入口 } from '../_shared/quick-actions.js';
import { 主页表, 页面样式, 创建页面渲染器, 创建灯箱控制器 } from '../_shared/pages.js';
import { 挂载弹性图, 构建离线与更新块 } from '../_shared/asset-resilience.js';
import { NPC头像事件名, 读自定义头像版本, 挂载角色头像图 } from '../_shared/npc-avatars.js';
import { 获取音频引擎, 构建音频控制块, 读音频配置, 设为音频活跃, 更新音频场景, 销毁音频 } from '../_shared/audio.js';
import { 沉浸令牌CSS } from './tokens.js';
import { 根ID, 场景背景映射, 罪色表, 布局样式 } from './styles.js';
import {
  模式键, 主题键, 楼数档位, 全部页签, 跳过子选择器,
  宿主,
  挂载字体,
  读当前角色键,
  校验头像URL,
  计算哈希,
  统计元素,
  计算楼层指纹,
  读玩家头像,
  存玩家头像,
  读记忆页,
  存记忆页,
  读每页楼数,
  存每页楼数,
  三级地点文本,
  深度徽章字,
  提取背景信息,
  收集已知角色名,
  查最早角色名,
  解析对白行,
  是代码提示文本,
  节点匹配类,
  是前端代码块节点,
  是已知角色,
  元素生成,
  静态图标,
  清空节点,
  挂载隐藏球样式,
  切到原生模式
} from './helpers.js';

export { 场景背景映射 };

let 单例 = null;

export function 挂载沉浸() {
  const win = 宿主();
  const doc = win.document;
  const 旧 = win.__DMK_IMMERSION__;
  if (旧) {
    if (doc.getElementById(根ID)) return 旧;
    旧.销毁();
  }

  挂载隐藏球样式(doc);
  挂载字体(doc);

  const 元素 = (t, c, x) => 元素生成(doc, t, c, x);
  const 楼层缓存 = new WeakMap();

  const root = 元素('div');
  root.id = 根ID;
  root.setAttribute('data-more', '0');

  const style = 元素('style');
  style.textContent = 沉浸令牌CSS + '\n' + 页面样式 + '\n' + 布局样式;
  root.appendChild(style);

  const 初始每页楼数 = 读每页楼数(win);
  const 状态 = {
    显示: false,
    页: 读记忆页(win),
    主题: (function () { try { return win.localStorage.getItem(主题键) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } })(),
    每页楼数: 初始每页楼数,
    显示楼数: 初始每页楼数,
    地图视图: '迷宫',
    地图缩放: 100,
    选中地点: null,
    手机玩家页: '状态',
    手机世界页: '地图',
    手机料理页: '灶台',
    灶台主材: '',
    灶台辅材: '无',
    灶台做法: 交互.做法清单[0] || '煮',
    委托展开: true,
    传闻展开: false,
    上次位置键: '',
    玩家头像: 读玩家头像(win),
    骰子: 骰子已开(),
    已滚动离开底部: false,
    上次剧情顶: null,
    上次剧情底距: 0,
  };

  let 已隐藏 = false;
  let 已销毁 = false;
  let 原bodyOverflow = '';
  let 已锁滚动 = false;
  let 程序滚动中 = false;
  let 程序滚动RAF = 0;
  let 滚底RAF = 0;
  let 上次切片 = [];
  let 当前向导 = null;
  let 向导包装 = null;
  let 向导轮询计时 = 0;
  let 向导重试次数 = 0;
  let 向导已结束 = false;
  let 聊天观察器 = null;
  let 刷流计时 = 0;
  let 刷流RAF = 0;
  let 流式计时 = 0;
  let 流式上次执行 = 0;
  let 流式活跃截止 = 0;
  let 待全刷 = false;
  let 切聊解绑 = null;
  let 切聊重试计时 = 0;
  let 切聊重试次数 = 0;
  let 消息解绑列表 = [];
  const 消息已绑键 = new Set();
  let 消息重试计时 = 0;
  let 消息重试次数 = 0;
  let 设置层 = null;
  let moreThemeBtn = null;
  let moreThemeLbl = null;

  /* 全局星盘背景层 */
  const backdrop = 元素('div', 'im-backdrop');
  const bgImg = 元素('img');
  bgImg.alt = '';
  bgImg.loading = 'lazy';
  bgImg.decoding = 'async';
  bgImg.style.display = 'none';
  bgImg.addEventListener('error', function () { bgImg.style.display = 'none'; });
  const bgSvgWrap = 元素('div', 'im-backdrop-svg');
  bgSvgWrap.appendChild(静态图标(doc, '全局星盘'));
  backdrop.appendChild(bgImg);
  backdrop.appendChild(bgSvgWrap);
  root.appendChild(backdrop);

  /* ===== 左栏：顶端星盘炖锅徽章 + 无框斜错竖排导航脊 ===== */
  const spine = 元素('nav', 'im-spine');
  spine.setAttribute('aria-label', '沉浸模式主导航');

  const crest = 元素('div', 'im-crest');
  crest.setAttribute('aria-label', '迷宫饭');
  crest.appendChild(静态图标(doc, '徽章'));
  crest.appendChild(元素('span', null, '迷宫饭'));
  crest.appendChild(元素('small', null, '手账 · B-LOG'));
  spine.appendChild(crest);

  const navBox = 元素('div', 'im-nav');
  const navBtns = {};
  全部页签.forEach(function (name, i) {
    const b = 元素('button', 'im-nav-btn', name);
    b.type = 'button';
    b.setAttribute('data-side', i % 2 === 1 ? 'l' : 'r');
    b.addEventListener('click', function () { 切换页面(name); });
    navBtns[name] = b;
    navBox.appendChild(b);
  });
  const musicBtn = 元素('button', 'im-nav-btn is-music');
  musicBtn.type = 'button';
  musicBtn.setAttribute('aria-label', '迷宫音频设置');
  musicBtn.appendChild(静态图标(doc, '音乐'));
  musicBtn.appendChild(元素('span', null, '音乐'));
  musicBtn.addEventListener('click', function () {
    打开音频面板();
  });
  navBox.appendChild(musicBtn);
  spine.appendChild(navBox);

  const spineFoot = 元素('div', 'im-spine-foot');
  const varBtn = 元素('button', 'im-util-btn is-var');
  varBtn.type = 'button';
  varBtn.setAttribute('aria-label', '打开变量管理器');
  varBtn.appendChild(静态图标(doc, '变量'));
  varBtn.appendChild(元素('span', null, '改变量'));
  varBtn.addEventListener('click', 打开金手指);

  const themeBtn = 元素('button', 'im-theme-head');
  themeBtn.type = 'button';
  themeBtn.addEventListener('click', function () {
    应用主题(状态.主题 === 'light' ? 'dark' : 'light', true);
  });

  const setBtn = 元素('button', 'im-util-btn is-set');
  setBtn.type = 'button';
  setBtn.setAttribute('aria-label', '沉浸模式设置');
  setBtn.appendChild(静态图标(doc, '齿轮'));
  setBtn.appendChild(元素('span', null, '设置'));
  setBtn.addEventListener('click', 打开设置);

  spineFoot.appendChild(varBtn);
  spineFoot.appendChild(setBtn);
  spine.appendChild(spineFoot);
  root.appendChild(spine);

  function 应用主题(t, 通知) {
    状态.主题 = t === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', 状态.主题);
    清空节点(themeBtn);
    themeBtn.appendChild(静态图标(doc, 状态.主题 === 'light' ? '夜' : '日'));
    themeBtn.title = 状态.主题 === 'light' ? '切换到夜间主题' : '切换到日间主题';
    themeBtn.setAttribute('aria-label', themeBtn.title);
    if (moreThemeBtn && moreThemeLbl) {
      清空节点(moreThemeBtn);
      moreThemeBtn.appendChild(静态图标(doc, 状态.主题 === 'light' ? '夜' : '日'));
      moreThemeLbl.textContent = 状态.主题 === 'light' ? '切到夜间' : '切到日间';
      moreThemeBtn.appendChild(moreThemeLbl);
    }
    if (当前向导 && typeof 当前向导.设定主题 === 'function') {
      try { 当前向导.设定主题(状态.主题); } catch (e) {}
    }
    if (通知) {
      try { win.localStorage.setItem(主题键, 状态.主题); } catch (e) {}
      try { win.dispatchEvent(new (win.Event || Event)('mz-theme-change')); } catch (e) {}
    }
  }
  应用主题(状态.主题, false);

  /* ===== 中栏：主舞台 ===== */
  const stage = 元素('main', 'im-stage');

  /* 顶栏（PC：地点+时间 | 日/夜 + 原生/沉浸；手机：地点+时间 | 退出） */
  const head = 元素('header', 'im-head');
  const locGroup = 元素('div', 'im-loc-group');

  const locStack = 元素('div', 'im-loc-stack');
  const locEyebrow = 元素('div', 'im-loc-eyebrow', '');
  const locText = 元素('div', 'im-loc-text', '位置未定');
  const clockEl = 元素('div', 'im-clock', '时间未定');
  locStack.appendChild(locEyebrow);
  locStack.appendChild(locText);
  locGroup.appendChild(locStack);
  locGroup.appendChild(clockEl);

  const headRight = 元素('div', 'im-head-right');
  const modeSw = 元素('div', 'im-mode-sw');
  modeSw.setAttribute('role', 'group');
  modeSw.setAttribute('aria-label', '界面模式切换');
  const btnNative = 元素('button', null, '原生');
  btnNative.type = 'button';
  btnNative.setAttribute('aria-pressed', 'false');
  btnNative.addEventListener('click', 切到原生模式);
  const btnImm = 元素('button', null, '沉浸');
  btnImm.type = 'button';
  btnImm.setAttribute('aria-pressed', 'true');
  btnImm.addEventListener('click', function () { 切换页面('剧情'); });
  modeSw.appendChild(btnNative);
  modeSw.appendChild(btnImm);

  const mExitBtn = 元素('button', 'im-m-exit', '退出');
  mExitBtn.type = 'button';
  mExitBtn.setAttribute('aria-label', '退出沉浸模式，返回原生酒馆');
  mExitBtn.addEventListener('click', 切到原生模式);

  const bgViewBtn = 元素('button', 'im-bg-view is-hide');
  bgViewBtn.type = 'button';
  bgViewBtn.title = '查看当前场景背景图';
  bgViewBtn.setAttribute('aria-label', '查看当前场景背景图');
  bgViewBtn.appendChild(静态图标(doc, '放大'));
  bgViewBtn.addEventListener('click', function () {
    const w = 交互.读().世界 || {};
    const info = 提取背景信息(w);
    if (!info.url) { 交互.轻提示('当前层暂无场景全图。'); return; }
    const 层字 = 深度名[w.深度] || (w.深度 && w.深度 !== '无' ? '第' + w.深度 + '层' : '地面');
    const area = (w.位置 && (w.位置.小地点 || w.位置.小区域)) || '';
    灯箱.开灯箱(层字 + (area ? ' · ' + area : ''), { url: info.url });
  });

  headRight.appendChild(bgViewBtn);
  headRight.appendChild(themeBtn);
  headRight.appendChild(modeSw);
  headRight.appendChild(mExitBtn);
  head.appendChild(locGroup);
  head.appendChild(headRight);
  stage.appendChild(head);

  /* 手机端极简速览细条（PC 隐藏；替代原场景横幅底栏） */
  const mVitals = 元素('div', 'im-m-vitals');
  stage.appendChild(mVitals);

  /* 剧情流 */
  const streamWrap = 元素('div', 'im-stream-wrap');
  const stream = 元素('div', 'im-stream');
  stream.setAttribute('role', 'log');
  stream.setAttribute('aria-live', 'polite');
  stream.addEventListener('scroll', function () {
    if (程序滚动中 || !剧情容器可见()) return;
    if (当前向导 && 向导包装 && 向导包装.parentNode === stream) {
      状态.已滚动离开底部 = false;
      状态.上次剧情顶 = 0;
      状态.上次剧情底距 = 0;
      jumpBottom.classList.remove('is-on');
      return;
    }
    const 距底 = Math.max(0, (stream.scrollHeight || 0) - (stream.scrollTop || 0) - (stream.clientHeight || 0));
    状态.上次剧情顶 = stream.scrollTop || 0;
    状态.上次剧情底距 = 距底;
    状态.已滚动离开底部 = 距底 > 120;
    jumpBottom.classList.toggle('is-on', 状态.已滚动离开底部);
  }, { passive: true });
  const jumpBottom = 元素('button', 'im-jump-bottom', '回到最新 ↓');
  jumpBottom.type = 'button';
  jumpBottom.addEventListener('click', function () { 滚到底部(true); });
  streamWrap.appendChild(stream);
  streamWrap.appendChild(jumpBottom);
  stage.appendChild(streamWrap);

  /* 原位五页容器 */
  const pageHost = 元素('div', 'im-page-host dmk-pages-scope is-hide');
  stage.appendChild(pageHost);

  /* 底部斜切集成输入条（重写 + 输入 + 发送） */
  const composer = 元素('div', 'im-composer');
  const compTools = 元素('div', 'im-comp-tools');
  const regenBtn = 元素('button', 'im-regen-btn');
  regenBtn.type = 'button';
  regenBtn.title = '重新生成上一条回复';
  regenBtn.setAttribute('aria-label', '重写上一条回复');
  regenBtn.appendChild(静态图标(doc, '重写'));
  regenBtn.appendChild(元素('span', null, '重写'));
  regenBtn.addEventListener('click', 触发重写);
  compTools.appendChild(regenBtn);

  const inputEl = 元素('textarea', 'im-input');
  inputEl.rows = 1;
  inputEl.placeholder = '输入你的行动…';
  inputEl.setAttribute('aria-label', '输入你的行动');
  function 调输入高() {
    try {
      inputEl.style.height = 'auto';
      const sh = inputEl.scrollHeight || 0;
      if (sh > 0) inputEl.style.height = Math.min(84, Math.max(34, sh)) + 'px';
    } catch (e) {}
  }
  inputEl.addEventListener('input', 调输入高);
  inputEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      发送行动();
    }
  });

  const sendBtn = 元素('button', 'im-send', '发送');
  sendBtn.type = 'button';
  sendBtn.addEventListener('click', 发送行动);

  function 填入沉浸输入(文本, 提示) {
    const 现有 = String(inputEl.value || '').replace(/\s+$/, '');
    inputEl.value = 现有 ? 现有 + '\n' + 文本 : 文本;
    调输入高();
    try { inputEl.focus(); } catch (e) {}
    try { inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length); } catch (e) {}
    交互.轻提示(提示 || '已填进输入框');
  }

  const campBtn = 元素('button', 'im-comp-ico');
  campBtn.type = 'button';
  campBtn.title = '扎营休整';
  campBtn.setAttribute('aria-label', '填入扎营行动');
  campBtn.appendChild(静态图标(doc, '扎营'));
  campBtn.addEventListener('click', function () { 触发扎营(填入沉浸输入); });

  const rollBtn = 元素('button', 'im-comp-ico');
  rollBtn.type = 'button';
  rollBtn.title = '随手掷一颗 D100';
  rollBtn.setAttribute('aria-label', '随手掷一颗 D100');
  rollBtn.appendChild(静态图标(doc, '投掷'));
  rollBtn.addEventListener('click', function () {
    打开D100快掷(doc, win, { 主题: 状态.主题, 填入: 填入沉浸输入 });
  });

  const compRight = 元素('div', 'im-comp-right');
  compRight.appendChild(campBtn);
  compRight.appendChild(rollBtn);
  compRight.appendChild(sendBtn);

  composer.appendChild(compTools);
  composer.appendChild(inputEl);
  composer.appendChild(compRight);
  stage.appendChild(composer);
  root.appendChild(stage);
  挂载宿主快捷入口(win, doc);

  /* ===== 右栏（PC 常驻；手机端由横幅速览条+底栏直达，无重复抽屉） ===== */
  const rail = 元素('aside', 'im-rail');
  rail.setAttribute('aria-label', '实时状态栏');
  root.appendChild(rail);

  /* 手机底栏「更多」上弹菜单 */
  const moreScrim = 元素('div', 'im-more-scrim');
  moreScrim.addEventListener('click', function () { 设更多菜单(false); });
  root.appendChild(moreScrim);

  const moreSheet = 元素('div', 'im-more-sheet');
  moreSheet.setAttribute('role', 'menu');
  moreSheet.setAttribute('aria-label', '更多操作');

  moreThemeBtn = 元素('button');
  moreThemeBtn.type = 'button';
  moreThemeBtn.appendChild(静态图标(doc, 状态.主题 === 'light' ? '夜' : '日'));
  moreThemeLbl = 元素('span', null, 状态.主题 === 'light' ? '切到夜间' : '切到日间');
  moreThemeBtn.appendChild(moreThemeLbl);
  moreThemeBtn.addEventListener('click', function () {
    应用主题(状态.主题 === 'light' ? 'dark' : 'light', true);
    设更多菜单(false);
  });

  const moreMusBtn = 元素('button');
  moreMusBtn.type = 'button';
  moreMusBtn.appendChild(静态图标(doc, '音乐'));
  const moreMusLbl = 元素('span', null, '音乐与音效');
  moreMusBtn.appendChild(moreMusLbl);
  moreMusBtn.addEventListener('click', function () {
    设更多菜单(false);
    打开音频面板();
  });

  const moreVarBtn = 元素('button');
  moreVarBtn.type = 'button';
  moreVarBtn.appendChild(静态图标(doc, '变量'));
  moreVarBtn.appendChild(元素('span', null, '改变量'));
  moreVarBtn.addEventListener('click', function () {
    设更多菜单(false);
    打开金手指();
  });

  const moreSetBtn = 元素('button');
  moreSetBtn.type = 'button';
  moreSetBtn.appendChild(静态图标(doc, '齿轮'));
  moreSetBtn.appendChild(元素('span', null, '设置'));
  moreSetBtn.addEventListener('click', function () {
    设更多菜单(false);
    打开设置();
  });

  moreSheet.appendChild(moreThemeBtn);
  moreSheet.appendChild(moreMusBtn);
  moreSheet.appendChild(moreVarBtn);
  moreSheet.appendChild(moreSetBtn);
  root.appendChild(moreSheet);

  /* 手机底栏（7 键：6 页面 + 更多） */
  const bnav = 元素('nav', 'im-bnav');
  bnav.setAttribute('aria-label', '底部导航');
  const bnavBtns = {};
  全部页签.forEach(function (name) {
    const b = 元素('button', null, name);
    b.type = 'button';
    b.addEventListener('click', function () { 设更多菜单(false); 切换页面(name); });
    bnavBtns[name] = b;
    bnav.appendChild(b);
  });
  const moreBtn = 元素('button', 'is-more', '更多');
  moreBtn.type = 'button';
  moreBtn.setAttribute('aria-expanded', 'false');
  moreBtn.setAttribute('aria-haspopup', 'menu');
  moreBtn.addEventListener('click', function () {
    设更多菜单(root.getAttribute('data-more') !== '1');
  });
  bnav.appendChild(moreBtn);
  root.appendChild(bnav);

  doc.body.appendChild(root);

  /* 共享灯箱 + 共享五页渲染器 */
  const 灯箱 = 创建灯箱控制器({ root, 元素, 清空: 清空节点 });
  const 页面渲染器 = 创建页面渲染器({
    win,
    容器: pageHost,
    根容器: root,
    状态,
    请求渲染: function () { 渲染主区(交互.读()); },
    切页: 切换页面,
    元素,
    清空: 清空节点,
    开灯箱: 灯箱.开灯箱,
  });

  function 设更多菜单(开) {
    root.setAttribute('data-more', 开 ? '1' : '0');
    moreBtn.setAttribute('aria-expanded', 开 ? 'true' : 'false');
  }
  function 设手机抽屉(开) { 设更多菜单(false); }

  function 剧情容器可见() {
    if (已销毁 || 已隐藏 || !状态.显示 || 状态.页 !== '剧情') return false;
    if (root.getAttribute('data-hidden') === '1') return false;
    if (streamWrap.classList.contains('is-hide')) return false;
    if (typeof stream.clientHeight === 'number' && stream.clientHeight <= 0) return false;
    return true;
  }

  function 标记程序滚动() {
    程序滚动中 = true;
    if (程序滚动RAF && typeof win.cancelAnimationFrame === 'function') {
      try { win.cancelAnimationFrame(程序滚动RAF); } catch (e) {}
      程序滚动RAF = 0;
    }
    if (typeof win.requestAnimationFrame === 'function') {
      程序滚动RAF = win.requestAnimationFrame(function () {
        程序滚动RAF = 0;
        程序滚动中 = false;
      });
    } else {
      程序滚动中 = false;
    }
  }

  function 记录剧情滚动() {
    if (!剧情容器可见()) return;
    if (当前向导 && 向导包装 && 向导包装.parentNode === stream) {
      状态.已滚动离开底部 = false;
      状态.上次剧情顶 = 0;
      状态.上次剧情底距 = 0;
      return;
    }
    const sh = stream.scrollHeight || 0;
    const ch = stream.clientHeight || 0;
    const st = stream.scrollTop || 0;
    const 距底 = Math.max(0, sh - st - ch);
    状态.上次剧情顶 = st;
    状态.上次剧情底距 = 距底;
    状态.已滚动离开底部 = 距底 > 120;
  }

  function 取消滚底帧() {
    if (滚底RAF && typeof win.cancelAnimationFrame === 'function') {
      try { win.cancelAnimationFrame(滚底RAF); } catch (e) {}
      滚底RAF = 0;
    }
  }

  function 滚到底部(强制) {
    if (!强制 && 当前向导 && 向导包装 && 向导包装.parentNode === stream) {
      状态.已滚动离开底部 = false;
      状态.上次剧情顶 = 0;
      状态.上次剧情底距 = 0;
      jumpBottom.classList.remove('is-on');
      return;
    }
    if (!强制 && 状态.已滚动离开底部) return;
    取消滚底帧();
    标记程序滚动();
    stream.scrollTop = stream.scrollHeight || 0;
    状态.已滚动离开底部 = false;
    状态.上次剧情底距 = 0;
    状态.上次剧情顶 = stream.scrollTop || 0;
    jumpBottom.classList.remove('is-on');
    if (typeof win.requestAnimationFrame === 'function') {
      滚底RAF = win.requestAnimationFrame(function () {
        滚底RAF = 0;
        if (已销毁 || 状态.已滚动离开底部 || !剧情容器可见()) return;
        标记程序滚动();
        stream.scrollTop = stream.scrollHeight || 0;
        状态.上次剧情顶 = stream.scrollTop || 0;
        状态.上次剧情底距 = 0;
      });
    }
  }

  function 恢复剧情滚动(目标离开, 目标顶) {
    if (当前向导 && 向导包装 && 向导包装.parentNode === stream) {
      状态.已滚动离开底部 = false;
      jumpBottom.classList.remove('is-on');
      return;
    }
    const 离开 = 目标离开 !== undefined ? !!目标离开 : !!状态.已滚动离开底部;
    if (!离开) { 滚到底部(true); return; }
    取消滚底帧();
    const apply = function () {
      if (已销毁 || !剧情容器可见()) return;
      const 最大顶 = Math.max(0, (stream.scrollHeight || 0) - (stream.clientHeight || 0));
      const raw = (目标顶 !== undefined && 目标顶 !== null) ? 目标顶 : (状态.上次剧情顶 !== null ? 状态.上次剧情顶 : 最大顶);
      const t = Math.min(最大顶, Math.max(0, raw));
      标记程序滚动();
      stream.scrollTop = t;
      状态.上次剧情顶 = t;
      状态.上次剧情底距 = Math.max(0, (stream.scrollHeight || 0) - t - (stream.clientHeight || 0));
      状态.已滚动离开底部 = 状态.上次剧情底距 > 120;
      jumpBottom.classList.toggle('is-on', 状态.已滚动离开底部);
    };
    apply();
    if (typeof win.requestAnimationFrame === 'function') {
      滚底RAF = win.requestAnimationFrame(function () { 滚底RAF = 0; apply(); });
    }
  }

  function 锁定宿主滚动() {
    if (已锁滚动) return;
    try { 原bodyOverflow = doc.body.style.overflow || ''; doc.body.style.overflow = 'hidden'; 已锁滚动 = true; } catch (e) {}
  }

  function 恢复宿主滚动() {
    if (!已锁滚动) return;
    try { doc.body.style.overflow = 原bodyOverflow; } catch (e) {}
    已锁滚动 = false;
  }

  function 打开金手指() {
    设手机抽屉(false);
    const jsz = doc.getElementById('mz-jsz-host');
    const ball = jsz && jsz.querySelector ? jsz.querySelector('.mz-jsz-ball') : null;
    if (!ball) { 交互.轻提示('未检测到金手指模块。'); return; }
    try {
      const ev = new (win.KeyboardEvent || KeyboardEvent)('keydown', { key: 'Enter', bubbles: true });
      ball.dispatchEvent(ev);
    } catch (e) { 交互.轻提示('打开变量管理器失败。'); }
  }

  let 音频层 = null;
  let 音频浮层块 = null;
  function 关音频面板() {
    if (音频浮层块) { 音频浮层块.销毁(); 音频浮层块 = null; }
    if (音频层 && 音频层.parentNode) 音频层.parentNode.removeChild(音频层);
    音频层 = null;
  }

  function 刷新音乐钮状态() {
    const 开 = !!读音频配置(win).enabled;
    musicBtn.classList.toggle('is-on', 开);
    musicBtn.setAttribute('aria-pressed', String(开));
    musicBtn.setAttribute('aria-label', 开 ? '迷宫音频（已开启）' : '迷宫音频（已关闭）');
    moreMusLbl.textContent = 开 ? '音乐与音效（开）' : '音乐与音效';
  }

  function 打开音频面板() {
    设手机抽屉(false);
    if (音频层) { 关音频面板(); return; }
    关设置();
    音频层 = 元素('div', 'im-set-scrim');
    音频层.setAttribute('role', 'dialog');
    音频层.setAttribute('aria-modal', 'true');
    音频层.setAttribute('aria-label', '迷宫音频');
    音频层.addEventListener('click', function (e) { if (e.target === 音频层) 关音频面板(); });

    const card = 元素('div', 'im-set-card');
    const hd = 元素('div', 'im-set-hd');
    hd.appendChild(元素('b', null, '迷宫音频'));
    const xBtn = 元素('button', 'im-set-x');
    xBtn.type = 'button';
    xBtn.setAttribute('aria-label', '关闭音频面板');
    xBtn.appendChild(静态图标(doc, '关'));
    xBtn.addEventListener('click', 关音频面板);
    hd.appendChild(xBtn);

    const bd = 元素('div', 'im-set-bd');
    音频浮层块 = 构建音频控制块({ doc, 元素, win, 提示: 交互.轻提示 });
    bd.appendChild(音频浮层块.node);

    card.appendChild(hd);
    card.appendChild(bd);
    音频层.appendChild(card);
    root.appendChild(音频层);
  }

  获取音频引擎(win);
  刷新音乐钮状态();

  let 设置骰池块 = null;
  let 设置音频块 = null;
  function 关设置() {
    if (设置骰池块) { 设置骰池块.销毁(); 设置骰池块 = null; }
    if (设置音频块) { 设置音频块.销毁(); 设置音频块 = null; }
    if (设置层 && 设置层.parentNode) 设置层.parentNode.removeChild(设置层);
    设置层 = null;
  }

  function 打开设置() {
    设手机抽屉(false);
    if (设置层) { 关设置(); return; }
    关音频面板();
    设置层 = 元素('div', 'im-set-scrim');
    设置层.setAttribute('role', 'dialog');
    设置层.setAttribute('aria-modal', 'true');
    设置层.setAttribute('aria-label', '沉浸模式设置');
    设置层.addEventListener('click', function (e) { if (e.target === 设置层) 关设置(); });

    const card = 元素('div', 'im-set-card');
    const hd = 元素('div', 'im-set-hd');
    hd.appendChild(元素('b', null, '沉浸模式设置'));
    const xBtn = 元素('button', 'im-set-x');
    xBtn.type = 'button';
    xBtn.setAttribute('aria-label', '关闭设置');
    xBtn.appendChild(静态图标(doc, '关'));
    xBtn.addEventListener('click', 关设置);
    hd.appendChild(xBtn);

    const setTabs = 元素('div', 'im-set-tabs');
    setTabs.setAttribute('role', 'tablist');
    setTabs.setAttribute('aria-label', '设置分组');
    const tabDefs = [
      { id: 'general', label: '常规' },
      { id: 'dice', label: '骰池' },
      { id: 'audio', label: '音频' },
      { id: 'cache', label: '缓存与更新' },
    ];
    const paneMap = Object.create(null);
    const tabBtnMap = Object.create(null);
    const bd = 元素('div', 'im-set-bd');

    function 切设置页(id) {
      tabDefs.forEach(function (t) {
        const on = t.id === id;
        if (tabBtnMap[t.id]) tabBtnMap[t.id].setAttribute('aria-selected', String(on));
        if (paneMap[t.id]) paneMap[t.id].classList.toggle('is-active', on);
      });
    }

    tabDefs.forEach(function (t) {
      const b = 元素('button', 'im-set-tab', t.label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('data-set-tab', t.id);
      b.setAttribute('aria-selected', String(t.id === 'general'));
      b.addEventListener('click', function () { 切设置页(t.id); });
      tabBtnMap[t.id] = b;
      setTabs.appendChild(b);

      const pane = 元素('div', 'im-set-pane' + (t.id === 'general' ? ' is-active' : ''));
      pane.setAttribute('role', 'tabpanel');
      pane.setAttribute('data-set-pane', t.id);
      paneMap[t.id] = pane;
      bd.appendChild(pane);
    });

    // 1. 常规：界面模式、日夜主题、显示楼层数、玩家头像
    const modeRow = 元素('div', 'im-set-row');
    modeRow.appendChild(元素('span', 'k', '界面模式'));
    const toNative = 元素('button', 'im-set-btn', '切回原生模式');
    toNative.type = 'button';
    toNative.addEventListener('click', function () { 关设置(); 切到原生模式(); });
    modeRow.appendChild(toNative);
    paneMap.general.appendChild(modeRow);

    const themeRow = 元素('div', 'im-set-row');
    themeRow.appendChild(元素('span', 'k', '日夜主题'));
    const themeToggle = 元素('button', 'im-set-btn', 状态.主题 === 'light' ? '切到夜间' : '切到日间');
    themeToggle.type = 'button';
    themeToggle.addEventListener('click', function () {
      应用主题(状态.主题 === 'light' ? 'dark' : 'light', true);
      themeToggle.textContent = 状态.主题 === 'light' ? '切到夜间' : '切到日间';
    });
    themeRow.appendChild(themeToggle);
    paneMap.general.appendChild(themeRow);

    const pageSizeRow = 元素('div', 'im-set-row');
    pageSizeRow.appendChild(元素('span', 'k', '显示楼层数'));
    const segs = 元素('div', 'im-set-segs');
    const segBtns = [];
    function 刷楼数高亮() {
      segBtns.forEach(function (item) {
        item.btn.setAttribute('aria-pressed', String(状态.每页楼数 === item.val));
      });
    }
    楼数档位.forEach(function (val) {
      const b = 元素('button', 'im-set-seg', String(val));
      b.type = 'button';
      b.setAttribute('aria-label', '默认显示 ' + val + ' 层消息');
      b.addEventListener('click', function () {
        if (状态.每页楼数 === val && 状态.显示楼数 === val) return;
        状态.每页楼数 = 存每页楼数(win, val);
        状态.显示楼数 = 状态.每页楼数;
        刷楼数高亮();
        待全刷 = true;
        clearTimeout(刷流计时);
        if (状态.显示 && !已隐藏 && 状态.页 === '剧情') {
          待全刷 = false;
          渲染故事流(交互.读(), true);
        }
        交互.轻提示('已切换为默认显示 ' + val + ' 层');
      });
      segBtns.push({ val, btn: b });
      segs.appendChild(b);
    });
    刷楼数高亮();
    pageSizeRow.appendChild(segs);
    paneMap.general.appendChild(pageSizeRow);

    const avaBox = 元素('div', 'im-set-ava-box');
    avaBox.style.borderBottom = '0';
    avaBox.style.paddingBottom = '0';
    const avaTop = 元素('div', 'im-set-ava-top');
    const prev = 元素('div', 'im-set-ava-prev');
    function 刷预览(url) {
      清空节点(prev);
      const clean = 校验头像URL(url);
      if (clean) {
        const im = 元素('img');
        im.alt = '玩家头像';
        im.referrerPolicy = 'no-referrer';
        im.addEventListener('error', function () { 清空节点(prev); prev.textContent = '我'; });
        im.src = clean;
        prev.appendChild(im);
      } else prev.textContent = '我';
    }
    function 应用玩家头像改动(msg) {
      刷预览(状态.玩家头像);
      待全刷 = true;
      clearTimeout(刷流计时);
      if (状态.显示 && !已隐藏 && 状态.页 === '剧情') {
        待全刷 = false;
        渲染故事流(交互.读(), true);
      }
      交互.轻提示(msg);
    }
    刷预览(状态.玩家头像);
    const avaInfo = 元素('div');
    avaInfo.appendChild(元素('div', null, '玩家自定义头像 URL'));
    const avaSub = 元素('small', null, '支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。');
    avaSub.style.color = 'var(--im-muted)';
    avaInfo.appendChild(avaSub);
    avaTop.appendChild(prev);
    avaTop.appendChild(avaInfo);
    avaBox.appendChild(avaTop);

    const urlInput = 元素('input', 'im-set-url');
    urlInput.type = 'text';
    urlInput.inputMode = 'url';
    urlInput.placeholder = 'https://.../my-avatar.webp 或 /user/images/me.png';
    urlInput.value = 状态.玩家头像;
    urlInput.setAttribute('aria-label', '玩家头像地址');
    avaBox.appendChild(urlInput);

    const acts = 元素('div', 'im-set-acts');
    const clearBtn = 元素('button', 'im-set-btn', '清空');
    clearBtn.type = 'button';
    clearBtn.addEventListener('click', function () {
      urlInput.value = '';
      状态.玩家头像 = 存玩家头像(win, '');
      应用玩家头像改动('已清空玩家头像');
    });
    const saveBtn = 元素('button', 'im-set-btn is-pri', '保存头像');
    saveBtn.type = 'button';
    saveBtn.addEventListener('click', function () {
      const raw = String(urlInput.value || '').trim();
      const clean = 校验头像URL(raw);
      if (raw && !clean) { 交互.轻提示('地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。'); return; }
      状态.玩家头像 = 存玩家头像(win, clean);
      应用玩家头像改动(状态.玩家头像 ? '已保存玩家头像' : '已清除玩家头像');
    });
    acts.appendChild(clearBtn);
    acts.appendChild(saveBtn);
    avaBox.appendChild(acts);
    paneMap.general.appendChild(avaBox);

    // 2. 骰池：暗骰池开关 + 16 格预览
    const diceRow = 元素('div', 'im-set-row');
    diceRow.appendChild(元素('span', 'k', '暗骰池'));
    const sw = 元素('button', 'im-switch');
    sw.type = 'button';
    sw.setAttribute('aria-label', '暗骰池开关');
    sw.setAttribute('aria-pressed', String(!!状态.骰子));
    sw.addEventListener('click', function () {
      状态.骰子 = 设骰子开关(!状态.骰子);
      sw.setAttribute('aria-pressed', String(状态.骰子));
      if (设置骰池块) 设置骰池块.刷新();
    });
    diceRow.appendChild(sw);
    paneMap.dice.appendChild(diceRow);

    设置骰池块 = 构建暗骰池预览块({ doc, 元素, 清空: 清空节点, 读池, 掷一轮, 订阅骰池, 骰子已开 });
    设置骰池块.node.style.borderBottom = '0';
    paneMap.dice.appendChild(设置骰池块.node);

    // 3. 音频：迷宫音频全套控制
    设置音频块 = 构建音频控制块({ doc, 元素, win, 提示: 交互.轻提示 });
    paneMap.audio.appendChild(设置音频块.node);

    // 4. 缓存与更新：离线资源与更新块
    paneMap.cache.appendChild(构建离线与更新块({ doc, 元素, 提示: 交互.轻提示, win }));

    card.appendChild(hd);
    card.appendChild(setTabs);
    card.appendChild(bd);
    设置层.appendChild(card);
    root.appendChild(设置层);
  }

  function 触发重写() {
    try {
      const btn = doc.querySelector('#option_regenerate, #regenerate');
      if (btn && typeof btn.click === 'function') {
        状态.已滚动离开底部 = false;
        状态.上次剧情底距 = 0;
        状态.上次剧情顶 = null;
        btn.click();
        滚到底部(true);
        交互.轻提示('已触发重写');
        return;
      }
      const st = win.SillyTavern && typeof win.SillyTavern.getContext === 'function' ? win.SillyTavern.getContext() : null;
      if (st && typeof st.regenerate === 'function') {
        状态.已滚动离开底部 = false;
        状态.上次剧情底距 = 0;
        状态.上次剧情顶 = null;
        st.regenerate();
        滚到底部(true);
        交互.轻提示('已触发重写');
        return;
      }
      交互.轻提示('当前环境未检测到酒馆重写入口');
    } catch (e) {
      交互.轻提示('触发重写失败，请切回原生模式操作。');
    }
  }

  function 发送行动() {
    const 文本 = String(inputEl.value || '').trim();
    if (!文本) return;
    const stInput = doc.querySelector('#send_textarea');
    const stSend = doc.querySelector('#send_but');
    if (!stInput) { 交互.轻提示('未找到酒馆输入框，草稿已保留。'); return; }
    const 原值 = String(stInput.value || '').replace(/\s+$/, '');
    stInput.value = 原值 ? 原值 + '\n' + 文本 : 文本;
    try { stInput.dispatchEvent(new (win.Event || Event)('input', { bubbles: true })); } catch (e) {}
    try {
      const optMenu = doc.querySelector('#options');
      if (optMenu && typeof win.getComputedStyle === 'function' && win.getComputedStyle(optMenu).display !== 'none') {
        const optBtn = doc.querySelector('#options_button');
        if (optBtn && typeof optBtn.click === 'function') optBtn.click();
      }
    } catch (e) {}
    if (stSend && typeof stSend.click === 'function') {
      inputEl.value = '';
      调输入高();
      状态.已滚动离开底部 = false;
      状态.上次剧情底距 = 0;
      状态.上次剧情顶 = null;
      try { stSend.click(); } catch (e) { inputEl.value = 文本; 调输入高(); 交互.轻提示('触发发送失败，草稿已保留。'); return; }
      滚到底部(true);
      交互.轻提示('已发送行动');
    } else {
      inputEl.value = '';
      调输入高();
      交互.轻提示('已填入酒馆输入框，请切回原生模式手动发送。');
    }
  }

  function 刷导航高亮() {
    全部页签.forEach(function (name) {
      const on = 状态.页 === name;
      if (navBtns[name]) {
        if (on) navBtns[name].setAttribute('aria-current', 'page');
        else navBtns[name].removeAttribute('aria-current');
      }
      if (bnavBtns[name]) {
        if (on) bnavBtns[name].setAttribute('aria-current', 'page');
        else bnavBtns[name].removeAttribute('aria-current');
      }
    });
  }

  function 切换页面(页名) {
    if (!全部页签.includes(页名)) 页名 = '剧情';
    const 原页 = 状态.页;
    if (原页 === '剧情' && 页名 !== '剧情') 记录剧情滚动();
    状态.页 = 页名;
    存记忆页(win, 页名);
    刷导航高亮();
    const 是剧情 = 页名 === '剧情';
    mVitals.classList.toggle('is-hide', !是剧情);
    streamWrap.classList.toggle('is-hide', !是剧情);
    composer.classList.toggle('is-hide', !是剧情);
    pageHost.classList.toggle('is-hide', 是剧情);
    const s = 交互.读();
    渲染主区(s);
    if (是剧情) 恢复剧情滚动();
  }

  function 渲染顶栏(s) {
    const w = s.世界 || {};

    清空节点(locEyebrow);
    清空节点(locText);
    const parts = 三级地点文本(w);
    if (parts.length > 1) {
      const upper = parts.slice(0, -1);
      upper.forEach(function (seg, i) {
        if (i > 0) locEyebrow.appendChild(元素('span', 'sep', '/'));
        locEyebrow.appendChild(doc.createTextNode(seg));
      });
      locEyebrow.style.display = '';
      locText.textContent = parts[parts.length - 1];
    } else {
      locEyebrow.style.display = 'none';
      locText.textContent = parts[0];
    }
    const fullLoc = parts.join(' · ');
    locText.title = fullLoc;
    locEyebrow.title = fullLoc;

    清空节点(clockEl);
    const tk = w.时刻 || {};
    if (tk.月 && tk.日) {
      const mm = String(tk.月).padStart(2, '0');
      const dd = String(tk.日).padStart(2, '0');
      clockEl.appendChild(元素('span', 'im-cal-big', mm + '/' + dd));
      const sub = 元素('span', 'im-cal-sub');
      const line1 = (tk.年 ? tk.年 + '年' : '') + (tk.时间 ? (tk.年 ? ' · ' : '') + tk.时间 : '');
      if (line1) sub.appendChild(元素('b', null, line1));
      if (w.天气) sub.appendChild(元素('span', null, w.天气));
      clockEl.appendChild(sub);
    } else {
      clockEl.textContent = 格式化时刻(w.时刻) + (w.天气 ? ' · ' + w.天气 : '');
    }

    const bgInfo = 提取背景信息(w);
    backdrop.setAttribute('data-bg-tone', bgInfo.tone);
    bgViewBtn.classList.toggle('is-hide', !bgInfo.url);
    if (bgInfo.url) {
      if (bgImg.getAttribute('data-bg-url') !== bgInfo.url) {
        bgImg.setAttribute('data-bg-url', bgInfo.url);
        挂载弹性图(bgImg, bgInfo.url, { win });
      }
      bgImg.style.display = 'block';
    } else {
      bgImg.removeAttribute('data-bg-url');
      bgImg.style.display = 'none';
    }

    const posKey = String(w.深度) + '|' + String((w.位置 && w.位置.小区域) || '');
    状态.上次位置键 = posKey;
  }

  function 仪表格(名, 显示值, 比例, 类) {
    const g = 元素('div', 'im-vg ' + 类);
    const top = 元素('div', 'im-vg-top');
    top.appendChild(元素('span', 'im-vg-lb', 名));
    const nWrap = 元素('span', 'im-vg-n');
    const sp = String(显示值 || '').split('/');
    nWrap.appendChild(元素('b', null, sp[0]));
    if (sp.length > 1) nWrap.appendChild(元素('small', null, '/' + sp[1]));
    top.appendChild(nWrap);
    const tr = 元素('div', 'im-vg-tr');
    const fi = 元素('i');
    fi.style.width = Math.max(0, Math.min(100, 比例)) + '%';
    tr.appendChild(fi);
    g.appendChild(top);
    g.appendChild(tr);
    return g;
  }

  function 渲染手机速览(s) {
    清空节点(mVitals);
    const p = s.玩家 || { 生命: {}, 状态: { 异常: {} } };
    const 血 = p.生命 || {};
    const hpLow = 血.最大HP > 0 && (血.当前HP / 血.最大HP) < 0.3;
    const satLow = s.饱食度 < 30;
    const morLow = s.士气 < 30;
    const 异 = (p.状态 && p.状态.异常) || {};
    const 异名 = Object.keys(异);
    if (p.状态 && p.状态.体虚) 异名.unshift('体虚');

    const nums = 元素('button', 'im-mv-nums');
    nums.type = 'button';
    nums.setAttribute('aria-label', '查看玩家状态详情');
    const 加项 = (类, 名, 值, 低) => {
      const c = 元素('span', 'im-mv-chip ' + 类 + (低 ? ' is-low' : ''));
      c.appendChild(元素('i'));
      c.appendChild(doc.createTextNode(名 + ' ' + Math.max(0, Math.round(值 || 0))));
      nums.appendChild(c);
    };
    加项('hp', 'HP', 血.当前HP, hpLow);
    if (血.最大MP > 0) 加项('mp', 'MP', 血.当前MP, false);
    加项('sat', '饱', s.饱食度, satLow);
    加项('mor', '士', s.士气, morLow);
    if (异名.length) nums.appendChild(元素('span', 'im-mv-ail', 异名[0] + (异名.length > 1 ? '+' + (异名.length - 1) : '')));
    nums.addEventListener('click', function () { 切换页面('玩家'); });
    mVitals.appendChild(nums);

    const 在场数 = Object.keys(s.在场 || {}).length;
    const pBtn = 元素('button', 'im-mv-party', '在场 ' + 在场数 + ' ›');
    pBtn.type = 'button';
    pBtn.addEventListener('click', function () { 切换页面('关系'); });
    mVitals.appendChild(pBtn);
  }

  function 渲染右栏(s) {
    渲染手机速览(s);
    清空节点(rail);

    const p = s.玩家 || { 生命: {}, 状态: { 异常: {} }, 金钱: 0 };
    const 血 = p.生命 || {};
    const satLow = s.饱食度 < 30;
    const morLow = s.士气 < 30;
    const 异 = (p.状态 && p.状态.异常) || {};
    const 异名 = Object.keys(异);
    if (p.状态 && p.状态.体虚) 异名.unshift('体虚');

    /* 1. 状态 · VITALS（2×2 衬线大数字斜条） */
    const vitSec = 元素('section');
    const vHd = 元素('div', 'im-vitals-hd');
    vHd.appendChild(元素('span', null, '状态 · VITALS'));
    vHd.appendChild(元素('i'));
    vitSec.appendChild(vHd);

    const vGrid = 元素('div', 'im-vgrid');
    vGrid.appendChild(仪表格('HP', Math.max(0, Math.round(血.当前HP || 0)) + '/' + Math.max(0, Math.round(血.最大HP || 0)), 血.最大HP > 0 ? (血.当前HP / 血.最大HP) * 100 : 0, 'hp'));
    vGrid.appendChild(仪表格('MP', Math.max(0, Math.round(血.当前MP || 0)) + '/' + Math.max(0, Math.round(血.最大MP || 0)), 血.最大MP > 0 ? (血.当前MP / 血.最大MP) * 100 : 0, 'mp'));
    vGrid.appendChild(仪表格(satLow ? '饱食 · 低' : '饱食', String(Math.max(0, Math.round(s.饱食度 || 0))), s.饱食度 || 0, satLow ? 'low' : 'sat'));
    vGrid.appendChild(仪表格(morLow ? '士气 · 低' : '士气', String(Math.max(0, Math.round(s.士气 || 0))), s.士气 || 0, morLow ? 'low' : 'mor'));
    vitSec.appendChild(vGrid);

    const subRow = 元素('div', 'im-sub-row');
    const ailWrap = 元素('div', 'im-ail-wrap');
    if (异名.length) {
      异名.forEach(function (k) {
        const it = 异[k] || {};
        const txt = k + (k !== '体虚' && it.级 ? '·' + it.级 + '级' : '') + (it.部位 ? ' ' + it.部位 : '') + (it.剩余 ? ' ' + it.剩余 : '');
        const pill = 元素('span', 'im-pill', txt);
        pill.setAttribute('data-lv', k === '体虚' ? '0' : String(it.级 || 1));
        ailWrap.appendChild(pill);
      });
    } else {
      ailWrap.appendChild(元素('span', 'im-quiet', '无异常'));
    }
    subRow.appendChild(ailWrap);
    subRow.appendChild(元素('span', 'im-gold-camp', (p.金钱 || 0) + ' G · ' + ((s.世界 && s.世界.营地) || '未设营地')));
    vitSec.appendChild(subRow);
    rail.appendChild(vitSec);

    const sep1 = 元素('div', 'im-tilt-sep');
    sep1.appendChild(静态图标(doc, '斜线分隔1'));
    rail.appendChild(sep1);

    /* 2. 此刻在场：无头像、无焦点特权，全员等权列出姓名 + 状态 + 心声 */
    const 在场表 = s.在场 || {};
    const 在场名 = Object.keys(在场表);
    const pSec = 元素('section', 'im-party-sec');
    const pHd = 元素('div', 'im-party-hd');
    pHd.appendChild(元素('b', null, '此刻在场 · ' + 在场名.length + ' 人'));
    const pLink = 元素('button', 'im-party-link', '查看全部 → 关系');
    pLink.type = 'button';
    pLink.addEventListener('click', function () { 设手机抽屉(false); 切换页面('关系'); });
    pHd.appendChild(pLink);
    pSec.appendChild(pHd);

    const pList = 元素('div', 'im-party-list');
    if (!在场名.length) {
      pList.appendChild(元素('div', 'im-quiet', '当前独自一人'));
    } else {
      在场名.forEach(function (name) {
        const it = 在场表[name] || {};
        const row = 元素('div', 'im-p-row');
        const top = 元素('div', 'im-p-top');
        top.appendChild(元素('span', 'im-p-name', name));
        if (it.此刻状态) top.appendChild(元素('span', 'im-p-state', it.此刻状态));
        row.appendChild(top);
        if (it.心声) row.appendChild(元素('div', 'im-p-thought', '「' + it.心声 + '」'));
        pList.appendChild(row);
      });
    }
    pSec.appendChild(pList);
    rail.appendChild(pSec);

    const sep2 = 元素('div', 'im-tilt-sep');
    sep2.appendChild(静态图标(doc, '斜线分隔2'));
    rail.appendChild(sep2);

    /* 3. 委托与传闻（极简底线折叠） */
    const accSec = 元素('section', 'im-acc-sec');

    const 委表 = s.委托 || {};
    const 委名 = Object.keys(委表);
    const qBtn = 元素('button', 'im-acc-btn is-gold');
    qBtn.type = 'button';
    qBtn.setAttribute('aria-expanded', String(状态.委托展开));
    qBtn.appendChild(元素('span', null, '委托'));
    const qArr = 元素('span', 'arr');
    qArr.appendChild(静态图标(doc, '下角'));
    qBtn.appendChild(qArr);
    const qBody = 元素('div', 'im-acc-body' + (状态.委托展开 ? '' : ' is-hide'));
    if (!委名.length) {
      qBody.appendChild(元素('div', 'im-quiet', '暂无进行中的委托'));
    } else {
      委名.forEach(function (k) {
        const it = 委表[k] || {};
        const line = [k, it.报酬, it.状态].filter(Boolean).join(' · ');
        qBody.appendChild(元素('div', 'im-acc-line', line));
      });
    }
    qBtn.addEventListener('click', function () {
      状态.委托展开 = !状态.委托展开;
      qBtn.setAttribute('aria-expanded', String(状态.委托展开));
      qBody.classList.toggle('is-hide', !状态.委托展开);
    });
    accSec.appendChild(qBtn);
    accSec.appendChild(qBody);

    const 闻列 = ((s.世界 && s.世界.传闻) || []).filter(Boolean);
    const rBtn = 元素('button', 'im-acc-btn is-cyan');
    rBtn.type = 'button';
    rBtn.setAttribute('aria-expanded', String(状态.传闻展开));
    rBtn.appendChild(元素('span', null, '传闻'));
    const rArr = 元素('span', 'arr');
    rArr.appendChild(静态图标(doc, '下角'));
    rBtn.appendChild(rArr);
    const rBody = 元素('div', 'im-acc-body' + (状态.传闻展开 ? '' : ' is-hide'));
    if (!闻列.length) {
      rBody.appendChild(元素('div', 'im-quiet', '今日暂无新传闻'));
    } else {
      闻列.forEach(function (t) { rBody.appendChild(元素('div', 'im-acc-line is-muted', t)); });
    }
    rBtn.addEventListener('click', function () {
      状态.传闻展开 = !状态.传闻展开;
      rBtn.setAttribute('aria-expanded', String(状态.传闻展开));
      rBody.classList.toggle('is-hide', !状态.传闻展开);
    });
    accSec.appendChild(rBtn);
    accSec.appendChild(rBody);
    rail.appendChild(accSec);

    /* 4. GM 锐评 */
    if (s.GM锐评) {
      rail.appendChild(元素('div', 'im-gm-note', 'GM：' + s.GM锐评));
    }
  }

  /* ---- 故事流解析与构建 ---- */
  function 创建头像框(name, cls, customUrl) {
    const d = 元素('div', cls);
    if (customUrl !== undefined) {
      const url = 校验头像URL(customUrl);
      if (!url) { d.textContent = String(name || '？').slice(0, 1); return d; }
      const img = 元素('img');
      img.alt = String(name || '');
      img.loading = 'eager';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', function () { 清空节点(d); d.textContent = String(name || '？').slice(0, 1); });
      img.src = url;
      d.appendChild(img);
      return d;
    }
    挂载角色头像图({
      容器: d,
      名: name,
      元素,
      清空: 清空节点,
      win,
      挂载弹性图,
      loading: 'lazy',
    });
    return d;
  }

  function 创建图鉴大卡(dishName) {
    const clean = String(dishName || '').trim();
    const btn = 元素('button', 'im-codex');
    btn.type = 'button';
    btn.setAttribute('aria-label', '查看' + clean + '大图');

    btn.appendChild(元素('span', 'im-codex-tab', '图鉴'));

    const pic = 元素('div', 'im-codex-pic');
    const full = 菜原图地址(clean);
    const thumb = 菜缩略图地址(clean);
    if (full || thumb) {
      const im = 元素('img');
      im.alt = clean;
      im.loading = 'lazy';
      im.decoding = 'async';
      挂载弹性图(im, full || thumb, {
        额外备用: (thumb && full && thumb !== full) ? [thumb] : [],
        回调失败: function () {
          清空节点(pic);
          pic.appendChild(元素('div', 'im-codex-fallback', 'CG · ' + clean));
        },
        win,
      });
      pic.appendChild(im);
    } else {
      pic.appendChild(元素('div', 'im-codex-fallback', 'CG · ' + clean));
    }
    btn.appendChild(pic);

    const foot = 元素('div', 'im-codex-foot');
    foot.appendChild(元素('span', 'im-codex-name', '图鉴 · ' + clean));
    foot.appendChild(元素('span', 'im-codex-cue', '点击放大'));
    btn.appendChild(foot);
    btn.addEventListener('click', function () { 灯箱.开灯箱(clean, null); });
    return btn;
  }

  function 创建判定徽章(el) {
    const 读文字 = (sels) => {
      for (const sel of sels) {
        const hit = el.querySelector && el.querySelector(sel);
        if (hit && hit.textContent) return hit.textContent.trim();
      }
      return '';
    };
    const r = el.getAttribute('data-r') || 读文字(['.mz-r', '.custom-mz-r']) || '判定';
    const n = 读文字(['.mz-n', '.custom-mz-n']);
    const v = 读文字(['.mz-v', '.custom-mz-v']);
    const em = 读文字(['em']);
    const sk = 读文字(['.mz-sk', '.custom-mz-sk']);
    const parts = [];
    if (n) parts.push(n);
    if (v) parts.push(v + (em ? '/' + em : ''));
    if (sk) parts.push(sk);
    parts.push(r);
    const wrap = 元素('span', 'im-check', parts.join('｜'));
    wrap.setAttribute('data-r', r);
    return wrap;
  }

  function 创建NPC对白(speaker, line, mixed) {
    const row = 元素('div', 'im-dlg is-npc');
    row.appendChild(创建头像框(speaker, 'im-ava'));
    const body = 元素('div', 'im-dlg-body');
    body.appendChild(元素('div', 'im-spk-tag', speaker));
    const bubble = 元素('div', 'im-bubble-npc');
    const p = 元素('p');
    if (mixed) {
      const segs = String(line || '').split(/([「『“"][^」』”"]*[」』”"])/g);
      segs.forEach(function (seg) {
        if (!seg) return;
        if (/^[「『“"][\s\S]*[」』”"]$/.test(seg)) p.appendChild(doc.createTextNode(seg));
        else p.appendChild(元素('span', 'im-dlg-act', seg));
      });
    } else {
      p.textContent = String(line || '');
    }
    bubble.appendChild(p);
    body.appendChild(bubble);
    row.appendChild(body);
    return row;
  }

  function 创建玩家对白(line) {
    const row = 元素('div', 'im-dlg is-user');
    const bubble = 元素('div', 'im-bubble-user');
    bubble.appendChild(元素('p', null, line));
    row.appendChild(bubble);
    row.appendChild(创建头像框('我', 'im-ava', 状态.玩家头像));
    return row;
  }

  function 创建特写卡(node) {
    const sinEl = node.querySelector && node.querySelector('.mz-qsin, .custom-mz-qsin');
    const whoEl = node.querySelector && node.querySelector('.mz-qwho, .custom-mz-qwho');
    const txEl = node.querySelector && node.querySelector('.mz-t, .custom-mz-t');
    const sin = (sinEl && sinEl.textContent) ? sinEl.textContent.trim() : '';
    const who = (whoEl && whoEl.textContent) ? whoEl.textContent.trim() : '';
    const text = (txEl && txEl.textContent) ? txEl.textContent.trim() : String(node.textContent || '').trim();
    const metaCfg = 罪色表[sin] || { 色: '#d96a2b', 字: sin.slice(0, 1) || '念' };

    const wrap = 元素('div', 'im-closeup-wrap');
    const card = 元素('article', 'im-closeup');
    card.style.setProperty('--cu-color', metaCfg.色);
    card.appendChild(元素('span', 'im-cu-wm', metaCfg.字));
    card.appendChild(创建头像框(who || '？', 'im-cu-ava'));
    const content = 元素('div', 'im-cu-content');
    const meta = 元素('div', 'im-cu-meta');
    if (sin) meta.appendChild(元素('span', 'im-cu-sin', sin));
    if (who) meta.appendChild(元素('span', 'im-cu-who', who));
    content.appendChild(meta);
    content.appendChild(元素('p', 'im-cu-line', text));
    card.appendChild(content);
    wrap.appendChild(card);
    return wrap;
  }

  function 解析文本行(text, outArr, s, 角色名单) {
    const lines = String(text || '').split(/\n+/);
    const 名单 = 角色名单 || 收集已知角色名(s.人物, s.在场);
    let narrBuf = [];
    function 冲刷旁白() {
      const clean = narrBuf.map((x) => x.trim()).filter(Boolean).join('\n');
      narrBuf = [];
      if (!clean) return;
      const wrap = 元素('div', 'im-narr-wrap');
      const box = 元素('div', 'im-narr');
      clean.split('\n').forEach(function (line) { box.appendChild(元素('p', null, line)); });
      wrap.appendChild(box);
      outArr.push(wrap);
    }
    lines.forEach(function (raw) {
      const t = raw.trim();
      if (!t || 是代码提示文本(t)) return;
      const dlg = 解析对白行(t, s.人物, s.在场, 名单);
      if (dlg) {
        冲刷旁白();
        outArr.push(创建NPC对白(dlg.speaker, dlg.content, dlg.mixed));
      } else {
        narrBuf.push(t);
      }
    });
    冲刷旁白();
  }

  function 构建楼层内容(mesEl, s) {
    const isUser = mesEl.getAttribute && mesEl.getAttribute('is_user') === 'true';
    const floor = 元素('article', 'im-floor' + (isUser ? ' is-user' : ''));
    const textEl = mesEl.querySelector ? (mesEl.querySelector('.mes_text') || mesEl) : mesEl;

    if (!isUser && 是向导首楼(mesEl)) return floor;

    if (isUser) {
      floor.appendChild(创建玩家对白(String(textEl.textContent || '').trim() || '（空消息）'));
      return floor;
    }

    const 角色名单 = 收集已知角色名(s.人物, s.在场);
    const blocks = [];
    let 跳过代码 = false;
    let inlineNarr = null;
    function 结束旁白() {
      if (inlineNarr && inlineNarr.childNodes && inlineNarr.childNodes.length) blocks.push(inlineNarr);
      inlineNarr = null;
    }
    function 确保旁白() {
      if (!inlineNarr) inlineNarr = 元素('div', 'im-narr-wrap');
      return inlineNarr;
    }

    function 遍历节点(node) {
      if (!node) return;
      if (node.nodeType === 3) {
        const txt = String(node.textContent || '');
        if (!txt.trim()) return;
        if (是代码提示文本(txt)) { 跳过代码 = true; return; }
        const hasDlg = txt.split(/\n+/).some((l) => !!解析对白行(l, s.人物, s.在场, 角色名单));
        if (hasDlg) { 结束旁白(); 解析文本行(txt, blocks, s, 角色名单); }
        else 确保旁白().appendChild(元素('p', 'im-narr', txt.trim()));
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = String(node.tagName || '').toUpperCase();
      if (是前端代码块节点(node, tag)) { 跳过代码 = true; return; }

      if (节点匹配类(node, 'mz-d')) {
        确保旁白().appendChild(创建判定徽章(node));
        return;
      }

      const fig = (tag === 'FIGURE' && node.getAttribute && node.getAttribute('data-id'))
        ? node
        : (节点匹配类(node, 'mz-cgw') && node.querySelector ? node.querySelector('figure[data-id]') : null);
      if (fig && fig.getAttribute('data-id')) {
        结束旁白();
        blocks.push(创建图鉴大卡(fig.getAttribute('data-id')));
        return;
      }

      if (节点匹配类(node, 'mz-qw')) {
        结束旁白();
        blocks.push(创建特写卡(node));
        return;
      }

      if (tag === 'P' || tag === 'DIV' || tag === 'SECTION' || tag === 'BLOCKQUOTE') {
        const 仅文本 = !node.querySelector || !node.querySelector(跳过子选择器);
        if (仅文本) {
          const raw = String(node.textContent || '').trim();
          if (!raw) return;
          if (是代码提示文本(raw)) { 跳过代码 = true; return; }
          结束旁白();
          解析文本行(raw, blocks, s, 角色名单);
          return;
        }
        Array.prototype.forEach.call(node.childNodes || [], 遍历节点);
        结束旁白();
        return;
      }
      if (tag === 'BR') return;
      Array.prototype.forEach.call(node.childNodes || [], 遍历节点);
    }

    Array.prototype.forEach.call(textEl.childNodes || [], 遍历节点);
    结束旁白();

    if (!blocks.length) {
      if (跳过代码 || 是向导首楼(mesEl)) return floor;
      const wrap = 元素('div', 'im-narr-wrap');
      wrap.appendChild(元素('p', 'im-narr', String(textEl.textContent || '').trim() || '（空消息）'));
      floor.appendChild(wrap);
    } else {
      blocks.forEach(function (b) { floor.appendChild(b); });
    }
    return floor;
  }

  function 读楼层列表() {
    const chat = doc.querySelector('#chat');
    if (!chat || !chat.querySelectorAll) return [];
    return Array.prototype.slice.call(chat.querySelectorAll('.mes'));
  }

  function 取楼层净文本(mesEl) {
    if (!mesEl) return '';
    try {
      const root = (mesEl.querySelector && mesEl.querySelector('.mes_text')) || mesEl;
      const parts = [];
      const 走 = (node) => {
        if (!node) return;
        if (node.nodeType === 3) {
          const s = String(node.nodeValue !== undefined ? node.nodeValue : (node.textContent || ''));
          if (s && s.trim()) parts.push(s.trim());
          return;
        }
        if (node.nodeType !== 1) return;
        const tag = String(node.tagName || '').toUpperCase();
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'PRE' || tag === 'CODE' || tag === 'IFRAME' || tag === 'TEXTAREA' || tag === 'NOSCRIPT') return;
        if (node.classList && (node.classList.contains('TH-render') || node.classList.contains('custom-TH-render') || node.classList.contains('mf-precheck') || node.classList.contains('mz-sb') || node.classList.contains('custom-mz-sb') || node.classList.contains('mz-var') || node.classList.contains('custom-mz-var'))) return;
        Array.prototype.forEach.call(node.childNodes || [], 走);
      };
      走(root);
      return parts.join(' ').replace(/显示前端代码块[\s\S]*/g, '').replace(/\s+/g, ' ').trim();
    } catch (e) {
      return '';
    }
  }

  function 是向导首楼(mesEl) {
    if (!mesEl) return false;
    try {
      if (mesEl.querySelector && (mesEl.querySelector('#mf-setup') || mesEl.querySelector('.mf-precheck'))) return true;
      const mesid = mesEl.getAttribute ? mesEl.getAttribute('mesid') : null;
      const isUser = mesEl.getAttribute ? mesEl.getAttribute('is_user') === 'true' : false;
      const text = String(mesEl.textContent || '');
      if (text.includes('【开局向导】') || text.includes('正在载入建档向导') || text.includes('若此处只看到文字或代码块')) return true;
      if ((mesid === '0' || mesid === 0) && !isUser) {
        if (text.includes('冒险者登记')) return true;
        /* 只统计 .mes_text 内剔除 script/style/iframe/TH-render/mf-precheck 后的净正文，防宿主时间戳与渲染壳干扰 */
        const 净文 = 取楼层净文本(mesEl);
        const 有正文 = 净文.length >= 80;
        if (!有正文 && mesEl.querySelector && mesEl.querySelector('iframe, .TH-render, .custom-TH-render')) return true;
        if (!读已发建档() && !有正文) return true;
      }
    } catch (e) {}
    return false;
  }

  function 清理内嵌向导() {
    clearTimeout(向导轮询计时);
    向导轮询计时 = 0;
    向导重试次数 = 0;
    if (当前向导 && typeof 当前向导.销毁 === 'function') {
      try { 当前向导.销毁(); } catch (e) {}
    }
    当前向导 = null;
    if (向导包装 && 向导包装.parentNode) 向导包装.parentNode.removeChild(向导包装);
    向导包装 = null;
  }

  function 挂载内嵌向导() {
    if (当前向导 && 向导包装) {
      if (typeof 当前向导.设定主题 === 'function') {
        try { 当前向导.设定主题(状态.主题); } catch (e) {}
      }
      return 向导包装;
    }
    const loader = win.__DMK_SETUP_LOADER__;
    if (!loader || typeof loader.挂载 !== 'function') return null;

    const wrap = 元素('div', 'im-wizard-wrap');
    const bar = 元素('div', 'im-wizard-bar');
    bar.appendChild(元素('b', null, '冒险者登记 · 沉浸建档'));
    const fallbackBtn = 元素('button', 'im-empty-act is-ghost', '回原生 #0');
    fallbackBtn.type = 'button';
    fallbackBtn.style.padding = '4px 10px';
    fallbackBtn.style.fontSize = '11.5px';
    fallbackBtn.addEventListener('click', 切到原生模式);
    bar.appendChild(fallbackBtn);
    wrap.appendChild(bar);

    const mount = 元素('div', 'im-wizard-host');
    mount.addEventListener('setup:done', function () {
      向导已结束 = true;
      交互.轻提示('建档已完成，正在开启第一段剧情…');
      刷新全部(true);
      调度刷新故事(true);
    });
    wrap.appendChild(mount);

    try {
      const handle = loader.挂载(mount, {
        影子根: true,
        内嵌: true,
        主题: 状态.主题,
        文档: doc,
      });
      if (!handle) return null;
      当前向导 = handle;
      向导包装 = wrap;
      向导重试次数 = 0;
      clearTimeout(向导轮询计时);
      向导轮询计时 = 0;
      状态.已滚动离开底部 = false;
      jumpBottom.classList.remove('is-on');
      return wrap;
    } catch (e) {
      console.warn('[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口', e && e.message);
      return null;
    }
  }

  function 读已发建档() {
    try {
      const fn = typeof getVariables === 'function' ? getVariables : win.getVariables;
      if (typeof fn !== 'function') return false;
      const v = fn({ type: 'chat' }) || {};
      return !!v['迷宫饭_已发建档消息'];
    } catch (e) {
      return false;
    }
  }

  function 渲染空态向导卡(s, allMes) {
    const 已发建档 = 读已发建档();
    const 首楼是向导 = allMes.length === 1 && 是向导首楼(allMes[0]);
    const 无正文待建档 = !已发建档 && allMes.length === 1 && 取楼层净文本(allMes[0]).length < 80;
    const 需要建档 = !已发建档 && (首楼是向导 || 无正文待建档 || allMes.length === 0 || !s || !s.就绪);
    if (需要建档 || 向导已结束) {
      const embedded = 挂载内嵌向导();
      if (embedded) return embedded;

      const card = 元素('div', 'im-empty-story');
      const 有首楼向导 = 首楼是向导 || allMes.some(是向导首楼);
      if (有首楼向导 && 向导重试次数 < 15 && !已销毁) {
        card.appendChild(元素('b', null, '冒险者登记 · 正在载入'));
        card.appendChild(元素('p', null, '正在连接首楼建档向导，稍候片刻即可直接在此完成建档。'));
        if (!向导轮询计时) {
          向导轮询计时 = setTimeout(function () {
            向导轮询计时 = 0;
            向导重试次数 += 1;
            if (!已销毁 && 状态.显示 && !已隐藏) 渲染故事流(交互.读(), true);
          }, 400);
        }
        const btn = 元素('button', 'im-empty-act is-ghost', '直接回原生建档 →');
        btn.type = 'button';
        btn.addEventListener('click', 切到原生模式);
        card.appendChild(btn);
        return card;
      }

      card.appendChild(元素('b', null, '冒险者登记 · 尚未建档'));
      card.appendChild(元素('p', null, 首楼是向导
        ? '未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。'
        : '当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。'));
      const btn = 元素('button', 'im-empty-act', '切回原生完成建档 →');
      btn.type = 'button';
      btn.addEventListener('click', 切到原生模式);
      card.appendChild(btn);
      return card;
    }
    const card = 元素('div', 'im-empty-story');
    card.appendChild(元素('b', null, '建档已完成'));
    card.appendChild(元素('p', null, '正在等待第一段剧情，也可以直接在下方输入框发出行动。'));
    return card;
  }

  function 同步加载更多按钮(hiddenCount) {
    const first = stream.firstChild;
    const existingMore = (first && (first.className === 'im-load-more' || (first.classList && first.classList.contains('im-load-more'))))
      ? first
      : (stream.querySelector ? stream.querySelector('.im-load-more') : null);
    if (hiddenCount <= 0) {
      if (existingMore && existingMore.parentNode) existingMore.parentNode.removeChild(existingMore);
      return;
    }
    const 文案 = '载入更早楼层（剩余 ' + hiddenCount + ' 楼）';
    if (existingMore) {
      existingMore.textContent = 文案;
      return;
    }
    const more = 元素('button', 'im-load-more', 文案);
    more.type = 'button';
    more.addEventListener('click', function () {
      const prevH = stream.scrollHeight || 0;
      const prevTop = stream.scrollTop || 0;
      状态.显示楼数 += 状态.每页楼数;
      渲染故事流(交互.读(), true, false, true);
      const nextTop = Math.max(0, prevTop + ((stream.scrollHeight || 0) - prevH));
      标记程序滚动();
      stream.scrollTop = nextTop;
      状态.上次剧情顶 = nextTop;
      状态.上次剧情底距 = Math.max(0, (stream.scrollHeight || 0) - nextTop - (stream.clientHeight || 0));
      状态.已滚动离开底部 = 状态.上次剧情底距 > 120;
      jumpBottom.classList.toggle('is-on', 状态.已滚动离开底部);
    });
    if (stream.firstChild && typeof stream.insertBefore === 'function') stream.insertBefore(more, stream.firstChild);
    else stream.appendChild(more);
  }

  function 渲染故事流(s, 强制重建, 仅末楼, 跳过滚位恢复) {
    const allMes = 读楼层列表();
    if (!allMes.length) {
      上次切片 = [];
      const node = 渲染空态向导卡(s, allMes);
      if (node && node === 向导包装 && node.parentNode === stream) return;
      标记程序滚动();
      清空节点(stream);
      stream.appendChild(node);
      return;
    }

    const total = allMes.length;
    const startIdx = Math.max(0, total - 状态.显示楼数);
    const slice = allMes.slice(startIdx);
    const hiddenCount = startIdx;
    const npc头像版本 = 读自定义头像版本(win);

    if (!强制重建 && 上次切片.length > 0 && !当前向导) {
      const shift = slice.length ? 上次切片.indexOf(slice[0]) : -1;
      const 重叠长 = shift >= 0 ? (上次切片.length - shift) : 0;
      let 可增量 = shift >= 0 && 重叠长 > 0 && 重叠长 <= slice.length;
      if (可增量) {
        for (let i = 0; i < 重叠长; i++) {
          if (上次切片[shift + i] !== slice[i]) { 可增量 = false; break; }
        }
      }
      if (可增量) {
        const curFloors = Array.prototype.slice.call(stream.children).filter(
          (c) => !节点匹配类(c, 'im-load-more') && !节点匹配类(c, 'im-empty-story') && !节点匹配类(c, 'im-wizard-wrap')
        );
        const 有可见旧楼 = curFloors.length > 0;
        if (有可见旧楼) {
          let 末尾变了 = false;
          let 滑出高 = 0;
          if (shift > 0) {
            标记程序滚动();
            for (let i = 0; i < shift; i++) {
              const hit = 楼层缓存.get(上次切片[i]);
              if (hit && hit.node && hit.node.parentNode === stream) {
                滑出高 += (hit.node.offsetHeight || 0);
                stream.removeChild(hit.node);
              }
            }
          }
          同步加载更多按钮(hiddenCount);

          const startCheck = (仅末楼 && 重叠长 === slice.length && 重叠长 > 0) ? 重叠长 - 1 : 0;
          for (let i = startCheck; i < 重叠长; i++) {
            const mesEl = slice[i];
            const fp = 计算楼层指纹(mesEl, 状态.玩家头像, npc头像版本);
            const hit = 楼层缓存.get(mesEl);
            if (hit && hit.fp === fp) continue;
            const fresh = 构建楼层内容(mesEl, s);
            const 是空 = !fresh || !fresh.children || fresh.children.length === 0;
            const prevNode = hit && hit.node;
            楼层缓存.set(mesEl, { fp, node: fresh, 空: 是空 });
            if (是空) {
              if (prevNode && prevNode.parentNode === stream) stream.removeChild(prevNode);
              continue;
            }
            if (prevNode && prevNode.parentNode === stream) {
              stream.replaceChild(fresh, prevNode);
              if (i === slice.length - 1) 末尾变了 = true;
            } else {
              渲染故事流(s, true);
              return;
            }
          }

          for (let i = 重叠长; i < slice.length; i++) {
            const mesEl = slice[i];
            const fp = 计算楼层指纹(mesEl, 状态.玩家头像, npc头像版本);
            const fresh = 构建楼层内容(mesEl, s);
            const 是空 = !fresh || !fresh.children || fresh.children.length === 0;
            楼层缓存.set(mesEl, { fp, node: fresh, 空: 是空 });
            if (!是空) {
              stream.appendChild(fresh);
              末尾变了 = true;
            }
          }

          上次切片 = slice.slice();
          const 剩余可见 = Array.prototype.slice.call(stream.children).some(
            (c) => 节点匹配类(c, 'im-floor')
          );
          if (!剩余可见) { 渲染故事流(s, true); return; }

          if (状态.已滚动离开底部) {
            if (滑出高 > 0) {
              const adj = Math.max(0, (stream.scrollTop || 0) - 滑出高);
              标记程序滚动();
              stream.scrollTop = adj;
              状态.上次剧情顶 = adj;
            }
          } else if (末尾变了) {
            滚到底部(false);
          }
          return;
        }
      }
    }

    const 重建前离开 = 状态.已滚动离开底部;
    const 活顶 = stream.scrollTop || 0;
    const 重建前顶 = (剧情容器可见() && (活顶 > 0 || !状态.已滚动离开底部)) ? 活顶 : 状态.上次剧情顶;

    let 可见楼 = 0;
    const 待追加 = [];
    slice.forEach(function (mesEl) {
      const fp = 计算楼层指纹(mesEl, 状态.玩家头像, npc头像版本);
      const node = 构建楼层内容(mesEl, s);
      const 是空 = !node || !node.children || node.children.length === 0;
      楼层缓存.set(mesEl, { fp, node, 空: 是空 });
      if (!是空) {
        待追加.push(node);
        可见楼 += 1;
      }
    });
    if (可见楼 === 0) {
      上次切片 = [];
      const 空态 = 渲染空态向导卡(s, allMes);
      if (空态 && 空态 === 向导包装 && 空态.parentNode === stream) return;
      标记程序滚动();
      清空节点(stream);
      stream.appendChild(空态);
      return;
    }
    向导已结束 = false;
    清理内嵌向导();
    标记程序滚动();
    清空节点(stream);
    同步加载更多按钮(hiddenCount);
    待追加.forEach(function (node) { stream.appendChild(node); });
    上次切片 = slice.slice();
    if (!跳过滚位恢复) 恢复剧情滚动(重建前离开, 重建前顶);
  }

  function 渲染主区(s) {
    if (状态.页 === '剧情') {
      const needRebuild = 待全刷 || !stream.children.length;
      待全刷 = false;
      渲染故事流(s, needRebuild);
      return;
    }
    const prevTop = pageHost.scrollTop || 0;
    清空节点(pageHost);
    if (!s.就绪) {
      pageHost.appendChild(元素('div', 'dmk-empty', '变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。'));
      return;
    }
    页面渲染器.渲染页(状态.页, s);
    pageHost.scrollTop = prevTop;
  }

  function 刷新全部(强制故事) {
    if (已销毁 || 已隐藏 || !状态.显示) return;
    const s = 交互.读();
    更新音频场景(s, win);
    刷导航高亮();
    渲染顶栏(s);
    渲染右栏(s);
    const 是剧情 = 状态.页 === '剧情';
    mVitals.classList.toggle('is-hide', !是剧情);
    streamWrap.classList.toggle('is-hide', !是剧情);
    composer.classList.toggle('is-hide', !是剧情);
    pageHost.classList.toggle('is-hide', 是剧情);
    if (是剧情) {
      const needRebuild = !!强制故事 || 待全刷;
      待全刷 = false;
      渲染故事流(s, needRebuild);
    } else 渲染主区(s);
  }

  function 调度流式刷新() {
    if (已销毁 || 已隐藏 || !状态.显示 || 状态.页 !== '剧情') return;
    const now = Date.now();
    流式活跃截止 = now + 700;
    clearTimeout(刷流计时);
    const 距上次 = now - 流式上次执行;
    const 执行 = function () {
      流式计时 = 0;
      流式上次执行 = Date.now();
      if (已销毁 || 已隐藏 || !状态.显示 || 状态.页 !== '剧情') return;
      渲染故事流(交互.读(), false, true);
    };
    if (距上次 >= 300) {
      clearTimeout(流式计时);
      执行();
    } else if (!流式计时) {
      流式计时 = setTimeout(执行, 300 - 距上次);
    }
  }

  function 调度刷新故事(全刷) {
    if (全刷) 待全刷 = true;
    if (!全刷 && Date.now() < 流式活跃截止) {
      调度流式刷新();
      return;
    }
    clearTimeout(刷流计时);
    刷流计时 = setTimeout(function () {
      if (已销毁 || 已隐藏 || !状态.显示 || 状态.页 !== '剧情') return;
      const run = function () {
        刷流RAF = 0;
        const f = 待全刷;
        待全刷 = false;
        渲染故事流(交互.读(), f, false);
      };
      if (typeof win.requestAnimationFrame === 'function') {
        if (刷流RAF) win.cancelAnimationFrame(刷流RAF);
        刷流RAF = win.requestAnimationFrame(run);
      } else run();
    }, 80);
  }

  function 绑聊天观察() {
    if (聊天观察器 || typeof MutationObserver !== 'function') return;
    const chat = doc.querySelector('#chat');
    if (!chat) return;
    try {
      聊天观察器 = new MutationObserver(function () {
        if (Date.now() < 流式活跃截止) 调度流式刷新();
        else 调度刷新故事(false);
      });
      聊天观察器.observe(chat, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }

  function 解绑聊天观察() {
    if (聊天观察器) {
      try { 聊天观察器.disconnect(); } catch (e) {}
      聊天观察器 = null;
    }
    clearTimeout(刷流计时);
    clearTimeout(流式计时);
    流式计时 = 0;
    if (刷流RAF && typeof win.cancelAnimationFrame === 'function') {
      try { win.cancelAnimationFrame(刷流RAF); } catch (e) {}
      刷流RAF = 0;
    }
  }

  function 显() {
    if (已销毁 || 已隐藏) return;
    状态.显示 = true;
    root.removeAttribute('data-hidden');
    doc.body.setAttribute('data-dmk-mode', 'immersion');
    锁定宿主滚动();
    try { win.dispatchEvent(new (win.Event || Event)('mz-shell-close')); } catch (e) {}
    try { win.dispatchEvent(new (win.Event || Event)('mz-jsz-close')); } catch (e) {}
    绑聊天观察();
    刷新全部(true);
    try { win.localStorage.setItem(模式键, 'immersion'); } catch (e) {}
  }

  function 隐() {
    if (已销毁) return;
    if (状态.页 === '剧情') 记录剧情滚动();
    取消滚底帧();
    状态.显示 = false;
    root.setAttribute('data-hidden', '1');
    设手机抽屉(false);
    灯箱.关灯箱();
    页面渲染器.关头像弹窗();
    关音频面板();
    关设置();
    解绑聊天观察();
    if (doc.body.getAttribute('data-dmk-mode') === 'immersion') doc.body.removeAttribute('data-dmk-mode');
    恢复宿主滚动();
  }

  const 键盘处理 = function (e) {
    if (!状态.显示 || 已隐藏 || 已销毁 || e.key !== 'Escape') return;
    if (页面渲染器.头像弹窗已开()) { e.stopPropagation(); 页面渲染器.关头像弹窗(); return; }
    if (灯箱.已开()) { e.stopPropagation(); 灯箱.关灯箱(); return; }
    if (音频层) { e.stopPropagation(); 关音频面板(); return; }
    if (设置层) { e.stopPropagation(); 关设置(); return; }
    if (root.getAttribute('data-more') === '1') { e.stopPropagation(); 设更多菜单(false); }
  };
  doc.addEventListener('keydown', 键盘处理);

  const 取消订阅 = 交互.订阅刷新(function () { if (状态.显示 && !已隐藏 && !已销毁) 刷新全部(false); });

  let 挂载角色键 = 读当前角色键(win);
  function 设可见(可见) {
    if (已销毁) return;
    已隐藏 = !可见;
    设为音频活跃(可见, win);
    if (!可见) {
      if (状态.页 === '剧情') 记录剧情滚动();
      取消滚底帧();
      root.setAttribute('data-hidden', '1');
      解绑聊天观察();
      灯箱.关灯箱();
      关音频面板();
      关设置();
      销毁快掷弹窗(doc);
      if (doc.body.getAttribute('data-dmk-mode') === 'immersion') doc.body.removeAttribute('data-dmk-mode');
      恢复宿主滚动();
    } else if (状态.显示) 显();
  }

  function 绑切聊() {
    if (已销毁 || 切聊解绑) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || win.tavern_events;
    if (typeof eventOn !== 'function' || !ev || !ev.CHAT_CHANGED) {
      if (切聊重试次数 < 20) { 切聊重试次数 += 1; 切聊重试计时 = setTimeout(绑切聊, 500); }
      return;
    }
    try {
      const r = eventOn(ev.CHAT_CHANGED, function () {
        if (已销毁) return;
        const 当前 = 读当前角色键(win);
        if (当前 === undefined) return;
        if (!挂载角色键 && 当前) { 挂载角色键 = 当前; 设可见(true); return; }
        if (挂载角色键) 设可见(当前 === 挂载角色键);
      });
      切聊解绑 = function () { if (r && typeof r.stop === 'function') r.stop(); };
    } catch (e) {}
  }
  绑切聊();

  function 绑消息事件() {
    if (已销毁) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || win.tavern_events;
    if (typeof eventOn !== 'function' || !ev) {
      if (消息重试次数 < 20) { 消息重试次数 += 1; 消息重试计时 = setTimeout(绑消息事件, 500); }
      return;
    }
    const 全刷事件 = ['MESSAGE_EDITED', 'MESSAGE_DELETED'];
    const 增量事件 = ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'GENERATION_ENDED'];
    const 全部键 = 全刷事件.concat(增量事件, ['STREAM_TOKEN_RECEIVED']);
    let 缺键 = false;
    全部键.forEach(function (键) {
      if (消息已绑键.has(键)) return;
      if (!ev[键]) { 缺键 = true; return; }
      try {
        const handler = 键 === 'STREAM_TOKEN_RECEIVED'
          ? 调度流式刷新
          : function () { 调度刷新故事(全刷事件.includes(键)); };
        const r = eventOn(ev[键], handler);
        消息已绑键.add(键);
        消息解绑列表.push(function () { if (r && typeof r.stop === 'function') r.stop(); });
      } catch (e) {}
    });
    if (缺键 && 消息重试次数 < 20) { 消息重试次数 += 1; 消息重试计时 = setTimeout(绑消息事件, 500); }
  }
  绑消息事件();

  const 同步向导就绪 = function () {
    if (已销毁 || !状态.显示 || 已隐藏 || 当前向导) return;
    const allMes = 读楼层列表();
    if (allMes.length > 1) return;
    if (读已发建档() && !向导已结束) return;
    向导重试次数 = 0;
    渲染故事流(交互.读(), true);
  };
  try { win.addEventListener('dmk-setup-ready', 同步向导就绪); } catch (e) {}

  const 同步主题 = function () {
    try {
      const t = win.localStorage.getItem(主题键) === 'light' ? 'light' : 'dark';
      if (t !== 状态.主题) 应用主题(t, false);
    } catch (e) {}
  };
  try { win.addEventListener('mz-theme-change', 同步主题); } catch (e) {}

  const 同步音频状态 = function () {
    if (!已销毁) 刷新音乐钮状态();
  };
  try { win.addEventListener('mz-audio-change', 同步音频状态); } catch (e) {}

  const 同步NPC头像 = function () {
    if (已销毁) return;
    待全刷 = true;
    clearTimeout(刷流计时);
    if (状态.显示 && !已隐藏) {
      if (状态.页 === '剧情') {
        待全刷 = false;
        渲染故事流(交互.读(), true);
      } else if (状态.页 === '关系') {
        渲染主区(交互.读());
      }
    }
  };
  try { win.addEventListener(NPC头像事件名, 同步NPC头像); } catch (e) {}

  const 自身窗 = typeof window !== 'undefined' ? window : win;
  const 卸载处理 = function () { if (!已销毁) api.销毁(); };
  try { 自身窗.addEventListener('pagehide', 卸载处理, { once: true }); } catch (e) {}
  try { 自身窗.addEventListener('unload', 卸载处理, { once: true }); } catch (e) {}

  const api = {
    显示: 显,
    隐藏: 隐,
    切换页面: 切换页面,
    刷新: function () { 刷新全部(true); },
    状态: 状态,
    销毁: function () {
      if (已销毁) return;
      已销毁 = true;
      解绑聊天观察();
      取消滚底帧();
      if (程序滚动RAF && typeof win.cancelAnimationFrame === 'function') {
        try { win.cancelAnimationFrame(程序滚动RAF); } catch (e) {}
        程序滚动RAF = 0;
      }
      clearTimeout(切聊重试计时);
      clearTimeout(消息重试计时);
      try { 取消订阅(); } catch (e) {}
      try { if (切聊解绑) { 切聊解绑(); 切聊解绑 = null; } } catch (e) {}
      消息解绑列表.forEach(function (stopFn) { try { stopFn(); } catch (e) {} });
      消息解绑列表 = [];
      消息已绑键.clear();
      try { win.removeEventListener('dmk-setup-ready', 同步向导就绪); } catch (e) {}
      try { win.removeEventListener('mz-theme-change', 同步主题); } catch (e) {}
      try { win.removeEventListener('mz-audio-change', 同步音频状态); } catch (e) {}
      try { win.removeEventListener(NPC头像事件名, 同步NPC头像); } catch (e) {}
      try { doc.removeEventListener('keydown', 键盘处理); } catch (e) {}
      try { 自身窗.removeEventListener('pagehide', 卸载处理); } catch (e) {}
      try { 自身窗.removeEventListener('unload', 卸载处理); } catch (e) {}
      清理内嵌向导();
      灯箱.关灯箱();
      页面渲染器.关头像弹窗();
      关音频面板();
      关设置();
      销毁快掷弹窗(doc);
      if (!win.__DMK_SHELL__) 销毁音频(win);
      if (doc.body.getAttribute('data-dmk-mode') === 'immersion') doc.body.removeAttribute('data-dmk-mode');
      恢复宿主滚动();
      if (root.parentNode) root.parentNode.removeChild(root);
      try { delete win.__DMK_IMMERSION__; } catch (e) { win.__DMK_IMMERSION__ = undefined; }
      单例 = null;
    },
  };

  win.__DMK_IMMERSION__ = api;
  单例 = api;
  return api;
}

export default 挂载沉浸;
