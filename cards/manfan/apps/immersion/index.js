// ============================================================
// 迷宫饭 · 沉浸模式（全屏 · 不对称三区杂志 · 对齐 Stitch 2++ 定稿）
//
// 脱离 #chat 正则限制的全屏应用层：完整还原暗喻幻想美学
// · 全屏天体星盘 SVG + 木版纸纹 + 暗角明暗层次 + 预留 16:9 背景图槽
// · 左栏：无框斜错竖排导航（激活项黑字朱绯飞白笔刷，非激活项交错细横线）+ 音乐占位 + 改变量/设置
// · 中栏：巨型斜体衬线角标 [B2] + 三级地点与唯一时间戳 + 原生/沉浸笔刷切换 + 窄场景横幅
//         故事流无 #1/#2 工程标签；NPC 左头像+撕纸名牌+梯形对白+星盘三角；玩家右头像且与 NPC 等大；
//         特写还原七宗罪色带+大水印字+飞白底线；图鉴卡仅图+名且完整未裁切；原位复用共享五页
// · 右栏：状态·VITALS 2×2 衬线大数字斜条 + 异常票签 + 金钱营地 + 倾斜星盘分隔线
//         此刻在场无头像、无焦点特权，全员等权展示状态与心声（最多支持 99 人滚动）
// · 手机端（<900px）：右栏滑出抽屉 + 底栏单排拇指导航
// ============================================================

import { 深度名, 格式化时刻 } from '../../adapter.js';
import * as 交互 from '../_shared/interaction.js';
import { 图床, 头像地址, 角色slug, 菜原图地址, 菜缩略图地址 } from '../../map-config.js';
import { 骰子已开, 设骰子开关, 读池, 掷一轮, 订阅骰池 } from '../../dice.js';
import { 触发扎营, 打开D100快掷, 销毁快掷弹窗, 构建暗骰池预览块, 挂载宿主快捷入口 } from '../_shared/quick-actions.js';
import { 主页表, 页面样式, 创建页面渲染器, 创建灯箱控制器 } from '../_shared/pages.js';
import { 沉浸令牌CSS } from './tokens.js';

const 根ID = 'dmk-immersion';
const 隐藏球样式ID = 'dmk-immersion-hide-orbs';
const 字体样式ID = 'dmk-immersion-fonts';
const 模式键 = 'dmk:mode';
const 主题键 = 'dmk:theme';
const 玩家头像键 = 'dmk:playerAvatar';
const 沉浸页键 = 'dmk:immersion:page';
const 楼数键 = 'dmk:immersion:pageSize';
const 楼数档位 = [5, 10, 20, 50];
const 默认每页楼数 = 10;
const 全部页签 = ['剧情'].concat(主页表);

// 10 张场景背景图（cloudflare-imgbed 直压 WebP，均已验证 HTTP 200）。
// 实测均亮分组（2026-12-25）：暗图 23.5%–33.1%，亮图 47.7%–54.4%。
const 场景亮度映射 = {
  岛: 'bright',
  B1: 'dark',
  B2: 'dark',
  B3: 'dark',
  B4: 'dark',
  B5: 'dark',
  B6: 'dark',
  黄金之乡: 'bright',
  B7: 'dark',
  B8: 'bright',
};
const 场景图目录 = 图床 + 'file/manfan/';
export const 场景背景映射 = {
  岛: 场景图目录 + 'bg-island.webp',
  B1: 场景图目录 + 'bg-b1.webp',
  B2: 场景图目录 + 'bg-b2.webp',
  B3: 场景图目录 + 'bg-b3.webp',
  B4: 场景图目录 + 'bg-b4.webp',
  B5: 场景图目录 + 'bg-b5.webp',
  B6: 场景图目录 + 'bg-b6.webp',
  黄金之乡: 场景图目录 + 'bg-golden.webp',
  B7: 场景图目录 + 'bg-b7.webp',
  B8: 场景图目录 + 'bg-b8.webp',
};

const 罪色表 = {
  傲慢: { 色: '#8e67c9', 字: '慢' },
  嫉妒: { 色: '#47a367', 字: '妒' },
  暴怒: { 色: '#d6285a', 字: '怒' },
  懒惰: { 色: '#6f87a3', 字: '惰' },
  贪婪: { 色: '#e2a832', 字: '婪' },
  暴食: { 色: '#d96a2b', 字: '食' },
  色欲: { 色: '#c44d82', 字: '欲' },
};

const 图标SVG = {
  音乐: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  变量: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',
  齿轮: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  关: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  重写: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  扎营: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',
  投掷: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',
  日: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',
  夜: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  状态: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',
  放大: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',
  下角: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',
  徽章: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',
  全局星盘: '<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',
  斜线分隔1: '<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',
  斜线分隔2: '<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>',
};

const 隐藏球规则 = `
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`;

const 布局样式 = `
#${根ID}{
  position:fixed;inset:0;z-index:2147482900;
  width:100vw;height:100vh;height:100dvh;
  display:grid;grid-template-columns:108px minmax(0,1fr) clamp(304px,27vw,356px);
  perspective:980px;perspective-origin:50% 48%;
  background:var(--im-bg-grad);
  background-color:var(--im-bg-main);
  color:var(--im-ivory);
  font-family:var(--sans);-webkit-font-smoothing:antialiased;
  overflow:hidden;
}
#${根ID} *{box-sizing:border-box;min-width:0}
#${根ID}[data-hidden="1"]{display:none}

/* 全局静态星盘 SVG + 场景背景图（按图源亮度分组 + 日/夜自适应柔化） */
.im-backdrop{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.im-backdrop img{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  transform:scale(1.03);opacity:.36;
}
.im-backdrop::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(ellipse 75% 70% at 50% 45%,transparent 32%,rgba(12,18,24,.34) 100%);
}
.im-backdrop[data-bg-tone="bright"] img{
  opacity:.24;
  filter:brightness(.74) contrast(1.06) saturate(.88);
}
.im-backdrop[data-bg-tone="bright"]::after{
  background:radial-gradient(ellipse 78% 72% at 50% 46%,rgba(12,18,24,.10) 20%,rgba(12,18,24,.46) 100%);
}
#${根ID}[data-theme="light"] .im-backdrop img{
  opacity:.32;
  filter:saturate(.68) contrast(.94) brightness(1.18);
}
#${根ID}[data-theme="light"] .im-backdrop::after{
  background:linear-gradient(180deg,rgba(230,229,225,.30) 0%,rgba(230,229,225,.18) 46%,rgba(224,223,218,.34) 100%);
}
#${根ID}[data-theme="light"] .im-backdrop[data-bg-tone="bright"] img{
  opacity:.26;
  filter:saturate(.64) contrast(.90) brightness(1.02);
}
#${根ID}[data-theme="light"] .im-backdrop[data-bg-tone="bright"]::after{
  background:linear-gradient(180deg,rgba(230,229,225,.38) 0%,rgba(230,229,225,.28) 48%,rgba(224,223,218,.42) 100%);
}
.im-backdrop-svg{position:absolute;inset:0;width:100%;height:100%}
.im-backdrop-svg svg{width:100%;height:100%;display:block}

/* ===== 左栏：柔边羽化向内收敛的导航翼（消除日间硬边接缝与外翻错觉） ===== */
.im-spine{
  position:relative;z-index:20;
  display:flex;flex-direction:column;justify-content:space-between;align-items:center;
  padding:18px 8px 16px 10px;
  background:linear-gradient(90deg,var(--im-wing-edge) 0%,var(--im-wing-mid) 56%,transparent 100%);
  border-right:0;
  box-shadow:none;
  transform-origin:left center;
  transform:rotateY(10deg);
  backface-visibility:hidden;
  will-change:transform;
}
.im-spine::after{display:none}
.im-nav{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;margin-top:2px}
.im-nav-btn{
  position:relative;border:0;background:transparent;color:var(--im-ivory-2);
  width:100%;padding:7px 4px;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  font:600 14.5px/1.1 var(--display);letter-spacing:.18em;padding-left:.18em;white-space:nowrap;
  transition:color 120ms ease,transform 150ms ease,background 140ms ease;
  -webkit-tap-highlight-color:transparent;
}
.im-nav-btn::before{content:"";display:inline-block;width:7px;height:1px;background:var(--im-outline);opacity:.65;flex:0 0 7px}
.im-nav-btn::after{content:"";display:none}
/* 统一向右微拱的弧线，上下项分别向中轴倾靠，视觉上真正朝中间收拢 */
.im-nav-btn:nth-child(1){transform:translateX(5px) rotate(1.6deg)}
.im-nav-btn:nth-child(2){transform:translateX(8px) rotate(0.9deg)}
.im-nav-btn:nth-child(3){transform:translateX(10px) rotate(0.3deg)}
.im-nav-btn:nth-child(4){transform:translateX(10px) rotate(-0.3deg)}
.im-nav-btn:nth-child(5){transform:translateX(8px) rotate(-0.9deg)}
.im-nav-btn:nth-child(6){transform:translateX(5px) rotate(-1.6deg)}
.im-nav-btn:hover{
  color:var(--im-ivory);transform:translateX(12px) rotate(0deg);
  background:var(--im-nav-hover-bg);
  clip-path:polygon(6px 0,100% 2px,calc(100% - 6px) 100%,0 calc(100% - 2px));
}
.im-nav-btn[aria-current="page"]{
  color:var(--im-active-nav-ink);font:900 20px/1 var(--display);letter-spacing:.14em;
  padding:12px 10px 11px 6px;width:calc(100% + 22px);margin:2px -16px 2px -2px;
  z-index:3;clip-path:none;
  filter:drop-shadow(0 4px 8px rgba(0,0,0,.18));
  background:var(--im-brush-crimson) center/100% 100% no-repeat;
}
.im-nav-btn[aria-current="page"]::before,.im-nav-btn[aria-current="page"]::after{display:none}
.im-nav-btn.is-music{
  margin-top:8px;padding-top:11px;border-top:1px dashed var(--im-outline-var);
  font:600 11px/1.1 var(--sans);letter-spacing:.12em;color:var(--im-muted);
  flex-direction:column;gap:3px;transform:translateX(3px) rotate(-1.2deg);
}
.im-nav-btn.is-music::before,.im-nav-btn.is-music::after{display:none}
.im-nav-btn.is-music svg{width:16px;height:16px;display:block}
.im-nav-btn.is-music:hover{color:var(--im-cyan);background:transparent;clip-path:none;transform:translateX(5px) rotate(0deg)}

.im-spine-foot{
  width:100%;display:flex;flex-direction:column;align-items:center;gap:5px;
  padding-top:10px;border-top:1px solid var(--im-outline-var);
}
.im-util-btn{
  width:100%;border:0;background:transparent;padding:7px 2px;cursor:pointer;
  display:flex;flex-direction:column;align-items:center;gap:3px;
  font:700 10.5px/1.1 var(--display);letter-spacing:.1em;
  transition:background 120ms ease,color 120ms ease,transform 140ms ease;
  -webkit-tap-highlight-color:transparent;
}
.im-util-btn svg{width:17px;height:17px;display:block}
.im-util-btn.is-var{color:var(--im-muted);transform:translateX(0px) rotate(-1.4deg)}
.im-util-btn.is-set{color:var(--im-muted);transform:translateX(3px) rotate(1.4deg)}
.im-util-btn.is-var:hover{color:var(--im-cyan);background:var(--im-paper-echo);transform:rotate(0deg);clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%)}
.im-util-btn.is-set:hover{color:var(--im-gold);background:var(--im-paper-echo);transform:rotate(0deg);clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%)}
.im-util-btn.is-theme{color:var(--im-muted)}
.im-util-btn:hover{background:var(--im-paper-echo)}

/* ===== 中栏：主故事舞台（左右两侧挂多段交错星盘几何分割线） ===== */
.im-stage{
  position:relative;z-index:10;
  display:flex;flex-direction:column;min-height:0;overflow:hidden;
  padding:14px 24px 12px;gap:10px;
}
.im-stage::before,.im-stage::after{
  content:"";position:absolute;top:0;bottom:0;pointer-events:none;z-index:1;
}
.im-stage::before{
  left:0;width:64px;
  background:var(--im-geo-left) left top/100% 100% no-repeat;
}
.im-stage::after{
  right:0;width:64px;
  background:var(--im-geo-right) right top/100% 100% no-repeat;
}

.im-head{
  position:relative;z-index:3;flex:0 0 auto;
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding-bottom:9px;border-bottom:0;
}
.im-head::after{
  content:"";position:absolute;left:-6px;right:-6px;bottom:0;height:1.5px;pointer-events:none;
  background:var(--im-geo-head);
}
/* 左栏顶部「星盘 × 营火炖锅」品牌徽章（PC 专属；手机端随左栏隐藏） */
.im-crest{
  display:flex;flex-direction:column;align-items:center;gap:3px;
  width:76px;padding:2px 0 10px;margin-bottom:4px;
  color:var(--im-ivory);transform:rotate(-1.5deg);
  border-bottom:1px solid var(--im-outline-var);
}
.im-crest svg{width:54px;height:54px;display:block}
.im-crest span{
  font:900 12.5px/1 var(--display);letter-spacing:.2em;color:var(--im-ivory);
  padding-left:.2em;white-space:nowrap;
}
.im-crest small{
  font:700 italic 8.5px/1 var(--display);letter-spacing:.22em;color:var(--im-muted);
  white-space:nowrap;opacity:.9;
}

/* 左上角海报式题头：眉标 + 主地点大字斜切highlight + JRPG 斜体日历印记（地点名完整显示不省略） */
.im-loc-group{display:flex;align-items:flex-end;gap:10px 18px;flex:1;min-width:0;flex-wrap:wrap}
.im-loc-stack{
  display:flex;flex-direction:column;gap:2px;min-width:0;max-width:100%;flex:0 1 auto;
}
.im-loc-eyebrow{
  display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px 6px;
  font:700 10.5px/1.3 var(--display);letter-spacing:.18em;color:var(--im-muted);
}
.im-loc-eyebrow::before{
  content:"";width:5px;height:5px;background:var(--im-crimson);transform:rotate(45deg);flex:0 0 5px;
}
.im-loc-eyebrow .sep{color:var(--im-outline);margin:0 4px;font-weight:400}
.im-loc-text{
  display:inline-block;max-width:100%;align-self:flex-start;
  font:900 22px/1.18 var(--display);color:var(--im-ivory);letter-spacing:.03em;
  white-space:normal;overflow-wrap:break-word;word-break:normal;
  padding:1px 10px 2px 4px;margin:0;
  transform:rotate(-0.8deg) skewX(-3deg);
  background:linear-gradient(100deg,var(--im-title-mark) 0%,var(--im-title-mark) 82%,transparent 100%);
}
.im-loc-text .sep{color:var(--im-ivory-2);margin:0 6px;font-weight:400;opacity:.75}
.im-clock{
  display:inline-flex;align-items:baseline;gap:8px;flex:0 0 auto;
  padding-left:14px;border-left:1px solid var(--im-outline-var);
  transform:skewX(-4deg);
  white-space:nowrap;
}
.im-cal-big{
  font:900 italic 22px/.95 var(--display);color:var(--im-crimson);
  letter-spacing:-.01em;font-variant-numeric:tabular-nums;
}
.im-cal-sub{
  display:flex;flex-direction:column;gap:1px;
  font:600 10.5px/1.15 var(--sans);color:var(--im-muted);letter-spacing:.03em;
  font-style:normal;transform:skewX(4deg);
}
.im-cal-sub b{font:700 italic 11.5px/1.1 var(--display);color:var(--im-ivory-2);letter-spacing:.04em}

/* 右上角：去矩形外框，改成漂浮天体图标 + 斜切飞白切换片 */
.im-head-right{display:flex;align-items:center;gap:10px;flex:0 0 auto}
.im-theme-head,.im-bg-view{
  width:32px;height:32px;flex:0 0 32px;border:0;
  background:transparent;color:var(--im-ivory-2);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;
  transition:color 140ms ease,transform 200ms ease;
  -webkit-tap-highlight-color:transparent;
}
.im-theme-head svg,.im-bg-view svg{width:19px;height:19px;display:block}
.im-bg-view svg{width:17px;height:17px}
.im-theme-head:hover{color:var(--im-gold);transform:rotate(18deg) scale(1.08)}
.im-bg-view:hover{color:var(--im-gold);transform:scale(1.08)}
.im-bg-view.is-hide{display:none}
.im-mode-sw{
  display:inline-flex;align-items:center;gap:6px;
  border:0;background:transparent;padding:0;
}
.im-mode-sw button{
  border:0;background:var(--im-mode-idle-bg);color:var(--im-ivory-2);
  padding:6px 13px;cursor:pointer;
  font:700 12.5px/1 var(--display);letter-spacing:.1em;
  transform:rotate(1.4deg) skewX(-6deg);
  clip-path:polygon(5px 0,100% 1px,calc(100% - 5px) 100%,0 calc(100% - 1px));
  white-space:nowrap;transition:color 120ms ease,transform 140ms ease,background 120ms ease;
  -webkit-tap-highlight-color:transparent;
}
.im-mode-sw button:hover{color:var(--im-ivory);transform:rotate(0deg) translateY(-1px)}
.im-mode-sw button[aria-pressed="true"]{
  color:#fff7f5;font-weight:900;font-size:13.5px;
  background:var(--im-brush-send) center/100% 100% no-repeat;
  padding:8px 18px;transform:rotate(-2.4deg);clip-path:none;
  filter:drop-shadow(0 3px 6px rgba(0,0,0,.18));
}

.im-m-exit{
  display:none;flex:0 0 auto;border:1px solid var(--im-outline);
  background:var(--im-charcoal);color:var(--im-ivory);
  height:32px;padding:0 12px;align-items:center;justify-content:center;gap:4px;
  font:700 12px/1 var(--sans);letter-spacing:.06em;cursor:pointer;white-space:nowrap;
  -webkit-tap-highlight-color:transparent;
}
.im-m-exit:hover{border-color:var(--im-crimson);color:var(--im-crimson)}
/* 手机端顶栏下方极简速览细条（PC 隐藏） */
.im-m-vitals{display:none}
.im-m-vitals.is-hide{display:none !important}

/* ===== 故事流（去 #1/#2 标签，还原杂志叙事质感） ===== */
.im-stream-wrap{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.im-stream{
  flex:1;overflow-y:auto;overflow-x:hidden;
  padding:6px 6px 14px;display:flex;flex-direction:column;gap:14px;
  scrollbar-width:thin;scrollbar-color:var(--im-outline) transparent;
}
.im-stream::-webkit-scrollbar{width:4px}
.im-stream::-webkit-scrollbar-thumb{background:var(--im-outline);border-radius:2px}
.im-stream::-webkit-scrollbar-track{background:transparent}

.im-load-more{
  align-self:center;padding:6px 18px;border:1px solid var(--im-outline);
  background:var(--im-charcoal);color:var(--im-ivory-2);
  font:600 12px var(--serif);letter-spacing:.08em;cursor:pointer;
}
.im-load-more:hover{border-color:var(--im-cyan);color:var(--im-ivory)}

.im-floor{
  display:flex;flex-direction:column;gap:12px;
}

/* 旁白：左细天青竖线 + 高可读衬线 */
.im-narr-wrap{
  display:flex;flex-direction:column;gap:8px;
  padding-left:14px;border-left:2px solid var(--im-cyan);
}
.im-narr{margin:0;font:500 15.5px/1.72 var(--serif);color:var(--im-ivory);word-break:break-word}
.im-narr p{margin:0 0 6px}
.im-narr p:last-child{margin-bottom:0}

/* 判定：暗炭锐边金框 + 金菱形 */
.im-check{
  display:inline-flex;align-items:center;align-self:flex-start;gap:7px;
  padding:4px 10px;background:var(--im-charcoal);border:1px solid var(--im-gold);
  color:var(--im-gold);font:600 12px/1.2 var(--mono);font-variant-numeric:tabular-nums;
}
.im-check::before{
  content:"";width:7px;height:7px;background:var(--im-gold);transform:rotate(45deg);flex:0 0 7px;
}
.im-check[data-r="大失败"]{border-color:var(--im-crimson);color:var(--im-check-fail-ink)}
.im-check[data-r="大失败"]::before{background:var(--im-crimson)}
.im-check[data-r="失败"]{border-color:var(--im-outline);color:var(--im-muted)}
.im-check[data-r="失败"]::before{background:var(--im-muted)}
.im-check[data-r="大成功"]{background:rgba(226,168,50,.14);color:var(--im-check-crit-ink)}

/* 常规对白：头像放大并上对齐；手绘笔刷边线与微微倾角纸感（去掉生硬CAD直线） */
.im-dlg{display:flex;align-items:flex-start;gap:0;width:100%;padding:2px 0}
.im-dlg.is-npc{justify-content:flex-start}
.im-dlg.is-user{justify-content:flex-end;gap:12px}

/* 统一放大头像尺寸（桌面 86×94，手机 64×70），NPC 与玩家完全一致 */
.im-ava{
  width:86px;height:94px;flex:0 0 86px;
  border:2px solid var(--im-tag-bg);background:var(--im-charcoal);color:var(--im-ivory);
  display:flex;align-items:center;justify-content:center;
  font:800 26px var(--serif);overflow:hidden;position:relative;z-index:2;
  box-shadow:var(--im-card-shadow);
  border-radius:2px;
}
.im-dlg.is-npc .im-ava{margin-right:-16px;margin-top:4px;transform:rotate(-1.5deg)}
.im-dlg.is-user .im-ava{border-color:var(--im-cyan);color:var(--im-cyan);margin-top:2px;transform:rotate(1.4deg)}
.im-ava img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}

.im-dlg-body{flex:1;min-width:0;max-width:92%;filter:drop-shadow(var(--im-dlg-shadow))}
.im-spk-tag{
  position:relative;z-index:3;display:inline-flex;align-items:center;
  margin:0 0 -10px 24px;padding:5px 18px;transform:rotate(-1.6deg);
  background:var(--im-brush-ivory) center/100% 100% no-repeat;
  color:var(--im-tag-ink);font:800 15px/1.1 var(--serif);letter-spacing:.08em;
}
.im-bubble-npc{
  position:relative;padding:19px 26px 17px 34px;
  background:var(--im-surface-dlg);
  transform:rotate(-0.2deg);
  clip-path:polygon(6px 2px,26% 0%,62% 2px,99.5% 0%,calc(100% - 4px) 34%,100% 66%,calc(100% - 6px) 98%,68% 100%,28% 98.5%,2px 100%,0% 58%,3px 26%);
}
.im-bubble-npc::before,.im-bubble-npc::after{
  content:"";position:absolute;left:0;right:0;height:6px;pointer-events:none;
  background:var(--im-edge-top) center/100% 100% no-repeat;
}
.im-bubble-npc::before{top:-1px}
.im-bubble-npc::after{bottom:-1px;transform:scaleX(-1)}
.im-bubble-npc p{margin:0;font:600 17px/1.72 var(--sans);color:var(--im-ivory);word-break:break-word;white-space:pre-wrap}
.im-dlg-act{color:var(--im-muted);font-size:13.5px;font-weight:400}

.im-bubble-user{
  position:relative;max-width:min(520px,76%);padding:13px 26px 14px;
  background:var(--im-surface-user);
  transform:rotate(0.25deg);
  filter:drop-shadow(var(--im-dlg-shadow));
  clip-path:polygon(2px 1px,42% 0%,98.8% 2px,100% 42%,calc(100% - 3px) 78%,calc(100% - 1px) 99%,54% 100%,7px 98.5%,3px 60%,0% 24%);
}
.im-bubble-user::before,.im-bubble-user::after{
  content:"";position:absolute;left:0;right:0;height:6px;pointer-events:none;
  background:var(--im-edge-cyan) center/100% 100% no-repeat;
}
.im-bubble-user::before{top:-1px}
.im-bubble-user::after{bottom:-1px;transform:scaleX(-1)}
.im-bubble-user p{margin:0;font:500 16.5px/1.64 var(--sans);color:var(--im-ivory);word-break:break-word;white-space:pre-wrap}

/* 方案 B 特写卡：四边手撕纸轮廓 + 软影 + 余烬光晕（去掉生硬激光切边） */
.im-closeup-wrap{filter:drop-shadow(var(--im-cu-shadow))}
.im-closeup{
  position:relative;display:flex;align-items:center;gap:20px;
  padding:20px 26px 20px 22px;overflow:hidden;
  background:radial-gradient(ellipse 46% 92% at 10% 50%,rgba(217,106,43,.14),transparent 68%),var(--im-surface-cu);
  transform:rotate(-0.3deg);
  clip-path:polygon(3px 2px,30% 0%,68% 2px,99.4% 0%,100% 28%,calc(100% - 4px) 58%,calc(100% - 2px) 97%,72% 100%,34% 98.5%,4px 100%,0% 70%,3px 36%);
}
.im-closeup::before,.im-closeup::after{
  content:"";position:absolute;left:0;right:0;height:9px;pointer-events:none;
  background:var(--im-edge-cu) center/100% 100% no-repeat;
}
.im-closeup::before{top:-1px}
.im-closeup::after{bottom:-2px;height:6px;opacity:.58;transform:scaleX(-1)}
.im-cu-wm{
  position:absolute;right:22px;top:-18px;pointer-events:none;user-select:none;
  font:900 120px/1 var(--serif);color:var(--cu-color,var(--im-orange));opacity:.13;
}
.im-cu-ava{
  position:relative;z-index:2;width:108px;height:124px;flex:0 0 108px;
  border:2px solid var(--cu-color,var(--im-orange));background:var(--im-charcoal);
  overflow:hidden;display:flex;align-items:center;justify-content:center;
  font:900 36px var(--serif);color:var(--im-ivory);
  transform:rotate(-1.2deg);border-radius:2px;
  box-shadow:var(--im-card-shadow);
}
.im-cu-ava img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.im-cu-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:7px;min-width:0}
.im-cu-meta{display:flex;align-items:center;gap:10px}
.im-cu-sin{
  padding:3px 10px;background:var(--cu-color,var(--im-orange));color:#fff8f2;
  font:800 11.5px/1.1 var(--sans);letter-spacing:.08em;
  clip-path:polygon(3px 1px,100% 0%,calc(100% - 3px) 100%,0% calc(100% - 1px));
}
.im-cu-who{
  padding:4px 15px;background:var(--im-brush-ivory) center/100% 100% no-repeat;
  color:var(--im-tag-ink);font:800 14.5px/1.1 var(--serif);transform:rotate(1.2deg);
}
.im-cu-line{
  position:relative;display:inline-block;align-self:flex-start;margin:0;padding-bottom:7px;
  font:700 22px/1.4 var(--serif);color:var(--im-ivory);word-break:break-word;
}
.im-cu-line::after{
  content:"";position:absolute;left:0;right:0;bottom:0;height:8px;
  background:var(--im-brush-orange-line) left bottom/100% 100% no-repeat;
}

/* 图鉴大卡：仅固定高度，宽度随原图自然撑开（零白边、零裁切、零解释文案） */
.im-codex{
  position:relative;display:inline-flex;flex-direction:column;align-self:flex-start;
  width:fit-content;max-width:100%;min-width:220px;margin-top:14px;padding:0;text-align:left;cursor:pointer;
  background:var(--im-surface-dlg);border:1px solid rgba(226,168,50,.55);
  box-shadow:var(--im-card-shadow);transform:rotate(-0.4deg);
  transition:transform 140ms ease,box-shadow 140ms ease;
}
.im-codex:hover{transform:translateY(-2px) rotate(0deg);box-shadow:0 14px 28px -12px rgba(226,168,50,.48)}
.im-codex-tab{
  position:absolute;top:-12px;left:12px;z-index:2;
  display:inline-flex;align-items:center;gap:6px;padding:3px 11px;
  background:var(--im-gold);color:var(--im-gold-ink);
  font:800 11px/1 var(--sans);letter-spacing:.08em;
  clip-path:polygon(0% 2px,94% 0%,100% 100%,4px calc(100% - 2px));
}
.im-codex-pic{
  display:flex;align-items:center;justify-content:center;
  height:300px;max-width:100%;overflow:hidden;
  border-bottom:1px solid rgba(226,168,50,.35);background:var(--im-charcoal);
}
.im-codex-pic img{height:100%;width:auto;max-width:100%;display:block;object-fit:contain}
.im-codex-fallback{padding:28px 20px;font:600 13px var(--serif);color:var(--im-muted)}
.im-codex-foot{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding:8px 14px;width:100%;
}
.im-codex-name{font:800 15.5px/1.2 var(--serif);color:var(--im-ivory);letter-spacing:.04em;white-space:nowrap}
.im-codex-cue{font:600 11.5px/1 var(--sans);color:var(--im-gold);white-space:nowrap}

.im-empty-story{
  margin:10vh auto 0;max-width:480px;padding:22px 26px;text-align:center;
  border:1px solid var(--im-outline);border-top:3px solid var(--im-crimson);
  background:var(--im-surface-dlg);box-shadow:var(--im-card-shadow);
  font:500 14px/1.75 var(--serif);color:var(--im-ivory-2);
  display:flex;flex-direction:column;align-items:center;gap:12px;
}
.im-empty-story b{font:800 16px/1.3 var(--display);color:var(--im-ivory);letter-spacing:.06em}
.im-empty-story p{margin:0;color:var(--im-ivory-2)}
.im-empty-act{
  border:0;padding:8px 18px;cursor:pointer;
  background:var(--im-crimson);color:#fff8f5;
  font:700 13px/1 var(--sans);letter-spacing:.06em;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  transition:filter 120ms ease,transform 120ms ease;
}
.im-empty-act.is-ghost{
  background:transparent;color:var(--im-ivory);
  border:1px solid var(--im-outline);clip-path:none;
}
.im-empty-act:hover{filter:brightness(1.08);transform:translateY(-1px)}

.im-wizard-wrap{
  width:100%;max-width:820px;margin:6px auto 16px;
  display:flex;flex-direction:column;gap:8px;
}
.im-wizard-bar{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:4px 2px;font:600 12.5px/1.3 var(--sans);color:var(--im-muted);
}
.im-wizard-bar b{color:var(--im-ivory);font-family:var(--display);letter-spacing:.08em;font-size:13px}
.im-wizard-host{width:100%;min-height:120px}

.im-jump-bottom{
  position:absolute;right:14px;bottom:10px;z-index:4;
  border:1px solid var(--im-cyan);background:var(--im-charcoal);color:var(--im-ivory);
  padding:5px 12px;font:700 11.5px var(--sans);cursor:pointer;display:none;
}
.im-jump-bottom.is-on{display:inline-flex}

/* ===== 中栏原位共享五页容器（启用容器查询，适配窄中栏不挤压拆字） ===== */
.im-page-host{
  position:relative;z-index:1;flex:1;min-height:0;
  container-type:inline-size;container-name:im-stage-pages;
  overflow-y:auto;overflow-x:hidden;padding:10px 8px 28px;
  scrollbar-width:thin;scrollbar-color:rgba(214,40,90,.6) transparent;
}
.im-page-host::-webkit-scrollbar{width:4px}
.im-page-host::-webkit-scrollbar-thumb{background:rgba(214,40,90,.6)}
.im-page-host.is-hide,.im-stream-wrap.is-hide,.im-composer.is-hide{display:none}
/* 顶栏已显示日期时间，中栏档案卡去掉重复时间戳避免裁切 */
.im-page-host .dmk-pl-id .dmk-rh small{display:none}
/* 窄中栏下玩家页改舒展两栏、料理页单栏/宽格，杜绝竖拆字与挤压换行 */
@container im-stage-pages (max-width:860px){
  .im-page-host .dmk-pl{
    grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);
    grid-template-rows:auto auto auto;
    grid-template-areas:"id stats" "ail stats" "right right";
    gap:16px 20px;
  }
  .im-page-host .dmk-pl-right{
    display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 20px;
  }
  .im-page-host .dmk-pl-right>.dmk-zone:last-child{grid-column:1/-1}
  .im-page-host .dmk-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .im-page-host .dmk-cell{flex-direction:column;align-items:center;gap:1px;padding:7px 4px}
  .im-page-host .dmk-dish-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}
@container im-stage-pages (max-width:680px){
  .im-page-host .dmk-ck-top{grid-template-columns:1fr;gap:18px}
  .im-page-host .dmk-bag-grid,.im-page-host .dmk-wd-top,.im-page-host .dmk-wd-info{grid-template-columns:1fr;gap:16px}
}
@container im-stage-pages (max-width:560px){
  .im-page-host .dmk-pl{grid-template-columns:1fr;grid-template-areas:"id" "stats" "ail" "right"}
  .im-page-host .dmk-pl-right{grid-template-columns:1fr}
  .im-page-host .dmk-rel-grid{grid-template-columns:1fr}
}

/* ===== 底部斜切集成输入条（左右飞白印章配对：重写 + 发送） ===== */
.im-composer{
  position:relative;z-index:3;flex:0 0 auto;
  display:flex;align-items:center;gap:8px;
  padding:8px 14px;
  background:var(--im-surface-comp);
  box-shadow:var(--im-card-shadow),inset 0 0 0 1px var(--im-outline-var);
  clip-path:polygon(10px 1px,100% 0%,calc(100% - 10px) 99%,0% 100%);
}
.im-composer::before{
  content:"";position:absolute;left:0;right:0;top:-1px;height:5px;pointer-events:none;
  background:var(--im-edge-top) center/100% 100% no-repeat;opacity:.6;
}
.im-comp-tools{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.im-comp-right{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.im-comp-ico{
  width:32px;height:32px;flex:0 0 32px;padding:0;cursor:pointer;
  border:1px solid var(--im-outline);border-radius:2px;background:transparent;color:var(--im-ivory-2);
  display:inline-flex;align-items:center;justify-content:center;
  transition:color 120ms ease,border-color 120ms ease,background 120ms ease,transform 120ms ease;
}
.im-comp-ico svg{width:16px;height:16px;display:block;flex:0 0 16px}
.im-comp-ico:hover{color:var(--im-ivory);border-color:var(--im-gold);background:var(--im-nav-hover-bg);transform:translateY(-1px)}
.im-regen-btn{
  display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;border:0;cursor:pointer;
  padding:7px 12px;transform:rotate(-1.2deg);
  background:var(--im-brush-regen) center/100% 100% no-repeat;
  color:var(--im-regen-ink);font:800 13px/1 var(--serif);letter-spacing:.08em;white-space:nowrap;
  transition:transform 120ms ease,filter 120ms ease;
}
.im-regen-btn svg{width:13px;height:13px;display:block}
.im-regen-btn:hover{transform:translateY(-1px) rotate(0deg);filter:brightness(1.06)}
.im-input{
  flex:1;min-width:0;min-height:36px;max-height:96px;resize:none;
  padding:8px 6px;border:0;background:transparent;color:var(--im-ivory);
  font:400 14.5px/1.4 var(--sans);outline:none;
}
.im-input::placeholder{color:var(--im-muted)}
.im-send{
  flex:0 0 auto;border:0;cursor:pointer;
  padding:8px 18px;color:#fff7f5;
  background:var(--im-brush-send) center/100% 100% no-repeat;
  font:800 13.5px/1 var(--sans);letter-spacing:.1em;
  transition:transform 120ms ease,filter 120ms ease;
}
.im-send:hover{transform:translateY(-1px);filter:brightness(1.1)}

/* ===== 右栏：柔边羽化向内收敛的状态翼（消除日间硬边切角） ===== */
.im-rail{
  position:relative;z-index:10;
  display:flex;flex-direction:column;gap:14px;
  padding:20px 22px 20px 24px;
  background:linear-gradient(270deg,var(--im-wing-edge) 0%,var(--im-wing-mid) 60%,transparent 100%);
  border-left:0;
  box-shadow:none;
  transform-origin:right center;
  transform:rotateY(-8.5deg);
  backface-visibility:hidden;
  will-change:transform;
  overflow-y:auto;overflow-x:hidden;
  scrollbar-width:thin;scrollbar-color:var(--im-outline) transparent;
}
.im-rail::before{display:none}
.im-rail::-webkit-scrollbar{width:3px}
.im-rail::-webkit-scrollbar-thumb{background:var(--im-outline)}
.im-rail-hd-m{display:none;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--im-outline-var)}
.im-rail-hd-m b{font:800 14px var(--serif);letter-spacing:.12em;color:var(--im-ivory)}
.im-m-utils{display:none;gap:8px;padding-bottom:8px;border-bottom:1px dashed var(--im-outline-var)}
.im-m-utils button{
  flex:1;min-height:34px;border:1px solid var(--im-outline);background:rgba(255,255,255,.04);
  color:var(--im-ivory);font:600 12px var(--sans);cursor:pointer;
}

.im-vitals-hd{
  position:relative;display:flex;align-items:center;justify-content:space-between;
  padding:0 0 7px 0;
  font:800 italic 11.5px/1 var(--display);letter-spacing:.18em;color:var(--im-ivory-2);
}
.im-vitals-hd::after{
  content:"";position:absolute;left:0;right:8px;bottom:0;height:1.5px;
  background:linear-gradient(90deg,var(--im-crimson) 0%,var(--im-outline) 58%,transparent 100%);
  transform:rotate(-0.6deg);
}
.im-vitals-hd i{width:6px;height:6px;background:var(--im-gold);transform:rotate(45deg);display:inline-block}

/* 2×2 高反差斜体衬线大数字 + 微倾毛边色条 */
.im-vgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;padding-top:6px}
.im-vg{display:flex;flex-direction:column;gap:4px}
.im-vg:nth-child(even){transform:translateY(3px)}
.im-vg-top{display:flex;align-items:baseline;justify-content:space-between;gap:4px}
.im-vg-lb{
  font:800 italic 11px/1 var(--display);color:var(--im-muted);letter-spacing:.1em;
  transform:skewX(-6deg);
}
.im-vg.sat .im-vg-lb,.im-vg.low .im-vg-lb{color:var(--im-orange-text)}
.im-vg.mor .im-vg-lb{color:var(--im-gold)}
.im-vg-n{
  display:inline-flex;align-items:baseline;gap:1px;
  color:var(--im-ivory);font-variant-numeric:tabular-nums;white-space:nowrap;
  transform:skewX(-6deg);
}
.im-vg-n b{font:900 italic 25px/.92 var(--display);letter-spacing:-.02em}
.im-vg-n small{font:700 12px/1 var(--display);color:var(--im-ivory-2);opacity:.84;transform:translateY(1px)}
.im-vg.hp .im-vg-n{color:var(--im-crimson)}
.im-vg.mp .im-vg-n{color:var(--im-cyan)}
.im-vg.sat .im-vg-n,.im-vg.low .im-vg-n{color:var(--im-orange-text)}
.im-vg.mor .im-vg-n{color:var(--im-gold)}
.im-vg-tr{
  height:10px;background:var(--im-track-bg);border:0;
  transform:rotate(-1.5deg);
  clip-path:polygon(5px 1px,38% 0%,99.5% 1.5px,calc(100% - 5px) 99%,62% 100%,1px 92%);
  overflow:hidden;
}
.im-vg-tr i{display:block;height:100%}
.im-vg.hp .im-vg-tr i{background:var(--im-crimson)}
.im-vg.mp .im-vg-tr i{background:var(--im-cyan)}
.im-vg.sat .im-vg-tr i,.im-vg.low .im-vg-tr i{background:var(--im-orange)}
.im-vg.mor .im-vg-tr i{background:var(--im-gold)}

/* 异常撕边票签 + 金钱营地同行 */
.im-sub-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;padding-top:6px}
.im-ail-wrap{display:flex;flex-wrap:wrap;gap:5px}
.im-pill{
  padding:3px 9px;border:1px solid var(--im-orange);background:var(--im-charcoal);
  color:var(--im-orange-text);font:600 11px/1.1 var(--sans);transform:rotate(-1deg);
  clip-path:polygon(3px 1px,100% 0%,calc(100% - 3px) 100%,0% calc(100% - 1px));
}
.im-pill[data-lv="3"]{border-color:var(--im-crimson);color:var(--im-check-fail-ink)}
.im-pill[data-lv="0"]{border-color:var(--im-cyan);color:var(--im-cyan)}
.im-gold-camp{font:700 italic 11.5px/1.2 var(--display);color:var(--im-gold);font-variant-numeric:tabular-nums;letter-spacing:.02em}

/* 倾斜星盘分隔线 */
.im-tilt-sep{width:100%;height:12px;flex:0 0 12px}
.im-tilt-sep svg{width:100%;height:100%;display:block}

/* 此刻在场：无头像、无焦点特权；手写速记式微错落节奏 */
.im-party-sec{display:flex;flex-direction:column;gap:10px;flex:1 1 auto;min-height:120px}
.im-party-hd{
  position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding-bottom:6px;
}
.im-party-hd::after{
  content:"";position:absolute;left:0;right:16px;bottom:0;height:1px;
  background:linear-gradient(90deg,var(--im-cyan) 0%,var(--im-outline-var) 65%,transparent 100%);
  transform:rotate(0.4deg);
}
.im-party-hd b{
  display:inline-flex;align-items:center;gap:6px;
  font:800 italic 12px/1 var(--display);letter-spacing:.12em;color:var(--im-ivory);
}
.im-party-hd b::before{content:"";width:5px;height:5px;background:var(--im-cyan);transform:rotate(45deg);display:inline-block}
.im-party-link{border:0;background:transparent;padding:0;color:var(--im-cyan);font:700 italic 11.5px/1 var(--display);cursor:pointer;white-space:nowrap}
.im-party-link:hover{color:var(--im-ivory)}
.im-party-list{
  flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 6px 14px 2px;
  display:flex;flex-direction:column;gap:11px;
  -webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 18px),transparent 100%);
  mask-image:linear-gradient(to bottom,#000 calc(100% - 18px),transparent 100%);
  scrollbar-width:thin;scrollbar-color:var(--im-outline) transparent;
}
.im-party-list::-webkit-scrollbar{width:3px}
.im-party-list::-webkit-scrollbar-thumb{background:var(--im-outline)}
.im-p-row{
  padding:2px 0 2px 10px;border-left:1.5px solid var(--im-outline-var);
  display:flex;flex-direction:column;gap:3px;
  transform:rotate(-0.4deg);
}
.im-p-row:nth-child(even){margin-left:5px;transform:rotate(0.45deg)}
.im-p-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}
.im-p-name{font:900 15px/1.18 var(--display);color:var(--im-ivory);letter-spacing:.04em;white-space:nowrap}
.im-p-state{display:inline-flex;align-items:center;gap:4px;font:400 italic 11.5px/1.3 var(--sans);color:var(--im-state-ink);word-break:break-word}
.im-p-state::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--im-cyan);opacity:.72;flex:0 0 5px}
.im-p-thought{font:400 12px/1.48 var(--sans);color:var(--im-thought-ink);word-break:break-word}
.im-quiet{font:500 12px/1.4 var(--sans);color:var(--im-muted)}

/* 委托与传闻：斜切铅字标头折叠 */
.im-acc-sec{display:flex;flex-direction:column;gap:6px}
.im-acc-btn{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;
  border:0;border-bottom:1px solid var(--im-outline-var);background:transparent;
  padding:5px 0 7px;cursor:pointer;font:800 italic 12.5px/1.1 var(--display);letter-spacing:.1em;
}
.im-acc-btn.is-gold{color:var(--im-gold)}
.im-acc-btn.is-cyan{color:var(--im-cyan)}
.im-acc-btn .arr{width:12px;height:12px;display:inline-flex;transition:transform 140ms ease}
.im-acc-btn[aria-expanded="true"] .arr{transform:rotate(180deg)}
.im-acc-body{display:flex;flex-direction:column;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--im-outline-var)}
.im-acc-body.is-hide{display:none}
.im-acc-line{font:400 12.5px/1.55 var(--sans);color:var(--im-ivory);word-break:break-word}
.im-acc-line.is-muted{color:var(--im-ivory-2)}

/* GM 批注便签 */
.im-gm-note{
  position:relative;padding:9px 12px 9px 13px;
  background:var(--im-gm-bg);
  border-left:3px solid var(--im-crimson);
  transform:rotate(-0.65deg);
  clip-path:polygon(0 1px,99% 0,100% 88%,calc(100% - 8px) 100%,0 98.5%);
  box-shadow:var(--im-card-shadow);
  font:500 italic 12px/1.58 var(--display);color:var(--im-ivory-2);word-break:break-word;
}

/* ===== 手机底栏（<900px · 7 键含「更多」上弹菜单） ===== */
.im-bnav{
  display:none;position:relative;z-index:22;flex:0 0 auto;
  grid-template-columns:repeat(7,minmax(0,1fr));
  background:var(--im-spine-bg);border-top:1px solid var(--im-outline-var);
  padding:4px 2px max(4px,env(safe-area-inset-bottom,0px));
}
.im-bnav button{
  border:0;background:transparent;color:var(--im-muted);
  min-height:44px;padding:6px 1px;cursor:pointer;white-space:nowrap;
  font:700 12px/1 var(--serif);letter-spacing:0;
}
.im-bnav button[aria-current="page"]{
  color:var(--im-active-nav-ink);font-weight:900;
  background:var(--im-brush-crimson) center/92% 76% no-repeat;
}
.im-bnav button.is-more[aria-expanded="true"]{color:var(--im-crimson)}
.im-more-scrim{display:none;position:fixed;inset:0;z-index:24;background:rgba(6,10,14,.38)}
.im-more-sheet{
  display:none;position:fixed;right:8px;bottom:calc(56px + env(safe-area-inset-bottom,0px));z-index:26;
  width:min(210px,calc(100vw - 16px));padding:6px;
  background:var(--im-surface-pop);border:1px solid var(--im-outline);border-top:3px solid var(--im-crimson);
  box-shadow:0 16px 36px rgba(0,0,0,.42);
  flex-direction:column;gap:2px;
}
.im-more-sheet button{
  width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;border:0;
  background:transparent;color:var(--im-ivory);font:600 13.5px/1.1 var(--sans);
  text-align:left;cursor:pointer;
}
.im-more-sheet button svg{width:16px;height:16px;display:block;flex:0 0 16px;color:var(--im-ivory-2)}
.im-more-sheet button:hover{background:var(--im-paper-echo)}
#${根ID}[data-more="1"] .im-more-scrim{display:block}
#${根ID}[data-more="1"] .im-more-sheet{display:flex}

/* ===== 设置弹窗 ===== */
.im-set-scrim{
  position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;
  overflow-y:auto;-webkit-overflow-scrolling:touch;
  padding:max(18px,env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px))
          max(18px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px));
  background:rgba(6,10,14,.76);
}
.im-set-card{
  position:relative;margin:auto;width:min(440px,100%);max-height:100%;overflow:auto;
  background:var(--im-surface-pop);color:var(--im-ivory);
  border:1px solid var(--im-outline);border-top:3px solid var(--im-crimson);
  box-shadow:0 24px 60px rgba(0,0,0,.62);
}
.im-set-hd{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:var(--im-charcoal);border-bottom:1px solid var(--im-outline-var)}
.im-set-hd b{font:800 14.5px var(--serif);letter-spacing:.12em}
.im-set-x{width:34px;height:34px;border:1px solid var(--im-outline);background:transparent;color:var(--im-ivory);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.im-set-x svg{width:15px;height:15px;display:block}
.im-set-bd{padding:14px 16px 18px;display:flex;flex-direction:column;gap:14px}
.im-set-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--im-outline-var)}
.im-set-row:last-child{border-bottom:0;padding-bottom:0}
.im-set-row .k{font:700 12.5px var(--serif);color:var(--im-ivory-2)}
.im-set-ava-box{display:flex;flex-direction:column;gap:8px;padding-bottom:12px;border-bottom:1px solid var(--im-outline-var)}
.im-set-ava-top{display:flex;align-items:center;gap:12px}
.im-set-ava-prev{width:48px;height:48px;flex:0 0 48px;border:1.5px solid var(--im-cyan);background:var(--im-charcoal);color:var(--im-cyan);display:flex;align-items:center;justify-content:center;font:800 18px var(--serif);overflow:hidden}
.im-set-ava-prev img{width:100%;height:100%;object-fit:cover;display:block}
.im-set-url{width:100%;min-height:38px;padding:6px 10px;border:1px solid var(--im-outline);background:var(--im-charcoal);color:var(--im-ivory);font:13px var(--mono)}
.im-set-acts{display:flex;gap:8px;justify-content:flex-end}
.im-set-btn{min-height:34px;padding:0 14px;border:1px solid var(--im-outline);background:transparent;color:var(--im-ivory);font:700 12.5px var(--sans);cursor:pointer}
.im-set-btn.is-pri{background:var(--im-crimson);border-color:var(--im-crimson);color:#fff}
.im-set-segs{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.im-set-seg{min-width:44px;min-height:32px;padding:0 10px;border:1px solid var(--im-outline);background:transparent;color:var(--im-ivory);font:700 12.5px var(--mono);cursor:pointer}
.im-set-seg[aria-pressed="true"]{background:var(--im-crimson);border-color:var(--im-crimson);color:#fff}
.im-switch{width:50px;height:28px;border-radius:14px;border:1px solid var(--im-outline);background:var(--im-track-bg);position:relative;cursor:pointer;padding:0}
.im-switch::after{content:"";position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:var(--im-ivory-2);transition:left 120ms ease}
.im-switch[aria-pressed="true"]{background:var(--im-ok);border-color:var(--im-ok)}
.im-switch[aria-pressed="true"]::after{left:24px;background:#fff}

/* ===== 手机端（<900px）：极简顶栏 + 横幅内嵌速览条 + 单行输入 + 底栏 7 键 ===== */
@media(max-width:899px){
  #${根ID}{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;perspective:none}
  .im-spine,.im-rail{display:none}
  .im-stage::before,.im-stage::after{display:none}
  .im-stage{padding:max(8px,env(safe-area-inset-top,0px)) 12px 8px;gap:8px}
  .im-head{gap:8px;padding-bottom:6px}
  .im-loc-group{flex-direction:column;align-items:flex-start;gap:2px}
  .im-loc-stack{gap:1px;max-width:100%}
  .im-loc-eyebrow{font-size:9.5px;letter-spacing:.08em}
  .im-loc-text{font-size:15px;line-height:1.18;transform:none;background:none;padding:0;margin:0}
  .im-clock{border-left:0;padding-left:0;transform:none;gap:6px}
  .im-cal-big{font-size:13.5px}
  .im-cal-sub{flex-direction:row;gap:5px;transform:none;font-size:10px}
  .im-cal-sub b{font-size:10.5px}
  .im-theme-head,.im-mode-sw{display:none}
  .im-m-exit{display:inline-flex}

  /* 手机端保留极简速览细条，紧贴顶栏下方 */
  .im-m-vitals{
    position:relative;z-index:2;flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:6px;
    padding:5px 10px;background:var(--im-surface-dlg);border:1px solid var(--im-outline-var);
    font:600 11px/1 var(--mono);color:var(--im-ivory);
  }
  .im-mv-nums{
    display:inline-flex;align-items:center;gap:7px;flex:1;min-width:0;
    border:0;background:transparent;padding:0;color:inherit;font:inherit;cursor:pointer;
    overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  }
  .im-mv-chip{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}
  .im-mv-chip i{width:5px;height:5px;border-radius:50%;display:inline-block;flex:0 0 5px}
  .im-mv-chip.hp i{background:var(--im-crimson)}
  .im-mv-chip.mp i{background:var(--im-cyan)}
  .im-mv-chip.sat i{background:var(--im-orange)}
  .im-mv-chip.mor i{background:var(--im-gold)}
  .im-mv-chip.is-low{color:var(--im-orange-text);font-weight:800}
  .im-mv-ail{
    padding:1px 4px;background:var(--im-orange);color:#fff8f2;font:700 10px/1.1 var(--sans);
    white-space:nowrap;flex:0 0 auto;
  }
  .im-mv-party{
    border:0;background:transparent;padding:0;color:var(--im-cyan);
    font:700 11px/1 var(--sans);cursor:pointer;white-space:nowrap;flex:0 0 auto;
  }

  .im-ava{width:64px;height:70px;flex:0 0 64px;font-size:22px}
  .im-cu-ava{width:78px;height:90px;flex:0 0 78px}
  .im-cu-line{font-size:18px}
  .im-codex-pic{height:230px}
  .im-bubble-npc{padding:14px 20px 12px 24px}
  .im-bubble-npc p{font-size:16px}
  .im-bubble-user{max-width:82%;padding:10px 16px}
  .im-bubble-user p{font-size:15.5px}

  /* 手机端输入条：单行起手、多行自增高度且可滚动（避免扎营/投掷追加换行被裁切） */
  .im-composer{padding:6px 6px;gap:5px;clip-path:none}
  .im-comp-right{gap:4px}
  .im-comp-ico{width:30px;height:30px;flex:0 0 30px;padding:0}
  .im-comp-ico svg{width:16px;height:16px;flex:0 0 16px}
  .im-regen-btn{padding:6px 8px;font-size:11.5px;gap:3px}
  .im-regen-btn svg{width:12px;height:12px}
  .im-input{
    height:auto;min-height:34px;max-height:84px;padding:6px 4px;
    font-size:13.5px;line-height:20px;overflow-y:auto;white-space:pre-wrap;resize:none;
  }
  .im-send{padding:7px 10px;font-size:12px;letter-spacing:.06em}
  .im-bnav{display:grid}
}
`;

let 单例 = null;

function 宿主() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域 */ }
  return window;
}

function 挂载字体(doc) {
  try {
    if (doc.getElementById(字体样式ID)) return;
    const hosts = [
      'https://testingcf.jsdelivr.net/npm/',
      'https://gcore.jsdelivr.net/npm/',
      'https://cdn.jsdelivr.net/npm/',
      'https://fastly.jsdelivr.net/npm/',
    ];
    const pkg = '@fontsource/crimson-pro@5.2.5/700.css';
    let idx = 0;
    const link = doc.createElement('link');
    link.id = 字体样式ID;
    link.rel = 'stylesheet';
    link.href = hosts[0] + pkg;
    link.addEventListener('error', function () {
      idx += 1;
      if (idx < hosts.length) link.href = hosts[idx] + pkg;
      else if (link.parentNode) link.parentNode.removeChild(link);
    });
    (doc.head || doc.documentElement).appendChild(link);
  } catch (e) { /* 离线自动回退系统衬线 */ }
}

function 读当前角色键(win) {
  try {
    const st = (win.SillyTavern && typeof win.SillyTavern.getContext === 'function')
      ? win.SillyTavern
      : ((typeof window !== 'undefined' && window.SillyTavern && typeof window.SillyTavern.getContext === 'function') ? window.SillyTavern : null);
    if (!st) return undefined;
    const ctx = st.getContext();
    if (!ctx) return undefined;
    if (ctx.groupId) return 'g:' + String(ctx.groupId);
    if (ctx.characterId !== undefined && ctx.characterId !== null && ctx.characterId !== '') {
      const ch = ctx.characters && ctx.characters[ctx.characterId];
      return 'c:' + String((ch && ch.avatar) || ctx.characterId);
    }
    return '';
  } catch (e) {
    return undefined;
  }
}

function 校验头像URL(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^\/(?!\/)/.test(s)) return s;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(s)) return s;
  return '';
}

function 计算哈希(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

function 统计元素(el, sel) {
  try { return el && el.querySelectorAll ? el.querySelectorAll(sel).length : 0; } catch (e) { return 0; }
}

function 计算楼层指纹(mesEl, 玩家头像) {
  const mesid = (mesEl && mesEl.getAttribute && mesEl.getAttribute('mesid')) || '';
  const isUser = (mesEl && mesEl.getAttribute && mesEl.getAttribute('is_user')) || '';
  const txt = String((mesEl && mesEl.textContent) || '');
  const cgN = 统计元素(mesEl, 'figure[data-id]');
  const qN = 统计元素(mesEl, '.mz-qw, .custom-mz-qw');
  const dN = 统计元素(mesEl, '.mz-d, .custom-mz-d');
  const sig = mesid + '|' + isUser + '|' + (玩家头像 || '') + '|' + cgN + ',' + qN + ',' + dN + '|' + txt;
  return txt.length + ':' + 计算哈希(sig);
}

function 读玩家头像(win) {
  try { return 校验头像URL(win.localStorage.getItem(玩家头像键)); } catch (e) { return ''; }
}

function 存玩家头像(win, url) {
  const clean = 校验头像URL(url);
  try {
    if (clean) win.localStorage.setItem(玩家头像键, clean);
    else win.localStorage.removeItem(玩家头像键);
  } catch (e) { /* 忽略 */ }
  return clean;
}

function 读记忆页(win) {
  try {
    const v = win.localStorage.getItem(沉浸页键) || '';
    return 全部页签.includes(v) ? v : '剧情';
  } catch (e) { return '剧情'; }
}

function 存记忆页(win, p) {
  try { win.localStorage.setItem(沉浸页键, p); } catch (e) { /* 忽略 */ }
}

function 读每页楼数(win) {
  try {
    const n = Number(win.localStorage.getItem(楼数键));
    return 楼数档位.includes(n) ? n : 默认每页楼数;
  } catch (e) { return 默认每页楼数; }
}

function 存每页楼数(win, n) {
  const v = 楼数档位.includes(Number(n)) ? Number(n) : 默认每页楼数;
  try { win.localStorage.setItem(楼数键, String(v)); } catch (e) { /* 忽略 */ }
  return v;
}

function 三级地点文本(世界) {
  const 位 = (世界 && 世界.位置) || {};
  const parts = [位.大区域, 位.小区域, 位.小地点].filter(Boolean);
  return parts.length ? parts : ['位置未定'];
}

function 深度徽章字(深度) {
  if (深度 === '黄金之乡') return '黄金之乡';
  if (深度 === '无' || 深度 === undefined || 深度 === null || 深度 === '') return '地面';
  return 'B' + String(深度);
}

function 提取背景信息(世界) {
  if (!世界) return { key: '', url: '', tone: 'dark' };
  const key = 世界.深度 === '黄金之乡' ? '黄金之乡' : (世界.深度 && 世界.深度 !== '无' ? 'B' + 世界.深度 : (世界.位置 && 世界.位置.大区域) || '');
  return {
    key,
    url: 场景背景映射[key] || '',
    tone: 场景亮度映射[key] || 'dark',
  };
}

const 对白正则 = /^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/;

const 跳过类名列表 = [
  'mz-sb',
  'mz-var',
  'TH-render',
  'TH-collapse-code-block-button',
  'TH-code-block',
  'code-block-wrapper',
  'code-block-header',
  'code-copy',
  'mes_code',
  'mes_iframe',
];

const 跳过子选择器 = [
  'figure[data-id]', '.mz-cgw', '.custom-mz-cgw', '.mz-qw', '.custom-mz-qw', '.mz-d', '.custom-mz-d',
  'pre', 'iframe', 'style', 'script', 'textarea', 'noscript',
].concat(跳过类名列表.flatMap((c) => ['.' + c, '.custom-' + c])).join(', ');

let 角色名单缓存键 = '';
let 角色名单缓存值 = [];

function 收集已知角色名(人物表, 在场表) {
  const 键 = (人物表 ? Object.keys(人物表).join('\x01') : '') + '\x02' + (在场表 ? Object.keys(在场表).join('\x01') : '');
  if (角色名单缓存值.length && 键 === 角色名单缓存键) return 角色名单缓存值;
  const 集合 = new Set();
  Object.keys(角色slug || {}).forEach((k) => { if (k) 集合.add(k); });
  if (人物表) Object.keys(人物表).forEach((k) => { if (k) 集合.add(k); });
  if (在场表) Object.keys(在场表).forEach((k) => { if (k) 集合.add(k); });
  角色名单缓存键 = 键;
  角色名单缓存值 = Array.from(集合).sort((a, b) => b.length - a.length);
  return 角色名单缓存值;
}

function 查最早角色名(片段, 名单, 最大偏移) {
  let 命中 = '';
  let 最早 = Infinity;
  let 最长 = 0;
  for (let i = 0; i < 名单.length; i++) {
    const 名 = 名单[i];
    const idx = 片段.indexOf(名);
    if (idx < 0 || idx > 最大偏移) continue;
    if (idx < 最早 || (idx === 最早 && 名.length > 最长)) {
      最早 = idx;
      最长 = 名.length;
      命中 = 名;
    }
  }
  return 命中;
}

function 解析对白行(line, 人物表, 在场表, 预设名单) {
  const t = String(line || '').trim();
  if (!t) return null;
  const m1 = t.match(对白正则);
  if (m1 && 是已知角色(m1[1], 人物表, 在场表)) {
    return { speaker: m1[1], content: m1[2], mixed: false };
  }
  const 名单 = 预设名单 || 收集已知角色名(人物表, 在场表);
  if (!名单.length) return null;

  const openRe = /[「『“"]/;
  const closeRe = /[」』”"]/;
  const openMatch = t.match(openRe);
  if (!openMatch) return null;
  const openIdx = openMatch.index;

  /* 规则 2：段首角色名 + 动作 + 冒号 + 引号对白（例：玛露希尔深吸一口气……喊了一句：“莱欧斯！”） */
  if (openIdx > 0) {
    const prefix = t.slice(0, openIdx).replace(/\s+$/, '');
    if (/[：:]$/.test(prefix) && closeRe.test(t.slice(openIdx + 1))) {
      for (let i = 0; i < 名单.length; i++) {
        const 名 = 名单[i];
        if (prefix.startsWith(名)) {
          return { speaker: 名, content: t, mixed: true };
        }
      }
    }
    return null;
  }

  /* 规则 3：引号起头 + 句中/句尾归属（例：“他没买干粮。”齐尔查克……，“别理他。”） */
  const rest = t.slice(1);
  const closeMatch = rest.match(closeRe);
  if (!closeMatch) return null;
  const tail = rest.slice(closeMatch.index + 1);
  if (!tail.trim()) return null;
  const nextOpen = tail.search(openRe);
  const gap = (nextOpen >= 0 ? tail.slice(0, nextOpen) : tail).trim();
  if (!gap) return null;
  const hit = 查最早角色名(gap, 名单, 18);
  if (!hit) return null;
  return { speaker: hit, content: t, mixed: true };
}

function 是代码提示文本(txt) {
  const s = String(txt || '').trim();
  if (!s) return false;
  if (/^变量结算\s*·\s*(?:完成|进行中)$/.test(s)) return true;
  if (/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(s) && s.length < 80) return true;
  if (/^<div\s+class=["']mz-sb["']/i.test(s)) return true;
  if (/^function\s+扫\s*\(\)/.test(s)) return true;
  return false;
}

function 节点匹配类(el, name) {
  if (!el || !el.classList) return false;
  return el.classList.contains(name) || el.classList.contains('custom-' + name);
}

function 是前端代码块节点(node, tag) {
  if (tag === 'STYLE' || tag === 'SCRIPT' || tag === 'PRE' || tag === 'IFRAME' || tag === 'TEXTAREA' || tag === 'NOSCRIPT') {
    return true;
  }
  for (let i = 0; i < 跳过类名列表.length; i++) {
    if (节点匹配类(node, 跳过类名列表[i])) return true;
  }
  if (tag === 'CODE') {
    const c = String(node.textContent || '');
    if (/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(c)) return true;
  }
  if (是代码提示文本(node.textContent)) return true;
  return false;
}

function 是已知角色(名, 人物表, 在场表) {
  const n = String(名 || '').trim();
  if (!n) return false;
  if (角色slug[n]) return true;
  if (人物表 && 人物表[n]) return true;
  if (在场表 && 在场表[n]) return true;
  return false;
}

function 元素生成(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function 静态图标(doc, 名) {
  const span = 元素生成(doc, 'span');
  span.style.display = 'inline-flex';
  span.innerHTML = 图标SVG[名] || '';
  return span.firstChild || span;
}

function 清空节点(n) {
  while (n.firstChild) n.removeChild(n.firstChild);
}

function 挂载隐藏球样式(doc) {
  if (doc.getElementById(隐藏球样式ID)) return;
  const st = doc.createElement('style');
  st.id = 隐藏球样式ID;
  st.textContent = 隐藏球规则;
  (doc.head || doc.documentElement || doc.body).appendChild(st);
}

function 切到原生模式() {
  const win = 宿主();
  try { win.localStorage.setItem(模式键, 'native'); } catch (e) { /* 忽略 */ }
  if (win.__DMK_IMMERSION__) win.__DMK_IMMERSION__.隐藏();
  try { win.dispatchEvent(new (win.Event || Event)('mz-mode-change')); } catch (e) { /* 忽略 */ }
}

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
  const 头像缓存 = new Map();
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
  musicBtn.setAttribute('aria-label', '音乐（尚未接入）');
  musicBtn.appendChild(静态图标(doc, '音乐'));
  musicBtn.appendChild(元素('span', null, '音乐'));
  musicBtn.addEventListener('click', function () {
    交互.轻提示('音频尚未接入，左栏入口已预留。');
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
  moreMusBtn.appendChild(元素('span', null, '音乐（尚未接入）'));
  moreMusBtn.addEventListener('click', function () {
    设更多菜单(false);
    交互.轻提示('音频尚未接入，入口已预留。');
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

  let 设置骰池块 = null;
  function 关设置() {
    if (设置骰池块) { 设置骰池块.销毁(); 设置骰池块 = null; }
    if (设置层 && 设置层.parentNode) 设置层.parentNode.removeChild(设置层);
    设置层 = null;
  }

  function 打开设置() {
    设手机抽屉(false);
    if (设置层) { 关设置(); return; }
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

    const bd = 元素('div', 'im-set-bd');

    const avaBox = 元素('div', 'im-set-ava-box');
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
    bd.appendChild(avaBox);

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
    bd.appendChild(diceRow);

    设置骰池块 = 构建暗骰池预览块({ doc, 元素, 清空: 清空节点, 读池, 掷一轮, 订阅骰池, 骰子已开 });
    bd.appendChild(设置骰池块.node);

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
    bd.appendChild(pageSizeRow);

    const themeRow = 元素('div', 'im-set-row');
    themeRow.appendChild(元素('span', 'k', '日夜主题'));
    const themeToggle = 元素('button', 'im-set-btn', 状态.主题 === 'light' ? '切到夜间' : '切到日间');
    themeToggle.type = 'button';
    themeToggle.addEventListener('click', function () {
      应用主题(状态.主题 === 'light' ? 'dark' : 'light', true);
      themeToggle.textContent = 状态.主题 === 'light' ? '切到夜间' : '切到日间';
    });
    themeRow.appendChild(themeToggle);
    bd.appendChild(themeRow);

    const modeRow = 元素('div', 'im-set-row');
    modeRow.appendChild(元素('span', 'k', '界面模式'));
    const toNative = 元素('button', 'im-set-btn', '切回原生模式');
    toNative.type = 'button';
    toNative.addEventListener('click', function () { 关设置(); 切到原生模式(); });
    modeRow.appendChild(toNative);
    bd.appendChild(modeRow);

    card.appendChild(hd);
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
      if (bgImg.src !== bgInfo.url) bgImg.src = bgInfo.url;
      bgImg.style.display = 'block';
    } else {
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
  function 取头像缓存(name) {
    if (头像缓存.has(name)) return 头像缓存.get(name);
    const url = 头像地址(name) || '';
    头像缓存.set(name, url);
    return url;
  }

  function 创建头像框(name, cls, customUrl) {
    const d = 元素('div', cls);
    const url = customUrl !== undefined ? 校验头像URL(customUrl) : 取头像缓存(name);
    if (!url) { d.textContent = String(name || '？').slice(0, 1); return d; }
    const img = 元素('img');
    img.alt = String(name || '');
    img.loading = customUrl !== undefined ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (customUrl !== undefined) img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', function () { 清空节点(d); d.textContent = String(name || '？').slice(0, 1); });
    img.src = url;
    d.appendChild(img);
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
      let 回退过 = false;
      im.addEventListener('error', function () {
        if (!回退过 && thumb && im.src !== thumb) { 回退过 = true; im.src = thumb; return; }
        清空节点(pic);
        pic.appendChild(元素('div', 'im-codex-fallback', 'CG · ' + clean));
      });
      im.src = full || thumb;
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

  function 是向导首楼(mesEl) {
    if (!mesEl) return false;
    try {
      if (mesEl.querySelector && mesEl.querySelector('#mf-setup')) return true;
      const mesid = mesEl.getAttribute ? mesEl.getAttribute('mesid') : null;
      const isUser = mesEl.getAttribute ? mesEl.getAttribute('is_user') === 'true' : false;
      const text = String(mesEl.textContent || '');
      if (text.includes('【开局向导】')) return true;
      if ((mesid === '0' || mesid === 0) && !isUser) {
        if (text.includes('冒险者登记')) return true;
        /* 酒馆助手把 #0 渲染在 iframe 内，父文档查不到 #mf-setup 且 textContent 为空 */
        if (mesEl.querySelector && mesEl.querySelector('iframe, .TH-render')) return true;
        if (!读已发建档() && !text.trim()) return true;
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
    const 仅首楼 = allMes.length === 1 && (是向导首楼(allMes[0]) || String(allMes[0].getAttribute && allMes[0].getAttribute('mesid')) === '0' || !!win.__DMK_SETUP_LOADER__);
    const 已发建档 = 读已发建档();
    const 需要建档 = !已发建档 && (仅首楼 || allMes.length === 0 || !s || !s.就绪);
    if (需要建档 || 向导已结束) {
      const embedded = 挂载内嵌向导();
      if (embedded) return embedded;

      const card = 元素('div', 'im-empty-story');
      const 有首楼向导 = 仅首楼 || allMes.some(是向导首楼);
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
      card.appendChild(元素('p', null, 仅首楼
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
            const fp = 计算楼层指纹(mesEl, 状态.玩家头像);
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
            const fp = 计算楼层指纹(mesEl, 状态.玩家头像);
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
      const fp = 计算楼层指纹(mesEl, 状态.玩家头像);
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
    关设置();
    解绑聊天观察();
    if (doc.body.getAttribute('data-dmk-mode') === 'immersion') doc.body.removeAttribute('data-dmk-mode');
    恢复宿主滚动();
  }

  const 键盘处理 = function (e) {
    if (!状态.显示 || 已隐藏 || 已销毁 || e.key !== 'Escape') return;
    if (灯箱.已开()) { e.stopPropagation(); 灯箱.关灯箱(); return; }
    if (设置层) { e.stopPropagation(); 关设置(); return; }
    if (root.getAttribute('data-more') === '1') { e.stopPropagation(); 设更多菜单(false); }
  };
  doc.addEventListener('keydown', 键盘处理);

  const 取消订阅 = 交互.订阅刷新(function () { if (状态.显示 && !已隐藏 && !已销毁) 刷新全部(false); });

  let 挂载角色键 = 读当前角色键(win);
  function 设可见(可见) {
    if (已销毁) return;
    已隐藏 = !可见;
    if (!可见) {
      if (状态.页 === '剧情') 记录剧情滚动();
      取消滚底帧();
      root.setAttribute('data-hidden', '1');
      解绑聊天观察();
      灯箱.关灯箱();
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
      try { doc.removeEventListener('keydown', 键盘处理); } catch (e) {}
      try { 自身窗.removeEventListener('pagehide', 卸载处理); } catch (e) {}
      try { 自身窗.removeEventListener('unload', 卸载处理); } catch (e) {}
      清理内嵌向导();
      灯箱.关灯箱();
      关设置();
      销毁快掷弹窗(doc);
      if (doc.body.getAttribute('data-dmk-mode') === 'immersion') doc.body.removeAttribute('data-dmk-mode');
      恢复宿主滚动();
      头像缓存.clear();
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
