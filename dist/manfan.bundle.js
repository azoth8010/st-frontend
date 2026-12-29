var Ro=Object.defineProperty;var xe=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(n){throw i=[n],n}};var Fo=(t,e)=>{for(var i in e)Ro(t,i,{get:e[i],enumerable:!0})};function Ge(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Gt(t,e){return Ge(t)?t:e}function Qn(t,e=0){let i=Number(t);return Number.isFinite(i)?i:e}function We(t,e=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):e}function Zr(t){return Array.isArray(t)?t:[]}function Ho(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&Ge(t.data.stat_data))return t.data.stat_data;if(t&&Ge(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(Ge(t)&&Ge(t.stat_data))return t.stat_data;if(Ge(t))return t}}catch{}return{}}function ta(){let t=Ho(),e=Object.keys(t).length>0,i=Gt(t.世界,{}),n=Gt(t.玩家,{}),a=Gt(Gt(t.料理,{}).图鉴,{});return{就绪:e,世界:{时刻:{...Wr,...Gt(i.时刻,{})},位置:{...Jr,...Gt(i.位置,{})},深度:i.深度===void 0?"无":i.深度,天气:We(i.天气),营地:We(i.营地),成长度:Qn(i.成长度,1),迷宫之主:We(i.迷宫之主,"无"),君主:We(i.君主,"无"),节点:Gt(i.节点,{}),里程碑:Gt(i.里程碑,{}),账本:Gt(i.账本,{}),传闻:Zr(i.传闻).filter(function(l){return typeof l=="string"&&l})},玩家:{身份:{...Vo,...Gt(n.身份,{})},属性:{...$o,...Gt(n.属性,{})},生命:{...Oo,...Gt(n.生命,{})},金钱:Qn(n.金钱,0),欲念:We(n.欲念),技能:Zr(n.技能).filter(Ge),装备:{武器:null,防具:null,饰品:null,...Gt(n.装备,{})},背包:Gt(n.背包,{}),状态:{体虚:!1,异常:{},...Gt(n.状态,{})}},人物:Gt(t.人物,{}),在场:Gt(t.在场,{}),委托:Gt(t.委托,{}),料理:{图鉴:{原作:Gt(a.原作,{}),原创:Gt(a.原创,{})}},饱食度:Qn(t.饱食度,0),士气:Qn(t.士气,0),GM锐评:We(t.GM锐评)}}function Yn(t){let e=Gt(t,Wr);return!e.年&&!e.月&&!e.日?"时间未定":e.年+"年"+e.月+"月"+e.日+"日"+(e.时间?" "+e.时间:"")}function ea(t){let e=Gt(t,{}),i=e.深度,n=Gt(e.位置,Jr);if(i!=="无"&&i!==void 0){let a=wn[i]||"第"+i+"层";return(n.小地点||n.小区域||a)+"·"+a}return[n.大区域,n.小区域,n.小地点].filter(Boolean).join("·")||"位置未定"}var Oo,$o,Vo,Wr,Jr,wn,Cn=xe(()=>{Oo={当前HP:0,最大HP:0,当前MP:0,最大MP:0},$o={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},Vo={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},Wr={年:0,月:0,日:0,时间:""},Jr={大区域:"",小区域:"",小地点:""};wn={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function ce(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Ue(){try{return ce().document}catch{return document}}function Zt(){return ta()}function Ft(t){try{let e=Ue();(!ge||!ge.isConnected)&&(ge=e.createElement("div"),ge.className="dmk-toast",ge.setAttribute("role","status"),ge.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",e.body.appendChild(ge)),ge.textContent=String(t),clearTimeout(na),na=setTimeout(function(){ge&&ge.parentNode&&ge.parentNode.removeChild(ge),ge=null},2600)}catch{}}function tn(t,e){let i=e||{},n=String(t||"").trim();if(!n)return!1;try{let l=Ue().querySelector("#send_textarea");if(!l)return ia(n,"没找到输入框，已复制文本");let r=String(l.value||"").replace(/\s+$/,"");l.value=r?r+`
`+n:n;try{l.dispatchEvent(new(ce().Event||Event)("input",{bubbles:!0}))}catch{}try{l.focus()}catch{}try{l.setSelectionRange(l.value.length,l.value.length)}catch{}return Ft(i.提示||"已填进输入框，检查后按发送"),!0}catch{return ia(n,"无法写入输入框，已复制文本")}}function ia(t,e){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),Ft(e),!0}catch{}return Ft("无法写入输入框，也无法复制；请手动输入"),!1}function Oi(t,e){let i=Date.now(),n=e===void 0?600:e;return Fi[t]&&i-Fi[t]<n?!1:(Fi[t]=i,!0)}function ra(){let t=new Set,e=[],i=function(n){n&&!t.has(n)&&(t.add(n),e.push(n))};return Object.keys(Wn).forEach(function(n){i(Wn[n])}),i("宝藏虫零食"),i("红龙餐"),e}function Xo(t){let e=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!e)return"";if(Zn.has(e))return e;if(Je[e])return Je[e];let i=e.replace(Go,"").trim();if(i&&i!==e){if(e=i,Zn.has(e))return e;if(Je[e])return Je[e]}let n=e.replace(Uo,"").trim();return n&&Zn.has(n)?n:n&&Je[n]?Je[n]:e}function aa(t,e){let i=Xo(t);return Po.has(i)?"宝藏虫零食":i==="红龙"?"红龙餐":Wn[i+"|"+e]||null}function oa(t){let e=t||{},i=String(e.主材||"").trim(),n=String(e.做法||"").trim(),a=(e.辅材||[]).filter(Boolean),l=Object.keys(e.消耗||{}).map(function(f){return f+"×"+e.消耗[f]});if(!i||!n||!l.length)return"";let r=aa(i,n);return"〔料理｜"+(r||n+i)+"｜"+(r?"原作":"原创")+"｜主材 "+i+"｜做法 "+n+"｜辅材 "+(a.length?a.join("、"):"无")+"｜消耗 "+l.join("、")+"〕"}function sa(t,e){let i=[],n=Object.create(null),a=e||[],l=a.includes("烤");return(t||[]).forEach(function(r){a.forEach(function(p){let f=aa(r,p);if(f&&!n[f]){n[f]=1;let s=l&&(f==="宝藏虫零食"||f==="红龙餐")?"烤":p;i.push({菜名:f,主材:r,做法:s})}})}),i}function la(t){let e=String(t||"").trim();return e?"我前往"+e+"。":""}function Jn(t){let e=[],i=0,n=function(){clearTimeout(i),i=setTimeout(function(){try{t()}catch{}},80)};try{let a=ce();if(typeof eventOn=="function"&&a.tavern_events){let l=a.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(l[r]){let p=eventOn(l[r],n);e.push(function(){p&&typeof p.stop=="function"&&p.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(l){if(Mvu.events[l]){let r=eventOn(Mvu.events[l],n);e.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(i),e.forEach(function(a){try{a()}catch{}})}}function Xe(t,e,i){t&&(i&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",i),t.addEventListener("click",function(n){e(n,t)}),t.addEventListener("keydown",function(n){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),e(n,t))}))}var ge,na,Fi,Po,Wn,Re,Zn,Je,Go,Uo,en=xe(()=>{Cn();ge=null,na=0;Fi=Object.create(null);Po=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),Wn={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},Re=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];Zn=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(Wn).forEach(function(t){Zn.add(t.split("|")[0])});Je={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},Go=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,Uo=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function Pi(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function ua(t){try{let e=t&&t.SillyTavern,i=e&&typeof e.getContext=="function"?e.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let n=i.characterId;if(n==null||n==="")return null;let a=i.characters,l=(Array.isArray(a)||a)&&a[n];return l&&l.avatar?"char:"+String(l.avatar):"charId:"+String(n)}catch{return}}function ca(){let t=ua(Pi());return t===void 0?!0:!nn&&t?(nn=t,!0):nn?t===nn:!0}function fa(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function ma(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function Gi(){let t=fa()[da];return Object.assign({},Ko,t&&typeof t=="object"?t:{})}function an(){return!!Gi().enabled}function ni(t){let e=Gi();return ma({[da]:Object.assign({},e,{enabled:!!t})}),t||Sn(),Ui(),!!t}function ii(){let t=fa()[pa];return t&&Array.isArray(t.rolls)?t:null}function Qo(t){try{let e=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(e),e[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function Yo(t,e){let i=[];for(let n=0;n<t;n++)i.push(Qo(e));return i}function Zo(t,e){let i=t.map((n,a)=>"骰"+(a+1)+":"+n).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+e+" × "+t.length+"：{ "+i+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function Wo(t,e){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([$i])}catch{}try{return injectPrompts([{id:$i,position:"in_chat",depth:0,role:"system",content:Zo(t,e),should_scan:!1}],{once:!0}),!0}catch{return!1}}function Sn(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([$i])}catch{}}function An(){let t=Gi();if(!t.enabled)return null;let e=Yo(t.count,t.faces);return ma({[pa]:{rolls:e,faces:t.faces,at:Date.now()}}),Wo(e,t.faces),Ui(),e}function ri(t){return ti.push(t),function(){ti=ti.filter(e=>e!==t)}}function Ui(){ti.forEach(t=>{try{t()}catch{}})}function rn(){if(Hi.forEach(t=>{try{t()}catch{}}),Hi=[],ei){try{ei()}catch{}ei=null}Sn(),nn=null,Vi=!1}function ha(){if(Vi)return rn;Vi=!0,nn=ua(Pi());let t=Pi(),e=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!e)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),rn;function i(l){l&&typeof l.stop=="function"&&Hi.push(()=>l.stop())}if(e.MESSAGE_SENT)try{let l=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;i(l(e.MESSAGE_SENT,function(){if(!ca()){Sn();return}An()}))}catch(l){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",l)}if(e.GENERATION_ENDED)try{i(eventOn(e.GENERATION_ENDED,Sn))}catch{}if(e.CHAT_CHANGED)try{i(eventOn(e.CHAT_CHANGED,function(){Sn(),ca()&&Ui()}))}catch{}let n=typeof window<"u"?window:t,a=function(){rn()};try{n.addEventListener("pagehide",a,{once:!0})}catch{}try{n.addEventListener("unload",a,{once:!0})}catch{}return ei=function(){try{n.removeEventListener("pagehide",a)}catch{}try{n.removeEventListener("unload",a)}catch{}},rn}var da,pa,$i,Ko,Vi,ti,nn,Hi,ei,Xi=xe(()=>{da="dice_lite_config",pa="dice_lite_pool",$i="dmk-dice-pool",Ko={enabled:!0,faces:100,count:16},Vi=!1,ti=[],nn=null,Hi=[],ei=null});function ts(t){if(!(!t||!t.head))try{let e=t.getElementById(ga);if(e){e.textContent!==Ki&&(e.textContent=Ki);return}let i=t.createElement("style");i.id=ga,i.textContent=Ki,t.head.appendChild(i)}catch{}}function Ln(t,e,i){let n=Number(t);return Number.isFinite(n)?Math.min(i,Math.max(e,n)):e}function Zi(t){let e=t&&typeof t=="object"?t:{},i=Jo.has(e.ambientMode)?e.ambientMode:qn.ambientMode;return{enabled:!!e.enabled,sfx:e.sfx===void 0?qn.sfx:!!e.sfx,sfxVol:Ln(e.sfxVol===void 0?qn.sfxVol:e.sfxVol,0,1),cue:e.cue===void 0?qn.cue:!!e.cue,ambientMode:i,ambientVol:Ln(e.ambientVol===void 0?qn.ambientVol:e.ambientVol,0,1)}}function oi(t){let e=t||ce();try{let i=e&&e.localStorage?e.localStorage.getItem(xa):"";if(i)return Zi(JSON.parse(i))}catch{}return Zi(null)}function es(t,e){let i=t||ce();try{i&&i.localStorage&&i.localStorage.setItem(xa,JSON.stringify(e))}catch{}}function ns(t){try{let e=t||ce();return!!(e&&e.matchMedia&&e.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}}function va(t){let e=String(t||"").trim();if(!e)return null;if(e.indexOf("黄金之乡")>=0||e.indexOf("黄金乡")>=0)return"黄金之乡";let i=/第\s*([1-8])\s*层/.exec(e);if(i)return Number(i[1]);let n=/第\s*([一二三四五六七八])\s*层/.exec(e);return n&&is[n[1]]||null}function ka(t){if(typeof t=="number"&&t>=1&&t<=8)return Math.round(t);if(t==="黄金之乡")return"黄金之乡";let e=String(t||"").trim();if(!e||e==="无")return"无";let i=Number(e);return Number.isInteger(i)&&i>=1&&i<=8?i:va(e)||"无"}function Qi(t){let e=String(t||"").trim();return!!(!e||e.length<2||/^(迷宫|迷宫第[一二三四五六七八1-8]层|第[一二三四五六七八1-8]层|黄金之乡|黄金乡|黄金国|岛|地面|地上|野外|无|未设|未设营地)$/.test(e))}function rs(t,e){let i=String(t||"").trim(),n=String(e||"").trim();return i.length<2||n.length<2?!1:i.indexOf(n)>=0||n.indexOf(i)>=0}function as(t){let e=t&&typeof t=="object"?t:{},i=e.位置&&typeof e.位置=="object"?e.位置:{},n=String(i.小地点||"").trim(),a=String(i.小区域||"").trim(),l=String(e.营地||"").trim();if(n&&/(营地|篝火|营火|扎营)/.test(n))return!0;if(!l||/^(无|没有|未设|未设营地|null|none|-|—)$/i.test(l))return!1;let r=va(l),p=ka(e.深度);if(r!==null&&p!==r)return!1;let f=l.split(/[·・•/／\-\s,，]+/).map(function(v){return v.trim()}).filter(function(v){return!Qi(v)});if(!f.length)return!1;let s=[];if(n&&!Qi(n)&&s.push(n),a&&!Qi(a)&&s.push(a),!s.length)return!1;for(let v=0;v<f.length;v++)for(let C=0;C<s.length;C++)if(rs(s[C],f[v]))return!0;return!1}function Yi(t){let e=t&&typeof t=="object"?t:{};if(as(e))return{key:"campfire",label:"营火微响（营地）",gainScale:1};let i=ka(e.深度);if(i===1)return{key:"hush",label:"静谧空廊（第1层·新手广场）",gainScale:.9};if(i===2)return{key:"breeze",label:"林风叶响（第2层·尖塔之森）",gainScale:1};if(i===3)return{key:"hush",label:"静谧空廊（第3层·黄金城入口）",gainScale:1};if(i===4)return{key:"water",label:"湖水滴答（第4层·湖）",gainScale:1};if(i===5)return{key:"hush",label:"静谧空廊（第5层·城下町）",gainScale:1};if(i===6)return{key:"blizzard",label:"冰道寒风（第6层·暴风雪坑道）",gainScale:1};if(i==="黄金之乡")return{key:"hush",label:"静谧空廊（黄金之乡·风停结界村）",gainScale:.85};if(i===7)return{key:"clockwork",label:"古代机械（第7层·古代矮人都市）",gainScale:1};if(i===8)return{key:"garden",label:"静园鸟鸣（第8层·希斯路之家）",gainScale:1};let n=String(e.天气||"");return/(雨|雷)/.test(n)?{key:"rain",label:"轻雨落檐（地面雨天）",gainScale:.92}:{key:"breeze",label:"林风叶响（地面微风）",gainScale:.72}}function ai(t){let e=Wi.find(function(i){return i.id===t});return e?e.label:"关闭"}function os(t,e,i){let n=t.sampleRate||44100,a=Math.max(1024,Math.floor(n*(i||2))),l=t.createBuffer(1,a,n),r=l.getChannelData(0);if(e==="white"){for(let L=0;L<a;L++)r[L]=Math.random()*2-1;return l}if(e==="brown"){let L=0;for(let M=0;M<a;M++){let Z=Math.random()*2-1;L=(L+.025*Z)/1.025,r[M]=Math.max(-1,Math.min(1,L*3.2))}return l}let p=0,f=0,s=0,v=0,C=0,y=0,$=0;for(let L=0;L<a;L++){let M=Math.random()*2-1;p=.99886*p+M*.0555179,f=.99332*f+M*.0750759,s=.969*s+M*.153852,v=.8665*v+M*.3104856,C=.55*C+M*.5329522,y=-.7616*y-M*.016898;let Z=(p+f+s+v+C+y+$+M*.5362)*.11;$=M*.115926,r[L]=Math.max(-1,Math.min(1,Z))}return l}function lt(t,e){try{t&&e&&typeof t.connect=="function"&&t.connect(e)}catch{}}function W(t){try{t&&typeof t.disconnect=="function"&&t.disconnect()}catch{}}function ss(t){try{t&&typeof t.stop=="function"&&t.stop()}catch{}W(t)}function Mn(t,e,i,n){if(t)try{typeof t.cancelScheduledValues=="function"&&t.cancelScheduledValues(i),typeof t.setValueAtTime=="function"&&t.setValueAtTime(t.value,i),typeof t.linearRampToValueAtTime=="function"?t.linearRampToValueAtTime(e,i+n):t.value=e}catch{try{t.value=e}catch{}}}function ls(t){let e=t||ce(),i=e&&e.document||Ue(),n=e&&typeof e.setTimeout=="function"?e.setTimeout.bind(e):setTimeout,a=e&&typeof e.clearTimeout=="function"?e.clearTimeout.bind(e):clearTimeout,l=oi(e),r=null,p=null,f=null,s=null,v=null,C=!0,y=!1,$=!1,L=null,M=null,Z={key:"off",label:"关闭",gainScale:1},P=Object.create(null),V=new Set,U=!1,E=[],k=0,z=0,q=null,F=null;function O(d){if(y)return null;if(!r){if(!d)return null;let S=e&&(e.AudioContext||e.webkitAudioContext)||(typeof AudioContext<"u"?AudioContext:null);if(!S)return null;try{r=new S,p=r.createGain(),f=r.createGain(),s=r.createGain(),p.gain.value=.85,f.gain.value=l.sfxVol,s.gain.value=l.ambientVol,lt(f,p),lt(s,p),lt(p,r.destination)}catch{return r=null,null}}if(r&&r.state==="suspended"&&typeof r.resume=="function"&&!$&&C)try{let S=r.resume();S&&typeof S.catch=="function"&&S.catch(function(){})}catch{}return r}function R(d){let S=O(!1);if(!S)return null;if(v||(v=Object.create(null)),!v[d])try{v[d]=os(S,d,d==="white"?1.2:2.5)}catch{return null}return v[d]}function m(d){let S=r;if(!S||!f)return;let K=S.currentTime+(d.delay||0),H=Math.max(.025,d.dur||.12),ct=S.createOscillator(),x=S.createGain();ct.type=d.type||"sine";let T=Math.max(40,d.freq||440),G=Math.max(40,d.freqEnd||T);try{ct.frequency.setValueAtTime(T,K),G!==T&&typeof ct.frequency.exponentialRampToValueAtTime=="function"&&ct.frequency.exponentialRampToValueAtTime(G,K+H)}catch{ct.frequency.value=T}let bt=Math.max(.001,Math.min(.45,d.gain||.12)),b=d.attack!==void 0?d.attack:Math.min(.022,H*.25);try{x.gain.setValueAtTime(1e-4,K),x.gain.linearRampToValueAtTime(bt,K+b),x.gain.exponentialRampToValueAtTime(1e-4,K+H)}catch{x.gain.value=bt}let ut=ct,nt=null;d.filterFreq&&typeof S.createBiquadFilter=="function"&&(nt=S.createBiquadFilter(),nt.type=d.filterType||"lowpass",nt.frequency.value=d.filterFreq,d.filterQ&&(nt.Q.value=d.filterQ),lt(ct,nt),ut=nt),lt(ut,x),lt(x,f);let yt=function(){V.delete(yt),W(ct),W(nt),W(x)};V.add(yt),ct.onended=yt;try{ct.start(K),ct.stop(K+H+.015)}catch{yt()}}function N(d){let S=r;if(!S||!f)return;let K=R(d.noise||"white");if(!K)return;let H=S.currentTime+(d.delay||0),ct=Math.max(.02,d.dur||.08),x=S.createBufferSource();x.buffer=K;let T=typeof S.createBiquadFilter=="function"?S.createBiquadFilter():null;T&&(T.type=d.filterType||"bandpass",T.frequency.value=d.filterFreq||1200,T.Q.value=d.filterQ||2);let G=S.createGain(),bt=Math.max(.001,Math.min(.4,d.gain||.12)),b=d.attack!==void 0?d.attack:Math.min(.018,ct*.22);try{G.gain.setValueAtTime(1e-4,H),G.gain.linearRampToValueAtTime(bt,H+b),G.gain.exponentialRampToValueAtTime(1e-4,H+ct)}catch{G.gain.value=bt}T?(lt(x,T),lt(T,G)):lt(x,G),lt(G,f);let ut=function(){V.delete(ut),W(x),W(T),W(G)};V.add(ut),x.onended=ut;try{let nt=Math.random()*Math.max(0,(K.duration||1)-ct-.05);x.start(H,nt,ct+.01)}catch{ut()}}function g(d){let S=r;if(!S||!f)return;let K=R("white");if(!K)return;let H=S.currentTime+(d.delay||0),ct=d.gain||1,x=d.clickDur||.011,T=S.createBufferSource();T.buffer=K;let G=S.createBiquadFilter();G.type="bandpass",G.frequency.value=d.clickFreq||3100,G.Q.value=d.clickQ||2.8;let bt=S.createGain();try{bt.gain.setValueAtTime(1e-4,H),bt.gain.linearRampToValueAtTime(.26*ct,H+.0018),bt.gain.exponentialRampToValueAtTime(1e-4,H+x)}catch{bt.gain.value=.22*ct}lt(T,G),lt(G,bt),lt(bt,f);let b=function(){V.delete(b),W(T),W(G),W(bt)};V.add(b),T.onended=b;try{T.start(H,Math.random()*.7,x+.008)}catch{b()}let ut=d.bodyDur||.022,nt=S.createBufferSource();nt.buffer=K;let yt=S.createBiquadFilter();yt.type="bandpass",yt.frequency.value=d.bodyFreq||1350,yt.Q.value=d.bodyQ||4.2;let Rt=S.createGain();try{Rt.gain.setValueAtTime(1e-4,H),Rt.gain.linearRampToValueAtTime(.22*ct,H+.0022),Rt.gain.exponentialRampToValueAtTime(1e-4,H+ut)}catch{Rt.gain.value=.18*ct}lt(nt,yt),lt(yt,Rt),lt(Rt,f);let _t=function(){V.delete(_t),W(nt),W(yt),W(Rt)};V.add(_t),nt.onended=_t;try{nt.start(H,Math.random()*.7,ut+.008)}catch{_t()}if(d.woodGain){let le=S.createBufferSource();le.buffer=K;let ee=S.createBiquadFilter();ee.type="bandpass",ee.frequency.value=d.woodFreq||430,ee.Q.value=2.4;let Kt=S.createGain();try{Kt.gain.setValueAtTime(1e-4,H),Kt.gain.linearRampToValueAtTime(d.woodGain*ct,H+.003),Kt.gain.exponentialRampToValueAtTime(1e-4,H+.032)}catch{Kt.gain.value=d.woodGain*ct}lt(le,ee),lt(ee,Kt),lt(Kt,f);let ie=function(){V.delete(ie),W(le),W(ee),W(Kt)};V.add(ie),le.onended=ie;try{le.start(H,Math.random()*.7,.032+.008)}catch{ie()}}}function w(d,S){let K=S||{};if(y||!C||$||!l.enabled)return!1;let H=String(d||"").indexOf("cue_")===0;if(!K.force&&(H&&!l.cue||!H&&!l.sfx))return!1;let ct=Date.now(),x=K.cooldown===void 0?65:K.cooldown;if(x>0&&P[d]&&ct-P[d]<x||(P[d]=ct,!O(!0)))return!1;switch(d){case"dice_roll":return[{d:0,k:1.15,cf:2950,bf:1280,wg:.17},{d:.044,k:1.05,cf:3420,bf:1510,wg:.14},{d:.142,k:.9,cf:3180,bf:1380,wg:.11},{d:.194,k:.82,cf:3600,bf:1560,wg:.1},{d:.285,k:.68,cf:2880,bf:1220,wg:.08},{d:.352,k:.62,cf:3320,bf:1460,wg:.07},{d:.445,k:.52,cf:3050,bf:1320,wg:.055},{d:.542,k:.44,cf:3480,bf:1490,wg:.045},{d:.648,k:.36,cf:2820,bf:1180,wg:.038},{d:.745,k:.28,cf:3120,bf:1300,wg:.03}].forEach(function(G){g({delay:G.d,gain:G.k,clickFreq:G.cf,bodyFreq:G.bf,woodGain:G.wg})}),!0;case"dice_hit":return g({delay:0,gain:1.12,clickFreq:3150,bodyFreq:1360,woodGain:.18,bodyDur:.025}),g({delay:.078,gain:.95,clickFreq:3480,bodyFreq:1520,woodGain:.14,bodyDur:.023}),g({delay:.182,gain:.55,clickFreq:2920,bodyFreq:1260,woodGain:.06,bodyDur:.019}),!0;case"dice_crit":return[440,554.37,659.25,880].forEach(function(G,bt){m({type:"triangle",delay:bt*.075,dur:.42,attack:.018,freq:G,filterFreq:1550,gain:.088-bt*.006}),m({type:"sine",delay:bt*.075,dur:.48,attack:.022,freq:G*1.5,filterFreq:1650,gain:.022})}),!0;case"dice_fumble":return m({type:"triangle",delay:0,dur:.24,attack:.014,freq:261.6,freqEnd:233.1,filterFreq:860,gain:.115}),m({type:"triangle",delay:.18,dur:.36,attack:.014,freq:196,freqEnd:164.8,filterFreq:720,gain:.125}),!0;case"dice_pool":return[{d:0,k:.7,cf:3300,bf:1480},{d:.036,k:.9,cf:3750,bf:1680},{d:.072,k:1.05,cf:3100,bf:1360},{d:.112,k:.96,cf:3920,bf:1750},{d:.156,k:.78,cf:3420,bf:1520},{d:.205,k:.6,cf:2980,bf:1320},{d:.36,k:.8,cf:3500,bf:1560},{d:.398,k:1.08,cf:3880,bf:1720},{d:.438,k:1.12,cf:3180,bf:1400},{d:.482,k:.98,cf:3650,bf:1620},{d:.528,k:.8,cf:3260,bf:1440},{d:.58,k:.58,cf:2920,bf:1280},{d:.705,k:.95,cf:2680,bf:1120,wg:.17},{d:.778,k:.54,cf:3250,bf:1420,wg:.06}].forEach(function(G){g({delay:G.d,gain:G.k,clickFreq:G.cf,clickDur:.01,bodyFreq:G.bf,bodyDur:.019,woodGain:G.wg||.032})}),!0;case"cook_canon":return m({type:"sine",delay:0,dur:.24,attack:.008,freq:523.25,freqEnd:510,filterFreq:1500,gain:.095}),m({type:"triangle",delay:0,dur:.18,attack:.008,freq:783.99,filterFreq:1450,gain:.045}),N({noise:"pink",delay:.09,dur:.48,attack:.08,filterType:"bandpass",filterFreq:1950,filterQ:1.3,gain:.095}),N({noise:"white",delay:.14,dur:.36,attack:.07,filterType:"bandpass",filterFreq:2450,filterQ:1.8,gain:.042}),!0;case"cook_orig":return m({type:"triangle",delay:0,dur:.14,attack:.01,freq:392,freqEnd:350,filterFreq:1150,gain:.095}),m({type:"triangle",delay:.125,dur:.19,attack:.01,freq:466.16,freqEnd:430,filterFreq:1250,gain:.09}),!0;case"camp":return N({noise:"white",delay:0,dur:.07,attack:.012,filterType:"bandpass",filterFreq:2150,filterQ:2,gain:.085}),N({noise:"white",delay:.27,dur:.08,attack:.012,filterType:"bandpass",filterFreq:2350,filterQ:2,gain:.095}),N({noise:"pink",delay:.42,dur:.72,attack:.18,filterType:"lowpass",filterFreq:480,filterQ:.75,gain:.115}),N({noise:"brown",delay:.45,dur:.68,attack:.2,filterType:"lowpass",filterFreq:220,filterQ:.7,gain:.1}),g({delay:.78,gain:.32,clickFreq:2900,clickDur:.008,bodyFreq:1650,bodyDur:.012}),g({delay:.96,gain:.26,clickFreq:3300,clickDur:.007,bodyFreq:1900,bodyDur:.01}),g({delay:1.12,gain:.2,clickFreq:2700,clickDur:.007,bodyFreq:1550,bodyDur:.01}),!0;case"travel":return[{d:0,k:1,cf:2250,bf:960,wg:.17},{d:.14,k:.84,cf:2520,bf:1120,wg:.13},{d:.34,k:.74,cf:2180,bf:920,wg:.12},{d:.48,k:.58,cf:2440,bf:1060,wg:.09},{d:.68,k:.42,cf:2120,bf:880,wg:.06},{d:.82,k:.26,cf:2350,bf:980,wg:.035}].forEach(function(G){g({delay:G.d,gain:G.k,clickFreq:G.cf,clickDur:.01,bodyFreq:G.bf,bodyDur:.022,woodGain:G.wg,woodFreq:340})}),!0;case"card_open":return N({noise:"pink",delay:0,dur:.21,attack:.055,filterType:"bandpass",filterFreq:1380,filterQ:1.5,gain:.085}),N({noise:"white",delay:.06,dur:.14,attack:.04,filterType:"bandpass",filterFreq:2250,filterQ:1.9,gain:.032}),!0;case"recipe_pick":return N({noise:"pink",delay:0,dur:.075,attack:.014,filterType:"bandpass",filterFreq:1650,filterQ:2,gain:.075}),m({type:"triangle",delay:.012,dur:.105,attack:.008,freq:523.25,freqEnd:587.33,filterFreq:1350,gain:.065}),!0;case"cue_recipe_canon":return[349.23,440,523.25,659.25].forEach(function(G,bt){m({type:"triangle",delay:bt*.095,dur:.4,attack:.018,freq:G,filterFreq:1450,gain:.088}),m({type:"sine",delay:bt*.095,dur:.46,attack:.024,freq:G*1.5,filterFreq:1550,gain:.018})}),!0;case"cue_recipe_orig":return m({type:"triangle",delay:0,dur:.28,attack:.018,freq:392,filterFreq:1350,gain:.082}),m({type:"triangle",delay:.13,dur:.36,attack:.018,freq:523.25,filterFreq:1450,gain:.082}),!0;case"cue_warn":return m({type:"triangle",delay:0,dur:.24,attack:.015,freq:329.63,freqEnd:311.13,filterFreq:980,gain:.092}),m({type:"triangle",delay:.22,dur:.3,attack:.015,freq:246.94,freqEnd:220,filterFreq:860,gain:.095}),!0;default:return!1}}function _(d){if(!L)return;let S=L;L=null;try{S.stop(!!d)}catch{}}function h(d,S){let K=O(!0);if(!K||!s||!ba.has(d))return;let H=K.createGain(),ct=Ln(S===void 0?1:S,.2,1.2),x=K.currentTime;try{H.gain.setValueAtTime(1e-4,x)}catch{H.gain.value=1e-4}lt(H,s),Mn(H.gain,ct,x,.48);let T=[],G=[H],bt=[],b=!1;function ut(Et,I,ot,Q,it,gt,St){let at=R(Et);if(!at)return null;let Lt=K.createBufferSource();Lt.buffer=at,Lt.loop=!0;let vt=K.createBiquadFilter();vt.type=I,vt.frequency.value=ot,Q&&(vt.Q.value=Q);let Nt=K.createGain();if(Nt.gain.value=it,lt(Lt,vt),lt(vt,Nt),lt(Nt,H),T.push(Lt),G.push(vt,Nt),gt&&St){let Tt=K.createOscillator(),Ht=K.createGain();Tt.type="sine",Tt.frequency.value=gt,Ht.gain.value=St,lt(Tt,Ht),lt(Ht,vt.frequency),T.push(Tt),G.push(Ht);try{Tt.start(x)}catch{}}try{Lt.start(x)}catch{}return{src:Lt,flt:vt,g:Nt}}function nt(Et,I,ot){function Q(){if(b||y)return;let it=Math.max(0,I-Et),gt=Et+(it>0?Math.random()*it:0),St=n(function(){let at=bt.indexOf(St);if(at>=0&&bt.splice(at,1),!(b||y||$||!C)){try{ot()}catch{}Q()}},gt);bt.push(St)}Q()}function yt(Et,I){if(!r||b)return;let ot=R("white");if(!ot)return;let Q=1650+Math.random()*750,it=r.currentTime;(I?[[0,1],[.22,.34],[.46,.14]]:[[0,1]]).forEach(function(St){let at=it+St[0],Lt=(Et||.11)*St[1],vt=r.createBufferSource();vt.buffer=ot;let Nt=r.createBiquadFilter();Nt.type="bandpass",Nt.frequency.value=Q,Nt.Q.value=6.5;let Tt=r.createGain();try{Tt.gain.setValueAtTime(1e-4,at),Tt.gain.linearRampToValueAtTime(Lt*1.25,at+.0022),Tt.gain.exponentialRampToValueAtTime(1e-4,at+.022)}catch{}lt(vt,Nt),lt(Nt,Tt),lt(Tt,H),vt.onended=function(){W(vt),W(Nt),W(Tt)};try{vt.start(at,Math.random()*.8,.028)}catch{W(vt),W(Nt),W(Tt)}let Ht=r.createOscillator(),de=r.createGain();Ht.type="sine";try{Ht.frequency.setValueAtTime(Q*.82,at+.002),Ht.frequency.exponentialRampToValueAtTime(Q*.85,at+.018),de.gain.setValueAtTime(1e-4,at+.002),de.gain.linearRampToValueAtTime(Lt*.36,at+.005),de.gain.exponentialRampToValueAtTime(1e-4,at+.026)}catch{}lt(Ht,de),lt(de,H),Ht.onended=function(){W(Ht),W(de)};try{Ht.start(at+.002),Ht.stop(at+.032)}catch{W(Ht),W(de)}})}function Rt(){if(!r||b)return;let Et=R("brown");if(!Et)return;let I=r.currentTime,ot=1.6+Math.random()*.8,Q=r.createBufferSource();Q.buffer=Et;let it=r.createBiquadFilter();it.type="lowpass",it.frequency.value=135,it.Q.value=.7;let gt=r.createGain();try{gt.gain.setValueAtTime(1e-4,I),gt.gain.linearRampToValueAtTime(.032,I+ot*.45),gt.gain.exponentialRampToValueAtTime(1e-4,I+ot)}catch{}lt(Q,it),lt(it,gt),lt(gt,H),Q.onended=function(){W(Q),W(it),W(gt)};try{Q.start(I,Math.random()*.8,ot+.05)}catch{W(Q),W(it),W(gt)}}let _t=0;function Ut(){if(!r||b)return;let Et=R("white"),I=R("brown");if(!Et)return;let ot=_t%2===0;_t+=1;let Q=r.currentTime,it=r.createBufferSource();it.buffer=Et;let gt=r.createBiquadFilter();gt.type="bandpass",gt.frequency.value=ot?4150:3420,gt.Q.value=5;let St=r.createGain();try{St.gain.setValueAtTime(1e-4,Q),St.gain.linearRampToValueAtTime(.17,Q+.001),St.gain.exponentialRampToValueAtTime(1e-4,Q+.011)}catch{}lt(it,gt),lt(gt,St),lt(St,H),it.onended=function(){W(it),W(gt),W(St)};try{it.start(Q,Math.random()*.8,.016)}catch{W(it),W(gt),W(St)}let at=r.createOscillator(),Lt=r.createGain();at.type="sine",at.frequency.value=ot?3180:2620;try{Lt.gain.setValueAtTime(1e-4,Q),Lt.gain.linearRampToValueAtTime(.026,Q+.0012),Lt.gain.exponentialRampToValueAtTime(1e-4,Q+.018)}catch{}lt(at,Lt),lt(Lt,H),at.onended=function(){W(at),W(Lt)};try{at.start(Q),at.stop(Q+.024)}catch{W(at),W(Lt)}if(I){let vt=r.createBufferSource();vt.buffer=I;let Nt=r.createBiquadFilter();Nt.type="lowpass",Nt.frequency.value=ot?580:480;let Tt=r.createGain();try{Tt.gain.setValueAtTime(1e-4,Q),Tt.gain.linearRampToValueAtTime(.068,Q+.002),Tt.gain.exponentialRampToValueAtTime(1e-4,Q+.02)}catch{}lt(vt,Nt),lt(Nt,Tt),lt(Tt,H),vt.onended=function(){W(vt),W(Nt),W(Tt)};try{vt.start(Q,Math.random()*.8,.045)}catch{W(vt),W(Nt),W(Tt)}}}function le(){if(!r||b)return;let Et=r.currentTime;(Math.random()>.45?[[0,1760,1980,.085],[.13,1980,1680,.11]]:[[0,1620,1860,.07],[.1,1860,2090,.075],[.22,1760,1560,.1]]).forEach(function(ot){let Q=Et+ot[0],it=r.createOscillator(),gt=r.createGain();it.type="sine";try{it.frequency.setValueAtTime(ot[1],Q),it.frequency.exponentialRampToValueAtTime(ot[2],Q+ot[3]),gt.gain.setValueAtTime(1e-4,Q),gt.gain.linearRampToValueAtTime(.036,Q+.018),gt.gain.exponentialRampToValueAtTime(1e-4,Q+ot[3])}catch{}lt(it,gt),lt(gt,H),it.onended=function(){W(it),W(gt)};try{it.start(Q),it.stop(Q+ot[3]+.015)}catch{W(it),W(gt)}})}function ee(Et,I,ot,Q,it,gt,St,at){let Lt=R(Et);if(!Lt)return;let vt=K.createBufferSource();vt.buffer=Lt,vt.loop=!0;let Nt=K.createBiquadFilter();Nt.type=I,Nt.frequency.value=ot,Q&&(Nt.Q.value=Q);let Tt=K.createGain(),Ht=(it+gt)*.5,de=Math.max(.001,(gt-it)*.5);Tt.gain.value=Ht,lt(vt,Nt),lt(Nt,Tt),lt(Tt,H),T.push(vt),G.push(Nt,Tt);let Wt=K.createOscillator();Wt.type="sine",Wt.frequency.value=St;let Ve=K.createGain();if(Ve.gain.value=de,lt(Wt,Ve),lt(Ve,Tt.gain),T.push(Wt),G.push(Ve),at){let me=K.createGain();me.gain.value=at,lt(Wt,me),lt(me,Nt.frequency),G.push(me)}try{Wt.start(x),vt.start(x)}catch{}}function Kt(Et){if(!r||b)return;let I=R("white");if(!I)return;let ot=r.currentTime;(Et?[[0,1,2100,.012],[.014,.72,3200,.009],[.031,.45,2500,.008]]:[[0,.65,2900+Math.random()*1600,.008]]).forEach(function(it){let gt=ot+it[0],St=it[3]+Math.random()*.005,at=r.createBufferSource();at.buffer=I;let Lt=r.createBiquadFilter();Lt.type="bandpass",Lt.frequency.value=it[2]+(Math.random()-.5)*400,Lt.Q.value=Et?2.4:3.6;let vt=r.createGain(),Nt=(.065+Math.random()*.055)*it[1];try{vt.gain.setValueAtTime(1e-4,gt),vt.gain.linearRampToValueAtTime(Nt,gt+.0018),vt.gain.exponentialRampToValueAtTime(1e-4,gt+St)}catch{}lt(at,Lt),lt(Lt,vt),lt(vt,H),at.onended=function(){W(at),W(Lt),W(vt)};try{at.start(gt,Math.random()*.8,St+.008)}catch{W(at),W(Lt),W(vt)}})}function ie(Et){if(!r||b)return;let I=R("pink");if(!I)return;let ot=r.currentTime,Q=Et?.022+Math.random()*.014:.012+Math.random()*.014,it=r.createBufferSource();it.buffer=I;let gt=r.createBiquadFilter();gt.type="bandpass",gt.frequency.value=Et?820+Math.random()*480:1250+Math.random()*1050,gt.Q.value=Et?3.2:2.2;let St=r.createGain(),at=Et?.065+Math.random()*.035:.032+Math.random()*.036;try{St.gain.setValueAtTime(1e-4,ot),St.gain.linearRampToValueAtTime(at,ot+.003),St.gain.exponentialRampToValueAtTime(1e-4,ot+Q)}catch{}lt(it,gt),lt(gt,St),lt(St,H),it.onended=function(){W(it),W(gt),W(St)};try{it.start(ot,Math.random()*1.4,Q+.008)}catch{W(it),W(gt),W(St)}}d==="campfire"?(ut("brown","lowpass",95,.7,.022,.24,12),bt.push(n(function(){!b&&!y&&Kt(!1)},180)),bt.push(n(function(){!b&&!y&&Kt(!0)},680)),nt(240,820,function(){Kt(!1)}),nt(1800,4100,function(){Kt(!0)})):d==="breeze"?(ee("pink","bandpass",2450,1.35,.002,.022,.073,420),ee("pink","bandpass",3600,1.55,.001,.015,.113,480)):d==="rain"?(ut("pink","bandpass",1250,.65,.034,.11,130),ut("pink","lowpass",320,.7,.018,.07,40),nt(150,480,function(){ie(!1)}),nt(1400,3200,function(){ie(!0)})):d==="water"?(ut("brown","lowpass",110,.6,.012,.06,12),bt.push(n(function(){!b&&!y&&yt(.115,!0)},260)),nt(1250,2900,function(){yt(.095+Math.random()*.04,!0)}),nt(5800,10500,Rt)):d==="blizzard"?(ee("pink","bandpass",480,1.8,.024,.115,.16,260),ee("brown","lowpass",240,.8,.032,.105,.09,95)):d==="clockwork"?(ut("brown","lowpass",92,.65,.022,.05,10),bt.push(n(function(){!b&&!y&&Ut()},250)),nt(1150,1150,Ut)):d==="garden"?(ee("pink","bandpass",680,1.5,.001,.014,.1,110),bt.push(n(function(){!b&&!y&&le()},480)),nt(2600,5600,le)):d==="hush"&&ut("brown","lowpass",125,.65,.026,.05,16),L={key:d,scale:ct,gainNode:H,stop:function(Et){if(b)return;b=!0,bt.forEach(function(ot){try{a(ot)}catch{}}),bt.length=0;let I=function(){T.forEach(ss),G.forEach(W)};if(Et||!r){I();return}Mn(H.gain,1e-4,r.currentTime,.32),n(I,360)}}}function A(d){if(y)return;if(!l.enabled||!C||$||l.ambientMode==="off"){Z=l.ambientMode==="auto"?Yi(M):{key:l.ambientMode,label:ai(l.ambientMode),gainScale:1},_(!!d);return}let S=l.ambientMode==="auto"?Yi(M):{key:l.ambientMode,label:ai(l.ambientMode),gainScale:1};if(Z=S,!ba.has(S.key)){_(!!d);return}if(L&&L.key===S.key){L.scale!==S.gainScale&&r&&L.gainNode&&(L.scale=S.gainScale,Mn(L.gainNode.gain,S.gainScale,r.currentTime,.35));return}_(!1),h(S.key,S.gainScale)}function et(){if(!r)return;let d=r.currentTime;f&&Mn(f.gain,l.sfxVol,d,.06),s&&Mn(s.gain,l.ambientVol,d,.12)}function ht(d,S){if(l=Zi(Object.assign({},l,d||{})),es(e,l),l.enabled&&(O(!0),tt()),et(),A(!l.enabled),S!==!1)try{e.dispatchEvent(new(e.Event||Event)("mz-audio-change"))}catch{}return Object.assign({},l)}function Bt(d){let S=d||Zt();S&&S.世界&&(M=S.世界),l.ambientMode==="auto"&&A(!1)}function ft(d){if(!d||!d.就绪)return null;let S=d.料理&&d.料理.图鉴||{},K=d.玩家&&d.玩家.状态&&d.玩家.状态.异常||{};return{原作:new Set(Object.keys(S.原作||{})),原创:new Set(Object.keys(S.原创||{})),饱食:Number(d.饱食度||0),异常:new Set(Object.keys(K))}}function kt(){try{if(!i||typeof i.querySelectorAll!="function")return null;let d=i.querySelectorAll("#chat .mes");if(!d||!d.length)return null;let S=d[d.length-1];if(!S||typeof S.getAttribute=="function"&&S.getAttribute("is_user")==="true")return null;let K=typeof S.getAttribute=="function"&&S.getAttribute("mesid")||String(d.length-1);if(K===F)return null;let H=typeof S.querySelectorAll=="function"?S.querySelectorAll(".mz-d, .custom-mz-d"):[];if(!H||!H.length)return null;let ct=null;for(let x=0;x<H.length;x++){let T=H[x]&&typeof H[x].getAttribute=="function"?H[x].getAttribute("data-r"):"";if(T==="大成功"){ct="dice_crit";break}T==="大失败"&&(ct="dice_fumble")}return ct&&(F=K),ct}catch{return null}}function xt(d,S){if(y)return null;let K=d||Zt();K&&K.世界&&(M=K.世界,l.ambientMode==="auto"&&A(!1));let H=ft(K);if(!H)return null;if(!q)return q=H,null;let ct=q;q=H;let x=!1;if(H.原作.forEach(function(b){ct.原作.has(b)||(x=!0)}),x)return w("cue_recipe_canon"),"cue_recipe_canon";let T=!1;if(H.原创.forEach(function(b){ct.原创.has(b)||(T=!0)}),T)return w("cue_recipe_orig"),"cue_recipe_orig";if(S){let b=kt();if(b)return w(b),b}let G=!1;return H.异常.forEach(function(b){ct.异常.has(b)||(G=!0)}),ct.饱食>=35&&H.饱食<35||G?(w("cue_warn"),"cue_warn"):null}function qt(){let d=Zt();d&&d.世界&&(M=d.世界),q=ft(d),F=null}function tt(){if(y||U)return;let d=typeof tavern_events<"u"&&tavern_events||e&&e.tavern_events,S=typeof Mvu<"u"&&Mvu&&Mvu.events;if(typeof eventOn!="function"||!d&&!S){z<12&&(z+=1,k=n(tt,500));return}U=!0,qt();function K(H){H&&typeof H.stop=="function"&&E.push(function(){H.stop()})}try{S&&Mvu.events.VARIABLE_UPDATE_ENDED&&K(eventOn(Mvu.events.VARIABLE_UPDATE_ENDED,function(){xt(null,!1)})),S&&Mvu.events.VARIABLE_INITIALIZED&&K(eventOn(Mvu.events.VARIABLE_INITIALIZED,function(){qt(),l.ambientMode==="auto"&&A(!1)})),d&&d.GENERATION_ENDED&&K(eventOn(d.GENERATION_ENDED,function(){xt(null,!0)})),d&&d.CHAT_CHANGED&&K(eventOn(d.CHAT_CHANGED,function(){qt(),l.ambientMode==="auto"&&A(!1)}))}catch{}}let dt=function(){if(y)return;let d=!!(i&&i.hidden);if($=d,d){if(_(!0),r&&typeof r.suspend=="function")try{let S=r.suspend();S&&typeof S.catch=="function"&&S.catch(function(){})}catch{}}else C&&l.enabled&&(O(!1),A(!1))};try{i&&typeof i.addEventListener=="function"&&i.addEventListener("visibilitychange",dt)}catch{}function X(d){if(!y){if(C=!!d,C)Bt(null),l.enabled&&!$&&(O(!1),A(!1));else if(_(!0),r&&typeof r.suspend=="function")try{let S=r.suspend();S&&typeof S.catch=="function"&&S.catch(function(){})}catch{}}}function J(){if(!y){y=!0;try{a(k),k=0}catch{}E.forEach(function(d){try{d()}catch{}}),E=[];try{i&&typeof i.removeEventListener=="function"&&i.removeEventListener("visibilitychange",dt)}catch{}if(_(!0),V.forEach(function(d){try{d()}catch{}}),V.clear(),r){try{if(typeof r.close=="function"){let d=r.close();d&&typeof d.catch=="function"&&d.catch(function(){})}}catch{}r=null}p=null,f=null,s=null,v=null,q=null;try{e&&e.__DMK_AUDIO__===It&&delete e.__DMK_AUDIO__}catch{e&&(e.__DMK_AUDIO__=void 0)}}}let It={读配置:function(){return Object.assign({},l)},更新配置:ht,播放音效:w,更新场景:Bt,处理回合结算:xt,重置结算基线:qt,设活跃:X,绑事件:tt,取状态摘要:function(){let d=l.ambientMode==="auto"?Yi(M):{key:l.ambientMode,label:ai(l.ambientMode),gainScale:1};return{enabled:l.enabled,ambientMode:l.ambientMode,activeAmbient:L?L.key:"off",resolvedLabel:d.label,reducedMotion:ns(e),pausedHidden:$,active:C,hasContext:!!r,destroyed:y}},销毁:J};try{e&&(e.__DMK_AUDIO__=It)}catch{}return l.enabled&&tt(),It}function on(t){let e=t||ce();return e&&e.__DMK_AUDIO__&&!e.__DMK_AUDIO__.取状态摘要().destroyed?e.__DMK_AUDIO__:ls(e)}function ve(t,e){try{let i=ce(),n=i&&i.__DMK_AUDIO__;return n&&!n.取状态摘要().destroyed?n.播放音效(t,e):oi(i).enabled?on(i).播放音效(t,e):!1}catch{return!1}}function si(t,e){try{let i=e||ce(),n=i&&i.__DMK_AUDIO__;n&&!n.取状态摘要().destroyed&&n.更新场景(t)}catch{}}function li(t,e){try{let i=e||ce(),n=i&&i.__DMK_AUDIO__;n&&!n.取状态摘要().destroyed&&n.设活跃(t)}catch{}}function ci(t){try{let e=t||ce(),i=e&&e.__DMK_AUDIO__;i&&i.销毁()}catch{}}function Tn({doc:t,元素:e,win:i,提示:n}){let a=i||ce(),l=t||Ue();ts(l);let r=on(a);r.更新场景(Zt());let p=e("div","dmk-aud-box"),f=e("div","dmk-aud-row"),s=e("div","dmk-aud-lbl");s.appendChild(e("b",null,"迷宫音频"));let v=e("small",null,"默认关闭，仅含关键动作音效与可选环境底噪");s.appendChild(v);let C=e("button","dmk-aud-sw");C.type="button",C.setAttribute("aria-label","音频总开关"),f.appendChild(s),f.appendChild(C),p.appendChild(f);let y=e("div","dmk-aud-sub"),$=e("div","dmk-aud-row"),L=e("div","dmk-aud-lbl");L.appendChild(e("b",null,"冒险交互音效")),L.appendChild(e("small",null,"掷骰 / 灶台 / 扎营 / 地图 / 图鉴与选菜"));let M=e("button","dmk-aud-sw");M.type="button",M.setAttribute("aria-label","冒险交互音效开关"),$.appendChild(L),$.appendChild(M),y.appendChild($);let Z=e("div","dmk-aud-vol");Z.appendChild(e("span",null,"音效音量"));let P=e("input");P.type="range",P.min="0",P.max="100",P.step="5",P.setAttribute("aria-label","交互音效音量");let V=e("em",null,"65%");Z.appendChild(P),Z.appendChild(V),y.appendChild(Z);let U=e("div","dmk-aud-row"),E=e("div","dmk-aud-lbl");E.appendChild(e("b",null,"回合结算轻提示")),E.appendChild(e("small",null,"解锁新菜谱 / 新楼大成功大失败 / 低饱食"));let k=e("button","dmk-aud-sw");k.type="button",k.setAttribute("aria-label","回合结算轻提示开关"),U.appendChild(E),U.appendChild(k),y.appendChild(U);let z=e("div","dmk-aud-lbl");z.appendChild(e("b",null,"地下城环境底噪"));let q=e("small","dmk-aud-status","当前：关闭");z.appendChild(q),y.appendChild(z);let F=e("div","dmk-aud-chips"),O=Object.create(null);Wi.forEach(function(h){let A=e("button","dmk-aud-chip",h.label);A.type="button",A.setAttribute("data-amb",h.id),A.addEventListener("click",function(){let et=r.读配置(),ht={ambientMode:h.id};h.id!=="off"&&!et.enabled&&(ht.enabled=!0),r.更新配置(ht),w()}),O[h.id]=A,F.appendChild(A)}),y.appendChild(F);let R=e("div","dmk-aud-vol");R.appendChild(e("span",null,"底噪音量"));let m=e("input");m.type="range",m.min="0",m.max="100",m.step="5",m.setAttribute("aria-label","环境底噪音量");let N=e("em",null,"35%");R.appendChild(m),R.appendChild(N),y.appendChild(R);let g=e("div","dmk-aud-tests");[{label:"试听掷骰",id:"dice_roll"},{label:"试听大成功",id:"dice_crit"},{label:"试听灶台成菜",id:"cue_recipe_canon"}].forEach(function(h){let A=e("button","dmk-aud-test",h.label);A.type="button",A.addEventListener("click",function(){r.读配置().enabled||r.更新配置({enabled:!0}),r.播放音效(h.id,{force:!0,cooldown:0}),w()}),g.appendChild(A)}),y.appendChild(g),p.appendChild(y);function w(){let h=r.读配置(),A=r.取状态摘要();C.setAttribute("aria-pressed",String(!!h.enabled)),M.setAttribute("aria-pressed",String(!!h.sfx)),k.setAttribute("aria-pressed",String(!!h.cue)),y.classList.toggle("is-off",!h.enabled),P.value=String(Math.round(h.sfxVol*100)),V.textContent=Math.round(h.sfxVol*100)+"%",m.value=String(Math.round(h.ambientVol*100)),N.textContent=Math.round(h.ambientVol*100)+"%",Object.keys(O).forEach(function(et){O[et].setAttribute("aria-pressed",String(h.ambientMode===et))}),h.enabled?h.ambientMode==="off"?q.textContent="当前：关闭底噪（仅开启交互与回合音效）":h.ambientMode==="auto"?q.textContent="当前：跟随场景 → "+A.resolvedLabel:q.textContent="当前：手动锁定 → "+ai(h.ambientMode):q.textContent=A.reducedMotion?"当前：已静音（已检测到系统减弱动效，可手动开启）":"当前：已静音"}C.addEventListener("click",function(){let h=!r.读配置().enabled;r.更新配置({enabled:h}),w(),typeof n=="function"&&n(h?"已开启迷宫音频":"已静音迷宫音频")}),M.addEventListener("click",function(){let h=r.读配置();r.更新配置({sfx:!h.sfx}),w()}),k.addEventListener("click",function(){let h=r.读配置();r.更新配置({cue:!h.cue}),w()}),P.addEventListener("input",function(){let h=Ln(Number(P.value)/100,0,1);r.更新配置({sfxVol:h}),V.textContent=Math.round(h*100)+"%"}),m.addEventListener("input",function(){let h=Ln(Number(m.value)/100,0,1);r.更新配置({ambientVol:h}),N.textContent=Math.round(h*100)+"%"});let _=function(){w()};try{a&&typeof a.addEventListener=="function"&&a.addEventListener("mz-audio-change",_)}catch{}return w(),{node:p,刷新:w,销毁:function(){try{a&&typeof a.removeEventListener=="function"&&a.removeEventListener("mz-audio-change",_)}catch{}}}}var xa,ga,Wi,Jo,ba,qn,Ki,is,_n=xe(()=>{en();xa="dmk:audio",ga="dmk-audio-css",Wi=[{id:"off",label:"关闭"},{id:"auto",label:"跟随场景"},{id:"campfire",label:"营火微响"},{id:"breeze",label:"林风叶响"},{id:"rain",label:"轻雨落檐"},{id:"water",label:"湖水滴答"},{id:"blizzard",label:"冰道寒风"},{id:"clockwork",label:"古代机械"},{id:"garden",label:"静园鸟鸣"},{id:"hush",label:"静谧空廊"}],Jo=new Set(Wi.map(function(t){return t.id})),ba=new Set(["campfire","breeze","rain","water","blizzard","clockwork","garden","hush"]),qn={enabled:!1,sfx:!0,sfxVol:.65,cue:!0,ambientMode:"off",ambientVol:.35},Ki=`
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
`;is={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8}});function Ea(t){if(!(!t||!t.head))try{let e=t.getElementById(ya);if(e){e.textContent!==Ji&&(e.textContent=Ji);return}let i=t.createElement("style");i.id=ya,i.textContent=Ji,t.head.appendChild(i)}catch{}}function ds(t){try{return t.localStorage.getItem(cs)==="dark"?"dark":"light"}catch{return"light"}}function ps(){let t=Zt()||{},e=t.世界&&t.世界.位置||{},i=String(e.小地点||"").trim();return i?"就在「"+i+"」扎营休整。":"就地扎营休整。"}function tr(t){let e=ps();return ve("camp"),typeof t=="function"?(t(e,"已填入扎营行动，可按需补充后发送"),e):(tn(e,{提示:"已填入扎营行动，可按需补充后发送"}),e)}function us(t){try{let e=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(e&&typeof e.getRandomValues=="function"){let i=new Uint32Array(1);return e.getRandomValues(i),i[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function wa(t){return t===100?"00":String(t).padStart(2,"0")}function fs(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function ye(t,e,i){let n=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",e):t.createElement(e);return i&&Object.keys(i).forEach(function(a){n.setAttribute(a,String(i[a]))}),n}function Ca(t){let e=ye(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return e.appendChild(ye(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),e.appendChild(ye(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),e.appendChild(ye(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),e.appendChild(ye(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),e.appendChild(ye(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),e.appendChild(ye(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),e.appendChild(ye(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),e}function ms(t){let e=ye(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),i=ye(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(n){i.appendChild(ye(t,"line",{x1:n[0],y1:n[1],x2:n[2],y2:n[3]}))}),e.appendChild(i),e}function Fe(t){if(typeof di=="function"){let e=di;di=null;try{e()}catch{}}try{let e=t&&t.getElementById?t.getElementById(pt):null;e&&e.parentNode&&e.parentNode.removeChild(e)}catch{}}function er(t,e,i){let n=i||{},a=t||Ue(),l=e||ce();Ea(a),Fe(a);let r=a.createElement("div");r.id=pt,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",n.主题||ds(l));let p=a.createElement("div");p.className="qa-slip";let f=a.createElement("div");f.className="qa-sheen",p.appendChild(f);let s=a.createElement("div");s.className="qa-hd";let v=a.createElement("div");v.style.cssText="display:flex;align-items:center;gap:8px";let C=a.createElement("span");C.className="qa-badge",C.textContent="D100";let y=a.createElement("span");y.className="qa-tag",y.textContent="掷出中…",v.appendChild(C),v.appendChild(y);let $=a.createElement("button");$.type="button",$.className="qa-close",$.setAttribute("aria-label","关闭"),$.textContent="×",s.appendChild(v),s.appendChild($),p.appendChild(s);let L=a.createElement("div");L.className="qa-stage",L.title="点击可跳过动画直接定格",L.appendChild(ms(a));let M=a.createElement("div");M.className="qa-die-wrap";let Z=Ca(a),P=a.createElement("span");P.className="qa-die-num",P.textContent="0",M.appendChild(Z),M.appendChild(P);let V=a.createElement("div");V.className="qa-die-wrap";let U=Ca(a),E=a.createElement("span");E.className="qa-die-num",E.textContent="0",V.appendChild(U),V.appendChild(E),L.appendChild(M),L.appendChild(V),p.appendChild(L);let k=a.createElement("div");k.className="qa-ft";let z=a.createElement("span");z.className="qa-hint",z.textContent="点骰面可跳过";let q=a.createElement("div");q.className="qa-acts";let F=a.createElement("button");F.type="button",F.className="qa-btn",F.textContent="填入";let O=a.createElement("button");O.type="button",O.className="qa-btn is-pri",O.textContent="再掷",q.appendChild(F),q.appendChild(O),k.appendChild(z),k.appendChild(q),p.appendChild(k),r.appendChild(p),a.body.appendChild(r);let R=0,m=0,N=[],g=null,w=!1,_=100,h="00",A=(()=>{try{return!!(l.matchMedia&&l.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),et=typeof l.setTimeout=="function"?l.setTimeout.bind(l):setTimeout,ht=typeof l.clearTimeout=="function"?l.clearTimeout.bind(l):clearTimeout;function Bt(){if(typeof l.cancelAnimationFrame=="function"){if(R)try{l.cancelAnimationFrame(R)}catch{}if(m)try{l.cancelAnimationFrame(m)}catch{}}if(R=0,m=0,N.forEach(function(tt){try{ht(tt)}catch{}}),N=[],g){try{typeof Z.removeEventListener=="function"&&Z.removeEventListener("animationend",g)}catch{}g=null}}function ft(tt){Bt(),w=!1;let dt=wa(tt);h=dt,M.classList.remove("spin-l"),V.classList.remove("spin-r"),P.textContent=dt[0],E.textContent=dt[1];let X=fs(tt);p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),X.cls&&p.classList.add(X.cls);let J=X.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof l.requestAnimationFrame=="function"?l.requestAnimationFrame(function(){p.classList.add(J)}):p.classList.add(J),y.textContent=X.text,y.style.color=X.color,z.textContent="结果："+dt+(tt===100?"（视作 100）":""),tt<=5?ve("dice_crit"):tt>=96?ve("dice_fumble"):ve("dice_hit")}function kt(){Bt(),_=us(l);let tt=wa(_);if(p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),M.classList.remove("spin-l"),V.classList.remove("spin-r"),A||typeof l.requestAnimationFrame!="function"){ft(_);return}ve("dice_roll"),w=!0,y.textContent="掷出中…",y.style.color="var(--qa-cyan)",z.textContent="点骰面可跳过",R=l.requestAnimationFrame(function(){R=0,m=l.requestAnimationFrame(function(){if(m=0,!!w){M.classList.add("spin-l"),V.classList.add("spin-r"),[55,125,205,295].forEach(function(dt){N.push(et(function(){w&&(P.textContent=String(Math.floor(Math.random()*10)),E.textContent=String(Math.floor(Math.random()*10)))},dt))}),N.push(et(function(){w&&(P.textContent=tt[0],E.textContent=tt[1])},390)),g=function(){w&&ft(_)};try{typeof Z.addEventListener=="function"&&Z.addEventListener("animationend",g)}catch{}N.push(et(function(){w&&ft(_)},690))}})})}function xt(){Fe(a)}let qt=function(tt){tt.key==="Escape"&&(tt.stopPropagation(),xt())};try{a.addEventListener("keydown",qt)}catch{}return r.addEventListener("click",function(tt){tt.target===r&&xt()}),$.addEventListener("click",xt),L.addEventListener("click",function(){w&&ft(_)}),O.addEventListener("click",kt),F.addEventListener("click",function(){w&&ft(_);let tt="（自掷 D100 = "+h+"）";typeof n.填入=="function"?n.填入(tt,"已填入自掷结果："+h):tn(tt,{提示:"已填入自掷结果："+h}),xt()}),di=function(){Bt();try{a.removeEventListener("keydown",qt)}catch{}r.parentNode&&r.parentNode.removeChild(r)},kt(),{关:xt,重掷:kt}}function pi({doc:t,元素:e,清空:i,读池:n,掷一轮:a,订阅骰池:l,骰子已开:r}){Ea(t);let p=e("div","dmk-pool-box"),f=e("div","dmk-pool-hd"),s=e("small"),v=e("button","dmk-pool-reroll","重摇本轮骰池");v.type="button",f.appendChild(s),f.appendChild(v),p.appendChild(f);let C=e("div");p.appendChild(C);function y(){i(C);let L=typeof r=="function"?!!r():!0;if(v.disabled=!L,!L){s.textContent="暗骰池已关闭",C.appendChild(e("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let M=typeof n=="function"?n():null,Z=M&&Array.isArray(M.rolls)?M.rolls:[];if(!Z.length){s.textContent="本轮尚未生成",C.appendChild(e("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}s.textContent="本轮 D"+(M.faces||100)+" × "+Z.length+"（只读）";let P=e("div","dmk-pool-grid");Z.forEach(function(V,U){let E=e("div","dmk-pool-cell");E.appendChild(e("span",null,"骰"+(U+1))),E.appendChild(e("b",null,String(V))),P.appendChild(E)}),C.appendChild(P)}v.addEventListener("click",function(){let L=typeof a=="function"?a():null;L&&ve("dice_pool"),y(),Ft(L?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),y();let $=typeof l=="function"?l(y):function(){};return{node:p,刷新:y,销毁:function(){try{$()}catch{}}}}function ui(t,e){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return tr()},投掷:function(){return er(e,t)}}}catch{}}function Sa(t,e){Fe(e);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var pt,ya,cs,Ji,di,nr=xe(()=>{en();_n();pt="dmk-d100-pop",ya="dmk-quick-actions-css",cs="dmk:theme",Ji=`
#${pt}{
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
#${pt}[data-theme="dark"]{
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
#${pt} *{box-sizing:border-box}
#${pt} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${pt} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${pt}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${pt} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${pt}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${pt} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${pt} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${pt} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${pt} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${pt} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${pt} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${pt} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${pt} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${pt} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${pt} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${pt} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${pt} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${pt} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${pt} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${pt} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${pt} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${pt} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${pt} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${pt} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${pt} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${pt} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${pt} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${pt} .qa-slip.is-crit .qa-die-num{color:#543400}
#${pt}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${pt} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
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
#${pt} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${pt} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${pt} .qa-die-wrap.spin-l .qa-die-num,
#${pt} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${pt} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${pt} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${pt} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${pt} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${pt} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${pt} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${pt} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${pt} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${pt} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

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
  #${pt} .qa-slip,#${pt} .qa-sheen,#${pt} .qa-rays,
  #${pt} .qa-die-svg,#${pt} .qa-die-num{animation:none !important;transition:none !important}
}
`;di=null});function rr(t,e=0){return/^https?:\/\//.test(t)?t:(Aa[e]||Aa[0])+t}function mi(t){let e=fi[String(t||"").trim()];return!e||!hs.has(e)?null:Me+"file/manfan/"+e+".webp"}function zn(t){let e=qa[String(t||"").trim()];return e?Me+"file/manfan/"+e+"-s.webp":null}function jn(t){let e=qa[String(t||"").trim()];return e?Me+"file/manfan/"+e+".webp":null}var Me,Aa,ir,Le,fi,hs,qa,sn=xe(()=>{Me="https://cloudflare-imgbed-6au.pages.dev/",Aa=[Me],ir={世界:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp",迷宫:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp"};Le={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},fi={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},hs=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);qa={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function ae(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function dr(t,e,i=""){try{let n=ae(t),a=n&&n.localStorage?n.localStorage.getItem(e):null;return a??i}catch{return i}}function Na(t,e,i){try{let n=ae(t);return!n||!n.localStorage?!1:(i===""||i===null||i===void 0?n.localStorage.removeItem(e):n.localStorage.setItem(e,String(i)),!0)}catch{return!1}}function lr(t){return dr(t,gs,"0")==="1"}function ln(t){return dr(t,ja,"1")!=="0"}function ks(t,e){return Na(t,ja,e?"1":"0")}function ar(t){return dr(t,Ba,"0")==="1"}function Da(t,e){return Na(t,Ba,e?"1":"0")}function Nn(t){let e=ae(t);return e&&typeof e.fetch=="function"?e.fetch.bind(e):typeof fetch=="function"?fetch:null}function _a(t,e){let i=String(t||"");if(!i.startsWith("/"))return i;try{let n=typeof location<"u"?String(location.protocol||""):"",a=ae(e),l=a&&a.location?String(a.location.origin||""):"";if(/^(about|blob):$/i.test(n)&&/^https?:\/\//i.test(l))return l+i}catch{}return i}function Bn(t){let e=String(t||"").trim();if(!e)return"";let i=e.split("#")[0].split("?")[0],n=i.match(/\/([^/]+)$/);return n?n[1]:i}function ys(t,e=[],i){let n=String(t||"").trim(),a=[],l=p=>{let f=String(p||"").trim();f&&!a.includes(f)&&a.push(f)};if(!n)return a;let r=Bn(n);return lr(i)&&r&&l(_a(Ma+r,i)),l(rr(n)),r&&or.forEach(p=>l(p+cn+"@main/"+hi+r)),Array.isArray(e)&&e.forEach(p=>{if(!p)return;let f=Bn(p);lr(i)&&f&&l(_a(Ma+f,i)),l(rr(p)),f&&or.forEach(s=>l(s+cn+"@main/"+hi+f))}),a}function Ia(t){let e=ae(t),i=e&&e.indexedDB?e.indexedDB:typeof indexedDB<"u"?indexedDB:null;return i&&typeof i.open=="function"?i:null}function Oe(t){if(Te)return Te;let e=Ia(t);return e?(Te=new Promise(i=>{try{let n=e.open(bs,xs);n.onupgradeneeded=()=>{let a=n.result;a.objectStoreNames.contains("bundles")||a.createObjectStore("bundles",{keyPath:"key"}),a.objectStoreNames.contains("images")||a.createObjectStore("images",{keyPath:"key"})},n.onsuccess=()=>{let a=n.result;a&&(a.onversionchange=()=>{try{a.close()}catch{}Te=null},a.onclose=()=>{Te=null}),i(a)},n.onerror=()=>{Te=null,i(null)},n.onblocked=()=>{Te=null,i(null)}}catch{Te=null,i(null)}}),Te):Promise.resolve(null)}async function za(t,e){if(!t||!ln(e))return null;if(we.has(t))return we.get(t);let i=await Oe(e);return i?new Promise(n=>{try{let l=i.transaction("images","readonly").objectStore("images").get(t);l.onsuccess=()=>{let r=l.result;if(!r||!r.blob)return n(null);let p=ae(e),f=p&&p.URL||URL;if(!f||typeof f.createObjectURL!="function")return n(null);let s=f.createObjectURL(r.blob);we.set(t,s),n(s)},l.onerror=()=>n(null)}catch{n(null)}}):null}function ws(t){let e=t instanceof Uint8Array?t:new Uint8Array(t),i=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),n=(V,U)=>V>>>U|V<<32-U,a=e.length,l=a*8,r=Math.ceil((a+9)/64)*64,p=new Uint8Array(r);p.set(e),p[a]=128;let f=new DataView(p.buffer);f.setUint32(r-8,Math.floor(l/4294967296),!1),f.setUint32(r-4,l>>>0,!1);let s=1779033703,v=3144134277,C=1013904242,y=2773480762,$=1359893119,L=2600822924,M=528734635,Z=1541459225,P=new Uint32Array(64);for(let V=0;V<r;V+=64){for(let m=0;m<16;m++)P[m]=f.getUint32(V+m*4,!1);for(let m=16;m<64;m++){let N=n(P[m-15],7)^n(P[m-15],18)^P[m-15]>>>3,g=n(P[m-2],17)^n(P[m-2],19)^P[m-2]>>>10;P[m]=P[m-16]+N+P[m-7]+g>>>0}let U=s,E=v,k=C,z=y,q=$,F=L,O=M,R=Z;for(let m=0;m<64;m++){let N=n(q,6)^n(q,11)^n(q,25),g=q&F^~q&O,w=R+N+g+i[m]+P[m]>>>0,_=n(U,2)^n(U,13)^n(U,22),h=U&E^U&k^E&k,A=_+h>>>0;R=O,O=F,F=q,q=z+w>>>0,z=k,k=E,E=U,U=w+A>>>0}s=s+U>>>0,v=v+E>>>0,C=C+k>>>0,y=y+z>>>0,$=$+q>>>0,L=L+F>>>0,M=M+O>>>0,Z=Z+R>>>0}return[s,v,C,y,$,L,M,Z].map(V=>V.toString(16).padStart(8,"0")).join("")}async function pr(t,e){try{let i=ae(e),n=i&&i.crypto&&i.crypto.subtle||typeof crypto<"u"&&crypto.subtle;if(n&&typeof n.digest=="function"){let a=await n.digest("SHA-256",t);return Array.from(new Uint8Array(a)).map(l=>l.toString(16).padStart(2,"0")).join("")}}catch{}try{return ws(t)}catch{return null}}async function Cs(t){let e=new Map,i=await Oe(t);return i?new Promise(n=>{try{let l=i.transaction("images","readonly").objectStore("images").getAll();l.onsuccess=()=>{(Array.isArray(l.result)?l.result:[]).forEach(p=>{p&&p.key&&e.set(p.key,{sha256:String(p.sha256||"").toLowerCase(),size:Number(p.size)||0})}),n(e)},l.onerror=()=>n(e)}catch{n(e)}}):e}async function Es(t,e){if(!t)return!1;let i=await Oe(e);return i?new Promise(n=>{try{let a=i.transaction("images","readwrite");a.objectStore("images").delete(t),a.oncomplete=()=>n(!0),a.onerror=()=>n(!1)}catch{n(!1)}}):!1}async function Ra(t,e){let i=await Oe(e);if(!i||!t||!t.key||!t.blob)return!1;let n=ae(e);if(we.has(t.key)){let a=we.get(t.key);we.delete(t.key);try{(n&&n.URL||URL).revokeObjectURL(a)}catch{}}return new Promise(a=>{try{let l=i.transaction("images","readwrite"),r=l.objectStore("images");r.put(t),(()=>{let f=r.getAll();f.onsuccess=()=>{let s=Array.isArray(f.result)?f.result:[],v=s.reduce((C,y)=>C+(Number(y&&y.size)||y&&y.blob&&y.blob.size||0),0);if(s.length>La||v>Ta){s.sort((y,$)=>(y.at||0)-($.at||0));let C=s.length;for(let y of s){if(C<=La&&v<=Ta)break;y&&y.key&&(r.delete(y.key),C-=1,v-=Number(y.size)||y.blob&&y.blob.size||0)}}}})(),l.oncomplete=()=>a(!0),l.onerror=()=>a(!1)}catch{a(!1)}})}async function Ss(t,e,i){if(!t||!e||!/^https?:\/\//i.test(e)||!ln(i))return;let n=ae(i),a=Nn(n);if(!a)return;let l=Bn(t)||Bn(e),p=Me&&String(e).startsWith(Me)&&l?or.map(f=>f+cn+"@main/"+hi+l).concat([e]):[e];for(let f of p)try{let s=await a(f,{mode:"cors",credentials:"omit"});if(!s||!s.ok)continue;let v=await s.blob();if(!v||v.size<16||v.size>4*1024*1024)continue;let C="";if(typeof v.arrayBuffer=="function"){let y=await pr(await v.arrayBuffer(),n);y&&(C=y)}await Ra({key:t,blob:v,sha256:C,url:f,size:v.size,at:Date.now()},n);return}catch{}}function Fa(t,e,i){let n=t.raw?`${t.prefix}${cn}/main/${e}`:`${t.prefix}${cn}@main/${e}`;return i?`${n}?t=${Date.now()}`:n}async function As(t){let e=ae(t),i=Nn(e);if(!i)return null;let a=(await Promise.all(gi.map(async(p,f)=>{let s=typeof AbortController=="function"?new AbortController:null,v=s?setTimeout(()=>s.abort(),4500):0;try{let C=await i(Fa(p,vs,!0),{cache:"no-store",credentials:"omit",signal:s?s.signal:void 0});if(clearTimeout(v),!C||!C.ok)return null;let y=await C.json();if(y&&y.schema===1&&y.repo===cn&&Array.isArray(y.files)&&y.files.length>0)return{idx:f,version:String(y.version||""),builtAt:Number(y.builtAt)||0,count:y.files.length,files:y.files,host:p}}catch{clearTimeout(v)}return null}))).filter(Boolean);if(!a.length)return null;a.sort((p,f)=>f.builtAt-p.builtAt||p.idx-f.idx);let l=a[0],r=a.filter(p=>p.builtAt===l.builtAt&&p.version===l.version&&p.count===l.count).map(p=>p.host);return{version:l.version,builtAt:l.builtAt,files:l.files,preferredHost:l.host,preferredHosts:r}}async function qs(t,e={}){let{onProgress:i=null,signal:n=null}=e,a=ae(t),l=Nn(a);if(!l)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"当前环境无 fetch"};let r=await As(a);if(!r)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"素材清单暂不可达"};let p=r.files.length,f=Array.isArray(r.preferredHosts)&&r.preferredHosts.length?r.preferredHosts:[r.preferredHost],s=new Set(f.map(z=>z.prefix)),v=f.concat(gi.filter(z=>!s.has(z.prefix))),C=await Cs(a),y=[],$=0,L=0,M=0;for(let z of r.files){if(!z||!z.file||!/^[0-9a-f]{64}$/i.test(String(z.sha256||""))||!(Number(z.bytes)>0)){M+=1;continue}let q=String(z.sha256).toLowerCase(),F=C.get(z.file);F&&F.sha256&&F.sha256===q?$+=1:y.push({file:z.file,bytes:Number(z.bytes),sha256:q})}let Z=$+M,P=()=>{typeof i=="function"&&i({done:Z,total:p,skipped:$,downloaded:L,failed:M})};P();let V=0,U=4,E=async()=>{for(;V<y.length;){if(n&&n.aborted)return;let z=y[V++],q=!1;for(let F of v){if(n&&n.aborted)return;let O=Fa(F,hi+z.file,!1),R=typeof AbortController=="function"?new AbortController:null,m=()=>{R&&R.abort()};n&&typeof n.addEventListener=="function"&&n.addEventListener("abort",m,{once:!0});let N=R?setTimeout(()=>R.abort(),1e4):0;try{let g=await l(O,{mode:"cors",credentials:"omit",signal:R?R.signal:void 0});if(clearTimeout(N),!g||!g.ok)continue;let w=await g.arrayBuffer(),_=new Uint8Array(w);if(_.byteLength!==z.bytes)continue;let h=await pr(_,a);if(h!==null&&h!==z.sha256)continue;let A=a&&a.Blob||Blob,et=new A([_],{type:"image/webp"});if(await Ra({key:z.file,blob:et,sha256:z.sha256,url:O,size:_.byteLength,at:Date.now()},a)){q=!0;break}}catch{clearTimeout(N)}finally{n&&typeof n.removeEventListener=="function"&&n.removeEventListener("abort",m)}}q?L+=1:M+=1,Z+=1,P()}};if(y.length>0&&!(n&&n.aborted)){let z=[];for(let q=0;q<Math.min(U,y.length);q++)z.push(E());await Promise.all(z)}let k=!!(n&&n.aborted);return{ok:!k&&M===0,total:p,skipped:$,downloaded:L,failed:M,aborted:k,version:r.version}}function _e(t,e,i={}){let{额外备用:n=[],回调失败:a=null,回调成功:l=null,win:r=null}=i;if(!t)return;let p=ys(e,n,r);if(!p.length){typeof a=="function"&&a();return}let f=Bn(e)||String(e),s=0,v=!1,C=!1,y=!1,$=String(Date.now())+":"+Math.random().toString(36).slice(2,7);t._dmkImgTok=$;let L=()=>{t._dmkImgTok!==$||y||(y=!0,typeof a=="function"&&a())},M=()=>{if(!(t._dmkImgTok!==$||y)){if(s+=1,s<p.length){t.src=p[s];return}if(!C&&ln(r)){C=!0,za(f,r).then(Z=>{t._dmkImgTok!==$||y||(Z?(v=!0,t.src=Z):L())});return}L()}};if(t.onerror=()=>{if(!(t._dmkImgTok!==$||y)){if(v){if(v=!1,we.delete(f),Es(f,r),C){L();return}C=!0,s=0,t.src=p[0];return}M()}},t.onload=()=>{t._dmkImgTok===$&&(y=!0,typeof l=="function"&&l(t.src),!v&&/^https?:\/\//i.test(String(t.src||""))&&ln(r)&&Ss(f,t.src,r))},ln(r)&&!lr(r)){let Z=we.get(f);if(Z){v=!0,t.src=Z;return}if(Ia(r)){za(f,r).then(P=>{t._dmkImgTok!==$||y||(P?(v=!0,t.src=P):(C=!0,t.src=p[0]))});return}}t.src=p[0]}async function Ms(t,e){let i=ae(e),n=Nn(i);if(!n)return null;let l=(await Promise.all(gi.map(async(f,s)=>{let v=f.raw?`${f.prefix}${t}/main/dist/manifest.json?t=${Date.now()}`:`${f.prefix}${t}@main/dist/manifest.json?t=${Date.now()}`,C=typeof AbortController=="function"?new AbortController:null,y=C?setTimeout(()=>C.abort(),4e3):0;try{let $=await n(v,{cache:"no-store",credentials:"omit",signal:C?C.signal:void 0});if(clearTimeout(y),!$||!$.ok)return null;let L=await $.json(),M=L&&L.artifacts&&L.artifacts.manfan;if(L&&L.schema===1&&L.repo===t&&M&&/^[0-9a-f]{64}$/i.test(String(M.sha256||"")))return{idx:s,version:String(L.version||""),sha256:String(M.sha256).toLowerCase(),bytes:Number(M.bytes)||0,builtAt:Number(L.builtAt)||0,file:String(M.file||"dist/manfan.bundle.js"),hostObj:f,host:f.prefix}}catch{clearTimeout(y)}return null}))).filter(Boolean);if(!l.length)return null;l.sort((f,s)=>s.builtAt-f.builtAt||f.idx-s.idx);let r=l[0],p=l.filter(f=>f.sha256===r.sha256&&f.builtAt===r.builtAt).map(f=>f.hostObj);return{version:r.version,sha256:r.sha256,bytes:r.bytes,builtAt:r.builtAt,file:r.file,host:r.host,freshHosts:p}}function cr(t){let e={},i=n=>{!n||typeof n!="object"||Object.keys(n).forEach(a=>{n[a]&&(e[a]=n[a])})};try{typeof window<"u"&&window.__DMK_VERSIONS__&&i(window.__DMK_VERSIONS__)}catch{}try{let n=ae(t);n&&n.__DMK_VERSIONS__&&i(n.__DMK_VERSIONS__)}catch{}return e}async function Oa(t,e){let i=await Oe(e);return!i||!t?null:new Promise(n=>{try{let l=i.transaction("bundles","readonly").objectStore("bundles").get(t);l.onsuccess=()=>{let r=l.result;if(!r||!r.sha256){n(null);return}n({repo:t,version:String(r.version||"未知"),sha256:String(r.sha256).toLowerCase(),bytes:r.bytes&&r.bytes.byteLength||0,builtAt:Number(r.builtAt)||0,source:"idb-cached"})},l.onerror=()=>n(null)}catch{n(null)}})}async function $a(t){let e=ae(t),i=cr(e),n=[];for(let a of sr){let l=i[a.repo]||null;if(!l||!l.sha256){let f=await Oa(a.repo,e);f&&f.sha256&&(l=f)}let r=await Ms(a.repo,e),p="unreachable";r&&(!l||!l.sha256?p="unknown-local":String(l.sha256).toLowerCase()===r.sha256?p="latest":p="update"),n.push({repo:a.repo,label:a.label,localVersion:l?String(l.version||"未知"):"未登记",localSha:l&&l.sha256?String(l.sha256).slice(0,7):"—",localSource:l?String(l.source||""):"",remoteVersion:r?r.version||"未知":"—",remoteSha:r?r.sha256.slice(0,7):"—",remoteFullSha:r?r.sha256:"",remoteBytes:r?r.bytes:0,remoteBuiltAt:r?r.builtAt:0,remoteFile:r?r.file:"dist/manfan.bundle.js",freshHosts:r?r.freshHosts:[],status:p})}return{ok:n.some(a=>a.status!=="unreachable"),items:n}}async function Ls(t,e){let i=await Oe(e);return!i||!t||!t.key||!t.bytes?!1:new Promise(n=>{try{let a=i.transaction("bundles","readwrite");a.objectStore("bundles").put(t),a.oncomplete=()=>n(!0),a.onerror=()=>n(!1)}catch{n(!1)}})}async function Ts(t,e){let i=ae(t),n=Nn(i);if(!n)return{ok:!1,updated:0,failed:0,results:[],error:"当前环境无 fetch"};let l=(Array.isArray(e)?e:(await $a(i)).items).filter(s=>s&&s.status==="update"&&s.remoteFullSha&&s.remoteBytes>0);if(!l.length)return{ok:!0,updated:0,failed:0,results:[]};let r=0,p=0,f=[];for(let s of l){let v=new Set,C=[],y=M=>{M&&!v.has(M.prefix)&&(v.add(M.prefix),C.push(M))};Array.isArray(s.freshHosts)&&s.freshHosts.forEach(y),gi.forEach(y);let $=s.remoteFile||"dist/manfan.bundle.js",L=!1;for(let M of C){let Z=M.raw?`${M.prefix}${s.repo}/main/${$}?t=${Date.now()}`:`${M.prefix}${s.repo}@main/${$}?t=${Date.now()}`,P=typeof AbortController=="function"?new AbortController:null,V=P?setTimeout(()=>P.abort(),8e3):0;try{let U=await n(Z,{cache:"no-store",credentials:"omit",signal:P?P.signal:void 0});if(clearTimeout(V),!U||!U.ok)continue;let E=new Uint8Array(await U.arrayBuffer());if(E.byteLength!==s.remoteBytes)continue;let k=await pr(E,i);if(!k||k!==s.remoteFullSha.toLowerCase())continue;if(await Ls({key:s.repo,version:s.remoteVersion,sha256:k,builtAt:s.remoteBuiltAt||0,bytes:E,at:Date.now()},i)){L=!0;break}}catch{clearTimeout(V)}}L?r+=1:p+=1,f.push({repo:s.repo,label:s.label,ok:L,version:s.remoteVersion,sha:s.remoteSha})}return{ok:p===0,updated:r,failed:p,results:f}}async function _s(t){let e=ae(t);Da(e,!1);let i=await Oe(e);return i?(await new Promise(n=>{try{let a=i.transaction("bundles","readwrite");a.objectStore("bundles").clear(),a.oncomplete=()=>n(),a.onerror=()=>n()}catch{n()}}),{ok:!0,idb:!0}):{ok:!0,idb:!1}}async function zs(t){let e=ae(t),i=0;we.forEach(a=>{try{(e&&e.URL||URL).revokeObjectURL(a),i+=1}catch{}}),we.clear();try{e&&e.localStorage&&["dmk:cdn:frontend","dmk:cdn:jinshouzhi","dmk:cdn:setup","dmk:cdn:mvu","dmk:cdn:mvu_zod"].forEach(a=>{e.localStorage.removeItem(a)})}catch{}let n=await Oe(e);return n?(await new Promise(a=>{try{let l=n.transaction(["bundles","images"],"readwrite");l.objectStore("bundles").clear(),l.objectStore("images").clear(),l.oncomplete=()=>a(),l.onerror=()=>a()}catch{a()}}),{ok:!0,idb:!0,revoked:i}):{ok:!0,idb:!1,revoked:i}}function bi({doc:t,元素:e,提示:i,win:n}){let a=ae(n),l=e("div","dmk-ar-box");l.style.cssText="display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;";let r=e("div","dmk-ar-hd");r.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";let p=e("b",null,"离线资源与更新");p.style.cssText="font-size:12.5px;letter-spacing:.04em;",r.appendChild(p);let f="min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;",s=e("div","dmk-ar-hd-btns");s.style.cssText="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;";let v=e("button","dmk-ar-btn dmk-ar-upgrade","升级到最新版");v.type="button",v.style.cssText=f+"display:none;border-color:var(--ok,var(--im-ok,#2b6b3e));color:var(--ok,var(--im-ok,#2b6b3e));";let C=e("button","dmk-ar-btn","检查更新");C.type="button",C.style.cssText=f,s.appendChild(v),s.appendChild(C),r.appendChild(s),l.appendChild(r);let y=e("div","dmk-ar-vers");y.style.cssText="display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;";let $={},L=null,M=m=>{for(;y.firstChild;)y.removeChild(y.firstChild);if(m&&m.length){let g=ar(a);m.forEach(w=>{let _=w.status==="latest"?"已最新":w.status==="upgraded"?`已写入新版 ${w.remoteVersion} (${w.remoteSha})，刷新生效`:w.status==="update"?g?`有新版 ${w.remoteVersion} (${w.remoteSha})，刷新生效`:`有新版 ${w.remoteVersion} (${w.remoteSha})，点「升级到最新版」写入`:w.status==="unknown-local"?`远端 ${w.remoteVersion} (${w.remoteSha})`:"远端不可达",h=w.localSource?` · ${w.localSource}`:"",A=e("div",null,`${w.label}：${w.localVersion} (${w.localSha}${h}) · ${_}`);y.appendChild(A)});return}let N=cr(a);sr.forEach(g=>{let w=N[g.repo]||$[g.repo]||null,_=w?`${g.label}：${w.version||"未知"} (${String(w.sha256||"").slice(0,7)||"—"}${w.source?" · "+w.source:""})`:`${g.label}：未登记（当前页面未运行该组件或无本地缓存）`;y.appendChild(e("div",null,_))})};M(null),l.appendChild(y),Promise.all(sr.map(async m=>{let N=cr(a);if(N[m.repo]&&N[m.repo].sha256)return!1;let g=await Oa(m.repo,a);return g&&g.sha256?($[m.repo]=g,!0):!1})).then(m=>{!L&&m.some(Boolean)&&M(null)}).catch(()=>{}),C.addEventListener("click",async()=>{C.disabled=!0,C.textContent="检查中…";try{let m=await $a(a);L=m.items,M(m.items);let N=m.items.some(g=>g.status==="update");v.style.display=N?"inline-flex":"none",typeof i=="function"&&i(N?ar(a)?"发现组件新版本，点「升级到最新版」或刷新页面即可切换":"发现组件新版本，点「升级到最新版」后刷新生效":m.ok?"已核对远端清单":"远端清单暂不可达")}finally{C.disabled=!1,C.textContent="检查更新"}}),v.addEventListener("click",async()=>{v.disabled=!0,C.disabled=!0,v.textContent="升级中…";try{let m=await Ts(a,L);if(m.updated>0&&m.failed===0){if(v.style.display="none",Array.isArray(L)){let N=new Set(m.results.filter(g=>g.ok).map(g=>g.repo));L=L.map(g=>N.has(g.repo)?Object.assign({},g,{status:"upgraded"}):g),M(L)}typeof i=="function"&&i(`已下载并验签 ${m.updated} 个组件，刷新网页即生效`)}else m.updated>0?typeof i=="function"&&i(`已更新 ${m.updated} 个组件，另有 ${m.failed} 个失败，可重试`):typeof i=="function"&&i(m.error||"升级失败（远端不可达或验签未通过），请稍后重试")}finally{v.disabled=!1,C.disabled=!1,v.textContent="升级到最新版"}});let Z=(m,N,g)=>{let w=!!m,_=e("div","dmk-ar-toggle");_.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;";let h=e("button","dmk-ar-switch");h.type="button",h.setAttribute("role","switch"),h.setAttribute("aria-label",N);let A=e("span","dmk-ar-knob"),et=()=>{h.setAttribute("aria-checked",w?"true":"false"),h.style.cssText="width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;"+(w?"background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));":"background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));"),A.style.cssText="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;"+(w?"left:20px;background:#fff;":"left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));")};h.appendChild(A),et();let ht=()=>{w=!w,et(),g(w)};h.addEventListener("click",ft=>{ft&&typeof ft.stopPropagation=="function"&&ft.stopPropagation(),ht()});let Bt=e("span",null,N);return Bt.style.cssText="user-select:none;line-height:1.3;",Bt.addEventListener("click",ht),_.appendChild(h),_.appendChild(Bt),_},P=e("div","dmk-ar-row");P.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let V=Z(ar(a),"自动更新脚本（关闭即锁定当前版本）",m=>{Da(a,m),L&&M(L),typeof i=="function"&&i(m?"已开启自动更新脚本：下次刷新将自动拉取最新版":"已锁定当前脚本版本：仅手动点「升级到最新版」才会更新")}),U=e("button","dmk-ar-btn dmk-ar-rollback","退回卡内版本");U.type="button",U.style.cssText=f,U.title="关闭自动更新并清除已升级脚本缓存（保留已缓存图片），刷新后恢复卡内锁定版本",U.addEventListener("click",async()=>{U.disabled=!0,await _s(a),L=null,Object.keys($).forEach(m=>{delete $[m]}),M(null),v.style.display="none",U.disabled=!1,typeof i=="function"&&i("已清除脚本缓存并锁定版本（图片缓存保留），刷新页面即退回卡内版本")}),P.appendChild(V),P.appendChild(U),l.appendChild(P);let E=e("div","dmk-ar-row");E.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let k=Z(ln(a),"图片离线缓存（IndexedDB）",m=>{ks(a,m),typeof i=="function"&&i(m?"已开启图片离线缓存":"已关闭图片离线缓存")}),z=e("button","dmk-ar-btn","清空离线缓存");z.type="button",z.style.cssText=f,z.addEventListener("click",async()=>{z.disabled=!0,await zs(a),z.disabled=!1,typeof i=="function"&&i("已清空离线脚本、图片缓存与镜像测速记忆")}),E.appendChild(k),E.appendChild(z),l.appendChild(E);let q=e("div","dmk-ar-row");q.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let F=e("span","dmk-ar-note","增量同步自 st-assets，不消耗主图床额度");F.style.cssText="font-size:11px;opacity:.78;line-height:1.4;flex:1 1 180px;min-width:0;";let O=e("button","dmk-ar-btn","一键离线缓存");O.type="button",O.style.cssText=f;let R=null;return O.addEventListener("click",async()=>{if(R){R.abort(),O.textContent="正在停止…";return}let m=typeof AbortController=="function"?new AbortController:null;R=m,O.textContent="停止缓存",F.textContent="正在读取素材清单…";try{let N=await qs(a,{signal:m?m.signal:void 0,onProgress:({done:g,total:w,skipped:_,downloaded:h,failed:A})=>{F.textContent=`缓存中 ${g}/${w}（跳过 ${_}，下载 ${h}${A?`，失败 ${A}`:""}）…`}});if(N.error)F.textContent=N.error,typeof i=="function"&&i(N.error);else if(N.aborted)F.textContent=`已暂停（已下载 ${N.downloaded}，跳过 ${N.skipped}）`,typeof i=="function"&&i("已停止离线缓存，下次点会跳过已完成项");else{let g=N.failed?`缓存完成 ${N.downloaded+N.skipped}/${N.total}（失败 ${N.failed}，可重试续传）`:`已离线缓存 ${N.total}/${N.total}（下载 ${N.downloaded}，跳过 ${N.skipped}）`;F.textContent=g,typeof i=="function"&&i(g)}}finally{R=null,O.textContent="一键离线缓存"}}),q.appendChild(F),q.appendChild(O),l.appendChild(q),l}var Ma,gs,ja,Ba,bs,xs,La,Ta,cn,hi,vs,or,gi,sr,we,Te,xi=xe(()=>{sn();Ma="/user/files/manfan/",gs="dmk:localPack",ja="dmk:imgCache",Ba="dmk:autoUpdate",bs="dmk-asset-cache-v1",xs=1,La=200,Ta=45*1024*1024,cn="azoth8010/st-assets",hi="cards/manfan/files/",vs="cards/manfan/manifest.json",or=["https://testingcf.jsdelivr.net/gh/","https://gcore.jsdelivr.net/gh/","https://cdn.jsdelivr.net/gh/","https://fastly.jsdelivr.net/gh/"],gi=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],sr=[{repo:"azoth8010/st-frontend",label:"前端外壳"},{repo:"azoth8010/jinshouzhi",label:"金手指"},{repo:"azoth8010/st-setup",label:"建档向导"}],we=new Map,Te=null});function ki(t){let{root:e,元素:i,清空:n}=t,a=null;function l(){a&&a.parentNode&&a.parentNode.removeChild(a),a=null}function r(p,f){l(),ve("card_open");let s=f&&typeof f.url=="string"&&f.url?f.url:"",v=s||jn(p),C=s?"":zn(p);a=i("div","dmk-lightbox"),a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label",p),a.addEventListener("click",function(U){U.target===a&&l()});let y=i("div","dmk-lb-card"),$=i("div","dmk-lb-hd"),L=i("div");L.appendChild(i("b",null,p));let M=[];f&&f.best&&M.push(f.best+"★"),f&&f.times&&M.push("做过 "+f.times+" 次"),f&&f.firstDate&&M.push(f.firstDate),M.length&&L.appendChild(i("small",null,M.join(" · ")));let Z=i("button","dmk-lb-x");Z.setAttribute("aria-label","关闭大图");let P=i("span");P.style.display="inline-flex",P.innerHTML=js,P.firstChild&&Z.appendChild(P.firstChild),Z.addEventListener("click",l),$.appendChild(L),$.appendChild(Z);let V=i("div","dmk-lb-img");if(v||C){let U=i("img");U.alt=p,U.decoding="async",_e(U,v||C,{额外备用:C?[C]:[],回调失败:function(){n(V),V.appendChild(i("div","dmk-lb-err","原图加载失败"))}}),V.appendChild(U)}else V.appendChild(i("div","dmk-lb-err","暂无对应菜图"));y.appendChild($),y.appendChild(V),a.appendChild(y),e.appendChild(a)}return{开灯箱:r,关灯箱:l,已开:function(){return!!a}}}function yi(t){let{win:e,容器:i,状态:n,请求渲染:a,切页:l,元素:r,清空:p,开灯箱:f}=t;function s(E,k,z){let q=r("div","dmk-rh"),F=r("h3",z?"is-"+z:"",E);return q.appendChild(F),k!=null&&k!==""&&q.appendChild(r("small",null,k)),q}function v(E,k,z){let q=r("div","dmk-row");return E!=null&&q.appendChild(r("span","k",E)),q.appendChild(r("span",z||"v",k===""||k===null||k===void 0?"—":k)),q}function C(E,k,z){let q=r("div","dmk-mtabs");return E.forEach(function(F){let O=r("button","dmk-mtab",F);O.setAttribute("aria-selected",String(k===F)),O.addEventListener("click",function(){z(F)}),q.appendChild(O)}),q}function y(E){let k=["体魄","敏捷","学识","洞察","意志","魅力"],z=k.map(function(g){let w=Number(E&&E[g]);return isFinite(w)?w:0}),q=120,F=78;function O(g,w){let _=(-90+g*60)*Math.PI/180,h=F*Math.max(0,Math.min(100,w))/100;return[q+Math.cos(_)*h,q+Math.sin(_)*h]}let R='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(g){let w=k.map(function(_,h){let A=O(h,g);return A[0].toFixed(1)+","+A[1].toFixed(1)}).join(" ");R+='<polygon points="'+w+'" fill="none" stroke="var('+(g===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),k.forEach(function(g,w){let _=O(w,100);R+='<line x1="'+q+'" y1="'+q+'" x2="'+_[0].toFixed(1)+'" y2="'+_[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let m=z.map(function(g,w){let _=O(w,g);return _[0].toFixed(1)+","+_[1].toFixed(1)}).join(" ");R+='<polygon points="'+m+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',z.forEach(function(g,w){let _=O(w,g);R+='<rect x="'+(_[0]-3.5).toFixed(1)+'" y="'+(_[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+_[0].toFixed(1)+" "+_[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),k.forEach(function(g,w){let _=(-90+w*60)*Math.PI/180,h=q+Math.cos(_)*(F+20),A=q+Math.sin(_)*(F+20),et=Math.abs(Math.cos(_))<.2?"middle":Math.cos(_)>0?"start":"end";R+='<text x="'+h.toFixed(1)+'" y="'+(A+4).toFixed(1)+'" text-anchor="'+et+'" font-size="13" font-weight="700" fill="var(--ink)">'+g+"</text>"}),R+="</svg>";let N=r("div","dmk-radar");return N.innerHTML=R,N}function $(E,k,z,q,F){let O=r("div","dmk-vt "+(q||"")),R=r("span","lb",E);F&&R.appendChild(r("em","w","低"));let m=r("span","tr"),N=r("i");N.style.width=(z>0?Math.max(0,Math.min(100,k/z*100)):0)+"%",m.appendChild(N);let g=r("span","n",Math.max(0,Math.round(k))+"/"+Math.max(0,Math.round(z)));return O.appendChild(R),O.appendChild(m),O.appendChild(g),O}function L(E){let k=mi(E);if(!k)return r("div","dmk-avatar",String(E).slice(0,1));let z=r("div","dmk-avatar"),q=r("img");return q.alt=E,q.loading="lazy",q.decoding="async",_e(q,k,{回调失败:function(){z.textContent=String(E).slice(0,1)},win:e}),z.appendChild(q),z}function M(E){let k=E.玩家,z=k.生命;i.appendChild(C(["状态","装备·技能","里程碑"],n.手机玩家页,function(X){n.手机玩家页=X,i.scrollTop=0,a()}));let q=r("div","dmk-pl"),F=r("div","dmk-zone dmk-pl-id"+(n.手机玩家页!=="状态"?" dmk-hide-m":""));F.appendChild(s("档案",Yn(E.世界.时刻))),F.appendChild(v("种族",k.身份.种族+(k.身份.年龄?" · "+k.身份.年龄+" 岁":""))),F.appendChild(v("战斗",k.身份.战斗职业)),F.appendChild(v("生活",k.身份.生活职业)),k.身份.副业&&F.appendChild(v("副业",k.身份.副业)),F.appendChild(v("金钱",k.金钱+" G","val")),k.欲念&&F.appendChild(v("欲念",k.欲念)),F.appendChild(v("位置",ea(E.世界)+(E.世界.天气?" · "+E.世界.天气:"")));let O=r("div","dmk-vt-list"),R=z.最大HP>0&&z.当前HP/z.最大HP<.3;O.appendChild($("HP",z.当前HP,z.最大HP,R?"low":"hp",R)),z.最大MP>0&&O.appendChild($("MP",z.当前MP,z.最大MP,"mp",!1)),O.appendChild($("饱食",E.饱食度,100,E.饱食度<30?"low":"ok",E.饱食度<30)),O.appendChild($("士气",E.士气,100,E.士气<30?"low":"ok",E.士气<30)),F.appendChild(O);let m=r("div","dmk-zone dmk-pl-ail"+(n.手机玩家页!=="状态"?" dmk-hide-m":"")),N=k.状态.异常||{},g=Object.keys(N);k.状态.体虚&&g.unshift("体虚"),m.appendChild(s("状态异常",Object.keys(N).length+" / 8"+(k.状态.体虚?" · 含体虚":"")));let w=r("div","dmk-chips");g.length?g.forEach(function(X){let J=N[X]||{},It=r("span","dmk-chip");It.setAttribute("data-lv",X==="体虚"?"0":String(J.级||1)),It.appendChild(r("b",null,X+(X!=="体虚"&&J.级>1?"·"+J.级+"级":""))),J.部位&&It.appendChild(r("span","cp",J.部位)),J.剩余&&It.appendChild(r("span","cr",J.剩余)),w.appendChild(It)}):w.appendChild(r("span","dmk-empty","没有异常")),m.appendChild(w);let _=r("section","dmk-slip dmk-pl-stats"+(n.手机玩家页!=="状态"?" dmk-hide-m":"")),h=Object.keys(k.属性),A=0,et="",ht=-1;h.forEach(function(X){let J=Number(k.属性[X])||0;A+=J,J>ht&&(ht=J,et=X)}),_.appendChild(s("六维星盘","合计 "+A,"red")),_.appendChild(y(k.属性));let Bt=r("div","dmk-grid");if(h.forEach(function(X){let J=r("div","dmk-cell");J.appendChild(r("span","n",X)),J.appendChild(r("b","q",k.属性[X])),Bt.appendChild(J)}),_.appendChild(Bt),et){let X=r("div","dmk-stat-meta");X.appendChild(r("span",null,"当前擅长")),X.appendChild(r("b",null,et+" "+ht)),_.appendChild(X)}let ft=r("div","dmk-pl-right"),kt=r("div","dmk-zone"+(n.手机玩家页!=="装备·技能"?" dmk-hide-m":""));kt.appendChild(s("装备","","teal")),["武器","防具","饰品"].forEach(function(X){let J=k.装备[X],It=J&&k.背包[J],d=r("div","dmk-row");d.appendChild(r("span","k",X)),d.appendChild(r("span","v",J||"空")),It&&It.品质&&d.appendChild(r("span","dmk-tag",It.品质)),kt.appendChild(d)});let xt=r("div","dmk-zone"+(n.手机玩家页!=="装备·技能"?" dmk-hide-m":""));xt.appendChild(s("技能",k.技能.length+" 项")),k.技能.length?k.技能.forEach(function(X){let J=r("div","dmk-row");J.appendChild(r("span","v",X.name||"—")),X.source&&J.appendChild(r("span","k",X.source)),J.appendChild(r("span","val","+"+(X.value||0))),xt.appendChild(J)}):xt.appendChild(r("div","dmk-empty","还没有技能"));let qt=E.世界.里程碑||{},tt=ur.filter(function(X){return qt[X[0]]===!0}).length,dt=r("div","dmk-zone"+(n.手机玩家页!=="里程碑"?" dmk-hide-m":""));dt.appendChild(s("里程碑",tt+" / "+ur.length,"red")),ur.forEach(function(X){let J=qt[X[0]]===!0,It=r("div","dmk-mile");J&&It.setAttribute("data-done","1"),It.appendChild(r("span","code",X[0])),It.appendChild(r("span","tx",X[1])),J&&It.appendChild(r("span","dmk-seal","达成")),dt.appendChild(It)}),ft.appendChild(kt),ft.appendChild(xt),ft.appendChild(dt),q.appendChild(F),q.appendChild(m),q.appendChild(_),q.appendChild(ft),i.appendChild(q)}function Z(E){let k=E.玩家.背包,z=Object.keys(k),q=r("div","dmk-bag-grid"),F=z.filter(function(g){return k[g]&&k[g].type==="食材"}),O=z.filter(function(g){return!(k[g]&&k[g].type==="食材")}),R=r("section","dmk-zone");if(R.appendChild(s("行囊物品",O.length+" 件")),!O.length)R.appendChild(r("div","dmk-empty","没有其他物品"));else{let g=r("div","dmk-bag-list");O.forEach(function(w){let _=k[w]||{},h=r("div","dmk-item");_.type&&h.setAttribute("data-type",_.type);let A=r("span","nm",w);_.品质&&A.appendChild(r("span","dmk-tag",_.品质)),h.appendChild(A),_.type&&h.appendChild(r("span","tp",_.type)),h.appendChild(r("span","qt","×"+(_.qty||0))),g.appendChild(h)}),R.appendChild(g)}let m=r("section","dmk-slip");if(m.appendChild(s("食材存量",F.length+" 种","teal")),!F.length)m.appendChild(r("div","dmk-empty","背包里没有食材"));else{let g=r("div","dmk-bag-list");F.forEach(function(w){let _=k[w]||{},h=r("div","dmk-item");h.setAttribute("data-type","食材"),h.appendChild(r("span","nm",w)),h.appendChild(r("span","qt","×"+(_.qty||0))),g.appendChild(h)}),m.appendChild(g)}let N=r("div","dmk-bag-gold");if(N.appendChild(r("span","k","金钱")),N.appendChild(r("span","val",E.玩家.金钱+" G")),m.appendChild(N),F.length){let g=r("button","dmk-btn dmk-bag-act","去料理台 →");g.addEventListener("click",function(){l("料理")}),m.appendChild(g)}q.appendChild(R),q.appendChild(m),i.appendChild(q)}function P(E){let k=n.地图视图!=="世界";i.appendChild(C(["地图","编年","传闻·委托"],n.手机世界页,function(x){n.手机世界页=x,i.scrollTop=0,a()}));let z=r("div","dmk-wd-top"+(n.手机世界页!=="地图"?" dmk-hide-m":"")),q=r("div","dmk-map-shell"),F=r("div","dmk-rh");F.appendChild(r("h3","",k?"迷宫剖面":"世界地图"));let O=r("div","dmk-maptools"),R=r("span","dmk-zoom"),m=r("button","dmk-zoom-btn","−");m.title="缩小地图",m.setAttribute("aria-label","缩小地图");let N=r("span","dmk-zoom-lvl",n.地图缩放+"%"),g=r("button","dmk-zoom-btn","+");g.title="放大地图",g.setAttribute("aria-label","放大地图");let w=r("button","dmk-zoom-btn","1:1");w.title="重置地图缩放",w.setAttribute("aria-label","重置地图缩放"),R.appendChild(m),R.appendChild(N),R.appendChild(g),R.appendChild(w),O.appendChild(R);let _=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(x){let T=r("button","dmk-sub",x[1]);T.setAttribute("aria-selected",String(n.地图视图===x[0])),T.addEventListener("click",function(){n.地图视图=x[0],n.地图缩放=100,n.选中地点=null,a()}),_.appendChild(T)}),O.appendChild(_),F.appendChild(O),q.appendChild(F);let h=k?Le.迷宫:Le.世界,A=r("div","dmk-mapwrap"+(k?" is-maze":"")),et=r("div","dmk-map-inner");et.style.width=n.地图缩放+"%";let ht=r("img");ht.alt=k?"迷宫剖面":"世界地图",ht.loading="eager",ht.decoding="async",ht.draggable=!1;let Bt=(h.备用||[]).concat(k?[ir.迷宫]:[ir.世界]);_e(ht,h.路径,{额外备用:Bt,回调失败:function(){ht.parentNode&&ht.parentNode.removeChild(ht),et.appendChild(r("div","dmk-diag","底图加载失败。请检查网络，或在设置中尝试「一键离线缓存」。"))},win:e}),et.appendChild(ht);function ft(x){let T=Math.max(100,Math.min(400,Math.round(x))),G=A.scrollWidth||1,bt=A.scrollHeight||1,b=A.clientWidth?(A.scrollLeft+A.clientWidth/2)/G:.5,ut=A.clientHeight?(A.scrollTop+A.clientHeight/2)/bt:.5;n.地图缩放=T,et.style.width=T+"%",N.textContent=T+"%",m.disabled=T<=100,g.disabled=T>=400,w.disabled=T===100;let nt=function(){if(T===100){A.scrollLeft=0,A.scrollTop=0;return}A.scrollLeft=Math.max(0,b*(A.scrollWidth||0)-A.clientWidth/2),A.scrollTop=Math.max(0,ut*(A.scrollHeight||0)-A.clientHeight/2)};typeof e.requestAnimationFrame=="function"?e.requestAnimationFrame(nt):setTimeout(nt,0)}m.disabled=n.地图缩放<=100,g.disabled=n.地图缩放>=400,w.disabled=n.地图缩放===100,m.addEventListener("click",function(x){x.stopPropagation(),ft(n.地图缩放-25)}),g.addEventListener("click",function(x){x.stopPropagation(),ft(n.地图缩放+25)}),w.addEventListener("click",function(x){x.stopPropagation(),ft(100)}),A.addEventListener("wheel",function(x){x.ctrlKey||x.deltaY>0&&n.地图缩放<=100||(x.preventDefault(),x.stopPropagation(),ft(n.地图缩放+(x.deltaY<0?25:-25)))},{passive:!1});let kt=0;A.addEventListener("touchstart",function(x){x.touches&&x.touches.length===2&&(kt=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY))},{passive:!1}),A.addEventListener("touchmove",function(x){if(x.touches&&x.touches.length===2&&kt>0){let T=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY),G=(T-kt)/kt*100;Math.abs(G)>4&&(x.preventDefault(),ft(n.地图缩放+G),kt=T)}},{passive:!1}),A.addEventListener("touchend",function(){kt=0});function xt(){if(n.选中地点)return n.选中地点;if(k){let T=Le.迷宫.层带.filter(function(G){return G.深度===E.世界.深度})[0]||Le.迷宫.层带[0];return{名:T.名,说明:"对应深度："+String(T.深度),魔物:T.魔物||""}}let x=Le.世界.节点.filter(function(T){return T.id===E.世界.位置.大区域})[0]||Le.世界.节点[0];return{名:x.id,说明:x.注||"",魔物:""}}let qt=r("aside","dmk-slip dmk-detail");function tt(x){p(qt),qt.appendChild(s(x.名,"当前："+(k?wn[E.世界.深度]||"地面":E.世界.位置.大区域||"未定"),"red")),qt.appendChild(r("p",null,x.说明||"")),x.魔物&&qt.appendChild(r("div","mob","关键魔物："+x.魔物));let T=r("button","dmk-btn","前往此处 →");T.setAttribute("aria-label","把前往"+x.名+"填进输入框"),Xe(T,function(){Oi("前往:"+x.名,800)&&(ve("travel"),tn(la(x.名),{提示:"已把「前往"+x.名+"」填进输入框，检查后按发送"}))}),qt.appendChild(T)}k?Le.迷宫.层带.forEach(function(x){let T=r("button","dmk-band"+(x.深度===E.世界.深度?" dmk-here":""));T.style.top=x.y0+"%",T.style.height=x.y1-x.y0+"%",T.setAttribute("aria-label",x.名),T.appendChild(r("span",null,x.名)),Xe(T,function(){n.选中地点={名:x.名,说明:"对应深度："+String(x.深度),魔物:x.魔物||""},tt(n.选中地点)}),et.appendChild(T)}):Le.世界.节点.forEach(function(x){let T=r("button","dmk-node"+(x.id===E.世界.位置.大区域?" dmk-here":""));T.style.left=x.x+"%",T.style.top=x.y+"%",T.title=x.id,T.setAttribute("aria-label",x.id),Xe(T,function(){n.选中地点={名:x.id,说明:x.注||"",魔物:""},tt(n.选中地点)}),et.appendChild(T)}),tt(xt()),A.appendChild(et),q.appendChild(A),z.appendChild(q),z.appendChild(qt),i.appendChild(z);let dt=r("div","dmk-wd-info"+(n.手机世界页==="地图"?" dmk-hide-m":"")),X=E.世界,J=r("section","dmk-zone"+(n.手机世界页!=="编年"?" dmk-hide-m":""));J.appendChild(s("世界编年","成长度 "+X.成长度+" / 5","teal")),J.appendChild(v("迷宫之主",X.迷宫之主)),J.appendChild(v("君主",X.君主)),J.appendChild(v("营地",X.营地));let It=Object.keys(X.节点).filter(function(x){return X.节点[x]&&X.节点[x].状态!=="未触及"});It.length?It.forEach(function(x){let T=X.节点[x],G=T.状态===!0?"已发生":T.状态===!1?"未发生":T.状态==="changed"?"走法不同":"未触及";J.appendChild(v(x,G+(T.路径?" · "+T.路径:"")))}):J.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(X.账本||{}).forEach(function(x){let T=X.账本[x]||{};J.appendChild(v(x,(T.连锁||"")+(T.涉及节点&&T.涉及节点.length?" ["+T.涉及节点.join(" ")+"]":"")))});let S=r("section","dmk-zone"+(n.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),K=(X.传闻||[]).filter(Boolean);S.appendChild(s("传闻",K.length+" / 4")),K.length?K.forEach(function(x){S.appendChild(r("div","dmk-quote",x))}):S.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let H=r("section","dmk-zone"+(n.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),ct=Object.keys(E.委托||{});H.appendChild(s("委托",ct.length+" 项","red")),ct.length?ct.forEach(function(x){let T=E.委托[x]||{},G=r("div","dmk-quest"),bt=r("div","t");bt.appendChild(r("span",null,x)),T.状态&&bt.appendChild(r("span",T.状态==="进行中"?"dmk-seal":"dmk-tag",T.状态));let b=[T.委托人,T.目标,T.报酬,T.期限].filter(Boolean);G.appendChild(bt),b.length&&G.appendChild(r("div","s",b.join(" · "))),H.appendChild(G)}):H.appendChild(r("div","dmk-empty","没有在进行的委托。")),dt.appendChild(J),dt.appendChild(S),dt.appendChild(H),i.appendChild(dt)}function V(E){let k=E.在场||{},z=Object.keys(k);if(z.length){let O=r("section","dmk-rel-sec");O.appendChild(s("此刻在场",z.length+" 人","red"));let R=r("div","dmk-rel-grid"+(z.length===1?" is-solo":""));z.forEach(function(m){let N=k[m]||{},g=(E.人物||{})[m],w=r("div","dmk-who is-here");w.appendChild(L(m));let _=r("div","info"),h=r("div","nm");if(h.appendChild(r("span",null,m)),g){let A=Number(g.好感||0);h.appendChild(r("span","aff"+(A<0?" neg":""),(A>=0?"+":"")+A+(g.同行?" · 同行":"")))}_.appendChild(h),N.此刻状态&&_.appendChild(r("div","rel",N.此刻状态)),N.心声&&_.appendChild(r("div","rel","「"+N.心声+"」")),w.appendChild(_),R.appendChild(w)}),O.appendChild(R),i.appendChild(O)}let q=Object.keys(E.人物||{}),F=r("section","dmk-rel-sec");if(F.appendChild(s("已结识",q.length+" 人","teal")),!q.length)F.appendChild(r("div","dmk-empty","还没认识谁"));else{let O=r("div","dmk-rel-grid"+(q.length===1?" is-solo":""));q.sort(function(R,m){let N=k[R]?1:0,g=k[m]?1:0;return N!==g?g-N:(E.人物[m].好感||0)-(E.人物[R].好感||0)}).forEach(function(R){let m=E.人物[R]||{},N=Number(m.好感||0),g=r("div","dmk-who");g.appendChild(L(R));let w=r("div","info"),_=r("div","nm"),h=r("span",null,R);k[R]&&h.appendChild(r("span","dmk-here-tag","在场")),_.appendChild(h),_.appendChild(r("span","aff"+(N<0?" neg":""),(N>=0?"+":"")+N+(m.同行?" · 同行":""))),w.appendChild(_),m.身份&&w.appendChild(r("div","rel",m.身份)),m.关系&&w.appendChild(r("div","rel",m.关系)),m.欲念&&w.appendChild(r("div","rel","欲念："+m.欲念)),g.appendChild(w),O.appendChild(g)}),F.appendChild(O)}i.appendChild(F)}function U(E){i.appendChild(C(["灶台","图鉴"],n.手机料理页,function(h){n.手机料理页=h,i.scrollTop=0,a()}));let k=Object.keys(E.玩家.背包).filter(function(h){let A=E.玩家.背包[h];return A&&A.type==="食材"&&Number(A.qty)>0}),z=r("div","dmk-ck-top"+(n.手机料理页!=="灶台"?" dmk-hide-m":"")),q=r("section","dmk-slip");if(q.appendChild(s("灶台","","red")),!k.length)q.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),z.appendChild(q);else{let h=function(dt,X,J){let It=r("div","dmk-field");It.appendChild(r("label",null,dt));let d=r("select");return d.setAttribute("aria-label",dt),X.forEach(function(S){let K=r("option",null,S);K.value=S,d.appendChild(K)}),d.value=X.includes(J)?J:X[0]||"",It.appendChild(d),q.appendChild(It),d},kt=function(){let dt=Object.create(null);return A.value&&(dt[A.value]=1),et.value&&et.value!=="无"&&(dt[et.value]=(dt[et.value]||0)+1),dt},xt=function(){n.灶台主材=A.value,n.灶台辅材=et.value,n.灶台做法=ht.value;let dt=oa({主材:A.value,辅材:et.value==="无"?[]:[et.value],做法:ht.value,消耗:kt()});return Bt.textContent=dt||"选好主材与做法后显示线索行。",ft.disabled=!dt,dt},A=h("主材",k,n.灶台主材||k[0]),et=h("辅材",["无"].concat(k),n.灶台辅材||"无"),ht=h("做法",Re,n.灶台做法||Re[0]),Bt=r("div","dmk-cook-preview"),ft=r("button","dmk-btn","填进输入框 →");ft.setAttribute("aria-label","把这次做菜写进玩家输入框"),[A,et,ht].forEach(function(dt){dt.addEventListener("change",xt)}),xt(),Xe(ft,function(){let dt=xt();!dt||!Oi("做菜:"+dt,800)||(ve(dt.indexOf("｜原作｜")>=0?"cook_canon":"cook_orig"),tn(dt,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"}))}),q.appendChild(Bt),q.appendChild(ft),q.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),z.appendChild(q);let qt=sa(k,Re),tt=r("section","dmk-zone");tt.appendChild(s("原作菜推荐","点选即填 · "+qt.length+" 道（也可自由搭配原创菜）")),qt.length?qt.forEach(function(dt){let X=r("button","dmk-can"),J=r("div");J.appendChild(r("b",null,dt.菜名)),J.appendChild(r("span",null,dt.主材+" · "+dt.做法)),X.appendChild(J),X.appendChild(r("em",null,"选用 →")),X.addEventListener("click",function(){ve("recipe_pick"),n.灶台主材=dt.主材,n.灶台做法=dt.做法,a()}),tt.appendChild(X)}):tt.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),z.appendChild(tt)}i.appendChild(z);let F=r("section","dmk-zone"+(n.手机料理页!=="图鉴"?" dmk-hide-m":""));F.style.marginTop="18px";let O=ra(),R=E.料理.图鉴.原作||{},m=O.filter(function(h){return!!R[h]}).length;F.appendChild(s("原作菜单图鉴",m+" / "+O.length,"teal"));let N=r("div","dmk-dish-grid");O.forEach(function(h,A){let et=R[h],ht=r(et?"button":"div","dmk-dish"+(et?" done":""));if(et){ht.type="button",ht.setAttribute("aria-label","查看"+h+"大图");let ft=zn(h),kt=jn(h);if(ft||kt){let xt=r("span","dmk-dish-pic"),qt=r("img");qt.alt=h,qt.loading="lazy",qt.decoding="async",_e(qt,ft||kt,{额外备用:ft&&kt&&ft!==kt?[kt]:[],回调失败:function(){xt.classList.add("is-err")},win:e}),xt.appendChild(qt),ht.appendChild(xt)}ht.addEventListener("click",function(){f(h,et)})}let Bt=r("span","dmk-dish-meta");Bt.appendChild(r("span","no",String(A+1).padStart(2,"0"))),Bt.appendChild(r("span","nm",h)),et?Bt.appendChild(r("span","st",(et.best||1)+"★")):Bt.appendChild(r("span","lk","未解锁")),ht.appendChild(Bt),N.appendChild(ht)}),F.appendChild(N);let g=E.料理.图鉴.原创||{},w=Object.keys(g),_=r("div","dmk-zone");_.style.marginTop="20px",_.appendChild(s("原创菜",w.length+" 道")),w.length?w.forEach(function(h){let A=g[h]||{},et=A.配方||{},ht=[];if(A.best&&ht.push(A.best+"★"),et.主材){let Bt=Array.isArray(et.辅材)&&et.辅材.length?"（辅："+et.辅材.join("、")+"）":"";ht.push(et.主材+(et.做法?" · "+et.做法:"")+Bt)}ht.push("做过 "+(A.times||0)+" 次"),A.firstDate&&ht.push("首作 "+A.firstDate),_.appendChild(v(h,ht.join(" · ")))}):_.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),F.appendChild(_),i.appendChild(F)}return{渲染页:function(E,k){E==="玩家"?M(k):E==="背包"?Z(k):E==="世界"?P(k):E==="关系"?V(k):U(k)},页玩家:M,页背包:Z,页世界:P,页关系:V,页料理:U,标头:s,行:v}}var Dn,ur,js,vi,wi=xe(()=>{Cn();en();sn();xi();_n();Dn=["玩家","背包","世界","关系","料理"],ur=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],js='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',vi=`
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
`});var Va,Ha=xe(()=>{Va=`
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
`});var ue,fr,mr,Pa,Ce,Ci,Ga,Ua,Xa,Ka,hr=xe(()=>{sn();ue="dmk-immersion",fr="dmk-immersion-hide-orbs",mr="dmk-immersion-fonts",Pa={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Ce=Me+"file/manfan/",Ci={岛:Ce+"bg-island.webp",B1:Ce+"bg-b1.webp",B2:Ce+"bg-b2.webp",B3:Ce+"bg-b3.webp",B4:Ce+"bg-b4.webp",B5:Ce+"bg-b5.webp",B6:Ce+"bg-b6.webp",黄金之乡:Ce+"bg-golden.webp",B7:Ce+"bg-b7.webp",B8:Ce+"bg-b8.webp"},Ga={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},Ua={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},Xa=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,Ka=`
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
`});function yr(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Wa(t){try{if(t.getElementById(mr))return;let e=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],i="@fontsource/crimson-pro@5.2.5/700.css",n=0,a=t.createElement("link");a.id=mr,a.rel="stylesheet",a.href=e[0]+i,a.addEventListener("error",function(){n+=1,n<e.length?a.href=e[n]+i:a.parentNode&&a.parentNode.removeChild(a)}),(t.head||t.documentElement).appendChild(a)}catch{}}function wr(t){try{let e=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!e)return;let i=e.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let n=i.characters&&i.characters[i.characterId];return"c:"+String(n&&n.avatar||i.characterId)}return""}catch{return}}function pn(t){let e=String(t||"").trim();return e&&(/^https?:\/\//i.test(e)||/^\/(?!\/)/.test(e)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(e))?e:""}function Bs(t){let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return(e>>>0).toString(36)}function gr(t,e){try{return t&&t.querySelectorAll?t.querySelectorAll(e).length:0}catch{return 0}}function qi(t,e){let i=t&&t.getAttribute&&t.getAttribute("mesid")||"",n=t&&t.getAttribute&&t.getAttribute("is_user")||"",a=String(t&&t.textContent||""),l=gr(t,"figure[data-id]"),r=gr(t,".mz-qw, .custom-mz-qw"),p=gr(t,".mz-d, .custom-mz-d"),f=i+"|"+n+"|"+(e||"")+"|"+l+","+r+","+p+"|"+a;return a.length+":"+Bs(f)}function Ja(t){try{return pn(t.localStorage.getItem(br))}catch{return""}}function Cr(t,e){let i=pn(e);try{i?t.localStorage.setItem(br,i):t.localStorage.removeItem(br)}catch{}return i}function to(t){try{let e=t.localStorage.getItem(Ya)||"";return dn.includes(e)?e:"剧情"}catch{return"剧情"}}function eo(t,e){try{t.localStorage.setItem(Ya,e)}catch{}}function no(t){try{let e=Number(t.localStorage.getItem(Za));return Ai.includes(e)?e:xr}catch{return xr}}function io(t,e){let i=Ai.includes(Number(e))?Number(e):xr;try{t.localStorage.setItem(Za,String(i))}catch{}return i}function ro(t){let e=t&&t.位置||{},i=[e.大区域,e.小区域,e.小地点].filter(Boolean);return i.length?i:["位置未定"]}function Er(t){if(!t)return{key:"",url:"",tone:"dark"};let e=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:e,url:Ci[e]||"",tone:Pa[e]||"dark"}}function Mi(t,e){let i=(t?Object.keys(t).join(""):"")+""+(e?Object.keys(e).join(""):"");if(Ei.length&&i===Qa)return Ei;let n=new Set;return Object.keys(fi||{}).forEach(a=>{a&&n.add(a)}),t&&Object.keys(t).forEach(a=>{a&&n.add(a)}),e&&Object.keys(e).forEach(a=>{a&&n.add(a)}),Qa=i,Ei=Array.from(n).sort((a,l)=>l.length-a.length),Ei}function Ds(t,e,i){let n="",a=1/0,l=0;for(let r=0;r<e.length;r++){let p=e[r],f=t.indexOf(p);f<0||f>i||(f<a||f===a&&p.length>l)&&(a=f,l=p.length,n=p)}return n}function Sr(t,e,i,n){let a=String(t||"").trim();if(!a)return null;let l=a.match(Ns);if(l&&Is(l[1],e,i))return{speaker:l[1],content:l[2],mixed:!1};let r=n||Mi(e,i);if(!r.length)return null;let p=/[「『“"]/,f=/[」』”"]/,s=a.match(p);if(!s)return null;let v=s.index;if(v>0){let P=a.slice(0,v).replace(/\s+$/,"");if(/[：:]$/.test(P)&&f.test(a.slice(v+1)))for(let V=0;V<r.length;V++){let U=r[V];if(P.startsWith(U))return{speaker:U,content:a,mixed:!0}}return null}let C=a.slice(1),y=C.match(f);if(!y)return null;let $=C.slice(y.index+1);if(!$.trim())return null;let L=$.search(p),M=(L>=0?$.slice(0,L):$).trim();if(!M)return null;let Z=Ds(M,r,18);return Z?{speaker:Z,content:a,mixed:!0}:null}function In(t){let e=String(t||"").trim();return e?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(e)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(e)&&e.length<80||/^<div\s+class=["']mz-sb["']/i.test(e)||/^function\s+扫\s*\(\)/.test(e)):!1}function ze(t,e){return!t||!t.classList?!1:t.classList.contains(e)||t.classList.contains("custom-"+e)}function oo(t,e){if(e==="STYLE"||e==="SCRIPT"||e==="PRE"||e==="IFRAME"||e==="TEXTAREA"||e==="NOSCRIPT")return!0;for(let i=0;i<vr.length;i++)if(ze(t,vr[i]))return!0;if(e==="CODE"){let i=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(i))return!0}return!!In(t.textContent)}function Is(t,e,i){let n=String(t||"").trim();return n?!!(fi[n]||e&&e[n]||i&&i[n]):!1}function Ar(t,e,i,n){let a=t.createElement(e);return i&&(a.className=i),n!=null&&(a.textContent=String(n)),a}function Xt(t,e){let i=Ar(t,"span");return i.style.display="inline-flex",i.innerHTML=Ua[e]||"",i.firstChild||i}function te(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function so(t){if(t.getElementById(fr))return;let e=t.createElement("style");e.id=fr,e.textContent=Xa,(t.head||t.documentElement||t.body).appendChild(e)}function Ke(){let t=yr();try{t.localStorage.setItem(kr,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var kr,Si,br,Ya,Za,Ai,xr,dn,Ns,vr,ao,Qa,Ei,lo=xe(()=>{Cn();sn();wi();hr();kr="dmk:mode",Si="dmk:theme",br="dmk:playerAvatar",Ya="dmk:immersion:page",Za="dmk:immersion:pageSize",Ai=[5,10,20,50],xr=10,dn=["剧情"].concat(Dn);Ns=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,vr=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],ao=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat(vr.flatMap(t=>["."+t,".custom-"+t])).join(", "),Qa="",Ei=[]});var uo={};Fo(uo,{default:()=>Rs,场景背景映射:()=>Ci,挂载沉浸:()=>po});function po(){let t=yr(),e=t.document,i=t.__DMK_IMMERSION__;if(i){if(e.getElementById(ue))return i;i.销毁()}so(e),Wa(e);let n=(o,c,u)=>Ar(e,o,c,u),a=new Map,l=new WeakMap,r=n("div");r.id=ue,r.setAttribute("data-more","0");let p=n("style");p.textContent=Va+`
`+vi+`
`+Ka,r.appendChild(p);let f=no(t),s={显示:!1,页:to(t),主题:(function(){try{return t.localStorage.getItem(Si)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:f,显示楼数:f,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:Re[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:Ja(t),骰子:an(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},v=!1,C=!1,y="",$=!1,L=!1,M=0,Z=0,P=[],V=null,U=null,E=0,k=0,z=!1,q=null,F=0,O=0,R=0,m=0,N=0,g=!1,w=null,_=0,h=0,A=[],et=new Set,ht=0,Bt=0,ft=null,kt=null,xt=null,qt=n("div","im-backdrop"),tt=n("img");tt.alt="",tt.loading="lazy",tt.decoding="async",tt.style.display="none",tt.addEventListener("error",function(){tt.style.display="none"});let dt=n("div","im-backdrop-svg");dt.appendChild(Xt(e,"全局星盘")),qt.appendChild(tt),qt.appendChild(dt),r.appendChild(qt);let X=n("nav","im-spine");X.setAttribute("aria-label","沉浸模式主导航");let J=n("div","im-crest");J.setAttribute("aria-label","迷宫饭"),J.appendChild(Xt(e,"徽章")),J.appendChild(n("span",null,"迷宫饭")),J.appendChild(n("small",null,"手账 · B-LOG")),X.appendChild(J);let It=n("div","im-nav"),d={};dn.forEach(function(o,c){let u=n("button","im-nav-btn",o);u.type="button",u.setAttribute("data-side",c%2===1?"l":"r"),u.addEventListener("click",function(){De(o)}),d[o]=u,It.appendChild(u)});let S=n("button","im-nav-btn is-music");S.type="button",S.setAttribute("aria-label","迷宫音频设置"),S.appendChild(Xt(e,"音乐")),S.appendChild(n("span",null,"音乐")),S.addEventListener("click",function(){jr()}),It.appendChild(S),X.appendChild(It);let K=n("div","im-spine-foot"),H=n("button","im-util-btn is-var");H.type="button",H.setAttribute("aria-label","打开变量管理器"),H.appendChild(Xt(e,"变量")),H.appendChild(n("span",null,"改变量")),H.addEventListener("click",_r);let ct=n("button","im-theme-head");ct.type="button",ct.addEventListener("click",function(){T(s.主题==="light"?"dark":"light",!0)});let x=n("button","im-util-btn is-set");x.type="button",x.setAttribute("aria-label","沉浸模式设置"),x.appendChild(Xt(e,"齿轮")),x.appendChild(n("span",null,"设置")),x.addEventListener("click",Br),K.appendChild(H),K.appendChild(x),X.appendChild(K),r.appendChild(X);function T(o,c){if(s.主题=o==="light"?"light":"dark",r.setAttribute("data-theme",s.主题),te(ct),ct.appendChild(Xt(e,s.主题==="light"?"夜":"日")),ct.title=s.主题==="light"?"切换到夜间主题":"切换到日间主题",ct.setAttribute("aria-label",ct.title),kt&&xt&&(te(kt),kt.appendChild(Xt(e,s.主题==="light"?"夜":"日")),xt.textContent=s.主题==="light"?"切到夜间":"切到日间",kt.appendChild(xt)),V&&typeof V.设定主题=="function")try{V.设定主题(s.主题)}catch{}if(c){try{t.localStorage.setItem(Si,s.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}T(s.主题,!1);let G=n("main","im-stage"),bt=n("header","im-head"),b=n("div","im-loc-group"),ut=n("div","im-loc-stack"),nt=n("div","im-loc-eyebrow",""),yt=n("div","im-loc-text","位置未定"),Rt=n("div","im-clock","时间未定");ut.appendChild(nt),ut.appendChild(yt),b.appendChild(ut),b.appendChild(Rt);let _t=n("div","im-head-right"),Ut=n("div","im-mode-sw");Ut.setAttribute("role","group"),Ut.setAttribute("aria-label","界面模式切换");let le=n("button",null,"原生");le.type="button",le.setAttribute("aria-pressed","false"),le.addEventListener("click",Ke);let ee=n("button",null,"沉浸");ee.type="button",ee.setAttribute("aria-pressed","true"),ee.addEventListener("click",function(){De("剧情")}),Ut.appendChild(le),Ut.appendChild(ee);let Kt=n("button","im-m-exit","退出");Kt.type="button",Kt.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),Kt.addEventListener("click",Ke);let ie=n("button","im-bg-view is-hide");ie.type="button",ie.title="查看当前场景背景图",ie.setAttribute("aria-label","查看当前场景背景图"),ie.appendChild(Xt(e,"放大")),ie.addEventListener("click",function(){let o=Zt().世界||{},c=Er(o);if(!c.url){Ft("当前层暂无场景全图。");return}let u=wn[o.深度]||(o.深度&&o.深度!=="无"?"第"+o.深度+"层":"地面"),B=o.位置&&(o.位置.小地点||o.位置.小区域)||"";je.开灯箱(u+(B?" · "+B:""),{url:c.url})}),_t.appendChild(ie),_t.appendChild(ct),_t.appendChild(Ut),_t.appendChild(Kt),bt.appendChild(b),bt.appendChild(_t),G.appendChild(bt);let fe=n("div","im-m-vitals");G.appendChild(fe);let Et=n("div","im-stream-wrap"),I=n("div","im-stream");I.setAttribute("role","log"),I.setAttribute("aria-live","polite"),I.addEventListener("scroll",function(){if(L||!xn())return;if(V&&U&&U.parentNode===I){s.已滚动离开底部=!1,s.上次剧情顶=0,s.上次剧情底距=0,ot.classList.remove("is-on");return}let o=Math.max(0,(I.scrollHeight||0)-(I.scrollTop||0)-(I.clientHeight||0));s.上次剧情顶=I.scrollTop||0,s.上次剧情底距=o,s.已滚动离开底部=o>120,ot.classList.toggle("is-on",s.已滚动离开底部)},{passive:!0});let ot=n("button","im-jump-bottom","回到最新 ↓");ot.type="button",ot.addEventListener("click",function(){Ye(!0)}),Et.appendChild(I),Et.appendChild(ot),G.appendChild(Et);let Q=n("div","im-page-host dmk-pages-scope is-hide");G.appendChild(Q);let it=n("div","im-composer"),gt=n("div","im-comp-tools"),St=n("button","im-regen-btn");St.type="button",St.title="重新生成上一条回复",St.setAttribute("aria-label","重写上一条回复"),St.appendChild(Xt(e,"重写")),St.appendChild(n("span",null,"重写")),St.addEventListener("click",Eo),gt.appendChild(St);let at=n("textarea","im-input");at.rows=1,at.placeholder="输入你的行动…",at.setAttribute("aria-label","输入你的行动");function Lt(){try{at.style.height="auto";let o=at.scrollHeight||0;o>0&&(at.style.height=Math.min(84,Math.max(34,o))+"px")}catch{}}at.addEventListener("input",Lt),at.addEventListener("keydown",function(o){o.key==="Enter"&&!o.shiftKey&&!o.isComposing&&(o.preventDefault(),Nr())});let vt=n("button","im-send","发送");vt.type="button",vt.addEventListener("click",Nr);function Nt(o,c){let u=String(at.value||"").replace(/\s+$/,"");at.value=u?u+`
`+o:o,Lt();try{at.focus()}catch{}try{at.setSelectionRange(at.value.length,at.value.length)}catch{}Ft(c||"已填进输入框")}let Tt=n("button","im-comp-ico");Tt.type="button",Tt.title="扎营休整",Tt.setAttribute("aria-label","填入扎营行动"),Tt.appendChild(Xt(e,"扎营")),Tt.addEventListener("click",function(){tr(Nt)});let Ht=n("button","im-comp-ico");Ht.type="button",Ht.title="随手掷一颗 D100",Ht.setAttribute("aria-label","随手掷一颗 D100"),Ht.appendChild(Xt(e,"投掷")),Ht.addEventListener("click",function(){er(e,t,{主题:s.主题,填入:Nt})});let de=n("div","im-comp-right");de.appendChild(Tt),de.appendChild(Ht),de.appendChild(vt),it.appendChild(gt),it.appendChild(at),it.appendChild(de),G.appendChild(it),r.appendChild(G),ui(t,e);let Wt=n("aside","im-rail");Wt.setAttribute("aria-label","实时状态栏"),r.appendChild(Wt);let Ve=n("div","im-more-scrim");Ve.addEventListener("click",function(){Ee(!1)}),r.appendChild(Ve);let me=n("div","im-more-sheet");me.setAttribute("role","menu"),me.setAttribute("aria-label","更多操作"),kt=n("button"),kt.type="button",kt.appendChild(Xt(e,s.主题==="light"?"夜":"日")),xt=n("span",null,s.主题==="light"?"切到夜间":"切到日间"),kt.appendChild(xt),kt.addEventListener("click",function(){T(s.主题==="light"?"dark":"light",!0),Ee(!1)});let mn=n("button");mn.type="button",mn.appendChild(Xt(e,"音乐"));let Lr=n("span",null,"音乐与音效");mn.appendChild(Lr),mn.addEventListener("click",function(){Ee(!1),jr()});let hn=n("button");hn.type="button",hn.appendChild(Xt(e,"变量")),hn.appendChild(n("span",null,"改变量")),hn.addEventListener("click",function(){Ee(!1),_r()});let gn=n("button");gn.type="button",gn.appendChild(Xt(e,"齿轮")),gn.appendChild(n("span",null,"设置")),gn.addEventListener("click",function(){Ee(!1),Br()}),me.appendChild(kt),me.appendChild(mn),me.appendChild(hn),me.appendChild(gn),r.appendChild(me);let On=n("nav","im-bnav");On.setAttribute("aria-label","底部导航");let $n={};dn.forEach(function(o){let c=n("button",null,o);c.type="button",c.addEventListener("click",function(){Ee(!1),De(o)}),$n[o]=c,On.appendChild(c)});let Qe=n("button","is-more","更多");Qe.type="button",Qe.setAttribute("aria-expanded","false"),Qe.setAttribute("aria-haspopup","menu"),Qe.addEventListener("click",function(){Ee(r.getAttribute("data-more")!=="1")}),On.appendChild(Qe),r.appendChild(On),e.body.appendChild(r);let je=ki({root:r,元素:n,清空:te}),wo=yi({win:t,容器:Q,状态:s,请求渲染:function(){Bi(Zt())},切页:De,元素:n,清空:te,开灯箱:je.开灯箱});function Ee(o){r.setAttribute("data-more",o?"1":"0"),Qe.setAttribute("aria-expanded",o?"true":"false")}function bn(o){Ee(!1)}function xn(){return!(C||v||!s.显示||s.页!=="剧情"||r.getAttribute("data-hidden")==="1"||Et.classList.contains("is-hide")||typeof I.clientHeight=="number"&&I.clientHeight<=0)}function Se(){if(L=!0,M&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(M)}catch{}M=0}typeof t.requestAnimationFrame=="function"?M=t.requestAnimationFrame(function(){M=0,L=!1}):L=!1}function Li(){if(!xn())return;if(V&&U&&U.parentNode===I){s.已滚动离开底部=!1,s.上次剧情顶=0,s.上次剧情底距=0;return}let o=I.scrollHeight||0,c=I.clientHeight||0,u=I.scrollTop||0,B=Math.max(0,o-u-c);s.上次剧情顶=u,s.上次剧情底距=B,s.已滚动离开底部=B>120}function vn(){if(Z&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(Z)}catch{}Z=0}}function Ye(o){if(!o&&V&&U&&U.parentNode===I){s.已滚动离开底部=!1,s.上次剧情顶=0,s.上次剧情底距=0,ot.classList.remove("is-on");return}!o&&s.已滚动离开底部||(vn(),Se(),I.scrollTop=I.scrollHeight||0,s.已滚动离开底部=!1,s.上次剧情底距=0,s.上次剧情顶=I.scrollTop||0,ot.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(Z=t.requestAnimationFrame(function(){Z=0,!(C||s.已滚动离开底部||!xn())&&(Se(),I.scrollTop=I.scrollHeight||0,s.上次剧情顶=I.scrollTop||0,s.上次剧情底距=0)})))}function Tr(o,c){if(V&&U&&U.parentNode===I){s.已滚动离开底部=!1,ot.classList.remove("is-on");return}if(!(o!==void 0?!!o:!!s.已滚动离开底部)){Ye(!0);return}vn();let B=function(){if(C||!xn())return;let j=Math.max(0,(I.scrollHeight||0)-(I.clientHeight||0)),D=c??(s.上次剧情顶!==null?s.上次剧情顶:j),rt=Math.min(j,Math.max(0,D));Se(),I.scrollTop=rt,s.上次剧情顶=rt,s.上次剧情底距=Math.max(0,(I.scrollHeight||0)-rt-(I.clientHeight||0)),s.已滚动离开底部=s.上次剧情底距>120,ot.classList.toggle("is-on",s.已滚动离开底部)};B(),typeof t.requestAnimationFrame=="function"&&(Z=t.requestAnimationFrame(function(){Z=0,B()}))}function Co(){if(!$)try{y=e.body.style.overflow||"",e.body.style.overflow="hidden",$=!0}catch{}}function Ti(){if($){try{e.body.style.overflow=y}catch{}$=!1}}function _r(){bn(!1);let o=e.getElementById("mz-jsz-host"),c=o&&o.querySelector?o.querySelector(".mz-jsz-ball"):null;if(!c){Ft("未检测到金手指模块。");return}try{let u=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});c.dispatchEvent(u)}catch{Ft("打开变量管理器失败。")}}let pe=null,kn=null;function Be(){kn&&(kn.销毁(),kn=null),pe&&pe.parentNode&&pe.parentNode.removeChild(pe),pe=null}function zr(){let o=!!oi(t).enabled;S.classList.toggle("is-on",o),S.setAttribute("aria-pressed",String(o)),S.setAttribute("aria-label",o?"迷宫音频（已开启）":"迷宫音频（已关闭）"),Lr.textContent=o?"音乐与音效（开）":"音乐与音效"}function jr(){if(bn(!1),pe){Be();return}Ae(),pe=n("div","im-set-scrim"),pe.setAttribute("role","dialog"),pe.setAttribute("aria-modal","true"),pe.setAttribute("aria-label","迷宫音频"),pe.addEventListener("click",function(j){j.target===pe&&Be()});let o=n("div","im-set-card"),c=n("div","im-set-hd");c.appendChild(n("b",null,"迷宫音频"));let u=n("button","im-set-x");u.type="button",u.setAttribute("aria-label","关闭音频面板"),u.appendChild(Xt(e,"关")),u.addEventListener("click",Be),c.appendChild(u);let B=n("div","im-set-bd");kn=Tn({doc:e,元素:n,win:t,提示:Ft}),B.appendChild(kn.node),o.appendChild(c),o.appendChild(B),pe.appendChild(o),r.appendChild(pe)}on(t),zr();let Ne=null,yn=null;function Ae(){Ne&&(Ne.销毁(),Ne=null),yn&&(yn.销毁(),yn=null),ft&&ft.parentNode&&ft.parentNode.removeChild(ft),ft=null}function Br(){if(bn(!1),ft){Ae();return}Be(),ft=n("div","im-set-scrim"),ft.setAttribute("role","dialog"),ft.setAttribute("aria-modal","true"),ft.setAttribute("aria-label","沉浸模式设置"),ft.addEventListener("click",function(wt){wt.target===ft&&Ae()});let o=n("div","im-set-card"),c=n("div","im-set-hd");c.appendChild(n("b",null,"沉浸模式设置"));let u=n("button","im-set-x");u.type="button",u.setAttribute("aria-label","关闭设置"),u.appendChild(Xt(e,"关")),u.addEventListener("click",Ae),c.appendChild(u);let B=n("div","im-set-tabs");B.setAttribute("role","tablist"),B.setAttribute("aria-label","设置分组");let j=[{id:"general",label:"常规"},{id:"dice",label:"骰池"},{id:"audio",label:"音频"},{id:"cache",label:"缓存与更新"}],D=Object.create(null),rt=Object.create(null),Y=n("div","im-set-bd");function st(wt){j.forEach(function(At){let Yt=At.id===wt;rt[At.id]&&rt[At.id].setAttribute("aria-selected",String(Yt)),D[At.id]&&D[At.id].classList.toggle("is-active",Yt)})}j.forEach(function(wt){let At=n("button","im-set-tab",wt.label);At.type="button",At.setAttribute("role","tab"),At.setAttribute("data-set-tab",wt.id),At.setAttribute("aria-selected",String(wt.id==="general")),At.addEventListener("click",function(){st(wt.id)}),rt[wt.id]=At,B.appendChild(At);let Yt=n("div","im-set-pane"+(wt.id==="general"?" is-active":""));Yt.setAttribute("role","tabpanel"),Yt.setAttribute("data-set-pane",wt.id),D[wt.id]=Yt,Y.appendChild(Yt)});let mt=n("div","im-set-row");mt.appendChild(n("span","k","界面模式"));let zt=n("button","im-set-btn","切回原生模式");zt.type="button",zt.addEventListener("click",function(){Ae(),Ke()}),mt.appendChild(zt),D.general.appendChild(mt);let Dt=n("div","im-set-row");Dt.appendChild(n("span","k","日夜主题"));let Mt=n("button","im-set-btn",s.主题==="light"?"切到夜间":"切到日间");Mt.type="button",Mt.addEventListener("click",function(){T(s.主题==="light"?"dark":"light",!0),Mt.textContent=s.主题==="light"?"切到夜间":"切到日间"}),Dt.appendChild(Mt),D.general.appendChild(Dt);let ne=n("div","im-set-row");ne.appendChild(n("span","k","显示楼层数"));let jt=n("div","im-set-segs"),$t=[];function Pt(){$t.forEach(function(wt){wt.btn.setAttribute("aria-pressed",String(s.每页楼数===wt.val))})}Ai.forEach(function(wt){let At=n("button","im-set-seg",String(wt));At.type="button",At.setAttribute("aria-label","默认显示 "+wt+" 层消息"),At.addEventListener("click",function(){s.每页楼数===wt&&s.显示楼数===wt||(s.每页楼数=io(t,wt),s.显示楼数=s.每页楼数,Pt(),g=!0,clearTimeout(F),s.显示&&!v&&s.页==="剧情"&&(g=!1,ke(Zt(),!0)),Ft("已切换为默认显示 "+wt+" 层"))}),$t.push({val:wt,btn:At}),jt.appendChild(At)}),Pt(),ne.appendChild(jt),D.general.appendChild(ne);let Qt=n("div","im-set-ava-box");Qt.style.borderBottom="0",Qt.style.paddingBottom="0";let Ie=n("div","im-set-ava-top"),oe=n("div","im-set-ava-prev");function be(wt){te(oe);let At=pn(wt);if(At){let Yt=n("img");Yt.alt="玩家头像",Yt.referrerPolicy="no-referrer",Yt.addEventListener("error",function(){te(oe),oe.textContent="我"}),Yt.src=At,oe.appendChild(Yt)}else oe.textContent="我"}function He(wt){be(s.玩家头像),g=!0,clearTimeout(F),s.显示&&!v&&s.页==="剧情"&&(g=!1,ke(Zt(),!0)),Ft(wt)}be(s.玩家头像);let Pe=n("div");Pe.appendChild(n("div",null,"玩家自定义头像 URL"));let Ot=n("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");Ot.style.color="var(--im-muted)",Pe.appendChild(Ot),Ie.appendChild(oe),Ie.appendChild(Pe),Qt.appendChild(Ie);let Vt=n("input","im-set-url");Vt.type="text",Vt.inputMode="url",Vt.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",Vt.value=s.玩家头像,Vt.setAttribute("aria-label","玩家头像地址"),Qt.appendChild(Vt);let he=n("div","im-set-acts"),se=n("button","im-set-btn","清空");se.type="button",se.addEventListener("click",function(){Vt.value="",s.玩家头像=Cr(t,""),He("已清空玩家头像")});let Jt=n("button","im-set-btn is-pri","保存头像");Jt.type="button",Jt.addEventListener("click",function(){let wt=String(Vt.value||"").trim(),At=pn(wt);if(wt&&!At){Ft("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}s.玩家头像=Cr(t,At),He(s.玩家头像?"已保存玩家头像":"已清除玩家头像")}),he.appendChild(se),he.appendChild(Jt),Qt.appendChild(he),D.general.appendChild(Qt);let qe=n("div","im-set-row");qe.appendChild(n("span","k","暗骰池"));let re=n("button","im-switch");re.type="button",re.setAttribute("aria-label","暗骰池开关"),re.setAttribute("aria-pressed",String(!!s.骰子)),re.addEventListener("click",function(){s.骰子=ni(!s.骰子),re.setAttribute("aria-pressed",String(s.骰子)),Ne&&Ne.刷新()}),qe.appendChild(re),D.dice.appendChild(qe),Ne=pi({doc:e,元素:n,清空:te,读池:ii,掷一轮:An,订阅骰池:ri,骰子已开:an}),Ne.node.style.borderBottom="0",D.dice.appendChild(Ne.node),yn=Tn({doc:e,元素:n,win:t,提示:Ft}),D.audio.appendChild(yn.node),D.cache.appendChild(bi({doc:e,元素:n,提示:Ft,win:t})),o.appendChild(c),o.appendChild(B),o.appendChild(Y),ft.appendChild(o),r.appendChild(ft)}function Eo(){try{let o=e.querySelector("#option_regenerate, #regenerate");if(o&&typeof o.click=="function"){s.已滚动离开底部=!1,s.上次剧情底距=0,s.上次剧情顶=null,o.click(),Ye(!0),Ft("已触发重写");return}let c=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(c&&typeof c.regenerate=="function"){s.已滚动离开底部=!1,s.上次剧情底距=0,s.上次剧情顶=null,c.regenerate(),Ye(!0),Ft("已触发重写");return}Ft("当前环境未检测到酒馆重写入口")}catch{Ft("触发重写失败，请切回原生模式操作。")}}function Nr(){let o=String(at.value||"").trim();if(!o)return;let c=e.querySelector("#send_textarea"),u=e.querySelector("#send_but");if(!c){Ft("未找到酒馆输入框，草稿已保留。");return}let B=String(c.value||"").replace(/\s+$/,"");c.value=B?B+`
`+o:o;try{c.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let j=e.querySelector("#options");if(j&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(j).display!=="none"){let D=e.querySelector("#options_button");D&&typeof D.click=="function"&&D.click()}}catch{}if(u&&typeof u.click=="function"){at.value="",Lt(),s.已滚动离开底部=!1,s.上次剧情底距=0,s.上次剧情顶=null;try{u.click()}catch{at.value=o,Lt(),Ft("触发发送失败，草稿已保留。");return}Ye(!0),Ft("已发送行动")}else at.value="",Lt(),Ft("已填入酒馆输入框，请切回原生模式手动发送。")}function Dr(){dn.forEach(function(o){let c=s.页===o;d[o]&&(c?d[o].setAttribute("aria-current","page"):d[o].removeAttribute("aria-current")),$n[o]&&(c?$n[o].setAttribute("aria-current","page"):$n[o].removeAttribute("aria-current"))})}function De(o){dn.includes(o)||(o="剧情"),s.页==="剧情"&&o!=="剧情"&&Li(),s.页=o,eo(t,o),Dr();let u=o==="剧情";fe.classList.toggle("is-hide",!u),Et.classList.toggle("is-hide",!u),it.classList.toggle("is-hide",!u),Q.classList.toggle("is-hide",u);let B=Zt();Bi(B),u&&Tr()}function So(o){let c=o.世界||{};te(nt),te(yt);let u=ro(c);u.length>1?(u.slice(0,-1).forEach(function(st,mt){mt>0&&nt.appendChild(n("span","sep","/")),nt.appendChild(e.createTextNode(st))}),nt.style.display="",yt.textContent=u[u.length-1]):(nt.style.display="none",yt.textContent=u[0]);let B=u.join(" · ");yt.title=B,nt.title=B,te(Rt);let j=c.时刻||{};if(j.月&&j.日){let Y=String(j.月).padStart(2,"0"),st=String(j.日).padStart(2,"0");Rt.appendChild(n("span","im-cal-big",Y+"/"+st));let mt=n("span","im-cal-sub"),zt=(j.年?j.年+"年":"")+(j.时间?(j.年?" · ":"")+j.时间:"");zt&&mt.appendChild(n("b",null,zt)),c.天气&&mt.appendChild(n("span",null,c.天气)),Rt.appendChild(mt)}else Rt.textContent=Yn(c.时刻)+(c.天气?" · "+c.天气:"");let D=Er(c);qt.setAttribute("data-bg-tone",D.tone),ie.classList.toggle("is-hide",!D.url),D.url?(tt.getAttribute("data-bg-url")!==D.url&&(tt.setAttribute("data-bg-url",D.url),_e(tt,D.url,{win:t})),tt.style.display="block"):(tt.removeAttribute("data-bg-url"),tt.style.display="none");let rt=String(c.深度)+"|"+String(c.位置&&c.位置.小区域||"");s.上次位置键=rt}function Vn(o,c,u,B){let j=n("div","im-vg "+B),D=n("div","im-vg-top");D.appendChild(n("span","im-vg-lb",o));let rt=n("span","im-vg-n"),Y=String(c||"").split("/");rt.appendChild(n("b",null,Y[0])),Y.length>1&&rt.appendChild(n("small",null,"/"+Y[1])),D.appendChild(rt);let st=n("div","im-vg-tr"),mt=n("i");return mt.style.width=Math.max(0,Math.min(100,u))+"%",st.appendChild(mt),j.appendChild(D),j.appendChild(st),j}function Ao(o){te(fe);let c=o.玩家||{生命:{},状态:{异常:{}}},u=c.生命||{},B=u.最大HP>0&&u.当前HP/u.最大HP<.3,j=o.饱食度<30,D=o.士气<30,rt=c.状态&&c.状态.异常||{},Y=Object.keys(rt);c.状态&&c.状态.体虚&&Y.unshift("体虚");let st=n("button","im-mv-nums");st.type="button",st.setAttribute("aria-label","查看玩家状态详情");let mt=(Mt,ne,jt,$t)=>{let Pt=n("span","im-mv-chip "+Mt+($t?" is-low":""));Pt.appendChild(n("i")),Pt.appendChild(e.createTextNode(ne+" "+Math.max(0,Math.round(jt||0)))),st.appendChild(Pt)};mt("hp","HP",u.当前HP,B),u.最大MP>0&&mt("mp","MP",u.当前MP,!1),mt("sat","饱",o.饱食度,j),mt("mor","士",o.士气,D),Y.length&&st.appendChild(n("span","im-mv-ail",Y[0]+(Y.length>1?"+"+(Y.length-1):""))),st.addEventListener("click",function(){De("玩家")}),fe.appendChild(st);let zt=Object.keys(o.在场||{}).length,Dt=n("button","im-mv-party","在场 "+zt+" ›");Dt.type="button",Dt.addEventListener("click",function(){De("关系")}),fe.appendChild(Dt)}function qo(o){Ao(o),te(Wt);let c=o.玩家||{生命:{},状态:{异常:{}},金钱:0},u=c.生命||{},B=o.饱食度<30,j=o.士气<30,D=c.状态&&c.状态.异常||{},rt=Object.keys(D);c.状态&&c.状态.体虚&&rt.unshift("体虚");let Y=n("section"),st=n("div","im-vitals-hd");st.appendChild(n("span",null,"状态 · VITALS")),st.appendChild(n("i")),Y.appendChild(st);let mt=n("div","im-vgrid");mt.appendChild(Vn("HP",Math.max(0,Math.round(u.当前HP||0))+"/"+Math.max(0,Math.round(u.最大HP||0)),u.最大HP>0?u.当前HP/u.最大HP*100:0,"hp")),mt.appendChild(Vn("MP",Math.max(0,Math.round(u.当前MP||0))+"/"+Math.max(0,Math.round(u.最大MP||0)),u.最大MP>0?u.当前MP/u.最大MP*100:0,"mp")),mt.appendChild(Vn(B?"饱食 · 低":"饱食",String(Math.max(0,Math.round(o.饱食度||0))),o.饱食度||0,B?"low":"sat")),mt.appendChild(Vn(j?"士气 · 低":"士气",String(Math.max(0,Math.round(o.士气||0))),o.士气||0,j?"low":"mor")),Y.appendChild(mt);let zt=n("div","im-sub-row"),Dt=n("div","im-ail-wrap");rt.length?rt.forEach(function(wt){let At=D[wt]||{},Yt=wt+(wt!=="体虚"&&At.级?"·"+At.级+"级":"")+(At.部位?" "+At.部位:"")+(At.剩余?" "+At.剩余:""),Ze=n("span","im-pill",Yt);Ze.setAttribute("data-lv",wt==="体虚"?"0":String(At.级||1)),Dt.appendChild(Ze)}):Dt.appendChild(n("span","im-quiet","无异常")),zt.appendChild(Dt),zt.appendChild(n("span","im-gold-camp",(c.金钱||0)+" G · "+(o.世界&&o.世界.营地||"未设营地"))),Y.appendChild(zt),Wt.appendChild(Y);let Mt=n("div","im-tilt-sep");Mt.appendChild(Xt(e,"斜线分隔1")),Wt.appendChild(Mt);let ne=o.在场||{},jt=Object.keys(ne),$t=n("section","im-party-sec"),Pt=n("div","im-party-hd");Pt.appendChild(n("b",null,"此刻在场 · "+jt.length+" 人"));let Qt=n("button","im-party-link","查看全部 → 关系");Qt.type="button",Qt.addEventListener("click",function(){bn(!1),De("关系")}),Pt.appendChild(Qt),$t.appendChild(Pt);let Ie=n("div","im-party-list");jt.length?jt.forEach(function(wt){let At=ne[wt]||{},Yt=n("div","im-p-row"),Ze=n("div","im-p-top");Ze.appendChild(n("span","im-p-name",wt)),At.此刻状态&&Ze.appendChild(n("span","im-p-state",At.此刻状态)),Yt.appendChild(Ze),At.心声&&Yt.appendChild(n("div","im-p-thought","「"+At.心声+"」")),Ie.appendChild(Yt)}):Ie.appendChild(n("div","im-quiet","当前独自一人")),$t.appendChild(Ie),Wt.appendChild($t);let oe=n("div","im-tilt-sep");oe.appendChild(Xt(e,"斜线分隔2")),Wt.appendChild(oe);let be=n("section","im-acc-sec"),He=o.委托||{},Pe=Object.keys(He),Ot=n("button","im-acc-btn is-gold");Ot.type="button",Ot.setAttribute("aria-expanded",String(s.委托展开)),Ot.appendChild(n("span",null,"委托"));let Vt=n("span","arr");Vt.appendChild(Xt(e,"下角")),Ot.appendChild(Vt);let he=n("div","im-acc-body"+(s.委托展开?"":" is-hide"));Pe.length?Pe.forEach(function(wt){let At=He[wt]||{},Yt=[wt,At.报酬,At.状态].filter(Boolean).join(" · ");he.appendChild(n("div","im-acc-line",Yt))}):he.appendChild(n("div","im-quiet","暂无进行中的委托")),Ot.addEventListener("click",function(){s.委托展开=!s.委托展开,Ot.setAttribute("aria-expanded",String(s.委托展开)),he.classList.toggle("is-hide",!s.委托展开)}),be.appendChild(Ot),be.appendChild(he);let se=(o.世界&&o.世界.传闻||[]).filter(Boolean),Jt=n("button","im-acc-btn is-cyan");Jt.type="button",Jt.setAttribute("aria-expanded",String(s.传闻展开)),Jt.appendChild(n("span",null,"传闻"));let qe=n("span","arr");qe.appendChild(Xt(e,"下角")),Jt.appendChild(qe);let re=n("div","im-acc-body"+(s.传闻展开?"":" is-hide"));se.length?se.forEach(function(wt){re.appendChild(n("div","im-acc-line is-muted",wt))}):re.appendChild(n("div","im-quiet","今日暂无新传闻")),Jt.addEventListener("click",function(){s.传闻展开=!s.传闻展开,Jt.setAttribute("aria-expanded",String(s.传闻展开)),re.classList.toggle("is-hide",!s.传闻展开)}),be.appendChild(Jt),be.appendChild(re),Wt.appendChild(be),o.GM锐评&&Wt.appendChild(n("div","im-gm-note","GM："+o.GM锐评))}function Mo(o){if(a.has(o))return a.get(o);let c=mi(o)||"";return a.set(o,c),c}function _i(o,c,u){let B=n("div",c),j=u!==void 0?pn(u):Mo(o);if(!j)return B.textContent=String(o||"？").slice(0,1),B;let D=n("img");return D.alt=String(o||""),D.loading=u!==void 0?"eager":"lazy",D.decoding="async",u!==void 0?(D.referrerPolicy="no-referrer",D.addEventListener("error",function(){te(B),B.textContent=String(o||"？").slice(0,1)}),D.src=j):_e(D,j,{回调失败:function(){te(B),B.textContent=String(o||"？").slice(0,1)},win:t}),B.appendChild(D),B}function Lo(o){let c=String(o||"").trim(),u=n("button","im-codex");u.type="button",u.setAttribute("aria-label","查看"+c+"大图"),u.appendChild(n("span","im-codex-tab","图鉴"));let B=n("div","im-codex-pic"),j=jn(c),D=zn(c);if(j||D){let Y=n("img");Y.alt=c,Y.loading="lazy",Y.decoding="async",_e(Y,j||D,{额外备用:D&&j&&D!==j?[D]:[],回调失败:function(){te(B),B.appendChild(n("div","im-codex-fallback","CG · "+c))},win:t}),B.appendChild(Y)}else B.appendChild(n("div","im-codex-fallback","CG · "+c));u.appendChild(B);let rt=n("div","im-codex-foot");return rt.appendChild(n("span","im-codex-name","图鉴 · "+c)),rt.appendChild(n("span","im-codex-cue","点击放大")),u.appendChild(rt),u.addEventListener("click",function(){je.开灯箱(c,null)}),u}function To(o){let c=mt=>{for(let zt of mt){let Dt=o.querySelector&&o.querySelector(zt);if(Dt&&Dt.textContent)return Dt.textContent.trim()}return""},u=o.getAttribute("data-r")||c([".mz-r",".custom-mz-r"])||"判定",B=c([".mz-n",".custom-mz-n"]),j=c([".mz-v",".custom-mz-v"]),D=c(["em"]),rt=c([".mz-sk",".custom-mz-sk"]),Y=[];B&&Y.push(B),j&&Y.push(j+(D?"/"+D:"")),rt&&Y.push(rt),Y.push(u);let st=n("span","im-check",Y.join("｜"));return st.setAttribute("data-r",u),st}function _o(o,c,u){let B=n("div","im-dlg is-npc");B.appendChild(_i(o,"im-ava"));let j=n("div","im-dlg-body");j.appendChild(n("div","im-spk-tag",o));let D=n("div","im-bubble-npc"),rt=n("p");return u?String(c||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(st){st&&(/^[「『“"][\s\S]*[」』”"]$/.test(st)?rt.appendChild(e.createTextNode(st)):rt.appendChild(n("span","im-dlg-act",st)))}):rt.textContent=String(c||""),D.appendChild(rt),j.appendChild(D),B.appendChild(j),B}function zo(o){let c=n("div","im-dlg is-user"),u=n("div","im-bubble-user");return u.appendChild(n("p",null,o)),c.appendChild(u),c.appendChild(_i("我","im-ava",s.玩家头像)),c}function jo(o){let c=o.querySelector&&o.querySelector(".mz-qsin, .custom-mz-qsin"),u=o.querySelector&&o.querySelector(".mz-qwho, .custom-mz-qwho"),B=o.querySelector&&o.querySelector(".mz-t, .custom-mz-t"),j=c&&c.textContent?c.textContent.trim():"",D=u&&u.textContent?u.textContent.trim():"",rt=B&&B.textContent?B.textContent.trim():String(o.textContent||"").trim(),Y=Ga[j]||{色:"#d96a2b",字:j.slice(0,1)||"念"},st=n("div","im-closeup-wrap"),mt=n("article","im-closeup");mt.style.setProperty("--cu-color",Y.色),mt.appendChild(n("span","im-cu-wm",Y.字)),mt.appendChild(_i(D||"？","im-cu-ava"));let zt=n("div","im-cu-content"),Dt=n("div","im-cu-meta");return j&&Dt.appendChild(n("span","im-cu-sin",j)),D&&Dt.appendChild(n("span","im-cu-who",D)),zt.appendChild(Dt),zt.appendChild(n("p","im-cu-line",rt)),mt.appendChild(zt),st.appendChild(mt),st}function Ir(o,c,u,B){let j=String(o||"").split(/\n+/),D=B||Mi(u.人物,u.在场),rt=[];function Y(){let st=rt.map(Dt=>Dt.trim()).filter(Boolean).join(`
`);if(rt=[],!st)return;let mt=n("div","im-narr-wrap"),zt=n("div","im-narr");st.split(`
`).forEach(function(Dt){zt.appendChild(n("p",null,Dt))}),mt.appendChild(zt),c.push(mt)}j.forEach(function(st){let mt=st.trim();if(!mt||In(mt))return;let zt=Sr(mt,u.人物,u.在场,D);zt?(Y(),c.push(_o(zt.speaker,zt.content,zt.mixed))):rt.push(mt)}),Y()}function zi(o,c){let u=o.getAttribute&&o.getAttribute("is_user")==="true",B=n("article","im-floor"+(u?" is-user":"")),j=o.querySelector&&o.querySelector(".mes_text")||o;if(!u&&Hn(o))return B;if(u)return B.appendChild(zo(String(j.textContent||"").trim()||"（空消息）")),B;let D=Mi(c.人物,c.在场),rt=[],Y=!1,st=null;function mt(){st&&st.childNodes&&st.childNodes.length&&rt.push(st),st=null}function zt(){return st||(st=n("div","im-narr-wrap")),st}function Dt(Mt){if(!Mt)return;if(Mt.nodeType===3){let $t=String(Mt.textContent||"");if(!$t.trim())return;if(In($t)){Y=!0;return}$t.split(/\n+/).some(Qt=>!!Sr(Qt,c.人物,c.在场,D))?(mt(),Ir($t,rt,c,D)):zt().appendChild(n("p","im-narr",$t.trim()));return}if(Mt.nodeType!==1)return;let ne=String(Mt.tagName||"").toUpperCase();if(oo(Mt,ne)){Y=!0;return}if(ze(Mt,"mz-d")){zt().appendChild(To(Mt));return}let jt=ne==="FIGURE"&&Mt.getAttribute&&Mt.getAttribute("data-id")?Mt:ze(Mt,"mz-cgw")&&Mt.querySelector?Mt.querySelector("figure[data-id]"):null;if(jt&&jt.getAttribute("data-id")){mt(),rt.push(Lo(jt.getAttribute("data-id")));return}if(ze(Mt,"mz-qw")){mt(),rt.push(jo(Mt));return}if(ne==="P"||ne==="DIV"||ne==="SECTION"||ne==="BLOCKQUOTE"){if(!Mt.querySelector||!Mt.querySelector(ao)){let Pt=String(Mt.textContent||"").trim();if(!Pt)return;if(In(Pt)){Y=!0;return}mt(),Ir(Pt,rt,c,D);return}Array.prototype.forEach.call(Mt.childNodes||[],Dt),mt();return}ne!=="BR"&&Array.prototype.forEach.call(Mt.childNodes||[],Dt)}if(Array.prototype.forEach.call(j.childNodes||[],Dt),mt(),rt.length)rt.forEach(function(Mt){B.appendChild(Mt)});else{if(Y||Hn(o))return B;let Mt=n("div","im-narr-wrap");Mt.appendChild(n("p","im-narr",String(j.textContent||"").trim()||"（空消息）")),B.appendChild(Mt)}return B}function Rr(){let o=e.querySelector("#chat");return!o||!o.querySelectorAll?[]:Array.prototype.slice.call(o.querySelectorAll(".mes"))}function Fr(o){if(!o)return"";try{let c=o.querySelector&&o.querySelector(".mes_text")||o,u=[],B=j=>{if(!j)return;if(j.nodeType===3){let rt=String(j.nodeValue!==void 0?j.nodeValue:j.textContent||"");rt&&rt.trim()&&u.push(rt.trim());return}if(j.nodeType!==1)return;let D=String(j.tagName||"").toUpperCase();D==="SCRIPT"||D==="STYLE"||D==="PRE"||D==="CODE"||D==="IFRAME"||D==="TEXTAREA"||D==="NOSCRIPT"||j.classList&&(j.classList.contains("TH-render")||j.classList.contains("custom-TH-render")||j.classList.contains("mf-precheck")||j.classList.contains("mz-sb")||j.classList.contains("custom-mz-sb")||j.classList.contains("mz-var")||j.classList.contains("custom-mz-var"))||Array.prototype.forEach.call(j.childNodes||[],B)};return B(c),u.join(" ").replace(/显示前端代码块[\s\S]*/g,"").replace(/\s+/g," ").trim()}catch{return""}}function Hn(o){if(!o)return!1;try{if(o.querySelector&&(o.querySelector("#mf-setup")||o.querySelector(".mf-precheck")))return!0;let c=o.getAttribute?o.getAttribute("mesid"):null,u=o.getAttribute?o.getAttribute("is_user")==="true":!1,B=String(o.textContent||"");if(B.includes("【开局向导】")||B.includes("正在载入建档向导")||B.includes("若此处只看到文字或代码块"))return!0;if((c==="0"||c===0)&&!u){if(B.includes("冒险者登记"))return!0;let D=Fr(o).length>=80;if(!D&&o.querySelector&&o.querySelector("iframe, .TH-render, .custom-TH-render")||!ji()&&!D)return!0}}catch{}return!1}function Or(){if(clearTimeout(E),E=0,k=0,V&&typeof V.销毁=="function")try{V.销毁()}catch{}V=null,U&&U.parentNode&&U.parentNode.removeChild(U),U=null}function Bo(){if(V&&U){if(typeof V.设定主题=="function")try{V.设定主题(s.主题)}catch{}return U}let o=t.__DMK_SETUP_LOADER__;if(!o||typeof o.挂载!="function")return null;let c=n("div","im-wizard-wrap"),u=n("div","im-wizard-bar");u.appendChild(n("b",null,"冒险者登记 · 沉浸建档"));let B=n("button","im-empty-act is-ghost","回原生 #0");B.type="button",B.style.padding="4px 10px",B.style.fontSize="11.5px",B.addEventListener("click",Ke),u.appendChild(B),c.appendChild(u);let j=n("div","im-wizard-host");j.addEventListener("setup:done",function(){z=!0,Ft("建档已完成，正在开启第一段剧情…"),Pn(!0),Di(!0)}),c.appendChild(j);try{let D=o.挂载(j,{影子根:!0,内嵌:!0,主题:s.主题,文档:e});return D?(V=D,U=c,k=0,clearTimeout(E),E=0,s.已滚动离开底部=!1,ot.classList.remove("is-on"),c):null}catch(D){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",D&&D.message),null}}function ji(){try{let o=typeof getVariables=="function"?getVariables:t.getVariables;return typeof o!="function"?!1:!!(o({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function $r(o,c){let u=ji(),B=c.length===1&&Hn(c[0]),j=!u&&c.length===1&&Fr(c[0]).length<80;if(!u&&(B||j||c.length===0||!o||!o.就绪)||z){let Y=Bo();if(Y)return Y;let st=n("div","im-empty-story");if((B||c.some(Hn))&&k<15&&!C){st.appendChild(n("b",null,"冒险者登记 · 正在载入")),st.appendChild(n("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),E||(E=setTimeout(function(){E=0,k+=1,!C&&s.显示&&!v&&ke(Zt(),!0)},400));let Dt=n("button","im-empty-act is-ghost","直接回原生建档 →");return Dt.type="button",Dt.addEventListener("click",Ke),st.appendChild(Dt),st}st.appendChild(n("b",null,"冒险者登记 · 尚未建档")),st.appendChild(n("p",null,B?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let zt=n("button","im-empty-act","切回原生完成建档 →");return zt.type="button",zt.addEventListener("click",Ke),st.appendChild(zt),st}let rt=n("div","im-empty-story");return rt.appendChild(n("b",null,"建档已完成")),rt.appendChild(n("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),rt}function Vr(o){let c=I.firstChild,u=c&&(c.className==="im-load-more"||c.classList&&c.classList.contains("im-load-more"))?c:I.querySelector?I.querySelector(".im-load-more"):null;if(o<=0){u&&u.parentNode&&u.parentNode.removeChild(u);return}let B="载入更早楼层（剩余 "+o+" 楼）";if(u){u.textContent=B;return}let j=n("button","im-load-more",B);j.type="button",j.addEventListener("click",function(){let D=I.scrollHeight||0,rt=I.scrollTop||0;s.显示楼数+=s.每页楼数,ke(Zt(),!0,!1,!0);let Y=Math.max(0,rt+((I.scrollHeight||0)-D));Se(),I.scrollTop=Y,s.上次剧情顶=Y,s.上次剧情底距=Math.max(0,(I.scrollHeight||0)-Y-(I.clientHeight||0)),s.已滚动离开底部=s.上次剧情底距>120,ot.classList.toggle("is-on",s.已滚动离开底部)}),I.firstChild&&typeof I.insertBefore=="function"?I.insertBefore(j,I.firstChild):I.appendChild(j)}function ke(o,c,u,B){let j=Rr();if(!j.length){P=[];let jt=$r(o,j);if(jt&&jt===U&&jt.parentNode===I)return;Se(),te(I),I.appendChild(jt);return}let D=j.length,rt=Math.max(0,D-s.显示楼数),Y=j.slice(rt),st=rt;if(!c&&P.length>0&&!V){let jt=Y.length?P.indexOf(Y[0]):-1,$t=jt>=0?P.length-jt:0,Pt=jt>=0&&$t>0&&$t<=Y.length;if(Pt){for(let Qt=0;Qt<$t;Qt++)if(P[jt+Qt]!==Y[Qt]){Pt=!1;break}}if(Pt&&Array.prototype.slice.call(I.children).filter(oe=>!ze(oe,"im-load-more")&&!ze(oe,"im-empty-story")&&!ze(oe,"im-wizard-wrap")).length>0){let oe=!1,be=0;if(jt>0){Se();for(let Ot=0;Ot<jt;Ot++){let Vt=l.get(P[Ot]);Vt&&Vt.node&&Vt.node.parentNode===I&&(be+=Vt.node.offsetHeight||0,I.removeChild(Vt.node))}}Vr(st);let He=u&&$t===Y.length&&$t>0?$t-1:0;for(let Ot=He;Ot<$t;Ot++){let Vt=Y[Ot],he=qi(Vt,s.玩家头像),se=l.get(Vt);if(se&&se.fp===he)continue;let Jt=zi(Vt,o),qe=!Jt||!Jt.children||Jt.children.length===0,re=se&&se.node;if(l.set(Vt,{fp:he,node:Jt,空:qe}),qe){re&&re.parentNode===I&&I.removeChild(re);continue}if(re&&re.parentNode===I)I.replaceChild(Jt,re),Ot===Y.length-1&&(oe=!0);else{ke(o,!0);return}}for(let Ot=$t;Ot<Y.length;Ot++){let Vt=Y[Ot],he=qi(Vt,s.玩家头像),se=zi(Vt,o),Jt=!se||!se.children||se.children.length===0;l.set(Vt,{fp:he,node:se,空:Jt}),Jt||(I.appendChild(se),oe=!0)}if(P=Y.slice(),!Array.prototype.slice.call(I.children).some(Ot=>ze(Ot,"im-floor"))){ke(o,!0);return}if(s.已滚动离开底部){if(be>0){let Ot=Math.max(0,(I.scrollTop||0)-be);Se(),I.scrollTop=Ot,s.上次剧情顶=Ot}}else oe&&Ye(!1);return}}let mt=s.已滚动离开底部,zt=I.scrollTop||0,Dt=xn()&&(zt>0||!s.已滚动离开底部)?zt:s.上次剧情顶,Mt=0,ne=[];if(Y.forEach(function(jt){let $t=qi(jt,s.玩家头像),Pt=zi(jt,o),Qt=!Pt||!Pt.children||Pt.children.length===0;l.set(jt,{fp:$t,node:Pt,空:Qt}),Qt||(ne.push(Pt),Mt+=1)}),Mt===0){P=[];let jt=$r(o,j);if(jt&&jt===U&&jt.parentNode===I)return;Se(),te(I),I.appendChild(jt);return}z=!1,Or(),Se(),te(I),Vr(st),ne.forEach(function(jt){I.appendChild(jt)}),P=Y.slice(),B||Tr(mt,Dt)}function Bi(o){if(s.页==="剧情"){let u=g||!I.children.length;g=!1,ke(o,u);return}let c=Q.scrollTop||0;if(te(Q),!o.就绪){Q.appendChild(n("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}wo.渲染页(s.页,o),Q.scrollTop=c}function Pn(o){if(C||v||!s.显示)return;let c=Zt();si(c,t),Dr(),So(c),qo(c);let u=s.页==="剧情";if(fe.classList.toggle("is-hide",!u),Et.classList.toggle("is-hide",!u),it.classList.toggle("is-hide",!u),Q.classList.toggle("is-hide",u),u){let B=!!o||g;g=!1,ke(c,B)}else Bi(c)}function Ni(){if(C||v||!s.显示||s.页!=="剧情")return;let o=Date.now();N=o+700,clearTimeout(F);let c=o-m,u=function(){R=0,m=Date.now(),!(C||v||!s.显示||s.页!=="剧情")&&ke(Zt(),!1,!0)};c>=300?(clearTimeout(R),u()):R||(R=setTimeout(u,300-c))}function Di(o){if(o&&(g=!0),!o&&Date.now()<N){Ni();return}clearTimeout(F),F=setTimeout(function(){if(C||v||!s.显示||s.页!=="剧情")return;let c=function(){O=0;let u=g;g=!1,ke(Zt(),u,!1)};typeof t.requestAnimationFrame=="function"?(O&&t.cancelAnimationFrame(O),O=t.requestAnimationFrame(c)):c()},80)}function No(){if(q||typeof MutationObserver!="function")return;let o=e.querySelector("#chat");if(o)try{q=new MutationObserver(function(){Date.now()<N?Ni():Di(!1)}),q.observe(o,{childList:!0,subtree:!0,characterData:!0})}catch{}}function Ii(){if(q){try{q.disconnect()}catch{}q=null}if(clearTimeout(F),clearTimeout(R),R=0,O&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(O)}catch{}O=0}}function Hr(){if(!(C||v)){s.显示=!0,r.removeAttribute("data-hidden"),e.body.setAttribute("data-dmk-mode","immersion"),Co();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}No(),Pn(!0);try{t.localStorage.setItem(kr,"immersion")}catch{}}}function Do(){C||(s.页==="剧情"&&Li(),vn(),s.显示=!1,r.setAttribute("data-hidden","1"),bn(!1),je.关灯箱(),Be(),Ae(),Ii(),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ti())}let Pr=function(o){if(!(!s.显示||v||C||o.key!=="Escape")){if(je.已开()){o.stopPropagation(),je.关灯箱();return}if(pe){o.stopPropagation(),Be();return}if(ft){o.stopPropagation(),Ae();return}r.getAttribute("data-more")==="1"&&(o.stopPropagation(),Ee(!1))}};e.addEventListener("keydown",Pr);let Io=Jn(function(){s.显示&&!v&&!C&&Pn(!1)}),Gn=wr(t);function Gr(o){C||(v=!o,li(o,t),o?s.显示&&Hr():(s.页==="剧情"&&Li(),vn(),r.setAttribute("data-hidden","1"),Ii(),je.关灯箱(),Be(),Ae(),Fe(e),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ti()))}function Ur(){if(C||w)return;let o=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!o||!o.CHAT_CHANGED){h<20&&(h+=1,_=setTimeout(Ur,500));return}try{let c=eventOn(o.CHAT_CHANGED,function(){if(C)return;let u=wr(t);if(u!==void 0){if(!Gn&&u){Gn=u,Gr(!0);return}Gn&&Gr(u===Gn)}});w=function(){c&&typeof c.stop=="function"&&c.stop()}}catch{}}Ur();function Ri(){if(C)return;let o=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!o){Bt<20&&(Bt+=1,ht=setTimeout(Ri,500));return}let c=["MESSAGE_EDITED","MESSAGE_DELETED"],u=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],B=c.concat(u,["STREAM_TOKEN_RECEIVED"]),j=!1;B.forEach(function(D){if(!et.has(D)){if(!o[D]){j=!0;return}try{let rt=D==="STREAM_TOKEN_RECEIVED"?Ni:function(){Di(c.includes(D))},Y=eventOn(o[D],rt);et.add(D),A.push(function(){Y&&typeof Y.stop=="function"&&Y.stop()})}catch{}}}),j&&Bt<20&&(Bt+=1,ht=setTimeout(Ri,500))}Ri();let Xr=function(){C||!s.显示||v||V||Rr().length>1||ji()&&!z||(k=0,ke(Zt(),!0))};try{t.addEventListener("dmk-setup-ready",Xr)}catch{}let Kr=function(){try{let o=t.localStorage.getItem(Si)==="light"?"light":"dark";o!==s.主题&&T(o,!1)}catch{}};try{t.addEventListener("mz-theme-change",Kr)}catch{}let Qr=function(){C||zr()};try{t.addEventListener("mz-audio-change",Qr)}catch{}let Un=typeof window<"u"?window:t,Xn=function(){C||Kn.销毁()};try{Un.addEventListener("pagehide",Xn,{once:!0})}catch{}try{Un.addEventListener("unload",Xn,{once:!0})}catch{}let Kn={显示:Hr,隐藏:Do,切换页面:De,刷新:function(){Pn(!0)},状态:s,销毁:function(){if(!C){if(C=!0,Ii(),vn(),M&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(M)}catch{}M=0}clearTimeout(_),clearTimeout(ht);try{Io()}catch{}try{w&&(w(),w=null)}catch{}A.forEach(function(o){try{o()}catch{}}),A=[],et.clear();try{t.removeEventListener("dmk-setup-ready",Xr)}catch{}try{t.removeEventListener("mz-theme-change",Kr)}catch{}try{t.removeEventListener("mz-audio-change",Qr)}catch{}try{e.removeEventListener("keydown",Pr)}catch{}try{Un.removeEventListener("pagehide",Xn)}catch{}try{Un.removeEventListener("unload",Xn)}catch{}Or(),je.关灯箱(),Be(),Ae(),Fe(e),t.__DMK_SHELL__||ci(t),e.body.getAttribute("data-dmk-mode")==="immersion"&&e.body.removeAttribute("data-dmk-mode"),Ti(),a.clear(),r.parentNode&&r.parentNode.removeChild(r);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}co=null}}};return t.__DMK_IMMERSION__=Kn,co=Kn,Kn}var co,Rs,fo=xe(()=>{Cn();en();sn();Xi();nr();wi();xi();_n();Ha();hr();lo();co=null;Rs=po});var Yr=`/* ============================================================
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
`;en();Xi();nr();wi();xi();_n();var fn="dmk-root",Fn="dmk-capsule",xo="dmk:shell:pos",vo="dmk:shell:page",ko="dmk:theme",Mr="dmk:mode",Fs={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},Os=`
#${fn}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${fn}[data-theme="dark"]{color-scheme:dark}
#${fn}[data-theme="light"]{color-scheme:light}
#${fn} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${Fn}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${Fn}:active{cursor:grabbing}
#${Fn}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${Fn} svg{width:20px;height:20px;display:block;pointer-events:none}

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
`,mo=null;function $e(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function ho(t){try{let e=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!e)return;let i=e.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let n=i.characters&&i.characters[i.characterId];return"c:"+String(n&&n.avatar||i.characterId)}return""}catch{return}}function Ct(t,e,i){let n=$e().document.createElement(t);return e&&(n.className=e),i!=null&&(n.textContent=String(i)),n}function Rn(t){let e=Ct("span");return e.style.display="inline-flex",e.innerHTML=Fs[t]||"",e.firstChild||e}function un(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function $s(){try{let t=$e().localStorage.getItem(xo);if(t){let e=JSON.parse(t);if(typeof e.x=="number"&&typeof e.y=="number")return e}}catch{}return{x:.96,y:.42}}function Vs(t){try{$e().localStorage.setItem(xo,JSON.stringify(t))}catch{}}function go(){try{return $e().localStorage.getItem(ko)==="dark"?"dark":"light"}catch{return"light"}}function Hs(t){try{$e().localStorage.setItem(ko,t==="dark"?"dark":"light")}catch{}}function Ps(){try{let t=$e().localStorage.getItem(vo)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":Dn.includes(t)?t:""}catch{return""}}function bo(t){try{$e().localStorage.setItem(vo,t)}catch{}}function qr(t){try{return t.localStorage.getItem(Mr)==="immersion"?"immersion":"native"}catch{return"native"}}function yo(){let t=$e(),e=t.__DMK_SHELL__;if(e){if(t.document.getElementById(fn))return e;e.销毁()}let i=t.document,n=Ct("div");n.id=fn;let a=Ct("style");a.textContent=Yr+`
`+vi+`
`+Os,n.appendChild(a);let l={开:!1,页:Ps()||"玩家",主题:go(),骰子:an(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:Re[0]||"煮"};function r(b,ut){if(l.主题=b==="dark"?"dark":"light",n.setAttribute("data-theme",l.主题),M&&(un(M),M.appendChild(Rn(l.主题==="dark"?"日":"夜")),M.title=l.主题==="dark"?"切换日间":"切换夜间",M.setAttribute("aria-label",M.title)),ut){Hs(l.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let p=Ct("button",null);p.id=Fn,p.title="打开迷宫饭面板",p.setAttribute("aria-label","打开迷宫饭面板"),p.appendChild(Rn("锅")),n.appendChild(p);let f=Ct("div","dmk-scrim"),s=Ct("div","dmk-wm",l.页),v=Ct("div","dmk-drawer");v.setAttribute("role","dialog"),v.setAttribute("aria-modal","true"),v.setAttribute("aria-label","迷宫饭"),n.appendChild(f),n.appendChild(s),n.appendChild(v);let C=Ct("div","dmk-top"),y=Ct("div","dmk-tabs");y.setAttribute("role","tablist");let $=Ct("div","dmk-tools"),L=Ct("button","dmk-mode-btn","沉浸");L.type="button",L.title="进入全屏沉浸模式",L.setAttribute("aria-label","进入全屏沉浸模式");let M=Ct("button","dmk-ico"),Z=Ct("button","dmk-gear");Z.title="设置",Z.setAttribute("aria-label","设置"),Z.appendChild(Rn("齿轮"));let P=Ct("button","dmk-close");P.title="关闭",P.setAttribute("aria-label","关闭面板"),P.appendChild(Rn("关")),$.appendChild(L),$.appendChild(M),$.appendChild(Z),$.appendChild(P),C.appendChild(y),C.appendChild($);let V=Ct("div","dmk-gm");V.appendChild(Ct("b",null,"GM"));let U=Ct("span");V.appendChild(U);let E=Ct("div","dmk-body dmk-pages-scope");v.appendChild(C),v.appendChild(V),v.appendChild(E),i.body.appendChild(n);let k=ki({root:n,元素:Ct,清空:un}),z=yi({win:t,容器:E,状态:l,请求渲染:kt,切页:function(b){l.页=b,bo(b),E.scrollTop=0,kt()},元素:Ct,清空:un,开灯箱:k.开灯箱});r(l.主题,!1),ui(t,i),on(t),M.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),xt&&X()});async function q(){if(!(h||_)){try{t.localStorage.setItem(Mr,"immersion")}catch{}A(!1);try{let b=await Promise.resolve().then(()=>(fo(),uo)),ut=b&&typeof b.挂载沉浸=="function"?b.挂载沉浸():t.__DMK_IMMERSION__;if(ut&&typeof ut.显示=="function"){ut.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(b){try{t.localStorage.setItem(Mr,"native")}catch{}i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),Ft("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",b&&b.message)}}}L.addEventListener("click",q);let F=function(){if(h)return;let b=qr(t)==="immersion";b&&l.开&&A(!1),b||w()};try{t.addEventListener("mz-mode-change",F)}catch{}let O=44,R=22,m=6,N=null,g=null,w=function(){},_=!1,h=!1;(function(){let b=$s(),ut=function(yt,Rt){let _t=t.innerWidth||1280,Ut=t.innerHeight||800;return{l:Math.max(m,Math.min(_t-O-m,yt)),t:Math.max(m,Math.min(Ut-O-m,Rt))}};w=function(){let yt=t.innerWidth||1280,Rt=t.innerHeight||800,_t=ut(b.x*yt-R,b.y*Rt-R);p.style.left=_t.l+"px",p.style.top=_t.t+"px"},w(),g=function(){_||h||(clearTimeout(N),N=setTimeout(w,120))};try{t.addEventListener("resize",g)}catch{}let nt=null;p.addEventListener("pointerdown",function(yt){nt={x:yt.clientX,y:yt.clientY,l:parseFloat(p.style.left)||0,t:parseFloat(p.style.top)||0,moved:!1};try{p.setPointerCapture(yt.pointerId)}catch{}}),p.addEventListener("pointermove",function(yt){if(!nt)return;let Rt=yt.clientX-nt.x,_t=yt.clientY-nt.y;(Math.abs(Rt)>3||Math.abs(_t)>3)&&(nt.moved=!0);let Ut=ut(nt.l+Rt,nt.t+_t);p.style.left=Ut.l+"px",p.style.top=Ut.t+"px"}),p.addEventListener("pointerup",function(){if(nt){if(nt.moved){let yt=t.innerWidth||1280,Rt=t.innerHeight||800,_t=ut(parseFloat(p.style.left)||0,parseFloat(p.style.top)||0);p.style.left=_t.l+"px",p.style.top=_t.t+"px",b.x=(_t.l+R)/yt,b.y=(_t.t+R)/Rt,Vs(b)}else A(!l.开);nt=null}}),p.addEventListener("pointercancel",function(){nt=null}),p.addEventListener("keydown",function(yt){(yt.key==="Enter"||yt.key===" ")&&(yt.preventDefault(),A(!l.开))})})();function A(b){if(!(h||_&&b))if(l.开=b,v.classList.toggle("dmk-on",b),f.classList.toggle("dmk-on",b),s.classList.toggle("dmk-on",b),b){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}kt();try{v.setAttribute("tabindex","-1"),v.focus()}catch{}}else k.关灯箱(),J(),Fe(i),l.滚=E.scrollTop||0}let et=function(){l.开&&A(!1)},ht=function(){let b=go();b!==l.主题&&r(b,!1)};try{t.addEventListener("mz-shell-close",et)}catch{}try{t.addEventListener("mz-theme-change",ht)}catch{}f.addEventListener("click",function(){if(xt){J();return}A(!1)}),P.addEventListener("click",function(){A(!1)});let Bt=function(b){if(!_&&b.key==="Escape"&&l.开){if(b.stopPropagation(),k.已开()){k.关灯箱();return}if(xt){J();return}A(!1)}};i.addEventListener("keydown",Bt);function ft(){un(y),Dn.forEach(function(b){let ut=Ct("button","dmk-tab",b);ut.setAttribute("role","tab"),ut.setAttribute("aria-selected",String(l.页===b)),ut.addEventListener("click",function(){l.页=b,bo(b),E.scrollTop=0,kt()}),y.appendChild(ut)}),s.textContent=l.页}function kt(){let b=Zt();si(b,t),ft(),b.GM锐评?(V.style.display="flex",U.textContent=b.GM锐评):(V.style.display="none",U.textContent="");let ut=E.scrollTop||0;if(un(E),!b.就绪){E.appendChild(Ct("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}z.渲染页(l.页,b),E.scrollTop=Math.max(ut,l.滚),l.滚=0}let xt=null,qt=null,tt=null,dt=null;function X(){qt&&(qt.textContent=l.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}Z.addEventListener("click",function(){if(xt){J();return}xt=Ct("div","dmk-set-scrim"),xt.addEventListener("click",function(ot){ot.target===xt&&J()});let b=Ct("div","dmk-set dmk-on");b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","设置");let ut=Ct("div","dmk-set-hd");ut.appendChild(Ct("b",null,"设置"));let nt=Ct("button","dmk-ico");nt.setAttribute("aria-label","返回"),nt.appendChild(Rn("关")),nt.addEventListener("click",J),ut.appendChild(nt);let yt=Ct("div","dmk-set-tabs");yt.setAttribute("role","tablist"),yt.setAttribute("aria-label","设置分组");let Rt=[{id:"general",label:"常规"},{id:"dice",label:"骰池"},{id:"audio",label:"音频"},{id:"cache",label:"缓存与更新"}],_t=Object.create(null),Ut=Object.create(null),le=Ct("div","dmk-set-bd");function ee(ot){Rt.forEach(function(Q){let it=Q.id===ot;Ut[Q.id]&&Ut[Q.id].setAttribute("aria-selected",String(it)),_t[Q.id]&&_t[Q.id].classList.toggle("is-active",it)})}Rt.forEach(function(ot){let Q=Ct("button","dmk-set-tab",ot.label);Q.type="button",Q.setAttribute("role","tab"),Q.setAttribute("data-set-tab",ot.id),Q.setAttribute("aria-selected",String(ot.id==="general")),Q.addEventListener("click",function(){ee(ot.id)}),Ut[ot.id]=Q,yt.appendChild(Q);let it=Ct("div","dmk-set-pane"+(ot.id==="general"?" is-active":""));it.setAttribute("role","tabpanel"),it.setAttribute("data-set-pane",ot.id),_t[ot.id]=it,le.appendChild(it)});let Kt=Ct("div","dmk-row");Kt.appendChild(Ct("span","k","界面模式"));let ie=Ct("button","dmk-btn","切到沉浸模式");ie.addEventListener("click",function(){J(),q()}),Kt.appendChild(ie),_t.general.appendChild(Kt);let fe=Ct("div","dmk-row");fe.appendChild(Ct("span","k","外观")),qt=Ct("button","dmk-btn is-ghost"),X(),qt.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),X()}),fe.appendChild(qt),_t.general.appendChild(fe);let Et=Ct("button","dmk-switch"+(l.骰子?" dmk-on":""));Et.setAttribute("aria-label","骰子开关"),Et.setAttribute("aria-pressed",String(!!l.骰子)),Xe(Et,function(){l.骰子=ni(!l.骰子),Et.classList.toggle("dmk-on",l.骰子),Et.setAttribute("aria-pressed",String(l.骰子)),tt&&tt.刷新()});let I=Ct("div","dmk-row");I.appendChild(Ct("span","k","暗骰池")),I.appendChild(Et),_t.dice.appendChild(I),tt=pi({doc:i,元素:Ct,清空:un,读池:ii,掷一轮:An,订阅骰池:ri,骰子已开:an}),tt.node.style.borderBottom="0",_t.dice.appendChild(tt.node),dt=Tn({doc:i,元素:Ct,win:t,提示:Ft}),_t.audio.appendChild(dt.node),_t.cache.appendChild(bi({doc:i,元素:Ct,提示:Ft,win:t})),b.appendChild(ut),b.appendChild(yt),b.appendChild(le),xt.appendChild(b),n.appendChild(xt)});function J(){tt&&(tt.销毁(),tt=null),dt&&(dt.销毁(),dt=null),xt&&xt.parentNode&&xt.parentNode.removeChild(xt),xt=null,qt=null}let It=Jn(function(){l.开&&!_&&!h&&kt()}),d=ho(t),S=null,K=null,H=0;function ct(b){h||(_=!b,n.style.display=b?"":"none",li(b,t),b?(w(),l.开&&kt()):l.开?A(!1):J())}function x(){if(h||S)return;let b=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!b||!b.CHAT_CHANGED){H<20&&(H+=1,K=setTimeout(x,500));return}try{let ut=eventOn(b.CHAT_CHANGED,function(){if(h)return;let nt=ho(t);if(nt!==void 0){if(!d&&nt){d=nt,ct(!0);return}d&&ct(nt===d)}});S=function(){ut&&typeof ut.stop=="function"&&ut.stop()}}catch{}}x();let T=typeof window<"u"?window:t,G=function(){h||bt.销毁()};try{T.addEventListener("pagehide",G,{once:!0})}catch{}try{T.addEventListener("unload",G,{once:!0})}catch{}let bt={开:function(){A(!0)},关:function(){A(!1)},切换:function(){A(!l.开)},进入沉浸:q,刷新:kt,状态:l,销毁:function(){if(!h){h=!0;try{It()}catch{}try{clearTimeout(K),K=null}catch{}try{S&&(S(),S=null)}catch{}try{clearTimeout(N),g&&t.removeEventListener("resize",g)}catch{}try{t.removeEventListener("mz-shell-close",et)}catch{}try{t.removeEventListener("mz-theme-change",ht)}catch{}try{t.removeEventListener("mz-mode-change",F)}catch{}try{i.removeEventListener("keydown",Bt)}catch{}try{T.removeEventListener("pagehide",G)}catch{}try{T.removeEventListener("unload",G)}catch{}k.关灯箱(),J(),rn(),ci(t),Sa(t,i);try{let b=i.querySelector(".dmk-toast");b&&b.parentNode&&b.parentNode.removeChild(b)}catch{}n.parentNode&&n.parentNode.removeChild(n);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}mo=null}}};return t.__DMK_SHELL__=bt,mo=bt,qr(t)==="immersion"&&setTimeout(function(){!h&&!_&&qr(t)==="immersion"&&q()},0),bt}typeof window<"u"&&typeof document<"u"&&(yo(),ha());var Fl=yo;export{Fl as default,yo as 挂载};
