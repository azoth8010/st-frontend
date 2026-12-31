// ============================================================
// 赛博武侠 · v9 潮流工业风样式（暗墨 / 素纸双主题）
// 严格执行：
//   · 零全局 :root，所有样式限定在 #cwx-root 与 #cwx-combat-dock 内
//   · 桌面端悬浮球 + 可展开大面板（均支持拖拽，严禁侧滑抽屉）
//   · 移动端 <=640px 仅悬浮球可拖拽，面板固定居中不可拖拽，7 页签等分无横滚
//   · Noto Sans SC / Noto Serif SC 优先，强杀 text-shadow，收细小号粗字
//   · 彻底移除页签选中态红色底横线
//   · 女侠客剪影身高对齐：object-position: 60% 20%; transform: translateY(4.4%)
//   · 战斗快捷条与赌命骰独立停靠在酒馆输入框上方
// ============================================================

export const STYLE_ID = 'cwx-v9-style';
const LEGACY_STYLE_ID = 'cwx-v8-style';

export const CWX_CSS = `
#cwx-root{
  --bg:#08090b;--bg-2:#0f1216;--bg-3:#14181e;--top:#050608;
  --ink:#f3f4f1;--ink-2:#c9d1d7;--ink-3:#8b97a2;
  --line:rgba(243,244,241,.14);--line-strong:rgba(243,244,241,.36);
  --lime:#d4ff00;--lime-ink:#07080a;--cyan:#00e0cf;--red:#e61e2a;--amber:#f59e0b;--purple:#b06cff;
  --tab-on-bg:#d4ff00;--tab-on-ink:#07080a;
  --sans:"Noto Sans SC","HarmonyOS Sans SC","MiSans","PingFang SC","Source Han Sans SC","DengXian","Microsoft YaHei",sans-serif;
  --serif:"Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif;
  --mono:"Cascadia Mono","JetBrains Mono","Consolas","Noto Sans SC","PingFang SC",sans-serif;
  position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:var(--sans);font-size:13px;line-height:1.5;color:var(--ink);
  box-sizing:border-box;
  -webkit-font-smoothing:antialiased;
}
#cwx-root[data-theme="paper"]{
  --bg:#f2f0ea;--bg-2:#e6e3da;--bg-3:#faf9f6;--top:#0c0e11;
  --ink:#111316;--ink-2:#31373d;--ink-3:#5a636c;
  --line:rgba(17,19,22,.14);--line-strong:rgba(17,19,22,.42);
  --lime:#d4ff00;--lime-ink:#07080a;--cyan:#008c84;--red:#cf1723;--amber:#b45309;--purple:#7b3fe4;
  --tab-on-bg:#d4ff00;--tab-on-ink:#07080a;
}
#cwx-root *,#cwx-root *::before,#cwx-root *::after,
#cwx-combat-dock *,#cwx-combat-dock *::before,#cwx-combat-dock *::after{
  box-sizing:border-box;
  text-shadow:none !important;
}

/* 切角悬浮徽章球（侠 / CWX） */
#cwx-orb{
  position:fixed;width:54px;height:54px;pointer-events:auto;cursor:grab;
  background:#050608;color:#f3f4f1;border:1px solid rgba(243,244,241,.4);
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  box-shadow:0 8px 24px rgba(0,0,0,.52);user-select:none;-webkit-user-select:none;touch-action:none;
  transition:transform .12s,border-color .15s;
}
#cwx-orb::before{content:"";position:absolute;top:0;left:0;width:100%;height:3px;background:#e61e2a}
#cwx-orb::after{content:"";position:absolute;bottom:4px;left:4px;width:6px;height:6px;background:#d4ff00}
#cwx-orb:hover{border-color:#d4ff00}
#cwx-orb:active{cursor:grabbing;transform:scale(.95)}
#cwx-orb .cwx-orb-zh{font:700 18px/1 var(--serif);color:#f3f4f1;letter-spacing:0}
#cwx-orb .cwx-orb-en{font:600 10px/1 var(--mono);color:#d4ff00;letter-spacing:.08em}

/* 可展开大面板（非侧滑抽屉，桌面端可拖拽） */
#cwx-panel{
  position:fixed;pointer-events:auto;display:none;flex-direction:column;
  width:min(940px,94vw);height:min(680px,88vh);
  background:var(--bg);color:var(--ink);
  border:1px solid var(--line-strong);
  box-shadow:0 24px 64px rgba(0,0,0,.68);
  overflow:hidden;border-radius:0;
}
#cwx-panel.is-open{display:flex}

/* 顶栏：极简高反差工业标尺，桌面端作为拖拽手柄 */
.cwx-top{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  background:#050608;color:#f3f4f1;
  border-bottom:1px solid rgba(243,244,241,.16);
  padding:0 12px 0 0;min-height:42px;cursor:move;user-select:none;touch-action:none;
}
.cwx-top-meta{display:flex;align-items:center;gap:12px;min-width:0;flex:1;font-size:12.5px}
.cwx-clock{
  background:#f3f4f1;color:#050608;padding:10px 18px 10px 14px;
  clip-path:polygon(0 0,100% 0,calc(100% - 11px) 100%,0 100%);
  font:600 12.5px/1 var(--mono);font-variant-numeric:tabular-nums;
  white-space:nowrap;flex-shrink:0;letter-spacing:.03em;
}
.cwx-loc{
  display:flex;align-items:baseline;gap:8px;min-width:0;overflow:hidden;
  font:500 12.5px/1.2 var(--sans);letter-spacing:.03em;white-space:nowrap;
}
.cwx-loc-area{color:#9ca8b3;font-weight:400;overflow:hidden;text-overflow:ellipsis}
.cwx-env{
  display:flex;align-items:center;gap:10px;white-space:nowrap;flex-shrink:0;
  font:400 12px/1.2 var(--sans);color:#aeb8c0;
}
.cwx-sec{display:inline-flex;align-items:center;gap:5px;font-weight:500;color:#f3f4f1}
.cwx-sec::before{content:"";width:7px;height:7px;background:#00e0cf;transform:rotate(45deg);display:inline-block}
.cwx-sec.is-alert::before{background:#e61e2a}
.cwx-sec.is-alert{color:#ff5c66}
.cwx-combat-pill{
  display:none;align-items:center;padding:2px 7px;background:#e61e2a;color:#fff;
  font:500 11.5px/1.2 var(--sans);letter-spacing:.04em;white-space:nowrap;flex-shrink:0;
}
#cwx-root[data-combat="1"] .cwx-combat-pill{display:inline-flex}
.cwx-top-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.cwx-tbtn{
  appearance:none;cursor:pointer;padding:5px 10px;min-height:28px;
  border:1px solid rgba(243,244,241,.28);background:transparent;color:#f3f4f1;
  font:400 12px/1 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-tbtn:hover{border-color:#d4ff00;color:#d4ff00}

/* 7 页签导航：彻底无选中态红线，干净酸柠实色块 */
.cwx-nav{
  display:flex;align-items:stretch;gap:0;
  background:var(--bg-2);border-bottom:1px solid var(--line-strong);
  padding:0;min-height:38px;
}
.cwx-tab{
  appearance:none;cursor:pointer;border:0;border-right:1px solid var(--line);
  background:transparent;color:var(--ink-3);
  padding:0 16px;min-height:38px;font:400 13px/1 var(--sans);
  display:inline-flex;align-items:center;gap:6px;white-space:nowrap;
  border-radius:0;transition:background .12s,color .12s;
}
.cwx-tab .cwx-tn{font:400 12px/1 var(--mono);opacity:.72}
.cwx-tab:hover{color:var(--ink);background:var(--bg-3)}
.cwx-tab.is-on{background:var(--tab-on-bg);color:var(--tab-on-ink);font-weight:600}
.cwx-tab.is-on .cwx-tn{opacity:1;color:var(--tab-on-ink);font-weight:600}

/* 主滚动区：真正 4px 极细无箭头滚动条（仅 Firefox 降级用标准属性，避免 Chromium 121+ 禁用 ::-webkit-scrollbar） */
.cwx-body{
  flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:16px;
  display:flex;flex-direction:column;
}
@supports not selector(::-webkit-scrollbar){
  .cwx-body,.cwx-map-scroll{scrollbar-width:thin;scrollbar-color:rgba(230,30,42,.65) transparent}
}
.cwx-body::-webkit-scrollbar,.cwx-map-scroll::-webkit-scrollbar{width:4px;height:4px}
.cwx-body::-webkit-scrollbar-button,.cwx-map-scroll::-webkit-scrollbar-button{display:none;width:0;height:0}
.cwx-body::-webkit-scrollbar-track,.cwx-map-scroll::-webkit-scrollbar-track{background:transparent}
.cwx-body::-webkit-scrollbar-corner,.cwx-map-scroll::-webkit-scrollbar-corner{background:transparent}
.cwx-body::-webkit-scrollbar-thumb,.cwx-map-scroll::-webkit-scrollbar-thumb{background:rgba(230,30,42,.65)}
.cwx-body::-webkit-scrollbar-thumb:hover,.cwx-map-scroll::-webkit-scrollbar-thumb:hover{background:var(--red)}

/* Swiss 潮牌信息带（全 7 页统一节头语言） */
.cwx-band{display:flex;flex-direction:column;gap:10px;min-width:0}
.cwx-band + .cwx-band{margin-top:16px}
.cwx-band-hd{
  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
  padding-bottom:6px;border-bottom:2px solid var(--ink);
}
.cwx-bh-l{display:flex;align-items:center;gap:8px;min-width:0}
.cwx-bh-idx{
  padding:2px 6px;background:var(--ink);color:var(--bg);
  font:600 11px/1.2 var(--mono);letter-spacing:.05em;flex-shrink:0;
}
.cwx-bh-t{font:600 13.5px/1.2 var(--sans);letter-spacing:.06em;color:var(--ink)}
.cwx-bh-meta{font:400 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-bh-meta.is-warn{color:var(--red);font-weight:500}

/* 通用块与控件 */
.cwx-card{background:var(--bg-2);border-left:2px solid var(--line-strong);padding:11px 12px;min-width:0}
.cwx-muted{color:var(--ink-3);font-size:12px;line-height:1.45}
.cwx-chip{
  appearance:none;cursor:pointer;padding:4px 10px;min-height:28px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink-2);
  font:400 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-chip:hover{border-color:var(--ink);color:var(--ink)}
.cwx-chip.is-on{background:var(--lime);border-color:var(--lime);color:var(--lime-ink);font-weight:600}
#cwx-root[data-theme="paper"] .cwx-chip.is-on{background:#111316;border-color:#111316;color:#d4ff00}
.cwx-btn{
  appearance:none;cursor:pointer;padding:6px 12px;min-height:32px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink);
  font:500 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-btn:hover{border-color:var(--cyan);color:var(--cyan)}
.cwx-btn.is-lime{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600}
.cwx-btn.is-lime:hover{background:#e3ff54;color:#07080a}
.cwx-btn:disabled{opacity:.48;cursor:not-allowed}

/* 01 玩家页：左右严格等高齐平，彻底消除底部空区 */
.cwx-player-grid{
  flex:1;display:grid;grid-template-columns:316px minmax(0,1fr);gap:18px;
  align-items:stretch;min-height:0;
}
.cwx-poster{
  position:relative;min-height:500px;background:#050608;color:#f3f4f1;
  border:1px solid var(--line-strong);overflow:hidden;
  display:flex;flex-direction:column;justify-content:space-between;padding:18px 18px 16px;
}
.cwx-poster-grid-bg{
  position:absolute;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(243,244,241,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(243,244,241,.045) 1px,transparent 1px);
  background-size:28px 28px;
}
.cwx-poster-sil{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  object-position:56% 18%;opacity:.92;pointer-events:none;z-index:1;
}
/* 女侠客剪影身高对齐男侠客 */
.cwx-poster-sil.is-female{
  object-position:60% 20%;
  transform:translateY(4.4%);
}
.cwx-poster-vig{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(5,6,8,.88) 0%,rgba(5,6,8,.08) 22%,rgba(5,6,8,0) 54%,rgba(5,6,8,.22) 72%,rgba(5,6,8,.94) 100%);
}
.cwx-poster-slash{
  position:absolute;inset:0;z-index:3;pointer-events:none;
  background:linear-gradient(127deg,transparent 49.55%,#e61e2a 49.75%,#e61e2a 50.15%,transparent 50.35%);
}
.cwx-poster-realm-svg{
  position:absolute;left:10px;top:128px;width:72px;height:224px;z-index:4;pointer-events:none;
  opacity:.95;
}
.cwx-poster-top,.cwx-poster-bot{position:relative;z-index:5}
.cwx-poster-kicker{
  display:inline-flex;align-items:center;gap:6px;
  padding:2px 7px;background:#d4ff00;color:#050608;
  font:600 11px/1.25 var(--mono);letter-spacing:.08em;
}
.cwx-poster-name{font:700 34px/1.12 var(--sans);color:#f3f4f1;margin:10px 0 8px;letter-spacing:.03em;overflow-wrap:anywhere;word-break:break-word}
.cwx-poster-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cwx-pbadge{padding:2px 8px;background:#e61e2a;color:#fff;font:500 12px/1.3 var(--sans)}
.cwx-pbadge.is-ghost{background:rgba(5,6,8,.72);border:1px solid rgba(243,244,241,.38);color:#f3f4f1;font-weight:400}
.cwx-poster-meta{margin-top:6px;font:400 12px/1.3 var(--sans);color:#aeb8c0;overflow-wrap:anywhere;word-break:break-word}
.cwx-poster-pow{text-align:right;margin-bottom:12px}
.cwx-poster-pow-l{font:400 11.5px/1.2 var(--mono);color:#b9c3cb;letter-spacing:.08em}
.cwx-poster-pow-v{font:700 54px/.95 var(--mono);color:#f3f4f1;letter-spacing:-.03em;margin-top:3px;font-variant-numeric:tabular-nums}
.cwx-poster-pow-d{font:400 12px/1.3 var(--mono);color:#d4ff00;margin-top:5px}
.cwx-poster-ft{
  display:grid;grid-template-columns:1fr 1fr;gap:10px;
  padding-top:10px;border-top:1px solid rgba(243,244,241,.28);
}
.cwx-poster-ft small{display:block;font:400 11.5px/1.2 var(--sans);color:#aeb8c0}
.cwx-poster-ft b{display:block;margin-top:2px;font:700 18px/1.2 var(--mono);color:#f3f4f1;font-variant-numeric:tabular-nums}
.cwx-poster-ft > div:last-child{text-align:right}

.cwx-right-stack{display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-width:0}
.cwx-right-stack .cwx-band + .cwx-band{margin-top:0}
.cwx-debuffs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px}
.cwx-debuff{padding:2px 8px;border:1px solid var(--red);color:var(--red);font:500 12px/1.3 var(--sans)}
#cwx-root[data-theme="ink"] .cwx-debuff{color:#ff5c66}

/* 01 五维属性：去套娃小框，底线 + 超大等宽数字 */
.cwx-stats-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.cwx-stat-box{padding:6px 0 4px;border-bottom:1px solid var(--line);min-width:0}
.cwx-stat-l{font:400 12px/1.2 var(--sans);color:var(--ink-3)}
.cwx-stat-v{font:700 28px/1 var(--mono);color:var(--ink);margin-top:4px;font-variant-numeric:tabular-nums;letter-spacing:-.02em}

/* 02 气血与义体红线：保留彩虹血条，高反差斜切遥测刻度条 */
.cwx-gauges{display:flex;flex-direction:column;gap:9px}
.cwx-g-row{display:grid;grid-template-columns:64px minmax(0,1fr) minmax(76px,auto);gap:12px;align-items:center}
.cwx-g-l{font:400 12.5px/1 var(--sans);color:var(--ink-2)}
.cwx-g-track{
  height:11px;position:relative;overflow:hidden;transform:skewX(-24deg);
  background-color:var(--bg-2);
  background-image:repeating-linear-gradient(90deg,transparent 0 18%,rgba(128,128,128,.22) 18% calc(18% + 1px));
  border:1px solid var(--line);
}
.cwx-g-fill{height:100%;transition:width .24s ease}
.cwx-g-fill.is-hp{background:#e61e2a}
.cwx-g-fill.is-mp{background:#00d4c6}
.cwx-g-fill.is-sp{background:#a663ff}
.cwx-g-fill.is-stm{background:var(--ink)}
.cwx-g-fill.is-load{background:repeating-linear-gradient(-45deg,#d4ff00 0 6px,#12151a 6px 12px)}
.cwx-g-fill.is-load.is-high{background:repeating-linear-gradient(-45deg,#e61e2a 0 6px,#12151a 6px 12px)}
.cwx-g-val{text-align:right;font:400 12.5px/1 var(--mono);color:var(--ink);white-space:nowrap;font-variant-numeric:tabular-nums}
.cwx-g-val b{font-weight:600}

/* 四槽义体与外置装备速览：平面底块 + 左侧标识条 */
.cwx-cyber-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px}
.cwx-cyber-slot{padding:8px 10px;background:var(--bg-2);border-left:2px solid var(--line-strong);min-width:0}
.cwx-cyber-slot.is-used{border-left-color:var(--lime)}
#cwx-root[data-theme="paper"] .cwx-cyber-slot.is-used{border-left-color:#111316}
.cwx-cyber-slot small{display:block;font:400 11px/1.2 var(--mono);color:var(--ink-3);letter-spacing:.05em}
.cwx-cyber-slot b{display:block;margin-top:4px;font:400 13px/1.35 var(--sans);color:var(--ink);overflow-wrap:anywhere;word-break:break-word}
.cwx-cyber-slot.is-used b{font-weight:500}

.cwx-eq-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 10px}
.cwx-eq-tile{padding:8px 10px;background:var(--bg-2);border-top:1px solid var(--line);min-width:0}
.cwx-eq-tile small{display:block;font:400 11px/1.2 var(--mono);color:var(--ink-3)}
.cwx-eq-tile b{display:block;margin-top:4px;font:500 12.5px/1.35 var(--sans);color:var(--ink);overflow-wrap:anywhere;word-break:break-word}

/* 02 武囊 */
.cwx-skill-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cwx-prog{height:5px;background:var(--bg);border:1px solid var(--line);margin-top:7px;overflow:hidden;transform:skewX(-18deg)}
.cwx-prog>i{display:block;height:100%;background:var(--cyan)}
.cwx-bag-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px}
.cwx-bag-item{
  display:flex;justify-content:space-between;align-items:flex-start;gap:10px;
  padding:9px 11px;background:var(--bg-2);border-left:2px solid var(--line-strong);
  min-width:0;overflow-wrap:anywhere;word-break:break-word;
}
.cwx-bag-item>div{min-width:0;flex:1}
.cwx-bag-item b{font-weight:500;color:var(--ink)}
.cwx-bag-qty{font:600 13px/1.3 var(--mono);color:var(--lime);white-space:nowrap;flex-shrink:0}
#cwx-root[data-theme="paper"] .cwx-bag-qty{color:#111316}
.cwx-search{
  width:220px;max-width:100%;min-height:30px;padding:4px 9px;
  border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);
  font:400 12px/1.3 var(--sans);border-radius:0;
}

/* 03 据点 */
.cwx-base-bar{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  padding:6px 0 12px;border-bottom:2px solid var(--ink);margin-bottom:14px;
}
.cwx-base-metrics{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap}
.cwx-base-metrics b{font:700 24px/1 var(--mono);color:var(--ink);font-variant-numeric:tabular-nums}
.cwx-base-metrics .is-inc b{color:var(--lime)}
#cwx-root[data-theme="paper"] .cwx-base-metrics .is-inc b{color:#008c84}
.cwx-help-tip{
  display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;
  border:1px solid var(--line-strong);font:600 11px/1 var(--mono);color:var(--ink-3);
  cursor:help;border-radius:50%;margin-left:4px;
}
.cwx-base-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.cwx-base-card{background:var(--bg-2);border-top:2px solid var(--line-strong);overflow:hidden;display:flex;flex-direction:column}
.cwx-base-art{
  position:relative;aspect-ratio:16/6.5;background:#050608;
  border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:center;overflow:hidden;
}
.cwx-base-art img{width:100%;height:100%;object-fit:cover;position:relative;z-index:2}
.cwx-base-art-tag{
  position:absolute;top:8px;left:8px;z-index:3;padding:2px 7px;
  background:rgba(5,6,8,.88);border:1px solid rgba(243,244,241,.28);color:#f3f4f1;font:500 11.5px/1.2 var(--mono);
}
.cwx-base-art-st{
  position:absolute;top:8px;right:8px;z-index:3;padding:2px 7px;
  background:#d4ff00;color:#07080a;font:600 11.5px/1.2 var(--sans);
}
.cwx-base-art-st.is-fix{background:#f59e0b;color:#07080a}
.cwx-base-art-ph{font:400 12px/1.2 var(--mono);color:#7f8c96;letter-spacing:.08em}
.cwx-base-body{padding:11px 12px;display:flex;flex-direction:column;gap:6px;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-base-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
.cwx-base-head b{font:600 15px/1.3 var(--sans);color:var(--ink)}
.cwx-base-inc{font:600 12px/1.2 var(--mono);color:var(--cyan)}
.cwx-base-funcs{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-top:4px;font:400 12px/1.2 var(--sans);color:var(--ink-3)}
.cwx-base-funcs .is-on{color:var(--cyan);font-weight:500}

/* 04 舆图 */
.cwx-map-grid{display:grid;grid-template-columns:minmax(0,1fr) 272px;gap:14px;align-items:start}
.cwx-map-wrap{border:1px solid var(--line-strong);background:#050608;overflow:hidden;min-width:0}
.cwx-map-toolbar{
  display:flex;align-items:center;justify-content:space-between;gap:6px 8px;flex-wrap:wrap;
  padding:7px 10px;background:#090c10;border-bottom:1px solid rgba(243,244,241,.16);color:#f3f4f1;
}
.cwx-map-title{white-space:nowrap;flex-shrink:0;font:600 12.5px/1.2 var(--sans);letter-spacing:.04em}
.cwx-map-scroll{overflow:auto;max-height:460px;position:relative;-webkit-overflow-scrolling:touch}
.cwx-map-canvas{position:relative;width:100%;transition:width .16s ease}
.cwx-map-canvas img{display:block;width:100%;height:auto;pointer-events:none}
#cwx-root[data-theme="paper"] .cwx-map-canvas img{filter:brightness(1.06) contrast(.96)}
.cwx-city-dot{
  position:absolute;transform:translate(-50%,-50%);appearance:none;background:none;border:0;
  padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;z-index:3;
}
.cwx-city-dot.is-cur{z-index:5}
.cwx-city-dot.is-sel{z-index:6}
.cwx-city-dot .cwx-dot{
  width:12px;height:12px;background:#00e0cf;border:2px solid #050608;
  transform:rotate(45deg);transition:transform .14s,background .14s;
}
.cwx-city-dot.is-cur .cwx-dot{background:#e61e2a;transform:rotate(45deg) scale(1.2)}
.cwx-city-dot.is-sel .cwx-dot{background:#d4ff00;transform:rotate(45deg) scale(1.32)}
.cwx-city-dot span{
  padding:1px 5px;background:rgba(5,6,8,.9);border:1px solid rgba(243,244,241,.28);
  color:#f3f4f1;font:500 11.5px/1.2 var(--sans);white-space:nowrap;
}
.cwx-city-dot.is-sel span{background:#d4ff00;color:#07080a;border-color:#d4ff00;font-weight:600}
.cwx-city-pills{
  display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px;
  background:var(--bg-2);border-top:1px solid var(--line);
}
.cwx-city-pill{
  appearance:none;cursor:pointer;padding:3px 8px;min-height:26px;
  border:1px solid var(--line-strong);background:var(--bg-3);color:var(--ink-2);
  font:400 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-city-pill.is-cur{border-color:var(--red);color:var(--red)}
#cwx-root[data-theme="ink"] .cwx-city-pill.is-cur{color:#ff5c66}
.cwx-city-pill.is-sel{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600}
.cwx-city-panel{
  background:var(--bg-2);border-top:2px solid var(--ink);padding:13px;
  display:flex;flex-direction:column;gap:8px;min-width:0;overflow-wrap:anywhere;word-break:break-word;
}
.cwx-city-panel h3{margin:0;font:700 22px/1.2 var(--sans);letter-spacing:.03em}

/* 05 人物与势力 */
.cwx-npc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px}
.cwx-npc-card{background:var(--bg-2);border-left:2px solid var(--line-strong);padding:11px 12px;display:flex;flex-direction:column;gap:8px}
.cwx-npc-card.is-here{border-left-color:var(--lime)}
#cwx-root[data-theme="paper"] .cwx-npc-card.is-here{border-left-color:#111316}
.cwx-npc-top{display:flex;gap:10px;align-items:flex-start}
.cwx-npc-ava{
  width:52px;height:52px;flex:0 0 52px;background:#050608;border:1px solid var(--line-strong);
  position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;
}
.cwx-npc-ava img{width:100%;height:100%;object-fit:cover;position:relative;z-index:2}
.cwx-npc-ava span{font:700 20px/1 var(--serif);color:#f3f4f1;position:absolute;z-index:1}
.cwx-npc-head{flex:1;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-npc-title{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.cwx-npc-title b{font-weight:600;color:var(--ink)}
.cwx-pin-btn{
  appearance:none;cursor:pointer;padding:2px 8px;min-height:24px;flex-shrink:0;white-space:nowrap;
  border:1px solid var(--line-strong);background:transparent;color:var(--ink-3);
  font:500 11.5px/1 var(--sans);
}
.cwx-pin-btn.is-on{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600}
.cwx-priv{border-top:1px dashed var(--line);padding-top:6px}
.cwx-priv summary{cursor:pointer;font:500 12px/1.4 var(--sans);color:var(--ink-3);user-select:none}
.cwx-priv-body{margin-top:6px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font:400 12px/1.4 var(--sans)}
.cwx-priv-body > :nth-child(3){grid-column:1 / -1;overflow-wrap:anywhere;word-break:break-word}
.cwx-fac-table{display:flex;flex-direction:column;gap:6px}
.cwx-fac-row{
  position:relative;overflow:hidden;background:var(--bg-2);border-left:2px solid var(--cyan);
  padding:8px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:6px 10px;
  text-align:left;
}
.cwx-fac-row.is-bad{border-left-color:var(--red)}
.cwx-fac-bar{position:absolute;left:0;top:0;bottom:0;background:rgba(0,224,207,.14);pointer-events:none;z-index:1}
.cwx-fac-bar.is-bad{background:rgba(230,30,42,.16)}
.cwx-fac-row>span,.cwx-fac-row>div:not(.cwx-fac-bar){position:relative;z-index:2}
.cwx-fac-row>div:not(.cwx-fac-bar){min-width:0;flex:1 1 140px;margin-right:auto;text-align:left;overflow-wrap:anywhere;word-break:break-word}
.cwx-fac-row>div b{font-weight:500}
.cwx-fac-row>span{white-space:nowrap;flex-shrink:0;margin-left:auto;font:400 12px/1.2 var(--mono)}

/* 06 任务与暗流 */
.cwx-track{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cwx-track-step{
  display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;
  padding:11px 6px;background:var(--bg-2);border-top:2px solid var(--line);
}
.cwx-track-step b{font:500 12.5px/1.3 var(--sans)}
.cwx-diamond{width:16px;height:16px;border:2px solid var(--ink-3);transform:rotate(45deg);background:transparent}
.cwx-track-step.is-done{border-top-color:var(--cyan)}
.cwx-track-step.is-done .cwx-diamond{background:var(--cyan);border-color:var(--cyan)}
.cwx-track-step.is-cur{border-top-color:var(--lime)}
#cwx-root[data-theme="paper"] .cwx-track-step.is-cur{border-top-color:#111316}
.cwx-track-step.is-cur .cwx-diamond{background:#d4ff00;border-color:#d4ff00}
#cwx-root[data-theme="paper"] .cwx-track-step.is-cur .cwx-diamond{background:#111316;border-color:#111316}
.cwx-ev-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.cwx-ev-box{background:var(--bg-2);border-left:2px solid var(--line-strong);padding:9px 10px;display:flex;flex-direction:column;gap:4px}
.cwx-ev-box b{font:500 12.5px/1.3 var(--sans)}
.cwx-ev-state{font:500 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-ev-state.is-hot{color:#ff5c66}
#cwx-root[data-theme="paper"] .cwx-ev-state.is-hot{color:#cf1723}
.cwx-ev-state.is-mid{color:#f59e0b}
.cwx-ev-state.is-ok{color:var(--cyan)}
.cwx-quest-list{display:flex;flex-direction:column;gap:8px}
.cwx-quest-item{
  background:var(--bg-2);border-left:2px solid var(--line-strong);
  padding:10px 12px;display:flex;flex-direction:column;gap:4px;min-width:0;overflow-wrap:anywhere;word-break:break-word;
}
.cwx-quest-item.is-main{border-left-color:var(--red)}
.cwx-quest-item b{font-weight:500}
.cwx-q-tag{display:inline-block;padding:1px 6px;background:var(--ink);color:var(--bg);font:500 11.5px/1.3 var(--sans);margin-right:6px}
.cwx-q-tag.is-main{background:var(--red);color:#fff}

/* 07 设置 */
.cwx-set-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px}
.cwx-set-row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:10px 12px;background:var(--bg-2);border-left:2px solid var(--line-strong);min-width:0;
}
.cwx-set-row>div{min-width:0;flex:1;overflow-wrap:anywhere;word-break:break-word}
.cwx-set-row b{font-weight:500}
.cwx-switch{
  appearance:none;cursor:pointer;padding:4px 12px;min-height:30px;min-width:66px;flex-shrink:0;
  border:1px solid var(--line-strong);background:var(--bg);color:var(--ink-3);
  font:500 12px/1 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-switch[aria-pressed="true"]{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600}
.cwx-backup-ta{
  width:100%;min-height:92px;padding:8px;margin-top:4px;
  border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);
  font:12px/1.45 var(--mono);border-radius:0;
}

/* 独立停靠在酒馆输入框正上方的战斗快捷条与过载红线赌命骰 */
#cwx-combat-dock{
  --dock-sans:"Noto Sans SC","HarmonyOS Sans SC","MiSans","PingFang SC","Source Han Sans SC","DengXian","Microsoft YaHei",sans-serif;
  --dock-mono:"Cascadia Mono","JetBrains Mono","Consolas","Noto Sans SC","PingFang SC",sans-serif;
  display:none;flex-direction:column;gap:8px;position:relative;
  width:100%;margin:0 0 8px;padding:9px 11px;
  background:#12080a;color:#f3f4f1;
  border:1px solid #e61e2a;border-left:4px solid #e61e2a;
  box-shadow:0 10px 28px rgba(0,0,0,.45);
  font-family:var(--dock-sans);z-index:20;
}
#cwx-combat-dock[data-combat="1"]{display:flex}
#cwx-combat-dock.is-die-open{z-index:2147483645}
.cwx-dock-hd{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.cwx-dock-hd strong{font:600 12.5px/1.3 var(--dock-sans);color:#ff5c66;letter-spacing:.03em}
.cwx-dock-hint{font:400 12px/1.3 var(--dock-sans);color:#d7c7c9;margin-right:auto}
.cwx-dock-fold{
  appearance:none;cursor:pointer;padding:3px 9px;min-height:24px;
  border:1px solid rgba(243,244,241,.28);background:transparent;color:#d7c7c9;
  font:400 11.5px/1 var(--dock-sans);border-radius:0;
}
.cwx-dock-fold:hover{border-color:#d4ff00;color:#d4ff00}
.cwx-dock-acts{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#cwx-combat-dock.is-collapsed .cwx-dock-acts{display:none}
.cwx-tac-btn{
  appearance:none;cursor:pointer;padding:6px 10px;min-height:30px;
  border:1px solid rgba(243,244,241,.26);background:#08090b;color:#f3f4f1;
  font:400 12px/1 var(--dock-sans);border-radius:0;white-space:nowrap;
}
.cwx-tac-btn:hover{border-color:#d4ff00;color:#d4ff00}
.cwx-tac-btn.is-die{
  margin-left:auto;background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600;
}
.cwx-tac-btn.is-die:hover{background:#f3f4f1;border-color:#f3f4f1;color:#07080a}

/* 紧凑赌命骰弹窗：紧贴战斗条正上方，无需打开悬浮球面板 */
.cwx-dock-die{
  position:absolute;right:0;bottom:calc(100% + 8px);z-index:2147483645;
  width:min(420px,100%);display:none;flex-direction:column;gap:12px;
  padding:14px 16px;background:#0b0e12;color:#f3f4f1;
  border:1px solid #d4ff00;box-shadow:0 16px 40px rgba(0,0,0,.72);
}
.cwx-dock-die.is-open{display:flex}
.cwx-dc-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.cwx-dc-hd b{font:600 13px/1.2 var(--dock-mono);color:#d4ff00;letter-spacing:.04em}
.cwx-dc-bar-wrap{display:flex;flex-direction:column;gap:5px}
.cwx-dc-bar{
  height:18px;position:relative;display:flex;overflow:hidden;
  border:1px solid rgba(243,244,241,.35);background:#151a22;
}
.cwx-dc-zone-bad{background:repeating-linear-gradient(-45deg,rgba(230,30,42,.75) 0 7px,rgba(230,30,42,.35) 7px 14px);height:100%}
.cwx-dc-zone-ok{flex:1;background:rgba(212,255,0,.16);height:100%}
.cwx-dc-needle{
  position:absolute;top:-2px;bottom:-2px;width:4px;background:#f3f4f1;
  transform:translateX(-50%);display:none;
}
.cwx-dc-legend{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font:400 11.5px/1.2 var(--dock-mono);color:#aeb8c0}
.cwx-dc-res{
  display:flex;align-items:baseline;justify-content:space-between;gap:10px;
  padding:9px 11px;background:#12161d;border-left:3px solid #d4ff00;
}
.cwx-dc-res.is-bad{border-left-color:#e61e2a}
.cwx-dc-res strong{font:700 30px/1 var(--dock-mono);color:#f3f4f1;font-variant-numeric:tabular-nums}
.cwx-dc-res span{font:400 12px/1.4 var(--dock-sans);color:#d2dce3}
.cwx-dc-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}
.cwx-dc-btn{
  appearance:none;cursor:pointer;padding:5px 11px;min-height:28px;
  border:1px solid rgba(243,244,241,.28);background:transparent;color:#f3f4f1;
  font:400 12px/1 var(--dock-sans);border-radius:0;
}
.cwx-dc-btn:hover{border-color:#d4ff00;color:#d4ff00}
.cwx-dc-btn.is-on{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:600}
.cwx-dc-btn:disabled{opacity:.45;cursor:not-allowed}

/* 移动端 <=640px：面板固定居中自适应不可拖拽；顶栏两行完整展示；7 等分页签无横滚 */
@media (max-width:640px){
  #cwx-panel{
    left:50% !important;top:50% !important;transform:translate(-50%,-50%) !important;
    width:96vw !important;height:88vh !important;max-width:96vw;max-height:88vh;
  }
  .cwx-top{cursor:default;flex-wrap:wrap;padding:6px 8px;gap:6px 8px}
  .cwx-clock{order:1;padding:5px 12px 5px 8px}
  .cwx-top-actions{order:2;margin-left:auto}
  .cwx-top-meta{
    order:3;flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;
    padding-top:5px;border-top:1px solid rgba(243,244,241,.12);min-width:0;
  }
  .cwx-loc{
    display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 6px;
    overflow:visible;white-space:normal;font-size:12.5px;line-height:1.35;
  }
  .cwx-loc-area{overflow:visible;text-overflow:clip;white-space:normal;word-break:break-word}
  .cwx-env{
    display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;
    white-space:normal;font-size:12px;
  }
  .cwx-nav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));overflow:hidden}
  .cwx-tab{padding:0 2px;justify-content:center;font-size:12px;min-height:36px;border-right:1px solid var(--line)}
  .cwx-tab .cwx-tn{display:none}
  .cwx-body{padding:12px 10px}
  .cwx-player-grid,.cwx-map-grid,.cwx-base-grid,.cwx-npc-grid,.cwx-skill-grid,.cwx-bag-list,.cwx-set-grid,.cwx-eq-grid,.cwx-cyber-grid{grid-template-columns:1fr}
  .cwx-player-grid{flex:none}
  .cwx-stats-row{grid-template-columns:repeat(3,minmax(0,1fr))}
  .cwx-ev-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-track{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-poster{min-height:390px}
  .cwx-map-canvas[data-zoom="100"] .cwx-city-dot{gap:1px}
  .cwx-map-canvas[data-zoom="100"] .cwx-dot{width:8px;height:8px;border-width:1.5px}
  .cwx-map-canvas[data-zoom="100"] .cwx-city-dot span{font-size:9.5px;padding:0 3px;line-height:1.25}
  .cwx-city-dot span{font-size:11px;padding:1px 4px}
  .cwx-tac-btn.is-die{margin-left:0;width:100%}
  .cwx-dock-hint{order:3;flex:1 1 100%;margin-right:0}
  .cwx-dock-fold{margin-left:auto}
  .cwx-dock-die{left:0;right:0;width:100%}
}
@media (max-width:400px){
  .cwx-g-row{grid-template-columns:56px minmax(0,1fr) auto;gap:8px}
  .cwx-g-val{font-size:11.5px}
}
@media (max-width:380px){
  .cwx-set-row{flex-direction:column;align-items:stretch}
  .cwx-switch{align-self:flex-end}
}
`;

export function 注入样式(doc) {
  if (!doc || !doc.head) return;
  try {
    const old = doc.getElementById && doc.getElementById(LEGACY_STYLE_ID);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  } catch (_) {}
  if (doc.getElementById && doc.getElementById(STYLE_ID)) return;
  const st = doc.createElement('style');
  st.id = STYLE_ID;
  st.textContent = CWX_CSS;
  doc.head.appendChild(st);
}

export function 移除样式(doc) {
  try {
    [STYLE_ID, LEGACY_STYLE_ID].forEach((id) => {
      const st = doc && doc.getElementById && doc.getElementById(id);
      if (st && st.parentNode) st.parentNode.removeChild(st);
    });
  } catch (_) {}
}
