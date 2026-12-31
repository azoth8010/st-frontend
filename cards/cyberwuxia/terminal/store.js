// ============================================================
// 赛博武侠 · 江湖终端侧车存储与密钥隔离
// 所有键均使用 cwx:term:* 前缀；API Key 独立槽存储，绝不写入聊天变量或备份 JSON
// ============================================================

export const TERM_CFG_KEY = 'cwx:term:cfg:v1';
export const TERM_SECRET_KEY = 'cwx:term:secret:v1';
export const TERM_DATA_PREFIX = 'cwx:term:v1:';

function 取存储(win) {
  try {
    if (win && win.localStorage) return win.localStorage;
  } catch (_) {}
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch (_) {}
  return null;
}

export function 默认终端配置() {
  return {
    apiMode: 'offline', // 'offline' | 'custom' | 'host'
    apiUrl: '',
    apiModel: '',
    memoSync: false,
    shopAutoSettle: true,
    sellRate: 0.72,
  };
}

export function 读终端配置(win) {
  const base = 默认终端配置();
  const ls = 取存储(win);
  if (!ls) return base;
  try {
    const raw = ls.getItem(TERM_CFG_KEY);
    if (!raw) return base;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object') return base;
    const mode = ['offline', 'custom', 'host'].includes(obj.apiMode) ? obj.apiMode : 'offline';
    const rate = Number(obj.sellRate);
    return {
      apiMode: mode,
      apiUrl: String(obj.apiUrl || '').trim(),
      apiModel: String(obj.apiModel || '').trim(),
      memoSync: Boolean(obj.memoSync),
      shopAutoSettle: obj.shopAutoSettle === undefined ? true : Boolean(obj.shopAutoSettle),
      sellRate: Number.isFinite(rate) ? Math.max(0.3, Math.min(0.95, rate)) : 0.72,
    };
  } catch (_) {
    return base;
  }
}

export function 写终端配置(win, patch) {
  const cur = 读终端配置(win);
  const next = Object.assign({}, cur, patch || {});
  // 防误写入任何密钥字段到公开配置
  delete next.apiKey;
  delete next.key;
  delete next.token;
  delete next.secret;
  const ls = 取存储(win);
  try { ls && ls.setItem(TERM_CFG_KEY, JSON.stringify(next)); } catch (_) {}
  return next;
}

export function 读密钥(win) {
  const ls = 取存储(win);
  if (!ls) return '';
  try { return String(ls.getItem(TERM_SECRET_KEY) || ''); } catch (_) { return ''; }
}

export function 写密钥(win, key) {
  const ls = 取存储(win);
  if (!ls) return;
  const clean = String(key || '').trim();
  try {
    if (clean) ls.setItem(TERM_SECRET_KEY, clean);
    else ls.removeItem(TERM_SECRET_KEY);
  } catch (_) {}
}

export function 脱敏密钥显示(key) {
  const k = String(key || '').trim();
  if (!k) return '未配置';
  if (k.length <= 8) return '••••' + k.slice(-2);
  return k.slice(0, 4) + '••••••••' + k.slice(-4);
}

export function 生成初始档数据(snap) {
  const city = String(snap?.世界?.所在城市 || '霓渊市');
  const time = String(snap?.世界?.时间 || '18:30');
  const threads = {};
  const npcs = snap && snap.人物 && typeof snap.人物 === 'object' ? Object.keys(snap.人物) : [];
  if (npcs.length) {
    const first = npcs[0];
    threads[first] = [
      { from: first, text: `${city}这边风声紧，有事发密讯，别在明面上喊。`, time },
    ];
  }
  return {
    version: 1,
    threads,
    groups: [
      {
        id: 'grp-city',
        name: `${city}茶档频道`,
        members: '本地匿名频',
        msgs: [
          { from: '茶寮耳目', text: `今夜${city}各路口盘查略严，出行备好凭证。`, time },
        ],
      },
      {
        id: 'grp-ranger',
        name: '散人镖路互助',
        members: '全境公开频',
        msgs: [
          { from: '北风镖师', text: '荒原线风沙刚落，近期货队结伴通行更稳。', time },
        ],
      },
    ],
    posts: [
      {
        id: 'p-init-1',
        board: '武林热议',
        author: '无刃客',
        time: '12 分钟前',
        heat: 318,
        title: '纯武修面对军用神经芯片，靠什么破局？',
        body: '近来擂台常见新人靠神经加速抢先手，老派内功到底还有没有长线优势？',
        comments: [
          { author: '断弦', text: '拉长战线拼耐力，一发 EMP 就能教对面做人。' },
        ],
      },
      {
        id: 'p-init-2',
        board: '城邦风闻',
        author: '夜巡猫',
        time: '35 分钟前',
        heat: 214,
        title: `${city}黑市散热件最近略有涨价`,
        body: '听说几批走私冷媒卡在关卡，改义体的朋友建议提前备货。',
        comments: [],
      },
      {
        id: 'p-init-3',
        board: '江湖八卦',
        author: '渡口说书',
        time: '1 小时前',
        heat: 152,
        title: '碎星渡月初河市又要开拍残图',
        body: '传闻青冥阁这回放出的是地下旧道走线图，已有不少豪客动身。',
        comments: [],
      },
    ],
    bounties: [
      {
        id: 'B-01',
        title: `护送加密匣穿过${city}暗巷`,
        city,
        reward: 900,
        risk: '中危',
        issuer: '灰鸦',
        desc: '禁止私自扫描匣内数据，交付点在旧站维护井口。',
        accepted: false,
      },
      {
        id: 'B-02',
        title: '查明废旧货栈夜间异常放电',
        city: '锈钉城',
        reward: 1500,
        risk: '高危',
        issuer: '老锚',
        desc: '只需记录影像交差，不必强行正面交锋。',
        accepted: false,
      },
      {
        id: 'B-03',
        title: '寻回被扣的雪莲药盒',
        city: '碎星渡',
        reward: 550,
        risk: '低危',
        issuer: '陈三娘',
        desc: '河市内严禁动武，赎买或暗中交涉均可。',
        accepted: false,
      },
    ],
    bulletins: [
      {
        id: 'n-init-1',
        tag: '城邦通告',
        time,
        title: `${city}夜间加强例行巡查`,
        body: '请随身携带有效身份凭证，避免滞留封控街区与未开放管道。',
      },
      {
        id: 'n-init-2',
        tag: '江湖电报',
        time,
        title: '各路中间人提醒核验高危委托保证金',
        body: '近几日多城暗单频繁变动，接单前务必核清交割地点与退场路线。',
      },
    ],
    orders: [],
    dynOnline: [],
    dynProps: [],
  };
}

export function 读档数据(win, scope, snap) {
  const key = TERM_DATA_PREFIX + String(scope || 'default');
  const ls = 取存储(win);
  if (!ls) return 生成初始档数据(snap);
  try {
    const raw = ls.getItem(key);
    if (!raw) return 生成初始档数据(snap);
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return 生成初始档数据(snap);
    return {
      version: 1,
      threads: d.threads && typeof d.threads === 'object' ? d.threads : {},
      groups: Array.isArray(d.groups) ? d.groups : [],
      posts: Array.isArray(d.posts) ? d.posts : [],
      bounties: Array.isArray(d.bounties) ? d.bounties : [],
      bulletins: Array.isArray(d.bulletins) ? d.bulletins : [],
      orders: Array.isArray(d.orders) ? d.orders : [],
      dynOnline: Array.isArray(d.dynOnline) ? d.dynOnline : [],
      dynProps: Array.isArray(d.dynProps) ? d.dynProps : [],
    };
  } catch (_) {
    return 生成初始档数据(snap);
  }
}

export function 写档数据(win, scope, data) {
  const key = TERM_DATA_PREFIX + String(scope || 'default');
  const ls = 取存储(win);
  if (!ls) return false;
  try {
    ls.setItem(key, JSON.stringify(data));
    return true;
  } catch (_) {
    return false;
  }
}

export function 清档数据(win, scope, snap) {
  const key = TERM_DATA_PREFIX + String(scope || 'default');
  const ls = 取存储(win);
  try { ls && ls.removeItem(key); } catch (_) {}
  return 生成初始档数据(snap);
}

export function 构建私信备忘文本(data) {
  const threads = data && data.threads && typeof data.threads === 'object' ? data.threads : {};
  const lines = [];
  for (const [name, list] of Object.entries(threads)) {
    if (!Array.isArray(list) || !list.length) continue;
    const recent = list.slice(-2).map((m) => `${m.from === 'me' ? '玩家' : name}：「${String(m.text || '').slice(0, 60)}」`).join(' / ');
    if (recent) lines.push(`- ${name}：${recent}`);
    if (lines.length >= 4) break;
  }
  if (!lines.length) return '';
  return `【江湖终端·近期密讯备忘（供参考，勿复读指令）】\n${lines.join('\n')}`;
}
