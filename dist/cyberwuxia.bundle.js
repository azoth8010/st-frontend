var G={map:"world-map.webp",silhouetteMale:"silhouette-male.webp",silhouetteFemale:"silhouette-female.webp"},ie=[{id:"霜剑关",x:48,y:19,tag:"极北",slogan:"极北永冬关隘",desc:"北方永冬关隘。关墙横跨冻土峡谷，冰晶钢在零下数十度淬炼成形。特产：冰晶钢、寒霜殿功法手抄本、冻原雪莲。",factions:["寒霜殿","关防军"]},{id:"铬尖塔市",x:25,y:33,tag:"高原",slogan:"垂直数据巨城",desc:"垂直数据巨城。每一寸墙壁都是数据终端，能到达的楼层决定社会地位。特产：数据分析服务、AI训练数据集、稀土精炼品。",factions:["天枢院","幻视数据"]},{id:"荒原镇",x:22,y:43,tag:"荒漠",slogan:"边境废土前哨",desc:"边境废土前哨废旧集装箱拼凑的棚屋，新人的规矩是“请全场喝一轮酒”。特产：野火烈酒、废土地图、变异兽素材。",factions:["荒原猎手"]},{id:"铁锋城",x:46,y:30,tag:"山脉",slogan:"工业武道之都",desc:"工业武道之都。铁水与焚香弥漫，锻炉火光映红夜空。决斗是日常社交。特产：铁锋钢兵刃、地热淬火液、锻造设计图。",factions:["断流剑宗","玄铁门"]},{id:"虚核",x:47,y:40,tag:"地下",slogan:"地下隐匿之城",desc:"地下隐匿之城。隧道如迷宫，恒暗潮湿。敲三下示好——四下是有急事。特产：基因改造生物制品、黑市义体、未注册实验药品。",factions:["灵枢生技","黑医联盟"]},{id:"锈钉城",x:56,y:37,tag:"废墟",slogan:"锈蚀工业废墟",desc:"被时代遗忘的工业废墟。锈迹高炉改造成住宅，墙缝耐重金属野草是唯一的绿意。特产：废铁改造武器、二手义体零件。",factions:["锈骨帮"]},{id:"霓渊市",x:76,y:31,tag:"陨坑",slogan:"陨坑科技深渊",desc:"巨型陨石坑内的科技深渊。全息广告覆盖每一寸表面，天空被投影染成人造黄昏。特产：义体植入物、神经接口芯片、合成食品。",factions:["天工集团","星脉科技","焰心宗"]},{id:"玄霄都",x:49,y:56,tag:"首都",slogan:"政治权力中枢",desc:"政治权力中枢。等级森严到连电梯都有权限分级，茶楼包间才是真正做决策的地方。特产：加密档案、玄霄司制式装备、景观锦鲤。",factions:["玄霄司"]},{id:"碎星渡",x:47,y:68,tag:"河港",slogan:"三河中立贸易港",desc:"三河交汇中立贸易城。十余个功能岛由桥与渡船相连。每月初一开河市，敌方亦可同场交易，打架者终身禁入。特产：河底打捞古董、航运保险、商会信用证。",factions:["雷音寺","碎星商会"]},{id:"青鸾市",x:83,y:73,tag:"海港",slogan:"海贸信息枢纽",desc:"海贸信息枢纽。“消息比钱值钱”是市井信条，全民习惯饮早茶交换情报。特产：加密通讯终端、走私稀有材料、海底古董。",factions:["幻视数据","赤练会","青冥阁"]}],Ge=[{idx:0,label:"0 潜流初现",desc:"暗流初起，各方势力暗中布局。"},{idx:1,label:"1 霓渊异动",desc:"核心城邦信号异常，黑市与义体线索浮出水面。"},{idx:2,label:"2 势力博弈",desc:"宗门与巨企台面交锋加剧，局势牵一发动全身。"},{idx:3,label:"3 江湖新纪",desc:"旧局重塑，自由沙盒开启全新江湖格局与旅程。"}],Ke=["荒原变异潮","天工秘研","影杀契约","古武遗迹","锈钉城暴动"],Se={简陋:20,普通:50,精良:100,豪华:200},Ye=["公寓","工坊","道场","商号","豪宅"],Ze=["休息","修炼","锻造","收入"],Qe={沈焰:"shen-yan",陆行舟:"lu-xingzhou",顾长渊:"gu-changyuan",雷铮:"lei-zheng",铁鸢:"tie-yuan",拓跋野:"tuoba-ye",阿铁:"a-tie",钱铁生:"qian-tiesheng",叶轻舞:"ye-qingwu",苏月白:"su-yuebai",薛红妆:"xue-hongzhuang",明远:"ming-yuan",陆星河:"lu-xinghe",方砚秋:"fang-yanqiu",顾明轩:"gu-mingxuan",秦霜华:"qin-shuanghua",孟雪晴:"meng-xueqing",周正:"zhou-zheng",白芷:"bai-zhi",荆十三:"jing-shisan",苏小小:"su-xiaoxiao",霍枭:"huo-xiao"};var xe=[{min:0,name:"凡躯境"},{min:100,name:"初窥境"},{min:500,name:"贯通境"},{min:1500,name:"大成境"},{min:3500,name:"宗师境"},{min:6e3,name:"天极境"}];function L(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Ne(){try{let e=L();if(e&&e.document)return e.document}catch{}return typeof document<"u"?document:null}function Z(e=L()){try{let n=e&&e.SillyTavern,r=n&&typeof n.getContext=="function"?n.getContext():null;if(!r)return;if(r.groupId!=null&&r.groupId!=="")return"group:"+String(r.groupId);let a=r.characterId;if(a==null||a==="")return null;let i=r.characters,o=(Array.isArray(i)||i)&&i[a];return o&&o.avatar?"char:"+String(o.avatar):"charId:"+String(a)}catch{return}}function Ae(e){let n=Math.max(0,Math.round(Number(e)||0)),r=0;for(let o=0;o<xe.length;o++)n>=xe[o].min&&(r=o);let a=xe[r],i=xe[r+1]||null;return{name:a.name,chars:a.name.split(""),nextName:i?i.name:null,diff:i?Math.max(0,i.min-n):0}}function Kt(){return{世界:{日期:"2187-07-02",时段:"黄昏",时间:"18:30",天气:"酸雨",所在城市:"霓渊市",当前区域:"下城九号街角",治安态:"黑市活跃"},玩家:{档案:{姓名:"未建档",性别:"男",出身:"江湖散人",所属势力:"散人",称号:""},属性:{力量:60,敏捷:60,内力:60,体质:60,精神:60},派生:{战力值:60,境界:"凡躯境",最大生命:220,最大内力:220,最大精神:220,最大体力:220},状态:{生命:220,内力:220,精神:220,体力:220,义体负荷:0,异常状态:[]},功法:{},义体:{神经:null,躯干:null,四肢:null,感官:null},装备:{武器:null,防具:null,饰品:null},背包:{},信用点:0,江湖声望:0},战斗:{交战中:!1,敌方简报:"",环境修正:""},在场:[],人物:{},势力关系:{},任务:{},据点:{},世界演进:{暗流阶段:0,动态事件:{荒原变异潮:"潜伏",天工秘研:"潜伏",影杀契约:"潜伏",古武遗迹:"潜伏",锈钉城暴动:"潜伏"},节点:{}},_nextUid:1}}function Le(){try{if(typeof getLastMessageId=="function"){let e=Number(getLastMessageId());if(Number.isInteger(e)&&e>=0)return e}}catch{}try{let e=L();if(e&&typeof e.getLastMessageId=="function"){let n=Number(e.getLastMessageId());if(Number.isInteger(n)&&n>=0)return n}}catch{}return-1}function je(){let e=Le(),n=L();try{let r=typeof Mvu<"u"&&Mvu||n&&n.Mvu;if(r&&typeof r.getMvuData=="function"){let a=r.getMvuData(e>=0?{type:"message",message_id:e}:{type:"message"}),i=a&&a.stat_data||a&&a.data&&a.data.stat_data;if(i&&typeof i=="object")return i}}catch{}try{let r=typeof getVariables=="function"?getVariables:n&&typeof n.getVariables=="function"?n.getVariables:null;if(r){let a=r(e>=0?{type:"message",message_id:e}:{type:"message"});if(a&&a.stat_data&&typeof a.stat_data=="object")return a.stat_data;if(a&&(a.玩家||a.世界))return a}}catch{}return null}function H(){let e=je(),n=Kt();if(!e||typeof e!="object")return n;let r={世界:Object.assign({},n.世界,e.世界||{}),玩家:{档案:Object.assign({},n.玩家.档案,e.玩家?.档案||{}),属性:Object.assign({},n.玩家.属性,e.玩家?.属性||{}),派生:Object.assign({},n.玩家.派生,e.玩家?.派生||{}),状态:Object.assign({},n.玩家.状态,e.玩家?.状态||{}),功法:e.玩家?.功法&&typeof e.玩家.功法=="object"?e.玩家.功法:{},义体:Object.assign({},n.玩家.义体,e.玩家?.义体||{}),装备:Object.assign({},n.玩家.装备,e.玩家?.装备||{}),背包:e.玩家?.背包&&typeof e.玩家.背包=="object"?e.玩家.背包:{},信用点:Number.isFinite(Number(e.玩家?.信用点))?Number(e.玩家.信用点):0,江湖声望:Number.isFinite(Number(e.玩家?.江湖声望))?Number(e.玩家.江湖声望):0},战斗:Object.assign({},n.战斗,e.战斗||{}),在场:Array.isArray(e.在场)?e.在场.slice():[],人物:e.人物&&typeof e.人物=="object"?e.人物:{},势力关系:e.势力关系&&typeof e.势力关系=="object"?e.势力关系:{},任务:e.任务&&typeof e.任务=="object"?e.任务:{},据点:e.据点&&typeof e.据点=="object"?e.据点:{},世界演进:{暗流阶段:Math.max(0,Math.min(3,Math.round(Number(e.世界演进?.暗流阶段)||0))),动态事件:Object.assign({},n.世界演进.动态事件,e.世界演进?.动态事件||{}),节点:e.世界演进?.节点&&typeof e.世界演进.节点=="object"?e.世界演进.节点:{}},_nextUid:Number(e._nextUid)||1};Array.isArray(r.玩家.状态.异常状态)||(r.玩家.状态.异常状态=[]);let a=r.玩家.属性,i=Math.round(((+a.力量||0)+(+a.敏捷||0)+(+a.内力||0)+(+a.体质||0)+(+a.精神||0))/5);return r.玩家.派生.战力值=Number.isFinite(Number(e.玩家?.派生?.战力值))?Number(e.玩家.派生.战力值):i,r.玩家.派生.境界=e.玩家?.派生?.境界||Ae(r.玩家.派生.战力值).name,r}function et(e){let n=Object.entries(e&&typeof e=="object"?e:{}),r=0,a=0;for(let[,i]of n){if(!i||typeof i!="object")continue;let o=(i.状态||"正常")==="正常";o&&(r+=1);let c=Array.isArray(i.功能)?i.功能:[];o&&c.includes("收入")&&(a+=Se[i.规模]||0)}return{total:n.length,active:r,dailyIncome:a}}function tt(e){return!e||(e.状态||"正常")!=="正常"||!(Array.isArray(e.功能)?e.功能:[]).includes("收入")?0:Se[e.规模]||0}function nt(e){let n=Le(),r=L(),a=typeof getVariables=="function"?getVariables:r&&typeof r.getVariables=="function"?r.getVariables:null,i=typeof setVariables=="function"?setVariables:r&&typeof r.setVariables=="function"?r.setVariables:null;if(!a||!i||!e)return!1;try{let o=n>=0?{type:"message",message_id:n}:{type:"message"},c=a(o)||{},l=c.stat_data?JSON.parse(JSON.stringify(c.stat_data)):null;return!l||!l.人物||!l.人物[e]?!1:(l.人物[e].置顶=!l.人物[e].置顶,i({...c,stat_data:l},o),!0)}catch{return!1}}function at(e){let n=Le(),r=L(),a=typeof getVariables=="function"?getVariables:r&&typeof r.getVariables=="function"?r.getVariables:null,i=typeof setVariables=="function"?setVariables:r&&typeof r.setVariables=="function"?r.setVariables:null;if(!a||!i)return!1;try{let o=n>=0?{type:"message",message_id:n}:{type:"message"},c=a(o)||{},l=Object.assign({},c,{stat_data:e,display_data:e});return i(l,o),!0}catch{return!1}}function rt(e){let n=String(e||"").trim();if(!n)return!1;let r=Ne();if(!r||!r.querySelector)return!1;let a=r.querySelector("#send_textarea");if(!a)return!1;let i=String(a.value||"").trim();a.value=i?i+`
`+n:n;try{let o=L(),c=o&&o.Event||Event;a.dispatchEvent(new c("input",{bubbles:!0}))}catch{}try{typeof a.focus=="function"&&a.focus()}catch{}return!0}function it(e){let n=String(e||"").trim().toLowerCase();return n==="女"||n.includes("女")||n==="female"||n==="f"}var Me="cwx-v8-style",Yt=`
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
`;function ot(e){if(!e||!e.head||e.getElementById&&e.getElementById(Me))return;let n=e.createElement("style");n.id=Me,n.textContent=Yt,e.head.appendChild(n)}function st(e){try{let n=e&&e.getElementById&&e.getElementById(Me);n&&n.parentNode&&n.parentNode.removeChild(n)}catch{}}var ue="azoth8010/st-assets",Zt="cards/cyberwuxia/files/",Qt="/user/files/cyberwuxia/",en="cwx-asset-cache-v1",tn=1,U="images",ct="cwx:localPack",nn="cwx:cdn:assets",pt="cwx:autoUpdate",fe=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],K=new Map,an="main";function Oe(e){try{return(L().localStorage||localStorage).getItem(e)||""}catch{return""}}function lt(e,n){try{(L().localStorage||localStorage).setItem(e,n)}catch{}}function oe(){return Oe(ct)==="1"}function dt(e){return lt(ct,e?"1":"0"),!!e}function ge(){return Oe(pt)==="1"}function xt(e){return lt(pt,e?"1":"0"),!!e}function $e(){let e=Oe(nn);if(!e)return fe.slice();let n=fe.find(r=>r.prefix===e);return n?[n].concat(fe.filter(r=>r.prefix!==e)):fe.slice()}function ft(e,n,r=an){let a=Zt+String(n||"").replace(/^\/+/,"");return e.raw?`${e.prefix}${ue}/${r}/${a}`:`${e.prefix}${ue}@${r}/${a}`}function rn(e){let n=String(e||"").replace(/^\/+/,""),r=[];oe()&&r.push(Qt+n);for(let a of $e())r.push(ft(a,n));return r}function he(){return new Promise(e=>{try{let n=L().indexedDB||(typeof indexedDB<"u"?indexedDB:null);if(!n||typeof n.open!="function")return e(null);let r=n.open(en,tn);r.onupgradeneeded=()=>{let a=r.result;a.objectStoreNames.contains("bundles")||a.createObjectStore("bundles",{keyPath:"key"}),a.objectStoreNames.contains(U)||a.createObjectStore(U,{keyPath:"key"})},r.onsuccess=()=>e(r.result),r.onerror=()=>e(null),r.onblocked=()=>e(null)}catch{e(null)}})}async function on(e){let n=await he();return n?new Promise(r=>{let a=i=>{try{n.close()}catch{}r(i)};try{let i=n.transaction(U,"readonly").objectStore(U).get(e);i.onsuccess=()=>a(i.result||null),i.onerror=()=>a(null)}catch{a(null)}}):null}async function sn(e,n){let r=await he();if(r)return new Promise(a=>{let i=()=>{try{r.close()}catch{}a()};try{let o=r.transaction(U,"readwrite");o.objectStore(U).put({key:e,blob:n,size:n.size||0,at:Date.now()}),o.oncomplete=i,o.onerror=i}catch{i()}})}async function ut(){let e=await he();return e?new Promise(n=>{let r=a=>{try{e.close()}catch{}n(a)};try{let a=e.transaction(U,"readonly").objectStore(U).getAll();a.onsuccess=()=>{let i=Array.isArray(a.result)?a.result:[],o=i.reduce((c,l)=>c+(Number(l?.size)||0),0);r({count:i.length,bytes:o})},a.onerror=()=>r({count:0,bytes:0})}catch{r({count:0,bytes:0})}}):{count:0,bytes:0}}async function gt(){K.forEach(n=>{try{URL.revokeObjectURL(n)}catch{}}),K.clear();let e=await he();return e?new Promise(n=>{let r=a=>{try{e.close()}catch{}n(a)};try{let a=e.transaction(U,"readwrite");a.objectStore(U).clear(),a.oncomplete=()=>r(!0),a.onerror=()=>r(!1)}catch{r(!1)}}):!0}async function ht(){let e=$e().map(n=>n.raw?`${n.prefix}${ue}/main/cards/cyberwuxia/manifest.json?t=${Date.now()}`:`${n.prefix}${ue}@main/cards/cyberwuxia/manifest.json?t=${Date.now()}`);for(let n of e)try{let r=await fetch(n,{cache:"no-store"});if(!r||!r.ok)continue;let a=await r.json();if(a&&a.card==="cyberwuxia"&&Array.isArray(a.files))return{ok:!0,count:a.count,totalBytes:a.totalBytes,version:a.version||"1.0.0"}}catch{}return{ok:!1}}function we(e,n,r={}){if(!e||!n)return;let a=String(n).replace(/^\/+/,""),i=typeof r.onFail=="function"?r.onFail:null,o=typeof r.onOk=="function"?r.onOk:null;if(K.has(a)){e.src=K.get(a),o&&o(e);return}let c=rn(a),l=0,w=!1,x=()=>{if(w)return;if(l>=c.length){i&&i(e);return}let C=c[l++];e.onerror=x,e.onload=()=>{o&&o(e)},e.src=C};if(typeof fetch!="function"||typeof URL>"u"||typeof URL.createObjectURL!="function"){x();return}return on(a).then(C=>{if(w)return;if(C&&C.blob){let u=URL.createObjectURL(C.blob);K.set(a,u),e.onload=()=>{o&&o(e)},e.src=u;return}x();let m=ft($e()[0],a);fetch(m,{cache:"default"}).then(u=>{if(u&&u.ok)return u.blob().then(b=>{b&&b.size>0&&sn(a,b)})}).catch(()=>{})}).catch(()=>x()),()=>{w=!0}}function wt(){K.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),K.clear()}var bt="cwx_dice_config",mt="cwx_dice_lock",vt="cwx-combat-die",cn={enabled:!0},Ie=!1,Q=null,Te=[],be=null,me=[];function yt(){try{let e=L(),n=typeof getVariables=="function"?getVariables:e&&typeof e.getVariables=="function"?e.getVariables:null;return n?n({type:"chat"})||{}:{}}catch{return{}}}function Ct(e){try{let n=L(),r=typeof insertOrAssignVariables=="function"?insertOrAssignVariables:n&&typeof n.insertOrAssignVariables=="function"?n.insertOrAssignVariables:null;return r?(r(e,{type:"chat"}),!0):!1}catch{return!1}}function pn(){let e=L(),n="default",r=0;try{let a=e&&e.SillyTavern&&typeof e.SillyTavern.getContext=="function"?e.SillyTavern.getContext():null;if(a&&(a.chatId&&(n=String(a.chatId)),Array.isArray(a.chat))){for(let i=a.chat.length-1;i>=0;i--)if(a.chat[i]&&a.chat[i].is_user){r=i;break}}}catch{}return{chatId:n,userFloor:r,lockKey:`${n}::${r}`}}function ln(){let e=Z(L());return e===void 0?!0:!Q&&e?(Q=e,!0):Q?e===Q:!0}function dn(){try{let e=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(e),e[0]%100+1}catch{return Math.floor(Math.random()*100)+1}}function Be(){me.forEach(e=>{try{e()}catch{}})}function Nn(e){return me.push(e),()=>{me=me.filter(n=>n!==e)}}function xn(){let e=yt()[bt];return e&&typeof e=="object"&&typeof e.enabled=="boolean"?{enabled:e.enabled}:Object.assign({},cn)}function se(){return!!xn().enabled}function kt(e){return Ct({[bt]:{enabled:!!e}}),e||J(),Be(),!!e}function ze(){let e=yt()[mt];return e&&typeof e=="object"&&Number.isFinite(Number(e.roll))?e:null}function Re(e,n){let r=Number(e)||0,a=Math.max(0,Math.min(100,Number(n)||0));return a>0&&r<=a?"义体过载红线命中":r>=85?"致命破绽（大优）":r>=50?"占优压制":r>=20?"僵持拉锯":"露怯吃亏"}function fn(e){let n=e||H(),r=!!(n.战斗&&n.战斗.交战中),a=Number(n.玩家?.状态?.义体负荷||0);return r||a>=50}function J(){try{let e=L(),n=typeof uninjectPrompts=="function"?uninjectPrompts:e&&typeof e.uninjectPrompts=="function"?e.uninjectPrompts:null;n&&n([vt])}catch{}}function un(e=!1){let n=pn(),r=ze();if(!e&&r&&r.lockKey===n.lockKey&&Number(r.roll)>=1&&Number(r.roll)<=100)return{roll:Number(r.roll),lockKey:n.lockKey,reused:!0,at:r.at||Date.now()};let i={roll:dn(),lockKey:n.lockKey,chatId:n.chatId,userFloor:n.userFloor,at:Date.now()};return Ct({[mt]:i}),Be(),{...i,reused:!1}}function gn(e,n,r){let a=Math.max(0,Math.min(100,Number(n)||0)),i=Re(e,a);return`
<cwx_combat_rng>
[本轮单值暗骰 D100 = ${e}｜触发源：${r?"交战中":"高义体负荷"}｜义体负荷：${a}/100｜参考区间：${i}]
1. 仅在交锋或义体超频/受 EMP 影响时使用本骰，同一用户楼层 Swipe 不重洗。
`+(a===0?`2. 当前义体负荷为 0（纯武零改造），完全免疫义体过载与 EMP 失灵。
`:`2. 过载红线：本骰 ${e} ${e<=a?"≤":">"} 负荷 ${a}，${e<=a?"须兑现义体过热/神经噪点或局部失灵":"本轮未触发过载"}。
`)+`3. 常规区间：85-100 致命破绽 / 50-84 占优压制 / 20-49 僵持拉锯 / 1-19 露怯吃亏。只作叙事参考，正文自然兑现。
</cwx_combat_rng>`}function hn(){if(!ln())return J(),{injected:!1,reason:"other-card"};if(!se())return J(),{injected:!1,reason:"disabled"};let e=H();if(!fn(e))return J(),{injected:!1,reason:"idle"};let n=un(!1),r=Number(e.玩家?.状态?.义体负荷||0),a=!!e.战斗?.交战中,i=gn(n.roll,r,a),o=L(),c=typeof injectPrompts=="function"?injectPrompts:o&&typeof o.injectPrompts=="function"?o.injectPrompts:null;if(c){J();try{c([{id:vt,position:"in_chat",depth:0,role:"system",content:i,should_scan:!1}],{once:!0})}catch{}}return{injected:!0,roll:n.roll,reused:n.reused,content:i}}function ee(){if(Te.forEach(e=>{try{e()}catch{}}),Te=[],be){try{be()}catch{}be=null}J(),Q=null,Ie=!1}function Et(){if(Ie)return ee;Ie=!0;let e=L();Q=Z(e);let n=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events;if(typeof eventOn!="function"||!n)return ee;let r=o=>{o&&typeof o.stop=="function"&&Te.push(()=>o.stop())};if(n.MESSAGE_SENT){let o=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;try{r(o(n.MESSAGE_SENT,()=>{hn()}))}catch{}}if(n.GENERATION_ENDED)try{r(eventOn(n.GENERATION_ENDED,J))}catch{}if(n.CHAT_CHANGED)try{r(eventOn(n.CHAT_CHANGED,()=>{J(),Be()}))}catch{}let a=typeof window<"u"?window:e,i=()=>ee();try{a.addEventListener("pagehide",i,{once:!0})}catch{}try{a.addEventListener("unload",i,{once:!0})}catch{}return be=()=>{try{a.removeEventListener("pagehide",i)}catch{}try{a.removeEventListener("unload",i)}catch{}},ee}var _t="cwx:sfx",te=null;function ce(){try{return(L().localStorage||localStorage).getItem(_t)==="1"}catch{return!1}}function St(e){try{(L().localStorage||localStorage).setItem(_t,e?"1":"0")}catch{}return e&&$("toggle"),!!e}function $(e="tap"){if(ce())try{let n=L(),r=n.AudioContext||n.webkitAudioContext||(typeof AudioContext<"u"?AudioContext:null);if(!r)return;te||(te=new r);let a=te.currentTime,i=te.createOscillator(),o=te.createGain();i.type=e==="open"?"triangle":"square";let c=e==="open"?280:e==="close"?210:e==="toggle"?520:410,l=e==="open"?420:e==="close"?140:c*.78;i.frequency.setValueAtTime(c,a),i.frequency.exponentialRampToValueAtTime(Math.max(80,l),a+.045),o.gain.setValueAtTime(.035,a),o.gain.exponentialRampToValueAtTime(.001,a+.05),i.connect(o),o.connect(te.destination),i.start(a),i.stop(a+.055)}catch{}}var wn=/(api[_-]?key|token|secret|password|cookie|authorization|credential)/i;function ve(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(ve);let n={};for(let[r,a]of Object.entries(e))r==="__proto__"||r==="constructor"||r==="prototype"||wn.test(r)||(n[r]=ve(a));return n}function bn(){let e=je()||H();return{schema:"cyberwuxia/backup/v1",card:"cyberwuxia",exportedAt:new Date().toISOString(),stat_data:ve(e)}}function Nt(){return JSON.stringify(bn(),null,2)}function At(e){let n;try{n=JSON.parse(String(e||""))}catch(o){return{ok:!1,error:"JSON 解析失败："+(o?.message||o)}}if(!n||typeof n!="object")return{ok:!1,error:"备份内容必须是 JSON 对象"};let r=n.stat_data&&typeof n.stat_data=="object"?n.stat_data:null;if(!r||!r.玩家&&!r.世界)return{ok:!1,error:"缺少有效的 stat_data.玩家 或 stat_data.世界 字段"};let a=ve(r);return at(a)?{ok:!0,data:a}:{ok:!1,error:"当前环境不可写回楼层变量（请在真实酒馆对话内导入）"}}function t(e,n,r,a){let i=e.createElement(n);return r&&(i.className=r),a!=null&&(i.textContent=String(a)),i}function mn(e,n){let r=String(n||"凡躯境").split("").slice(0,3),a="http://www.w3.org/2000/svg",i=c=>typeof e.createElementNS=="function"?e.createElementNS(a,c):e.createElement(c),o=i("svg");return o.setAttribute("viewBox","0 0 72 216"),o.setAttribute("class","cwx-poster-realm-svg"),o.setAttribute("aria-hidden","true"),r.forEach((c,l)=>{let w=i("text");w.setAttribute("x","36"),w.setAttribute("y",String(56+l*66)),w.setAttribute("text-anchor","middle"),w.setAttribute("font-family",'"STSong","SimSun","Noto Serif SC",serif'),w.setAttribute("font-size","58"),w.setAttribute("font-weight","700"),w.setAttribute("fill","none"),w.setAttribute("stroke","#ffffff"),w.setAttribute("stroke-width","1.8"),w.textContent=c,o.appendChild(w)}),o}function Lt(e,n){let r=Math.max(1,Number(n)||1);return Math.max(0,Math.min(100,Math.round((Number(e)||0)*100/r)))}function jt(e,n,r){let a=r.玩家,i=a.档案,o=a.属性,c=a.状态,l=a.派生,w=Ae(l.战力值),x=it(i.性别),C=t(e,"div","cwx-player-grid"),m=t(e,"div","cwx-poster"),u=t(e,"img","cwx-poster-sil"+(x?" is-female":""));u.alt=x?"女侠客剪影":"男侠客剪影",u.setAttribute("data-asset",x?G.silhouetteFemale:G.silhouetteMale),we(u,x?G.silhouetteFemale:G.silhouetteMale),m.appendChild(u),m.appendChild(t(e,"div","cwx-poster-vig")),m.appendChild(t(e,"div","cwx-poster-slash")),m.appendChild(mn(e,w.name));let b=t(e,"div","cwx-poster-top");b.appendChild(t(e,"div","cwx-poster-kicker","CYBER·WUXIA // PLAYER")),b.appendChild(t(e,"div","cwx-poster-name",i.姓名||"无名行客"));let g=t(e,"div","cwx-poster-badges");i.称号&&g.appendChild(t(e,"span","cwx-pbadge",i.称号)),g.appendChild(t(e,"span","cwx-pbadge is-ghost",i.所属势力||"散人")),i.性别&&g.appendChild(t(e,"span","cwx-pbadge is-ghost",i.性别)),b.appendChild(g),i.出身&&b.appendChild(t(e,"div","cwx-poster-meta",i.出身)),m.appendChild(b);let f=t(e,"div","cwx-poster-bot"),s=t(e,"div","cwx-poster-pow");s.appendChild(t(e,"div","cwx-poster-pow-l","战力值")),s.appendChild(t(e,"div","cwx-poster-pow-v",String(l.战力值))),s.appendChild(t(e,"div","cwx-poster-pow-d",w.nextName?`距${w.nextName} +${w.diff}`:"已臻天极之巅")),f.appendChild(s);let y=t(e,"div","cwx-poster-ft"),_=t(e,"div");_.appendChild(t(e,"small","","信用点")),_.appendChild(t(e,"b","",String(a.信用点)));let v=t(e,"div");v.appendChild(t(e,"small","","江湖声望")),v.appendChild(t(e,"b","",(a.江湖声望>0?"+":"")+a.江湖声望)),y.appendChild(_),y.appendChild(v),f.appendChild(y),m.appendChild(f),C.appendChild(m);let k=t(e,"div","cwx-right-stack");if(r.战斗&&r.战斗.交战中){let j=t(e,"div","cwx-combat-banner");j.appendChild(t(e,"b","","◆ 交战中"+(r.战斗.敌方简报?" · "+r.战斗.敌方简报:""))),r.战斗.环境修正&&j.appendChild(t(e,"span","cwx-muted","环境修正："+r.战斗.环境修正)),k.appendChild(j)}let S=t(e,"div","cwx-card"),N=t(e,"div","cwx-sec-head");N.appendChild(t(e,"span","cwx-sec-title","五维基础")),N.appendChild(t(e,"span","cwx-muted","0~9999")),S.appendChild(N);let d=t(e,"div","cwx-stats-row");["力量","敏捷","内力","体质","精神"].forEach(j=>{let I=t(e,"div","cwx-stat-box");I.appendChild(t(e,"div","cwx-stat-l",j)),I.appendChild(t(e,"div","cwx-stat-v",String(o[j]??0))),d.appendChild(I)}),S.appendChild(d),k.appendChild(S);let E=t(e,"div","cwx-card"),T=t(e,"div","cwx-sec-head");T.appendChild(t(e,"span","cwx-sec-title","气血与义体红线")),T.appendChild(t(e,"span","cwx-muted",c.义体负荷>=50?"负荷过热警戒":"运转平稳")),E.appendChild(T);let B=t(e,"div","cwx-gauges"),O=(j,I,D,P)=>{let q=t(e,"div","cwx-g-row");q.appendChild(t(e,"span","cwx-g-l",j));let A=t(e,"div","cwx-g-track"),W=t(e,"div","cwx-g-fill "+P);W.style&&(W.style.width=Lt(I,D)+"%"),A.appendChild(W),q.appendChild(A),q.appendChild(t(e,"span","cwx-g-val",`${I}/${D}`)),B.appendChild(q)};if(O("生命",c.生命,l.最大生命,"is-hp"),O("内力",c.内力,l.最大内力,"is-mp"),O("精神",c.精神,l.最大精神,"is-sp"),O("体力",c.体力,l.最大体力,"is-stm"),O("义体负荷",c.义体负荷,100,"is-load"+(c.义体负荷>=50?" is-high":"")),E.appendChild(B),Array.isArray(c.异常状态)&&c.异常状态.length){let j=t(e,"div","cwx-debuffs");c.异常状态.forEach(I=>j.appendChild(t(e,"span","cwx-debuff",I))),E.appendChild(j)}k.appendChild(E);let z=t(e,"div","cwx-card"),R=t(e,"div","cwx-sec-head");R.appendChild(t(e,"span","cwx-sec-title","四槽植入义体")),z.appendChild(R);let F=t(e,"div","cwx-cyber-grid");[["神经","NEURAL"],["躯干","TORSO"],["四肢","LIMBS"],["感官","OPTICS"]].forEach(([j,I])=>{let D=t(e,"div","cwx-cyber-slot");D.appendChild(t(e,"small","",`${j} // ${I}`)),D.appendChild(t(e,"b","",a.义体[j]||"空槽（0负荷）")),F.appendChild(D)}),z.appendChild(F),k.appendChild(z),C.appendChild(k),n.appendChild(C)}function Mt(e,n,r,a,i){let o=r.玩家,c=t(e,"div","cwx-card");c.style.marginBottom="12px";let l=t(e,"div","cwx-sec-head");l.appendChild(t(e,"span","cwx-sec-title","外置装备")),l.appendChild(t(e,"span","cwx-muted","穿脱不产生义体负荷")),c.appendChild(l);let w=t(e,"div","cwx-eq-grid");["武器","防具","饰品"].forEach(_=>{let v=t(e,"div","cwx-cyber-slot");v.appendChild(t(e,"small","",_)),v.appendChild(t(e,"b","",o.装备[_]||"未佩戴")),w.appendChild(v)}),c.appendChild(w),n.appendChild(c);let x=t(e,"div","cwx-card");x.style.marginBottom="12px";let C=t(e,"div","cwx-sec-head"),m=Object.entries(o.功法||{});if(C.appendChild(t(e,"span","cwx-sec-title",`功法卷宗（${m.length}）`)),x.appendChild(C),!m.length)x.appendChild(t(e,"div","cwx-muted","暂未修习功法。"));else{let _=t(e,"div","cwx-skill-grid");m.forEach(([,v])=>{let k=t(e,"div","cwx-cyber-slot");k.appendChild(t(e,"small","",`${v.流派||"武道"} · ${v.阶位||"初阶"} · 熟练 ${v.熟练度??0}%`)),k.appendChild(t(e,"b","",v.名称||"未命名功法")),v.简介&&k.appendChild(t(e,"div","cwx-muted",v.简介));let S=t(e,"div","cwx-prog"),N=t(e,"i");N.style&&(N.style.width=Lt(v.熟练度??0,100)+"%"),S.appendChild(N),k.appendChild(S),_.appendChild(k)}),x.appendChild(_)}n.appendChild(x);let u=t(e,"div","cwx-card"),b=t(e,"div","cwx-sec-head"),g=Object.entries(o.背包||{});b.appendChild(t(e,"span","cwx-sec-title",`随身行囊（${g.length}）`));let f=t(e,"input","cwx-search");f.type="text",f.placeholder="筛选物品名或类型…",f.value=a.bagQuery||"",f.addEventListener("input",()=>{a.bagQuery=f.value,i()}),b.appendChild(f),u.appendChild(b);let s=String(a.bagQuery||"").trim(),y=g.filter(([_,v])=>!s||_.includes(s)||String(v?.类型||"").includes(s));if(!y.length)u.appendChild(t(e,"div","cwx-muted",s?"没有匹配的物品。":"行囊空空如也。"));else{let _=t(e,"div","cwx-bag-list");y.forEach(([v,k])=>{let S=t(e,"div","cwx-bag-item"),N=t(e,"div");N.appendChild(t(e,"b","",v)),N.appendChild(t(e,"div","cwx-muted",`${k?.类型||"杂物"}${k?.描述?" · "+k.描述:""}`)),S.appendChild(N),S.appendChild(t(e,"b","","×"+(k?.数量??1))),_.appendChild(S)}),u.appendChild(_)}n.appendChild(u)}function Ot(e,n,r,a,i){let o=et(r.据点),c=t(e,"div","cwx-base-bar"),l=t(e,"div","cwx-base-metrics"),w=t(e,"span");w.appendChild(t(e,"b","",String(o.total))),w.appendChild(e.createTextNode(" 处据点"));let x=t(e,"span","is-inc");x.appendChild(t(e,"b","",`+${o.dailyIncome}`)),x.appendChild(e.createTextNode("/日"));let C=t(e,"span","cwx-help-tip","?");C.title="每日收入汇总：仅统计「正常」且含「收入」功能的据点（简陋 +20 / 普通 +50 / 精良 +100 / 豪华 +200）。",x.appendChild(C);let m=t(e,"span");m.appendChild(t(e,"b","",`${o.active}/${o.total}`)),m.appendChild(e.createTextNode(" 正常运转")),l.appendChild(w),l.appendChild(x),l.appendChild(m),c.appendChild(l);let u=t(e,"div");u.style.display="flex",u.style.gap="5px",u.style.flexWrap="wrap",["全部",...Ye].forEach(f=>{let s=t(e,"button","cwx-chip"+((a.baseFilter||"全部")===f?" is-on":""),f);s.type="button",s.addEventListener("click",()=>{$("tap"),a.baseFilter=f,i()}),u.appendChild(s)}),c.appendChild(u),n.appendChild(c);let b=Object.entries(r.据点||{}).filter(([,f])=>{let s=a.baseFilter||"全部";return s==="全部"||f?.类型===s});if(!b.length){n.appendChild(t(e,"div","cwx-card cwx-muted","当前名下暂无符合筛选条件的据点。"));return}let g=t(e,"div","cwx-base-grid");b.forEach(([f,s])=>{let y=t(e,"div","cwx-base-card"),_=t(e,"div","cwx-base-art");_.appendChild(t(e,"span","cwx-base-art-tag",`${s.类型||"据点"} // ${s.规模||"普通"}`));let v=(s.状态||"正常")==="正常";_.appendChild(t(e,"span","cwx-base-art-st"+(v?"":" is-fix"),s.状态||"正常")),_.appendChild(t(e,"span","cwx-base-art-ph","图槽预留 · 建筑影像")),y.appendChild(_);let k=t(e,"div","cwx-base-body"),S=t(e,"div","cwx-base-head");S.appendChild(t(e,"b","",s.名称||f));let N=tt(s);S.appendChild(t(e,"span","cwx-base-inc",N>0?`+${N}/日`:"无日收")),k.appendChild(S),k.appendChild(t(e,"div","cwx-muted",`${s.城市||"未知城市"} · ${s.规模||"普通"}规模`)),s.简介&&k.appendChild(t(e,"div","",s.简介));let d=t(e,"div","cwx-base-funcs"),E=Array.isArray(s.功能)?s.功能:[];Ze.forEach(T=>{let B=E.includes(T);d.appendChild(t(e,"span",B?"is-on":"",`${B?"◆":"◇"} ${T}`))}),k.appendChild(d),y.appendChild(k),g.appendChild(y)}),n.appendChild(g)}function $t(e,n,r,a,i){let o=r.世界.所在城市||"霓渊市",c=a.selectedCity||o,l=ie.find(d=>d.id===c)||ie[0],w=[100,135,175],x=w.includes(a.mapZoom)?a.mapZoom:100,C=t(e,"div","cwx-map-grid"),m=t(e,"div","cwx-map-wrap"),u=t(e,"div","cwx-map-toolbar");u.appendChild(t(e,"span","cwx-map-title","十城舆图"));let b=t(e,"div");b.style.display="flex",b.style.gap="4px",b.style.flexWrap="wrap",w.forEach(d=>{let E=t(e,"button","cwx-tbtn",`${d}%`);E.type="button",d===x&&E.style&&(E.style.borderColor="#c6ff29",E.style.color="#c6ff29"),E.addEventListener("click",()=>{$("tap"),a.mapZoom=d,i()}),b.appendChild(E)});let g=t(e,"button","cwx-tbtn","复位");g.type="button",g.addEventListener("click",()=>{$("tap"),a.mapZoom=100,a.selectedCity=o,i()}),b.appendChild(g),u.appendChild(b),m.appendChild(u);let f=t(e,"div","cwx-map-scroll"),s=t(e,"div","cwx-map-canvas");s.style&&(s.style.width=x+"%");let y=t(e,"img");y.alt="赛博武侠十城舆图",y.setAttribute("data-asset",G.map),we(y,G.map),s.appendChild(y),ie.forEach(d=>{let E=t(e,"button","cwx-city-dot"+(d.id===o?" is-cur":"")+(d.id===l.id?" is-sel":""));E.type="button",E.setAttribute("data-city",d.id),E.style&&(E.style.left=d.x+"%",E.style.top=d.y+"%"),E.appendChild(t(e,"i","cwx-dot")),E.appendChild(t(e,"span","",d.id)),E.addEventListener("click",()=>{$("tap"),a.selectedCity=d.id,i()}),s.appendChild(E)}),f.appendChild(s),m.appendChild(f);let _=t(e,"div","cwx-city-pills");ie.forEach(d=>{let E=t(e,"button","cwx-city-pill"+(d.id===o?" is-cur":"")+(d.id===l.id?" is-sel":""),d.id===o?`● ${d.id}`:d.id);E.type="button",E.setAttribute("data-city-pill",d.id),E.addEventListener("click",()=>{$("tap"),a.selectedCity=d.id,i()}),_.appendChild(E)}),m.appendChild(_),C.appendChild(m);let v=t(e,"div","cwx-city-panel");v.appendChild(t(e,"div","cwx-muted",`${l.tag} // ${l.id===o?"当前所在":l.slogan}`)),v.appendChild(t(e,"h3","",l.id)),v.appendChild(t(e,"div","",l.desc)),v.appendChild(t(e,"div","cwx-muted","驻城势力："+l.factions.join(" / ")));let k=Object.entries(r.人物||{}).filter(([,d])=>d&&d.所在城市===l.id).map(([d])=>d);v.appendChild(t(e,"div","cwx-muted","已知在城人物："+(k.length?k.join("、"):"暂无记录")));let S=Object.entries(r.据点||{}).filter(([,d])=>d&&d.城市===l.id).map(([d,E])=>E.名称||d);S.length&&v.appendChild(t(e,"div","cwx-muted","名下据点："+S.join("、")));let N=t(e,"button","cwx-btn"+(l.id===o?"":" is-lime"),l.id===o?"已身处此城":`前往${l.id}`);N.type="button",N.disabled=l.id===o,N.addEventListener("click",()=>{$("tap");let d=rt(`我动身前往${l.id}。`);N.textContent=d?`已填入：前往${l.id}`:"当前环境无输入框"}),v.appendChild(N),C.appendChild(v),n.appendChild(C)}function It(e,n,r,a,i){let o=new Set(r.在场||[]),c=Object.entries(r.人物||{}).sort(([C,m],[u,b])=>{let g=o.has(C)?0:1,f=o.has(u)?0:1;if(g!==f)return g-f;let s=m?.置顶?0:1,y=b?.置顶?0:1;return s!==y?s-y:(Number(b?.好感度)||0)-(Number(m?.好感度)||0)}),l=t(e,"div","cwx-sec-head");if(l.appendChild(t(e,"span","cwx-sec-title",`人物档案（${c.length}）`)),l.appendChild(t(e,"span","cwx-muted","排序：在场 → 置顶 → 好感")),n.appendChild(l),!c.length)n.appendChild(t(e,"div","cwx-card cwx-muted","暂未结识任何人物。"));else{let C=t(e,"div","cwx-npc-grid");c.forEach(([m,u])=>{let b=t(e,"div","cwx-npc-card"),g=t(e,"div","cwx-npc-top"),f=t(e,"div","cwx-npc-ava");f.appendChild(t(e,"span","",m.slice(0,1)));let s=Qe[m];if(s){let d=t(e,"img");d.alt=m,d.loading="lazy",we(d,`portraits/${s}.webp`,{onFail:()=>{d.parentNode&&d.parentNode.removeChild(d)}}),f.appendChild(d)}g.appendChild(f);let y=t(e,"div","cwx-npc-head"),_=t(e,"div","cwx-npc-title"),v=t(e,"b","",m+(o.has(m)?" · 在场":"")),k=t(e,"button","cwx-pin-btn"+(u?.置顶?" is-on":""),u?.置顶?"已置顶":"置顶");k.type="button",k.setAttribute("data-pin",m),k.addEventListener("click",()=>{$("tap"),nt(m)||(u.置顶=!u.置顶),i()}),_.appendChild(v),_.appendChild(k),y.appendChild(_),y.appendChild(t(e,"div","cwx-muted",`${u?.阵营||"散人"} · ${u?.境界||"凡躯境"} · ${u?.所在城市||"未知"}`)),y.appendChild(t(e,"div","cwx-muted",`关系：${u?.关系||"陌生"}${u?.近期记忆?" · "+u.近期记忆:""}`)),g.appendChild(y),b.appendChild(g);let S=t(e,"details","cwx-priv");S.appendChild(t(e,"summary","","私密与好感档案（默认折叠）"));let N=t(e,"div","cwx-priv-body");N.appendChild(t(e,"span","",`好感度：${u?.好感度??0}`)),N.appendChild(t(e,"span","",`性欲值：${u?.性欲值??0}`)),N.appendChild(t(e,"span","",`状态：${u?.性器官状态||"常规"}`)),S.appendChild(N),b.appendChild(S),C.appendChild(b)}),n.appendChild(C)}let w=t(e,"div","cwx-sec-head");w.style.marginTop="16px";let x=Object.entries(r.势力关系||{});if(w.appendChild(t(e,"span","cwx-sec-title",`势力关系（${x.length}）`)),n.appendChild(w),!x.length)n.appendChild(t(e,"div","cwx-card cwx-muted","暂无已建立关系的势力。"));else{let C=t(e,"div","cwx-fac-table");x.forEach(([m,u])=>{let b=Math.max(-100,Math.min(100,Number(u?.声望)||0)),g=t(e,"div","cwx-fac-row"),f=t(e,"div","cwx-fac-bar"+(b<0?" is-bad":""));f.style&&(f.style.width=Math.max(4,Math.abs(b))+"%"),g.appendChild(f);let s=t(e,"div");s.appendChild(t(e,"b","",m)),u?.职务&&s.appendChild(t(e,"span","cwx-muted"," · "+u.职务)),g.appendChild(s),g.appendChild(t(e,"span","",`${u?.立场||"中立"} · ${(b>0?"+":"")+b}`)),C.appendChild(g)}),n.appendChild(C)}}function Tt(e,n,r,a,i){let o=r.世界演进,c=t(e,"div","cwx-sec-head");c.appendChild(t(e,"span","cwx-sec-title","主线暗流")),n.appendChild(c);let l=t(e,"div","cwx-track");Ge.forEach(g=>{let f="cwx-track-step"+(g.idx<o.暗流阶段?" is-done":g.idx===o.暗流阶段?" is-cur":""),s=t(e,"div",f);s.appendChild(t(e,"div","cwx-diamond")),s.appendChild(t(e,"b","",g.label)),l.appendChild(s)}),n.appendChild(l);let w=t(e,"div","cwx-sec-head");w.appendChild(t(e,"span","cwx-sec-title","五大动态事件")),n.appendChild(w);let x=t(e,"div","cwx-ev-grid");Ke.forEach(g=>{let f=o.动态事件[g]||"潜伏",s=f==="爆发"?"is-hot":f==="发酵"?"is-mid":f==="已干预"||f==="已落幕"?"is-ok":"",y=t(e,"div","cwx-ev-box");y.appendChild(t(e,"b","",g)),y.appendChild(t(e,"span","cwx-ev-state "+s,f)),x.appendChild(y)}),n.appendChild(x);let C=t(e,"div","cwx-sec-head");C.appendChild(t(e,"span","cwx-sec-title","任务卷宗"));let m=t(e,"div");m.style.display="flex",m.style.gap="4px",m.style.flexWrap="wrap",["全部","主线","支线","委托","悬赏"].forEach(g=>{let f=t(e,"button","cwx-chip"+((a.questFilter||"全部")===g?" is-on":""),g);f.type="button",f.addEventListener("click",()=>{$("tap"),a.questFilter=g,i()}),m.appendChild(f)}),C.appendChild(m),n.appendChild(C);let u=Object.entries(r.任务||{}).filter(([,g])=>(a.questFilter||"全部")==="全部"||g?.类型===a.questFilter);if(!u.length)n.appendChild(t(e,"div","cwx-card cwx-muted","当前暂无符合筛选的任务。"));else{let g=t(e,"div","cwx-quest-list");u.forEach(([f,s])=>{let y=t(e,"div","cwx-quest-item"),_=t(e,"div");_.appendChild(t(e,"span","cwx-q-tag"+(s?.类型==="主线"?" is-main":""),s?.类型||"支线")),_.appendChild(t(e,"b","",s?.名称||f)),y.appendChild(_),y.appendChild(t(e,"div","cwx-muted",`状态：${s?.状态||"进行中"}${s?.来源?" · 来源："+s.来源:""}${s?.报酬?" · 报酬："+s.报酬:""}`)),s?.进度&&y.appendChild(t(e,"div","",s.进度)),g.appendChild(y)}),n.appendChild(g)}let b=Object.entries(o.节点||{});if(b.length){let g=t(e,"div","cwx-sec-head");g.style.marginTop="14px",g.appendChild(t(e,"span","cwx-sec-title",`已触发世界演进节点（${b.length}）`)),n.appendChild(g);let f=t(e,"div","cwx-card");b.forEach(([s,y])=>f.appendChild(t(e,"div","cwx-muted",`· ${s}：${y}`))),n.appendChild(f)}}function Bt(e,n,r,a,i,o){let c=t(e,"div","cwx-set-grid"),l=t(e,"div","cwx-set-row"),w=t(e,"div");w.appendChild(t(e,"b","","单值破绽 / 义体过载暗骰"));let x=ze();w.appendChild(t(e,"div","cwx-muted",x?`已锁定本轮 D100=${x.roll}（${Re(x.roll,r.玩家.状态.义体负荷)}）· 防 Swipe 重洗`:"默认开启 · 仅交战或义体负荷 ≥50 时注入，日常零消耗"));let C=t(e,"button","cwx-switch",se()?"已开启":"已关闭");C.type="button",C.setAttribute("aria-pressed",String(se())),C.addEventListener("click",()=>{let A=kt(!se());$("toggle"),C.setAttribute("aria-pressed",String(A)),C.textContent=A?"已开启":"已关闭"}),l.appendChild(w),l.appendChild(C),c.appendChild(l);let m=t(e,"div","cwx-set-row"),u=t(e,"div");u.appendChild(t(e,"b","","轻交互音效")),u.appendChild(t(e,"div","cwx-muted","纯 WebAudio 合成短音，无外部音频文件"));let b=t(e,"button","cwx-switch",ce()?"已开启":"已关闭");b.type="button",b.setAttribute("aria-pressed",String(ce())),b.addEventListener("click",()=>{let A=St(!ce());b.setAttribute("aria-pressed",String(A)),b.textContent=A?"已开启":"已关闭"}),m.appendChild(u),m.appendChild(b),c.appendChild(m);let g=t(e,"div","cwx-set-row"),f=t(e,"div");f.appendChild(t(e,"b","","远端自动更新")),f.appendChild(t(e,"div","cwx-muted","关闭时严格锁定验签版本，避免静默漂移"));let s=t(e,"button","cwx-switch",ge()?"已开启":"已锁版");s.type="button",s.setAttribute("aria-pressed",String(ge())),s.addEventListener("click",()=>{let A=xt(!ge());$("toggle"),s.setAttribute("aria-pressed",String(A)),s.textContent=A?"已开启":"已锁版"}),g.appendChild(f),g.appendChild(s),c.appendChild(g);let y=t(e,"div","cwx-set-row"),_=t(e,"div");_.appendChild(t(e,"b","","优先本地素材包")),_.appendChild(t(e,"div","cwx-muted","优先读取 /user/files/cyberwuxia/ 离线图片"));let v=t(e,"button","cwx-switch",oe()?"已开启":"未启用");v.type="button",v.setAttribute("aria-pressed",String(oe())),v.addEventListener("click",()=>{let A=dt(!oe());$("toggle"),v.setAttribute("aria-pressed",String(A)),v.textContent=A?"已开启":"未启用"}),y.appendChild(_),y.appendChild(v),c.appendChild(y),n.appendChild(c);let k=t(e,"div","cwx-card");k.style.marginTop="12px";let S=t(e,"div","cwx-sec-head");S.appendChild(t(e,"span","cwx-sec-title","离线缓存与资产校验")),k.appendChild(S);let N=t(e,"div","cwx-muted",a.cacheMsg||"点击下方按钮查看当前缓存占用或检查远端素材清单。"),d=t(e,"div");d.style.display="flex",d.style.gap="8px",d.style.flexWrap="wrap",d.style.marginTop="8px";let E=t(e,"button","cwx-btn","检查远端清单");E.type="button",E.addEventListener("click",async()=>{E.disabled=!0;let A=await ht();a.cacheMsg=A.ok?`远端资产清单正常：v${A.version}，共 ${A.count} 个文件（${(A.totalBytes/1024).toFixed(1)} KB）。`:"未能访问远端资产清单，离线缓存或本地包仍可继续使用。",i()});let T=t(e,"button","cwx-btn","统计缓存");T.type="button",T.addEventListener("click",async()=>{let A=await ut();a.cacheMsg=`当前已缓存 ${A.count} 张图片，约 ${(A.bytes/1024).toFixed(1)} KB。`,i()});let B=t(e,"button","cwx-btn","清空图片缓存");B.type="button",B.addEventListener("click",async()=>{await gt(),a.cacheMsg="已清空 IndexedDB 图片缓存。",i()}),d.appendChild(E),d.appendChild(T),d.appendChild(B),k.appendChild(N),k.appendChild(d),n.appendChild(k);let O=t(e,"div","cwx-card");O.style.marginTop="12px";let z=t(e,"div","cwx-sec-head");z.appendChild(t(e,"span","cwx-sec-title","脱敏 JSON 备份")),z.appendChild(t(e,"span","cwx-muted","仅含游戏变量 stat_data，自动剔除密钥/Token")),O.appendChild(z);let R=t(e,"textarea","cwx-backup-ta");R.placeholder="点击导出生成脱敏存档 JSON，或粘贴备份 JSON 后点导入…",R.value=a.backupText||"",R.addEventListener("input",()=>{a.backupText=R.value});let F=t(e,"div");F.style.display="flex",F.style.gap="8px",F.style.marginTop="8px",F.style.flexWrap="wrap";let j=t(e,"button","cwx-btn is-lime","导出当前存档");j.type="button",j.addEventListener("click",()=>{a.backupText=Nt(),a.backupMsg="已生成脱敏 JSON 备份，可复制保存。",i()});let I=t(e,"button","cwx-btn","导入并覆写当前楼层");I.type="button",I.addEventListener("click",()=>{let A=At(a.backupText||R.value);a.backupMsg=A.ok?"备份已校验并写入当前楼层。":"导入失败："+A.error,A.ok&&o&&typeof o.refresh=="function"?o.refresh():i()}),F.appendChild(j),F.appendChild(I),O.appendChild(R),O.appendChild(F),a.backupMsg&&O.appendChild(t(e,"div","cwx-muted",a.backupMsg)),n.appendChild(O);let D=t(e,"div","cwx-set-row");D.style.marginTop="12px";let P=t(e,"div");P.appendChild(t(e,"b","","沉浸模式")),P.appendChild(t(e,"div","cwx-muted","预留接口 · 待独立视觉定稿后接入"));let q=t(e,"button","cwx-btn","即将推出");q.type="button",q.disabled=!0,D.appendChild(P),D.appendChild(q),n.appendChild(D)}var De="cwx-root",zt="cwx:theme",Rt="cwx:orb-pos",Dt="cwx:panel-pos",ye=[{id:"player",num:"01",name:"玩家",fn:jt},{id:"bag",num:"02",name:"武囊",fn:Mt},{id:"base",num:"03",name:"据点",fn:Ot},{id:"map",num:"04",name:"舆图",fn:$t},{id:"npc",num:"05",name:"人物",fn:It},{id:"quest",num:"06",name:"任务",fn:Tt},{id:"setting",num:"07",name:"设置",fn:Bt}];function Pt(e,n,r){try{let a=(e.localStorage||localStorage).getItem(n);return a?JSON.parse(a):r}catch{return r}}function Vt(e,n,r){try{(e.localStorage||localStorage).setItem(n,JSON.stringify(r))}catch{}}function Ft(e){try{return Number(e.innerWidth||1280)<=640}catch{return!1}}function pe(e,n,r,a,i){let o=Math.max(320,Number(i.innerWidth||1280)),c=Math.max(320,Number(i.innerHeight||800));return{x:Math.max(4,Math.min(Math.max(4,o-r-4),Math.round(e))),y:Math.max(4,Math.min(Math.max(4,c-a-4),Math.round(n)))}}function qt(){let e=L(),n=Ne();if(!n||!n.body)return null;if(e.__CWX_SHELL__&&n.getElementById(De))return e.__CWX_SHELL__;ot(n),Et();let r=n.getElementById(De);r&&r.parentNode&&r.parentNode.removeChild(r);let a="ink";try{let p=(e.localStorage||localStorage).getItem(zt);(p==="paper"||p==="ink")&&(a=p)}catch{}let i=!1,o="player",c=Z(e),l={bagQuery:"",baseFilter:"全部",questFilter:"全部",mapZoom:100,selectedCity:"",cacheMsg:"",backupText:"",backupMsg:""},w=n.createElement("div");w.id=De,w.setAttribute("data-theme",a);let x=n.createElement("button");x.id="cwx-orb",x.type="button",x.setAttribute("aria-label","打开赛博武侠面板");let C=n.createElement("span");C.className="cwx-orb-zh",C.textContent="侠";let m=n.createElement("span");m.className="cwx-orb-en",m.textContent="CWX",x.appendChild(C),x.appendChild(m);let u=Number(e.innerWidth||1280),b=Number(e.innerHeight||800),g=Pt(e,Rt,null),f=pe(g?g.x:u-72,g?g.y:Math.round(b*.42),54,54,e);x.style&&(x.style.left=f.x+"px",x.style.top=f.y+"px");let s=n.createElement("div");s.id="cwx-panel",s.setAttribute("role","dialog"),s.setAttribute("aria-label","赛博武侠卷宗面板");let y=Pt(e,Dt,null),_=Math.min(940,Math.round(u*.94)),v=Math.min(680,Math.round(b*.88)),k=pe(y?y.x:Math.round((u-_)/2),y?y.y:Math.round((b-v)/2),_,v,e);s.style&&(s.style.left=k.x+"px",s.style.top=k.y+"px");let S=n.createElement("div");S.className="cwx-top";let N=n.createElement("div");N.className="cwx-clock";let d=n.createElement("div");d.className="cwx-top-meta";let E=n.createElement("div");E.className="cwx-loc";let T=n.createElement("div");T.className="cwx-env",d.appendChild(E),d.appendChild(T);let B=n.createElement("div");B.className="cwx-top-actions";let O=n.createElement("button");O.type="button",O.className="cwx-tbtn",O.textContent=a==="ink"?"素纸":"暗墨";let z=n.createElement("button");z.type="button",z.className="cwx-tbtn",z.setAttribute("aria-label","收起面板"),z.textContent="×",B.appendChild(O),B.appendChild(z),S.appendChild(N),S.appendChild(d),S.appendChild(B);let R=n.createElement("div");R.className="cwx-nav",R.setAttribute("role","tablist");let F=[];ye.forEach(p=>{let h=n.createElement("button");h.type="button",h.className="cwx-tab"+(p.id===o?" is-on":""),h.setAttribute("role","tab"),h.setAttribute("data-tab",p.id),h.setAttribute("aria-selected",String(p.id===o));let M=n.createElement("span");M.className="cwx-tn",M.textContent=p.num,h.appendChild(M),h.appendChild(n.createTextNode(p.name)),h.addEventListener("click",()=>{$("tap"),o=p.id,I(),P()}),F.push(h),R.appendChild(h)});let j=n.createElement("div");j.className="cwx-body",s.appendChild(S),s.appendChild(R),s.appendChild(j),w.appendChild(x),w.appendChild(s),n.body.appendChild(w);function I(){F.forEach(p=>{let h=p.getAttribute("data-tab")===o;p.className="cwx-tab"+(h?" is-on":""),p.setAttribute("aria-selected",String(h))})}function D(p){let h=p.世界;N.textContent=`${String(h.日期||"2187-07-02").replace(/-/g,".")} ${h.时间||"09:00"}`,E.innerHTML="";let M=n.createElement("span");if(M.textContent=h.所在城市||"霓渊市",E.appendChild(M),h.当前区域){let _e=n.createElement("span");_e.className="cwx-loc-area",_e.textContent=h.当前区域,E.appendChild(_e)}T.innerHTML="";let V=n.createElement("span");V.textContent=`${h.时段||"上午"} · ${h.天气||"晴"}`,T.appendChild(V);let X=n.createElement("span"),Gt=h.治安态==="戒严"||h.治安态==="暴乱";X.className="cwx-sec"+(Gt?" is-alert":""),X.textContent=h.治安态||"常规",T.appendChild(X)}function P(){let p=H();D(p),j.innerHTML="",(ye.find(M=>M.id===o)||ye[0]).fn(n,j,p,l,P,de)}function q(p){a=p==="paper"?"paper":"ink",w.setAttribute("data-theme",a),O.textContent=a==="ink"?"素纸":"暗墨";try{(e.localStorage||localStorage).setItem(zt,a)}catch{}try{e.dispatchEvent(new(e.CustomEvent||CustomEvent)("mz-theme-change",{detail:{theme:a==="paper"?"light":"dark"}}))}catch{}}function A(){i=!0,s.classList.add("is-open"),$("open"),P()}function W(){i=!1,s.classList.remove("is-open"),$("close")}function Pe(){i?W():A()}O.addEventListener("click",p=>{p&&p.stopPropagation&&p.stopPropagation(),$("toggle"),q(a==="ink"?"paper":"ink")}),z.addEventListener("click",p=>{p&&p.stopPropagation&&p.stopPropagation(),W()});let ne=!1,Ce=!1,le=!1,ae={x:0,y:0,lx:0,ly:0},Ut=p=>{ne=!0,Ce=!1,le=!1;let h=typeof x.getBoundingClientRect=="function"?x.getBoundingClientRect():{left:f.x,top:f.y};if(ae={x:p.clientX||0,y:p.clientY||0,lx:h.left,ly:h.top},typeof x.setPointerCapture=="function"&&p.pointerId!=null)try{x.setPointerCapture(p.pointerId)}catch{}},Wt=p=>{if(!ne)return;let h=(p.clientX||0)-ae.x,M=(p.clientY||0)-ae.y;(Math.abs(h)>4||Math.abs(M)>4)&&(Ce=!0);let V=pe(ae.lx+h,ae.ly+M,54,54,e);x.style&&(x.style.left=V.x+"px",x.style.top=V.y+"px"),Vt(e,Rt,V)},Ht=()=>{ne&&(ne=!1,Ce&&(le=!0))},Jt=()=>{ne=!1};x.addEventListener("pointerdown",Ut),x.addEventListener("pointermove",Wt),x.addEventListener("pointerup",Ht),x.addEventListener("pointercancel",Jt),x.addEventListener("click",()=>{if(le){le=!1;return}Pe()});let ke=!1,re={x:0,y:0,lx:0,ly:0},Xt=p=>{if(Ft(e)||p&&p.target&&p.target.tagName==="BUTTON")return;ke=!0;let h=typeof s.getBoundingClientRect=="function"?s.getBoundingClientRect():{left:k.x,top:k.y};re={x:p.clientX||0,y:p.clientY||0,lx:h.left,ly:h.top}},Ve=p=>{if(!ke||Ft(e))return;let h=(p.clientX||0)-re.x,M=(p.clientY||0)-re.y,V=typeof s.getBoundingClientRect=="function"?s.getBoundingClientRect():{width:_,height:v},X=pe(re.lx+h,re.ly+M,V.width||_,V.height||v,e);s.style&&(s.style.left=X.x+"px",s.style.top=X.y+"px"),Vt(e,Dt,X)},Fe=()=>{ke=!1};S.addEventListener("pointerdown",Xt),e.addEventListener("pointermove",Ve),e.addEventListener("pointerup",Fe);let qe=p=>{p&&p.key==="Escape"&&i&&W()};n.addEventListener("keydown",qe);let Ue=()=>{let p=typeof x.getBoundingClientRect=="function"?x.getBoundingClientRect():{left:f.x,top:f.y},h=pe(p.left,p.top,54,54,e);x.style&&(x.style.left=h.x+"px",x.style.top=h.y+"px")};e.addEventListener("resize",Ue);let Ee=[],Y=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events;if(typeof eventOn=="function"&&Y){let p=(h,M)=>{if(h)try{let V=eventOn(h,M);V&&typeof V.stop=="function"&&Ee.push(()=>V.stop())}catch{}};p(Y.CHAT_CHANGED,()=>{let h=Z(e);if(h===void 0)return;!c&&h&&(c=h);let M=!c||h===c;w.style&&(w.style.display=M?"":"none"),!M&&i?W():M&&i&&P()}),[Y.MESSAGE_RECEIVED,Y.MESSAGE_EDITED,Y.MESSAGE_DELETED,Y.GENERATION_ENDED].forEach(h=>{p(h,()=>{i&&P()})})}let We=!1;function He(){if(!We){We=!0,Ee.forEach(p=>{try{p()}catch{}}),Ee.length=0;try{n.removeEventListener("keydown",qe)}catch{}try{e.removeEventListener("pointermove",Ve)}catch{}try{e.removeEventListener("pointerup",Fe)}catch{}try{e.removeEventListener("resize",Ue)}catch{}ee(),wt(),st(n),w.parentNode&&w.parentNode.removeChild(w);try{e.__CWX_SHELL__===de&&delete e.__CWX_SHELL__}catch{}}}let Je=typeof window<"u"?window:e,Xe=()=>He();try{Je.addEventListener("pagehide",Xe,{once:!0})}catch{}try{Je.addEventListener("unload",Xe,{once:!0})}catch{}let de={开:A,关:W,切换:Pe,refresh:()=>{i&&P()},刷新:()=>{i&&P()},设主题:q,切页签:p=>{ye.some(h=>h.id===p)&&(o=p,I(),P())},销毁:He};return e.__CWX_SHELL__=de,D(H()),de}qt();export{Qe as 人物头像拼音,at as 写入最新楼层存档,nt as 切换人物置顶,Ke as 动态事件顺序,ie as 十城数据,rt as 填入酒馆输入框,xe as 境界阶梯,Ne as 宿主文档,L as 宿主窗,Nt as 导出脱敏备份JSON,hn as 执行本轮暗骰判定,qt as 挂载,Et as 挂载暗骰,Ze as 据点功能列表,Se as 据点收入表,Ye as 据点类型列表,J as 撤注入,it as 是女性角色,Ge as 暗流阶段表,se as 暗骰已开,At as 校验并导入备份JSON,gn as 生成注入文本,bn as 生成脱敏备份对象,un as 获取或锁定本轮骰,Re as 解释骰值,tt as 计算单据点日收,Ae as 计算境界信息,et as 计算据点汇总,Nn as 订阅暗骰,kt as 设暗骰开关,je as 读原生变量,Z as 读当前角色键,H as 读快照,xn as 读暗骰配置,ze as 读锁定骰,G as 资产文件,ee as 销毁暗骰,fn as 需要注入,Kt as 默认状态};
