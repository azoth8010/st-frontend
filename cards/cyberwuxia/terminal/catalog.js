// ============================================================
// 赛博武侠 · 江湖终端商店常驻基表与锁价生成器
// 展示顺序严格遵循：当前城邦特色置顶 → 全境通用在后
// 全部条目名称精简为 2~5 字为主，对齐世界书 10 城与经济/据点体系
// ============================================================

import { 据点收入表 } from '../map-config.js';

export const 城市特供外卖 = {
  霓渊市: [
    { id: 'ny-d1', name: '辣味合成面', price: 18, cat: '餐饮', desc: '热汤现送，补少量体力与精神。' },
    { id: 'ny-d2', name: '臭氧冰饮', price: 15, cat: '餐饮', desc: '冰镇电解饮，快速提神解乏。' },
    { id: 'ny-d3', name: '救急冷敷贴', price: 95, cat: '维护', desc: '地下诊所便装版，降低义体负荷 18 点。' },
  ],
  铁锋城: [
    { id: 'tf-d1', name: '铁锅炖饼', price: 24, cat: '餐饮', desc: '地热慢炖肉饼，耐饿顶饱。' },
    { id: 'tf-d2', name: '清心老茶', price: 28, cat: '餐饮', desc: '茶博士手泡，稳心神缓疲乏。' },
    { id: 'tf-d3', name: '锻炉盐汽水', price: 12, cat: '餐饮', desc: '炉工解暑常备，补足电解质。' },
  ],
  荒原镇: [
    { id: 'hy-d1', name: '野火烈酒', price: 35, cat: '餐饮', desc: '本地蒸馏烈酒，御寒壮胆。' },
    { id: 'hy-d2', name: '变异兽肉脯', price: 26, cat: '餐饮', desc: '风干耐存，荒野行路补体力。' },
    { id: 'hy-d3', name: '老井净水', price: 15, cat: '餐饮', desc: '深井过滤淡水，边境紧俏货。' },
  ],
  锈钉城: [
    { id: 'xd-d1', name: '烤土豆块', price: 10, cat: '餐饮', desc: '废铁炉炭烤，便宜管饱。' },
    { id: 'xd-d2', name: '高炉糖浆', price: 18, cat: '餐饮', desc: '高热浓缩饮，急补体力。' },
    { id: 'xd-d3', name: '杂牌散热胶', price: 85, cat: '维护', desc: '勉强应急降温，降低负荷 15 点。' },
  ],
  青鸾市: [
    { id: 'ql-d1', name: '虾饺早茶', price: 28, cat: '餐饮', desc: '港区清晨蒸点，附赠一壶熟普。' },
    { id: 'ql-d2', name: '咸柠苏打', price: 16, cat: '餐饮', desc: '解闷消暑，海风市井必备。' },
    { id: 'ql-d3', name: '珊瑚海藻汤', price: 42, cat: '医药', desc: '温补滋润，轻度舒缓气血。' },
  ],
  碎星渡: [
    { id: 'sx-d1', name: '手打鱼丸汤', price: 22, cat: '餐饮', desc: '渡口老摊现煮，鲜香暖胃。' },
    { id: 'sx-d2', name: '清蒸河蟹', price: 38, cat: '餐饮', desc: '三角洲时令鲜味，振奋精神。' },
    { id: 'sx-d3', name: '桂花藕粉', price: 20, cat: '餐饮', desc: '温甜柔润，安抚心神。' },
  ],
  铬尖塔市: [
    { id: 'gj-d1', name: '维D营养餐', price: 25, cat: '餐饮', desc: '高层标准配给，补足日照营养。' },
    { id: 'gj-d2', name: '浓缩冷萃', price: 30, cat: '餐饮', desc: '加班提神款，短时稳住专注。' },
    { id: 'gj-d3', name: '冰雾眼罩', price: 45, cat: '维护', desc: '舒缓义眼与神经疲劳，小幅回神。' },
  ],
  霜剑关: [
    { id: 'sj-d1', name: '热羊杂汤', price: 26, cat: '餐饮', desc: '关墙御寒硬菜，驱散寒意。' },
    { id: 'sj-d2', name: '雪莲热茶', price: 65, cat: '医药', desc: '温养经脉，助复少量内力与精神。' },
    { id: 'sj-d3', name: '军用口粮', price: 20, cat: '餐饮', desc: '高热压缩干粮，极寒不易冻硬。' },
  ],
  玄霄都: [
    { id: 'xx-d1', name: '御制茶点', price: 48, cat: '餐饮', desc: '茶楼精致点心，体面又适口。' },
    { id: 'xx-d2', name: '松茸参汤', price: 60, cat: '医药', desc: '温补气血，舒缓疲惫。' },
    { id: 'xx-d3', name: '安神香茗', price: 35, cat: '餐饮', desc: '清心解郁，稳住精神状态。' },
  ],
  虚核: [
    { id: 'xh-d1', name: '菌菇热汤', price: 18, cat: '餐饮', desc: '穹顶恒温培育，地下家常味。' },
    { id: 'xh-d2', name: '黑医营养液', price: 40, cat: '医药', desc: '高吸收恢复液，轻度补血回气。' },
    { id: 'xh-d3', name: '灵枢稳压液', price: 150, cat: '维护', desc: '口服稳定剂，降低义体负荷 30 点。' },
  ],
};

export const 通用外卖 = [
  { id: 'u-d1', name: '合成简餐', price: 15, cat: '餐饮', desc: '基础盒饭，填腹回少量体力。' },
  { id: 'u-d2', name: '止血散', price: 20, cat: '医药', desc: '处理外伤，恢复约 20%~30% 生命。' },
  { id: 'u-d3', name: '回气丸', price: 30, cat: '医药', desc: '温养经脉，恢复约 25%~35% 内力。' },
  { id: 'u-d4', name: '解毒丹', price: 80, cat: '医药', desc: '清除常规毒素与「中毒」异常。' },
  { id: 'u-d5', name: '续骨膏', price: 100, cat: '医药', desc: '恢复约 45% 生命并缓解重伤骨折。' },
  { id: 'u-d6', name: '散热冷却剂', price: 120, cat: '维护', desc: '紧急压降过热，降低义体负荷 25 点。' },
  { id: 'u-d7', name: '神经稳压针', price: 260, cat: '维护', desc: '降低负荷 40 点并缓解神经噪点。' },
];

export const 城市特产网购 = {
  霓渊市: [
    { id: 'ny-o1', name: '神经反射芯', price: 3800, market: '常规', cat: '义体', desc: '基础神经槽植入件，提升反应速度。' },
    { id: 'ny-o2', name: '全息诱饵仪', price: 420, market: '常规', cat: '道具', desc: '星脉微型投影，制造短暂幻影干扰。' },
    { id: 'ny-o3', name: '旧芯护符', price: 260, market: '常规', cat: '饰品', desc: '淘汰芯片熔铸挂饰，霓渊流行信物。' },
  ],
  铁锋城: [
    { id: 'tf-o1', name: '铁锋钢窄刃', price: 1800, market: '常规', cat: '兵刃', desc: '内力传导合金锻造，顺畅贯注招式。' },
    { id: 'tf-o2', name: '地热淬火液', price: 650, market: '常规', cat: '材料', desc: '保养与重铸兵刃的优质淬火剂。' },
    { id: 'tf-o3', name: '古法锻炉图', price: 2400, market: '常规', cat: '图纸', desc: '老匠师手绘炉法，工坊修缮利器。' },
  ],
  荒原镇: [
    { id: 'hy-o1', name: '废土地图', price: 380, market: '常规', cat: '情报', desc: '标注水源与旧道，降低荒野迷路风险。' },
    { id: 'hy-o2', name: '兽骨短匕', price: 1200, market: '常规', cat: '兵刃', desc: '变异兽骨打磨，轻巧锋锐且防探测。' },
    { id: 'hy-o3', name: '战术夜视镜', price: 2200, market: '黑市', cat: '装备', desc: '旧时代遗物修复版，暗夜清晰索敌。' },
  ],
  锈钉城: [
    { id: 'xd-o1', name: '废铁重砍刀', price: 360, market: '常规', cat: '兵刃', desc: '粗犷焊装武器，胜在便宜耐造。' },
    { id: 'xd-o2', name: '二手碳纤臂', price: 2600, market: '黑市', cat: '义体', desc: '拆机改造四肢件，性价比高但略易发热。' },
    { id: 'xd-o3', name: '拆装工具箱', price: 180, market: '常规', cat: '工具', desc: '拼装与应急维修的万能便携包。' },
  ],
  青鸾市: [
    { id: 'ql-o1', name: '加密通讯机', price: 980, market: '常规', cat: '道具', desc: '青鸾造防窃听终端，降低追踪风险。' },
    { id: 'ql-o2', name: '沉船旧芯片', price: 3400, market: '黑市', cat: '材料', desc: '海底打捞遗物，蕴含旧纪元算法。' },
    { id: 'ql-o3', name: '走私合金锭', price: 1600, market: '黑市', cat: '材料', desc: '罕见稀炼金属，锻造高阶兵刃良材。' },
  ],
  碎星渡: [
    { id: 'sx-o1', name: '商会信用证', price: 1000, market: '常规', cat: '凭证', desc: '多城通兑硬通货，便于大额交易。' },
    { id: 'sx-o2', name: '航运保单', price: 300, market: '常规', cat: '凭证', desc: '内河托运与跨城押镖风险凭据。' },
    { id: 'sx-o3', name: '河底古铜器', price: 2800, market: '黑市', cat: '古物', desc: '水下遗址打捞物，收藏或换人情皆宜。' },
  ],
  铬尖塔市: [
    { id: 'gj-o1', name: '城邦数据包', price: 520, market: '常规', cat: '情报', desc: '汇总近期势力动向与街区风声。' },
    { id: 'gj-o2', name: '稀土精粉', price: 1500, market: '常规', cat: '材料', desc: '高纯度精炼原料，义体调校常备。' },
    { id: 'gj-o3', name: '信号干扰器', price: 780, market: '黑市', cat: '道具', desc: '短时屏蔽定位与监控探针。' },
  ],
  霜剑关: [
    { id: 'sj-o1', name: '冰晶钢长刀', price: 2200, market: '常规', cat: '兵刃', desc: '极寒淬炼寒铁合金，挥砍带凛冽锋芒。' },
    { id: 'sj-o2', name: '极地雪莲', price: 1800, market: '常规', cat: '药材', desc: '冻原稀缺灵药，疗伤炼丹上品。' },
    { id: 'sj-o3', name: '寒霜手抄本', price: 1400, market: '常规', cat: '功法', desc: '寒霜殿基础吐纳法门，稳固内息。' },
  ],
  玄霄都: [
    { id: 'xx-o1', name: '玄霄防刺甲', price: 2600, market: '常规', cat: '防具', desc: '制式轻便护甲，兼顾活动与防护。' },
    { id: 'xx-o2', name: '加密简报', price: 1200, market: '黑市', cat: '情报', desc: '记录上层风向与势力调动传闻。' },
    { id: 'xx-o3', name: '上层通行函', price: 2400, market: '黑市', cat: '凭证', desc: '打点门路用的引荐凭证。' },
  ],
  虚核: [
    { id: 'xh-o1', name: '皮下护甲片', price: 4200, market: '黑市', cat: '义体', desc: '黑医定制躯干植件，显著增强抗击打。' },
    { id: 'xh-o2', name: '生物再生针', price: 950, market: '黑市', cat: '医药', desc: '灵枢未注册强效针剂，加速创口愈合。' },
    { id: 'xh-o3', name: '旧道暗图', price: 680, market: '黑市', cat: '情报', desc: '标明地下隐秘隧道与安全节点。' },
  ],
};

export const 通用网购模板 = [
  { id: 'u-o1', name: '信号弹', price: 50, market: '常规', cat: '道具', desc: '高空警示与同门接应信号。' },
  { id: 'u-o2', name: '烟雾弹', price: 80, market: '常规', cat: '道具', desc: '阻断视线，方便掩护或抽身脱战。' },
  { id: 'u-o3', name: '激能针', price: 220, market: '常规', cat: '医药', desc: '临时爆发速度与力量，战后体力消耗大。' },
  { id: 'u-o4', name: 'EMP 手雷', price: 300, market: '黑市', cat: '道具', desc: '短时瘫痪非屏蔽义体并拉高敌方负荷。' },
  { id: 'u-o5', name: '伪造通行证', price: 600, market: '黑市', cat: '凭证', desc: '价格随城邦戒严等级浮动（200~3000）。', dynamicBySecurity: true },
  { id: 'u-o6', name: '淬体灵液', price: 4200, market: '黑市', cat: '医药', desc: '稀缺培元秘药，小幅永久强化根骨。' },
];

export const 城市特色据点 = {
  霓渊市: [
    { id: 'ny-b1', name: '双锁阁楼', type: '公寓', tier: '简陋', price: 950, funcs: ['休息'], desc: '改造街区顶楼，铁门双锁避开闲人。' },
    { id: 'ny-b2', name: '老城拳馆', type: '道场', tier: '普通', price: 5200, funcs: ['休息', '修炼'], desc: '怀旧角落里的安静练功小间。' },
    { id: 'ny-b3', name: '塔底维修铺', type: '工坊', tier: '精良', price: 14500, funcs: ['休息', '锻造', '收入'], desc: '企业塔下暗门铺面，兼接散修保养。' },
  ],
  铁锋城: [
    { id: 'tf-b1', name: '地热铸坊', type: '工坊', tier: '普通', price: 3200, funcs: ['休息', '锻造'], desc: '引地热火脉，打铁降温极顺手。' },
    { id: 'tf-b2', name: '兵器寄卖行', type: '商号', tier: '普通', price: 6800, funcs: ['休息', '收入'], desc: '锻魂街边门面，流转二手刀剑。' },
    { id: 'tf-b3', name: '试剑青石院', type: '道场', tier: '精良', price: 18000, funcs: ['休息', '修炼', '锻造'], desc: '毗邻试剑台，含静室与小型淬火池。' },
  ],
  荒原镇: [
    { id: 'hy-b1', name: '集装箱屋', type: '公寓', tier: '简陋', price: 600, funcs: ['休息'], desc: '加固铁皮棚屋，勉强挡风沙。' },
    { id: 'hy-b2', name: '老井修棚', type: '工坊', tier: '简陋', price: 900, funcs: ['休息', '锻造'], desc: '靠近水源，便于应急修械包扎。' },
    { id: 'hy-b3', name: '补给货栈', type: '商号', tier: '普通', price: 4800, funcs: ['休息', '收入'], desc: '挂靠商路歇脚点，稳赚过路茶水费。' },
  ],
  锈钉城: [
    { id: 'xd-b1', name: '高炉隔断间', type: '公寓', tier: '简陋', price: 550, funcs: ['休息'], desc: '旧高炉内改造的私密落脚处。' },
    { id: 'xd-b2', name: '街头拼装坊', type: '工坊', tier: '简陋', price: 650, funcs: ['休息', '锻造'], desc: '废料齐全，适合低成本改装。' },
    { id: 'xd-b3', name: '倒货暗仓', type: '商号', tier: '简陋', price: 1800, funcs: ['休息', '收入'], desc: '地下集市旁暗门仓库，小本生财。' },
  ],
  青鸾市: [
    { id: 'ql-b1', name: '茶馆雅间', type: '公寓', tier: '普通', price: 3200, funcs: ['休息'], desc: '暗巷茶馆楼上，消息灵通且隐蔽。' },
    { id: 'ql-b2', name: '浮桥货运铺', type: '商号', tier: '普通', price: 7500, funcs: ['休息', '收入'], desc: '跨海浮桥边摊位，往来商客不断。' },
    { id: 'ql-b3', name: '观潮豪宅', type: '豪宅', tier: '精良', price: 68000, funcs: ['休息', '修炼', '锻造', '收入'], desc: '滨海一线露台，安防与泊位俱全。' },
  ],
  碎星渡: [
    { id: 'sx-b1', name: '临水客栈', type: '公寓', tier: '普通', price: 2800, funcs: ['休息'], desc: '运河边木楼套房，中立地界安心休整。' },
    { id: 'sx-b2', name: '河市档口', type: '商号', tier: '普通', price: 6200, funcs: ['休息', '收入'], desc: '商会区常驻摊位，月初开市颇旺。' },
    { id: 'sx-b3', name: '水岸私邸', type: '豪宅', tier: '精良', price: 58000, funcs: ['休息', '修炼', '锻造', '收入'], desc: '三河交汇静谧宅院，自带私家泊船。' },
  ],
  铬尖塔市: [
    { id: 'gj-b1', name: '全息公寓', type: '公寓', tier: '普通', price: 3600, funcs: ['休息'], desc: '上层紧凑居所，全墙屏幕隔音佳。' },
    { id: 'gj-b2', name: '算力工坊', type: '工坊', tier: '精良', price: 13000, funcs: ['休息', '锻造', '收入'], desc: '中层机房旁工作室，兼租冗余算力。' },
    { id: 'gj-b3', name: '云海花园宅', type: '豪宅', tier: '豪华', price: 168000, funcs: ['休息', '修炼', '锻造', '收入'], desc: '顶层俯瞰云海，仅少数权贵可居。' },
  ],
  霜剑关: [
    { id: 'sj-b1', name: '防寒石居', type: '公寓', tier: '简陋', price: 1100, funcs: ['休息'], desc: '厚墙保暖，暴雪夜亦能安眠。' },
    { id: 'sj-b2', name: '后勤铁铺', type: '工坊', tier: '普通', price: 3500, funcs: ['休息', '锻造'], desc: '靠近军营后勤区，常备修刃设备。' },
    { id: 'sj-b3', name: '冰岩静室', type: '道场', tier: '普通', price: 5800, funcs: ['休息', '修炼'], desc: '近地下温泉，极利冰系与内息修行。' },
  ],
  玄霄都: [
    { id: 'xx-b1', name: '老宅偏院', type: '公寓', tier: '普通', price: 2600, funcs: ['休息'], desc: '下城旧街隐蔽院落，避开部分探头。' },
    { id: 'xx-b2', name: '茶楼密座', type: '商号', tier: '精良', price: 36000, funcs: ['休息', '收入'], desc: '中层雅座长期产权，政商往来生财。' },
    { id: 'xx-b3', name: '护城府邸', type: '豪宅', tier: '豪华', price: 180000, funcs: ['休息', '修炼', '锻造', '收入'], desc: '临水大宅，气派森严且功能齐全。' },
  ],
  虚核: [
    { id: 'xh-b1', name: '穹顶石室', type: '公寓', tier: '简陋', price: 850, funcs: ['休息'], desc: '恒温安静，敲三下门方可入内。' },
    { id: 'xh-b2', name: '暗道工坊', type: '工坊', tier: '普通', price: 3800, funcs: ['休息', '锻造'], desc: '近黑医诊所网，维护义体极其方便。' },
    { id: 'xh-b3', name: '深层隐室', type: '道场', tier: '精良', price: 16000, funcs: ['休息', '修炼', '锻造'], desc: '旧道深处密室，闭关无人打扰。' },
  ],
};

export const 通用据点模板 = [
  { id: 'u-b1', name: '简陋单间', type: '公寓', tier: '简陋', price: 700, funcs: ['休息'], desc: '标准出租安全屋，胜在便宜省心。' },
  { id: 'u-b2', name: '便携维修间', type: '工坊', tier: '简陋', price: 800, funcs: ['休息', '锻造'], desc: '基础检修台与散热槽，适合起步。' },
  { id: 'u-b3', name: '静室练功房', type: '道场', tier: '简陋', price: 1500, funcs: ['休息', '修炼'], desc: '隔音练武小间，助于沉心打坐。' },
  { id: 'u-b4', name: '街角代购铺', type: '商号', tier: '简陋', price: 1800, funcs: ['休息', '收入'], desc: '常规小门脸，每日稳定进账。' },
  { id: 'u-b5', name: '独栋宅邸', type: '豪宅', tier: '精良', price: 60000, funcs: ['休息', '修炼', '锻造', '收入'], desc: '四项功能齐全的高级落脚大宅。' },
];

export const 据点基准价表 = {
  公寓: { 简陋: 700, 普通: 3000, 精良: 12000, 豪华: 36000 },
  工坊: { 简陋: 800, 普通: 3500, 精良: 14000, 豪华: 40000 },
  道场: { 简陋: 1500, 普通: 5500, 精良: 18000, 豪华: 60000 },
  商号: { 简陋: 1800, 普通: 6500, 精良: 36000, 豪华: 100000 },
  豪宅: { 简陋: 50000, 普通: 50000, 精良: 60000, 豪华: 170000 },
};

const 治安通行证价 = {
  常规: 200,
  黑市活跃: 600,
  暴乱: 1500,
  戒严: 3000,
};

const 动态散货备用池 = [
  { name: '燃脉战丹', cat: '医药', market: '黑市', price: 450, desc: '焰心宗特产，短时催发火系内力。' },
  { name: '凝神紫丹', cat: '医药', market: '黑市', price: 6800, desc: '稀缺培元药，小幅永久提升内力精神。' },
  { name: '便携护盾', cat: '防具', market: '常规', price: 1100, desc: '短时能量屏障，可挡数击流弹。' },
  { name: '高频匕首', cat: '兵刃', market: '常规', price: 1450, desc: '震动微刃，破甲顺手。' },
  { name: '屏蔽斗篷', cat: '防具', market: '黑市', price: 1950, desc: '削弱红外与 EMP 扫描锁定。' },
  { name: '静音飞刀', cat: '兵刃', market: '黑市', price: 520, desc: '暗巷突袭常备，无反光涂层。' },
  { name: '外置电池', cat: '维护', market: '常规', price: 240, desc: '为义体与便携工具应急补能。' },
  { name: '迷踪烟管', cat: '道具', market: '黑市', price: 380, desc: '致昏淡烟，近距脱身奇效。' },
];

export function 算通行证价(security) {
  const s = String(security || '常规').trim();
  if (治安通行证价[s]) return 治安通行证价[s];
  if (s.includes('戒严')) return 3000;
  if (s.includes('暴乱')) return 1500;
  if (s.includes('黑市')) return 600;
  return 200;
}

export function 获取速递列表(city) {
  const c = String(city || '霓渊市').trim();
  const specials = (城市特供外卖[c] || []).map((x) => Object.assign({}, x, { isLocal: true, origin: c }));
  const commons = 通用外卖.map((x) => Object.assign({}, x, { isLocal: false, origin: '全境' }));
  return specials.concat(commons);
}

export function 获取网购列表(city, security = '常规', dynamicItems = []) {
  const c = String(city || '霓渊市').trim();
  const specials = (城市特产网购[c] || []).map((x) => Object.assign({}, x, { isLocal: true, origin: c }));
  const dyn = (Array.isArray(dynamicItems) ? dynamicItems : []).map((x) => Object.assign({}, x, { isDynamic: true, origin: x.origin || c }));
  const commons = 通用网购模板.map((x) => {
    const price = x.dynamicBySecurity ? 算通行证价(security) : x.price;
    return Object.assign({}, x, { price, isLocal: false, origin: '全境' });
  });
  return specials.concat(dyn, commons);
}

export function 获取据点挂牌(city, ownedBases = {}, dynamicProps = []) {
  const c = String(city || '霓渊市').trim();
  const ownedNames = new Set(Object.values(ownedBases && typeof ownedBases === 'object' ? ownedBases : {}).map((b) => String((b && b.名称) || '').trim()));
  const specials = (城市特色据点[c] || [])
    .filter((x) => !ownedNames.has(x.name))
    .map((x) => Object.assign({}, x, { city: c, isLocal: true, dailyIncome: 据点收入表[x.tier] || 0 }));
  const dyn = (Array.isArray(dynamicProps) ? dynamicProps : [])
    .filter((x) => !ownedNames.has(x.name))
    .map((x) => Object.assign({}, x, { city: x.city || c, isDynamic: true, dailyIncome: 据点收入表[x.tier] || 0 }));
  const commons = 通用据点模板
    .map((x) => Object.assign({}, x, { name: `${c}·${x.name}`, city: c, isLocal: false, dailyIncome: 据点收入表[x.tier] || 0 }))
    .filter((x) => !ownedNames.has(x.name));
  return specials.concat(dyn, commons);
}

export function 估算据点售价(base, sellRate = 0.72) {
  const b = base && typeof base === 'object' ? base : {};
  const byType = 据点基准价表[b.类型] || 据点基准价表.公寓;
  const ref = Number(byType[b.规模] || byType.简陋 || 700);
  const rate = Number.isFinite(Number(sellRate)) ? Math.max(0.3, Math.min(0.95, Number(sellRate))) : 0.72;
  const statusMult = (b.状态 || '正常') === '正常' ? 1 : 0.7;
  return Math.max(100, Math.round(ref * rate * statusMult));
}

export function 生成锁价网购槽位(snap, count = 3) {
  const city = String(snap?.世界?.所在城市 || '霓渊市').trim();
  const power = Math.max(0, Number(snap?.玩家?.派生?.战力值) || 60);
  const scale = power >= 3500 ? 1.6 : power >= 1500 ? 1.35 : power >= 500 ? 1.15 : 1.0;
  const shuffled = 动态散货备用池.slice().sort(() => Math.random() - 0.5).slice(0, Math.max(1, Math.min(6, count)));
  return shuffled.map((it, idx) => {
    const blackMult = it.market === '黑市' ? (1.3 + (idx % 3) * 0.1) : 1.0;
    const lockedPrice = Math.max(20, Math.round((it.price * scale * (it.market === '黑市' && it.price >= 450 ? 1 : blackMult)) / 10) * 10);
    return {
      id: `dyn-o-${Date.now()}-${idx}`,
      name: it.name,
      cat: it.cat,
      market: it.market,
      price: lockedPrice,
      desc: it.desc,
      origin: city,
    };
  });
}

const 房型后缀池 = {
  公寓: ['暗门单间', '顶层隔间', '转角套房'],
  工坊: ['修械小间', '地热作坊', '旧厂维修铺'],
  道场: ['闭关静室', '练功小院', '试招堂屋'],
  商号: ['临街暗铺', '货栈分号', '牙行小铺'],
  豪宅: ['观景私邸', '独院大宅', '高塔府邸'],
};

export function 生成城邦动态房源(city, count = 2) {
  const c = String(city || '霓渊市').trim();
  const types = ['公寓', '工坊', '道场', '商号'];
  const tiers = ['简陋', '普通', '精良'];
  const out = [];
  for (let i = 0; i < Math.max(1, Math.min(4, count)); i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const tier = tiers[Math.floor(Math.random() * tiers.length)];
    const ref = (据点基准价表[type] && 据点基准价表[type][tier]) || 1200;
    const price = Math.max(300, Math.round((ref * (0.9 + Math.random() * 0.28)) / 50) * 50);
    const suffixes = 房型后缀池[type] || ['落脚处'];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const funcs = ['休息'];
    if (type === '工坊') funcs.push('锻造');
    if (type === '道场') funcs.push('修炼');
    if (type === '商号') funcs.push('收入');
    if (tier === '精良' && funcs.length < 3) funcs.push(type === '工坊' ? '收入' : '锻造');
    out.push({
      id: `dyn-b-${Date.now()}-${i}`,
      name: `${suffix}·${String(Math.floor(10 + Math.random() * 89))}`,
      type,
      tier,
      city: c,
      price,
      funcs: Array.from(new Set(funcs)),
      desc: `按「${c}」${tier}${type}价位段新挂牌的二手房源。`,
      dailyIncome: 据点收入表[tier] || 0,
    });
  }
  return out;
}
