var Pa=Object.defineProperty;var Wt=(t,n,i)=>()=>{if(i)throw i[0];try{return t&&(n=t(t=0)),n}catch(e){throw i=[e],e}};var Fa=(t,n)=>{for(var i in n)Pa(t,i,{get:n[i],enumerable:!0})};function Ce(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function wt(t,n){return Ce(t)?t:n}function Ln(t,n=0){let i=Number(t);return Number.isFinite(i)?i:n}function Be(t,n=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):n}function hr(t){return Array.isArray(t)?t:[]}function Ka(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&Ce(t.data.stat_data))return t.data.stat_data;if(t&&Ce(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(Ce(t)&&Ce(t.stat_data))return t.stat_data;if(Ce(t))return t}}catch{}return{}}function br(){let t=Ka(),n=Object.keys(t).length>0,i=wt(t.世界,{}),e=wt(t.玩家,{}),s=wt(wt(t.料理,{}).图鉴,{});return{就绪:n,世界:{时刻:{...gr,...wt(i.时刻,{})},位置:{...xr,...wt(i.位置,{})},深度:i.深度===void 0?"无":i.深度,天气:Be(i.天气),营地:Be(i.营地),成长度:Ln(i.成长度,1),迷宫之主:Be(i.迷宫之主,"无"),君主:Be(i.君主,"无"),节点:wt(i.节点,{}),里程碑:wt(i.里程碑,{}),账本:wt(i.账本,{}),传闻:hr(i.传闻).filter(function(l){return typeof l=="string"&&l})},玩家:{身份:{...Xa,...wt(e.身份,{})},属性:{...Va,...wt(e.属性,{})},生命:{...Ga,...wt(e.生命,{})},金钱:Ln(e.金钱,0),欲念:Be(e.欲念),技能:hr(e.技能).filter(Ce),装备:{武器:null,防具:null,饰品:null,...wt(e.装备,{})},背包:wt(e.背包,{}),状态:{体虚:!1,异常:{},...wt(e.状态,{})}},人物:wt(t.人物,{}),在场:wt(t.在场,{}),委托:wt(t.委托,{}),料理:{图鉴:{原作:wt(s.原作,{}),原创:wt(s.原创,{})}},饱食度:Ln(t.饱食度,0),士气:Ln(t.士气,0),GM锐评:Be(t.GM锐评)}}function qn(t){let n=wt(t,gr);return!n.年&&!n.月&&!n.日?"时间未定":n.年+"年"+n.月+"月"+n.日+"日"+(n.时间?" "+n.时间:"")}function vr(t){let n=wt(t,{}),i=n.深度,e=wt(n.位置,xr);if(i!=="无"&&i!==void 0){let s=nn[i]||"第"+i+"层";return(e.小地点||e.小区域||s)+"·"+s}return[e.大区域,e.小区域,e.小地点].filter(Boolean).join("·")||"位置未定"}var Ga,Va,Xa,gr,xr,nn,rn=Wt(()=>{Ga={当前HP:0,最大HP:0,当前MP:0,最大MP:0},Va={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},Xa={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},gr={年:0,月:0,日:0,时间:""},xr={大区域:"",小区域:"",小地点:""};nn={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function an(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function zn(){try{return an().document}catch{return document}}function Nt(){return br()}function xt(t){try{let n=zn();(!Pt||!Pt.isConnected)&&(Pt=n.createElement("div"),Pt.className="dmk-toast",Pt.setAttribute("role","status"),Pt.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",n.body.appendChild(Pt)),Pt.textContent=String(t),clearTimeout(kr),kr=setTimeout(function(){Pt&&Pt.parentNode&&Pt.parentNode.removeChild(Pt),Pt=null},2600)}catch{}}function De(t,n){let i=n||{},e=String(t||"").trim();if(!e)return!1;try{let l=zn().querySelector("#send_textarea");if(!l)return yr(e,"没找到输入框，已复制文本");let r=String(l.value||"").replace(/\s+$/,"");l.value=r?r+`
`+e:e;try{l.dispatchEvent(new(an().Event||Event)("input",{bubbles:!0}))}catch{}try{l.focus()}catch{}try{l.setSelectionRange(l.value.length,l.value.length)}catch{}return xt(i.提示||"已填进输入框，检查后按发送"),!0}catch{return yr(e,"无法写入输入框，已复制文本")}}function yr(t,n){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),xt(n),!0}catch{}return xt("无法写入输入框，也无法复制；请手动输入"),!1}function ui(t,n){let i=Date.now(),e=n===void 0?600:n;return fi[t]&&i-fi[t]<e?!1:(fi[t]=i,!0)}function wr(){let t=new Set,n=[],i=function(e){e&&!t.has(e)&&(t.add(e),n.push(e))};return Object.keys(An).forEach(function(e){i(An[e])}),i("宝藏虫零食"),i("红龙餐"),n}function Za(t){let n=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!n)return"";if(Mn.has(n))return n;if(Ie[n])return Ie[n];let i=n.replace(Ua,"").trim();if(i&&i!==n){if(n=i,Mn.has(n))return n;if(Ie[n])return Ie[n]}let e=n.replace(Wa,"").trim();return e&&Mn.has(e)?e:e&&Ie[e]?Ie[e]:n}function Cr(t,n){let i=Za(t);return Ya.has(i)?"宝藏虫零食":i==="红龙"?"红龙餐":An[i+"|"+n]||null}function Er(t){let n=t||{},i=String(n.主材||"").trim(),e=String(n.做法||"").trim(),s=(n.辅材||[]).filter(Boolean),l=Object.keys(n.消耗||{}).map(function(w){return w+"×"+n.消耗[w]});if(!i||!e||!l.length)return"";let r=Cr(i,e);return"〔料理｜"+(r||e+i)+"｜"+(r?"原作":"原创")+"｜主材 "+i+"｜做法 "+e+"｜辅材 "+(s.length?s.join("、"):"无")+"｜消耗 "+l.join("、")+"〕"}function Sr(t,n){let i=[],e=Object.create(null),s=n||[],l=s.includes("烤");return(t||[]).forEach(function(r){s.forEach(function(f){let w=Cr(r,f);if(w&&!e[w]){e[w]=1;let o=l&&(w==="宝藏虫零食"||w==="红龙餐")?"烤":f;i.push({菜名:w,主材:r,做法:o})}})}),i}function Lr(t){let n=String(t||"").trim();return n?"我前往"+n+"。":""}function Tn(t){let n=[],i=0,e=function(){clearTimeout(i),i=setTimeout(function(){try{t()}catch{}},80)};try{let s=an();if(typeof eventOn=="function"&&s.tavern_events){let l=s.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(l[r]){let f=eventOn(l[r],e);n.push(function(){f&&typeof f.stop=="function"&&f.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(l){if(Mvu.events[l]){let r=eventOn(Mvu.events[l],e);n.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(i),n.forEach(function(s){try{s()}catch{}})}}function Ee(t,n,i){t&&(i&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",i),t.addEventListener("click",function(e){n(e,t)}),t.addEventListener("keydown",function(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),n(e,t))}))}var Pt,kr,fi,Ya,An,he,Mn,Ie,Ua,Wa,on=Wt(()=>{rn();Pt=null,kr=0;fi=Object.create(null);Ya=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),An={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},he=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];Mn=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(An).forEach(function(t){Mn.add(t.split("|")[0])});Ie={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},Ua=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,Wa=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function bi(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function zr(t){try{let n=t&&t.SillyTavern,i=n&&typeof n.getContext=="function"?n.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let e=i.characterId;if(e==null||e==="")return null;let s=i.characters,l=(Array.isArray(s)||s)&&s[e];return l&&l.avatar?"char:"+String(l.avatar):"charId:"+String(e)}catch{return}}function qr(){let t=zr(bi());return t===void 0?!0:!He&&t?(He=t,!0):He?t===He:!0}function Tr(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function _r(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function vi(){let t=Tr()[Mr];return Object.assign({},Qa,t&&typeof t=="object"?t:{})}function Re(){return!!vi().enabled}function Bn(t){let n=vi();return _r({[Mr]:Object.assign({},n,{enabled:!!t})}),t||sn(),ki(),!!t}function In(){let t=Tr()[Ar];return t&&Array.isArray(t.rolls)?t:null}function Ja(t){try{let n=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(n),n[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function to(t,n){let i=[];for(let e=0;e<t;e++)i.push(Ja(n));return i}function eo(t,n){let i=t.map((e,s)=>"骰"+(s+1)+":"+e).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+n+" × "+t.length+"：{ "+i+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function no(t,n){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([hi])}catch{}try{return injectPrompts([{id:hi,position:"in_chat",depth:0,role:"system",content:eo(t,n),should_scan:!1}],{once:!0}),!0}catch{return!1}}function sn(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([hi])}catch{}}function ln(){let t=vi();if(!t.enabled)return null;let n=to(t.count,t.faces);return _r({[Ar]:{rolls:n,faces:t.faces,at:Date.now()}}),no(n,t.faces),ki(),n}function Dn(t){return jn.push(t),function(){jn=jn.filter(n=>n!==t)}}function ki(){jn.forEach(t=>{try{t()}catch{}})}function $e(){if(xi.forEach(t=>{try{t()}catch{}}),xi=[],Nn){try{Nn()}catch{}Nn=null}sn(),He=null,gi=!1}function jr(){if(gi)return $e;gi=!0,He=zr(bi());let t=bi(),n=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!n)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),$e;function i(l){l&&typeof l.stop=="function"&&xi.push(()=>l.stop())}if(n.MESSAGE_SENT)try{let l=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;i(l(n.MESSAGE_SENT,function(){if(!qr()){sn();return}ln()}))}catch(l){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",l)}if(n.GENERATION_ENDED)try{i(eventOn(n.GENERATION_ENDED,sn))}catch{}if(n.CHAT_CHANGED)try{i(eventOn(n.CHAT_CHANGED,function(){sn(),qr()&&ki()}))}catch{}let e=typeof window<"u"?window:t,s=function(){$e()};try{e.addEventListener("pagehide",s,{once:!0})}catch{}try{e.addEventListener("unload",s,{once:!0})}catch{}return Nn=function(){try{e.removeEventListener("pagehide",s)}catch{}try{e.removeEventListener("unload",s)}catch{}},$e}var Mr,Ar,hi,Qa,gi,jn,He,xi,Nn,yi=Wt(()=>{Mr="dice_lite_config",Ar="dice_lite_pool",hi="dmk-dice-pool",Qa={enabled:!0,faces:100,count:16},gi=!1,jn=[],He=null,xi=[],Nn=null});function Dr(t){if(!(!t||!t.head))try{let n=t.getElementById(Nr);if(n){n.textContent!==wi&&(n.textContent=wi);return}let i=t.createElement("style");i.id=Nr,i.textContent=wi,t.head.appendChild(i)}catch{}}function ro(t){try{return t.localStorage.getItem(io)==="dark"?"dark":"light"}catch{return"light"}}function ao(){let t=Nt()||{},n=t.世界&&t.世界.位置||{},i=String(n.小地点||"").trim();return i?"就在「"+i+"」扎营休整。":"就地扎营休整。"}function Ci(t){let n=ao();return typeof t=="function"?(t(n,"已填入扎营行动，可按需补充后发送"),n):(De(n,{提示:"已填入扎营行动，可按需补充后发送"}),n)}function oo(t){try{let n=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(n&&typeof n.getRandomValues=="function"){let i=new Uint32Array(1);return n.getRandomValues(i),i[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function Br(t){return t===100?"00":String(t).padStart(2,"0")}function so(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function Zt(t,n,i){let e=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",n):t.createElement(n);return i&&Object.keys(i).forEach(function(s){e.setAttribute(s,String(i[s]))}),e}function Ir(t){let n=Zt(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return n.appendChild(Zt(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),n.appendChild(Zt(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),n}function lo(t){let n=Zt(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),i=Zt(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(e){i.appendChild(Zt(t,"line",{x1:e[0],y1:e[1],x2:e[2],y2:e[3]}))}),n.appendChild(i),n}function ge(t){if(typeof Hn=="function"){let n=Hn;Hn=null;try{n()}catch{}}try{let n=t&&t.getElementById?t.getElementById(R):null;n&&n.parentNode&&n.parentNode.removeChild(n)}catch{}}function Ei(t,n,i){let e=i||{},s=t||zn(),l=n||an();Dr(s),ge(s);let r=s.createElement("div");r.id=R,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",e.主题||ro(l));let f=s.createElement("div");f.className="qa-slip";let w=s.createElement("div");w.className="qa-sheen",f.appendChild(w);let o=s.createElement("div");o.className="qa-hd";let v=s.createElement("div");v.style.cssText="display:flex;align-items:center;gap:8px";let D=s.createElement("span");D.className="qa-badge",D.textContent="D100";let tt=s.createElement("span");tt.className="qa-tag",tt.textContent="掷出中…",v.appendChild(D),v.appendChild(tt);let G=s.createElement("button");G.type="button",G.className="qa-close",G.setAttribute("aria-label","关闭"),G.textContent="×",o.appendChild(v),o.appendChild(G),f.appendChild(o);let P=s.createElement("div");P.className="qa-stage",P.title="点击可跳过动画直接定格",P.appendChild(lo(s));let V=s.createElement("div");V.className="qa-die-wrap";let W=Ir(s),et=s.createElement("span");et.className="qa-die-num",et.textContent="0",V.appendChild(W),V.appendChild(et);let X=s.createElement("div");X.className="qa-die-wrap";let Z=Ir(s),m=s.createElement("span");m.className="qa-die-num",m.textContent="0",X.appendChild(Z),X.appendChild(m),P.appendChild(V),P.appendChild(X),f.appendChild(P);let c=s.createElement("div");c.className="qa-ft";let A=s.createElement("span");A.className="qa-hint",A.textContent="点骰面可跳过";let b=s.createElement("div");b.className="qa-acts";let _=s.createElement("button");_.type="button",_.className="qa-btn",_.textContent="填入";let T=s.createElement("button");T.type="button",T.className="qa-btn is-pri",T.textContent="再掷",b.appendChild(_),b.appendChild(T),c.appendChild(A),c.appendChild(b),f.appendChild(c),r.appendChild(f),s.body.appendChild(r);let N=0,I=0,K=[],x=null,M=!1,L=100,q="00",C=(()=>{try{return!!(l.matchMedia&&l.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),Y=typeof l.setTimeout=="function"?l.setTimeout.bind(l):setTimeout,rt=typeof l.clearTimeout=="function"?l.clearTimeout.bind(l):clearTimeout;function bt(){if(typeof l.cancelAnimationFrame=="function"){if(N)try{l.cancelAnimationFrame(N)}catch{}if(I)try{l.cancelAnimationFrame(I)}catch{}}if(N=0,I=0,K.forEach(function(H){try{rt(H)}catch{}}),K=[],x){try{typeof W.removeEventListener=="function"&&W.removeEventListener("animationend",x)}catch{}x=null}}function J(H){bt(),M=!1;let U=Br(H);q=U,V.classList.remove("spin-l"),X.classList.remove("spin-r"),et.textContent=U[0],m.textContent=U[1];let S=so(H);f.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),S.cls&&f.classList.add(S.cls);let $=S.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof l.requestAnimationFrame=="function"?l.requestAnimationFrame(function(){f.classList.add($)}):f.classList.add($),tt.textContent=S.text,tt.style.color=S.color,A.textContent="结果："+U+(H===100?"（视作 100）":"")}function nt(){bt(),L=oo(l);let H=Br(L);if(f.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),V.classList.remove("spin-l"),X.classList.remove("spin-r"),C||typeof l.requestAnimationFrame!="function"){J(L);return}M=!0,tt.textContent="掷出中…",tt.style.color="var(--qa-cyan)",A.textContent="点骰面可跳过",N=l.requestAnimationFrame(function(){N=0,I=l.requestAnimationFrame(function(){if(I=0,!!M){V.classList.add("spin-l"),X.classList.add("spin-r"),[55,125,205,295].forEach(function(U){K.push(Y(function(){M&&(et.textContent=String(Math.floor(Math.random()*10)),m.textContent=String(Math.floor(Math.random()*10)))},U))}),K.push(Y(function(){M&&(et.textContent=H[0],m.textContent=H[1])},390)),x=function(){M&&J(L)};try{typeof W.addEventListener=="function"&&W.addEventListener("animationend",x)}catch{}K.push(Y(function(){M&&J(L)},690))}})})}function it(){ge(s)}let pt=function(H){H.key==="Escape"&&(H.stopPropagation(),it())};try{s.addEventListener("keydown",pt)}catch{}return r.addEventListener("click",function(H){H.target===r&&it()}),G.addEventListener("click",it),P.addEventListener("click",function(){M&&J(L)}),T.addEventListener("click",nt),_.addEventListener("click",function(){M&&J(L);let H="（自掷 D100 = "+q+"）";typeof e.填入=="function"?e.填入(H,"已填入自掷结果："+q):De(H,{提示:"已填入自掷结果："+q}),it()}),Hn=function(){bt();try{s.removeEventListener("keydown",pt)}catch{}r.parentNode&&r.parentNode.removeChild(r)},nt(),{关:it,重掷:nt}}function $n({doc:t,元素:n,清空:i,读池:e,掷一轮:s,订阅骰池:l,骰子已开:r}){Dr(t);let f=n("div","dmk-pool-box"),w=n("div","dmk-pool-hd"),o=n("small"),v=n("button","dmk-pool-reroll","重摇本轮骰池");v.type="button",w.appendChild(o),w.appendChild(v),f.appendChild(w);let D=n("div");f.appendChild(D);function tt(){i(D);let P=typeof r=="function"?!!r():!0;if(v.disabled=!P,!P){o.textContent="暗骰池已关闭",D.appendChild(n("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let V=typeof e=="function"?e():null,W=V&&Array.isArray(V.rolls)?V.rolls:[];if(!W.length){o.textContent="本轮尚未生成",D.appendChild(n("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}o.textContent="本轮 D"+(V.faces||100)+" × "+W.length+"（只读）";let et=n("div","dmk-pool-grid");W.forEach(function(X,Z){let m=n("div","dmk-pool-cell");m.appendChild(n("span",null,"骰"+(Z+1))),m.appendChild(n("b",null,String(X))),et.appendChild(m)}),D.appendChild(et)}v.addEventListener("click",function(){let P=typeof s=="function"?s():null;tt(),xt(P?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),tt();let G=typeof l=="function"?l(tt):function(){};return{node:f,刷新:tt,销毁:function(){try{G()}catch{}}}}function Rn(t,n){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return Ci()},投掷:function(){return Ei(n,t)}}}catch{}}function Hr(t,n){ge(n);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var R,Nr,io,wi,Hn,Si=Wt(()=>{on();R="dmk-d100-pop",Nr="dmk-quick-actions-css",io="dmk:theme",wi=`
#${R}{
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
#${R}[data-theme="dark"]{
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
#${R} *{box-sizing:border-box}
#${R} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${R} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${R}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${R} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${R}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${R} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${R} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${R} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${R} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${R} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${R} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${R} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${R} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${R} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${R} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${R} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${R} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${R} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${R} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${R} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${R} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${R} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${R} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${R} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${R} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${R} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${R} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${R} .qa-slip.is-crit .qa-die-num{color:#543400}
#${R}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${R} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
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
#${R} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${R} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${R} .qa-die-wrap.spin-l .qa-die-num,
#${R} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${R} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${R} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${R} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${R} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${R} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${R} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${R} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${R} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${R} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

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
  #${R} .qa-slip,#${R} .qa-sheen,#${R} .qa-rays,
  #${R} .qa-die-svg,#${R} .qa-die-num{animation:none !important;transition:none !important}
}
`;Hn=null});function qi(t,n=0){return/^https?:\/\//.test(t)?t:($r[n]||$r[0])+t}function Pn(t){let n=On[String(t||"").trim()];return!n||!po.has(n)?null:Oe+"file/manfan/"+n+".webp"}function dn(t){let n=Rr[String(t||"").trim()];return n?Oe+"file/manfan/"+n+"-s.webp":null}function pn(t){let n=Rr[String(t||"").trim()];return n?Oe+"file/manfan/"+n+".webp":null}var Oe,$r,Li,ie,On,po,Rr,Pe=Wt(()=>{Oe="https://cloudflare-imgbed-6au.pages.dev/",$r=[Oe],Li={世界:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp",迷宫:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp"};ie={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},On={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},po=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);Rr={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function Xt(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function Vr(t,n,i=""){try{let e=Xt(t),s=e&&e.localStorage?e.localStorage.getItem(n):null;return s??i}catch{return i}}function Xr(t,n,i){try{let e=Xt(t);return!e||!e.localStorage?!1:(i===""||i===null||i===void 0?e.localStorage.removeItem(n):e.localStorage.setItem(n,String(i)),!0)}catch{return!1}}function Fn(t){return Vr(t,Pr,"0")==="1"}function uo(t,n){return Xr(t,Pr,n?"1":"0")}function Ge(t){return Vr(t,Fr,"1")!=="0"}function ho(t,n){return Xr(t,Fr,n?"1":"0")}function go(t){let n=Xt(t);return n&&typeof n.fetch=="function"?n.fetch.bind(n):typeof fetch=="function"?fetch:null}function Ai(t,n){let i=String(t||"");if(!i.startsWith("/"))return i;try{let e=typeof location<"u"?String(location.protocol||""):"",s=Xt(n),l=s&&s.location?String(s.location.origin||""):"";if(/^(about|blob):$/i.test(e)&&/^https?:\/\//i.test(l))return l+i}catch{}return i}function zi(t){let n=String(t||"").trim();if(!n)return"";let i=n.split("#")[0].split("?")[0],e=i.match(/\/([^/]+)$/);return e?e[1]:i}function xo(t,n=[],i){let e=String(t||"").trim(),s=[],l=f=>{let w=String(f||"").trim();w&&!s.includes(w)&&s.push(w)};if(!e)return s;let r=zi(e);return Fn(i)&&r&&l(Ai(Mi+r,i)),l(qi(e)),Array.isArray(n)&&n.forEach(f=>{if(!f)return;let w=zi(f);Fn(i)&&w&&l(Ai(Mi+w,i)),l(qi(f))}),s}function Ti(t){if(Fe)return Fe;let n=Xt(t),i=n&&n.indexedDB?n.indexedDB:typeof indexedDB<"u"?indexedDB:null;return!i||typeof i.open!="function"?Promise.resolve(null):(Fe=new Promise(e=>{try{let s=i.open(co,mo);s.onupgradeneeded=()=>{let l=s.result;l.objectStoreNames.contains("bundles")||l.createObjectStore("bundles",{keyPath:"key"}),l.objectStoreNames.contains("images")||l.createObjectStore("images",{keyPath:"key"})},s.onsuccess=()=>e(s.result),s.onerror=()=>{Fe=null,e(null)},s.onblocked=()=>e(null)}catch{Fe=null,e(null)}}),Fe)}async function bo(t,n){if(!t||!Ge(n))return null;if(Se.has(t))return Se.get(t);let i=await Ti(n);return i?new Promise(e=>{try{let l=i.transaction("images","readonly").objectStore("images").get(t);l.onsuccess=()=>{let r=l.result;if(!r||!r.blob)return e(null);let f=Xt(n),w=f&&f.URL||URL;if(!w||typeof w.createObjectURL!="function")return e(null);let o=w.createObjectURL(r.blob);Se.set(t,o),e(o)},l.onerror=()=>e(null)}catch{e(null)}}):null}async function vo(t,n,i){if(!t||!n||!/^https?:\/\//i.test(n)||!Ge(i))return;let e=Xt(i),s=e&&e.fetch||(typeof fetch=="function"?fetch:null);if(!s)return;let l=await Ti(i);if(l)try{let r=await s(n,{mode:"cors",credentials:"omit"});if(!r||!r.ok)return;let f=await r.blob();if(!f||f.size<16||f.size>4*1024*1024)return;let w=Date.now();await new Promise(o=>{try{let v=l.transaction("images","readwrite"),D=v.objectStore("images");D.put({key:t,blob:f,url:n,size:f.size,at:w});let tt=D.getAll();tt.onsuccess=()=>{let G=Array.isArray(tt.result)?tt.result:[];G.length>Or&&(G.sort((P,V)=>(P.at||0)-(V.at||0)),G.slice(0,G.length-Or).forEach(P=>{P&&P.key&&D.delete(P.key)}))},v.oncomplete=()=>o(),v.onerror=()=>o()}catch{o()}})}catch{}}function re(t,n,i={}){let{额外备用:e=[],回调失败:s=null,回调成功:l=null,win:r=null}=i;if(!t)return;let f=xo(n,e,r);if(!f.length){typeof s=="function"&&s();return}let w=zi(n)||String(n),o=0,v=!1,D=!1,tt=!1,G=String(Date.now())+":"+Math.random().toString(36).slice(2,7);t._dmkImgTok=G;let P=()=>{t._dmkImgTok!==G||tt||(tt=!0,typeof s=="function"&&s())},V=()=>{if(!(t._dmkImgTok!==G||tt)){if(o+=1,o<f.length){t.src=f[o];return}if(!D&&Ge(r)){D=!0,bo(w,r).then(W=>{t._dmkImgTok!==G||tt||(W?(v=!0,t.src=W):P())});return}P()}};if(t.onerror=()=>{if(!(t._dmkImgTok!==G||tt)){if(v){if(v=!1,Se.delete(w),D){P();return}o=0,t.src=f[0];return}V()}},t.onload=()=>{t._dmkImgTok===G&&(tt=!0,typeof l=="function"&&l(t.src),!v&&/^https?:\/\//i.test(String(t.src||""))&&Ge(r)&&vo(w,t.src,r))},Ge(r)&&!Fn(r)){let W=Se.get(w);if(W){v=!0,t.src=W;return}}t.src=f[0]}async function ko(t){let n=Xt(t),i=go(n);if(!i)return{ok:!1,status:0,error:"当前环境无 fetch"};let e=typeof AbortController=="function"?new AbortController:null,s=e?setTimeout(()=>e.abort(),3500):0;try{let l=await i(Ai(Mi+"world-s.webp",n),{method:"HEAD",cache:"no-store",credentials:"same-origin",signal:e?e.signal:void 0});clearTimeout(s);let r=String(l&&l.headers&&typeof l.headers.get=="function"&&l.headers.get("content-type")||"").toLowerCase();return l&&l.ok&&r.includes("text/html")?{ok:!1,status:l.status||0,error:"返回了 HTML 页面（可能未放置文件或被登录拦截）"}:{ok:!!(l&&l.ok),status:l&&l.status||0}}catch(l){return clearTimeout(s),{ok:!1,status:0,error:String(l&&l.message||l)}}}async function yo(t,n){let i=Xt(n),e=i&&i.fetch||(typeof fetch=="function"?fetch:null);if(!e)return null;for(let s of fo){let l=s.raw?`${s.prefix}${t}/main/dist/manifest.json?t=${Date.now()}`:`${s.prefix}${t}@main/dist/manifest.json?t=${Date.now()}`,r=typeof AbortController=="function"?new AbortController:null,f=r?setTimeout(()=>r.abort(),4e3):0;try{let w=await e(l,{cache:"no-store",credentials:"omit",signal:r?r.signal:void 0});if(clearTimeout(f),!w||!w.ok)continue;let o=await w.json(),v=o&&o.artifacts&&o.artifacts.manfan;if(o&&o.schema===1&&o.repo===t&&v&&/^[0-9a-f]{64}$/i.test(String(v.sha256||"")))return{version:String(o.version||""),sha256:String(v.sha256).toLowerCase(),bytes:Number(v.bytes)||0,host:s.prefix}}catch{clearTimeout(f)}}return null}async function wo(t){let n=Xt(t),i=n&&n.__DMK_VERSIONS__||{},e=[];for(let s of Gr){let l=i[s.repo]||null,r=await yo(s.repo,n),f="unreachable";r&&(!l||!l.sha256?f="unknown-local":String(l.sha256).toLowerCase()===r.sha256?f="latest":f="update"),e.push({repo:s.repo,label:s.label,localVersion:l?String(l.version||"未知"):"未登记",localSha:l&&l.sha256?String(l.sha256).slice(0,7):"—",localSource:l?String(l.source||""):"",remoteVersion:r?r.version||"未知":"—",remoteSha:r?r.sha256.slice(0,7):"—",status:f})}return{ok:e.some(s=>s.status!=="unreachable"),items:e}}async function Co(t){let n=Xt(t),i=0;Se.forEach(s=>{try{(n&&n.URL||URL).revokeObjectURL(s),i+=1}catch{}}),Se.clear();try{n&&n.localStorage&&["dmk:cdn:frontend","dmk:cdn:jinshouzhi","dmk:cdn:setup","dmk:cdn:mvu","dmk:cdn:zod"].forEach(s=>{n.localStorage.removeItem(s)})}catch{}let e=await Ti(n);return e?(await new Promise(s=>{try{let l=e.transaction(["bundles","images"],"readwrite");l.objectStore("bundles").clear(),l.objectStore("images").clear(),l.oncomplete=()=>s(),l.onerror=()=>s()}catch{s()}}),{ok:!0,idb:!0,revoked:i}):{ok:!0,idb:!1,revoked:i}}function Gn({doc:t,元素:n,提示:i,win:e}){let s=Xt(e),l=n("div","dmk-ar-box");l.style.cssText="display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;";let r=n("div","dmk-ar-hd");r.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";let f=n("b",null,"离线资源与更新");f.style.cssText="font-size:12.5px;letter-spacing:.04em;",r.appendChild(f);let w="min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;",o=n("button","dmk-ar-btn","检查更新");o.type="button",o.style.cssText=w,r.appendChild(o),l.appendChild(r);let v=n("div","dmk-ar-vers");v.style.cssText="display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;";let D=s&&s.__DMK_VERSIONS__||{},tt=m=>{for(;v.firstChild;)v.removeChild(v.firstChild);if(m&&m.length){m.forEach(c=>{let A=c.status==="latest"?"已最新":c.status==="update"?`有新版 ${c.remoteVersion} (${c.remoteSha})，刷新生效`:c.status==="unknown-local"?`远端 ${c.remoteVersion} (${c.remoteSha})`:"远端不可达",b=n("div",null,`${c.label}：${c.localVersion} (${c.localSha}) · ${A}`);v.appendChild(b)});return}Gr.forEach(c=>{let A=D[c.repo],b=A?`${c.label}：${A.version||"未知"} (${String(A.sha256||"").slice(0,7)||"—"}${A.source?" · "+A.source:""})`:`${c.label}：未登记（旧版 loader 或未加载）`;v.appendChild(n("div",null,b))})};tt(null),l.appendChild(v),o.addEventListener("click",async()=>{o.disabled=!0,o.textContent="检查中…";try{let m=await wo(s);tt(m.items);let c=m.items.some(A=>A.status==="update");typeof i=="function"&&i(c?"发现组件新版本，刷新页面即可验证切换":m.ok?"已核对远端清单":"远端清单暂不可达")}finally{o.disabled=!1,o.textContent="检查更新"}});let G=(m,c,A)=>{let b=!!m,_=n("div","dmk-ar-toggle");_.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;";let T=n("button","dmk-ar-switch");T.type="button",T.setAttribute("role","switch"),T.setAttribute("aria-label",c);let N=n("span","dmk-ar-knob"),I=()=>{T.setAttribute("aria-checked",b?"true":"false"),T.style.cssText="width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;"+(b?"background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));":"background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));"),N.style.cssText="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;"+(b?"left:20px;background:#fff;":"left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));")};T.appendChild(N),I();let K=()=>{b=!b,I(),A(b)};T.addEventListener("click",M=>{M&&typeof M.stopPropagation=="function"&&M.stopPropagation(),K()});let x=n("span",null,c);return x.style.cssText="user-select:none;line-height:1.3;",x.addEventListener("click",K),_.appendChild(T),_.appendChild(x),_},P=n("div","dmk-ar-row");P.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let V=G(Fn(s),"优先本地 /user/files/manfan/",m=>{uo(s,m),typeof i=="function"&&i(m?"已开启本地 /user/files/manfan/ 优先，刷新生效":"已切回线上优先")}),W=n("button","dmk-ar-btn","探测本地");W.type="button",W.style.cssText=w,W.addEventListener("click",async()=>{W.disabled=!0;let m=await ko(s);W.disabled=!1;let c=m.ok?"探测成功：找到本地资源（HTTP "+m.status+"）":m.error||"未找到 /user/files/manfan/world-s.webp（请放到 SillyTavern/data/<用户>/user/files/manfan/）";typeof i=="function"&&i(c)}),P.appendChild(V),P.appendChild(W),l.appendChild(P);let et=n("div","dmk-ar-row");et.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let X=G(Ge(s),"图片离线缓存（IndexedDB）",m=>{ho(s,m),typeof i=="function"&&i(m?"已开启图片离线缓存":"已关闭图片离线缓存")}),Z=n("button","dmk-ar-btn","清空离线缓存");return Z.type="button",Z.style.cssText=w,Z.addEventListener("click",async()=>{Z.disabled=!0,await Co(s),Z.disabled=!1,typeof i=="function"&&i("已清空离线脚本、图片缓存与镜像测速记忆")}),et.appendChild(X),et.appendChild(Z),l.appendChild(et),l}var Mi,Pr,Fr,co,mo,Or,fo,Gr,Se,Fe,Vn=Wt(()=>{Pe();Mi="/user/files/manfan/",Pr="dmk:localPack",Fr="dmk:imgCache",co="dmk-asset-cache-v1",mo=1,Or=120,fo=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],Gr=[{repo:"azoth8010/st-frontend",label:"前端外壳"},{repo:"azoth8010/jinshouzhi",label:"金手指"},{repo:"azoth8010/st-setup",label:"建档向导"}],Se=new Map,Fe=null});function Kn(t){let{root:n,元素:i,清空:e}=t,s=null;function l(){s&&s.parentNode&&s.parentNode.removeChild(s),s=null}function r(f,w){l();let o=w&&typeof w.url=="string"&&w.url?w.url:"",v=o||pn(f),D=o?"":dn(f);s=i("div","dmk-lightbox"),s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-label",f),s.addEventListener("click",function(Z){Z.target===s&&l()});let tt=i("div","dmk-lb-card"),G=i("div","dmk-lb-hd"),P=i("div");P.appendChild(i("b",null,f));let V=[];w&&w.best&&V.push(w.best+"★"),w&&w.times&&V.push("做过 "+w.times+" 次"),w&&w.firstDate&&V.push(w.firstDate),V.length&&P.appendChild(i("small",null,V.join(" · ")));let W=i("button","dmk-lb-x");W.setAttribute("aria-label","关闭大图");let et=i("span");et.style.display="inline-flex",et.innerHTML=Eo,et.firstChild&&W.appendChild(et.firstChild),W.addEventListener("click",l),G.appendChild(P),G.appendChild(W);let X=i("div","dmk-lb-img");if(v||D){let Z=i("img");Z.alt=f,Z.decoding="async",re(Z,v||D,{额外备用:D?[D]:[],回调失败:function(){e(X),X.appendChild(i("div","dmk-lb-err","原图加载失败"))}}),X.appendChild(Z)}else X.appendChild(i("div","dmk-lb-err","暂无对应菜图"));tt.appendChild(G),tt.appendChild(X),s.appendChild(tt),n.appendChild(s)}return{开灯箱:r,关灯箱:l,已开:function(){return!!s}}}function Yn(t){let{win:n,容器:i,状态:e,请求渲染:s,切页:l,元素:r,清空:f,开灯箱:w}=t;function o(m,c,A){let b=r("div","dmk-rh"),_=r("h3",A?"is-"+A:"",m);return b.appendChild(_),c!=null&&c!==""&&b.appendChild(r("small",null,c)),b}function v(m,c,A){let b=r("div","dmk-row");return m!=null&&b.appendChild(r("span","k",m)),b.appendChild(r("span",A||"v",c===""||c===null||c===void 0?"—":c)),b}function D(m,c,A){let b=r("div","dmk-mtabs");return m.forEach(function(_){let T=r("button","dmk-mtab",_);T.setAttribute("aria-selected",String(c===_)),T.addEventListener("click",function(){A(_)}),b.appendChild(T)}),b}function tt(m){let c=["体魄","敏捷","学识","洞察","意志","魅力"],A=c.map(function(x){let M=Number(m&&m[x]);return isFinite(M)?M:0}),b=120,_=78;function T(x,M){let L=(-90+x*60)*Math.PI/180,q=_*Math.max(0,Math.min(100,M))/100;return[b+Math.cos(L)*q,b+Math.sin(L)*q]}let N='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(x){let M=c.map(function(L,q){let C=T(q,x);return C[0].toFixed(1)+","+C[1].toFixed(1)}).join(" ");N+='<polygon points="'+M+'" fill="none" stroke="var('+(x===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),c.forEach(function(x,M){let L=T(M,100);N+='<line x1="'+b+'" y1="'+b+'" x2="'+L[0].toFixed(1)+'" y2="'+L[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let I=A.map(function(x,M){let L=T(M,x);return L[0].toFixed(1)+","+L[1].toFixed(1)}).join(" ");N+='<polygon points="'+I+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',A.forEach(function(x,M){let L=T(M,x);N+='<rect x="'+(L[0]-3.5).toFixed(1)+'" y="'+(L[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+L[0].toFixed(1)+" "+L[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),c.forEach(function(x,M){let L=(-90+M*60)*Math.PI/180,q=b+Math.cos(L)*(_+20),C=b+Math.sin(L)*(_+20),Y=Math.abs(Math.cos(L))<.2?"middle":Math.cos(L)>0?"start":"end";N+='<text x="'+q.toFixed(1)+'" y="'+(C+4).toFixed(1)+'" text-anchor="'+Y+'" font-size="13" font-weight="700" fill="var(--ink)">'+x+"</text>"}),N+="</svg>";let K=r("div","dmk-radar");return K.innerHTML=N,K}function G(m,c,A,b,_){let T=r("div","dmk-vt "+(b||"")),N=r("span","lb",m);_&&N.appendChild(r("em","w","低"));let I=r("span","tr"),K=r("i");K.style.width=(A>0?Math.max(0,Math.min(100,c/A*100)):0)+"%",I.appendChild(K);let x=r("span","n",Math.max(0,Math.round(c))+"/"+Math.max(0,Math.round(A)));return T.appendChild(N),T.appendChild(I),T.appendChild(x),T}function P(m){let c=Pn(m);if(!c)return r("div","dmk-avatar",String(m).slice(0,1));let A=r("div","dmk-avatar"),b=r("img");return b.alt=m,b.loading="lazy",b.decoding="async",re(b,c,{回调失败:function(){A.textContent=String(m).slice(0,1)},win:n}),A.appendChild(b),A}function V(m){let c=m.玩家,A=c.生命;i.appendChild(D(["状态","装备·技能","里程碑"],e.手机玩家页,function(S){e.手机玩家页=S,i.scrollTop=0,s()}));let b=r("div","dmk-pl"),_=r("div","dmk-zone dmk-pl-id"+(e.手机玩家页!=="状态"?" dmk-hide-m":""));_.appendChild(o("档案",qn(m.世界.时刻))),_.appendChild(v("种族",c.身份.种族+(c.身份.年龄?" · "+c.身份.年龄+" 岁":""))),_.appendChild(v("战斗",c.身份.战斗职业)),_.appendChild(v("生活",c.身份.生活职业)),c.身份.副业&&_.appendChild(v("副业",c.身份.副业)),_.appendChild(v("金钱",c.金钱+" G","val")),c.欲念&&_.appendChild(v("欲念",c.欲念)),_.appendChild(v("位置",vr(m.世界)+(m.世界.天气?" · "+m.世界.天气:"")));let T=r("div","dmk-vt-list"),N=A.最大HP>0&&A.当前HP/A.最大HP<.3;T.appendChild(G("HP",A.当前HP,A.最大HP,N?"low":"hp",N)),A.最大MP>0&&T.appendChild(G("MP",A.当前MP,A.最大MP,"mp",!1)),T.appendChild(G("饱食",m.饱食度,100,m.饱食度<30?"low":"ok",m.饱食度<30)),T.appendChild(G("士气",m.士气,100,m.士气<30?"low":"ok",m.士气<30)),_.appendChild(T);let I=r("div","dmk-zone dmk-pl-ail"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),K=c.状态.异常||{},x=Object.keys(K);c.状态.体虚&&x.unshift("体虚"),I.appendChild(o("状态异常",Object.keys(K).length+" / 8"+(c.状态.体虚?" · 含体虚":"")));let M=r("div","dmk-chips");x.length?x.forEach(function(S){let $=K[S]||{},mt=r("span","dmk-chip");mt.setAttribute("data-lv",S==="体虚"?"0":String($.级||1)),mt.appendChild(r("b",null,S+(S!=="体虚"&&$.级>1?"·"+$.级+"级":""))),$.部位&&mt.appendChild(r("span","cp",$.部位)),$.剩余&&mt.appendChild(r("span","cr",$.剩余)),M.appendChild(mt)}):M.appendChild(r("span","dmk-empty","没有异常")),I.appendChild(M);let L=r("section","dmk-slip dmk-pl-stats"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),q=Object.keys(c.属性),C=0,Y="",rt=-1;q.forEach(function(S){let $=Number(c.属性[S])||0;C+=$,$>rt&&(rt=$,Y=S)}),L.appendChild(o("六维星盘","合计 "+C,"red")),L.appendChild(tt(c.属性));let bt=r("div","dmk-grid");if(q.forEach(function(S){let $=r("div","dmk-cell");$.appendChild(r("span","n",S)),$.appendChild(r("b","q",c.属性[S])),bt.appendChild($)}),L.appendChild(bt),Y){let S=r("div","dmk-stat-meta");S.appendChild(r("span",null,"当前擅长")),S.appendChild(r("b",null,Y+" "+rt)),L.appendChild(S)}let J=r("div","dmk-pl-right"),nt=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));nt.appendChild(o("装备","","teal")),["武器","防具","饰品"].forEach(function(S){let $=c.装备[S],mt=$&&c.背包[$],Ct=r("div","dmk-row");Ct.appendChild(r("span","k",S)),Ct.appendChild(r("span","v",$||"空")),mt&&mt.品质&&Ct.appendChild(r("span","dmk-tag",mt.品质)),nt.appendChild(Ct)});let it=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));it.appendChild(o("技能",c.技能.length+" 项")),c.技能.length?c.技能.forEach(function(S){let $=r("div","dmk-row");$.appendChild(r("span","v",S.name||"—")),S.source&&$.appendChild(r("span","k",S.source)),$.appendChild(r("span","val","+"+(S.value||0))),it.appendChild($)}):it.appendChild(r("div","dmk-empty","还没有技能"));let pt=m.世界.里程碑||{},H=_i.filter(function(S){return pt[S[0]]===!0}).length,U=r("div","dmk-zone"+(e.手机玩家页!=="里程碑"?" dmk-hide-m":""));U.appendChild(o("里程碑",H+" / "+_i.length,"red")),_i.forEach(function(S){let $=pt[S[0]]===!0,mt=r("div","dmk-mile");$&&mt.setAttribute("data-done","1"),mt.appendChild(r("span","code",S[0])),mt.appendChild(r("span","tx",S[1])),$&&mt.appendChild(r("span","dmk-seal","达成")),U.appendChild(mt)}),J.appendChild(nt),J.appendChild(it),J.appendChild(U),b.appendChild(_),b.appendChild(I),b.appendChild(L),b.appendChild(J),i.appendChild(b)}function W(m){let c=m.玩家.背包,A=Object.keys(c),b=r("div","dmk-bag-grid"),_=A.filter(function(x){return c[x]&&c[x].type==="食材"}),T=A.filter(function(x){return!(c[x]&&c[x].type==="食材")}),N=r("section","dmk-zone");if(N.appendChild(o("行囊物品",T.length+" 件")),!T.length)N.appendChild(r("div","dmk-empty","没有其他物品"));else{let x=r("div","dmk-bag-list");T.forEach(function(M){let L=c[M]||{},q=r("div","dmk-item");L.type&&q.setAttribute("data-type",L.type);let C=r("span","nm",M);L.品质&&C.appendChild(r("span","dmk-tag",L.品质)),q.appendChild(C),L.type&&q.appendChild(r("span","tp",L.type)),q.appendChild(r("span","qt","×"+(L.qty||0))),x.appendChild(q)}),N.appendChild(x)}let I=r("section","dmk-slip");if(I.appendChild(o("食材存量",_.length+" 种","teal")),!_.length)I.appendChild(r("div","dmk-empty","背包里没有食材"));else{let x=r("div","dmk-bag-list");_.forEach(function(M){let L=c[M]||{},q=r("div","dmk-item");q.setAttribute("data-type","食材"),q.appendChild(r("span","nm",M)),q.appendChild(r("span","qt","×"+(L.qty||0))),x.appendChild(q)}),I.appendChild(x)}let K=r("div","dmk-bag-gold");if(K.appendChild(r("span","k","金钱")),K.appendChild(r("span","val",m.玩家.金钱+" G")),I.appendChild(K),_.length){let x=r("button","dmk-btn dmk-bag-act","去料理台 →");x.addEventListener("click",function(){l("料理")}),I.appendChild(x)}b.appendChild(N),b.appendChild(I),i.appendChild(b)}function et(m){let c=e.地图视图!=="世界";i.appendChild(D(["地图","编年","传闻·委托"],e.手机世界页,function(h){e.手机世界页=h,i.scrollTop=0,s()}));let A=r("div","dmk-wd-top"+(e.手机世界页!=="地图"?" dmk-hide-m":"")),b=r("div","dmk-map-shell"),_=r("div","dmk-rh");_.appendChild(r("h3","",c?"迷宫剖面":"世界地图"));let T=r("div","dmk-maptools"),N=r("span","dmk-zoom"),I=r("button","dmk-zoom-btn","−");I.title="缩小地图",I.setAttribute("aria-label","缩小地图");let K=r("span","dmk-zoom-lvl",e.地图缩放+"%"),x=r("button","dmk-zoom-btn","+");x.title="放大地图",x.setAttribute("aria-label","放大地图");let M=r("button","dmk-zoom-btn","1:1");M.title="重置地图缩放",M.setAttribute("aria-label","重置地图缩放"),N.appendChild(I),N.appendChild(K),N.appendChild(x),N.appendChild(M),T.appendChild(N);let L=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(h){let z=r("button","dmk-sub",h[1]);z.setAttribute("aria-selected",String(e.地图视图===h[0])),z.addEventListener("click",function(){e.地图视图=h[0],e.地图缩放=100,e.选中地点=null,s()}),L.appendChild(z)}),T.appendChild(L),_.appendChild(T),b.appendChild(_);let q=c?ie.迷宫:ie.世界,C=r("div","dmk-mapwrap"+(c?" is-maze":"")),Y=r("div","dmk-map-inner");Y.style.width=e.地图缩放+"%";let rt=r("img");rt.alt=c?"迷宫剖面":"世界地图",rt.loading="eager",rt.decoding="async",rt.draggable=!1;let bt=(q.备用||[]).concat(c?[Li.迷宫]:[Li.世界]);re(rt,q.路径,{额外备用:bt,回调失败:function(){rt.parentNode&&rt.parentNode.removeChild(rt),Y.appendChild(r("div","dmk-diag","底图加载失败。检查网络、图床或本地 /user/files/manfan/。"))},win:n}),Y.appendChild(rt);function J(h){let z=Math.max(100,Math.min(400,Math.round(h))),yt=C.scrollWidth||1,u=C.scrollHeight||1,ot=C.clientWidth?(C.scrollLeft+C.clientWidth/2)/yt:.5,ft=C.clientHeight?(C.scrollTop+C.clientHeight/2)/u:.5;e.地图缩放=z,Y.style.width=z+"%",K.textContent=z+"%",I.disabled=z<=100,x.disabled=z>=400,M.disabled=z===100;let st=function(){if(z===100){C.scrollLeft=0,C.scrollTop=0;return}C.scrollLeft=Math.max(0,ot*(C.scrollWidth||0)-C.clientWidth/2),C.scrollTop=Math.max(0,ft*(C.scrollHeight||0)-C.clientHeight/2)};typeof n.requestAnimationFrame=="function"?n.requestAnimationFrame(st):setTimeout(st,0)}I.disabled=e.地图缩放<=100,x.disabled=e.地图缩放>=400,M.disabled=e.地图缩放===100,I.addEventListener("click",function(h){h.stopPropagation(),J(e.地图缩放-25)}),x.addEventListener("click",function(h){h.stopPropagation(),J(e.地图缩放+25)}),M.addEventListener("click",function(h){h.stopPropagation(),J(100)}),C.addEventListener("wheel",function(h){h.ctrlKey||h.deltaY>0&&e.地图缩放<=100||(h.preventDefault(),h.stopPropagation(),J(e.地图缩放+(h.deltaY<0?25:-25)))},{passive:!1});let nt=0;C.addEventListener("touchstart",function(h){h.touches&&h.touches.length===2&&(nt=Math.hypot(h.touches[0].clientX-h.touches[1].clientX,h.touches[0].clientY-h.touches[1].clientY))},{passive:!1}),C.addEventListener("touchmove",function(h){if(h.touches&&h.touches.length===2&&nt>0){let z=Math.hypot(h.touches[0].clientX-h.touches[1].clientX,h.touches[0].clientY-h.touches[1].clientY),yt=(z-nt)/nt*100;Math.abs(yt)>4&&(h.preventDefault(),J(e.地图缩放+yt),nt=z)}},{passive:!1}),C.addEventListener("touchend",function(){nt=0});function it(){if(e.选中地点)return e.选中地点;if(c){let z=ie.迷宫.层带.filter(function(yt){return yt.深度===m.世界.深度})[0]||ie.迷宫.层带[0];return{名:z.名,说明:"对应深度："+String(z.深度),魔物:z.魔物||""}}let h=ie.世界.节点.filter(function(z){return z.id===m.世界.位置.大区域})[0]||ie.世界.节点[0];return{名:h.id,说明:h.注||"",魔物:""}}let pt=r("aside","dmk-slip dmk-detail");function H(h){f(pt),pt.appendChild(o(h.名,"当前："+(c?nn[m.世界.深度]||"地面":m.世界.位置.大区域||"未定"),"red")),pt.appendChild(r("p",null,h.说明||"")),h.魔物&&pt.appendChild(r("div","mob","关键魔物："+h.魔物));let z=r("button","dmk-btn","前往此处 →");z.setAttribute("aria-label","把前往"+h.名+"填进输入框"),Ee(z,function(){ui("前往:"+h.名,800)&&De(Lr(h.名),{提示:"已把「前往"+h.名+"」填进输入框，检查后按发送"})}),pt.appendChild(z)}c?ie.迷宫.层带.forEach(function(h){let z=r("button","dmk-band"+(h.深度===m.世界.深度?" dmk-here":""));z.style.top=h.y0+"%",z.style.height=h.y1-h.y0+"%",z.setAttribute("aria-label",h.名),z.appendChild(r("span",null,h.名)),Ee(z,function(){e.选中地点={名:h.名,说明:"对应深度："+String(h.深度),魔物:h.魔物||""},H(e.选中地点)}),Y.appendChild(z)}):ie.世界.节点.forEach(function(h){let z=r("button","dmk-node"+(h.id===m.世界.位置.大区域?" dmk-here":""));z.style.left=h.x+"%",z.style.top=h.y+"%",z.title=h.id,z.setAttribute("aria-label",h.id),Ee(z,function(){e.选中地点={名:h.id,说明:h.注||"",魔物:""},H(e.选中地点)}),Y.appendChild(z)}),H(it()),C.appendChild(Y),b.appendChild(C),A.appendChild(b),A.appendChild(pt),i.appendChild(A);let U=r("div","dmk-wd-info"+(e.手机世界页==="地图"?" dmk-hide-m":"")),S=m.世界,$=r("section","dmk-zone"+(e.手机世界页!=="编年"?" dmk-hide-m":""));$.appendChild(o("世界编年","成长度 "+S.成长度+" / 5","teal")),$.appendChild(v("迷宫之主",S.迷宫之主)),$.appendChild(v("君主",S.君主)),$.appendChild(v("营地",S.营地));let mt=Object.keys(S.节点).filter(function(h){return S.节点[h]&&S.节点[h].状态!=="未触及"});mt.length?mt.forEach(function(h){let z=S.节点[h],yt=z.状态===!0?"已发生":z.状态===!1?"未发生":z.状态==="changed"?"走法不同":"未触及";$.appendChild(v(h,yt+(z.路径?" · "+z.路径:"")))}):$.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(S.账本||{}).forEach(function(h){let z=S.账本[h]||{};$.appendChild(v(h,(z.连锁||"")+(z.涉及节点&&z.涉及节点.length?" ["+z.涉及节点.join(" ")+"]":"")))});let _t=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Rt=(S.传闻||[]).filter(Boolean);_t.appendChild(o("传闻",Rt.length+" / 4")),Rt.length?Rt.forEach(function(h){_t.appendChild(r("div","dmk-quote",h))}):_t.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let Dt=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Bt=Object.keys(m.委托||{});Dt.appendChild(o("委托",Bt.length+" 项","red")),Bt.length?Bt.forEach(function(h){let z=m.委托[h]||{},yt=r("div","dmk-quest"),u=r("div","t");u.appendChild(r("span",null,h)),z.状态&&u.appendChild(r("span",z.状态==="进行中"?"dmk-seal":"dmk-tag",z.状态));let ot=[z.委托人,z.目标,z.报酬,z.期限].filter(Boolean);yt.appendChild(u),ot.length&&yt.appendChild(r("div","s",ot.join(" · "))),Dt.appendChild(yt)}):Dt.appendChild(r("div","dmk-empty","没有在进行的委托。")),U.appendChild($),U.appendChild(_t),U.appendChild(Dt),i.appendChild(U)}function X(m){let c=m.在场||{},A=Object.keys(c);if(A.length){let T=r("section","dmk-rel-sec");T.appendChild(o("此刻在场",A.length+" 人","red"));let N=r("div","dmk-rel-grid"+(A.length===1?" is-solo":""));A.forEach(function(I){let K=c[I]||{},x=(m.人物||{})[I],M=r("div","dmk-who is-here");M.appendChild(P(I));let L=r("div","info"),q=r("div","nm");if(q.appendChild(r("span",null,I)),x){let C=Number(x.好感||0);q.appendChild(r("span","aff"+(C<0?" neg":""),(C>=0?"+":"")+C+(x.同行?" · 同行":"")))}L.appendChild(q),K.此刻状态&&L.appendChild(r("div","rel",K.此刻状态)),K.心声&&L.appendChild(r("div","rel","「"+K.心声+"」")),M.appendChild(L),N.appendChild(M)}),T.appendChild(N),i.appendChild(T)}let b=Object.keys(m.人物||{}),_=r("section","dmk-rel-sec");if(_.appendChild(o("已结识",b.length+" 人","teal")),!b.length)_.appendChild(r("div","dmk-empty","还没认识谁"));else{let T=r("div","dmk-rel-grid"+(b.length===1?" is-solo":""));b.sort(function(N,I){let K=c[N]?1:0,x=c[I]?1:0;return K!==x?x-K:(m.人物[I].好感||0)-(m.人物[N].好感||0)}).forEach(function(N){let I=m.人物[N]||{},K=Number(I.好感||0),x=r("div","dmk-who");x.appendChild(P(N));let M=r("div","info"),L=r("div","nm"),q=r("span",null,N);c[N]&&q.appendChild(r("span","dmk-here-tag","在场")),L.appendChild(q),L.appendChild(r("span","aff"+(K<0?" neg":""),(K>=0?"+":"")+K+(I.同行?" · 同行":""))),M.appendChild(L),I.身份&&M.appendChild(r("div","rel",I.身份)),I.关系&&M.appendChild(r("div","rel",I.关系)),I.欲念&&M.appendChild(r("div","rel","欲念："+I.欲念)),x.appendChild(M),T.appendChild(x)}),_.appendChild(T)}i.appendChild(_)}function Z(m){i.appendChild(D(["灶台","图鉴"],e.手机料理页,function(q){e.手机料理页=q,i.scrollTop=0,s()}));let c=Object.keys(m.玩家.背包).filter(function(q){let C=m.玩家.背包[q];return C&&C.type==="食材"&&Number(C.qty)>0}),A=r("div","dmk-ck-top"+(e.手机料理页!=="灶台"?" dmk-hide-m":"")),b=r("section","dmk-slip");if(b.appendChild(o("灶台","","red")),!c.length)b.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),A.appendChild(b);else{let q=function(U,S,$){let mt=r("div","dmk-field");mt.appendChild(r("label",null,U));let Ct=r("select");return Ct.setAttribute("aria-label",U),S.forEach(function(_t){let Rt=r("option",null,_t);Rt.value=_t,Ct.appendChild(Rt)}),Ct.value=S.includes($)?$:S[0]||"",mt.appendChild(Ct),b.appendChild(mt),Ct},nt=function(){let U=Object.create(null);return C.value&&(U[C.value]=1),Y.value&&Y.value!=="无"&&(U[Y.value]=(U[Y.value]||0)+1),U},it=function(){e.灶台主材=C.value,e.灶台辅材=Y.value,e.灶台做法=rt.value;let U=Er({主材:C.value,辅材:Y.value==="无"?[]:[Y.value],做法:rt.value,消耗:nt()});return bt.textContent=U||"选好主材与做法后显示线索行。",J.disabled=!U,U},C=q("主材",c,e.灶台主材||c[0]),Y=q("辅材",["无"].concat(c),e.灶台辅材||"无"),rt=q("做法",he,e.灶台做法||he[0]),bt=r("div","dmk-cook-preview"),J=r("button","dmk-btn","填进输入框 →");J.setAttribute("aria-label","把这次做菜写进玩家输入框"),[C,Y,rt].forEach(function(U){U.addEventListener("change",it)}),it(),Ee(J,function(){let U=it();!U||!ui("做菜:"+U,800)||De(U,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"})}),b.appendChild(bt),b.appendChild(J),b.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),A.appendChild(b);let pt=Sr(c,he),H=r("section","dmk-zone");H.appendChild(o("原作菜推荐","点选即填 · "+pt.length+" 道（也可自由搭配原创菜）")),pt.length?pt.forEach(function(U){let S=r("button","dmk-can"),$=r("div");$.appendChild(r("b",null,U.菜名)),$.appendChild(r("span",null,U.主材+" · "+U.做法)),S.appendChild($),S.appendChild(r("em",null,"选用 →")),S.addEventListener("click",function(){e.灶台主材=U.主材,e.灶台做法=U.做法,s()}),H.appendChild(S)}):H.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),A.appendChild(H)}i.appendChild(A);let _=r("section","dmk-zone"+(e.手机料理页!=="图鉴"?" dmk-hide-m":""));_.style.marginTop="18px";let T=wr(),N=m.料理.图鉴.原作||{},I=T.filter(function(q){return!!N[q]}).length;_.appendChild(o("原作菜单图鉴",I+" / "+T.length,"teal"));let K=r("div","dmk-dish-grid");T.forEach(function(q,C){let Y=N[q],rt=r(Y?"button":"div","dmk-dish"+(Y?" done":""));if(Y){rt.type="button",rt.setAttribute("aria-label","查看"+q+"大图");let J=dn(q),nt=pn(q);if(J||nt){let it=r("span","dmk-dish-pic"),pt=r("img");pt.alt=q,pt.loading="lazy",pt.decoding="async",re(pt,J||nt,{额外备用:J&&nt&&J!==nt?[nt]:[],回调失败:function(){it.classList.add("is-err")},win:n}),it.appendChild(pt),rt.appendChild(it)}rt.addEventListener("click",function(){w(q,Y)})}let bt=r("span","dmk-dish-meta");bt.appendChild(r("span","no",String(C+1).padStart(2,"0"))),bt.appendChild(r("span","nm",q)),Y?bt.appendChild(r("span","st",(Y.best||1)+"★")):bt.appendChild(r("span","lk","未解锁")),rt.appendChild(bt),K.appendChild(rt)}),_.appendChild(K);let x=m.料理.图鉴.原创||{},M=Object.keys(x),L=r("div","dmk-zone");L.style.marginTop="20px",L.appendChild(o("原创菜",M.length+" 道")),M.length?M.forEach(function(q){let C=x[q]||{},Y=C.配方||{},rt=[];if(C.best&&rt.push(C.best+"★"),Y.主材){let bt=Array.isArray(Y.辅材)&&Y.辅材.length?"（辅："+Y.辅材.join("、")+"）":"";rt.push(Y.主材+(Y.做法?" · "+Y.做法:"")+bt)}rt.push("做过 "+(C.times||0)+" 次"),C.firstDate&&rt.push("首作 "+C.firstDate),L.appendChild(v(q,rt.join(" · ")))}):L.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),_.appendChild(L),i.appendChild(_)}return{渲染页:function(m,c){m==="玩家"?V(c):m==="背包"?W(c):m==="世界"?et(c):m==="关系"?X(c):Z(c)},页玩家:V,页背包:W,页世界:et,页关系:X,页料理:Z,标头:o,行:v}}var cn,_i,Eo,Xn,Un=Wt(()=>{rn();on();Pe();Vn();cn=["玩家","背包","世界","关系","料理"],_i=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],Eo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Xn=`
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
`});var Kr,Yr=Wt(()=>{Kr=`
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
`});var $t,ji,Ni,Ur,Qt,Wn,Wr,Zr,Qr,Jr,Bi=Wt(()=>{Pe();$t="dmk-immersion",ji="dmk-immersion-hide-orbs",Ni="dmk-immersion-fonts",Ur={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Qt=Oe+"file/manfan/",Wn={岛:Qt+"bg-island.webp",B1:Qt+"bg-b1.webp",B2:Qt+"bg-b2.webp",B3:Qt+"bg-b3.webp",B4:Qt+"bg-b4.webp",B5:Qt+"bg-b5.webp",B6:Qt+"bg-b6.webp",黄金之乡:Qt+"bg-golden.webp",B7:Qt+"bg-b7.webp",B8:Qt+"bg-b8.webp"},Wr={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},Zr={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},Qr=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,Jr=`
#${$t}{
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
#${$t}[data-theme="light"]{color-scheme:light}
#${$t} *{box-sizing:border-box;min-width:0}
#${$t}[data-hidden="1"]{display:none}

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
#${$t}[data-theme="light"] .im-backdrop img{
  opacity:.32;
  filter:saturate(.68) contrast(.94) brightness(1.18);
}
#${$t}[data-theme="light"] .im-backdrop::after{
  background:linear-gradient(180deg,rgba(230,229,225,.30) 0%,rgba(230,229,225,.18) 46%,rgba(224,223,218,.34) 100%);
}
#${$t}[data-theme="light"] .im-backdrop[data-bg-tone="bright"] img{
  opacity:.26;
  filter:saturate(.64) contrast(.90) brightness(1.02);
}
#${$t}[data-theme="light"] .im-backdrop[data-bg-tone="bright"]::after{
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
#${$t}[data-more="1"] .im-more-scrim{display:block}
#${$t}[data-more="1"] .im-more-sheet{display:flex}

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
  #${$t}{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;perspective:none}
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
`});function Oi(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function ia(t){try{if(t.getElementById(Ni))return;let n=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],i="@fontsource/crimson-pro@5.2.5/700.css",e=0,s=t.createElement("link");s.id=Ni,s.rel="stylesheet",s.href=n[0]+i,s.addEventListener("error",function(){e+=1,e<n.length?s.href=n[e]+i:s.parentNode&&s.parentNode.removeChild(s)}),(t.head||t.documentElement).appendChild(s)}catch{}}function Pi(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function Xe(t){let n=String(t||"").trim();return n&&(/^https?:\/\//i.test(n)||/^\/(?!\/)/.test(n)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(n))?n:""}function So(t){let n=2166136261;for(let i=0;i<t.length;i++)n^=t.charCodeAt(i),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function Ii(t,n){try{return t&&t.querySelectorAll?t.querySelectorAll(n).length:0}catch{return 0}}function ti(t,n){let i=t&&t.getAttribute&&t.getAttribute("mesid")||"",e=t&&t.getAttribute&&t.getAttribute("is_user")||"",s=String(t&&t.textContent||""),l=Ii(t,"figure[data-id]"),r=Ii(t,".mz-qw, .custom-mz-qw"),f=Ii(t,".mz-d, .custom-mz-d"),w=i+"|"+e+"|"+(n||"")+"|"+l+","+r+","+f+"|"+s;return s.length+":"+So(w)}function ra(t){try{return Xe(t.localStorage.getItem(Di))}catch{return""}}function Fi(t,n){let i=Xe(n);try{i?t.localStorage.setItem(Di,i):t.localStorage.removeItem(Di)}catch{}return i}function aa(t){try{let n=t.localStorage.getItem(ea)||"";return Ve.includes(n)?n:"剧情"}catch{return"剧情"}}function oa(t,n){try{t.localStorage.setItem(ea,n)}catch{}}function sa(t){try{let n=Number(t.localStorage.getItem(na));return Jn.includes(n)?n:Hi}catch{return Hi}}function la(t,n){let i=Jn.includes(Number(n))?Number(n):Hi;try{t.localStorage.setItem(na,String(i))}catch{}return i}function da(t){let n=t&&t.位置||{},i=[n.大区域,n.小区域,n.小地点].filter(Boolean);return i.length?i:["位置未定"]}function Gi(t){if(!t)return{key:"",url:"",tone:"dark"};let n=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:n,url:Wn[n]||"",tone:Ur[n]||"dark"}}function ei(t,n){let i=(t?Object.keys(t).join(""):"")+""+(n?Object.keys(n).join(""):"");if(Zn.length&&i===ta)return Zn;let e=new Set;return Object.keys(On||{}).forEach(s=>{s&&e.add(s)}),t&&Object.keys(t).forEach(s=>{s&&e.add(s)}),n&&Object.keys(n).forEach(s=>{s&&e.add(s)}),ta=i,Zn=Array.from(e).sort((s,l)=>l.length-s.length),Zn}function qo(t,n,i){let e="",s=1/0,l=0;for(let r=0;r<n.length;r++){let f=n[r],w=t.indexOf(f);w<0||w>i||(w<s||w===s&&f.length>l)&&(s=w,l=f.length,e=f)}return e}function Vi(t,n,i,e){let s=String(t||"").trim();if(!s)return null;let l=s.match(Lo);if(l&&Mo(l[1],n,i))return{speaker:l[1],content:l[2],mixed:!1};let r=e||ei(n,i);if(!r.length)return null;let f=/[「『“"]/,w=/[」』”"]/,o=s.match(f);if(!o)return null;let v=o.index;if(v>0){let et=s.slice(0,v).replace(/\s+$/,"");if(/[：:]$/.test(et)&&w.test(s.slice(v+1)))for(let X=0;X<r.length;X++){let Z=r[X];if(et.startsWith(Z))return{speaker:Z,content:s,mixed:!0}}return null}let D=s.slice(1),tt=D.match(w);if(!tt)return null;let G=D.slice(tt.index+1);if(!G.trim())return null;let P=G.search(f),V=(P>=0?G.slice(0,P):G).trim();if(!V)return null;let W=qo(V,r,18);return W?{speaker:W,content:s,mixed:!0}:null}function mn(t){let n=String(t||"").trim();return n?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(n)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(n)&&n.length<80||/^<div\s+class=["']mz-sb["']/i.test(n)||/^function\s+扫\s*\(\)/.test(n)):!1}function ae(t,n){return!t||!t.classList?!1:t.classList.contains(n)||t.classList.contains("custom-"+n)}function ca(t,n){if(n==="STYLE"||n==="SCRIPT"||n==="PRE"||n==="IFRAME"||n==="TEXTAREA"||n==="NOSCRIPT")return!0;for(let i=0;i<$i.length;i++)if(ae(t,$i[i]))return!0;if(n==="CODE"){let i=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(i))return!0}return!!mn(t.textContent)}function Mo(t,n,i){let e=String(t||"").trim();return e?!!(On[e]||n&&n[e]||i&&i[e]):!1}function Xi(t,n,i,e){let s=t.createElement(n);return i&&(s.className=i),e!=null&&(s.textContent=String(e)),s}function qt(t,n){let i=Xi(t,"span");return i.style.display="inline-flex",i.innerHTML=Zr[n]||"",i.firstChild||i}function Mt(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function ma(t){if(t.getElementById(ji))return;let n=t.createElement("style");n.id=ji,n.textContent=Qr,(t.head||t.documentElement||t.body).appendChild(n)}function Le(){let t=Oi();try{t.localStorage.setItem(Ri,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var Ri,Qn,Di,ea,na,Jn,Hi,Ve,Lo,$i,pa,ta,Zn,fa=Wt(()=>{rn();Pe();Un();Bi();Ri="dmk:mode",Qn="dmk:theme",Di="dmk:playerAvatar",ea="dmk:immersion:page",na="dmk:immersion:pageSize",Jn=[5,10,20,50],Hi=10,Ve=["剧情"].concat(cn);Lo=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,$i=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],pa=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat($i.flatMap(t=>["."+t,".custom-"+t])).join(", "),ta="",Zn=[]});var ga={};Fa(ga,{default:()=>Ao,场景背景映射:()=>Wn,挂载沉浸:()=>ha});function ha(){let t=Oi(),n=t.document,i=t.__DMK_IMMERSION__;if(i){if(n.getElementById($t))return i;i.销毁()}ma(n),ia(n);let e=(a,d,p)=>Xi(n,a,d,p),s=new Map,l=new WeakMap,r=e("div");r.id=$t,r.setAttribute("data-more","0");let f=e("style");f.textContent=Kr+`
`+Xn+`
`+Jr,r.appendChild(f);let w=sa(t),o={显示:!1,页:aa(t),主题:(function(){try{return t.localStorage.getItem(Qn)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:w,显示楼数:w,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:he[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:ra(t),骰子:Re(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},v=!1,D=!1,tt="",G=!1,P=!1,V=0,W=0,et=[],X=null,Z=null,m=0,c=0,A=!1,b=null,_=0,T=0,N=0,I=0,K=0,x=!1,M=null,L=0,q=0,C=[],Y=new Set,rt=0,bt=0,J=null,nt=null,it=null,pt=e("div","im-backdrop"),H=e("img");H.alt="",H.loading="lazy",H.decoding="async",H.style.display="none",H.addEventListener("error",function(){H.style.display="none"});let U=e("div","im-backdrop-svg");U.appendChild(qt(n,"全局星盘")),pt.appendChild(H),pt.appendChild(U),r.appendChild(pt);let S=e("nav","im-spine");S.setAttribute("aria-label","沉浸模式主导航");let $=e("div","im-crest");$.setAttribute("aria-label","迷宫饭"),$.appendChild(qt(n,"徽章")),$.appendChild(e("span",null,"迷宫饭")),$.appendChild(e("small",null,"手账 · B-LOG")),S.appendChild($);let mt=e("div","im-nav"),Ct={};Ve.forEach(function(a,d){let p=e("button","im-nav-btn",a);p.type="button",p.setAttribute("data-side",d%2===1?"l":"r"),p.addEventListener("click",function(){me(a)}),Ct[a]=p,mt.appendChild(p)});let _t=e("button","im-nav-btn is-music");_t.type="button",_t.setAttribute("aria-label","音乐（尚未接入）"),_t.appendChild(qt(n,"音乐")),_t.appendChild(e("span",null,"音乐")),_t.addEventListener("click",function(){xt("音频尚未接入，左栏入口已预留。")}),mt.appendChild(_t),S.appendChild(mt);let Rt=e("div","im-spine-foot"),Dt=e("button","im-util-btn is-var");Dt.type="button",Dt.setAttribute("aria-label","打开变量管理器"),Dt.appendChild(qt(n,"变量")),Dt.appendChild(e("span",null,"改变量")),Dt.addEventListener("click",Ji);let Bt=e("button","im-theme-head");Bt.type="button",Bt.addEventListener("click",function(){z(o.主题==="light"?"dark":"light",!0)});let h=e("button","im-util-btn is-set");h.type="button",h.setAttribute("aria-label","沉浸模式设置"),h.appendChild(qt(n,"齿轮")),h.appendChild(e("span",null,"设置")),h.addEventListener("click",tr),Rt.appendChild(Dt),Rt.appendChild(h),S.appendChild(Rt),r.appendChild(S);function z(a,d){if(o.主题=a==="light"?"light":"dark",r.setAttribute("data-theme",o.主题),Mt(Bt),Bt.appendChild(qt(n,o.主题==="light"?"夜":"日")),Bt.title=o.主题==="light"?"切换到夜间主题":"切换到日间主题",Bt.setAttribute("aria-label",Bt.title),nt&&it&&(Mt(nt),nt.appendChild(qt(n,o.主题==="light"?"夜":"日")),it.textContent=o.主题==="light"?"切到夜间":"切到日间",nt.appendChild(it)),X&&typeof X.设定主题=="function")try{X.设定主题(o.主题)}catch{}if(d){try{t.localStorage.setItem(Qn,o.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}z(o.主题,!1);let yt=e("main","im-stage"),u=e("header","im-head"),ot=e("div","im-loc-group"),ft=e("div","im-loc-stack"),st=e("div","im-loc-eyebrow",""),At=e("div","im-loc-text","位置未定"),St=e("div","im-clock","时间未定");ft.appendChild(st),ft.appendChild(At),ot.appendChild(ft),ot.appendChild(St);let Ht=e("div","im-head-right"),Ft=e("div","im-mode-sw");Ft.setAttribute("role","group"),Ft.setAttribute("aria-label","界面模式切换");let oe=e("button",null,"原生");oe.type="button",oe.setAttribute("aria-pressed","false"),oe.addEventListener("click",Le);let se=e("button",null,"沉浸");se.type="button",se.setAttribute("aria-pressed","true"),se.addEventListener("click",function(){me("剧情")}),Ft.appendChild(oe),Ft.appendChild(se);let le=e("button","im-m-exit","退出");le.type="button",le.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),le.addEventListener("click",Le);let Jt=e("button","im-bg-view is-hide");Jt.type="button",Jt.title="查看当前场景背景图",Jt.setAttribute("aria-label","查看当前场景背景图"),Jt.appendChild(qt(n,"放大")),Jt.addEventListener("click",function(){let a=Nt().世界||{},d=Gi(a);if(!d.url){xt("当前层暂无场景全图。");return}let p=nn[a.深度]||(a.深度&&a.深度!=="无"?"第"+a.深度+"层":"地面"),g=a.位置&&(a.位置.小地点||a.位置.小区域)||"";pe.开灯箱(p+(g?" · "+g:""),{url:d.url})}),Ht.appendChild(Jt),Ht.appendChild(Bt),Ht.appendChild(Ft),Ht.appendChild(le),u.appendChild(ot),u.appendChild(Ht),yt.appendChild(u);let qe=e("div","im-m-vitals");yt.appendChild(qe);let Me=e("div","im-stream-wrap"),j=e("div","im-stream");j.setAttribute("role","log"),j.setAttribute("aria-live","polite"),j.addEventListener("scroll",function(){if(P||!Je())return;if(X&&Z&&Z.parentNode===j){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Kt.classList.remove("is-on");return}let a=Math.max(0,(j.scrollHeight||0)-(j.scrollTop||0)-(j.clientHeight||0));o.上次剧情顶=j.scrollTop||0,o.上次剧情底距=a,o.已滚动离开底部=a>120,Kt.classList.toggle("is-on",o.已滚动离开底部)},{passive:!0});let Kt=e("button","im-jump-bottom","回到最新 ↓");Kt.type="button",Kt.addEventListener("click",function(){je(!0)}),Me.appendChild(j),Me.appendChild(Kt),yt.appendChild(Me);let de=e("div","im-page-host dmk-pages-scope is-hide");yt.appendChild(de);let Ae=e("div","im-composer"),Ui=e("div","im-comp-tools"),be=e("button","im-regen-btn");be.type="button",be.title="重新生成上一条回复",be.setAttribute("aria-label","重写上一条回复"),be.appendChild(qt(n,"重写")),be.appendChild(e("span",null,"重写")),be.addEventListener("click",Ma),Ui.appendChild(be);let zt=e("textarea","im-input");zt.rows=1,zt.placeholder="输入你的行动…",zt.setAttribute("aria-label","输入你的行动");function Ue(){try{zt.style.height="auto";let a=zt.scrollHeight||0;a>0&&(zt.style.height=Math.min(84,Math.max(34,a))+"px")}catch{}}zt.addEventListener("input",Ue),zt.addEventListener("keydown",function(a){a.key==="Enter"&&!a.shiftKey&&!a.isComposing&&(a.preventDefault(),er())});let ni=e("button","im-send","发送");ni.type="button",ni.addEventListener("click",er);function Wi(a,d){let p=String(zt.value||"").replace(/\s+$/,"");zt.value=p?p+`
`+a:a,Ue();try{zt.focus()}catch{}try{zt.setSelectionRange(zt.value.length,zt.value.length)}catch{}xt(d||"已填进输入框")}let ze=e("button","im-comp-ico");ze.type="button",ze.title="扎营休整",ze.setAttribute("aria-label","填入扎营行动"),ze.appendChild(qt(n,"扎营")),ze.addEventListener("click",function(){Ci(Wi)});let Te=e("button","im-comp-ico");Te.type="button",Te.title="随手掷一颗 D100",Te.setAttribute("aria-label","随手掷一颗 D100"),Te.appendChild(qt(n,"投掷")),Te.addEventListener("click",function(){Ei(n,t,{主题:o.主题,填入:Wi})});let hn=e("div","im-comp-right");hn.appendChild(ze),hn.appendChild(Te),hn.appendChild(ni),Ae.appendChild(Ui),Ae.appendChild(zt),Ae.appendChild(hn),yt.appendChild(Ae),r.appendChild(yt),Rn(t,n);let te=e("aside","im-rail");te.setAttribute("aria-label","实时状态栏"),r.appendChild(te);let Zi=e("div","im-more-scrim");Zi.addEventListener("click",function(){ee(!1)}),r.appendChild(Zi);let ve=e("div","im-more-sheet");ve.setAttribute("role","menu"),ve.setAttribute("aria-label","更多操作"),nt=e("button"),nt.type="button",nt.appendChild(qt(n,o.主题==="light"?"夜":"日")),it=e("span",null,o.主题==="light"?"切到夜间":"切到日间"),nt.appendChild(it),nt.addEventListener("click",function(){z(o.主题==="light"?"dark":"light",!0),ee(!1)});let We=e("button");We.type="button",We.appendChild(qt(n,"音乐")),We.appendChild(e("span",null,"音乐（尚未接入）")),We.addEventListener("click",function(){ee(!1),xt("音频尚未接入，入口已预留。")});let Ze=e("button");Ze.type="button",Ze.appendChild(qt(n,"变量")),Ze.appendChild(e("span",null,"改变量")),Ze.addEventListener("click",function(){ee(!1),Ji()});let Qe=e("button");Qe.type="button",Qe.appendChild(qt(n,"齿轮")),Qe.appendChild(e("span",null,"设置")),Qe.addEventListener("click",function(){ee(!1),tr()}),ve.appendChild(nt),ve.appendChild(We),ve.appendChild(Ze),ve.appendChild(Qe),r.appendChild(ve);let gn=e("nav","im-bnav");gn.setAttribute("aria-label","底部导航");let xn={};Ve.forEach(function(a){let d=e("button",null,a);d.type="button",d.addEventListener("click",function(){ee(!1),me(a)}),xn[a]=d,gn.appendChild(d)});let _e=e("button","is-more","更多");_e.type="button",_e.setAttribute("aria-expanded","false"),_e.setAttribute("aria-haspopup","menu"),_e.addEventListener("click",function(){ee(r.getAttribute("data-more")!=="1")}),gn.appendChild(_e),r.appendChild(gn),n.body.appendChild(r);let pe=Kn({root:r,元素:e,清空:Mt}),La=Yn({win:t,容器:de,状态:o,请求渲染:function(){li(Nt())},切页:me,元素:e,清空:Mt,开灯箱:pe.开灯箱});function ee(a){r.setAttribute("data-more",a?"1":"0"),_e.setAttribute("aria-expanded",a?"true":"false")}function bn(a){ee(!1)}function Je(){return!(D||v||!o.显示||o.页!=="剧情"||r.getAttribute("data-hidden")==="1"||Me.classList.contains("is-hide")||typeof j.clientHeight=="number"&&j.clientHeight<=0)}function ne(){if(P=!0,V&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(V)}catch{}V=0}typeof t.requestAnimationFrame=="function"?V=t.requestAnimationFrame(function(){V=0,P=!1}):P=!1}function ii(){if(!Je())return;if(X&&Z&&Z.parentNode===j){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0;return}let a=j.scrollHeight||0,d=j.clientHeight||0,p=j.scrollTop||0,g=Math.max(0,a-p-d);o.上次剧情顶=p,o.上次剧情底距=g,o.已滚动离开底部=g>120}function tn(){if(W&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(W)}catch{}W=0}}function je(a){if(!a&&X&&Z&&Z.parentNode===j){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Kt.classList.remove("is-on");return}!a&&o.已滚动离开底部||(tn(),ne(),j.scrollTop=j.scrollHeight||0,o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=j.scrollTop||0,Kt.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(W=t.requestAnimationFrame(function(){W=0,!(D||o.已滚动离开底部||!Je())&&(ne(),j.scrollTop=j.scrollHeight||0,o.上次剧情顶=j.scrollTop||0,o.上次剧情底距=0)})))}function Qi(a,d){if(X&&Z&&Z.parentNode===j){o.已滚动离开底部=!1,Kt.classList.remove("is-on");return}if(!(a!==void 0?!!a:!!o.已滚动离开底部)){je(!0);return}tn();let g=function(){if(D||!Je())return;let k=Math.max(0,(j.scrollHeight||0)-(j.clientHeight||0)),y=d??(o.上次剧情顶!==null?o.上次剧情顶:k),B=Math.min(k,Math.max(0,y));ne(),j.scrollTop=B,o.上次剧情顶=B,o.上次剧情底距=Math.max(0,(j.scrollHeight||0)-B-(j.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Kt.classList.toggle("is-on",o.已滚动离开底部)};g(),typeof t.requestAnimationFrame=="function"&&(W=t.requestAnimationFrame(function(){W=0,g()}))}function qa(){if(!G)try{tt=n.body.style.overflow||"",n.body.style.overflow="hidden",G=!0}catch{}}function ri(){if(G){try{n.body.style.overflow=tt}catch{}G=!1}}function Ji(){bn(!1);let a=n.getElementById("mz-jsz-host"),d=a&&a.querySelector?a.querySelector(".mz-jsz-ball"):null;if(!d){xt("未检测到金手指模块。");return}try{let p=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});d.dispatchEvent(p)}catch{xt("打开变量管理器失败。")}}let ke=null;function ce(){ke&&(ke.销毁(),ke=null),J&&J.parentNode&&J.parentNode.removeChild(J),J=null}function tr(){if(bn(!1),J){ce();return}J=e("div","im-set-scrim"),J.setAttribute("role","dialog"),J.setAttribute("aria-modal","true"),J.setAttribute("aria-label","沉浸模式设置"),J.addEventListener("click",function(gt){gt.target===J&&ce()});let a=e("div","im-set-card"),d=e("div","im-set-hd");d.appendChild(e("b",null,"沉浸模式设置"));let p=e("button","im-set-x");p.type="button",p.setAttribute("aria-label","关闭设置"),p.appendChild(qt(n,"关")),p.addEventListener("click",ce),d.appendChild(p);let g=e("div","im-set-bd"),k=e("div","im-set-ava-box"),y=e("div","im-set-ava-top"),B=e("div","im-set-ava-prev");function E(gt){Mt(B);let kt=Xe(gt);if(kt){let Et=e("img");Et.alt="玩家头像",Et.referrerPolicy="no-referrer",Et.addEventListener("error",function(){Mt(B),B.textContent="我"}),Et.src=kt,B.appendChild(Et)}else B.textContent="我"}function F(gt){E(o.玩家头像),x=!0,clearTimeout(_),o.显示&&!v&&o.页==="剧情"&&(x=!1,Yt(Nt(),!0)),xt(gt)}E(o.玩家头像);let O=e("div");O.appendChild(e("div",null,"玩家自定义头像 URL"));let dt=e("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");dt.style.color="var(--im-muted)",O.appendChild(dt),y.appendChild(B),y.appendChild(O),k.appendChild(y);let ct=e("input","im-set-url");ct.type="text",ct.inputMode="url",ct.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",ct.value=o.玩家头像,ct.setAttribute("aria-label","玩家头像地址"),k.appendChild(ct);let at=e("div","im-set-acts"),Tt=e("button","im-set-btn","清空");Tt.type="button",Tt.addEventListener("click",function(){ct.value="",o.玩家头像=Fi(t,""),F("已清空玩家头像")});let lt=e("button","im-set-btn is-pri","保存头像");lt.type="button",lt.addEventListener("click",function(){let gt=String(ct.value||"").trim(),kt=Xe(gt);if(gt&&!kt){xt("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}o.玩家头像=Fi(t,kt),F(o.玩家头像?"已保存玩家头像":"已清除玩家头像")}),at.appendChild(Tt),at.appendChild(lt),k.appendChild(at),g.appendChild(k);let vt=e("div","im-set-row");vt.appendChild(e("span","k","暗骰池"));let ut=e("button","im-switch");ut.type="button",ut.setAttribute("aria-label","暗骰池开关"),ut.setAttribute("aria-pressed",String(!!o.骰子)),ut.addEventListener("click",function(){o.骰子=Bn(!o.骰子),ut.setAttribute("aria-pressed",String(o.骰子)),ke&&ke.刷新()}),vt.appendChild(ut),g.appendChild(vt),ke=$n({doc:n,元素:e,清空:Mt,读池:In,掷一轮:ln,订阅骰池:Dn,骰子已开:Re}),g.appendChild(ke.node),g.appendChild(Gn({doc:n,元素:e,提示:xt,win:t}));let jt=e("div","im-set-row");jt.appendChild(e("span","k","显示楼层数"));let ye=e("div","im-set-segs"),Ot=[];function Gt(){Ot.forEach(function(gt){gt.btn.setAttribute("aria-pressed",String(o.每页楼数===gt.val))})}Jn.forEach(function(gt){let kt=e("button","im-set-seg",String(gt));kt.type="button",kt.setAttribute("aria-label","默认显示 "+gt+" 层消息"),kt.addEventListener("click",function(){o.每页楼数===gt&&o.显示楼数===gt||(o.每页楼数=la(t,gt),o.显示楼数=o.每页楼数,Gt(),x=!0,clearTimeout(_),o.显示&&!v&&o.页==="剧情"&&(x=!1,Yt(Nt(),!0)),xt("已切换为默认显示 "+gt+" 层"))}),Ot.push({val:gt,btn:kt}),ye.appendChild(kt)}),Gt(),jt.appendChild(ye),g.appendChild(jt);let fe=e("div","im-set-row");fe.appendChild(e("span","k","日夜主题"));let ue=e("button","im-set-btn",o.主题==="light"?"切到夜间":"切到日间");ue.type="button",ue.addEventListener("click",function(){z(o.主题==="light"?"dark":"light",!0),ue.textContent=o.主题==="light"?"切到夜间":"切到日间"}),fe.appendChild(ue),g.appendChild(fe);let ht=e("div","im-set-row");ht.appendChild(e("span","k","界面模式"));let Lt=e("button","im-set-btn","切回原生模式");Lt.type="button",Lt.addEventListener("click",function(){ce(),Le()}),ht.appendChild(Lt),g.appendChild(ht),a.appendChild(d),a.appendChild(g),J.appendChild(a),r.appendChild(J)}function Ma(){try{let a=n.querySelector("#option_regenerate, #regenerate");if(a&&typeof a.click=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,a.click(),je(!0),xt("已触发重写");return}let d=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(d&&typeof d.regenerate=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,d.regenerate(),je(!0),xt("已触发重写");return}xt("当前环境未检测到酒馆重写入口")}catch{xt("触发重写失败，请切回原生模式操作。")}}function er(){let a=String(zt.value||"").trim();if(!a)return;let d=n.querySelector("#send_textarea"),p=n.querySelector("#send_but");if(!d){xt("未找到酒馆输入框，草稿已保留。");return}let g=String(d.value||"").replace(/\s+$/,"");d.value=g?g+`
`+a:a;try{d.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let k=n.querySelector("#options");if(k&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(k).display!=="none"){let y=n.querySelector("#options_button");y&&typeof y.click=="function"&&y.click()}}catch{}if(p&&typeof p.click=="function"){zt.value="",Ue(),o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null;try{p.click()}catch{zt.value=a,Ue(),xt("触发发送失败，草稿已保留。");return}je(!0),xt("已发送行动")}else zt.value="",Ue(),xt("已填入酒馆输入框，请切回原生模式手动发送。")}function nr(){Ve.forEach(function(a){let d=o.页===a;Ct[a]&&(d?Ct[a].setAttribute("aria-current","page"):Ct[a].removeAttribute("aria-current")),xn[a]&&(d?xn[a].setAttribute("aria-current","page"):xn[a].removeAttribute("aria-current"))})}function me(a){Ve.includes(a)||(a="剧情"),o.页==="剧情"&&a!=="剧情"&&ii(),o.页=a,oa(t,a),nr();let p=a==="剧情";qe.classList.toggle("is-hide",!p),Me.classList.toggle("is-hide",!p),Ae.classList.toggle("is-hide",!p),de.classList.toggle("is-hide",p);let g=Nt();li(g),p&&Qi()}function Aa(a){let d=a.世界||{};Mt(st),Mt(At);let p=da(d);p.length>1?(p.slice(0,-1).forEach(function(F,O){O>0&&st.appendChild(e("span","sep","/")),st.appendChild(n.createTextNode(F))}),st.style.display="",At.textContent=p[p.length-1]):(st.style.display="none",At.textContent=p[0]);let g=p.join(" · ");At.title=g,st.title=g,Mt(St);let k=d.时刻||{};if(k.月&&k.日){let E=String(k.月).padStart(2,"0"),F=String(k.日).padStart(2,"0");St.appendChild(e("span","im-cal-big",E+"/"+F));let O=e("span","im-cal-sub"),dt=(k.年?k.年+"年":"")+(k.时间?(k.年?" · ":"")+k.时间:"");dt&&O.appendChild(e("b",null,dt)),d.天气&&O.appendChild(e("span",null,d.天气)),St.appendChild(O)}else St.textContent=qn(d.时刻)+(d.天气?" · "+d.天气:"");let y=Gi(d);pt.setAttribute("data-bg-tone",y.tone),Jt.classList.toggle("is-hide",!y.url),y.url?(H.getAttribute("data-bg-url")!==y.url&&(H.setAttribute("data-bg-url",y.url),re(H,y.url,{win:t})),H.style.display="block"):(H.removeAttribute("data-bg-url"),H.style.display="none");let B=String(d.深度)+"|"+String(d.位置&&d.位置.小区域||"");o.上次位置键=B}function vn(a,d,p,g){let k=e("div","im-vg "+g),y=e("div","im-vg-top");y.appendChild(e("span","im-vg-lb",a));let B=e("span","im-vg-n"),E=String(d||"").split("/");B.appendChild(e("b",null,E[0])),E.length>1&&B.appendChild(e("small",null,"/"+E[1])),y.appendChild(B);let F=e("div","im-vg-tr"),O=e("i");return O.style.width=Math.max(0,Math.min(100,p))+"%",F.appendChild(O),k.appendChild(y),k.appendChild(F),k}function za(a){Mt(qe);let d=a.玩家||{生命:{},状态:{异常:{}}},p=d.生命||{},g=p.最大HP>0&&p.当前HP/p.最大HP<.3,k=a.饱食度<30,y=a.士气<30,B=d.状态&&d.状态.异常||{},E=Object.keys(B);d.状态&&d.状态.体虚&&E.unshift("体虚");let F=e("button","im-mv-nums");F.type="button",F.setAttribute("aria-label","查看玩家状态详情");let O=(at,Tt,lt,vt)=>{let ut=e("span","im-mv-chip "+at+(vt?" is-low":""));ut.appendChild(e("i")),ut.appendChild(n.createTextNode(Tt+" "+Math.max(0,Math.round(lt||0)))),F.appendChild(ut)};O("hp","HP",p.当前HP,g),p.最大MP>0&&O("mp","MP",p.当前MP,!1),O("sat","饱",a.饱食度,k),O("mor","士",a.士气,y),E.length&&F.appendChild(e("span","im-mv-ail",E[0]+(E.length>1?"+"+(E.length-1):""))),F.addEventListener("click",function(){me("玩家")}),qe.appendChild(F);let dt=Object.keys(a.在场||{}).length,ct=e("button","im-mv-party","在场 "+dt+" ›");ct.type="button",ct.addEventListener("click",function(){me("关系")}),qe.appendChild(ct)}function Ta(a){za(a),Mt(te);let d=a.玩家||{生命:{},状态:{异常:{}},金钱:0},p=d.生命||{},g=a.饱食度<30,k=a.士气<30,y=d.状态&&d.状态.异常||{},B=Object.keys(y);d.状态&&d.状态.体虚&&B.unshift("体虚");let E=e("section"),F=e("div","im-vitals-hd");F.appendChild(e("span",null,"状态 · VITALS")),F.appendChild(e("i")),E.appendChild(F);let O=e("div","im-vgrid");O.appendChild(vn("HP",Math.max(0,Math.round(p.当前HP||0))+"/"+Math.max(0,Math.round(p.最大HP||0)),p.最大HP>0?p.当前HP/p.最大HP*100:0,"hp")),O.appendChild(vn("MP",Math.max(0,Math.round(p.当前MP||0))+"/"+Math.max(0,Math.round(p.最大MP||0)),p.最大MP>0?p.当前MP/p.最大MP*100:0,"mp")),O.appendChild(vn(g?"饱食 · 低":"饱食",String(Math.max(0,Math.round(a.饱食度||0))),a.饱食度||0,g?"low":"sat")),O.appendChild(vn(k?"士气 · 低":"士气",String(Math.max(0,Math.round(a.士气||0))),a.士气||0,k?"low":"mor")),E.appendChild(O);let dt=e("div","im-sub-row"),ct=e("div","im-ail-wrap");B.length?B.forEach(function(Vt){let It=y[Vt]||{},we=Vt+(Vt!=="体虚"&&It.级?"·"+It.级+"级":"")+(It.部位?" "+It.部位:"")+(It.剩余?" "+It.剩余:""),Ne=e("span","im-pill",we);Ne.setAttribute("data-lv",Vt==="体虚"?"0":String(It.级||1)),ct.appendChild(Ne)}):ct.appendChild(e("span","im-quiet","无异常")),dt.appendChild(ct),dt.appendChild(e("span","im-gold-camp",(d.金钱||0)+" G · "+(a.世界&&a.世界.营地||"未设营地"))),E.appendChild(dt),te.appendChild(E);let at=e("div","im-tilt-sep");at.appendChild(qt(n,"斜线分隔1")),te.appendChild(at);let Tt=a.在场||{},lt=Object.keys(Tt),vt=e("section","im-party-sec"),ut=e("div","im-party-hd");ut.appendChild(e("b",null,"此刻在场 · "+lt.length+" 人"));let jt=e("button","im-party-link","查看全部 → 关系");jt.type="button",jt.addEventListener("click",function(){bn(!1),me("关系")}),ut.appendChild(jt),vt.appendChild(ut);let ye=e("div","im-party-list");lt.length?lt.forEach(function(Vt){let It=Tt[Vt]||{},we=e("div","im-p-row"),Ne=e("div","im-p-top");Ne.appendChild(e("span","im-p-name",Vt)),It.此刻状态&&Ne.appendChild(e("span","im-p-state",It.此刻状态)),we.appendChild(Ne),It.心声&&we.appendChild(e("div","im-p-thought","「"+It.心声+"」")),ye.appendChild(we)}):ye.appendChild(e("div","im-quiet","当前独自一人")),vt.appendChild(ye),te.appendChild(vt);let Ot=e("div","im-tilt-sep");Ot.appendChild(qt(n,"斜线分隔2")),te.appendChild(Ot);let Gt=e("section","im-acc-sec"),fe=a.委托||{},ue=Object.keys(fe),ht=e("button","im-acc-btn is-gold");ht.type="button",ht.setAttribute("aria-expanded",String(o.委托展开)),ht.appendChild(e("span",null,"委托"));let Lt=e("span","arr");Lt.appendChild(qt(n,"下角")),ht.appendChild(Lt);let gt=e("div","im-acc-body"+(o.委托展开?"":" is-hide"));ue.length?ue.forEach(function(Vt){let It=fe[Vt]||{},we=[Vt,It.报酬,It.状态].filter(Boolean).join(" · ");gt.appendChild(e("div","im-acc-line",we))}):gt.appendChild(e("div","im-quiet","暂无进行中的委托")),ht.addEventListener("click",function(){o.委托展开=!o.委托展开,ht.setAttribute("aria-expanded",String(o.委托展开)),gt.classList.toggle("is-hide",!o.委托展开)}),Gt.appendChild(ht),Gt.appendChild(gt);let kt=(a.世界&&a.世界.传闻||[]).filter(Boolean),Et=e("button","im-acc-btn is-cyan");Et.type="button",Et.setAttribute("aria-expanded",String(o.传闻展开)),Et.appendChild(e("span",null,"传闻"));let en=e("span","arr");en.appendChild(qt(n,"下角")),Et.appendChild(en);let Ut=e("div","im-acc-body"+(o.传闻展开?"":" is-hide"));kt.length?kt.forEach(function(Vt){Ut.appendChild(e("div","im-acc-line is-muted",Vt))}):Ut.appendChild(e("div","im-quiet","今日暂无新传闻")),Et.addEventListener("click",function(){o.传闻展开=!o.传闻展开,Et.setAttribute("aria-expanded",String(o.传闻展开)),Ut.classList.toggle("is-hide",!o.传闻展开)}),Gt.appendChild(Et),Gt.appendChild(Ut),te.appendChild(Gt),a.GM锐评&&te.appendChild(e("div","im-gm-note","GM："+a.GM锐评))}function _a(a){if(s.has(a))return s.get(a);let d=Pn(a)||"";return s.set(a,d),d}function ai(a,d,p){let g=e("div",d),k=p!==void 0?Xe(p):_a(a);if(!k)return g.textContent=String(a||"？").slice(0,1),g;let y=e("img");return y.alt=String(a||""),y.loading=p!==void 0?"eager":"lazy",y.decoding="async",p!==void 0?(y.referrerPolicy="no-referrer",y.addEventListener("error",function(){Mt(g),g.textContent=String(a||"？").slice(0,1)}),y.src=k):re(y,k,{回调失败:function(){Mt(g),g.textContent=String(a||"？").slice(0,1)},win:t}),g.appendChild(y),g}function ja(a){let d=String(a||"").trim(),p=e("button","im-codex");p.type="button",p.setAttribute("aria-label","查看"+d+"大图"),p.appendChild(e("span","im-codex-tab","图鉴"));let g=e("div","im-codex-pic"),k=pn(d),y=dn(d);if(k||y){let E=e("img");E.alt=d,E.loading="lazy",E.decoding="async",re(E,k||y,{额外备用:y&&k&&y!==k?[y]:[],回调失败:function(){Mt(g),g.appendChild(e("div","im-codex-fallback","CG · "+d))},win:t}),g.appendChild(E)}else g.appendChild(e("div","im-codex-fallback","CG · "+d));p.appendChild(g);let B=e("div","im-codex-foot");return B.appendChild(e("span","im-codex-name","图鉴 · "+d)),B.appendChild(e("span","im-codex-cue","点击放大")),p.appendChild(B),p.addEventListener("click",function(){pe.开灯箱(d,null)}),p}function Na(a){let d=O=>{for(let dt of O){let ct=a.querySelector&&a.querySelector(dt);if(ct&&ct.textContent)return ct.textContent.trim()}return""},p=a.getAttribute("data-r")||d([".mz-r",".custom-mz-r"])||"判定",g=d([".mz-n",".custom-mz-n"]),k=d([".mz-v",".custom-mz-v"]),y=d(["em"]),B=d([".mz-sk",".custom-mz-sk"]),E=[];g&&E.push(g),k&&E.push(k+(y?"/"+y:"")),B&&E.push(B),E.push(p);let F=e("span","im-check",E.join("｜"));return F.setAttribute("data-r",p),F}function Ba(a,d,p){let g=e("div","im-dlg is-npc");g.appendChild(ai(a,"im-ava"));let k=e("div","im-dlg-body");k.appendChild(e("div","im-spk-tag",a));let y=e("div","im-bubble-npc"),B=e("p");return p?String(d||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(F){F&&(/^[「『“"][\s\S]*[」』”"]$/.test(F)?B.appendChild(n.createTextNode(F)):B.appendChild(e("span","im-dlg-act",F)))}):B.textContent=String(d||""),y.appendChild(B),k.appendChild(y),g.appendChild(k),g}function Ia(a){let d=e("div","im-dlg is-user"),p=e("div","im-bubble-user");return p.appendChild(e("p",null,a)),d.appendChild(p),d.appendChild(ai("我","im-ava",o.玩家头像)),d}function Da(a){let d=a.querySelector&&a.querySelector(".mz-qsin, .custom-mz-qsin"),p=a.querySelector&&a.querySelector(".mz-qwho, .custom-mz-qwho"),g=a.querySelector&&a.querySelector(".mz-t, .custom-mz-t"),k=d&&d.textContent?d.textContent.trim():"",y=p&&p.textContent?p.textContent.trim():"",B=g&&g.textContent?g.textContent.trim():String(a.textContent||"").trim(),E=Wr[k]||{色:"#d96a2b",字:k.slice(0,1)||"念"},F=e("div","im-closeup-wrap"),O=e("article","im-closeup");O.style.setProperty("--cu-color",E.色),O.appendChild(e("span","im-cu-wm",E.字)),O.appendChild(ai(y||"？","im-cu-ava"));let dt=e("div","im-cu-content"),ct=e("div","im-cu-meta");return k&&ct.appendChild(e("span","im-cu-sin",k)),y&&ct.appendChild(e("span","im-cu-who",y)),dt.appendChild(ct),dt.appendChild(e("p","im-cu-line",B)),O.appendChild(dt),F.appendChild(O),F}function ir(a,d,p,g){let k=String(a||"").split(/\n+/),y=g||ei(p.人物,p.在场),B=[];function E(){let F=B.map(ct=>ct.trim()).filter(Boolean).join(`
`);if(B=[],!F)return;let O=e("div","im-narr-wrap"),dt=e("div","im-narr");F.split(`
`).forEach(function(ct){dt.appendChild(e("p",null,ct))}),O.appendChild(dt),d.push(O)}k.forEach(function(F){let O=F.trim();if(!O||mn(O))return;let dt=Vi(O,p.人物,p.在场,y);dt?(E(),d.push(Ba(dt.speaker,dt.content,dt.mixed))):B.push(O)}),E()}function oi(a,d){let p=a.getAttribute&&a.getAttribute("is_user")==="true",g=e("article","im-floor"+(p?" is-user":"")),k=a.querySelector&&a.querySelector(".mes_text")||a;if(!p&&kn(a))return g;if(p)return g.appendChild(Ia(String(k.textContent||"").trim()||"（空消息）")),g;let y=ei(d.人物,d.在场),B=[],E=!1,F=null;function O(){F&&F.childNodes&&F.childNodes.length&&B.push(F),F=null}function dt(){return F||(F=e("div","im-narr-wrap")),F}function ct(at){if(!at)return;if(at.nodeType===3){let vt=String(at.textContent||"");if(!vt.trim())return;if(mn(vt)){E=!0;return}vt.split(/\n+/).some(jt=>!!Vi(jt,d.人物,d.在场,y))?(O(),ir(vt,B,d,y)):dt().appendChild(e("p","im-narr",vt.trim()));return}if(at.nodeType!==1)return;let Tt=String(at.tagName||"").toUpperCase();if(ca(at,Tt)){E=!0;return}if(ae(at,"mz-d")){dt().appendChild(Na(at));return}let lt=Tt==="FIGURE"&&at.getAttribute&&at.getAttribute("data-id")?at:ae(at,"mz-cgw")&&at.querySelector?at.querySelector("figure[data-id]"):null;if(lt&&lt.getAttribute("data-id")){O(),B.push(ja(lt.getAttribute("data-id")));return}if(ae(at,"mz-qw")){O(),B.push(Da(at));return}if(Tt==="P"||Tt==="DIV"||Tt==="SECTION"||Tt==="BLOCKQUOTE"){if(!at.querySelector||!at.querySelector(pa)){let ut=String(at.textContent||"").trim();if(!ut)return;if(mn(ut)){E=!0;return}O(),ir(ut,B,d,y);return}Array.prototype.forEach.call(at.childNodes||[],ct),O();return}Tt!=="BR"&&Array.prototype.forEach.call(at.childNodes||[],ct)}if(Array.prototype.forEach.call(k.childNodes||[],ct),O(),B.length)B.forEach(function(at){g.appendChild(at)});else{if(E||kn(a))return g;let at=e("div","im-narr-wrap");at.appendChild(e("p","im-narr",String(k.textContent||"").trim()||"（空消息）")),g.appendChild(at)}return g}function rr(){let a=n.querySelector("#chat");return!a||!a.querySelectorAll?[]:Array.prototype.slice.call(a.querySelectorAll(".mes"))}function kn(a){if(!a)return!1;try{if(a.querySelector&&a.querySelector("#mf-setup"))return!0;let d=a.getAttribute?a.getAttribute("mesid"):null,p=a.getAttribute?a.getAttribute("is_user")==="true":!1,g=String(a.textContent||"");if(g.includes("【开局向导】")||(d==="0"||d===0)&&!p&&(g.includes("冒险者登记")||a.querySelector&&a.querySelector("iframe, .TH-render")||!si()&&!g.trim()))return!0}catch{}return!1}function ar(){if(clearTimeout(m),m=0,c=0,X&&typeof X.销毁=="function")try{X.销毁()}catch{}X=null,Z&&Z.parentNode&&Z.parentNode.removeChild(Z),Z=null}function Ha(){if(X&&Z){if(typeof X.设定主题=="function")try{X.设定主题(o.主题)}catch{}return Z}let a=t.__DMK_SETUP_LOADER__;if(!a||typeof a.挂载!="function")return null;let d=e("div","im-wizard-wrap"),p=e("div","im-wizard-bar");p.appendChild(e("b",null,"冒险者登记 · 沉浸建档"));let g=e("button","im-empty-act is-ghost","回原生 #0");g.type="button",g.style.padding="4px 10px",g.style.fontSize="11.5px",g.addEventListener("click",Le),p.appendChild(g),d.appendChild(p);let k=e("div","im-wizard-host");k.addEventListener("setup:done",function(){A=!0,xt("建档已完成，正在开启第一段剧情…"),yn(!0),pi(!0)}),d.appendChild(k);try{let y=a.挂载(k,{影子根:!0,内嵌:!0,主题:o.主题,文档:n});return y?(X=y,Z=d,c=0,clearTimeout(m),m=0,o.已滚动离开底部=!1,Kt.classList.remove("is-on"),d):null}catch(y){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",y&&y.message),null}}function si(){try{let a=typeof getVariables=="function"?getVariables:t.getVariables;return typeof a!="function"?!1:!!(a({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function or(a,d){let p=d.length===1&&(kn(d[0])||String(d[0].getAttribute&&d[0].getAttribute("mesid"))==="0"||!!t.__DMK_SETUP_LOADER__);if(!si()&&(p||d.length===0||!a||!a.就绪)||A){let B=Ha();if(B)return B;let E=e("div","im-empty-story");if((p||d.some(kn))&&c<15&&!D){E.appendChild(e("b",null,"冒险者登记 · 正在载入")),E.appendChild(e("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),m||(m=setTimeout(function(){m=0,c+=1,!D&&o.显示&&!v&&Yt(Nt(),!0)},400));let dt=e("button","im-empty-act is-ghost","直接回原生建档 →");return dt.type="button",dt.addEventListener("click",Le),E.appendChild(dt),E}E.appendChild(e("b",null,"冒险者登记 · 尚未建档")),E.appendChild(e("p",null,p?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let O=e("button","im-empty-act","切回原生完成建档 →");return O.type="button",O.addEventListener("click",Le),E.appendChild(O),E}let y=e("div","im-empty-story");return y.appendChild(e("b",null,"建档已完成")),y.appendChild(e("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),y}function sr(a){let d=j.firstChild,p=d&&(d.className==="im-load-more"||d.classList&&d.classList.contains("im-load-more"))?d:j.querySelector?j.querySelector(".im-load-more"):null;if(a<=0){p&&p.parentNode&&p.parentNode.removeChild(p);return}let g="载入更早楼层（剩余 "+a+" 楼）";if(p){p.textContent=g;return}let k=e("button","im-load-more",g);k.type="button",k.addEventListener("click",function(){let y=j.scrollHeight||0,B=j.scrollTop||0;o.显示楼数+=o.每页楼数,Yt(Nt(),!0,!1,!0);let E=Math.max(0,B+((j.scrollHeight||0)-y));ne(),j.scrollTop=E,o.上次剧情顶=E,o.上次剧情底距=Math.max(0,(j.scrollHeight||0)-E-(j.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Kt.classList.toggle("is-on",o.已滚动离开底部)}),j.firstChild&&typeof j.insertBefore=="function"?j.insertBefore(k,j.firstChild):j.appendChild(k)}function Yt(a,d,p,g){let k=rr();if(!k.length){et=[];let lt=or(a,k);if(lt&&lt===Z&&lt.parentNode===j)return;ne(),Mt(j),j.appendChild(lt);return}let y=k.length,B=Math.max(0,y-o.显示楼数),E=k.slice(B),F=B;if(!d&&et.length>0&&!X){let lt=E.length?et.indexOf(E[0]):-1,vt=lt>=0?et.length-lt:0,ut=lt>=0&&vt>0&&vt<=E.length;if(ut){for(let jt=0;jt<vt;jt++)if(et[lt+jt]!==E[jt]){ut=!1;break}}if(ut&&Array.prototype.slice.call(j.children).filter(Ot=>!ae(Ot,"im-load-more")&&!ae(Ot,"im-empty-story")&&!ae(Ot,"im-wizard-wrap")).length>0){let Ot=!1,Gt=0;if(lt>0){ne();for(let ht=0;ht<lt;ht++){let Lt=l.get(et[ht]);Lt&&Lt.node&&Lt.node.parentNode===j&&(Gt+=Lt.node.offsetHeight||0,j.removeChild(Lt.node))}}sr(F);let fe=p&&vt===E.length&&vt>0?vt-1:0;for(let ht=fe;ht<vt;ht++){let Lt=E[ht],gt=ti(Lt,o.玩家头像),kt=l.get(Lt);if(kt&&kt.fp===gt)continue;let Et=oi(Lt,a),en=!Et||!Et.children||Et.children.length===0,Ut=kt&&kt.node;if(l.set(Lt,{fp:gt,node:Et,空:en}),en){Ut&&Ut.parentNode===j&&j.removeChild(Ut);continue}if(Ut&&Ut.parentNode===j)j.replaceChild(Et,Ut),ht===E.length-1&&(Ot=!0);else{Yt(a,!0);return}}for(let ht=vt;ht<E.length;ht++){let Lt=E[ht],gt=ti(Lt,o.玩家头像),kt=oi(Lt,a),Et=!kt||!kt.children||kt.children.length===0;l.set(Lt,{fp:gt,node:kt,空:Et}),Et||(j.appendChild(kt),Ot=!0)}if(et=E.slice(),!Array.prototype.slice.call(j.children).some(ht=>ae(ht,"im-floor"))){Yt(a,!0);return}if(o.已滚动离开底部){if(Gt>0){let ht=Math.max(0,(j.scrollTop||0)-Gt);ne(),j.scrollTop=ht,o.上次剧情顶=ht}}else Ot&&je(!1);return}}let O=o.已滚动离开底部,dt=j.scrollTop||0,ct=Je()&&(dt>0||!o.已滚动离开底部)?dt:o.上次剧情顶,at=0,Tt=[];if(E.forEach(function(lt){let vt=ti(lt,o.玩家头像),ut=oi(lt,a),jt=!ut||!ut.children||ut.children.length===0;l.set(lt,{fp:vt,node:ut,空:jt}),jt||(Tt.push(ut),at+=1)}),at===0){et=[];let lt=or(a,k);if(lt&&lt===Z&&lt.parentNode===j)return;ne(),Mt(j),j.appendChild(lt);return}A=!1,ar(),ne(),Mt(j),sr(F),Tt.forEach(function(lt){j.appendChild(lt)}),et=E.slice(),g||Qi(O,ct)}function li(a){if(o.页==="剧情"){let p=x||!j.children.length;x=!1,Yt(a,p);return}let d=de.scrollTop||0;if(Mt(de),!a.就绪){de.appendChild(e("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}La.渲染页(o.页,a),de.scrollTop=d}function yn(a){if(D||v||!o.显示)return;let d=Nt();nr(),Aa(d),Ta(d);let p=o.页==="剧情";if(qe.classList.toggle("is-hide",!p),Me.classList.toggle("is-hide",!p),Ae.classList.toggle("is-hide",!p),de.classList.toggle("is-hide",p),p){let g=!!a||x;x=!1,Yt(d,g)}else li(d)}function di(){if(D||v||!o.显示||o.页!=="剧情")return;let a=Date.now();K=a+700,clearTimeout(_);let d=a-I,p=function(){N=0,I=Date.now(),!(D||v||!o.显示||o.页!=="剧情")&&Yt(Nt(),!1,!0)};d>=300?(clearTimeout(N),p()):N||(N=setTimeout(p,300-d))}function pi(a){if(a&&(x=!0),!a&&Date.now()<K){di();return}clearTimeout(_),_=setTimeout(function(){if(D||v||!o.显示||o.页!=="剧情")return;let d=function(){T=0;let p=x;x=!1,Yt(Nt(),p,!1)};typeof t.requestAnimationFrame=="function"?(T&&t.cancelAnimationFrame(T),T=t.requestAnimationFrame(d)):d()},80)}function $a(){if(b||typeof MutationObserver!="function")return;let a=n.querySelector("#chat");if(a)try{b=new MutationObserver(function(){Date.now()<K?di():pi(!1)}),b.observe(a,{childList:!0,subtree:!0,characterData:!0})}catch{}}function ci(){if(b){try{b.disconnect()}catch{}b=null}if(clearTimeout(_),clearTimeout(N),N=0,T&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(T)}catch{}T=0}}function lr(){if(!(D||v)){o.显示=!0,r.removeAttribute("data-hidden"),n.body.setAttribute("data-dmk-mode","immersion"),qa();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}$a(),yn(!0);try{t.localStorage.setItem(Ri,"immersion")}catch{}}}function Ra(){D||(o.页==="剧情"&&ii(),tn(),o.显示=!1,r.setAttribute("data-hidden","1"),bn(!1),pe.关灯箱(),ce(),ci(),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),ri())}let dr=function(a){if(!(!o.显示||v||D||a.key!=="Escape")){if(pe.已开()){a.stopPropagation(),pe.关灯箱();return}if(J){a.stopPropagation(),ce();return}r.getAttribute("data-more")==="1"&&(a.stopPropagation(),ee(!1))}};n.addEventListener("keydown",dr);let Oa=Tn(function(){o.显示&&!v&&!D&&yn(!1)}),wn=Pi(t);function pr(a){D||(v=!a,a?o.显示&&lr():(o.页==="剧情"&&ii(),tn(),r.setAttribute("data-hidden","1"),ci(),pe.关灯箱(),ce(),ge(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),ri()))}function cr(){if(D||M)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a||!a.CHAT_CHANGED){q<20&&(q+=1,L=setTimeout(cr,500));return}try{let d=eventOn(a.CHAT_CHANGED,function(){if(D)return;let p=Pi(t);if(p!==void 0){if(!wn&&p){wn=p,pr(!0);return}wn&&pr(p===wn)}});M=function(){d&&typeof d.stop=="function"&&d.stop()}}catch{}}cr();function mi(){if(D)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a){bt<20&&(bt+=1,rt=setTimeout(mi,500));return}let d=["MESSAGE_EDITED","MESSAGE_DELETED"],p=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],g=d.concat(p,["STREAM_TOKEN_RECEIVED"]),k=!1;g.forEach(function(y){if(!Y.has(y)){if(!a[y]){k=!0;return}try{let B=y==="STREAM_TOKEN_RECEIVED"?di:function(){pi(d.includes(y))},E=eventOn(a[y],B);Y.add(y),C.push(function(){E&&typeof E.stop=="function"&&E.stop()})}catch{}}}),k&&bt<20&&(bt+=1,rt=setTimeout(mi,500))}mi();let mr=function(){D||!o.显示||v||X||rr().length>1||si()&&!A||(c=0,Yt(Nt(),!0))};try{t.addEventListener("dmk-setup-ready",mr)}catch{}let fr=function(){try{let a=t.localStorage.getItem(Qn)==="light"?"light":"dark";a!==o.主题&&z(a,!1)}catch{}};try{t.addEventListener("mz-theme-change",fr)}catch{}let Cn=typeof window<"u"?window:t,En=function(){D||Sn.销毁()};try{Cn.addEventListener("pagehide",En,{once:!0})}catch{}try{Cn.addEventListener("unload",En,{once:!0})}catch{}let Sn={显示:lr,隐藏:Ra,切换页面:me,刷新:function(){yn(!0)},状态:o,销毁:function(){if(!D){if(D=!0,ci(),tn(),V&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(V)}catch{}V=0}clearTimeout(L),clearTimeout(rt);try{Oa()}catch{}try{M&&(M(),M=null)}catch{}C.forEach(function(a){try{a()}catch{}}),C=[],Y.clear();try{t.removeEventListener("dmk-setup-ready",mr)}catch{}try{t.removeEventListener("mz-theme-change",fr)}catch{}try{n.removeEventListener("keydown",dr)}catch{}try{Cn.removeEventListener("pagehide",En)}catch{}try{Cn.removeEventListener("unload",En)}catch{}ar(),pe.关灯箱(),ce(),ge(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),ri(),s.clear(),r.parentNode&&r.parentNode.removeChild(r);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}ua=null}}};return t.__DMK_IMMERSION__=Sn,ua=Sn,Sn}var ua,Ao,xa=Wt(()=>{rn();on();Pe();yi();Si();Un();Vn();Yr();Bi();fa();ua=null;Ao=ha});var ur=`/* ============================================================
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
`;on();yi();Si();Un();Vn();var Ye="dmk-root",un="dmk-capsule",wa="dmk:shell:pos",Ca="dmk:shell:page",Ea="dmk:theme",Yi="dmk:mode",zo={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},To=`
#${Ye}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${Ye}[data-theme="dark"]{color-scheme:dark}
#${Ye}[data-theme="light"]{color-scheme:light}
#${Ye} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${un}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${un}:active{cursor:grabbing}
#${un}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${un} svg{width:20px;height:20px;display:block;pointer-events:none}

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
`,ba=null;function xe(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function va(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function Q(t,n,i){let e=xe().document.createElement(t);return n&&(e.className=n),i!=null&&(e.textContent=String(i)),e}function fn(t){let n=Q("span");return n.style.display="inline-flex",n.innerHTML=zo[t]||"",n.firstChild||n}function Ke(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function _o(){try{let t=xe().localStorage.getItem(wa);if(t){let n=JSON.parse(t);if(typeof n.x=="number"&&typeof n.y=="number")return n}}catch{}return{x:.96,y:.42}}function jo(t){try{xe().localStorage.setItem(wa,JSON.stringify(t))}catch{}}function ka(){try{return xe().localStorage.getItem(Ea)==="dark"?"dark":"light"}catch{return"light"}}function No(t){try{xe().localStorage.setItem(Ea,t==="dark"?"dark":"light")}catch{}}function Bo(){try{let t=xe().localStorage.getItem(Ca)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":cn.includes(t)?t:""}catch{return""}}function ya(t){try{xe().localStorage.setItem(Ca,t)}catch{}}function Ki(t){try{return t.localStorage.getItem(Yi)==="immersion"?"immersion":"native"}catch{return"native"}}function Sa(){let t=xe(),n=t.__DMK_SHELL__;if(n){if(t.document.getElementById(Ye))return n;n.销毁()}let i=t.document,e=Q("div");e.id=Ye;let s=Q("style");s.textContent=ur+`
`+Xn+`
`+To,e.appendChild(s);let l={开:!1,页:Bo()||"玩家",主题:ka(),骰子:Re(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:he[0]||"煮"};function r(u,ot){if(l.主题=u==="dark"?"dark":"light",e.setAttribute("data-theme",l.主题),V&&(Ke(V),V.appendChild(fn(l.主题==="dark"?"日":"夜")),V.title=l.主题==="dark"?"切换日间":"切换夜间",V.setAttribute("aria-label",V.title)),ot){No(l.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let f=Q("button",null);f.id=un,f.title="打开迷宫饭面板",f.setAttribute("aria-label","打开迷宫饭面板"),f.appendChild(fn("锅")),e.appendChild(f);let w=Q("div","dmk-scrim"),o=Q("div","dmk-wm",l.页),v=Q("div","dmk-drawer");v.setAttribute("role","dialog"),v.setAttribute("aria-modal","true"),v.setAttribute("aria-label","迷宫饭"),e.appendChild(w),e.appendChild(o),e.appendChild(v);let D=Q("div","dmk-top"),tt=Q("div","dmk-tabs");tt.setAttribute("role","tablist");let G=Q("div","dmk-tools"),P=Q("button","dmk-mode-btn","沉浸");P.type="button",P.title="进入全屏沉浸模式",P.setAttribute("aria-label","进入全屏沉浸模式");let V=Q("button","dmk-ico"),W=Q("button","dmk-gear");W.title="设置",W.setAttribute("aria-label","设置"),W.appendChild(fn("齿轮"));let et=Q("button","dmk-close");et.title="关闭",et.setAttribute("aria-label","关闭面板"),et.appendChild(fn("关")),G.appendChild(P),G.appendChild(V),G.appendChild(W),G.appendChild(et),D.appendChild(tt),D.appendChild(G);let X=Q("div","dmk-gm");X.appendChild(Q("b",null,"GM"));let Z=Q("span");X.appendChild(Z);let m=Q("div","dmk-body dmk-pages-scope");v.appendChild(D),v.appendChild(X),v.appendChild(m),i.body.appendChild(e);let c=Kn({root:e,元素:Q,清空:Ke}),A=Yn({win:t,容器:m,状态:l,请求渲染:nt,切页:function(u){l.页=u,ya(u),m.scrollTop=0,nt()},元素:Q,清空:Ke,开灯箱:c.开灯箱});r(l.主题,!1),Rn(t,i),V.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),it&&U()});async function b(){if(!(q||L)){try{t.localStorage.setItem(Yi,"immersion")}catch{}C(!1);try{let u=await Promise.resolve().then(()=>(xa(),ga)),ot=u&&typeof u.挂载沉浸=="function"?u.挂载沉浸():t.__DMK_IMMERSION__;if(ot&&typeof ot.显示=="function"){ot.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(u){try{t.localStorage.setItem(Yi,"native")}catch{}i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),xt("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",u&&u.message)}}}P.addEventListener("click",b);let _=function(){if(q)return;let u=Ki(t)==="immersion";u&&l.开&&C(!1),u||M()};try{t.addEventListener("mz-mode-change",_)}catch{}let T=44,N=22,I=6,K=null,x=null,M=function(){},L=!1,q=!1;(function(){let u=_o(),ot=function(st,At){let St=t.innerWidth||1280,Ht=t.innerHeight||800;return{l:Math.max(I,Math.min(St-T-I,st)),t:Math.max(I,Math.min(Ht-T-I,At))}};M=function(){let st=t.innerWidth||1280,At=t.innerHeight||800,St=ot(u.x*st-N,u.y*At-N);f.style.left=St.l+"px",f.style.top=St.t+"px"},M(),x=function(){L||q||(clearTimeout(K),K=setTimeout(M,120))};try{t.addEventListener("resize",x)}catch{}let ft=null;f.addEventListener("pointerdown",function(st){ft={x:st.clientX,y:st.clientY,l:parseFloat(f.style.left)||0,t:parseFloat(f.style.top)||0,moved:!1};try{f.setPointerCapture(st.pointerId)}catch{}}),f.addEventListener("pointermove",function(st){if(!ft)return;let At=st.clientX-ft.x,St=st.clientY-ft.y;(Math.abs(At)>3||Math.abs(St)>3)&&(ft.moved=!0);let Ht=ot(ft.l+At,ft.t+St);f.style.left=Ht.l+"px",f.style.top=Ht.t+"px"}),f.addEventListener("pointerup",function(){if(ft){if(ft.moved){let st=t.innerWidth||1280,At=t.innerHeight||800,St=ot(parseFloat(f.style.left)||0,parseFloat(f.style.top)||0);f.style.left=St.l+"px",f.style.top=St.t+"px",u.x=(St.l+N)/st,u.y=(St.t+N)/At,jo(u)}else C(!l.开);ft=null}}),f.addEventListener("pointercancel",function(){ft=null}),f.addEventListener("keydown",function(st){(st.key==="Enter"||st.key===" ")&&(st.preventDefault(),C(!l.开))})})();function C(u){if(!(q||L&&u))if(l.开=u,v.classList.toggle("dmk-on",u),w.classList.toggle("dmk-on",u),o.classList.toggle("dmk-on",u),u){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}nt();try{v.setAttribute("tabindex","-1"),v.focus()}catch{}}else c.关灯箱(),S(),ge(i),l.滚=m.scrollTop||0}let Y=function(){l.开&&C(!1)},rt=function(){let u=ka();u!==l.主题&&r(u,!1)};try{t.addEventListener("mz-shell-close",Y)}catch{}try{t.addEventListener("mz-theme-change",rt)}catch{}w.addEventListener("click",function(){if(it){S();return}C(!1)}),et.addEventListener("click",function(){C(!1)});let bt=function(u){if(!L&&u.key==="Escape"&&l.开){if(u.stopPropagation(),c.已开()){c.关灯箱();return}if(it){S();return}C(!1)}};i.addEventListener("keydown",bt);function J(){Ke(tt),cn.forEach(function(u){let ot=Q("button","dmk-tab",u);ot.setAttribute("role","tab"),ot.setAttribute("aria-selected",String(l.页===u)),ot.addEventListener("click",function(){l.页=u,ya(u),m.scrollTop=0,nt()}),tt.appendChild(ot)}),o.textContent=l.页}function nt(){let u=Nt();J(),u.GM锐评?(X.style.display="flex",Z.textContent=u.GM锐评):(X.style.display="none",Z.textContent="");let ot=m.scrollTop||0;if(Ke(m),!u.就绪){m.appendChild(Q("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}A.渲染页(l.页,u),m.scrollTop=Math.max(ot,l.滚),l.滚=0}let it=null,pt=null,H=null;function U(){pt&&(pt.textContent=l.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}W.addEventListener("click",function(){if(it){S();return}it=Q("div","dmk-set-scrim"),it.addEventListener("click",function(Jt){Jt.target===it&&S()});let u=Q("div","dmk-set dmk-on");u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-label","设置");let ot=Q("div","dmk-set-hd");ot.appendChild(Q("b",null,"设置"));let ft=Q("button","dmk-ico");ft.setAttribute("aria-label","返回"),ft.appendChild(fn("关")),ft.addEventListener("click",S),ot.appendChild(ft);let st=Q("div","dmk-set-bd"),At=Q("div","dmk-row");At.appendChild(Q("span","k","界面模式"));let St=Q("button","dmk-btn","切到沉浸模式");St.addEventListener("click",function(){S(),b()}),At.appendChild(St),st.appendChild(At);let Ht=Q("div","dmk-row");Ht.appendChild(Q("span","k","外观")),pt=Q("button","dmk-btn is-ghost"),U(),pt.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),U()}),Ht.appendChild(pt),st.appendChild(Ht);let Ft=Q("button","dmk-switch"+(l.骰子?" dmk-on":""));Ft.setAttribute("aria-label","骰子开关"),Ft.setAttribute("aria-pressed",String(!!l.骰子)),Ee(Ft,function(){l.骰子=Bn(!l.骰子),Ft.classList.toggle("dmk-on",l.骰子),Ft.setAttribute("aria-pressed",String(l.骰子)),H&&H.刷新()});let oe=Q("div","dmk-row");oe.appendChild(Q("span","k","暗骰池")),oe.appendChild(Ft),st.appendChild(oe),H=$n({doc:i,元素:Q,清空:Ke,读池:In,掷一轮:ln,订阅骰池:Dn,骰子已开:Re}),st.appendChild(H.node),st.appendChild(Gn({doc:i,元素:Q,提示:xt,win:t}));let se=Q("div","dmk-row");se.appendChild(Q("span","k","图床")),se.appendChild(Q("span","v","cloudflare-imgbed（自建）")),st.appendChild(se);let le=Q("div","dmk-row");le.appendChild(Q("span","k","数据")),le.appendChild(Q("span","v","MVU stat_data（只读）")),st.appendChild(le),u.appendChild(ot),u.appendChild(st),it.appendChild(u),e.appendChild(it)});function S(){H&&(H.销毁(),H=null),it&&it.parentNode&&it.parentNode.removeChild(it),it=null,pt=null}let $=Tn(function(){l.开&&!L&&!q&&nt()}),mt=va(t),Ct=null,_t=null,Rt=0;function Dt(u){q||(L=!u,e.style.display=u?"":"none",u?(M(),l.开&&nt()):l.开?C(!1):S())}function Bt(){if(q||Ct)return;let u=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!u||!u.CHAT_CHANGED){Rt<20&&(Rt+=1,_t=setTimeout(Bt,500));return}try{let ot=eventOn(u.CHAT_CHANGED,function(){if(q)return;let ft=va(t);if(ft!==void 0){if(!mt&&ft){mt=ft,Dt(!0);return}mt&&Dt(ft===mt)}});Ct=function(){ot&&typeof ot.stop=="function"&&ot.stop()}}catch{}}Bt();let h=typeof window<"u"?window:t,z=function(){q||yt.销毁()};try{h.addEventListener("pagehide",z,{once:!0})}catch{}try{h.addEventListener("unload",z,{once:!0})}catch{}let yt={开:function(){C(!0)},关:function(){C(!1)},切换:function(){C(!l.开)},进入沉浸:b,刷新:nt,状态:l,销毁:function(){if(!q){q=!0;try{$()}catch{}try{clearTimeout(_t),_t=null}catch{}try{Ct&&(Ct(),Ct=null)}catch{}try{clearTimeout(K),x&&t.removeEventListener("resize",x)}catch{}try{t.removeEventListener("mz-shell-close",Y)}catch{}try{t.removeEventListener("mz-theme-change",rt)}catch{}try{t.removeEventListener("mz-mode-change",_)}catch{}try{i.removeEventListener("keydown",bt)}catch{}try{h.removeEventListener("pagehide",z)}catch{}try{h.removeEventListener("unload",z)}catch{}c.关灯箱(),S(),$e(),Hr(t,i);try{let u=i.querySelector(".dmk-toast");u&&u.parentNode&&u.parentNode.removeChild(u)}catch{}e.parentNode&&e.parentNode.removeChild(e);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}ba=null}}};return t.__DMK_SHELL__=yt,ba=yt,Ki(t)==="immersion"&&setTimeout(function(){!q&&!L&&Ki(t)==="immersion"&&b()},0),yt}typeof window<"u"&&typeof document<"u"&&(Sa(),jr());var Ls=Sa;export{Ls as default,Sa as 挂载};
