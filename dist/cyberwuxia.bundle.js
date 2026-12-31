var ce={map:"world-map.webp",silhouetteMale:"silhouette-male.webp",silhouetteFemale:"silhouette-female.webp"},Ne=[{id:"霜剑关",x:48,y:19,tag:"极北",slogan:"极北永冬关隘",desc:"北方永冬关隘。关墙横跨冻土峡谷，冰晶钢在零下数十度淬炼成形。特产：冰晶钢、寒霜殿功法手抄本、冻原雪莲。",factions:["寒霜殿","关防军"]},{id:"铬尖塔市",x:25,y:33,tag:"高原",slogan:"垂直数据巨城",desc:"垂直数据巨城。每一寸墙壁都是数据终端，能到达的楼层决定社会地位。特产：数据分析服务、AI训练数据集、稀土精炼品。",factions:["天枢院","幻视数据"]},{id:"荒原镇",x:22,y:43,tag:"荒漠",slogan:"边境废土前哨",desc:"边境废土前哨废旧集装箱拼凑的棚屋，新人的规矩是“请全场喝一轮酒”。特产：野火烈酒、废土地图、变异兽素材。",factions:["荒原猎手"]},{id:"铁锋城",x:46,y:30,tag:"山脉",slogan:"工业武道之都",desc:"工业武道之都。铁水与焚香弥漫，锻炉火光映红夜空。决斗是日常社交。特产：铁锋钢兵刃、地热淬火液、锻造设计图。",factions:["断流剑宗","玄铁门"]},{id:"虚核",x:47,y:40,tag:"地下",slogan:"地下隐匿之城",desc:"地下隐匿之城。隧道如迷宫，恒暗潮湿。敲三下示好——四下是有急事。特产：基因改造生物制品、黑市义体、未注册实验药品。",factions:["灵枢生技","黑医联盟"]},{id:"锈钉城",x:56,y:37,tag:"废墟",slogan:"锈蚀工业废墟",desc:"被时代遗忘的工业废墟。锈迹高炉改造成住宅，墙缝耐重金属野草是唯一的绿意。特产：废铁改造武器、二手义体零件。",factions:["锈骨帮"]},{id:"霓渊市",x:76,y:31,tag:"陨坑",slogan:"陨坑科技深渊",desc:"巨型陨石坑内的科技深渊。全息广告覆盖每一寸表面，天空被投影染成人造黄昏。特产：义体植入物、神经接口芯片、合成食品。",factions:["天工集团","星脉科技","焰心宗"]},{id:"玄霄都",x:49,y:56,tag:"首都",slogan:"政治权力中枢",desc:"政治权力中枢。等级森严到连电梯都有权限分级，茶楼包间才是真正做决策的地方。特产：加密档案、玄霄司制式装备、景观锦鲤。",factions:["玄霄司"]},{id:"碎星渡",x:47,y:68,tag:"河港",slogan:"三河中立贸易港",desc:"三河交汇中立贸易城。十余个功能岛由桥与渡船相连。每月初一开河市，敌方亦可同场交易，打架者终身禁入。特产：河底打捞古董、航运保险、商会信用证。",factions:["雷音寺","碎星商会"]},{id:"青鸾市",x:83,y:73,tag:"海港",slogan:"海贸信息枢纽",desc:"海贸信息枢纽。“消息比钱值钱”是市井信条，全民习惯饮早茶交换情报。特产：加密通讯终端、走私稀有材料、海底古董。",factions:["幻视数据","赤练会","青冥阁"]}],$t=[{idx:0,label:"0 潜流初现",desc:"暗流初起，各方势力暗中布局。"},{idx:1,label:"1 霓渊异动",desc:"核心城邦信号异常，黑市与义体线索浮出水面。"},{idx:2,label:"2 势力博弈",desc:"宗门与巨企台面交锋加剧，局势牵一发动全身。"},{idx:3,label:"3 江湖新纪",desc:"旧局重塑，自由沙盒开启全新江湖格局与旅程。"}],jt=["荒原变异潮","天工秘研","影杀契约","古武遗迹","锈钉城暴动"],tt={简陋:20,普通:50,精良:100,豪华:200},Bt=["公寓","工坊","道场","商号","豪宅"],It=["休息","修炼","锻造","收入"],zt={沈焰:"shen-yan",陆行舟:"lu-xingzhou",顾长渊:"gu-changyuan",雷铮:"lei-zheng",铁鸢:"tie-yuan",拓跋野:"tuoba-ye",阿铁:"a-tie",钱铁生:"qian-tiesheng",叶轻舞:"ye-qingwu",苏月白:"su-yuebai",薛红妆:"xue-hongzhuang",明远:"ming-yuan",陆星河:"lu-xinghe",方砚秋:"fang-yanqiu",顾明轩:"gu-mingxuan",秦霜华:"qin-shuanghua",孟雪晴:"meng-xueqing",周正:"zhou-zheng",白芷:"bai-zhi",荆十三:"jing-shisan",苏小小:"su-xiaoxiao",霍枭:"huo-xiao"};var qe=[{min:0,name:"凡躯境"},{min:100,name:"初窥境"},{min:500,name:"贯通境"},{min:1500,name:"大成境"},{min:3500,name:"宗师境"},{min:6e3,name:"天极境"}];function j(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function nt(){try{let e=j();if(e&&e.document)return e.document}catch{}return typeof document<"u"?document:null}function xe(e=j()){try{let t=e&&e.SillyTavern,r=t&&typeof t.getContext=="function"?t.getContext():null;if(!r)return;if(r.groupId!=null&&r.groupId!=="")return"group:"+String(r.groupId);let a=r.characterId;if(a==null||a==="")return null;let i=r.characters,o=(Array.isArray(i)||i)&&i[a];return o&&o.avatar?"char:"+String(o.avatar):"charId:"+String(a)}catch{return}}function at(e){let t=Math.max(0,Math.round(Number(e)||0)),r=0;for(let o=0;o<qe.length;o++)t>=qe[o].min&&(r=o);let a=qe[r],i=qe[r+1]||null;return{name:a.name,chars:a.name.split(""),nextName:i?i.name:null,diff:i?Math.max(0,i.min-t):0}}function zn(){return{世界:{日期:"2187-07-02",时段:"黄昏",时间:"18:30",天气:"酸雨",所在城市:"霓渊市",当前区域:"下城九号街角",治安态:"黑市活跃"},玩家:{档案:{姓名:"未建档",性别:"女",出身:"江湖散人",所属势力:"散人",称号:""},属性:{力量:60,敏捷:60,内力:60,体质:60,精神:60},派生:{战力值:60,境界:"凡躯境",最大生命:220,最大内力:220,最大精神:220,最大体力:220},状态:{生命:220,内力:220,精神:220,体力:220,义体负荷:0,异常状态:[]},功法:{},义体:{神经:null,躯干:null,四肢:null,感官:null},装备:{武器:null,防具:null,饰品:null},背包:{},信用点:0,江湖声望:0},战斗:{交战中:!1,敌方简报:"",环境修正:""},在场:[],人物:{},势力关系:{},任务:{},据点:{},世界演进:{暗流阶段:0,动态事件:{荒原变异潮:"潜伏",天工秘研:"潜伏",影杀契约:"潜伏",古武遗迹:"潜伏",锈钉城暴动:"潜伏"},节点:{}},_nextUid:1}}function rt(){try{if(typeof getLastMessageId=="function"){let e=Number(getLastMessageId());if(Number.isInteger(e)&&e>=0)return e}}catch{}try{let e=j();if(e&&typeof e.getLastMessageId=="function"){let t=Number(e.getLastMessageId());if(Number.isInteger(t)&&t>=0)return t}}catch{}return-1}function it(){let e=rt(),t=j();try{let r=typeof Mvu<"u"&&Mvu||t&&t.Mvu;if(r&&typeof r.getMvuData=="function"){let a=r.getMvuData(e>=0?{type:"message",message_id:e}:{type:"message"}),i=a&&a.stat_data||a&&a.data&&a.data.stat_data;if(i&&typeof i=="object")return i}}catch{}try{let r=typeof getVariables=="function"?getVariables:t&&typeof t.getVariables=="function"?t.getVariables:null;if(r){let a=r(e>=0?{type:"message",message_id:e}:{type:"message"});if(a&&a.stat_data&&typeof a.stat_data=="object")return a.stat_data;if(a&&(a.玩家||a.世界))return a}}catch{}return null}function V(){let e=it(),t=zn();if(!e||typeof e!="object")return t;let r={世界:Object.assign({},t.世界,e.世界||{}),玩家:{档案:Object.assign({},t.玩家.档案,e.玩家?.档案||{}),属性:Object.assign({},t.玩家.属性,e.玩家?.属性||{}),派生:Object.assign({},t.玩家.派生,e.玩家?.派生||{}),状态:Object.assign({},t.玩家.状态,e.玩家?.状态||{}),功法:e.玩家?.功法&&typeof e.玩家.功法=="object"?e.玩家.功法:{},义体:Object.assign({},t.玩家.义体,e.玩家?.义体||{}),装备:Object.assign({},t.玩家.装备,e.玩家?.装备||{}),背包:e.玩家?.背包&&typeof e.玩家.背包=="object"?e.玩家.背包:{},信用点:Number.isFinite(Number(e.玩家?.信用点))?Number(e.玩家.信用点):0,江湖声望:Number.isFinite(Number(e.玩家?.江湖声望))?Number(e.玩家.江湖声望):0},战斗:Object.assign({},t.战斗,e.战斗||{}),在场:Array.isArray(e.在场)?e.在场.slice():[],人物:e.人物&&typeof e.人物=="object"?e.人物:{},势力关系:e.势力关系&&typeof e.势力关系=="object"?e.势力关系:{},任务:e.任务&&typeof e.任务=="object"?e.任务:{},据点:e.据点&&typeof e.据点=="object"?e.据点:{},世界演进:{暗流阶段:Math.max(0,Math.min(3,Math.round(Number(e.世界演进?.暗流阶段)||0))),动态事件:Object.assign({},t.世界演进.动态事件,e.世界演进?.动态事件||{}),节点:e.世界演进?.节点&&typeof e.世界演进.节点=="object"?e.世界演进.节点:{}},_nextUid:Number(e._nextUid)||1};Array.isArray(r.玩家.状态.异常状态)||(r.玩家.状态.异常状态=[]);let a=r.玩家.属性,i=Math.round(((+a.力量||0)+(+a.敏捷||0)+(+a.内力||0)+(+a.体质||0)+(+a.精神||0))/5);return r.玩家.派生.战力值=Number.isFinite(Number(e.玩家?.派生?.战力值))?Number(e.玩家.派生.战力值):i,r.玩家.派生.境界=e.玩家?.派生?.境界||at(r.玩家.派生.战力值).name,r}function Tt(e){let t=Object.entries(e&&typeof e=="object"?e:{}),r=0,a=0;for(let[,i]of t){if(!i||typeof i!="object")continue;let o=(i.状态||"正常")==="正常";o&&(r+=1);let l=Array.isArray(i.功能)?i.功能:[];o&&l.includes("收入")&&(a+=tt[i.规模]||0)}return{total:t.length,active:r,dailyIncome:a}}function Dt(e){return!e||(e.状态||"正常")!=="正常"||!(Array.isArray(e.功能)?e.功能:[]).includes("收入")?0:tt[e.规模]||0}function Rt(e){let t=rt(),r=j(),a=typeof getVariables=="function"?getVariables:r&&typeof r.getVariables=="function"?r.getVariables:null,i=typeof setVariables=="function"?setVariables:r&&typeof r.setVariables=="function"?r.setVariables:null;if(!a||!i||!e)return!1;try{let o=t>=0?{type:"message",message_id:t}:{type:"message"},l=a(o)||{},d=l.stat_data?JSON.parse(JSON.stringify(l.stat_data)):null;return!d||!d.人物||!d.人物[e]?!1:(d.人物[e].置顶=!d.人物[e].置顶,i({...l,stat_data:d},o),!0)}catch{return!1}}function Pt(e){let t=rt(),r=j(),a=typeof getVariables=="function"?getVariables:r&&typeof r.getVariables=="function"?r.getVariables:null,i=typeof setVariables=="function"?setVariables:r&&typeof r.setVariables=="function"?r.setVariables:null;if(!a||!i)return!1;try{let o=t>=0?{type:"message",message_id:t}:{type:"message"},l=a(o)||{},d=Object.assign({},l,{stat_data:e,display_data:e});return i(d,o),!0}catch{return!1}}function Ae(e){let t=String(e||"").trim();if(!t)return!1;let r=nt();if(!r||!r.querySelector)return!1;let a=r.querySelector("#send_textarea");if(!a)return!1;let i=String(a.value||"").trim();a.value=i?i+`
`+t:t;try{let o=j(),l=o&&o.Event||Event;a.dispatchEvent(new l("input",{bubbles:!0}))}catch{}try{typeof a.focus=="function"&&a.focus()}catch{}return!0}function qt(e){let t=String(e||"").trim().toLowerCase();return!(t==="男"||t.includes("男")||t==="male"||t==="m")}function ot(e){let t=e?.玩家?.义体;return!t||typeof t!="object"?!1:["神经","躯干","四肢","感官"].some(r=>{let a=String(t[r]??"").trim();return!(!a||a==="无"||a==="null"||a==="undefined"||a.startsWith("空槽")||a==="未植入")})}var Tn=["酸雨","暴雨","雷暴","雾霾","沙暴","大雾","暴雪"];function Vt(e){let t=ot(e),r=Number(e?.玩家?.状态?.义体负荷||0),a=String(e?.世界?.天气||"").trim(),i=Tn.some(o=>a.includes(o));return[t?{id:"burst",label:"⚡ 超频",text:"[战术·义体超频] 强行超频义体拉高出力，换取本轮临时战力 +35%（义体负荷飙升，承担过载风险）。"}:{id:"burst",label:"⚡ 凝意",text:"[战术·蓄势凝意] 运转内劲/体力蓄势凝意，消耗双倍内力或体力打出穿透重击（免疫过载与 EMP）。"},{id:"counter",label:"⚔ 破招",text:"[战术·寻隙破招] 紧盯敌方上轮暴露的起手征兆与破绽切入拆招。"},t||r>0?{id:"recover",label:"🧪 维护",text:"[战术·散热维护] 借掩体为义体紧急降温/注入冷却剂，或调息止血稳住状态。"}:{id:"recover",label:"🧪 调息",text:"[战术·调息稳势] 借掩体调息回气、包扎止血，稳住伤势与阵脚。"},{id:"escape",label:"💨 脱战",text:i?`[战术·借势脱战] 借当前地形与${a}掩护寻机抽身撤离。`:"[战术·借势脱战] 借当前地形与周遭掩护寻机抽身撤离。"}]}var ct="cwx-v9-style",Ft="cwx-v8-style",Dn=`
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
`;function Ht(e){if(!e||!e.head)return;try{let r=e.getElementById&&e.getElementById(Ft);r&&r.parentNode&&r.parentNode.removeChild(r)}catch{}if(e.getElementById&&e.getElementById(ct))return;let t=e.createElement("style");t.id=ct,t.textContent=Dn,e.head.appendChild(t)}function Ut(e){try{[ct,Ft].forEach(t=>{let r=e&&e.getElementById&&e.getElementById(t);r&&r.parentNode&&r.parentNode.removeChild(r)})}catch{}}var Fe="azoth8010/st-assets",Rn="cards/cyberwuxia/files/",Pn="/user/files/cyberwuxia/",qn="cwx-asset-cache-v1",Vn=1,X="images",Wt="cwx:localPack",Fn="cwx:cdn:assets",Jt="cwx:autoUpdate",Ve=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],se=new Map,Hn="main";function st(e){try{return(j().localStorage||localStorage).getItem(e)||""}catch{return""}}function Xt(e,t){try{(j().localStorage||localStorage).setItem(e,t)}catch{}}function Le(){return st(Wt)==="1"}function Gt(e){return Xt(Wt,e?"1":"0"),!!e}function He(){return st(Jt)==="1"}function Kt(e){return Xt(Jt,e?"1":"0"),!!e}function pt(){let e=st(Fn);if(!e)return Ve.slice();let t=Ve.find(r=>r.prefix===e);return t?[t].concat(Ve.filter(r=>r.prefix!==e)):Ve.slice()}function Yt(e,t,r=Hn){let a=Rn+String(t||"").replace(/^\/+/,"");return e.raw?`${e.prefix}${Fe}/${r}/${a}`:`${e.prefix}${Fe}@${r}/${a}`}function Un(e){let t=String(e||"").replace(/^\/+/,""),r=[];Le()&&r.push(Pn+t);for(let a of pt())r.push(Yt(a,t));return r}function Ue(){return new Promise(e=>{try{let t=j().indexedDB||(typeof indexedDB<"u"?indexedDB:null);if(!t||typeof t.open!="function")return e(null);let r=t.open(qn,Vn);r.onupgradeneeded=()=>{let a=r.result;a.objectStoreNames.contains("bundles")||a.createObjectStore("bundles",{keyPath:"key"}),a.objectStoreNames.contains(X)||a.createObjectStore(X,{keyPath:"key"})},r.onsuccess=()=>e(r.result),r.onerror=()=>e(null),r.onblocked=()=>e(null)}catch{e(null)}})}async function Wn(e){let t=await Ue();return t?new Promise(r=>{let a=i=>{try{t.close()}catch{}r(i)};try{let i=t.transaction(X,"readonly").objectStore(X).get(e);i.onsuccess=()=>a(i.result||null),i.onerror=()=>a(null)}catch{a(null)}}):null}async function Jn(e,t){let r=await Ue();if(r)return new Promise(a=>{let i=()=>{try{r.close()}catch{}a()};try{let o=r.transaction(X,"readwrite");o.objectStore(X).put({key:e,blob:t,size:t.size||0,at:Date.now()}),o.oncomplete=i,o.onerror=i}catch{i()}})}async function Zt(){let e=await Ue();return e?new Promise(t=>{let r=a=>{try{e.close()}catch{}t(a)};try{let a=e.transaction(X,"readonly").objectStore(X).getAll();a.onsuccess=()=>{let i=Array.isArray(a.result)?a.result:[],o=i.reduce((l,d)=>l+(Number(d?.size)||0),0);r({count:i.length,bytes:o})},a.onerror=()=>r({count:0,bytes:0})}catch{r({count:0,bytes:0})}}):{count:0,bytes:0}}async function Qt(){se.forEach(t=>{try{URL.revokeObjectURL(t)}catch{}}),se.clear();let e=await Ue();return e?new Promise(t=>{let r=a=>{try{e.close()}catch{}t(a)};try{let a=e.transaction(X,"readwrite");a.objectStore(X).clear(),a.oncomplete=()=>r(!0),a.onerror=()=>r(!1)}catch{r(!1)}}):!0}async function en(){let e=pt().map(t=>t.raw?`${t.prefix}${Fe}/main/cards/cyberwuxia/manifest.json?t=${Date.now()}`:`${t.prefix}${Fe}@main/cards/cyberwuxia/manifest.json?t=${Date.now()}`);for(let t of e)try{let r=await fetch(t,{cache:"no-store"});if(!r||!r.ok)continue;let a=await r.json();if(a&&a.card==="cyberwuxia"&&Array.isArray(a.files))return{ok:!0,count:a.count,totalBytes:a.totalBytes,version:a.version||"1.0.0"}}catch{}return{ok:!1}}function We(e,t,r={}){if(!e||!t)return;let a=String(t).replace(/^\/+/,""),i=typeof r.onFail=="function"?r.onFail:null,o=typeof r.onOk=="function"?r.onOk:null;if(se.has(a)){e.src=se.get(a),o&&o(e);return}let l=Un(a),d=0,w=!1,m=()=>{if(w)return;if(d>=l.length){i&&i(e);return}let k=l[d++];e.onerror=m,e.onload=()=>{o&&o(e)},e.src=k};if(typeof fetch!="function"||typeof URL>"u"||typeof URL.createObjectURL!="function"){m();return}return Wn(a).then(k=>{if(w)return;if(k&&k.blob){let x=URL.createObjectURL(k.blob);se.set(a,x),e.onload=()=>{o&&o(e)},e.src=x;return}m();let v=Yt(pt()[0],a);fetch(v,{cache:"default"}).then(x=>{if(x&&x.ok)return x.blob().then(p=>{p&&p.size>0&&Jn(a,p)})}).catch(()=>{})}).catch(()=>m()),()=>{w=!0}}function tn(){se.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),se.clear()}var nn="cwx_dice_config",an="cwx_dice_lock",rn="cwx-combat-die",Xn={enabled:!0},lt=!1,fe=null,dt=[],Je=null,Xe=[];function on(){try{let e=j(),t=typeof getVariables=="function"?getVariables:e&&typeof e.getVariables=="function"?e.getVariables:null;return t?t({type:"chat"})||{}:{}}catch{return{}}}function cn(e){try{let t=j(),r=typeof insertOrAssignVariables=="function"?insertOrAssignVariables:t&&typeof t.insertOrAssignVariables=="function"?t.insertOrAssignVariables:null;return r?(r(e,{type:"chat"}),!0):!1}catch{return!1}}function Gn(){let e=j(),t="default",r=0;try{let a=e&&e.SillyTavern&&typeof e.SillyTavern.getContext=="function"?e.SillyTavern.getContext():null;if(a&&(a.chatId&&(t=String(a.chatId)),Array.isArray(a.chat))){for(let i=a.chat.length-1;i>=0;i--)if(a.chat[i]&&a.chat[i].is_user){r=i;break}}}catch{}return{chatId:t,userFloor:r,lockKey:`${t}::${r}`}}function Kn(){let e=xe(j());return e===void 0?!0:!fe&&e?(fe=e,!0):fe?e===fe:!0}function Yn(){try{let e=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(e),e[0]%100+1}catch{return Math.floor(Math.random()*100)+1}}function xt(){Xe.forEach(e=>{try{e()}catch{}})}function fa(e){return Xe.push(e),()=>{Xe=Xe.filter(t=>t!==e)}}function Zn(){let e=on()[nn];return e&&typeof e=="object"&&typeof e.enabled=="boolean"?{enabled:e.enabled}:Object.assign({},Xn)}function Me(){return!!Zn().enabled}function sn(e){return cn({[nn]:{enabled:!!e}}),e||ee(),xt(),!!e}function ft(){let e=on()[an];return e&&typeof e=="object"&&Number.isFinite(Number(e.roll))?e:null}function be(e,t){let r=Number(e)||0,a=Math.max(0,Math.min(100,Number(t)||0));return a>0&&r<=a?"义体过载红线命中":r>=85?"致命破绽（大优）":r>=50?"占优压制":r>=20?"僵持拉锯":"露怯吃亏"}function Qn(e){let t=e||V(),r=!!(t.战斗&&t.战斗.交战中),a=Number(t.玩家?.状态?.义体负荷||0);return r||a>=50}function ee(){try{let e=j(),t=typeof uninjectPrompts=="function"?uninjectPrompts:e&&typeof e.uninjectPrompts=="function"?e.uninjectPrompts:null;t&&t([rn])}catch{}}function ut(e=!1){let t=Gn(),r=ft();if(!e&&r&&r.lockKey===t.lockKey&&Number(r.roll)>=1&&Number(r.roll)<=100)return{roll:Number(r.roll),lockKey:t.lockKey,reused:!0,at:r.at||Date.now()};let i={roll:Yn(),lockKey:t.lockKey,chatId:t.chatId,userFloor:t.userFloor,at:Date.now()};return cn({[an]:i}),xt(),{...i,reused:!1}}function ea(e,t,r){let a=Math.max(0,Math.min(100,Number(t)||0)),i=be(e,a);return`
<cwx_combat_rng>
[本轮单值暗骰 D100 = ${e}｜触发源：${r?"交战中":"高义体负荷"}｜义体负荷：${a}/100｜参考区间：${i}]
1. 仅在交锋或义体超频/受 EMP 影响时使用本骰，同一用户楼层 Swipe 不重洗。
`+(a===0?`2. 当前义体负荷为 0（纯武零改造），完全免疫义体过载与 EMP 失灵。
`:`2. 过载红线：本骰 ${e} ${e<=a?"≤":">"} 负荷 ${a}，${e<=a?"须兑现义体过热/神经噪点或局部失灵":"本轮未触发过载"}。
`)+`3. 常规区间：85-100 致命破绽 / 50-84 占优压制 / 20-49 僵持拉锯 / 1-19 露怯吃亏。只作叙事参考，正文自然兑现。
</cwx_combat_rng>`}function ta(){if(!Kn())return ee(),{injected:!1,reason:"other-card"};if(!Me())return ee(),{injected:!1,reason:"disabled"};let e=V();if(!Qn(e))return ee(),{injected:!1,reason:"idle"};let t=ut(!1),r=Number(e.玩家?.状态?.义体负荷||0),a=!!e.战斗?.交战中,i=ea(t.roll,r,a),o=j(),l=typeof injectPrompts=="function"?injectPrompts:o&&typeof o.injectPrompts=="function"?o.injectPrompts:null;if(l){ee();try{l([{id:rn,position:"in_chat",depth:0,role:"system",content:i,should_scan:!1}],{once:!0})}catch{}}return{injected:!0,roll:t.roll,reused:t.reused,content:i}}function ue(){if(dt.forEach(e=>{try{e()}catch{}}),dt=[],Je){try{Je()}catch{}Je=null}ee(),fe=null,lt=!1}function pn(){if(lt)return ue;lt=!0;let e=j();fe=xe(e);let t=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events;if(typeof eventOn!="function"||!t)return ue;let r=o=>{o&&typeof o.stop=="function"&&dt.push(()=>o.stop())};if(t.MESSAGE_SENT){let o=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;try{r(o(t.MESSAGE_SENT,()=>{ta()}))}catch{}}if(t.GENERATION_ENDED)try{r(eventOn(t.GENERATION_ENDED,ee))}catch{}if(t.CHAT_CHANGED)try{r(eventOn(t.CHAT_CHANGED,()=>{ee(),xt()}))}catch{}let a=typeof window<"u"?window:e,i=()=>ue();try{a.addEventListener("pagehide",i,{once:!0})}catch{}try{a.addEventListener("unload",i,{once:!0})}catch{}return Je=()=>{try{a.removeEventListener("pagehide",i)}catch{}try{a.removeEventListener("unload",i)}catch{}},ue}var ln="cwx:sfx",we=null;function Oe(){try{return(j().localStorage||localStorage).getItem(ln)==="1"}catch{return!1}}function dn(e){try{(j().localStorage||localStorage).setItem(ln,e?"1":"0")}catch{}return e&&B("toggle"),!!e}function B(e="tap"){if(Oe())try{let t=j(),r=t.AudioContext||t.webkitAudioContext||(typeof AudioContext<"u"?AudioContext:null);if(!r)return;we||(we=new r);let a=we.currentTime,i=we.createOscillator(),o=we.createGain();i.type=e==="open"?"triangle":"square";let l=e==="open"?280:e==="close"?210:e==="toggle"?520:410,d=e==="open"?420:e==="close"?140:l*.78;i.frequency.setValueAtTime(l,a),i.frequency.exponentialRampToValueAtTime(Math.max(80,d),a+.045),o.gain.setValueAtTime(.035,a),o.gain.exponentialRampToValueAtTime(.001,a+.05),i.connect(o),o.connect(we.destination),i.start(a),i.stop(a+.055)}catch{}}var na=/(api[_-]?key|token|secret|password|cookie|authorization|credential)/i;function Ge(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(Ge);let t={};for(let[r,a]of Object.entries(e))r==="__proto__"||r==="constructor"||r==="prototype"||na.test(r)||(t[r]=Ge(a));return t}function aa(){let e=it()||V();return{schema:"cyberwuxia/backup/v1",card:"cyberwuxia",exportedAt:new Date().toISOString(),stat_data:Ge(e)}}function xn(){return JSON.stringify(aa(),null,2)}function fn(e){let t;try{t=JSON.parse(String(e||""))}catch(o){return{ok:!1,error:"JSON 解析失败："+(o?.message||o)}}if(!t||typeof t!="object")return{ok:!1,error:"备份内容必须是 JSON 对象"};let r=t.stat_data&&typeof t.stat_data=="object"?t.stat_data:null;if(!r||!r.玩家&&!r.世界)return{ok:!1,error:"缺少有效的 stat_data.玩家 或 stat_data.世界 字段"};let a=Ge(r);return Pt(a)?{ok:!0,data:a}:{ok:!1,error:"当前环境不可写回楼层变量（请在真实酒馆对话内导入）"}}function n(e,t,r,a){let i=e.createElement(t);return r&&(i.className=r),a!=null&&(i.textContent=String(a)),i}function z(e,t,r,a,i=!1){let o=n(e,"div","cwx-band-hd"),l=n(e,"div","cwx-bh-l");return l.appendChild(n(e,"span","cwx-bh-idx",t)),l.appendChild(n(e,"span","cwx-bh-t",r)),o.appendChild(l),a&&o.appendChild(n(e,"span","cwx-bh-meta"+(i?" is-warn":""),a)),o}function ra(e){let t=String(e??"").trim();return!!(t&&t!=="无"&&t!=="null"&&t!=="undefined"&&!t.startsWith("空槽")&&t!=="未植入")}function ia(e,t){let r=String(t||"凡躯境").split("").slice(0,3),a="http://www.w3.org/2000/svg",i=l=>typeof e.createElementNS=="function"?e.createElementNS(a,l):e.createElement(l),o=i("svg");return o.setAttribute("viewBox","0 0 72 224"),o.setAttribute("class","cwx-poster-realm-svg"),o.setAttribute("aria-hidden","true"),r.forEach((l,d)=>{let w=i("text");w.setAttribute("x","36"),w.setAttribute("y",String(58+d*70)),w.setAttribute("text-anchor","middle"),w.setAttribute("font-family",'"Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif'),w.setAttribute("font-size","58"),w.setAttribute("font-weight","700"),w.setAttribute("fill","none"),w.setAttribute("stroke","#f3f4f1"),w.setAttribute("stroke-width","1.8"),w.textContent=l,o.appendChild(w)}),o}function un(e,t){let r=Math.max(1,Number(t)||1);return Math.max(0,Math.min(100,Math.round((Number(e)||0)*100/r)))}function bn(e,t,r){let a=r.玩家,i=a.档案,o=a.属性,l=a.状态,d=a.派生,w=at(d.战力值),m=qt(i.性别),k=n(e,"div","cwx-player-grid"),v=n(e,"aside","cwx-poster");v.appendChild(n(e,"div","cwx-poster-grid-bg"));let x=n(e,"img","cwx-poster-sil"+(m?" is-female":""));x.alt=m?"女侠客剪影":"男侠客剪影",x.setAttribute("data-asset",m?ce.silhouetteFemale:ce.silhouetteMale),We(x,m?ce.silhouetteFemale:ce.silhouetteMale),v.appendChild(x),v.appendChild(n(e,"div","cwx-poster-vig")),v.appendChild(n(e,"div","cwx-poster-slash")),v.appendChild(ia(e,w.name));let p=n(e,"div","cwx-poster-top");p.appendChild(n(e,"span","cwx-poster-kicker","CWX // PLAYER")),p.appendChild(n(e,"div","cwx-poster-name",i.姓名||"无名行客"));let y=n(e,"div","cwx-poster-badges");i.称号&&y.appendChild(n(e,"span","cwx-pbadge",i.称号)),y.appendChild(n(e,"span","cwx-pbadge is-ghost",i.所属势力||"散人")),y.appendChild(n(e,"span","cwx-pbadge is-ghost",m?"女":"男")),p.appendChild(y),i.出身&&p.appendChild(n(e,"div","cwx-poster-meta",i.出身)),v.appendChild(p);let h=n(e,"div","cwx-poster-bot"),u=n(e,"div","cwx-poster-pow");u.appendChild(n(e,"div","cwx-poster-pow-l","COMBAT POWER // 战力值")),u.appendChild(n(e,"div","cwx-poster-pow-v",String(d.战力值))),u.appendChild(n(e,"div","cwx-poster-pow-d",w.nextName?`距${w.nextName} +${w.diff}`:"已臻天极之巅")),h.appendChild(u);let s=n(e,"div","cwx-poster-ft"),C=n(e,"div");C.appendChild(n(e,"small","","信用点")),C.appendChild(n(e,"b","",Number(a.信用点||0).toLocaleString("en-US")));let _=n(e,"div");_.appendChild(n(e,"small","","江湖声望")),_.appendChild(n(e,"b","",(a.江湖声望>0?"+":"")+a.江湖声望)),s.appendChild(C),s.appendChild(_),h.appendChild(s),v.appendChild(h),k.appendChild(v);let g=n(e,"section","cwx-right-stack"),A=n(e,"div","cwx-band");A.appendChild(z(e,"01","五维基础","SCALE 0~9999"));let I=n(e,"div","cwx-stats-row");["力量","敏捷","内力","体质","精神"].forEach(M=>{let O=n(e,"div","cwx-stat-box");O.appendChild(n(e,"div","cwx-stat-l",M)),O.appendChild(n(e,"div","cwx-stat-v",String(o[M]??0))),I.appendChild(O)}),A.appendChild(I),g.appendChild(A);let N=Number(l.义体负荷||0),b=n(e,"div","cwx-band");b.appendChild(z(e,"02","气血与义体红线",N>=80?`负荷 ${N}% · 红区反噬`:N>=50?`负荷 ${N}% · 过热警戒`:`负荷 ${N}% · 运转平稳`,N>=50));let E=n(e,"div","cwx-gauges"),R=(M,O,F,W)=>{let U=n(e,"div","cwx-g-row");U.appendChild(n(e,"span","cwx-g-l",M));let $=n(e,"div","cwx-g-track"),S=n(e,"div","cwx-g-fill "+W);S.style&&(S.style.width=un(O,F)+"%"),$.appendChild(S),U.appendChild($);let G=n(e,"span","cwx-g-val");G.appendChild(n(e,"b","",String(O))),G.appendChild(e.createTextNode("/"+String(F))),U.appendChild(G),E.appendChild(U)};if(R("生命",l.生命,d.最大生命,"is-hp"),R("内力",l.内力,d.最大内力,"is-mp"),R("精神",l.精神,d.最大精神,"is-sp"),R("体力",l.体力,d.最大体力,"is-stm"),R("义体负荷",N,100,"is-load"+(N>=50?" is-high":"")),b.appendChild(E),Array.isArray(l.异常状态)&&l.异常状态.length){let M=n(e,"div","cwx-debuffs");l.异常状态.forEach(O=>M.appendChild(n(e,"span","cwx-debuff",O))),b.appendChild(M)}g.appendChild(b);let q=n(e,"div","cwx-band");q.appendChild(z(e,"03","四槽植入义体","NEURAL / TORSO / LIMBS / OPTICS"));let H=n(e,"div","cwx-cyber-grid");[["神经","NEURAL"],["躯干","TORSO"],["四肢","LIMBS"],["感官","OPTICS"]].forEach(([M,O])=>{let F=ra(a.义体[M]),W=n(e,"div","cwx-cyber-slot"+(F?" is-used":""));W.appendChild(n(e,"small","",`${M} // ${O}`)),W.appendChild(n(e,"b","",F?a.义体[M]:"空槽（0负荷）")),H.appendChild(W)}),q.appendChild(H),g.appendChild(q);let T=n(e,"div","cwx-band");T.appendChild(z(e,"04","外置装备速览","零义体负荷"));let P=n(e,"div","cwx-eq-grid");["武器","防具","饰品"].forEach(M=>{let O=n(e,"div","cwx-eq-tile");O.appendChild(n(e,"small","",M)),O.appendChild(n(e,"b","",a.装备[M]||"未佩戴")),P.appendChild(O)}),T.appendChild(P),g.appendChild(T),k.appendChild(g),t.appendChild(k)}function wn(e,t,r,a,i){let o=r.玩家,l=n(e,"div","cwx-band");l.appendChild(z(e,"01","外置装备","穿脱不产生义体负荷"));let d=n(e,"div","cwx-eq-grid");["武器","防具","饰品"].forEach(u=>{let s=n(e,"div","cwx-cyber-slot"+(o.装备[u]?" is-used":""));s.appendChild(n(e,"small","",u)),s.appendChild(n(e,"b","",o.装备[u]||"未佩戴")),d.appendChild(s)}),l.appendChild(d),t.appendChild(l);let w=Object.entries(o.功法||{}),m=n(e,"div","cwx-band");if(m.appendChild(z(e,"02","功法卷宗",`${w.length} 门`)),!w.length)m.appendChild(n(e,"div","cwx-card cwx-muted","暂未修习功法。"));else{let u=n(e,"div","cwx-skill-grid");w.forEach(([,s])=>{let C=n(e,"div","cwx-cyber-slot is-used");C.appendChild(n(e,"small","",`${s.流派||"武道"} · ${s.阶位||"初阶"} · 熟练 ${s.熟练度??0}%`)),C.appendChild(n(e,"b","",s.名称||"未命名功法")),s.简介&&C.appendChild(n(e,"div","cwx-muted",s.简介));let _=n(e,"div","cwx-prog"),g=n(e,"i");g.style&&(g.style.width=un(s.熟练度??0,100)+"%"),_.appendChild(g),C.appendChild(_),u.appendChild(C)}),m.appendChild(u)}t.appendChild(m);let k=Object.entries(o.背包||{}),v=n(e,"div","cwx-band"),x=z(e,"03","随身行囊",`${k.length} 类`),p=n(e,"input","cwx-search");p.type="text",p.placeholder="筛选物品名或类型…",p.value=a.bagQuery||"",p.addEventListener("input",()=>{a.bagQuery=p.value,i()}),x.appendChild(p),v.appendChild(x);let y=String(a.bagQuery||"").trim(),h=k.filter(([u,s])=>!y||u.includes(y)||String(s?.类型||"").includes(y));if(!h.length)v.appendChild(n(e,"div","cwx-card cwx-muted",y?"没有匹配的物品。":"行囊空空如也。"));else{let u=n(e,"div","cwx-bag-list");h.forEach(([s,C])=>{let _=n(e,"div","cwx-bag-item"),g=n(e,"div");g.appendChild(n(e,"b","",s)),g.appendChild(n(e,"div","cwx-muted",`${C?.类型||"杂物"}${C?.描述?" · "+C.描述:""}`)),_.appendChild(g),_.appendChild(n(e,"span","cwx-bag-qty","×"+(C?.数量??1))),u.appendChild(_)}),v.appendChild(u)}t.appendChild(v)}function gn(e,t,r,a,i){let o=Tt(r.据点),l=n(e,"div","cwx-band");l.appendChild(z(e,"01","名下据点",`${o.active}/${o.total} 正常 · +${o.dailyIncome}/日`));let d=n(e,"div","cwx-base-bar"),w=n(e,"div","cwx-base-metrics"),m=n(e,"span");m.appendChild(n(e,"b","",String(o.total))),m.appendChild(e.createTextNode(" 处据点"));let k=n(e,"span","is-inc");k.appendChild(n(e,"b","",`+${o.dailyIncome}`)),k.appendChild(e.createTextNode("/日"));let v=n(e,"span","cwx-help-tip","?");v.title="每日收入汇总：仅统计「正常」且含「收入」功能的据点（简陋 +20 / 普通 +50 / 精良 +100 / 豪华 +200）。",k.appendChild(v);let x=n(e,"span");x.appendChild(n(e,"b","",`${o.active}/${o.total}`)),x.appendChild(e.createTextNode(" 正常运转")),w.appendChild(m),w.appendChild(k),w.appendChild(x),d.appendChild(w);let p=n(e,"div");p.style&&(p.style.display="flex",p.style.gap="5px",p.style.flexWrap="wrap"),["全部",...Bt].forEach(u=>{let s=n(e,"button","cwx-chip"+((a.baseFilter||"全部")===u?" is-on":""),u);s.type="button",s.addEventListener("click",()=>{B("tap"),a.baseFilter=u,i()}),p.appendChild(s)}),d.appendChild(p),l.appendChild(d);let y=Object.entries(r.据点||{}).filter(([,u])=>{let s=a.baseFilter||"全部";return s==="全部"||u?.类型===s});if(!y.length){l.appendChild(n(e,"div","cwx-card cwx-muted","当前名下暂无符合筛选条件的据点。")),t.appendChild(l);return}let h=n(e,"div","cwx-base-grid");y.forEach(([u,s])=>{let C=n(e,"div","cwx-base-card"),_=n(e,"div","cwx-base-art");_.appendChild(n(e,"span","cwx-base-art-tag",`${s.类型||"据点"} // ${s.规模||"普通"}`));let g=(s.状态||"正常")==="正常";_.appendChild(n(e,"span","cwx-base-art-st"+(g?"":" is-fix"),s.状态||"正常")),_.appendChild(n(e,"span","cwx-base-art-ph","图槽预留 · 建筑影像")),C.appendChild(_);let A=n(e,"div","cwx-base-body"),I=n(e,"div","cwx-base-head");I.appendChild(n(e,"b","",s.名称||u));let N=Dt(s);I.appendChild(n(e,"span","cwx-base-inc",N>0?`+${N}/日`:"无日收")),A.appendChild(I),A.appendChild(n(e,"div","cwx-muted",`${s.城市||"未知城市"} · ${s.规模||"普通"}规模`)),s.简介&&A.appendChild(n(e,"div","",s.简介));let b=n(e,"div","cwx-base-funcs"),E=Array.isArray(s.功能)?s.功能:[];It.forEach(R=>{let q=E.includes(R);b.appendChild(n(e,"span",q?"is-on":"",`${q?"◆":"◇"} ${R}`))}),A.appendChild(b),C.appendChild(A),h.appendChild(C)}),l.appendChild(h),t.appendChild(l)}function hn(e,t,r,a,i){let o=r.世界.所在城市||"霓渊市",l=a.selectedCity||o,d=Ne.find(b=>b.id===l)||Ne[0],w=[100,150,220],m=w.includes(a.mapZoom)?a.mapZoom:100,k=n(e,"div","cwx-band");k.appendChild(z(e,"01","十城舆图",`当前所在 · ${o}`));let v=n(e,"div","cwx-map-grid"),x=n(e,"div","cwx-map-wrap"),p=n(e,"div","cwx-map-toolbar");p.appendChild(n(e,"span","cwx-map-title","MAP // 比例缩放"));let y=n(e,"div");y.style&&(y.style.display="flex",y.style.gap="4px",y.style.flexWrap="wrap"),w.forEach(b=>{let E=n(e,"button","cwx-tbtn",b===100?"全图":`${b}%`);E.type="button",b===m&&E.style&&(E.style.borderColor="#d4ff00",E.style.color="#d4ff00"),E.addEventListener("click",()=>{B("tap"),a.mapZoom=b,i()}),y.appendChild(E)});let h=n(e,"button","cwx-tbtn","复位");h.type="button",h.addEventListener("click",()=>{B("tap"),a.mapZoom=100,a.selectedCity=o,i()}),y.appendChild(h),p.appendChild(y),x.appendChild(p);let u=n(e,"div","cwx-map-scroll"),s=n(e,"div","cwx-map-canvas");s.setAttribute("data-zoom",String(m)),s.style&&(s.style.width=m+"%");let C=n(e,"img");C.alt="赛博武侠十城舆图",C.setAttribute("data-asset",ce.map),We(C,ce.map),s.appendChild(C),Ne.forEach(b=>{let E=n(e,"button","cwx-city-dot"+(b.id===o?" is-cur":"")+(b.id===d.id?" is-sel":""));E.type="button",E.setAttribute("data-city",b.id),E.style&&(E.style.left=b.x+"%",E.style.top=b.y+"%"),E.appendChild(n(e,"i","cwx-dot")),E.appendChild(n(e,"span","",b.id)),E.addEventListener("click",()=>{B("tap"),a.selectedCity=b.id,i()}),s.appendChild(E)}),u.appendChild(s),x.appendChild(u);let _=n(e,"div","cwx-city-pills");Ne.forEach(b=>{let E=n(e,"button","cwx-city-pill"+(b.id===o?" is-cur":"")+(b.id===d.id?" is-sel":""),b.id===o?`● ${b.id}`:b.id);E.type="button",E.setAttribute("data-city-pill",b.id),E.addEventListener("click",()=>{B("tap"),a.selectedCity=b.id,i()}),_.appendChild(E)}),x.appendChild(_),v.appendChild(x);let g=n(e,"div","cwx-city-panel");g.appendChild(n(e,"div","cwx-muted",`${d.tag} // ${d.id===o?"当前所在":d.slogan}`)),g.appendChild(n(e,"h3","",d.id)),g.appendChild(n(e,"div","",d.desc)),g.appendChild(n(e,"div","cwx-muted","驻城势力："+d.factions.join(" / ")));let A=Object.entries(r.人物||{}).filter(([,b])=>b&&b.所在城市===d.id).map(([b])=>b);g.appendChild(n(e,"div","cwx-muted","已知在城人物："+(A.length?A.join("、"):"暂无记录")));let I=Object.entries(r.据点||{}).filter(([,b])=>b&&b.城市===d.id).map(([b,E])=>E.名称||b);I.length&&g.appendChild(n(e,"div","cwx-muted","名下据点："+I.join("、")));let N=n(e,"button","cwx-btn"+(d.id===o?"":" is-lime"),d.id===o?"已身处此城":`前往${d.id}`);N.type="button",N.disabled=d.id===o,N.addEventListener("click",()=>{B("tap");let b=Ae(`我动身前往${d.id}。`);N.textContent=b?`已填入：前往${d.id}`:"当前环境无输入框"}),g.appendChild(N),v.appendChild(g),k.appendChild(v),t.appendChild(k)}function mn(e,t,r,a,i){let o=new Set(r.在场||[]),l=Object.entries(r.人物||{}).sort(([k,v],[x,p])=>{let y=o.has(k)?0:1,h=o.has(x)?0:1;if(y!==h)return y-h;let u=v?.置顶?0:1,s=p?.置顶?0:1;return u!==s?u-s:(Number(p?.好感度)||0)-(Number(v?.好感度)||0)}),d=n(e,"div","cwx-band");if(d.appendChild(z(e,"01","人物档案",`在场 → 置顶 → 好感 · 共 ${l.length} 人`)),!l.length)d.appendChild(n(e,"div","cwx-card cwx-muted","暂未结识任何人物。"));else{let k=n(e,"div","cwx-npc-grid");l.forEach(([v,x])=>{let p=o.has(v),y=n(e,"div","cwx-npc-card"+(p?" is-here":"")),h=n(e,"div","cwx-npc-top"),u=n(e,"div","cwx-npc-ava");u.appendChild(n(e,"span","",v.slice(0,1)));let s=zt[v];if(s){let b=n(e,"img");b.alt=v,b.loading="lazy",We(b,`portraits/${s}.webp`,{onFail:()=>{b.parentNode&&b.parentNode.removeChild(b)}}),u.appendChild(b)}h.appendChild(u);let C=n(e,"div","cwx-npc-head"),_=n(e,"div","cwx-npc-title"),g=n(e,"b","",v+(p?" · 在场":"")),A=n(e,"button","cwx-pin-btn"+(x?.置顶?" is-on":""),x?.置顶?"已置顶":"置顶");A.type="button",A.setAttribute("data-pin",v),A.addEventListener("click",()=>{B("tap"),Rt(v)||(x.置顶=!x.置顶),i()}),_.appendChild(g),_.appendChild(A),C.appendChild(_),C.appendChild(n(e,"div","cwx-muted",`${x?.阵营||"散人"} · ${x?.境界||"凡躯境"} · ${x?.所在城市||"未知"}`)),C.appendChild(n(e,"div","cwx-muted",`关系：${x?.关系||"陌生"}${x?.近期记忆?" · "+x.近期记忆:""}`)),h.appendChild(C),y.appendChild(h);let I=n(e,"details","cwx-priv");I.appendChild(n(e,"summary","","私密与好感档案（默认折叠）"));let N=n(e,"div","cwx-priv-body");N.appendChild(n(e,"span","",`好感度：${x?.好感度??0}`)),N.appendChild(n(e,"span","",`性欲值：${x?.性欲值??0}`)),N.appendChild(n(e,"span","",`状态：${x?.性器官状态||"常规"}`)),I.appendChild(N),y.appendChild(I),k.appendChild(y)}),d.appendChild(k)}t.appendChild(d);let w=Object.entries(r.势力关系||{}),m=n(e,"div","cwx-band");if(m.appendChild(z(e,"02","势力关系",`${w.length} 个势力`)),!w.length)m.appendChild(n(e,"div","cwx-card cwx-muted","暂无已建立关系的势力。"));else{let k=n(e,"div","cwx-fac-table");w.forEach(([v,x])=>{let p=Math.max(-100,Math.min(100,Number(x?.声望)||0)),y=n(e,"div","cwx-fac-row"+(p<0?" is-bad":"")),h=n(e,"div","cwx-fac-bar"+(p<0?" is-bad":""));h.style&&(h.style.width=Math.max(4,Math.abs(p))+"%"),y.appendChild(h);let u=n(e,"div");u.appendChild(n(e,"b","",v)),x?.职务&&u.appendChild(n(e,"span","cwx-muted"," · "+x.职务)),y.appendChild(u),y.appendChild(n(e,"span","",`${x?.立场||"中立"} · ${(p>0?"+":"")+p}`)),k.appendChild(y)}),m.appendChild(k)}t.appendChild(m)}function vn(e,t,r,a,i){let o=r.世界演进,l=n(e,"div","cwx-band");l.appendChild(z(e,"01","主线暗流",`STAGE 0${o.暗流阶段}`));let d=n(e,"div","cwx-track");$t.forEach(h=>{let u="cwx-track-step"+(h.idx<o.暗流阶段?" is-done":h.idx===o.暗流阶段?" is-cur":""),s=n(e,"div",u);s.appendChild(n(e,"div","cwx-diamond")),s.appendChild(n(e,"b","",h.label)),d.appendChild(s)}),l.appendChild(d),t.appendChild(l);let w=n(e,"div","cwx-band");w.appendChild(z(e,"02","五大动态事件","WORLD PULSE"));let m=n(e,"div","cwx-ev-grid");jt.forEach(h=>{let u=o.动态事件[h]||"潜伏",s=u==="爆发"?"is-hot":u==="发酵"?"is-mid":u==="已干预"||u==="已落幕"?"is-ok":"",C=n(e,"div","cwx-ev-box");C.appendChild(n(e,"b","",h)),C.appendChild(n(e,"span","cwx-ev-state "+s,u)),m.appendChild(C)}),w.appendChild(m),t.appendChild(w);let k=n(e,"div","cwx-band"),v=z(e,"03","任务卷宗"),x=n(e,"div");x.style&&(x.style.display="flex",x.style.gap="4px",x.style.flexWrap="wrap"),["全部","主线","支线","委托","悬赏"].forEach(h=>{let u=n(e,"button","cwx-chip"+((a.questFilter||"全部")===h?" is-on":""),h);u.type="button",u.addEventListener("click",()=>{B("tap"),a.questFilter=h,i()}),x.appendChild(u)}),v.appendChild(x),k.appendChild(v);let p=Object.entries(r.任务||{}).filter(([,h])=>(a.questFilter||"全部")==="全部"||h?.类型===a.questFilter);if(!p.length)k.appendChild(n(e,"div","cwx-card cwx-muted","当前暂无符合筛选的任务。"));else{let h=n(e,"div","cwx-quest-list");p.forEach(([u,s])=>{let C=s?.类型==="主线",_=n(e,"div","cwx-quest-item"+(C?" is-main":"")),g=n(e,"div");g.appendChild(n(e,"span","cwx-q-tag"+(C?" is-main":""),s?.类型||"支线")),g.appendChild(n(e,"b","",s?.名称||u)),_.appendChild(g),_.appendChild(n(e,"div","cwx-muted",`状态：${s?.状态||"进行中"}${s?.来源?" · 来源："+s.来源:""}${s?.报酬?" · 报酬："+s.报酬:""}`)),s?.进度&&_.appendChild(n(e,"div","",s.进度)),h.appendChild(_)}),k.appendChild(h)}t.appendChild(k);let y=Object.entries(o.节点||{});if(y.length){let h=n(e,"div","cwx-band");h.appendChild(z(e,"04","已触发世界演进节点",`${y.length} 项`));let u=n(e,"div","cwx-card");y.forEach(([s,C])=>u.appendChild(n(e,"div","cwx-muted",`· ${s}：${C}`))),h.appendChild(u),t.appendChild(h)}}function yn(e,t,r,a,i,o){let l=n(e,"div","cwx-band");l.appendChild(z(e,"01","核心开关","RUNTIME OPTIONS"));let d=n(e,"div","cwx-set-grid"),w=n(e,"div","cwx-set-row"),m=n(e,"div");m.appendChild(n(e,"b","","单值破绽 / 义体过载暗骰"));let k=ft();m.appendChild(n(e,"div","cwx-muted",k?`已锁定本轮 D100=${k.roll}（${be(k.roll,r.玩家.状态.义体负荷)}）· 防 Swipe 重洗`:"默认开启 · 仅交战或义体负荷 ≥50 时注入，日常零消耗"));let v=n(e,"button","cwx-switch",Me()?"已开启":"已关闭");v.type="button",v.setAttribute("aria-pressed",String(Me())),v.addEventListener("click",()=>{let S=sn(!Me());B("toggle"),v.setAttribute("aria-pressed",String(S)),v.textContent=S?"已开启":"已关闭"}),w.appendChild(m),w.appendChild(v),d.appendChild(w);let x=n(e,"div","cwx-set-row"),p=n(e,"div");p.appendChild(n(e,"b","","轻交互音效")),p.appendChild(n(e,"div","cwx-muted","纯 WebAudio 合成短音，无外部音频文件"));let y=n(e,"button","cwx-switch",Oe()?"已开启":"已关闭");y.type="button",y.setAttribute("aria-pressed",String(Oe())),y.addEventListener("click",()=>{let S=dn(!Oe());y.setAttribute("aria-pressed",String(S)),y.textContent=S?"已开启":"已关闭"}),x.appendChild(p),x.appendChild(y),d.appendChild(x);let h=n(e,"div","cwx-set-row"),u=n(e,"div");u.appendChild(n(e,"b","","远端自动更新")),u.appendChild(n(e,"div","cwx-muted","关闭时严格锁定验签版本，避免静默漂移"));let s=n(e,"button","cwx-switch",He()?"已开启":"已锁版");s.type="button",s.setAttribute("aria-pressed",String(He())),s.addEventListener("click",()=>{let S=Kt(!He());B("toggle"),s.setAttribute("aria-pressed",String(S)),s.textContent=S?"已开启":"已锁版"}),h.appendChild(u),h.appendChild(s),d.appendChild(h);let C=n(e,"div","cwx-set-row"),_=n(e,"div");_.appendChild(n(e,"b","","优先本地素材包")),_.appendChild(n(e,"div","cwx-muted","优先读取 /user/files/cyberwuxia/ 离线图片"));let g=n(e,"button","cwx-switch",Le()?"已开启":"未启用");g.type="button",g.setAttribute("aria-pressed",String(Le())),g.addEventListener("click",()=>{let S=Gt(!Le());B("toggle"),g.setAttribute("aria-pressed",String(S)),g.textContent=S?"已开启":"未启用"}),C.appendChild(_),C.appendChild(g),d.appendChild(C),l.appendChild(d),t.appendChild(l);let A=n(e,"div","cwx-band");A.appendChild(z(e,"02","离线缓存与资产校验","IDB CACHE"));let I=n(e,"div","cwx-card");I.appendChild(n(e,"div","cwx-muted",a.cacheMsg||"点击下方按钮查看当前缓存占用或检查远端素材清单。"));let N=n(e,"div");N.style&&(N.style.display="flex",N.style.gap="8px",N.style.flexWrap="wrap",N.style.marginTop="8px");let b=n(e,"button","cwx-btn","检查远端清单");b.type="button",b.addEventListener("click",async()=>{b.disabled=!0;let S=await en();a.cacheMsg=S.ok?`远端资产清单正常：v${S.version}，共 ${S.count} 个文件（${(S.totalBytes/1024).toFixed(1)} KB）。`:"未能访问远端资产清单，离线缓存或本地包仍可继续使用。",i()});let E=n(e,"button","cwx-btn","统计缓存");E.type="button",E.addEventListener("click",async()=>{let S=await Zt();a.cacheMsg=`当前已缓存 ${S.count} 张图片，约 ${(S.bytes/1024).toFixed(1)} KB。`,i()});let R=n(e,"button","cwx-btn","清空图片缓存");R.type="button",R.addEventListener("click",async()=>{await Qt(),a.cacheMsg="已清空 IndexedDB 图片缓存。",i()}),N.appendChild(b),N.appendChild(E),N.appendChild(R),I.appendChild(N),A.appendChild(I),t.appendChild(A);let q=n(e,"div","cwx-band");q.appendChild(z(e,"03","脱敏 JSON 备份","仅含 stat_data"));let H=n(e,"div","cwx-card"),T=n(e,"textarea","cwx-backup-ta");T.placeholder="点击导出生成脱敏存档 JSON，或粘贴备份 JSON 后点导入…",T.value=a.backupText||"",T.addEventListener("input",()=>{a.backupText=T.value});let P=n(e,"div");P.style&&(P.style.display="flex",P.style.gap="8px",P.style.marginTop="8px",P.style.flexWrap="wrap");let M=n(e,"button","cwx-btn is-lime","导出当前存档");M.type="button",M.addEventListener("click",()=>{a.backupText=xn(),a.backupMsg="已生成脱敏 JSON 备份，可复制保存。",i()});let O=n(e,"button","cwx-btn","导入并覆写当前楼层");O.type="button",O.addEventListener("click",()=>{let S=fn(a.backupText||T.value);a.backupMsg=S.ok?"备份已校验并写入当前楼层。":"导入失败："+S.error,S.ok&&o&&typeof o.refresh=="function"?o.refresh():i()}),P.appendChild(M),P.appendChild(O),H.appendChild(T),H.appendChild(P),a.backupMsg&&H.appendChild(n(e,"div","cwx-muted",a.backupMsg)),q.appendChild(H),t.appendChild(q);let F=n(e,"div","cwx-band");F.appendChild(z(e,"04","沉浸模式","COMING SOON"));let W=n(e,"div","cwx-set-row"),U=n(e,"div");U.appendChild(n(e,"b","","全屏沉浸视角")),U.appendChild(n(e,"div","cwx-muted","预留接口 · 待独立视觉定稿后接入"));let $=n(e,"button","cwx-btn","即将推出");$.type="button",$.disabled=!0,W.appendChild(U),W.appendChild($),F.appendChild(W),t.appendChild(F)}var bt="cwx-root",Cn="cwx-combat-dock",kn="cwx:theme",En="cwx:orb-pos",Sn="cwx:panel-pos",Ke=[{id:"player",num:"01",name:"玩家",fn:bn},{id:"bag",num:"02",name:"武囊",fn:wn},{id:"base",num:"03",name:"据点",fn:gn},{id:"map",num:"04",name:"舆图",fn:hn},{id:"npc",num:"05",name:"人物",fn:mn},{id:"quest",num:"06",name:"任务",fn:vn},{id:"setting",num:"07",name:"设置",fn:yn}];function _n(e,t,r){try{let a=(e.localStorage||localStorage).getItem(t);return a?JSON.parse(a):r}catch{return r}}function Nn(e,t,r){try{(e.localStorage||localStorage).setItem(t,JSON.stringify(r))}catch{}}function An(e){try{return Number(e.innerWidth||1280)<=640}catch{return!1}}function $e(e,t,r,a,i){let o=Math.max(320,Number(i.innerWidth||1280)),l=Math.max(320,Number(i.innerHeight||800));return{x:Math.max(4,Math.min(Math.max(4,o-r-4),Math.round(e))),y:Math.max(4,Math.min(Math.max(4,l-a-4),Math.round(t)))}}function Ln(){let e=j(),t=nt();if(!t||!t.body)return null;if(e.__CWX_SHELL__&&t.getElementById(bt))return e.__CWX_SHELL__;Ht(t),pn(),[bt,Cn].forEach(c=>{let f=t.getElementById(c);f&&f.parentNode&&f.parentNode.removeChild(f)});let r="ink";try{let c=(e.localStorage||localStorage).getItem(kn);(c==="paper"||c==="ink")&&(r=c)}catch{}let a=!1,i="player",o=xe(e),l=!1,d=!1,w=null,m=0,k=!0,v={bagQuery:"",baseFilter:"全部",questFilter:"全部",mapZoom:100,selectedCity:"",cacheMsg:"",backupText:"",backupMsg:""},x=t.createElement("div");x.id=bt,x.setAttribute("data-theme",r),x.setAttribute("data-combat","0");let p=t.createElement("button");p.id="cwx-orb",p.type="button",p.setAttribute("aria-label","打开赛博武侠面板");let y=t.createElement("span");y.className="cwx-orb-zh",y.textContent="侠";let h=t.createElement("span");h.className="cwx-orb-en",h.textContent="CWX",p.appendChild(y),p.appendChild(h);let u=Number(e.innerWidth||1280),s=Number(e.innerHeight||800),C=_n(e,En,null),_=$e(C?C.x:u-72,C?C.y:Math.round(s*.42),54,54,e);p.style&&(p.style.left=_.x+"px",p.style.top=_.y+"px");let g=t.createElement("div");g.id="cwx-panel",g.setAttribute("role","dialog"),g.setAttribute("aria-label","赛博武侠卷宗面板");let A=_n(e,Sn,null),I=Math.min(940,Math.round(u*.94)),N=Math.min(680,Math.round(s*.88)),b=$e(A?A.x:Math.round((u-I)/2),A?A.y:Math.round((s-N)/2),I,N,e);g.style&&(g.style.left=b.x+"px",g.style.top=b.y+"px");let E=t.createElement("div");E.className="cwx-top";let R=t.createElement("div");R.className="cwx-clock";let q=t.createElement("div");q.className="cwx-top-meta";let H=t.createElement("div");H.className="cwx-loc";let T=t.createElement("div");T.className="cwx-env",q.appendChild(H),q.appendChild(T);let P=t.createElement("div");P.className="cwx-top-actions";let M=t.createElement("button");M.type="button",M.className="cwx-tbtn",M.textContent=r==="ink"?"素纸":"暗墨";let O=t.createElement("button");O.type="button",O.className="cwx-tbtn",O.setAttribute("aria-label","收起面板"),O.textContent="×",P.appendChild(M),P.appendChild(O),E.appendChild(R),E.appendChild(q),E.appendChild(P);let F=t.createElement("div");F.className="cwx-nav",F.setAttribute("role","tablist");let W=[];Ke.forEach(c=>{let f=t.createElement("button");f.type="button",f.className="cwx-tab"+(c.id===i?" is-on":""),f.setAttribute("role","tab"),f.setAttribute("data-tab",c.id),f.setAttribute("aria-selected",String(c.id===i));let L=t.createElement("span");L.className="cwx-tn",L.textContent=c.num,f.appendChild(L),f.appendChild(t.createTextNode(c.name)),f.addEventListener("click",()=>{B("tap"),i=c.id,vt(),Y()}),W.push(f),F.appendChild(f)});let U=t.createElement("div");U.className="cwx-body",g.appendChild(E),g.appendChild(F),g.appendChild(U),x.appendChild(p),x.appendChild(g),t.body.appendChild(x);let $=t.createElement("div");$.id=Cn,$.setAttribute("data-combat","0"),$.setAttribute("aria-label","战斗战术快捷条");let S=t.createElement("div");S.className="cwx-dock-die",S.setAttribute("role","dialog"),S.setAttribute("aria-label","破绽与过载赌命骰");let G=t.createElement("div");G.className="cwx-dc-hd";let wt=t.createElement("b");wt.textContent="// OVERLOAD D100 · 过载红线";let ge=t.createElement("button");ge.type="button",ge.className="cwx-dc-btn",ge.textContent="关闭",G.appendChild(wt),G.appendChild(ge);let je=t.createElement("div");je.className="cwx-dc-bar-wrap";let he=t.createElement("div");he.className="cwx-dc-bar";let Be=t.createElement("div");Be.className="cwx-dc-zone-bad";let gt=t.createElement("div");gt.className="cwx-dc-zone-ok";let te=t.createElement("div");te.className="cwx-dc-needle",he.appendChild(Be),he.appendChild(gt),he.appendChild(te);let Ie=t.createElement("div");Ie.className="cwx-dc-legend";let ne=t.createElement("span"),ae=t.createElement("span");Ie.appendChild(ne),Ie.appendChild(ae),je.appendChild(he),je.appendChild(Ie);let re=t.createElement("div");re.className="cwx-dc-res";let ze=t.createElement("strong");ze.textContent="--";let Te=t.createElement("span");Te.textContent="点击「立即掷骰」锁定本轮 D100，同楼层 Swipe 不重洗。",re.appendChild(ze),re.appendChild(Te);let De=t.createElement("div");De.className="cwx-dc-acts";let me=t.createElement("button");me.type="button",me.className="cwx-dc-btn",me.textContent="立即掷骰";let K=t.createElement("button");K.type="button",K.className="cwx-dc-btn is-on",K.textContent="写入输入框",K.disabled=!0,De.appendChild(me),De.appendChild(K),S.appendChild(G),S.appendChild(je),S.appendChild(re),S.appendChild(De);let ve=t.createElement("div");ve.className="cwx-dock-hd";let ht=t.createElement("strong"),ye=t.createElement("span");ye.className="cwx-dock-hint";let ie=t.createElement("button");ie.type="button",ie.className="cwx-dock-fold",ie.textContent="收起",ve.appendChild(ht),ve.appendChild(ye),ve.appendChild(ie);let Ce=t.createElement("div");Ce.className="cwx-dock-acts",$.appendChild(S),$.appendChild(ve),$.appendChild(Ce);function Mn(){let c=t.querySelector&&(t.querySelector("#send_form")||t.querySelector("#send_textarea"))||null;c&&c.parentNode&&typeof c.parentNode.insertBefore=="function"?c.parentNode.insertBefore($,c):t.body.appendChild($)}Mn();function pe(){d=!1,S.classList.remove("is-open"),$.classList.remove("is-die-open")}function Ye(c){m=Math.max(0,Math.min(100,Number(c?.玩家?.状态?.义体负荷||0)));let f=ot(c);if(Be.style&&(Be.style.width=m+"%"),m>0?(ne.textContent=`1~${m} 过载红区`,ne.style&&(ne.style.color="#ff5c66"),ae.textContent=m>=100?"必触发过载红线":`${m+1}~100 安全 / 破绽大优`,ae.style&&(ae.style.color="#d4ff00")):(ne.textContent=f?"当前负荷 0 · 稳态区间":"纯武零负荷 · 免疫义体过载与 EMP",ne.style&&(ne.style.color="#00e0cf"),ae.textContent="1~100 仅判招式破绽",ae.style&&(ae.style.color="#d4ff00")),w!==null){ze.textContent=String(w),te.style&&(te.style.display="block",te.style.left=w+"%");let L=m>0&&w<=m;L?re.classList.add("is-bad"):re.classList.remove("is-bad"),Te.textContent=L?`触发过载红线（${w} ≤ ${m}）：义体过热/神经噪点爆发！`:`${be(w,m)}（${w}/100）`,K.disabled=!1}else ze.textContent="--",te.style&&(te.style.display="none"),re.classList.remove("is-bad"),Te.textContent="点击「立即掷骰」锁定本轮 D100，同楼层 Swipe 不重洗。",K.disabled=!0}function mt(c){let f=k&&!!(c&&c.战斗&&c.战斗.交战中);if(x.setAttribute("data-combat",f?"1":"0"),$.setAttribute("data-combat",f?"1":"0"),!f){pe();return}let L=String(c.战斗?.敌方简报||"").trim(),D=String(c.战斗?.环境修正||"").trim();ht.textContent="◆ 交战中"+(L?" · "+L:""),ye.textContent=D||"",ye.style&&(ye.style.display=D?"":"none"),Ce.innerHTML="",Vt(c).forEach(oe=>{let J=t.createElement("button");J.type="button",J.className="cwx-tac-btn",J.setAttribute("data-tac-id",oe.id),J.textContent=oe.label,J.addEventListener("click",()=>{B("tap"),Ae(oe.text)}),Ce.appendChild(J)});let Q=t.createElement("button");Q.type="button",Q.className="cwx-tac-btn is-die",Q.setAttribute("data-open-die","1"),Q.textContent="🎲 赌命骰",Q.addEventListener("click",()=>{B("tap"),d=!d,d?(Ye(V()),S.classList.add("is-open"),$.classList.add("is-die-open")):(S.classList.remove("is-open"),$.classList.remove("is-die-open"))}),Ce.appendChild(Q),Ye(c)}ie.addEventListener("click",()=>{B("tap"),l=!l,l?($.classList.add("is-collapsed"),ie.textContent="展开",pe()):($.classList.remove("is-collapsed"),ie.textContent="收起")}),ge.addEventListener("click",()=>pe()),me.addEventListener("click",()=>{B("tap");let c=ut(!1);w=Number(c.roll),Ye(V())}),K.addEventListener("click",()=>{if(w===null)return;B("tap");let c=m>0&&w<=m?`（破绽/过载骰 D100=${w}｜触及义体负荷红线 ${m}%）`:`（破绽/过载骰 D100=${w}｜${be(w,m)}）`;Ae(c),pe()});function vt(){W.forEach(c=>{let f=c.getAttribute("data-tab")===i;c.className="cwx-tab"+(f?" is-on":""),c.setAttribute("aria-selected",String(f))})}function le(c){let f=c.世界;R.textContent=`${String(f.日期||"2187-07-02").replace(/-/g,".")} ${f.时间||"09:00"}`,H.innerHTML="";let L=t.createElement("span");if(L.textContent=f.所在城市||"霓渊市",H.appendChild(L),f.当前区域){let J=t.createElement("span");J.className="cwx-loc-area",J.textContent=f.当前区域,H.appendChild(J)}T.innerHTML="";let D=t.createElement("span");D.textContent=`${f.时段||"上午"} · ${f.天气||"晴"}`,T.appendChild(D);let Z=t.createElement("span"),Q=f.治安态==="戒严"||f.治安态==="暴乱";Z.className="cwx-sec"+(Q?" is-alert":""),Z.textContent=f.治安态||"常规",T.appendChild(Z);let oe=t.createElement("span");oe.className="cwx-combat-pill",oe.textContent="◆ 交战中",T.appendChild(oe),mt(c)}function Y(){let c=V();le(c),U.innerHTML="",(Ke.find(L=>L.id===i)||Ke[0]).fn(t,U,c,v,Y,Pe)}function yt(c){r=c==="paper"?"paper":"ink",x.setAttribute("data-theme",r),M.textContent=r==="ink"?"素纸":"暗墨";try{(e.localStorage||localStorage).setItem(kn,r)}catch{}try{e.dispatchEvent(new(e.CustomEvent||CustomEvent)("mz-theme-change",{detail:{theme:r==="paper"?"light":"dark"}}))}catch{}}function Ct(){a=!0,g.classList.add("is-open"),B("open"),Y()}function ke(){a=!1,g.classList.remove("is-open"),B("close")}function kt(){a?ke():Ct()}M.addEventListener("click",c=>{c&&c.stopPropagation&&c.stopPropagation(),B("toggle"),yt(r==="ink"?"paper":"ink")}),O.addEventListener("click",c=>{c&&c.stopPropagation&&c.stopPropagation(),ke()});let Ee=!1,Ze=!1,Re=!1,Se={x:0,y:0,lx:0,ly:0},On=c=>{Ee=!0,Ze=!1,Re=!1;let f=typeof p.getBoundingClientRect=="function"?p.getBoundingClientRect():{left:_.x,top:_.y};if(Se={x:c.clientX||0,y:c.clientY||0,lx:f.left,ly:f.top},typeof p.setPointerCapture=="function"&&c.pointerId!=null)try{p.setPointerCapture(c.pointerId)}catch{}},$n=c=>{if(!Ee)return;let f=(c.clientX||0)-Se.x,L=(c.clientY||0)-Se.y;(Math.abs(f)>4||Math.abs(L)>4)&&(Ze=!0);let D=$e(Se.lx+f,Se.ly+L,54,54,e);p.style&&(p.style.left=D.x+"px",p.style.top=D.y+"px"),Nn(e,En,D)},jn=()=>{Ee&&(Ee=!1,Ze&&(Re=!0))},Bn=()=>{Ee=!1};p.addEventListener("pointerdown",On),p.addEventListener("pointermove",$n),p.addEventListener("pointerup",jn),p.addEventListener("pointercancel",Bn),p.addEventListener("click",()=>{if(Re){Re=!1;return}kt()});let Qe=!1,_e={x:0,y:0,lx:0,ly:0},In=c=>{if(An(e)||c&&c.target&&c.target.tagName==="BUTTON")return;Qe=!0;let f=typeof g.getBoundingClientRect=="function"?g.getBoundingClientRect():{left:b.x,top:b.y};_e={x:c.clientX||0,y:c.clientY||0,lx:f.left,ly:f.top}},Et=c=>{if(!Qe||An(e))return;let f=(c.clientX||0)-_e.x,L=(c.clientY||0)-_e.y,D=typeof g.getBoundingClientRect=="function"?g.getBoundingClientRect():{width:I,height:N},Z=$e(_e.lx+f,_e.ly+L,D.width||I,D.height||N,e);g.style&&(g.style.left=Z.x+"px",g.style.top=Z.y+"px"),Nn(e,Sn,Z)},St=()=>{Qe=!1};E.addEventListener("pointerdown",In),e.addEventListener("pointermove",Et),e.addEventListener("pointerup",St);let _t=c=>{c&&c.key==="Escape"&&(d?pe():a&&ke())};t.addEventListener("keydown",_t);let Nt=()=>{let c=typeof p.getBoundingClientRect=="function"?p.getBoundingClientRect():{left:_.x,top:_.y},f=$e(c.left,c.top,54,54,e);p.style&&(p.style.left=f.x+"px",p.style.top=f.y+"px")};e.addEventListener("resize",Nt);let et=[],de=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events;if(typeof eventOn=="function"&&de){let c=(f,L)=>{if(f)try{let D=eventOn(f,L);D&&typeof D.stop=="function"&&et.push(()=>D.stop())}catch{}};c(de.CHAT_CHANGED,()=>{let f=xe(e);if(f!==void 0)if(!o&&f&&(o=f),k=!o||f===o,w=null,x.style&&(x.style.display=k?"":"none"),!k)a&&ke(),$.setAttribute("data-combat","0"),pe();else{let L=V();le(L),a&&Y()}}),[de.MESSAGE_RECEIVED,de.MESSAGE_EDITED,de.MESSAGE_DELETED,de.GENERATION_ENDED].forEach(f=>{c(f,()=>{if(!k)return;let L=V();le(L),a&&Y()})})}let At=!1;function Lt(){if(!At){At=!0,et.forEach(c=>{try{c()}catch{}}),et.length=0;try{t.removeEventListener("keydown",_t)}catch{}try{e.removeEventListener("pointermove",Et)}catch{}try{e.removeEventListener("pointerup",St)}catch{}try{e.removeEventListener("resize",Nt)}catch{}ue(),tn(),Ut(t),$.parentNode&&$.parentNode.removeChild($),x.parentNode&&x.parentNode.removeChild(x);try{e.__CWX_SHELL__===Pe&&delete e.__CWX_SHELL__}catch{}}}let Mt=typeof window<"u"?window:e,Ot=()=>Lt();try{Mt.addEventListener("pagehide",Ot,{once:!0})}catch{}try{Mt.addEventListener("unload",Ot,{once:!0})}catch{}let Pe={开:Ct,关:ke,切换:kt,refresh:()=>{let c=V();le(c),a&&Y()},刷新:()=>{let c=V();le(c),a&&Y()},设主题:yt,切页签:c=>{Ke.some(f=>f.id===c)&&(i=c,vt(),Y())},同步战斗栏:()=>mt(V()),销毁:Lt};return e.__CWX_SHELL__=Pe,le(V()),Pe}Ln();export{zt as 人物头像拼音,Pt as 写入最新楼层存档,Rt as 切换人物置顶,jt as 动态事件顺序,Ne as 十城数据,Ae as 填入酒馆输入框,qe as 境界阶梯,nt as 宿主文档,j as 宿主窗,xn as 导出脱敏备份JSON,ot as 已装义体,ta as 执行本轮暗骰判定,Ln as 挂载,pn as 挂载暗骰,It as 据点功能列表,tt as 据点收入表,Bt as 据点类型列表,ee as 撤注入,qt as 是女性角色,$t as 暗流阶段表,Me as 暗骰已开,Vt as 构建战斗快捷指令,fn as 校验并导入备份JSON,ea as 生成注入文本,aa as 生成脱敏备份对象,ut as 获取或锁定本轮骰,be as 解释骰值,Dt as 计算单据点日收,at as 计算境界信息,Tt as 计算据点汇总,fa as 订阅暗骰,sn as 设暗骰开关,it as 读原生变量,xe as 读当前角色键,V as 读快照,Zn as 读暗骰配置,ft as 读锁定骰,ce as 资产文件,ue as 销毁暗骰,Qn as 需要注入,zn as 默认状态};
