// ============================================================
// 迷宫饭 · 冒险面板外壳（v2：冷素白宣纸 / 深石青蓝洗底 · 斜切构图）
//
// 约束（sillytavern-embedded-ui）：
//   · 模型/用户内容一律 textContent，不用 innerHTML 拼动态值
//   · 单例、防重复挂载；销毁完整解绑监听与清理 DOM
//   · 双主题 data-theme 只挂在 #dmk-root 上，不污染宿主 :root
//   · 100vh + 100dvh 回退 + safe-area-inset
//   · 键盘可用：Esc 关闭、Focus 可见
//
// 数据全部来自 adapter.js 与 interaction.js（只读桥）。
// ============================================================

import { 格式化时刻, 格式化位置, 深度名 } from '../../adapter.js';
import { 样式Token } from '../_shared/tokens.js';
import * as 交互 from '../_shared/interaction.js';
import { 地图配置, 取图地址, 头像地址, 菜缩略图地址, 菜原图地址 } from '../../map-config.js';
import { 骰子已开, 设骰子开关, 挂载骰子 } from '../../dice.js';

const 根ID = 'dmk-root';
const 胶囊ID = 'dmk-capsule';
const 位置键 = 'dmk:shell:pos';
const 页面键 = 'dmk:shell:page';
const 主题键 = 'dmk:theme';

const 主页表 = ['玩家', '背包', '世界', '关系', '料理'];

const 里程碑表 = [
  ['M01', '首次独自解决一次遭遇'], ['M02', '首次做出绝品料理'],
  ['M03', '首次带全队活着回来'], ['M04', '首次识别魔物并记录'],
  ['M05', '首次复活他人'], ['M06', '死过一次并复活'],
  ['M07', '成为黄金之国国王'],
];

const 图标SVG = {
  锅: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',
  日: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',
  夜: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  齿轮: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  关: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

const 样式 = `
#${根ID}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${根ID} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${胶囊ID}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${胶囊ID}:active{cursor:grabbing}
#${胶囊ID}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${胶囊ID} svg{width:20px;height:20px;display:block;pointer-events:none}

/* ===== 整幅幕布（日间清透冷素白 / 夜间深石青蓝洗底） ===== */
.dmk-scrim{position:fixed;inset:0;pointer-events:none;
  background-color:var(--canvas);background-image:var(--grain),var(--veil);
  backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  opacity:0;visibility:hidden;transition:opacity 180ms ease,visibility 180ms}
.dmk-scrim::before{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(520px 360px at 96% 8%,var(--splash-a),transparent 65%),
             radial-gradient(480px 320px at 4% 94%,var(--splash-b),transparent 65%)}
.dmk-scrim.dmk-on{opacity:1;visibility:visible;pointer-events:auto}

/* 超大号水印底字 */
.dmk-wm{position:fixed;right:26px;bottom:-18px;pointer-events:none;user-select:none;
  font:700 clamp(78px,15vw,186px)/.9 var(--serif);letter-spacing:.12em;
  color:var(--wm-color);font-style:italic;transform:rotate(-2deg);
  opacity:0;transition:opacity 180ms ease}
.dmk-wm.dmk-on{opacity:1}

/* ===== 主舞台（固定视口高度防切页签顶栏上下跳；inset:0 + margin:auto 免 transform 半像素模糊） ===== */
.dmk-drawer{position:fixed;inset:0;margin:auto;
  width:min(1040px,calc(100vw - 148px));
  height:min(760px,calc(100vh - 56px));
  height:min(760px,calc(100dvh - 56px));
  display:flex;flex-direction:column;gap:12px;color:var(--ink);
  opacity:0;visibility:hidden;pointer-events:none;
  transition:opacity 160ms ease,visibility 160ms}
.dmk-drawer.dmk-on{opacity:1;visibility:visible;pointer-events:auto}

/* ===== 顶部无标题：浮空斜切缎带 + 日/夜/齿轮/关闭 ===== */
.dmk-top{display:flex;align-items:flex-end;gap:10px;border-bottom:1px solid var(--hairline-strong);
  padding-bottom:6px;flex:0 0 auto}
.dmk-tabs{display:flex;align-items:flex-end;gap:6px;flex:1;overflow-x:auto;
  -webkit-overflow-scrolling:touch;scrollbar-width:none}
.dmk-tabs::-webkit-scrollbar{display:none}
.dmk-tab{flex:0 0 auto;border:0;min-height:36px;padding:7px 22px 6px;cursor:pointer;white-space:nowrap;
  background:var(--tab-idle);color:var(--tab-idle-ink);
  font:600 15px/1.1 var(--serif);letter-spacing:.14em;
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  transition:background 120ms,color 120ms,transform 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-tab:hover{background:var(--teal);color:var(--teal-ink);transform:translateY(-1px)}
.dmk-tab[aria-selected="true"]{background:var(--crimson);color:var(--crimson-ink);
  padding:9px 26px 8px;font-size:16px;font-weight:700;transform:translateY(-1px) rotate(-1deg)}

.dmk-tools{display:flex;gap:6px;flex:0 0 auto;margin-left:auto}
.dmk-ico,.dmk-gear,.dmk-close{width:36px;height:36px;flex:0 0 auto;
  border:1px solid var(--hairline-strong);background:var(--slip);color:var(--ink);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;
  clip-path:polygon(16% 0,100% 0,100% 84%,84% 100%,0 100%,0 16%);
  transition:background 120ms,color 120ms,border-color 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-ico:hover,.dmk-gear:hover,.dmk-close:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
.dmk-ico svg,.dmk-gear svg,.dmk-close svg{width:16px;height:16px;display:block;pointer-events:none}

/* ===== GM 锐评（始终展开、不折叠） ===== */
.dmk-gm{display:flex;align-items:baseline;gap:12px;flex:0 0 auto;
  padding:5px 18px 5px 10px;align-self:flex-start;max-width:100%;
  background:var(--slip);border-left:4px solid var(--crimson);box-shadow:var(--panel-shadow);
  clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
.dmk-gm b{font:700 11.5px var(--serif);letter-spacing:.14em;color:var(--crimson);white-space:nowrap;
  padding:1px 6px;border:1px solid var(--crimson);transform:skewX(-8deg)}
.dmk-gm span{font:600 13.5px/1.55 var(--serif);color:var(--ink);word-break:break-word}

/* ===== 正文滚动画布（4px 细滚动条） ===== */
.dmk-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:6px 6px 14px;min-height:0;
  scrollbar-width:thin;scrollbar-color:var(--crimson) transparent}
.dmk-body::-webkit-scrollbar{width:4px;height:4px}
.dmk-body::-webkit-scrollbar-thumb{background:var(--crimson);border-radius:2px}
.dmk-body::-webkit-scrollbar-track{background:transparent}

/* ===== 手机小切页（桌面隐藏） ===== */
.dmk-mtabs{display:none;gap:6px;margin-bottom:12px;flex:0 0 auto}
.dmk-mtab{flex:1;min-height:36px;padding:6px 4px;border:1px solid var(--hairline-strong);
  background:var(--slip);color:var(--ink-2);font:700 13px var(--serif);cursor:pointer;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  -webkit-tap-highlight-color:transparent}
.dmk-mtab[aria-selected="true"]{background:var(--ribbon);color:var(--ribbon-ink);border-color:var(--ribbon)}

/* ===== 尖锐斜切标头 & 细线排印 ===== */
.dmk-rh{display:flex;align-items:center;justify-content:space-between;gap:10px;
  border-bottom:1px solid var(--hairline-strong);margin-bottom:10px}
.dmk-rh h3{margin:0;display:inline-flex;align-items:center;padding:4px 20px 4px 12px;
  background:var(--ribbon);color:var(--ribbon-ink);
  font:700 13.5px/1.2 var(--serif);letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
.dmk-rh h3.is-red{background:var(--crimson);color:var(--crimson-ink)}
.dmk-rh h3.is-teal{background:var(--teal);color:var(--teal-ink)}
.dmk-rh small{font:600 12px var(--serif);color:var(--ink-3);letter-spacing:.06em;white-space:nowrap}

.dmk-zone{padding:2px 0 6px}
.dmk-slip{background:var(--slip);background-image:var(--grain);padding:14px 18px;
  border:1px solid var(--slip-border);box-shadow:var(--panel-shadow);
  border-left:3px solid var(--hairline-strong)}

.dmk-row{display:flex;align-items:baseline;gap:10px;padding:7px 2px;
  border-bottom:1px solid var(--hairline);font-size:14.5px}
.dmk-row:last-child{border-bottom:0}
.dmk-row .k{flex:0 0 auto;min-width:56px;font:600 12px var(--serif);color:var(--ink-3)}
.dmk-row .v{flex:1;color:var(--ink);line-height:1.55;word-break:break-word}
.dmk-row .val{font:700 14.5px var(--serif);color:var(--crimson);font-variant-numeric:tabular-nums;white-space:nowrap}
.dmk-empty{padding:16px 6px;font-size:13.5px;color:var(--ink-3);line-height:1.7}

/* ===== 1. 玩家：非对称三栏 ===== */
.dmk-pl{display:grid;grid-template-columns:1fr 1.12fr 1fr;grid-template-rows:auto 1fr;
  grid-template-areas:"id stats right" "ail stats right";gap:14px 24px;align-items:start}
.dmk-pl-id{grid-area:id}
.dmk-pl-ail{grid-area:ail}
.dmk-pl-stats{grid-area:stats;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
.dmk-pl-right{grid-area:right;display:flex;flex-direction:column;gap:18px}
.dmk-stat-meta{display:flex;justify-content:space-between;align-items:baseline;gap:10px;
  padding:8px 10px;background:var(--tint);border-left:3px solid var(--crimson);
  font:600 12px var(--serif);color:var(--ink-2)}
.dmk-stat-meta b{color:var(--ink);font-size:14px;font-variant-numeric:tabular-nums}

.dmk-vt-list{display:flex;flex-direction:column;gap:9px;margin-top:12px;padding-top:12px;
  border-top:1px dashed var(--hairline-strong)}
.dmk-vt{display:grid;grid-template-columns:56px 1fr 56px;gap:8px;align-items:center}
.dmk-vt .lb{font:700 12.5px var(--serif);display:flex;align-items:center;gap:4px}
.dmk-vt .w{font-size:10px;padding:0 4px;background:var(--crimson);color:#fff;transform:skewX(-10deg)}
.dmk-vt .tr{height:9px;background:var(--tint);border:1px solid var(--hairline);
  transform:skewX(-18deg);overflow:hidden}
.dmk-vt .tr i{display:block;height:100%}
.dmk-vt.hp .tr i{background:var(--hp)}
.dmk-vt.mp .tr i{background:var(--mp)}
.dmk-vt.low .tr i{background:var(--crimson)}
.dmk-vt.ok .tr i{background:var(--ok)}
.dmk-vt .n{text-align:right;font:700 12.5px var(--serif);font-variant-numeric:tabular-nums;white-space:nowrap}

.dmk-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:0}
.dmk-chip{display:inline-flex;align-items:baseline;gap:5px;padding:4px 11px;transform:skewX(-8deg);
  background:var(--crimson);color:var(--crimson-ink);font-size:12px;font-weight:600}
.dmk-chip[data-lv="2"]{background:var(--warn);color:#fff8ed}
.dmk-chip[data-lv="1"]{background:#8d5f29;color:#fff8ed}
.dmk-chip[data-lv="0"]{background:var(--teal);color:var(--teal-ink)}
.dmk-chip>*{transform:skewX(8deg)}
.dmk-chip .cp,.dmk-chip .cr{font-weight:400;opacity:.92;font-size:11px}

.dmk-radar{display:flex;justify-content:center;align-items:center;flex:1;padding:6px 0}
.dmk-radar svg{display:block;width:100%;max-width:296px;height:auto}
.dmk-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;
  padding-top:10px;border-top:1px solid var(--hairline)}
.dmk-cell{padding:8px 6px;display:flex;align-items:baseline;justify-content:center;gap:6px;
  background:var(--tint);border-bottom:2px solid var(--hairline-strong)}
.dmk-cell .n{font:600 11.5px var(--serif);color:var(--ink-3)}
.dmk-cell .q{font:700 19px/1.2 var(--serif);color:var(--ink);font-variant-numeric:tabular-nums}

.dmk-tag{font-size:11px;padding:1px 6px;border:1px solid var(--hairline-strong);color:var(--ink-2);margin-left:4px}
.dmk-mile{display:flex;align-items:baseline;gap:8px;padding:6px 2px;
  border-bottom:1px dashed var(--hairline);font-size:13px}
.dmk-mile:last-child{border-bottom:0}
.dmk-mile .code{font:700 11.5px var(--serif);color:var(--ink-3);min-width:28px}
.dmk-mile .tx{flex:1;color:var(--ink-2);line-height:1.45}
.dmk-mile[data-done="1"] .code{color:var(--crimson)}
.dmk-mile[data-done="1"] .tx{color:var(--ink);font-weight:600}
.dmk-seal{padding:1px 6px;background:var(--crimson);color:#fff;font:700 10.5px var(--serif);
  transform:rotate(-3deg);white-space:nowrap}

/* ===== 2. 背包（与料理独立） ===== */
.dmk-bag-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:24px;align-items:start}
.dmk-bag-list{display:flex;flex-direction:column;gap:8px}
.dmk-item{display:flex;align-items:center;gap:12px;padding:9px 12px;
  background:var(--slip);border:1px solid var(--slip-border);border-left:4px solid var(--hairline-strong);
  box-shadow:0 4px 12px -10px rgba(0,0,0,.35)}
.dmk-item[data-type="装备"]{border-left-color:var(--crimson)}
.dmk-item[data-type="消耗品"]{border-left-color:var(--teal)}
.dmk-item[data-type="食材"]{border-left-color:var(--gold)}
.dmk-item .nm{flex:1;font:600 14.5px var(--serif);color:var(--ink);display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.dmk-item .tp{font:600 11px var(--serif);color:var(--ink-3);padding:1px 6px;border:1px solid var(--hairline);white-space:nowrap}
.dmk-item .qt{font:700 14.5px var(--serif);color:var(--crimson);font-variant-numeric:tabular-nums;white-space:nowrap}
.dmk-bag-gold{display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;
  padding:10px 12px;background:var(--tint);border-top:2px solid var(--gold)}
.dmk-bag-gold .k{font:700 12px var(--serif);color:var(--ink-2);letter-spacing:.1em}
.dmk-bag-gold .val{font:900 22px/1 var(--serif);color:var(--crimson);font-variant-numeric:tabular-nums}
.dmk-bag-act{margin-top:12px;width:100%}

/* ===== 3. 世界（默认迷宫剖面；前往与编年/传闻/委托彻底分离） ===== */
.dmk-wd-top{display:grid;grid-template-columns:1.45fr 1fr;gap:22px;align-items:stretch}
.dmk-map-shell{background:var(--slip);padding:10px;box-shadow:var(--panel-shadow);border:1px solid var(--hairline-strong)}
.dmk-map-shell .dmk-rh{flex-wrap:wrap;gap:6px 8px;padding-bottom:6px}
.dmk-maptools{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;margin-left:auto}
.dmk-zoom{display:inline-flex;align-items:center;gap:2px}
.dmk-zoom-btn{border:1px solid var(--hairline-strong);background:transparent;color:var(--ink-2);
  min-width:26px;height:26px;padding:0 6px;font:700 12px/1 ui-monospace,Consolas,monospace;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
.dmk-zoom-btn:hover:not(:disabled){border-color:var(--crimson);color:var(--crimson)}
.dmk-zoom-btn:disabled{opacity:.38;cursor:default}
.dmk-zoom-lvl{min-width:42px;text-align:center;font:700 11px/1 ui-monospace,Consolas,monospace;color:var(--ink-2);
  font-variant-numeric:tabular-nums}
.dmk-mapwrap{position:relative;width:100%;aspect-ratio:4/3;background:var(--tint);overflow:auto;
  overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
  scrollbar-width:thin;scrollbar-color:var(--hairline-strong) transparent}
.dmk-mapwrap.is-maze{aspect-ratio:2/3;max-height:min(45dvh,420px);width:auto;max-width:100%;margin:0 auto}
.dmk-map-inner{position:relative;width:100%;min-width:100%;line-height:0;transition:width 140ms ease-out}
.dmk-map-inner img{width:100%;height:auto;display:block;filter:var(--map-filter);
  pointer-events:none;user-select:none;-webkit-user-select:none}
@media(prefers-reduced-motion:reduce){.dmk-map-inner{transition:none}}
.dmk-diag{padding:16px;font-size:13px;color:var(--crimson);line-height:1.7}

.dmk-node{position:absolute;transform:translate(-50%,-50%);width:36px;height:36px;
  border:0;background:transparent;cursor:pointer;padding:0}
.dmk-node::after{content:"";position:absolute;left:50%;top:50%;
  transform:translate(-50%,-50%) rotate(45deg);width:11px;height:11px;
  background:#fafaf8;border:2px solid #1b1d20;box-shadow:0 2px 5px rgba(0,0,0,.4)}
.dmk-node.dmk-here::after{width:15px;height:15px;background:var(--crimson);
  border-color:#fafaf8;box-shadow:0 0 0 4px rgba(207,31,60,.3)}

.dmk-band{position:absolute;left:0;right:0;width:100%;border:0;cursor:pointer;
  border-top:1px dashed rgba(207,31,60,.55);background:transparent;padding:0 6px 0 0;
  display:flex;align-items:center;justify-content:flex-end}
.dmk-band:hover{background:rgba(207,31,60,.12)}
.dmk-band.dmk-here{background:rgba(207,31,60,.2);border-top:1.5px solid var(--crimson);border-bottom:1.5px solid var(--crimson)}
.dmk-band span{font:700 10.5px var(--serif);padding:1px 5px;background:rgba(246,245,241,.92);color:#1b1d20;
  pointer-events:none}

.dmk-maptabs{display:inline-flex;gap:6px}
.dmk-sub{border:1px solid var(--hairline-strong);background:transparent;color:var(--ink-2);
  padding:2px 11px;min-height:28px;font:700 12px var(--serif);cursor:pointer;transform:skewX(-10deg)}
.dmk-sub[aria-selected="true"]{background:var(--teal);border-color:var(--teal);color:var(--teal-ink)}

.dmk-wd-info{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:20px;margin-top:16px;
  padding-top:14px;border-top:1px solid var(--hairline-strong);align-items:start}
.dmk-quote{padding:8px 0 8px 11px;border-left:3px solid var(--gold);margin-bottom:8px;
  font:500 13.5px/1.65 var(--serif);color:var(--ink);word-break:break-word}
.dmk-quote:last-child{margin-bottom:0}
.dmk-quest{padding:9px 12px;background:var(--slip);border-left:3.5px solid var(--crimson);margin-bottom:9px;
  box-shadow:0 4px 12px -10px rgba(0,0,0,.35)}
.dmk-quest:last-child{margin-bottom:0}
.dmk-quest .t{display:flex;justify-content:space-between;align-items:baseline;font:700 14px var(--serif);gap:8px}
.dmk-quest .s{font-size:12.5px;color:var(--ink-2);margin-top:4px;line-height:1.55}

.dmk-detail{display:flex;flex-direction:column;gap:8px}
.dmk-detail p{margin:0;font:500 14px/1.75 var(--serif);color:var(--ink-2)}
.dmk-detail .mob{margin:0;padding:8px 10px;background:var(--tint);border-left:3px solid var(--teal);
  font-size:12.5px;color:var(--ink-2);line-height:1.6}
.dmk-detail .dmk-btn{margin-top:auto;align-self:flex-start}
.dmk-btn{border:0;min-height:40px;padding:9px 22px;background:var(--crimson);color:var(--crimson-ink);
  font:700 14px var(--serif);letter-spacing:.12em;cursor:pointer;
  clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);
  -webkit-tap-highlight-color:transparent}
.dmk-btn:hover{opacity:.9}
.dmk-btn.is-ghost{background:transparent;border:1px solid var(--hairline-strong);color:var(--ink);clip-path:none;padding:6px 14px}
.dmk-btn:disabled{opacity:.45;cursor:not-allowed}

/* ===== 4. 关系（保持原名，不塞委托） ===== */
.dmk-rel-sec+.dmk-rel-sec{margin-top:20px}
.dmk-rel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 20px}
.dmk-rel-grid.is-solo{grid-template-columns:minmax(0,560px)}
.dmk-who{display:flex;gap:16px;padding:14px 16px;background:var(--slip);box-shadow:var(--panel-shadow);
  border:1px solid var(--slip-border);border-left:4px solid var(--teal);align-items:center}
.dmk-who.is-here{border-left-color:var(--crimson)}
.dmk-here-tag{font:700 10.5px var(--serif);padding:1px 6px;margin-left:6px;transform:skewX(-10deg);
  background:var(--crimson);color:var(--crimson-ink);vertical-align:middle;white-space:nowrap}
.dmk-avatar{width:78px;height:84px;flex:0 0 78px;background:var(--ribbon);color:var(--ribbon-ink);
  display:flex;align-items:center;justify-content:center;font:700 24px var(--serif);
  border-left:3px solid var(--teal);border-right:3px solid var(--teal);
  overflow:hidden;position:relative}
.dmk-who.is-here .dmk-avatar{border-left-color:var(--crimson);border-right-color:var(--crimson)}
.dmk-avatar img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.dmk-who .info{flex:1;min-width:0}
.dmk-who .nm{display:flex;align-items:baseline;justify-content:space-between;gap:8px;
  font:700 16px var(--serif)}
.dmk-who .aff{font:700 12px var(--serif);padding:1px 8px;transform:skewX(-10deg);
  background:var(--ok);color:#fff;white-space:nowrap}
.dmk-who .aff.neg{background:var(--crimson)}
.dmk-who .rel{margin-top:4px;font-size:13px;color:var(--ink-2);line-height:1.55;word-break:break-word}

/* ===== 5. 料理（与背包独立）：灶台 + 动态菜单图鉴 ===== */
.dmk-ck-top{display:grid;grid-template-columns:1fr 1.15fr;gap:24px;align-items:start}
.dmk-field{display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:center;margin-bottom:10px}
.dmk-field label{font:700 12.5px var(--serif);color:var(--ink-2)}
.dmk-field select,.dmk-field input{width:100%;min-height:40px;padding:4px 36px 4px 12px;font-size:15px;
  font-family:var(--serif);font-weight:600;border-radius:0;
  border:1.5px solid var(--hairline-strong);border-left:3.5px solid var(--teal);
  background-color:var(--canvas);color:var(--ink);cursor:pointer;
  transition:border-color 120ms,background-color 120ms}
.dmk-field select{appearance:none;-webkit-appearance:none;
  background-image:linear-gradient(45deg,transparent 50%,var(--crimson) 50%),linear-gradient(135deg,var(--crimson) 50%,transparent 50%),linear-gradient(var(--tint),var(--tint));
  background-position:calc(100% - 17px) 52%,calc(100% - 12px) 52%,100% 0;
  background-size:5px 5px,5px 5px,32px 100%;
  background-repeat:no-repeat}
.dmk-field input{padding-right:12px;cursor:text}
.dmk-field select:hover{border-color:var(--crimson);background-color:var(--slip)}
.dmk-field select:focus,.dmk-field input:focus{border-color:var(--crimson);outline:2px solid rgba(207,31,60,.28);outline-offset:0;background-color:var(--slip)}
.dmk-cook-preview{margin:12px 0;padding:9px 12px;border-left:3.5px solid var(--crimson);
  background:var(--tint);font-size:13px;line-height:1.65;word-break:break-word}
.dmk-cook-hint{margin:10px 0 0;font-size:12px;color:var(--ink-3);line-height:1.55}

.dmk-can{width:100%;border:0;border-bottom:1px solid var(--hairline);background:transparent;
  color:var(--ink);padding:8px 4px;display:flex;align-items:center;justify-content:space-between;
  gap:10px;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.dmk-can:hover{background:var(--tint)}
.dmk-can b{font:700 14px var(--serif);display:block}
.dmk-can span{font-size:12px;color:var(--ink-3)}
.dmk-can em{font:700 12px var(--serif);color:var(--crimson);font-style:normal;white-space:nowrap}

.dmk-dish-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 10px;align-items:stretch}
.dmk-dish{display:flex;align-items:center;gap:9px;padding:6px 10px 6px 8px;min-height:54px;
  background:var(--tint);border:1px solid var(--hairline);border-left:3px solid var(--hairline-strong);
  overflow:hidden;font-size:12.5px;box-sizing:border-box;text-align:left}
.dmk-dish.done{background:var(--slip);border-color:var(--hairline-strong);border-left-color:var(--crimson);
  box-shadow:0 4px 12px -10px rgba(0,0,0,.35);cursor:pointer;color:inherit;padding-left:6px;
  transition:transform 120ms ease,border-color 120ms ease}
.dmk-dish.done:hover{transform:translateY(-1px);border-color:var(--crimson)}
.dmk-dish-pic{position:relative;width:54px;height:40px;flex:0 0 54px;background:var(--tint);
  overflow:hidden;display:block;border:1px solid var(--hairline-strong)}
.dmk-dish-pic img{width:100%;height:100%;object-fit:cover;display:block}
.dmk-dish-pic.is-err{display:none}
.dmk-dish-meta{display:flex;align-items:center;gap:6px;flex:1;min-width:0;box-sizing:border-box}
.dmk-dish .no{font:700 11px var(--serif);color:var(--ink-3);min-width:19px;font-variant-numeric:tabular-nums;flex:0 0 auto}
.dmk-dish .nm{flex:1;min-width:0;color:var(--ink-3);line-height:1.35;overflow-wrap:anywhere}
.dmk-dish.done .no{display:none}
.dmk-dish.done .nm{color:var(--ink);font-weight:700}
.dmk-dish .st{color:var(--ok);font-size:11.5px;font-weight:700;white-space:nowrap;flex:0 0 auto}

/* ===== 料理 CG 大图灯箱 ===== */
.dmk-lightbox{position:fixed;inset:0;z-index:2147483646;pointer-events:auto;
  display:flex;align-items:center;justify-content:center;padding:24px;
  background:rgba(12,18,22,.86);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.dmk-lb-card{position:relative;max-width:min(820px,94vw);max-height:90dvh;display:flex;flex-direction:column;
  background:var(--slip);color:var(--ink);border:1.5px solid var(--crimson);box-shadow:var(--panel-shadow);overflow:hidden}
.dmk-lb-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:10px 14px;background:var(--ribbon);color:var(--ribbon-ink)}
.dmk-lb-hd b{font:700 15px var(--serif);letter-spacing:.08em}
.dmk-lb-hd small{font:600 12px var(--serif);opacity:.85;margin-left:8px}
.dmk-lb-img{overflow:auto;display:flex;align-items:center;justify-content:center;background:var(--canvas);min-height:180px}
.dmk-lb-img img{display:block;max-width:100%;max-height:calc(90dvh - 58px);width:auto;height:auto}
.dmk-lb-err{padding:36px 24px;font:600 13.5px var(--serif);color:var(--ink-3)}

/* ===== 设置覆盖层 ===== */
.dmk-set{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2147483645;
  pointer-events:auto;
  width:min(420px,calc(100vw - 24px));max-height:calc(100dvh - 48px);overflow:auto;
  background:var(--slip);color:var(--ink);border-top:4px solid var(--crimson);
  box-shadow:var(--panel-shadow);display:none;flex-direction:column}
.dmk-set.dmk-on{display:flex}
.dmk-set-hd{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;
  background:var(--ribbon);color:var(--ribbon-ink)}
.dmk-set-hd b{font:700 14.5px var(--serif);letter-spacing:.12em}
.dmk-set-bd{padding:12px 16px 16px}
.dmk-switch{width:52px;height:30px;border-radius:15px;border:1px solid var(--hairline-strong);
  background:var(--tint);position:relative;cursor:pointer;flex:0 0 auto;padding:0;
  -webkit-tap-highlight-color:transparent}
.dmk-switch::after{content:"";position:absolute;top:2px;left:2px;width:24px;height:24px;
  border-radius:50%;background:var(--ink-2);transition:left 120ms ease}
.dmk-switch.dmk-on{background:var(--ok);border-color:var(--ok)}
.dmk-switch.dmk-on::after{left:24px;background:#fff}

/* ===== 手机端（<760px）：无边框铺满 + 顶栏 5 导航 + 分块切换免长滚 ===== */
@media(max-width:759px){
  .dmk-drawer{width:100vw;height:100vh;height:100dvh;max-height:none;inset:0;margin:0;
    transform:none;gap:8px;
    padding:max(10px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px))
            max(10px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
    background-color:var(--canvas);background-image:var(--grain),var(--veil)}
  .dmk-drawer.dmk-on{transform:none}
  .dmk-wm{display:none}
  .dmk-top{gap:6px;padding-bottom:6px;align-items:center}
  .dmk-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;flex:1;overflow:visible}
  .dmk-tab{padding:6px 2px;font-size:12.5px;letter-spacing:0;min-height:34px;text-align:center;
    clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%)}
  .dmk-tab[aria-selected="true"]{padding:6px 2px;font-size:12.5px;transform:none}
  .dmk-tools{gap:3px}
  .dmk-ico,.dmk-gear,.dmk-close{width:30px;height:30px}
  .dmk-ico svg,.dmk-gear svg,.dmk-close svg{width:14px;height:14px}
  .dmk-gm{font-size:12.5px;padding:4px 12px 4px 8px}
  .dmk-body{flex:1;padding:2px 0 18px;scrollbar-width:none}
  .dmk-body::-webkit-scrollbar{display:none}
  .dmk-mtabs{display:flex}
  .dmk-hide-m{display:none !important}
  .dmk-pl{grid-template-columns:1fr;grid-template-rows:auto;
    grid-template-areas:"id" "stats" "ail" "right";gap:14px}
  .dmk-avatar{width:66px;height:70px;flex:0 0 66px}
  .dmk-bag-grid,.dmk-wd-top,.dmk-wd-info,.dmk-rel-grid,.dmk-ck-top{
    grid-template-columns:1fr;gap:16px}
  .dmk-wd-info{margin-top:0;padding-top:0;border-top:0}
  .dmk-dish-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  .dmk-dish{padding:5px 7px;min-height:48px;gap:6px}
  .dmk-dish-pic{width:44px;height:36px;flex:0 0 44px}
  .dmk-rel-grid.is-solo{grid-template-columns:1fr}
  /* 手机端状态页：星盘在异常之上（保持严格 DOM 与视觉顺序） */
  .dmk-m-stack{display:flex;flex-direction:column;gap:16px}
  .dmk-zoom-btn{min-width:30px;height:30px}
}
`;

let 单例 = null;

function 宿主() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return window;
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

function 元素(标签, 类名, 文本) {
  const n = 宿主().document.createElement(标签);
  if (类名) n.className = 类名;
  if (文本 !== undefined && 文本 !== null) n.textContent = String(文本);
  return n;
}

function 静态图标(名) {
  const span = 元素('span');
  span.style.display = 'inline-flex';
  span.innerHTML = 图标SVG[名] || '';
  return span.firstChild || span;
}

function 清空(n) {
  while (n.firstChild) n.removeChild(n.firstChild);
}

function 读位置() {
  try {
    const raw = 宿主().localStorage.getItem(位置键);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p.x === 'number' && typeof p.y === 'number') return p;
    }
  } catch (e) { /* 默认 */ }
  return { x: 0.96, y: 0.42 };
}

function 存位置(p) {
  try { 宿主().localStorage.setItem(位置键, JSON.stringify(p)); } catch (e) { /* 忽略 */ }
}

function 读主题() {
  try { return 宿主().localStorage.getItem(主题键) === 'dark' ? 'dark' : 'light'; }
  catch (e) { return 'light'; }
}

function 存主题(v) {
  try { 宿主().localStorage.setItem(主题键, v === 'dark' ? 'dark' : 'light'); } catch (e) { /* 忽略 */ }
}

function 读记忆页() {
  try {
    const v = 宿主().localStorage.getItem(页面键) || '';
    if (v === '角色' || v === '里程碑') return '玩家';
    if (v === '传闻') return '世界';
    return 主页表.includes(v) ? v : '';
  } catch (e) { return ''; }
}

function 存记忆页(键) {
  try { 宿主().localStorage.setItem(页面键, 键); } catch (e) { /* 忽略 */ }
}

/* ---------------- 挂载 ---------------- */

export function 挂载() {
  const win = 宿主();
  const 旧 = win.__DMK_SHELL__;
  if (旧) {
    if (win.document.getElementById(根ID)) return 旧;
    旧.销毁();
  }
  const doc = win.document;

  const root = 元素('div');
  root.id = 根ID;
  const style = 元素('style');
  style.textContent = 样式Token + '\n' + 样式;
  root.appendChild(style);

  const 状态 = {
    开: false,
    页: 读记忆页() || '玩家',
    主题: 读主题(),
    骰子: 骰子已开(),
    滚: 0,
    地图视图: '迷宫',      // 双端默认先看迷宫剖面
    地图缩放: 100,
    选中地点: null,
    手机玩家页: '状态',    // 状态 / 装备技能 / 里程碑
    手机世界页: '地图',    // 地图 / 编年 / 告示
    手机料理页: '灶台',    // 灶台 / 图鉴
    灶台主材: '',
    灶台辅材: '无',
    灶台做法: 交互.做法清单[0] || '煮',
  };

  function 应用主题(t, 通知) {
    状态.主题 = t === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', 状态.主题);
    if (主题钮) {
      清空(主题钮);
      主题钮.appendChild(静态图标(状态.主题 === 'dark' ? '日' : '夜'));
      主题钮.title = 状态.主题 === 'dark' ? '切换日间' : '切换夜间';
      主题钮.setAttribute('aria-label', 主题钮.title);
    }
    if (通知) {
      存主题(状态.主题);
      try { win.dispatchEvent(new (win.Event || Event)('mz-theme-change')); } catch (e) { /* 忽略 */ }
    }
  }

  /* 悬浮球 */
  const 胶囊 = 元素('button', null);
  胶囊.id = 胶囊ID;
  胶囊.title = '打开迷宫饭面板';
  胶囊.setAttribute('aria-label', '打开迷宫饭面板');
  胶囊.appendChild(静态图标('锅'));
  root.appendChild(胶囊);

  /* 幕布 + 水印 + 舞台 */
  const scrim = 元素('div', 'dmk-scrim');
  const 水印 = 元素('div', 'dmk-wm', 状态.页);
  const 抽屉 = 元素('div', 'dmk-drawer');
  抽屉.setAttribute('role', 'dialog');
  抽屉.setAttribute('aria-modal', 'true');
  抽屉.setAttribute('aria-label', '迷宫饭');
  root.appendChild(scrim);
  root.appendChild(水印);
  root.appendChild(抽屉);

  /* 顶栏（无标题：5 导航 + 日/夜 + 齿轮 + 关闭） */
  const top = 元素('div', 'dmk-top');
  const tabs = 元素('div', 'dmk-tabs');
  tabs.setAttribute('role', 'tablist');
  const tools = 元素('div', 'dmk-tools');
  const 主题钮 = 元素('button', 'dmk-ico');
  const gear = 元素('button', 'dmk-gear');
  gear.title = '设置';
  gear.setAttribute('aria-label', '设置');
  gear.appendChild(静态图标('齿轮'));
  const close = 元素('button', 'dmk-close');
  close.title = '关闭';
  close.setAttribute('aria-label', '关闭面板');
  close.appendChild(静态图标('关'));
  tools.appendChild(主题钮);
  tools.appendChild(gear);
  tools.appendChild(close);
  top.appendChild(tabs);
  top.appendChild(tools);

  /* GM 锐评（始终展开、不折叠；空则隐藏） */
  const gmBar = 元素('div', 'dmk-gm');
  gmBar.appendChild(元素('b', null, 'GM'));
  const gmText = 元素('span');
  gmBar.appendChild(gmText);

  const body = 元素('div', 'dmk-body');
  抽屉.appendChild(top);
  抽屉.appendChild(gmBar);
  抽屉.appendChild(body);
  doc.body.appendChild(root);

  应用主题(状态.主题, false);

  主题钮.addEventListener('click', function () {
    应用主题(状态.主题 === 'dark' ? 'light' : 'dark', true);
    if (设置层) 刷新设置主题字();
  });

  /* ---- 胶囊拖动（44×44 + resize 夹取） ---- */
  const 尺寸 = 44, 半 = 22, 留边 = 6;
  let 缩放计时 = null, 缩放处理 = null, 摆放 = function () {};
  let 已隐藏 = false, 已销毁 = false;
  (function () {
    const 位 = 读位置();
    const 夹取 = function (l, t) {
      const W = win.innerWidth || 1280, H = win.innerHeight || 800;
      return { l: Math.max(留边, Math.min(W - 尺寸 - 留边, l)), t: Math.max(留边, Math.min(H - 尺寸 - 留边, t)) };
    };
    摆放 = function () {
      const W = win.innerWidth || 1280, H = win.innerHeight || 800;
      const p = 夹取(位.x * W - 半, 位.y * H - 半);
      胶囊.style.left = p.l + 'px';
      胶囊.style.top = p.t + 'px';
    };
    摆放();
    缩放处理 = function () {
      if (已隐藏 || 已销毁) return;
      clearTimeout(缩放计时);
      缩放计时 = setTimeout(摆放, 120);
    };
    try { win.addEventListener('resize', 缩放处理); } catch (e) { /* 忽略 */ }
    let 拖 = null;
    胶囊.addEventListener('pointerdown', function (e) {
      拖 = { x: e.clientX, y: e.clientY, l: parseFloat(胶囊.style.left) || 0, t: parseFloat(胶囊.style.top) || 0, moved: false };
      try { 胶囊.setPointerCapture(e.pointerId); } catch (err) { /* 老浏览器 */ }
    });
    胶囊.addEventListener('pointermove', function (e) {
      if (!拖) return;
      const dx = e.clientX - 拖.x, dy = e.clientY - 拖.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) 拖.moved = true;
      const p = 夹取(拖.l + dx, 拖.t + dy);
      胶囊.style.left = p.l + 'px';
      胶囊.style.top = p.t + 'px';
    });
    胶囊.addEventListener('pointerup', function () {
      if (!拖) return;
      if (拖.moved) {
        const W = win.innerWidth || 1280, H = win.innerHeight || 800;
        const p = 夹取(parseFloat(胶囊.style.left) || 0, parseFloat(胶囊.style.top) || 0);
        胶囊.style.left = p.l + 'px';
        胶囊.style.top = p.t + 'px';
        位.x = (p.l + 半) / W;
        位.y = (p.t + 半) / H;
        存位置(位);
      } else {
        开合(!状态.开);
      }
      拖 = null;
    });
    胶囊.addEventListener('pointercancel', function () { 拖 = null; });
    胶囊.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); 开合(!状态.开); }
    });
  })();

  function 开合(开) {
    if (已销毁 || (已隐藏 && 开)) return;
    状态.开 = 开;
    抽屉.classList.toggle('dmk-on', 开);
    scrim.classList.toggle('dmk-on', 开);
    水印.classList.toggle('dmk-on', 开);
    if (开) {
      try { win.dispatchEvent(new (win.Event || Event)('mz-jsz-close')); } catch (e) { /* 忽略 */ }
      渲染();
      try { 抽屉.setAttribute('tabindex', '-1'); 抽屉.focus(); } catch (e) { /* 忽略 */ }
    } else {
      关灯箱();
      关设置();
      状态.滚 = body.scrollTop || 0;
    }
  }

  const 互斥关 = function () { if (状态.开) 开合(false); };
  const 同步主题 = function () {
    const t = 读主题();
    if (t !== 状态.主题) 应用主题(t, false);
  };
  try { win.addEventListener('mz-shell-close', 互斥关); } catch (e) { /* 忽略 */ }
  try { win.addEventListener('mz-theme-change', 同步主题); } catch (e) { /* 忽略 */ }

  scrim.addEventListener('click', function () {
    if (设置层) { 关设置(); return; }
    开合(false);
  });
  close.addEventListener('click', function () { 开合(false); });
  const 键盘关处理 = function (e) {
    if (!已隐藏 && e.key === 'Escape' && 状态.开) {
      e.stopPropagation();
      if (灯箱层) { 关灯箱(); return; }
      if (设置层) { 关设置(); return; }
      开合(false);
    }
  };
  doc.addEventListener('keydown', 键盘关处理);

  /* ---- 辅助构建 ---- */
  function 标头(文字, 小字, 色) {
    const rh = 元素('div', 'dmk-rh');
    const h = 元素('h3', 色 ? 'is-' + 色 : '', 文字);
    rh.appendChild(h);
    if (小字 !== undefined && 小字 !== null && 小字 !== '') rh.appendChild(元素('small', null, 小字));
    return rh;
  }

  function 行(键, 值, 值类) {
    const r = 元素('div', 'dmk-row');
    if (键 !== null && 键 !== undefined) r.appendChild(元素('span', 'k', 键));
    r.appendChild(元素('span', 值类 || 'v', 值 === '' || 值 === null || 值 === undefined ? '—' : 值));
    return r;
  }

  function 手机切页栏(项表, 当前, 回调) {
    const bar = 元素('div', 'dmk-mtabs');
    项表.forEach(function (x) {
      const b = 元素('button', 'dmk-mtab', x);
      b.setAttribute('aria-selected', String(当前 === x));
      b.addEventListener('click', function () { 回调(x); });
      bar.appendChild(b);
    });
    return bar;
  }

  function 雷达(属性) {
    const 轴 = ['体魄', '敏捷', '学识', '洞察', '意志', '魅力'];
    const 值 = 轴.map(function (k) {
      const v = Number(属性 && 属性[k]);
      return isFinite(v) ? v : 0;
    });
    const C = 120, R = 78;
    function 点(i, v) {
      const a = (-90 + i * 60) * Math.PI / 180;
      const r = R * Math.max(0, Math.min(100, v)) / 100;
      return [C + Math.cos(a) * r, C + Math.sin(a) * r];
    }
    let svg = '<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';
    [25, 50, 75, 100].forEach(function (lv) {
      const pts = 轴.map(function (_, i) { const q = 点(i, lv); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
      svg += '<polygon points="' + pts + '" fill="none" stroke="var(' + (lv === 100 ? '--hairline-strong' : '--hairline') + ')" stroke-width="1"/>';
    });
    轴.forEach(function (_, i) {
      const q = 点(i, 100);
      svg += '<line x1="' + C + '" y1="' + C + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="var(--hairline)" stroke-width="1"/>';
    });
    const poly = 值.map(function (v, i) { const q = 点(i, v); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
    svg += '<polygon points="' + poly + '" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>';
    值.forEach(function (v, i) {
      const q = 点(i, v);
      svg += '<rect x="' + (q[0] - 3.5).toFixed(1) + '" y="' + (q[1] - 3.5).toFixed(1) + '" width="7" height="7" transform="rotate(45 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>';
    });
    轴.forEach(function (k, i) {
      const a = (-90 + i * 60) * Math.PI / 180;
      const x = C + Math.cos(a) * (R + 20), y = C + Math.sin(a) * (R + 20);
      const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      svg += '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="' + anchor
        + '" font-size="13" font-weight="700" fill="var(--ink)">' + k + '</text>';
    });
    svg += '</svg>';
    const wrap = 元素('div', 'dmk-radar');
    wrap.innerHTML = svg;
    return wrap;
  }

  function 数值行(名, 当前, 最大, 类, 预警) {
    const row = 元素('div', 'dmk-vt ' + (类 || ''));
    const lb = 元素('span', 'lb', 名);
    if (预警) lb.appendChild(元素('em', 'w', '低'));
    const tr = 元素('span', 'tr');
    const fi = 元素('i');
    fi.style.width = (最大 > 0 ? Math.max(0, Math.min(100, 当前 / 最大 * 100)) : 0) + '%';
    tr.appendChild(fi);
    const num = 元素('span', 'n', Math.max(0, Math.round(当前)) + '/' + Math.max(0, Math.round(最大)));
    row.appendChild(lb);
    row.appendChild(tr);
    row.appendChild(num);
    return row;
  }

  function 渲染页签() {
    清空(tabs);
    主页表.forEach(function (p) {
      const b = 元素('button', 'dmk-tab', p);
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(状态.页 === p));
      b.addEventListener('click', function () {
        状态.页 = p;
        存记忆页(p);
        body.scrollTop = 0;
        渲染();
      });
      tabs.appendChild(b);
    });
    水印.textContent = 状态.页;
  }

  function 渲染() {
    const s = 交互.读();
    渲染页签();
    if (s.GM锐评) {
      gmBar.style.display = 'flex';
      gmText.textContent = s.GM锐评;
    } else {
      gmBar.style.display = 'none';
      gmText.textContent = '';
    }
    const 滚 = body.scrollTop || 0;
    清空(body);
    if (!s.就绪) {
      body.appendChild(元素('div', 'dmk-empty', '变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。'));
      return;
    }
    if (状态.页 === '玩家') 页玩家(s);
    else if (状态.页 === '背包') 页背包(s);
    else if (状态.页 === '世界') 页世界(s);
    else if (状态.页 === '关系') 页关系(s);
    else 页料理(s);
    body.scrollTop = Math.max(滚, 状态.滚);
    状态.滚 = 0;
  }

  /* ---- 1. 玩家 ---- */
  function 页玩家(s) {
    const p = s.玩家;
    const 血 = p.生命;
    body.appendChild(手机切页栏(['状态', '装备·技能', '里程碑'], 状态.手机玩家页, function (x) {
      状态.手机玩家页 = x; body.scrollTop = 0; 渲染();
    }));

    const 格 = 元素('div', 'dmk-pl');

    // 左：档案 + 数值 + 异常（桌面在一起；手机异常排在星盘下面）
    const 左 = 元素('div', 'dmk-zone dmk-pl-id' + (状态.手机玩家页 !== '状态' ? ' dmk-hide-m' : ''));
    左.appendChild(标头('档案', 格式化时刻(s.世界.时刻)));
    左.appendChild(行('种族', p.身份.种族 + (p.身份.年龄 ? ' · ' + p.身份.年龄 + ' 岁' : '')));
    左.appendChild(行('战斗', p.身份.战斗职业));
    左.appendChild(行('生活', p.身份.生活职业));
    if (p.身份.副业) 左.appendChild(行('副业', p.身份.副业));
    左.appendChild(行('金钱', p.金钱 + ' G', 'val'));
    if (p.欲念) 左.appendChild(行('欲念', p.欲念));
    左.appendChild(行('位置', 格式化位置(s.世界) + (s.世界.天气 ? ' · ' + s.世界.天气 : '')));

    const vt = 元素('div', 'dmk-vt-list');
    const hpLow = 血.最大HP > 0 && (血.当前HP / 血.最大HP) < 0.3;
    vt.appendChild(数值行('HP', 血.当前HP, 血.最大HP, hpLow ? 'low' : 'hp', hpLow));
    if (血.最大MP > 0) vt.appendChild(数值行('MP', 血.当前MP, 血.最大MP, 'mp', false));
    vt.appendChild(数值行('饱食', s.饱食度, 100, s.饱食度 < 30 ? 'low' : 'ok', s.饱食度 < 30));
    vt.appendChild(数值行('士气', s.士气, 100, s.士气 < 30 ? 'low' : 'ok', s.士气 < 30));
    左.appendChild(vt);

    // 异常块（独立 grid-area：桌面紧贴档案下方，手机位于六维星盘之下）
    const 异栏 = 元素('div', 'dmk-zone dmk-pl-ail' + (状态.手机玩家页 !== '状态' ? ' dmk-hide-m' : ''));
    const 异 = p.状态.异常 || {};
    const 名表 = Object.keys(异);
    if (p.状态.体虚) 名表.unshift('体虚');
    异栏.appendChild(标头('状态异常', Object.keys(异).length + ' / 8' + (p.状态.体虚 ? ' · 含体虚' : '')));
    const 异区 = 元素('div', 'dmk-chips');
    if (名表.length) {
      名表.forEach(function (k) {
        const v = 异[k] || {};
        const chip = 元素('span', 'dmk-chip');
        chip.setAttribute('data-lv', k === '体虚' ? '0' : String(v.级 || 1));
        chip.appendChild(元素('b', null, k + (k !== '体虚' && v.级 > 1 ? '·' + v.级 + '级' : '')));
        if (v.部位) chip.appendChild(元素('span', 'cp', v.部位));
        if (v.剩余) chip.appendChild(元素('span', 'cr', v.剩余));
        异区.appendChild(chip);
      });
    } else {
      异区.appendChild(元素('span', 'dmk-empty', '没有异常'));
    }
    异栏.appendChild(异区);

    // 中：六维星盘（拉大雷达图，顶点只标名、下方 6 格标大号值，加总值/擅长摘要填实中栏）
    const 中 = 元素('section', 'dmk-slip dmk-pl-stats' + (状态.手机玩家页 !== '状态' ? ' dmk-hide-m' : ''));
    const 属键 = Object.keys(p.属性);
    let 属总 = 0, 最名 = '', 最值 = -1;
    属键.forEach(function (k) {
      const v = Number(p.属性[k]) || 0;
      属总 += v;
      if (v > 最值) { 最值 = v; 最名 = k; }
    });
    中.appendChild(标头('六维星盘', '合计 ' + 属总, 'red'));
    中.appendChild(雷达(p.属性));
    const g6 = 元素('div', 'dmk-grid');
    属键.forEach(function (k) {
      const c = 元素('div', 'dmk-cell');
      c.appendChild(元素('span', 'n', k));
      c.appendChild(元素('b', 'q', p.属性[k]));
      g6.appendChild(c);
    });
    中.appendChild(g6);
    if (最名) {
      const meta = 元素('div', 'dmk-stat-meta');
      meta.appendChild(元素('span', null, '当前擅长'));
      meta.appendChild(元素('b', null, 最名 + ' ' + 最值));
      中.appendChild(meta);
    }

    // 右：装备 + 技能 + 里程碑
    const 右 = 元素('div', 'dmk-pl-right');
    const 装区 = 元素('div', 'dmk-zone' + (状态.手机玩家页 !== '装备·技能' ? ' dmk-hide-m' : ''));
    装区.appendChild(标头('装备', '', 'teal'));
    ['武器', '防具', '饰品'].forEach(function (k) {
      const v = p.装备[k];
      const item = v && p.背包[v];
      const r = 元素('div', 'dmk-row');
      r.appendChild(元素('span', 'k', k));
      r.appendChild(元素('span', 'v', v || '空'));
      if (item && item.品质) r.appendChild(元素('span', 'dmk-tag', item.品质));
      装区.appendChild(r);
    });

    const 技区 = 元素('div', 'dmk-zone' + (状态.手机玩家页 !== '装备·技能' ? ' dmk-hide-m' : ''));
    技区.appendChild(标头('技能', p.技能.length + ' 项'));
    if (!p.技能.length) {
      技区.appendChild(元素('div', 'dmk-empty', '还没有技能'));
    } else {
      p.技能.forEach(function (sk) {
        const r = 元素('div', 'dmk-row');
        r.appendChild(元素('span', 'v', sk.name || '—'));
        if (sk.source) r.appendChild(元素('span', 'k', sk.source));
        r.appendChild(元素('span', 'val', '+' + (sk.value || 0)));
        技区.appendChild(r);
      });
    }

    const 碑表 = s.世界.里程碑 || {};
    const 达成数 = 里程碑表.filter(function (x) { return 碑表[x[0]] === true; }).length;
    const 碑区 = 元素('div', 'dmk-zone' + (状态.手机玩家页 !== '里程碑' ? ' dmk-hide-m' : ''));
    碑区.appendChild(标头('里程碑', 达成数 + ' / ' + 里程碑表.length, 'red'));
    里程碑表.forEach(function (x) {
      const 成 = 碑表[x[0]] === true;
      const r = 元素('div', 'dmk-mile');
      if (成) r.setAttribute('data-done', '1');
      r.appendChild(元素('span', 'code', x[0]));
      r.appendChild(元素('span', 'tx', x[1]));
      if (成) r.appendChild(元素('span', 'dmk-seal', '达成'));
      碑区.appendChild(r);
    });

    右.appendChild(装区);
    右.appendChild(技区);
    右.appendChild(碑区);

    格.appendChild(左);
    格.appendChild(异栏);
    格.appendChild(中);
    格.appendChild(右);
    body.appendChild(格);
  }

  /* ---- 2. 背包（与料理严格分开） ---- */
  function 页背包(s) {
    const 包 = s.玩家.背包;
    const 名 = Object.keys(包);
    const 格 = 元素('div', 'dmk-bag-grid');

    const 食材名 = 名.filter(function (k) { return 包[k] && 包[k].type === '食材'; });
    const 其他名 = 名.filter(function (k) { return !(包[k] && 包[k].type === '食材'); });

    const 左 = 元素('section', 'dmk-zone');
    左.appendChild(标头('行囊物品', 其他名.length + ' 件'));
    if (!其他名.length) {
      左.appendChild(元素('div', 'dmk-empty', '没有其他物品'));
    } else {
      const list = 元素('div', 'dmk-bag-list');
      其他名.forEach(function (k) {
        const it = 包[k] || {};
        const r = 元素('div', 'dmk-item');
        if (it.type) r.setAttribute('data-type', it.type);
        const nm = 元素('span', 'nm', k);
        if (it.品质) nm.appendChild(元素('span', 'dmk-tag', it.品质));
        r.appendChild(nm);
        if (it.type) r.appendChild(元素('span', 'tp', it.type));
        r.appendChild(元素('span', 'qt', '×' + (it.qty || 0)));
        list.appendChild(r);
      });
      左.appendChild(list);
    }

    const 右 = 元素('section', 'dmk-slip');
    右.appendChild(标头('食材存量', 食材名.length + ' 种', 'teal'));
    if (!食材名.length) {
      右.appendChild(元素('div', 'dmk-empty', '背包里没有食材'));
    } else {
      const flist = 元素('div', 'dmk-bag-list');
      食材名.forEach(function (k) {
        const it = 包[k] || {};
        const r = 元素('div', 'dmk-item');
        r.setAttribute('data-type', '食材');
        r.appendChild(元素('span', 'nm', k));
        r.appendChild(元素('span', 'qt', '×' + (it.qty || 0)));
        flist.appendChild(r);
      });
      右.appendChild(flist);
    }
    const 金 = 元素('div', 'dmk-bag-gold');
    金.appendChild(元素('span', 'k', '金钱'));
    金.appendChild(元素('span', 'val', s.玩家.金钱 + ' G'));
    右.appendChild(金);
    if (食材名.length) {
      const 去灶 = 元素('button', 'dmk-btn dmk-bag-act', '去料理台 →');
      去灶.addEventListener('click', function () {
        状态.页 = '料理';
        存记忆页('料理');
        body.scrollTop = 0;
        渲染();
      });
      右.appendChild(去灶);
    }

    格.appendChild(左);
    格.appendChild(右);
    body.appendChild(格);
  }

  /* ---- 3. 世界（默认迷宫剖面；前往与编年/传闻/委托彻底分离） ---- */
  function 页世界(s) {
    const isMaze = 状态.地图视图 !== '世界';
    body.appendChild(手机切页栏(['地图', '编年', '传闻·委托'], 状态.手机世界页, function (x) {
      状态.手机世界页 = x; body.scrollTop = 0; 渲染();
    }));

    const 上 = 元素('div', 'dmk-wd-top' + (状态.手机世界页 !== '地图' ? ' dmk-hide-m' : ''));
    const 图壳 = 元素('div', 'dmk-map-shell');
    const 图头 = 元素('div', 'dmk-rh');
    图头.appendChild(元素('h3', '', isMaze ? '迷宫剖面' : '世界地图'));
    const 图工具 = 元素('div', 'dmk-maptools');
    const 缩放栏 = 元素('span', 'dmk-zoom');
    const 缩小钮 = 元素('button', 'dmk-zoom-btn', '−');
    缩小钮.title = '缩小地图';
    缩小钮.setAttribute('aria-label', '缩小地图');
    const 缩放值 = 元素('span', 'dmk-zoom-lvl', 状态.地图缩放 + '%');
    const 放大钮 = 元素('button', 'dmk-zoom-btn', '+');
    放大钮.title = '放大地图';
    放大钮.setAttribute('aria-label', '放大地图');
    const 复位钮 = 元素('button', 'dmk-zoom-btn', '1:1');
    复位钮.title = '重置地图缩放';
    复位钮.setAttribute('aria-label', '重置地图缩放');
    缩放栏.appendChild(缩小钮);
    缩放栏.appendChild(缩放值);
    缩放栏.appendChild(放大钮);
    缩放栏.appendChild(复位钮);
    图工具.appendChild(缩放栏);
    const 切 = 元素('span', 'dmk-maptabs');
    [['迷宫', '迷宫'], ['世界', '世界']].forEach(function (pair) {
      const b = 元素('button', 'dmk-sub', pair[1]);
      b.setAttribute('aria-selected', String(状态.地图视图 === pair[0]));
      b.addEventListener('click', function () {
        状态.地图视图 = pair[0];
        状态.地图缩放 = 100;
        状态.选中地点 = null;
        渲染();
      });
      切.appendChild(b);
    });
    图工具.appendChild(切);
    图头.appendChild(图工具);
    图壳.appendChild(图头);

    const 图 = isMaze ? 地图配置.迷宫 : 地图配置.世界;
    const wrap = 元素('div', 'dmk-mapwrap' + (isMaze ? ' is-maze' : ''));
    const inner = 元素('div', 'dmk-map-inner');
    inner.style.width = 状态.地图缩放 + '%';
    const img = 元素('img');
    img.alt = isMaze ? '迷宫剖面' : '世界地图';
    img.loading = 'eager';
    img.draggable = false;
    const 候选 = [图.路径].concat(图.备用 || []);
    let 第几张 = 0;
    img.addEventListener('error', function () {
      第几张 += 1;
      if (第几张 < 候选.length) { img.src = 取图地址(候选[第几张]); return; }
      if (img.parentNode) img.parentNode.removeChild(img);
      inner.appendChild(元素('div', 'dmk-diag', '底图加载失败。检查网络或图床上的 world.webp / maze.webp。'));
    });
    img.src = 取图地址(候选[0]);
    inner.appendChild(img);

    function 设缩放(新值) {
      const v = Math.max(100, Math.min(400, Math.round(新值)));
      const 旧W = wrap.scrollWidth || 1, 旧H = wrap.scrollHeight || 1;
      const cx = wrap.clientWidth ? (wrap.scrollLeft + wrap.clientWidth / 2) / 旧W : 0.5;
      const cy = wrap.clientHeight ? (wrap.scrollTop + wrap.clientHeight / 2) / 旧H : 0.5;
      状态.地图缩放 = v;
      inner.style.width = v + '%';
      缩放值.textContent = v + '%';
      缩小钮.disabled = v <= 100;
      放大钮.disabled = v >= 400;
      复位钮.disabled = v === 100;
      const 居中 = function () {
        if (v === 100) { wrap.scrollLeft = 0; wrap.scrollTop = 0; return; }
        wrap.scrollLeft = Math.max(0, cx * (wrap.scrollWidth || 0) - wrap.clientWidth / 2);
        wrap.scrollTop = Math.max(0, cy * (wrap.scrollHeight || 0) - wrap.clientHeight / 2);
      };
      if (typeof win.requestAnimationFrame === 'function') win.requestAnimationFrame(居中);
      else setTimeout(居中, 0);
    }
    缩小钮.disabled = 状态.地图缩放 <= 100;
    放大钮.disabled = 状态.地图缩放 >= 400;
    复位钮.disabled = 状态.地图缩放 === 100;
    缩小钮.addEventListener('click', function (e) { e.stopPropagation(); 设缩放(状态.地图缩放 - 25); });
    放大钮.addEventListener('click', function (e) { e.stopPropagation(); 设缩放(状态.地图缩放 + 25); });
    复位钮.addEventListener('click', function (e) { e.stopPropagation(); 设缩放(100); });
    wrap.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      if (e.deltaY > 0 && 状态.地图缩放 <= 100) return;
      e.preventDefault();
      e.stopPropagation();
      设缩放(状态.地图缩放 + (e.deltaY < 0 ? 25 : -25));
    }, { passive: false });
    let 捏距 = 0;
    wrap.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 2) {
        捏距 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      }
    }, { passive: false });
    wrap.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length === 2 && 捏距 > 0) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const delta = (d - 捏距) / 捏距 * 100;
        if (Math.abs(delta) > 4) {
          e.preventDefault();
          设缩放(状态.地图缩放 + delta);
          捏距 = d;
        }
      }
    }, { passive: false });
    wrap.addEventListener('touchend', function () { 捏距 = 0; });

    /* 默认选中当前所在点/层 */
    function 默认选中() {
      if (状态.选中地点) return 状态.选中地点;
      if (isMaze) {
        const hit = 地图配置.迷宫.层带.filter(function (b) { return b.深度 === s.世界.深度; })[0] || 地图配置.迷宫.层带[0];
        return { 名: hit.名, 说明: '对应深度：' + String(hit.深度), 魔物: hit.魔物 || '' };
      }
      const hit = 地图配置.世界.节点.filter(function (n) { return n.id === s.世界.位置.大区域; })[0] || 地图配置.世界.节点[0];
      return { 名: hit.id, 说明: hit.注 || '', 魔物: '' };
    }

    const 详情 = 元素('aside', 'dmk-slip dmk-detail');
    function 刷详情(info) {
      清空(详情);
      详情.appendChild(标头(info.名, '当前：' + (isMaze ? (深度名[s.世界.深度] || '地面') : (s.世界.位置.大区域 || '未定')), 'red'));
      详情.appendChild(元素('p', null, info.说明 || ''));
      if (info.魔物) 详情.appendChild(元素('div', 'mob', '关键魔物：' + info.魔物));
      const 去 = 元素('button', 'dmk-btn', '前往此处 →');
      去.setAttribute('aria-label', '把前往' + info.名 + '填进输入框');
      交互.可点按(去, function () {
        if (!交互.防重复('前往:' + info.名, 800)) return;
        交互.写入输入框(交互.前往输入(info.名), { 提示: '已把「前往' + info.名 + '」填进输入框，检查后按发送' });
      });
      详情.appendChild(去);
    }

    if (isMaze) {
      地图配置.迷宫.层带.forEach(function (band) {
        const btn = 元素('button', 'dmk-band' + (band.深度 === s.世界.深度 ? ' dmk-here' : ''));
        btn.style.top = band.y0 + '%';
        btn.style.height = (band.y1 - band.y0) + '%';
        btn.setAttribute('aria-label', band.名);
        btn.appendChild(元素('span', null, band.名));
        交互.可点按(btn, function () {
          状态.选中地点 = { 名: band.名, 说明: '对应深度：' + String(band.深度), 魔物: band.魔物 || '' };
          刷详情(状态.选中地点);
        });
        inner.appendChild(btn);
      });
    } else {
      地图配置.世界.节点.forEach(function (n) {
        const dot = 元素('button', 'dmk-node' + (n.id === s.世界.位置.大区域 ? ' dmk-here' : ''));
        dot.style.left = n.x + '%';
        dot.style.top = n.y + '%';
        dot.title = n.id;
        dot.setAttribute('aria-label', n.id);
        交互.可点按(dot, function () {
          状态.选中地点 = { 名: n.id, 说明: n.注 || '', 魔物: '' };
          刷详情(状态.选中地点);
        });
        inner.appendChild(dot);
      });
    }

    刷详情(默认选中());
    wrap.appendChild(inner);
    图壳.appendChild(wrap);
    上.appendChild(图壳);
    上.appendChild(详情);
    body.appendChild(上);

    /* 下部独立三栏：世界编年 / 传闻 / 委托 */
    const 下 = 元素('div', 'dmk-wd-info' + (状态.手机世界页 === '地图' ? ' dmk-hide-m' : ''));

    const w = s.世界;
    const 编 = 元素('section', 'dmk-zone' + (状态.手机世界页 !== '编年' ? ' dmk-hide-m' : ''));
    编.appendChild(标头('世界编年', '成长度 ' + w.成长度 + ' / 5', 'teal'));
    编.appendChild(行('迷宫之主', w.迷宫之主));
    编.appendChild(行('君主', w.君主));
    编.appendChild(行('营地', w.营地));
    const 已发 = Object.keys(w.节点).filter(function (k) { return w.节点[k] && w.节点[k].状态 !== '未触及'; });
    if (!已发.length) {
      编.appendChild(元素('div', 'dmk-empty', '还没有偏离开局的节点。'));
    } else {
      已发.forEach(function (k) {
        const it = w.节点[k];
        const 状态字 = it.状态 === true ? '已发生' : it.状态 === false ? '未发生' : it.状态 === 'changed' ? '走法不同' : '未触及';
        编.appendChild(行(k, 状态字 + (it.路径 ? ' · ' + it.路径 : '')));
      });
    }
    const 账名 = Object.keys(w.账本 || {});
    账名.forEach(function (k) {
      const it = w.账本[k] || {};
      编.appendChild(行(k, (it.连锁 || '') + (it.涉及节点 && it.涉及节点.length ? ' [' + it.涉及节点.join(' ') + ']' : '')));
    });

    const 闻 = 元素('section', 'dmk-zone' + (状态.手机世界页 !== '传闻·委托' ? ' dmk-hide-m' : ''));
    const 闻列 = (w.传闻 || []).filter(Boolean);
    闻.appendChild(标头('传闻', 闻列.length + ' / 4'));
    if (!闻列.length) 闻.appendChild(元素('div', 'dmk-empty', '今天没有新的传闻。'));
    else 闻列.forEach(function (t) { 闻.appendChild(元素('div', 'dmk-quote', t)); });

    const 委 = 元素('section', 'dmk-zone' + (状态.手机世界页 !== '传闻·委托' ? ' dmk-hide-m' : ''));
    const 委名 = Object.keys(s.委托 || {});
    委.appendChild(标头('委托', 委名.length + ' 项', 'red'));
    if (!委名.length) {
      委.appendChild(元素('div', 'dmk-empty', '没有在进行的委托。'));
    } else {
      委名.forEach(function (k) {
        const it = s.委托[k] || {};
        const card = 元素('div', 'dmk-quest');
        const t = 元素('div', 't');
        t.appendChild(元素('span', null, k));
        if (it.状态) t.appendChild(元素('span', it.状态 === '进行中' ? 'dmk-seal' : 'dmk-tag', it.状态));
        const parts = [it.委托人, it.目标, it.报酬, it.期限].filter(Boolean);
        card.appendChild(t);
        if (parts.length) card.appendChild(元素('div', 's', parts.join(' · ')));
        委.appendChild(card);
      });
    }

    下.appendChild(编);
    下.appendChild(闻);
    下.appendChild(委);
    body.appendChild(下);
  }

  /* ---- 4. 关系（保持原名，不塞委托） ---- */
  function 头像块(名) {
    const 址 = 头像地址(名);
    if (!址) return 元素('div', 'dmk-avatar', String(名).slice(0, 1));
    const d = 元素('div', 'dmk-avatar');
    const img = 元素('img');
    img.alt = 名;
    img.loading = 'lazy';
    img.addEventListener('error', function () { d.textContent = String(名).slice(0, 1); });
    img.src = 址;
    d.appendChild(img);
    return d;
  }

  function 页关系(s) {
    const 在场表 = s.在场 || {};
    const 在场 = Object.keys(在场表);
    if (在场.length) {
      const sec = 元素('section', 'dmk-rel-sec');
      sec.appendChild(标头('此刻在场', 在场.length + ' 人', 'red'));
      const g = 元素('div', 'dmk-rel-grid' + (在场.length === 1 ? ' is-solo' : ''));
      在场.forEach(function (k) {
        const it = 在场表[k] || {};
        const pInfo = (s.人物 || {})[k];
        const w = 元素('div', 'dmk-who is-here');
        w.appendChild(头像块(k));
        const info = 元素('div', 'info');
        const nm = 元素('div', 'nm');
        nm.appendChild(元素('span', null, k));
        if (pInfo) {
          const score = Number(pInfo.好感 || 0);
          nm.appendChild(元素('span', 'aff' + (score < 0 ? ' neg' : ''), (score >= 0 ? '+' : '') + score + (pInfo.同行 ? ' · 同行' : '')));
        }
        info.appendChild(nm);
        if (it.此刻状态) info.appendChild(元素('div', 'rel', it.此刻状态));
        if (it.心声) info.appendChild(元素('div', 'rel', '「' + it.心声 + '」'));
        w.appendChild(info);
        g.appendChild(w);
      });
      sec.appendChild(g);
      body.appendChild(sec);
    }

    const 名 = Object.keys(s.人物 || {});
    const sec = 元素('section', 'dmk-rel-sec');
    sec.appendChild(标头('已结识', 名.length + ' 人', 'teal'));
    if (!名.length) {
      sec.appendChild(元素('div', 'dmk-empty', '还没认识谁'));
    } else {
      const g = 元素('div', 'dmk-rel-grid' + (名.length === 1 ? ' is-solo' : ''));
      名.sort(function (a, b) {
        const ha = 在场表[a] ? 1 : 0, hb = 在场表[b] ? 1 : 0;
        if (ha !== hb) return hb - ha;
        return (s.人物[b].好感 || 0) - (s.人物[a].好感 || 0);
      }).forEach(function (k) {
        const it = s.人物[k] || {};
        const score = Number(it.好感 || 0);
        const w = 元素('div', 'dmk-who' + (在场表[k] ? ' is-here' : ''));
        w.appendChild(头像块(k));
        const info = 元素('div', 'info');
        const nm = 元素('div', 'nm');
        const leftNm = 元素('span', null, k);
        if (在场表[k]) leftNm.appendChild(元素('span', 'dmk-here-tag', '在场'));
        nm.appendChild(leftNm);
        nm.appendChild(元素('span', 'aff' + (score < 0 ? ' neg' : ''), (score >= 0 ? '+' : '') + score + (it.同行 ? ' · 同行' : '')));
        info.appendChild(nm);
        if (it.身份) info.appendChild(元素('div', 'rel', it.身份));
        if (it.关系) info.appendChild(元素('div', 'rel', it.关系));
        if (it.欲念) info.appendChild(元素('div', 'rel', '欲念：' + it.欲念));
        w.appendChild(info);
        g.appendChild(w);
      });
      sec.appendChild(g);
    }
    body.appendChild(sec);
  }

  /* ---- 5. 料理（与背包独立；做法表与菜名清单均来自 interaction.js） ---- */
  function 页料理(s) {
    body.appendChild(手机切页栏(['灶台', '图鉴'], 状态.手机料理页, function (x) {
      状态.手机料理页 = x; body.scrollTop = 0; 渲染();
    }));

    const 食材 = Object.keys(s.玩家.背包).filter(function (k) {
      const it = s.玩家.背包[k];
      return it && it.type === '食材' && Number(it.qty) > 0;
    });

    /* 上：灶台 + 现在能做（可点自动填入） */
    const 上 = 元素('div', 'dmk-ck-top' + (状态.手机料理页 !== '灶台' ? ' dmk-hide-m' : ''));
    const 灶 = 元素('section', 'dmk-slip');
    灶.appendChild(标头('灶台', '', 'red'));

    if (!食材.length) {
      灶.appendChild(元素('div', 'dmk-empty', '背包里没有食材，做不了菜。'));
      上.appendChild(灶);
    } else {
      function 下拉(标签, 项, 值) {
        const f = 元素('div', 'dmk-field');
        f.appendChild(元素('label', null, 标签));
        const sel = 元素('select');
        sel.setAttribute('aria-label', 标签);
        项.forEach(function (x) {
          const o = 元素('option', null, x);
          o.value = x;
          sel.appendChild(o);
        });
        sel.value = 项.includes(值) ? 值 : (项[0] || '');
        f.appendChild(sel);
        灶.appendChild(f);
        return sel;
      }
      const 主材 = 下拉('主材', 食材, 状态.灶台主材 || 食材[0]);
      const 辅材 = 下拉('辅材', ['无'].concat(食材), 状态.灶台辅材 || '无');
      const 做法 = 下拉('做法', 交互.做法清单, 状态.灶台做法 || 交互.做法清单[0]);
      const 预览 = 元素('div', 'dmk-cook-preview');
      const 发送 = 元素('button', 'dmk-btn', '填进输入框 →');
      发送.setAttribute('aria-label', '把这次做菜写进玩家输入框');

      function 当前消耗() {
        const 耗 = Object.create(null);
        if (主材.value) 耗[主材.value] = 1;
        if (辅材.value && 辅材.value !== '无') 耗[辅材.value] = (耗[辅材.value] || 0) + 1;
        return 耗;
      }
      function 刷新预览() {
        状态.灶台主材 = 主材.value;
        状态.灶台辅材 = 辅材.value;
        状态.灶台做法 = 做法.value;
        const 文本 = 交互.料理输入({
          主材: 主材.value,
          辅材: 辅材.value === '无' ? [] : [辅材.value],
          做法: 做法.value,
          消耗: 当前消耗(),
        });
        预览.textContent = 文本 || '选好主材与做法后显示线索行。';
        发送.disabled = !文本;
        return 文本;
      }
      [主材, 辅材, 做法].forEach(function (sel) { sel.addEventListener('change', 刷新预览); });
      刷新预览();

      交互.可点按(发送, function () {
        const 文本 = 刷新预览();
        if (!文本 || !交互.防重复('做菜:' + 文本, 800)) return;
        交互.写入输入框(文本, { 提示: '已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。' });
      });

      灶.appendChild(预览);
      灶.appendChild(发送);
      灶.appendChild(元素('p', 'dmk-cook-hint', '只把线索行写入输入框，不改任何变量。'));
      上.appendChild(灶);

      const 可做 = 交互.可做原作菜(食材, 交互.做法清单);
      const 能做 = 元素('section', 'dmk-zone');
      能做.appendChild(标头('原作菜推荐', '点选即填 · ' + 可做.length + ' 道（也可自由搭配原创菜）'));
      if (!可做.length) {
        能做.appendChild(元素('div', 'dmk-empty', '背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。'));
      } else {
        可做.forEach(function (x) {
          const btn = 元素('button', 'dmk-can');
          const left = 元素('div');
          left.appendChild(元素('b', null, x.菜名));
          left.appendChild(元素('span', null, x.主材 + ' · ' + x.做法));
          btn.appendChild(left);
          btn.appendChild(元素('em', null, '选用 →'));
          btn.addEventListener('click', function () {
            状态.灶台主材 = x.主材;
            状态.灶台做法 = x.做法;
            渲染();
          });
          能做.appendChild(btn);
        });
      }
      上.appendChild(能做);
    }
    body.appendChild(上);

    /* 下：动态原作菜单图鉴（已解锁加载 -s.webp 缩略图，失败回退原图，点击灯箱看原图）+ 原创菜 */
    const 图区 = 元素('section', 'dmk-zone' + (状态.手机料理页 !== '图鉴' ? ' dmk-hide-m' : ''));
    图区.style.marginTop = '18px';
    const 全菜 = 交互.原作菜清单();
    const 已原 = s.料理.图鉴.原作 || {};
    const 达成原 = 全菜.filter(function (k) { return !!已原[k]; }).length;
    图区.appendChild(标头('原作菜单图鉴', 达成原 + ' / ' + 全菜.length, 'teal'));
    const dg = 元素('div', 'dmk-dish-grid');
    全菜.forEach(function (名, i) {
      const it = 已原[名];
      const cell = 元素(it ? 'button' : 'div', 'dmk-dish' + (it ? ' done' : ''));
      if (it) {
        cell.type = 'button';
        cell.setAttribute('aria-label', '查看' + 名 + '大图');
        const thumb = 菜缩略图地址(名);
        const full = 菜原图地址(名);
        if (thumb || full) {
          const pic = 元素('span', 'dmk-dish-pic');
          const img = 元素('img');
          img.alt = 名;
          img.loading = 'lazy';
          img.decoding = 'async';
          let 回退过 = false;
          img.addEventListener('error', function () {
            if (!回退过 && full && img.src !== full) {
              回退过 = true;
              img.src = full;
              return;
            }
            pic.classList.add('is-err');
          });
          img.src = thumb || full;
          pic.appendChild(img);
          cell.appendChild(pic);
        }
        cell.addEventListener('click', function () { 开灯箱(名, it); });
      }
      const meta = 元素('span', 'dmk-dish-meta');
      meta.appendChild(元素('span', 'no', String(i + 1).padStart(2, '0')));
      meta.appendChild(元素('span', 'nm', 名));
      if (it) meta.appendChild(元素('span', 'st', (it.best || 1) + '★'));
      cell.appendChild(meta);
      dg.appendChild(cell);
    });
    图区.appendChild(dg);

    const 原创 = s.料理.图鉴.原创 || {};
    const 创名 = Object.keys(原创);
    const 创区 = 元素('div', 'dmk-zone');
    创区.style.marginTop = '20px';
    创区.appendChild(标头('原创菜', 创名.length + ' 道'));
    if (!创名.length) {
      创区.appendChild(元素('div', 'dmk-empty', '还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。'));
    } else {
      创名.forEach(function (k) {
        const it = 原创[k] || {};
        const 配方 = it.配方 || {};
        const 段 = [];
        if (it.best) 段.push(it.best + '★');
        if (配方.主材) {
          const 辅 = Array.isArray(配方.辅材) && 配方.辅材.length ? '（辅：' + 配方.辅材.join('、') + '）' : '';
          段.push(配方.主材 + (配方.做法 ? ' · ' + 配方.做法 : '') + 辅);
        }
        段.push('做过 ' + (it.times || 0) + ' 次');
        if (it.firstDate) 段.push('首作 ' + it.firstDate);
        创区.appendChild(行(k, 段.join(' · ')));
      });
    }
    图区.appendChild(创区);
    body.appendChild(图区);
  }

  /* ---- 料理 CG 原图灯箱 ---- */
  let 灯箱层 = null;
  function 关灯箱() {
    if (灯箱层 && 灯箱层.parentNode) 灯箱层.parentNode.removeChild(灯箱层);
    灯箱层 = null;
  }
  function 开灯箱(名, it) {
    关灯箱();
    const full = 菜原图地址(名);
    const thumb = 菜缩略图地址(名);
    灯箱层 = 元素('div', 'dmk-lightbox');
    灯箱层.setAttribute('role', 'dialog');
    灯箱层.setAttribute('aria-modal', 'true');
    灯箱层.setAttribute('aria-label', 名);
    灯箱层.addEventListener('click', function (e) {
      if (e.target === 灯箱层) 关灯箱();
    });

    const card = 元素('div', 'dmk-lb-card');
    const hd = 元素('div', 'dmk-lb-hd');
    const left = 元素('div');
    left.appendChild(元素('b', null, 名));
    const 副 = [];
    if (it && it.best) 副.push(it.best + '★');
    if (it && it.times) 副.push('做过 ' + it.times + ' 次');
    if (it && it.firstDate) 副.push(it.firstDate);
    if (副.length) left.appendChild(元素('small', null, 副.join(' · ')));
    const xBtn = 元素('button', 'dmk-ico');
    xBtn.setAttribute('aria-label', '关闭大图');
    xBtn.appendChild(静态图标('关'));
    xBtn.addEventListener('click', 关灯箱);
    hd.appendChild(left);
    hd.appendChild(xBtn);

    const imgWrap = 元素('div', 'dmk-lb-img');
    if (full || thumb) {
      const im = 元素('img');
      im.alt = 名;
      im.decoding = 'async';
      let 回退过 = false;
      im.addEventListener('error', function () {
        if (!回退过 && thumb && im.src !== thumb) {
          回退过 = true;
          im.src = thumb;
          return;
        }
        清空(imgWrap);
        imgWrap.appendChild(元素('div', 'dmk-lb-err', '原图加载失败'));
      });
      im.src = full || thumb;
      imgWrap.appendChild(im);
    } else {
      imgWrap.appendChild(元素('div', 'dmk-lb-err', '暂无对应菜图'));
    }

    card.appendChild(hd);
    card.appendChild(imgWrap);
    灯箱层.appendChild(card);
    root.appendChild(灯箱层);
  }

  /* ---- 设置弹窗 ---- */
  let 设置层 = null;
  let 设置主题Btn = null;
  function 刷新设置主题字() {
    if (设置主题Btn) 设置主题Btn.textContent = 状态.主题 === 'dark' ? '切回日间（素白）' : '切到夜间（石青）';
  }
  gear.addEventListener('click', function () {
    if (设置层) { 关设置(); return; }
    设置层 = 元素('div', 'dmk-set dmk-on');
    const hd = 元素('div', 'dmk-set-hd');
    hd.appendChild(元素('b', null, '设置'));
    const back = 元素('button', 'dmk-ico');
    back.setAttribute('aria-label', '返回');
    back.appendChild(静态图标('关'));
    back.addEventListener('click', 关设置);
    hd.appendChild(back);

    const bd = 元素('div', 'dmk-set-bd');
    const 行主 = 元素('div', 'dmk-row');
    行主.appendChild(元素('span', 'k', '外观'));
    设置主题Btn = 元素('button', 'dmk-btn is-ghost');
    刷新设置主题字();
    设置主题Btn.addEventListener('click', function () {
      应用主题(状态.主题 === 'dark' ? 'light' : 'dark', true);
      刷新设置主题字();
    });
    行主.appendChild(设置主题Btn);
    bd.appendChild(行主);

    const 开关 = 元素('button', 'dmk-switch' + (状态.骰子 ? ' dmk-on' : ''));
    开关.setAttribute('aria-label', '骰子开关');
    开关.setAttribute('aria-pressed', String(!!状态.骰子));
    交互.可点按(开关, function () {
      状态.骰子 = 设骰子开关(!状态.骰子);
      开关.classList.toggle('dmk-on', 状态.骰子);
      开关.setAttribute('aria-pressed', String(状态.骰子));
    });
    const 行骰 = 元素('div', 'dmk-row');
    行骰.appendChild(元素('span', 'k', '暗骰池'));
    行骰.appendChild(开关);
    bd.appendChild(行骰);

    bd.appendChild(行('图床', 'cloudflare-imgbed（自建）'));
    bd.appendChild(行('数据', 'MVU stat_data（只读）'));

    设置层.appendChild(hd);
    设置层.appendChild(bd);
    root.appendChild(设置层);
  });

  function 关设置() {
    if (设置层 && 设置层.parentNode) 设置层.parentNode.removeChild(设置层);
    设置层 = null;
    设置主题Btn = null;
  }

  /* ---- 订阅与双层生命周期（CHAT_CHANGED 隐藏/恢复 + pagehide/unload 彻底销毁） ---- */
  const 取消订阅 = 交互.订阅刷新(function () { if (状态.开 && !已隐藏 && !已销毁) 渲染(); });

  let 挂载角色键 = 读当前角色键(win);
  let 切聊解绑 = null;
  let 切聊重试计时 = null;
  let 切聊重试次数 = 0;

  function 设可见(可见) {
    if (已销毁) return;
    已隐藏 = !可见;
    root.style.display = 可见 ? '' : 'none';
    if (!可见) {
      if (状态.开) 开合(false);
      else 关设置();
    } else {
      摆放();
      if (状态.开) 渲染();
    }
  }

  function 绑切聊() {
    if (已销毁 || 切聊解绑) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || win.tavern_events;
    if (typeof eventOn !== 'function' || !ev || !ev.CHAT_CHANGED) {
      if (切聊重试次数 < 20) {
        切聊重试次数 += 1;
        切聊重试计时 = setTimeout(绑切聊, 500);
      }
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
    } catch (e) { /* 忽略 */ }
  }
  绑切聊();

  const 自身窗 = typeof window !== 'undefined' ? window : win;
  const 卸载处理 = function () { if (!已销毁) api.销毁(); };
  try { 自身窗.addEventListener('pagehide', 卸载处理, { once: true }); } catch (e) { /* 忽略 */ }
  try { 自身窗.addEventListener('unload', 卸载处理, { once: true }); } catch (e) { /* 忽略 */ }

  const api = {
    开: function () { 开合(true); },
    关: function () { 开合(false); },
    切换: function () { 开合(!状态.开); },
    刷新: 渲染,
    状态: 状态,
    销毁: function () {
      if (已销毁) return;
      已销毁 = true;
      try { 取消订阅(); } catch (e) { /* 忽略 */ }
      try { clearTimeout(切聊重试计时); 切聊重试计时 = null; } catch (e) { /* 忽略 */ }
      try { if (切聊解绑) { 切聊解绑(); 切聊解绑 = null; } } catch (e) { /* 忽略 */ }
      try { clearTimeout(缩放计时); if (缩放处理) win.removeEventListener('resize', 缩放处理); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener('mz-shell-close', 互斥关); } catch (e) { /* 忽略 */ }
      try { win.removeEventListener('mz-theme-change', 同步主题); } catch (e) { /* 忽略 */ }
      try { doc.removeEventListener('keydown', 键盘关处理); } catch (e) { /* 忽略 */ }
      try { 自身窗.removeEventListener('pagehide', 卸载处理); } catch (e) { /* 忽略 */ }
      try { 自身窗.removeEventListener('unload', 卸载处理); } catch (e) { /* 忽略 */ }
      关灯箱();
      关设置();
      try {
        const 提示 = doc.querySelector('.dmk-toast');
        if (提示 && 提示.parentNode) 提示.parentNode.removeChild(提示);
      } catch (e) { /* 忽略 */ }
      if (root.parentNode) root.parentNode.removeChild(root);
      try { delete win.__DMK_SHELL__; } catch (e) { win.__DMK_SHELL__ = undefined; }
      单例 = null;
    },
  };
  win.__DMK_SHELL__ = api;
  单例 = api;
  return api;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  挂载();
  挂载骰子();
}

export default 挂载;
