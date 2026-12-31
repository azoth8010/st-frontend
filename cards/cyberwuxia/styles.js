// ============================================================
// 赛博武侠 · v8 杂志画报风样式（暗墨 / 素纸双刊）
// 严格执行：
//   · 桌面端悬浮球 + 可展开大面板（均支持拖拽，严禁侧滑抽屉）
//   · 移动端 <640px 仅悬浮球可拖拽，面板固定居中不可拖拽，7 页签等分无横滚
//   · Windows 清晰中文字体（>=12px，400/700，--mono 带微软雅黑兜底，无 antialiased）
//   · 女侠客剪影精确对齐：object-position: 60% 20%; transform: scale(1.03) translateY(-1.5%)
// ============================================================

export const STYLE_ID = 'cwx-v8-style';

export const CWX_CSS = `
#cwx-root{
  --bg:#0b1014;--bg-2:#10171d;--bg-3:#151f27;--top:#070a0d;
  --ink:#eef1ef;--ink-2:#b6c2c7;--ink-3:#7f9098;
  --line:rgba(238,241,239,.15);--line-strong:rgba(238,241,239,.34);
  --lime:#c6ff29;--lime-ink:#0b1014;--cyan:#00b7b7;--red:#e5252a;--amber:#f59e0b;--purple:#a855f7;
  --tab-on-bg:#c6ff29;--tab-on-ink:#0b1014;--tab-bar:#e5252a;
  --sans:"Microsoft YaHei","PingFang SC","Noto Sans SC",sans-serif;
  --serif:"STSong","SimSun","Noto Serif SC",serif;
  --mono:"Cascadia Mono","Consolas","Microsoft YaHei","PingFang SC",sans-serif;
  position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:var(--sans);font-size:13px;line-height:1.5;color:var(--ink);
  box-sizing:border-box;
}
#cwx-root[data-theme="paper"]{
  --bg:#f5f3ed;--bg-2:#ebe8df;--bg-3:#ffffff;--top:#111417;
  --ink:#14171a;--ink-2:#384046;--ink-3:#616b72;
  --line:rgba(20,23,26,.16);--line-strong:rgba(20,23,26,.36);
  --lime:#14171a;--lime-ink:#c6ff29;--cyan:#007d7d;--red:#cf1f2a;--amber:#b45309;--purple:#7e22ce;
  --tab-on-bg:#c6ff29;--tab-on-ink:#0b1014;--tab-bar:#cf1f2a;
}
#cwx-root *,#cwx-root *::before,#cwx-root *::after{box-sizing:border-box}

/* 切角悬浮徽章球（侠 / CWX） */
#cwx-orb{
  position:fixed;width:54px;height:54px;pointer-events:auto;cursor:grab;
  background:#070a0d;color:#eef1ef;border:1px solid rgba(238,241,239,.38);
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  box-shadow:0 8px 24px rgba(0,0,0,.48);user-select:none;-webkit-user-select:none;touch-action:none;
  transition:transform .12s,border-color .15s;
}
#cwx-orb::before{content:"";position:absolute;top:0;left:0;width:100%;height:3px;background:#e5252a}
#cwx-orb::after{content:"";position:absolute;bottom:4px;left:4px;width:6px;height:6px;background:#c6ff29}
#cwx-orb:hover{border-color:#c6ff29}
#cwx-orb:active{cursor:grabbing;transform:scale(.95)}
#cwx-orb .cwx-orb-zh{font:700 18px/1 var(--serif);color:#eef1ef;letter-spacing:0}
#cwx-orb .cwx-orb-en{font:700 10px/1 var(--mono);color:#c6ff29;letter-spacing:.08em}

/* 可展开大面板（非侧滑抽屉，桌面端可拖拽） */
#cwx-panel{
  position:fixed;pointer-events:auto;display:none;flex-direction:column;
  width:min(940px,94vw);height:min(680px,88vh);
  background:var(--bg);color:var(--ink);
  border:1px solid var(--line-strong);
  box-shadow:0 22px 60px rgba(0,0,0,.62);
  overflow:hidden;border-radius:0;
}
#cwx-panel.is-open{display:flex}

/* 顶栏：无缝流体栏，桌面端作为拖拽手柄 */
.cwx-top{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  background:#070a0d;color:#eef1ef;
  border-bottom:1px solid rgba(238,241,239,.14);
  padding:0 10px 0 0;min-height:40px;cursor:move;user-select:none;touch-action:none;
}
.cwx-top-meta{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
.cwx-clock{
  background:#eef1ef;color:#070a0d;padding:8px 12px;
  clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%);
  font:700 12px/1.2 var(--mono);white-space:nowrap;flex-shrink:0;
}
.cwx-loc{
  display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;
  font:700 13px/1.2 var(--sans);white-space:nowrap;
}
.cwx-loc-area{color:#9fb0b8;font-weight:400;overflow:hidden;text-overflow:ellipsis}
.cwx-env{
  display:flex;align-items:center;gap:8px;white-space:nowrap;flex-shrink:0;
  font:400 12px/1.2 var(--sans);color:#c2cdd2;
}
.cwx-sec{display:inline-flex;align-items:center;gap:4px;font-weight:700;color:#00e5d1}
.cwx-sec::before{content:"";width:7px;height:7px;background:#00e5d1;transform:rotate(45deg);display:inline-block}
.cwx-sec.is-alert{color:#ff5a5f}
.cwx-sec.is-alert::before{background:#ff5a5f}
.cwx-top-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.cwx-tbtn{
  appearance:none;cursor:pointer;padding:4px 9px;min-height:28px;
  border:1px solid rgba(238,241,239,.22);background:transparent;color:#eef1ef;
  font:700 12px/1 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-tbtn:hover{border-color:#c6ff29;color:#c6ff29}

/* 7 页签导航：左对齐、无框无缝、酸柠黄/黑激活配色 */
.cwx-nav{
  display:flex;align-items:stretch;gap:0;
  background:var(--bg-2);border-bottom:1px solid var(--line-strong);
  padding:0;min-height:38px;
}
.cwx-tab{
  appearance:none;cursor:pointer;border:0;border-right:1px solid var(--line);
  background:transparent;color:var(--ink-2);
  padding:0 15px;min-height:38px;font:700 13px/1 var(--sans);
  display:inline-flex;align-items:center;gap:5px;white-space:nowrap;
  border-radius:0;position:relative;transition:background .12s,color .12s;
}
.cwx-tab .cwx-tn{font:400 12px/1 var(--mono);color:var(--ink-3)}
.cwx-tab:hover{color:var(--ink);background:var(--bg-3)}
.cwx-tab.is-on{background:var(--tab-on-bg);color:var(--tab-on-ink)}
.cwx-tab.is-on .cwx-tn{color:var(--tab-on-ink)}
.cwx-tab.is-on::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--tab-bar)}

/* 主滚动区：4px 细滚动条无上下箭头 */
.cwx-body{
  flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:14px 16px;
  scrollbar-width:thin;scrollbar-color:var(--red) transparent;
}
.cwx-body::-webkit-scrollbar{width:4px;height:4px}
.cwx-body::-webkit-scrollbar-button{display:none;width:0;height:0}
.cwx-body::-webkit-scrollbar-thumb{background:var(--red)}
.cwx-body::-webkit-scrollbar-track{background:transparent}

/* 通用组件 */
.cwx-sec-head{
  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
  margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid var(--line);
}
.cwx-sec-title{display:flex;align-items:center;gap:7px;font:700 13px/1.3 var(--sans);letter-spacing:.04em}
.cwx-sec-title::before{content:"";width:10px;height:2px;background:var(--red);display:inline-block}
.cwx-card{border:1px solid var(--line);background:var(--bg-3);padding:11px 12px}
.cwx-muted{color:var(--ink-3);font-size:12px}
.cwx-chip{
  appearance:none;cursor:pointer;padding:4px 10px;min-height:28px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink-2);
  font:400 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-chip:hover{border-color:var(--ink);color:var(--ink)}
.cwx-chip.is-on{background:var(--ink);border-color:var(--ink);color:var(--bg);font-weight:700}
.cwx-btn{
  appearance:none;cursor:pointer;padding:6px 12px;min-height:32px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink);
  font:700 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-btn:hover{border-color:var(--cyan);color:var(--cyan)}
.cwx-btn.is-lime{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-btn.is-lime:hover{background:#d6ff5b;color:#0b1014}
.cwx-btn:disabled{opacity:.48;cursor:not-allowed}

/* 01 玩家页 */
.cwx-player-grid{display:grid;grid-template-columns:308px minmax(0,1fr);gap:14px;align-items:start}
.cwx-poster{
  position:relative;min-height:460px;background:#070a0d;color:#eef1ef;
  border:1px solid rgba(238,241,239,.26);overflow:hidden;
  display:flex;flex-direction:column;justify-content:space-between;padding:16px 16px 14px;
}
.cwx-poster-sil{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  object-position:56% 18%;opacity:.88;pointer-events:none;z-index:1;
}
/* 女侠客剪影精确对齐（v8 用户定稿） */
.cwx-poster-sil.is-female{
  object-position:60% 20%;
  transform:scale(1.03) translateY(-1.5%);
  transform-origin:58% 65%;
}
.cwx-poster-vig{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(7,10,13,.86) 0%,rgba(7,10,13,.12) 19%,rgba(7,10,13,0) 52%,rgba(7,10,13,.18) 70%,rgba(7,10,13,.92) 100%);
}
.cwx-poster-slash{
  position:absolute;inset:0;z-index:3;pointer-events:none;
  background:linear-gradient(128deg,transparent 49.4%,rgba(229,37,42,.9) 49.7%,rgba(229,37,42,.9) 50.1%,transparent 50.4%);
  opacity:.72;
}
.cwx-poster-realm-svg{
  position:absolute;left:8px;top:116px;width:68px;height:210px;z-index:4;pointer-events:none;
  opacity:.92;
}
.cwx-poster-top,.cwx-poster-bot{position:relative;z-index:5}
.cwx-poster-kicker{font:700 12px/1.2 var(--mono);color:#c6ff29;letter-spacing:.08em}
.cwx-poster-name{font:700 30px/1.15 var(--sans);color:#eef1ef;margin:6px 0 8px;letter-spacing:.04em;overflow-wrap:anywhere;word-break:break-word}
.cwx-poster-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cwx-pbadge{padding:2px 7px;background:#e5252a;color:#fff;font:700 12px/1.3 var(--sans)}
.cwx-pbadge.is-ghost{background:rgba(7,10,13,.65);border:1px solid rgba(238,241,239,.34);color:#eef1ef;font-weight:400}
.cwx-poster-meta{margin-top:6px;font:400 12px/1.3 var(--sans);color:#b6c2c7;overflow-wrap:anywhere;word-break:break-word}
.cwx-poster-pow{text-align:right;margin-bottom:10px}
.cwx-poster-pow-l{font:400 12px/1.2 var(--mono);color:#b6c2c7}
.cwx-poster-pow-v{font:700 44px/1 var(--mono);color:#eef1ef;letter-spacing:-.02em}
.cwx-poster-pow-d{font:400 12px/1.3 var(--sans);color:#c6ff29;margin-top:3px}
.cwx-poster-ft{
  display:flex;justify-content:space-between;align-items:flex-end;gap:8px;
  padding-top:9px;border-top:1px solid rgba(238,241,239,.22);
}
.cwx-poster-ft small{display:block;font:400 12px/1.2 var(--mono);color:#9fb0b8}
.cwx-poster-ft b{font:700 14px/1.3 var(--mono);color:#eef1ef}

.cwx-right-stack{display:flex;flex-direction:column;gap:12px;min-width:0}
.cwx-combat-banner{
  border:1px solid #e5252a;background:rgba(229,37,42,.12);padding:9px 12px;
  display:flex;flex-direction:column;gap:4px;
}
.cwx-combat-banner b{color:#ff6b6b;font:700 13px/1.3 var(--sans)}
.cwx-debuffs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:6px}
.cwx-debuff{padding:2px 8px;border:1px solid #e5252a;color:#ff6b6b;font:700 12px/1.3 var(--sans)}
.cwx-stats-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.cwx-stat-box{padding:8px 9px;border:1px solid var(--line);background:var(--bg-2)}
.cwx-stat-l{font:400 12px/1.2 var(--sans);color:var(--ink-3)}
.cwx-stat-v{font:700 22px/1.2 var(--mono);color:var(--ink);margin-top:2px}
.cwx-gauges{display:flex;flex-direction:column;gap:8px}
.cwx-g-row{display:grid;grid-template-columns:60px minmax(0,1fr) minmax(68px,auto);gap:8px;align-items:center}
.cwx-g-l{font:700 12px/1.2 var(--sans);color:var(--ink-2)}
.cwx-g-track{height:12px;background:var(--bg-2);border:1px solid var(--line);overflow:hidden;position:relative;transform:skewX(-28deg)}
.cwx-g-fill{height:100%;transition:width .25s ease}
.cwx-g-fill.is-hp{background:#e5252a}
.cwx-g-fill.is-mp{background:#00b7b7}
.cwx-g-fill.is-sp{background:#a855f7}
.cwx-g-fill.is-stm{background:var(--ink)}
.cwx-g-fill.is-load{background:repeating-linear-gradient(-45deg,#c6ff29 0 6px,#111417 6px 12px)}
.cwx-g-fill.is-load.is-high{background:repeating-linear-gradient(-45deg,#e5252a 0 6px,#111417 6px 12px)}
.cwx-g-val{text-align:right;font:700 12px/1.2 var(--mono);color:var(--ink-2);white-space:nowrap}
.cwx-cyber-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-cyber-slot{padding:8px 10px;border:1px solid var(--line);background:var(--bg-2);min-width:0}
.cwx-cyber-slot small{display:block;font:400 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-cyber-slot b{display:block;margin-top:3px;font:700 13px/1.35 var(--sans);color:var(--ink);overflow-wrap:anywhere;word-break:break-word}

/* 02 武囊 */
.cwx-eq-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.cwx-skill-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-prog{height:6px;background:var(--bg-2);border:1px solid var(--line);margin-top:6px;overflow:hidden}
.cwx-prog>i{display:block;height:100%;background:var(--cyan)}
.cwx-bag-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-bag-item{display:flex;justify-content:space-between;gap:10px;padding:9px 10px;border:1px solid var(--line);background:var(--bg-3);min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-bag-item>div{min-width:0;flex:1}
.cwx-search{
  width:220px;max-width:100%;min-height:30px;padding:4px 8px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink);
  font:12px/1.3 var(--sans);border-radius:0;
}

/* 03 据点 */
.cwx-base-bar{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  padding:8px 0 12px;border-bottom:1px solid var(--line);margin-bottom:12px;
}
.cwx-base-metrics{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap}
.cwx-base-metrics b{font:700 22px/1 var(--mono);color:var(--ink)}
.cwx-base-metrics .is-inc b{color:#c6ff29}
#cwx-root[data-theme="paper"] .cwx-base-metrics .is-inc b{color:#007d7d}
.cwx-help-tip{
  display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;
  border:1px solid var(--line-strong);font:700 12px/1 var(--mono);color:var(--ink-3);
  cursor:help;border-radius:50%;margin-left:4px;
}
.cwx-base-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.cwx-base-card{border:1px solid var(--line);background:var(--bg-3);overflow:hidden;display:flex;flex-direction:column}
.cwx-base-art{
  position:relative;aspect-ratio:16/7;background:#070a0d;
  border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:center;overflow:hidden;
}
.cwx-base-art img{width:100%;height:100%;object-fit:cover;position:relative;z-index:2}
.cwx-base-art-tag{
  position:absolute;top:8px;left:8px;z-index:3;padding:2px 7px;
  background:rgba(7,10,13,.86);border:1px solid rgba(238,241,239,.28);color:#eef1ef;font:700 12px/1.2 var(--sans);
}
.cwx-base-art-st{
  position:absolute;top:8px;right:8px;z-index:3;padding:2px 7px;
  background:#c6ff29;color:#0b1014;font:700 12px/1.2 var(--sans);
}
.cwx-base-art-st.is-fix{background:#f59e0b;color:#0b1014}
.cwx-base-art-ph{font:400 12px/1.2 var(--mono);color:#7f9098;letter-spacing:.08em}
.cwx-base-body{padding:10px 12px;display:flex;flex-direction:column;gap:6px;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-base-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
.cwx-base-head b{font:700 15px/1.3 var(--sans)}
.cwx-base-inc{font:700 12px/1.2 var(--mono);color:var(--cyan)}
.cwx-base-funcs{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-top:4px;font:400 12px/1.2 var(--sans);color:var(--ink-3)}
.cwx-base-funcs .is-on{color:var(--cyan);font-weight:700}

/* 04 舆图 */
.cwx-map-grid{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:12px;align-items:start}
.cwx-map-wrap{border:1px solid var(--line-strong);background:#070a0d;overflow:hidden;min-width:0}
.cwx-map-toolbar{
  display:flex;align-items:center;justify-content:space-between;gap:6px 8px;flex-wrap:wrap;
  padding:7px 10px;background:#0b1014;border-bottom:1px solid rgba(238,241,239,.14);color:#eef1ef;
}
.cwx-map-title{white-space:nowrap;flex-shrink:0;font:700 13px/1.2 var(--sans)}
.cwx-map-scroll{overflow:auto;max-height:470px;position:relative;-webkit-overflow-scrolling:touch}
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
  width:12px;height:12px;background:#00b7b7;border:2px solid #070a0d;
  transform:rotate(45deg);transition:transform .14s,background .14s;
}
.cwx-city-dot.is-cur .cwx-dot{background:#e5252a;transform:rotate(45deg) scale(1.2)}
.cwx-city-dot.is-sel .cwx-dot{background:#c6ff29;transform:rotate(45deg) scale(1.32)}
.cwx-city-dot span{
  padding:1px 5px;background:rgba(7,10,13,.88);border:1px solid rgba(238,241,239,.25);
  color:#eef1ef;font:700 12px/1.2 var(--sans);white-space:nowrap;
}
.cwx-city-dot.is-sel span{background:#c6ff29;color:#0b1014;border-color:#c6ff29}
.cwx-city-pills{
  display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px;
  background:var(--bg-2);border-top:1px solid var(--line);
}
.cwx-city-pill{
  appearance:none;cursor:pointer;padding:3px 8px;min-height:26px;
  border:1px solid var(--line-strong);background:var(--bg-3);color:var(--ink-2);
  font:400 12px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-city-pill.is-cur{border-color:#e5252a;color:#ff6b6b}
#cwx-root[data-theme="paper"] .cwx-city-pill.is-cur{color:#cf1f2a}
.cwx-city-pill.is-sel{background:#c6ff29;border-color:#c6ff29;color:#0b1014;font-weight:700}
.cwx-city-panel{border:1px solid var(--line);background:var(--bg-3);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-city-panel h3{margin:0;font:700 20px/1.2 var(--sans)}

/* 05 人物与势力 */
.cwx-npc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cwx-npc-card{border:1px solid var(--line);background:var(--bg-3);padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.cwx-npc-top{display:flex;gap:10px;align-items:flex-start}
.cwx-npc-ava{
  width:52px;height:52px;flex:0 0 52px;background:#070a0d;border:1px solid var(--line-strong);
  position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;
}
.cwx-npc-ava img{width:100%;height:100%;object-fit:cover;position:relative;z-index:2}
.cwx-npc-ava span{font:700 20px/1 var(--sans);color:#eef1ef;position:absolute;z-index:1}
.cwx-npc-head{flex:1;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-npc-title{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.cwx-pin-btn{
  appearance:none;cursor:pointer;padding:2px 7px;min-height:24px;flex-shrink:0;white-space:nowrap;
  border:1px solid var(--line-strong);background:transparent;color:var(--ink-3);
  font:700 12px/1 var(--sans);
}
.cwx-pin-btn.is-on{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-priv{border-top:1px dashed var(--line);padding-top:6px}
.cwx-priv summary{cursor:pointer;font:700 12px/1.4 var(--sans);color:var(--ink-3);user-select:none}
.cwx-priv-body{margin-top:6px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font:400 12px/1.4 var(--sans)}
.cwx-priv-body > :nth-child(3){grid-column:1 / -1;overflow-wrap:anywhere;word-break:break-word}
.cwx-fac-table{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.cwx-fac-row{
  position:relative;overflow:hidden;border:1px solid var(--line);background:var(--bg-3);
  padding:8px 11px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;
}
.cwx-fac-bar{position:absolute;left:0;top:0;bottom:0;background:rgba(0,183,183,.16);pointer-events:none;z-index:1}
.cwx-fac-bar.is-bad{background:rgba(229,37,42,.18)}
.cwx-fac-row>span,.cwx-fac-row>div{position:relative;z-index:2}
.cwx-fac-row>div{min-width:0;flex:1 1 140px;text-align:left;overflow-wrap:anywhere;word-break:break-word}
.cwx-fac-row>span{white-space:nowrap;flex-shrink:0;margin-left:auto}

/* 06 任务与暗流 */
.cwx-track{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px;position:relative}
.cwx-track-step{
  display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;
  padding:10px 6px;border:1px solid var(--line);background:var(--bg-3);
}
.cwx-diamond{width:18px;height:18px;border:2px solid var(--ink-3);transform:rotate(45deg);background:transparent}
.cwx-track-step.is-done .cwx-diamond{background:var(--cyan);border-color:var(--cyan)}
.cwx-track-step.is-cur{border-color:#c6ff29}
.cwx-track-step.is-cur .cwx-diamond{background:#c6ff29;border-color:#c6ff29}
.cwx-ev-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-bottom:14px}
.cwx-ev-box{border:1px solid var(--line);background:var(--bg-3);padding:9px 8px;display:flex;flex-direction:column;gap:4px}
.cwx-ev-state{font:700 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-ev-state.is-hot{color:#ff5a5f}
.cwx-ev-state.is-mid{color:#f59e0b}
.cwx-ev-state.is-ok{color:#00e5d1}
.cwx-quest-list{display:flex;flex-direction:column;gap:8px}
.cwx-quest-item{border:1px solid var(--line);background:var(--bg-3);padding:10px 12px;display:flex;flex-direction:column;gap:4px;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-q-tag{display:inline-block;padding:1px 6px;background:var(--ink);color:var(--bg);font:700 12px/1.3 var(--sans);margin-right:6px}
.cwx-q-tag.is-main{background:#e5252a;color:#fff}

/* 07 设置 */
.cwx-set-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cwx-set-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line);background:var(--bg-3);min-width:0}
.cwx-set-row>div{min-width:0;flex:1;overflow-wrap:anywhere;word-break:break-word}
.cwx-switch{
  appearance:none;cursor:pointer;padding:4px 12px;min-height:30px;min-width:66px;flex-shrink:0;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink-3);
  font:700 12px/1 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-switch[aria-pressed="true"]{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-backup-ta{
  width:100%;min-height:92px;padding:8px;margin-top:8px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink);
  font:12px/1.45 var(--mono);border-radius:0;
}

/* 移动端 <640px：面板固定居中自适应不可拖拽；顶栏两行完整展示；7 等分页签无横滚 */
@media (max-width:640px){
  #cwx-panel{
    left:50% !important;top:50% !important;transform:translate(-50%,-50%) !important;
    width:96vw !important;height:88vh !important;max-width:96vw;max-height:88vh;
  }
  .cwx-top{cursor:default;flex-wrap:wrap;padding:6px 8px;gap:6px 8px}
  .cwx-clock{order:1;padding:4px 10px 4px 8px}
  .cwx-top-actions{order:2;margin-left:auto}
  .cwx-top-meta{
    order:3;flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;
    padding-top:5px;border-top:1px solid rgba(238,241,239,.12);min-width:0;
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
  .cwx-body{padding:10px 10px}
  .cwx-player-grid,.cwx-map-grid,.cwx-base-grid,.cwx-npc-grid,.cwx-skill-grid,.cwx-bag-list,.cwx-set-grid,.cwx-eq-grid{grid-template-columns:1fr}
  .cwx-stats-row{grid-template-columns:repeat(3,minmax(0,1fr))}
  .cwx-ev-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-track{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-poster{min-height:390px}
  .cwx-map-canvas{min-width:560px}
  .cwx-city-dot span{font-size:11px;padding:1px 4px}
}
@media (max-width:400px){
  .cwx-g-row{grid-template-columns:52px minmax(0,1fr) auto;gap:6px}
  .cwx-g-val{font-size:11.5px}
}
@media (max-width:380px){
  .cwx-set-row{flex-direction:column;align-items:stretch}
  .cwx-switch{align-self:flex-end}
}
`;

export function 注入样式(doc) {
  if (!doc || !doc.head) return;
  if (doc.getElementById && doc.getElementById(STYLE_ID)) return;
  const st = doc.createElement('style');
  st.id = STYLE_ID;
  st.textContent = CWX_CSS;
  doc.head.appendChild(st);
}

export function 移除样式(doc) {
  try {
    const st = doc && doc.getElementById && doc.getElementById(STYLE_ID);
    if (st && st.parentNode) st.parentNode.removeChild(st);
  } catch (_) {}
}
