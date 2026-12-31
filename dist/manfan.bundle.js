var is=Object.defineProperty;var me=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(n){throw i=[n],n}};var rs=(t,e)=>{for(var i in e)is(t,i,{get:e[i],enumerable:!0})};function Ke(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Ut(t,e){return Ke(t)?t:e}function ei(t,e=0){let i=Number(t);return Number.isFinite(i)?i:e}function nn(t,e=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):e}function ca(t){return Array.isArray(t)?t:[]}function ls(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&Ke(t.data.stat_data))return t.data.stat_data;if(t&&Ke(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(Ke(t)&&Ke(t.stat_data))return t.stat_data;if(Ke(t))return t}}catch{}return{}}function ua(){let t=ls(),e=Object.keys(t).length>0,i=Ut(t.世界,{}),n=Ut(t.玩家,{}),s=Ut(Ut(t.料理,{}).图鉴,{});return{就绪:e,世界:{时刻:{...da,...Ut(i.时刻,{})},位置:{...pa,...Ut(i.位置,{})},深度:i.深度===void 0?"无":i.深度,天气:nn(i.天气),营地:nn(i.营地),成长度:ei(i.成长度,1),迷宫之主:nn(i.迷宫之主,"无"),君主:nn(i.君主,"无"),节点:Ut(i.节点,{}),里程碑:Ut(i.里程碑,{}),账本:Ut(i.账本,{}),传闻:ca(i.传闻).filter(function(o){return typeof o=="string"&&o})},玩家:{身份:{...ss,...Ut(n.身份,{})},属性:{...os,...Ut(n.属性,{})},生命:{...as,...Ut(n.生命,{})},金钱:ei(n.金钱,0),欲念:nn(n.欲念),技能:ca(n.技能).filter(Ke),装备:{武器:null,防具:null,饰品:null,...Ut(n.装备,{})},背包:Ut(n.背包,{}),状态:{体虚:!1,异常:{},...Ut(n.状态,{})}},人物:Ut(t.人物,{}),在场:Ut(t.在场,{}),委托:Ut(t.委托,{}),料理:{图鉴:{原作:Ut(s.原作,{}),原创:Ut(s.原创,{})}},饱食度:ei(t.饱食度,0),士气:ei(t.士气,0),GM锐评:nn(t.GM锐评)}}function ni(t){let e=Ut(t,da);return!e.年&&!e.月&&!e.日?"时间未定":e.年+"年"+e.月+"月"+e.日+"日"+(e.时间?" "+e.时间:"")}function fa(t){let e=Ut(t,{}),i=e.深度,n=Ut(e.位置,pa);if(i!=="无"&&i!==void 0){let s=Sn[i]||"第"+i+"层";return(n.小地点||n.小区域||s)+"·"+s}return[n.大区域,n.小区域,n.小地点].filter(Boolean).join("·")||"位置未定"}var as,os,ss,da,pa,Sn,An=me(()=>{as={当前HP:0,最大HP:0,当前MP:0,最大MP:0},os={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},ss={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},da={年:0,月:0,日:0,时间:""},pa={大区域:"",小区域:"",小地点:""};Sn={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function se(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Xe(){try{return se().document}catch{return document}}function Kt(){return ua()}function It(t){try{let e=Xe();(!he||!he.isConnected)&&(he=e.createElement("div"),he.className="dmk-toast",he.setAttribute("role","status"),he.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",e.body.appendChild(he)),he.textContent=String(t),clearTimeout(ma),ma=setTimeout(function(){he&&he.parentNode&&he.parentNode.removeChild(he),he=null},2600)}catch{}}function an(t,e){let i=e||{},n=String(t||"").trim();if(!n)return!1;try{let s=se(),o=Xe(),d=!!(o.body&&typeof o.body.getAttribute=="function"&&o.body.getAttribute("data-dmk-mode")==="immersion")&&typeof o.querySelector=="function"?o.querySelector("#dmk-immersion .im-input"):null,a=d||(typeof o.querySelector=="function"?o.querySelector("#send_textarea"):null);if(!a)return ha(n,"没找到输入框，已复制文本");let v=String(a.value||"").replace(/\s+$/,"");if(a.value=v?v+`
`+n:n,d&&s&&s.__DMK_IMMERSION__&&typeof s.__DMK_IMMERSION__.切换页面=="function")try{s.__DMK_IMMERSION__.切换页面("剧情")}catch{}try{a.dispatchEvent(new(s.Event||Event)("input",{bubbles:!0}))}catch{}try{a.focus()}catch{}try{a.setSelectionRange(a.value.length,a.value.length)}catch{}return It(i.提示||"已填进输入框，检查后按发送"),!0}catch{return ha(n,"无法写入输入框，已复制文本")}}function ha(t,e){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),It(e),!0}catch{}return It("无法写入输入框，也无法复制；请手动输入"),!1}function Ui(t,e){let i=Date.now(),n=e===void 0?600:e;return Gi[t]&&i-Gi[t]<n?!1:(Gi[t]=i,!0)}function ga(){let t=new Set,e=[],i=function(n){n&&!t.has(n)&&(t.add(n),e.push(n))};return Object.keys(ri).forEach(function(n){i(ri[n])}),i("宝藏虫零食"),i("红龙餐"),e}function us(t){let e=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!e)return"";if(ii.has(e))return e;if(rn[e])return rn[e];let i=e.replace(ds,"").trim();if(i&&i!==e){if(e=i,ii.has(e))return e;if(rn[e])return rn[e]}let n=e.replace(ps,"").trim();return n&&ii.has(n)?n:n&&rn[n]?rn[n]:e}function ba(t,e){let i=us(t);return cs.has(i)?"宝藏虫零食":i==="红龙"?"红龙餐":ri[i+"|"+e]||null}function xa(t){let e=t||{},i=String(e.主材||"").trim(),n=String(e.做法||"").trim(),s=(e.辅材||[]).filter(Boolean),o=Object.keys(e.消耗||{}).map(function(a){return a+"×"+e.消耗[a]});if(!i||!n||!o.length)return"";let r=ba(i,n);return"〔料理｜"+(r||n+i)+"｜"+(r?"原作":"原创")+"｜主材 "+i+"｜做法 "+n+"｜辅材 "+(s.length?s.join("、"):"无")+"｜消耗 "+o.join("、")+"〕"}function va(t,e){let i=[],n=Object.create(null),s=e||[],o=s.includes("烤");return(t||[]).forEach(function(r){s.forEach(function(d){let a=ba(r,d);if(a&&!n[a]){n[a]=1;let v=o&&(a==="宝藏虫零食"||a==="红龙餐")?"烤":d;i.push({菜名:a,主材:r,做法:v})}})}),i}function ka(t){let e=String(t||"").trim();return e?"我前往"+e+"。":""}function ai(t){let e=[],i=0,n=function(){clearTimeout(i),i=setTimeout(function(){try{t()}catch{}},80)};try{let s=se();if(typeof eventOn=="function"&&s.tavern_events){let o=s.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(o[r]){let d=eventOn(o[r],n);e.push(function(){d&&typeof d.stop=="function"&&d.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(o){if(Mvu.events[o]){let r=eventOn(Mvu.events[o],n);e.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(i),e.forEach(function(s){try{s()}catch{}})}}function Qe(t,e,i){t&&(i&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",i),t.addEventListener("click",function(n){e(n,t)}),t.addEventListener("keydown",function(n){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),e(n,t))}))}var he,ma,Gi,cs,ri,Ve,ii,rn,ds,ps,on=me(()=>{An();he=null,ma=0;Gi=Object.create(null);cs=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),ri={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},Ve=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];ii=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(ri).forEach(function(t){ii.add(t.split("|")[0])});rn={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},ds=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,ps=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function Yi(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Ea(t){try{let e=t&&t.SillyTavern,i=e&&typeof e.getContext=="function"?e.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let n=i.characterId;if(n==null||n==="")return null;let s=i.characters,o=(Array.isArray(s)||s)&&s[n];return o&&o.avatar?"char:"+String(o.avatar):"charId:"+String(n)}catch{return}}function ya(){let t=Ea(Yi());return t===void 0?!0:!sn&&t?(sn=t,!0):sn?t===sn:!0}function Sa(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function Aa(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function Wi(){let t=Sa()[wa];return Object.assign({},fs,t&&typeof t=="object"?t:{})}function cn(){return!!Wi().enabled}function li(t){let e=Wi();return Aa({[wa]:Object.assign({},e,{enabled:!!t})}),t||Mn(),Zi(),!!t}function ci(){let t=Sa()[Ca];return t&&Array.isArray(t.rolls)?t:null}function ms(t){try{let e=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(e),e[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function hs(t,e){let i=[];for(let n=0;n<t;n++)i.push(ms(e));return i}function gs(t,e){let i=t.map((n,s)=>"骰"+(s+1)+":"+n).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+e+" × "+t.length+"：{ "+i+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function bs(t,e){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([Ki])}catch{}try{return injectPrompts([{id:Ki,position:"in_chat",depth:0,role:"system",content:gs(t,e),should_scan:!1}],{once:!0}),!0}catch{return!1}}function Mn(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([Ki])}catch{}}function qn(){let t=Wi();if(!t.enabled)return null;let e=hs(t.count,t.faces);return Aa({[Ca]:{rolls:e,faces:t.faces,at:Date.now()}}),bs(e,t.faces),Zi(),e}function di(t){return oi.push(t),function(){oi=oi.filter(e=>e!==t)}}function Zi(){oi.forEach(t=>{try{t()}catch{}})}function ln(){if(Qi.forEach(t=>{try{t()}catch{}}),Qi=[],si){try{si()}catch{}si=null}Mn(),sn=null,Xi=!1}function La(){if(Xi)return ln;Xi=!0,sn=Ea(Yi());let t=Yi(),e=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!e)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),ln;function i(o){o&&typeof o.stop=="function"&&Qi.push(()=>o.stop())}if(e.MESSAGE_SENT)try{let o=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;i(o(e.MESSAGE_SENT,function(){if(!ya()){Mn();return}qn()}))}catch(o){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",o)}if(e.GENERATION_ENDED)try{i(eventOn(e.GENERATION_ENDED,Mn))}catch{}if(e.CHAT_CHANGED)try{i(eventOn(e.CHAT_CHANGED,function(){Mn(),ya()&&Zi()}))}catch{}let n=typeof window<"u"?window:t,s=function(){ln()};try{n.addEventListener("pagehide",s,{once:!0})}catch{}try{n.addEventListener("unload",s,{once:!0})}catch{}return si=function(){try{n.removeEventListener("pagehide",s)}catch{}try{n.removeEventListener("unload",s)}catch{}},ln}var wa,Ca,Ki,fs,Xi,oi,sn,Qi,si,Ji=me(()=>{wa="dice_lite_config",Ca="dice_lite_pool",Ki="dmk-dice-pool",fs={enabled:!0,faces:100,count:16},Xi=!1,oi=[],sn=null,Qi=[],si=null});function vs(t){if(!(!t||!t.head))try{let e=t.getElementById(Ma);if(e){e.textContent!==tr&&(e.textContent=tr);return}let i=t.createElement("style");i.id=Ma,i.textContent=tr,t.head.appendChild(i)}catch{}}function zn(t,e,i){let n=Number(t);return Number.isFinite(n)?Math.min(i,Math.max(e,n)):e}function ir(t){let e=t&&typeof t=="object"?t:{},i=xs.has(e.ambientMode)?e.ambientMode:Tn.ambientMode;return{enabled:!!e.enabled,sfx:e.sfx===void 0?Tn.sfx:!!e.sfx,sfxVol:zn(e.sfxVol===void 0?Tn.sfxVol:e.sfxVol,0,1),cue:e.cue===void 0?Tn.cue:!!e.cue,ambientMode:i,ambientVol:zn(e.ambientVol===void 0?Tn.ambientVol:e.ambientVol,0,1)}}function ui(t){let e=t||se();try{let i=e&&e.localStorage?e.localStorage.getItem(Ta):"";if(i)return ir(JSON.parse(i))}catch{}return ir(null)}function ks(t,e){let i=t||se();try{i&&i.localStorage&&i.localStorage.setItem(Ta,JSON.stringify(e))}catch{}}function ys(t){try{let e=t||se();return!!(e&&e.matchMedia&&e.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}}function _a(t){let e=String(t||"").trim();if(!e)return null;if(e.indexOf("黄金之乡")>=0||e.indexOf("黄金乡")>=0)return"黄金之乡";let i=/第\s*([1-8])\s*层/.exec(e);if(i)return Number(i[1]);let n=/第\s*([一二三四五六七八])\s*层/.exec(e);return n&&ws[n[1]]||null}function za(t){if(typeof t=="number"&&t>=1&&t<=8)return Math.round(t);if(t==="黄金之乡")return"黄金之乡";let e=String(t||"").trim();if(!e||e==="无")return"无";let i=Number(e);return Number.isInteger(i)&&i>=1&&i<=8?i:_a(e)||"无"}function er(t){let e=String(t||"").trim();return!!(!e||e.length<2||/^(迷宫|迷宫第[一二三四五六七八1-8]层|第[一二三四五六七八1-8]层|黄金之乡|黄金乡|黄金国|岛|地面|地上|野外|无|未设|未设营地)$/.test(e))}function Cs(t,e){let i=String(t||"").trim(),n=String(e||"").trim();return i.length<2||n.length<2?!1:i.indexOf(n)>=0||n.indexOf(i)>=0}function Es(t){let e=t&&typeof t=="object"?t:{},i=e.位置&&typeof e.位置=="object"?e.位置:{},n=String(i.小地点||"").trim(),s=String(i.小区域||"").trim(),o=String(e.营地||"").trim();if(n&&/(营地|篝火|营火|扎营)/.test(n))return!0;if(!o||/^(无|没有|未设|未设营地|null|none|-|—)$/i.test(o))return!1;let r=_a(o),d=za(e.深度);if(r!==null&&d!==r)return!1;let a=o.split(/[·・•/／\-\s,，]+/).map(function(b){return b.trim()}).filter(function(b){return!er(b)});if(!a.length)return!1;let v=[];if(n&&!er(n)&&v.push(n),s&&!er(s)&&v.push(s),!v.length)return!1;for(let b=0;b<a.length;b++)for(let T=0;T<v.length;T++)if(Cs(v[T],a[b]))return!0;return!1}function nr(t){let e=t&&typeof t=="object"?t:{};if(Es(e))return{key:"campfire",label:"营火微响（营地）",gainScale:1};let i=za(e.深度);if(i===1)return{key:"hush",label:"静谧空廊（第1层·新手广场）",gainScale:.9};if(i===2)return{key:"breeze",label:"林风叶响（第2层·尖塔之森）",gainScale:1};if(i===3)return{key:"hush",label:"静谧空廊（第3层·黄金城入口）",gainScale:1};if(i===4)return{key:"water",label:"湖水滴答（第4层·湖）",gainScale:1};if(i===5)return{key:"hush",label:"静谧空廊（第5层·城下町）",gainScale:1};if(i===6)return{key:"blizzard",label:"冰道寒风（第6层·暴风雪坑道）",gainScale:1};if(i==="黄金之乡")return{key:"hush",label:"静谧空廊（黄金之乡·风停结界村）",gainScale:.85};if(i===7)return{key:"clockwork",label:"古代机械（第7层·古代矮人都市）",gainScale:1};if(i===8)return{key:"garden",label:"静园鸟鸣（第8层·希斯路之家）",gainScale:1};let n=String(e.天气||"");return/(雨|雷)/.test(n)?{key:"rain",label:"轻雨落檐（地面雨天）",gainScale:.92}:{key:"breeze",label:"林风叶响（地面微风）",gainScale:.72}}function pi(t){let e=rr.find(function(i){return i.id===t});return e?e.label:"关闭"}function Ss(t,e,i){let n=t.sampleRate||44100,s=Math.max(1024,Math.floor(n*(i||2))),o=t.createBuffer(1,s,n),r=o.getChannelData(0);if(e==="white"){for(let E=0;E<s;E++)r[E]=Math.random()*2-1;return o}if(e==="brown"){let E=0;for(let M=0;M<s;M++){let X=Math.random()*2-1;E=(E+.025*X)/1.025,r[M]=Math.max(-1,Math.min(1,E*3.2))}return o}let d=0,a=0,v=0,b=0,T=0,x=0,V=0;for(let E=0;E<s;E++){let M=Math.random()*2-1;d=.99886*d+M*.0555179,a=.99332*a+M*.0750759,v=.969*v+M*.153852,b=.8665*b+M*.3104856,T=.55*T+M*.5329522,x=-.7616*x-M*.016898;let X=(d+a+v+b+T+x+V+M*.5362)*.11;V=M*.115926,r[E]=Math.max(-1,Math.min(1,X))}return o}function dt(t,e){try{t&&e&&typeof t.connect=="function"&&t.connect(e)}catch{}}function J(t){try{t&&typeof t.disconnect=="function"&&t.disconnect()}catch{}}function As(t){try{t&&typeof t.stop=="function"&&t.stop()}catch{}J(t)}function _n(t,e,i,n){if(t)try{typeof t.cancelScheduledValues=="function"&&t.cancelScheduledValues(i),typeof t.setValueAtTime=="function"&&t.setValueAtTime(t.value,i),typeof t.linearRampToValueAtTime=="function"?t.linearRampToValueAtTime(e,i+n):t.value=e}catch{try{t.value=e}catch{}}}function Ls(t){let e=t||se(),i=e&&e.document||Xe(),n=e&&typeof e.setTimeout=="function"?e.setTimeout.bind(e):setTimeout,s=e&&typeof e.clearTimeout=="function"?e.clearTimeout.bind(e):clearTimeout,o=ui(e),r=null,d=null,a=null,v=null,b=null,T=!0,x=!1,V=!1,E=null,M=null,X={key:"off",label:"关闭",gainScale:1},O=Object.create(null),R=new Set,et=!1,ut=[],Et=0,nt=0,lt=null,kt=null;function A(u){if(x)return null;if(!r){if(!u)return null;let m=e&&(e.AudioContext||e.webkitAudioContext)||(typeof AudioContext<"u"?AudioContext:null);if(!m)return null;try{r=new m,d=r.createGain(),a=r.createGain(),v=r.createGain(),d.gain.value=.85,a.gain.value=o.sfxVol,v.gain.value=o.ambientVol,dt(a,d),dt(v,d),dt(d,r.destination)}catch{return r=null,null}}if(r&&r.state==="suspended"&&typeof r.resume=="function"&&!V&&T)try{let m=r.resume();m&&typeof m.catch=="function"&&m.catch(function(){})}catch{}return r}function g(u){let m=A(!1);if(!m)return null;if(b||(b=Object.create(null)),!b[u])try{b[u]=Ss(m,u,u==="white"?1.2:2.5)}catch{return null}return b[u]}function f(u){let m=r;if(!m||!a)return;let w=m.currentTime+(u.delay||0),C=Math.max(.025,u.dur||.12),H=m.createOscillator(),Y=m.createGain();H.type=u.type||"sine";let pt=Math.max(40,u.freq||440),K=Math.max(40,u.freqEnd||pt);try{H.frequency.setValueAtTime(pt,w),K!==pt&&typeof H.frequency.exponentialRampToValueAtTime=="function"&&H.frequency.exponentialRampToValueAtTime(K,w+C)}catch{H.frequency.value=pt}let bt=Math.max(.001,Math.min(.45,u.gain||.12)),xt=u.attack!==void 0?u.attack:Math.min(.022,C*.25);try{Y.gain.setValueAtTime(1e-4,w),Y.gain.linearRampToValueAtTime(bt,w+xt),Y.gain.exponentialRampToValueAtTime(1e-4,w+C)}catch{Y.gain.value=bt}let c=H,S=null;u.filterFreq&&typeof m.createBiquadFilter=="function"&&(S=m.createBiquadFilter(),S.type=u.filterType||"lowpass",S.frequency.value=u.filterFreq,u.filterQ&&(S.Q.value=u.filterQ),dt(H,S),c=S),dt(c,Y),dt(Y,a);let st=function(){R.delete(st),J(H),J(S),J(Y)};R.add(st),H.onended=st;try{H.start(w),H.stop(w+C+.015)}catch{st()}}function k(u){let m=r;if(!m||!a)return;let w=g(u.noise||"white");if(!w)return;let C=m.currentTime+(u.delay||0),H=Math.max(.02,u.dur||.08),Y=m.createBufferSource();Y.buffer=w;let pt=typeof m.createBiquadFilter=="function"?m.createBiquadFilter():null;pt&&(pt.type=u.filterType||"bandpass",pt.frequency.value=u.filterFreq||1200,pt.Q.value=u.filterQ||2);let K=m.createGain(),bt=Math.max(.001,Math.min(.4,u.gain||.12)),xt=u.attack!==void 0?u.attack:Math.min(.018,H*.22);try{K.gain.setValueAtTime(1e-4,C),K.gain.linearRampToValueAtTime(bt,C+xt),K.gain.exponentialRampToValueAtTime(1e-4,C+H)}catch{K.gain.value=bt}pt?(dt(Y,pt),dt(pt,K)):dt(Y,K),dt(K,a);let c=function(){R.delete(c),J(Y),J(pt),J(K)};R.add(c),Y.onended=c;try{let S=Math.random()*Math.max(0,(w.duration||1)-H-.05);Y.start(C,S,H+.01)}catch{c()}}function L(u){let m=r;if(!m||!a)return;let w=g("white");if(!w)return;let C=m.currentTime+(u.delay||0),H=u.gain||1,Y=u.clickDur||.011,pt=m.createBufferSource();pt.buffer=w;let K=m.createBiquadFilter();K.type="bandpass",K.frequency.value=u.clickFreq||3100,K.Q.value=u.clickQ||2.8;let bt=m.createGain();try{bt.gain.setValueAtTime(1e-4,C),bt.gain.linearRampToValueAtTime(.26*H,C+.0018),bt.gain.exponentialRampToValueAtTime(1e-4,C+Y)}catch{bt.gain.value=.22*H}dt(pt,K),dt(K,bt),dt(bt,a);let xt=function(){R.delete(xt),J(pt),J(K),J(bt)};R.add(xt),pt.onended=xt;try{pt.start(C,Math.random()*.7,Y+.008)}catch{xt()}let c=u.bodyDur||.022,S=m.createBufferSource();S.buffer=w;let st=m.createBiquadFilter();st.type="bandpass",st.frequency.value=u.bodyFreq||1350,st.Q.value=u.bodyQ||4.2;let vt=m.createGain();try{vt.gain.setValueAtTime(1e-4,C),vt.gain.linearRampToValueAtTime(.22*H,C+.0022),vt.gain.exponentialRampToValueAtTime(1e-4,C+c)}catch{vt.gain.value=.18*H}dt(S,st),dt(st,vt),dt(vt,a);let Ft=function(){R.delete(Ft),J(S),J(st),J(vt)};R.add(Ft),S.onended=Ft;try{S.start(C,Math.random()*.7,c+.008)}catch{Ft()}if(u.woodGain){let Ht=m.createBufferSource();Ht.buffer=w;let Jt=m.createBiquadFilter();Jt.type="bandpass",Jt.frequency.value=u.woodFreq||430,Jt.Q.value=2.4;let Xt=m.createGain();try{Xt.gain.setValueAtTime(1e-4,C),Xt.gain.linearRampToValueAtTime(u.woodGain*H,C+.003),Xt.gain.exponentialRampToValueAtTime(1e-4,C+.032)}catch{Xt.gain.value=u.woodGain*H}dt(Ht,Jt),dt(Jt,Xt),dt(Xt,a);let ie=function(){R.delete(ie),J(Ht),J(Jt),J(Xt)};R.add(ie),Ht.onended=ie;try{Ht.start(C,Math.random()*.7,.032+.008)}catch{ie()}}}function q(u,m){let w=m||{};if(x||!T||V||!o.enabled)return!1;let C=String(u||"").indexOf("cue_")===0;if(!w.force&&(C&&!o.cue||!C&&!o.sfx))return!1;let H=Date.now(),Y=w.cooldown===void 0?65:w.cooldown;if(Y>0&&O[u]&&H-O[u]<Y||(O[u]=H,!A(!0)))return!1;switch(u){case"dice_roll":return[{d:0,k:1.15,cf:2950,bf:1280,wg:.17},{d:.044,k:1.05,cf:3420,bf:1510,wg:.14},{d:.142,k:.9,cf:3180,bf:1380,wg:.11},{d:.194,k:.82,cf:3600,bf:1560,wg:.1},{d:.285,k:.68,cf:2880,bf:1220,wg:.08},{d:.352,k:.62,cf:3320,bf:1460,wg:.07},{d:.445,k:.52,cf:3050,bf:1320,wg:.055},{d:.542,k:.44,cf:3480,bf:1490,wg:.045},{d:.648,k:.36,cf:2820,bf:1180,wg:.038},{d:.745,k:.28,cf:3120,bf:1300,wg:.03}].forEach(function(K){L({delay:K.d,gain:K.k,clickFreq:K.cf,bodyFreq:K.bf,woodGain:K.wg})}),!0;case"dice_hit":return L({delay:0,gain:1.12,clickFreq:3150,bodyFreq:1360,woodGain:.18,bodyDur:.025}),L({delay:.078,gain:.95,clickFreq:3480,bodyFreq:1520,woodGain:.14,bodyDur:.023}),L({delay:.182,gain:.55,clickFreq:2920,bodyFreq:1260,woodGain:.06,bodyDur:.019}),!0;case"dice_crit":return[440,554.37,659.25,880].forEach(function(K,bt){f({type:"triangle",delay:bt*.075,dur:.42,attack:.018,freq:K,filterFreq:1550,gain:.088-bt*.006}),f({type:"sine",delay:bt*.075,dur:.48,attack:.022,freq:K*1.5,filterFreq:1650,gain:.022})}),!0;case"dice_fumble":return f({type:"triangle",delay:0,dur:.24,attack:.014,freq:261.6,freqEnd:233.1,filterFreq:860,gain:.115}),f({type:"triangle",delay:.18,dur:.36,attack:.014,freq:196,freqEnd:164.8,filterFreq:720,gain:.125}),!0;case"dice_pool":return[{d:0,k:.7,cf:3300,bf:1480},{d:.036,k:.9,cf:3750,bf:1680},{d:.072,k:1.05,cf:3100,bf:1360},{d:.112,k:.96,cf:3920,bf:1750},{d:.156,k:.78,cf:3420,bf:1520},{d:.205,k:.6,cf:2980,bf:1320},{d:.36,k:.8,cf:3500,bf:1560},{d:.398,k:1.08,cf:3880,bf:1720},{d:.438,k:1.12,cf:3180,bf:1400},{d:.482,k:.98,cf:3650,bf:1620},{d:.528,k:.8,cf:3260,bf:1440},{d:.58,k:.58,cf:2920,bf:1280},{d:.705,k:.95,cf:2680,bf:1120,wg:.17},{d:.778,k:.54,cf:3250,bf:1420,wg:.06}].forEach(function(K){L({delay:K.d,gain:K.k,clickFreq:K.cf,clickDur:.01,bodyFreq:K.bf,bodyDur:.019,woodGain:K.wg||.032})}),!0;case"cook_canon":return f({type:"sine",delay:0,dur:.24,attack:.008,freq:523.25,freqEnd:510,filterFreq:1500,gain:.115}),f({type:"triangle",delay:0,dur:.18,attack:.008,freq:783.99,filterFreq:1450,gain:.055}),k({noise:"pink",delay:.09,dur:.48,attack:.08,filterType:"bandpass",filterFreq:1950,filterQ:1.3,gain:.145}),k({noise:"white",delay:.14,dur:.36,attack:.07,filterType:"bandpass",filterFreq:2450,filterQ:1.8,gain:.065}),!0;case"cook_orig":return f({type:"triangle",delay:0,dur:.14,attack:.01,freq:392,freqEnd:350,filterFreq:1150,gain:.11}),f({type:"triangle",delay:.125,dur:.19,attack:.01,freq:466.16,freqEnd:430,filterFreq:1250,gain:.105}),!0;case"camp":return k({noise:"white",delay:0,dur:.07,attack:.012,filterType:"bandpass",filterFreq:2150,filterQ:2,gain:.085}),k({noise:"white",delay:.27,dur:.08,attack:.012,filterType:"bandpass",filterFreq:2350,filterQ:2,gain:.095}),k({noise:"pink",delay:.42,dur:.72,attack:.18,filterType:"lowpass",filterFreq:480,filterQ:.75,gain:.115}),k({noise:"brown",delay:.45,dur:.68,attack:.2,filterType:"lowpass",filterFreq:220,filterQ:.7,gain:.1}),L({delay:.78,gain:.32,clickFreq:2900,clickDur:.008,bodyFreq:1650,bodyDur:.012}),L({delay:.96,gain:.26,clickFreq:3300,clickDur:.007,bodyFreq:1900,bodyDur:.01}),L({delay:1.12,gain:.2,clickFreq:2700,clickDur:.007,bodyFreq:1550,bodyDur:.01}),!0;case"travel":return[{d:0,k:1,cf:2250,bf:960,wg:.17},{d:.14,k:.84,cf:2520,bf:1120,wg:.13},{d:.34,k:.74,cf:2180,bf:920,wg:.12},{d:.48,k:.58,cf:2440,bf:1060,wg:.09},{d:.68,k:.42,cf:2120,bf:880,wg:.06},{d:.82,k:.26,cf:2350,bf:980,wg:.035}].forEach(function(K){L({delay:K.d,gain:K.k,clickFreq:K.cf,clickDur:.01,bodyFreq:K.bf,bodyDur:.022,woodGain:K.wg,woodFreq:340})}),!0;case"card_open":return k({noise:"pink",delay:0,dur:.22,attack:.05,filterType:"bandpass",filterFreq:1380,filterQ:1.4,gain:.21}),k({noise:"white",delay:.055,dur:.15,attack:.035,filterType:"bandpass",filterFreq:2200,filterQ:1.8,gain:.095}),!0;case"recipe_pick":return k({noise:"pink",delay:0,dur:.085,attack:.014,filterType:"bandpass",filterFreq:1650,filterQ:1.9,gain:.145}),f({type:"triangle",delay:.012,dur:.115,attack:.008,freq:523.25,freqEnd:587.33,filterFreq:1350,gain:.105}),!0;case"cue_recipe_canon":return[349.23,440,523.25,659.25].forEach(function(K,bt){f({type:"triangle",delay:bt*.095,dur:.4,attack:.018,freq:K,filterFreq:1450,gain:.092}),f({type:"sine",delay:bt*.095,dur:.46,attack:.024,freq:K*1.5,filterFreq:1550,gain:.02})}),!0;case"cue_recipe_orig":return f({type:"triangle",delay:0,dur:.28,attack:.018,freq:392,filterFreq:1350,gain:.092}),f({type:"triangle",delay:.13,dur:.36,attack:.018,freq:523.25,filterFreq:1450,gain:.092}),!0;case"cue_warn":return f({type:"triangle",delay:0,dur:.24,attack:.015,freq:329.63,freqEnd:311.13,filterFreq:980,gain:.092}),f({type:"triangle",delay:.22,dur:.3,attack:.015,freq:246.94,freqEnd:220,filterFreq:860,gain:.095}),!0;default:return!1}}function B(u){if(!E)return;let m=E;E=null;try{m.stop(!!u)}catch{}}function y(u,m){let w=A(!0);if(!w||!v||!qa.has(u))return;let C=w.createGain(),H=zn(m===void 0?1:m,.2,1.2),Y=w.currentTime;try{C.gain.setValueAtTime(1e-4,Y)}catch{C.gain.value=1e-4}dt(C,v),_n(C.gain,H,Y,.48);let pt=[],K=[C],bt=[],xt=!1;function c(j,wt,yt,Z,tt,it,ft){let Ct=g(j);if(!Ct)return null;let Bt=w.createBufferSource();Bt.buffer=Ct,Bt.loop=!0;let St=w.createBiquadFilter();St.type=wt,St.frequency.value=yt,Z&&(St.Q.value=Z);let jt=w.createGain();if(jt.gain.value=tt,dt(Bt,St),dt(St,jt),dt(jt,C),pt.push(Bt),K.push(St,jt),it&&ft){let Nt=w.createOscillator(),Pt=w.createGain();Nt.type="sine",Nt.frequency.value=it,Pt.gain.value=ft,dt(Nt,Pt),dt(Pt,St.frequency),pt.push(Nt),K.push(Pt);try{Nt.start(Y)}catch{}}try{Bt.start(Y)}catch{}return{src:Bt,flt:St,g:jt}}function S(j,wt,yt){function Z(){if(xt||x)return;let tt=Math.max(0,wt-j),it=j+(tt>0?Math.random()*tt:0),ft=n(function(){let Ct=bt.indexOf(ft);if(Ct>=0&&bt.splice(Ct,1),!(xt||x||V||!T)){try{yt()}catch{}Z()}},it);bt.push(ft)}Z()}function st(j,wt){if(!r||xt)return;let yt=g("white");if(!yt)return;let Z=1650+Math.random()*750,tt=r.currentTime;(wt?[[0,1],[.22,.34],[.46,.14]]:[[0,1]]).forEach(function(ft){let Ct=tt+ft[0],Bt=(j||.11)*ft[1],St=r.createBufferSource();St.buffer=yt;let jt=r.createBiquadFilter();jt.type="bandpass",jt.frequency.value=Z,jt.Q.value=6.5;let Nt=r.createGain();try{Nt.gain.setValueAtTime(1e-4,Ct),Nt.gain.linearRampToValueAtTime(Bt*1.25,Ct+.0022),Nt.gain.exponentialRampToValueAtTime(1e-4,Ct+.022)}catch{}dt(St,jt),dt(jt,Nt),dt(Nt,C),St.onended=function(){J(St),J(jt),J(Nt)};try{St.start(Ct,Math.random()*.8,.028)}catch{J(St),J(jt),J(Nt)}let Pt=r.createOscillator(),te=r.createGain();Pt.type="sine";try{Pt.frequency.setValueAtTime(Z*.82,Ct+.002),Pt.frequency.exponentialRampToValueAtTime(Z*.85,Ct+.018),te.gain.setValueAtTime(1e-4,Ct+.002),te.gain.linearRampToValueAtTime(Bt*.36,Ct+.005),te.gain.exponentialRampToValueAtTime(1e-4,Ct+.026)}catch{}dt(Pt,te),dt(te,C),Pt.onended=function(){J(Pt),J(te)};try{Pt.start(Ct+.002),Pt.stop(Ct+.032)}catch{J(Pt),J(te)}})}function vt(){if(!r||xt)return;let j=g("brown");if(!j)return;let wt=r.currentTime,yt=1.6+Math.random()*.8,Z=r.createBufferSource();Z.buffer=j;let tt=r.createBiquadFilter();tt.type="lowpass",tt.frequency.value=135,tt.Q.value=.7;let it=r.createGain();try{it.gain.setValueAtTime(1e-4,wt),it.gain.linearRampToValueAtTime(.045,wt+yt*.45),it.gain.exponentialRampToValueAtTime(1e-4,wt+yt)}catch{}dt(Z,tt),dt(tt,it),dt(it,C),Z.onended=function(){J(Z),J(tt),J(it)};try{Z.start(wt,Math.random()*.8,yt+.05)}catch{J(Z),J(tt),J(it)}}let Ft=0;function zt(){if(!r||xt)return;let j=g("white"),wt=g("brown");if(!j)return;let yt=Ft%2===0;Ft+=1;let Z=r.currentTime,tt=r.createBufferSource();tt.buffer=j;let it=r.createBiquadFilter();it.type="bandpass",it.frequency.value=yt?4150:3420,it.Q.value=5;let ft=r.createGain();try{ft.gain.setValueAtTime(1e-4,Z),ft.gain.linearRampToValueAtTime(.17,Z+.001),ft.gain.exponentialRampToValueAtTime(1e-4,Z+.011)}catch{}dt(tt,it),dt(it,ft),dt(ft,C),tt.onended=function(){J(tt),J(it),J(ft)};try{tt.start(Z,Math.random()*.8,.016)}catch{J(tt),J(it),J(ft)}let Ct=r.createOscillator(),Bt=r.createGain();Ct.type="sine",Ct.frequency.value=yt?3180:2620;try{Bt.gain.setValueAtTime(1e-4,Z),Bt.gain.linearRampToValueAtTime(.026,Z+.0012),Bt.gain.exponentialRampToValueAtTime(1e-4,Z+.018)}catch{}dt(Ct,Bt),dt(Bt,C),Ct.onended=function(){J(Ct),J(Bt)};try{Ct.start(Z),Ct.stop(Z+.024)}catch{J(Ct),J(Bt)}if(wt){let St=r.createBufferSource();St.buffer=wt;let jt=r.createBiquadFilter();jt.type="lowpass",jt.frequency.value=yt?580:480;let Nt=r.createGain();try{Nt.gain.setValueAtTime(1e-4,Z),Nt.gain.linearRampToValueAtTime(.068,Z+.002),Nt.gain.exponentialRampToValueAtTime(1e-4,Z+.02)}catch{}dt(St,jt),dt(jt,Nt),dt(Nt,C),St.onended=function(){J(St),J(jt),J(Nt)};try{St.start(Z,Math.random()*.8,.045)}catch{J(St),J(jt),J(Nt)}}}function Ht(){if(!r||xt)return;let j=r.currentTime;(Math.random()>.45?[[0,1760,1980,.085],[.13,1980,1680,.11]]:[[0,1620,1860,.07],[.1,1860,2090,.075],[.22,1760,1560,.1]]).forEach(function(yt){let Z=j+yt[0],tt=r.createOscillator(),it=r.createGain();tt.type="sine";try{tt.frequency.setValueAtTime(yt[1],Z),tt.frequency.exponentialRampToValueAtTime(yt[2],Z+yt[3]),it.gain.setValueAtTime(1e-4,Z),it.gain.linearRampToValueAtTime(.068,Z+.018),it.gain.exponentialRampToValueAtTime(1e-4,Z+yt[3])}catch{}dt(tt,it),dt(it,C),tt.onended=function(){J(tt),J(it)};try{tt.start(Z),tt.stop(Z+yt[3]+.015)}catch{J(tt),J(it)}})}function Jt(j,wt,yt,Z,tt,it,ft,Ct){let Bt=g(j);if(!Bt)return;let St=w.createBufferSource();St.buffer=Bt,St.loop=!0;let jt=w.createBiquadFilter();jt.type=wt,jt.frequency.value=yt,Z&&(jt.Q.value=Z);let Nt=w.createGain(),Pt=(tt+it)*.5,te=Math.max(.001,(it-tt)*.5);Nt.gain.value=Pt,dt(St,jt),dt(jt,Nt),dt(Nt,C),pt.push(St),K.push(jt,Nt);let fe=w.createOscillator();fe.type="sine",fe.frequency.value=ft;let be=w.createGain();if(be.gain.value=te,dt(fe,be),dt(be,Nt.gain),pt.push(fe),K.push(be),Ct){let ye=w.createGain();ye.gain.value=Ct,dt(fe,ye),dt(ye,jt.frequency),K.push(ye)}try{fe.start(Y),St.start(Y)}catch{}}function Xt(j){if(!r||xt)return;let wt=g("white");if(!wt)return;let yt=r.currentTime;(j?[[0,1,2100,.012],[.014,.72,3200,.009],[.031,.45,2500,.008]]:[[0,.65,2900+Math.random()*1600,.008]]).forEach(function(tt){let it=yt+tt[0],ft=tt[3]+Math.random()*.005,Ct=r.createBufferSource();Ct.buffer=wt;let Bt=r.createBiquadFilter();Bt.type="bandpass",Bt.frequency.value=tt[2]+(Math.random()-.5)*400,Bt.Q.value=j?2.4:3.6;let St=r.createGain(),jt=(.082+Math.random()*.062)*tt[1];try{St.gain.setValueAtTime(1e-4,it),St.gain.linearRampToValueAtTime(jt,it+.0018),St.gain.exponentialRampToValueAtTime(1e-4,it+ft)}catch{}dt(Ct,Bt),dt(Bt,St),dt(St,C),Ct.onended=function(){J(Ct),J(Bt),J(St)};try{Ct.start(it,Math.random()*.8,ft+.008)}catch{J(Ct),J(Bt),J(St)}})}function ie(j){if(!r||xt)return;let wt=g("pink");if(!wt)return;let yt=r.currentTime,Z=j?.022+Math.random()*.014:.012+Math.random()*.014,tt=r.createBufferSource();tt.buffer=wt;let it=r.createBiquadFilter();it.type="bandpass",it.frequency.value=j?820+Math.random()*480:1250+Math.random()*1050,it.Q.value=j?3.2:2.2;let ft=r.createGain(),Ct=j?.082+Math.random()*.042:.046+Math.random()*.042;try{ft.gain.setValueAtTime(1e-4,yt),ft.gain.linearRampToValueAtTime(Ct,yt+.003),ft.gain.exponentialRampToValueAtTime(1e-4,yt+Z)}catch{}dt(tt,it),dt(it,ft),dt(ft,C),tt.onended=function(){J(tt),J(it),J(ft)};try{tt.start(yt,Math.random()*1.4,Z+.008)}catch{J(tt),J(it),J(ft)}}u==="campfire"?(c("brown","lowpass",100,.7,.036,.24,14),bt.push(n(function(){!xt&&!x&&Xt(!1)},180)),bt.push(n(function(){!xt&&!x&&Xt(!0)},680)),S(240,820,function(){Xt(!1)}),S(1800,4100,function(){Xt(!0)})):u==="breeze"?(Jt("pink","bandpass",2450,1.35,.005,.046,.073,420),Jt("pink","bandpass",3600,1.55,.003,.032,.113,480)):u==="rain"?(c("pink","bandpass",1250,.65,.046,.11,130),c("pink","lowpass",320,.7,.026,.07,40),S(150,480,function(){ie(!1)}),S(1400,3200,function(){ie(!0)})):u==="water"?(c("brown","lowpass",115,.6,.018,.06,12),bt.push(n(function(){!xt&&!x&&st(.125,!0)},260)),S(1250,2900,function(){st(.105+Math.random()*.04,!0)}),S(5800,10500,vt)):u==="blizzard"?(Jt("pink","bandpass",480,1.8,.018,.078,.16,220),Jt("brown","lowpass",240,.8,.022,.072,.09,80)):u==="clockwork"?(c("brown","lowpass",92,.65,.024,.05,10),bt.push(n(function(){!xt&&!x&&zt()},250)),S(1150,1150,zt)):u==="garden"?(Jt("pink","bandpass",680,1.5,.003,.022,.1,110),bt.push(n(function(){!xt&&!x&&Ht()},480)),S(2600,5600,Ht)):u==="hush"&&c("brown","lowpass",145,.65,.055,.05,18),E={key:u,scale:H,gainNode:C,stop:function(j){if(xt)return;xt=!0,bt.forEach(function(yt){try{s(yt)}catch{}}),bt.length=0;let wt=function(){pt.forEach(As),K.forEach(J)};if(j||!r){wt();return}_n(C.gain,1e-4,r.currentTime,.32),n(wt,360)}}}function D(u){if(x)return;if(!o.enabled||!T||V||o.ambientMode==="off"){X=o.ambientMode==="auto"?nr(M):{key:o.ambientMode,label:pi(o.ambientMode),gainScale:1},B(!!u);return}let m=o.ambientMode==="auto"?nr(M):{key:o.ambientMode,label:pi(o.ambientMode),gainScale:1};if(X=m,!qa.has(m.key)){B(!!u);return}if(E&&E.key===m.key){E.scale!==m.gainScale&&r&&E.gainNode&&(E.scale=m.gainScale,_n(E.gainNode.gain,m.gainScale,r.currentTime,.35));return}B(!1),y(m.key,m.gainScale)}function F(){if(!r)return;let u=r.currentTime;a&&_n(a.gain,o.sfxVol,u,.06),v&&_n(v.gain,o.ambientVol,u,.12)}function G(u,m){if(o=ir(Object.assign({},o,u||{})),ks(e,o),o.enabled&&(A(!0),at()),F(),D(!o.enabled),m!==!1)try{e.dispatchEvent(new(e.Event||Event)("mz-audio-change"))}catch{}return Object.assign({},o)}function I(u){let m=u||Kt();m&&m.世界&&(M=m.世界),o.ambientMode==="auto"&&D(!1)}function $(u){if(!u||!u.就绪)return null;let m=u.料理&&u.料理.图鉴||{},w=u.玩家&&u.玩家.状态&&u.玩家.状态.异常||{};return{原作:new Set(Object.keys(m.原作||{})),原创:new Set(Object.keys(m.原创||{})),饱食:Number(u.饱食度||0),异常:new Set(Object.keys(w))}}function P(){try{if(!i||typeof i.querySelectorAll!="function")return null;let u=i.querySelectorAll("#chat .mes");if(!u||!u.length)return null;let m=u[u.length-1];if(!m||typeof m.getAttribute=="function"&&m.getAttribute("is_user")==="true")return null;let w=typeof m.getAttribute=="function"&&m.getAttribute("mesid")||String(u.length-1);if(w===kt)return null;let C=typeof m.querySelectorAll=="function"?m.querySelectorAll(".mz-d, .custom-mz-d"):[];if(!C||!C.length)return null;let H=null;for(let Y=0;Y<C.length;Y++){let pt=C[Y]&&typeof C[Y].getAttribute=="function"?C[Y].getAttribute("data-r"):"";if(pt==="大成功"){H="dice_crit";break}pt==="大失败"&&(H="dice_fumble")}return H&&(kt=w),H}catch{return null}}function Q(u,m){if(x)return null;let w=u||Kt();w&&w.世界&&(M=w.世界,o.ambientMode==="auto"&&D(!1));let C=$(w);if(!C)return null;if(!lt)return lt=C,null;let H=lt;lt=C;let Y=!1;if(C.原作.forEach(function(xt){H.原作.has(xt)||(Y=!0)}),Y)return q("cue_recipe_canon"),"cue_recipe_canon";let pt=!1;if(C.原创.forEach(function(xt){H.原创.has(xt)||(pt=!0)}),pt)return q("cue_recipe_orig"),"cue_recipe_orig";if(m){let xt=P();if(xt)return q(xt),xt}let K=!1;return C.异常.forEach(function(xt){H.异常.has(xt)||(K=!0)}),H.饱食>=35&&C.饱食<35||K?(q("cue_warn"),"cue_warn"):null}function U(){let u=Kt();u&&u.世界&&(M=u.世界),lt=$(u),kt=null}function at(){if(x||et)return;let u=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events,m=typeof Mvu<"u"&&Mvu&&Mvu.events;if(typeof eventOn!="function"||!u&&!m){nt<12&&(nt+=1,Et=n(at,500));return}et=!0,U();function w(C){C&&typeof C.stop=="function"&&ut.push(function(){C.stop()})}try{m&&Mvu.events.VARIABLE_UPDATE_ENDED&&w(eventOn(Mvu.events.VARIABLE_UPDATE_ENDED,function(){Q(null,!1)})),m&&Mvu.events.VARIABLE_INITIALIZED&&w(eventOn(Mvu.events.VARIABLE_INITIALIZED,function(){U(),o.ambientMode==="auto"&&D(!1)})),u&&u.GENERATION_ENDED&&w(eventOn(u.GENERATION_ENDED,function(){Q(null,!0)})),u&&u.CHAT_CHANGED&&w(eventOn(u.CHAT_CHANGED,function(){U(),o.ambientMode==="auto"&&D(!1)}))}catch{}}let ot=function(){if(x)return;let u=!!(i&&i.hidden);if(V=u,u){if(B(!0),r&&typeof r.suspend=="function")try{let m=r.suspend();m&&typeof m.catch=="function"&&m.catch(function(){})}catch{}}else T&&o.enabled&&(A(!1),D(!1))};try{i&&typeof i.addEventListener=="function"&&i.addEventListener("visibilitychange",ot)}catch{}function Lt(u){if(!x){if(T=!!u,T)I(null),o.enabled&&!V&&(A(!1),D(!1));else if(B(!0),r&&typeof r.suspend=="function")try{let m=r.suspend();m&&typeof m.catch=="function"&&m.catch(function(){})}catch{}}}function Rt(){if(!x){x=!0;try{s(Et),Et=0}catch{}ut.forEach(function(u){try{u()}catch{}}),ut=[];try{i&&typeof i.removeEventListener=="function"&&i.removeEventListener("visibilitychange",ot)}catch{}if(B(!0),R.forEach(function(u){try{u()}catch{}}),R.clear(),r){try{if(typeof r.close=="function"){let u=r.close();u&&typeof u.catch=="function"&&u.catch(function(){})}}catch{}r=null}d=null,a=null,v=null,b=null,lt=null;try{e&&e.__DMK_AUDIO__===Mt&&delete e.__DMK_AUDIO__}catch{e&&(e.__DMK_AUDIO__=void 0)}}}let Mt={读配置:function(){return Object.assign({},o)},更新配置:G,播放音效:q,更新场景:I,处理回合结算:Q,重置结算基线:U,设活跃:Lt,绑事件:at,取状态摘要:function(){let u=o.ambientMode==="auto"?nr(M):{key:o.ambientMode,label:pi(o.ambientMode),gainScale:1};return{enabled:o.enabled,ambientMode:o.ambientMode,activeAmbient:E?E.key:"off",resolvedLabel:u.label,reducedMotion:ys(e),pausedHidden:V,active:T,hasContext:!!r,destroyed:x}},销毁:Rt};try{e&&(e.__DMK_AUDIO__=Mt)}catch{}return o.enabled&&at(),Mt}function dn(t){let e=t||se();return e&&e.__DMK_AUDIO__&&!e.__DMK_AUDIO__.取状态摘要().destroyed?e.__DMK_AUDIO__:Ls(e)}function ve(t,e){try{let i=se(),n=i&&i.__DMK_AUDIO__;return n&&!n.取状态摘要().destroyed?n.播放音效(t,e):ui(i).enabled?dn(i).播放音效(t,e):!1}catch{return!1}}function fi(t,e){try{let i=e||se(),n=i&&i.__DMK_AUDIO__;n&&!n.取状态摘要().destroyed&&n.更新场景(t)}catch{}}function mi(t,e){try{let i=e||se(),n=i&&i.__DMK_AUDIO__;n&&!n.取状态摘要().destroyed&&n.设活跃(t)}catch{}}function hi(t){try{let e=t||se(),i=e&&e.__DMK_AUDIO__;i&&i.销毁()}catch{}}function jn({doc:t,元素:e,win:i,提示:n}){let s=i||se(),o=t||Xe();vs(o);let r=dn(s);r.更新场景(Kt());let d=e("div","dmk-aud-box"),a=e("div","dmk-aud-row"),v=e("div","dmk-aud-lbl");v.appendChild(e("b",null,"迷宫音频"));let b=e("small",null,"默认关闭，仅含关键动作音效与可选环境底噪");v.appendChild(b);let T=e("button","dmk-aud-sw");T.type="button",T.setAttribute("aria-label","音频总开关"),a.appendChild(v),a.appendChild(T),d.appendChild(a);let x=e("div","dmk-aud-sub"),V=e("div","dmk-aud-row"),E=e("div","dmk-aud-lbl");E.appendChild(e("b",null,"冒险交互音效")),E.appendChild(e("small",null,"掷骰 / 灶台 / 扎营 / 地图 / 图鉴与选菜"));let M=e("button","dmk-aud-sw");M.type="button",M.setAttribute("aria-label","冒险交互音效开关"),V.appendChild(E),V.appendChild(M),x.appendChild(V);let X=e("div","dmk-aud-vol");X.appendChild(e("span",null,"音效音量"));let O=e("input");O.type="range",O.min="0",O.max="100",O.step="5",O.setAttribute("aria-label","交互音效音量");let R=e("em",null,"65%");X.appendChild(O),X.appendChild(R),x.appendChild(X);let et=e("div","dmk-aud-row"),ut=e("div","dmk-aud-lbl");ut.appendChild(e("b",null,"回合结算轻提示")),ut.appendChild(e("small",null,"解锁新菜谱 / 新楼大成功大失败 / 低饱食"));let Et=e("button","dmk-aud-sw");Et.type="button",Et.setAttribute("aria-label","回合结算轻提示开关"),et.appendChild(ut),et.appendChild(Et),x.appendChild(et);let nt=e("div","dmk-aud-lbl");nt.appendChild(e("b",null,"地下城环境底噪"));let lt=e("small","dmk-aud-status","当前：关闭");nt.appendChild(lt),x.appendChild(nt);let kt=e("div","dmk-aud-chips"),A=Object.create(null);rr.forEach(function(y){let D=e("button","dmk-aud-chip",y.label);D.type="button",D.setAttribute("data-amb",y.id),D.addEventListener("click",function(){let F=r.读配置(),G={ambientMode:y.id};y.id!=="off"&&!F.enabled&&(G.enabled=!0),r.更新配置(G),q()}),A[y.id]=D,kt.appendChild(D)}),x.appendChild(kt);let g=e("div","dmk-aud-vol");g.appendChild(e("span",null,"底噪音量"));let f=e("input");f.type="range",f.min="0",f.max="100",f.step="5",f.setAttribute("aria-label","环境底噪音量");let k=e("em",null,"35%");g.appendChild(f),g.appendChild(k),x.appendChild(g);let L=e("div","dmk-aud-tests");[{label:"试听掷骰",id:"dice_roll"},{label:"试听大成功",id:"dice_crit"},{label:"试听灶台成菜",id:"cue_recipe_canon"}].forEach(function(y){let D=e("button","dmk-aud-test",y.label);D.type="button",D.addEventListener("click",function(){r.读配置().enabled||r.更新配置({enabled:!0}),r.播放音效(y.id,{force:!0,cooldown:0}),q()}),L.appendChild(D)}),x.appendChild(L),d.appendChild(x);function q(){let y=r.读配置(),D=r.取状态摘要();T.setAttribute("aria-pressed",String(!!y.enabled)),M.setAttribute("aria-pressed",String(!!y.sfx)),Et.setAttribute("aria-pressed",String(!!y.cue)),x.classList.toggle("is-off",!y.enabled),O.value=String(Math.round(y.sfxVol*100)),R.textContent=Math.round(y.sfxVol*100)+"%",f.value=String(Math.round(y.ambientVol*100)),k.textContent=Math.round(y.ambientVol*100)+"%",Object.keys(A).forEach(function(F){A[F].setAttribute("aria-pressed",String(y.ambientMode===F))}),y.enabled?y.ambientMode==="off"?lt.textContent="当前：关闭底噪（仅开启交互与回合音效）":y.ambientMode==="auto"?lt.textContent="当前：跟随场景 → "+D.resolvedLabel:lt.textContent="当前：手动锁定 → "+pi(y.ambientMode):lt.textContent=D.reducedMotion?"当前：已静音（已检测到系统减弱动效，可手动开启）":"当前：已静音"}T.addEventListener("click",function(){let y=!r.读配置().enabled;r.更新配置({enabled:y}),q(),typeof n=="function"&&n(y?"已开启迷宫音频":"已静音迷宫音频")}),M.addEventListener("click",function(){let y=r.读配置();r.更新配置({sfx:!y.sfx}),q()}),Et.addEventListener("click",function(){let y=r.读配置();r.更新配置({cue:!y.cue}),q()}),O.addEventListener("input",function(){let y=zn(Number(O.value)/100,0,1);r.更新配置({sfxVol:y}),R.textContent=Math.round(y*100)+"%"}),f.addEventListener("input",function(){let y=zn(Number(f.value)/100,0,1);r.更新配置({ambientVol:y}),k.textContent=Math.round(y*100)+"%"});let B=function(){q()};try{s&&typeof s.addEventListener=="function"&&s.addEventListener("mz-audio-change",B)}catch{}return q(),{node:d,刷新:q,销毁:function(){try{s&&typeof s.removeEventListener=="function"&&s.removeEventListener("mz-audio-change",B)}catch{}}}}var Ta,Ma,rr,xs,qa,Tn,tr,ws,Nn=me(()=>{on();Ta="dmk:audio",Ma="dmk-audio-css",rr=[{id:"off",label:"关闭"},{id:"auto",label:"跟随场景"},{id:"campfire",label:"营火微响"},{id:"breeze",label:"林风叶响"},{id:"rain",label:"轻雨落檐"},{id:"water",label:"湖水滴答"},{id:"blizzard",label:"冰道寒风"},{id:"clockwork",label:"古代机械"},{id:"garden",label:"静园鸟鸣"},{id:"hush",label:"静谧空廊"}],xs=new Set(rr.map(function(t){return t.id})),qa=new Set(["campfire","breeze","rain","water","blizzard","clockwork","garden","hush"]),Tn={enabled:!1,sfx:!0,sfxVol:.65,cue:!0,ambientMode:"off",ambientVol:.35},tr=`
.dmk-aud-box{display:flex;flex-direction:column;gap:10px;padding:4px 0 6px;
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.dmk-aud-lbl{display:flex;flex-direction:column;gap:2px;min-width:0}
.dmk-aud-lbl b{font:700 13px/1.35 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-lbl small{font:500 11.5px/1.45 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;
  color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-aud-sw{width:48px;height:26px;border-radius:13px;flex:0 0 48px;padding:0;cursor:pointer;position:relative;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.4)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.18)));
  -webkit-tap-highlight-color:transparent;transition:background 120ms ease,border-color 120ms ease}
.dmk-aud-sw::after{content:"";position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;
  background:var(--ink-2,var(--im-ivory-2,#555));transition:left 120ms ease,background 120ms ease}
.dmk-aud-sw[aria-pressed="true"]{background:var(--ok,#2e8555);border-color:var(--ok,#2e8555)}
.dmk-aud-sw[aria-pressed="true"]::after{left:24px;background:#fff}
.dmk-aud-sub{display:flex;flex-direction:column;gap:9px;padding-top:6px;
  border-top:1px dashed var(--hairline,var(--im-outline-var,rgba(128,128,128,.22)))}
.dmk-aud-sub.is-off{opacity:.58}
.dmk-aud-vol{display:flex;align-items:center;gap:8px;font:12px/1.2 sans-serif}
.dmk-aud-vol span{flex:0 0 auto;font-size:11.5px;color:var(--im-ivory-2,var(--ink-2,#3d4146))}
.dmk-aud-vol input[type="range"]{flex:1;min-width:0;accent-color:var(--crimson,var(--im-crimson,#bd1f46));cursor:pointer}
.dmk-aud-vol em{flex:0 0 34px;text-align:right;font-style:normal;font-variant-numeric:tabular-nums;
  font-size:11.5px;color:var(--im-muted,var(--ink-3,#5c6166))}
.dmk-aud-chips{display:flex;flex-wrap:wrap;gap:5px}
.dmk-aud-chip{min-height:26px;padding:0 9px;cursor:pointer;font:600 11.5px/1 sans-serif;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:var(--im-ivory,var(--ink,#1d2024));
  transition:background 120ms,color 120ms,border-color 120ms;
  -webkit-tap-highlight-color:transparent}
.dmk-aud-chip[aria-pressed="true"]{background:var(--crimson,var(--im-crimson,#bd1f46));
  border-color:var(--crimson,var(--im-crimson,#bd1f46));color:#fff}
.dmk-aud-status{font:500 11.5px/1.45 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-aud-tests{display:flex;flex-wrap:wrap;gap:6px;padding-top:2px}
.dmk-aud-test{min-height:26px;padding:0 9px;cursor:pointer;font:600 11.5px/1 sans-serif;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.10)));
  color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-aud-test:hover{border-color:var(--crimson,var(--im-crimson,#bd1f46))}
`;ws={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8}});function Da(t){if(!(!t||!t.head))try{let e=t.getElementById(ja);if(e){e.textContent!==ar&&(e.textContent=ar);return}let i=t.createElement("style");i.id=ja,i.textContent=ar,t.head.appendChild(i)}catch{}}function qs(t){try{return t.localStorage.getItem(Ms)==="dark"?"dark":"light"}catch{return"light"}}function Ts(){let t=Kt()||{},e=t.世界&&t.世界.位置||{},i=String(e.小地点||"").trim();return i?"就在「"+i+"」扎营休整。":"就地扎营休整。"}function or(t){let e=Ts();return ve("camp"),typeof t=="function"?(t(e,"已填入扎营行动，可按需补充后发送"),e):(an(e,{提示:"已填入扎营行动，可按需补充后发送"}),e)}function _s(t){try{let e=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(e&&typeof e.getRandomValues=="function"){let i=new Uint32Array(1);return e.getRandomValues(i),i[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function Na(t){return t===100?"00":String(t).padStart(2,"0")}function zs(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function Ee(t,e,i){let n=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",e):t.createElement(e);return i&&Object.keys(i).forEach(function(s){n.setAttribute(s,String(i[s]))}),n}function Ba(t){let e=Ee(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return e.appendChild(Ee(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),e.appendChild(Ee(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),e.appendChild(Ee(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),e.appendChild(Ee(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),e.appendChild(Ee(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),e.appendChild(Ee(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),e.appendChild(Ee(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),e}function js(t){let e=Ee(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),i=Ee(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(n){i.appendChild(Ee(t,"line",{x1:n[0],y1:n[1],x2:n[2],y2:n[3]}))}),e.appendChild(i),e}function He(t){if(typeof gi=="function"){let e=gi;gi=null;try{e()}catch{}}try{let e=t&&t.getElementById?t.getElementById(mt):null;e&&e.parentNode&&e.parentNode.removeChild(e)}catch{}}function sr(t,e,i){let n=i||{},s=t||Xe(),o=e||se();Da(s),He(s);let r=s.createElement("div");r.id=mt,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",n.主题||qs(o));let d=s.createElement("div");d.className="qa-slip";let a=s.createElement("div");a.className="qa-sheen",d.appendChild(a);let v=s.createElement("div");v.className="qa-hd";let b=s.createElement("div");b.style.cssText="display:flex;align-items:center;gap:8px";let T=s.createElement("span");T.className="qa-badge",T.textContent="D100";let x=s.createElement("span");x.className="qa-tag",x.textContent="掷出中…",b.appendChild(T),b.appendChild(x);let V=s.createElement("button");V.type="button",V.className="qa-close",V.setAttribute("aria-label","关闭"),V.textContent="×",v.appendChild(b),v.appendChild(V),d.appendChild(v);let E=s.createElement("div");E.className="qa-stage",E.title="点击可跳过动画直接定格",E.appendChild(js(s));let M=s.createElement("div");M.className="qa-die-wrap";let X=Ba(s),O=s.createElement("span");O.className="qa-die-num",O.textContent="0",M.appendChild(X),M.appendChild(O);let R=s.createElement("div");R.className="qa-die-wrap";let et=Ba(s),ut=s.createElement("span");ut.className="qa-die-num",ut.textContent="0",R.appendChild(et),R.appendChild(ut),E.appendChild(M),E.appendChild(R),d.appendChild(E);let Et=s.createElement("div");Et.className="qa-ft";let nt=s.createElement("span");nt.className="qa-hint",nt.textContent="点骰面可跳过";let lt=s.createElement("div");lt.className="qa-acts";let kt=s.createElement("button");kt.type="button",kt.className="qa-btn",kt.textContent="填入";let A=s.createElement("button");A.type="button",A.className="qa-btn is-pri",A.textContent="再掷",lt.appendChild(kt),lt.appendChild(A),Et.appendChild(nt),Et.appendChild(lt),d.appendChild(Et),r.appendChild(d),s.body.appendChild(r);let g=0,f=0,k=[],L=null,q=!1,B=100,y="00",D=(()=>{try{return!!(o.matchMedia&&o.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),F=typeof o.setTimeout=="function"?o.setTimeout.bind(o):setTimeout,G=typeof o.clearTimeout=="function"?o.clearTimeout.bind(o):clearTimeout;function I(){if(typeof o.cancelAnimationFrame=="function"){if(g)try{o.cancelAnimationFrame(g)}catch{}if(f)try{o.cancelAnimationFrame(f)}catch{}}if(g=0,f=0,k.forEach(function(at){try{G(at)}catch{}}),k=[],L){try{typeof X.removeEventListener=="function"&&X.removeEventListener("animationend",L)}catch{}L=null}}function $(at){I(),q=!1;let ot=Na(at);y=ot,M.classList.remove("spin-l"),R.classList.remove("spin-r"),O.textContent=ot[0],ut.textContent=ot[1];let Lt=zs(at);d.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),Lt.cls&&d.classList.add(Lt.cls);let Rt=Lt.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof o.requestAnimationFrame=="function"?o.requestAnimationFrame(function(){d.classList.add(Rt)}):d.classList.add(Rt),x.textContent=Lt.text,x.style.color=Lt.color,nt.textContent="结果："+ot+(at===100?"（视作 100）":""),at<=5?ve("dice_crit"):at>=96?ve("dice_fumble"):ve("dice_hit")}function P(){I(),B=_s(o);let at=Na(B);if(d.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),M.classList.remove("spin-l"),R.classList.remove("spin-r"),D||typeof o.requestAnimationFrame!="function"){$(B);return}ve("dice_roll"),q=!0,x.textContent="掷出中…",x.style.color="var(--qa-cyan)",nt.textContent="点骰面可跳过",g=o.requestAnimationFrame(function(){g=0,f=o.requestAnimationFrame(function(){if(f=0,!!q){M.classList.add("spin-l"),R.classList.add("spin-r"),[55,125,205,295].forEach(function(ot){k.push(F(function(){q&&(O.textContent=String(Math.floor(Math.random()*10)),ut.textContent=String(Math.floor(Math.random()*10)))},ot))}),k.push(F(function(){q&&(O.textContent=at[0],ut.textContent=at[1])},390)),L=function(){q&&$(B)};try{typeof X.addEventListener=="function"&&X.addEventListener("animationend",L)}catch{}k.push(F(function(){q&&$(B)},690))}})})}function Q(){He(s)}let U=function(at){at.key==="Escape"&&(at.stopPropagation(),Q())};try{s.addEventListener("keydown",U)}catch{}return r.addEventListener("click",function(at){at.target===r&&Q()}),V.addEventListener("click",Q),E.addEventListener("click",function(){q&&$(B)}),A.addEventListener("click",P),kt.addEventListener("click",function(){q&&$(B);let at="（自掷 D100 = "+y+"）";typeof n.填入=="function"?n.填入(at,"已填入自掷结果："+y):an(at,{提示:"已填入自掷结果："+y}),Q()}),gi=function(){I();try{s.removeEventListener("keydown",U)}catch{}r.parentNode&&r.parentNode.removeChild(r)},P(),{关:Q,重掷:P}}function bi({doc:t,元素:e,清空:i,读池:n,掷一轮:s,订阅骰池:o,骰子已开:r}){Da(t);let d=e("div","dmk-pool-box"),a=e("div","dmk-pool-hd"),v=e("small"),b=e("button","dmk-pool-reroll","重摇本轮骰池");b.type="button",a.appendChild(v),a.appendChild(b),d.appendChild(a);let T=e("div");d.appendChild(T);function x(){i(T);let E=typeof r=="function"?!!r():!0;if(b.disabled=!E,!E){v.textContent="暗骰池已关闭",T.appendChild(e("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let M=typeof n=="function"?n():null,X=M&&Array.isArray(M.rolls)?M.rolls:[];if(!X.length){v.textContent="本轮尚未生成",T.appendChild(e("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}v.textContent="本轮 D"+(M.faces||100)+" × "+X.length+"（只读）";let O=e("div","dmk-pool-grid");X.forEach(function(R,et){let ut=e("div","dmk-pool-cell");ut.appendChild(e("span",null,"骰"+(et+1))),ut.appendChild(e("b",null,String(R))),O.appendChild(ut)}),T.appendChild(O)}b.addEventListener("click",function(){let E=typeof s=="function"?s():null;E&&ve("dice_pool"),x(),It(E?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),x();let V=typeof o=="function"?o(x):function(){};return{node:d,刷新:x,销毁:function(){try{V()}catch{}}}}function xi(t,e){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return or()},投掷:function(){return sr(e,t)}}}catch{}}function Ia(t,e){He(e);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var mt,ja,Ms,ar,gi,lr=me(()=>{on();Nn();mt="dmk-d100-pop",ja="dmk-quick-actions-css",Ms="dmk:theme",ar=`
#${mt}{
  --qa-bg:#ebeae6;--qa-card:#f6f5f1;--qa-head:#23272c;--qa-head-ink:#f5f4f0;
  --qa-ink:#1d2024;--qa-muted:#5c6166;--qa-line:rgba(29,32,36,.20);
  --qa-crimson:#bd1f46;--qa-gold:#a26e1c;--qa-crit-tag:#593e0e;
  --qa-gold-bg:linear-gradient(135deg,#f8e3a1 0%,#e8bc55 100%);
  --qa-fumble-bg:#962231;--qa-fumble-ink:#fff5f6;--qa-cyan:#24697d;
  --qa-die-fill:#f0eee8;--qa-die-facet:#e2dfd6;--qa-die-stroke:#23272c;
  --qa-d10-front:#f6f4ee;--qa-d10-ul:#eae7de;--qa-d10-ur:#e0dcd1;
  --qa-d10-ll:#d3cec2;--qa-d10-lr:#c5bfb2;--qa-d10-hi:rgba(255,255,255,.72);
  --qa-shadow:6px 6px 0 rgba(35,39,44,.28);
  position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;
  padding:max(16px,env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px))
          max(16px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px));
  background:rgba(10,14,18,.48);
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  box-sizing:border-box;
}
#${mt}[data-theme="dark"]{
  --qa-bg:#131b21;--qa-card:#1b262e;--qa-head:#0f151a;--qa-head-ink:#f2ede1;
  --qa-ink:#f2ede1;--qa-muted:#90a0a7;--qa-line:rgba(242,237,225,.20);
  --qa-crimson:#d6285a;--qa-gold:#e2a832;--qa-crit-tag:#fae6ad;
  --qa-gold-bg:linear-gradient(135deg,#5a4212 0%,#3a290b 100%);
  --qa-fumble-bg:#6f1826;--qa-fumble-ink:#fff2f4;--qa-cyan:#35bdf2;
  --qa-die-fill:#202d36;--qa-die-facet:#162027;--qa-die-stroke:#e2d8c3;
  --qa-d10-front:#263640;--qa-d10-ul:#1f2d36;--qa-d10-ur:#19252d;
  --qa-d10-ll:#131d24;--qa-d10-lr:#0e161c;--qa-d10-hi:rgba(242,237,225,.24);
  --qa-shadow:6px 6px 0 rgba(0,0,0,.48);
}
#${mt} *{box-sizing:border-box}
#${mt} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${mt} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${mt}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${mt} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${mt}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${mt} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${mt} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${mt} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${mt} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${mt} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${mt} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${mt} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${mt} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${mt} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${mt} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${mt} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${mt} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${mt} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${mt} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${mt} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${mt} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${mt} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${mt} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${mt} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${mt} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${mt} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${mt} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${mt} .qa-slip.is-crit .qa-die-num{color:#543400}
#${mt}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${mt} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
@keyframes qaSpinSvgL{
  0%{transform:translate3d(0,0,0) rotate(-360deg) scale3d(.92,.92,1)}
  24%{transform:translate3d(0,-11px,0) rotate(-175deg) scale3d(1.06,1.06,1)}
  56%{transform:translate3d(0,2px,0) rotate(-34deg) scale3d(1.02,.97,1)}
  78%{transform:translate3d(0,-3px,0) rotate(5deg) scale3d(1.01,1.01,1)}
  100%{transform:translate3d(0,0,0) rotate(0deg) scale3d(1,1,1)}
}
@keyframes qaSpinSvgR{
  0%{transform:translate3d(0,0,0) rotate(360deg) scale3d(.92,.92,1)}
  24%{transform:translate3d(0,-11px,0) rotate(175deg) scale3d(1.06,1.06,1)}
  56%{transform:translate3d(0,2px,0) rotate(34deg) scale3d(1.02,.97,1)}
  78%{transform:translate3d(0,-3px,0) rotate(-5deg) scale3d(1.01,1.01,1)}
  100%{transform:translate3d(0,0,0) rotate(0deg) scale3d(1,1,1)}
}
@keyframes qaNumHop{
  0%{opacity:.78;transform:translate3d(0,0,0)}
  24%{opacity:.78;transform:translate3d(0,-11px,0)}
  56%{opacity:.92;transform:translate3d(0,2px,0)}
  78%{opacity:1;transform:translate3d(0,-3px,0)}
  100%{opacity:1;transform:translate3d(0,0,0)}
}
#${mt} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${mt} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${mt} .qa-die-wrap.spin-l .qa-die-num,
#${mt} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${mt} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${mt} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${mt} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${mt} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${mt} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${mt} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${mt} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${mt} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${mt} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

/* ===== 设置页暗骰池预览（原生 / 沉浸共用） ===== */
.dmk-pool-box{
  display:flex;flex-direction:column;gap:8px;
  padding:8px 0 10px;border-bottom:1px solid var(--hairline,var(--im-outline-var,rgba(128,128,128,.2)));
}
.dmk-pool-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.dmk-pool-hd small{font:500 11.5px/1.3 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-pool-reroll{
  min-height:28px;padding:0 10px;font:700 11.5px/1 sans-serif;cursor:pointer;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:var(--im-ivory,var(--ink,#1d2024));
}
.dmk-pool-reroll:disabled{opacity:.42;cursor:not-allowed}
.dmk-pool-grid{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;
}
.dmk-pool-cell{
  display:flex;align-items:baseline;justify-content:space-between;gap:3px;
  padding:4px 6px;font-variant-numeric:tabular-nums;
  border:1px solid var(--hairline,var(--im-outline-var,rgba(128,128,128,.2)));
  background:var(--tint,var(--im-track-bg,rgba(128,128,128,.08)));
}
.dmk-pool-cell span{font:10.5px/1 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}
.dmk-pool-cell b{font:700 12.5px/1 ui-monospace,Consolas,monospace;color:var(--im-ivory,var(--ink,#1d2024))}
.dmk-pool-empty{font:12px/1.5 sans-serif;color:var(--im-muted,var(--ink-3,#5c6166));opacity:1}

@media(prefers-reduced-motion:reduce){
  #${mt} .qa-slip,#${mt} .qa-sheen,#${mt} .qa-rays,
  #${mt} .qa-die-svg,#${mt} .qa-die-num{animation:none !important;transition:none !important}
}
`;gi=null});function dr(t,e=0){return/^https?:\/\//.test(t)?t:(Oa[e]||Oa[0])+t}function Ra(t){let e=Pe[String(t||"").trim()];return!e||!Ns.has(e)?null:je+"file/manfan/"+e+".webp"}function Bn(t){let e=Fa[String(t||"").trim()];return e?je+"file/manfan/"+e+"-s.webp":null}function Dn(t){let e=Fa[String(t||"").trim()];return e?je+"file/manfan/"+e+".webp":null}var je,Oa,cr,Ne,Pe,Ns,Fa,Ye=me(()=>{je="https://cloudflare-imgbed-6au.pages.dev/",Oa=[je],cr={世界:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp",迷宫:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp"};Ne={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},Pe={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},Ns=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);Fa={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function re(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function gr(t,e,i=""){try{let n=re(t),s=n&&n.localStorage?n.localStorage.getItem(e):null;return s??i}catch{return i}}function Xa(t,e,i){try{let n=re(t);return!n||!n.localStorage?!1:(i===""||i===null||i===void 0?n.localStorage.removeItem(e):n.localStorage.setItem(e,String(i)),!0)}catch{return!1}}function mr(t){return gr(t,Bs,"0")==="1"}function pn(t){return gr(t,Ua,"1")!=="0"}function Rs(t,e){return Xa(t,Ua,e?"1":"0")}function pr(t){return gr(t,Ka,"0")==="1"}function Qa(t,e){return Xa(t,Ka,e?"1":"0")}function On(t){let e=re(t);return e&&typeof e.fetch=="function"?e.fetch.bind(e):typeof fetch=="function"?fetch:null}function Pa(t,e){let i=String(t||"");if(!i.startsWith("/"))return i;try{let n=typeof location<"u"?String(location.protocol||""):"",s=re(e),o=s&&s.location?String(s.location.origin||""):"";if(/^(about|blob):$/i.test(n)&&/^https?:\/\//i.test(o))return o+i}catch{}return i}function In(t){let e=String(t||"").trim();if(!e)return"";let i=e.split("#")[0].split("?")[0],n=i.match(/\/([^/]+)$/);return n?n[1]:i}function Fs(t,e=[],i){let n=String(t||"").trim(),s=[],o=d=>{let a=String(d||"").trim();a&&!s.includes(a)&&s.push(a)};if(!n)return s;let r=In(n);return mr(i)&&r&&o(Pa($a+r,i)),o(dr(n)),r&&ur.forEach(d=>o(d+un+"@main/"+vi+r)),Array.isArray(e)&&e.forEach(d=>{if(!d)return;let a=In(d);mr(i)&&a&&o(Pa($a+a,i)),o(dr(d)),a&&ur.forEach(v=>o(v+un+"@main/"+vi+a))}),s}function Ya(t){let e=re(t),i=e&&e.indexedDB?e.indexedDB:typeof indexedDB<"u"?indexedDB:null;return i&&typeof i.open=="function"?i:null}function Ge(t){if(Be)return Be;let e=Ya(t);return e?(Be=new Promise(i=>{try{let n=e.open(Ds,Is);n.onupgradeneeded=()=>{let s=n.result;s.objectStoreNames.contains("bundles")||s.createObjectStore("bundles",{keyPath:"key"}),s.objectStoreNames.contains("images")||s.createObjectStore("images",{keyPath:"key"})},n.onsuccess=()=>{let s=n.result;s&&(s.onversionchange=()=>{try{s.close()}catch{}Be=null},s.onclose=()=>{Be=null}),i(s)},n.onerror=()=>{Be=null,i(null)},n.onblocked=()=>{Be=null,i(null)}}catch{Be=null,i(null)}}),Be):Promise.resolve(null)}async function Ga(t,e){if(!t||!pn(e))return null;if(Ae.has(t))return Ae.get(t);let i=await Ge(e);return i?new Promise(n=>{try{let o=i.transaction("images","readonly").objectStore("images").get(t);o.onsuccess=()=>{let r=o.result;if(!r||!r.blob)return n(null);let d=re(e),a=d&&d.URL||URL;if(!a||typeof a.createObjectURL!="function")return n(null);let v=a.createObjectURL(r.blob);Ae.set(t,v),n(v)},o.onerror=()=>n(null)}catch{n(null)}}):null}function $s(t){let e=t instanceof Uint8Array?t:new Uint8Array(t),i=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),n=(R,et)=>R>>>et|R<<32-et,s=e.length,o=s*8,r=Math.ceil((s+9)/64)*64,d=new Uint8Array(r);d.set(e),d[s]=128;let a=new DataView(d.buffer);a.setUint32(r-8,Math.floor(o/4294967296),!1),a.setUint32(r-4,o>>>0,!1);let v=1779033703,b=3144134277,T=1013904242,x=2773480762,V=1359893119,E=2600822924,M=528734635,X=1541459225,O=new Uint32Array(64);for(let R=0;R<r;R+=64){for(let f=0;f<16;f++)O[f]=a.getUint32(R+f*4,!1);for(let f=16;f<64;f++){let k=n(O[f-15],7)^n(O[f-15],18)^O[f-15]>>>3,L=n(O[f-2],17)^n(O[f-2],19)^O[f-2]>>>10;O[f]=O[f-16]+k+O[f-7]+L>>>0}let et=v,ut=b,Et=T,nt=x,lt=V,kt=E,A=M,g=X;for(let f=0;f<64;f++){let k=n(lt,6)^n(lt,11)^n(lt,25),L=lt&kt^~lt&A,q=g+k+L+i[f]+O[f]>>>0,B=n(et,2)^n(et,13)^n(et,22),y=et&ut^et&Et^ut&Et,D=B+y>>>0;g=A,A=kt,kt=lt,lt=nt+q>>>0,nt=Et,Et=ut,ut=et,et=q+D>>>0}v=v+et>>>0,b=b+ut>>>0,T=T+Et>>>0,x=x+nt>>>0,V=V+lt>>>0,E=E+kt>>>0,M=M+A>>>0,X=X+g>>>0}return[v,b,T,x,V,E,M,X].map(R=>R.toString(16).padStart(8,"0")).join("")}async function br(t,e){try{let i=re(e),n=i&&i.crypto&&i.crypto.subtle||typeof crypto<"u"&&crypto.subtle;if(n&&typeof n.digest=="function"){let s=await n.digest("SHA-256",t);return Array.from(new Uint8Array(s)).map(o=>o.toString(16).padStart(2,"0")).join("")}}catch{}try{return $s(t)}catch{return null}}async function Vs(t){let e=new Map,i=await Ge(t);return i?new Promise(n=>{try{let o=i.transaction("images","readonly").objectStore("images").getAll();o.onsuccess=()=>{(Array.isArray(o.result)?o.result:[]).forEach(d=>{d&&d.key&&e.set(d.key,{sha256:String(d.sha256||"").toLowerCase(),size:Number(d.size)||0})}),n(e)},o.onerror=()=>n(e)}catch{n(e)}}):e}async function Hs(t,e){if(!t)return!1;let i=await Ge(e);return i?new Promise(n=>{try{let s=i.transaction("images","readwrite");s.objectStore("images").delete(t),s.oncomplete=()=>n(!0),s.onerror=()=>n(!1)}catch{n(!1)}}):!1}async function Wa(t,e){let i=await Ge(e);if(!i||!t||!t.key||!t.blob)return!1;let n=re(e);if(Ae.has(t.key)){let s=Ae.get(t.key);Ae.delete(t.key);try{(n&&n.URL||URL).revokeObjectURL(s)}catch{}}return new Promise(s=>{try{let o=i.transaction("images","readwrite"),r=o.objectStore("images");r.put(t),(()=>{let a=r.getAll();a.onsuccess=()=>{let v=Array.isArray(a.result)?a.result:[],b=v.reduce((T,x)=>T+(Number(x&&x.size)||x&&x.blob&&x.blob.size||0),0);if(v.length>Va||b>Ha){v.sort((x,V)=>(x.at||0)-(V.at||0));let T=v.length;for(let x of v){if(T<=Va&&b<=Ha)break;x&&x.key&&(r.delete(x.key),T-=1,b-=Number(x.size)||x.blob&&x.blob.size||0)}}}})(),o.oncomplete=()=>s(!0),o.onerror=()=>s(!1)}catch{s(!1)}})}async function Ps(t,e,i){if(!t||!e||!/^https?:\/\//i.test(e)||!pn(i))return;let n=re(i),s=On(n);if(!s)return;let o=In(t)||In(e),d=je&&String(e).startsWith(je)&&o?ur.map(a=>a+un+"@main/"+vi+o).concat([e]):[e];for(let a of d)try{let v=await s(a,{mode:"cors",credentials:"omit"});if(!v||!v.ok)continue;let b=await v.blob();if(!b||b.size<16||b.size>4*1024*1024)continue;let T="";if(typeof b.arrayBuffer=="function"){let x=await br(await b.arrayBuffer(),n);x&&(T=x)}await Wa({key:t,blob:b,sha256:T,url:a,size:b.size,at:Date.now()},n);return}catch{}}function Za(t,e,i){let n=t.raw?`${t.prefix}${un}/main/${e}`:`${t.prefix}${un}@main/${e}`;return i?`${n}?t=${Date.now()}`:n}async function Gs(t){let e=re(t),i=On(e);if(!i)return null;let s=(await Promise.all(ki.map(async(d,a)=>{let v=typeof AbortController=="function"?new AbortController:null,b=v?setTimeout(()=>v.abort(),4500):0;try{let T=await i(Za(d,Os,!0),{cache:"no-store",credentials:"omit",signal:v?v.signal:void 0});if(clearTimeout(b),!T||!T.ok)return null;let x=await T.json();if(x&&x.schema===1&&x.repo===un&&Array.isArray(x.files)&&x.files.length>0)return{idx:a,version:String(x.version||""),builtAt:Number(x.builtAt)||0,count:x.files.length,files:x.files,host:d}}catch{clearTimeout(b)}return null}))).filter(Boolean);if(!s.length)return null;s.sort((d,a)=>a.builtAt-d.builtAt||d.idx-a.idx);let o=s[0],r=s.filter(d=>d.builtAt===o.builtAt&&d.version===o.version&&d.count===o.count).map(d=>d.host);return{version:o.version,builtAt:o.builtAt,files:o.files,preferredHost:o.host,preferredHosts:r}}async function Us(t,e={}){let{onProgress:i=null,signal:n=null}=e,s=re(t),o=On(s);if(!o)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"当前环境无 fetch"};let r=await Gs(s);if(!r)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"素材清单暂不可达"};let d=r.files.length,a=Array.isArray(r.preferredHosts)&&r.preferredHosts.length?r.preferredHosts:[r.preferredHost],v=new Set(a.map(nt=>nt.prefix)),b=a.concat(ki.filter(nt=>!v.has(nt.prefix))),T=await Vs(s),x=[],V=0,E=0,M=0;for(let nt of r.files){if(!nt||!nt.file||!/^[0-9a-f]{64}$/i.test(String(nt.sha256||""))||!(Number(nt.bytes)>0)){M+=1;continue}let lt=String(nt.sha256).toLowerCase(),kt=T.get(nt.file);kt&&kt.sha256&&kt.sha256===lt?V+=1:x.push({file:nt.file,bytes:Number(nt.bytes),sha256:lt})}let X=V+M,O=()=>{typeof i=="function"&&i({done:X,total:d,skipped:V,downloaded:E,failed:M})};O();let R=0,et=4,ut=async()=>{for(;R<x.length;){if(n&&n.aborted)return;let nt=x[R++],lt=!1;for(let kt of b){if(n&&n.aborted)return;let A=Za(kt,vi+nt.file,!1),g=typeof AbortController=="function"?new AbortController:null,f=()=>{g&&g.abort()};n&&typeof n.addEventListener=="function"&&n.addEventListener("abort",f,{once:!0});let k=g?setTimeout(()=>g.abort(),1e4):0;try{let L=await o(A,{mode:"cors",credentials:"omit",signal:g?g.signal:void 0});if(clearTimeout(k),!L||!L.ok)continue;let q=await L.arrayBuffer(),B=new Uint8Array(q);if(B.byteLength!==nt.bytes)continue;let y=await br(B,s);if(y!==null&&y!==nt.sha256)continue;let D=s&&s.Blob||Blob,F=new D([B],{type:"image/webp"});if(await Wa({key:nt.file,blob:F,sha256:nt.sha256,url:A,size:B.byteLength,at:Date.now()},s)){lt=!0;break}}catch{clearTimeout(k)}finally{n&&typeof n.removeEventListener=="function"&&n.removeEventListener("abort",f)}}lt?E+=1:M+=1,X+=1,O()}};if(x.length>0&&!(n&&n.aborted)){let nt=[];for(let lt=0;lt<Math.min(et,x.length);lt++)nt.push(ut());await Promise.all(nt)}let Et=!!(n&&n.aborted);return{ok:!Et&&M===0,total:d,skipped:V,downloaded:E,failed:M,aborted:Et,version:r.version}}function Le(t,e,i={}){let{额外备用:n=[],回调失败:s=null,回调成功:o=null,win:r=null}=i;if(!t)return;let d=Fs(e,n,r);if(!d.length){typeof s=="function"&&s();return}let a=In(e)||String(e),v=0,b=!1,T=!1,x=!1,V=String(Date.now())+":"+Math.random().toString(36).slice(2,7);t._dmkImgTok=V;let E=()=>{t._dmkImgTok!==V||x||(x=!0,typeof s=="function"&&s())},M=()=>{if(!(t._dmkImgTok!==V||x)){if(v+=1,v<d.length){t.src=d[v];return}if(!T&&pn(r)){T=!0,Ga(a,r).then(X=>{t._dmkImgTok!==V||x||(X?(b=!0,t.src=X):E())});return}E()}};if(t.onerror=()=>{if(!(t._dmkImgTok!==V||x)){if(b){if(b=!1,Ae.delete(a),Hs(a,r),T){E();return}T=!0,v=0,t.src=d[0];return}M()}},t.onload=()=>{t._dmkImgTok===V&&(x=!0,typeof o=="function"&&o(t.src),!b&&/^https?:\/\//i.test(String(t.src||""))&&pn(r)&&Ps(a,t.src,r))},pn(r)&&!mr(r)){let X=Ae.get(a);if(X){b=!0,t.src=X;return}if(Ya(r)){Ga(a,r).then(O=>{t._dmkImgTok!==V||x||(O?(b=!0,t.src=O):(T=!0,t.src=d[0]))});return}}t.src=d[0]}async function Ks(t,e){let i=re(e),n=On(i);if(!n)return null;let o=(await Promise.all(ki.map(async(a,v)=>{let b=a.raw?`${a.prefix}${t}/main/dist/manifest.json?t=${Date.now()}`:`${a.prefix}${t}@main/dist/manifest.json?t=${Date.now()}`,T=typeof AbortController=="function"?new AbortController:null,x=T?setTimeout(()=>T.abort(),4e3):0;try{let V=await n(b,{cache:"no-store",credentials:"omit",signal:T?T.signal:void 0});if(clearTimeout(x),!V||!V.ok)return null;let E=await V.json(),M=E&&E.artifacts&&E.artifacts.manfan;if(E&&E.schema===1&&E.repo===t&&M&&/^[0-9a-f]{64}$/i.test(String(M.sha256||"")))return{idx:v,version:String(E.version||""),sha256:String(M.sha256).toLowerCase(),bytes:Number(M.bytes)||0,builtAt:Number(E.builtAt)||0,file:String(M.file||"dist/manfan.bundle.js"),hostObj:a,host:a.prefix}}catch{clearTimeout(x)}return null}))).filter(Boolean);if(!o.length)return null;o.sort((a,v)=>v.builtAt-a.builtAt||a.idx-v.idx);let r=o[0],d=o.filter(a=>a.sha256===r.sha256&&a.builtAt===r.builtAt).map(a=>a.hostObj);return{version:r.version,sha256:r.sha256,bytes:r.bytes,builtAt:r.builtAt,file:r.file,host:r.host,freshHosts:d}}function hr(t){let e={},i=n=>{!n||typeof n!="object"||Object.keys(n).forEach(s=>{n[s]&&(e[s]=n[s])})};try{typeof window<"u"&&window.__DMK_VERSIONS__&&i(window.__DMK_VERSIONS__)}catch{}try{let n=re(t);n&&n.__DMK_VERSIONS__&&i(n.__DMK_VERSIONS__)}catch{}return e}async function Ja(t,e){let i=await Ge(e);return!i||!t?null:new Promise(n=>{try{let o=i.transaction("bundles","readonly").objectStore("bundles").get(t);o.onsuccess=()=>{let r=o.result;if(!r||!r.sha256){n(null);return}n({repo:t,version:String(r.version||"未知"),sha256:String(r.sha256).toLowerCase(),bytes:r.bytes&&r.bytes.byteLength||0,builtAt:Number(r.builtAt)||0,source:"idb-cached"})},o.onerror=()=>n(null)}catch{n(null)}})}async function to(t){let e=re(t),i=hr(e),n=[];for(let s of fr){let o=i[s.repo]||null;if(!o||!o.sha256){let a=await Ja(s.repo,e);a&&a.sha256&&(o=a)}let r=await Ks(s.repo,e),d="unreachable";r&&(!o||!o.sha256?d="unknown-local":String(o.sha256).toLowerCase()===r.sha256?d="latest":d="update"),n.push({repo:s.repo,label:s.label,localVersion:o?String(o.version||"未知"):"未登记",localSha:o&&o.sha256?String(o.sha256).slice(0,7):"—",localSource:o?String(o.source||""):"",remoteVersion:r?r.version||"未知":"—",remoteSha:r?r.sha256.slice(0,7):"—",remoteFullSha:r?r.sha256:"",remoteBytes:r?r.bytes:0,remoteBuiltAt:r?r.builtAt:0,remoteFile:r?r.file:"dist/manfan.bundle.js",freshHosts:r?r.freshHosts:[],status:d})}return{ok:n.some(s=>s.status!=="unreachable"),items:n}}async function Xs(t,e){let i=await Ge(e);return!i||!t||!t.key||!t.bytes?!1:new Promise(n=>{try{let s=i.transaction("bundles","readwrite");s.objectStore("bundles").put(t),s.oncomplete=()=>n(!0),s.onerror=()=>n(!1)}catch{n(!1)}})}async function Qs(t,e){let i=re(t),n=On(i);if(!n)return{ok:!1,updated:0,failed:0,results:[],error:"当前环境无 fetch"};let o=(Array.isArray(e)?e:(await to(i)).items).filter(v=>v&&v.status==="update"&&v.remoteFullSha&&v.remoteBytes>0);if(!o.length)return{ok:!0,updated:0,failed:0,results:[]};let r=0,d=0,a=[];for(let v of o){let b=new Set,T=[],x=M=>{M&&!b.has(M.prefix)&&(b.add(M.prefix),T.push(M))};Array.isArray(v.freshHosts)&&v.freshHosts.forEach(x),ki.forEach(x);let V=v.remoteFile||"dist/manfan.bundle.js",E=!1;for(let M of T){let X=M.raw?`${M.prefix}${v.repo}/main/${V}?t=${Date.now()}`:`${M.prefix}${v.repo}@main/${V}?t=${Date.now()}`,O=typeof AbortController=="function"?new AbortController:null,R=O?setTimeout(()=>O.abort(),8e3):0;try{let et=await n(X,{cache:"no-store",credentials:"omit",signal:O?O.signal:void 0});if(clearTimeout(R),!et||!et.ok)continue;let ut=new Uint8Array(await et.arrayBuffer());if(ut.byteLength!==v.remoteBytes)continue;let Et=await br(ut,i);if(!Et||Et!==v.remoteFullSha.toLowerCase())continue;if(await Xs({key:v.repo,version:v.remoteVersion,sha256:Et,builtAt:v.remoteBuiltAt||0,bytes:ut,at:Date.now()},i)){E=!0;break}}catch{clearTimeout(R)}}E?r+=1:d+=1,a.push({repo:v.repo,label:v.label,ok:E,version:v.remoteVersion,sha:v.remoteSha})}return{ok:d===0,updated:r,failed:d,results:a}}async function Ys(t){let e=re(t);Qa(e,!1);let i=await Ge(e);return i?(await new Promise(n=>{try{let s=i.transaction("bundles","readwrite");s.objectStore("bundles").clear(),s.oncomplete=()=>n(),s.onerror=()=>n()}catch{n()}}),{ok:!0,idb:!0}):{ok:!0,idb:!1}}async function Ws(t){let e=re(t),i=0;Ae.forEach(s=>{try{(e&&e.URL||URL).revokeObjectURL(s),i+=1}catch{}}),Ae.clear();try{e&&e.localStorage&&["dmk:cdn:frontend","dmk:cdn:jinshouzhi","dmk:cdn:setup","dmk:cdn:mvu","dmk:cdn:mvu_zod"].forEach(s=>{e.localStorage.removeItem(s)})}catch{}let n=await Ge(e);return n?(await new Promise(s=>{try{let o=n.transaction(["bundles","images"],"readwrite");o.objectStore("bundles").clear(),o.objectStore("images").clear(),o.oncomplete=()=>s(),o.onerror=()=>s()}catch{s()}}),{ok:!0,idb:!0,revoked:i}):{ok:!0,idb:!1,revoked:i}}function yi({doc:t,元素:e,提示:i,win:n}){let s=re(n),o=e("div","dmk-ar-box");o.style.cssText="display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;";let r=e("div","dmk-ar-hd");r.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";let d=e("b",null,"离线资源与更新");d.style.cssText="font-size:12.5px;letter-spacing:.04em;",r.appendChild(d);let a="min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;",v=e("div","dmk-ar-hd-btns");v.style.cssText="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;";let b=e("button","dmk-ar-btn dmk-ar-upgrade","升级到最新版");b.type="button",b.style.cssText=a+"display:none;border-color:var(--ok,var(--im-ok,#2b6b3e));color:var(--ok,var(--im-ok,#2b6b3e));";let T=e("button","dmk-ar-btn","检查更新");T.type="button",T.style.cssText=a,v.appendChild(b),v.appendChild(T),r.appendChild(v),o.appendChild(r);let x=e("div","dmk-ar-vers");x.style.cssText="display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;";let V={},E=null,M=f=>{for(;x.firstChild;)x.removeChild(x.firstChild);if(f&&f.length){let L=pr(s);f.forEach(q=>{let B=q.status==="latest"?"已最新":q.status==="upgraded"?`已写入新版 ${q.remoteVersion} (${q.remoteSha})，刷新生效`:q.status==="update"?L?`有新版 ${q.remoteVersion} (${q.remoteSha})，刷新生效`:`有新版 ${q.remoteVersion} (${q.remoteSha})，点「升级到最新版」写入`:q.status==="unknown-local"?`远端 ${q.remoteVersion} (${q.remoteSha})`:"远端不可达",y=q.localSource?` · ${q.localSource}`:"",D=e("div",null,`${q.label}：${q.localVersion} (${q.localSha}${y}) · ${B}`);x.appendChild(D)});return}let k=hr(s);fr.forEach(L=>{let q=k[L.repo]||V[L.repo]||null,B=q?`${L.label}：${q.version||"未知"} (${String(q.sha256||"").slice(0,7)||"—"}${q.source?" · "+q.source:""})`:`${L.label}：未登记（当前页面未运行该组件或无本地缓存）`;x.appendChild(e("div",null,B))})};M(null),o.appendChild(x),Promise.all(fr.map(async f=>{let k=hr(s);if(k[f.repo]&&k[f.repo].sha256)return!1;let L=await Ja(f.repo,s);return L&&L.sha256?(V[f.repo]=L,!0):!1})).then(f=>{!E&&f.some(Boolean)&&M(null)}).catch(()=>{}),T.addEventListener("click",async()=>{T.disabled=!0,T.textContent="检查中…";try{let f=await to(s);E=f.items,M(f.items);let k=f.items.some(L=>L.status==="update");b.style.display=k?"inline-flex":"none",typeof i=="function"&&i(k?pr(s)?"发现组件新版本，点「升级到最新版」或刷新页面即可切换":"发现组件新版本，点「升级到最新版」后刷新生效":f.ok?"已核对远端清单":"远端清单暂不可达")}finally{T.disabled=!1,T.textContent="检查更新"}}),b.addEventListener("click",async()=>{b.disabled=!0,T.disabled=!0,b.textContent="升级中…";try{let f=await Qs(s,E);if(f.updated>0&&f.failed===0){if(b.style.display="none",Array.isArray(E)){let k=new Set(f.results.filter(L=>L.ok).map(L=>L.repo));E=E.map(L=>k.has(L.repo)?Object.assign({},L,{status:"upgraded"}):L),M(E)}typeof i=="function"&&i(`已下载并验签 ${f.updated} 个组件，刷新网页即生效`)}else f.updated>0?typeof i=="function"&&i(`已更新 ${f.updated} 个组件，另有 ${f.failed} 个失败，可重试`):typeof i=="function"&&i(f.error||"升级失败（远端不可达或验签未通过），请稍后重试")}finally{b.disabled=!1,T.disabled=!1,b.textContent="升级到最新版"}});let X=(f,k,L)=>{let q=!!f,B=e("div","dmk-ar-toggle");B.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;";let y=e("button","dmk-ar-switch");y.type="button",y.setAttribute("role","switch"),y.setAttribute("aria-label",k);let D=e("span","dmk-ar-knob"),F=()=>{y.setAttribute("aria-checked",q?"true":"false"),y.style.cssText="width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;"+(q?"background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));":"background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));"),D.style.cssText="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;"+(q?"left:20px;background:#fff;":"left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));")};y.appendChild(D),F();let G=()=>{q=!q,F(),L(q)};y.addEventListener("click",$=>{$&&typeof $.stopPropagation=="function"&&$.stopPropagation(),G()});let I=e("span",null,k);return I.style.cssText="user-select:none;line-height:1.3;",I.addEventListener("click",G),B.appendChild(y),B.appendChild(I),B},O=e("div","dmk-ar-row");O.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let R=X(pr(s),"自动更新脚本（关闭即锁定当前版本）",f=>{Qa(s,f),E&&M(E),typeof i=="function"&&i(f?"已开启自动更新脚本：下次刷新将自动拉取最新版":"已锁定当前脚本版本：仅手动点「升级到最新版」才会更新")}),et=e("button","dmk-ar-btn dmk-ar-rollback","退回卡内版本");et.type="button",et.style.cssText=a,et.title="关闭自动更新并清除已升级脚本缓存（保留已缓存图片），刷新后恢复卡内锁定版本",et.addEventListener("click",async()=>{et.disabled=!0,await Ys(s),E=null,Object.keys(V).forEach(f=>{delete V[f]}),M(null),b.style.display="none",et.disabled=!1,typeof i=="function"&&i("已清除脚本缓存并锁定版本（图片缓存保留），刷新页面即退回卡内版本")}),O.appendChild(R),O.appendChild(et),o.appendChild(O);let ut=e("div","dmk-ar-row");ut.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let Et=X(pn(s),"图片离线缓存（IndexedDB）",f=>{Rs(s,f),typeof i=="function"&&i(f?"已开启图片离线缓存":"已关闭图片离线缓存")}),nt=e("button","dmk-ar-btn","清空离线缓存");nt.type="button",nt.style.cssText=a,nt.addEventListener("click",async()=>{nt.disabled=!0,await Ws(s),nt.disabled=!1,typeof i=="function"&&i("已清空离线脚本、图片缓存与镜像测速记忆")}),ut.appendChild(Et),ut.appendChild(nt),o.appendChild(ut);let lt=e("div","dmk-ar-row");lt.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let kt=e("span","dmk-ar-note","增量同步自 st-assets，不消耗主图床额度");kt.style.cssText="font-size:11px;opacity:.78;line-height:1.4;flex:1 1 180px;min-width:0;";let A=e("button","dmk-ar-btn","一键离线缓存");A.type="button",A.style.cssText=a;let g=null;return A.addEventListener("click",async()=>{if(g){g.abort(),A.textContent="正在停止…";return}let f=typeof AbortController=="function"?new AbortController:null;g=f,A.textContent="停止缓存",kt.textContent="正在读取素材清单…";try{let k=await Us(s,{signal:f?f.signal:void 0,onProgress:({done:L,total:q,skipped:B,downloaded:y,failed:D})=>{kt.textContent=`缓存中 ${L}/${q}（跳过 ${B}，下载 ${y}${D?`，失败 ${D}`:""}）…`}});if(k.error)kt.textContent=k.error,typeof i=="function"&&i(k.error);else if(k.aborted)kt.textContent=`已暂停（已下载 ${k.downloaded}，跳过 ${k.skipped}）`,typeof i=="function"&&i("已停止离线缓存，下次点会跳过已完成项");else{let L=k.failed?`缓存完成 ${k.downloaded+k.skipped}/${k.total}（失败 ${k.failed}，可重试续传）`:`已离线缓存 ${k.total}/${k.total}（下载 ${k.downloaded}，跳过 ${k.skipped}）`;kt.textContent=L,typeof i=="function"&&i(L)}}finally{g=null,A.textContent="一键离线缓存"}}),lt.appendChild(kt),lt.appendChild(A),o.appendChild(lt),o}var $a,Bs,Ua,Ka,Ds,Is,Va,Ha,un,vi,Os,ur,ki,fr,Ae,Be,wi=me(()=>{Ye();$a="/user/files/manfan/",Bs="dmk:localPack",Ua="dmk:imgCache",Ka="dmk:autoUpdate",Ds="dmk-asset-cache-v1",Is=1,Va=200,Ha=45*1024*1024,un="azoth8010/st-assets",vi="cards/manfan/files/",Os="cards/manfan/manifest.json",ur=["https://testingcf.jsdelivr.net/gh/","https://gcore.jsdelivr.net/gh/","https://cdn.jsdelivr.net/gh/","https://fastly.jsdelivr.net/gh/"],ki=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],fr=[{repo:"azoth8010/st-frontend",label:"前端外壳"},{repo:"azoth8010/jinshouzhi",label:"金手指"},{repo:"azoth8010/st-setup",label:"建档向导"}],Ae=new Map,Be=null});function ro(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Zs(t){let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return(e>>>0).toString(36)}function ke(t){let e=String(t||"").trim();return e&&(/^https?:\/\//i.test(e)||/^\/(?!\/)/.test(e)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(e))?e:""}function fn(t){let e=String(t||"").trim();if(!e||eo.has(e))return"";if(Pe&&Object.prototype.hasOwnProperty.call(Pe,e)){let i=String(Pe[e]||"").trim();if(i&&!eo.has(i))return i}return e}function Js(t){try{let e=ro(t),i=e&&e.localStorage?e.localStorage.getItem(xr):null;return typeof i=="string"?i:""}catch{return""}}function yr(t){let e=Js(t);if(e===vr)return e;vr=e,kr=e?Zs(e):"0";let i=Object.create(null);if(e)try{let n=JSON.parse(e);n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).forEach(s=>{let o=fn(s),r=ke(n[s]);o&&r&&(i[o]=r)})}catch{}return Rn=i,e}function ao(t,e){let i=ro(t),n=Object.create(null);Object.keys(e||{}).forEach(r=>{let d=fn(r),a=ke(e[r]);d&&a&&(n[d]=a)});let o=Object.keys(n);try{i&&i.localStorage&&(o.length>0?i.localStorage.setItem(xr,JSON.stringify(n)):i.localStorage.removeItem(xr))}catch{}vr=null,Rn=Object.create(null),kr="0",io+=1;try{if(i&&typeof i.dispatchEvent=="function"){let r=i.Event||Event;i.dispatchEvent(new r(We))}}catch{}}function oo(t){yr(t);let e=Object.create(null);return Object.keys(Rn).forEach(i=>{e[i]=Rn[i]}),e}function tl(t,e){let i=fn(t);return i?(yr(e),Rn[i]||""):""}function Ci(t){let e=yr(t);return String(io)+":"+(e?e.length+":"+kr:"0")}function so(t,e,i){let n=fn(t);if(!n)return{ok:!1,key:"",url:"",reason:"empty-name"};let s=String(e||"").trim();if(!s)return Ei(t,i),{ok:!0,key:n,url:""};let o=ke(s);if(!o)return{ok:!1,key:n,url:"",reason:"invalid-url"};let r=oo(i);return r[n]=o,ao(i,r),{ok:!0,key:n,url:o}}function Ei(t,e){let i=fn(t);if(!i)return{ok:!1,key:"",changed:!1};let n=oo(e),s=Object.prototype.hasOwnProperty.call(n,i);return s&&(delete n[i],ao(e,n)),{ok:!0,key:i,changed:s}}function wr(t,e){let i=fn(t),n=tl(t,e),s=Ra(t)||"";return{key:i,customUrl:n,defaultUrl:s,url:n||s||"",isCustom:!!n}}function Si({容器:t,名:e,元素:i,清空:n,win:s,挂载弹性图:o,loading:r="lazy"}){let d=wr(e,s),a=String(e||"？").slice(0,1),v=()=>{n(t),t.textContent=a},b=T=>{let x=i("img");x.alt=String(e||""),x.loading=r,x.decoding="async",x.setAttribute("data-avatar-source","default"),n(t),t.appendChild(x),o(x,T,{回调失败:v,win:s})};if(d.isCustom){let T=i("img");T.alt=String(e||""),T.loading=r,T.decoding="async",T.referrerPolicy="no-referrer",T.setAttribute("data-avatar-source","custom");let x=!1,V=()=>{x||(x=!0,d.defaultUrl?b(d.defaultUrl):v())};return T.onerror=V,T.addEventListener("error",V),n(t),t.appendChild(T),T.src=d.customUrl,d}return d.defaultUrl?(b(d.defaultUrl),d):(v(),d)}var xr,We,no,eo,io,vr,Rn,kr,Fn=me(()=>{Ye();xr="dmk:npcAvatars",We="mz-npc-avatar-change",no="仅存于当前浏览器本地，作者无法查看且不知情；本卡不含原作官方头像，请自行确认所用图片的合规性。",eo=new Set(["__proto__","constructor","prototype"]),io=0,vr=null,Rn=Object.create(null),kr="0"});function Li(t){let{root:e,元素:i,清空:n}=t,s=null;function o(){s&&s.parentNode&&s.parentNode.removeChild(s),s=null}function r(d,a){o(),ve("card_open");let v=a&&typeof a.url=="string"&&a.url?a.url:"",b=v||Dn(d),T=v?"":Bn(d);s=i("div","dmk-lightbox"),s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-label",d),s.addEventListener("click",function(et){et.target===s&&o()});let x=i("div","dmk-lb-card"),V=i("div","dmk-lb-hd"),E=i("div");E.appendChild(i("b",null,d));let M=[];a&&a.best&&M.push(a.best+"★"),a&&a.times&&M.push("做过 "+a.times+" 次"),a&&a.firstDate&&M.push(a.firstDate),M.length&&E.appendChild(i("small",null,M.join(" · ")));let X=i("button","dmk-lb-x");X.setAttribute("aria-label","关闭大图");let O=i("span");O.style.display="inline-flex",O.innerHTML=lo,O.firstChild&&X.appendChild(O.firstChild),X.addEventListener("click",o),V.appendChild(E),V.appendChild(X);let R=i("div","dmk-lb-img");if(b||T){let et=i("img");et.alt=d,et.decoding="async",Le(et,b||T,{额外备用:T?[T]:[],回调失败:function(){n(R),R.appendChild(i("div","dmk-lb-err","原图加载失败"))}}),R.appendChild(et)}else R.appendChild(i("div","dmk-lb-err","暂无对应菜图"));x.appendChild(V),x.appendChild(R),s.appendChild(x),e.appendChild(s)}return{开灯箱:r,关灯箱:o,已开:function(){return!!s}}}function Mi(t){let{win:e,容器:i,状态:n,请求渲染:s,切页:o,元素:r,清空:d,开灯箱:a}=t,v=t.根容器||i,b=null;function T(){b&&b.parentNode&&b.parentNode.removeChild(b),b=null}function x(){return!!b}function V(A){T();let g=wr(A,e),f=g.isCustom?"已自定义":g.defaultUrl?"内置默认图":"首字占位";b=r("div","dmk-ava-scrim dmk-pages-scope"),b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","自定义角色头像"),b.addEventListener("click",function(m){m.target===b&&T()});let k=r("div","dmk-ava-card"),L=r("div","dmk-ava-hd"),q=r("div");q.appendChild(r("b",null,String(A)+" · 自定义头像")),q.appendChild(r("small",null,"当前："+f));let B=r("button","dmk-lb-x");B.type="button",B.setAttribute("aria-label","关闭编辑框");let y=r("span");y.style.display="inline-flex",y.innerHTML=lo,y.firstChild&&B.appendChild(y.firstChild),B.addEventListener("click",T),L.appendChild(q),L.appendChild(B);let D=r("div","dmk-ava-bd"),F=r("div","dmk-ava-top"),G=r("div","dmk-ava-prev"),I=r("div","dmk-ava-meta");I.appendChild(r("div",null,"输入图片地址（支持 https://、http://、/相对路径 或 data:image/）。"));let $=r("div","dmk-ava-status","");I.appendChild($),F.appendChild(G),F.appendChild(I),D.appendChild(F);let P=0;function Q(m,w){$.textContent=m||"",$.className="dmk-ava-status"+(w?" "+w:"")}function U(){if(d(G),g.defaultUrl){let m=r("img");m.alt=String(A),m.decoding="async",Le(m,g.defaultUrl,{回调失败:function(){d(G),G.textContent=String(A||"？").slice(0,1)},win:e}),G.appendChild(m)}else G.textContent=String(A||"？").slice(0,1)}function at(m){let w=++P,C=String(m||"").trim();if(!C){U(),Q(g.defaultUrl?"当前留空，保存后将使用内置默认图":"当前留空，保存后将显示首字占位","");return}let H=ke(C);if(!H){U(),Q("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/","is-err");return}let Y=r("img");Y.alt=String(A),Y.decoding="async",Y.referrerPolicy="no-referrer",Y.setAttribute("data-avatar-source","custom-preview");let pt=!1,K=function(){w!==P||pt||(pt=!0,U(),Q("图片加载失败，保存后显示时将自动回退默认图或首字","is-err"))},bt=function(){w!==P||pt||(pt=!0,Q("预览正常","is-ok"))};Y.onerror=K,Y.addEventListener("error",K),Y.onload=bt,Y.addEventListener("load",bt),d(G),G.appendChild(Y),Y.src=H,Q("正在加载预览…","")}let ot=r("input","dmk-ava-url");ot.type="text",ot.inputMode="url",ot.placeholder="https://.../avatar.webp 或 /user/images/npc.png",ot.value=g.customUrl,ot.setAttribute("aria-label","角色头像图片地址"),ot.addEventListener("input",function(){at(ot.value)});let Lt=r("div","dmk-ava-acts"),Rt=r("button","dmk-btn is-ghost dmk-ava-reset","恢复默认");Rt.type="button",Rt.addEventListener("click",function(){Ei(A,e).changed?(T(),It("已恢复「"+A+"」默认头像")):(ot.value="",at(""),It("当前已为默认头像"))});let Mt=r("button","dmk-btn dmk-ava-save","保存");Mt.type="button";function u(){let m=String(ot.value||"").trim();if(!m){Ei(A,e),T(),It("已恢复「"+A+"」默认头像");return}if(!so(A,m,e).ok){Q("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/","is-err"),It("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}T(),It("已保存「"+A+"」自定义头像")}Mt.addEventListener("click",u),ot.addEventListener("keydown",function(m){m.key==="Enter"&&!m.isComposing&&(m.preventDefault(),u())}),Lt.appendChild(Rt),Lt.appendChild(Mt),D.appendChild(ot),D.appendChild(Lt),D.appendChild(r("p","dmk-ava-notice",no)),k.appendChild(L),k.appendChild(D),b.appendChild(k),v.appendChild(b),at(g.customUrl)}function E(A,g,f){let k=r("div","dmk-rh"),L=r("h3",f?"is-"+f:"",A);return k.appendChild(L),g!=null&&g!==""&&k.appendChild(r("small",null,g)),k}function M(A,g,f){let k=r("div","dmk-row");return A!=null&&k.appendChild(r("span","k",A)),k.appendChild(r("span",f||"v",g===""||g===null||g===void 0?"—":g)),k}function X(A,g,f){let k=r("div","dmk-mtabs");return A.forEach(function(L){let q=r("button","dmk-mtab",L);q.setAttribute("aria-selected",String(g===L)),q.addEventListener("click",function(){f(L)}),k.appendChild(q)}),k}function O(A){let g=["体魄","敏捷","学识","洞察","意志","魅力"],f=g.map(function(F){let G=Number(A&&A[F]);return isFinite(G)?G:0}),k=120,L=78;function q(F,G){let I=(-90+F*60)*Math.PI/180,$=L*Math.max(0,Math.min(100,G))/100;return[k+Math.cos(I)*$,k+Math.sin(I)*$]}let B='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(F){let G=g.map(function(I,$){let P=q($,F);return P[0].toFixed(1)+","+P[1].toFixed(1)}).join(" ");B+='<polygon points="'+G+'" fill="none" stroke="var('+(F===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),g.forEach(function(F,G){let I=q(G,100);B+='<line x1="'+k+'" y1="'+k+'" x2="'+I[0].toFixed(1)+'" y2="'+I[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let y=f.map(function(F,G){let I=q(G,F);return I[0].toFixed(1)+","+I[1].toFixed(1)}).join(" ");B+='<polygon points="'+y+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',f.forEach(function(F,G){let I=q(G,F);B+='<rect x="'+(I[0]-3.5).toFixed(1)+'" y="'+(I[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+I[0].toFixed(1)+" "+I[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),g.forEach(function(F,G){let I=(-90+G*60)*Math.PI/180,$=k+Math.cos(I)*(L+20),P=k+Math.sin(I)*(L+20),Q=Math.abs(Math.cos(I))<.2?"middle":Math.cos(I)>0?"start":"end";B+='<text x="'+$.toFixed(1)+'" y="'+(P+4).toFixed(1)+'" text-anchor="'+Q+'" font-size="13" font-weight="700" fill="var(--ink)">'+F+"</text>"}),B+="</svg>";let D=r("div","dmk-radar");return D.innerHTML=B,D}function R(A,g,f,k,L){let q=r("div","dmk-vt "+(k||"")),B=r("span","lb",A);L&&B.appendChild(r("em","w","低"));let y=r("span","tr"),D=r("i");D.style.width=(f>0?Math.max(0,Math.min(100,g/f*100)):0)+"%",y.appendChild(D);let F=r("span","n",Math.max(0,Math.round(g))+"/"+Math.max(0,Math.round(f)));return q.appendChild(B),q.appendChild(y),q.appendChild(F),q}function et(A){let g=r("button","dmk-avatar is-editable");g.type="button",g.title="点击自定义头像",g.setAttribute("aria-label","自定义 "+String(A)+" 的头像"),g.setAttribute("data-npc-name",String(A));let f=r("span","dmk-ava-media"),k=Si({容器:f,名:A,元素:r,清空:d,win:e,挂载弹性图:Le,loading:"lazy"});g.setAttribute("data-npc-key",k.key||""),g.setAttribute("data-custom",k.isCustom?"1":"0"),g.appendChild(f);let L=r("span","dmk-ava-badge",k.isCustom?"自定义":"换图");return L.setAttribute("aria-hidden","true"),g.appendChild(L),g.addEventListener("click",function(){V(A)}),g}function ut(A){let g=A.玩家,f=g.生命;i.appendChild(X(["状态","装备·技能","里程碑"],n.手机玩家页,function(w){n.手机玩家页=w,i.scrollTop=0,s()}));let k=r("div","dmk-pl"),L=r("div","dmk-zone dmk-pl-id"+(n.手机玩家页!=="状态"?" dmk-hide-m":""));L.appendChild(E("档案",ni(A.世界.时刻))),L.appendChild(M("种族",g.身份.种族+(g.身份.年龄?" · "+g.身份.年龄+" 岁":""))),L.appendChild(M("战斗",g.身份.战斗职业)),L.appendChild(M("生活",g.身份.生活职业)),g.身份.副业&&L.appendChild(M("副业",g.身份.副业)),L.appendChild(M("金钱",g.金钱+" G","val")),g.欲念&&L.appendChild(M("欲念",g.欲念)),L.appendChild(M("位置",fa(A.世界)+(A.世界.天气?" · "+A.世界.天气:"")));let q=r("div","dmk-vt-list"),B=f.最大HP>0&&f.当前HP/f.最大HP<.3;q.appendChild(R("HP",f.当前HP,f.最大HP,B?"low":"hp",B)),f.最大MP>0&&q.appendChild(R("MP",f.当前MP,f.最大MP,"mp",!1)),q.appendChild(R("饱食",A.饱食度,100,A.饱食度<30?"low":"ok",A.饱食度<30)),q.appendChild(R("士气",A.士气,100,A.士气<30?"low":"ok",A.士气<30)),L.appendChild(q);let y=r("div","dmk-zone dmk-pl-ail"+(n.手机玩家页!=="状态"?" dmk-hide-m":"")),D=g.状态.异常||{},F=Object.keys(D);g.状态.体虚&&F.unshift("体虚"),y.appendChild(E("状态异常",Object.keys(D).length+" / 8"+(g.状态.体虚?" · 含体虚":"")));let G=r("div","dmk-chips");F.length?F.forEach(function(w){let C=D[w]||{},H=r("span","dmk-chip");H.setAttribute("data-lv",w==="体虚"?"0":String(C.级||1)),H.appendChild(r("b",null,w+(w!=="体虚"&&C.级>1?"·"+C.级+"级":""))),C.部位&&H.appendChild(r("span","cp",C.部位)),C.剩余&&H.appendChild(r("span","cr",C.剩余)),G.appendChild(H)}):G.appendChild(r("span","dmk-empty","没有异常")),y.appendChild(G);let I=r("section","dmk-slip dmk-pl-stats"+(n.手机玩家页!=="状态"?" dmk-hide-m":"")),$=Object.keys(g.属性),P=0,Q="",U=-1;$.forEach(function(w){let C=Number(g.属性[w])||0;P+=C,C>U&&(U=C,Q=w)}),I.appendChild(E("六维星盘","合计 "+P,"red")),I.appendChild(O(g.属性));let at=r("div","dmk-grid");if($.forEach(function(w){let C=r("div","dmk-cell");C.appendChild(r("span","n",w)),C.appendChild(r("b","q",g.属性[w])),at.appendChild(C)}),I.appendChild(at),Q){let w=r("div","dmk-stat-meta");w.appendChild(r("span",null,"当前擅长")),w.appendChild(r("b",null,Q+" "+U)),I.appendChild(w)}let ot=r("div","dmk-pl-right"),Lt=r("div","dmk-zone"+(n.手机玩家页!=="装备·技能"?" dmk-hide-m":""));Lt.appendChild(E("装备","","teal")),["武器","防具","饰品"].forEach(function(w){let C=g.装备[w],H=C&&g.背包[C],Y=r("div","dmk-row");Y.appendChild(r("span","k",w)),Y.appendChild(r("span","v",C||"空")),H&&H.品质&&Y.appendChild(r("span","dmk-tag",H.品质)),Lt.appendChild(Y)});let Rt=r("div","dmk-zone"+(n.手机玩家页!=="装备·技能"?" dmk-hide-m":""));Rt.appendChild(E("技能",g.技能.length+" 项")),g.技能.length?g.技能.forEach(function(w){let C=r("div","dmk-row");C.appendChild(r("span","v",w.name||"—")),w.source&&C.appendChild(r("span","k",w.source)),C.appendChild(r("span","val","+"+(w.value||0))),Rt.appendChild(C)}):Rt.appendChild(r("div","dmk-empty","还没有技能"));let Mt=A.世界.里程碑||{},u=Cr.filter(function(w){return Mt[w[0]]===!0}).length,m=r("div","dmk-zone"+(n.手机玩家页!=="里程碑"?" dmk-hide-m":""));m.appendChild(E("里程碑",u+" / "+Cr.length,"red")),Cr.forEach(function(w){let C=Mt[w[0]]===!0,H=r("div","dmk-mile");C&&H.setAttribute("data-done","1"),H.appendChild(r("span","code",w[0])),H.appendChild(r("span","tx",w[1])),C&&H.appendChild(r("span","dmk-seal","达成")),m.appendChild(H)}),ot.appendChild(Lt),ot.appendChild(Rt),ot.appendChild(m),k.appendChild(L),k.appendChild(y),k.appendChild(I),k.appendChild(ot),i.appendChild(k)}function Et(A){let g=A.玩家.背包,f=Object.keys(g),k=r("div","dmk-bag-grid"),L=f.filter(function(F){return g[F]&&g[F].type==="食材"}),q=f.filter(function(F){return!(g[F]&&g[F].type==="食材")}),B=r("section","dmk-zone");if(B.appendChild(E("行囊物品",q.length+" 件")),!q.length)B.appendChild(r("div","dmk-empty","没有其他物品"));else{let F=r("div","dmk-bag-list");q.forEach(function(G){let I=g[G]||{},$=r("div","dmk-item");I.type&&$.setAttribute("data-type",I.type);let P=r("span","nm",G);I.品质&&P.appendChild(r("span","dmk-tag",I.品质)),$.appendChild(P),I.type&&$.appendChild(r("span","tp",I.type)),$.appendChild(r("span","qt","×"+(I.qty||0))),F.appendChild($)}),B.appendChild(F)}let y=r("section","dmk-slip");if(y.appendChild(E("食材存量",L.length+" 种","teal")),!L.length)y.appendChild(r("div","dmk-empty","背包里没有食材"));else{let F=r("div","dmk-bag-list");L.forEach(function(G){let I=g[G]||{},$=r("div","dmk-item");$.setAttribute("data-type","食材"),$.appendChild(r("span","nm",G)),$.appendChild(r("span","qt","×"+(I.qty||0))),F.appendChild($)}),y.appendChild(F)}let D=r("div","dmk-bag-gold");if(D.appendChild(r("span","k","金钱")),D.appendChild(r("span","val",A.玩家.金钱+" G")),y.appendChild(D),L.length){let F=r("button","dmk-btn dmk-bag-act","去料理台 →");F.addEventListener("click",function(){o("料理")}),y.appendChild(F)}k.appendChild(B),k.appendChild(y),i.appendChild(k)}function nt(A){let g=n.地图视图!=="世界";i.appendChild(X(["地图","编年","传闻·委托"],n.手机世界页,function(c){n.手机世界页=c,i.scrollTop=0,s()}));let f=r("div","dmk-wd-top"+(n.手机世界页!=="地图"?" dmk-hide-m":"")),k=r("div","dmk-map-shell"),L=r("div","dmk-rh");L.appendChild(r("h3","",g?"迷宫剖面":"世界地图"));let q=r("div","dmk-maptools"),B=r("span","dmk-zoom"),y=r("button","dmk-zoom-btn","−");y.title="缩小地图",y.setAttribute("aria-label","缩小地图");let D=r("span","dmk-zoom-lvl",n.地图缩放+"%"),F=r("button","dmk-zoom-btn","+");F.title="放大地图",F.setAttribute("aria-label","放大地图");let G=r("button","dmk-zoom-btn","1:1");G.title="重置地图缩放",G.setAttribute("aria-label","重置地图缩放"),B.appendChild(y),B.appendChild(D),B.appendChild(F),B.appendChild(G),q.appendChild(B);let I=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(c){let S=r("button","dmk-sub",c[1]);S.setAttribute("aria-selected",String(n.地图视图===c[0])),S.addEventListener("click",function(){n.地图视图=c[0],n.地图缩放=100,n.选中地点=null,s()}),I.appendChild(S)}),q.appendChild(I),L.appendChild(q),k.appendChild(L);let $=g?Ne.迷宫:Ne.世界,P=r("div","dmk-mapwrap"+(g?" is-maze":"")),Q=r("div","dmk-map-inner");Q.style.width=n.地图缩放+"%";let U=r("img");U.alt=g?"迷宫剖面":"世界地图",U.loading="eager",U.decoding="async",U.draggable=!1;let at=($.备用||[]).concat(g?[cr.迷宫]:[cr.世界]);Le(U,$.路径,{额外备用:at,回调失败:function(){U.parentNode&&U.parentNode.removeChild(U),Q.appendChild(r("div","dmk-diag","底图加载失败。请检查网络，或在设置中尝试「一键离线缓存」。"))},win:e}),Q.appendChild(U);function ot(c){let S=Math.max(100,Math.min(400,Math.round(c))),st=P.scrollWidth||1,vt=P.scrollHeight||1,Ft=P.clientWidth?(P.scrollLeft+P.clientWidth/2)/st:.5,zt=P.clientHeight?(P.scrollTop+P.clientHeight/2)/vt:.5;n.地图缩放=S,Q.style.width=S+"%",D.textContent=S+"%",y.disabled=S<=100,F.disabled=S>=400,G.disabled=S===100;let Ht=function(){if(S===100){P.scrollLeft=0,P.scrollTop=0;return}P.scrollLeft=Math.max(0,Ft*(P.scrollWidth||0)-P.clientWidth/2),P.scrollTop=Math.max(0,zt*(P.scrollHeight||0)-P.clientHeight/2)};typeof e.requestAnimationFrame=="function"?e.requestAnimationFrame(Ht):setTimeout(Ht,0)}y.disabled=n.地图缩放<=100,F.disabled=n.地图缩放>=400,G.disabled=n.地图缩放===100,y.addEventListener("click",function(c){c.stopPropagation(),ot(n.地图缩放-25)}),F.addEventListener("click",function(c){c.stopPropagation(),ot(n.地图缩放+25)}),G.addEventListener("click",function(c){c.stopPropagation(),ot(100)}),P.addEventListener("wheel",function(c){c.ctrlKey||c.deltaY>0&&n.地图缩放<=100||(c.preventDefault(),c.stopPropagation(),ot(n.地图缩放+(c.deltaY<0?25:-25)))},{passive:!1});let Lt=0;P.addEventListener("touchstart",function(c){c.touches&&c.touches.length===2&&(Lt=Math.hypot(c.touches[0].clientX-c.touches[1].clientX,c.touches[0].clientY-c.touches[1].clientY))},{passive:!1}),P.addEventListener("touchmove",function(c){if(c.touches&&c.touches.length===2&&Lt>0){let S=Math.hypot(c.touches[0].clientX-c.touches[1].clientX,c.touches[0].clientY-c.touches[1].clientY),st=(S-Lt)/Lt*100;Math.abs(st)>4&&(c.preventDefault(),ot(n.地图缩放+st),Lt=S)}},{passive:!1}),P.addEventListener("touchend",function(){Lt=0});function Rt(){if(n.选中地点)return n.选中地点;if(g){let S=Ne.迷宫.层带.filter(function(st){return st.深度===A.世界.深度})[0]||Ne.迷宫.层带[0];return{名:S.名,说明:"对应深度："+String(S.深度),魔物:S.魔物||""}}let c=Ne.世界.节点.filter(function(S){return S.id===A.世界.位置.大区域})[0]||Ne.世界.节点[0];return{名:c.id,说明:c.注||"",魔物:""}}let Mt=r("aside","dmk-slip dmk-detail");function u(c){d(Mt),Mt.appendChild(E(c.名,"当前："+(g?Sn[A.世界.深度]||"地面":A.世界.位置.大区域||"未定"),"red")),Mt.appendChild(r("p",null,c.说明||"")),c.魔物&&Mt.appendChild(r("div","mob","关键魔物："+c.魔物));let S=r("button","dmk-btn","前往此处 →");S.setAttribute("aria-label","把前往"+c.名+"填进输入框"),Qe(S,function(){Ui("前往:"+c.名,800)&&(ve("travel"),an(ka(c.名),{提示:"已把「前往"+c.名+"」填进输入框，检查后按发送"}))}),Mt.appendChild(S)}g?Ne.迷宫.层带.forEach(function(c){let S=r("button","dmk-band"+(c.深度===A.世界.深度?" dmk-here":""));S.style.top=c.y0+"%",S.style.height=c.y1-c.y0+"%",S.setAttribute("aria-label",c.名),S.appendChild(r("span",null,c.名)),Qe(S,function(){n.选中地点={名:c.名,说明:"对应深度："+String(c.深度),魔物:c.魔物||""},u(n.选中地点)}),Q.appendChild(S)}):Ne.世界.节点.forEach(function(c){let S=r("button","dmk-node"+(c.id===A.世界.位置.大区域?" dmk-here":""));S.style.left=c.x+"%",S.style.top=c.y+"%",S.title=c.id,S.setAttribute("aria-label",c.id),Qe(S,function(){n.选中地点={名:c.id,说明:c.注||"",魔物:""},u(n.选中地点)}),Q.appendChild(S)}),u(Rt()),P.appendChild(Q),k.appendChild(P),f.appendChild(k),f.appendChild(Mt),i.appendChild(f);let m=r("div","dmk-wd-info"+(n.手机世界页==="地图"?" dmk-hide-m":"")),w=A.世界,C=r("section","dmk-zone"+(n.手机世界页!=="编年"?" dmk-hide-m":""));C.appendChild(E("世界编年","成长度 "+w.成长度+" / 5","teal")),C.appendChild(M("迷宫之主",w.迷宫之主)),C.appendChild(M("君主",w.君主)),C.appendChild(M("营地",w.营地));let H=Object.keys(w.节点).filter(function(c){return w.节点[c]&&w.节点[c].状态!=="未触及"});H.length?H.forEach(function(c){let S=w.节点[c],st=S.状态===!0?"已发生":S.状态===!1?"未发生":S.状态==="changed"?"走法不同":"未触及";C.appendChild(M(c,st+(S.路径?" · "+S.路径:"")))}):C.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(w.账本||{}).forEach(function(c){let S=w.账本[c]||{};C.appendChild(M(c,(S.连锁||"")+(S.涉及节点&&S.涉及节点.length?" ["+S.涉及节点.join(" ")+"]":"")))});let pt=r("section","dmk-zone"+(n.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),K=(w.传闻||[]).filter(Boolean);pt.appendChild(E("传闻",K.length+" / 4")),K.length?K.forEach(function(c){pt.appendChild(r("div","dmk-quote",c))}):pt.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let bt=r("section","dmk-zone"+(n.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),xt=Object.keys(A.委托||{});bt.appendChild(E("委托",xt.length+" 项","red")),xt.length?xt.forEach(function(c){let S=A.委托[c]||{},st=r("div","dmk-quest"),vt=r("div","t");vt.appendChild(r("span",null,c)),S.状态&&vt.appendChild(r("span",S.状态==="进行中"?"dmk-seal":"dmk-tag",S.状态));let Ft=[S.委托人,S.目标,S.报酬,S.期限].filter(Boolean);st.appendChild(vt),Ft.length&&st.appendChild(r("div","s",Ft.join(" · "))),bt.appendChild(st)}):bt.appendChild(r("div","dmk-empty","没有在进行的委托。")),m.appendChild(C),m.appendChild(pt),m.appendChild(bt),i.appendChild(m)}function lt(A){let g=A.在场||{},f=Object.keys(g);if(f.length){let q=r("section","dmk-rel-sec");q.appendChild(E("此刻在场",f.length+" 人","red"));let B=r("div","dmk-rel-grid"+(f.length===1?" is-solo":""));f.forEach(function(y){let D=g[y]||{},F=(A.人物||{})[y],G=r("div","dmk-who is-here");G.appendChild(et(y));let I=r("div","info"),$=r("div","nm");if($.appendChild(r("span",null,y)),F){let P=Number(F.好感||0);$.appendChild(r("span","aff"+(P<0?" neg":""),(P>=0?"+":"")+P+(F.同行?" · 同行":"")))}I.appendChild($),D.此刻状态&&I.appendChild(r("div","rel",D.此刻状态)),D.心声&&I.appendChild(r("div","rel","「"+D.心声+"」")),G.appendChild(I),B.appendChild(G)}),q.appendChild(B),i.appendChild(q)}let k=Object.keys(A.人物||{}),L=r("section","dmk-rel-sec");if(L.appendChild(E("已结识",k.length+" 人","teal")),!k.length)L.appendChild(r("div","dmk-empty","还没认识谁"));else{let q=r("div","dmk-rel-grid"+(k.length===1?" is-solo":""));k.sort(function(B,y){let D=g[B]?1:0,F=g[y]?1:0;return D!==F?F-D:(A.人物[y].好感||0)-(A.人物[B].好感||0)}).forEach(function(B){let y=A.人物[B]||{},D=Number(y.好感||0),F=r("div","dmk-who");F.appendChild(et(B));let G=r("div","info"),I=r("div","nm"),$=r("span",null,B);g[B]&&$.appendChild(r("span","dmk-here-tag","在场")),I.appendChild($),I.appendChild(r("span","aff"+(D<0?" neg":""),(D>=0?"+":"")+D+(y.同行?" · 同行":""))),G.appendChild(I),y.身份&&G.appendChild(r("div","rel",y.身份)),y.关系&&G.appendChild(r("div","rel",y.关系)),y.欲念&&G.appendChild(r("div","rel","欲念："+y.欲念)),F.appendChild(G),q.appendChild(F)}),L.appendChild(q)}i.appendChild(L)}function kt(A){i.appendChild(X(["灶台","图鉴"],n.手机料理页,function($){n.手机料理页=$,i.scrollTop=0,s()}));let g=Object.keys(A.玩家.背包).filter(function($){let P=A.玩家.背包[$];return P&&P.type==="食材"&&Number(P.qty)>0}),f=r("div","dmk-ck-top"+(n.手机料理页!=="灶台"?" dmk-hide-m":"")),k=r("section","dmk-slip");if(k.appendChild(E("灶台","","red")),!g.length)k.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),f.appendChild(k);else{let $=function(m,w,C){let H=r("div","dmk-field");H.appendChild(r("label",null,m));let Y=r("select");return Y.setAttribute("aria-label",m),w.forEach(function(pt){let K=r("option",null,pt);K.value=pt,Y.appendChild(K)}),Y.value=w.includes(C)?C:w[0]||"",H.appendChild(Y),k.appendChild(H),Y},Lt=function(){let m=Object.create(null);return P.value&&(m[P.value]=1),Q.value&&Q.value!=="无"&&(m[Q.value]=(m[Q.value]||0)+1),m},Rt=function(){n.灶台主材=P.value,n.灶台辅材=Q.value,n.灶台做法=U.value;let m=xa({主材:P.value,辅材:Q.value==="无"?[]:[Q.value],做法:U.value,消耗:Lt()});return at.textContent=m||"选好主材与做法后显示线索行。",ot.disabled=!m,m},P=$("主材",g,n.灶台主材||g[0]),Q=$("辅材",["无"].concat(g),n.灶台辅材||"无"),U=$("做法",Ve,n.灶台做法||Ve[0]),at=r("div","dmk-cook-preview"),ot=r("button","dmk-btn","填进输入框 →");ot.setAttribute("aria-label","把这次做菜写进玩家输入框"),[P,Q,U].forEach(function(m){m.addEventListener("change",Rt)}),Rt(),Qe(ot,function(){let m=Rt();!m||!Ui("做菜:"+m,800)||(ve(m.indexOf("｜原作｜")>=0?"cook_canon":"cook_orig"),an(m,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"}))}),k.appendChild(at),k.appendChild(ot),k.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),f.appendChild(k);let Mt=va(g,Ve),u=r("section","dmk-zone");u.appendChild(E("原作菜推荐","点选即填 · "+Mt.length+" 道（也可自由搭配原创菜）")),Mt.length?Mt.forEach(function(m){let w=r("button","dmk-can"),C=r("div");C.appendChild(r("b",null,m.菜名)),C.appendChild(r("span",null,m.主材+" · "+m.做法)),w.appendChild(C),w.appendChild(r("em",null,"选用 →")),w.addEventListener("click",function(){ve("recipe_pick"),n.灶台主材=m.主材,n.灶台做法=m.做法,s()}),u.appendChild(w)}):u.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),f.appendChild(u)}i.appendChild(f);let L=r("section","dmk-zone"+(n.手机料理页!=="图鉴"?" dmk-hide-m":""));L.style.marginTop="18px";let q=ga(),B=A.料理.图鉴.原作||{},y=q.filter(function($){return!!B[$]}).length;L.appendChild(E("原作菜单图鉴",y+" / "+q.length,"teal"));let D=r("div","dmk-dish-grid");q.forEach(function($,P){let Q=B[$],U=r(Q?"button":"div","dmk-dish"+(Q?" done":""));if(Q){U.type="button",U.setAttribute("aria-label","查看"+$+"大图");let ot=Bn($),Lt=Dn($);if(ot||Lt){let Rt=r("span","dmk-dish-pic"),Mt=r("img");Mt.alt=$,Mt.loading="lazy",Mt.decoding="async",Le(Mt,ot||Lt,{额外备用:ot&&Lt&&ot!==Lt?[Lt]:[],回调失败:function(){Rt.classList.add("is-err")},win:e}),Rt.appendChild(Mt),U.appendChild(Rt)}U.addEventListener("click",function(){a($,Q)})}let at=r("span","dmk-dish-meta");at.appendChild(r("span","no",String(P+1).padStart(2,"0"))),at.appendChild(r("span","nm",$)),Q?at.appendChild(r("span","st",(Q.best||1)+"★")):at.appendChild(r("span","lk","未解锁")),U.appendChild(at),D.appendChild(U)}),L.appendChild(D);let F=A.料理.图鉴.原创||{},G=Object.keys(F),I=r("div","dmk-zone");I.style.marginTop="20px",I.appendChild(E("原创菜",G.length+" 道")),G.length?G.forEach(function($){let P=F[$]||{},Q=P.配方||{},U=[];if(P.best&&U.push(P.best+"★"),Q.主材){let at=Array.isArray(Q.辅材)&&Q.辅材.length?"（辅："+Q.辅材.join("、")+"）":"";U.push(Q.主材+(Q.做法?" · "+Q.做法:"")+at)}U.push("做过 "+(P.times||0)+" 次"),P.firstDate&&U.push("首作 "+P.firstDate),I.appendChild(M($,U.join(" · ")))}):I.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),L.appendChild(I),i.appendChild(L)}return{渲染页:function(A,g){A==="玩家"?ut(g):A==="背包"?Et(g):A==="世界"?nt(g):A==="关系"?lt(g):kt(g)},页玩家:ut,页背包:Et,页世界:nt,页关系:lt,页料理:kt,标头:E,行:M,关头像弹窗:T,头像弹窗已开:x}}var $n,Cr,lo,Ai,qi=me(()=>{An();on();Ye();wi();Nn();Fn();$n=["玩家","背包","世界","关系","料理"],Cr=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],lo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Ai=`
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
`});var co,po=me(()=>{co=`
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
  --im-geo-left:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 800' preserveAspectRatio='none'%3E%3Cline x1='6' y1='18' x2='6' y2='226' stroke='%23f2ede1' stroke-opacity='.34' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='8' y1='262' x2='8' y2='780' stroke='%23f2ede1' stroke-opacity='.28' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='0' x2='62' y2='66' stroke='%23e2a832' stroke-opacity='.48' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='7,236 11,244 7,252 3,244' fill='none' stroke='%23e2a832' stroke-opacity='.66' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-right:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 800' preserveAspectRatio='none'%3E%3Cline x1='58' y1='18' x2='58' y2='232' stroke='%23f2ede1' stroke-opacity='.34' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='56' y1='268' x2='56' y2='780' stroke='%23f2ede1' stroke-opacity='.28' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='64' y1='0' x2='2' y2='66' stroke='%23e2a832' stroke-opacity='.50' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='57' cy='250' r='4.2' fill='none' stroke='%23e2a832' stroke-opacity='.66' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-head:linear-gradient(90deg,rgba(226,168,50,.54) 0%,rgba(242,237,225,.28) 28%,transparent 38%,rgba(242,237,225,.22) 44%,rgba(242,237,225,.28) 80%,transparent 100%);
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
  --im-geo-left:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 800' preserveAspectRatio='none'%3E%3Cline x1='6' y1='18' x2='6' y2='226' stroke='%2323272c' stroke-opacity='.34' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='8' y1='262' x2='8' y2='780' stroke='%2323272c' stroke-opacity='.28' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='0' y1='0' x2='62' y2='66' stroke='%23a26e1c' stroke-opacity='.52' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cpolygon points='7,236 11,244 7,252 3,244' fill='none' stroke='%23a26e1c' stroke-opacity='.68' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-right:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 800' preserveAspectRatio='none'%3E%3Cline x1='58' y1='18' x2='58' y2='232' stroke='%2323272c' stroke-opacity='.34' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Cline x1='56' y1='268' x2='56' y2='780' stroke='%2323272c' stroke-opacity='.28' stroke-width='0.95' vector-effect='non-scaling-stroke'/%3E%3Cline x1='64' y1='0' x2='2' y2='66' stroke='%23a26e1c' stroke-opacity='.54' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3Ccircle cx='57' cy='250' r='4.2' fill='none' stroke='%23a26e1c' stroke-opacity='.68' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
  --im-geo-head:linear-gradient(90deg,rgba(162,110,28,.54) 0%,rgba(35,39,44,.28) 28%,transparent 38%,rgba(35,39,44,.22) 44%,rgba(35,39,44,.28) 80%,transparent 100%);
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
`});var ue,Er,Sr,uo,Me,Ti,fo,mo,ho,go,Ar=me(()=>{Ye();ue="dmk-immersion",Er="dmk-immersion-hide-orbs",Sr="dmk-immersion-fonts",uo={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Me=je+"file/manfan/",Ti={岛:Me+"bg-island.webp",B1:Me+"bg-b1.webp",B2:Me+"bg-b2.webp",B3:Me+"bg-b3.webp",B4:Me+"bg-b4.webp",B5:Me+"bg-b5.webp",B6:Me+"bg-b6.webp",黄金之乡:Me+"bg-golden.webp",B7:Me+"bg-b7.webp",B8:Me+"bg-b8.webp"},fo={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},mo={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},ho=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,go=`
#${ue}{
  position:fixed;inset:0;z-index:2147482900;
  width:100vw;height:100vh;height:100dvh;
  display:grid;grid-template-columns:108px minmax(0,1fr) clamp(304px,27vw,356px);
  perspective:980px;perspective-origin:50% 48%;
  background:var(--im-bg-grad);
  background-color:var(--im-bg-main);
  color:var(--im-ivory);
  font-family:var(--sans);-webkit-font-smoothing:antialiased;
  color-scheme:dark;
  overflow:hidden;
}
#${ue}[data-theme="light"]{color-scheme:light}
#${ue} *{box-sizing:border-box;min-width:0}
#${ue}[data-hidden="1"]{display:none}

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
#${ue}[data-theme="light"] .im-backdrop img{
  opacity:.32;
  filter:saturate(.68) contrast(.94) brightness(1.18);
}
#${ue}[data-theme="light"] .im-backdrop::after{
  background:linear-gradient(180deg,rgba(230,229,225,.30) 0%,rgba(230,229,225,.18) 46%,rgba(224,223,218,.34) 100%);
}
#${ue}[data-theme="light"] .im-backdrop[data-bg-tone="bright"] img{
  opacity:.26;
  filter:saturate(.64) contrast(.90) brightness(1.02);
}
#${ue}[data-theme="light"] .im-backdrop[data-bg-tone="bright"]::after{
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
.im-nav-btn.is-music.is-on{color:var(--im-gold)}
.im-nav-btn.is-music.is-on:hover{color:var(--im-gold)}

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
#${ue}[data-more="1"] .im-more-scrim{display:block}
#${ue}[data-more="1"] .im-more-sheet{display:flex}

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
.im-set-hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:var(--im-charcoal);border-bottom:1px solid var(--im-outline-var)}
.im-set-hd b{font:800 14.5px var(--serif);letter-spacing:.12em;color:var(--im-ivory)}
.im-set-x{width:34px;height:34px;border:1px solid var(--im-outline);background:transparent;color:var(--im-ivory);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.im-set-x svg{width:15px;height:15px;display:block}
.im-set-tabs{display:flex;gap:0;background:var(--im-charcoal);border-bottom:1px solid var(--im-outline-var);padding:0 12px}
.im-set-tab{flex:1;min-height:36px;padding:6px 4px;border:0;border-bottom:2px solid transparent;background:transparent;
  color:var(--im-muted);font:700 12.5px/1.2 var(--serif);letter-spacing:.06em;cursor:pointer;white-space:nowrap;
  transition:color 120ms,border-color 120ms;-webkit-tap-highlight-color:transparent}
.im-set-tab:hover{color:var(--im-ivory)}
.im-set-tab[aria-selected="true"]{color:var(--im-crimson);border-bottom-color:var(--im-crimson)}
.im-set-bd{padding:14px 16px 18px;display:flex;flex-direction:column;gap:14px}
.im-set-pane{display:none;flex-direction:column;gap:14px}
.im-set-pane.is-active{display:flex}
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
  #${ue}{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;perspective:none}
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
`});function zr(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function ko(t){try{if(t.getElementById(Sr))return;let e=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],i="@fontsource/crimson-pro@5.2.5/700.css",n=0,s=t.createElement("link");s.id=Sr,s.rel="stylesheet",s.href=e[0]+i,s.addEventListener("error",function(){n+=1,n<e.length?s.href=e[n]+i:s.parentNode&&s.parentNode.removeChild(s)}),(t.head||t.documentElement).appendChild(s)}catch{}}function jr(t){try{let e=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!e)return;let i=e.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let n=i.characters&&i.characters[i.characterId];return"c:"+String(n&&n.avatar||i.characterId)}return""}catch{return}}function el(t){let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return(e>>>0).toString(36)}function Lr(t,e){try{return t&&t.querySelectorAll?t.querySelectorAll(e).length:0}catch{return 0}}function Ni(t,e,i){let n=t&&t.getAttribute&&t.getAttribute("mesid")||"",s=t&&t.getAttribute&&t.getAttribute("is_user")||"",o=String(t&&t.textContent||""),r=Lr(t,"figure[data-id]"),d=Lr(t,".mz-qw, .custom-mz-qw"),a=Lr(t,".mz-d, .custom-mz-d"),v=i!==void 0?String(i):Ci(),b=n+"|"+s+"|"+(e||"")+"|"+v+"|"+r+","+d+","+a+"|"+o;return o.length+":"+el(b)}function yo(t){try{return ke(t.localStorage.getItem(Mr))}catch{return""}}function Nr(t,e){let i=ke(e);try{i?t.localStorage.setItem(Mr,i):t.localStorage.removeItem(Mr)}catch{}return i}function wo(t){try{let e=t.localStorage.getItem(xo)||"";return mn.includes(e)?e:"剧情"}catch{return"剧情"}}function Co(t,e){try{t.localStorage.setItem(xo,e)}catch{}}function Eo(t){try{let e=Number(t.localStorage.getItem(vo));return ji.includes(e)?e:qr}catch{return qr}}function So(t,e){let i=ji.includes(Number(e))?Number(e):qr;try{t.localStorage.setItem(vo,String(i))}catch{}return i}function Ao(t){let e=t&&t.位置||{},i=[e.大区域,e.小区域,e.小地点].filter(Boolean);return i.length?i:["位置未定"]}function Br(t){if(!t)return{key:"",url:"",tone:"dark"};let e=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:e,url:Ti[e]||"",tone:uo[e]||"dark"}}function Bi(t,e){let i=(t?Object.keys(t).join(""):"")+""+(e?Object.keys(e).join(""):"");if(_i.length&&i===bo)return _i;let n=new Set;return Object.keys(Pe||{}).forEach(s=>{s&&n.add(s)}),t&&Object.keys(t).forEach(s=>{s&&n.add(s)}),e&&Object.keys(e).forEach(s=>{s&&n.add(s)}),bo=i,_i=Array.from(n).sort((s,o)=>o.length-s.length),_i}function il(t,e,i){let n="",s=1/0,o=0;for(let r=0;r<e.length;r++){let d=e[r],a=t.indexOf(d);a<0||a>i||(a<s||a===s&&d.length>o)&&(s=a,o=d.length,n=d)}return n}function Dr(t,e,i,n){let s=String(t||"").trim();if(!s)return null;let o=s.match(nl);if(o&&rl(o[1],e,i))return{speaker:o[1],content:o[2],mixed:!1};let r=n||Bi(e,i);if(!r.length)return null;let d=/[「『“"]/,a=/[」』”"]/,v=s.match(d);if(!v)return null;let b=v.index;if(b>0){let O=s.slice(0,b).replace(/\s+$/,"");if(/[：:]$/.test(O)&&a.test(s.slice(b+1)))for(let R=0;R<r.length;R++){let et=r[R];if(O.startsWith(et))return{speaker:et,content:s,mixed:!0}}return null}let T=s.slice(1),x=T.match(a);if(!x)return null;let V=T.slice(x.index+1);if(!V.trim())return null;let E=V.search(d),M=(E>=0?V.slice(0,E):V).trim();if(!M)return null;let X=il(M,r,18);return X?{speaker:X,content:s,mixed:!0}:null}function Vn(t){let e=String(t||"").trim();return e?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(e)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(e)&&e.length<80||/^<div\s+class=["']mz-sb["']/i.test(e)||/^function\s+扫\s*\(\)/.test(e)):!1}function De(t,e){return!t||!t.classList?!1:t.classList.contains(e)||t.classList.contains("custom-"+e)}function Mo(t,e){if(e==="STYLE"||e==="SCRIPT"||e==="PRE"||e==="IFRAME"||e==="TEXTAREA"||e==="NOSCRIPT")return!0;for(let i=0;i<Tr.length;i++)if(De(t,Tr[i]))return!0;if(e==="CODE"){let i=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(i))return!0}return!!Vn(t.textContent)}function rl(t,e,i){let n=String(t||"").trim();return n?!!(Pe[n]||e&&e[n]||i&&i[n]):!1}function Ir(t,e,i,n){let s=t.createElement(e);return i&&(s.className=i),n!=null&&(s.textContent=String(n)),s}function Wt(t,e){let i=Ir(t,"span");return i.style.display="inline-flex",i.innerHTML=mo[e]||"",i.firstChild||i}function ee(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function qo(t){if(t.getElementById(Er))return;let e=t.createElement("style");e.id=Er,e.textContent=ho,(t.head||t.documentElement||t.body).appendChild(e)}function Ze(){let t=zr();try{t.localStorage.setItem(_r,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var _r,zi,Mr,xo,vo,ji,qr,mn,nl,Tr,Lo,bo,_i,To=me(()=>{An();Ye();qi();Fn();Ar();_r="dmk:mode",zi="dmk:theme",Mr="dmk:playerAvatar",xo="dmk:immersion:page",vo="dmk:immersion:pageSize",ji=[5,10,20,50],qr=10,mn=["剧情"].concat($n);nl=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,Tr=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],Lo=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat(Tr.flatMap(t=>["."+t,".custom-"+t])).join(", "),bo="",_i=[]});var jo={};rs(jo,{default:()=>al,场景背景映射:()=>Ti,挂载沉浸:()=>zo});function zo(){let t=zr(),e=t.document,i=t.__DMK_IMMERSION__;if(i){if(e.getElementById(ue))return i;i.销毁()}qo(e),ko(e);let n=(l,p,h)=>Ir(e,l,p,h),s=new WeakMap,o=n("div");o.id=ue,o.setAttribute("data-more","0");let r=n("style");r.textContent=co+`
`+Ai+`
`+go,o.appendChild(r);let d=Eo(t),a={显示:!1,页:wo(t),主题:(function(){try{return t.localStorage.getItem(zi)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:d,显示楼数:d,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:Ve[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:yo(t),骰子:cn(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},v=!1,b=!1,T="",x=!1,V=!1,E=0,M=0,X=[],O=null,R=null,et=0,ut=0,Et=!1,nt=null,lt=0,kt=0,A=0,g=0,f=0,k=!1,L=null,q=0,B=0,y=[],D=new Set,F=0,G=0,I=null,$=null,P=null,Q=n("div","im-backdrop"),U=n("img");U.alt="",U.loading="lazy",U.decoding="async",U.style.display="none",U.addEventListener("error",function(){U.style.display="none"});let at=n("div","im-backdrop-svg");at.appendChild(Wt(e,"全局星盘")),Q.appendChild(U),Q.appendChild(at),o.appendChild(Q);let ot=n("nav","im-spine");ot.setAttribute("aria-label","沉浸模式主导航");let Lt=n("div","im-crest");Lt.setAttribute("aria-label","迷宫饭"),Lt.appendChild(Wt(e,"徽章")),Lt.appendChild(n("span",null,"迷宫饭")),Lt.appendChild(n("small",null,"手账 · B-LOG")),ot.appendChild(Lt);let Rt=n("div","im-nav"),Mt={};mn.forEach(function(l,p){let h=n("button","im-nav-btn",l);h.type="button",h.setAttribute("data-side",p%2===1?"l":"r"),h.addEventListener("click",function(){Fe(l)}),Mt[l]=h,Rt.appendChild(h)});let u=n("button","im-nav-btn is-music");u.type="button",u.setAttribute("aria-label","迷宫音频设置"),u.appendChild(Wt(e,"音乐")),u.appendChild(n("span",null,"音乐")),u.addEventListener("click",function(){Pr()}),Rt.appendChild(u),ot.appendChild(Rt);let m=n("div","im-spine-foot"),w=n("button","im-util-btn is-var");w.type="button",w.setAttribute("aria-label","打开变量管理器"),w.appendChild(Wt(e,"变量")),w.appendChild(n("span",null,"改变量")),w.addEventListener("click",Vr);let C=n("button","im-theme-head");C.type="button",C.addEventListener("click",function(){Y(a.主题==="light"?"dark":"light",!0)});let H=n("button","im-util-btn is-set");H.type="button",H.setAttribute("aria-label","沉浸模式设置"),H.appendChild(Wt(e,"齿轮")),H.appendChild(n("span",null,"设置")),H.addEventListener("click",Gr),m.appendChild(w),m.appendChild(H),ot.appendChild(m),o.appendChild(ot);function Y(l,p){if(a.主题=l==="light"?"light":"dark",o.setAttribute("data-theme",a.主题),ee(C),C.appendChild(Wt(e,a.主题==="light"?"夜":"日")),C.title=a.主题==="light"?"切换到夜间主题":"切换到日间主题",C.setAttribute("aria-label",C.title),$&&P&&(ee($),$.appendChild(Wt(e,a.主题==="light"?"夜":"日")),P.textContent=a.主题==="light"?"切到夜间":"切到日间",$.appendChild(P)),O&&typeof O.设定主题=="function")try{O.设定主题(a.主题)}catch{}if(p){try{t.localStorage.setItem(zi,a.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}Y(a.主题,!1);let pt=n("main","im-stage"),K=n("header","im-head"),bt=n("div","im-loc-group"),xt=n("div","im-loc-stack"),c=n("div","im-loc-eyebrow",""),S=n("div","im-loc-text","位置未定"),st=n("div","im-clock","时间未定");xt.appendChild(c),xt.appendChild(S),bt.appendChild(xt),bt.appendChild(st);let vt=n("div","im-head-right"),Ft=n("div","im-mode-sw");Ft.setAttribute("role","group"),Ft.setAttribute("aria-label","界面模式切换");let zt=n("button",null,"原生");zt.type="button",zt.setAttribute("aria-pressed","false"),zt.addEventListener("click",Ze);let Ht=n("button",null,"沉浸");Ht.type="button",Ht.setAttribute("aria-pressed","true"),Ht.addEventListener("click",function(){Fe("剧情")}),Ft.appendChild(zt),Ft.appendChild(Ht);let Jt=n("button","im-m-exit","退出");Jt.type="button",Jt.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),Jt.addEventListener("click",Ze);let Xt=n("button","im-bg-view is-hide");Xt.type="button",Xt.title="查看当前场景背景图",Xt.setAttribute("aria-label","查看当前场景背景图"),Xt.appendChild(Wt(e,"放大")),Xt.addEventListener("click",function(){let l=Kt().世界||{},p=Br(l);if(!p.url){It("当前层暂无场景全图。");return}let h=Sn[l.深度]||(l.深度&&l.深度!=="无"?"第"+l.深度+"层":"地面"),_=l.位置&&(l.位置.小地点||l.位置.小区域)||"";Ie.开灯箱(h+(_?" · "+_:""),{url:p.url})}),vt.appendChild(Xt),vt.appendChild(C),vt.appendChild(Ft),vt.appendChild(Jt),K.appendChild(bt),K.appendChild(vt),pt.appendChild(K);let ie=n("div","im-m-vitals");pt.appendChild(ie);let ge=n("div","im-stream-wrap"),j=n("div","im-stream");j.setAttribute("role","log"),j.setAttribute("aria-live","polite"),j.addEventListener("scroll",function(){if(V||!yn())return;if(O&&R&&R.parentNode===j){a.已滚动离开底部=!1,a.上次剧情顶=0,a.上次剧情底距=0,wt.classList.remove("is-on");return}let l=Math.max(0,(j.scrollHeight||0)-(j.scrollTop||0)-(j.clientHeight||0));a.上次剧情顶=j.scrollTop||0,a.上次剧情底距=l,a.已滚动离开底部=l>120,wt.classList.toggle("is-on",a.已滚动离开底部)},{passive:!0});let wt=n("button","im-jump-bottom","回到最新 ↓");wt.type="button",wt.addEventListener("click",function(){tn(!0)}),ge.appendChild(j),ge.appendChild(wt),pt.appendChild(ge);let yt=n("div","im-page-host dmk-pages-scope is-hide");pt.appendChild(yt);let Z=n("div","im-composer"),tt=n("div","im-comp-tools"),it=n("button","im-regen-btn");it.type="button",it.title="重新生成上一条回复",it.setAttribute("aria-label","重写上一条回复"),it.appendChild(Wt(e,"重写")),it.appendChild(n("span",null,"重写")),it.addEventListener("click",Po),tt.appendChild(it);let ft=n("textarea","im-input");ft.rows=1,ft.placeholder="输入你的行动…",ft.setAttribute("aria-label","输入你的行动");function Ct(){try{ft.style.height="auto";let l=ft.scrollHeight||0;l>0&&(ft.style.height=Math.min(84,Math.max(34,l))+"px")}catch{}}ft.addEventListener("input",Ct),ft.addEventListener("keydown",function(l){l.key==="Enter"&&!l.shiftKey&&!l.isComposing&&(l.preventDefault(),Ur())});let Bt=n("button","im-send","发送");Bt.type="button",Bt.addEventListener("click",Ur);function St(l,p){let h=String(ft.value||"").replace(/\s+$/,"");ft.value=h?h+`
`+l:l,Ct();try{ft.focus()}catch{}try{ft.setSelectionRange(ft.value.length,ft.value.length)}catch{}It(p||"已填进输入框")}let jt=n("button","im-comp-ico");jt.type="button",jt.title="扎营休整",jt.setAttribute("aria-label","填入扎营行动"),jt.appendChild(Wt(e,"扎营")),jt.addEventListener("click",function(){or(St)});let Nt=n("button","im-comp-ico");Nt.type="button",Nt.title="随手掷一颗 D100",Nt.setAttribute("aria-label","随手掷一颗 D100"),Nt.appendChild(Wt(e,"投掷")),Nt.addEventListener("click",function(){sr(e,t,{主题:a.主题,填入:St})});let Pt=n("div","im-comp-right");Pt.appendChild(jt),Pt.appendChild(Nt),Pt.appendChild(Bt),Z.appendChild(tt),Z.appendChild(ft),Z.appendChild(Pt),pt.appendChild(Z),o.appendChild(pt),xi(t,e);let te=n("aside","im-rail");te.setAttribute("aria-label","实时状态栏"),o.appendChild(te);let fe=n("div","im-more-scrim");fe.addEventListener("click",function(){qe(!1)}),o.appendChild(fe);let be=n("div","im-more-sheet");be.setAttribute("role","menu"),be.setAttribute("aria-label","更多操作"),$=n("button"),$.type="button",$.appendChild(Wt(e,a.主题==="light"?"夜":"日")),P=n("span",null,a.主题==="light"?"切到夜间":"切到日间"),$.appendChild(P),$.addEventListener("click",function(){Y(a.主题==="light"?"dark":"light",!0),qe(!1)});let ye=n("button");ye.type="button",ye.appendChild(Wt(e,"音乐"));let Fr=n("span",null,"音乐与音效");ye.appendChild(Fr),ye.addEventListener("click",function(){qe(!1),Pr()});let bn=n("button");bn.type="button",bn.appendChild(Wt(e,"变量")),bn.appendChild(n("span",null,"改变量")),bn.addEventListener("click",function(){qe(!1),Vr()});let xn=n("button");xn.type="button",xn.appendChild(Wt(e,"齿轮")),xn.appendChild(n("span",null,"设置")),xn.addEventListener("click",function(){qe(!1),Gr()}),be.appendChild($),be.appendChild(ye),be.appendChild(bn),be.appendChild(xn),o.appendChild(be);let Gn=n("nav","im-bnav");Gn.setAttribute("aria-label","底部导航");let Un={};mn.forEach(function(l){let p=n("button",null,l);p.type="button",p.addEventListener("click",function(){qe(!1),Fe(l)}),Un[l]=p,Gn.appendChild(p)});let Je=n("button","is-more","更多");Je.type="button",Je.setAttribute("aria-expanded","false"),Je.setAttribute("aria-haspopup","menu"),Je.addEventListener("click",function(){qe(o.getAttribute("data-more")!=="1")}),Gn.appendChild(Je),o.appendChild(Gn),e.body.appendChild(o);let Ie=Li({root:o,元素:n,清空:ee}),vn=Mi({win:t,容器:yt,根容器:o,状态:a,请求渲染:function(){Qn(Kt())},切页:Fe,元素:n,清空:ee,开灯箱:Ie.开灯箱});function qe(l){o.setAttribute("data-more",l?"1":"0"),Je.setAttribute("aria-expanded",l?"true":"false")}function kn(l){qe(!1)}function yn(){return!(b||v||!a.显示||a.页!=="剧情"||o.getAttribute("data-hidden")==="1"||ge.classList.contains("is-hide")||typeof j.clientHeight=="number"&&j.clientHeight<=0)}function Te(){if(V=!0,E&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(E)}catch{}E=0}typeof t.requestAnimationFrame=="function"?E=t.requestAnimationFrame(function(){E=0,V=!1}):V=!1}function Di(){if(!yn())return;if(O&&R&&R.parentNode===j){a.已滚动离开底部=!1,a.上次剧情顶=0,a.上次剧情底距=0;return}let l=j.scrollHeight||0,p=j.clientHeight||0,h=j.scrollTop||0,_=Math.max(0,l-h-p);a.上次剧情顶=h,a.上次剧情底距=_,a.已滚动离开底部=_>120}function wn(){if(M&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(M)}catch{}M=0}}function tn(l){if(!l&&O&&R&&R.parentNode===j){a.已滚动离开底部=!1,a.上次剧情顶=0,a.上次剧情底距=0,wt.classList.remove("is-on");return}!l&&a.已滚动离开底部||(wn(),Te(),j.scrollTop=j.scrollHeight||0,a.已滚动离开底部=!1,a.上次剧情底距=0,a.上次剧情顶=j.scrollTop||0,wt.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(M=t.requestAnimationFrame(function(){M=0,!(b||a.已滚动离开底部||!yn())&&(Te(),j.scrollTop=j.scrollHeight||0,a.上次剧情顶=j.scrollTop||0,a.上次剧情底距=0)})))}function $r(l,p){if(O&&R&&R.parentNode===j){a.已滚动离开底部=!1,wt.classList.remove("is-on");return}if(!(l!==void 0?!!l:!!a.已滚动离开底部)){tn(!0);return}wn();let _=function(){if(b||!yn())return;let z=Math.max(0,(j.scrollHeight||0)-(j.clientHeight||0)),N=p??(a.上次剧情顶!==null?a.上次剧情顶:z),rt=Math.min(z,Math.max(0,N));Te(),j.scrollTop=rt,a.上次剧情顶=rt,a.上次剧情底距=Math.max(0,(j.scrollHeight||0)-rt-(j.clientHeight||0)),a.已滚动离开底部=a.上次剧情底距>120,wt.classList.toggle("is-on",a.已滚动离开底部)};_(),typeof t.requestAnimationFrame=="function"&&(M=t.requestAnimationFrame(function(){M=0,_()}))}function Ho(){if(!x)try{T=e.body.style.overflow||"",e.body.style.overflow="hidden",x=!0}catch{}}function Ii(){if(x){try{e.body.style.overflow=T}catch{}x=!1}}function Vr(){kn(!1);let l=e.getElementById("mz-jsz-host"),p=l&&l.querySelector?l.querySelector(".mz-jsz-ball"):null;if(!p){It("未检测到金手指模块。");return}try{let h=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});p.dispatchEvent(h)}catch{It("打开变量管理器失败。")}}let le=null,Cn=null;function Oe(){Cn&&(Cn.销毁(),Cn=null),le&&le.parentNode&&le.parentNode.removeChild(le),le=null}function Hr(){let l=!!ui(t).enabled;u.classList.toggle("is-on",l),u.setAttribute("aria-pressed",String(l)),u.setAttribute("aria-label",l?"迷宫音频（已开启）":"迷宫音频（已关闭）"),Fr.textContent=l?"音乐与音效（开）":"音乐与音效"}function Pr(){if(kn(!1),le){Oe();return}_e(),le=n("div","im-set-scrim"),le.setAttribute("role","dialog"),le.setAttribute("aria-modal","true"),le.setAttribute("aria-label","迷宫音频"),le.addEventListener("click",function(z){z.target===le&&Oe()});let l=n("div","im-set-card"),p=n("div","im-set-hd");p.appendChild(n("b",null,"迷宫音频"));let h=n("button","im-set-x");h.type="button",h.setAttribute("aria-label","关闭音频面板"),h.appendChild(Wt(e,"关")),h.addEventListener("click",Oe),p.appendChild(h);let _=n("div","im-set-bd");Cn=jn({doc:e,元素:n,win:t,提示:It}),_.appendChild(Cn.node),l.appendChild(p),l.appendChild(_),le.appendChild(l),o.appendChild(le)}dn(t),Hr();let Re=null,En=null;function _e(){Re&&(Re.销毁(),Re=null),En&&(En.销毁(),En=null),I&&I.parentNode&&I.parentNode.removeChild(I),I=null}function Gr(){if(kn(!1),I){_e();return}Oe(),I=n("div","im-set-scrim"),I.setAttribute("role","dialog"),I.setAttribute("aria-modal","true"),I.setAttribute("aria-label","沉浸模式设置"),I.addEventListener("click",function(gt){gt.target===I&&_e()});let l=n("div","im-set-card"),p=n("div","im-set-hd");p.appendChild(n("b",null,"沉浸模式设置"));let h=n("button","im-set-x");h.type="button",h.setAttribute("aria-label","关闭设置"),h.appendChild(Wt(e,"关")),h.addEventListener("click",_e),p.appendChild(h);let _=n("div","im-set-tabs");_.setAttribute("role","tablist"),_.setAttribute("aria-label","设置分组");let z=[{id:"general",label:"常规"},{id:"dice",label:"骰池"},{id:"audio",label:"音频"},{id:"cache",label:"缓存与更新"}],N=Object.create(null),rt=Object.create(null),W=n("div","im-set-bd");function ct(gt){z.forEach(function(qt){let Zt=qt.id===gt;rt[qt.id]&&rt[qt.id].setAttribute("aria-selected",String(Zt)),N[qt.id]&&N[qt.id].classList.toggle("is-active",Zt)})}z.forEach(function(gt){let qt=n("button","im-set-tab",gt.label);qt.type="button",qt.setAttribute("role","tab"),qt.setAttribute("data-set-tab",gt.id),qt.setAttribute("aria-selected",String(gt.id==="general")),qt.addEventListener("click",function(){ct(gt.id)}),rt[gt.id]=qt,_.appendChild(qt);let Zt=n("div","im-set-pane"+(gt.id==="general"?" is-active":""));Zt.setAttribute("role","tabpanel"),Zt.setAttribute("data-set-pane",gt.id),N[gt.id]=Zt,W.appendChild(Zt)});let ht=n("div","im-set-row");ht.appendChild(n("span","k","界面模式"));let Dt=n("button","im-set-btn","切回原生模式");Dt.type="button",Dt.addEventListener("click",function(){_e(),Ze()}),ht.appendChild(Dt),N.general.appendChild(ht);let Ot=n("div","im-set-row");Ot.appendChild(n("span","k","日夜主题"));let Tt=n("button","im-set-btn",a.主题==="light"?"切到夜间":"切到日间");Tt.type="button",Tt.addEventListener("click",function(){Y(a.主题==="light"?"dark":"light",!0),Tt.textContent=a.主题==="light"?"切到夜间":"切到日间"}),Ot.appendChild(Tt),N.general.appendChild(Ot);let ne=n("div","im-set-row");ne.appendChild(n("span","k","显示楼层数"));let ce=n("div","im-set-segs"),_t=[];function Vt(){_t.forEach(function(gt){gt.btn.setAttribute("aria-pressed",String(a.每页楼数===gt.val))})}ji.forEach(function(gt){let qt=n("button","im-set-seg",String(gt));qt.type="button",qt.setAttribute("aria-label","默认显示 "+gt+" 层消息"),qt.addEventListener("click",function(){a.每页楼数===gt&&a.显示楼数===gt||(a.每页楼数=So(t,gt),a.显示楼数=a.每页楼数,Vt(),k=!0,clearTimeout(lt),a.显示&&!v&&a.页==="剧情"&&(k=!1,xe(Kt(),!0)),It("已切换为默认显示 "+gt+" 层"))}),_t.push({val:gt,btn:qt}),ce.appendChild(qt)}),Vt(),ne.appendChild(ce),N.general.appendChild(ne);let Qt=n("div","im-set-ava-box");Qt.style.borderBottom="0",Qt.style.paddingBottom="0";let ae=n("div","im-set-ava-top"),Se=n("div","im-set-ava-prev");function oe(gt){ee(Se);let qt=ke(gt);if(qt){let Zt=n("img");Zt.alt="玩家头像",Zt.referrerPolicy="no-referrer",Zt.addEventListener("error",function(){ee(Se),Se.textContent="我"}),Zt.src=qt,Se.appendChild(Zt)}else Se.textContent="我"}function ze(gt){oe(a.玩家头像),k=!0,clearTimeout(lt),a.显示&&!v&&a.页==="剧情"&&(k=!1,xe(Kt(),!0)),It(gt)}oe(a.玩家头像);let $e=n("div");$e.appendChild(n("div",null,"玩家自定义头像 URL"));let we=n("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");we.style.color="var(--im-muted)",$e.appendChild(we),ae.appendChild(Se),ae.appendChild($e),Qt.appendChild(ae);let $t=n("input","im-set-url");$t.type="text",$t.inputMode="url",$t.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",$t.value=a.玩家头像,$t.setAttribute("aria-label","玩家头像地址"),Qt.appendChild($t);let Gt=n("div","im-set-acts"),Ce=n("button","im-set-btn","清空");Ce.type="button",Ce.addEventListener("click",function(){$t.value="",a.玩家头像=Nr(t,""),ze("已清空玩家头像")});let Yt=n("button","im-set-btn is-pri","保存头像");Yt.type="button",Yt.addEventListener("click",function(){let gt=String($t.value||"").trim(),qt=ke(gt);if(gt&&!qt){It("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}a.玩家头像=Nr(t,qt),ze(a.玩家头像?"已保存玩家头像":"已清除玩家头像")}),Gt.appendChild(Ce),Gt.appendChild(Yt),Qt.appendChild(Gt),N.general.appendChild(Qt);let de=n("div","im-set-row");de.appendChild(n("span","k","暗骰池"));let pe=n("button","im-switch");pe.type="button",pe.setAttribute("aria-label","暗骰池开关"),pe.setAttribute("aria-pressed",String(!!a.骰子)),pe.addEventListener("click",function(){a.骰子=li(!a.骰子),pe.setAttribute("aria-pressed",String(a.骰子)),Re&&Re.刷新()}),de.appendChild(pe),N.dice.appendChild(de),Re=bi({doc:e,元素:n,清空:ee,读池:ci,掷一轮:qn,订阅骰池:di,骰子已开:cn}),Re.node.style.borderBottom="0",N.dice.appendChild(Re.node),En=jn({doc:e,元素:n,win:t,提示:It}),N.audio.appendChild(En.node),N.cache.appendChild(yi({doc:e,元素:n,提示:It,win:t})),l.appendChild(p),l.appendChild(_),l.appendChild(W),I.appendChild(l),o.appendChild(I)}function Po(){try{let l=e.querySelector("#option_regenerate, #regenerate");if(l&&typeof l.click=="function"){a.已滚动离开底部=!1,a.上次剧情底距=0,a.上次剧情顶=null,l.click(),tn(!0),It("已触发重写");return}let p=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(p&&typeof p.regenerate=="function"){a.已滚动离开底部=!1,a.上次剧情底距=0,a.上次剧情顶=null,p.regenerate(),tn(!0),It("已触发重写");return}It("当前环境未检测到酒馆重写入口")}catch{It("触发重写失败，请切回原生模式操作。")}}function Ur(){let l=String(ft.value||"").trim();if(!l)return;let p=e.querySelector("#send_textarea"),h=e.querySelector("#send_but");if(!p){It("未找到酒馆输入框，草稿已保留。");return}let _=String(p.value||"").replace(/\s+$/,"");p.value=_?_+`
`+l:l;try{p.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let z=e.querySelector("#options");if(z&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(z).display!=="none"){let N=e.querySelector("#options_button");N&&typeof N.click=="function"&&N.click()}}catch{}if(h&&typeof h.click=="function"){ft.value="",Ct(),a.已滚动离开底部=!1,a.上次剧情底距=0,a.上次剧情顶=null;try{h.click()}catch{ft.value=l,Ct(),It("触发发送失败，草稿已保留。");return}tn(!0),It("已发送行动")}else ft.value="",Ct(),It("已填入酒馆输入框，请切回原生模式手动发送。")}function Kr(){mn.forEach(function(l){let p=a.页===l;Mt[l]&&(p?Mt[l].setAttribute("aria-current","page"):Mt[l].removeAttribute("aria-current")),Un[l]&&(p?Un[l].setAttribute("aria-current","page"):Un[l].removeAttribute("aria-current"))})}function Fe(l){mn.includes(l)||(l="剧情"),a.页==="剧情"&&l!=="剧情"&&Di(),a.页=l,Co(t,l),Kr();let h=l==="剧情";ie.classList.toggle("is-hide",!h),ge.classList.toggle("is-hide",!h),Z.classList.toggle("is-hide",!h),yt.classList.toggle("is-hide",h);let _=Kt();Qn(_),h&&$r()}function Go(l){let p=l.世界||{};ee(c),ee(S);let h=Ao(p);h.length>1?(h.slice(0,-1).forEach(function(ct,ht){ht>0&&c.appendChild(n("span","sep","/")),c.appendChild(e.createTextNode(ct))}),c.style.display="",S.textContent=h[h.length-1]):(c.style.display="none",S.textContent=h[0]);let _=h.join(" · ");S.title=_,c.title=_,ee(st);let z=p.时刻||{};if(z.月&&z.日){let W=String(z.月).padStart(2,"0"),ct=String(z.日).padStart(2,"0");st.appendChild(n("span","im-cal-big",W+"/"+ct));let ht=n("span","im-cal-sub"),Dt=(z.年?z.年+"年":"")+(z.时间?(z.年?" · ":"")+z.时间:"");Dt&&ht.appendChild(n("b",null,Dt)),p.天气&&ht.appendChild(n("span",null,p.天气)),st.appendChild(ht)}else st.textContent=ni(p.时刻)+(p.天气?" · "+p.天气:"");let N=Br(p);Q.setAttribute("data-bg-tone",N.tone),Xt.classList.toggle("is-hide",!N.url),N.url?(U.getAttribute("data-bg-url")!==N.url&&(U.setAttribute("data-bg-url",N.url),Le(U,N.url,{win:t})),U.style.display="block"):(U.removeAttribute("data-bg-url"),U.style.display="none");let rt=String(p.深度)+"|"+String(p.位置&&p.位置.小区域||"");a.上次位置键=rt}function Kn(l,p,h,_){let z=n("div","im-vg "+_),N=n("div","im-vg-top");N.appendChild(n("span","im-vg-lb",l));let rt=n("span","im-vg-n"),W=String(p||"").split("/");rt.appendChild(n("b",null,W[0])),W.length>1&&rt.appendChild(n("small",null,"/"+W[1])),N.appendChild(rt);let ct=n("div","im-vg-tr"),ht=n("i");return ht.style.width=Math.max(0,Math.min(100,h))+"%",ct.appendChild(ht),z.appendChild(N),z.appendChild(ct),z}function Uo(l){ee(ie);let p=l.玩家||{生命:{},状态:{异常:{}}},h=p.生命||{},_=h.最大HP>0&&h.当前HP/h.最大HP<.3,z=l.饱食度<30,N=l.士气<30,rt=p.状态&&p.状态.异常||{},W=Object.keys(rt);p.状态&&p.状态.体虚&&W.unshift("体虚");let ct=n("button","im-mv-nums");ct.type="button",ct.setAttribute("aria-label","查看玩家状态详情");let ht=(Tt,ne,ce,_t)=>{let Vt=n("span","im-mv-chip "+Tt+(_t?" is-low":""));Vt.appendChild(n("i")),Vt.appendChild(e.createTextNode(ne+" "+Math.max(0,Math.round(ce||0)))),ct.appendChild(Vt)};ht("hp","HP",h.当前HP,_),h.最大MP>0&&ht("mp","MP",h.当前MP,!1),ht("sat","饱",l.饱食度,z),ht("mor","士",l.士气,N),W.length&&ct.appendChild(n("span","im-mv-ail",W[0]+(W.length>1?"+"+(W.length-1):""))),ct.addEventListener("click",function(){Fe("玩家")}),ie.appendChild(ct);let Dt=Object.keys(l.在场||{}).length,Ot=n("button","im-mv-party","在场 "+Dt+" ›");Ot.type="button",Ot.addEventListener("click",function(){Fe("关系")}),ie.appendChild(Ot)}function Ko(l){Uo(l),ee(te);let p=l.玩家||{生命:{},状态:{异常:{}},金钱:0},h=p.生命||{},_=l.饱食度<30,z=l.士气<30,N=p.状态&&p.状态.异常||{},rt=Object.keys(N);p.状态&&p.状态.体虚&&rt.unshift("体虚");let W=n("section"),ct=n("div","im-vitals-hd");ct.appendChild(n("span",null,"状态 · VITALS")),ct.appendChild(n("i")),W.appendChild(ct);let ht=n("div","im-vgrid");ht.appendChild(Kn("HP",Math.max(0,Math.round(h.当前HP||0))+"/"+Math.max(0,Math.round(h.最大HP||0)),h.最大HP>0?h.当前HP/h.最大HP*100:0,"hp")),ht.appendChild(Kn("MP",Math.max(0,Math.round(h.当前MP||0))+"/"+Math.max(0,Math.round(h.最大MP||0)),h.最大MP>0?h.当前MP/h.最大MP*100:0,"mp")),ht.appendChild(Kn(_?"饱食 · 低":"饱食",String(Math.max(0,Math.round(l.饱食度||0))),l.饱食度||0,_?"low":"sat")),ht.appendChild(Kn(z?"士气 · 低":"士气",String(Math.max(0,Math.round(l.士气||0))),l.士气||0,z?"low":"mor")),W.appendChild(ht);let Dt=n("div","im-sub-row"),Ot=n("div","im-ail-wrap");rt.length?rt.forEach(function(gt){let qt=N[gt]||{},Zt=gt+(gt!=="体虚"&&qt.级?"·"+qt.级+"级":"")+(qt.部位?" "+qt.部位:"")+(qt.剩余?" "+qt.剩余:""),en=n("span","im-pill",Zt);en.setAttribute("data-lv",gt==="体虚"?"0":String(qt.级||1)),Ot.appendChild(en)}):Ot.appendChild(n("span","im-quiet","无异常")),Dt.appendChild(Ot),Dt.appendChild(n("span","im-gold-camp",(p.金钱||0)+" G · "+(l.世界&&l.世界.营地||"未设营地"))),W.appendChild(Dt),te.appendChild(W);let Tt=n("div","im-tilt-sep");Tt.appendChild(Wt(e,"斜线分隔1")),te.appendChild(Tt);let ne=l.在场||{},ce=Object.keys(ne),_t=n("section","im-party-sec"),Vt=n("div","im-party-hd");Vt.appendChild(n("b",null,"此刻在场 · "+ce.length+" 人"));let Qt=n("button","im-party-link","查看全部 → 关系");Qt.type="button",Qt.addEventListener("click",function(){kn(!1),Fe("关系")}),Vt.appendChild(Qt),_t.appendChild(Vt);let ae=n("div","im-party-list");ce.length?ce.forEach(function(gt){let qt=ne[gt]||{},Zt=n("div","im-p-row"),en=n("div","im-p-top");en.appendChild(n("span","im-p-name",gt)),qt.此刻状态&&en.appendChild(n("span","im-p-state",qt.此刻状态)),Zt.appendChild(en),qt.心声&&Zt.appendChild(n("div","im-p-thought","「"+qt.心声+"」")),ae.appendChild(Zt)}):ae.appendChild(n("div","im-quiet","当前独自一人")),_t.appendChild(ae),te.appendChild(_t);let Se=n("div","im-tilt-sep");Se.appendChild(Wt(e,"斜线分隔2")),te.appendChild(Se);let oe=n("section","im-acc-sec"),ze=l.委托||{},$e=Object.keys(ze),we=n("button","im-acc-btn is-gold");we.type="button",we.setAttribute("aria-expanded",String(a.委托展开)),we.appendChild(n("span",null,"委托"));let $t=n("span","arr");$t.appendChild(Wt(e,"下角")),we.appendChild($t);let Gt=n("div","im-acc-body"+(a.委托展开?"":" is-hide"));$e.length?$e.forEach(function(gt){let qt=ze[gt]||{},Zt=[gt,qt.报酬,qt.状态].filter(Boolean).join(" · ");Gt.appendChild(n("div","im-acc-line",Zt))}):Gt.appendChild(n("div","im-quiet","暂无进行中的委托")),we.addEventListener("click",function(){a.委托展开=!a.委托展开,we.setAttribute("aria-expanded",String(a.委托展开)),Gt.classList.toggle("is-hide",!a.委托展开)}),oe.appendChild(we),oe.appendChild(Gt);let Ce=(l.世界&&l.世界.传闻||[]).filter(Boolean),Yt=n("button","im-acc-btn is-cyan");Yt.type="button",Yt.setAttribute("aria-expanded",String(a.传闻展开)),Yt.appendChild(n("span",null,"传闻"));let de=n("span","arr");de.appendChild(Wt(e,"下角")),Yt.appendChild(de);let pe=n("div","im-acc-body"+(a.传闻展开?"":" is-hide"));Ce.length?Ce.forEach(function(gt){pe.appendChild(n("div","im-acc-line is-muted",gt))}):pe.appendChild(n("div","im-quiet","今日暂无新传闻")),Yt.addEventListener("click",function(){a.传闻展开=!a.传闻展开,Yt.setAttribute("aria-expanded",String(a.传闻展开)),pe.classList.toggle("is-hide",!a.传闻展开)}),oe.appendChild(Yt),oe.appendChild(pe),te.appendChild(oe),l.GM锐评&&te.appendChild(n("div","im-gm-note","GM："+l.GM锐评))}function Oi(l,p,h){let _=n("div",p);if(h!==void 0){let z=ke(h);if(!z)return _.textContent=String(l||"？").slice(0,1),_;let N=n("img");return N.alt=String(l||""),N.loading="eager",N.decoding="async",N.referrerPolicy="no-referrer",N.addEventListener("error",function(){ee(_),_.textContent=String(l||"？").slice(0,1)}),N.src=z,_.appendChild(N),_}return Si({容器:_,名:l,元素:n,清空:ee,win:t,挂载弹性图:Le,loading:"lazy"}),_}function Xo(l){let p=String(l||"").trim(),h=n("button","im-codex");h.type="button",h.setAttribute("aria-label","查看"+p+"大图"),h.appendChild(n("span","im-codex-tab","图鉴"));let _=n("div","im-codex-pic"),z=Dn(p),N=Bn(p);if(z||N){let W=n("img");W.alt=p,W.loading="lazy",W.decoding="async",Le(W,z||N,{额外备用:N&&z&&N!==z?[N]:[],回调失败:function(){ee(_),_.appendChild(n("div","im-codex-fallback","CG · "+p))},win:t}),_.appendChild(W)}else _.appendChild(n("div","im-codex-fallback","CG · "+p));h.appendChild(_);let rt=n("div","im-codex-foot");return rt.appendChild(n("span","im-codex-name","图鉴 · "+p)),rt.appendChild(n("span","im-codex-cue","点击放大")),h.appendChild(rt),h.addEventListener("click",function(){Ie.开灯箱(p,null)}),h}function Qo(l){let p=ht=>{for(let Dt of ht){let Ot=l.querySelector&&l.querySelector(Dt);if(Ot&&Ot.textContent)return Ot.textContent.trim()}return""},h=l.getAttribute("data-r")||p([".mz-r",".custom-mz-r"])||"判定",_=p([".mz-n",".custom-mz-n"]),z=p([".mz-v",".custom-mz-v"]),N=p(["em"]),rt=p([".mz-sk",".custom-mz-sk"]),W=[];_&&W.push(_),z&&W.push(z+(N?"/"+N:"")),rt&&W.push(rt),W.push(h);let ct=n("span","im-check",W.join("｜"));return ct.setAttribute("data-r",h),ct}function Yo(l,p,h){let _=n("div","im-dlg is-npc");_.appendChild(Oi(l,"im-ava"));let z=n("div","im-dlg-body");z.appendChild(n("div","im-spk-tag",l));let N=n("div","im-bubble-npc"),rt=n("p");return h?String(p||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(ct){ct&&(/^[「『“"][\s\S]*[」』”"]$/.test(ct)?rt.appendChild(e.createTextNode(ct)):rt.appendChild(n("span","im-dlg-act",ct)))}):rt.textContent=String(p||""),N.appendChild(rt),z.appendChild(N),_.appendChild(z),_}function Wo(l){let p=n("div","im-dlg is-user"),h=n("div","im-bubble-user");return h.appendChild(n("p",null,l)),p.appendChild(h),p.appendChild(Oi("我","im-ava",a.玩家头像)),p}function Zo(l){let p=l.querySelector&&l.querySelector(".mz-qsin, .custom-mz-qsin"),h=l.querySelector&&l.querySelector(".mz-qwho, .custom-mz-qwho"),_=l.querySelector&&l.querySelector(".mz-t, .custom-mz-t"),z=p&&p.textContent?p.textContent.trim():"",N=h&&h.textContent?h.textContent.trim():"",rt=_&&_.textContent?_.textContent.trim():String(l.textContent||"").trim(),W=fo[z]||{色:"#d96a2b",字:z.slice(0,1)||"念"},ct=n("div","im-closeup-wrap"),ht=n("article","im-closeup");ht.style.setProperty("--cu-color",W.色),ht.appendChild(n("span","im-cu-wm",W.字)),ht.appendChild(Oi(N||"？","im-cu-ava"));let Dt=n("div","im-cu-content"),Ot=n("div","im-cu-meta");return z&&Ot.appendChild(n("span","im-cu-sin",z)),N&&Ot.appendChild(n("span","im-cu-who",N)),Dt.appendChild(Ot),Dt.appendChild(n("p","im-cu-line",rt)),ht.appendChild(Dt),ct.appendChild(ht),ct}function Xr(l,p,h,_){let z=String(l||"").split(/\n+/),N=_||Bi(h.人物,h.在场),rt=[];function W(){let ct=rt.map(Ot=>Ot.trim()).filter(Boolean).join(`
`);if(rt=[],!ct)return;let ht=n("div","im-narr-wrap"),Dt=n("div","im-narr");ct.split(`
`).forEach(function(Ot){Dt.appendChild(n("p",null,Ot))}),ht.appendChild(Dt),p.push(ht)}z.forEach(function(ct){let ht=ct.trim();if(!ht||Vn(ht))return;let Dt=Dr(ht,h.人物,h.在场,N);Dt?(W(),p.push(Yo(Dt.speaker,Dt.content,Dt.mixed))):rt.push(ht)}),W()}function Ri(l,p){let h=l.getAttribute&&l.getAttribute("is_user")==="true",_=n("article","im-floor"+(h?" is-user":"")),z=l.querySelector&&l.querySelector(".mes_text")||l;if(!h&&Xn(l))return _;if(h)return _.appendChild(Wo(String(z.textContent||"").trim()||"（空消息）")),_;let N=Bi(p.人物,p.在场),rt=[],W=!1,ct=null;function ht(){ct&&ct.childNodes&&ct.childNodes.length&&rt.push(ct),ct=null}function Dt(){return ct||(ct=n("div","im-narr-wrap")),ct}function Ot(Tt){if(!Tt)return;if(Tt.nodeType===3){let _t=String(Tt.textContent||"");if(!_t.trim())return;if(Vn(_t)){W=!0;return}_t.split(/\n+/).some(Qt=>!!Dr(Qt,p.人物,p.在场,N))?(ht(),Xr(_t,rt,p,N)):Dt().appendChild(n("p","im-narr",_t.trim()));return}if(Tt.nodeType!==1)return;let ne=String(Tt.tagName||"").toUpperCase();if(Mo(Tt,ne)){W=!0;return}if(De(Tt,"mz-d")){Dt().appendChild(Qo(Tt));return}let ce=ne==="FIGURE"&&Tt.getAttribute&&Tt.getAttribute("data-id")?Tt:De(Tt,"mz-cgw")&&Tt.querySelector?Tt.querySelector("figure[data-id]"):null;if(ce&&ce.getAttribute("data-id")){ht(),rt.push(Xo(ce.getAttribute("data-id")));return}if(De(Tt,"mz-qw")){ht(),rt.push(Zo(Tt));return}if(ne==="P"||ne==="DIV"||ne==="SECTION"||ne==="BLOCKQUOTE"){if(!Tt.querySelector||!Tt.querySelector(Lo)){let Vt=String(Tt.textContent||"").trim();if(!Vt)return;if(Vn(Vt)){W=!0;return}ht(),Xr(Vt,rt,p,N);return}Array.prototype.forEach.call(Tt.childNodes||[],Ot),ht();return}ne!=="BR"&&Array.prototype.forEach.call(Tt.childNodes||[],Ot)}if(Array.prototype.forEach.call(z.childNodes||[],Ot),ht(),rt.length)rt.forEach(function(Tt){_.appendChild(Tt)});else{if(W||Xn(l))return _;let Tt=n("div","im-narr-wrap");Tt.appendChild(n("p","im-narr",String(z.textContent||"").trim()||"（空消息）")),_.appendChild(Tt)}return _}function Qr(){let l=e.querySelector("#chat");return!l||!l.querySelectorAll?[]:Array.prototype.slice.call(l.querySelectorAll(".mes"))}function Yr(l){if(!l)return"";try{let p=l.querySelector&&l.querySelector(".mes_text")||l,h=[],_=z=>{if(!z)return;if(z.nodeType===3){let rt=String(z.nodeValue!==void 0?z.nodeValue:z.textContent||"");rt&&rt.trim()&&h.push(rt.trim());return}if(z.nodeType!==1)return;let N=String(z.tagName||"").toUpperCase();N==="SCRIPT"||N==="STYLE"||N==="PRE"||N==="CODE"||N==="IFRAME"||N==="TEXTAREA"||N==="NOSCRIPT"||z.classList&&(z.classList.contains("TH-render")||z.classList.contains("custom-TH-render")||z.classList.contains("mf-precheck")||z.classList.contains("mz-sb")||z.classList.contains("custom-mz-sb")||z.classList.contains("mz-var")||z.classList.contains("custom-mz-var"))||Array.prototype.forEach.call(z.childNodes||[],_)};return _(p),h.join(" ").replace(/显示前端代码块[\s\S]*/g,"").replace(/\s+/g," ").trim()}catch{return""}}function Xn(l){if(!l)return!1;try{if(l.querySelector&&(l.querySelector("#mf-setup")||l.querySelector(".mf-precheck")))return!0;let p=l.getAttribute?l.getAttribute("mesid"):null,h=l.getAttribute?l.getAttribute("is_user")==="true":!1,_=String(l.textContent||"");if(_.includes("【开局向导】")||_.includes("正在载入建档向导")||_.includes("若此处只看到文字或代码块"))return!0;if((p==="0"||p===0)&&!h){if(_.includes("冒险者登记"))return!0;let N=Yr(l).length>=80;if(!N&&l.querySelector&&l.querySelector("iframe, .TH-render, .custom-TH-render")||!Fi()&&!N)return!0}}catch{}return!1}function Wr(){if(clearTimeout(et),et=0,ut=0,O&&typeof O.销毁=="function")try{O.销毁()}catch{}O=null,R&&R.parentNode&&R.parentNode.removeChild(R),R=null}function Jo(){if(O&&R){if(typeof O.设定主题=="function")try{O.设定主题(a.主题)}catch{}return R}let l=t.__DMK_SETUP_LOADER__;if(!l||typeof l.挂载!="function")return null;let p=n("div","im-wizard-wrap"),h=n("div","im-wizard-bar");h.appendChild(n("b",null,"冒险者登记 · 沉浸建档"));let _=n("button","im-empty-act is-ghost","回原生 #0");_.type="button",_.style.padding="4px 10px",_.style.fontSize="11.5px",_.addEventListener("click",Ze),h.appendChild(_),p.appendChild(h);let z=n("div","im-wizard-host");z.addEventListener("setup:done",function(){Et=!0,It("建档已完成，正在开启第一段剧情…"),Yn(!0),Vi(!0)}),p.appendChild(z);try{let N=l.挂载(z,{影子根:!0,内嵌:!0,主题:a.主题,文档:e});return N?(O=N,R=p,ut=0,clearTimeout(et),et=0,a.已滚动离开底部=!1,wt.classList.remove("is-on"),p):null}catch(N){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",N&&N.message),null}}function Fi(){try{let l=typeof getVariables=="function"?getVariables:t.getVariables;return typeof l!="function"?!1:!!(l({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function Zr(l,p){let h=Fi(),_=p.length===1&&Xn(p[0]),z=!h&&p.length===1&&Yr(p[0]).length<80;if(!h&&(_||z||p.length===0||!l||!l.就绪)||Et){let W=Jo();if(W)return W;let ct=n("div","im-empty-story");if((_||p.some(Xn))&&ut<15&&!b){ct.appendChild(n("b",null,"冒险者登记 · 正在载入")),ct.appendChild(n("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),et||(et=setTimeout(function(){et=0,ut+=1,!b&&a.显示&&!v&&xe(Kt(),!0)},400));let Ot=n("button","im-empty-act is-ghost","直接回原生建档 →");return Ot.type="button",Ot.addEventListener("click",Ze),ct.appendChild(Ot),ct}ct.appendChild(n("b",null,"冒险者登记 · 尚未建档")),ct.appendChild(n("p",null,_?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let Dt=n("button","im-empty-act","切回原生完成建档 →");return Dt.type="button",Dt.addEventListener("click",Ze),ct.appendChild(Dt),ct}let rt=n("div","im-empty-story");return rt.appendChild(n("b",null,"建档已完成")),rt.appendChild(n("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),rt}function Jr(l){let p=j.firstChild,h=p&&(p.className==="im-load-more"||p.classList&&p.classList.contains("im-load-more"))?p:j.querySelector?j.querySelector(".im-load-more"):null;if(l<=0){h&&h.parentNode&&h.parentNode.removeChild(h);return}let _="载入更早楼层（剩余 "+l+" 楼）";if(h){h.textContent=_;return}let z=n("button","im-load-more",_);z.type="button",z.addEventListener("click",function(){let N=j.scrollHeight||0,rt=j.scrollTop||0;a.显示楼数+=a.每页楼数,xe(Kt(),!0,!1,!0);let W=Math.max(0,rt+((j.scrollHeight||0)-N));Te(),j.scrollTop=W,a.上次剧情顶=W,a.上次剧情底距=Math.max(0,(j.scrollHeight||0)-W-(j.clientHeight||0)),a.已滚动离开底部=a.上次剧情底距>120,wt.classList.toggle("is-on",a.已滚动离开底部)}),j.firstChild&&typeof j.insertBefore=="function"?j.insertBefore(z,j.firstChild):j.appendChild(z)}function xe(l,p,h,_){let z=Qr();if(!z.length){X=[];let _t=Zr(l,z);if(_t&&_t===R&&_t.parentNode===j)return;Te(),ee(j),j.appendChild(_t);return}let N=z.length,rt=Math.max(0,N-a.显示楼数),W=z.slice(rt),ct=rt,ht=Ci(t);if(!p&&X.length>0&&!O){let _t=W.length?X.indexOf(W[0]):-1,Vt=_t>=0?X.length-_t:0,Qt=_t>=0&&Vt>0&&Vt<=W.length;if(Qt){for(let ae=0;ae<Vt;ae++)if(X[_t+ae]!==W[ae]){Qt=!1;break}}if(Qt&&Array.prototype.slice.call(j.children).filter(oe=>!De(oe,"im-load-more")&&!De(oe,"im-empty-story")&&!De(oe,"im-wizard-wrap")).length>0){let oe=!1,ze=0;if(_t>0){Te();for(let $t=0;$t<_t;$t++){let Gt=s.get(X[$t]);Gt&&Gt.node&&Gt.node.parentNode===j&&(ze+=Gt.node.offsetHeight||0,j.removeChild(Gt.node))}}Jr(ct);let $e=h&&Vt===W.length&&Vt>0?Vt-1:0;for(let $t=$e;$t<Vt;$t++){let Gt=W[$t],Ce=Ni(Gt,a.玩家头像,ht),Yt=s.get(Gt);if(Yt&&Yt.fp===Ce)continue;let de=Ri(Gt,l),pe=!de||!de.children||de.children.length===0,gt=Yt&&Yt.node;if(s.set(Gt,{fp:Ce,node:de,空:pe}),pe){gt&&gt.parentNode===j&&j.removeChild(gt);continue}if(gt&&gt.parentNode===j)j.replaceChild(de,gt),$t===W.length-1&&(oe=!0);else{xe(l,!0);return}}for(let $t=Vt;$t<W.length;$t++){let Gt=W[$t],Ce=Ni(Gt,a.玩家头像,ht),Yt=Ri(Gt,l),de=!Yt||!Yt.children||Yt.children.length===0;s.set(Gt,{fp:Ce,node:Yt,空:de}),de||(j.appendChild(Yt),oe=!0)}if(X=W.slice(),!Array.prototype.slice.call(j.children).some($t=>De($t,"im-floor"))){xe(l,!0);return}if(a.已滚动离开底部){if(ze>0){let $t=Math.max(0,(j.scrollTop||0)-ze);Te(),j.scrollTop=$t,a.上次剧情顶=$t}}else oe&&tn(!1);return}}let Dt=a.已滚动离开底部,Ot=j.scrollTop||0,Tt=yn()&&(Ot>0||!a.已滚动离开底部)?Ot:a.上次剧情顶,ne=0,ce=[];if(W.forEach(function(_t){let Vt=Ni(_t,a.玩家头像,ht),Qt=Ri(_t,l),ae=!Qt||!Qt.children||Qt.children.length===0;s.set(_t,{fp:Vt,node:Qt,空:ae}),ae||(ce.push(Qt),ne+=1)}),ne===0){X=[];let _t=Zr(l,z);if(_t&&_t===R&&_t.parentNode===j)return;Te(),ee(j),j.appendChild(_t);return}Et=!1,Wr(),Te(),ee(j),Jr(ct),ce.forEach(function(_t){j.appendChild(_t)}),X=W.slice(),_||$r(Dt,Tt)}function Qn(l){if(a.页==="剧情"){let h=k||!j.children.length;k=!1,xe(l,h);return}let p=yt.scrollTop||0;if(ee(yt),!l.就绪){yt.appendChild(n("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}vn.渲染页(a.页,l),yt.scrollTop=p}function Yn(l){if(b||v||!a.显示)return;let p=Kt();fi(p,t),Kr(),Go(p),Ko(p);let h=a.页==="剧情";if(ie.classList.toggle("is-hide",!h),ge.classList.toggle("is-hide",!h),Z.classList.toggle("is-hide",!h),yt.classList.toggle("is-hide",h),h){let _=!!l||k;k=!1,xe(p,_)}else Qn(p)}function $i(){if(b||v||!a.显示||a.页!=="剧情")return;let l=Date.now();f=l+700,clearTimeout(lt);let p=l-g,h=function(){A=0,g=Date.now(),!(b||v||!a.显示||a.页!=="剧情")&&xe(Kt(),!1,!0)};p>=300?(clearTimeout(A),h()):A||(A=setTimeout(h,300-p))}function Vi(l){if(l&&(k=!0),!l&&Date.now()<f){$i();return}clearTimeout(lt),lt=setTimeout(function(){if(b||v||!a.显示||a.页!=="剧情")return;let p=function(){kt=0;let h=k;k=!1,xe(Kt(),h,!1)};typeof t.requestAnimationFrame=="function"?(kt&&t.cancelAnimationFrame(kt),kt=t.requestAnimationFrame(p)):p()},80)}function ts(){if(nt||typeof MutationObserver!="function")return;let l=e.querySelector("#chat");if(l)try{nt=new MutationObserver(function(){Date.now()<f?$i():Vi(!1)}),nt.observe(l,{childList:!0,subtree:!0,characterData:!0})}catch{}}function Hi(){if(nt){try{nt.disconnect()}catch{}nt=null}if(clearTimeout(lt),clearTimeout(A),A=0,kt&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(kt)}catch{}kt=0}}function ta(){if(!(b||v)){a.显示=!0,o.removeAttribute("data-hidden"),e.body.setAttribute("data-dmk-mode","immersion"),Ho();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}ts(),Yn(!0);try{t.localStorage.setItem(_r,"immersion")}catch{}}}function es(){b||(a.页==="剧情"&&Di(),wn(),a.显示=!1,o.setAttribute("data-hidden","1"),kn(!1),Ie.关灯箱(),vn.关头像弹窗(),Oe(),_e(),Hi(),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ii())}let ea=function(l){if(!(!a.显示||v||b||l.key!=="Escape")){if(vn.头像弹窗已开()){l.stopPropagation(),vn.关头像弹窗();return}if(Ie.已开()){l.stopPropagation(),Ie.关灯箱();return}if(le){l.stopPropagation(),Oe();return}if(I){l.stopPropagation(),_e();return}o.getAttribute("data-more")==="1"&&(l.stopPropagation(),qe(!1))}};e.addEventListener("keydown",ea);let ns=ai(function(){a.显示&&!v&&!b&&Yn(!1)}),Wn=jr(t);function na(l){b||(v=!l,mi(l,t),l?a.显示&&ta():(a.页==="剧情"&&Di(),wn(),o.setAttribute("data-hidden","1"),Hi(),Ie.关灯箱(),Oe(),_e(),He(e),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ii()))}function ia(){if(b||L)return;let l=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!l||!l.CHAT_CHANGED){B<20&&(B+=1,q=setTimeout(ia,500));return}try{let p=eventOn(l.CHAT_CHANGED,function(){if(b)return;let h=jr(t);if(h!==void 0){if(!Wn&&h){Wn=h,na(!0);return}Wn&&na(h===Wn)}});L=function(){p&&typeof p.stop=="function"&&p.stop()}}catch{}}ia();function Pi(){if(b)return;let l=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!l){G<20&&(G+=1,F=setTimeout(Pi,500));return}let p=["MESSAGE_EDITED","MESSAGE_DELETED"],h=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],_=p.concat(h,["STREAM_TOKEN_RECEIVED"]),z=!1;_.forEach(function(N){if(!D.has(N)){if(!l[N]){z=!0;return}try{let rt=N==="STREAM_TOKEN_RECEIVED"?$i:function(){Vi(p.includes(N))},W=eventOn(l[N],rt);D.add(N),y.push(function(){W&&typeof W.stop=="function"&&W.stop()})}catch{}}}),z&&G<20&&(G+=1,F=setTimeout(Pi,500))}Pi();let ra=function(){b||!a.显示||v||O||Qr().length>1||Fi()&&!Et||(ut=0,xe(Kt(),!0))};try{t.addEventListener("dmk-setup-ready",ra)}catch{}let aa=function(){try{let l=t.localStorage.getItem(zi)==="light"?"light":"dark";l!==a.主题&&Y(l,!1)}catch{}};try{t.addEventListener("mz-theme-change",aa)}catch{}let oa=function(){b||Hr()};try{t.addEventListener("mz-audio-change",oa)}catch{}let sa=function(){b||(k=!0,clearTimeout(lt),a.显示&&!v&&(a.页==="剧情"?(k=!1,xe(Kt(),!0)):a.页==="关系"&&Qn(Kt())))};try{t.addEventListener(We,sa)}catch{}let Zn=typeof window<"u"?window:t,Jn=function(){b||ti.销毁()};try{Zn.addEventListener("pagehide",Jn,{once:!0})}catch{}try{Zn.addEventListener("unload",Jn,{once:!0})}catch{}let ti={显示:ta,隐藏:es,切换页面:Fe,刷新:function(){Yn(!0)},状态:a,销毁:function(){if(!b){if(b=!0,Hi(),wn(),E&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(E)}catch{}E=0}clearTimeout(q),clearTimeout(F);try{ns()}catch{}try{L&&(L(),L=null)}catch{}y.forEach(function(l){try{l()}catch{}}),y=[],D.clear();try{t.removeEventListener("dmk-setup-ready",ra)}catch{}try{t.removeEventListener("mz-theme-change",aa)}catch{}try{t.removeEventListener("mz-audio-change",oa)}catch{}try{t.removeEventListener(We,sa)}catch{}try{e.removeEventListener("keydown",ea)}catch{}try{Zn.removeEventListener("pagehide",Jn)}catch{}try{Zn.removeEventListener("unload",Jn)}catch{}Wr(),Ie.关灯箱(),vn.关头像弹窗(),Oe(),_e(),He(e),t.__DMK_SHELL__||hi(t),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ii(),o.parentNode&&o.parentNode.removeChild(o);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}_o=null}}};return t.__DMK_IMMERSION__=ti,_o=ti,ti}var _o,al,No=me(()=>{An();on();Ye();Ji();lr();qi();wi();Fn();Nn();po();Ar();To();_o=null;al=zo});var la=`/* ============================================================
   迷宫饭 · 冒险面板 — 设计令牌 v2（冷素白日间 / 深石青蓝夜间）
   来源：v5 定案；默认日间（去黄、清透冷象牙素纸），[data-theme="dark"] 为深石青蓝洗底。
   规则：组件只读本文件定义的语义变量；仅把 data-theme 挂在浮层根，不污染宿主。
   ============================================================ */
#dmk-root, [data-dmk-tokens] {
  --serif:"Noto Serif SC","Source Han Serif SC","Songti SC","STSong",Georgia,serif;
  --sans:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;

  /* 间距 / 圆角 / 字阶 */
  --t-12:12px; --t-14:14px; --t-16:16px; --t-18:18px; --t-20:20px;
  --t-24:24px; --t-30:30px; --t-36:36px;
  --w-regular:400; --w-medium:500; --w-semibold:600; --w-bold:700;
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-6:24px; --s-8:32px;
  --r-sm:2px; --r-md:4px; --r-lg:8px;
  --m-fast:120ms; --m-normal:180ms; --m-ease:ease-out;

  /* 日间：淡石青灰洗底 × 雾白同色系便签（去黄、柔和一体） */
  --veil:radial-gradient(ellipse at 20% 10%,rgba(235,239,237,.95) 0%,rgba(218,224,223,.95) 55%,rgba(202,210,210,.96) 100%);
  --canvas:#dde2e1;
  --slip:#f4f6f5;
  --slip-border:rgba(24,28,32,.18);
  --tint:rgba(24,28,32,.06);

  --ink:#181c20;
  --ink-2:#343b42;
  --ink-3:#4c565e;
  --hairline:rgba(24,28,32,.22);
  --hairline-strong:rgba(24,28,32,.52);

  --ribbon:#181c20;
  --ribbon-ink:#f7f7f4;
  --crimson:#b81a35;
  --crimson-ink:#fff9f5;
  --teal:#194f59;
  --teal-ink:#f5fbfa;
  --gold:#a6731e;
  --hp:#b81a35;
  --mp:#194f59;
  --ok:#316645;
  --warn:#a85e14;

  --wm-color:rgba(24,28,32,.065);
  --tab-idle:rgba(24,28,32,.09);
  --tab-idle-ink:#262b30;
  --ball-bg:#f4f6f5;
  --ball-fg:#181c20;
  --ball-ring:#181c20;
  --splash-a:rgba(184,26,53,.10);
  --splash-b:rgba(25,79,89,.12);
  --avatar-filter-idle:brightness(1.07) contrast(1.04) saturate(.66) opacity(.88);
  --avatar-filter-here:brightness(1.09) contrast(1.05) saturate(.94) opacity(1);
  --map-filter:none;
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.042'/%3E%3C/svg%3E");
  --panel-shadow:0 10px 24px -16px rgba(24,28,32,.18),0 1px 0 rgba(24,28,32,.05);

  /* 兼容既有语义别名 */
  --surface:var(--canvas);
  --surface-raised:var(--slip);
  --surface-sunken:var(--tint);
  --text-primary:var(--ink);
  --text-secondary:var(--ink-2);
  --text-tertiary:var(--ink-3);
  --text-on-action:var(--crimson-ink);
  --border:var(--hairline);
  --border-strong:var(--hairline-strong);
  --action:var(--crimson);
  --danger:var(--crimson);
  --success:var(--ok);
  --focus-ring:var(--crimson);
  --scrim:rgba(20,22,24,.36);
}

#dmk-root[data-theme="dark"], [data-dmk-tokens][data-theme="dark"] {
  /* 夜间：斑驳深石青蓝墨水洗底 */
  --veil:radial-gradient(ellipse at 18% 12%,rgba(28,50,58,.93) 0%,rgba(16,25,30,.95) 55%,rgba(12,16,20,.97) 100%);
  --canvas:#162228;
  --slip:#203038;
  --slip-border:rgba(242,236,224,.16);
  --tint:rgba(242,236,224,.065);

  --ink:#f2ece0;
  --ink-2:#c7d0cf;
  --ink-3:#9ab0b0;
  --hairline:rgba(242,236,224,.22);
  --hairline-strong:rgba(242,236,224,.52);

  --ribbon:#f2ece0;
  --ribbon-ink:#141d22;
  --crimson:#cf1f3c;
  --crimson-ink:#fff7f5;
  --teal:#5bb8c4;
  --teal-ink:#0f191d;
  --gold:#e2ae52;
  --hp:#e0435b;
  --mp:#5bb8c4;
  --ok:#76bf87;
  --warn:#e59d45;

  --wm-color:rgba(242,236,224,.055);
  --tab-idle:rgba(242,236,224,.10);
  --tab-idle-ink:#e0e6e4;
  --ball-bg:#1c2c34;
  --ball-fg:#f2ece0;
  --ball-ring:#e2ae52;
  --splash-a:rgba(207,31,60,.12);
  --splash-b:rgba(66,146,156,.13);
  --avatar-filter-idle:contrast(1.06) saturate(.62) opacity(.86);
  --avatar-filter-here:contrast(1.07) saturate(.92) opacity(1);
  --map-filter:brightness(.88) contrast(1.06);
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E");
  --panel-shadow:0 18px 40px -16px rgba(0,0,0,.62);
}

#dmk-root :where(button, a, input, select, textarea, [tabindex]):focus-visible,
[data-dmk-tokens] :where(button, a, input, select, textarea, [tabindex]):focus-visible {
  outline:2px solid var(--focus-ring);
  outline-offset:2px;
}

@media (prefers-reduced-motion: reduce) {
  #dmk-root *, #dmk-root *::before, #dmk-root *::after,
  [data-dmk-tokens] *, [data-dmk-tokens] *::before, [data-dmk-tokens] *::after {
    animation-duration:.01ms !important; transition-duration:.01ms !important;
  }
}
`;on();Ji();lr();qi();wi();Nn();Fn();var gn="dmk-root",Pn="dmk-capsule",Ro="dmk:shell:pos",Fo="dmk:shell:page",$o="dmk:theme",Rr="dmk:mode",ol={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},sl=`
#${gn}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${gn}[data-theme="dark"]{color-scheme:dark}
#${gn}[data-theme="light"]{color-scheme:light}
#${gn} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${Pn}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${Pn}:active{cursor:grabbing}
#${Pn}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${Pn} svg{width:20px;height:20px;display:block;pointer-events:none}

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

/* ===== 顶部无标题：浮空斜切缎带 + 沉浸切换 + 日/夜/齿轮/关闭 ===== */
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

.dmk-tools{display:flex;gap:6px;flex:0 0 auto;margin-left:auto;align-items:center}
.dmk-mode-btn{height:36px;flex:0 0 auto;padding:0 12px;border:1px solid var(--crimson);
  background:transparent;color:var(--crimson);cursor:pointer;
  font:700 12.5px/1 var(--serif);letter-spacing:.12em;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  transition:background 120ms,color 120ms;white-space:nowrap;
  -webkit-tap-highlight-color:transparent}
.dmk-mode-btn:hover{background:var(--crimson);color:var(--crimson-ink)}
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

/* ===== 设置覆盖层（独立全屏遮罩 + margin:auto 居中 + 粘性顶栏，避免移动端视口偏移裁掉 ×） ===== */
.dmk-set-scrim{position:fixed;inset:0;z-index:2147483645;pointer-events:auto;
  display:flex;flex-direction:column;overflow-y:auto;-webkit-overflow-scrolling:touch;
  padding:max(16px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px))
          max(16px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
  background:rgba(6,10,14,.58);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}
.dmk-set{position:relative;margin:auto;width:min(420px,100%);max-height:100%;overflow:auto;
  background:var(--slip);color:var(--ink);border-top:4px solid var(--crimson);
  box-shadow:var(--panel-shadow);display:none;flex-direction:column}
.dmk-set.dmk-on{display:flex}
.dmk-set-hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;
  padding:12px 16px;background:var(--ribbon);color:var(--ribbon-ink)}
.dmk-set-hd b{font:700 14.5px var(--serif);letter-spacing:.12em}
.dmk-set-tabs{display:flex;gap:0;background:var(--slip);border-bottom:1px solid var(--hairline-strong);padding:0 12px}
.dmk-set-tab{flex:1;min-height:36px;padding:6px 4px;border:0;border-bottom:2px solid transparent;background:transparent;
  color:var(--ink-3,var(--ink-2));font:700 12.5px/1.2 var(--serif);letter-spacing:.06em;cursor:pointer;white-space:nowrap;
  transition:color 120ms,border-color 120ms;-webkit-tap-highlight-color:transparent}
.dmk-set-tab:hover{color:var(--ink)}
.dmk-set-tab[aria-selected="true"]{color:var(--crimson);border-bottom-color:var(--crimson)}
.dmk-set-bd{padding:12px 16px 16px}
.dmk-set-pane{display:none;flex-direction:column;gap:8px}
.dmk-set-pane.is-active{display:flex}
.dmk-set .dmk-row{align-items:center;justify-content:space-between}
.dmk-set .dmk-row .v{text-align:right}
.dmk-switch{width:52px;height:30px;border-radius:15px;border:1px solid var(--hairline-strong);
  background:var(--tint);position:relative;cursor:pointer;flex:0 0 auto;padding:0;
  -webkit-tap-highlight-color:transparent}
.dmk-switch::after{content:"";position:absolute;top:2px;left:2px;width:24px;height:24px;
  border-radius:50%;background:var(--ink-2);transition:left 120ms ease}
.dmk-switch.dmk-on{background:var(--ok);border-color:var(--ok)}
.dmk-switch.dmk-on::after{left:24px;background:#fff}

/* ===== 手机端（<760px）：无边框铺满 + 顶栏 5 导航 ===== */
@media(max-width:759px){
  .dmk-drawer{width:auto;height:auto;max-height:none;inset:0;margin:0;
    transform:none;gap:8px;
    padding:max(10px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px))
            max(10px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));
    background-color:var(--canvas);background-image:var(--grain),var(--veil)}
  .dmk-drawer.dmk-on{transform:none}
  .dmk-wm{display:none}
  .dmk-top{gap:6px 8px;padding-bottom:6px;align-items:center;flex-wrap:wrap}
  .dmk-tabs{display:flex;flex-wrap:wrap;gap:4px 6px;flex:1 1 auto;overflow:visible;align-items:center}
  .dmk-tab{padding:5px 11px;font-size:13px;letter-spacing:.04em;min-height:32px;text-align:center;
    clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%)}
  .dmk-tab[aria-selected="true"]{padding:5px 13px;font-size:13px;transform:none}
  .dmk-tools{gap:4px;margin-left:auto}
  .dmk-mode-btn{height:30px;padding:0 9px;font-size:12px;letter-spacing:.06em}
  .dmk-ico,.dmk-gear,.dmk-close{width:30px;height:30px}
  .dmk-ico svg,.dmk-gear svg,.dmk-close svg{width:14px;height:14px}
  .dmk-gm{font-size:12.5px;padding:4px 12px 4px 8px}
  .dmk-body{flex:1;padding:2px 0 18px;scrollbar-width:none}
  .dmk-body::-webkit-scrollbar{display:none}
}
`,Bo=null;function Ue(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Do(t){try{let e=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!e)return;let i=e.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let n=i.characters&&i.characters[i.characterId];return"c:"+String(n&&n.avatar||i.characterId)}return""}catch{return}}function At(t,e,i){let n=Ue().document.createElement(t);return e&&(n.className=e),i!=null&&(n.textContent=String(i)),n}function Hn(t){let e=At("span");return e.style.display="inline-flex",e.innerHTML=ol[t]||"",e.firstChild||e}function hn(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function ll(){try{let t=Ue().localStorage.getItem(Ro);if(t){let e=JSON.parse(t);if(typeof e.x=="number"&&typeof e.y=="number")return e}}catch{}return{x:.96,y:.42}}function cl(t){try{Ue().localStorage.setItem(Ro,JSON.stringify(t))}catch{}}function Io(){try{return Ue().localStorage.getItem($o)==="dark"?"dark":"light"}catch{return"light"}}function dl(t){try{Ue().localStorage.setItem($o,t==="dark"?"dark":"light")}catch{}}function pl(){try{let t=Ue().localStorage.getItem(Fo)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":$n.includes(t)?t:""}catch{return""}}function Oo(t){try{Ue().localStorage.setItem(Fo,t)}catch{}}function Or(t){try{return t.localStorage.getItem(Rr)==="immersion"?"immersion":"native"}catch{return"native"}}function Vo(){let t=Ue(),e=t.__DMK_SHELL__;if(e){if(t.document.getElementById(gn))return e;e.销毁()}let i=t.document,n=At("div");n.id=gn;let s=At("style");s.textContent=la+`
`+Ai+`
`+sl,n.appendChild(s);let o={开:!1,页:pl()||"玩家",主题:Io(),骰子:cn(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:Ve[0]||"煮"};function r(c,S){if(o.主题=c==="dark"?"dark":"light",n.setAttribute("data-theme",o.主题),M&&(hn(M),M.appendChild(Hn(o.主题==="dark"?"日":"夜")),M.title=o.主题==="dark"?"切换日间":"切换夜间",M.setAttribute("aria-label",M.title)),S){dl(o.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let d=At("button",null);d.id=Pn,d.title="打开迷宫饭面板",d.setAttribute("aria-label","打开迷宫饭面板"),d.appendChild(Hn("锅")),n.appendChild(d);let a=At("div","dmk-scrim"),v=At("div","dmk-wm",o.页),b=At("div","dmk-drawer");b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","迷宫饭"),n.appendChild(a),n.appendChild(v),n.appendChild(b);let T=At("div","dmk-top"),x=At("div","dmk-tabs");x.setAttribute("role","tablist");let V=At("div","dmk-tools"),E=At("button","dmk-mode-btn","沉浸");E.type="button",E.title="进入全屏沉浸模式",E.setAttribute("aria-label","进入全屏沉浸模式");let M=At("button","dmk-ico"),X=At("button","dmk-gear");X.title="设置",X.setAttribute("aria-label","设置"),X.appendChild(Hn("齿轮"));let O=At("button","dmk-close");O.title="关闭",O.setAttribute("aria-label","关闭面板"),O.appendChild(Hn("关")),V.appendChild(E),V.appendChild(M),V.appendChild(X),V.appendChild(O),T.appendChild(x),T.appendChild(V);let R=At("div","dmk-gm");R.appendChild(At("b",null,"GM"));let et=At("span");R.appendChild(et);let ut=At("div","dmk-body dmk-pages-scope");b.appendChild(T),b.appendChild(R),b.appendChild(ut),i.body.appendChild(n);let Et=Li({root:n,元素:At,清空:hn}),nt=Mi({win:t,容器:ut,根容器:n,状态:o,请求渲染:Q,切页:function(c){o.页=c,Oo(c),ut.scrollTop=0,Q()},元素:At,清空:hn,开灯箱:Et.开灯箱});r(o.主题,!1),xi(t,i),dn(t),M.addEventListener("click",function(){r(o.主题==="dark"?"light":"dark",!0),U&&Rt()});async function lt(){if(!(y||B)){try{t.localStorage.setItem(Rr,"immersion")}catch{}D(!1);try{let c=await Promise.resolve().then(()=>(No(),jo)),S=c&&typeof c.挂载沉浸=="function"?c.挂载沉浸():t.__DMK_IMMERSION__;if(S&&typeof S.显示=="function"){S.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(c){try{t.localStorage.setItem(Rr,"native")}catch{}i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),It("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",c&&c.message)}}}E.addEventListener("click",lt);let kt=function(){if(y)return;let c=Or(t)==="immersion";c&&o.开&&D(!1),c||q()};try{t.addEventListener("mz-mode-change",kt)}catch{}let A=44,g=22,f=6,k=null,L=null,q=function(){},B=!1,y=!1;(function(){let c=ll(),S=function(vt,Ft){let zt=t.innerWidth||1280,Ht=t.innerHeight||800;return{l:Math.max(f,Math.min(zt-A-f,vt)),t:Math.max(f,Math.min(Ht-A-f,Ft))}};q=function(){let vt=t.innerWidth||1280,Ft=t.innerHeight||800,zt=S(c.x*vt-g,c.y*Ft-g);d.style.left=zt.l+"px",d.style.top=zt.t+"px"},q(),L=function(){B||y||(clearTimeout(k),k=setTimeout(q,120))};try{t.addEventListener("resize",L)}catch{}let st=null;d.addEventListener("pointerdown",function(vt){st={x:vt.clientX,y:vt.clientY,l:parseFloat(d.style.left)||0,t:parseFloat(d.style.top)||0,moved:!1};try{d.setPointerCapture(vt.pointerId)}catch{}}),d.addEventListener("pointermove",function(vt){if(!st)return;let Ft=vt.clientX-st.x,zt=vt.clientY-st.y;(Math.abs(Ft)>3||Math.abs(zt)>3)&&(st.moved=!0);let Ht=S(st.l+Ft,st.t+zt);d.style.left=Ht.l+"px",d.style.top=Ht.t+"px"}),d.addEventListener("pointerup",function(){if(st){if(st.moved){let vt=t.innerWidth||1280,Ft=t.innerHeight||800,zt=S(parseFloat(d.style.left)||0,parseFloat(d.style.top)||0);d.style.left=zt.l+"px",d.style.top=zt.t+"px",c.x=(zt.l+g)/vt,c.y=(zt.t+g)/Ft,cl(c)}else D(!o.开);st=null}}),d.addEventListener("pointercancel",function(){st=null}),d.addEventListener("keydown",function(vt){(vt.key==="Enter"||vt.key===" ")&&(vt.preventDefault(),D(!o.开))})})();function D(c){if(!(y||B&&c))if(o.开=c,b.classList.toggle("dmk-on",c),a.classList.toggle("dmk-on",c),v.classList.toggle("dmk-on",c),c){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}Q();try{b.setAttribute("tabindex","-1"),b.focus()}catch{}}else Et.关灯箱(),nt.关头像弹窗(),Mt(),He(i),o.滚=ut.scrollTop||0}let F=function(){o.开&&D(!1)},G=function(){let c=Io();c!==o.主题&&r(c,!1)},I=function(){o.开&&!B&&!y&&o.页==="关系"&&Q()};try{t.addEventListener("mz-shell-close",F)}catch{}try{t.addEventListener("mz-theme-change",G)}catch{}try{t.addEventListener(We,I)}catch{}a.addEventListener("click",function(){if(U){Mt();return}D(!1)}),O.addEventListener("click",function(){D(!1)});let $=function(c){if(!B&&c.key==="Escape"&&o.开){if(c.stopPropagation(),nt.头像弹窗已开()){nt.关头像弹窗();return}if(Et.已开()){Et.关灯箱();return}if(U){Mt();return}D(!1)}};i.addEventListener("keydown",$);function P(){hn(x),$n.forEach(function(c){let S=At("button","dmk-tab",c);S.setAttribute("role","tab"),S.setAttribute("aria-selected",String(o.页===c)),S.addEventListener("click",function(){o.页=c,Oo(c),ut.scrollTop=0,Q()}),x.appendChild(S)}),v.textContent=o.页}function Q(){let c=Kt();fi(c,t),P(),c.GM锐评?(R.style.display="flex",et.textContent=c.GM锐评):(R.style.display="none",et.textContent="");let S=ut.scrollTop||0;if(hn(ut),!c.就绪){ut.appendChild(At("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}nt.渲染页(o.页,c),ut.scrollTop=Math.max(S,o.滚),o.滚=0}let U=null,at=null,ot=null,Lt=null;function Rt(){at&&(at.textContent=o.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}X.addEventListener("click",function(){if(U){Mt();return}U=At("div","dmk-set-scrim"),U.addEventListener("click",function(Z){Z.target===U&&Mt()});let c=At("div","dmk-set dmk-on");c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label","设置");let S=At("div","dmk-set-hd");S.appendChild(At("b",null,"设置"));let st=At("button","dmk-ico");st.setAttribute("aria-label","返回"),st.appendChild(Hn("关")),st.addEventListener("click",Mt),S.appendChild(st);let vt=At("div","dmk-set-tabs");vt.setAttribute("role","tablist"),vt.setAttribute("aria-label","设置分组");let Ft=[{id:"general",label:"常规"},{id:"dice",label:"骰池"},{id:"audio",label:"音频"},{id:"cache",label:"缓存与更新"}],zt=Object.create(null),Ht=Object.create(null),Jt=At("div","dmk-set-bd");function Xt(Z){Ft.forEach(function(tt){let it=tt.id===Z;Ht[tt.id]&&Ht[tt.id].setAttribute("aria-selected",String(it)),zt[tt.id]&&zt[tt.id].classList.toggle("is-active",it)})}Ft.forEach(function(Z){let tt=At("button","dmk-set-tab",Z.label);tt.type="button",tt.setAttribute("role","tab"),tt.setAttribute("data-set-tab",Z.id),tt.setAttribute("aria-selected",String(Z.id==="general")),tt.addEventListener("click",function(){Xt(Z.id)}),Ht[Z.id]=tt,vt.appendChild(tt);let it=At("div","dmk-set-pane"+(Z.id==="general"?" is-active":""));it.setAttribute("role","tabpanel"),it.setAttribute("data-set-pane",Z.id),zt[Z.id]=it,Jt.appendChild(it)});let ie=At("div","dmk-row");ie.appendChild(At("span","k","界面模式"));let ge=At("button","dmk-btn","切到沉浸模式");ge.addEventListener("click",function(){Mt(),lt()}),ie.appendChild(ge),zt.general.appendChild(ie);let j=At("div","dmk-row");j.appendChild(At("span","k","外观")),at=At("button","dmk-btn is-ghost"),Rt(),at.addEventListener("click",function(){r(o.主题==="dark"?"light":"dark",!0),Rt()}),j.appendChild(at),zt.general.appendChild(j);let wt=At("button","dmk-switch"+(o.骰子?" dmk-on":""));wt.setAttribute("aria-label","骰子开关"),wt.setAttribute("aria-pressed",String(!!o.骰子)),Qe(wt,function(){o.骰子=li(!o.骰子),wt.classList.toggle("dmk-on",o.骰子),wt.setAttribute("aria-pressed",String(o.骰子)),ot&&ot.刷新()});let yt=At("div","dmk-row");yt.appendChild(At("span","k","暗骰池")),yt.appendChild(wt),zt.dice.appendChild(yt),ot=bi({doc:i,元素:At,清空:hn,读池:ci,掷一轮:qn,订阅骰池:di,骰子已开:cn}),ot.node.style.borderBottom="0",zt.dice.appendChild(ot.node),Lt=jn({doc:i,元素:At,win:t,提示:It}),zt.audio.appendChild(Lt.node),zt.cache.appendChild(yi({doc:i,元素:At,提示:It,win:t})),c.appendChild(S),c.appendChild(vt),c.appendChild(Jt),U.appendChild(c),n.appendChild(U)});function Mt(){ot&&(ot.销毁(),ot=null),Lt&&(Lt.销毁(),Lt=null),U&&U.parentNode&&U.parentNode.removeChild(U),U=null,at=null}let u=ai(function(){o.开&&!B&&!y&&Q()}),m=Do(t),w=null,C=null,H=0;function Y(c){y||(B=!c,n.style.display=c?"":"none",mi(c,t),c?(q(),o.开&&Q()):o.开?D(!1):Mt())}function pt(){if(y||w)return;let c=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!c||!c.CHAT_CHANGED){H<20&&(H+=1,C=setTimeout(pt,500));return}try{let S=eventOn(c.CHAT_CHANGED,function(){if(y)return;let st=Do(t);if(st!==void 0){if(!m&&st){m=st,Y(!0);return}m&&Y(st===m)}});w=function(){S&&typeof S.stop=="function"&&S.stop()}}catch{}}pt();let K=typeof window<"u"?window:t,bt=function(){y||xt.销毁()};try{K.addEventListener("pagehide",bt,{once:!0})}catch{}try{K.addEventListener("unload",bt,{once:!0})}catch{}let xt={开:function(){D(!0)},关:function(){D(!1)},切换:function(){D(!o.开)},进入沉浸:lt,刷新:Q,状态:o,销毁:function(){if(!y){y=!0;try{u()}catch{}try{clearTimeout(C),C=null}catch{}try{w&&(w(),w=null)}catch{}try{clearTimeout(k),L&&t.removeEventListener("resize",L)}catch{}try{t.removeEventListener("mz-shell-close",F)}catch{}try{t.removeEventListener("mz-theme-change",G)}catch{}try{t.removeEventListener("mz-mode-change",kt)}catch{}try{t.removeEventListener(We,I)}catch{}try{i.removeEventListener("keydown",$)}catch{}try{K.removeEventListener("pagehide",bt)}catch{}try{K.removeEventListener("unload",bt)}catch{}Et.关灯箱(),nt.关头像弹窗(),Mt(),ln(),hi(t),Ia(t,i);try{let c=i.querySelector(".dmk-toast");c&&c.parentNode&&c.parentNode.removeChild(c)}catch{}n.parentNode&&n.parentNode.removeChild(n);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}Bo=null}}};return t.__DMK_SHELL__=xt,Bo=xt,Or(t)==="immersion"&&setTimeout(function(){!y&&!B&&Or(t)==="immersion"&&lt()},0),xt}typeof window<"u"&&typeof document<"u"&&(Vo(),La());var uc=Vo;export{uc as default,Vo as 挂载};
