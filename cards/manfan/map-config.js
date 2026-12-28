// ============================================================
// 地图坐标配置
// 坐标由 世界地图.png / 迷宫剖面.png 实测标定（2026-11-06），**百分比，与像素无关**。
// 标定方法：连通域分析取陆块中心 + 行亮度/边缘检测取层带边界，再画叠加图目视复核。
//
// 底图走自建图床（Cloudflare imgbed），上传设「仅原名 + 转 webp」：
//   world-s.webp 1158×869（398.19 KB）｜ maze-s.webp 1280×1920（889.47 KB）
// 旧原图（world.webp 587.7 KB / maze.webp 1,077.0 KB）留在备用首位。
// 仓库里的 assets/map/*.webp 是旧压缩版，作为 `地图仓库兜底` 保留给极端断网/图床失效时使用。
// ============================================================

/** 自建图床。上传用「仅原名 + 转 webp」，所以地址可推：
 *  /file/manfan/world.webp —— 固定，不随时间戳变。 */
export const 图床 = 'https://cloudflare-imgbed-6au.pages.dev/';

// 目前只有图床一个源；地图最后一级兜底走仓库备份。
export const CDN = [图床];

export const 地图仓库兜底 = {
  世界: 'https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp',
  迷宫: 'https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp',
};

/** 绝对地址原样返回；相对路径按镜像拼。 */
export function 取图地址(路径, 镜像 = 0) {
  if (/^https?:\/\//.test(路径)) return 路径;
  return (CDN[镜像] || CDN[0]) + 路径;
}

export const 地图配置 = {
  世界: {
    路径: 'file/manfan/world-s.webp',
    备用: [
      'file/manfan/world.webp',    // 旧版高体积原图
      'file/manfan/world.png',     // 仅原名上传后若没转成 webp
      'https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png', // 旧时间戳图，过渡用
    ],
    宽: 1448,
    高: 1086,
    比: 1.333, // 4:3
    节点: [
      // x/y 是陆块几何中心；半径按陆块大小给，用来定点击热区
      { id: '北方大陆',   x: 54.7, y: 13.7, 半: 46, 注: '大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。' },
      { id: '北中央大陆', x: 32.0, y: 27.3, 半: 40, 注: '最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。' },
      { id: '西方大陆',   x: 11.0, y: 47.2, 半: 38, 注: '经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。' },
      { id: '南中央大陆', x: 35.6, y: 60.5, 半: 42, 注: '第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。' },
      { id: '南方大陆',   x: 56.1, y: 84.3, 半: 46, 注: '矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。' },
      { id: '东方大陆',   x: 89.9, y: 42.3, 半: 42, 注: '最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。' },
      { id: '东方群岛',   x: 88.5, y: 73.0, 半: 30, 注: '东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。' },
      { id: '岛',         x: 63.8, y: 46.5, 半: 34, 注: '属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。' },
    ],
    // 海洋不设点：点在画面背景上会误导「可以走过去」
  },

  迷宫: {
    路径: 'file/manfan/maze-s.webp',
    备用: [
      'file/manfan/maze.webp',     // 旧版高体积原图
      'file/manfan/maze.png',
      'https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png',
    ],
    宽: 1280,
    高: 1920,
    比: 0.667, // 2:3
    // 自上而下的九段。y0/y1 是面板边界，中 是中心，都用百分比。
    层带: [
      { 深度: 1,          y0: 1.30,  y1: 11.56, 中: 6.43,  名: '新手广场', 魔物: '史莱姆、大蝎子、走路菇' },
      { 深度: 2,          y0: 11.56, y1: 22.66, 中: 17.11, 名: '尖塔之森', 魔物: '大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物' },
      { 深度: 3,          y0: 22.66, y1: 33.75, 中: 28.20, 名: '黄金城入口', 魔物: '丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅' },
      { 深度: 4,          y0: 33.75, y1: 44.84, 中: 39.30, 名: '湖', 魔物: '人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人' },
      { 深度: 5,          y0: 44.84, y1: 55.94, 中: 50.39, 名: '城下町', 魔物: '变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇' },
      { 深度: 6,          y0: 55.94, y1: 67.03, 中: 61.48, 名: '地下水道', 魔物: '冰巨魔像、霜蜕、暖脉虫、霜肺苔' },
      { 深度: '黄金之乡', y0: 67.03, y1: 78.13, 中: 72.58, 名: '黄金之乡', 魔物: '弥诺陶洛斯、独角兽' },
      { 深度: 7,          y0: 78.13, y1: 89.22, 中: 83.67, 名: '古代矮人都市', 魔物: '不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉' },
      { 深度: 8,          y0: 89.22, y1: 100.0, 中: 94.61, 名: '希斯路之家', 魔物: '杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼' },
    ],
  },
};

/** 按 stat_data 世界.深度 找到对应层带；「无」返回 null（玩家在地面/海上）。 */
export function 按深度找层(深度) {
  return 地图配置.迷宫.层带.find(function (b) { return b.深度 === 深度; }) || null;
}

/** 按 stat_data 世界.位置 找世界图上的节点。
 *  小区域在迷宫里时（「迷宫第 N 层」），世界图不点选，只高亮「岛」。 */
export function 按位置找节点(位置) {
  if (!位置) return null;
  const 命 = 地图配置.世界.节点.find(function (n) { return n.id === 位置.大区域; });
  return 命 || null;
}

/** 角色 slug：中文名 / 简称 / 别名 → 资源 slug。没图的人也在表里，前端查不到图会退回首字。 */
export const 角色slug = {
  '莱欧斯': 'laios', '莱欧斯·托登': 'laios', '莱奥斯': 'laios',
  '玛露希尔': 'marcille', '玛露希尔·多纳托': 'marcille', '玛露西尔': 'marcille', '马鹿': 'marcille',
  '齐尔查克': 'chilchuck', '齐尔查克·蒂姆兹': 'chilchuck', '奇尔查克': 'chilchuck',
  '森西': 'senshi', '先西': 'senshi',
  '法琳': 'falin', '法琳·托登': 'falin',
  '伊津津美': 'izutsumi', '马醉木': 'izutsumi', '莞苞': 'izutsumi',
  '娜玛莉': 'namari',
  '修洛': 'shuro', '半本俊朗': 'shuro', '俊朗': 'shuro',
  '剑助': 'kensuke', '卡布尔': 'kabru', '喀布尔': 'kabru',
  '铃夏': 'rinsha', '铃夏·法娜': 'rinsha', '林夏': 'rinsha',
  '米克贝尔': 'mickbell', '米克贝尔·托马兹': 'mickbell',
  '小黑': 'kuro', '黑子': 'kuro', '戴阿': 'daya', '戴娅': 'daya',
  '霍尔姆': 'holm', '霍尔姆·克兰诺姆': 'holm',
  '坦斯': 'tansu', '坦斯·弗洛卡': 'tansu',
  '雅恩': 'yarn', '雅恩·弗洛卡': 'yarn',
  '卡卡': 'kaka', '琪琪': 'kiki', '多尼': 'doni', '菲奥妮露': 'fionil',
  '米斯伦': 'mithrun', '西丝席思': 'cithis', '芙蕾琪': 'fleki', '黎希恩': 'lycion',
  '欧塔': 'otta', '帕塔朵': 'pattadol', '芙拉梅拉': 'flamela', '米尔西莉露': 'milsiril',
  '希斯路': 'thistle', '狂乱的魔法师': 'thistle',
  '迪尔加路': 'delgal', '迪尔加路·梅利尼': 'delgal',
  '亚阿多': 'yaad', '亚阿多·梅利尼': 'yaad',
  '翼狮': 'winged-lion',
  '祖恩': 'zon', '宗恩': 'zon',
  '莉多': 'leed', '黎德': 'leed',
  '犬蓼': 'inutade', '希若希': 'inutade',
  '飞燕': 'hien', '名香': 'hien',
  '舞鹤': 'maizuru', '红千鸟': 'benichidori',
  '吉林': 'gillin', '布里甘': 'brigan', '布里坎': 'brigan',
  '英帕': 'invar', '印巴': 'invar', '图坦': 'totan', '兜坦': 'totan',
  '奴鲁': 'null', '奴鲁·米尔切恩': 'null', '努鲁': 'null',
  '丹丹': 'dandan',
  '瓦恩兹': 'wanz', '阿西比雅': 'asibia',
  '梅尔杰克': 'mayjack', '芙兰托姆': 'fullertom', '帕克帕蒂': 'packpatty',
  '多纳托': 'donato',
  '希梅雅': 'elf-queen', '精灵女王': 'elf-queen',
  '岛主': 'island-lord', '里岛主': 'inner-island-lord',
};

/** 有头像文件的 slug（❌ 那几个不在此列，前端退回占位）。 */
const 有头像 = new Set(['laios','marcille','chilchuck','senshi','falin','izutsumi','namari','shuro','kensuke',
 'kabru','rinsha','mickbell','kuro','daya','holm','tansu','yarn','kaka','kiki','doni','fionil',
 'mithrun','cithis','fleki','lycion','otta','pattadol','flamela','milsiril','thistle','delgal',
 'yaad','winged-lion','zon','leed','inutade','hien','maizuru','benichidori','gillin','brigan',
 'invar','totan','dandan','donato','elf-queen']);

/** 头像地址；查不到或没有图返回 null。 */
export function 头像地址(名) {
  const slug = 角色slug[String(名 || '').trim()];
  if (!slug || !有头像.has(slug)) return null;
  return 图床 + 'file/manfan/' + slug + '.webp';
}

/** 原作菜中文名 → 图床 slug（26 道，与 manifest.json 的 cg 一一对应）。 */
export const 料理slug = {
  '大蝎子与走路菇水炊': 'scorpion-mushroom-hotpot',
  '烤走路菇': 'grilled-walking-mushroom',
  '食人植物果实塔': 'man-eating-plant-tart',
  '烤巴西利斯克': 'roast-basilisk',
  '曼德拉草与巴西利斯克欧姆蛋': 'mandrake-basilisk-omelet',
  '曼德拉草炸什锦': 'mandrake-kakiage',
  '大蝙蝠天妇罗': 'giant-bat-tempura',
  '巨魔像菜园蔬菜午餐': 'golem-field-veggie-lunch',
  '掠夺蔬菜与鸡肉卷心菜煮': 'veggie-chicken-stew',
  '除灵雪酪': 'exorcism-sorbet',
  '盐煮宝箱怪': 'boiled-mimic',
  '宝藏虫零食': 'treasure-insect-snacks',
  '烤水栖马': 'grilled-kelpie',
  '触手团子': 'tentacle-gnocchi',
  '触手与水栖马炖菜': 'tentacle-kelpie-stew',
  '随性谷物粥': 'grain-porridge',
  '红龙餐': 'red-dragon-meal',
  '鸡蛇与树精芽酸菜': 'cockatrice-sauerkraut',
  '灵魂班尼迪克蛋': 'soul-eggs-benedict',
  '石烤鸡蛇蛋安卡克': 'stone-baked-cockatrice-egg',
  '特制无国籍风圣水': 'holy-water',
  '冰魔像咸味蛋奶黄': 'ice-golem-custard',
  '蜜饯曼德拉草': 'candied-mandrake',
  '变形怪饺子': 'changeling-dumplings',
  '鹰马汤': 'hippogriff-soup',
  '冒险者便携套餐': 'portable-meal',
};

/** 菜品缩略图地址（<slug>-s.webp）；查不到返回 null。 */
export function 菜缩略图地址(名) {
  const slug = 料理slug[String(名 || '').trim()];
  if (!slug) return null;
  return 图床 + 'file/manfan/' + slug + '-s.webp';
}

/** 菜品原图地址（<slug>.webp）；查不到返回 null。 */
export function 菜原图地址(名) {
  const slug = 料理slug[String(名 || '').trim()];
  if (!slug) return null;
  return 图床 + 'file/manfan/' + slug + '.webp';
}
