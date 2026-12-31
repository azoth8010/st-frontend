// ============================================================
// 迷宫饭 · 共享五页渲染器（玩家 / 背包 / 世界 / 关系 / 料理）
//
// 原生模式抽屉（#dmk-root）与沉浸模式主舞台（#dmk-immersion）
// 共用同一份渲染函数与语义化样式，杜绝双份维护。
//
// 约束（sillytavern-embedded-ui）：
//   · 模型/用户内容一律 textContent，不用 innerHTML 拼动态值
//   · 所有样式仅作用于 .dmk-pages-scope 内部，不污染宿主文档
//   · 只读 stat_data，动作只写入玩家输入框，不替玩家发送
// ============================================================

import { 格式化时刻, 格式化位置, 深度名 } from '../../adapter.js';
import * as 交互 from './interaction.js';
import { 地图配置, 地图仓库兜底, 菜缩略图地址, 菜原图地址 } from '../../map-config.js';
import { 挂载弹性图 } from './asset-resilience.js';
import { 播放音效 } from './audio.js';
import {
  校验头像URL,
  存自定义头像,
  恢复默认头像,
  解析角色头像,
  挂载角色头像图,
  自定义头像微提示,
} from './npc-avatars.js';

export const 主页表 = ['玩家', '背包', '世界', '关系', '料理'];

export const 里程碑表 = [
  ['M01', '首次独自解决一次遭遇'], ['M02', '首次做出绝品料理'],
  ['M03', '首次带全队活着回来'], ['M04', '首次识别魔物并记录'],
  ['M05', '首次复活他人'], ['M06', '死过一次并复活'],
  ['M07', '成为黄金之国国王'],
];

const 关图标SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

export const 页面样式 = `
/* ===== 共享五页组件（作用域：.dmk-pages-scope） ===== */
.dmk-pages-scope *{box-sizing:border-box;min-width:0}

/* 手机小切页（桌面隐藏） */
.dmk-mtabs{display:none;gap:6px;margin-bottom:12px;flex:0 0 auto}
.dmk-mtab{flex:1;min-height:36px;padding:6px 4px;border:1px solid var(--hairline-strong);
  background:var(--slip);color:var(--ink-2);font:700 13px var(--serif);cursor:pointer;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  -webkit-tap-highlight-color:transparent}
.dmk-mtab[aria-selected="true"]{background:var(--ribbon);color:var(--ribbon-ink);border-color:var(--ribbon)}

/* 尖锐斜切标头 & 细线排印 */
.dmk-rh{display:flex;align-items:center;justify-content:space-between;gap:10px;
  border-bottom:1px solid var(--hairline-strong);margin-bottom:10px}
.dmk-rh h3{margin:0;display:inline-flex;align-items:center;padding:4px 20px 4px 12px;
  background:var(--ribbon);color:var(--ribbon-ink);white-space:nowrap;flex:0 0 auto;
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

/* 1. 玩家：非对称三栏 */
.dmk-pl{display:grid;grid-template-columns:1fr 1.12fr 1fr;grid-template-rows:auto 1fr;
  grid-template-areas:"id stats right" "ail stats right";gap:14px 24px;align-items:start}
.dmk-pl-id{grid-area:id}
.dmk-pl-ail{grid-area:ail}
.dmk-pl-stats{grid-area:stats;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
.dmk-pl-right{grid-area:right;display:flex;flex-direction:column;gap:18px}
.dmk-stat-meta{display:flex;justify-content:space-between;align-items:baseline;gap:10px;
  padding:8px 10px;background:var(--tint);border-left:3px solid var(--crimson);
  font:600 12px var(--serif);color:var(--ink-2);white-space:nowrap}
.dmk-stat-meta b{color:var(--ink);font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}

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
.dmk-cell{padding:8px 6px;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:2px 6px;
  background:var(--tint);border-bottom:2px solid var(--hairline-strong)}
.dmk-cell .n{font:600 11.5px var(--serif);color:var(--ink-3);white-space:nowrap}
.dmk-cell .q{font:700 19px/1.2 var(--serif);color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}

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

/* 2. 背包（与料理独立） */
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

/* 3. 世界（默认迷宫剖面；前往与编年/传闻/委托彻底分离） */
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

/* 4. 关系（保持原名，不塞委托） */
.dmk-rel-sec+.dmk-rel-sec{margin-top:20px}
.dmk-rel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 20px}
.dmk-rel-grid.is-solo{grid-template-columns:minmax(0,560px)}
.dmk-who{display:flex;gap:16px;padding:14px 16px;background:var(--slip);box-shadow:var(--panel-shadow);
  border:1px solid var(--slip-border);border-left:4px solid var(--teal);align-items:center}
.dmk-who.is-here{border-left-color:var(--crimson)}
.dmk-here-tag{font:700 10.5px var(--serif);padding:1px 6px;margin-left:6px;transform:skewX(-10deg);
  background:var(--crimson);color:var(--crimson-ink);vertical-align:middle;white-space:nowrap}
.dmk-avatar{width:78px;height:84px;flex:0 0 78px;padding:0;border-top:0;border-bottom:0;
  background:var(--ribbon);color:var(--ribbon-ink);appearance:none;cursor:pointer;
  display:flex;align-items:center;justify-content:center;font:700 24px var(--serif);
  border-left:3px solid var(--teal);border-right:3px solid var(--teal);
  overflow:hidden;position:relative;-webkit-tap-highlight-color:transparent}
.dmk-who.is-here .dmk-avatar{border-left-color:var(--crimson);border-right-color:var(--crimson)}
.dmk-avatar img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.dmk-ava-media{width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}
.dmk-ava-badge{position:absolute;left:0;right:0;bottom:0;padding:1px 4px;
  background:rgba(12,18,22,.72);color:#f5f4f0;font:600 10px/1.35 var(--sans);
  text-align:center;letter-spacing:.04em;opacity:.84;pointer-events:none;
  transition:opacity 120ms,background 120ms}
.dmk-avatar[data-custom="1"] .dmk-ava-badge{background:var(--teal);color:var(--teal-ink);opacity:.94}
.dmk-avatar:hover .dmk-ava-badge,.dmk-avatar:focus-visible .dmk-ava-badge{background:var(--crimson);color:var(--crimson-ink);opacity:1}

/* 自定义角色头像编辑弹窗 */
.dmk-ava-scrim{position:fixed;inset:0;z-index:2147483646;pointer-events:auto;
  display:flex;align-items:center;justify-content:center;padding:20px;
  background:rgba(10,15,20,.68);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.dmk-ava-card{width:min(440px,100%);max-height:90dvh;overflow:auto;display:flex;flex-direction:column;
  background:var(--slip);color:var(--ink);border:1.5px solid var(--crimson);
  box-shadow:var(--panel-shadow)}
.dmk-ava-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:10px 14px;background:var(--slip);color:var(--ink);
  border-bottom:1px solid var(--hairline-strong)}
.dmk-ava-hd b{font:700 15px var(--serif);letter-spacing:.06em;display:block}
.dmk-ava-hd small{font:600 11.5px var(--sans);color:var(--ink-3);display:block;margin-top:2px}
.dmk-ava-bd{padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px}
.dmk-ava-top{display:flex;gap:14px;align-items:center}
.dmk-ava-prev{width:78px;height:84px;flex:0 0 78px;background:var(--ribbon);color:var(--ribbon-ink);
  display:flex;align-items:center;justify-content:center;font:700 24px var(--serif);
  border-left:3px solid var(--crimson);border-right:3px solid var(--crimson);overflow:hidden}
.dmk-ava-prev img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.dmk-ava-meta{flex:1;display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--ink-2);line-height:1.5}
.dmk-ava-status{font:600 12px/1.45 var(--sans);color:var(--ink-3)}
.dmk-ava-status.is-ok{color:var(--ok)}
.dmk-ava-status.is-err{color:var(--crimson)}
.dmk-ava-url{width:100%;min-height:40px;padding:8px 10px;border:1.5px solid var(--hairline-strong);
  background:var(--canvas);color:var(--ink);font:500 13.5px/1.3 var(--sans);border-radius:0}
.dmk-ava-url:focus{border-color:var(--crimson);outline:2px solid rgba(207,31,60,.28);outline-offset:0}
.dmk-ava-acts{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap}
.dmk-ava-notice{margin:0;padding-top:10px;border-top:1px dashed var(--hairline-strong);
  font:500 11.5px/1.55 var(--sans);color:var(--ink-3)}
.dmk-who .info{flex:1;min-width:0}
.dmk-who .nm{display:flex;align-items:baseline;justify-content:space-between;gap:8px;
  font:700 16px var(--serif)}
.dmk-who .aff{font:700 12px var(--serif);padding:1px 8px;transform:skewX(-10deg);
  background:var(--ok);color:#fff;white-space:nowrap}
.dmk-who .aff.neg{background:var(--crimson)}
.dmk-who .rel{margin-top:4px;font-size:13px;color:var(--ink-2);line-height:1.55;word-break:break-word}

/* 5. 料理（与背包独立）：灶台 + 动态菜单图鉴 */
.dmk-ck-top{display:grid;grid-template-columns:minmax(260px,1fr) minmax(240px,1.1fr);gap:24px;align-items:start}
.dmk-field{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;margin-bottom:10px}
.dmk-field label{font:700 12.5px var(--serif);color:var(--ink-2);white-space:nowrap}
.dmk-field select,.dmk-field input{width:100%;min-height:40px;padding:4px 36px 4px 12px;font-size:14.5px;
  font-family:var(--serif);font-weight:600;border-radius:0;white-space:nowrap;
  border:1.5px solid var(--hairline-strong);border-left:3.5px solid var(--teal);
  background-color:var(--canvas);color:var(--ink);cursor:pointer;
  transition:border-color 120ms,background-color 120ms}
.dmk-field select{appearance:none !important;-webkit-appearance:none !important;-moz-appearance:none !important;
  background-image:linear-gradient(45deg,transparent 50%,var(--crimson) 50%),linear-gradient(135deg,var(--crimson) 50%,transparent 50%),linear-gradient(var(--tint),var(--tint));
  background-position:calc(100% - 17px) 52%,calc(100% - 12px) 52%,100% 0;
  background-size:5px 5px,5px 5px,32px 100%;
  background-repeat:no-repeat}
.dmk-field select::-ms-expand{display:none}
.dmk-field select::picker-icon{display:none !important}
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
.dmk-dish .lk{font:600 10.5px/1.1 var(--sans);color:var(--ink-3);padding:2px 6px;
  border:1px dashed var(--hairline-strong);opacity:.78;white-space:nowrap;flex:0 0 auto;letter-spacing:.04em}

/* 料理 CG 大图灯箱 */
.dmk-lightbox{position:fixed;inset:0;z-index:2147483646;pointer-events:auto;
  display:flex;align-items:center;justify-content:center;padding:24px;
  background:rgba(12,18,22,.86);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.dmk-lb-card{position:relative;max-width:min(820px,94vw);max-height:90dvh;display:flex;flex-direction:column;
  background:var(--slip);color:var(--ink);border:1.5px solid var(--crimson);box-shadow:var(--panel-shadow);overflow:hidden}
.dmk-lb-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:10px 14px;background:var(--slip);color:var(--ink);
  border-bottom:1px solid var(--hairline-strong)}
.dmk-lb-hd b{font:700 15px var(--serif);letter-spacing:.08em}
.dmk-lb-hd small{font:600 12px var(--serif);opacity:.85;margin-left:8px}
.dmk-lb-x{width:34px;height:34px;flex:0 0 auto;border:1px solid currentColor;background:transparent;color:inherit;
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:.88}
.dmk-lb-x:hover{background:var(--crimson);border-color:var(--crimson);color:#fff;opacity:1}
.dmk-lb-x svg{width:16px;height:16px;display:block;pointer-events:none}
.dmk-lb-img{overflow:auto;display:flex;align-items:center;justify-content:center;background:var(--canvas);min-height:180px}
.dmk-lb-img img{display:block;max-width:100%;max-height:calc(90dvh - 58px);width:auto;height:auto}
.dmk-lb-err{padding:36px 24px;font:600 13.5px var(--serif);color:var(--ink-3)}

@media(max-width:759px){
  .dmk-pages-scope .dmk-mtabs{display:flex}
  .dmk-pages-scope .dmk-hide-m{display:none !important}
  .dmk-pages-scope .dmk-pl{grid-template-columns:1fr;grid-template-rows:auto;
    grid-template-areas:"id" "stats" "ail" "right";gap:14px}
  .dmk-pages-scope .dmk-avatar{width:66px;height:70px;flex:0 0 66px}
  .dmk-pages-scope .dmk-bag-grid,.dmk-pages-scope .dmk-wd-top,.dmk-pages-scope .dmk-wd-info,
  .dmk-pages-scope .dmk-rel-grid,.dmk-pages-scope .dmk-ck-top{grid-template-columns:1fr;gap:16px}
  .dmk-pages-scope .dmk-wd-info{margin-top:0;padding-top:0;border-top:0}
  .dmk-pages-scope .dmk-dish-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  .dmk-pages-scope .dmk-dish{padding:5px 7px;min-height:48px;gap:6px}
  .dmk-pages-scope .dmk-dish .lk{padding:1px 4px;font-size:10px}
  .dmk-pages-scope .dmk-dish-pic{width:44px;height:36px;flex:0 0 44px}
  .dmk-pages-scope .dmk-rel-grid.is-solo{grid-template-columns:1fr}
  .dmk-pages-scope .dmk-zoom-btn{min-width:30px;height:30px}
}
`;

/** 共享原图灯箱控制器。支持料理图鉴大图与故事内图鉴大图复用。 */
export function 创建灯箱控制器(opts) {
  const { root, 元素, 清空 } = opts;
  let 层 = null;

  function 关() {
    if (层 && 层.parentNode) 层.parentNode.removeChild(层);
    层 = null;
  }

  function 开(名, it) {
    关();
    播放音效('card_open');
    const 直链 = (it && typeof it.url === 'string' && it.url) ? it.url : '';
    const full = 直链 || 菜原图地址(名);
    const thumb = 直链 ? '' : 菜缩略图地址(名);
    层 = 元素('div', 'dmk-lightbox');
    层.setAttribute('role', 'dialog');
    层.setAttribute('aria-modal', 'true');
    层.setAttribute('aria-label', 名);
    层.addEventListener('click', function (e) {
      if (e.target === 层) 关();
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
    const xBtn = 元素('button', 'dmk-lb-x');
    xBtn.setAttribute('aria-label', '关闭大图');
    const ic = 元素('span');
    ic.style.display = 'inline-flex';
    ic.innerHTML = 关图标SVG;
    if (ic.firstChild) xBtn.appendChild(ic.firstChild);
    xBtn.addEventListener('click', 关);
    hd.appendChild(left);
    hd.appendChild(xBtn);

    const imgWrap = 元素('div', 'dmk-lb-img');
    if (full || thumb) {
      const im = 元素('img');
      im.alt = 名;
      im.decoding = 'async';
      挂载弹性图(im, full || thumb, {
        额外备用: thumb ? [thumb] : [],
        回调失败: function () {
          清空(imgWrap);
          imgWrap.appendChild(元素('div', 'dmk-lb-err', '原图加载失败'));
        },
      });
      imgWrap.appendChild(im);
    } else {
      imgWrap.appendChild(元素('div', 'dmk-lb-err', '暂无对应菜图'));
    }

    card.appendChild(hd);
    card.appendChild(imgWrap);
    层.appendChild(card);
    root.appendChild(层);
  }

  return {
    开灯箱: 开,
    关灯箱: 关,
    已开: function () { return !!层; },
  };
}

/** 创建五页共享渲染器。 */
export function 创建页面渲染器(ctx) {
  const { win, 容器, 状态, 请求渲染, 切页, 元素, 清空, 开灯箱 } = ctx;
  const 弹窗宿主 = ctx.根容器 || 容器;
  let 头像弹窗层 = null;

  function 关头像弹窗() {
    if (头像弹窗层 && 头像弹窗层.parentNode) 头像弹窗层.parentNode.removeChild(头像弹窗层);
    头像弹窗层 = null;
  }

  function 头像弹窗已开() {
    return !!头像弹窗层;
  }

  function 打开头像弹窗(名) {
    关头像弹窗();
    const info = 解析角色头像(名, win);
    const 当前态文案 = info.isCustom ? '已自定义' : (info.defaultUrl ? '内置默认图' : '首字占位');

    头像弹窗层 = 元素('div', 'dmk-ava-scrim dmk-pages-scope');
    头像弹窗层.setAttribute('role', 'dialog');
    头像弹窗层.setAttribute('aria-modal', 'true');
    头像弹窗层.setAttribute('aria-label', '自定义角色头像');
    头像弹窗层.addEventListener('click', function (e) {
      if (e.target === 头像弹窗层) 关头像弹窗();
    });

    const card = 元素('div', 'dmk-ava-card');
    const hd = 元素('div', 'dmk-ava-hd');
    const titleWrap = 元素('div');
    titleWrap.appendChild(元素('b', null, String(名) + ' · 自定义头像'));
    titleWrap.appendChild(元素('small', null, '当前：' + 当前态文案));
    const xBtn = 元素('button', 'dmk-lb-x');
    xBtn.type = 'button';
    xBtn.setAttribute('aria-label', '关闭编辑框');
    const ic = 元素('span');
    ic.style.display = 'inline-flex';
    ic.innerHTML = 关图标SVG;
    if (ic.firstChild) xBtn.appendChild(ic.firstChild);
    xBtn.addEventListener('click', 关头像弹窗);
    hd.appendChild(titleWrap);
    hd.appendChild(xBtn);

    const bd = 元素('div', 'dmk-ava-bd');
    const top = 元素('div', 'dmk-ava-top');
    const prev = 元素('div', 'dmk-ava-prev');
    const meta = 元素('div', 'dmk-ava-meta');
    meta.appendChild(元素('div', null, '输入图片地址（支持 https://、http://、/相对路径 或 data:image/）。'));
    const status = 元素('div', 'dmk-ava-status', '');
    meta.appendChild(status);
    top.appendChild(prev);
    top.appendChild(meta);
    bd.appendChild(top);

    let 预览令牌 = 0;
    function 设状态(文案, 类) {
      status.textContent = 文案 || '';
      status.className = 'dmk-ava-status' + (类 ? ' ' + 类 : '');
    }
    function 绘默认预览() {
      清空(prev);
      if (info.defaultUrl) {
        const fb = 元素('img');
        fb.alt = String(名);
        fb.decoding = 'async';
        挂载弹性图(fb, info.defaultUrl, {
          回调失败: function () { 清空(prev); prev.textContent = String(名 || '？').slice(0, 1); },
          win,
        });
        prev.appendChild(fb);
      } else {
        prev.textContent = String(名 || '？').slice(0, 1);
      }
    }
    function 刷预览(rawVal) {
      const tok = ++预览令牌;
      const raw = String(rawVal || '').trim();
      if (!raw) {
        绘默认预览();
        设状态(info.defaultUrl ? '当前留空，保存后将使用内置默认图' : '当前留空，保存后将显示首字占位', '');
        return;
      }
      const clean = 校验头像URL(raw);
      if (!clean) {
        绘默认预览();
        设状态('地址格式无效，请使用 http(s)://、/相对路径 或 data:image/', 'is-err');
        return;
      }
      const im = 元素('img');
      im.alt = String(名);
      im.decoding = 'async';
      im.referrerPolicy = 'no-referrer';
      im.setAttribute('data-avatar-source', 'custom-preview');
      let 已处理 = false;
      const 失败 = function () {
        if (tok !== 预览令牌 || 已处理) return;
        已处理 = true;
        绘默认预览();
        设状态('图片加载失败，保存后显示时将自动回退默认图或首字', 'is-err');
      };
      const 成功 = function () {
        if (tok !== 预览令牌 || 已处理) return;
        已处理 = true;
        设状态('预览正常', 'is-ok');
      };
      im.onerror = 失败;
      im.addEventListener('error', 失败);
      im.onload = 成功;
      im.addEventListener('load', 成功);
      清空(prev);
      prev.appendChild(im);
      im.src = clean;
      设状态('正在加载预览…', '');
    }

    const urlInput = 元素('input', 'dmk-ava-url');
    urlInput.type = 'text';
    urlInput.inputMode = 'url';
    urlInput.placeholder = 'https://.../avatar.webp 或 /user/images/npc.png';
    urlInput.value = info.customUrl;
    urlInput.setAttribute('aria-label', '角色头像图片地址');
    urlInput.addEventListener('input', function () { 刷预览(urlInput.value); });

    const acts = 元素('div', 'dmk-ava-acts');
    const resetBtn = 元素('button', 'dmk-btn is-ghost dmk-ava-reset', '恢复默认');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', function () {
      const res = 恢复默认头像(名, win);
      if (res.changed) {
        关头像弹窗();
        交互.轻提示('已恢复「' + 名 + '」默认头像');
      } else {
        urlInput.value = '';
        刷预览('');
        交互.轻提示('当前已为默认头像');
      }
    });

    const saveBtn = 元素('button', 'dmk-btn dmk-ava-save', '保存');
    saveBtn.type = 'button';
    function 提交保存() {
      const raw = String(urlInput.value || '').trim();
      if (!raw) {
        恢复默认头像(名, win);
        关头像弹窗();
        交互.轻提示('已恢复「' + 名 + '」默认头像');
        return;
      }
      const res = 存自定义头像(名, raw, win);
      if (!res.ok) {
        设状态('地址格式无效，请使用 http(s)://、/相对路径 或 data:image/', 'is-err');
        交互.轻提示('地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。');
        return;
      }
      关头像弹窗();
      交互.轻提示('已保存「' + 名 + '」自定义头像');
    }
    saveBtn.addEventListener('click', 提交保存);
    urlInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        提交保存();
      }
    });

    acts.appendChild(resetBtn);
    acts.appendChild(saveBtn);
    bd.appendChild(urlInput);
    bd.appendChild(acts);
    bd.appendChild(元素('p', 'dmk-ava-notice', 自定义头像微提示));

    card.appendChild(hd);
    card.appendChild(bd);
    头像弹窗层.appendChild(card);
    弹窗宿主.appendChild(头像弹窗层);
    刷预览(info.customUrl);
  }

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

  function 头像块(名) {
    const btn = 元素('button', 'dmk-avatar is-editable');
    btn.type = 'button';
    btn.title = '点击自定义头像';
    btn.setAttribute('aria-label', '自定义 ' + String(名) + ' 的头像');
    btn.setAttribute('data-npc-name', String(名));
    const media = 元素('span', 'dmk-ava-media');
    const info = 挂载角色头像图({
      容器: media,
      名,
      元素,
      清空,
      win,
      挂载弹性图,
      loading: 'lazy',
    });
    btn.setAttribute('data-npc-key', info.key || '');
    btn.setAttribute('data-custom', info.isCustom ? '1' : '0');
    btn.appendChild(media);
    const badge = 元素('span', 'dmk-ava-badge', info.isCustom ? '自定义' : '换图');
    badge.setAttribute('aria-hidden', 'true');
    btn.appendChild(badge);
    btn.addEventListener('click', function () { 打开头像弹窗(名); });
    return btn;
  }

  function 页玩家(s) {
    const p = s.玩家;
    const 血 = p.生命;
    容器.appendChild(手机切页栏(['状态', '装备·技能', '里程碑'], 状态.手机玩家页, function (x) {
      状态.手机玩家页 = x; 容器.scrollTop = 0; 请求渲染();
    }));

    const 格 = 元素('div', 'dmk-pl');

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
    容器.appendChild(格);
  }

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
      去灶.addEventListener('click', function () { 切页('料理'); });
      右.appendChild(去灶);
    }

    格.appendChild(左);
    格.appendChild(右);
    容器.appendChild(格);
  }

  function 页世界(s) {
    const isMaze = 状态.地图视图 !== '世界';
    容器.appendChild(手机切页栏(['地图', '编年', '传闻·委托'], 状态.手机世界页, function (x) {
      状态.手机世界页 = x; 容器.scrollTop = 0; 请求渲染();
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
        请求渲染();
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
    img.decoding = 'async';
    img.draggable = false;
    const 额外备 = (图.备用 || []).concat(isMaze ? [地图仓库兜底.迷宫] : [地图仓库兜底.世界]);
    挂载弹性图(img, 图.路径, {
      额外备用: 额外备,
      回调失败: function () {
        if (img.parentNode) img.parentNode.removeChild(img);
        inner.appendChild(元素('div', 'dmk-diag', '底图加载失败。请检查网络，或在设置中尝试「一键离线缓存」。'));
      },
      win,
    });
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
        播放音效('travel');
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
    容器.appendChild(上);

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
    容器.appendChild(下);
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
      容器.appendChild(sec);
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
        const w = 元素('div', 'dmk-who');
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
    容器.appendChild(sec);
  }

  function 页料理(s) {
    容器.appendChild(手机切页栏(['灶台', '图鉴'], 状态.手机料理页, function (x) {
      状态.手机料理页 = x; 容器.scrollTop = 0; 请求渲染();
    }));

    const 食材 = Object.keys(s.玩家.背包).filter(function (k) {
      const it = s.玩家.背包[k];
      return it && it.type === '食材' && Number(it.qty) > 0;
    });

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
        播放音效(文本.indexOf('｜原作｜') >= 0 ? 'cook_canon' : 'cook_orig');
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
            播放音效('recipe_pick');
            状态.灶台主材 = x.主材;
            状态.灶台做法 = x.做法;
            请求渲染();
          });
          能做.appendChild(btn);
        });
      }
      上.appendChild(能做);
    }
    容器.appendChild(上);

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
          挂载弹性图(img, thumb || full, {
            额外备用: (thumb && full && thumb !== full) ? [full] : [],
            回调失败: function () { pic.classList.add('is-err'); },
            win,
          });
          pic.appendChild(img);
          cell.appendChild(pic);
        }
        cell.addEventListener('click', function () { 开灯箱(名, it); });
      }
      const meta = 元素('span', 'dmk-dish-meta');
      meta.appendChild(元素('span', 'no', String(i + 1).padStart(2, '0')));
      meta.appendChild(元素('span', 'nm', 名));
      if (it) meta.appendChild(元素('span', 'st', (it.best || 1) + '★'));
      else meta.appendChild(元素('span', 'lk', '未解锁'));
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
    容器.appendChild(图区);
  }

  return {
    渲染页: function (页名, s) {
      if (页名 === '玩家') 页玩家(s);
      else if (页名 === '背包') 页背包(s);
      else if (页名 === '世界') 页世界(s);
      else if (页名 === '关系') 页关系(s);
      else 页料理(s);
    },
    页玩家,
    页背包,
    页世界,
    页关系,
    页料理,
    标头,
    行,
    关头像弹窗,
    头像弹窗已开,
  };
}
