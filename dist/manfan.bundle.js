var Qa=Object.defineProperty;var Wt=(t,n,i)=>()=>{if(i)throw i[0];try{return t&&(n=t(t=0)),n}catch(e){throw i=[e],e}};var Ja=(t,n)=>{for(var i in n)Qa(t,i,{get:n[i],enumerable:!0})};function we(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function wt(t,n){return we(t)?t:n}function Mn(t,n=0){let i=Number(t);return Number.isFinite(i)?i:n}function Be(t,n=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):n}function kr(t){return Array.isArray(t)?t:[]}function io(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&we(t.data.stat_data))return t.data.stat_data;if(t&&we(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(we(t)&&we(t.stat_data))return t.stat_data;if(we(t))return t}}catch{}return{}}function Cr(){let t=io(),n=Object.keys(t).length>0,i=wt(t.世界,{}),e=wt(t.玩家,{}),o=wt(wt(t.料理,{}).图鉴,{});return{就绪:n,世界:{时刻:{...yr,...wt(i.时刻,{})},位置:{...wr,...wt(i.位置,{})},深度:i.深度===void 0?"无":i.深度,天气:Be(i.天气),营地:Be(i.营地),成长度:Mn(i.成长度,1),迷宫之主:Be(i.迷宫之主,"无"),君主:Be(i.君主,"无"),节点:wt(i.节点,{}),里程碑:wt(i.里程碑,{}),账本:wt(i.账本,{}),传闻:kr(i.传闻).filter(function(s){return typeof s=="string"&&s})},玩家:{身份:{...no,...wt(e.身份,{})},属性:{...eo,...wt(e.属性,{})},生命:{...to,...wt(e.生命,{})},金钱:Mn(e.金钱,0),欲念:Be(e.欲念),技能:kr(e.技能).filter(we),装备:{武器:null,防具:null,饰品:null,...wt(e.装备,{})},背包:wt(e.背包,{}),状态:{体虚:!1,异常:{},...wt(e.状态,{})}},人物:wt(t.人物,{}),在场:wt(t.在场,{}),委托:wt(t.委托,{}),料理:{图鉴:{原作:wt(o.原作,{}),原创:wt(o.原创,{})}},饱食度:Mn(t.饱食度,0),士气:Mn(t.士气,0),GM锐评:Be(t.GM锐评)}}function zn(t){let n=wt(t,yr);return!n.年&&!n.月&&!n.日?"时间未定":n.年+"年"+n.月+"月"+n.日+"日"+(n.时间?" "+n.时间:"")}function Er(t){let n=wt(t,{}),i=n.深度,e=wt(n.位置,wr);if(i!=="无"&&i!==void 0){let o=en[i]||"第"+i+"层";return(e.小地点||e.小区域||o)+"·"+o}return[e.大区域,e.小区域,e.小地点].filter(Boolean).join("·")||"位置未定"}var to,eo,no,yr,wr,en,nn=Wt(()=>{to={当前HP:0,最大HP:0,当前MP:0,最大MP:0},eo={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},no={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},yr={年:0,月:0,日:0,时间:""},wr={大区域:"",小区域:"",小地点:""};en={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function rn(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function jn(){try{return rn().document}catch{return document}}function Nt(){return Cr()}function xt(t){try{let n=jn();(!Ft||!Ft.isConnected)&&(Ft=n.createElement("div"),Ft.className="dmk-toast",Ft.setAttribute("role","status"),Ft.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",n.body.appendChild(Ft)),Ft.textContent=String(t),clearTimeout(Sr),Sr=setTimeout(function(){Ft&&Ft.parentNode&&Ft.parentNode.removeChild(Ft),Ft=null},2600)}catch{}}function $e(t,n){let i=n||{},e=String(t||"").trim();if(!e)return!1;try{let s=jn().querySelector("#send_textarea");if(!s)return Lr(e,"没找到输入框，已复制文本");let r=String(s.value||"").replace(/\s+$/,"");s.value=r?r+`
`+e:e;try{s.dispatchEvent(new(rn().Event||Event)("input",{bubbles:!0}))}catch{}try{s.focus()}catch{}try{s.setSelectionRange(s.value.length,s.value.length)}catch{}return xt(i.提示||"已填进输入框，检查后按发送"),!0}catch{return Lr(e,"无法写入输入框，已复制文本")}}function Lr(t,n){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),xt(n),!0}catch{}return xt("无法写入输入框，也无法复制；请手动输入"),!1}function xi(t,n){let i=Date.now(),e=n===void 0?600:n;return gi[t]&&i-gi[t]<e?!1:(gi[t]=i,!0)}function Ar(){let t=new Set,n=[],i=function(e){e&&!t.has(e)&&(t.add(e),n.push(e))};return Object.keys(_n).forEach(function(e){i(_n[e])}),i("宝藏虫零食"),i("红龙餐"),n}function so(t){let n=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!n)return"";if(Tn.has(n))return n;if(Ie[n])return Ie[n];let i=n.replace(ao,"").trim();if(i&&i!==n){if(n=i,Tn.has(n))return n;if(Ie[n])return Ie[n]}let e=n.replace(oo,"").trim();return e&&Tn.has(e)?e:e&&Ie[e]?Ie[e]:n}function qr(t,n){let i=so(t);return ro.has(i)?"宝藏虫零食":i==="红龙"?"红龙餐":_n[i+"|"+n]||null}function Mr(t){let n=t||{},i=String(n.主材||"").trim(),e=String(n.做法||"").trim(),o=(n.辅材||[]).filter(Boolean),s=Object.keys(n.消耗||{}).map(function(f){return f+"×"+n.消耗[f]});if(!i||!e||!s.length)return"";let r=qr(i,e);return"〔料理｜"+(r||e+i)+"｜"+(r?"原作":"原创")+"｜主材 "+i+"｜做法 "+e+"｜辅材 "+(o.length?o.join("、"):"无")+"｜消耗 "+s.join("、")+"〕"}function zr(t,n){let i=[],e=Object.create(null),o=n||[],s=o.includes("烤");return(t||[]).forEach(function(r){o.forEach(function(p){let f=qr(r,p);if(f&&!e[f]){e[f]=1;let l=s&&(f==="宝藏虫零食"||f==="红龙餐")?"烤":p;i.push({菜名:f,主材:r,做法:l})}})}),i}function Tr(t){let n=String(t||"").trim();return n?"我前往"+n+"。":""}function Nn(t){let n=[],i=0,e=function(){clearTimeout(i),i=setTimeout(function(){try{t()}catch{}},80)};try{let o=rn();if(typeof eventOn=="function"&&o.tavern_events){let s=o.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(s[r]){let p=eventOn(s[r],e);n.push(function(){p&&typeof p.stop=="function"&&p.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(s){if(Mvu.events[s]){let r=eventOn(Mvu.events[s],e);n.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(i),n.forEach(function(o){try{o()}catch{}})}}function Ce(t,n,i){t&&(i&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",i),t.addEventListener("click",function(e){n(e,t)}),t.addEventListener("keydown",function(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),n(e,t))}))}var Ft,Sr,gi,ro,_n,fe,Tn,Ie,ao,oo,an=Wt(()=>{nn();Ft=null,Sr=0;gi=Object.create(null);ro=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),_n={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},fe=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];Tn=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(_n).forEach(function(t){Tn.add(t.split("|")[0])});Ie={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},ao=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,oo=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function yi(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Br(t){try{let n=t&&t.SillyTavern,i=n&&typeof n.getContext=="function"?n.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let e=i.characterId;if(e==null||e==="")return null;let o=i.characters,s=(Array.isArray(o)||o)&&o[e];return s&&s.avatar?"char:"+String(s.avatar):"charId:"+String(e)}catch{return}}function _r(){let t=Br(yi());return t===void 0?!0:!De&&t?(De=t,!0):De?t===De:!0}function Ir(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function $r(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function wi(){let t=Ir()[jr];return Object.assign({},lo,t&&typeof t=="object"?t:{})}function Re(){return!!wi().enabled}function Dn(t){let n=wi();return $r({[jr]:Object.assign({},n,{enabled:!!t})}),t||on(),Ci(),!!t}function Hn(){let t=Ir()[Nr];return t&&Array.isArray(t.rolls)?t:null}function co(t){try{let n=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(n),n[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function po(t,n){let i=[];for(let e=0;e<t;e++)i.push(co(n));return i}function mo(t,n){let i=t.map((e,o)=>"骰"+(o+1)+":"+e).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+n+" × "+t.length+"：{ "+i+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function fo(t,n){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([bi])}catch{}try{return injectPrompts([{id:bi,position:"in_chat",depth:0,role:"system",content:mo(t,n),should_scan:!1}],{once:!0}),!0}catch{return!1}}function on(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([bi])}catch{}}function sn(){let t=wi();if(!t.enabled)return null;let n=po(t.count,t.faces);return $r({[Nr]:{rolls:n,faces:t.faces,at:Date.now()}}),fo(n,t.faces),Ci(),n}function Rn(t){return In.push(t),function(){In=In.filter(n=>n!==t)}}function Ci(){In.forEach(t=>{try{t()}catch{}})}function He(){if(ki.forEach(t=>{try{t()}catch{}}),ki=[],$n){try{$n()}catch{}$n=null}on(),De=null,vi=!1}function Dr(){if(vi)return He;vi=!0,De=Br(yi());let t=yi(),n=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!n)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),He;function i(s){s&&typeof s.stop=="function"&&ki.push(()=>s.stop())}if(n.MESSAGE_SENT)try{let s=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;i(s(n.MESSAGE_SENT,function(){if(!_r()){on();return}sn()}))}catch(s){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",s)}if(n.GENERATION_ENDED)try{i(eventOn(n.GENERATION_ENDED,on))}catch{}if(n.CHAT_CHANGED)try{i(eventOn(n.CHAT_CHANGED,function(){on(),_r()&&Ci()}))}catch{}let e=typeof window<"u"?window:t,o=function(){He()};try{e.addEventListener("pagehide",o,{once:!0})}catch{}try{e.addEventListener("unload",o,{once:!0})}catch{}return $n=function(){try{e.removeEventListener("pagehide",o)}catch{}try{e.removeEventListener("unload",o)}catch{}},He}var jr,Nr,bi,lo,vi,In,De,ki,$n,Ei=Wt(()=>{jr="dice_lite_config",Nr="dice_lite_pool",bi="dmk-dice-pool",lo={enabled:!0,faces:100,count:16},vi=!1,In=[],De=null,ki=[],$n=null});function Or(t){if(!(!t||!t.head))try{let n=t.getElementById(Hr);if(n){n.textContent!==Si&&(n.textContent=Si);return}let i=t.createElement("style");i.id=Hr,i.textContent=Si,t.head.appendChild(i)}catch{}}function ho(t){try{return t.localStorage.getItem(uo)==="dark"?"dark":"light"}catch{return"light"}}function go(){let t=Nt()||{},n=t.世界&&t.世界.位置||{},i=String(n.小地点||"").trim();return i?"就在「"+i+"」扎营休整。":"就地扎营休整。"}function Li(t){let n=go();return typeof t=="function"?(t(n,"已填入扎营行动，可按需补充后发送"),n):($e(n,{提示:"已填入扎营行动，可按需补充后发送"}),n)}function xo(t){try{let n=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(n&&typeof n.getRandomValues=="function"){let i=new Uint32Array(1);return n.getRandomValues(i),i[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function Rr(t){return t===100?"00":String(t).padStart(2,"0")}function bo(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function Zt(t,n,i){let e=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",n):t.createElement(n);return i&&Object.keys(i).forEach(function(o){e.setAttribute(o,String(i[o]))}),e}function Pr(t){let n=Zt(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return n.appendChild(Zt(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),n.appendChild(Zt(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),n}function vo(t){let n=Zt(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),i=Zt(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(e){i.appendChild(Zt(t,"line",{x1:e[0],y1:e[1],x2:e[2],y2:e[3]}))}),n.appendChild(i),n}function ue(t){if(typeof Pn=="function"){let n=Pn;Pn=null;try{n()}catch{}}try{let n=t&&t.getElementById?t.getElementById(V):null;n&&n.parentNode&&n.parentNode.removeChild(n)}catch{}}function Ai(t,n,i){let e=i||{},o=t||jn(),s=n||rn();Or(o),ue(o);let r=o.createElement("div");r.id=V,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",e.主题||ho(s));let p=o.createElement("div");p.className="qa-slip";let f=o.createElement("div");f.className="qa-sheen",p.appendChild(f);let l=o.createElement("div");l.className="qa-hd";let y=o.createElement("div");y.style.cssText="display:flex;align-items:center;gap:8px";let B=o.createElement("span");B.className="qa-badge",B.textContent="D100";let $=o.createElement("span");$.className="qa-tag",$.textContent="掷出中…",y.appendChild(B),y.appendChild($);let H=o.createElement("button");H.type="button",H.className="qa-close",H.setAttribute("aria-label","关闭"),H.textContent="×",l.appendChild(y),l.appendChild(H),p.appendChild(l);let X=o.createElement("div");X.className="qa-stage",X.title="点击可跳过动画直接定格",X.appendChild(vo(o));let G=o.createElement("div");G.className="qa-die-wrap";let Y=Pr(o),J=o.createElement("span");J.className="qa-die-num",J.textContent="0",G.appendChild(Y),G.appendChild(J);let K=o.createElement("div");K.className="qa-die-wrap";let Z=Pr(o),u=o.createElement("span");u.className="qa-die-num",u.textContent="0",K.appendChild(Z),K.appendChild(u),X.appendChild(G),X.appendChild(K),p.appendChild(X);let m=o.createElement("div");m.className="qa-ft";let w=o.createElement("span");w.className="qa-hint",w.textContent="点骰面可跳过";let C=o.createElement("div");C.className="qa-acts";let k=o.createElement("button");k.type="button",k.className="qa-btn",k.textContent="填入";let h=o.createElement("button");h.type="button",h.className="qa-btn is-pri",h.textContent="再掷",C.appendChild(k),C.appendChild(h),m.appendChild(w),m.appendChild(C),p.appendChild(m),r.appendChild(p),o.body.appendChild(r);let S=0,j=0,R=[],g=null,z=!1,L=100,A="00",E=(()=>{try{return!!(s.matchMedia&&s.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),O=typeof s.setTimeout=="function"?s.setTimeout.bind(s):setTimeout,it=typeof s.clearTimeout=="function"?s.clearTimeout.bind(s):clearTimeout;function bt(){if(typeof s.cancelAnimationFrame=="function"){if(S)try{s.cancelAnimationFrame(S)}catch{}if(j)try{s.cancelAnimationFrame(j)}catch{}}if(S=0,j=0,R.forEach(function(P){try{it(P)}catch{}}),R=[],g){try{typeof Y.removeEventListener=="function"&&Y.removeEventListener("animationend",g)}catch{}g=null}}function tt(P){bt(),z=!1;let Q=Rr(P);A=Q,G.classList.remove("spin-l"),K.classList.remove("spin-r"),J.textContent=Q[0],u.textContent=Q[1];let _=bo(P);p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),_.cls&&p.classList.add(_.cls);let F=_.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof s.requestAnimationFrame=="function"?s.requestAnimationFrame(function(){p.classList.add(F)}):p.classList.add(F),$.textContent=_.text,$.style.color=_.color,w.textContent="结果："+Q+(P===100?"（视作 100）":"")}function et(){bt(),L=xo(s);let P=Rr(L);if(p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),G.classList.remove("spin-l"),K.classList.remove("spin-r"),E||typeof s.requestAnimationFrame!="function"){tt(L);return}z=!0,$.textContent="掷出中…",$.style.color="var(--qa-cyan)",w.textContent="点骰面可跳过",S=s.requestAnimationFrame(function(){S=0,j=s.requestAnimationFrame(function(){if(j=0,!!z){G.classList.add("spin-l"),K.classList.add("spin-r"),[55,125,205,295].forEach(function(Q){R.push(O(function(){z&&(J.textContent=String(Math.floor(Math.random()*10)),u.textContent=String(Math.floor(Math.random()*10)))},Q))}),R.push(O(function(){z&&(J.textContent=P[0],u.textContent=P[1])},390)),g=function(){z&&tt(L)};try{typeof Y.addEventListener=="function"&&Y.addEventListener("animationend",g)}catch{}R.push(O(function(){z&&tt(L)},690))}})})}function nt(){ue(o)}let ct=function(P){P.key==="Escape"&&(P.stopPropagation(),nt())};try{o.addEventListener("keydown",ct)}catch{}return r.addEventListener("click",function(P){P.target===r&&nt()}),H.addEventListener("click",nt),X.addEventListener("click",function(){z&&tt(L)}),h.addEventListener("click",et),k.addEventListener("click",function(){z&&tt(L);let P="（自掷 D100 = "+A+"）";typeof e.填入=="function"?e.填入(P,"已填入自掷结果："+A):$e(P,{提示:"已填入自掷结果："+A}),nt()}),Pn=function(){bt();try{o.removeEventListener("keydown",ct)}catch{}r.parentNode&&r.parentNode.removeChild(r)},et(),{关:nt,重掷:et}}function On({doc:t,元素:n,清空:i,读池:e,掷一轮:o,订阅骰池:s,骰子已开:r}){Or(t);let p=n("div","dmk-pool-box"),f=n("div","dmk-pool-hd"),l=n("small"),y=n("button","dmk-pool-reroll","重摇本轮骰池");y.type="button",f.appendChild(l),f.appendChild(y),p.appendChild(f);let B=n("div");p.appendChild(B);function $(){i(B);let X=typeof r=="function"?!!r():!0;if(y.disabled=!X,!X){l.textContent="暗骰池已关闭",B.appendChild(n("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let G=typeof e=="function"?e():null,Y=G&&Array.isArray(G.rolls)?G.rolls:[];if(!Y.length){l.textContent="本轮尚未生成",B.appendChild(n("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}l.textContent="本轮 D"+(G.faces||100)+" × "+Y.length+"（只读）";let J=n("div","dmk-pool-grid");Y.forEach(function(K,Z){let u=n("div","dmk-pool-cell");u.appendChild(n("span",null,"骰"+(Z+1))),u.appendChild(n("b",null,String(K))),J.appendChild(u)}),B.appendChild(J)}y.addEventListener("click",function(){let X=typeof o=="function"?o():null;$(),xt(X?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),$();let H=typeof s=="function"?s($):function(){};return{node:p,刷新:$,销毁:function(){try{H()}catch{}}}}function Fn(t,n){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return Li()},投掷:function(){return Ai(n,t)}}}catch{}}function Fr(t,n){ue(n);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var V,Hr,uo,Si,Pn,qi=Wt(()=>{an();V="dmk-d100-pop",Hr="dmk-quick-actions-css",uo="dmk:theme",Si=`
#${V}{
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
#${V}[data-theme="dark"]{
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
#${V} *{box-sizing:border-box}
#${V} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${V} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${V}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${V} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${V}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${V} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${V} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${V} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${V} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${V} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${V} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${V} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${V} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${V} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${V} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${V} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${V} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${V} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${V} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${V} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${V} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${V} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${V} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${V} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${V} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${V} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${V} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${V} .qa-slip.is-crit .qa-die-num{color:#543400}
#${V}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${V} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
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
#${V} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${V} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${V} .qa-die-wrap.spin-l .qa-die-num,
#${V} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${V} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${V} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${V} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${V} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${V} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${V} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${V} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${V} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${V} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

/* ===== 设置页暗骰池预览（原生 / 沉浸共用） ===== */
.dmk-pool-box{
  display:flex;flex-direction:column;gap:8px;
  padding:8px 0 10px;border-bottom:1px solid var(--hairline,var(--im-outline-var,rgba(128,128,128,.2)));
}
.dmk-pool-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.dmk-pool-hd small{font:11.5px/1.3 sans-serif;opacity:.72}
.dmk-pool-reroll{
  min-height:28px;padding:0 10px;font:700 11.5px/1 sans-serif;cursor:pointer;
  border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.35)));
  background:transparent;color:inherit;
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
.dmk-pool-cell span{font:10.5px/1 sans-serif;opacity:.62}
.dmk-pool-cell b{font:700 12.5px/1 ui-monospace,Consolas,monospace}
.dmk-pool-empty{font:12px/1.5 sans-serif;opacity:.68}

@media(prefers-reduced-motion:reduce){
  #${V} .qa-slip,#${V} .qa-sheen,#${V} .qa-rays,
  #${V} .qa-die-svg,#${V} .qa-die-num{animation:none !important;transition:none !important}
}
`;Pn=null});function zi(t,n=0){return/^https?:\/\//.test(t)?t:(Gr[n]||Gr[0])+t}function Vn(t){let n=Gn[String(t||"").trim()];return!n||!ko.has(n)?null:Pe+"file/manfan/"+n+".webp"}function ln(t){let n=Vr[String(t||"").trim()];return n?Pe+"file/manfan/"+n+"-s.webp":null}function dn(t){let n=Vr[String(t||"").trim()];return n?Pe+"file/manfan/"+n+".webp":null}var Pe,Gr,Mi,ie,Gn,ko,Vr,Oe=Wt(()=>{Pe="https://cloudflare-imgbed-6au.pages.dev/",Gr=[Pe],Mi={世界:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp",迷宫:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp"};ie={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},Gn={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},ko=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);Vr={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function Bt(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Zr(t,n,i=""){try{let e=Bt(t),o=e&&e.localStorage?e.localStorage.getItem(n):null;return o??i}catch{return i}}function Qr(t,n,i){try{let e=Bt(t);return!e||!e.localStorage?!1:(i===""||i===null||i===void 0?e.localStorage.removeItem(n):e.localStorage.setItem(n,String(i)),!0)}catch{return!1}}function Xn(t){return Zr(t,Kr,"0")==="1"}function Eo(t,n){return Qr(t,Kr,n?"1":"0")}function Fe(t){return Zr(t,Yr,"1")!=="0"}function So(t,n){return Qr(t,Yr,n?"1":"0")}function pn(t){let n=Bt(t);return n&&typeof n.fetch=="function"?n.fetch.bind(n):typeof fetch=="function"?fetch:null}function Ni(t,n){let i=String(t||"");if(!i.startsWith("/"))return i;try{let e=typeof location<"u"?String(location.protocol||""):"",o=Bt(n),s=o&&o.location?String(o.location.origin||""):"";if(/^(about|blob):$/i.test(e)&&/^https?:\/\//i.test(s))return s+i}catch{}return i}function Bi(t){let n=String(t||"").trim();if(!n)return"";let i=n.split("#")[0].split("?")[0],e=i.match(/\/([^/]+)$/);return e?e[1]:i}function Lo(t,n=[],i){let e=String(t||"").trim(),o=[],s=p=>{let f=String(p||"").trim();f&&!o.includes(f)&&o.push(f)};if(!e)return o;let r=Bi(e);return Xn(i)&&r&&s(Ni(_i+r,i)),s(zi(e)),r&&Xr.forEach(p=>s(p+cn+"@main/"+ji+r)),Array.isArray(n)&&n.forEach(p=>{if(!p)return;let f=Bi(p);Xn(i)&&f&&s(Ni(_i+f,i)),s(zi(p)),f&&Xr.forEach(l=>s(l+cn+"@main/"+ji+f))}),o}function Jr(t){let n=Bt(t),i=n&&n.indexedDB?n.indexedDB:typeof indexedDB<"u"?indexedDB:null;return i&&typeof i.open=="function"?i:null}function mn(t){if(Ee)return Ee;let n=Jr(t);return n?(Ee=new Promise(i=>{try{let e=n.open(yo,wo);e.onupgradeneeded=()=>{let o=e.result;o.objectStoreNames.contains("bundles")||o.createObjectStore("bundles",{keyPath:"key"}),o.objectStoreNames.contains("images")||o.createObjectStore("images",{keyPath:"key"})},e.onsuccess=()=>i(e.result),e.onerror=()=>{Ee=null,i(null)},e.onblocked=()=>{Ee=null,i(null)}}catch{Ee=null,i(null)}}),Ee):Promise.resolve(null)}async function Ur(t,n){if(!t||!Fe(n))return null;if(Qt.has(t))return Qt.get(t);let i=await mn(n);return i?new Promise(e=>{try{let s=i.transaction("images","readonly").objectStore("images").get(t);s.onsuccess=()=>{let r=s.result;if(!r||!r.blob)return e(null);let p=Bt(n),f=p&&p.URL||URL;if(!f||typeof f.createObjectURL!="function")return e(null);let l=f.createObjectURL(r.blob);Qt.set(t,l),e(l)},s.onerror=()=>e(null)}catch{e(null)}}):null}async function ta(t,n){try{let i=Bt(n),e=i&&i.crypto&&i.crypto.subtle||typeof crypto<"u"&&crypto.subtle;if(!e||typeof e.digest!="function")return null;let o=await e.digest("SHA-256",t);return Array.from(new Uint8Array(o)).map(s=>s.toString(16).padStart(2,"0")).join("")}catch{return null}}async function Ao(t){let n=new Map,i=await mn(t);return i?new Promise(e=>{try{let s=i.transaction("images","readonly").objectStore("images").getAll();s.onsuccess=()=>{(Array.isArray(s.result)?s.result:[]).forEach(p=>{p&&p.key&&n.set(p.key,{sha256:String(p.sha256||"").toLowerCase(),size:Number(p.size)||0})}),e(n)},s.onerror=()=>e(n)}catch{e(n)}}):n}async function qo(t,n){if(!t)return!1;let i=await mn(n);return i?new Promise(e=>{try{let o=i.transaction("images","readwrite");o.objectStore("images").delete(t),o.oncomplete=()=>e(!0),o.onerror=()=>e(!1)}catch{e(!1)}}):!1}async function ea(t,n){let i=await mn(n);if(!i||!t||!t.key||!t.blob)return!1;let e=Bt(n);if(Qt.has(t.key)){let o=Qt.get(t.key);Qt.delete(t.key);try{(e&&e.URL||URL).revokeObjectURL(o)}catch{}}return new Promise(o=>{try{let s=i.transaction("images","readwrite"),r=s.objectStore("images");r.put(t);let p=()=>{let f=r.getAll();f.onsuccess=()=>{let l=Array.isArray(f.result)?f.result:[];l.length>Ti&&(l.sort((y,B)=>(y.at||0)-(B.at||0)),l.slice(0,l.length-Ti).forEach(y=>{y&&y.key&&r.delete(y.key)}))}};if(typeof r.count=="function"){let f=r.count();f.onsuccess=()=>{(Number(f.result)||0)>Ti&&p()}}else p();s.oncomplete=()=>o(!0),s.onerror=()=>o(!1)}catch{o(!1)}})}async function Mo(t,n,i){if(!t||!n||!/^https?:\/\//i.test(n)||!Fe(i))return;let e=Bt(i),o=pn(e);if(o)try{let s=await o(n,{mode:"cors",credentials:"omit"});if(!s||!s.ok)return;let r=await s.blob();if(!r||r.size<16||r.size>4*1024*1024)return;let p="";if(typeof r.arrayBuffer=="function"){let f=await ta(await r.arrayBuffer(),e);f&&(p=f)}await ea({key:t,blob:r,sha256:p,url:n,size:r.size,at:Date.now()},e)}catch{}}function na(t,n,i){let e=t.raw?`${t.prefix}${cn}/main/${n}`:`${t.prefix}${cn}@main/${n}`;return i?`${e}?t=${Date.now()}`:e}async function zo(t){let n=Bt(t),i=pn(n);if(!i)return null;let o=(await Promise.all(Ii.map(async(p,f)=>{let l=typeof AbortController=="function"?new AbortController:null,y=l?setTimeout(()=>l.abort(),4500):0;try{let B=await i(na(p,Co,!0),{cache:"no-store",credentials:"omit",signal:l?l.signal:void 0});if(clearTimeout(y),!B||!B.ok)return null;let $=await B.json();if($&&$.schema===1&&$.repo===cn&&Array.isArray($.files)&&$.files.length>0)return{idx:f,version:String($.version||""),builtAt:Number($.builtAt)||0,count:$.files.length,files:$.files,host:p}}catch{clearTimeout(y)}return null}))).filter(Boolean);if(!o.length)return null;o.sort((p,f)=>f.builtAt-p.builtAt||p.idx-f.idx);let s=o[0],r=o.filter(p=>p.builtAt===s.builtAt&&p.version===s.version&&p.count===s.count).map(p=>p.host);return{version:s.version,builtAt:s.builtAt,files:s.files,preferredHost:s.host,preferredHosts:r}}async function To(t,n={}){let{onProgress:i=null,signal:e=null}=n,o=Bt(t),s=pn(o);if(!s)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"当前环境无 fetch"};let r=await zo(o);if(!r)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"素材清单暂不可达"};let p=r.files.length,f=Array.isArray(r.preferredHosts)&&r.preferredHosts.length?r.preferredHosts:[r.preferredHost],l=new Set(f.map(w=>w.prefix)),y=f.concat(Ii.filter(w=>!l.has(w.prefix))),B=await Ao(o),$=[],H=0,X=0,G=0;for(let w of r.files){if(!w||!w.file||!/^[0-9a-f]{64}$/i.test(String(w.sha256||""))||!(Number(w.bytes)>0)){G+=1;continue}let C=String(w.sha256).toLowerCase(),k=B.get(w.file);k&&k.sha256&&k.sha256===C?H+=1:$.push({file:w.file,bytes:Number(w.bytes),sha256:C})}let Y=H+G,J=()=>{typeof i=="function"&&i({done:Y,total:p,skipped:H,downloaded:X,failed:G})};J();let K=0,Z=4,u=async()=>{for(;K<$.length;){if(e&&e.aborted)return;let w=$[K++],C=!1;for(let k of y){if(e&&e.aborted)return;let h=na(k,ji+w.file,!1),S=typeof AbortController=="function"?new AbortController:null,j=()=>{S&&S.abort()};e&&typeof e.addEventListener=="function"&&e.addEventListener("abort",j,{once:!0});let R=S?setTimeout(()=>S.abort(),1e4):0;try{let g=await s(h,{mode:"cors",credentials:"omit",signal:S?S.signal:void 0});if(clearTimeout(R),!g||!g.ok)continue;let z=await g.arrayBuffer(),L=new Uint8Array(z);if(L.byteLength!==w.bytes)continue;let A=await ta(L,o);if(A!==null&&A!==w.sha256)continue;let E=o&&o.Blob||Blob,O=new E([L],{type:"image/webp"});if(await ea({key:w.file,blob:O,sha256:w.sha256,url:h,size:L.byteLength,at:Date.now()},o)){C=!0;break}}catch{clearTimeout(R)}finally{e&&typeof e.removeEventListener=="function"&&e.removeEventListener("abort",j)}}C?X+=1:G+=1,Y+=1,J()}};if($.length>0&&!(e&&e.aborted)){let w=[];for(let C=0;C<Math.min(Z,$.length);C++)w.push(u());await Promise.all(w)}let m=!!(e&&e.aborted);return{ok:!m&&G===0,total:p,skipped:H,downloaded:X,failed:G,aborted:m,version:r.version}}function re(t,n,i={}){let{额外备用:e=[],回调失败:o=null,回调成功:s=null,win:r=null}=i;if(!t)return;let p=Lo(n,e,r);if(!p.length){typeof o=="function"&&o();return}let f=Bi(n)||String(n),l=0,y=!1,B=!1,$=!1,H=String(Date.now())+":"+Math.random().toString(36).slice(2,7);t._dmkImgTok=H;let X=()=>{t._dmkImgTok!==H||$||($=!0,typeof o=="function"&&o())},G=()=>{if(!(t._dmkImgTok!==H||$)){if(l+=1,l<p.length){t.src=p[l];return}if(!B&&Fe(r)){B=!0,Ur(f,r).then(Y=>{t._dmkImgTok!==H||$||(Y?(y=!0,t.src=Y):X())});return}X()}};if(t.onerror=()=>{if(!(t._dmkImgTok!==H||$)){if(y){if(y=!1,Qt.delete(f),qo(f,r),B){X();return}B=!0,l=0,t.src=p[0];return}G()}},t.onload=()=>{t._dmkImgTok===H&&($=!0,typeof s=="function"&&s(t.src),!y&&/^https?:\/\//i.test(String(t.src||""))&&Fe(r)&&Mo(f,t.src,r))},Fe(r)&&!Xn(r)){let Y=Qt.get(f);if(Y){y=!0,t.src=Y;return}if(Jr(r)){Ur(f,r).then(J=>{t._dmkImgTok!==H||$||(J?(y=!0,t.src=J):(B=!0,t.src=p[0]))});return}}t.src=p[0]}async function _o(t){let n=Bt(t),i=pn(n);if(!i)return{ok:!1,status:0,error:"当前环境无 fetch"};let e=typeof AbortController=="function"?new AbortController:null,o=e?setTimeout(()=>e.abort(),3500):0;try{let s=await i(Ni(_i+"world-s.webp",n),{method:"HEAD",cache:"no-store",credentials:"same-origin",signal:e?e.signal:void 0});clearTimeout(o);let r=String(s&&s.headers&&typeof s.headers.get=="function"&&s.headers.get("content-type")||"").toLowerCase();return s&&s.ok&&r.includes("text/html")?{ok:!1,status:s.status||0,error:"返回了 HTML 页面（可能未放置文件或被登录拦截）"}:{ok:!!(s&&s.ok),status:s&&s.status||0}}catch(s){return clearTimeout(o),{ok:!1,status:0,error:String(s&&s.message||s)}}}async function jo(t,n){let i=Bt(n),e=pn(i);if(!e)return null;let s=(await Promise.all(Ii.map(async(p,f)=>{let l=p.raw?`${p.prefix}${t}/main/dist/manifest.json?t=${Date.now()}`:`${p.prefix}${t}@main/dist/manifest.json?t=${Date.now()}`,y=typeof AbortController=="function"?new AbortController:null,B=y?setTimeout(()=>y.abort(),4e3):0;try{let $=await e(l,{cache:"no-store",credentials:"omit",signal:y?y.signal:void 0});if(clearTimeout(B),!$||!$.ok)return null;let H=await $.json(),X=H&&H.artifacts&&H.artifacts.manfan;if(H&&H.schema===1&&H.repo===t&&X&&/^[0-9a-f]{64}$/i.test(String(X.sha256||"")))return{idx:f,version:String(H.version||""),sha256:String(X.sha256).toLowerCase(),bytes:Number(X.bytes)||0,builtAt:Number(H.builtAt)||0,host:p.prefix}}catch{clearTimeout(B)}return null}))).filter(Boolean);if(!s.length)return null;s.sort((p,f)=>f.builtAt-p.builtAt||p.idx-f.idx);let r=s[0];return{version:r.version,sha256:r.sha256,bytes:r.bytes,builtAt:r.builtAt,host:r.host}}async function No(t){let n=Bt(t),i=n&&n.__DMK_VERSIONS__||{},e=[];for(let o of Wr){let s=i[o.repo]||null,r=await jo(o.repo,n),p="unreachable";r&&(!s||!s.sha256?p="unknown-local":String(s.sha256).toLowerCase()===r.sha256?p="latest":p="update"),e.push({repo:o.repo,label:o.label,localVersion:s?String(s.version||"未知"):"未登记",localSha:s&&s.sha256?String(s.sha256).slice(0,7):"—",localSource:s?String(s.source||""):"",remoteVersion:r?r.version||"未知":"—",remoteSha:r?r.sha256.slice(0,7):"—",status:p})}return{ok:e.some(o=>o.status!=="unreachable"),items:e}}async function Bo(t){let n=Bt(t),i=0;Qt.forEach(o=>{try{(n&&n.URL||URL).revokeObjectURL(o),i+=1}catch{}}),Qt.clear();try{n&&n.localStorage&&["dmk:cdn:frontend","dmk:cdn:jinshouzhi","dmk:cdn:setup","dmk:cdn:mvu","dmk:cdn:zod"].forEach(o=>{n.localStorage.removeItem(o)})}catch{}let e=await mn(n);return e?(await new Promise(o=>{try{let s=e.transaction(["bundles","images"],"readwrite");s.objectStore("bundles").clear(),s.objectStore("images").clear(),s.oncomplete=()=>o(),s.onerror=()=>o()}catch{o()}}),{ok:!0,idb:!0,revoked:i}):{ok:!0,idb:!1,revoked:i}}function Un({doc:t,元素:n,提示:i,win:e}){let o=Bt(e),s=n("div","dmk-ar-box");s.style.cssText="display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;";let r=n("div","dmk-ar-hd");r.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";let p=n("b",null,"离线资源与更新");p.style.cssText="font-size:12.5px;letter-spacing:.04em;",r.appendChild(p);let f="min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;",l=n("button","dmk-ar-btn","检查更新");l.type="button",l.style.cssText=f,r.appendChild(l),s.appendChild(r);let y=n("div","dmk-ar-vers");y.style.cssText="display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;";let B=o&&o.__DMK_VERSIONS__||{},$=k=>{for(;y.firstChild;)y.removeChild(y.firstChild);if(k&&k.length){k.forEach(h=>{let S=h.status==="latest"?"已最新":h.status==="update"?`有新版 ${h.remoteVersion} (${h.remoteSha})，刷新生效`:h.status==="unknown-local"?`远端 ${h.remoteVersion} (${h.remoteSha})`:"远端不可达",j=n("div",null,`${h.label}：${h.localVersion} (${h.localSha}) · ${S}`);y.appendChild(j)});return}Wr.forEach(h=>{let S=B[h.repo],j=S?`${h.label}：${S.version||"未知"} (${String(S.sha256||"").slice(0,7)||"—"}${S.source?" · "+S.source:""})`:`${h.label}：未登记（旧版 loader 或未加载）`;y.appendChild(n("div",null,j))})};$(null),s.appendChild(y),l.addEventListener("click",async()=>{l.disabled=!0,l.textContent="检查中…";try{let k=await No(o);$(k.items);let h=k.items.some(S=>S.status==="update");typeof i=="function"&&i(h?"发现组件新版本，刷新页面即可验证切换":k.ok?"已核对远端清单":"远端清单暂不可达")}finally{l.disabled=!1,l.textContent="检查更新"}});let H=(k,h,S)=>{let j=!!k,R=n("div","dmk-ar-toggle");R.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;";let g=n("button","dmk-ar-switch");g.type="button",g.setAttribute("role","switch"),g.setAttribute("aria-label",h);let z=n("span","dmk-ar-knob"),L=()=>{g.setAttribute("aria-checked",j?"true":"false"),g.style.cssText="width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;"+(j?"background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));":"background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));"),z.style.cssText="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;"+(j?"left:20px;background:#fff;":"left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));")};g.appendChild(z),L();let A=()=>{j=!j,L(),S(j)};g.addEventListener("click",O=>{O&&typeof O.stopPropagation=="function"&&O.stopPropagation(),A()});let E=n("span",null,h);return E.style.cssText="user-select:none;line-height:1.3;",E.addEventListener("click",A),R.appendChild(g),R.appendChild(E),R},X=n("div","dmk-ar-row");X.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let G=H(Xn(o),"优先本地 /user/files/manfan/",k=>{Eo(o,k),typeof i=="function"&&i(k?"已开启本地 /user/files/manfan/ 优先，刷新生效":"已切回线上优先")}),Y=n("button","dmk-ar-btn","探测本地");Y.type="button",Y.style.cssText=f,Y.addEventListener("click",async()=>{Y.disabled=!0;let k=await _o(o);Y.disabled=!1;let h=k.ok?"探测成功：找到本地资源（HTTP "+k.status+"）":k.error||"未找到 /user/files/manfan/world-s.webp（请放到 SillyTavern/data/<用户>/user/files/manfan/）";typeof i=="function"&&i(h)}),X.appendChild(G),X.appendChild(Y),s.appendChild(X);let J=n("div","dmk-ar-row");J.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let K=H(Fe(o),"图片离线缓存（IndexedDB）",k=>{So(o,k),typeof i=="function"&&i(k?"已开启图片离线缓存":"已关闭图片离线缓存")}),Z=n("button","dmk-ar-btn","清空离线缓存");Z.type="button",Z.style.cssText=f,Z.addEventListener("click",async()=>{Z.disabled=!0,await Bo(o),Z.disabled=!1,typeof i=="function"&&i("已清空离线脚本、图片缓存与镜像测速记忆")}),J.appendChild(K),J.appendChild(Z),s.appendChild(J);let u=n("div","dmk-ar-row");u.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let m=n("span","dmk-ar-note","增量同步自 st-assets，不消耗主图床额度");m.style.cssText="font-size:11px;opacity:.78;line-height:1.4;flex:1 1 180px;min-width:0;";let w=n("button","dmk-ar-btn","一键离线缓存");w.type="button",w.style.cssText=f;let C=null;return w.addEventListener("click",async()=>{if(C){C.abort(),w.textContent="正在停止…";return}let k=typeof AbortController=="function"?new AbortController:null;C=k,w.textContent="停止缓存",m.textContent="正在读取素材清单…";try{let h=await To(o,{signal:k?k.signal:void 0,onProgress:({done:S,total:j,skipped:R,downloaded:g,failed:z})=>{m.textContent=`缓存中 ${S}/${j}（跳过 ${R}，下载 ${g}${z?`，失败 ${z}`:""}）…`}});if(h.error)m.textContent=h.error,typeof i=="function"&&i(h.error);else if(h.aborted)m.textContent=`已暂停（已下载 ${h.downloaded}，跳过 ${h.skipped}）`,typeof i=="function"&&i("已停止离线缓存，下次点会跳过已完成项");else{let S=h.failed?`缓存完成 ${h.downloaded+h.skipped}/${h.total}（失败 ${h.failed}，可重试续传）`:`已离线缓存 ${h.total}/${h.total}（下载 ${h.downloaded}，跳过 ${h.skipped}）`;m.textContent=S,typeof i=="function"&&i(S)}}finally{C=null,w.textContent="一键离线缓存"}}),u.appendChild(m),u.appendChild(w),s.appendChild(u),s}var _i,Kr,Yr,yo,wo,Ti,cn,ji,Co,Xr,Ii,Wr,Qt,Ee,Kn=Wt(()=>{Oe();_i="/user/files/manfan/",Kr="dmk:localPack",Yr="dmk:imgCache",yo="dmk-asset-cache-v1",wo=1,Ti=200,cn="azoth8010/st-assets",ji="cards/manfan/files/",Co="cards/manfan/manifest.json",Xr=["https://testingcf.jsdelivr.net/gh/","https://gcore.jsdelivr.net/gh/"],Ii=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],Wr=[{repo:"azoth8010/st-frontend",label:"前端外壳"},{repo:"azoth8010/jinshouzhi",label:"金手指"},{repo:"azoth8010/st-setup",label:"建档向导"}],Qt=new Map,Ee=null});function Wn(t){let{root:n,元素:i,清空:e}=t,o=null;function s(){o&&o.parentNode&&o.parentNode.removeChild(o),o=null}function r(p,f){s();let l=f&&typeof f.url=="string"&&f.url?f.url:"",y=l||dn(p),B=l?"":ln(p);o=i("div","dmk-lightbox"),o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label",p),o.addEventListener("click",function(Z){Z.target===o&&s()});let $=i("div","dmk-lb-card"),H=i("div","dmk-lb-hd"),X=i("div");X.appendChild(i("b",null,p));let G=[];f&&f.best&&G.push(f.best+"★"),f&&f.times&&G.push("做过 "+f.times+" 次"),f&&f.firstDate&&G.push(f.firstDate),G.length&&X.appendChild(i("small",null,G.join(" · ")));let Y=i("button","dmk-lb-x");Y.setAttribute("aria-label","关闭大图");let J=i("span");J.style.display="inline-flex",J.innerHTML=Io,J.firstChild&&Y.appendChild(J.firstChild),Y.addEventListener("click",s),H.appendChild(X),H.appendChild(Y);let K=i("div","dmk-lb-img");if(y||B){let Z=i("img");Z.alt=p,Z.decoding="async",re(Z,y||B,{额外备用:B?[B]:[],回调失败:function(){e(K),K.appendChild(i("div","dmk-lb-err","原图加载失败"))}}),K.appendChild(Z)}else K.appendChild(i("div","dmk-lb-err","暂无对应菜图"));$.appendChild(H),$.appendChild(K),o.appendChild($),n.appendChild(o)}return{开灯箱:r,关灯箱:s,已开:function(){return!!o}}}function Zn(t){let{win:n,容器:i,状态:e,请求渲染:o,切页:s,元素:r,清空:p,开灯箱:f}=t;function l(u,m,w){let C=r("div","dmk-rh"),k=r("h3",w?"is-"+w:"",u);return C.appendChild(k),m!=null&&m!==""&&C.appendChild(r("small",null,m)),C}function y(u,m,w){let C=r("div","dmk-row");return u!=null&&C.appendChild(r("span","k",u)),C.appendChild(r("span",w||"v",m===""||m===null||m===void 0?"—":m)),C}function B(u,m,w){let C=r("div","dmk-mtabs");return u.forEach(function(k){let h=r("button","dmk-mtab",k);h.setAttribute("aria-selected",String(m===k)),h.addEventListener("click",function(){w(k)}),C.appendChild(h)}),C}function $(u){let m=["体魄","敏捷","学识","洞察","意志","魅力"],w=m.map(function(g){let z=Number(u&&u[g]);return isFinite(z)?z:0}),C=120,k=78;function h(g,z){let L=(-90+g*60)*Math.PI/180,A=k*Math.max(0,Math.min(100,z))/100;return[C+Math.cos(L)*A,C+Math.sin(L)*A]}let S='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(g){let z=m.map(function(L,A){let E=h(A,g);return E[0].toFixed(1)+","+E[1].toFixed(1)}).join(" ");S+='<polygon points="'+z+'" fill="none" stroke="var('+(g===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),m.forEach(function(g,z){let L=h(z,100);S+='<line x1="'+C+'" y1="'+C+'" x2="'+L[0].toFixed(1)+'" y2="'+L[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let j=w.map(function(g,z){let L=h(z,g);return L[0].toFixed(1)+","+L[1].toFixed(1)}).join(" ");S+='<polygon points="'+j+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',w.forEach(function(g,z){let L=h(z,g);S+='<rect x="'+(L[0]-3.5).toFixed(1)+'" y="'+(L[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+L[0].toFixed(1)+" "+L[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),m.forEach(function(g,z){let L=(-90+z*60)*Math.PI/180,A=C+Math.cos(L)*(k+20),E=C+Math.sin(L)*(k+20),O=Math.abs(Math.cos(L))<.2?"middle":Math.cos(L)>0?"start":"end";S+='<text x="'+A.toFixed(1)+'" y="'+(E+4).toFixed(1)+'" text-anchor="'+O+'" font-size="13" font-weight="700" fill="var(--ink)">'+g+"</text>"}),S+="</svg>";let R=r("div","dmk-radar");return R.innerHTML=S,R}function H(u,m,w,C,k){let h=r("div","dmk-vt "+(C||"")),S=r("span","lb",u);k&&S.appendChild(r("em","w","低"));let j=r("span","tr"),R=r("i");R.style.width=(w>0?Math.max(0,Math.min(100,m/w*100)):0)+"%",j.appendChild(R);let g=r("span","n",Math.max(0,Math.round(m))+"/"+Math.max(0,Math.round(w)));return h.appendChild(S),h.appendChild(j),h.appendChild(g),h}function X(u){let m=Vn(u);if(!m)return r("div","dmk-avatar",String(u).slice(0,1));let w=r("div","dmk-avatar"),C=r("img");return C.alt=u,C.loading="lazy",C.decoding="async",re(C,m,{回调失败:function(){w.textContent=String(u).slice(0,1)},win:n}),w.appendChild(C),w}function G(u){let m=u.玩家,w=m.生命;i.appendChild(B(["状态","装备·技能","里程碑"],e.手机玩家页,function(_){e.手机玩家页=_,i.scrollTop=0,o()}));let C=r("div","dmk-pl"),k=r("div","dmk-zone dmk-pl-id"+(e.手机玩家页!=="状态"?" dmk-hide-m":""));k.appendChild(l("档案",zn(u.世界.时刻))),k.appendChild(y("种族",m.身份.种族+(m.身份.年龄?" · "+m.身份.年龄+" 岁":""))),k.appendChild(y("战斗",m.身份.战斗职业)),k.appendChild(y("生活",m.身份.生活职业)),m.身份.副业&&k.appendChild(y("副业",m.身份.副业)),k.appendChild(y("金钱",m.金钱+" G","val")),m.欲念&&k.appendChild(y("欲念",m.欲念)),k.appendChild(y("位置",Er(u.世界)+(u.世界.天气?" · "+u.世界.天气:"")));let h=r("div","dmk-vt-list"),S=w.最大HP>0&&w.当前HP/w.最大HP<.3;h.appendChild(H("HP",w.当前HP,w.最大HP,S?"low":"hp",S)),w.最大MP>0&&h.appendChild(H("MP",w.当前MP,w.最大MP,"mp",!1)),h.appendChild(H("饱食",u.饱食度,100,u.饱食度<30?"low":"ok",u.饱食度<30)),h.appendChild(H("士气",u.士气,100,u.士气<30?"low":"ok",u.士气<30)),k.appendChild(h);let j=r("div","dmk-zone dmk-pl-ail"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),R=m.状态.异常||{},g=Object.keys(R);m.状态.体虚&&g.unshift("体虚"),j.appendChild(l("状态异常",Object.keys(R).length+" / 8"+(m.状态.体虚?" · 含体虚":"")));let z=r("div","dmk-chips");g.length?g.forEach(function(_){let F=R[_]||{},mt=r("span","dmk-chip");mt.setAttribute("data-lv",_==="体虚"?"0":String(F.级||1)),mt.appendChild(r("b",null,_+(_!=="体虚"&&F.级>1?"·"+F.级+"级":""))),F.部位&&mt.appendChild(r("span","cp",F.部位)),F.剩余&&mt.appendChild(r("span","cr",F.剩余)),z.appendChild(mt)}):z.appendChild(r("span","dmk-empty","没有异常")),j.appendChild(z);let L=r("section","dmk-slip dmk-pl-stats"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),A=Object.keys(m.属性),E=0,O="",it=-1;A.forEach(function(_){let F=Number(m.属性[_])||0;E+=F,F>it&&(it=F,O=_)}),L.appendChild(l("六维星盘","合计 "+E,"red")),L.appendChild($(m.属性));let bt=r("div","dmk-grid");if(A.forEach(function(_){let F=r("div","dmk-cell");F.appendChild(r("span","n",_)),F.appendChild(r("b","q",m.属性[_])),bt.appendChild(F)}),L.appendChild(bt),O){let _=r("div","dmk-stat-meta");_.appendChild(r("span",null,"当前擅长")),_.appendChild(r("b",null,O+" "+it)),L.appendChild(_)}let tt=r("div","dmk-pl-right"),et=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));et.appendChild(l("装备","","teal")),["武器","防具","饰品"].forEach(function(_){let F=m.装备[_],mt=F&&m.背包[F],Ct=r("div","dmk-row");Ct.appendChild(r("span","k",_)),Ct.appendChild(r("span","v",F||"空")),mt&&mt.品质&&Ct.appendChild(r("span","dmk-tag",mt.品质)),et.appendChild(Ct)});let nt=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));nt.appendChild(l("技能",m.技能.length+" 项")),m.技能.length?m.技能.forEach(function(_){let F=r("div","dmk-row");F.appendChild(r("span","v",_.name||"—")),_.source&&F.appendChild(r("span","k",_.source)),F.appendChild(r("span","val","+"+(_.value||0))),nt.appendChild(F)}):nt.appendChild(r("div","dmk-empty","还没有技能"));let ct=u.世界.里程碑||{},P=$i.filter(function(_){return ct[_[0]]===!0}).length,Q=r("div","dmk-zone"+(e.手机玩家页!=="里程碑"?" dmk-hide-m":""));Q.appendChild(l("里程碑",P+" / "+$i.length,"red")),$i.forEach(function(_){let F=ct[_[0]]===!0,mt=r("div","dmk-mile");F&&mt.setAttribute("data-done","1"),mt.appendChild(r("span","code",_[0])),mt.appendChild(r("span","tx",_[1])),F&&mt.appendChild(r("span","dmk-seal","达成")),Q.appendChild(mt)}),tt.appendChild(et),tt.appendChild(nt),tt.appendChild(Q),C.appendChild(k),C.appendChild(j),C.appendChild(L),C.appendChild(tt),i.appendChild(C)}function Y(u){let m=u.玩家.背包,w=Object.keys(m),C=r("div","dmk-bag-grid"),k=w.filter(function(g){return m[g]&&m[g].type==="食材"}),h=w.filter(function(g){return!(m[g]&&m[g].type==="食材")}),S=r("section","dmk-zone");if(S.appendChild(l("行囊物品",h.length+" 件")),!h.length)S.appendChild(r("div","dmk-empty","没有其他物品"));else{let g=r("div","dmk-bag-list");h.forEach(function(z){let L=m[z]||{},A=r("div","dmk-item");L.type&&A.setAttribute("data-type",L.type);let E=r("span","nm",z);L.品质&&E.appendChild(r("span","dmk-tag",L.品质)),A.appendChild(E),L.type&&A.appendChild(r("span","tp",L.type)),A.appendChild(r("span","qt","×"+(L.qty||0))),g.appendChild(A)}),S.appendChild(g)}let j=r("section","dmk-slip");if(j.appendChild(l("食材存量",k.length+" 种","teal")),!k.length)j.appendChild(r("div","dmk-empty","背包里没有食材"));else{let g=r("div","dmk-bag-list");k.forEach(function(z){let L=m[z]||{},A=r("div","dmk-item");A.setAttribute("data-type","食材"),A.appendChild(r("span","nm",z)),A.appendChild(r("span","qt","×"+(L.qty||0))),g.appendChild(A)}),j.appendChild(g)}let R=r("div","dmk-bag-gold");if(R.appendChild(r("span","k","金钱")),R.appendChild(r("span","val",u.玩家.金钱+" G")),j.appendChild(R),k.length){let g=r("button","dmk-btn dmk-bag-act","去料理台 →");g.addEventListener("click",function(){s("料理")}),j.appendChild(g)}C.appendChild(S),C.appendChild(j),i.appendChild(C)}function J(u){let m=e.地图视图!=="世界";i.appendChild(B(["地图","编年","传闻·委托"],e.手机世界页,function(b){e.手机世界页=b,i.scrollTop=0,o()}));let w=r("div","dmk-wd-top"+(e.手机世界页!=="地图"?" dmk-hide-m":"")),C=r("div","dmk-map-shell"),k=r("div","dmk-rh");k.appendChild(r("h3","",m?"迷宫剖面":"世界地图"));let h=r("div","dmk-maptools"),S=r("span","dmk-zoom"),j=r("button","dmk-zoom-btn","−");j.title="缩小地图",j.setAttribute("aria-label","缩小地图");let R=r("span","dmk-zoom-lvl",e.地图缩放+"%"),g=r("button","dmk-zoom-btn","+");g.title="放大地图",g.setAttribute("aria-label","放大地图");let z=r("button","dmk-zoom-btn","1:1");z.title="重置地图缩放",z.setAttribute("aria-label","重置地图缩放"),S.appendChild(j),S.appendChild(R),S.appendChild(g),S.appendChild(z),h.appendChild(S);let L=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(b){let N=r("button","dmk-sub",b[1]);N.setAttribute("aria-selected",String(e.地图视图===b[0])),N.addEventListener("click",function(){e.地图视图=b[0],e.地图缩放=100,e.选中地点=null,o()}),L.appendChild(N)}),h.appendChild(L),k.appendChild(h),C.appendChild(k);let A=m?ie.迷宫:ie.世界,E=r("div","dmk-mapwrap"+(m?" is-maze":"")),O=r("div","dmk-map-inner");O.style.width=e.地图缩放+"%";let it=r("img");it.alt=m?"迷宫剖面":"世界地图",it.loading="eager",it.decoding="async",it.draggable=!1;let bt=(A.备用||[]).concat(m?[Mi.迷宫]:[Mi.世界]);re(it,A.路径,{额外备用:bt,回调失败:function(){it.parentNode&&it.parentNode.removeChild(it),O.appendChild(r("div","dmk-diag","底图加载失败。检查网络、图床或本地 /user/files/manfan/。"))},win:n}),O.appendChild(it);function tt(b){let N=Math.max(100,Math.min(400,Math.round(b))),yt=E.scrollWidth||1,x=E.scrollHeight||1,ot=E.clientWidth?(E.scrollLeft+E.clientWidth/2)/yt:.5,ft=E.clientHeight?(E.scrollTop+E.clientHeight/2)/x:.5;e.地图缩放=N,O.style.width=N+"%",R.textContent=N+"%",j.disabled=N<=100,g.disabled=N>=400,z.disabled=N===100;let lt=function(){if(N===100){E.scrollLeft=0,E.scrollTop=0;return}E.scrollLeft=Math.max(0,ot*(E.scrollWidth||0)-E.clientWidth/2),E.scrollTop=Math.max(0,ft*(E.scrollHeight||0)-E.clientHeight/2)};typeof n.requestAnimationFrame=="function"?n.requestAnimationFrame(lt):setTimeout(lt,0)}j.disabled=e.地图缩放<=100,g.disabled=e.地图缩放>=400,z.disabled=e.地图缩放===100,j.addEventListener("click",function(b){b.stopPropagation(),tt(e.地图缩放-25)}),g.addEventListener("click",function(b){b.stopPropagation(),tt(e.地图缩放+25)}),z.addEventListener("click",function(b){b.stopPropagation(),tt(100)}),E.addEventListener("wheel",function(b){b.ctrlKey||b.deltaY>0&&e.地图缩放<=100||(b.preventDefault(),b.stopPropagation(),tt(e.地图缩放+(b.deltaY<0?25:-25)))},{passive:!1});let et=0;E.addEventListener("touchstart",function(b){b.touches&&b.touches.length===2&&(et=Math.hypot(b.touches[0].clientX-b.touches[1].clientX,b.touches[0].clientY-b.touches[1].clientY))},{passive:!1}),E.addEventListener("touchmove",function(b){if(b.touches&&b.touches.length===2&&et>0){let N=Math.hypot(b.touches[0].clientX-b.touches[1].clientX,b.touches[0].clientY-b.touches[1].clientY),yt=(N-et)/et*100;Math.abs(yt)>4&&(b.preventDefault(),tt(e.地图缩放+yt),et=N)}},{passive:!1}),E.addEventListener("touchend",function(){et=0});function nt(){if(e.选中地点)return e.选中地点;if(m){let N=ie.迷宫.层带.filter(function(yt){return yt.深度===u.世界.深度})[0]||ie.迷宫.层带[0];return{名:N.名,说明:"对应深度："+String(N.深度),魔物:N.魔物||""}}let b=ie.世界.节点.filter(function(N){return N.id===u.世界.位置.大区域})[0]||ie.世界.节点[0];return{名:b.id,说明:b.注||"",魔物:""}}let ct=r("aside","dmk-slip dmk-detail");function P(b){p(ct),ct.appendChild(l(b.名,"当前："+(m?en[u.世界.深度]||"地面":u.世界.位置.大区域||"未定"),"red")),ct.appendChild(r("p",null,b.说明||"")),b.魔物&&ct.appendChild(r("div","mob","关键魔物："+b.魔物));let N=r("button","dmk-btn","前往此处 →");N.setAttribute("aria-label","把前往"+b.名+"填进输入框"),Ce(N,function(){xi("前往:"+b.名,800)&&$e(Tr(b.名),{提示:"已把「前往"+b.名+"」填进输入框，检查后按发送"})}),ct.appendChild(N)}m?ie.迷宫.层带.forEach(function(b){let N=r("button","dmk-band"+(b.深度===u.世界.深度?" dmk-here":""));N.style.top=b.y0+"%",N.style.height=b.y1-b.y0+"%",N.setAttribute("aria-label",b.名),N.appendChild(r("span",null,b.名)),Ce(N,function(){e.选中地点={名:b.名,说明:"对应深度："+String(b.深度),魔物:b.魔物||""},P(e.选中地点)}),O.appendChild(N)}):ie.世界.节点.forEach(function(b){let N=r("button","dmk-node"+(b.id===u.世界.位置.大区域?" dmk-here":""));N.style.left=b.x+"%",N.style.top=b.y+"%",N.title=b.id,N.setAttribute("aria-label",b.id),Ce(N,function(){e.选中地点={名:b.id,说明:b.注||"",魔物:""},P(e.选中地点)}),O.appendChild(N)}),P(nt()),E.appendChild(O),C.appendChild(E),w.appendChild(C),w.appendChild(ct),i.appendChild(w);let Q=r("div","dmk-wd-info"+(e.手机世界页==="地图"?" dmk-hide-m":"")),_=u.世界,F=r("section","dmk-zone"+(e.手机世界页!=="编年"?" dmk-hide-m":""));F.appendChild(l("世界编年","成长度 "+_.成长度+" / 5","teal")),F.appendChild(y("迷宫之主",_.迷宫之主)),F.appendChild(y("君主",_.君主)),F.appendChild(y("营地",_.营地));let mt=Object.keys(_.节点).filter(function(b){return _.节点[b]&&_.节点[b].状态!=="未触及"});mt.length?mt.forEach(function(b){let N=_.节点[b],yt=N.状态===!0?"已发生":N.状态===!1?"未发生":N.状态==="changed"?"走法不同":"未触及";F.appendChild(y(b,yt+(N.路径?" · "+N.路径:"")))}):F.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(_.账本||{}).forEach(function(b){let N=_.账本[b]||{};F.appendChild(y(b,(N.连锁||"")+(N.涉及节点&&N.涉及节点.length?" ["+N.涉及节点.join(" ")+"]":"")))});let _t=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Pt=(_.传闻||[]).filter(Boolean);_t.appendChild(l("传闻",Pt.length+" / 4")),Pt.length?Pt.forEach(function(b){_t.appendChild(r("div","dmk-quote",b))}):_t.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let Dt=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),It=Object.keys(u.委托||{});Dt.appendChild(l("委托",It.length+" 项","red")),It.length?It.forEach(function(b){let N=u.委托[b]||{},yt=r("div","dmk-quest"),x=r("div","t");x.appendChild(r("span",null,b)),N.状态&&x.appendChild(r("span",N.状态==="进行中"?"dmk-seal":"dmk-tag",N.状态));let ot=[N.委托人,N.目标,N.报酬,N.期限].filter(Boolean);yt.appendChild(x),ot.length&&yt.appendChild(r("div","s",ot.join(" · "))),Dt.appendChild(yt)}):Dt.appendChild(r("div","dmk-empty","没有在进行的委托。")),Q.appendChild(F),Q.appendChild(_t),Q.appendChild(Dt),i.appendChild(Q)}function K(u){let m=u.在场||{},w=Object.keys(m);if(w.length){let h=r("section","dmk-rel-sec");h.appendChild(l("此刻在场",w.length+" 人","red"));let S=r("div","dmk-rel-grid"+(w.length===1?" is-solo":""));w.forEach(function(j){let R=m[j]||{},g=(u.人物||{})[j],z=r("div","dmk-who is-here");z.appendChild(X(j));let L=r("div","info"),A=r("div","nm");if(A.appendChild(r("span",null,j)),g){let E=Number(g.好感||0);A.appendChild(r("span","aff"+(E<0?" neg":""),(E>=0?"+":"")+E+(g.同行?" · 同行":"")))}L.appendChild(A),R.此刻状态&&L.appendChild(r("div","rel",R.此刻状态)),R.心声&&L.appendChild(r("div","rel","「"+R.心声+"」")),z.appendChild(L),S.appendChild(z)}),h.appendChild(S),i.appendChild(h)}let C=Object.keys(u.人物||{}),k=r("section","dmk-rel-sec");if(k.appendChild(l("已结识",C.length+" 人","teal")),!C.length)k.appendChild(r("div","dmk-empty","还没认识谁"));else{let h=r("div","dmk-rel-grid"+(C.length===1?" is-solo":""));C.sort(function(S,j){let R=m[S]?1:0,g=m[j]?1:0;return R!==g?g-R:(u.人物[j].好感||0)-(u.人物[S].好感||0)}).forEach(function(S){let j=u.人物[S]||{},R=Number(j.好感||0),g=r("div","dmk-who");g.appendChild(X(S));let z=r("div","info"),L=r("div","nm"),A=r("span",null,S);m[S]&&A.appendChild(r("span","dmk-here-tag","在场")),L.appendChild(A),L.appendChild(r("span","aff"+(R<0?" neg":""),(R>=0?"+":"")+R+(j.同行?" · 同行":""))),z.appendChild(L),j.身份&&z.appendChild(r("div","rel",j.身份)),j.关系&&z.appendChild(r("div","rel",j.关系)),j.欲念&&z.appendChild(r("div","rel","欲念："+j.欲念)),g.appendChild(z),h.appendChild(g)}),k.appendChild(h)}i.appendChild(k)}function Z(u){i.appendChild(B(["灶台","图鉴"],e.手机料理页,function(A){e.手机料理页=A,i.scrollTop=0,o()}));let m=Object.keys(u.玩家.背包).filter(function(A){let E=u.玩家.背包[A];return E&&E.type==="食材"&&Number(E.qty)>0}),w=r("div","dmk-ck-top"+(e.手机料理页!=="灶台"?" dmk-hide-m":"")),C=r("section","dmk-slip");if(C.appendChild(l("灶台","","red")),!m.length)C.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),w.appendChild(C);else{let A=function(Q,_,F){let mt=r("div","dmk-field");mt.appendChild(r("label",null,Q));let Ct=r("select");return Ct.setAttribute("aria-label",Q),_.forEach(function(_t){let Pt=r("option",null,_t);Pt.value=_t,Ct.appendChild(Pt)}),Ct.value=_.includes(F)?F:_[0]||"",mt.appendChild(Ct),C.appendChild(mt),Ct},et=function(){let Q=Object.create(null);return E.value&&(Q[E.value]=1),O.value&&O.value!=="无"&&(Q[O.value]=(Q[O.value]||0)+1),Q},nt=function(){e.灶台主材=E.value,e.灶台辅材=O.value,e.灶台做法=it.value;let Q=Mr({主材:E.value,辅材:O.value==="无"?[]:[O.value],做法:it.value,消耗:et()});return bt.textContent=Q||"选好主材与做法后显示线索行。",tt.disabled=!Q,Q},E=A("主材",m,e.灶台主材||m[0]),O=A("辅材",["无"].concat(m),e.灶台辅材||"无"),it=A("做法",fe,e.灶台做法||fe[0]),bt=r("div","dmk-cook-preview"),tt=r("button","dmk-btn","填进输入框 →");tt.setAttribute("aria-label","把这次做菜写进玩家输入框"),[E,O,it].forEach(function(Q){Q.addEventListener("change",nt)}),nt(),Ce(tt,function(){let Q=nt();!Q||!xi("做菜:"+Q,800)||$e(Q,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"})}),C.appendChild(bt),C.appendChild(tt),C.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),w.appendChild(C);let ct=zr(m,fe),P=r("section","dmk-zone");P.appendChild(l("原作菜推荐","点选即填 · "+ct.length+" 道（也可自由搭配原创菜）")),ct.length?ct.forEach(function(Q){let _=r("button","dmk-can"),F=r("div");F.appendChild(r("b",null,Q.菜名)),F.appendChild(r("span",null,Q.主材+" · "+Q.做法)),_.appendChild(F),_.appendChild(r("em",null,"选用 →")),_.addEventListener("click",function(){e.灶台主材=Q.主材,e.灶台做法=Q.做法,o()}),P.appendChild(_)}):P.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),w.appendChild(P)}i.appendChild(w);let k=r("section","dmk-zone"+(e.手机料理页!=="图鉴"?" dmk-hide-m":""));k.style.marginTop="18px";let h=Ar(),S=u.料理.图鉴.原作||{},j=h.filter(function(A){return!!S[A]}).length;k.appendChild(l("原作菜单图鉴",j+" / "+h.length,"teal"));let R=r("div","dmk-dish-grid");h.forEach(function(A,E){let O=S[A],it=r(O?"button":"div","dmk-dish"+(O?" done":""));if(O){it.type="button",it.setAttribute("aria-label","查看"+A+"大图");let tt=ln(A),et=dn(A);if(tt||et){let nt=r("span","dmk-dish-pic"),ct=r("img");ct.alt=A,ct.loading="lazy",ct.decoding="async",re(ct,tt||et,{额外备用:tt&&et&&tt!==et?[et]:[],回调失败:function(){nt.classList.add("is-err")},win:n}),nt.appendChild(ct),it.appendChild(nt)}it.addEventListener("click",function(){f(A,O)})}let bt=r("span","dmk-dish-meta");bt.appendChild(r("span","no",String(E+1).padStart(2,"0"))),bt.appendChild(r("span","nm",A)),O?bt.appendChild(r("span","st",(O.best||1)+"★")):bt.appendChild(r("span","lk","未解锁")),it.appendChild(bt),R.appendChild(it)}),k.appendChild(R);let g=u.料理.图鉴.原创||{},z=Object.keys(g),L=r("div","dmk-zone");L.style.marginTop="20px",L.appendChild(l("原创菜",z.length+" 道")),z.length?z.forEach(function(A){let E=g[A]||{},O=E.配方||{},it=[];if(E.best&&it.push(E.best+"★"),O.主材){let bt=Array.isArray(O.辅材)&&O.辅材.length?"（辅："+O.辅材.join("、")+"）":"";it.push(O.主材+(O.做法?" · "+O.做法:"")+bt)}it.push("做过 "+(E.times||0)+" 次"),E.firstDate&&it.push("首作 "+E.firstDate),L.appendChild(y(A,it.join(" · ")))}):L.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),k.appendChild(L),i.appendChild(k)}return{渲染页:function(u,m){u==="玩家"?G(m):u==="背包"?Y(m):u==="世界"?J(m):u==="关系"?K(m):Z(m)},页玩家:G,页背包:Y,页世界:J,页关系:K,页料理:Z,标头:l,行:y}}var fn,$i,Io,Yn,Qn=Wt(()=>{nn();an();Oe();Kn();fn=["玩家","背包","世界","关系","料理"],$i=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],Io='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Yn=`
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
`});var ia,ra=Wt(()=>{ia=`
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
`});var Rt,Di,Hi,aa,Jt,Jn,oa,sa,la,da,Ri=Wt(()=>{Oe();Rt="dmk-immersion",Di="dmk-immersion-hide-orbs",Hi="dmk-immersion-fonts",aa={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Jt=Pe+"file/manfan/",Jn={岛:Jt+"bg-island.webp",B1:Jt+"bg-b1.webp",B2:Jt+"bg-b2.webp",B3:Jt+"bg-b3.webp",B4:Jt+"bg-b4.webp",B5:Jt+"bg-b5.webp",B6:Jt+"bg-b6.webp",黄金之乡:Jt+"bg-golden.webp",B7:Jt+"bg-b7.webp",B8:Jt+"bg-b8.webp"},oa={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},sa={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},la=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,da=`
#${Rt}{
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
#${Rt}[data-theme="light"]{color-scheme:light}
#${Rt} *{box-sizing:border-box;min-width:0}
#${Rt}[data-hidden="1"]{display:none}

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
#${Rt}[data-theme="light"] .im-backdrop img{
  opacity:.32;
  filter:saturate(.68) contrast(.94) brightness(1.18);
}
#${Rt}[data-theme="light"] .im-backdrop::after{
  background:linear-gradient(180deg,rgba(230,229,225,.30) 0%,rgba(230,229,225,.18) 46%,rgba(224,223,218,.34) 100%);
}
#${Rt}[data-theme="light"] .im-backdrop[data-bg-tone="bright"] img{
  opacity:.26;
  filter:saturate(.64) contrast(.90) brightness(1.02);
}
#${Rt}[data-theme="light"] .im-backdrop[data-bg-tone="bright"]::after{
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
#${Rt}[data-more="1"] .im-more-scrim{display:block}
#${Rt}[data-more="1"] .im-more-sheet{display:flex}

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
.im-set-hd{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:var(--im-charcoal);border-bottom:1px solid var(--im-outline-var)}
.im-set-hd b{font:800 14.5px var(--serif);letter-spacing:.12em}
.im-set-x{width:34px;height:34px;border:1px solid var(--im-outline);background:transparent;color:var(--im-ivory);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.im-set-x svg{width:15px;height:15px;display:block}
.im-set-bd{padding:14px 16px 18px;display:flex;flex-direction:column;gap:14px}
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
  #${Rt}{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;perspective:none}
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
`});function Xi(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function fa(t){try{if(t.getElementById(Hi))return;let n=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],i="@fontsource/crimson-pro@5.2.5/700.css",e=0,o=t.createElement("link");o.id=Hi,o.rel="stylesheet",o.href=n[0]+i,o.addEventListener("error",function(){e+=1,e<n.length?o.href=n[e]+i:o.parentNode&&o.parentNode.removeChild(o)}),(t.head||t.documentElement).appendChild(o)}catch{}}function Ui(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function Ve(t){let n=String(t||"").trim();return n&&(/^https?:\/\//i.test(n)||/^\/(?!\/)/.test(n)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(n))?n:""}function $o(t){let n=2166136261;for(let i=0;i<t.length;i++)n^=t.charCodeAt(i),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function Pi(t,n){try{return t&&t.querySelectorAll?t.querySelectorAll(n).length:0}catch{return 0}}function ii(t,n){let i=t&&t.getAttribute&&t.getAttribute("mesid")||"",e=t&&t.getAttribute&&t.getAttribute("is_user")||"",o=String(t&&t.textContent||""),s=Pi(t,"figure[data-id]"),r=Pi(t,".mz-qw, .custom-mz-qw"),p=Pi(t,".mz-d, .custom-mz-d"),f=i+"|"+e+"|"+(n||"")+"|"+s+","+r+","+p+"|"+o;return o.length+":"+$o(f)}function ua(t){try{return Ve(t.localStorage.getItem(Oi))}catch{return""}}function Ki(t,n){let i=Ve(n);try{i?t.localStorage.setItem(Oi,i):t.localStorage.removeItem(Oi)}catch{}return i}function ha(t){try{let n=t.localStorage.getItem(pa)||"";return Ge.includes(n)?n:"剧情"}catch{return"剧情"}}function ga(t,n){try{t.localStorage.setItem(pa,n)}catch{}}function xa(t){try{let n=Number(t.localStorage.getItem(ma));return ni.includes(n)?n:Fi}catch{return Fi}}function ba(t,n){let i=ni.includes(Number(n))?Number(n):Fi;try{t.localStorage.setItem(ma,String(i))}catch{}return i}function va(t){let n=t&&t.位置||{},i=[n.大区域,n.小区域,n.小地点].filter(Boolean);return i.length?i:["位置未定"]}function Yi(t){if(!t)return{key:"",url:"",tone:"dark"};let n=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:n,url:Jn[n]||"",tone:aa[n]||"dark"}}function ri(t,n){let i=(t?Object.keys(t).join(""):"")+""+(n?Object.keys(n).join(""):"");if(ti.length&&i===ca)return ti;let e=new Set;return Object.keys(Gn||{}).forEach(o=>{o&&e.add(o)}),t&&Object.keys(t).forEach(o=>{o&&e.add(o)}),n&&Object.keys(n).forEach(o=>{o&&e.add(o)}),ca=i,ti=Array.from(e).sort((o,s)=>s.length-o.length),ti}function Ho(t,n,i){let e="",o=1/0,s=0;for(let r=0;r<n.length;r++){let p=n[r],f=t.indexOf(p);f<0||f>i||(f<o||f===o&&p.length>s)&&(o=f,s=p.length,e=p)}return e}function Wi(t,n,i,e){let o=String(t||"").trim();if(!o)return null;let s=o.match(Do);if(s&&Ro(s[1],n,i))return{speaker:s[1],content:s[2],mixed:!1};let r=e||ri(n,i);if(!r.length)return null;let p=/[「『“"]/,f=/[」』”"]/,l=o.match(p);if(!l)return null;let y=l.index;if(y>0){let J=o.slice(0,y).replace(/\s+$/,"");if(/[：:]$/.test(J)&&f.test(o.slice(y+1)))for(let K=0;K<r.length;K++){let Z=r[K];if(J.startsWith(Z))return{speaker:Z,content:o,mixed:!0}}return null}let B=o.slice(1),$=B.match(f);if(!$)return null;let H=B.slice($.index+1);if(!H.trim())return null;let X=H.search(p),G=(X>=0?H.slice(0,X):H).trim();if(!G)return null;let Y=Ho(G,r,18);return Y?{speaker:Y,content:o,mixed:!0}:null}function un(t){let n=String(t||"").trim();return n?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(n)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(n)&&n.length<80||/^<div\s+class=["']mz-sb["']/i.test(n)||/^function\s+扫\s*\(\)/.test(n)):!1}function ae(t,n){return!t||!t.classList?!1:t.classList.contains(n)||t.classList.contains("custom-"+n)}function ya(t,n){if(n==="STYLE"||n==="SCRIPT"||n==="PRE"||n==="IFRAME"||n==="TEXTAREA"||n==="NOSCRIPT")return!0;for(let i=0;i<Gi.length;i++)if(ae(t,Gi[i]))return!0;if(n==="CODE"){let i=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(i))return!0}return!!un(t.textContent)}function Ro(t,n,i){let e=String(t||"").trim();return e?!!(Gn[e]||n&&n[e]||i&&i[e]):!1}function Zi(t,n,i,e){let o=t.createElement(n);return i&&(o.className=i),e!=null&&(o.textContent=String(e)),o}function At(t,n){let i=Zi(t,"span");return i.style.display="inline-flex",i.innerHTML=sa[n]||"",i.firstChild||i}function qt(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function wa(t){if(t.getElementById(Di))return;let n=t.createElement("style");n.id=Di,n.textContent=la,(t.head||t.documentElement||t.body).appendChild(n)}function Se(){let t=Xi();try{t.localStorage.setItem(Vi,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var Vi,ei,Oi,pa,ma,ni,Fi,Ge,Do,Gi,ka,ca,ti,Ca=Wt(()=>{nn();Oe();Qn();Ri();Vi="dmk:mode",ei="dmk:theme",Oi="dmk:playerAvatar",pa="dmk:immersion:page",ma="dmk:immersion:pageSize",ni=[5,10,20,50],Fi=10,Ge=["剧情"].concat(fn);Do=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,Gi=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],ka=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat(Gi.flatMap(t=>["."+t,".custom-"+t])).join(", "),ca="",ti=[]});var La={};Ja(La,{default:()=>Po,场景背景映射:()=>Jn,挂载沉浸:()=>Sa});function Sa(){let t=Xi(),n=t.document,i=t.__DMK_IMMERSION__;if(i){if(n.getElementById(Rt))return i;i.销毁()}wa(n),fa(n);let e=(a,d,c)=>Zi(n,a,d,c),o=new Map,s=new WeakMap,r=e("div");r.id=Rt,r.setAttribute("data-more","0");let p=e("style");p.textContent=ia+`
`+Yn+`
`+da,r.appendChild(p);let f=xa(t),l={显示:!1,页:ha(t),主题:(function(){try{return t.localStorage.getItem(ei)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:f,显示楼数:f,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:ua(t),骰子:Re(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},y=!1,B=!1,$="",H=!1,X=!1,G=0,Y=0,J=[],K=null,Z=null,u=0,m=0,w=!1,C=null,k=0,h=0,S=0,j=0,R=0,g=!1,z=null,L=0,A=0,E=[],O=new Set,it=0,bt=0,tt=null,et=null,nt=null,ct=e("div","im-backdrop"),P=e("img");P.alt="",P.loading="lazy",P.decoding="async",P.style.display="none",P.addEventListener("error",function(){P.style.display="none"});let Q=e("div","im-backdrop-svg");Q.appendChild(At(n,"全局星盘")),ct.appendChild(P),ct.appendChild(Q),r.appendChild(ct);let _=e("nav","im-spine");_.setAttribute("aria-label","沉浸模式主导航");let F=e("div","im-crest");F.setAttribute("aria-label","迷宫饭"),F.appendChild(At(n,"徽章")),F.appendChild(e("span",null,"迷宫饭")),F.appendChild(e("small",null,"手账 · B-LOG")),_.appendChild(F);let mt=e("div","im-nav"),Ct={};Ge.forEach(function(a,d){let c=e("button","im-nav-btn",a);c.type="button",c.setAttribute("data-side",d%2===1?"l":"r"),c.addEventListener("click",function(){ce(a)}),Ct[a]=c,mt.appendChild(c)});let _t=e("button","im-nav-btn is-music");_t.type="button",_t.setAttribute("aria-label","音乐（尚未接入）"),_t.appendChild(At(n,"音乐")),_t.appendChild(e("span",null,"音乐")),_t.addEventListener("click",function(){xt("音频尚未接入，左栏入口已预留。")}),mt.appendChild(_t),_.appendChild(mt);let Pt=e("div","im-spine-foot"),Dt=e("button","im-util-btn is-var");Dt.type="button",Dt.setAttribute("aria-label","打开变量管理器"),Dt.appendChild(At(n,"变量")),Dt.appendChild(e("span",null,"改变量")),Dt.addEventListener("click",rr);let It=e("button","im-theme-head");It.type="button",It.addEventListener("click",function(){N(l.主题==="light"?"dark":"light",!0)});let b=e("button","im-util-btn is-set");b.type="button",b.setAttribute("aria-label","沉浸模式设置"),b.appendChild(At(n,"齿轮")),b.appendChild(e("span",null,"设置")),b.addEventListener("click",ar),Pt.appendChild(Dt),Pt.appendChild(b),_.appendChild(Pt),r.appendChild(_);function N(a,d){if(l.主题=a==="light"?"light":"dark",r.setAttribute("data-theme",l.主题),qt(It),It.appendChild(At(n,l.主题==="light"?"夜":"日")),It.title=l.主题==="light"?"切换到夜间主题":"切换到日间主题",It.setAttribute("aria-label",It.title),et&&nt&&(qt(et),et.appendChild(At(n,l.主题==="light"?"夜":"日")),nt.textContent=l.主题==="light"?"切到夜间":"切到日间",et.appendChild(nt)),K&&typeof K.设定主题=="function")try{K.设定主题(l.主题)}catch{}if(d){try{t.localStorage.setItem(ei,l.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}N(l.主题,!1);let yt=e("main","im-stage"),x=e("header","im-head"),ot=e("div","im-loc-group"),ft=e("div","im-loc-stack"),lt=e("div","im-loc-eyebrow",""),Mt=e("div","im-loc-text","位置未定"),St=e("div","im-clock","时间未定");ft.appendChild(lt),ft.appendChild(Mt),ot.appendChild(ft),ot.appendChild(St);let Ht=e("div","im-head-right"),Gt=e("div","im-mode-sw");Gt.setAttribute("role","group"),Gt.setAttribute("aria-label","界面模式切换");let oe=e("button",null,"原生");oe.type="button",oe.setAttribute("aria-pressed","false"),oe.addEventListener("click",Se);let Le=e("button",null,"沉浸");Le.type="button",Le.setAttribute("aria-pressed","true"),Le.addEventListener("click",function(){ce("剧情")}),Gt.appendChild(oe),Gt.appendChild(Le);let xn=e("button","im-m-exit","退出");xn.type="button",xn.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),xn.addEventListener("click",Se);let ge=e("button","im-bg-view is-hide");ge.type="button",ge.title="查看当前场景背景图",ge.setAttribute("aria-label","查看当前场景背景图"),ge.appendChild(At(n,"放大")),ge.addEventListener("click",function(){let a=Nt().世界||{},d=Yi(a);if(!d.url){xt("当前层暂无场景全图。");return}let c=en[a.深度]||(a.深度&&a.深度!=="无"?"第"+a.深度+"层":"地面"),v=a.位置&&(a.位置.小地点||a.位置.小区域)||"";le.开灯箱(c+(v?" · "+v:""),{url:d.url})}),Ht.appendChild(ge),Ht.appendChild(It),Ht.appendChild(Gt),Ht.appendChild(xn),x.appendChild(ot),x.appendChild(Ht),yt.appendChild(x);let Ae=e("div","im-m-vitals");yt.appendChild(Ae);let qe=e("div","im-stream-wrap"),I=e("div","im-stream");I.setAttribute("role","log"),I.setAttribute("aria-live","polite"),I.addEventListener("scroll",function(){if(X||!Qe())return;if(K&&Z&&Z.parentNode===I){l.已滚动离开底部=!1,l.上次剧情顶=0,l.上次剧情底距=0,Ut.classList.remove("is-on");return}let a=Math.max(0,(I.scrollHeight||0)-(I.scrollTop||0)-(I.clientHeight||0));l.上次剧情顶=I.scrollTop||0,l.上次剧情底距=a,l.已滚动离开底部=a>120,Ut.classList.toggle("is-on",l.已滚动离开底部)},{passive:!0});let Ut=e("button","im-jump-bottom","回到最新 ↓");Ut.type="button",Ut.addEventListener("click",function(){je(!0)}),qe.appendChild(I),qe.appendChild(Ut),yt.appendChild(qe);let se=e("div","im-page-host dmk-pages-scope is-hide");yt.appendChild(se);let Me=e("div","im-composer"),tr=e("div","im-comp-tools"),xe=e("button","im-regen-btn");xe.type="button",xe.title="重新生成上一条回复",xe.setAttribute("aria-label","重写上一条回复"),xe.appendChild(At(n,"重写")),xe.appendChild(e("span",null,"重写")),xe.addEventListener("click",Da),tr.appendChild(xe);let zt=e("textarea","im-input");zt.rows=1,zt.placeholder="输入你的行动…",zt.setAttribute("aria-label","输入你的行动");function Ke(){try{zt.style.height="auto";let a=zt.scrollHeight||0;a>0&&(zt.style.height=Math.min(84,Math.max(34,a))+"px")}catch{}}zt.addEventListener("input",Ke),zt.addEventListener("keydown",function(a){a.key==="Enter"&&!a.shiftKey&&!a.isComposing&&(a.preventDefault(),or())});let ai=e("button","im-send","发送");ai.type="button",ai.addEventListener("click",or);function er(a,d){let c=String(zt.value||"").replace(/\s+$/,"");zt.value=c?c+`
`+a:a,Ke();try{zt.focus()}catch{}try{zt.setSelectionRange(zt.value.length,zt.value.length)}catch{}xt(d||"已填进输入框")}let ze=e("button","im-comp-ico");ze.type="button",ze.title="扎营休整",ze.setAttribute("aria-label","填入扎营行动"),ze.appendChild(At(n,"扎营")),ze.addEventListener("click",function(){Li(er)});let Te=e("button","im-comp-ico");Te.type="button",Te.title="随手掷一颗 D100",Te.setAttribute("aria-label","随手掷一颗 D100"),Te.appendChild(At(n,"投掷")),Te.addEventListener("click",function(){Ai(n,t,{主题:l.主题,填入:er})});let bn=e("div","im-comp-right");bn.appendChild(ze),bn.appendChild(Te),bn.appendChild(ai),Me.appendChild(tr),Me.appendChild(zt),Me.appendChild(bn),yt.appendChild(Me),r.appendChild(yt),Fn(t,n);let te=e("aside","im-rail");te.setAttribute("aria-label","实时状态栏"),r.appendChild(te);let nr=e("div","im-more-scrim");nr.addEventListener("click",function(){ee(!1)}),r.appendChild(nr);let be=e("div","im-more-sheet");be.setAttribute("role","menu"),be.setAttribute("aria-label","更多操作"),et=e("button"),et.type="button",et.appendChild(At(n,l.主题==="light"?"夜":"日")),nt=e("span",null,l.主题==="light"?"切到夜间":"切到日间"),et.appendChild(nt),et.addEventListener("click",function(){N(l.主题==="light"?"dark":"light",!0),ee(!1)});let Ye=e("button");Ye.type="button",Ye.appendChild(At(n,"音乐")),Ye.appendChild(e("span",null,"音乐（尚未接入）")),Ye.addEventListener("click",function(){ee(!1),xt("音频尚未接入，入口已预留。")});let We=e("button");We.type="button",We.appendChild(At(n,"变量")),We.appendChild(e("span",null,"改变量")),We.addEventListener("click",function(){ee(!1),rr()});let Ze=e("button");Ze.type="button",Ze.appendChild(At(n,"齿轮")),Ze.appendChild(e("span",null,"设置")),Ze.addEventListener("click",function(){ee(!1),ar()}),be.appendChild(et),be.appendChild(Ye),be.appendChild(We),be.appendChild(Ze),r.appendChild(be);let vn=e("nav","im-bnav");vn.setAttribute("aria-label","底部导航");let kn={};Ge.forEach(function(a){let d=e("button",null,a);d.type="button",d.addEventListener("click",function(){ee(!1),ce(a)}),kn[a]=d,vn.appendChild(d)});let _e=e("button","is-more","更多");_e.type="button",_e.setAttribute("aria-expanded","false"),_e.setAttribute("aria-haspopup","menu"),_e.addEventListener("click",function(){ee(r.getAttribute("data-more")!=="1")}),vn.appendChild(_e),r.appendChild(vn),n.body.appendChild(r);let le=Wn({root:r,元素:e,清空:qt}),Ia=Zn({win:t,容器:se,状态:l,请求渲染:function(){pi(Nt())},切页:ce,元素:e,清空:qt,开灯箱:le.开灯箱});function ee(a){r.setAttribute("data-more",a?"1":"0"),_e.setAttribute("aria-expanded",a?"true":"false")}function yn(a){ee(!1)}function Qe(){return!(B||y||!l.显示||l.页!=="剧情"||r.getAttribute("data-hidden")==="1"||qe.classList.contains("is-hide")||typeof I.clientHeight=="number"&&I.clientHeight<=0)}function ne(){if(X=!0,G&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(G)}catch{}G=0}typeof t.requestAnimationFrame=="function"?G=t.requestAnimationFrame(function(){G=0,X=!1}):X=!1}function oi(){if(!Qe())return;if(K&&Z&&Z.parentNode===I){l.已滚动离开底部=!1,l.上次剧情顶=0,l.上次剧情底距=0;return}let a=I.scrollHeight||0,d=I.clientHeight||0,c=I.scrollTop||0,v=Math.max(0,a-c-d);l.上次剧情顶=c,l.上次剧情底距=v,l.已滚动离开底部=v>120}function Je(){if(Y&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(Y)}catch{}Y=0}}function je(a){if(!a&&K&&Z&&Z.parentNode===I){l.已滚动离开底部=!1,l.上次剧情顶=0,l.上次剧情底距=0,Ut.classList.remove("is-on");return}!a&&l.已滚动离开底部||(Je(),ne(),I.scrollTop=I.scrollHeight||0,l.已滚动离开底部=!1,l.上次剧情底距=0,l.上次剧情顶=I.scrollTop||0,Ut.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(Y=t.requestAnimationFrame(function(){Y=0,!(B||l.已滚动离开底部||!Qe())&&(ne(),I.scrollTop=I.scrollHeight||0,l.上次剧情顶=I.scrollTop||0,l.上次剧情底距=0)})))}function ir(a,d){if(K&&Z&&Z.parentNode===I){l.已滚动离开底部=!1,Ut.classList.remove("is-on");return}if(!(a!==void 0?!!a:!!l.已滚动离开底部)){je(!0);return}Je();let v=function(){if(B||!Qe())return;let q=Math.max(0,(I.scrollHeight||0)-(I.clientHeight||0)),M=d??(l.上次剧情顶!==null?l.上次剧情顶:q),D=Math.min(q,Math.max(0,M));ne(),I.scrollTop=D,l.上次剧情顶=D,l.上次剧情底距=Math.max(0,(I.scrollHeight||0)-D-(I.clientHeight||0)),l.已滚动离开底部=l.上次剧情底距>120,Ut.classList.toggle("is-on",l.已滚动离开底部)};v(),typeof t.requestAnimationFrame=="function"&&(Y=t.requestAnimationFrame(function(){Y=0,v()}))}function $a(){if(!H)try{$=n.body.style.overflow||"",n.body.style.overflow="hidden",H=!0}catch{}}function si(){if(H){try{n.body.style.overflow=$}catch{}H=!1}}function rr(){yn(!1);let a=n.getElementById("mz-jsz-host"),d=a&&a.querySelector?a.querySelector(".mz-jsz-ball"):null;if(!d){xt("未检测到金手指模块。");return}try{let c=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});d.dispatchEvent(c)}catch{xt("打开变量管理器失败。")}}let ve=null;function de(){ve&&(ve.销毁(),ve=null),tt&&tt.parentNode&&tt.parentNode.removeChild(tt),tt=null}function ar(){if(yn(!1),tt){de();return}tt=e("div","im-set-scrim"),tt.setAttribute("role","dialog"),tt.setAttribute("aria-modal","true"),tt.setAttribute("aria-label","沉浸模式设置"),tt.addEventListener("click",function(gt){gt.target===tt&&de()});let a=e("div","im-set-card"),d=e("div","im-set-hd");d.appendChild(e("b",null,"沉浸模式设置"));let c=e("button","im-set-x");c.type="button",c.setAttribute("aria-label","关闭设置"),c.appendChild(At(n,"关")),c.addEventListener("click",de),d.appendChild(c);let v=e("div","im-set-bd"),q=e("div","im-set-ava-box"),M=e("div","im-set-ava-top"),D=e("div","im-set-ava-prev");function T(gt){qt(D);let kt=Ve(gt);if(kt){let Et=e("img");Et.alt="玩家头像",Et.referrerPolicy="no-referrer",Et.addEventListener("error",function(){qt(D),D.textContent="我"}),Et.src=kt,D.appendChild(Et)}else D.textContent="我"}function W(gt){T(l.玩家头像),g=!0,clearTimeout(k),l.显示&&!y&&l.页==="剧情"&&(g=!1,Kt(Nt(),!0)),xt(gt)}T(l.玩家头像);let U=e("div");U.appendChild(e("div",null,"玩家自定义头像 URL"));let dt=e("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");dt.style.color="var(--im-muted)",U.appendChild(dt),M.appendChild(D),M.appendChild(U),q.appendChild(M);let pt=e("input","im-set-url");pt.type="text",pt.inputMode="url",pt.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",pt.value=l.玩家头像,pt.setAttribute("aria-label","玩家头像地址"),q.appendChild(pt);let at=e("div","im-set-acts"),Tt=e("button","im-set-btn","清空");Tt.type="button",Tt.addEventListener("click",function(){pt.value="",l.玩家头像=Ki(t,""),W("已清空玩家头像")});let st=e("button","im-set-btn is-pri","保存头像");st.type="button",st.addEventListener("click",function(){let gt=String(pt.value||"").trim(),kt=Ve(gt);if(gt&&!kt){xt("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}l.玩家头像=Ki(t,kt),W(l.玩家头像?"已保存玩家头像":"已清除玩家头像")}),at.appendChild(Tt),at.appendChild(st),q.appendChild(at),v.appendChild(q);let vt=e("div","im-set-row");vt.appendChild(e("span","k","暗骰池"));let ut=e("button","im-switch");ut.type="button",ut.setAttribute("aria-label","暗骰池开关"),ut.setAttribute("aria-pressed",String(!!l.骰子)),ut.addEventListener("click",function(){l.骰子=Dn(!l.骰子),ut.setAttribute("aria-pressed",String(l.骰子)),ve&&ve.刷新()}),vt.appendChild(ut),v.appendChild(vt),ve=On({doc:n,元素:e,清空:qt,读池:Hn,掷一轮:sn,订阅骰池:Rn,骰子已开:Re}),v.appendChild(ve.node),v.appendChild(Un({doc:n,元素:e,提示:xt,win:t}));let jt=e("div","im-set-row");jt.appendChild(e("span","k","显示楼层数"));let ke=e("div","im-set-segs"),Ot=[];function Vt(){Ot.forEach(function(gt){gt.btn.setAttribute("aria-pressed",String(l.每页楼数===gt.val))})}ni.forEach(function(gt){let kt=e("button","im-set-seg",String(gt));kt.type="button",kt.setAttribute("aria-label","默认显示 "+gt+" 层消息"),kt.addEventListener("click",function(){l.每页楼数===gt&&l.显示楼数===gt||(l.每页楼数=ba(t,gt),l.显示楼数=l.每页楼数,Vt(),g=!0,clearTimeout(k),l.显示&&!y&&l.页==="剧情"&&(g=!1,Kt(Nt(),!0)),xt("已切换为默认显示 "+gt+" 层"))}),Ot.push({val:gt,btn:kt}),ke.appendChild(kt)}),Vt(),jt.appendChild(ke),v.appendChild(jt);let pe=e("div","im-set-row");pe.appendChild(e("span","k","日夜主题"));let me=e("button","im-set-btn",l.主题==="light"?"切到夜间":"切到日间");me.type="button",me.addEventListener("click",function(){N(l.主题==="light"?"dark":"light",!0),me.textContent=l.主题==="light"?"切到夜间":"切到日间"}),pe.appendChild(me),v.appendChild(pe);let ht=e("div","im-set-row");ht.appendChild(e("span","k","界面模式"));let Lt=e("button","im-set-btn","切回原生模式");Lt.type="button",Lt.addEventListener("click",function(){de(),Se()}),ht.appendChild(Lt),v.appendChild(ht),a.appendChild(d),a.appendChild(v),tt.appendChild(a),r.appendChild(tt)}function Da(){try{let a=n.querySelector("#option_regenerate, #regenerate");if(a&&typeof a.click=="function"){l.已滚动离开底部=!1,l.上次剧情底距=0,l.上次剧情顶=null,a.click(),je(!0),xt("已触发重写");return}let d=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(d&&typeof d.regenerate=="function"){l.已滚动离开底部=!1,l.上次剧情底距=0,l.上次剧情顶=null,d.regenerate(),je(!0),xt("已触发重写");return}xt("当前环境未检测到酒馆重写入口")}catch{xt("触发重写失败，请切回原生模式操作。")}}function or(){let a=String(zt.value||"").trim();if(!a)return;let d=n.querySelector("#send_textarea"),c=n.querySelector("#send_but");if(!d){xt("未找到酒馆输入框，草稿已保留。");return}let v=String(d.value||"").replace(/\s+$/,"");d.value=v?v+`
`+a:a;try{d.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let q=n.querySelector("#options");if(q&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(q).display!=="none"){let M=n.querySelector("#options_button");M&&typeof M.click=="function"&&M.click()}}catch{}if(c&&typeof c.click=="function"){zt.value="",Ke(),l.已滚动离开底部=!1,l.上次剧情底距=0,l.上次剧情顶=null;try{c.click()}catch{zt.value=a,Ke(),xt("触发发送失败，草稿已保留。");return}je(!0),xt("已发送行动")}else zt.value="",Ke(),xt("已填入酒馆输入框，请切回原生模式手动发送。")}function sr(){Ge.forEach(function(a){let d=l.页===a;Ct[a]&&(d?Ct[a].setAttribute("aria-current","page"):Ct[a].removeAttribute("aria-current")),kn[a]&&(d?kn[a].setAttribute("aria-current","page"):kn[a].removeAttribute("aria-current"))})}function ce(a){Ge.includes(a)||(a="剧情"),l.页==="剧情"&&a!=="剧情"&&oi(),l.页=a,ga(t,a),sr();let c=a==="剧情";Ae.classList.toggle("is-hide",!c),qe.classList.toggle("is-hide",!c),Me.classList.toggle("is-hide",!c),se.classList.toggle("is-hide",c);let v=Nt();pi(v),c&&ir()}function Ha(a){let d=a.世界||{};qt(lt),qt(Mt);let c=va(d);c.length>1?(c.slice(0,-1).forEach(function(W,U){U>0&&lt.appendChild(e("span","sep","/")),lt.appendChild(n.createTextNode(W))}),lt.style.display="",Mt.textContent=c[c.length-1]):(lt.style.display="none",Mt.textContent=c[0]);let v=c.join(" · ");Mt.title=v,lt.title=v,qt(St);let q=d.时刻||{};if(q.月&&q.日){let T=String(q.月).padStart(2,"0"),W=String(q.日).padStart(2,"0");St.appendChild(e("span","im-cal-big",T+"/"+W));let U=e("span","im-cal-sub"),dt=(q.年?q.年+"年":"")+(q.时间?(q.年?" · ":"")+q.时间:"");dt&&U.appendChild(e("b",null,dt)),d.天气&&U.appendChild(e("span",null,d.天气)),St.appendChild(U)}else St.textContent=zn(d.时刻)+(d.天气?" · "+d.天气:"");let M=Yi(d);ct.setAttribute("data-bg-tone",M.tone),ge.classList.toggle("is-hide",!M.url),M.url?(P.getAttribute("data-bg-url")!==M.url&&(P.setAttribute("data-bg-url",M.url),re(P,M.url,{win:t})),P.style.display="block"):(P.removeAttribute("data-bg-url"),P.style.display="none");let D=String(d.深度)+"|"+String(d.位置&&d.位置.小区域||"");l.上次位置键=D}function wn(a,d,c,v){let q=e("div","im-vg "+v),M=e("div","im-vg-top");M.appendChild(e("span","im-vg-lb",a));let D=e("span","im-vg-n"),T=String(d||"").split("/");D.appendChild(e("b",null,T[0])),T.length>1&&D.appendChild(e("small",null,"/"+T[1])),M.appendChild(D);let W=e("div","im-vg-tr"),U=e("i");return U.style.width=Math.max(0,Math.min(100,c))+"%",W.appendChild(U),q.appendChild(M),q.appendChild(W),q}function Ra(a){qt(Ae);let d=a.玩家||{生命:{},状态:{异常:{}}},c=d.生命||{},v=c.最大HP>0&&c.当前HP/c.最大HP<.3,q=a.饱食度<30,M=a.士气<30,D=d.状态&&d.状态.异常||{},T=Object.keys(D);d.状态&&d.状态.体虚&&T.unshift("体虚");let W=e("button","im-mv-nums");W.type="button",W.setAttribute("aria-label","查看玩家状态详情");let U=(at,Tt,st,vt)=>{let ut=e("span","im-mv-chip "+at+(vt?" is-low":""));ut.appendChild(e("i")),ut.appendChild(n.createTextNode(Tt+" "+Math.max(0,Math.round(st||0)))),W.appendChild(ut)};U("hp","HP",c.当前HP,v),c.最大MP>0&&U("mp","MP",c.当前MP,!1),U("sat","饱",a.饱食度,q),U("mor","士",a.士气,M),T.length&&W.appendChild(e("span","im-mv-ail",T[0]+(T.length>1?"+"+(T.length-1):""))),W.addEventListener("click",function(){ce("玩家")}),Ae.appendChild(W);let dt=Object.keys(a.在场||{}).length,pt=e("button","im-mv-party","在场 "+dt+" ›");pt.type="button",pt.addEventListener("click",function(){ce("关系")}),Ae.appendChild(pt)}function Pa(a){Ra(a),qt(te);let d=a.玩家||{生命:{},状态:{异常:{}},金钱:0},c=d.生命||{},v=a.饱食度<30,q=a.士气<30,M=d.状态&&d.状态.异常||{},D=Object.keys(M);d.状态&&d.状态.体虚&&D.unshift("体虚");let T=e("section"),W=e("div","im-vitals-hd");W.appendChild(e("span",null,"状态 · VITALS")),W.appendChild(e("i")),T.appendChild(W);let U=e("div","im-vgrid");U.appendChild(wn("HP",Math.max(0,Math.round(c.当前HP||0))+"/"+Math.max(0,Math.round(c.最大HP||0)),c.最大HP>0?c.当前HP/c.最大HP*100:0,"hp")),U.appendChild(wn("MP",Math.max(0,Math.round(c.当前MP||0))+"/"+Math.max(0,Math.round(c.最大MP||0)),c.最大MP>0?c.当前MP/c.最大MP*100:0,"mp")),U.appendChild(wn(v?"饱食 · 低":"饱食",String(Math.max(0,Math.round(a.饱食度||0))),a.饱食度||0,v?"low":"sat")),U.appendChild(wn(q?"士气 · 低":"士气",String(Math.max(0,Math.round(a.士气||0))),a.士气||0,q?"low":"mor")),T.appendChild(U);let dt=e("div","im-sub-row"),pt=e("div","im-ail-wrap");D.length?D.forEach(function(Xt){let $t=M[Xt]||{},ye=Xt+(Xt!=="体虚"&&$t.级?"·"+$t.级+"级":"")+($t.部位?" "+$t.部位:"")+($t.剩余?" "+$t.剩余:""),Ne=e("span","im-pill",ye);Ne.setAttribute("data-lv",Xt==="体虚"?"0":String($t.级||1)),pt.appendChild(Ne)}):pt.appendChild(e("span","im-quiet","无异常")),dt.appendChild(pt),dt.appendChild(e("span","im-gold-camp",(d.金钱||0)+" G · "+(a.世界&&a.世界.营地||"未设营地"))),T.appendChild(dt),te.appendChild(T);let at=e("div","im-tilt-sep");at.appendChild(At(n,"斜线分隔1")),te.appendChild(at);let Tt=a.在场||{},st=Object.keys(Tt),vt=e("section","im-party-sec"),ut=e("div","im-party-hd");ut.appendChild(e("b",null,"此刻在场 · "+st.length+" 人"));let jt=e("button","im-party-link","查看全部 → 关系");jt.type="button",jt.addEventListener("click",function(){yn(!1),ce("关系")}),ut.appendChild(jt),vt.appendChild(ut);let ke=e("div","im-party-list");st.length?st.forEach(function(Xt){let $t=Tt[Xt]||{},ye=e("div","im-p-row"),Ne=e("div","im-p-top");Ne.appendChild(e("span","im-p-name",Xt)),$t.此刻状态&&Ne.appendChild(e("span","im-p-state",$t.此刻状态)),ye.appendChild(Ne),$t.心声&&ye.appendChild(e("div","im-p-thought","「"+$t.心声+"」")),ke.appendChild(ye)}):ke.appendChild(e("div","im-quiet","当前独自一人")),vt.appendChild(ke),te.appendChild(vt);let Ot=e("div","im-tilt-sep");Ot.appendChild(At(n,"斜线分隔2")),te.appendChild(Ot);let Vt=e("section","im-acc-sec"),pe=a.委托||{},me=Object.keys(pe),ht=e("button","im-acc-btn is-gold");ht.type="button",ht.setAttribute("aria-expanded",String(l.委托展开)),ht.appendChild(e("span",null,"委托"));let Lt=e("span","arr");Lt.appendChild(At(n,"下角")),ht.appendChild(Lt);let gt=e("div","im-acc-body"+(l.委托展开?"":" is-hide"));me.length?me.forEach(function(Xt){let $t=pe[Xt]||{},ye=[Xt,$t.报酬,$t.状态].filter(Boolean).join(" · ");gt.appendChild(e("div","im-acc-line",ye))}):gt.appendChild(e("div","im-quiet","暂无进行中的委托")),ht.addEventListener("click",function(){l.委托展开=!l.委托展开,ht.setAttribute("aria-expanded",String(l.委托展开)),gt.classList.toggle("is-hide",!l.委托展开)}),Vt.appendChild(ht),Vt.appendChild(gt);let kt=(a.世界&&a.世界.传闻||[]).filter(Boolean),Et=e("button","im-acc-btn is-cyan");Et.type="button",Et.setAttribute("aria-expanded",String(l.传闻展开)),Et.appendChild(e("span",null,"传闻"));let tn=e("span","arr");tn.appendChild(At(n,"下角")),Et.appendChild(tn);let Yt=e("div","im-acc-body"+(l.传闻展开?"":" is-hide"));kt.length?kt.forEach(function(Xt){Yt.appendChild(e("div","im-acc-line is-muted",Xt))}):Yt.appendChild(e("div","im-quiet","今日暂无新传闻")),Et.addEventListener("click",function(){l.传闻展开=!l.传闻展开,Et.setAttribute("aria-expanded",String(l.传闻展开)),Yt.classList.toggle("is-hide",!l.传闻展开)}),Vt.appendChild(Et),Vt.appendChild(Yt),te.appendChild(Vt),a.GM锐评&&te.appendChild(e("div","im-gm-note","GM："+a.GM锐评))}function Oa(a){if(o.has(a))return o.get(a);let d=Vn(a)||"";return o.set(a,d),d}function li(a,d,c){let v=e("div",d),q=c!==void 0?Ve(c):Oa(a);if(!q)return v.textContent=String(a||"？").slice(0,1),v;let M=e("img");return M.alt=String(a||""),M.loading=c!==void 0?"eager":"lazy",M.decoding="async",c!==void 0?(M.referrerPolicy="no-referrer",M.addEventListener("error",function(){qt(v),v.textContent=String(a||"？").slice(0,1)}),M.src=q):re(M,q,{回调失败:function(){qt(v),v.textContent=String(a||"？").slice(0,1)},win:t}),v.appendChild(M),v}function Fa(a){let d=String(a||"").trim(),c=e("button","im-codex");c.type="button",c.setAttribute("aria-label","查看"+d+"大图"),c.appendChild(e("span","im-codex-tab","图鉴"));let v=e("div","im-codex-pic"),q=dn(d),M=ln(d);if(q||M){let T=e("img");T.alt=d,T.loading="lazy",T.decoding="async",re(T,q||M,{额外备用:M&&q&&M!==q?[M]:[],回调失败:function(){qt(v),v.appendChild(e("div","im-codex-fallback","CG · "+d))},win:t}),v.appendChild(T)}else v.appendChild(e("div","im-codex-fallback","CG · "+d));c.appendChild(v);let D=e("div","im-codex-foot");return D.appendChild(e("span","im-codex-name","图鉴 · "+d)),D.appendChild(e("span","im-codex-cue","点击放大")),c.appendChild(D),c.addEventListener("click",function(){le.开灯箱(d,null)}),c}function Ga(a){let d=U=>{for(let dt of U){let pt=a.querySelector&&a.querySelector(dt);if(pt&&pt.textContent)return pt.textContent.trim()}return""},c=a.getAttribute("data-r")||d([".mz-r",".custom-mz-r"])||"判定",v=d([".mz-n",".custom-mz-n"]),q=d([".mz-v",".custom-mz-v"]),M=d(["em"]),D=d([".mz-sk",".custom-mz-sk"]),T=[];v&&T.push(v),q&&T.push(q+(M?"/"+M:"")),D&&T.push(D),T.push(c);let W=e("span","im-check",T.join("｜"));return W.setAttribute("data-r",c),W}function Va(a,d,c){let v=e("div","im-dlg is-npc");v.appendChild(li(a,"im-ava"));let q=e("div","im-dlg-body");q.appendChild(e("div","im-spk-tag",a));let M=e("div","im-bubble-npc"),D=e("p");return c?String(d||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(W){W&&(/^[「『“"][\s\S]*[」』”"]$/.test(W)?D.appendChild(n.createTextNode(W)):D.appendChild(e("span","im-dlg-act",W)))}):D.textContent=String(d||""),M.appendChild(D),q.appendChild(M),v.appendChild(q),v}function Xa(a){let d=e("div","im-dlg is-user"),c=e("div","im-bubble-user");return c.appendChild(e("p",null,a)),d.appendChild(c),d.appendChild(li("我","im-ava",l.玩家头像)),d}function Ua(a){let d=a.querySelector&&a.querySelector(".mz-qsin, .custom-mz-qsin"),c=a.querySelector&&a.querySelector(".mz-qwho, .custom-mz-qwho"),v=a.querySelector&&a.querySelector(".mz-t, .custom-mz-t"),q=d&&d.textContent?d.textContent.trim():"",M=c&&c.textContent?c.textContent.trim():"",D=v&&v.textContent?v.textContent.trim():String(a.textContent||"").trim(),T=oa[q]||{色:"#d96a2b",字:q.slice(0,1)||"念"},W=e("div","im-closeup-wrap"),U=e("article","im-closeup");U.style.setProperty("--cu-color",T.色),U.appendChild(e("span","im-cu-wm",T.字)),U.appendChild(li(M||"？","im-cu-ava"));let dt=e("div","im-cu-content"),pt=e("div","im-cu-meta");return q&&pt.appendChild(e("span","im-cu-sin",q)),M&&pt.appendChild(e("span","im-cu-who",M)),dt.appendChild(pt),dt.appendChild(e("p","im-cu-line",D)),U.appendChild(dt),W.appendChild(U),W}function lr(a,d,c,v){let q=String(a||"").split(/\n+/),M=v||ri(c.人物,c.在场),D=[];function T(){let W=D.map(pt=>pt.trim()).filter(Boolean).join(`
`);if(D=[],!W)return;let U=e("div","im-narr-wrap"),dt=e("div","im-narr");W.split(`
`).forEach(function(pt){dt.appendChild(e("p",null,pt))}),U.appendChild(dt),d.push(U)}q.forEach(function(W){let U=W.trim();if(!U||un(U))return;let dt=Wi(U,c.人物,c.在场,M);dt?(T(),d.push(Va(dt.speaker,dt.content,dt.mixed))):D.push(U)}),T()}function di(a,d){let c=a.getAttribute&&a.getAttribute("is_user")==="true",v=e("article","im-floor"+(c?" is-user":"")),q=a.querySelector&&a.querySelector(".mes_text")||a;if(!c&&Cn(a))return v;if(c)return v.appendChild(Xa(String(q.textContent||"").trim()||"（空消息）")),v;let M=ri(d.人物,d.在场),D=[],T=!1,W=null;function U(){W&&W.childNodes&&W.childNodes.length&&D.push(W),W=null}function dt(){return W||(W=e("div","im-narr-wrap")),W}function pt(at){if(!at)return;if(at.nodeType===3){let vt=String(at.textContent||"");if(!vt.trim())return;if(un(vt)){T=!0;return}vt.split(/\n+/).some(jt=>!!Wi(jt,d.人物,d.在场,M))?(U(),lr(vt,D,d,M)):dt().appendChild(e("p","im-narr",vt.trim()));return}if(at.nodeType!==1)return;let Tt=String(at.tagName||"").toUpperCase();if(ya(at,Tt)){T=!0;return}if(ae(at,"mz-d")){dt().appendChild(Ga(at));return}let st=Tt==="FIGURE"&&at.getAttribute&&at.getAttribute("data-id")?at:ae(at,"mz-cgw")&&at.querySelector?at.querySelector("figure[data-id]"):null;if(st&&st.getAttribute("data-id")){U(),D.push(Fa(st.getAttribute("data-id")));return}if(ae(at,"mz-qw")){U(),D.push(Ua(at));return}if(Tt==="P"||Tt==="DIV"||Tt==="SECTION"||Tt==="BLOCKQUOTE"){if(!at.querySelector||!at.querySelector(ka)){let ut=String(at.textContent||"").trim();if(!ut)return;if(un(ut)){T=!0;return}U(),lr(ut,D,d,M);return}Array.prototype.forEach.call(at.childNodes||[],pt),U();return}Tt!=="BR"&&Array.prototype.forEach.call(at.childNodes||[],pt)}if(Array.prototype.forEach.call(q.childNodes||[],pt),U(),D.length)D.forEach(function(at){v.appendChild(at)});else{if(T||Cn(a))return v;let at=e("div","im-narr-wrap");at.appendChild(e("p","im-narr",String(q.textContent||"").trim()||"（空消息）")),v.appendChild(at)}return v}function dr(){let a=n.querySelector("#chat");return!a||!a.querySelectorAll?[]:Array.prototype.slice.call(a.querySelectorAll(".mes"))}function Cn(a){if(!a)return!1;try{if(a.querySelector&&a.querySelector("#mf-setup"))return!0;let d=a.getAttribute?a.getAttribute("mesid"):null,c=a.getAttribute?a.getAttribute("is_user")==="true":!1,v=String(a.textContent||"");if(v.includes("【开局向导】")||(d==="0"||d===0)&&!c&&(v.includes("冒险者登记")||a.querySelector&&a.querySelector("iframe, .TH-render")||!ci()&&!v.trim()))return!0}catch{}return!1}function cr(){if(clearTimeout(u),u=0,m=0,K&&typeof K.销毁=="function")try{K.销毁()}catch{}K=null,Z&&Z.parentNode&&Z.parentNode.removeChild(Z),Z=null}function Ka(){if(K&&Z){if(typeof K.设定主题=="function")try{K.设定主题(l.主题)}catch{}return Z}let a=t.__DMK_SETUP_LOADER__;if(!a||typeof a.挂载!="function")return null;let d=e("div","im-wizard-wrap"),c=e("div","im-wizard-bar");c.appendChild(e("b",null,"冒险者登记 · 沉浸建档"));let v=e("button","im-empty-act is-ghost","回原生 #0");v.type="button",v.style.padding="4px 10px",v.style.fontSize="11.5px",v.addEventListener("click",Se),c.appendChild(v),d.appendChild(c);let q=e("div","im-wizard-host");q.addEventListener("setup:done",function(){w=!0,xt("建档已完成，正在开启第一段剧情…"),En(!0),fi(!0)}),d.appendChild(q);try{let M=a.挂载(q,{影子根:!0,内嵌:!0,主题:l.主题,文档:n});return M?(K=M,Z=d,m=0,clearTimeout(u),u=0,l.已滚动离开底部=!1,Ut.classList.remove("is-on"),d):null}catch(M){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",M&&M.message),null}}function ci(){try{let a=typeof getVariables=="function"?getVariables:t.getVariables;return typeof a!="function"?!1:!!(a({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function pr(a,d){let c=d.length===1&&(Cn(d[0])||String(d[0].getAttribute&&d[0].getAttribute("mesid"))==="0"||!!t.__DMK_SETUP_LOADER__);if(!ci()&&(c||d.length===0||!a||!a.就绪)||w){let D=Ka();if(D)return D;let T=e("div","im-empty-story");if((c||d.some(Cn))&&m<15&&!B){T.appendChild(e("b",null,"冒险者登记 · 正在载入")),T.appendChild(e("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),u||(u=setTimeout(function(){u=0,m+=1,!B&&l.显示&&!y&&Kt(Nt(),!0)},400));let dt=e("button","im-empty-act is-ghost","直接回原生建档 →");return dt.type="button",dt.addEventListener("click",Se),T.appendChild(dt),T}T.appendChild(e("b",null,"冒险者登记 · 尚未建档")),T.appendChild(e("p",null,c?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let U=e("button","im-empty-act","切回原生完成建档 →");return U.type="button",U.addEventListener("click",Se),T.appendChild(U),T}let M=e("div","im-empty-story");return M.appendChild(e("b",null,"建档已完成")),M.appendChild(e("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),M}function mr(a){let d=I.firstChild,c=d&&(d.className==="im-load-more"||d.classList&&d.classList.contains("im-load-more"))?d:I.querySelector?I.querySelector(".im-load-more"):null;if(a<=0){c&&c.parentNode&&c.parentNode.removeChild(c);return}let v="载入更早楼层（剩余 "+a+" 楼）";if(c){c.textContent=v;return}let q=e("button","im-load-more",v);q.type="button",q.addEventListener("click",function(){let M=I.scrollHeight||0,D=I.scrollTop||0;l.显示楼数+=l.每页楼数,Kt(Nt(),!0,!1,!0);let T=Math.max(0,D+((I.scrollHeight||0)-M));ne(),I.scrollTop=T,l.上次剧情顶=T,l.上次剧情底距=Math.max(0,(I.scrollHeight||0)-T-(I.clientHeight||0)),l.已滚动离开底部=l.上次剧情底距>120,Ut.classList.toggle("is-on",l.已滚动离开底部)}),I.firstChild&&typeof I.insertBefore=="function"?I.insertBefore(q,I.firstChild):I.appendChild(q)}function Kt(a,d,c,v){let q=dr();if(!q.length){J=[];let st=pr(a,q);if(st&&st===Z&&st.parentNode===I)return;ne(),qt(I),I.appendChild(st);return}let M=q.length,D=Math.max(0,M-l.显示楼数),T=q.slice(D),W=D;if(!d&&J.length>0&&!K){let st=T.length?J.indexOf(T[0]):-1,vt=st>=0?J.length-st:0,ut=st>=0&&vt>0&&vt<=T.length;if(ut){for(let jt=0;jt<vt;jt++)if(J[st+jt]!==T[jt]){ut=!1;break}}if(ut&&Array.prototype.slice.call(I.children).filter(Ot=>!ae(Ot,"im-load-more")&&!ae(Ot,"im-empty-story")&&!ae(Ot,"im-wizard-wrap")).length>0){let Ot=!1,Vt=0;if(st>0){ne();for(let ht=0;ht<st;ht++){let Lt=s.get(J[ht]);Lt&&Lt.node&&Lt.node.parentNode===I&&(Vt+=Lt.node.offsetHeight||0,I.removeChild(Lt.node))}}mr(W);let pe=c&&vt===T.length&&vt>0?vt-1:0;for(let ht=pe;ht<vt;ht++){let Lt=T[ht],gt=ii(Lt,l.玩家头像),kt=s.get(Lt);if(kt&&kt.fp===gt)continue;let Et=di(Lt,a),tn=!Et||!Et.children||Et.children.length===0,Yt=kt&&kt.node;if(s.set(Lt,{fp:gt,node:Et,空:tn}),tn){Yt&&Yt.parentNode===I&&I.removeChild(Yt);continue}if(Yt&&Yt.parentNode===I)I.replaceChild(Et,Yt),ht===T.length-1&&(Ot=!0);else{Kt(a,!0);return}}for(let ht=vt;ht<T.length;ht++){let Lt=T[ht],gt=ii(Lt,l.玩家头像),kt=di(Lt,a),Et=!kt||!kt.children||kt.children.length===0;s.set(Lt,{fp:gt,node:kt,空:Et}),Et||(I.appendChild(kt),Ot=!0)}if(J=T.slice(),!Array.prototype.slice.call(I.children).some(ht=>ae(ht,"im-floor"))){Kt(a,!0);return}if(l.已滚动离开底部){if(Vt>0){let ht=Math.max(0,(I.scrollTop||0)-Vt);ne(),I.scrollTop=ht,l.上次剧情顶=ht}}else Ot&&je(!1);return}}let U=l.已滚动离开底部,dt=I.scrollTop||0,pt=Qe()&&(dt>0||!l.已滚动离开底部)?dt:l.上次剧情顶,at=0,Tt=[];if(T.forEach(function(st){let vt=ii(st,l.玩家头像),ut=di(st,a),jt=!ut||!ut.children||ut.children.length===0;s.set(st,{fp:vt,node:ut,空:jt}),jt||(Tt.push(ut),at+=1)}),at===0){J=[];let st=pr(a,q);if(st&&st===Z&&st.parentNode===I)return;ne(),qt(I),I.appendChild(st);return}w=!1,cr(),ne(),qt(I),mr(W),Tt.forEach(function(st){I.appendChild(st)}),J=T.slice(),v||ir(U,pt)}function pi(a){if(l.页==="剧情"){let c=g||!I.children.length;g=!1,Kt(a,c);return}let d=se.scrollTop||0;if(qt(se),!a.就绪){se.appendChild(e("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}Ia.渲染页(l.页,a),se.scrollTop=d}function En(a){if(B||y||!l.显示)return;let d=Nt();sr(),Ha(d),Pa(d);let c=l.页==="剧情";if(Ae.classList.toggle("is-hide",!c),qe.classList.toggle("is-hide",!c),Me.classList.toggle("is-hide",!c),se.classList.toggle("is-hide",c),c){let v=!!a||g;g=!1,Kt(d,v)}else pi(d)}function mi(){if(B||y||!l.显示||l.页!=="剧情")return;let a=Date.now();R=a+700,clearTimeout(k);let d=a-j,c=function(){S=0,j=Date.now(),!(B||y||!l.显示||l.页!=="剧情")&&Kt(Nt(),!1,!0)};d>=300?(clearTimeout(S),c()):S||(S=setTimeout(c,300-d))}function fi(a){if(a&&(g=!0),!a&&Date.now()<R){mi();return}clearTimeout(k),k=setTimeout(function(){if(B||y||!l.显示||l.页!=="剧情")return;let d=function(){h=0;let c=g;g=!1,Kt(Nt(),c,!1)};typeof t.requestAnimationFrame=="function"?(h&&t.cancelAnimationFrame(h),h=t.requestAnimationFrame(d)):d()},80)}function Ya(){if(C||typeof MutationObserver!="function")return;let a=n.querySelector("#chat");if(a)try{C=new MutationObserver(function(){Date.now()<R?mi():fi(!1)}),C.observe(a,{childList:!0,subtree:!0,characterData:!0})}catch{}}function ui(){if(C){try{C.disconnect()}catch{}C=null}if(clearTimeout(k),clearTimeout(S),S=0,h&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(h)}catch{}h=0}}function fr(){if(!(B||y)){l.显示=!0,r.removeAttribute("data-hidden"),n.body.setAttribute("data-dmk-mode","immersion"),$a();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}Ya(),En(!0);try{t.localStorage.setItem(Vi,"immersion")}catch{}}}function Wa(){B||(l.页==="剧情"&&oi(),Je(),l.显示=!1,r.setAttribute("data-hidden","1"),yn(!1),le.关灯箱(),de(),ui(),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si())}let ur=function(a){if(!(!l.显示||y||B||a.key!=="Escape")){if(le.已开()){a.stopPropagation(),le.关灯箱();return}if(tt){a.stopPropagation(),de();return}r.getAttribute("data-more")==="1"&&(a.stopPropagation(),ee(!1))}};n.addEventListener("keydown",ur);let Za=Nn(function(){l.显示&&!y&&!B&&En(!1)}),Sn=Ui(t);function hr(a){B||(y=!a,a?l.显示&&fr():(l.页==="剧情"&&oi(),Je(),r.setAttribute("data-hidden","1"),ui(),le.关灯箱(),de(),ue(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si()))}function gr(){if(B||z)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a||!a.CHAT_CHANGED){A<20&&(A+=1,L=setTimeout(gr,500));return}try{let d=eventOn(a.CHAT_CHANGED,function(){if(B)return;let c=Ui(t);if(c!==void 0){if(!Sn&&c){Sn=c,hr(!0);return}Sn&&hr(c===Sn)}});z=function(){d&&typeof d.stop=="function"&&d.stop()}}catch{}}gr();function hi(){if(B)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a){bt<20&&(bt+=1,it=setTimeout(hi,500));return}let d=["MESSAGE_EDITED","MESSAGE_DELETED"],c=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],v=d.concat(c,["STREAM_TOKEN_RECEIVED"]),q=!1;v.forEach(function(M){if(!O.has(M)){if(!a[M]){q=!0;return}try{let D=M==="STREAM_TOKEN_RECEIVED"?mi:function(){fi(d.includes(M))},T=eventOn(a[M],D);O.add(M),E.push(function(){T&&typeof T.stop=="function"&&T.stop()})}catch{}}}),q&&bt<20&&(bt+=1,it=setTimeout(hi,500))}hi();let xr=function(){B||!l.显示||y||K||dr().length>1||ci()&&!w||(m=0,Kt(Nt(),!0))};try{t.addEventListener("dmk-setup-ready",xr)}catch{}let br=function(){try{let a=t.localStorage.getItem(ei)==="light"?"light":"dark";a!==l.主题&&N(a,!1)}catch{}};try{t.addEventListener("mz-theme-change",br)}catch{}let Ln=typeof window<"u"?window:t,An=function(){B||qn.销毁()};try{Ln.addEventListener("pagehide",An,{once:!0})}catch{}try{Ln.addEventListener("unload",An,{once:!0})}catch{}let qn={显示:fr,隐藏:Wa,切换页面:ce,刷新:function(){En(!0)},状态:l,销毁:function(){if(!B){if(B=!0,ui(),Je(),G&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(G)}catch{}G=0}clearTimeout(L),clearTimeout(it);try{Za()}catch{}try{z&&(z(),z=null)}catch{}E.forEach(function(a){try{a()}catch{}}),E=[],O.clear();try{t.removeEventListener("dmk-setup-ready",xr)}catch{}try{t.removeEventListener("mz-theme-change",br)}catch{}try{n.removeEventListener("keydown",ur)}catch{}try{Ln.removeEventListener("pagehide",An)}catch{}try{Ln.removeEventListener("unload",An)}catch{}cr(),le.关灯箱(),de(),ue(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si(),o.clear(),r.parentNode&&r.parentNode.removeChild(r);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}Ea=null}}};return t.__DMK_IMMERSION__=qn,Ea=qn,qn}var Ea,Po,Aa=Wt(()=>{nn();an();Oe();Ei();qi();Qn();Kn();ra();Ri();Ca();Ea=null;Po=Sa});var vr=`/* ============================================================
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
`;an();Ei();qi();Qn();Kn();var Ue="dmk-root",gn="dmk-capsule",_a="dmk:shell:pos",ja="dmk:shell:page",Na="dmk:theme",Ji="dmk:mode",Oo={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},Fo=`
#${Ue}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${Ue}[data-theme="dark"]{color-scheme:dark}
#${Ue}[data-theme="light"]{color-scheme:light}
#${Ue} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${gn}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${gn}:active{cursor:grabbing}
#${gn}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${gn} svg{width:20px;height:20px;display:block;pointer-events:none}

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
.dmk-set-hd{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;
  padding:12px 16px;background:var(--ribbon);color:var(--ribbon-ink)}
.dmk-set-hd b{font:700 14.5px var(--serif);letter-spacing:.12em}
.dmk-set-bd{padding:12px 16px 16px}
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
`,qa=null;function he(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Ma(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function rt(t,n,i){let e=he().document.createElement(t);return n&&(e.className=n),i!=null&&(e.textContent=String(i)),e}function hn(t){let n=rt("span");return n.style.display="inline-flex",n.innerHTML=Oo[t]||"",n.firstChild||n}function Xe(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Go(){try{let t=he().localStorage.getItem(_a);if(t){let n=JSON.parse(t);if(typeof n.x=="number"&&typeof n.y=="number")return n}}catch{}return{x:.96,y:.42}}function Vo(t){try{he().localStorage.setItem(_a,JSON.stringify(t))}catch{}}function za(){try{return he().localStorage.getItem(Na)==="dark"?"dark":"light"}catch{return"light"}}function Xo(t){try{he().localStorage.setItem(Na,t==="dark"?"dark":"light")}catch{}}function Uo(){try{let t=he().localStorage.getItem(ja)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":fn.includes(t)?t:""}catch{return""}}function Ta(t){try{he().localStorage.setItem(ja,t)}catch{}}function Qi(t){try{return t.localStorage.getItem(Ji)==="immersion"?"immersion":"native"}catch{return"native"}}function Ba(){let t=he(),n=t.__DMK_SHELL__;if(n){if(t.document.getElementById(Ue))return n;n.销毁()}let i=t.document,e=rt("div");e.id=Ue;let o=rt("style");o.textContent=vr+`
`+Yn+`
`+Fo,e.appendChild(o);let s={开:!1,页:Uo()||"玩家",主题:za(),骰子:Re(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮"};function r(x,ot){if(s.主题=x==="dark"?"dark":"light",e.setAttribute("data-theme",s.主题),G&&(Xe(G),G.appendChild(hn(s.主题==="dark"?"日":"夜")),G.title=s.主题==="dark"?"切换日间":"切换夜间",G.setAttribute("aria-label",G.title)),ot){Xo(s.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let p=rt("button",null);p.id=gn,p.title="打开迷宫饭面板",p.setAttribute("aria-label","打开迷宫饭面板"),p.appendChild(hn("锅")),e.appendChild(p);let f=rt("div","dmk-scrim"),l=rt("div","dmk-wm",s.页),y=rt("div","dmk-drawer");y.setAttribute("role","dialog"),y.setAttribute("aria-modal","true"),y.setAttribute("aria-label","迷宫饭"),e.appendChild(f),e.appendChild(l),e.appendChild(y);let B=rt("div","dmk-top"),$=rt("div","dmk-tabs");$.setAttribute("role","tablist");let H=rt("div","dmk-tools"),X=rt("button","dmk-mode-btn","沉浸");X.type="button",X.title="进入全屏沉浸模式",X.setAttribute("aria-label","进入全屏沉浸模式");let G=rt("button","dmk-ico"),Y=rt("button","dmk-gear");Y.title="设置",Y.setAttribute("aria-label","设置"),Y.appendChild(hn("齿轮"));let J=rt("button","dmk-close");J.title="关闭",J.setAttribute("aria-label","关闭面板"),J.appendChild(hn("关")),H.appendChild(X),H.appendChild(G),H.appendChild(Y),H.appendChild(J),B.appendChild($),B.appendChild(H);let K=rt("div","dmk-gm");K.appendChild(rt("b",null,"GM"));let Z=rt("span");K.appendChild(Z);let u=rt("div","dmk-body dmk-pages-scope");y.appendChild(B),y.appendChild(K),y.appendChild(u),i.body.appendChild(e);let m=Wn({root:e,元素:rt,清空:Xe}),w=Zn({win:t,容器:u,状态:s,请求渲染:et,切页:function(x){s.页=x,Ta(x),u.scrollTop=0,et()},元素:rt,清空:Xe,开灯箱:m.开灯箱});r(s.主题,!1),Fn(t,i),G.addEventListener("click",function(){r(s.主题==="dark"?"light":"dark",!0),nt&&Q()});async function C(){if(!(A||L)){try{t.localStorage.setItem(Ji,"immersion")}catch{}E(!1);try{let x=await Promise.resolve().then(()=>(Aa(),La)),ot=x&&typeof x.挂载沉浸=="function"?x.挂载沉浸():t.__DMK_IMMERSION__;if(ot&&typeof ot.显示=="function"){ot.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(x){try{t.localStorage.setItem(Ji,"native")}catch{}i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),xt("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",x&&x.message)}}}X.addEventListener("click",C);let k=function(){if(A)return;let x=Qi(t)==="immersion";x&&s.开&&E(!1),x||z()};try{t.addEventListener("mz-mode-change",k)}catch{}let h=44,S=22,j=6,R=null,g=null,z=function(){},L=!1,A=!1;(function(){let x=Go(),ot=function(lt,Mt){let St=t.innerWidth||1280,Ht=t.innerHeight||800;return{l:Math.max(j,Math.min(St-h-j,lt)),t:Math.max(j,Math.min(Ht-h-j,Mt))}};z=function(){let lt=t.innerWidth||1280,Mt=t.innerHeight||800,St=ot(x.x*lt-S,x.y*Mt-S);p.style.left=St.l+"px",p.style.top=St.t+"px"},z(),g=function(){L||A||(clearTimeout(R),R=setTimeout(z,120))};try{t.addEventListener("resize",g)}catch{}let ft=null;p.addEventListener("pointerdown",function(lt){ft={x:lt.clientX,y:lt.clientY,l:parseFloat(p.style.left)||0,t:parseFloat(p.style.top)||0,moved:!1};try{p.setPointerCapture(lt.pointerId)}catch{}}),p.addEventListener("pointermove",function(lt){if(!ft)return;let Mt=lt.clientX-ft.x,St=lt.clientY-ft.y;(Math.abs(Mt)>3||Math.abs(St)>3)&&(ft.moved=!0);let Ht=ot(ft.l+Mt,ft.t+St);p.style.left=Ht.l+"px",p.style.top=Ht.t+"px"}),p.addEventListener("pointerup",function(){if(ft){if(ft.moved){let lt=t.innerWidth||1280,Mt=t.innerHeight||800,St=ot(parseFloat(p.style.left)||0,parseFloat(p.style.top)||0);p.style.left=St.l+"px",p.style.top=St.t+"px",x.x=(St.l+S)/lt,x.y=(St.t+S)/Mt,Vo(x)}else E(!s.开);ft=null}}),p.addEventListener("pointercancel",function(){ft=null}),p.addEventListener("keydown",function(lt){(lt.key==="Enter"||lt.key===" ")&&(lt.preventDefault(),E(!s.开))})})();function E(x){if(!(A||L&&x))if(s.开=x,y.classList.toggle("dmk-on",x),f.classList.toggle("dmk-on",x),l.classList.toggle("dmk-on",x),x){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}et();try{y.setAttribute("tabindex","-1"),y.focus()}catch{}}else m.关灯箱(),_(),ue(i),s.滚=u.scrollTop||0}let O=function(){s.开&&E(!1)},it=function(){let x=za();x!==s.主题&&r(x,!1)};try{t.addEventListener("mz-shell-close",O)}catch{}try{t.addEventListener("mz-theme-change",it)}catch{}f.addEventListener("click",function(){if(nt){_();return}E(!1)}),J.addEventListener("click",function(){E(!1)});let bt=function(x){if(!L&&x.key==="Escape"&&s.开){if(x.stopPropagation(),m.已开()){m.关灯箱();return}if(nt){_();return}E(!1)}};i.addEventListener("keydown",bt);function tt(){Xe($),fn.forEach(function(x){let ot=rt("button","dmk-tab",x);ot.setAttribute("role","tab"),ot.setAttribute("aria-selected",String(s.页===x)),ot.addEventListener("click",function(){s.页=x,Ta(x),u.scrollTop=0,et()}),$.appendChild(ot)}),l.textContent=s.页}function et(){let x=Nt();tt(),x.GM锐评?(K.style.display="flex",Z.textContent=x.GM锐评):(K.style.display="none",Z.textContent="");let ot=u.scrollTop||0;if(Xe(u),!x.就绪){u.appendChild(rt("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}w.渲染页(s.页,x),u.scrollTop=Math.max(ot,s.滚),s.滚=0}let nt=null,ct=null,P=null;function Q(){ct&&(ct.textContent=s.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}Y.addEventListener("click",function(){if(nt){_();return}nt=rt("div","dmk-set-scrim"),nt.addEventListener("click",function(Le){Le.target===nt&&_()});let x=rt("div","dmk-set dmk-on");x.setAttribute("role","dialog"),x.setAttribute("aria-modal","true"),x.setAttribute("aria-label","设置");let ot=rt("div","dmk-set-hd");ot.appendChild(rt("b",null,"设置"));let ft=rt("button","dmk-ico");ft.setAttribute("aria-label","返回"),ft.appendChild(hn("关")),ft.addEventListener("click",_),ot.appendChild(ft);let lt=rt("div","dmk-set-bd"),Mt=rt("div","dmk-row");Mt.appendChild(rt("span","k","界面模式"));let St=rt("button","dmk-btn","切到沉浸模式");St.addEventListener("click",function(){_(),C()}),Mt.appendChild(St),lt.appendChild(Mt);let Ht=rt("div","dmk-row");Ht.appendChild(rt("span","k","外观")),ct=rt("button","dmk-btn is-ghost"),Q(),ct.addEventListener("click",function(){r(s.主题==="dark"?"light":"dark",!0),Q()}),Ht.appendChild(ct),lt.appendChild(Ht);let Gt=rt("button","dmk-switch"+(s.骰子?" dmk-on":""));Gt.setAttribute("aria-label","骰子开关"),Gt.setAttribute("aria-pressed",String(!!s.骰子)),Ce(Gt,function(){s.骰子=Dn(!s.骰子),Gt.classList.toggle("dmk-on",s.骰子),Gt.setAttribute("aria-pressed",String(s.骰子)),P&&P.刷新()});let oe=rt("div","dmk-row");oe.appendChild(rt("span","k","暗骰池")),oe.appendChild(Gt),lt.appendChild(oe),P=On({doc:i,元素:rt,清空:Xe,读池:Hn,掷一轮:sn,订阅骰池:Rn,骰子已开:Re}),lt.appendChild(P.node),lt.appendChild(Un({doc:i,元素:rt,提示:xt,win:t})),x.appendChild(ot),x.appendChild(lt),nt.appendChild(x),e.appendChild(nt)});function _(){P&&(P.销毁(),P=null),nt&&nt.parentNode&&nt.parentNode.removeChild(nt),nt=null,ct=null}let F=Nn(function(){s.开&&!L&&!A&&et()}),mt=Ma(t),Ct=null,_t=null,Pt=0;function Dt(x){A||(L=!x,e.style.display=x?"":"none",x?(z(),s.开&&et()):s.开?E(!1):_())}function It(){if(A||Ct)return;let x=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!x||!x.CHAT_CHANGED){Pt<20&&(Pt+=1,_t=setTimeout(It,500));return}try{let ot=eventOn(x.CHAT_CHANGED,function(){if(A)return;let ft=Ma(t);if(ft!==void 0){if(!mt&&ft){mt=ft,Dt(!0);return}mt&&Dt(ft===mt)}});Ct=function(){ot&&typeof ot.stop=="function"&&ot.stop()}}catch{}}It();let b=typeof window<"u"?window:t,N=function(){A||yt.销毁()};try{b.addEventListener("pagehide",N,{once:!0})}catch{}try{b.addEventListener("unload",N,{once:!0})}catch{}let yt={开:function(){E(!0)},关:function(){E(!1)},切换:function(){E(!s.开)},进入沉浸:C,刷新:et,状态:s,销毁:function(){if(!A){A=!0;try{F()}catch{}try{clearTimeout(_t),_t=null}catch{}try{Ct&&(Ct(),Ct=null)}catch{}try{clearTimeout(R),g&&t.removeEventListener("resize",g)}catch{}try{t.removeEventListener("mz-shell-close",O)}catch{}try{t.removeEventListener("mz-theme-change",it)}catch{}try{t.removeEventListener("mz-mode-change",k)}catch{}try{i.removeEventListener("keydown",bt)}catch{}try{b.removeEventListener("pagehide",N)}catch{}try{b.removeEventListener("unload",N)}catch{}m.关灯箱(),_(),He(),Fr(t,i);try{let x=i.querySelector(".dmk-toast");x&&x.parentNode&&x.parentNode.removeChild(x)}catch{}e.parentNode&&e.parentNode.removeChild(e);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}qa=null}}};return t.__DMK_SHELL__=yt,qa=yt,Qi(t)==="immersion"&&setTimeout(function(){!A&&!L&&Qi(t)==="immersion"&&C()},0),yt}typeof window<"u"&&typeof document<"u"&&(Ba(),Dr());var Ds=Ba;export{Ds as default,Ba as 挂载};
