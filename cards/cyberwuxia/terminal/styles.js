// ============================================================
// 赛博武侠 · 江湖终端样式（潮流消费手机 + 横屏平板）
// 严格遵循：
//   · 零全局 :root，所有样式限定在 #cwx-term-orb 与 #cwx-term-root
//   · 暗墨 / 宣纸双主题联动，浅底前景使用 --t-lime-fg (#4d6400) 确保清晰对比
//   · 手机模式 342×670 / 平板模式 800×540 / 移动全屏安全区适配
//   · 极简底栏：桌面仅居中 Home 条；移动端右侧附极克制无框收起箭头
//   · .t-scroll > *{flex-shrink:0} 防卡片截断；无红斜线；4px 无箭头滚动条
// ============================================================

export const TERM_STYLE_ID = 'cwx-term-style';

export const TERM_CSS = `
#cwx-term-orb{
  --t-lime:#d4ff00;--t-red:#e61e2a;
  position:fixed;width:54px;height:54px;z-index:2147483641;
  pointer-events:auto;cursor:grab;padding:0;border-radius:17px;
  background:#0c0f14;color:#f3f4f1;border:1.5px solid rgba(212,255,0,.62);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  box-shadow:0 10px 26px rgba(0,0,0,.55);
  user-select:none;-webkit-user-select:none;touch-action:none;
  font-family:"Noto Sans SC","HarmonyOS Sans SC","MiSans","PingFang SC","Microsoft YaHei",sans-serif;
  text-shadow:none !important;box-sizing:border-box;
  transition:background .14s,color .14s,border-color .14s,transform .12s;
}
#cwx-term-orb::before{
  content:"";position:absolute;top:5px;width:14px;height:2.5px;border-radius:99px;background:#d4ff00;
}
#cwx-term-orb:hover,#cwx-term-orb.is-open{background:#d4ff00;color:#07080a;border-color:#d4ff00}
#cwx-term-orb:hover::before,#cwx-term-orb.is-open::before{background:#07080a}
#cwx-term-orb:active{cursor:grabbing;transform:scale(.95)}
#cwx-term-orb svg{width:19px;height:19px;margin-top:4px;pointer-events:none}
#cwx-term-orb .t-orb-lbl{font:700 10px/1 inherit;letter-spacing:.05em;pointer-events:none}
#cwx-term-orb .t-orb-badge{
  position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 4px;
  border-radius:99px;background:#e61e2a;color:#fff;border:2px solid #07080b;
  font:700 9.5px/14px "Cascadia Mono","Consolas",monospace;text-align:center;
  pointer-events:none;display:none;
}
#cwx-term-orb .t-orb-badge.is-show{display:block}

#cwx-term-root{
  --t-bg:#08090b;--t-surface:#11141a;--t-surface-2:#171c24;--t-card:#141820;
  --t-ink:#f4f5f2;--t-ink-2:#cbd3da;--t-ink-3:#86929e;
  --t-line:rgba(244,245,242,.11);--t-line-strong:rgba(244,245,242,.28);
  --t-bezel-edge:rgba(244,245,242,.18);
  --t-lime:#d4ff00;--t-lime-fg:#d4ff00;--t-lime-ink:#07080a;
  --t-cyan:#00e0cf;--t-red:#e61e2a;--t-amber:#f59e0b;--t-purple:#a855f7;
  --t-sans:"Noto Sans SC","HarmonyOS Sans SC","MiSans","PingFang SC","Source Han Sans SC","Microsoft YaHei",sans-serif;
  --t-serif:"Noto Serif SC","Source Han Serif SC","STSong",serif;
  --t-mono:"Cascadia Mono","JetBrains Mono","Consolas","Noto Sans SC",monospace;

  position:fixed;z-index:2147483642;pointer-events:auto;
  display:none;flex-direction:column;
  width:342px;height:670px;max-height:calc(100vh - 24px);
  padding:7px;border-radius:34px;
  background:linear-gradient(155deg,#252a33 0%,#101318 44%,#1b1f27 100%);
  border:1px solid var(--t-bezel-edge);
  box-shadow:0 28px 72px rgba(0,0,0,.72),inset 0 0 0 1px rgba(255,255,255,.06);
  font-family:var(--t-sans);font-size:13px;line-height:1.45;color:var(--t-ink);
  box-sizing:border-box;-webkit-font-smoothing:antialiased;
  transition:width .2s cubic-bezier(.2,.8,.2,1),height .2s cubic-bezier(.2,.8,.2,1),border-radius .2s ease;
}
#cwx-term-root[data-theme="paper"]{
  --t-bg:#f2efe8;--t-surface:#faf9f5;--t-surface-2:#e7e3da;--t-card:#ffffff;
  --t-ink:#111316;--t-ink-2:#303740;--t-ink-3:#636d77;
  --t-line:rgba(17,19,22,.11);--t-line-strong:rgba(17,19,22,.28);
  --t-cyan:#008c84;--t-red:#cf1723;--t-amber:#b45309;--t-purple:#7e22ce;
  --t-lime-fg:#4d6400;
  background:linear-gradient(155deg,#2a2d33 0%,#14161a 48%,#22252b 100%);
}
#cwx-term-root *,#cwx-term-root *::before,#cwx-term-root *::after{
  box-sizing:border-box;text-shadow:none !important;
}
#cwx-term-root.is-open{display:flex}
#cwx-term-root.is-wide{
  width:min(800px,94vw);height:min(540px,82vh);border-radius:26px;padding:8px;
}
#cwx-term-root.is-wide .t-screen{border-radius:20px}
#cwx-term-root.is-wide .t-hw-btn{right:auto;top:-3px;height:3px;border-radius:3px 3px 0 0}
#cwx-term-root.is-wide .t-hw-btn.b1{left:84px;width:44px}
#cwx-term-root.is-wide .t-hw-btn.b2{left:138px;width:44px}
#cwx-term-root.is-wide .t-hw-btn.b3{left:auto;right:72px;width:58px;background:#d4ff00}
#cwx-term-root.is-dragging{transition:none}

.t-hw-btn{position:absolute;right:-3px;width:3px;border-radius:0 3px 3px 0;background:#3a414c;pointer-events:none}
.t-hw-btn.b1{top:120px;height:42px}
.t-hw-btn.b2{top:174px;height:42px}
.t-hw-btn.b3{top:244px;height:60px;background:#d4ff00}

.t-screen{
  flex:1;min-height:0;border-radius:27px;overflow:hidden;
  background:var(--t-bg);position:relative;display:flex;flex-direction:column;
}

.t-statusbar{
  flex:0 0 auto;height:38px;padding:0 13px;
  display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;
  background:var(--t-bg);cursor:move;user-select:none;touch-action:none;
  position:relative;z-index:6;
}
.t-sb-time{font:700 12px/1 var(--t-mono);letter-spacing:.02em;color:var(--t-ink)}
.t-island{
  height:25px;padding:0 10px;border-radius:99px;
  background:#050608;color:#f4f5f2;border:1px solid rgba(255,255,255,.12);
  display:inline-flex;align-items:center;gap:6px;max-width:170px;
  font:600 11px/1 var(--t-sans);white-space:nowrap;overflow:hidden;
}
.t-island-dot{width:7px;height:7px;border-radius:99px;background:#00e0cf;flex-shrink:0}
.t-island-dot.is-off{background:#f59e0b}
.t-island-txt{overflow:hidden;text-overflow:ellipsis}
.t-sb-right{display:flex;align-items:center;justify-content:flex-end;gap:5px}
.t-win-btn{
  appearance:none;cursor:pointer;min-width:24px;height:24px;padding:0 6px;border-radius:8px;
  border:1px solid var(--t-line-strong);background:var(--t-surface);color:var(--t-ink-2);
  display:inline-flex;align-items:center;justify-content:center;font:700 10.5px/1 var(--t-sans);
  white-space:nowrap;transition:border-color .12s,background .12s,color .12s;
}
.t-win-btn:hover{border-color:var(--t-lime);background:var(--t-lime);color:var(--t-lime-ink)}
.t-win-btn.is-close:hover{border-color:var(--t-red);background:var(--t-red);color:#fff}

.t-appbar{
  flex:0 0 auto;display:flex;align-items:center;gap:8px;
  padding:6px 13px 9px;border-bottom:1px solid var(--t-line);background:var(--t-bg);
}
.t-back{
  appearance:none;cursor:pointer;min-width:30px;height:30px;padding:0 9px;border-radius:10px;
  border:1px solid var(--t-line-strong);background:var(--t-surface);color:var(--t-ink);
  display:inline-flex;align-items:center;justify-content:center;gap:3px;font:600 12px/1 var(--t-sans);
  white-space:nowrap;
}
.t-back:hover{border-color:var(--t-ink)}
.t-appbar-title{display:flex;align-items:center;gap:7px;min-width:0;flex:1}
.t-appbar-title h2{margin:0;font:700 15.5px/1.15 var(--t-sans);letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--t-ink)}
.t-root-pill{
  padding:2px 6px;border-radius:6px;background:var(--t-red);color:#fff;
  font:700 10px/1.2 var(--t-mono);letter-spacing:.06em;flex-shrink:0;
}
.t-ab-btn{
  appearance:none;cursor:pointer;height:29px;padding:0 10px;border-radius:10px;
  border:1px solid var(--t-line-strong);background:var(--t-surface);color:var(--t-ink);
  font:600 11.5px/1 var(--t-sans);white-space:nowrap;
}
.t-ab-btn:hover{border-color:var(--t-lime);color:var(--t-lime-fg)}
#cwx-term-root[data-theme="paper"] .t-ab-btn:hover{border-color:#111316;color:#111316;background:#d4ff00}
.t-ab-btn.is-lime{background:#d4ff00;border-color:#d4ff00;color:#07080a}
.t-ab-btn:disabled{opacity:.48;cursor:not-allowed}

.t-app-mount{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.t-scroll{
  flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:11px 12px 14px;
  display:flex;flex-direction:column;gap:11px;
}
.t-scroll > *{flex-shrink:0}
@supports not selector(::-webkit-scrollbar){
  .t-scroll,.t-htabs,.t-msg-side{scrollbar-width:thin;scrollbar-color:rgba(230,30,42,.55) transparent}
}
.t-scroll::-webkit-scrollbar,.t-htabs::-webkit-scrollbar,.t-msg-side::-webkit-scrollbar{width:4px;height:4px}
.t-scroll::-webkit-scrollbar-button,.t-htabs::-webkit-scrollbar-button,.t-msg-side::-webkit-scrollbar-button{display:none;width:0;height:0}
.t-scroll::-webkit-scrollbar-track,.t-htabs::-webkit-scrollbar-track,.t-msg-side::-webkit-scrollbar-track{background:transparent}
.t-scroll::-webkit-scrollbar-thumb,.t-htabs::-webkit-scrollbar-thumb,.t-msg-side::-webkit-scrollbar-thumb{background:rgba(230,30,42,.58);border-radius:99px}

/* 主屏 */
.t-home-layout{display:flex;flex-direction:column;gap:12px}
.t-home-left,.t-home-right{display:flex;flex-direction:column;gap:11px;min-width:0}
#cwx-term-root.is-wide .t-home-layout{
  display:grid;grid-template-columns:290px minmax(0,1fr);gap:16px;align-items:start;
}
.t-hero{
  border-radius:20px;padding:14px 13px;background:#0e1217;color:#f4f5f2;
  border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;gap:11px;flex-shrink:0;
}
#cwx-term-root[data-theme="paper"] .t-hero{background:#12151b;color:#f4f5f2;border-color:#111316}
.t-hero-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.t-hero-city{font:700 20px/1.15 var(--t-serif);letter-spacing:.04em}
.t-hero-sub{font:400 11.5px/1.35 var(--t-sans);color:#a4b0bc;margin-top:4px}
.t-hero-tag{
  padding:4px 8px;border-radius:99px;background:#d4ff00;color:#07080a;
  font:700 10.5px/1 var(--t-sans);white-space:nowrap;flex-shrink:0;
}
.t-hero-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.t-hero-stats > div{background:rgba(255,255,255,.07);border-radius:12px;padding:8px;min-width:0}
.t-hero-stats small{display:block;font-size:10.5px;color:#99a6b2;white-space:nowrap}
.t-hero-stats b{display:block;margin-top:4px;font:700 13.5px/1.15 var(--t-mono);color:#f4f5f2;font-variant-numeric:tabular-nums;white-space:nowrap}
.t-hero-stats .is-lime{color:#d4ff00}
.t-hero-stats .is-cyan{color:#00e0cf}

.t-grid-apps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 6px;padding:2px 0}
#cwx-term-root.is-wide .t-grid-apps{
  gap:18px 12px;padding:16px 12px;border-radius:20px;background:var(--t-surface);border:1px solid var(--t-line);
}
.t-app-tile{
  appearance:none;cursor:pointer;border:0;background:transparent;color:var(--t-ink);
  padding:2px;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative;
}
.t-app-icon{
  width:52px;height:52px;border-radius:15px;position:relative;
  display:flex;align-items:center;justify-content:center;
  border:1px solid rgba(255,255,255,.12);transition:transform .14s,border-color .14s;
}
#cwx-term-root[data-theme="paper"] .t-app-icon{border-color:rgba(17,19,22,.14)}
.t-app-tile:hover .t-app-icon{transform:translateY(-2px) scale(1.03);border-color:var(--t-lime)}
.t-app-tile:active .t-app-icon{transform:scale(.95)}
.t-app-icon svg{width:23px;height:23px}
.t-app-icon.c-cyan{background:#092527;color:#00e0cf}
.t-app-icon.c-lime{background:#192107;color:#d4ff00;border-color:rgba(212,255,0,.38)}
.t-app-icon.c-amber{background:#291d08;color:#fbbf24}
.t-app-icon.c-ink{background:#181d26;color:#f4f5f2}
.t-app-icon.c-purple{background:#1e132b;color:#c084fc}
.t-app-icon.c-root{background:#290b0f;color:#ff4d57;border-color:rgba(230,30,42,.6)}
.t-app-icon.c-root::after{
  content:"ROOT";position:absolute;bottom:-6px;padding:1px 5px;border-radius:5px;
  background:#e61e2a;color:#fff;font:700 8px/1.2 var(--t-mono);letter-spacing:.05em;
}
.t-app-icon.c-gear{background:#1b1f26;color:#cbd3da}
.t-app-name{font:500 11.5px/1.15 var(--t-sans);color:var(--t-ink);white-space:nowrap}
.t-app-badge{
  position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;
  background:#e61e2a;color:#fff;border:2px solid var(--t-bg);
  font:700 9.5px/14px var(--t-mono);text-align:center;
}

.t-home-strip{
  display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;
  background:var(--t-surface);border:1px solid var(--t-line);cursor:pointer;text-align:left;width:100%;
  color:var(--t-ink);transition:border-color .14s;
}
.t-home-strip:hover{border-color:var(--t-lime)}
.t-hs-mark{width:7px;height:32px;border-radius:99px;background:#e61e2a;flex-shrink:0}
.t-hs-mark.is-cyan{background:#00e0cf}
.t-hs-body{min-width:0;flex:1}
.t-hs-body b{display:block;font-size:12px;color:var(--t-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t-hs-body small{display:block;font-size:11px;color:var(--t-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.t-hs-go{font:700 13px/1 var(--t-mono);color:var(--t-ink-3)}

/* 底部 Dock 与极简 Home 条 */
.t-dock-wrap{flex:0 0 auto;padding:6px 12px 2px;background:var(--t-bg)}
.t-dock{
  display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px 8px;
  border-radius:20px;background:var(--t-surface);border:1px solid var(--t-line);
}
.t-dock-btn{
  appearance:none;cursor:pointer;border:0;border-radius:14px;padding:7px 4px;
  background:transparent;color:var(--t-ink-2);
  display:flex;flex-direction:column;align-items:center;gap:3px;font:500 10.5px/1 var(--t-sans);
  transition:background .12s,color .12s;
}
.t-dock-btn svg{width:19px;height:19px}
.t-dock-btn:hover,.t-dock-btn.is-on{background:var(--t-surface-2);color:var(--t-ink)}
.t-dock-btn.is-on{color:#d4ff00;background:#111419}
#cwx-term-root[data-theme="paper"] .t-dock-btn.is-on{background:#111316;color:#d4ff00}

.t-home-dock{
  flex:0 0 auto;position:relative;
  padding:4px 14px max(8px,env(safe-area-inset-bottom));
  min-height:24px;display:flex;align-items:center;justify-content:center;
  background:var(--t-bg);
}
.t-home-pill{
  appearance:none;cursor:pointer;border:0;background:transparent;padding:6px 12px;
  display:flex;align-items:center;justify-content:center;
}
.t-home-pill i{display:block;width:108px;height:4px;border-radius:99px;background:var(--t-line-strong);transition:background .12s,width .12s}
.t-home-pill:hover i{background:var(--t-lime);width:124px}
.t-min-exit{
  display:none;appearance:none;cursor:pointer;border:0;background:transparent;
  color:var(--t-ink-2);opacity:.72;width:30px;height:28px;padding:0;
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  align-items:center;justify-content:center;border-radius:99px;
}
.t-min-exit:hover,.t-min-exit:active{opacity:1;color:var(--t-ink);background:var(--t-surface-2)}
.t-min-exit svg{width:18px;height:18px}

/* 通用组件 */
.t-seg{display:flex;gap:6px;flex-wrap:wrap}
.t-chip{
  appearance:none;cursor:pointer;padding:6px 11px;border-radius:99px;
  border:1px solid var(--t-line-strong);background:var(--t-surface);color:var(--t-ink-2);
  font:500 12px/1 var(--t-sans);white-space:nowrap;transition:background .12s,color .12s,border-color .12s;
}
.t-chip:hover{border-color:var(--t-ink);color:var(--t-ink)}
.t-chip.is-on{background:#d4ff00;border-color:#d4ff00;color:#07080a;font-weight:700}
#cwx-term-root[data-theme="paper"] .t-chip.is-on{background:#111316;border-color:#111316;color:#d4ff00}

.t-card{
  border-radius:18px;padding:11px 12px;background:var(--t-surface);border:1px solid var(--t-line);
  display:flex;flex-direction:column;gap:8px;min-width:0;
}
.t-card.is-accent{border-color:rgba(212,255,0,.45)}
#cwx-term-root[data-theme="paper"] .t-card.is-accent{border-color:rgba(77,100,0,.42)}
.t-card.is-danger{border-color:rgba(230,30,42,.5)}
.t-card-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.t-card-hd b{font-size:13.5px;color:var(--t-ink)}
.t-muted{font-size:12px;color:var(--t-ink-3);line-height:1.45}
.t-price{font:700 13.5px/1 var(--t-mono);color:var(--t-lime-fg);font-variant-numeric:tabular-nums}
.t-link-lime{font-size:12px;color:var(--t-lime-fg);font-weight:600}
.t-tag{
  display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;
  font:600 10.5px/1.25 var(--t-sans);white-space:nowrap;
  background:var(--t-surface-2);color:var(--t-ink-2);
}
.t-tag.cyan{background:rgba(0,224,207,.15);color:var(--t-cyan)}
.t-tag.lime{background:#d4ff00;color:#07080a}
.t-tag.red{background:rgba(230,30,42,.16);color:#ff5b66}
#cwx-term-root[data-theme="paper"] .t-tag.red{color:#cf1723}
.t-tag.amber{background:rgba(245,158,11,.16);color:var(--t-amber)}
.t-tag.purple{background:rgba(168,85,247,.18);color:var(--t-purple)}

.t-btn{
  appearance:none;cursor:pointer;padding:6px 12px;border-radius:11px;min-height:31px;
  border:1px solid var(--t-line-strong);background:var(--t-surface-2);color:var(--t-ink);
  font:600 12px/1.1 var(--t-sans);white-space:nowrap;transition:border-color .12s,background .12s;
}
.t-btn:hover{border-color:var(--t-cyan)}
.t-btn.is-lime{background:#d4ff00;border-color:#d4ff00;color:#07080a}
#cwx-term-root[data-theme="paper"] .t-btn.is-lime{border-color:#9fc000}
.t-btn.is-lime:hover{background:#e1ff4d}
.t-btn.is-danger{border-color:rgba(230,30,42,.55);color:#ff5b66;background:rgba(230,30,42,.08)}
#cwx-term-root[data-theme="paper"] .t-btn.is-danger{color:#cf1723}
.t-btn.is-mini{padding:4px 8px;min-height:26px;font-size:11px}
.t-btn:disabled{opacity:.45;cursor:not-allowed}

.t-input,.t-select,.t-textarea{
  width:100%;border-radius:11px;padding:7px 10px;
  border:1px solid var(--t-line-strong);background:var(--t-bg);color:var(--t-ink);
  font:400 12.5px/1.4 var(--t-sans);outline:none;
}
.t-input:focus,.t-select:focus,.t-textarea:focus{border-color:var(--t-lime)}
.t-textarea{resize:vertical;min-height:58px}
.t-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.t-row-sp{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}

/* 密讯与平板左右分栏 */
.t-msg-split{flex:1;min-height:0;display:grid;grid-template-columns:250px minmax(0,1fr);overflow:hidden}
.t-msg-side{
  min-height:0;overflow-y:auto;padding:10px;border-right:1px solid var(--t-line);
  display:flex;flex-direction:column;gap:8px;
}
.t-msg-side > *{flex-shrink:0}
.t-msg-main{min-height:0;display:flex;flex-direction:column;overflow:hidden}
.t-msg-main-hd{
  flex:0 0 auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;
  padding:8px 12px;border-bottom:1px solid var(--t-line);background:var(--t-surface);
}
.t-contact{
  display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:16px;
  background:var(--t-surface);border:1px solid var(--t-line);cursor:pointer;text-align:left;width:100%;
  color:var(--t-ink);transition:border-color .12s,background .12s;
}
.t-contact:hover,.t-contact.is-selected{border-color:var(--t-lime);background:var(--t-surface-2)}
.t-avatar{
  width:38px;height:38px;border-radius:13px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font:700 15px/1 var(--t-serif);background:#1b222c;color:#d4ff00;border:1px solid rgba(212,255,0,.35);
}
.t-avatar.is-cyan{color:#00e0cf;border-color:rgba(0,224,207,.4)}
.t-avatar.is-group{background:#d4ff00;color:#07080a;border-color:#d4ff00;font-family:var(--t-sans);font-size:13px}
.t-c-mid{min-width:0;flex:1}
.t-c-top{display:flex;align-items:center;gap:5px}
.t-c-top b{font-size:13px}
.t-c-last{font-size:11.5px;color:var(--t-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.t-chat-list{display:flex;flex-direction:column;gap:9px}
.t-bubble-wrap{display:flex;flex-direction:column;gap:3px;max-width:86%}
.t-bubble-wrap.is-me{align-self:flex-end;align-items:flex-end}
.t-bubble-wrap.is-them{align-self:flex-start;align-items:flex-start}
.t-bubble-meta{font-size:10.5px;color:var(--t-ink-3)}
.t-bubble{
  padding:8px 11px;border-radius:15px;font-size:12.5px;line-height:1.5;
  background:var(--t-surface-2);color:var(--t-ink);border:1px solid var(--t-line);word-break:break-word;
}
.t-bubble-wrap.is-me .t-bubble{
  background:#d4ff00;color:#07080a;border-color:#d4ff00;border-bottom-right-radius:5px;font-weight:500;
}
.t-bubble-wrap.is-them .t-bubble{border-bottom-left-radius:5px}
.t-chat-composer{
  flex:0 0 auto;display:flex;align-items:center;gap:7px;
  padding:8px 12px;border-top:1px solid var(--t-line);background:var(--t-bg);
}

/* 商店 */
.t-shop-grid{display:grid;grid-template-columns:1fr;gap:9px}
#cwx-term-root.is-wide .t-shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.t-bal-card{
  border-radius:18px;padding:12px 14px;background:#0e1217;color:#f4f5f2;
  border:1px solid rgba(212,255,0,.35);display:flex;align-items:center;justify-content:space-between;gap:8px;
}
.t-bal-card small{color:#9ca8b4;font-size:11px;display:block}
.t-bal-card b{font:700 21px/1.1 var(--t-mono);color:#d4ff00;font-variant-numeric:tabular-nums}
.t-prog{height:6px;border-radius:99px;background:var(--t-surface-2);overflow:hidden}
.t-prog i{display:block;height:100%;background:linear-gradient(90deg,#00e0cf,#d4ff00);border-radius:99px}
.t-sec-lbl{font-size:11.5px;font-weight:700;color:var(--t-ink-2);padding:2px 2px 0;letter-spacing:.04em}

/* 底层覆写 9 页签表单 */
.t-htabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;flex-shrink:0}
.t-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#cwx-term-root.is-wide .t-form-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.t-field{display:flex;flex-direction:column;gap:4px;min-width:0}
.t-field label{font-size:11px;color:var(--t-ink-3);font-weight:500}
.t-ro{
  padding:7px 10px;border-radius:11px;border:1px dashed var(--t-line-strong);
  background:var(--t-surface-2);font:700 13px/1.2 var(--t-mono);color:var(--t-cyan);
}
.t-ro.is-power{color:var(--t-lime-fg)}
.t-map-item{
  border-radius:14px;padding:9px 10px;background:var(--t-bg);
  border:1px solid var(--t-line);border-left:3px solid var(--t-lime);
  display:flex;flex-direction:column;gap:7px;
}
.t-check-row{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--t-ink-2);cursor:pointer}
.t-check-row input{width:16px;height:16px;accent-color:#d4ff00;margin:0}

/* 底部半屏抽屉 */
.t-sheet-mask{
  position:absolute;inset:0;z-index:25;background:rgba(0,0,0,.58);
  display:flex;flex-direction:column;justify-content:flex-end;padding:10px;
}
.t-sheet{
  border-radius:22px;background:var(--t-surface);border:1px solid var(--t-line-strong);
  padding:13px;display:flex;flex-direction:column;gap:9px;max-height:84%;overflow-y:auto;
  box-shadow:0 -12px 36px rgba(0,0,0,.55);
}
.t-sheet-grip{width:36px;height:4px;border-radius:99px;background:var(--t-line-strong);margin:-2px auto 2px}
.t-lock-bar{
  font-size:11px;padding:6px 10px;border-radius:10px;
  background:rgba(0,224,207,.1);border:1px solid rgba(0,224,207,.28);color:var(--t-cyan);
}

.t-switch{
  appearance:none;cursor:pointer;position:relative;width:40px;height:22px;border-radius:99px;
  background:var(--t-surface-2);border:1px solid var(--t-line-strong);flex-shrink:0;
  transition:background .15s,border-color .15s;
}
.t-switch::after{
  content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:99px;
  background:var(--t-ink-2);transition:transform .15s,background .15s;
}
.t-switch.is-on{background:#d4ff00;border-color:#d4ff00}
.t-switch.is-on::after{transform:translateX(18px);background:#07080a}

.t-toast{
  position:absolute;left:14px;right:14px;bottom:34px;z-index:40;
  padding:9px 12px;border-radius:13px;background:#07080a;color:#f4f5f2;
  border:1px solid #d4ff00;font-size:12px;line-height:1.4;
  box-shadow:0 10px 26px rgba(0,0,0,.6);pointer-events:none;
  opacity:0;transform:translateY(8px);transition:opacity .16s,transform .16s;
}
.t-toast.is-show{opacity:1;transform:translateY(0)}

@media (max-width:640px){
  #cwx-term-root,#cwx-term-root.is-wide{
    inset:0 !important;left:0 !important;top:0 !important;
    width:100vw !important;height:100dvh !important;max-height:none !important;
    padding:0 !important;border-radius:0 !important;border:0 !important;
    box-shadow:none !important;
  }
  #cwx-term-root .t-screen{border-radius:0 !important}
  #cwx-term-root .t-hw-btn{display:none !important}
  #cwx-term-root .t-statusbar{
    height:auto;min-height:44px;padding:max(10px,env(safe-area-inset-top)) 12px 6px;
  }
  #cwx-term-root .t-min-exit{display:inline-flex}
  #cwx-term-root .t-home-layout{display:flex;flex-direction:column}
  #cwx-term-root .t-shop-grid{grid-template-columns:1fr}
  #cwx-term-root .t-form-grid{grid-template-columns:1fr}
  #cwx-term-root .t-msg-split{display:flex;flex-direction:column}
  #cwx-term-root .t-win-wide{display:none}
  #cwx-term-orb{width:50px;height:50px;border-radius:15px}
}
`;

export function 注入终端样式(doc) {
  if (!doc || !doc.head) return;
  if (doc.getElementById(TERM_STYLE_ID)) return;
  const st = doc.createElement('style');
  st.id = TERM_STYLE_ID;
  st.textContent = TERM_CSS;
  doc.head.appendChild(st);
}

export function 移除终端样式(doc) {
  if (!doc) return;
  const old = doc.getElementById(TERM_STYLE_ID);
  if (old && old.parentNode) old.parentNode.removeChild(old);
}
