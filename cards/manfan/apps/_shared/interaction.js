// ============================================================
// 共享交互层 · 所有 app 共用
//
// 地图与料理台都需要同样三件事：读 MVU、点击、把结果写进玩家输入框。
// 这一层把它们收在一处，避免每个 app 各写一份、行为不一致。
//
// 约束（sillytavern-embedded-ui）：
//   · 只读 stat_data，绝不写变量（写是 AI 的事）
//   · 跨 iframe 访问一律 try/catch
//   · 不覆盖玩家已输入的文字
//   · 发送失败保留文本，给可见提示
//   · 只填输入框，不替玩家自动点发送
// ============================================================

import { 读状态 } from '../../adapter.js';

/** 宿主窗口：优先 parent，跨域时退回自身。 */
export function 宿主窗() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域 */ }
  return window;
}

export function 宿主文档() {
  try { return 宿主窗().document; } catch (e) { return document; }
}

/** 读归一化后的状态。所有 app 只走这里，不直接碰 Mvu / getVariables。 */
export function 读() {
  return 读状态();
}

/* ---------------- 写入玩家输入框 ---------------- */

let 提示节点 = null;
let 提示计时 = 0;

/** 单例轻提示。命名空间 dmk-*，不与别的卡冲突。 */
export function 轻提示(消息) {
  try {
    const 文档 = 宿主文档();
    if (!提示节点 || !提示节点.isConnected) {
      提示节点 = 文档.createElement('div');
      提示节点.className = 'dmk-toast';
      提示节点.setAttribute('role', 'status');
      提示节点.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);'
        + 'z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;'
        + 'background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;'
        + 'box-shadow:0 4px 14px rgba(0,0,0,.3)';
      文档.body.appendChild(提示节点);
    }
    提示节点.textContent = String(消息);
    clearTimeout(提示计时);
    提示计时 = setTimeout(function () {
      if (提示节点 && 提示节点.parentNode) 提示节点.parentNode.removeChild(提示节点);
      提示节点 = null;
    }, 2600);
  } catch (e) { /* 提示失败不阻断主流程 */ }
}

/**
 * 把文本追加到玩家输入框，不覆盖已有内容，不自动发送。
 * 沉浸模式下优先写入沉浸底栏输入框，并自动切回「剧情」页聚焦；原生模式写 #send_textarea。
 * 返回 true / false。失败时尝试复制到剪贴板并给提示。
 */
export function 写入输入框(文本, 选项) {
  const 配置 = 选项 || {};
  const 内容 = String(文本 || '').trim();
  if (!内容) return false;
  try {
    const 窗 = 宿主窗();
    const 文档 = 宿主文档();
    const 处于沉浸 = !!(文档.body && typeof 文档.body.getAttribute === 'function'
      && 文档.body.getAttribute('data-dmk-mode') === 'immersion');
    const 沉浸框 = 处于沉浸 && typeof 文档.querySelector === 'function'
      ? 文档.querySelector('#dmk-immersion .im-input')
      : null;
    const 输入框 = 沉浸框 || (typeof 文档.querySelector === 'function' ? 文档.querySelector('#send_textarea') : null);
    if (!输入框) return 回退复制(内容, '没找到输入框，已复制文本');
    const 现有 = String(输入框.value || '').replace(/\s+$/, '');
    输入框.value = 现有 ? 现有 + '\n' + 内容 : 内容;
    if (沉浸框 && 窗 && 窗.__DMK_IMMERSION__ && typeof 窗.__DMK_IMMERSION__.切换页面 === 'function') {
      try { 窗.__DMK_IMMERSION__.切换页面('剧情'); } catch (e) { /* 忽略 */ }
    }
    try {
      输入框.dispatchEvent(new (窗.Event || Event)('input', { bubbles: true }));
    } catch (e) { /* 某些宿主不派发也没关系，值已经写进去 */ }
    try { 输入框.focus(); } catch (e) { /* 忽略 */ }
    try { 输入框.setSelectionRange(输入框.value.length, 输入框.value.length); } catch (e) { /* 忽略 */ }
    轻提示(配置.提示 || '已填进输入框，检查后按发送');
    return true;
  } catch (e) {
    return 回退复制(内容, '无法写入输入框，已复制文本');
  }
}

function 回退复制(内容, 文案) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(内容);
      轻提示(文案);
      return true;
    }
  } catch (e) { /* 继续 */ }
  轻提示('无法写入输入框，也无法复制；请手动输入');
  return false;
}

/* ---------------- 防重复 ---------------- */

const 最近 = Object.create(null);

/** 同一键在 毫秒 内只放行一次。用于防手抖造成两条重复输入。 */
export function 防重复(键, 毫秒) {
  const 现在 = Date.now();
  const 间隔 = 毫秒 === undefined ? 600 : 毫秒;
  if (最近[键] && 现在 - 最近[键] < 间隔) return false;
  最近[键] = 现在;
  return true;
}

/* 原作菜：主材|做法 → 菜名。26 道，见 02-Projects/迷宫饭/料理英文名对照.md。
   两道合并菜走特判：昆虫类 → 宝藏虫零食（大蝙蝠不算昆虫）；红龙 → 红龙餐。 */
const 昆虫类 = new Set(['宝物虫', '珍珠蜈蚣', '硬币虫']);

const 原作菜 = {
  '大蝎子|煮': '大蝎子与走路菇水炊',
  '走路菇|烤': '烤走路菇',
  '食人植物|烤': '食人植物果实塔',
  '巴西利斯克|烤': '烤巴西利斯克',
  '曼德拉草|煎': '曼德拉草与巴西利斯克欧姆蛋',
  '曼德拉草|炸': '曼德拉草炸什锦',
  '大蝙蝠|炸': '大蝙蝠天妇罗',
  '巨魔像菜园蔬菜|凉拌': '巨魔像菜园蔬菜午餐',
  '豆与根菜|煮': '掠夺蔬菜与鸡肉卷心菜煮',
  '圣水|生食': '除灵雪酪',
  '宝箱怪|煮': '盐煮宝箱怪',
  '水栖马|烤': '烤水栖马',
  '触手|炒': '触手团子',
  '触手|炖': '触手与水栖马炖菜',
  '谷物|煮': '随性谷物粥',
  '鸡蛇|煮': '鸡蛇与树精芽酸菜',
  '鹰身女妖蛋|煮': '灵魂班尼迪克蛋',
  '鸡蛇|烤': '石烤鸡蛇蛋安卡克',
  '圣水|煮': '特制无国籍风圣水',
  '冰魔像|蒸': '冰魔像咸味蛋奶黄',
  '曼德拉草|煮': '蜜饯曼德拉草',
  '面团|炸': '变形怪饺子',
  '鹰马|炖': '鹰马汤',
  '腌肉|生食': '冒险者便携套餐',
};

/** 全部可用做法（覆盖原作菜表里的 9 种做法）。 */
export const 做法清单 = ['煮', '烤', '煎', '炸', '炒', '炖', '蒸', '凉拌', '生食'];

/**
 * 动态导出唯一原作菜名清单（从 原作菜 表 + 合并菜特判派生，不额外写死第二份名单）。
 * 以后增删原作菜，只要改 原作菜 表，图鉴槽总数与顺序自动同步。
 */
export function 原作菜清单() {
  const 见 = new Set();
  const 出 = [];
  const 记 = function (名) {
    if (名 && !见.has(名)) { 见.add(名); 出.push(名); }
  };
  Object.keys(原作菜).forEach(function (k) { 记(原作菜[k]); });
  记('宝藏虫零食');
  记('红龙餐');
  return 出;
}

const 已知主材 = new Set([
  '宝物虫', '珍珠蜈蚣', '硬币虫', '红龙',
]);
Object.keys(原作菜).forEach(function (k) { 已知主材.add(k.split('|')[0]); });

const 主材别名 = {
  '炎龙': '红龙', '炎龙肉': '红龙', '炎龙排': '红龙', '红龙排': '红龙', '红龙肉': '红龙', '红龙腿': '红龙',
  '大蝎子肉': '大蝎子', '大蝎子尾': '大蝎子', '蝎子肉': '大蝎子',
  '食人植物果实': '食人植物', '食人植物果': '食人植物',
  '巴西利斯克肉': '巴西利斯克', '巴西利斯克腿': '巴西利斯克',
  '曼德拉草根': '曼德拉草', '曼德拉草茎': '曼德拉草',
  '大蝙蝠肉': '大蝙蝠', '大蝙蝠翅': '大蝙蝠',
  '巨魔像菜园': '巨魔像菜园蔬菜', '魔像菜园蔬菜': '巨魔像菜园蔬菜', '菜园蔬菜': '巨魔像菜园蔬菜',
  '宝箱怪肉': '宝箱怪', '宝箱怪蟹肉': '宝箱怪',
  '水栖马肉': '水栖马', '水栖马肝': '水栖马',
  '触手怪': '触手', '触手肉': '触手', '触手怪的触手': '触手', '触手怪触手': '触手',
  '鸡蛇肉': '鸡蛇', '鸡蛇蛋': '鸡蛇', '鸡蛇的蛋': '鸡蛇',
  '鹰身女妖的蛋': '鹰身女妖蛋',
  '冰魔像的鱼': '冰魔像', '冰魔像鱼': '冰魔像',
  '鹰马肉': '鹰马',
  '大麦': '谷物', '随性谷物': '谷物',
  '干肉': '腌肉', '肉干': '腌肉', '风干肉': '腌肉', '咸肉': '腌肉',
  '除灵圣水': '圣水',
  '变形怪面团': '面团',
};

const 状态前缀正则 = /^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/;
const 受控后缀正则 = /(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/;

/** 把背包里的食材名归一到菜谱主材名；只用于判断原作菜，线索行仍保留原名扣料。 */
export function 归一主材(原名) {
  let s = String(原名 || '').trim().replace(/[（(][^）)]*[）)]$/g, '').trim();
  if (!s) return '';
  if (已知主材.has(s)) return s;
  if (主材别名[s]) return 主材别名[s];
  const 去态 = s.replace(状态前缀正则, '').trim();
  if (去态 && 去态 !== s) {
    s = 去态;
    if (已知主材.has(s)) return s;
    if (主材别名[s]) return 主材别名[s];
  }
  const 去尾 = s.replace(受控后缀正则, '').trim();
  if (去尾 && 已知主材.has(去尾)) return 去尾;
  if (去尾 && 主材别名[去尾]) return 主材别名[去尾];
  return s;
}

/** 查原作菜；合并菜先走特判，再走精确表。 */
function 查原作菜(主材, 做法) {
  const 净 = 归一主材(主材);
  if (昆虫类.has(净)) return '宝藏虫零食';
  if (净 === '红龙') return '红龙餐';
  return 原作菜[净 + '|' + 做法] || null;
}


/**
 * 生成一条料理线索行，供叙事 AI 结算。
 * 形如：〔料理｜烤走路菇｜原作｜主材 走路菇｜做法 烤｜辅材 无｜消耗 走路菇×1〕
 * 品质与结果由 AI 掷骰判定，不进这一行。
 */
export function 料理输入(选项) {
  const o = 选项 || {};
  const 主材 = String(o.主材 || '').trim();
  const 做法 = String(o.做法 || '').trim();
  const 辅材 = (o.辅材 || []).filter(Boolean);
  const 消耗 = Object.keys(o.消耗 || {}).map(function (名) {
    return 名 + '×' + o.消耗[名];
  });
  if (!主材 || !做法 || !消耗.length) return '';
  const 原作 = 查原作菜(主材, 做法);
  const 菜名 = 原作 || (做法 + 主材);
  return '〔料理｜' + 菜名 + '｜' + (原作 ? '原作' : '原创')
    + '｜主材 ' + 主材 + '｜做法 ' + 做法
    + '｜辅材 ' + (辅材.length ? 辅材.join('、') : '无')
    + '｜消耗 ' + 消耗.join('、') + '〕';
}

/**
 * 背包食材 × 做法表 → 现在能做的原作菜。
 * 走 查原作菜，昆虫与红龙那几条合并规则自动生效；同名菜只留第一条。
 */
export function 可做原作菜(食材, 做法表) {
  const 出 = [];
  const 见 = Object.create(null);
  const 表 = 做法表 || [];
  const 有烤 = 表.includes('烤');
  (食材 || []).forEach(function (材) {
    表.forEach(function (法) {
      const 名 = 查原作菜(材, 法);
      if (名 && !见[名]) {
        见[名] = 1;
        const 推荐做法 = (有烤 && (名 === '宝藏虫零食' || 名 === '红龙餐')) ? '烤' : 法;
        出.push({ 菜名: 名, 主材: 材, 做法: 推荐做法 });
      }
    });
  });
  return 出;
}

/** 生成地图「前往」用的玩家输入。 */
export function 前往输入(地点) {
  const 名 = String(地点 || '').trim();
  return 名 ? '我前往' + 名 + '。' : '';
}

/* ---------------- 事件订阅 ---------------- */

/**
 * 订阅数据变化，节流后回调。返回 disposer。
 * 只接事件，不轮询；事件不可用时静默降级（打开面板时仍会主动刷新）。
 */
export function 订阅刷新(回调) {
  const 停 = [];
  let 计时 = 0;
  const 触发 = function () {
    clearTimeout(计时);
    计时 = setTimeout(function () {
      try { 回调(); } catch (e) { /* 单个回调出错不掐断订阅 */ }
    }, 80);
  };
  try {
    const 窗 = 宿主窗();
    if (typeof eventOn === 'function' && 窗.tavern_events) {
      const 事件表 = 窗.tavern_events;
      ['MESSAGE_RECEIVED', 'CHAT_CHANGED', 'MESSAGE_UPDATED'].forEach(function (键) {
        if (事件表[键]) {
          const r = eventOn(事件表[键], 触发);
          停.push(function () { if (r && typeof r.stop === 'function') r.stop(); });
        }
      });
    }
    if (typeof Mvu !== 'undefined' && Mvu && Mvu.events && typeof eventOn === 'function') {
      ['VARIABLE_UPDATE_ENDED', 'VARIABLE_INITIALIZED'].forEach(function (键) {
        if (Mvu.events[键]) {
          const r = eventOn(Mvu.events[键], 触发);
          停.push(function () { if (r && typeof r.stop === 'function') r.stop(); });
        }
      });
    }
  } catch (e) { /* 事件不可用就降级 */ }
  return function () {
    clearTimeout(计时);
    停.forEach(function (fn) { try { fn(); } catch (e) { /* 忽略 */ } });
  };
}

/** 给元素绑点击 + 键盘（Space / Enter），并保证有可访问名。 */
export function 可点按(元素, 处理, 可访问名) {
  if (!元素) return;
  if (可访问名 && !元素.getAttribute('aria-label')) 元素.setAttribute('aria-label', 可访问名);
  元素.addEventListener('click', function (e) { 处理(e, 元素); });
  元素.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); 处理(e, 元素); }
  });
}
