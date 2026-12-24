// ============================================================
// 迷宫饭 · 沉浸模式视觉令牌（暗喻幻想美学 · 日/夜双主题）
//
// 仅作用于 #dmk-immersion；与原生模式共用 localStorage['dmk:theme']。
// · 夜间（默认）：深板岩青炭 + 温旧象牙 + 飞白朱绯 / 天青 / 赭金
// · 日间（light）：护眼哑光古纸米灰（避开刺眼纯白）+ 浓墨字 + 手印朱绯印章
// · 边线采用内联 SVG 手绘不规则笔刷与纸层叠影，去除生硬直线方框感
// ============================================================

export const 沉浸令牌CSS = `
#dmk-immersion{
  --serif:"Crimson Pro","Noto Serif SC","Source Han Serif SC","Songti SC","STSong",Georgia,serif;
  --display:"Crimson Pro","Georgia","Palatino Linotype","Book Antiqua","Times New Roman","Noto Serif SC","Source Han Serif SC",serif;
  --sans:"Noto Sans SC",-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;
  --mono:"Source Code Pro",ui-monospace,Consolas,monospace;

  /* 夜间（默认）：深板岩青炭底 */
  --im-bg-main:#131b21;
  --im-bg-grad:radial-gradient(ellipse 68% 54% at 18% 8%,rgba(44,74,88,.42),transparent 65%),
               radial-gradient(ellipse 56% 48% at 88% 92%,rgba(128,36,64,.16),transparent 66%),
               linear-gradient(160deg,#1a262e 0%,#131b21 52%,#0e1419 100%);
  --im-spine-bg:rgba(12,17,22,0.74);
  --im-rail-bg:rgba(10,15,20,0.34);
  --im-wing-edge:rgba(10,15,20,0.58);
  --im-wing-mid:rgba(12,18,24,0.28);
  --im-wing-line:rgba(242,237,225,0.14);
  --im-geo-left:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 800' preserveAspectRatio='none'%3E%3Cline x1='8' y1='14' x2='8' y2='208' stroke='%23f2ede1' stroke-opacity='.24' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='10' y1='256' x2='10' y2='548' stroke='%23f2ede1' stroke-opacity='.20' stroke-width='0.85' vector-effect='non-scaling-stroke'/%3E%3Cline x1='7' y1='594' x2='7' y2='786' stroke='%23f2ede1' stroke-opacity='.22' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='0' x2='76' y2='92' stroke='%23e2a832' stroke-opacity='.34' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='34' x2='44' y2='148' stroke='%23f2ede1' stroke-opacity='.12' stroke-width='0.7' vector-effect='non-scaling-stroke'/%3E%3Cline x1='26' y1='168' x2='4' y2='332' stroke='%2335bdf2' stroke-opacity='.24' stroke-width='0.75' vector-effect='non-scaling-stroke'/%3E%3Cline x1='2' y1='520' x2='30' y2='664' stroke='%23f2ede1' stroke-opacity='.13' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='796' x2='78' y2='706' stroke='%23e2a832' stroke-opacity='.32' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='8,224 12,229 8,234 4,229' fill='none' stroke='%23e2a832' stroke-opacity='.52' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='4' y1='571' x2='14' y2='571' stroke='%23f2ede1' stroke-opacity='.32' stroke-width='0.8' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='9' cy='571' r='2' fill='%2335bdf2' fill-opacity='.55'/%3E%3C/svg%3E");
  --im-geo-right:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 88 800' preserveAspectRatio='none'%3E%3Cline x1='78' y1='12' x2='78' y2='226' stroke='%23f2ede1' stroke-opacity='.24' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='75' y1='266' x2='75' y2='574' stroke='%23f2ede1' stroke-opacity='.20' stroke-width='0.85' vector-effect='non-scaling-stroke'/%3E%3Cline x1='79' y1='618' x2='79' y2='788' stroke='%23f2ede1' stroke-opacity='.24' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='2' x2='4' y2='110' stroke='%23e2a832' stroke-opacity='.36' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='140' x2='38' y2='276' stroke='%23f2ede1' stroke-opacity='.12' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Cline x1='62' y1='318' x2='84' y2='492' stroke='%2335bdf2' stroke-opacity='.22' stroke-width='0.7' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='792' x2='6' y2='690' stroke='%23e2a832' stroke-opacity='.32' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='646' x2='44' y2='542' stroke='%23f2ede1' stroke-opacity='.12' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='77' cy='246' r='4.5' fill='none' stroke='%23e2a832' stroke-opacity='.48' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='69' y1='246' x2='85' y2='246' stroke='%23e2a832' stroke-opacity='.34' stroke-width='0.75' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='77,590 81,596 77,602 73,596' fill='none' stroke='%2335bdf2' stroke-opacity='.45' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='74' y1='72' x2='82' y2='72' stroke='%23f2ede1' stroke-opacity='.35' stroke-width='0.8' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-head:linear-gradient(90deg,rgba(226,168,50,.48) 0%,rgba(242,237,225,.24) 22%,transparent 34%,rgba(242,237,225,.14) 38%,rgba(242,237,225,.22) 76%,rgba(53,189,242,.30) 92%,transparent 100%);
  --im-charcoal:#0f151a;
  --im-surface-dlg:rgba(20,27,33,0.88);
  --im-surface-user:rgba(19,29,36,0.86);
  --im-surface-cu:rgba(22,27,33,0.92);
  --im-surface-comp:rgba(16,22,28,0.86);
  --im-surface-pop:#151f27;

  --im-ivory:#f2ede1;
  --im-ivory-2:#c7cac4;
  --im-muted:#90a0a7;
  --im-state-ink:#98aab3;
  --im-thought-ink:rgba(242,237,225,0.74);
  --im-outline:rgba(242,237,225,0.22);
  --im-outline-var:rgba(242,237,225,0.11);
  --im-track-bg:rgba(255,255,255,0.08);
  --im-check-fail-ink:#ff7b9d;
  --im-check-crit-ink:#ffd575;
  --im-gold-ink:#11161c;
  --im-active-nav-ink:#0f1419;
  --im-tag-bg:#f2ede1;
  --im-tag-ink:#11161c;
  --im-regen-ink:#11161c;
  --im-card-shadow:0 12px 26px -14px rgba(0,0,0,.72),0 2px 6px rgba(0,0,0,.35);
  --im-dlg-shadow:0 8px 18px rgba(0,0,0,.20);
  --im-cu-shadow:0 12px 24px rgba(0,0,0,.24);
  --im-paper-echo:rgba(242,237,225,.08);
  --im-astro-stroke:rgba(242,237,225,.10);
  --im-astro-gold:rgba(226,168,50,.15);
  --im-title-mark:rgba(226,168,50,.11);
  --im-mode-idle-bg:rgba(242,237,225,.09);
  --im-nav-hover-bg:rgba(53,189,242,.13);
  --im-gm-bg:rgba(20,27,34,.74);

  /* 强调色 */
  --im-crimson:#d6285a;
  --im-crimson-dark:#a81c45;
  --im-cyan:#35bdf2;
  --im-gold:#e2a832;
  --im-orange:#d96a2b;
  --im-orange-text:#f09056;
  --im-ok:#62ba83;
  --im-banner-bg:#121b22;
  --im-banner-ink:#f2ede1;
  --im-banner-stroke:rgba(53,189,242,.32);

  /* 飞白笔刷 & 手绘不规则边线 SVG */
  --im-brush-crimson:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 42' preserveAspectRatio='none'%3E%3Cpath d='M3 10 L18 5 L46 7 L78 2 L93 9 L87 21 L95 31 L71 37 L38 35 L11 39 L2 28 L6 18 Z' fill='%23d6285a'/%3E%3Cpath d='M0 15 L6 12 L4 21 Z M90 5 L96 3 L93 11 Z' fill='%23d6285a' opacity='.82'/%3E%3C/svg%3E");
  --im-brush-send:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 34' preserveAspectRatio='none'%3E%3Cpath d='M3 6 L28 2 L64 4 L93 2 L89 17 L94 29 L62 32 L26 30 L2 31 L5 18 Z' fill='%23d6285a'/%3E%3C/svg%3E");
  --im-brush-regen:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 34' preserveAspectRatio='none'%3E%3Cpath d='M4 5 L34 2 L66 4 L89 3 L86 17 L90 30 L58 32 L22 29 L3 31 L6 17 Z' fill='%23e8e0cf'/%3E%3Cpath d='M1 12 L6 10 L4 18 Z' fill='%23e8e0cf' opacity='.72'/%3E%3C/svg%3E");
  --im-brush-ivory:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 34' preserveAspectRatio='none'%3E%3Cpath d='M4 5 L38 2 L74 4 L126 1 L130 14 L124 29 L82 27 L41 31 L2 28 L6 16 Z' fill='%23f2ede1'/%3E%3Cpath d='M0 11 L5 9 L3 17 Z' fill='%23f2ede1' opacity='.8'/%3E%3C/svg%3E");
  --im-brush-orange-line:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 10' preserveAspectRatio='none'%3E%3Cpath d='M0 5 Q80 2 160 6 T320 4 L316 9 Q190 10 80 8 L2 9 Z' fill='%23d96a2b' opacity='.76'/%3E%3C/svg%3E");
  --im-edge-top:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q48 1 98 4.2 T202 3.2 T308 4.6 T400 2.5 L400 5.5 Q306 7 200 5.2 T96 6 T0 5.8 Z' fill='%23f2ede1' opacity='.52'/%3E%3C/svg%3E");
  --im-edge-cyan:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4.2 Q60 1.8 124 4.5 T258 3 T400 4.2 L400 5.8 Q254 5.2 122 6.4 T0 5.8 Z' fill='%2335bdf2' opacity='.56'/%3E%3C/svg%3E");
  --im-edge-cu:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 10' preserveAspectRatio='none'%3E%3Cpath d='M0 3 L78 5 L176 1.5 L290 5.2 L402 2 L500 4 L500 7.5 L388 8.8 L266 6.2 L148 8.4 L0 6.8 Z' fill='%23d96a2b' opacity='.84'/%3E%3C/svg%3E");
  --im-grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)' opacity='.042'/%3E%3C/svg%3E");

  /* 桥接共享五页（pages.js）语义变量 */
  --canvas:#131b21;
  --slip:rgba(18,25,31,0.90);
  --slip-border:rgba(242,237,225,0.16);
  --tint:rgba(242,237,225,0.055);
  --ink:var(--im-ivory);
  --ink-2:var(--im-ivory-2);
  --ink-3:var(--im-muted);
  --hairline:rgba(242,237,225,0.13);
  --hairline-strong:rgba(242,237,225,0.32);
  --ribbon:var(--im-ivory);
  --ribbon-ink:#11161c;
  --crimson:var(--im-crimson);
  --crimson-ink:#fff7f5;
  --teal:var(--im-cyan);
  --teal-ink:#0c171d;
  --gold:var(--im-gold);
  --hp:var(--im-crimson);
  --mp:var(--im-cyan);
  --ok:var(--im-ok);
  --warn:var(--im-orange);
  --grain:var(--im-grain);
  --map-filter:brightness(.9) contrast(1.06);
  --panel-shadow:0 16px 34px -18px rgba(0,0,0,.72);
  --avatar-filter-idle:contrast(1.05) saturate(.72) opacity(.88);
  --avatar-filter-here:contrast(1.05) saturate(.96) opacity(1);
}

/* ===== 日间主题（中性哑光素纸灰 · 零青绿偏色 · 轻盈柔影） ===== */
#dmk-immersion[data-theme="light"]{
  --im-bg-main:#e6e5e1;
  --im-bg-grad:radial-gradient(ellipse 68% 54% at 14% 10%,rgba(247,246,243,.90),transparent 65%),
               radial-gradient(ellipse 52% 44% at 88% 88%,rgba(120,122,126,.07),transparent 65%),
               radial-gradient(ellipse 46% 38% at 78% 12%,rgba(184,36,70,.045),transparent 60%),
               linear-gradient(160deg,#ecebe7 0%,#e3e2de 55%,#dad9d4 100%);
  --im-spine-bg:rgba(218,217,212,0.82);
  --im-rail-bg:rgba(222,221,216,0.44);
  --im-wing-edge:rgba(186,184,177,0.34);
  --im-wing-mid:rgba(206,204,198,0.14);
  --im-wing-line:rgba(29,32,36,0.11);
  --im-geo-left:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 800' preserveAspectRatio='none'%3E%3Cline x1='8' y1='14' x2='8' y2='208' stroke='%2323272c' stroke-opacity='.24' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='10' y1='256' x2='10' y2='548' stroke='%2323272c' stroke-opacity='.18' stroke-width='0.85' vector-effect='non-scaling-stroke'/%3E%3Cline x1='7' y1='594' x2='7' y2='786' stroke='%2323272c' stroke-opacity='.22' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='0' x2='76' y2='92' stroke='%23a26e1c' stroke-opacity='.38' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='34' x2='44' y2='148' stroke='%2323272c' stroke-opacity='.13' stroke-width='0.7' vector-effect='non-scaling-stroke'/%3E%3Cline x1='26' y1='168' x2='4' y2='332' stroke='%23bd1f46' stroke-opacity='.26' stroke-width='0.75' vector-effect='non-scaling-stroke'/%3E%3Cline x1='2' y1='520' x2='30' y2='664' stroke='%2323272c' stroke-opacity='.14' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='796' x2='78' y2='706' stroke='%23a26e1c' stroke-opacity='.34' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='8,224 12,229 8,234 4,229' fill='none' stroke='%23a26e1c' stroke-opacity='.56' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='4' y1='571' x2='14' y2='571' stroke='%2323272c' stroke-opacity='.34' stroke-width='0.8' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='9' cy='571' r='2' fill='%23bd1f46' fill-opacity='.52'/%3E%3C/svg%3E");
  --im-geo-right:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 88 800' preserveAspectRatio='none'%3E%3Cline x1='78' y1='12' x2='78' y2='226' stroke='%2323272c' stroke-opacity='.24' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='75' y1='266' x2='75' y2='574' stroke='%2323272c' stroke-opacity='.18' stroke-width='0.85' vector-effect='non-scaling-stroke'/%3E%3Cline x1='79' y1='618' x2='79' y2='788' stroke='%2323272c' stroke-opacity='.24' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='2' x2='4' y2='110' stroke='%23a26e1c' stroke-opacity='.40' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='140' x2='38' y2='276' stroke='%2323272c' stroke-opacity='.13' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Cline x1='62' y1='318' x2='84' y2='492' stroke='%2324697d' stroke-opacity='.24' stroke-width='0.7' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='792' x2='6' y2='690' stroke='%23a26e1c' stroke-opacity='.34' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='88' y1='646' x2='44' y2='542' stroke='%2323272c' stroke-opacity='.13' stroke-width='0.65' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='77' cy='246' r='4.5' fill='none' stroke='%23a26e1c' stroke-opacity='.52' stroke-width='0.9' vector-effect='non-scaling-stroke'/%3E%3Cline x1='69' y1='246' x2='85' y2='246' stroke='%23a26e1c' stroke-opacity='.36' stroke-width='0.75' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='77,590 81,596 77,602 73,596' fill='none' stroke='%2324697d' stroke-opacity='.48' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='74' y1='72' x2='82' y2='72' stroke='%2323272c' stroke-opacity='.36' stroke-width='0.8' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-head:linear-gradient(90deg,rgba(162,110,28,.46) 0%,rgba(35,39,44,.22) 22%,transparent 34%,rgba(35,39,44,.14) 38%,rgba(35,39,44,.20) 76%,rgba(189,31,70,.28) 92%,transparent 100%);
  --im-charcoal:#f1f0ec;
  --im-surface-dlg:rgba(248,247,244,0.95);
  --im-surface-user:rgba(237,240,242,0.95);
  --im-surface-cu:rgba(246,244,240,0.96);
  --im-surface-comp:rgba(246,245,242,0.94);
  --im-surface-pop:#f2f1ed;

  --im-ivory:#1d2024;
  --im-ivory-2:#3d4146;
  --im-muted:#5c6166;
  --im-state-ink:#4e5a5f;
  --im-thought-ink:#494e53;
  --im-outline:rgba(29,32,36,0.20);
  --im-outline-var:rgba(29,32,36,0.11);
  --im-track-bg:rgba(29,32,36,0.11);
  --im-check-fail-ink:#a61b41;
  --im-check-crit-ink:#8a5609;
  --im-gold-ink:#fffaf2;
  --im-active-nav-ink:#fff8f5;
  --im-tag-bg:#1f2328;
  --im-tag-ink:#f5f4f0;
  --im-regen-ink:#f5f4f0;
  --im-card-shadow:0 4px 12px -8px rgba(24,26,28,.16),0 1px 2px rgba(24,26,28,.06);
  --im-dlg-shadow:0 3px 9px rgba(24,26,28,.07);
  --im-cu-shadow:0 5px 14px rgba(24,26,28,.09);
  --im-paper-echo:rgba(29,32,36,.055);
  --im-astro-stroke:rgba(29,32,36,.09);
  --im-astro-gold:rgba(162,110,28,.16);
  --im-title-mark:rgba(189,31,70,.085);
  --im-mode-idle-bg:rgba(29,32,36,.08);
  --im-nav-hover-bg:rgba(36,105,125,.10);
  --im-gm-bg:rgba(250,249,245,.86);

  --im-crimson:#bd1f46;
  --im-crimson-dark:#931436;
  --im-cyan:#24697d;
  --im-gold:#a26e1c;
  --im-orange:#b85220;
  --im-orange-text:#9e4216;
  --im-ok:#2e6d48;
  --im-banner-bg:#deddd8;
  --im-banner-ink:#1d2024;
  --im-banner-stroke:rgba(36,105,125,.30);

  --im-brush-crimson:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 42' preserveAspectRatio='none'%3E%3Cpath d='M3 10 L18 5 L46 7 L78 2 L93 9 L87 21 L95 31 L71 37 L38 35 L11 39 L2 28 L6 18 Z' fill='%23bd1f46'/%3E%3Cpath d='M0 15 L6 12 L4 21 Z M90 5 L96 3 L93 11 Z' fill='%23bd1f46' opacity='.82'/%3E%3C/svg%3E");
  --im-brush-send:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 34' preserveAspectRatio='none'%3E%3Cpath d='M3 6 L28 2 L64 4 L93 2 L89 17 L94 29 L62 32 L26 30 L2 31 L5 18 Z' fill='%23bd1f46'/%3E%3C/svg%3E");
  --im-brush-regen:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 34' preserveAspectRatio='none'%3E%3Cpath d='M4 5 L34 2 L66 4 L89 3 L86 17 L90 30 L58 32 L22 29 L3 31 L6 17 Z' fill='%2323272c'/%3E%3Cpath d='M1 12 L6 10 L4 18 Z' fill='%2323272c' opacity='.72'/%3E%3C/svg%3E");
  --im-brush-ivory:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 34' preserveAspectRatio='none'%3E%3Cpath d='M4 5 L38 2 L74 4 L126 1 L130 14 L124 29 L82 27 L41 31 L2 28 L6 16 Z' fill='%231f2328'/%3E%3Cpath d='M0 11 L5 9 L3 17 Z' fill='%231f2328' opacity='.8'/%3E%3C/svg%3E");
  --im-edge-top:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q48 1 98 4.2 T202 3.2 T308 4.6 T400 2.5 L400 5.5 Q306 7 200 5.2 T96 6 T0 5.8 Z' fill='%232a2e33' opacity='.30'/%3E%3C/svg%3E");
  --im-edge-cyan:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4.2 Q60 1.8 124 4.5 T258 3 T400 4.2 L400 5.8 Q254 5.2 122 6.4 T0 5.8 Z' fill='%2324697d' opacity='.44'/%3E%3C/svg%3E");

  --canvas:#e6e5e1;
  --slip:rgba(248,247,244,0.95);
  --slip-border:rgba(29,32,36,0.14);
  --tint:rgba(29,32,36,0.05);
  --hairline:rgba(29,32,36,0.15);
  --hairline-strong:rgba(29,32,36,0.34);
  --ribbon:#1f2328;
  --ribbon-ink:#f5f4f0;
  --crimson-ink:#fff8f5;
  --teal-ink:#f4fbfc;
  --map-filter:none;
  --panel-shadow:0 6px 16px -12px rgba(24,26,28,.18);
}

#dmk-immersion :where(button,a,input,select,textarea,[tabindex]):focus-visible{
  outline:2px solid var(--im-cyan);
  outline-offset:2px;
}

@media(prefers-reduced-motion:reduce){
  #dmk-immersion, #dmk-immersion *, #dmk-immersion *::before, #dmk-immersion *::after{
    animation-duration:.01ms !important;
    transition-duration:.01ms !important;
  }
}
`;
