var G={map:"world-map.webp",silhouetteMale:"silhouette-male.webp",silhouetteFemale:"silhouette-female.webp"},dt=[{id:"霜剑关",x:48,y:19,tag:"极北",slogan:"极北永冬关隘",desc:"北方永冬关隘。关墙横跨冻土峡谷，冰晶钢在零下数十度淬炼成形。特产：冰晶钢、寒霜殿功法手抄本、冻原雪莲。",factions:["寒霜殿","关防军"]},{id:"铬尖塔市",x:25,y:33,tag:"高原",slogan:"垂直数据巨城",desc:"垂直数据巨城。每一寸墙壁都是数据终端，能到达的楼层决定社会地位。特产：数据分析服务、AI训练数据集、稀土精炼品。",factions:["天枢院","幻视数据"]},{id:"荒原镇",x:22,y:43,tag:"荒漠",slogan:"边境废土前哨",desc:"边境废土前哨废旧集装箱拼凑的棚屋，新人的规矩是“请全场喝一轮酒”。特产：野火烈酒、废土地图、变异兽素材。",factions:["荒原猎手"]},{id:"铁锋城",x:46,y:30,tag:"山脉",slogan:"工业武道之都",desc:"工业武道之都。铁水与焚香弥漫，锻炉火光映红夜空。决斗是日常社交。特产：铁锋钢兵刃、地热淬火液、锻造设计图。",factions:["断流剑宗","玄铁门"]},{id:"虚核",x:47,y:40,tag:"地下",slogan:"地下隐匿之城",desc:"地下隐匿之城。隧道如迷宫，恒暗潮湿。敲三下示好——四下是有急事。特产：基因改造生物制品、黑市义体、未注册实验药品。",factions:["灵枢生技","黑医联盟"]},{id:"锈钉城",x:56,y:37,tag:"废墟",slogan:"锈蚀工业废墟",desc:"被时代遗忘的工业废墟。锈迹高炉改造成住宅，墙缝耐重金属野草是唯一的绿意。特产：废铁改造武器、二手义体零件。",factions:["锈骨帮"]},{id:"霓渊市",x:76,y:31,tag:"陨坑",slogan:"陨坑科技深渊",desc:"巨型陨石坑内的科技深渊。全息广告覆盖每一寸表面，天空被投影染成人造黄昏。特产：义体植入物、神经接口芯片、合成食品。",factions:["天工集团","星脉科技","焰心宗"]},{id:"玄霄都",x:49,y:56,tag:"首都",slogan:"政治权力中枢",desc:"政治权力中枢。等级森严到连电梯都有权限分级，茶楼包间才是真正做决策的地方。特产：加密档案、玄霄司制式装备、景观锦鲤。",factions:["玄霄司"]},{id:"碎星渡",x:47,y:68,tag:"河港",slogan:"三河中立贸易港",desc:"三河交汇中立贸易城。十余个功能岛由桥与渡船相连。每月初一开河市，敌方亦可同场交易，打架者终身禁入。特产：河底打捞古董、航运保险、商会信用证。",factions:["雷音寺","碎星商会"]},{id:"青鸾市",x:83,y:73,tag:"海港",slogan:"海贸信息枢纽",desc:"海贸信息枢纽。“消息比钱值钱”是市井信条，全民习惯饮早茶交换情报。特产：加密通讯终端、走私稀有材料、海底古董。",factions:["幻视数据","赤练会","青冥阁"]}],Ht=[{idx:0,label:"0 潜流初现",desc:"暗流初起，各方势力暗中布局。"},{idx:1,label:"1 霓渊异动",desc:"核心城邦信号异常，黑市与义体线索浮出水面。"},{idx:2,label:"2 势力博弈",desc:"宗门与巨企台面交锋加剧，局势牵一发动全身。"},{idx:3,label:"3 江湖新纪",desc:"旧局重塑，自由沙盒开启全新江湖格局与旅程。"}],Wt=["荒原变异潮","天工秘研","影杀契约","古武遗迹","锈钉城暴动"],St={简陋:20,普通:50,精良:100,豪华:200},Jt=["公寓","工坊","道场","商号","豪宅"],Xt=["休息","修炼","锻造","收入"],Gt={沈焰:"shen-yan",陆行舟:"lu-xingzhou",顾长渊:"gu-changyuan",雷铮:"lei-zheng",铁鸢:"tie-yuan",拓跋野:"tuoba-ye",阿铁:"a-tie",钱铁生:"qian-tiesheng",叶轻舞:"ye-qingwu",苏月白:"su-yuebai",薛红妆:"xue-hongzhuang",明远:"ming-yuan",陆星河:"lu-xinghe",方砚秋:"fang-yanqiu",顾明轩:"gu-mingxuan",秦霜华:"qin-shuanghua",孟雪晴:"meng-xueqing",周正:"zhou-zheng",白芷:"bai-zhi",荆十三:"jing-shisan",苏小小:"su-xiaoxiao",霍枭:"huo-xiao"};var xt=[{min:0,name:"凡躯境"},{min:100,name:"初窥境"},{min:500,name:"贯通境"},{min:1500,name:"大成境"},{min:3500,name:"宗师境"},{min:6e3,name:"天极境"}];function A(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Nt(){try{let t=A();if(t&&t.document)return t.document}catch{}return typeof document<"u"?document:null}function Z(t=A()){try{let e=t&&t.SillyTavern,i=e&&typeof e.getContext=="function"?e.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let a=i.characterId;if(a==null||a==="")return null;let r=i.characters,o=(Array.isArray(r)||r)&&r[a];return o&&o.avatar?"char:"+String(o.avatar):"charId:"+String(a)}catch{return}}function At(t){let e=Math.max(0,Math.round(Number(t)||0)),i=0;for(let o=0;o<xt.length;o++)e>=xt[o].min&&(i=o);let a=xt[i],r=xt[i+1]||null;return{name:a.name,chars:a.name.split(""),nextName:r?r.name:null,diff:r?Math.max(0,r.min-e):0}}function Je(){return{世界:{日期:"2187-07-02",时段:"黄昏",时间:"18:30",天气:"酸雨",所在城市:"霓渊市",当前区域:"下城九号街角",治安态:"黑市活跃"},玩家:{档案:{姓名:"未建档",性别:"男",出身:"江湖散人",所属势力:"散人",称号:""},属性:{力量:60,敏捷:60,内力:60,体质:60,精神:60},派生:{战力值:60,境界:"凡躯境",最大生命:220,最大内力:220,最大精神:220,最大体力:220},状态:{生命:220,内力:220,精神:220,体力:220,义体负荷:0,异常状态:[]},功法:{},义体:{神经:null,躯干:null,四肢:null,感官:null},装备:{武器:null,防具:null,饰品:null},背包:{},信用点:0,江湖声望:0},战斗:{交战中:!1,敌方简报:"",环境修正:""},在场:[],人物:{},势力关系:{},任务:{},据点:{},世界演进:{暗流阶段:0,动态事件:{荒原变异潮:"潜伏",天工秘研:"潜伏",影杀契约:"潜伏",古武遗迹:"潜伏",锈钉城暴动:"潜伏"},节点:{}},_nextUid:1}}function Lt(){try{if(typeof getLastMessageId=="function"){let t=Number(getLastMessageId());if(Number.isInteger(t)&&t>=0)return t}}catch{}try{let t=A();if(t&&typeof t.getLastMessageId=="function"){let e=Number(t.getLastMessageId());if(Number.isInteger(e)&&e>=0)return e}}catch{}return-1}function jt(){let t=Lt(),e=A();try{let i=typeof Mvu<"u"&&Mvu||e&&e.Mvu;if(i&&typeof i.getMvuData=="function"){let a=i.getMvuData(t>=0?{type:"message",message_id:t}:{type:"message"}),r=a&&a.stat_data||a&&a.data&&a.data.stat_data;if(r&&typeof r=="object")return r}}catch{}try{let i=typeof getVariables=="function"?getVariables:e&&typeof e.getVariables=="function"?e.getVariables:null;if(i){let a=i(t>=0?{type:"message",message_id:t}:{type:"message"});if(a&&a.stat_data&&typeof a.stat_data=="object")return a.stat_data;if(a&&(a.玩家||a.世界))return a}}catch{}return null}function W(){let t=jt(),e=Je();if(!t||typeof t!="object")return e;let i={世界:Object.assign({},e.世界,t.世界||{}),玩家:{档案:Object.assign({},e.玩家.档案,t.玩家?.档案||{}),属性:Object.assign({},e.玩家.属性,t.玩家?.属性||{}),派生:Object.assign({},e.玩家.派生,t.玩家?.派生||{}),状态:Object.assign({},e.玩家.状态,t.玩家?.状态||{}),功法:t.玩家?.功法&&typeof t.玩家.功法=="object"?t.玩家.功法:{},义体:Object.assign({},e.玩家.义体,t.玩家?.义体||{}),装备:Object.assign({},e.玩家.装备,t.玩家?.装备||{}),背包:t.玩家?.背包&&typeof t.玩家.背包=="object"?t.玩家.背包:{},信用点:Number.isFinite(Number(t.玩家?.信用点))?Number(t.玩家.信用点):0,江湖声望:Number.isFinite(Number(t.玩家?.江湖声望))?Number(t.玩家.江湖声望):0},战斗:Object.assign({},e.战斗,t.战斗||{}),在场:Array.isArray(t.在场)?t.在场.slice():[],人物:t.人物&&typeof t.人物=="object"?t.人物:{},势力关系:t.势力关系&&typeof t.势力关系=="object"?t.势力关系:{},任务:t.任务&&typeof t.任务=="object"?t.任务:{},据点:t.据点&&typeof t.据点=="object"?t.据点:{},世界演进:{暗流阶段:Math.max(0,Math.min(3,Math.round(Number(t.世界演进?.暗流阶段)||0))),动态事件:Object.assign({},e.世界演进.动态事件,t.世界演进?.动态事件||{}),节点:t.世界演进?.节点&&typeof t.世界演进.节点=="object"?t.世界演进.节点:{}},_nextUid:Number(t._nextUid)||1};Array.isArray(i.玩家.状态.异常状态)||(i.玩家.状态.异常状态=[]);let a=i.玩家.属性,r=Math.round(((+a.力量||0)+(+a.敏捷||0)+(+a.内力||0)+(+a.体质||0)+(+a.精神||0))/5);return i.玩家.派生.战力值=Number.isFinite(Number(t.玩家?.派生?.战力值))?Number(t.玩家.派生.战力值):r,i.玩家.派生.境界=t.玩家?.派生?.境界||At(i.玩家.派生.战力值).name,i}function Kt(t){let e=Object.entries(t&&typeof t=="object"?t:{}),i=0,a=0;for(let[,r]of e){if(!r||typeof r!="object")continue;let o=(r.状态||"正常")==="正常";o&&(i+=1);let c=Array.isArray(r.功能)?r.功能:[];o&&c.includes("收入")&&(a+=St[r.规模]||0)}return{total:e.length,active:i,dailyIncome:a}}function Yt(t){return!t||(t.状态||"正常")!=="正常"||!(Array.isArray(t.功能)?t.功能:[]).includes("收入")?0:St[t.规模]||0}function Zt(t){let e=Lt(),i=A(),a=typeof getVariables=="function"?getVariables:i&&typeof i.getVariables=="function"?i.getVariables:null,r=typeof setVariables=="function"?setVariables:i&&typeof i.setVariables=="function"?i.setVariables:null;if(!a||!r||!t)return!1;try{let o=e>=0?{type:"message",message_id:e}:{type:"message"},c=a(o)||{},l=c.stat_data?JSON.parse(JSON.stringify(c.stat_data)):null;return!l||!l.人物||!l.人物[t]?!1:(l.人物[t].置顶=!l.人物[t].置顶,r({...c,stat_data:l},o),!0)}catch{return!1}}function Qt(t){let e=Lt(),i=A(),a=typeof getVariables=="function"?getVariables:i&&typeof i.getVariables=="function"?i.getVariables:null,r=typeof setVariables=="function"?setVariables:i&&typeof i.setVariables=="function"?i.setVariables:null;if(!a||!r)return!1;try{let o=e>=0?{type:"message",message_id:e}:{type:"message"},c=a(o)||{},l=Object.assign({},c,{stat_data:t,display_data:t});return r(l,o),!0}catch{return!1}}function te(t){let e=String(t||"").trim();if(!e)return!1;let i=Nt();if(!i||!i.querySelector)return!1;let a=i.querySelector("#send_textarea");if(!a)return!1;let r=String(a.value||"").trim();a.value=r?r+`
`+e:e;try{let o=A(),c=o&&o.Event||Event;a.dispatchEvent(new c("input",{bubbles:!0}))}catch{}try{typeof a.focus=="function"&&a.focus()}catch{}return!0}function ee(t){let e=String(t||"").trim().toLowerCase();return e==="女"||e.includes("女")||e==="female"||e==="f"}var Mt="cwx-v8-style",Xe=`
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
.cwx-top-left{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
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
.cwx-poster-name{font:700 30px/1.15 var(--sans);color:#eef1ef;margin:6px 0 8px;letter-spacing:.04em}
.cwx-poster-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cwx-pbadge{padding:2px 7px;background:#e5252a;color:#fff;font:700 12px/1.3 var(--sans)}
.cwx-pbadge.is-ghost{background:rgba(7,10,13,.65);border:1px solid rgba(238,241,239,.34);color:#eef1ef;font-weight:400}
.cwx-poster-meta{margin-top:6px;font:400 12px/1.3 var(--sans);color:#b6c2c7}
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
.cwx-g-row{display:grid;grid-template-columns:68px minmax(0,1fr) 88px;gap:10px;align-items:center}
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
.cwx-cyber-slot{padding:8px 10px;border:1px solid var(--line);background:var(--bg-2)}
.cwx-cyber-slot small{display:block;font:400 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-cyber-slot b{display:block;margin-top:3px;font:700 13px/1.35 var(--sans);color:var(--ink)}

/* 02 武囊 */
.cwx-eq-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.cwx-skill-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-prog{height:6px;background:var(--bg-2);border:1px solid var(--line);margin-top:6px;overflow:hidden}
.cwx-prog>i{display:block;height:100%;background:var(--cyan)}
.cwx-bag-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-bag-item{display:flex;justify-content:space-between;gap:10px;padding:9px 10px;border:1px solid var(--line);background:var(--bg-3)}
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
.cwx-base-body{padding:10px 12px;display:flex;flex-direction:column;gap:6px}
.cwx-base-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.cwx-base-head b{font:700 15px/1.3 var(--sans)}
.cwx-base-inc{font:700 12px/1.2 var(--mono);color:var(--cyan)}
.cwx-base-funcs{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-top:4px;font:400 12px/1.2 var(--sans);color:var(--ink-3)}
.cwx-base-funcs .is-on{color:var(--cyan);font-weight:700}

/* 04 舆图 */
.cwx-map-grid{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:12px;align-items:start}
.cwx-map-wrap{border:1px solid var(--line-strong);background:#070a0d;overflow:hidden}
.cwx-map-toolbar{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:7px 10px;background:#0b1014;border-bottom:1px solid rgba(238,241,239,.14);color:#eef1ef;
}
.cwx-map-scroll{overflow:auto;max-height:470px;position:relative}
.cwx-map-canvas{position:relative;width:100%;transition:width .16s ease}
.cwx-map-canvas img{display:block;width:100%;height:auto;pointer-events:none}
#cwx-root[data-theme="paper"] .cwx-map-canvas img{filter:brightness(1.06) contrast(.96)}
.cwx-city-dot{
  position:absolute;transform:translate(-50%,-50%);appearance:none;background:none;border:0;
  padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;z-index:3;
}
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
.cwx-city-panel{border:1px solid var(--line);background:var(--bg-3);padding:12px;display:flex;flex-direction:column;gap:8px}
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
.cwx-npc-head{flex:1;min-width:0}
.cwx-npc-title{display:flex;align-items:center;justify-content:space-between;gap:6px}
.cwx-pin-btn{
  appearance:none;cursor:pointer;padding:2px 7px;min-height:24px;
  border:1px solid var(--line-strong);background:transparent;color:var(--ink-3);
  font:700 12px/1 var(--sans);
}
.cwx-pin-btn.is-on{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-priv{border-top:1px dashed var(--line);padding-top:6px}
.cwx-priv summary{cursor:pointer;font:700 12px/1.4 var(--sans);color:var(--ink-3);user-select:none}
.cwx-priv-body{margin-top:6px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font:400 12px/1.4 var(--sans)}
.cwx-fac-table{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.cwx-fac-row{
  position:relative;overflow:hidden;border:1px solid var(--line);background:var(--bg-3);
  padding:8px 11px;display:flex;align-items:center;justify-content:space-between;gap:10px;
}
.cwx-fac-bar{position:absolute;left:0;top:0;bottom:0;background:rgba(0,183,183,.16);pointer-events:none;z-index:1}
.cwx-fac-bar.is-bad{background:rgba(229,37,42,.18)}
.cwx-fac-row>span,.cwx-fac-row>div{position:relative;z-index:2}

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
.cwx-quest-item{border:1px solid var(--line);background:var(--bg-3);padding:10px 12px;display:flex;flex-direction:column;gap:4px}
.cwx-q-tag{display:inline-block;padding:1px 6px;background:var(--ink);color:var(--bg);font:700 12px/1.3 var(--sans);margin-right:6px}
.cwx-q-tag.is-main{background:#e5252a;color:#fff}

/* 07 设置 */
.cwx-set-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cwx-set-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line);background:var(--bg-3)}
.cwx-switch{
  appearance:none;cursor:pointer;padding:4px 12px;min-height:30px;min-width:66px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink-3);
  font:700 12px/1 var(--sans);border-radius:0;
}
.cwx-switch[aria-pressed="true"]{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-backup-ta{
  width:100%;min-height:92px;padding:8px;margin-top:8px;
  border:1px solid var(--line-strong);background:var(--bg-2);color:var(--ink);
  font:12px/1.45 var(--mono);border-radius:0;
}

/* 移动端 <640px：面板固定居中自适应不可拖拽；7 等分页签无横滚 */
@media (max-width:640px){
  #cwx-panel{
    left:50% !important;top:50% !important;transform:translate(-50%,-50%) !important;
    width:96vw !important;height:88vh !important;max-width:96vw;max-height:88vh;
  }
  .cwx-top{cursor:default;flex-wrap:wrap;padding:4px 8px;gap:6px}
  .cwx-clock{padding:4px 8px}
  .cwx-env{display:none}
  .cwx-nav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));overflow:hidden}
  .cwx-tab{padding:0 2px;justify-content:center;font-size:12px;min-height:36px;border-right:1px solid var(--line)}
  .cwx-tab .cwx-tn{display:none}
  .cwx-player-grid,.cwx-map-grid,.cwx-base-grid,.cwx-npc-grid,.cwx-skill-grid,.cwx-bag-list,.cwx-set-grid,.cwx-eq-grid{grid-template-columns:1fr}
  .cwx-stats-row{grid-template-columns:repeat(3,minmax(0,1fr))}
  .cwx-ev-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-track{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-poster{min-height:390px}
}
`;function ne(t){if(!t||!t.head||t.getElementById&&t.getElementById(Mt))return;let e=t.createElement("style");e.id=Mt,e.textContent=Xe,t.head.appendChild(e)}function ae(t){try{let e=t&&t.getElementById&&t.getElementById(Mt);e&&e.parentNode&&e.parentNode.removeChild(e)}catch{}}var ut="azoth8010/st-assets",Ge="cards/cyberwuxia/files/",Ke="/user/files/cyberwuxia/",Ye="cwx-asset-cache-v1",Ze=1,U="images",ie="cwx:localPack",Qe="cwx:cdn:assets",re="cwx:autoUpdate",ft=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],K=new Map,tn="main";function Ot(t){try{return(A().localStorage||localStorage).getItem(t)||""}catch{return""}}function oe(t,e){try{(A().localStorage||localStorage).setItem(t,e)}catch{}}function it(){return Ot(ie)==="1"}function se(t){return oe(ie,t?"1":"0"),!!t}function gt(){return Ot(re)==="1"}function ce(t){return oe(re,t?"1":"0"),!!t}function $t(){let t=Ot(Qe);if(!t)return ft.slice();let e=ft.find(i=>i.prefix===t);return e?[e].concat(ft.filter(i=>i.prefix!==t)):ft.slice()}function pe(t,e,i=tn){let a=Ge+String(e||"").replace(/^\/+/,"");return t.raw?`${t.prefix}${ut}/${i}/${a}`:`${t.prefix}${ut}@${i}/${a}`}function en(t){let e=String(t||"").replace(/^\/+/,""),i=[];it()&&i.push(Ke+e);for(let a of $t())i.push(pe(a,e));return i}function ht(){return new Promise(t=>{try{let e=A().indexedDB||(typeof indexedDB<"u"?indexedDB:null);if(!e||typeof e.open!="function")return t(null);let i=e.open(Ye,Ze);i.onupgradeneeded=()=>{let a=i.result;a.objectStoreNames.contains("bundles")||a.createObjectStore("bundles",{keyPath:"key"}),a.objectStoreNames.contains(U)||a.createObjectStore(U,{keyPath:"key"})},i.onsuccess=()=>t(i.result),i.onerror=()=>t(null),i.onblocked=()=>t(null)}catch{t(null)}})}async function nn(t){let e=await ht();return e?new Promise(i=>{let a=r=>{try{e.close()}catch{}i(r)};try{let r=e.transaction(U,"readonly").objectStore(U).get(t);r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)}catch{a(null)}}):null}async function an(t,e){let i=await ht();if(i)return new Promise(a=>{let r=()=>{try{i.close()}catch{}a()};try{let o=i.transaction(U,"readwrite");o.objectStore(U).put({key:t,blob:e,size:e.size||0,at:Date.now()}),o.oncomplete=r,o.onerror=r}catch{r()}})}async function le(){let t=await ht();return t?new Promise(e=>{let i=a=>{try{t.close()}catch{}e(a)};try{let a=t.transaction(U,"readonly").objectStore(U).getAll();a.onsuccess=()=>{let r=Array.isArray(a.result)?a.result:[],o=r.reduce((c,l)=>c+(Number(l?.size)||0),0);i({count:r.length,bytes:o})},a.onerror=()=>i({count:0,bytes:0})}catch{i({count:0,bytes:0})}}):{count:0,bytes:0}}async function de(){K.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),K.clear();let t=await ht();return t?new Promise(e=>{let i=a=>{try{t.close()}catch{}e(a)};try{let a=t.transaction(U,"readwrite");a.objectStore(U).clear(),a.oncomplete=()=>i(!0),a.onerror=()=>i(!1)}catch{i(!1)}}):!0}async function xe(){let t=$t().map(e=>e.raw?`${e.prefix}${ut}/main/cards/cyberwuxia/manifest.json?t=${Date.now()}`:`${e.prefix}${ut}@main/cards/cyberwuxia/manifest.json?t=${Date.now()}`);for(let e of t)try{let i=await fetch(e,{cache:"no-store"});if(!i||!i.ok)continue;let a=await i.json();if(a&&a.card==="cyberwuxia"&&Array.isArray(a.files))return{ok:!0,count:a.count,totalBytes:a.totalBytes,version:a.version||"1.0.0"}}catch{}return{ok:!1}}function bt(t,e,i={}){if(!t||!e)return;let a=String(e).replace(/^\/+/,""),r=typeof i.onFail=="function"?i.onFail:null,o=typeof i.onOk=="function"?i.onOk:null;if(K.has(a)){t.src=K.get(a),o&&o(t);return}let c=en(a),l=0,h=!1,d=()=>{if(h)return;if(l>=c.length){r&&r(t);return}let k=c[l++];t.onerror=d,t.onload=()=>{o&&o(t)},t.src=k};if(typeof fetch!="function"||typeof URL>"u"||typeof URL.createObjectURL!="function"){d();return}return nn(a).then(k=>{if(h)return;if(k&&k.blob){let f=URL.createObjectURL(k.blob);K.set(a,f),t.onload=()=>{o&&o(t)},t.src=f;return}d();let m=pe($t()[0],a);fetch(m,{cache:"default"}).then(f=>{if(f&&f.ok)return f.blob().then(w=>{w&&w.size>0&&an(a,w)})}).catch(()=>{})}).catch(()=>d()),()=>{h=!0}}function fe(){K.forEach(t=>{try{URL.revokeObjectURL(t)}catch{}}),K.clear()}var ue="cwx_dice_config",ge="cwx_dice_lock",he="cwx-combat-die",rn={enabled:!0},It=!1,Q=null,Tt=[],wt=null,mt=[];function be(){try{let t=A(),e=typeof getVariables=="function"?getVariables:t&&typeof t.getVariables=="function"?t.getVariables:null;return e?e({type:"chat"})||{}:{}}catch{return{}}}function we(t){try{let e=A(),i=typeof insertOrAssignVariables=="function"?insertOrAssignVariables:e&&typeof e.insertOrAssignVariables=="function"?e.insertOrAssignVariables:null;return i?(i(t,{type:"chat"}),!0):!1}catch{return!1}}function on(){let t=A(),e="default",i=0;try{let a=t&&t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(a&&(a.chatId&&(e=String(a.chatId)),Array.isArray(a.chat))){for(let r=a.chat.length-1;r>=0;r--)if(a.chat[r]&&a.chat[r].is_user){i=r;break}}}catch{}return{chatId:e,userFloor:i,lockKey:`${e}::${i}`}}function sn(){let t=Z(A());return t===void 0?!0:!Q&&t?(Q=t,!0):Q?t===Q:!0}function cn(){try{let t=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(t),t[0]%100+1}catch{return Math.floor(Math.random()*100)+1}}function Bt(){mt.forEach(t=>{try{t()}catch{}})}function En(t){return mt.push(t),()=>{mt=mt.filter(e=>e!==t)}}function pn(){let t=be()[ue];return t&&typeof t=="object"&&typeof t.enabled=="boolean"?{enabled:t.enabled}:Object.assign({},rn)}function rt(){return!!pn().enabled}function me(t){return we({[ue]:{enabled:!!t}}),t||J(),Bt(),!!t}function Rt(){let t=be()[ge];return t&&typeof t=="object"&&Number.isFinite(Number(t.roll))?t:null}function zt(t,e){let i=Number(t)||0,a=Math.max(0,Math.min(100,Number(e)||0));return a>0&&i<=a?"义体过载红线命中":i>=85?"致命破绽（大优）":i>=50?"占优压制":i>=20?"僵持拉锯":"露怯吃亏"}function ln(t){let e=t||W(),i=!!(e.战斗&&e.战斗.交战中),a=Number(e.玩家?.状态?.义体负荷||0);return i||a>=50}function J(){try{let t=A(),e=typeof uninjectPrompts=="function"?uninjectPrompts:t&&typeof t.uninjectPrompts=="function"?t.uninjectPrompts:null;e&&e([he])}catch{}}function dn(t=!1){let e=on(),i=Rt();if(!t&&i&&i.lockKey===e.lockKey&&Number(i.roll)>=1&&Number(i.roll)<=100)return{roll:Number(i.roll),lockKey:e.lockKey,reused:!0,at:i.at||Date.now()};let r={roll:cn(),lockKey:e.lockKey,chatId:e.chatId,userFloor:e.userFloor,at:Date.now()};return we({[ge]:r}),Bt(),{...r,reused:!1}}function xn(t,e,i){let a=Math.max(0,Math.min(100,Number(e)||0)),r=zt(t,a);return`
<cwx_combat_rng>
[本轮单值暗骰 D100 = ${t}｜触发源：${i?"交战中":"高义体负荷"}｜义体负荷：${a}/100｜参考区间：${r}]
1. 仅在交锋或义体超频/受 EMP 影响时使用本骰，同一用户楼层 Swipe 不重洗。
`+(a===0?`2. 当前义体负荷为 0（纯武零改造），完全免疫义体过载与 EMP 失灵。
`:`2. 过载红线：本骰 ${t} ${t<=a?"≤":">"} 负荷 ${a}，${t<=a?"须兑现义体过热/神经噪点或局部失灵":"本轮未触发过载"}。
`)+`3. 常规区间：85-100 致命破绽 / 50-84 占优压制 / 20-49 僵持拉锯 / 1-19 露怯吃亏。只作叙事参考，正文自然兑现。
</cwx_combat_rng>`}function fn(){if(!sn())return J(),{injected:!1,reason:"other-card"};if(!rt())return J(),{injected:!1,reason:"disabled"};let t=W();if(!ln(t))return J(),{injected:!1,reason:"idle"};let e=dn(!1),i=Number(t.玩家?.状态?.义体负荷||0),a=!!t.战斗?.交战中,r=xn(e.roll,i,a),o=A(),c=typeof injectPrompts=="function"?injectPrompts:o&&typeof o.injectPrompts=="function"?o.injectPrompts:null;if(c){J();try{c([{id:he,position:"in_chat",depth:0,role:"system",content:r,should_scan:!1}],{once:!0})}catch{}}return{injected:!0,roll:e.roll,reused:e.reused,content:r}}function tt(){if(Tt.forEach(t=>{try{t()}catch{}}),Tt=[],wt){try{wt()}catch{}wt=null}J(),Q=null,It=!1}function ve(){if(It)return tt;It=!0;let t=A();Q=Z(t);let e=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!e)return tt;let i=o=>{o&&typeof o.stop=="function"&&Tt.push(()=>o.stop())};if(e.MESSAGE_SENT){let o=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;try{i(o(e.MESSAGE_SENT,()=>{fn()}))}catch{}}if(e.GENERATION_ENDED)try{i(eventOn(e.GENERATION_ENDED,J))}catch{}if(e.CHAT_CHANGED)try{i(eventOn(e.CHAT_CHANGED,()=>{J(),Bt()}))}catch{}let a=typeof window<"u"?window:t,r=()=>tt();try{a.addEventListener("pagehide",r,{once:!0})}catch{}try{a.addEventListener("unload",r,{once:!0})}catch{}return wt=()=>{try{a.removeEventListener("pagehide",r)}catch{}try{a.removeEventListener("unload",r)}catch{}},tt}var ye="cwx:sfx",et=null;function ot(){try{return(A().localStorage||localStorage).getItem(ye)==="1"}catch{return!1}}function Ce(t){try{(A().localStorage||localStorage).setItem(ye,t?"1":"0")}catch{}return t&&I("toggle"),!!t}function I(t="tap"){if(ot())try{let e=A(),i=e.AudioContext||e.webkitAudioContext||(typeof AudioContext<"u"?AudioContext:null);if(!i)return;et||(et=new i);let a=et.currentTime,r=et.createOscillator(),o=et.createGain();r.type=t==="open"?"triangle":"square";let c=t==="open"?280:t==="close"?210:t==="toggle"?520:410,l=t==="open"?420:t==="close"?140:c*.78;r.frequency.setValueAtTime(c,a),r.frequency.exponentialRampToValueAtTime(Math.max(80,l),a+.045),o.gain.setValueAtTime(.035,a),o.gain.exponentialRampToValueAtTime(.001,a+.05),r.connect(o),o.connect(et.destination),r.start(a),r.stop(a+.055)}catch{}}var un=/(api[_-]?key|token|secret|password|cookie|authorization|credential)/i;function vt(t){if(t===null||typeof t!="object")return t;if(Array.isArray(t))return t.map(vt);let e={};for(let[i,a]of Object.entries(t))i==="__proto__"||i==="constructor"||i==="prototype"||un.test(i)||(e[i]=vt(a));return e}function gn(){let t=jt()||W();return{schema:"cyberwuxia/backup/v1",card:"cyberwuxia",exportedAt:new Date().toISOString(),stat_data:vt(t)}}function ke(){return JSON.stringify(gn(),null,2)}function Ee(t){let e;try{e=JSON.parse(String(t||""))}catch(o){return{ok:!1,error:"JSON 解析失败："+(o?.message||o)}}if(!e||typeof e!="object")return{ok:!1,error:"备份内容必须是 JSON 对象"};let i=e.stat_data&&typeof e.stat_data=="object"?e.stat_data:null;if(!i||!i.玩家&&!i.世界)return{ok:!1,error:"缺少有效的 stat_data.玩家 或 stat_data.世界 字段"};let a=vt(i);return Qt(a)?{ok:!0,data:a}:{ok:!1,error:"当前环境不可写回楼层变量（请在真实酒馆对话内导入）"}}function n(t,e,i,a){let r=t.createElement(e);return i&&(r.className=i),a!=null&&(r.textContent=String(a)),r}function hn(t,e){let i=String(e||"凡躯境").split("").slice(0,3),a="http://www.w3.org/2000/svg",r=c=>typeof t.createElementNS=="function"?t.createElementNS(a,c):t.createElement(c),o=r("svg");return o.setAttribute("viewBox","0 0 72 216"),o.setAttribute("class","cwx-poster-realm-svg"),o.setAttribute("aria-hidden","true"),i.forEach((c,l)=>{let h=r("text");h.setAttribute("x","36"),h.setAttribute("y",String(56+l*66)),h.setAttribute("text-anchor","middle"),h.setAttribute("font-family",'"STSong","SimSun","Noto Serif SC",serif'),h.setAttribute("font-size","58"),h.setAttribute("font-weight","700"),h.setAttribute("fill","none"),h.setAttribute("stroke","#ffffff"),h.setAttribute("stroke-width","1.8"),h.textContent=c,o.appendChild(h)}),o}function _e(t,e){let i=Math.max(1,Number(e)||1);return Math.max(0,Math.min(100,Math.round((Number(t)||0)*100/i)))}function Se(t,e,i){let a=i.玩家,r=a.档案,o=a.属性,c=a.状态,l=a.派生,h=At(l.战力值),d=ee(r.性别),k=n(t,"div","cwx-player-grid"),m=n(t,"div","cwx-poster"),f=n(t,"img","cwx-poster-sil"+(d?" is-female":""));f.alt=d?"女侠客剪影":"男侠客剪影",f.setAttribute("data-asset",d?G.silhouetteFemale:G.silhouetteMale),bt(f,d?G.silhouetteFemale:G.silhouetteMale),m.appendChild(f),m.appendChild(n(t,"div","cwx-poster-vig")),m.appendChild(n(t,"div","cwx-poster-slash")),m.appendChild(hn(t,h.name));let w=n(t,"div","cwx-poster-top");w.appendChild(n(t,"div","cwx-poster-kicker","CYBER·WUXIA // PLAYER")),w.appendChild(n(t,"div","cwx-poster-name",r.姓名||"无名行客"));let u=n(t,"div","cwx-poster-badges");r.称号&&u.appendChild(n(t,"span","cwx-pbadge",r.称号)),u.appendChild(n(t,"span","cwx-pbadge is-ghost",r.所属势力||"散人")),r.性别&&u.appendChild(n(t,"span","cwx-pbadge is-ghost",r.性别)),w.appendChild(u),r.出身&&w.appendChild(n(t,"div","cwx-poster-meta",r.出身)),m.appendChild(w);let x=n(t,"div","cwx-poster-bot"),s=n(t,"div","cwx-poster-pow");s.appendChild(n(t,"div","cwx-poster-pow-l","战力值")),s.appendChild(n(t,"div","cwx-poster-pow-v",String(l.战力值))),s.appendChild(n(t,"div","cwx-poster-pow-d",h.nextName?`距${h.nextName} +${h.diff}`:"已臻天极之巅")),x.appendChild(s);let C=n(t,"div","cwx-poster-ft"),y=n(t,"div");y.appendChild(n(t,"small","","信用点")),y.appendChild(n(t,"b","",String(a.信用点)));let _=n(t,"div");_.appendChild(n(t,"small","","江湖声望")),_.appendChild(n(t,"b","",(a.江湖声望>0?"+":"")+a.江湖声望)),C.appendChild(y),C.appendChild(_),x.appendChild(C),m.appendChild(x),k.appendChild(m);let E=n(t,"div","cwx-right-stack");if(i.战斗&&i.战斗.交战中){let L=n(t,"div","cwx-combat-banner");L.appendChild(n(t,"b","","◆ 交战中"+(i.战斗.敌方简报?" · "+i.战斗.敌方简报:""))),i.战斗.环境修正&&L.appendChild(n(t,"span","cwx-muted","环境修正："+i.战斗.环境修正)),E.appendChild(L)}let S=n(t,"div","cwx-card"),b=n(t,"div","cwx-sec-head");b.appendChild(n(t,"span","cwx-sec-title","五维基础")),b.appendChild(n(t,"span","cwx-muted","0~9999")),S.appendChild(b);let v=n(t,"div","cwx-stats-row");["力量","敏捷","内力","体质","精神"].forEach(L=>{let $=n(t,"div","cwx-stat-box");$.appendChild(n(t,"div","cwx-stat-l",L)),$.appendChild(n(t,"div","cwx-stat-v",String(o[L]??0))),v.appendChild($)}),S.appendChild(v),E.appendChild(S);let O=n(t,"div","cwx-card"),T=n(t,"div","cwx-sec-head");T.appendChild(n(t,"span","cwx-sec-title","气血与义体红线")),T.appendChild(n(t,"span","cwx-muted",c.义体负荷>=50?"负荷过热警戒":"运转平稳")),O.appendChild(T);let B=n(t,"div","cwx-gauges"),M=(L,$,D,P)=>{let q=n(t,"div","cwx-g-row");q.appendChild(n(t,"span","cwx-g-l",L));let N=n(t,"div","cwx-g-track"),H=n(t,"div","cwx-g-fill "+P);H.style&&(H.style.width=_e($,D)+"%"),N.appendChild(H),q.appendChild(N),q.appendChild(n(t,"span","cwx-g-val",`${$}/${D}`)),B.appendChild(q)};if(M("生命",c.生命,l.最大生命,"is-hp"),M("内力",c.内力,l.最大内力,"is-mp"),M("精神",c.精神,l.最大精神,"is-sp"),M("体力",c.体力,l.最大体力,"is-stm"),M("义体负荷",c.义体负荷,100,"is-load"+(c.义体负荷>=50?" is-high":"")),O.appendChild(B),Array.isArray(c.异常状态)&&c.异常状态.length){let L=n(t,"div","cwx-debuffs");c.异常状态.forEach($=>L.appendChild(n(t,"span","cwx-debuff",$))),O.appendChild(L)}E.appendChild(O);let R=n(t,"div","cwx-card"),z=n(t,"div","cwx-sec-head");z.appendChild(n(t,"span","cwx-sec-title","四槽植入义体")),R.appendChild(z);let F=n(t,"div","cwx-cyber-grid");[["神经","NEURAL"],["躯干","TORSO"],["四肢","LIMBS"],["感官","OPTICS"]].forEach(([L,$])=>{let D=n(t,"div","cwx-cyber-slot");D.appendChild(n(t,"small","",`${L} // ${$}`)),D.appendChild(n(t,"b","",a.义体[L]||"空槽（0负荷）")),F.appendChild(D)}),R.appendChild(F),E.appendChild(R),k.appendChild(E),e.appendChild(k)}function Ne(t,e,i,a,r){let o=i.玩家,c=n(t,"div","cwx-card");c.style.marginBottom="12px";let l=n(t,"div","cwx-sec-head");l.appendChild(n(t,"span","cwx-sec-title","外置装备")),l.appendChild(n(t,"span","cwx-muted","穿脱不产生义体负荷")),c.appendChild(l);let h=n(t,"div","cwx-eq-grid");["武器","防具","饰品"].forEach(y=>{let _=n(t,"div","cwx-cyber-slot");_.appendChild(n(t,"small","",y)),_.appendChild(n(t,"b","",o.装备[y]||"未佩戴")),h.appendChild(_)}),c.appendChild(h),e.appendChild(c);let d=n(t,"div","cwx-card");d.style.marginBottom="12px";let k=n(t,"div","cwx-sec-head"),m=Object.entries(o.功法||{});if(k.appendChild(n(t,"span","cwx-sec-title",`功法卷宗（${m.length}）`)),d.appendChild(k),!m.length)d.appendChild(n(t,"div","cwx-muted","暂未修习功法。"));else{let y=n(t,"div","cwx-skill-grid");m.forEach(([,_])=>{let E=n(t,"div","cwx-cyber-slot");E.appendChild(n(t,"small","",`${_.流派||"武道"} · ${_.阶位||"初阶"} · 熟练 ${_.熟练度??0}%`)),E.appendChild(n(t,"b","",_.名称||"未命名功法")),_.简介&&E.appendChild(n(t,"div","cwx-muted",_.简介));let S=n(t,"div","cwx-prog"),b=n(t,"i");b.style&&(b.style.width=_e(_.熟练度??0,100)+"%"),S.appendChild(b),E.appendChild(S),y.appendChild(E)}),d.appendChild(y)}e.appendChild(d);let f=n(t,"div","cwx-card"),w=n(t,"div","cwx-sec-head"),u=Object.entries(o.背包||{});w.appendChild(n(t,"span","cwx-sec-title",`随身行囊（${u.length}）`));let x=n(t,"input","cwx-search");x.type="text",x.placeholder="筛选物品名或类型…",x.value=a.bagQuery||"",x.addEventListener("input",()=>{a.bagQuery=x.value,r()}),w.appendChild(x),f.appendChild(w);let s=String(a.bagQuery||"").trim(),C=u.filter(([y,_])=>!s||y.includes(s)||String(_?.类型||"").includes(s));if(!C.length)f.appendChild(n(t,"div","cwx-muted",s?"没有匹配的物品。":"行囊空空如也。"));else{let y=n(t,"div","cwx-bag-list");C.forEach(([_,E])=>{let S=n(t,"div","cwx-bag-item"),b=n(t,"div");b.appendChild(n(t,"b","",_)),b.appendChild(n(t,"div","cwx-muted",`${E?.类型||"杂物"}${E?.描述?" · "+E.描述:""}`)),S.appendChild(b),S.appendChild(n(t,"b","","×"+(E?.数量??1))),y.appendChild(S)}),f.appendChild(y)}e.appendChild(f)}function Ae(t,e,i,a,r){let o=Kt(i.据点),c=n(t,"div","cwx-base-bar"),l=n(t,"div","cwx-base-metrics"),h=n(t,"span");h.appendChild(n(t,"b","",String(o.total))),h.appendChild(t.createTextNode(" 处据点"));let d=n(t,"span","is-inc");d.appendChild(n(t,"b","",`+${o.dailyIncome}`)),d.appendChild(t.createTextNode("/日"));let k=n(t,"span","cwx-help-tip","?");k.title="每日收入汇总：仅统计「正常」且含「收入」功能的据点（简陋 +20 / 普通 +50 / 精良 +100 / 豪华 +200）。",d.appendChild(k);let m=n(t,"span");m.appendChild(n(t,"b","",`${o.active}/${o.total}`)),m.appendChild(t.createTextNode(" 正常运转")),l.appendChild(h),l.appendChild(d),l.appendChild(m),c.appendChild(l);let f=n(t,"div");f.style.display="flex",f.style.gap="5px",f.style.flexWrap="wrap",["全部",...Jt].forEach(x=>{let s=n(t,"button","cwx-chip"+((a.baseFilter||"全部")===x?" is-on":""),x);s.type="button",s.addEventListener("click",()=>{I("tap"),a.baseFilter=x,r()}),f.appendChild(s)}),c.appendChild(f),e.appendChild(c);let w=Object.entries(i.据点||{}).filter(([,x])=>{let s=a.baseFilter||"全部";return s==="全部"||x?.类型===s});if(!w.length){e.appendChild(n(t,"div","cwx-card cwx-muted","当前名下暂无符合筛选条件的据点。"));return}let u=n(t,"div","cwx-base-grid");w.forEach(([x,s])=>{let C=n(t,"div","cwx-base-card"),y=n(t,"div","cwx-base-art");y.appendChild(n(t,"span","cwx-base-art-tag",`${s.类型||"据点"} // ${s.规模||"普通"}`));let _=(s.状态||"正常")==="正常";y.appendChild(n(t,"span","cwx-base-art-st"+(_?"":" is-fix"),s.状态||"正常")),y.appendChild(n(t,"span","cwx-base-art-ph","图槽预留 · 建筑影像")),C.appendChild(y);let E=n(t,"div","cwx-base-body"),S=n(t,"div","cwx-base-head");S.appendChild(n(t,"b","",s.名称||x));let b=Yt(s);S.appendChild(n(t,"span","cwx-base-inc",b>0?`+${b}/日`:"无日收")),E.appendChild(S),E.appendChild(n(t,"div","cwx-muted",`${s.城市||"未知城市"} · ${s.规模||"普通"}规模`)),s.简介&&E.appendChild(n(t,"div","",s.简介));let v=n(t,"div","cwx-base-funcs"),O=Array.isArray(s.功能)?s.功能:[];Xt.forEach(T=>{let B=O.includes(T);v.appendChild(n(t,"span",B?"is-on":"",`${B?"◆":"◇"} ${T}`))}),E.appendChild(v),C.appendChild(E),u.appendChild(C)}),e.appendChild(u)}function Le(t,e,i,a,r){let o=i.世界.所在城市||"霓渊市",c=a.selectedCity||o,l=dt.find(b=>b.id===c)||dt[0],h=[100,135,175],d=h.includes(a.mapZoom)?a.mapZoom:100,k=n(t,"div","cwx-map-grid"),m=n(t,"div","cwx-map-wrap"),f=n(t,"div","cwx-map-toolbar");f.appendChild(n(t,"span","","十城舆图"));let w=n(t,"div");w.style.display="flex",w.style.gap="4px",h.forEach(b=>{let v=n(t,"button","cwx-tbtn",`${b}%`);v.type="button",b===d&&v.style&&(v.style.borderColor="#c6ff29",v.style.color="#c6ff29"),v.addEventListener("click",()=>{I("tap"),a.mapZoom=b,r()}),w.appendChild(v)});let u=n(t,"button","cwx-tbtn","复位");u.type="button",u.addEventListener("click",()=>{I("tap"),a.mapZoom=100,a.selectedCity=o,r()}),w.appendChild(u),f.appendChild(w),m.appendChild(f);let x=n(t,"div","cwx-map-scroll"),s=n(t,"div","cwx-map-canvas");s.style&&(s.style.width=d+"%");let C=n(t,"img");C.alt="赛博武侠十城舆图",C.setAttribute("data-asset",G.map),bt(C,G.map),s.appendChild(C),dt.forEach(b=>{let v=n(t,"button","cwx-city-dot"+(b.id===o?" is-cur":"")+(b.id===l.id?" is-sel":""));v.type="button",v.setAttribute("data-city",b.id),v.style&&(v.style.left=b.x+"%",v.style.top=b.y+"%"),v.appendChild(n(t,"i","cwx-dot")),v.appendChild(n(t,"span","",b.id)),v.addEventListener("click",()=>{I("tap"),a.selectedCity=b.id,r()}),s.appendChild(v)}),x.appendChild(s),m.appendChild(x),k.appendChild(m);let y=n(t,"div","cwx-city-panel");y.appendChild(n(t,"div","cwx-muted",`${l.tag} // ${l.id===o?"当前所在":l.slogan}`)),y.appendChild(n(t,"h3","",l.id)),y.appendChild(n(t,"div","",l.desc)),y.appendChild(n(t,"div","cwx-muted","驻城势力："+l.factions.join(" / ")));let _=Object.entries(i.人物||{}).filter(([,b])=>b&&b.所在城市===l.id).map(([b])=>b);y.appendChild(n(t,"div","cwx-muted","已知在城人物："+(_.length?_.join("、"):"暂无记录")));let E=Object.entries(i.据点||{}).filter(([,b])=>b&&b.城市===l.id).map(([b,v])=>v.名称||b);E.length&&y.appendChild(n(t,"div","cwx-muted","名下据点："+E.join("、")));let S=n(t,"button","cwx-btn"+(l.id===o?"":" is-lime"),l.id===o?"已身处此城":`前往${l.id}`);S.type="button",S.disabled=l.id===o,S.addEventListener("click",()=>{I("tap");let b=te(`我动身前往${l.id}。`);S.textContent=b?`已填入：前往${l.id}`:"当前环境无输入框"}),y.appendChild(S),k.appendChild(y),e.appendChild(k)}function je(t,e,i,a,r){let o=new Set(i.在场||[]),c=Object.entries(i.人物||{}).sort(([k,m],[f,w])=>{let u=o.has(k)?0:1,x=o.has(f)?0:1;if(u!==x)return u-x;let s=m?.置顶?0:1,C=w?.置顶?0:1;return s!==C?s-C:(Number(w?.好感度)||0)-(Number(m?.好感度)||0)}),l=n(t,"div","cwx-sec-head");if(l.appendChild(n(t,"span","cwx-sec-title",`人物档案（${c.length}）`)),l.appendChild(n(t,"span","cwx-muted","排序：在场 → 置顶 → 好感")),e.appendChild(l),!c.length)e.appendChild(n(t,"div","cwx-card cwx-muted","暂未结识任何人物。"));else{let k=n(t,"div","cwx-npc-grid");c.forEach(([m,f])=>{let w=n(t,"div","cwx-npc-card"),u=n(t,"div","cwx-npc-top"),x=n(t,"div","cwx-npc-ava");x.appendChild(n(t,"span","",m.slice(0,1)));let s=Gt[m];if(s){let v=n(t,"img");v.alt=m,v.loading="lazy",bt(v,`portraits/${s}.webp`,{onFail:()=>{v.parentNode&&v.parentNode.removeChild(v)}}),x.appendChild(v)}u.appendChild(x);let C=n(t,"div","cwx-npc-head"),y=n(t,"div","cwx-npc-title"),_=n(t,"b","",m+(o.has(m)?" · 在场":"")),E=n(t,"button","cwx-pin-btn"+(f?.置顶?" is-on":""),f?.置顶?"已置顶":"置顶");E.type="button",E.setAttribute("data-pin",m),E.addEventListener("click",()=>{I("tap"),Zt(m)||(f.置顶=!f.置顶),r()}),y.appendChild(_),y.appendChild(E),C.appendChild(y),C.appendChild(n(t,"div","cwx-muted",`${f?.阵营||"散人"} · ${f?.境界||"凡躯境"} · ${f?.所在城市||"未知"}`)),C.appendChild(n(t,"div","cwx-muted",`关系：${f?.关系||"陌生"}${f?.近期记忆?" · "+f.近期记忆:""}`)),u.appendChild(C),w.appendChild(u);let S=n(t,"details","cwx-priv");S.appendChild(n(t,"summary","","私密与好感档案（默认折叠）"));let b=n(t,"div","cwx-priv-body");b.appendChild(n(t,"span","",`好感度：${f?.好感度??0}`)),b.appendChild(n(t,"span","",`性欲值：${f?.性欲值??0}`)),b.appendChild(n(t,"span","",`状态：${f?.性器官状态||"常规"}`)),S.appendChild(b),w.appendChild(S),k.appendChild(w)}),e.appendChild(k)}let h=n(t,"div","cwx-sec-head");h.style.marginTop="16px";let d=Object.entries(i.势力关系||{});if(h.appendChild(n(t,"span","cwx-sec-title",`势力关系（${d.length}）`)),e.appendChild(h),!d.length)e.appendChild(n(t,"div","cwx-card cwx-muted","暂无已建立关系的势力。"));else{let k=n(t,"div","cwx-fac-table");d.forEach(([m,f])=>{let w=Math.max(-100,Math.min(100,Number(f?.声望)||0)),u=n(t,"div","cwx-fac-row"),x=n(t,"div","cwx-fac-bar"+(w<0?" is-bad":""));x.style&&(x.style.width=Math.max(4,Math.abs(w))+"%"),u.appendChild(x);let s=n(t,"div");s.appendChild(n(t,"b","",m)),f?.职务&&s.appendChild(n(t,"span","cwx-muted"," · "+f.职务)),u.appendChild(s),u.appendChild(n(t,"span","",`${f?.立场||"中立"} · ${(w>0?"+":"")+w}`)),k.appendChild(u)}),e.appendChild(k)}}function Me(t,e,i,a,r){let o=i.世界演进,c=n(t,"div","cwx-sec-head");c.appendChild(n(t,"span","cwx-sec-title","主线暗流")),e.appendChild(c);let l=n(t,"div","cwx-track");Ht.forEach(u=>{let x="cwx-track-step"+(u.idx<o.暗流阶段?" is-done":u.idx===o.暗流阶段?" is-cur":""),s=n(t,"div",x);s.appendChild(n(t,"div","cwx-diamond")),s.appendChild(n(t,"b","",u.label)),l.appendChild(s)}),e.appendChild(l);let h=n(t,"div","cwx-sec-head");h.appendChild(n(t,"span","cwx-sec-title","五大动态事件")),e.appendChild(h);let d=n(t,"div","cwx-ev-grid");Wt.forEach(u=>{let x=o.动态事件[u]||"潜伏",s=x==="爆发"?"is-hot":x==="发酵"?"is-mid":x==="已干预"||x==="已落幕"?"is-ok":"",C=n(t,"div","cwx-ev-box");C.appendChild(n(t,"b","",u)),C.appendChild(n(t,"span","cwx-ev-state "+s,x)),d.appendChild(C)}),e.appendChild(d);let k=n(t,"div","cwx-sec-head");k.appendChild(n(t,"span","cwx-sec-title","任务卷宗"));let m=n(t,"div");m.style.display="flex",m.style.gap="4px",["全部","主线","支线","委托","悬赏"].forEach(u=>{let x=n(t,"button","cwx-chip"+((a.questFilter||"全部")===u?" is-on":""),u);x.type="button",x.addEventListener("click",()=>{I("tap"),a.questFilter=u,r()}),m.appendChild(x)}),k.appendChild(m),e.appendChild(k);let f=Object.entries(i.任务||{}).filter(([,u])=>(a.questFilter||"全部")==="全部"||u?.类型===a.questFilter);if(!f.length)e.appendChild(n(t,"div","cwx-card cwx-muted","当前暂无符合筛选的任务。"));else{let u=n(t,"div","cwx-quest-list");f.forEach(([x,s])=>{let C=n(t,"div","cwx-quest-item"),y=n(t,"div");y.appendChild(n(t,"span","cwx-q-tag"+(s?.类型==="主线"?" is-main":""),s?.类型||"支线")),y.appendChild(n(t,"b","",s?.名称||x)),C.appendChild(y),C.appendChild(n(t,"div","cwx-muted",`状态：${s?.状态||"进行中"}${s?.来源?" · 来源："+s.来源:""}${s?.报酬?" · 报酬："+s.报酬:""}`)),s?.进度&&C.appendChild(n(t,"div","",s.进度)),u.appendChild(C)}),e.appendChild(u)}let w=Object.entries(o.节点||{});if(w.length){let u=n(t,"div","cwx-sec-head");u.style.marginTop="14px",u.appendChild(n(t,"span","cwx-sec-title",`已触发世界演进节点（${w.length}）`)),e.appendChild(u);let x=n(t,"div","cwx-card");w.forEach(([s,C])=>x.appendChild(n(t,"div","cwx-muted",`· ${s}：${C}`))),e.appendChild(x)}}function Oe(t,e,i,a,r,o){let c=n(t,"div","cwx-set-grid"),l=n(t,"div","cwx-set-row"),h=n(t,"div");h.appendChild(n(t,"b","","单值破绽 / 义体过载暗骰"));let d=Rt();h.appendChild(n(t,"div","cwx-muted",d?`已锁定本轮 D100=${d.roll}（${zt(d.roll,i.玩家.状态.义体负荷)}）· 防 Swipe 重洗`:"默认开启 · 仅交战或义体负荷 ≥50 时注入，日常零消耗"));let k=n(t,"button","cwx-switch",rt()?"已开启":"已关闭");k.type="button",k.setAttribute("aria-pressed",String(rt())),k.addEventListener("click",()=>{let N=me(!rt());I("toggle"),k.setAttribute("aria-pressed",String(N)),k.textContent=N?"已开启":"已关闭"}),l.appendChild(h),l.appendChild(k),c.appendChild(l);let m=n(t,"div","cwx-set-row"),f=n(t,"div");f.appendChild(n(t,"b","","轻交互音效")),f.appendChild(n(t,"div","cwx-muted","纯 WebAudio 合成短音，无外部音频文件"));let w=n(t,"button","cwx-switch",ot()?"已开启":"已关闭");w.type="button",w.setAttribute("aria-pressed",String(ot())),w.addEventListener("click",()=>{let N=Ce(!ot());w.setAttribute("aria-pressed",String(N)),w.textContent=N?"已开启":"已关闭"}),m.appendChild(f),m.appendChild(w),c.appendChild(m);let u=n(t,"div","cwx-set-row"),x=n(t,"div");x.appendChild(n(t,"b","","远端自动更新")),x.appendChild(n(t,"div","cwx-muted","关闭时严格锁定验签版本，避免静默漂移"));let s=n(t,"button","cwx-switch",gt()?"已开启":"已锁版");s.type="button",s.setAttribute("aria-pressed",String(gt())),s.addEventListener("click",()=>{let N=ce(!gt());I("toggle"),s.setAttribute("aria-pressed",String(N)),s.textContent=N?"已开启":"已锁版"}),u.appendChild(x),u.appendChild(s),c.appendChild(u);let C=n(t,"div","cwx-set-row"),y=n(t,"div");y.appendChild(n(t,"b","","优先本地素材包")),y.appendChild(n(t,"div","cwx-muted","优先读取 /user/files/cyberwuxia/ 离线图片"));let _=n(t,"button","cwx-switch",it()?"已开启":"未启用");_.type="button",_.setAttribute("aria-pressed",String(it())),_.addEventListener("click",()=>{let N=se(!it());I("toggle"),_.setAttribute("aria-pressed",String(N)),_.textContent=N?"已开启":"未启用"}),C.appendChild(y),C.appendChild(_),c.appendChild(C),e.appendChild(c);let E=n(t,"div","cwx-card");E.style.marginTop="12px";let S=n(t,"div","cwx-sec-head");S.appendChild(n(t,"span","cwx-sec-title","离线缓存与资产校验")),E.appendChild(S);let b=n(t,"div","cwx-muted",a.cacheMsg||"点击下方按钮查看当前缓存占用或检查远端素材清单。"),v=n(t,"div");v.style.display="flex",v.style.gap="8px",v.style.flexWrap="wrap",v.style.marginTop="8px";let O=n(t,"button","cwx-btn","检查远端清单");O.type="button",O.addEventListener("click",async()=>{O.disabled=!0;let N=await xe();a.cacheMsg=N.ok?`远端资产清单正常：v${N.version}，共 ${N.count} 个文件（${(N.totalBytes/1024).toFixed(1)} KB）。`:"未能访问远端资产清单，离线缓存或本地包仍可继续使用。",r()});let T=n(t,"button","cwx-btn","统计缓存");T.type="button",T.addEventListener("click",async()=>{let N=await le();a.cacheMsg=`当前已缓存 ${N.count} 张图片，约 ${(N.bytes/1024).toFixed(1)} KB。`,r()});let B=n(t,"button","cwx-btn","清空图片缓存");B.type="button",B.addEventListener("click",async()=>{await de(),a.cacheMsg="已清空 IndexedDB 图片缓存。",r()}),v.appendChild(O),v.appendChild(T),v.appendChild(B),E.appendChild(b),E.appendChild(v),e.appendChild(E);let M=n(t,"div","cwx-card");M.style.marginTop="12px";let R=n(t,"div","cwx-sec-head");R.appendChild(n(t,"span","cwx-sec-title","脱敏 JSON 备份")),R.appendChild(n(t,"span","cwx-muted","仅含游戏变量 stat_data，自动剔除密钥/Token")),M.appendChild(R);let z=n(t,"textarea","cwx-backup-ta");z.placeholder="点击导出生成脱敏存档 JSON，或粘贴备份 JSON 后点导入…",z.value=a.backupText||"",z.addEventListener("input",()=>{a.backupText=z.value});let F=n(t,"div");F.style.display="flex",F.style.gap="8px",F.style.marginTop="8px",F.style.flexWrap="wrap";let L=n(t,"button","cwx-btn is-lime","导出当前存档");L.type="button",L.addEventListener("click",()=>{a.backupText=ke(),a.backupMsg="已生成脱敏 JSON 备份，可复制保存。",r()});let $=n(t,"button","cwx-btn","导入并覆写当前楼层");$.type="button",$.addEventListener("click",()=>{let N=Ee(a.backupText||z.value);a.backupMsg=N.ok?"备份已校验并写入当前楼层。":"导入失败："+N.error,N.ok&&o&&typeof o.refresh=="function"?o.refresh():r()}),F.appendChild(L),F.appendChild($),M.appendChild(z),M.appendChild(F),a.backupMsg&&M.appendChild(n(t,"div","cwx-muted",a.backupMsg)),e.appendChild(M);let D=n(t,"div","cwx-set-row");D.style.marginTop="12px";let P=n(t,"div");P.appendChild(n(t,"b","","沉浸模式")),P.appendChild(n(t,"div","cwx-muted","预留接口 · 待独立视觉定稿后接入"));let q=n(t,"button","cwx-btn","即将推出");q.type="button",q.disabled=!0,D.appendChild(P),D.appendChild(q),e.appendChild(D)}var Dt="cwx-root",$e="cwx:theme",Ie="cwx:orb-pos",Te="cwx:panel-pos",yt=[{id:"player",num:"01",name:"玩家",fn:Se},{id:"bag",num:"02",name:"武囊",fn:Ne},{id:"base",num:"03",name:"据点",fn:Ae},{id:"map",num:"04",name:"舆图",fn:Le},{id:"npc",num:"05",name:"人物",fn:je},{id:"quest",num:"06",name:"任务",fn:Me},{id:"setting",num:"07",name:"设置",fn:Oe}];function Be(t,e,i){try{let a=(t.localStorage||localStorage).getItem(e);return a?JSON.parse(a):i}catch{return i}}function Re(t,e,i){try{(t.localStorage||localStorage).setItem(e,JSON.stringify(i))}catch{}}function ze(t){try{return Number(t.innerWidth||1280)<=640}catch{return!1}}function st(t,e,i,a,r){let o=Math.max(320,Number(r.innerWidth||1280)),c=Math.max(320,Number(r.innerHeight||800));return{x:Math.max(4,Math.min(Math.max(4,o-i-4),Math.round(t))),y:Math.max(4,Math.min(Math.max(4,c-a-4),Math.round(e)))}}function De(){let t=A(),e=Nt();if(!e||!e.body)return null;if(t.__CWX_SHELL__&&e.getElementById(Dt))return t.__CWX_SHELL__;ne(e),ve();let i=e.getElementById(Dt);i&&i.parentNode&&i.parentNode.removeChild(i);let a="ink";try{let p=(t.localStorage||localStorage).getItem($e);(p==="paper"||p==="ink")&&(a=p)}catch{}let r=!1,o="player",c=Z(t),l={bagQuery:"",baseFilter:"全部",questFilter:"全部",mapZoom:100,selectedCity:"",cacheMsg:"",backupText:"",backupMsg:""},h=e.createElement("div");h.id=Dt,h.setAttribute("data-theme",a);let d=e.createElement("button");d.id="cwx-orb",d.type="button",d.setAttribute("aria-label","打开赛博武侠面板");let k=e.createElement("span");k.className="cwx-orb-zh",k.textContent="侠";let m=e.createElement("span");m.className="cwx-orb-en",m.textContent="CWX",d.appendChild(k),d.appendChild(m);let f=Number(t.innerWidth||1280),w=Number(t.innerHeight||800),u=Be(t,Ie,null),x=st(u?u.x:f-72,u?u.y:Math.round(w*.42),54,54,t);d.style&&(d.style.left=x.x+"px",d.style.top=x.y+"px");let s=e.createElement("div");s.id="cwx-panel",s.setAttribute("role","dialog"),s.setAttribute("aria-label","赛博武侠卷宗面板");let C=Be(t,Te,null),y=Math.min(940,Math.round(f*.94)),_=Math.min(680,Math.round(w*.88)),E=st(C?C.x:Math.round((f-y)/2),C?C.y:Math.round((w-_)/2),y,_,t);s.style&&(s.style.left=E.x+"px",s.style.top=E.y+"px");let S=e.createElement("div");S.className="cwx-top";let b=e.createElement("div");b.className="cwx-top-left";let v=e.createElement("div");v.className="cwx-clock";let O=e.createElement("div");O.className="cwx-loc";let T=e.createElement("div");T.className="cwx-env",b.appendChild(v),b.appendChild(O),b.appendChild(T);let B=e.createElement("div");B.className="cwx-top-actions";let M=e.createElement("button");M.type="button",M.className="cwx-tbtn",M.textContent=a==="ink"?"素纸":"暗墨";let R=e.createElement("button");R.type="button",R.className="cwx-tbtn",R.setAttribute("aria-label","收起面板"),R.textContent="×",B.appendChild(M),B.appendChild(R),S.appendChild(b),S.appendChild(B);let z=e.createElement("div");z.className="cwx-nav",z.setAttribute("role","tablist");let F=[];yt.forEach(p=>{let g=e.createElement("button");g.type="button",g.className="cwx-tab"+(p.id===o?" is-on":""),g.setAttribute("role","tab"),g.setAttribute("data-tab",p.id),g.setAttribute("aria-selected",String(p.id===o));let j=e.createElement("span");j.className="cwx-tn",j.textContent=p.num,g.appendChild(j),g.appendChild(e.createTextNode(p.name)),g.addEventListener("click",()=>{I("tap"),o=p.id,$(),P()}),F.push(g),z.appendChild(g)});let L=e.createElement("div");L.className="cwx-body",s.appendChild(S),s.appendChild(z),s.appendChild(L),h.appendChild(d),h.appendChild(s),e.body.appendChild(h);function $(){F.forEach(p=>{let g=p.getAttribute("data-tab")===o;p.className="cwx-tab"+(g?" is-on":""),p.setAttribute("aria-selected",String(g))})}function D(p){let g=p.世界;v.textContent=`${String(g.日期||"2187-07-02").replace(/-/g,".")} ${g.时间||"09:00"}`,O.innerHTML="";let j=e.createElement("span");if(j.textContent=g.所在城市||"霓渊市",O.appendChild(j),g.当前区域){let _t=e.createElement("span");_t.className="cwx-loc-area",_t.textContent=g.当前区域,O.appendChild(_t)}T.innerHTML="";let V=e.createElement("span");V.textContent=`${g.时段||"上午"} · ${g.天气||"晴"}`,T.appendChild(V);let X=e.createElement("span"),We=g.治安态==="戒严"||g.治安态==="暴乱";X.className="cwx-sec"+(We?" is-alert":""),X.textContent=g.治安态||"常规",T.appendChild(X)}function P(){let p=W();D(p),L.innerHTML="",(yt.find(j=>j.id===o)||yt[0]).fn(e,L,p,l,P,lt)}function q(p){a=p==="paper"?"paper":"ink",h.setAttribute("data-theme",a),M.textContent=a==="ink"?"素纸":"暗墨";try{(t.localStorage||localStorage).setItem($e,a)}catch{}try{t.dispatchEvent(new(t.CustomEvent||CustomEvent)("mz-theme-change",{detail:{theme:a==="paper"?"light":"dark"}}))}catch{}}function N(){r=!0,s.classList.add("is-open"),I("open"),P()}function H(){r=!1,s.classList.remove("is-open"),I("close")}function Ct(){r?H():N()}M.addEventListener("click",p=>{p&&p.stopPropagation&&p.stopPropagation(),I("toggle"),q(a==="ink"?"paper":"ink")}),R.addEventListener("click",p=>{p&&p.stopPropagation&&p.stopPropagation(),H()});let ct=!1,pt=!1,nt={x:0,y:0,lx:0,ly:0},Pe=p=>{ct=!0,pt=!1;let g=typeof d.getBoundingClientRect=="function"?d.getBoundingClientRect():{left:x.x,top:x.y};if(nt={x:p.clientX||0,y:p.clientY||0,lx:g.left,ly:g.top},typeof d.setPointerCapture=="function"&&p.pointerId!=null)try{d.setPointerCapture(p.pointerId)}catch{}},Ve=p=>{if(!ct)return;let g=(p.clientX||0)-nt.x,j=(p.clientY||0)-nt.y;(Math.abs(g)>4||Math.abs(j)>4)&&(pt=!0);let V=st(nt.lx+g,nt.ly+j,54,54,t);d.style&&(d.style.left=V.x+"px",d.style.top=V.y+"px"),Re(t,Ie,V)},Fe=()=>{ct&&(ct=!1,pt||Ct())};d.addEventListener("pointerdown",Pe),d.addEventListener("pointermove",Ve),d.addEventListener("pointerup",Fe),d.addEventListener("click",()=>{pt||Ct()});let kt=!1,at={x:0,y:0,lx:0,ly:0},qe=p=>{if(ze(t)||p&&p.target&&p.target.tagName==="BUTTON")return;kt=!0;let g=typeof s.getBoundingClientRect=="function"?s.getBoundingClientRect():{left:E.x,top:E.y};at={x:p.clientX||0,y:p.clientY||0,lx:g.left,ly:g.top}},Pt=p=>{if(!kt||ze(t))return;let g=(p.clientX||0)-at.x,j=(p.clientY||0)-at.y,V=typeof s.getBoundingClientRect=="function"?s.getBoundingClientRect():{width:y,height:_},X=st(at.lx+g,at.ly+j,V.width||y,V.height||_,t);s.style&&(s.style.left=X.x+"px",s.style.top=X.y+"px"),Re(t,Te,X)},Vt=()=>{kt=!1};S.addEventListener("pointerdown",qe),t.addEventListener("pointermove",Pt),t.addEventListener("pointerup",Vt);let Ft=p=>{p&&p.key==="Escape"&&r&&H()};e.addEventListener("keydown",Ft);let qt=()=>{let p=typeof d.getBoundingClientRect=="function"?d.getBoundingClientRect():{left:x.x,top:x.y},g=st(p.left,p.top,54,54,t);d.style&&(d.style.left=g.x+"px",d.style.top=g.y+"px")};t.addEventListener("resize",qt);let Et=[],Y=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn=="function"&&Y){let p=(g,j)=>{if(g)try{let V=eventOn(g,j);V&&typeof V.stop=="function"&&Et.push(()=>V.stop())}catch{}};p(Y.CHAT_CHANGED,()=>{let g=Z(t);if(g===void 0)return;!c&&g&&(c=g);let j=!c||g===c;h.style&&(h.style.display=j?"":"none"),!j&&r?H():j&&r&&P()}),[Y.MESSAGE_RECEIVED,Y.MESSAGE_EDITED,Y.MESSAGE_DELETED,Y.GENERATION_ENDED].forEach(g=>{p(g,()=>{r&&P()})})}function Ut(){Et.forEach(p=>{try{p()}catch{}}),Et.length=0;try{e.removeEventListener("keydown",Ft)}catch{}try{t.removeEventListener("pointermove",Pt)}catch{}try{t.removeEventListener("pointerup",Vt)}catch{}try{t.removeEventListener("resize",qt)}catch{}tt(),fe(),ae(e),h.parentNode&&h.parentNode.removeChild(h);try{t.__CWX_SHELL__===lt&&delete t.__CWX_SHELL__}catch{}}let Ue=typeof window<"u"?window:t,He=()=>Ut();try{Ue.addEventListener("pagehide",He,{once:!0})}catch{}let lt={开:N,关:H,切换:Ct,refresh:()=>{r&&P()},刷新:()=>{r&&P()},设主题:q,切页签:p=>{yt.some(g=>g.id===p)&&(o=p,$(),P())},销毁:Ut};return t.__CWX_SHELL__=lt,D(W()),lt}De();export{Gt as 人物头像拼音,Qt as 写入最新楼层存档,Zt as 切换人物置顶,Wt as 动态事件顺序,dt as 十城数据,te as 填入酒馆输入框,xt as 境界阶梯,Nt as 宿主文档,A as 宿主窗,ke as 导出脱敏备份JSON,fn as 执行本轮暗骰判定,De as 挂载,ve as 挂载暗骰,Xt as 据点功能列表,St as 据点收入表,Jt as 据点类型列表,J as 撤注入,ee as 是女性角色,Ht as 暗流阶段表,rt as 暗骰已开,Ee as 校验并导入备份JSON,xn as 生成注入文本,gn as 生成脱敏备份对象,dn as 获取或锁定本轮骰,zt as 解释骰值,Yt as 计算单据点日收,At as 计算境界信息,Kt as 计算据点汇总,En as 订阅暗骰,me as 设暗骰开关,jt as 读原生变量,Z as 读当前角色键,W as 读快照,pn as 读暗骰配置,Rt as 读锁定骰,G as 资产文件,tt as 销毁暗骰,ln as 需要注入,Je as 默认状态};
