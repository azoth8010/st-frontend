var to=Object.defineProperty;var Wt=(t,n,i)=>()=>{if(i)throw i[0];try{return t&&(n=t(t=0)),n}catch(e){throw i=[e],e}};var eo=(t,n)=>{for(var i in n)to(t,i,{get:n[i],enumerable:!0})};function we(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function wt(t,n){return we(t)?t:n}function Mn(t,n=0){let i=Number(t);return Number.isFinite(i)?i:n}function Be(t,n=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):n}function yr(t){return Array.isArray(t)?t:[]}function ao(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&we(t.data.stat_data))return t.data.stat_data;if(t&&we(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(we(t)&&we(t.stat_data))return t.stat_data;if(we(t))return t}}catch{}return{}}function Er(){let t=ao(),n=Object.keys(t).length>0,i=wt(t.世界,{}),e=wt(t.玩家,{}),s=wt(wt(t.料理,{}).图鉴,{});return{就绪:n,世界:{时刻:{...wr,...wt(i.时刻,{})},位置:{...Cr,...wt(i.位置,{})},深度:i.深度===void 0?"无":i.深度,天气:Be(i.天气),营地:Be(i.营地),成长度:Mn(i.成长度,1),迷宫之主:Be(i.迷宫之主,"无"),君主:Be(i.君主,"无"),节点:wt(i.节点,{}),里程碑:wt(i.里程碑,{}),账本:wt(i.账本,{}),传闻:yr(i.传闻).filter(function(l){return typeof l=="string"&&l})},玩家:{身份:{...ro,...wt(e.身份,{})},属性:{...io,...wt(e.属性,{})},生命:{...no,...wt(e.生命,{})},金钱:Mn(e.金钱,0),欲念:Be(e.欲念),技能:yr(e.技能).filter(we),装备:{武器:null,防具:null,饰品:null,...wt(e.装备,{})},背包:wt(e.背包,{}),状态:{体虚:!1,异常:{},...wt(e.状态,{})}},人物:wt(t.人物,{}),在场:wt(t.在场,{}),委托:wt(t.委托,{}),料理:{图鉴:{原作:wt(s.原作,{}),原创:wt(s.原创,{})}},饱食度:Mn(t.饱食度,0),士气:Mn(t.士气,0),GM锐评:Be(t.GM锐评)}}function zn(t){let n=wt(t,wr);return!n.年&&!n.月&&!n.日?"时间未定":n.年+"年"+n.月+"月"+n.日+"日"+(n.时间?" "+n.时间:"")}function Sr(t){let n=wt(t,{}),i=n.深度,e=wt(n.位置,Cr);if(i!=="无"&&i!==void 0){let s=nn[i]||"第"+i+"层";return(e.小地点||e.小区域||s)+"·"+s}return[e.大区域,e.小区域,e.小地点].filter(Boolean).join("·")||"位置未定"}var no,io,ro,wr,Cr,nn,rn=Wt(()=>{no={当前HP:0,最大HP:0,当前MP:0,最大MP:0},io={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},ro={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},wr={年:0,月:0,日:0,时间:""},Cr={大区域:"",小区域:"",小地点:""};nn={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function an(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function _n(){try{return an().document}catch{return document}}function Nt(){return Er()}function bt(t){try{let n=_n();(!Ft||!Ft.isConnected)&&(Ft=n.createElement("div"),Ft.className="dmk-toast",Ft.setAttribute("role","status"),Ft.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",n.body.appendChild(Ft)),Ft.textContent=String(t),clearTimeout(Lr),Lr=setTimeout(function(){Ft&&Ft.parentNode&&Ft.parentNode.removeChild(Ft),Ft=null},2600)}catch{}}function Ie(t,n){let i=n||{},e=String(t||"").trim();if(!e)return!1;try{let l=_n().querySelector("#send_textarea");if(!l)return Ar(e,"没找到输入框，已复制文本");let r=String(l.value||"").replace(/\s+$/,"");l.value=r?r+`
`+e:e;try{l.dispatchEvent(new(an().Event||Event)("input",{bubbles:!0}))}catch{}try{l.focus()}catch{}try{l.setSelectionRange(l.value.length,l.value.length)}catch{}return bt(i.提示||"已填进输入框，检查后按发送"),!0}catch{return Ar(e,"无法写入输入框，已复制文本")}}function Ar(t,n){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),bt(n),!0}catch{}return bt("无法写入输入框，也无法复制；请手动输入"),!1}function xi(t,n){let i=Date.now(),e=n===void 0?600:n;return gi[t]&&i-gi[t]<e?!1:(gi[t]=i,!0)}function qr(){let t=new Set,n=[],i=function(e){e&&!t.has(e)&&(t.add(e),n.push(e))};return Object.keys(jn).forEach(function(e){i(jn[e])}),i("宝藏虫零食"),i("红龙餐"),n}function co(t){let n=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!n)return"";if(Tn.has(n))return n;if($e[n])return $e[n];let i=n.replace(so,"").trim();if(i&&i!==n){if(n=i,Tn.has(n))return n;if($e[n])return $e[n]}let e=n.replace(lo,"").trim();return e&&Tn.has(e)?e:e&&$e[e]?$e[e]:n}function Mr(t,n){let i=co(t);return oo.has(i)?"宝藏虫零食":i==="红龙"?"红龙餐":jn[i+"|"+n]||null}function zr(t){let n=t||{},i=String(n.主材||"").trim(),e=String(n.做法||"").trim(),s=(n.辅材||[]).filter(Boolean),l=Object.keys(n.消耗||{}).map(function(f){return f+"×"+n.消耗[f]});if(!i||!e||!l.length)return"";let r=Mr(i,e);return"〔料理｜"+(r||e+i)+"｜"+(r?"原作":"原创")+"｜主材 "+i+"｜做法 "+e+"｜辅材 "+(s.length?s.join("、"):"无")+"｜消耗 "+l.join("、")+"〕"}function Tr(t,n){let i=[],e=Object.create(null),s=n||[],l=s.includes("烤");return(t||[]).forEach(function(r){s.forEach(function(p){let f=Mr(r,p);if(f&&!e[f]){e[f]=1;let o=l&&(f==="宝藏虫零食"||f==="红龙餐")?"烤":p;i.push({菜名:f,主材:r,做法:o})}})}),i}function jr(t){let n=String(t||"").trim();return n?"我前往"+n+"。":""}function Nn(t){let n=[],i=0,e=function(){clearTimeout(i),i=setTimeout(function(){try{t()}catch{}},80)};try{let s=an();if(typeof eventOn=="function"&&s.tavern_events){let l=s.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(l[r]){let p=eventOn(l[r],e);n.push(function(){p&&typeof p.stop=="function"&&p.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(l){if(Mvu.events[l]){let r=eventOn(Mvu.events[l],e);n.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(i),n.forEach(function(s){try{s()}catch{}})}}function Ce(t,n,i){t&&(i&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",i),t.addEventListener("click",function(e){n(e,t)}),t.addEventListener("keydown",function(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),n(e,t))}))}var Ft,Lr,gi,oo,jn,fe,Tn,$e,so,lo,on=Wt(()=>{rn();Ft=null,Lr=0;gi=Object.create(null);oo=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),jn={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},fe=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];Tn=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(jn).forEach(function(t){Tn.add(t.split("|")[0])});$e={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},so=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,lo=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function yi(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function $r(t){try{let n=t&&t.SillyTavern,i=n&&typeof n.getContext=="function"?n.getContext():null;if(!i)return;if(i.groupId!=null&&i.groupId!=="")return"group:"+String(i.groupId);let e=i.characterId;if(e==null||e==="")return null;let s=i.characters,l=(Array.isArray(s)||s)&&s[e];return l&&l.avatar?"char:"+String(l.avatar):"charId:"+String(e)}catch{return}}function _r(){let t=$r(yi());return t===void 0?!0:!De&&t?(De=t,!0):De?t===De:!0}function Ir(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function Dr(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function wi(){let t=Ir()[Nr];return Object.assign({},po,t&&typeof t=="object"?t:{})}function Re(){return!!wi().enabled}function Dn(t){let n=wi();return Dr({[Nr]:Object.assign({},n,{enabled:!!t})}),t||sn(),Ci(),!!t}function Hn(){let t=Ir()[Br];return t&&Array.isArray(t.rolls)?t:null}function mo(t){try{let n=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(n),n[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function fo(t,n){let i=[];for(let e=0;e<t;e++)i.push(mo(n));return i}function uo(t,n){let i=t.map((e,s)=>"骰"+(s+1)+":"+e).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+n+" × "+t.length+"：{ "+i+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function ho(t,n){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([bi])}catch{}try{return injectPrompts([{id:bi,position:"in_chat",depth:0,role:"system",content:uo(t,n),should_scan:!1}],{once:!0}),!0}catch{return!1}}function sn(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([bi])}catch{}}function ln(){let t=wi();if(!t.enabled)return null;let n=fo(t.count,t.faces);return Dr({[Br]:{rolls:n,faces:t.faces,at:Date.now()}}),ho(n,t.faces),Ci(),n}function Rn(t){return $n.push(t),function(){$n=$n.filter(n=>n!==t)}}function Ci(){$n.forEach(t=>{try{t()}catch{}})}function He(){if(ki.forEach(t=>{try{t()}catch{}}),ki=[],In){try{In()}catch{}In=null}sn(),De=null,vi=!1}function Hr(){if(vi)return He;vi=!0,De=$r(yi());let t=yi(),n=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!n)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),He;function i(l){l&&typeof l.stop=="function"&&ki.push(()=>l.stop())}if(n.MESSAGE_SENT)try{let l=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;i(l(n.MESSAGE_SENT,function(){if(!_r()){sn();return}ln()}))}catch(l){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",l)}if(n.GENERATION_ENDED)try{i(eventOn(n.GENERATION_ENDED,sn))}catch{}if(n.CHAT_CHANGED)try{i(eventOn(n.CHAT_CHANGED,function(){sn(),_r()&&Ci()}))}catch{}let e=typeof window<"u"?window:t,s=function(){He()};try{e.addEventListener("pagehide",s,{once:!0})}catch{}try{e.addEventListener("unload",s,{once:!0})}catch{}return In=function(){try{e.removeEventListener("pagehide",s)}catch{}try{e.removeEventListener("unload",s)}catch{}},He}var Nr,Br,bi,po,vi,$n,De,ki,In,Ei=Wt(()=>{Nr="dice_lite_config",Br="dice_lite_pool",bi="dmk-dice-pool",po={enabled:!0,faces:100,count:16},vi=!1,$n=[],De=null,ki=[],In=null});function Fr(t){if(!(!t||!t.head))try{let n=t.getElementById(Rr);if(n){n.textContent!==Si&&(n.textContent=Si);return}let i=t.createElement("style");i.id=Rr,i.textContent=Si,t.head.appendChild(i)}catch{}}function xo(t){try{return t.localStorage.getItem(go)==="dark"?"dark":"light"}catch{return"light"}}function bo(){let t=Nt()||{},n=t.世界&&t.世界.位置||{},i=String(n.小地点||"").trim();return i?"就在「"+i+"」扎营休整。":"就地扎营休整。"}function Li(t){let n=bo();return typeof t=="function"?(t(n,"已填入扎营行动，可按需补充后发送"),n):(Ie(n,{提示:"已填入扎营行动，可按需补充后发送"}),n)}function vo(t){try{let n=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(n&&typeof n.getRandomValues=="function"){let i=new Uint32Array(1);return n.getRandomValues(i),i[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function Pr(t){return t===100?"00":String(t).padStart(2,"0")}function ko(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function Zt(t,n,i){let e=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",n):t.createElement(n);return i&&Object.keys(i).forEach(function(s){e.setAttribute(s,String(i[s]))}),e}function Or(t){let n=Zt(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return n.appendChild(Zt(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),n.appendChild(Zt(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),n.appendChild(Zt(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),n}function yo(t){let n=Zt(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),i=Zt(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(e){i.appendChild(Zt(t,"line",{x1:e[0],y1:e[1],x2:e[2],y2:e[3]}))}),n.appendChild(i),n}function ue(t){if(typeof Pn=="function"){let n=Pn;Pn=null;try{n()}catch{}}try{let n=t&&t.getElementById?t.getElementById(W):null;n&&n.parentNode&&n.parentNode.removeChild(n)}catch{}}function Ai(t,n,i){let e=i||{},s=t||_n(),l=n||an();Fr(s),ue(s);let r=s.createElement("div");r.id=W,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",e.主题||xo(l));let p=s.createElement("div");p.className="qa-slip";let f=s.createElement("div");f.className="qa-sheen",p.appendChild(f);let o=s.createElement("div");o.className="qa-hd";let v=s.createElement("div");v.style.cssText="display:flex;align-items:center;gap:8px";let L=s.createElement("span");L.className="qa-badge",L.textContent="D100";let $=s.createElement("span");$.className="qa-tag",$.textContent="掷出中…",v.appendChild(L),v.appendChild($);let G=s.createElement("button");G.type="button",G.className="qa-close",G.setAttribute("aria-label","关闭"),G.textContent="×",o.appendChild(v),o.appendChild(G),p.appendChild(o);let I=s.createElement("div");I.className="qa-stage",I.title="点击可跳过动画直接定格",I.appendChild(yo(s));let _=s.createElement("div");_.className="qa-die-wrap";let K=Or(s),R=s.createElement("span");R.className="qa-die-num",R.textContent="0",_.appendChild(K),_.appendChild(R);let P=s.createElement("div");P.className="qa-die-wrap";let O=Or(s),h=s.createElement("span");h.className="qa-die-num",h.textContent="0",P.appendChild(O),P.appendChild(h),I.appendChild(_),I.appendChild(P),p.appendChild(I);let m=s.createElement("div");m.className="qa-ft";let E=s.createElement("span");E.className="qa-hint",E.textContent="点骰面可跳过";let b=s.createElement("div");b.className="qa-acts";let j=s.createElement("button");j.type="button",j.className="qa-btn",j.textContent="填入";let D=s.createElement("button");D.type="button",D.className="qa-btn is-pri",D.textContent="再掷",b.appendChild(j),b.appendChild(D),m.appendChild(E),m.appendChild(b),p.appendChild(m),r.appendChild(p),s.body.appendChild(r);let x=0,u=0,S=[],g=null,M=!1,y=100,A="00",q=(()=>{try{return!!(l.matchMedia&&l.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),Y=typeof l.setTimeout=="function"?l.setTimeout.bind(l):setTimeout,tt=typeof l.clearTimeout=="function"?l.clearTimeout.bind(l):clearTimeout;function mt(){if(typeof l.cancelAnimationFrame=="function"){if(x)try{l.cancelAnimationFrame(x)}catch{}if(u)try{l.cancelAnimationFrame(u)}catch{}}if(x=0,u=0,S.forEach(function(X){try{tt(X)}catch{}}),S=[],g){try{typeof K.removeEventListener=="function"&&K.removeEventListener("animationend",g)}catch{}g=null}}function et(X){mt(),M=!1;let J=Pr(X);A=J,_.classList.remove("spin-l"),P.classList.remove("spin-r"),R.textContent=J[0],h.textContent=J[1];let B=ko(X);p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),B.cls&&p.classList.add(B.cls);let U=B.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof l.requestAnimationFrame=="function"?l.requestAnimationFrame(function(){p.classList.add(U)}):p.classList.add(U),$.textContent=B.text,$.style.color=B.color,E.textContent="结果："+J+(X===100?"（视作 100）":"")}function nt(){mt(),y=vo(l);let X=Pr(y);if(p.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),_.classList.remove("spin-l"),P.classList.remove("spin-r"),q||typeof l.requestAnimationFrame!="function"){et(y);return}M=!0,$.textContent="掷出中…",$.style.color="var(--qa-cyan)",E.textContent="点骰面可跳过",x=l.requestAnimationFrame(function(){x=0,u=l.requestAnimationFrame(function(){if(u=0,!!M){_.classList.add("spin-l"),P.classList.add("spin-r"),[55,125,205,295].forEach(function(J){S.push(Y(function(){M&&(R.textContent=String(Math.floor(Math.random()*10)),h.textContent=String(Math.floor(Math.random()*10)))},J))}),S.push(Y(function(){M&&(R.textContent=X[0],h.textContent=X[1])},390)),g=function(){M&&et(y)};try{typeof K.addEventListener=="function"&&K.addEventListener("animationend",g)}catch{}S.push(Y(function(){M&&et(y)},690))}})})}function it(){ue(s)}let ct=function(X){X.key==="Escape"&&(X.stopPropagation(),it())};try{s.addEventListener("keydown",ct)}catch{}return r.addEventListener("click",function(X){X.target===r&&it()}),G.addEventListener("click",it),I.addEventListener("click",function(){M&&et(y)}),D.addEventListener("click",nt),j.addEventListener("click",function(){M&&et(y);let X="（自掷 D100 = "+A+"）";typeof e.填入=="function"?e.填入(X,"已填入自掷结果："+A):Ie(X,{提示:"已填入自掷结果："+A}),it()}),Pn=function(){mt();try{s.removeEventListener("keydown",ct)}catch{}r.parentNode&&r.parentNode.removeChild(r)},nt(),{关:it,重掷:nt}}function On({doc:t,元素:n,清空:i,读池:e,掷一轮:s,订阅骰池:l,骰子已开:r}){Fr(t);let p=n("div","dmk-pool-box"),f=n("div","dmk-pool-hd"),o=n("small"),v=n("button","dmk-pool-reroll","重摇本轮骰池");v.type="button",f.appendChild(o),f.appendChild(v),p.appendChild(f);let L=n("div");p.appendChild(L);function $(){i(L);let I=typeof r=="function"?!!r():!0;if(v.disabled=!I,!I){o.textContent="暗骰池已关闭",L.appendChild(n("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let _=typeof e=="function"?e():null,K=_&&Array.isArray(_.rolls)?_.rolls:[];if(!K.length){o.textContent="本轮尚未生成",L.appendChild(n("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}o.textContent="本轮 D"+(_.faces||100)+" × "+K.length+"（只读）";let R=n("div","dmk-pool-grid");K.forEach(function(P,O){let h=n("div","dmk-pool-cell");h.appendChild(n("span",null,"骰"+(O+1))),h.appendChild(n("b",null,String(P))),R.appendChild(h)}),L.appendChild(R)}v.addEventListener("click",function(){let I=typeof s=="function"?s():null;$(),bt(I?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),$();let G=typeof l=="function"?l($):function(){};return{node:p,刷新:$,销毁:function(){try{G()}catch{}}}}function Fn(t,n){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return Li()},投掷:function(){return Ai(n,t)}}}catch{}}function Gr(t,n){ue(n);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var W,Rr,go,Si,Pn,qi=Wt(()=>{on();W="dmk-d100-pop",Rr="dmk-quick-actions-css",go="dmk:theme",Si=`
#${W}{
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
#${W}[data-theme="dark"]{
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
#${W} *{box-sizing:border-box}
#${W} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${W} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${W}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${W} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${W}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${W} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${W} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${W} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${W} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${W} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${W} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${W} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${W} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${W} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${W} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${W} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${W} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${W} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${W} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${W} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${W} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${W} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${W} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${W} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${W} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${W} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${W} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${W} .qa-slip.is-crit .qa-die-num{color:#543400}
#${W}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${W} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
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
#${W} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${W} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${W} .qa-die-wrap.spin-l .qa-die-num,
#${W} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${W} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${W} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${W} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${W} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${W} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${W} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${W} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${W} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${W} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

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
  #${W} .qa-slip,#${W} .qa-sheen,#${W} .qa-rays,
  #${W} .qa-die-svg,#${W} .qa-die-num{animation:none !important;transition:none !important}
}
`;Pn=null});function zi(t,n=0){return/^https?:\/\//.test(t)?t:(Vr[n]||Vr[0])+t}function Vn(t){let n=Gn[String(t||"").trim()];return!n||!wo.has(n)?null:Pe+"file/manfan/"+n+".webp"}function dn(t){let n=Xr[String(t||"").trim()];return n?Pe+"file/manfan/"+n+"-s.webp":null}function cn(t){let n=Xr[String(t||"").trim()];return n?Pe+"file/manfan/"+n+".webp":null}var Pe,Vr,Mi,ie,Gn,wo,Xr,Oe=Wt(()=>{Pe="https://cloudflare-imgbed-6au.pages.dev/",Vr=[Pe],Mi={世界:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/world.webp",迷宫:"https://testingcf.jsdelivr.net/gh/azoth8010/st-frontend@main/cards/manfan/assets/map/maze.webp"};ie={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},Gn={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},wo=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);Xr={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function Bt(t){if(t)return t;try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function $i(t,n,i=""){try{let e=Bt(t),s=e&&e.localStorage?e.localStorage.getItem(n):null;return s??i}catch{return i}}function ta(t,n,i){try{let e=Bt(t);return!e||!e.localStorage?!1:(i===""||i===null||i===void 0?e.localStorage.removeItem(n):e.localStorage.setItem(n,String(i)),!0)}catch{return!1}}function Ni(t){return $i(t,Co,"0")==="1"}function Fe(t){return $i(t,Zr,"1")!=="0"}function Ao(t,n){return ta(t,Zr,n?"1":"0")}function ji(t){return $i(t,Qr,"0")==="1"}function qo(t,n){return ta(t,Qr,n?"1":"0")}function mn(t){let n=Bt(t);return n&&typeof n.fetch=="function"?n.fetch.bind(n):typeof fetch=="function"?fetch:null}function Yr(t,n){let i=String(t||"");if(!i.startsWith("/"))return i;try{let e=typeof location<"u"?String(location.protocol||""):"",s=Bt(n),l=s&&s.location?String(s.location.origin||""):"";if(/^(about|blob):$/i.test(e)&&/^https?:\/\//i.test(l))return l+i}catch{}return i}function Bi(t){let n=String(t||"").trim();if(!n)return"";let i=n.split("#")[0].split("?")[0],e=i.match(/\/([^/]+)$/);return e?e[1]:i}function Mo(t,n=[],i){let e=String(t||"").trim(),s=[],l=p=>{let f=String(p||"").trim();f&&!s.includes(f)&&s.push(f)};if(!e)return s;let r=Bi(e);return Ni(i)&&r&&l(Yr(Ur+r,i)),l(zi(e)),r&&Kr.forEach(p=>l(p+pn+"@main/"+_i+r)),Array.isArray(n)&&n.forEach(p=>{if(!p)return;let f=Bi(p);Ni(i)&&f&&l(Yr(Ur+f,i)),l(zi(p)),f&&Kr.forEach(o=>l(o+pn+"@main/"+_i+f))}),s}function ea(t){let n=Bt(t),i=n&&n.indexedDB?n.indexedDB:typeof indexedDB<"u"?indexedDB:null;return i&&typeof i.open=="function"?i:null}function Ge(t){if(Ee)return Ee;let n=ea(t);return n?(Ee=new Promise(i=>{try{let e=n.open(Eo,So);e.onupgradeneeded=()=>{let s=e.result;s.objectStoreNames.contains("bundles")||s.createObjectStore("bundles",{keyPath:"key"}),s.objectStoreNames.contains("images")||s.createObjectStore("images",{keyPath:"key"})},e.onsuccess=()=>i(e.result),e.onerror=()=>{Ee=null,i(null)},e.onblocked=()=>{Ee=null,i(null)}}catch{Ee=null,i(null)}}),Ee):Promise.resolve(null)}async function Wr(t,n){if(!t||!Fe(n))return null;if(Qt.has(t))return Qt.get(t);let i=await Ge(n);return i?new Promise(e=>{try{let l=i.transaction("images","readonly").objectStore("images").get(t);l.onsuccess=()=>{let r=l.result;if(!r||!r.blob)return e(null);let p=Bt(n),f=p&&p.URL||URL;if(!f||typeof f.createObjectURL!="function")return e(null);let o=f.createObjectURL(r.blob);Qt.set(t,o),e(o)},l.onerror=()=>e(null)}catch{e(null)}}):null}function zo(t){let n=t instanceof Uint8Array?t:new Uint8Array(t),i=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),e=(P,O)=>P>>>O|P<<32-O,s=n.length,l=s*8,r=Math.ceil((s+9)/64)*64,p=new Uint8Array(r);p.set(n),p[s]=128;let f=new DataView(p.buffer);f.setUint32(r-8,Math.floor(l/4294967296),!1),f.setUint32(r-4,l>>>0,!1);let o=1779033703,v=3144134277,L=1013904242,$=2773480762,G=1359893119,I=2600822924,_=528734635,K=1541459225,R=new Uint32Array(64);for(let P=0;P<r;P+=64){for(let u=0;u<16;u++)R[u]=f.getUint32(P+u*4,!1);for(let u=16;u<64;u++){let S=e(R[u-15],7)^e(R[u-15],18)^R[u-15]>>>3,g=e(R[u-2],17)^e(R[u-2],19)^R[u-2]>>>10;R[u]=R[u-16]+S+R[u-7]+g>>>0}let O=o,h=v,m=L,E=$,b=G,j=I,D=_,x=K;for(let u=0;u<64;u++){let S=e(b,6)^e(b,11)^e(b,25),g=b&j^~b&D,M=x+S+g+i[u]+R[u]>>>0,y=e(O,2)^e(O,13)^e(O,22),A=O&h^O&m^h&m,q=y+A>>>0;x=D,D=j,j=b,b=E+M>>>0,E=m,m=h,h=O,O=M+q>>>0}o=o+O>>>0,v=v+h>>>0,L=L+m>>>0,$=$+E>>>0,G=G+b>>>0,I=I+j>>>0,_=_+D>>>0,K=K+x>>>0}return[o,v,L,$,G,I,_,K].map(P=>P.toString(16).padStart(8,"0")).join("")}async function Ii(t,n){try{let i=Bt(n),e=i&&i.crypto&&i.crypto.subtle||typeof crypto<"u"&&crypto.subtle;if(e&&typeof e.digest=="function"){let s=await e.digest("SHA-256",t);return Array.from(new Uint8Array(s)).map(l=>l.toString(16).padStart(2,"0")).join("")}}catch{}try{return zo(t)}catch{return null}}async function To(t){let n=new Map,i=await Ge(t);return i?new Promise(e=>{try{let l=i.transaction("images","readonly").objectStore("images").getAll();l.onsuccess=()=>{(Array.isArray(l.result)?l.result:[]).forEach(p=>{p&&p.key&&n.set(p.key,{sha256:String(p.sha256||"").toLowerCase(),size:Number(p.size)||0})}),e(n)},l.onerror=()=>e(n)}catch{e(n)}}):n}async function jo(t,n){if(!t)return!1;let i=await Ge(n);return i?new Promise(e=>{try{let s=i.transaction("images","readwrite");s.objectStore("images").delete(t),s.oncomplete=()=>e(!0),s.onerror=()=>e(!1)}catch{e(!1)}}):!1}async function na(t,n){let i=await Ge(n);if(!i||!t||!t.key||!t.blob)return!1;let e=Bt(n);if(Qt.has(t.key)){let s=Qt.get(t.key);Qt.delete(t.key);try{(e&&e.URL||URL).revokeObjectURL(s)}catch{}}return new Promise(s=>{try{let l=i.transaction("images","readwrite"),r=l.objectStore("images");r.put(t);let p=()=>{let f=r.getAll();f.onsuccess=()=>{let o=Array.isArray(f.result)?f.result:[];o.length>Ti&&(o.sort((v,L)=>(v.at||0)-(L.at||0)),o.slice(0,o.length-Ti).forEach(v=>{v&&v.key&&r.delete(v.key)}))}};if(typeof r.count=="function"){let f=r.count();f.onsuccess=()=>{(Number(f.result)||0)>Ti&&p()}}else p();l.oncomplete=()=>s(!0),l.onerror=()=>s(!1)}catch{s(!1)}})}async function _o(t,n,i){if(!t||!n||!/^https?:\/\//i.test(n)||!Fe(i))return;let e=Bt(i),s=mn(e);if(s)try{let l=await s(n,{mode:"cors",credentials:"omit"});if(!l||!l.ok)return;let r=await l.blob();if(!r||r.size<16||r.size>4*1024*1024)return;let p="";if(typeof r.arrayBuffer=="function"){let f=await Ii(await r.arrayBuffer(),e);f&&(p=f)}await na({key:t,blob:r,sha256:p,url:n,size:r.size,at:Date.now()},e)}catch{}}function ia(t,n,i){let e=t.raw?`${t.prefix}${pn}/main/${n}`:`${t.prefix}${pn}@main/${n}`;return i?`${e}?t=${Date.now()}`:e}async function No(t){let n=Bt(t),i=mn(n);if(!i)return null;let s=(await Promise.all(Xn.map(async(p,f)=>{let o=typeof AbortController=="function"?new AbortController:null,v=o?setTimeout(()=>o.abort(),4500):0;try{let L=await i(ia(p,Lo,!0),{cache:"no-store",credentials:"omit",signal:o?o.signal:void 0});if(clearTimeout(v),!L||!L.ok)return null;let $=await L.json();if($&&$.schema===1&&$.repo===pn&&Array.isArray($.files)&&$.files.length>0)return{idx:f,version:String($.version||""),builtAt:Number($.builtAt)||0,count:$.files.length,files:$.files,host:p}}catch{clearTimeout(v)}return null}))).filter(Boolean);if(!s.length)return null;s.sort((p,f)=>f.builtAt-p.builtAt||p.idx-f.idx);let l=s[0],r=s.filter(p=>p.builtAt===l.builtAt&&p.version===l.version&&p.count===l.count).map(p=>p.host);return{version:l.version,builtAt:l.builtAt,files:l.files,preferredHost:l.host,preferredHosts:r}}async function Bo(t,n={}){let{onProgress:i=null,signal:e=null}=n,s=Bt(t),l=mn(s);if(!l)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"当前环境无 fetch"};let r=await No(s);if(!r)return{ok:!1,total:0,skipped:0,downloaded:0,failed:0,aborted:!1,error:"素材清单暂不可达"};let p=r.files.length,f=Array.isArray(r.preferredHosts)&&r.preferredHosts.length?r.preferredHosts:[r.preferredHost],o=new Set(f.map(E=>E.prefix)),v=f.concat(Xn.filter(E=>!o.has(E.prefix))),L=await To(s),$=[],G=0,I=0,_=0;for(let E of r.files){if(!E||!E.file||!/^[0-9a-f]{64}$/i.test(String(E.sha256||""))||!(Number(E.bytes)>0)){_+=1;continue}let b=String(E.sha256).toLowerCase(),j=L.get(E.file);j&&j.sha256&&j.sha256===b?G+=1:$.push({file:E.file,bytes:Number(E.bytes),sha256:b})}let K=G+_,R=()=>{typeof i=="function"&&i({done:K,total:p,skipped:G,downloaded:I,failed:_})};R();let P=0,O=4,h=async()=>{for(;P<$.length;){if(e&&e.aborted)return;let E=$[P++],b=!1;for(let j of v){if(e&&e.aborted)return;let D=ia(j,_i+E.file,!1),x=typeof AbortController=="function"?new AbortController:null,u=()=>{x&&x.abort()};e&&typeof e.addEventListener=="function"&&e.addEventListener("abort",u,{once:!0});let S=x?setTimeout(()=>x.abort(),1e4):0;try{let g=await l(D,{mode:"cors",credentials:"omit",signal:x?x.signal:void 0});if(clearTimeout(S),!g||!g.ok)continue;let M=await g.arrayBuffer(),y=new Uint8Array(M);if(y.byteLength!==E.bytes)continue;let A=await Ii(y,s);if(A!==null&&A!==E.sha256)continue;let q=s&&s.Blob||Blob,Y=new q([y],{type:"image/webp"});if(await na({key:E.file,blob:Y,sha256:E.sha256,url:D,size:y.byteLength,at:Date.now()},s)){b=!0;break}}catch{clearTimeout(S)}finally{e&&typeof e.removeEventListener=="function"&&e.removeEventListener("abort",u)}}b?I+=1:_+=1,K+=1,R()}};if($.length>0&&!(e&&e.aborted)){let E=[];for(let b=0;b<Math.min(O,$.length);b++)E.push(h());await Promise.all(E)}let m=!!(e&&e.aborted);return{ok:!m&&_===0,total:p,skipped:G,downloaded:I,failed:_,aborted:m,version:r.version}}function re(t,n,i={}){let{额外备用:e=[],回调失败:s=null,回调成功:l=null,win:r=null}=i;if(!t)return;let p=Mo(n,e,r);if(!p.length){typeof s=="function"&&s();return}let f=Bi(n)||String(n),o=0,v=!1,L=!1,$=!1,G=String(Date.now())+":"+Math.random().toString(36).slice(2,7);t._dmkImgTok=G;let I=()=>{t._dmkImgTok!==G||$||($=!0,typeof s=="function"&&s())},_=()=>{if(!(t._dmkImgTok!==G||$)){if(o+=1,o<p.length){t.src=p[o];return}if(!L&&Fe(r)){L=!0,Wr(f,r).then(K=>{t._dmkImgTok!==G||$||(K?(v=!0,t.src=K):I())});return}I()}};if(t.onerror=()=>{if(!(t._dmkImgTok!==G||$)){if(v){if(v=!1,Qt.delete(f),jo(f,r),L){I();return}L=!0,o=0,t.src=p[0];return}_()}},t.onload=()=>{t._dmkImgTok===G&&($=!0,typeof l=="function"&&l(t.src),!v&&/^https?:\/\//i.test(String(t.src||""))&&Fe(r)&&_o(f,t.src,r))},Fe(r)&&!Ni(r)){let K=Qt.get(f);if(K){v=!0,t.src=K;return}if(ea(r)){Wr(f,r).then(R=>{t._dmkImgTok!==G||$||(R?(v=!0,t.src=R):(L=!0,t.src=p[0]))});return}}t.src=p[0]}async function $o(t,n){let i=Bt(n),e=mn(i);if(!e)return null;let l=(await Promise.all(Xn.map(async(f,o)=>{let v=f.raw?`${f.prefix}${t}/main/dist/manifest.json?t=${Date.now()}`:`${f.prefix}${t}@main/dist/manifest.json?t=${Date.now()}`,L=typeof AbortController=="function"?new AbortController:null,$=L?setTimeout(()=>L.abort(),4e3):0;try{let G=await e(v,{cache:"no-store",credentials:"omit",signal:L?L.signal:void 0});if(clearTimeout($),!G||!G.ok)return null;let I=await G.json(),_=I&&I.artifacts&&I.artifacts.manfan;if(I&&I.schema===1&&I.repo===t&&_&&/^[0-9a-f]{64}$/i.test(String(_.sha256||"")))return{idx:o,version:String(I.version||""),sha256:String(_.sha256).toLowerCase(),bytes:Number(_.bytes)||0,builtAt:Number(I.builtAt)||0,file:String(_.file||"dist/manfan.bundle.js"),hostObj:f,host:f.prefix}}catch{clearTimeout($)}return null}))).filter(Boolean);if(!l.length)return null;l.sort((f,o)=>o.builtAt-f.builtAt||f.idx-o.idx);let r=l[0],p=l.filter(f=>f.sha256===r.sha256&&f.builtAt===r.builtAt).map(f=>f.hostObj);return{version:r.version,sha256:r.sha256,bytes:r.bytes,builtAt:r.builtAt,file:r.file,host:r.host,freshHosts:p}}async function ra(t){let n=Bt(t),i=n&&n.__DMK_VERSIONS__||{},e=[];for(let s of Jr){let l=i[s.repo]||null,r=await $o(s.repo,n),p="unreachable";r&&(!l||!l.sha256?p="unknown-local":String(l.sha256).toLowerCase()===r.sha256?p="latest":p="update"),e.push({repo:s.repo,label:s.label,localVersion:l?String(l.version||"未知"):"未登记",localSha:l&&l.sha256?String(l.sha256).slice(0,7):"—",localSource:l?String(l.source||""):"",remoteVersion:r?r.version||"未知":"—",remoteSha:r?r.sha256.slice(0,7):"—",remoteFullSha:r?r.sha256:"",remoteBytes:r?r.bytes:0,remoteBuiltAt:r?r.builtAt:0,remoteFile:r?r.file:"dist/manfan.bundle.js",freshHosts:r?r.freshHosts:[],status:p})}return{ok:e.some(s=>s.status!=="unreachable"),items:e}}async function Io(t,n){let i=await Ge(n);return!i||!t||!t.key||!t.bytes?!1:new Promise(e=>{try{let s=i.transaction("bundles","readwrite");s.objectStore("bundles").put(t),s.oncomplete=()=>e(!0),s.onerror=()=>e(!1)}catch{e(!1)}})}async function Do(t,n){let i=Bt(t),e=mn(i);if(!e)return{ok:!1,updated:0,failed:0,results:[],error:"当前环境无 fetch"};let l=(Array.isArray(n)?n:(await ra(i)).items).filter(o=>o&&o.status==="update"&&o.remoteFullSha&&o.remoteBytes>0);if(!l.length)return{ok:!0,updated:0,failed:0,results:[]};let r=0,p=0,f=[];for(let o of l){let v=new Set,L=[],$=_=>{_&&!v.has(_.prefix)&&(v.add(_.prefix),L.push(_))};Array.isArray(o.freshHosts)&&o.freshHosts.forEach($),Xn.forEach($);let G=o.remoteFile||"dist/manfan.bundle.js",I=!1;for(let _ of L){let K=_.raw?`${_.prefix}${o.repo}/main/${G}?t=${Date.now()}`:`${_.prefix}${o.repo}@main/${G}?t=${Date.now()}`,R=typeof AbortController=="function"?new AbortController:null,P=R?setTimeout(()=>R.abort(),8e3):0;try{let O=await e(K,{cache:"no-store",credentials:"omit",signal:R?R.signal:void 0});if(clearTimeout(P),!O||!O.ok)continue;let h=new Uint8Array(await O.arrayBuffer());if(h.byteLength!==o.remoteBytes)continue;let m=await Ii(h,i);if(!m||m!==o.remoteFullSha.toLowerCase())continue;if(await Io({key:o.repo,version:o.remoteVersion,sha256:m,builtAt:o.remoteBuiltAt||0,bytes:h,at:Date.now()},i)){I=!0;break}}catch{clearTimeout(P)}}I?r+=1:p+=1,f.push({repo:o.repo,label:o.label,ok:I,version:o.remoteVersion,sha:o.remoteSha})}return{ok:p===0,updated:r,failed:p,results:f}}async function Ho(t){let n=Bt(t),i=0;Qt.forEach(s=>{try{(n&&n.URL||URL).revokeObjectURL(s),i+=1}catch{}}),Qt.clear();try{n&&n.localStorage&&["dmk:cdn:frontend","dmk:cdn:jinshouzhi","dmk:cdn:setup","dmk:cdn:mvu","dmk:cdn:zod"].forEach(s=>{n.localStorage.removeItem(s)})}catch{}let e=await Ge(n);return e?(await new Promise(s=>{try{let l=e.transaction(["bundles","images"],"readwrite");l.objectStore("bundles").clear(),l.objectStore("images").clear(),l.oncomplete=()=>s(),l.onerror=()=>s()}catch{s()}}),{ok:!0,idb:!0,revoked:i}):{ok:!0,idb:!1,revoked:i}}function Un({doc:t,元素:n,提示:i,win:e}){let s=Bt(e),l=n("div","dmk-ar-box");l.style.cssText="display:flex;flex-direction:column;gap:9px;padding:10px 0 12px;margin:2px 0;border-top:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));border-bottom:1px dashed var(--hairline-strong,var(--im-outline-var,rgba(128,128,128,.35)));font-size:12px;";let r=n("div","dmk-ar-hd");r.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";let p=n("b",null,"离线资源与更新");p.style.cssText="font-size:12.5px;letter-spacing:.04em;",r.appendChild(p);let f="min-height:28px;padding:4px 10px;border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));background:transparent;color:inherit;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;",o=n("div","dmk-ar-hd-btns");o.style.cssText="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;";let v=n("button","dmk-ar-btn dmk-ar-upgrade","升级到最新版");v.type="button",v.style.cssText=f+"display:none;border-color:var(--ok,var(--im-ok,#2b6b3e));color:var(--ok,var(--im-ok,#2b6b3e));";let L=n("button","dmk-ar-btn","检查更新");L.type="button",L.style.cssText=f,o.appendChild(v),o.appendChild(L),r.appendChild(o),l.appendChild(r);let $=n("div","dmk-ar-vers");$.style.cssText="display:flex;flex-direction:column;gap:2px;font-size:11px;opacity:.82;line-height:1.5;";let G=s&&s.__DMK_VERSIONS__||{},I=null,_=x=>{for(;$.firstChild;)$.removeChild($.firstChild);if(x&&x.length){let u=ji(s);x.forEach(S=>{let g=S.status==="latest"?"已最新":S.status==="update"?u?`有新版 ${S.remoteVersion} (${S.remoteSha})，刷新生效`:`有新版 ${S.remoteVersion} (${S.remoteSha})，点「升级到最新版」写入`:S.status==="unknown-local"?`远端 ${S.remoteVersion} (${S.remoteSha})`:"远端不可达",M=n("div",null,`${S.label}：${S.localVersion} (${S.localSha}) · ${g}`);$.appendChild(M)});return}Jr.forEach(u=>{let S=G[u.repo],g=S?`${u.label}：${S.version||"未知"} (${String(S.sha256||"").slice(0,7)||"—"}${S.source?" · "+S.source:""})`:`${u.label}：未登记（旧版 loader 或未加载）`;$.appendChild(n("div",null,g))})};_(null),l.appendChild($),L.addEventListener("click",async()=>{L.disabled=!0,L.textContent="检查中…";try{let x=await ra(s);I=x.items,_(x.items);let u=x.items.some(S=>S.status==="update");v.style.display=u?"inline-flex":"none",typeof i=="function"&&i(u?ji(s)?"发现组件新版本，点「升级到最新版」或刷新页面即可切换":"发现组件新版本，点「升级到最新版」后刷新生效":x.ok?"已核对远端清单":"远端清单暂不可达")}finally{L.disabled=!1,L.textContent="检查更新"}}),v.addEventListener("click",async()=>{v.disabled=!0,L.disabled=!0,v.textContent="升级中…";try{let x=await Do(s,I);if(x.updated>0&&x.failed===0){if(v.style.display="none",Array.isArray(I)){let u=new Set(x.results.filter(S=>S.ok).map(S=>S.repo));I=I.map(S=>u.has(S.repo)?Object.assign({},S,{status:"latest"}):S),_(I)}typeof i=="function"&&i(`已下载并验签 ${x.updated} 个组件，刷新网页即生效`)}else x.updated>0?typeof i=="function"&&i(`已更新 ${x.updated} 个组件，另有 ${x.failed} 个失败，可重试`):typeof i=="function"&&i(x.error||"升级失败（远端不可达或验签未通过），请稍后重试")}finally{v.disabled=!1,L.disabled=!1,v.textContent="升级到最新版"}});let K=(x,u,S)=>{let g=!!x,M=n("div","dmk-ar-toggle");M.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;cursor:pointer;";let y=n("button","dmk-ar-switch");y.type="button",y.setAttribute("role","switch"),y.setAttribute("aria-label",u);let A=n("span","dmk-ar-knob"),q=()=>{y.setAttribute("aria-checked",g?"true":"false"),y.style.cssText="width:38px;height:20px;border-radius:10px;position:relative;flex:0 0 auto;padding:0;cursor:pointer;transition:background 120ms ease,border-color 120ms ease;"+(g?"background:var(--ok,var(--im-ok,#2b6b3e));border:1px solid var(--ok,var(--im-ok,#2b6b3e));":"background:var(--tint,var(--im-track-bg,rgba(128,128,128,.24)));border:1px solid var(--hairline-strong,var(--im-outline,rgba(128,128,128,.45)));"),A.style.cssText="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;transition:left 120ms ease,background 120ms ease;pointer-events:none;"+(g?"left:20px;background:#fff;":"left:2px;background:var(--ink-2,var(--im-ivory-2,#8a8f98));")};y.appendChild(A),q();let Y=()=>{g=!g,q(),S(g)};y.addEventListener("click",mt=>{mt&&typeof mt.stopPropagation=="function"&&mt.stopPropagation(),Y()});let tt=n("span",null,u);return tt.style.cssText="user-select:none;line-height:1.3;",tt.addEventListener("click",Y),M.appendChild(y),M.appendChild(tt),M},R=n("div","dmk-ar-row");R.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let P=K(ji(s),"自动更新脚本（关闭即锁定当前版本）",x=>{qo(s,x),I&&_(I),typeof i=="function"&&i(x?"已开启自动更新脚本：下次刷新将自动拉取最新版":"已锁定当前脚本版本：仅手动点「升级到最新版」才会更新")});R.appendChild(P),l.appendChild(R);let O=n("div","dmk-ar-row");O.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let h=K(Fe(s),"图片离线缓存（IndexedDB）",x=>{Ao(s,x),typeof i=="function"&&i(x?"已开启图片离线缓存":"已关闭图片离线缓存")}),m=n("button","dmk-ar-btn","清空离线缓存");m.type="button",m.style.cssText=f,m.addEventListener("click",async()=>{m.disabled=!0,await Ho(s),m.disabled=!1,typeof i=="function"&&i("已清空离线脚本、图片缓存与镜像测速记忆")}),O.appendChild(h),O.appendChild(m),l.appendChild(O);let E=n("div","dmk-ar-row");E.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";let b=n("span","dmk-ar-note","增量同步自 st-assets，不消耗主图床额度");b.style.cssText="font-size:11px;opacity:.78;line-height:1.4;flex:1 1 180px;min-width:0;";let j=n("button","dmk-ar-btn","一键离线缓存");j.type="button",j.style.cssText=f;let D=null;return j.addEventListener("click",async()=>{if(D){D.abort(),j.textContent="正在停止…";return}let x=typeof AbortController=="function"?new AbortController:null;D=x,j.textContent="停止缓存",b.textContent="正在读取素材清单…";try{let u=await Bo(s,{signal:x?x.signal:void 0,onProgress:({done:S,total:g,skipped:M,downloaded:y,failed:A})=>{b.textContent=`缓存中 ${S}/${g}（跳过 ${M}，下载 ${y}${A?`，失败 ${A}`:""}）…`}});if(u.error)b.textContent=u.error,typeof i=="function"&&i(u.error);else if(u.aborted)b.textContent=`已暂停（已下载 ${u.downloaded}，跳过 ${u.skipped}）`,typeof i=="function"&&i("已停止离线缓存，下次点会跳过已完成项");else{let S=u.failed?`缓存完成 ${u.downloaded+u.skipped}/${u.total}（失败 ${u.failed}，可重试续传）`:`已离线缓存 ${u.total}/${u.total}（下载 ${u.downloaded}，跳过 ${u.skipped}）`;b.textContent=S,typeof i=="function"&&i(S)}}finally{D=null,j.textContent="一键离线缓存"}}),E.appendChild(b),E.appendChild(j),l.appendChild(E),l}var Ur,Co,Zr,Qr,Eo,So,Ti,pn,_i,Lo,Kr,Xn,Jr,Qt,Ee,Kn=Wt(()=>{Oe();Ur="/user/files/manfan/",Co="dmk:localPack",Zr="dmk:imgCache",Qr="dmk:autoUpdate",Eo="dmk-asset-cache-v1",So=1,Ti=200,pn="azoth8010/st-assets",_i="cards/manfan/files/",Lo="cards/manfan/manifest.json",Kr=["https://testingcf.jsdelivr.net/gh/","https://gcore.jsdelivr.net/gh/"],Xn=[{prefix:"https://testingcf.jsdelivr.net/gh/",raw:!1},{prefix:"https://gcore.jsdelivr.net/gh/",raw:!1},{prefix:"https://cdn.jsdelivr.net/gh/",raw:!1},{prefix:"https://fastly.jsdelivr.net/gh/",raw:!1},{prefix:"https://raw.githubusercontent.com/",raw:!0}],Jr=[{repo:"azoth8010/st-frontend",label:"前端外壳"},{repo:"azoth8010/jinshouzhi",label:"金手指"},{repo:"azoth8010/st-setup",label:"建档向导"}],Qt=new Map,Ee=null});function Wn(t){let{root:n,元素:i,清空:e}=t,s=null;function l(){s&&s.parentNode&&s.parentNode.removeChild(s),s=null}function r(p,f){l();let o=f&&typeof f.url=="string"&&f.url?f.url:"",v=o||cn(p),L=o?"":dn(p);s=i("div","dmk-lightbox"),s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-label",p),s.addEventListener("click",function(O){O.target===s&&l()});let $=i("div","dmk-lb-card"),G=i("div","dmk-lb-hd"),I=i("div");I.appendChild(i("b",null,p));let _=[];f&&f.best&&_.push(f.best+"★"),f&&f.times&&_.push("做过 "+f.times+" 次"),f&&f.firstDate&&_.push(f.firstDate),_.length&&I.appendChild(i("small",null,_.join(" · ")));let K=i("button","dmk-lb-x");K.setAttribute("aria-label","关闭大图");let R=i("span");R.style.display="inline-flex",R.innerHTML=Ro,R.firstChild&&K.appendChild(R.firstChild),K.addEventListener("click",l),G.appendChild(I),G.appendChild(K);let P=i("div","dmk-lb-img");if(v||L){let O=i("img");O.alt=p,O.decoding="async",re(O,v||L,{额外备用:L?[L]:[],回调失败:function(){e(P),P.appendChild(i("div","dmk-lb-err","原图加载失败"))}}),P.appendChild(O)}else P.appendChild(i("div","dmk-lb-err","暂无对应菜图"));$.appendChild(G),$.appendChild(P),s.appendChild($),n.appendChild(s)}return{开灯箱:r,关灯箱:l,已开:function(){return!!s}}}function Zn(t){let{win:n,容器:i,状态:e,请求渲染:s,切页:l,元素:r,清空:p,开灯箱:f}=t;function o(h,m,E){let b=r("div","dmk-rh"),j=r("h3",E?"is-"+E:"",h);return b.appendChild(j),m!=null&&m!==""&&b.appendChild(r("small",null,m)),b}function v(h,m,E){let b=r("div","dmk-row");return h!=null&&b.appendChild(r("span","k",h)),b.appendChild(r("span",E||"v",m===""||m===null||m===void 0?"—":m)),b}function L(h,m,E){let b=r("div","dmk-mtabs");return h.forEach(function(j){let D=r("button","dmk-mtab",j);D.setAttribute("aria-selected",String(m===j)),D.addEventListener("click",function(){E(j)}),b.appendChild(D)}),b}function $(h){let m=["体魄","敏捷","学识","洞察","意志","魅力"],E=m.map(function(g){let M=Number(h&&h[g]);return isFinite(M)?M:0}),b=120,j=78;function D(g,M){let y=(-90+g*60)*Math.PI/180,A=j*Math.max(0,Math.min(100,M))/100;return[b+Math.cos(y)*A,b+Math.sin(y)*A]}let x='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(g){let M=m.map(function(y,A){let q=D(A,g);return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" ");x+='<polygon points="'+M+'" fill="none" stroke="var('+(g===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),m.forEach(function(g,M){let y=D(M,100);x+='<line x1="'+b+'" y1="'+b+'" x2="'+y[0].toFixed(1)+'" y2="'+y[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let u=E.map(function(g,M){let y=D(M,g);return y[0].toFixed(1)+","+y[1].toFixed(1)}).join(" ");x+='<polygon points="'+u+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',E.forEach(function(g,M){let y=D(M,g);x+='<rect x="'+(y[0]-3.5).toFixed(1)+'" y="'+(y[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+y[0].toFixed(1)+" "+y[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),m.forEach(function(g,M){let y=(-90+M*60)*Math.PI/180,A=b+Math.cos(y)*(j+20),q=b+Math.sin(y)*(j+20),Y=Math.abs(Math.cos(y))<.2?"middle":Math.cos(y)>0?"start":"end";x+='<text x="'+A.toFixed(1)+'" y="'+(q+4).toFixed(1)+'" text-anchor="'+Y+'" font-size="13" font-weight="700" fill="var(--ink)">'+g+"</text>"}),x+="</svg>";let S=r("div","dmk-radar");return S.innerHTML=x,S}function G(h,m,E,b,j){let D=r("div","dmk-vt "+(b||"")),x=r("span","lb",h);j&&x.appendChild(r("em","w","低"));let u=r("span","tr"),S=r("i");S.style.width=(E>0?Math.max(0,Math.min(100,m/E*100)):0)+"%",u.appendChild(S);let g=r("span","n",Math.max(0,Math.round(m))+"/"+Math.max(0,Math.round(E)));return D.appendChild(x),D.appendChild(u),D.appendChild(g),D}function I(h){let m=Vn(h);if(!m)return r("div","dmk-avatar",String(h).slice(0,1));let E=r("div","dmk-avatar"),b=r("img");return b.alt=h,b.loading="lazy",b.decoding="async",re(b,m,{回调失败:function(){E.textContent=String(h).slice(0,1)},win:n}),E.appendChild(b),E}function _(h){let m=h.玩家,E=m.生命;i.appendChild(L(["状态","装备·技能","里程碑"],e.手机玩家页,function(B){e.手机玩家页=B,i.scrollTop=0,s()}));let b=r("div","dmk-pl"),j=r("div","dmk-zone dmk-pl-id"+(e.手机玩家页!=="状态"?" dmk-hide-m":""));j.appendChild(o("档案",zn(h.世界.时刻))),j.appendChild(v("种族",m.身份.种族+(m.身份.年龄?" · "+m.身份.年龄+" 岁":""))),j.appendChild(v("战斗",m.身份.战斗职业)),j.appendChild(v("生活",m.身份.生活职业)),m.身份.副业&&j.appendChild(v("副业",m.身份.副业)),j.appendChild(v("金钱",m.金钱+" G","val")),m.欲念&&j.appendChild(v("欲念",m.欲念)),j.appendChild(v("位置",Sr(h.世界)+(h.世界.天气?" · "+h.世界.天气:"")));let D=r("div","dmk-vt-list"),x=E.最大HP>0&&E.当前HP/E.最大HP<.3;D.appendChild(G("HP",E.当前HP,E.最大HP,x?"low":"hp",x)),E.最大MP>0&&D.appendChild(G("MP",E.当前MP,E.最大MP,"mp",!1)),D.appendChild(G("饱食",h.饱食度,100,h.饱食度<30?"low":"ok",h.饱食度<30)),D.appendChild(G("士气",h.士气,100,h.士气<30?"low":"ok",h.士气<30)),j.appendChild(D);let u=r("div","dmk-zone dmk-pl-ail"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),S=m.状态.异常||{},g=Object.keys(S);m.状态.体虚&&g.unshift("体虚"),u.appendChild(o("状态异常",Object.keys(S).length+" / 8"+(m.状态.体虚?" · 含体虚":"")));let M=r("div","dmk-chips");g.length?g.forEach(function(B){let U=S[B]||{},ft=r("span","dmk-chip");ft.setAttribute("data-lv",B==="体虚"?"0":String(U.级||1)),ft.appendChild(r("b",null,B+(B!=="体虚"&&U.级>1?"·"+U.级+"级":""))),U.部位&&ft.appendChild(r("span","cp",U.部位)),U.剩余&&ft.appendChild(r("span","cr",U.剩余)),M.appendChild(ft)}):M.appendChild(r("span","dmk-empty","没有异常")),u.appendChild(M);let y=r("section","dmk-slip dmk-pl-stats"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),A=Object.keys(m.属性),q=0,Y="",tt=-1;A.forEach(function(B){let U=Number(m.属性[B])||0;q+=U,U>tt&&(tt=U,Y=B)}),y.appendChild(o("六维星盘","合计 "+q,"red")),y.appendChild($(m.属性));let mt=r("div","dmk-grid");if(A.forEach(function(B){let U=r("div","dmk-cell");U.appendChild(r("span","n",B)),U.appendChild(r("b","q",m.属性[B])),mt.appendChild(U)}),y.appendChild(mt),Y){let B=r("div","dmk-stat-meta");B.appendChild(r("span",null,"当前擅长")),B.appendChild(r("b",null,Y+" "+tt)),y.appendChild(B)}let et=r("div","dmk-pl-right"),nt=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));nt.appendChild(o("装备","","teal")),["武器","防具","饰品"].forEach(function(B){let U=m.装备[B],ft=U&&m.背包[U],Ct=r("div","dmk-row");Ct.appendChild(r("span","k",B)),Ct.appendChild(r("span","v",U||"空")),ft&&ft.品质&&Ct.appendChild(r("span","dmk-tag",ft.品质)),nt.appendChild(Ct)});let it=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));it.appendChild(o("技能",m.技能.length+" 项")),m.技能.length?m.技能.forEach(function(B){let U=r("div","dmk-row");U.appendChild(r("span","v",B.name||"—")),B.source&&U.appendChild(r("span","k",B.source)),U.appendChild(r("span","val","+"+(B.value||0))),it.appendChild(U)}):it.appendChild(r("div","dmk-empty","还没有技能"));let ct=h.世界.里程碑||{},X=Di.filter(function(B){return ct[B[0]]===!0}).length,J=r("div","dmk-zone"+(e.手机玩家页!=="里程碑"?" dmk-hide-m":""));J.appendChild(o("里程碑",X+" / "+Di.length,"red")),Di.forEach(function(B){let U=ct[B[0]]===!0,ft=r("div","dmk-mile");U&&ft.setAttribute("data-done","1"),ft.appendChild(r("span","code",B[0])),ft.appendChild(r("span","tx",B[1])),U&&ft.appendChild(r("span","dmk-seal","达成")),J.appendChild(ft)}),et.appendChild(nt),et.appendChild(it),et.appendChild(J),b.appendChild(j),b.appendChild(u),b.appendChild(y),b.appendChild(et),i.appendChild(b)}function K(h){let m=h.玩家.背包,E=Object.keys(m),b=r("div","dmk-bag-grid"),j=E.filter(function(g){return m[g]&&m[g].type==="食材"}),D=E.filter(function(g){return!(m[g]&&m[g].type==="食材")}),x=r("section","dmk-zone");if(x.appendChild(o("行囊物品",D.length+" 件")),!D.length)x.appendChild(r("div","dmk-empty","没有其他物品"));else{let g=r("div","dmk-bag-list");D.forEach(function(M){let y=m[M]||{},A=r("div","dmk-item");y.type&&A.setAttribute("data-type",y.type);let q=r("span","nm",M);y.品质&&q.appendChild(r("span","dmk-tag",y.品质)),A.appendChild(q),y.type&&A.appendChild(r("span","tp",y.type)),A.appendChild(r("span","qt","×"+(y.qty||0))),g.appendChild(A)}),x.appendChild(g)}let u=r("section","dmk-slip");if(u.appendChild(o("食材存量",j.length+" 种","teal")),!j.length)u.appendChild(r("div","dmk-empty","背包里没有食材"));else{let g=r("div","dmk-bag-list");j.forEach(function(M){let y=m[M]||{},A=r("div","dmk-item");A.setAttribute("data-type","食材"),A.appendChild(r("span","nm",M)),A.appendChild(r("span","qt","×"+(y.qty||0))),g.appendChild(A)}),u.appendChild(g)}let S=r("div","dmk-bag-gold");if(S.appendChild(r("span","k","金钱")),S.appendChild(r("span","val",h.玩家.金钱+" G")),u.appendChild(S),j.length){let g=r("button","dmk-btn dmk-bag-act","去料理台 →");g.addEventListener("click",function(){l("料理")}),u.appendChild(g)}b.appendChild(x),b.appendChild(u),i.appendChild(b)}function R(h){let m=e.地图视图!=="世界";i.appendChild(L(["地图","编年","传闻·委托"],e.手机世界页,function(w){e.手机世界页=w,i.scrollTop=0,s()}));let E=r("div","dmk-wd-top"+(e.手机世界页!=="地图"?" dmk-hide-m":"")),b=r("div","dmk-map-shell"),j=r("div","dmk-rh");j.appendChild(r("h3","",m?"迷宫剖面":"世界地图"));let D=r("div","dmk-maptools"),x=r("span","dmk-zoom"),u=r("button","dmk-zoom-btn","−");u.title="缩小地图",u.setAttribute("aria-label","缩小地图");let S=r("span","dmk-zoom-lvl",e.地图缩放+"%"),g=r("button","dmk-zoom-btn","+");g.title="放大地图",g.setAttribute("aria-label","放大地图");let M=r("button","dmk-zoom-btn","1:1");M.title="重置地图缩放",M.setAttribute("aria-label","重置地图缩放"),x.appendChild(u),x.appendChild(S),x.appendChild(g),x.appendChild(M),D.appendChild(x);let y=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(w){let H=r("button","dmk-sub",w[1]);H.setAttribute("aria-selected",String(e.地图视图===w[0])),H.addEventListener("click",function(){e.地图视图=w[0],e.地图缩放=100,e.选中地点=null,s()}),y.appendChild(H)}),D.appendChild(y),j.appendChild(D),b.appendChild(j);let A=m?ie.迷宫:ie.世界,q=r("div","dmk-mapwrap"+(m?" is-maze":"")),Y=r("div","dmk-map-inner");Y.style.width=e.地图缩放+"%";let tt=r("img");tt.alt=m?"迷宫剖面":"世界地图",tt.loading="eager",tt.decoding="async",tt.draggable=!1;let mt=(A.备用||[]).concat(m?[Mi.迷宫]:[Mi.世界]);re(tt,A.路径,{额外备用:mt,回调失败:function(){tt.parentNode&&tt.parentNode.removeChild(tt),Y.appendChild(r("div","dmk-diag","底图加载失败。请检查网络，或在设置中尝试「一键离线缓存」。"))},win:n}),Y.appendChild(tt);function et(w){let H=Math.max(100,Math.min(400,Math.round(w))),yt=q.scrollWidth||1,k=q.scrollHeight||1,ot=q.clientWidth?(q.scrollLeft+q.clientWidth/2)/yt:.5,ut=q.clientHeight?(q.scrollTop+q.clientHeight/2)/k:.5;e.地图缩放=H,Y.style.width=H+"%",S.textContent=H+"%",u.disabled=H<=100,g.disabled=H>=400,M.disabled=H===100;let lt=function(){if(H===100){q.scrollLeft=0,q.scrollTop=0;return}q.scrollLeft=Math.max(0,ot*(q.scrollWidth||0)-q.clientWidth/2),q.scrollTop=Math.max(0,ut*(q.scrollHeight||0)-q.clientHeight/2)};typeof n.requestAnimationFrame=="function"?n.requestAnimationFrame(lt):setTimeout(lt,0)}u.disabled=e.地图缩放<=100,g.disabled=e.地图缩放>=400,M.disabled=e.地图缩放===100,u.addEventListener("click",function(w){w.stopPropagation(),et(e.地图缩放-25)}),g.addEventListener("click",function(w){w.stopPropagation(),et(e.地图缩放+25)}),M.addEventListener("click",function(w){w.stopPropagation(),et(100)}),q.addEventListener("wheel",function(w){w.ctrlKey||w.deltaY>0&&e.地图缩放<=100||(w.preventDefault(),w.stopPropagation(),et(e.地图缩放+(w.deltaY<0?25:-25)))},{passive:!1});let nt=0;q.addEventListener("touchstart",function(w){w.touches&&w.touches.length===2&&(nt=Math.hypot(w.touches[0].clientX-w.touches[1].clientX,w.touches[0].clientY-w.touches[1].clientY))},{passive:!1}),q.addEventListener("touchmove",function(w){if(w.touches&&w.touches.length===2&&nt>0){let H=Math.hypot(w.touches[0].clientX-w.touches[1].clientX,w.touches[0].clientY-w.touches[1].clientY),yt=(H-nt)/nt*100;Math.abs(yt)>4&&(w.preventDefault(),et(e.地图缩放+yt),nt=H)}},{passive:!1}),q.addEventListener("touchend",function(){nt=0});function it(){if(e.选中地点)return e.选中地点;if(m){let H=ie.迷宫.层带.filter(function(yt){return yt.深度===h.世界.深度})[0]||ie.迷宫.层带[0];return{名:H.名,说明:"对应深度："+String(H.深度),魔物:H.魔物||""}}let w=ie.世界.节点.filter(function(H){return H.id===h.世界.位置.大区域})[0]||ie.世界.节点[0];return{名:w.id,说明:w.注||"",魔物:""}}let ct=r("aside","dmk-slip dmk-detail");function X(w){p(ct),ct.appendChild(o(w.名,"当前："+(m?nn[h.世界.深度]||"地面":h.世界.位置.大区域||"未定"),"red")),ct.appendChild(r("p",null,w.说明||"")),w.魔物&&ct.appendChild(r("div","mob","关键魔物："+w.魔物));let H=r("button","dmk-btn","前往此处 →");H.setAttribute("aria-label","把前往"+w.名+"填进输入框"),Ce(H,function(){xi("前往:"+w.名,800)&&Ie(jr(w.名),{提示:"已把「前往"+w.名+"」填进输入框，检查后按发送"})}),ct.appendChild(H)}m?ie.迷宫.层带.forEach(function(w){let H=r("button","dmk-band"+(w.深度===h.世界.深度?" dmk-here":""));H.style.top=w.y0+"%",H.style.height=w.y1-w.y0+"%",H.setAttribute("aria-label",w.名),H.appendChild(r("span",null,w.名)),Ce(H,function(){e.选中地点={名:w.名,说明:"对应深度："+String(w.深度),魔物:w.魔物||""},X(e.选中地点)}),Y.appendChild(H)}):ie.世界.节点.forEach(function(w){let H=r("button","dmk-node"+(w.id===h.世界.位置.大区域?" dmk-here":""));H.style.left=w.x+"%",H.style.top=w.y+"%",H.title=w.id,H.setAttribute("aria-label",w.id),Ce(H,function(){e.选中地点={名:w.id,说明:w.注||"",魔物:""},X(e.选中地点)}),Y.appendChild(H)}),X(it()),q.appendChild(Y),b.appendChild(q),E.appendChild(b),E.appendChild(ct),i.appendChild(E);let J=r("div","dmk-wd-info"+(e.手机世界页==="地图"?" dmk-hide-m":"")),B=h.世界,U=r("section","dmk-zone"+(e.手机世界页!=="编年"?" dmk-hide-m":""));U.appendChild(o("世界编年","成长度 "+B.成长度+" / 5","teal")),U.appendChild(v("迷宫之主",B.迷宫之主)),U.appendChild(v("君主",B.君主)),U.appendChild(v("营地",B.营地));let ft=Object.keys(B.节点).filter(function(w){return B.节点[w]&&B.节点[w].状态!=="未触及"});ft.length?ft.forEach(function(w){let H=B.节点[w],yt=H.状态===!0?"已发生":H.状态===!1?"未发生":H.状态==="changed"?"走法不同":"未触及";U.appendChild(v(w,yt+(H.路径?" · "+H.路径:"")))}):U.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(B.账本||{}).forEach(function(w){let H=B.账本[w]||{};U.appendChild(v(w,(H.连锁||"")+(H.涉及节点&&H.涉及节点.length?" ["+H.涉及节点.join(" ")+"]":"")))});let jt=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Pt=(B.传闻||[]).filter(Boolean);jt.appendChild(o("传闻",Pt.length+" / 4")),Pt.length?Pt.forEach(function(w){jt.appendChild(r("div","dmk-quote",w))}):jt.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let Dt=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),$t=Object.keys(h.委托||{});Dt.appendChild(o("委托",$t.length+" 项","red")),$t.length?$t.forEach(function(w){let H=h.委托[w]||{},yt=r("div","dmk-quest"),k=r("div","t");k.appendChild(r("span",null,w)),H.状态&&k.appendChild(r("span",H.状态==="进行中"?"dmk-seal":"dmk-tag",H.状态));let ot=[H.委托人,H.目标,H.报酬,H.期限].filter(Boolean);yt.appendChild(k),ot.length&&yt.appendChild(r("div","s",ot.join(" · "))),Dt.appendChild(yt)}):Dt.appendChild(r("div","dmk-empty","没有在进行的委托。")),J.appendChild(U),J.appendChild(jt),J.appendChild(Dt),i.appendChild(J)}function P(h){let m=h.在场||{},E=Object.keys(m);if(E.length){let D=r("section","dmk-rel-sec");D.appendChild(o("此刻在场",E.length+" 人","red"));let x=r("div","dmk-rel-grid"+(E.length===1?" is-solo":""));E.forEach(function(u){let S=m[u]||{},g=(h.人物||{})[u],M=r("div","dmk-who is-here");M.appendChild(I(u));let y=r("div","info"),A=r("div","nm");if(A.appendChild(r("span",null,u)),g){let q=Number(g.好感||0);A.appendChild(r("span","aff"+(q<0?" neg":""),(q>=0?"+":"")+q+(g.同行?" · 同行":"")))}y.appendChild(A),S.此刻状态&&y.appendChild(r("div","rel",S.此刻状态)),S.心声&&y.appendChild(r("div","rel","「"+S.心声+"」")),M.appendChild(y),x.appendChild(M)}),D.appendChild(x),i.appendChild(D)}let b=Object.keys(h.人物||{}),j=r("section","dmk-rel-sec");if(j.appendChild(o("已结识",b.length+" 人","teal")),!b.length)j.appendChild(r("div","dmk-empty","还没认识谁"));else{let D=r("div","dmk-rel-grid"+(b.length===1?" is-solo":""));b.sort(function(x,u){let S=m[x]?1:0,g=m[u]?1:0;return S!==g?g-S:(h.人物[u].好感||0)-(h.人物[x].好感||0)}).forEach(function(x){let u=h.人物[x]||{},S=Number(u.好感||0),g=r("div","dmk-who");g.appendChild(I(x));let M=r("div","info"),y=r("div","nm"),A=r("span",null,x);m[x]&&A.appendChild(r("span","dmk-here-tag","在场")),y.appendChild(A),y.appendChild(r("span","aff"+(S<0?" neg":""),(S>=0?"+":"")+S+(u.同行?" · 同行":""))),M.appendChild(y),u.身份&&M.appendChild(r("div","rel",u.身份)),u.关系&&M.appendChild(r("div","rel",u.关系)),u.欲念&&M.appendChild(r("div","rel","欲念："+u.欲念)),g.appendChild(M),D.appendChild(g)}),j.appendChild(D)}i.appendChild(j)}function O(h){i.appendChild(L(["灶台","图鉴"],e.手机料理页,function(A){e.手机料理页=A,i.scrollTop=0,s()}));let m=Object.keys(h.玩家.背包).filter(function(A){let q=h.玩家.背包[A];return q&&q.type==="食材"&&Number(q.qty)>0}),E=r("div","dmk-ck-top"+(e.手机料理页!=="灶台"?" dmk-hide-m":"")),b=r("section","dmk-slip");if(b.appendChild(o("灶台","","red")),!m.length)b.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),E.appendChild(b);else{let A=function(J,B,U){let ft=r("div","dmk-field");ft.appendChild(r("label",null,J));let Ct=r("select");return Ct.setAttribute("aria-label",J),B.forEach(function(jt){let Pt=r("option",null,jt);Pt.value=jt,Ct.appendChild(Pt)}),Ct.value=B.includes(U)?U:B[0]||"",ft.appendChild(Ct),b.appendChild(ft),Ct},nt=function(){let J=Object.create(null);return q.value&&(J[q.value]=1),Y.value&&Y.value!=="无"&&(J[Y.value]=(J[Y.value]||0)+1),J},it=function(){e.灶台主材=q.value,e.灶台辅材=Y.value,e.灶台做法=tt.value;let J=zr({主材:q.value,辅材:Y.value==="无"?[]:[Y.value],做法:tt.value,消耗:nt()});return mt.textContent=J||"选好主材与做法后显示线索行。",et.disabled=!J,J},q=A("主材",m,e.灶台主材||m[0]),Y=A("辅材",["无"].concat(m),e.灶台辅材||"无"),tt=A("做法",fe,e.灶台做法||fe[0]),mt=r("div","dmk-cook-preview"),et=r("button","dmk-btn","填进输入框 →");et.setAttribute("aria-label","把这次做菜写进玩家输入框"),[q,Y,tt].forEach(function(J){J.addEventListener("change",it)}),it(),Ce(et,function(){let J=it();!J||!xi("做菜:"+J,800)||Ie(J,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"})}),b.appendChild(mt),b.appendChild(et),b.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),E.appendChild(b);let ct=Tr(m,fe),X=r("section","dmk-zone");X.appendChild(o("原作菜推荐","点选即填 · "+ct.length+" 道（也可自由搭配原创菜）")),ct.length?ct.forEach(function(J){let B=r("button","dmk-can"),U=r("div");U.appendChild(r("b",null,J.菜名)),U.appendChild(r("span",null,J.主材+" · "+J.做法)),B.appendChild(U),B.appendChild(r("em",null,"选用 →")),B.addEventListener("click",function(){e.灶台主材=J.主材,e.灶台做法=J.做法,s()}),X.appendChild(B)}):X.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),E.appendChild(X)}i.appendChild(E);let j=r("section","dmk-zone"+(e.手机料理页!=="图鉴"?" dmk-hide-m":""));j.style.marginTop="18px";let D=qr(),x=h.料理.图鉴.原作||{},u=D.filter(function(A){return!!x[A]}).length;j.appendChild(o("原作菜单图鉴",u+" / "+D.length,"teal"));let S=r("div","dmk-dish-grid");D.forEach(function(A,q){let Y=x[A],tt=r(Y?"button":"div","dmk-dish"+(Y?" done":""));if(Y){tt.type="button",tt.setAttribute("aria-label","查看"+A+"大图");let et=dn(A),nt=cn(A);if(et||nt){let it=r("span","dmk-dish-pic"),ct=r("img");ct.alt=A,ct.loading="lazy",ct.decoding="async",re(ct,et||nt,{额外备用:et&&nt&&et!==nt?[nt]:[],回调失败:function(){it.classList.add("is-err")},win:n}),it.appendChild(ct),tt.appendChild(it)}tt.addEventListener("click",function(){f(A,Y)})}let mt=r("span","dmk-dish-meta");mt.appendChild(r("span","no",String(q+1).padStart(2,"0"))),mt.appendChild(r("span","nm",A)),Y?mt.appendChild(r("span","st",(Y.best||1)+"★")):mt.appendChild(r("span","lk","未解锁")),tt.appendChild(mt),S.appendChild(tt)}),j.appendChild(S);let g=h.料理.图鉴.原创||{},M=Object.keys(g),y=r("div","dmk-zone");y.style.marginTop="20px",y.appendChild(o("原创菜",M.length+" 道")),M.length?M.forEach(function(A){let q=g[A]||{},Y=q.配方||{},tt=[];if(q.best&&tt.push(q.best+"★"),Y.主材){let mt=Array.isArray(Y.辅材)&&Y.辅材.length?"（辅："+Y.辅材.join("、")+"）":"";tt.push(Y.主材+(Y.做法?" · "+Y.做法:"")+mt)}tt.push("做过 "+(q.times||0)+" 次"),q.firstDate&&tt.push("首作 "+q.firstDate),y.appendChild(v(A,tt.join(" · ")))}):y.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),j.appendChild(y),i.appendChild(j)}return{渲染页:function(h,m){h==="玩家"?_(m):h==="背包"?K(m):h==="世界"?R(m):h==="关系"?P(m):O(m)},页玩家:_,页背包:K,页世界:R,页关系:P,页料理:O,标头:o,行:v}}var fn,Di,Ro,Yn,Qn=Wt(()=>{rn();on();Oe();Kn();fn=["玩家","背包","世界","关系","料理"],Di=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],Ro='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Yn=`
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
`});var aa,oa=Wt(()=>{aa=`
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
`});var Rt,Hi,Ri,sa,Jt,Jn,la,da,ca,pa,Pi=Wt(()=>{Oe();Rt="dmk-immersion",Hi="dmk-immersion-hide-orbs",Ri="dmk-immersion-fonts",sa={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Jt=Pe+"file/manfan/",Jn={岛:Jt+"bg-island.webp",B1:Jt+"bg-b1.webp",B2:Jt+"bg-b2.webp",B3:Jt+"bg-b3.webp",B4:Jt+"bg-b4.webp",B5:Jt+"bg-b5.webp",B6:Jt+"bg-b6.webp",黄金之乡:Jt+"bg-golden.webp",B7:Jt+"bg-b7.webp",B8:Jt+"bg-b8.webp"},la={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},da={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},ca=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,pa=`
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
`});function Ui(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function ha(t){try{if(t.getElementById(Ri))return;let n=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],i="@fontsource/crimson-pro@5.2.5/700.css",e=0,s=t.createElement("link");s.id=Ri,s.rel="stylesheet",s.href=n[0]+i,s.addEventListener("error",function(){e+=1,e<n.length?s.href=n[e]+i:s.parentNode&&s.parentNode.removeChild(s)}),(t.head||t.documentElement).appendChild(s)}catch{}}function Ki(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function Xe(t){let n=String(t||"").trim();return n&&(/^https?:\/\//i.test(n)||/^\/(?!\/)/.test(n)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(n))?n:""}function Po(t){let n=2166136261;for(let i=0;i<t.length;i++)n^=t.charCodeAt(i),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function Oi(t,n){try{return t&&t.querySelectorAll?t.querySelectorAll(n).length:0}catch{return 0}}function ii(t,n){let i=t&&t.getAttribute&&t.getAttribute("mesid")||"",e=t&&t.getAttribute&&t.getAttribute("is_user")||"",s=String(t&&t.textContent||""),l=Oi(t,"figure[data-id]"),r=Oi(t,".mz-qw, .custom-mz-qw"),p=Oi(t,".mz-d, .custom-mz-d"),f=i+"|"+e+"|"+(n||"")+"|"+l+","+r+","+p+"|"+s;return s.length+":"+Po(f)}function ga(t){try{return Xe(t.localStorage.getItem(Fi))}catch{return""}}function Yi(t,n){let i=Xe(n);try{i?t.localStorage.setItem(Fi,i):t.localStorage.removeItem(Fi)}catch{}return i}function xa(t){try{let n=t.localStorage.getItem(fa)||"";return Ve.includes(n)?n:"剧情"}catch{return"剧情"}}function ba(t,n){try{t.localStorage.setItem(fa,n)}catch{}}function va(t){try{let n=Number(t.localStorage.getItem(ua));return ni.includes(n)?n:Gi}catch{return Gi}}function ka(t,n){let i=ni.includes(Number(n))?Number(n):Gi;try{t.localStorage.setItem(ua,String(i))}catch{}return i}function ya(t){let n=t&&t.位置||{},i=[n.大区域,n.小区域,n.小地点].filter(Boolean);return i.length?i:["位置未定"]}function Wi(t){if(!t)return{key:"",url:"",tone:"dark"};let n=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:n,url:Jn[n]||"",tone:sa[n]||"dark"}}function ri(t,n){let i=(t?Object.keys(t).join(""):"")+""+(n?Object.keys(n).join(""):"");if(ti.length&&i===ma)return ti;let e=new Set;return Object.keys(Gn||{}).forEach(s=>{s&&e.add(s)}),t&&Object.keys(t).forEach(s=>{s&&e.add(s)}),n&&Object.keys(n).forEach(s=>{s&&e.add(s)}),ma=i,ti=Array.from(e).sort((s,l)=>l.length-s.length),ti}function Fo(t,n,i){let e="",s=1/0,l=0;for(let r=0;r<n.length;r++){let p=n[r],f=t.indexOf(p);f<0||f>i||(f<s||f===s&&p.length>l)&&(s=f,l=p.length,e=p)}return e}function Zi(t,n,i,e){let s=String(t||"").trim();if(!s)return null;let l=s.match(Oo);if(l&&Go(l[1],n,i))return{speaker:l[1],content:l[2],mixed:!1};let r=e||ri(n,i);if(!r.length)return null;let p=/[「『“"]/,f=/[」』”"]/,o=s.match(p);if(!o)return null;let v=o.index;if(v>0){let R=s.slice(0,v).replace(/\s+$/,"");if(/[：:]$/.test(R)&&f.test(s.slice(v+1)))for(let P=0;P<r.length;P++){let O=r[P];if(R.startsWith(O))return{speaker:O,content:s,mixed:!0}}return null}let L=s.slice(1),$=L.match(f);if(!$)return null;let G=L.slice($.index+1);if(!G.trim())return null;let I=G.search(p),_=(I>=0?G.slice(0,I):G).trim();if(!_)return null;let K=Fo(_,r,18);return K?{speaker:K,content:s,mixed:!0}:null}function un(t){let n=String(t||"").trim();return n?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(n)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(n)&&n.length<80||/^<div\s+class=["']mz-sb["']/i.test(n)||/^function\s+扫\s*\(\)/.test(n)):!1}function ae(t,n){return!t||!t.classList?!1:t.classList.contains(n)||t.classList.contains("custom-"+n)}function Ca(t,n){if(n==="STYLE"||n==="SCRIPT"||n==="PRE"||n==="IFRAME"||n==="TEXTAREA"||n==="NOSCRIPT")return!0;for(let i=0;i<Vi.length;i++)if(ae(t,Vi[i]))return!0;if(n==="CODE"){let i=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(i))return!0}return!!un(t.textContent)}function Go(t,n,i){let e=String(t||"").trim();return e?!!(Gn[e]||n&&n[e]||i&&i[e]):!1}function Qi(t,n,i,e){let s=t.createElement(n);return i&&(s.className=i),e!=null&&(s.textContent=String(e)),s}function At(t,n){let i=Qi(t,"span");return i.style.display="inline-flex",i.innerHTML=da[n]||"",i.firstChild||i}function qt(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Ea(t){if(t.getElementById(Hi))return;let n=t.createElement("style");n.id=Hi,n.textContent=ca,(t.head||t.documentElement||t.body).appendChild(n)}function Se(){let t=Ui();try{t.localStorage.setItem(Xi,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var Xi,ei,Fi,fa,ua,ni,Gi,Ve,Oo,Vi,wa,ma,ti,Sa=Wt(()=>{rn();Oe();Qn();Pi();Xi="dmk:mode",ei="dmk:theme",Fi="dmk:playerAvatar",fa="dmk:immersion:page",ua="dmk:immersion:pageSize",ni=[5,10,20,50],Gi=10,Ve=["剧情"].concat(fn);Oo=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,Vi=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],wa=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat(Vi.flatMap(t=>["."+t,".custom-"+t])).join(", "),ma="",ti=[]});var qa={};eo(qa,{default:()=>Vo,场景背景映射:()=>Jn,挂载沉浸:()=>Aa});function Aa(){let t=Ui(),n=t.document,i=t.__DMK_IMMERSION__;if(i){if(n.getElementById(Rt))return i;i.销毁()}Ea(n),ha(n);let e=(a,d,c)=>Qi(n,a,d,c),s=new Map,l=new WeakMap,r=e("div");r.id=Rt,r.setAttribute("data-more","0");let p=e("style");p.textContent=aa+`
`+Yn+`
`+pa,r.appendChild(p);let f=va(t),o={显示:!1,页:xa(t),主题:(function(){try{return t.localStorage.getItem(ei)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:f,显示楼数:f,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:ga(t),骰子:Re(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},v=!1,L=!1,$="",G=!1,I=!1,_=0,K=0,R=[],P=null,O=null,h=0,m=0,E=!1,b=null,j=0,D=0,x=0,u=0,S=0,g=!1,M=null,y=0,A=0,q=[],Y=new Set,tt=0,mt=0,et=null,nt=null,it=null,ct=e("div","im-backdrop"),X=e("img");X.alt="",X.loading="lazy",X.decoding="async",X.style.display="none",X.addEventListener("error",function(){X.style.display="none"});let J=e("div","im-backdrop-svg");J.appendChild(At(n,"全局星盘")),ct.appendChild(X),ct.appendChild(J),r.appendChild(ct);let B=e("nav","im-spine");B.setAttribute("aria-label","沉浸模式主导航");let U=e("div","im-crest");U.setAttribute("aria-label","迷宫饭"),U.appendChild(At(n,"徽章")),U.appendChild(e("span",null,"迷宫饭")),U.appendChild(e("small",null,"手账 · B-LOG")),B.appendChild(U);let ft=e("div","im-nav"),Ct={};Ve.forEach(function(a,d){let c=e("button","im-nav-btn",a);c.type="button",c.setAttribute("data-side",d%2===1?"l":"r"),c.addEventListener("click",function(){ce(a)}),Ct[a]=c,ft.appendChild(c)});let jt=e("button","im-nav-btn is-music");jt.type="button",jt.setAttribute("aria-label","音乐（尚未接入）"),jt.appendChild(At(n,"音乐")),jt.appendChild(e("span",null,"音乐")),jt.addEventListener("click",function(){bt("音频尚未接入，左栏入口已预留。")}),ft.appendChild(jt),B.appendChild(ft);let Pt=e("div","im-spine-foot"),Dt=e("button","im-util-btn is-var");Dt.type="button",Dt.setAttribute("aria-label","打开变量管理器"),Dt.appendChild(At(n,"变量")),Dt.appendChild(e("span",null,"改变量")),Dt.addEventListener("click",ar);let $t=e("button","im-theme-head");$t.type="button",$t.addEventListener("click",function(){H(o.主题==="light"?"dark":"light",!0)});let w=e("button","im-util-btn is-set");w.type="button",w.setAttribute("aria-label","沉浸模式设置"),w.appendChild(At(n,"齿轮")),w.appendChild(e("span",null,"设置")),w.addEventListener("click",or),Pt.appendChild(Dt),Pt.appendChild(w),B.appendChild(Pt),r.appendChild(B);function H(a,d){if(o.主题=a==="light"?"light":"dark",r.setAttribute("data-theme",o.主题),qt($t),$t.appendChild(At(n,o.主题==="light"?"夜":"日")),$t.title=o.主题==="light"?"切换到夜间主题":"切换到日间主题",$t.setAttribute("aria-label",$t.title),nt&&it&&(qt(nt),nt.appendChild(At(n,o.主题==="light"?"夜":"日")),it.textContent=o.主题==="light"?"切到夜间":"切到日间",nt.appendChild(it)),P&&typeof P.设定主题=="function")try{P.设定主题(o.主题)}catch{}if(d){try{t.localStorage.setItem(ei,o.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}H(o.主题,!1);let yt=e("main","im-stage"),k=e("header","im-head"),ot=e("div","im-loc-group"),ut=e("div","im-loc-stack"),lt=e("div","im-loc-eyebrow",""),Mt=e("div","im-loc-text","位置未定"),St=e("div","im-clock","时间未定");ut.appendChild(lt),ut.appendChild(Mt),ot.appendChild(ut),ot.appendChild(St);let Ht=e("div","im-head-right"),Gt=e("div","im-mode-sw");Gt.setAttribute("role","group"),Gt.setAttribute("aria-label","界面模式切换");let oe=e("button",null,"原生");oe.type="button",oe.setAttribute("aria-pressed","false"),oe.addEventListener("click",Se);let Le=e("button",null,"沉浸");Le.type="button",Le.setAttribute("aria-pressed","true"),Le.addEventListener("click",function(){ce("剧情")}),Gt.appendChild(oe),Gt.appendChild(Le);let xn=e("button","im-m-exit","退出");xn.type="button",xn.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),xn.addEventListener("click",Se);let ge=e("button","im-bg-view is-hide");ge.type="button",ge.title="查看当前场景背景图",ge.setAttribute("aria-label","查看当前场景背景图"),ge.appendChild(At(n,"放大")),ge.addEventListener("click",function(){let a=Nt().世界||{},d=Wi(a);if(!d.url){bt("当前层暂无场景全图。");return}let c=nn[a.深度]||(a.深度&&a.深度!=="无"?"第"+a.深度+"层":"地面"),C=a.位置&&(a.位置.小地点||a.位置.小区域)||"";le.开灯箱(c+(C?" · "+C:""),{url:d.url})}),Ht.appendChild(ge),Ht.appendChild($t),Ht.appendChild(Gt),Ht.appendChild(xn),k.appendChild(ot),k.appendChild(Ht),yt.appendChild(k);let Ae=e("div","im-m-vitals");yt.appendChild(Ae);let qe=e("div","im-stream-wrap"),F=e("div","im-stream");F.setAttribute("role","log"),F.setAttribute("aria-live","polite"),F.addEventListener("scroll",function(){if(I||!Je())return;if(P&&O&&O.parentNode===F){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Ut.classList.remove("is-on");return}let a=Math.max(0,(F.scrollHeight||0)-(F.scrollTop||0)-(F.clientHeight||0));o.上次剧情顶=F.scrollTop||0,o.上次剧情底距=a,o.已滚动离开底部=a>120,Ut.classList.toggle("is-on",o.已滚动离开底部)},{passive:!0});let Ut=e("button","im-jump-bottom","回到最新 ↓");Ut.type="button",Ut.addEventListener("click",function(){_e(!0)}),qe.appendChild(F),qe.appendChild(Ut),yt.appendChild(qe);let se=e("div","im-page-host dmk-pages-scope is-hide");yt.appendChild(se);let Me=e("div","im-composer"),er=e("div","im-comp-tools"),xe=e("button","im-regen-btn");xe.type="button",xe.title="重新生成上一条回复",xe.setAttribute("aria-label","重写上一条回复"),xe.appendChild(At(n,"重写")),xe.appendChild(e("span",null,"重写")),xe.addEventListener("click",Ra),er.appendChild(xe);let zt=e("textarea","im-input");zt.rows=1,zt.placeholder="输入你的行动…",zt.setAttribute("aria-label","输入你的行动");function Ye(){try{zt.style.height="auto";let a=zt.scrollHeight||0;a>0&&(zt.style.height=Math.min(84,Math.max(34,a))+"px")}catch{}}zt.addEventListener("input",Ye),zt.addEventListener("keydown",function(a){a.key==="Enter"&&!a.shiftKey&&!a.isComposing&&(a.preventDefault(),sr())});let ai=e("button","im-send","发送");ai.type="button",ai.addEventListener("click",sr);function nr(a,d){let c=String(zt.value||"").replace(/\s+$/,"");zt.value=c?c+`
`+a:a,Ye();try{zt.focus()}catch{}try{zt.setSelectionRange(zt.value.length,zt.value.length)}catch{}bt(d||"已填进输入框")}let ze=e("button","im-comp-ico");ze.type="button",ze.title="扎营休整",ze.setAttribute("aria-label","填入扎营行动"),ze.appendChild(At(n,"扎营")),ze.addEventListener("click",function(){Li(nr)});let Te=e("button","im-comp-ico");Te.type="button",Te.title="随手掷一颗 D100",Te.setAttribute("aria-label","随手掷一颗 D100"),Te.appendChild(At(n,"投掷")),Te.addEventListener("click",function(){Ai(n,t,{主题:o.主题,填入:nr})});let bn=e("div","im-comp-right");bn.appendChild(ze),bn.appendChild(Te),bn.appendChild(ai),Me.appendChild(er),Me.appendChild(zt),Me.appendChild(bn),yt.appendChild(Me),r.appendChild(yt),Fn(t,n);let te=e("aside","im-rail");te.setAttribute("aria-label","实时状态栏"),r.appendChild(te);let ir=e("div","im-more-scrim");ir.addEventListener("click",function(){ee(!1)}),r.appendChild(ir);let be=e("div","im-more-sheet");be.setAttribute("role","menu"),be.setAttribute("aria-label","更多操作"),nt=e("button"),nt.type="button",nt.appendChild(At(n,o.主题==="light"?"夜":"日")),it=e("span",null,o.主题==="light"?"切到夜间":"切到日间"),nt.appendChild(it),nt.addEventListener("click",function(){H(o.主题==="light"?"dark":"light",!0),ee(!1)});let We=e("button");We.type="button",We.appendChild(At(n,"音乐")),We.appendChild(e("span",null,"音乐（尚未接入）")),We.addEventListener("click",function(){ee(!1),bt("音频尚未接入，入口已预留。")});let Ze=e("button");Ze.type="button",Ze.appendChild(At(n,"变量")),Ze.appendChild(e("span",null,"改变量")),Ze.addEventListener("click",function(){ee(!1),ar()});let Qe=e("button");Qe.type="button",Qe.appendChild(At(n,"齿轮")),Qe.appendChild(e("span",null,"设置")),Qe.addEventListener("click",function(){ee(!1),or()}),be.appendChild(nt),be.appendChild(We),be.appendChild(Ze),be.appendChild(Qe),r.appendChild(be);let vn=e("nav","im-bnav");vn.setAttribute("aria-label","底部导航");let kn={};Ve.forEach(function(a){let d=e("button",null,a);d.type="button",d.addEventListener("click",function(){ee(!1),ce(a)}),kn[a]=d,vn.appendChild(d)});let je=e("button","is-more","更多");je.type="button",je.setAttribute("aria-expanded","false"),je.setAttribute("aria-haspopup","menu"),je.addEventListener("click",function(){ee(r.getAttribute("data-more")!=="1")}),vn.appendChild(je),r.appendChild(vn),n.body.appendChild(r);let le=Wn({root:r,元素:e,清空:qt}),Da=Zn({win:t,容器:se,状态:o,请求渲染:function(){pi(Nt())},切页:ce,元素:e,清空:qt,开灯箱:le.开灯箱});function ee(a){r.setAttribute("data-more",a?"1":"0"),je.setAttribute("aria-expanded",a?"true":"false")}function yn(a){ee(!1)}function Je(){return!(L||v||!o.显示||o.页!=="剧情"||r.getAttribute("data-hidden")==="1"||qe.classList.contains("is-hide")||typeof F.clientHeight=="number"&&F.clientHeight<=0)}function ne(){if(I=!0,_&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(_)}catch{}_=0}typeof t.requestAnimationFrame=="function"?_=t.requestAnimationFrame(function(){_=0,I=!1}):I=!1}function oi(){if(!Je())return;if(P&&O&&O.parentNode===F){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0;return}let a=F.scrollHeight||0,d=F.clientHeight||0,c=F.scrollTop||0,C=Math.max(0,a-c-d);o.上次剧情顶=c,o.上次剧情底距=C,o.已滚动离开底部=C>120}function tn(){if(K&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(K)}catch{}K=0}}function _e(a){if(!a&&P&&O&&O.parentNode===F){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Ut.classList.remove("is-on");return}!a&&o.已滚动离开底部||(tn(),ne(),F.scrollTop=F.scrollHeight||0,o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=F.scrollTop||0,Ut.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(K=t.requestAnimationFrame(function(){K=0,!(L||o.已滚动离开底部||!Je())&&(ne(),F.scrollTop=F.scrollHeight||0,o.上次剧情顶=F.scrollTop||0,o.上次剧情底距=0)})))}function rr(a,d){if(P&&O&&O.parentNode===F){o.已滚动离开底部=!1,Ut.classList.remove("is-on");return}if(!(a!==void 0?!!a:!!o.已滚动离开底部)){_e(!0);return}tn();let C=function(){if(L||!Je())return;let z=Math.max(0,(F.scrollHeight||0)-(F.clientHeight||0)),T=d??(o.上次剧情顶!==null?o.上次剧情顶:z),V=Math.min(z,Math.max(0,T));ne(),F.scrollTop=V,o.上次剧情顶=V,o.上次剧情底距=Math.max(0,(F.scrollHeight||0)-V-(F.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Ut.classList.toggle("is-on",o.已滚动离开底部)};C(),typeof t.requestAnimationFrame=="function"&&(K=t.requestAnimationFrame(function(){K=0,C()}))}function Ha(){if(!G)try{$=n.body.style.overflow||"",n.body.style.overflow="hidden",G=!0}catch{}}function si(){if(G){try{n.body.style.overflow=$}catch{}G=!1}}function ar(){yn(!1);let a=n.getElementById("mz-jsz-host"),d=a&&a.querySelector?a.querySelector(".mz-jsz-ball"):null;if(!d){bt("未检测到金手指模块。");return}try{let c=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});d.dispatchEvent(c)}catch{bt("打开变量管理器失败。")}}let ve=null;function de(){ve&&(ve.销毁(),ve=null),et&&et.parentNode&&et.parentNode.removeChild(et),et=null}function or(){if(yn(!1),et){de();return}et=e("div","im-set-scrim"),et.setAttribute("role","dialog"),et.setAttribute("aria-modal","true"),et.setAttribute("aria-label","沉浸模式设置"),et.addEventListener("click",function(xt){xt.target===et&&de()});let a=e("div","im-set-card"),d=e("div","im-set-hd");d.appendChild(e("b",null,"沉浸模式设置"));let c=e("button","im-set-x");c.type="button",c.setAttribute("aria-label","关闭设置"),c.appendChild(At(n,"关")),c.addEventListener("click",de),d.appendChild(c);let C=e("div","im-set-bd"),z=e("div","im-set-ava-box"),T=e("div","im-set-ava-top"),V=e("div","im-set-ava-prev");function N(xt){qt(V);let kt=Xe(xt);if(kt){let Et=e("img");Et.alt="玩家头像",Et.referrerPolicy="no-referrer",Et.addEventListener("error",function(){qt(V),V.textContent="我"}),Et.src=kt,V.appendChild(Et)}else V.textContent="我"}function Q(xt){N(o.玩家头像),g=!0,clearTimeout(j),o.显示&&!v&&o.页==="剧情"&&(g=!1,Kt(Nt(),!0)),bt(xt)}N(o.玩家头像);let Z=e("div");Z.appendChild(e("div",null,"玩家自定义头像 URL"));let dt=e("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");dt.style.color="var(--im-muted)",Z.appendChild(dt),T.appendChild(V),T.appendChild(Z),z.appendChild(T);let pt=e("input","im-set-url");pt.type="text",pt.inputMode="url",pt.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",pt.value=o.玩家头像,pt.setAttribute("aria-label","玩家头像地址"),z.appendChild(pt);let at=e("div","im-set-acts"),Tt=e("button","im-set-btn","清空");Tt.type="button",Tt.addEventListener("click",function(){pt.value="",o.玩家头像=Yi(t,""),Q("已清空玩家头像")});let st=e("button","im-set-btn is-pri","保存头像");st.type="button",st.addEventListener("click",function(){let xt=String(pt.value||"").trim(),kt=Xe(xt);if(xt&&!kt){bt("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}o.玩家头像=Yi(t,kt),Q(o.玩家头像?"已保存玩家头像":"已清除玩家头像")}),at.appendChild(Tt),at.appendChild(st),z.appendChild(at),C.appendChild(z);let vt=e("div","im-set-row");vt.appendChild(e("span","k","暗骰池"));let ht=e("button","im-switch");ht.type="button",ht.setAttribute("aria-label","暗骰池开关"),ht.setAttribute("aria-pressed",String(!!o.骰子)),ht.addEventListener("click",function(){o.骰子=Dn(!o.骰子),ht.setAttribute("aria-pressed",String(o.骰子)),ve&&ve.刷新()}),vt.appendChild(ht),C.appendChild(vt),ve=On({doc:n,元素:e,清空:qt,读池:Hn,掷一轮:ln,订阅骰池:Rn,骰子已开:Re}),C.appendChild(ve.node),C.appendChild(Un({doc:n,元素:e,提示:bt,win:t}));let _t=e("div","im-set-row");_t.appendChild(e("span","k","显示楼层数"));let ke=e("div","im-set-segs"),Ot=[];function Vt(){Ot.forEach(function(xt){xt.btn.setAttribute("aria-pressed",String(o.每页楼数===xt.val))})}ni.forEach(function(xt){let kt=e("button","im-set-seg",String(xt));kt.type="button",kt.setAttribute("aria-label","默认显示 "+xt+" 层消息"),kt.addEventListener("click",function(){o.每页楼数===xt&&o.显示楼数===xt||(o.每页楼数=ka(t,xt),o.显示楼数=o.每页楼数,Vt(),g=!0,clearTimeout(j),o.显示&&!v&&o.页==="剧情"&&(g=!1,Kt(Nt(),!0)),bt("已切换为默认显示 "+xt+" 层"))}),Ot.push({val:xt,btn:kt}),ke.appendChild(kt)}),Vt(),_t.appendChild(ke),C.appendChild(_t);let pe=e("div","im-set-row");pe.appendChild(e("span","k","日夜主题"));let me=e("button","im-set-btn",o.主题==="light"?"切到夜间":"切到日间");me.type="button",me.addEventListener("click",function(){H(o.主题==="light"?"dark":"light",!0),me.textContent=o.主题==="light"?"切到夜间":"切到日间"}),pe.appendChild(me),C.appendChild(pe);let gt=e("div","im-set-row");gt.appendChild(e("span","k","界面模式"));let Lt=e("button","im-set-btn","切回原生模式");Lt.type="button",Lt.addEventListener("click",function(){de(),Se()}),gt.appendChild(Lt),C.appendChild(gt),a.appendChild(d),a.appendChild(C),et.appendChild(a),r.appendChild(et)}function Ra(){try{let a=n.querySelector("#option_regenerate, #regenerate");if(a&&typeof a.click=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,a.click(),_e(!0),bt("已触发重写");return}let d=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(d&&typeof d.regenerate=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,d.regenerate(),_e(!0),bt("已触发重写");return}bt("当前环境未检测到酒馆重写入口")}catch{bt("触发重写失败，请切回原生模式操作。")}}function sr(){let a=String(zt.value||"").trim();if(!a)return;let d=n.querySelector("#send_textarea"),c=n.querySelector("#send_but");if(!d){bt("未找到酒馆输入框，草稿已保留。");return}let C=String(d.value||"").replace(/\s+$/,"");d.value=C?C+`
`+a:a;try{d.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let z=n.querySelector("#options");if(z&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(z).display!=="none"){let T=n.querySelector("#options_button");T&&typeof T.click=="function"&&T.click()}}catch{}if(c&&typeof c.click=="function"){zt.value="",Ye(),o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null;try{c.click()}catch{zt.value=a,Ye(),bt("触发发送失败，草稿已保留。");return}_e(!0),bt("已发送行动")}else zt.value="",Ye(),bt("已填入酒馆输入框，请切回原生模式手动发送。")}function lr(){Ve.forEach(function(a){let d=o.页===a;Ct[a]&&(d?Ct[a].setAttribute("aria-current","page"):Ct[a].removeAttribute("aria-current")),kn[a]&&(d?kn[a].setAttribute("aria-current","page"):kn[a].removeAttribute("aria-current"))})}function ce(a){Ve.includes(a)||(a="剧情"),o.页==="剧情"&&a!=="剧情"&&oi(),o.页=a,ba(t,a),lr();let c=a==="剧情";Ae.classList.toggle("is-hide",!c),qe.classList.toggle("is-hide",!c),Me.classList.toggle("is-hide",!c),se.classList.toggle("is-hide",c);let C=Nt();pi(C),c&&rr()}function Pa(a){let d=a.世界||{};qt(lt),qt(Mt);let c=ya(d);c.length>1?(c.slice(0,-1).forEach(function(Q,Z){Z>0&&lt.appendChild(e("span","sep","/")),lt.appendChild(n.createTextNode(Q))}),lt.style.display="",Mt.textContent=c[c.length-1]):(lt.style.display="none",Mt.textContent=c[0]);let C=c.join(" · ");Mt.title=C,lt.title=C,qt(St);let z=d.时刻||{};if(z.月&&z.日){let N=String(z.月).padStart(2,"0"),Q=String(z.日).padStart(2,"0");St.appendChild(e("span","im-cal-big",N+"/"+Q));let Z=e("span","im-cal-sub"),dt=(z.年?z.年+"年":"")+(z.时间?(z.年?" · ":"")+z.时间:"");dt&&Z.appendChild(e("b",null,dt)),d.天气&&Z.appendChild(e("span",null,d.天气)),St.appendChild(Z)}else St.textContent=zn(d.时刻)+(d.天气?" · "+d.天气:"");let T=Wi(d);ct.setAttribute("data-bg-tone",T.tone),ge.classList.toggle("is-hide",!T.url),T.url?(X.getAttribute("data-bg-url")!==T.url&&(X.setAttribute("data-bg-url",T.url),re(X,T.url,{win:t})),X.style.display="block"):(X.removeAttribute("data-bg-url"),X.style.display="none");let V=String(d.深度)+"|"+String(d.位置&&d.位置.小区域||"");o.上次位置键=V}function wn(a,d,c,C){let z=e("div","im-vg "+C),T=e("div","im-vg-top");T.appendChild(e("span","im-vg-lb",a));let V=e("span","im-vg-n"),N=String(d||"").split("/");V.appendChild(e("b",null,N[0])),N.length>1&&V.appendChild(e("small",null,"/"+N[1])),T.appendChild(V);let Q=e("div","im-vg-tr"),Z=e("i");return Z.style.width=Math.max(0,Math.min(100,c))+"%",Q.appendChild(Z),z.appendChild(T),z.appendChild(Q),z}function Oa(a){qt(Ae);let d=a.玩家||{生命:{},状态:{异常:{}}},c=d.生命||{},C=c.最大HP>0&&c.当前HP/c.最大HP<.3,z=a.饱食度<30,T=a.士气<30,V=d.状态&&d.状态.异常||{},N=Object.keys(V);d.状态&&d.状态.体虚&&N.unshift("体虚");let Q=e("button","im-mv-nums");Q.type="button",Q.setAttribute("aria-label","查看玩家状态详情");let Z=(at,Tt,st,vt)=>{let ht=e("span","im-mv-chip "+at+(vt?" is-low":""));ht.appendChild(e("i")),ht.appendChild(n.createTextNode(Tt+" "+Math.max(0,Math.round(st||0)))),Q.appendChild(ht)};Z("hp","HP",c.当前HP,C),c.最大MP>0&&Z("mp","MP",c.当前MP,!1),Z("sat","饱",a.饱食度,z),Z("mor","士",a.士气,T),N.length&&Q.appendChild(e("span","im-mv-ail",N[0]+(N.length>1?"+"+(N.length-1):""))),Q.addEventListener("click",function(){ce("玩家")}),Ae.appendChild(Q);let dt=Object.keys(a.在场||{}).length,pt=e("button","im-mv-party","在场 "+dt+" ›");pt.type="button",pt.addEventListener("click",function(){ce("关系")}),Ae.appendChild(pt)}function Fa(a){Oa(a),qt(te);let d=a.玩家||{生命:{},状态:{异常:{}},金钱:0},c=d.生命||{},C=a.饱食度<30,z=a.士气<30,T=d.状态&&d.状态.异常||{},V=Object.keys(T);d.状态&&d.状态.体虚&&V.unshift("体虚");let N=e("section"),Q=e("div","im-vitals-hd");Q.appendChild(e("span",null,"状态 · VITALS")),Q.appendChild(e("i")),N.appendChild(Q);let Z=e("div","im-vgrid");Z.appendChild(wn("HP",Math.max(0,Math.round(c.当前HP||0))+"/"+Math.max(0,Math.round(c.最大HP||0)),c.最大HP>0?c.当前HP/c.最大HP*100:0,"hp")),Z.appendChild(wn("MP",Math.max(0,Math.round(c.当前MP||0))+"/"+Math.max(0,Math.round(c.最大MP||0)),c.最大MP>0?c.当前MP/c.最大MP*100:0,"mp")),Z.appendChild(wn(C?"饱食 · 低":"饱食",String(Math.max(0,Math.round(a.饱食度||0))),a.饱食度||0,C?"low":"sat")),Z.appendChild(wn(z?"士气 · 低":"士气",String(Math.max(0,Math.round(a.士气||0))),a.士气||0,z?"low":"mor")),N.appendChild(Z);let dt=e("div","im-sub-row"),pt=e("div","im-ail-wrap");V.length?V.forEach(function(Xt){let It=T[Xt]||{},ye=Xt+(Xt!=="体虚"&&It.级?"·"+It.级+"级":"")+(It.部位?" "+It.部位:"")+(It.剩余?" "+It.剩余:""),Ne=e("span","im-pill",ye);Ne.setAttribute("data-lv",Xt==="体虚"?"0":String(It.级||1)),pt.appendChild(Ne)}):pt.appendChild(e("span","im-quiet","无异常")),dt.appendChild(pt),dt.appendChild(e("span","im-gold-camp",(d.金钱||0)+" G · "+(a.世界&&a.世界.营地||"未设营地"))),N.appendChild(dt),te.appendChild(N);let at=e("div","im-tilt-sep");at.appendChild(At(n,"斜线分隔1")),te.appendChild(at);let Tt=a.在场||{},st=Object.keys(Tt),vt=e("section","im-party-sec"),ht=e("div","im-party-hd");ht.appendChild(e("b",null,"此刻在场 · "+st.length+" 人"));let _t=e("button","im-party-link","查看全部 → 关系");_t.type="button",_t.addEventListener("click",function(){yn(!1),ce("关系")}),ht.appendChild(_t),vt.appendChild(ht);let ke=e("div","im-party-list");st.length?st.forEach(function(Xt){let It=Tt[Xt]||{},ye=e("div","im-p-row"),Ne=e("div","im-p-top");Ne.appendChild(e("span","im-p-name",Xt)),It.此刻状态&&Ne.appendChild(e("span","im-p-state",It.此刻状态)),ye.appendChild(Ne),It.心声&&ye.appendChild(e("div","im-p-thought","「"+It.心声+"」")),ke.appendChild(ye)}):ke.appendChild(e("div","im-quiet","当前独自一人")),vt.appendChild(ke),te.appendChild(vt);let Ot=e("div","im-tilt-sep");Ot.appendChild(At(n,"斜线分隔2")),te.appendChild(Ot);let Vt=e("section","im-acc-sec"),pe=a.委托||{},me=Object.keys(pe),gt=e("button","im-acc-btn is-gold");gt.type="button",gt.setAttribute("aria-expanded",String(o.委托展开)),gt.appendChild(e("span",null,"委托"));let Lt=e("span","arr");Lt.appendChild(At(n,"下角")),gt.appendChild(Lt);let xt=e("div","im-acc-body"+(o.委托展开?"":" is-hide"));me.length?me.forEach(function(Xt){let It=pe[Xt]||{},ye=[Xt,It.报酬,It.状态].filter(Boolean).join(" · ");xt.appendChild(e("div","im-acc-line",ye))}):xt.appendChild(e("div","im-quiet","暂无进行中的委托")),gt.addEventListener("click",function(){o.委托展开=!o.委托展开,gt.setAttribute("aria-expanded",String(o.委托展开)),xt.classList.toggle("is-hide",!o.委托展开)}),Vt.appendChild(gt),Vt.appendChild(xt);let kt=(a.世界&&a.世界.传闻||[]).filter(Boolean),Et=e("button","im-acc-btn is-cyan");Et.type="button",Et.setAttribute("aria-expanded",String(o.传闻展开)),Et.appendChild(e("span",null,"传闻"));let en=e("span","arr");en.appendChild(At(n,"下角")),Et.appendChild(en);let Yt=e("div","im-acc-body"+(o.传闻展开?"":" is-hide"));kt.length?kt.forEach(function(Xt){Yt.appendChild(e("div","im-acc-line is-muted",Xt))}):Yt.appendChild(e("div","im-quiet","今日暂无新传闻")),Et.addEventListener("click",function(){o.传闻展开=!o.传闻展开,Et.setAttribute("aria-expanded",String(o.传闻展开)),Yt.classList.toggle("is-hide",!o.传闻展开)}),Vt.appendChild(Et),Vt.appendChild(Yt),te.appendChild(Vt),a.GM锐评&&te.appendChild(e("div","im-gm-note","GM："+a.GM锐评))}function Ga(a){if(s.has(a))return s.get(a);let d=Vn(a)||"";return s.set(a,d),d}function li(a,d,c){let C=e("div",d),z=c!==void 0?Xe(c):Ga(a);if(!z)return C.textContent=String(a||"？").slice(0,1),C;let T=e("img");return T.alt=String(a||""),T.loading=c!==void 0?"eager":"lazy",T.decoding="async",c!==void 0?(T.referrerPolicy="no-referrer",T.addEventListener("error",function(){qt(C),C.textContent=String(a||"？").slice(0,1)}),T.src=z):re(T,z,{回调失败:function(){qt(C),C.textContent=String(a||"？").slice(0,1)},win:t}),C.appendChild(T),C}function Va(a){let d=String(a||"").trim(),c=e("button","im-codex");c.type="button",c.setAttribute("aria-label","查看"+d+"大图"),c.appendChild(e("span","im-codex-tab","图鉴"));let C=e("div","im-codex-pic"),z=cn(d),T=dn(d);if(z||T){let N=e("img");N.alt=d,N.loading="lazy",N.decoding="async",re(N,z||T,{额外备用:T&&z&&T!==z?[T]:[],回调失败:function(){qt(C),C.appendChild(e("div","im-codex-fallback","CG · "+d))},win:t}),C.appendChild(N)}else C.appendChild(e("div","im-codex-fallback","CG · "+d));c.appendChild(C);let V=e("div","im-codex-foot");return V.appendChild(e("span","im-codex-name","图鉴 · "+d)),V.appendChild(e("span","im-codex-cue","点击放大")),c.appendChild(V),c.addEventListener("click",function(){le.开灯箱(d,null)}),c}function Xa(a){let d=Z=>{for(let dt of Z){let pt=a.querySelector&&a.querySelector(dt);if(pt&&pt.textContent)return pt.textContent.trim()}return""},c=a.getAttribute("data-r")||d([".mz-r",".custom-mz-r"])||"判定",C=d([".mz-n",".custom-mz-n"]),z=d([".mz-v",".custom-mz-v"]),T=d(["em"]),V=d([".mz-sk",".custom-mz-sk"]),N=[];C&&N.push(C),z&&N.push(z+(T?"/"+T:"")),V&&N.push(V),N.push(c);let Q=e("span","im-check",N.join("｜"));return Q.setAttribute("data-r",c),Q}function Ua(a,d,c){let C=e("div","im-dlg is-npc");C.appendChild(li(a,"im-ava"));let z=e("div","im-dlg-body");z.appendChild(e("div","im-spk-tag",a));let T=e("div","im-bubble-npc"),V=e("p");return c?String(d||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(Q){Q&&(/^[「『“"][\s\S]*[」』”"]$/.test(Q)?V.appendChild(n.createTextNode(Q)):V.appendChild(e("span","im-dlg-act",Q)))}):V.textContent=String(d||""),T.appendChild(V),z.appendChild(T),C.appendChild(z),C}function Ka(a){let d=e("div","im-dlg is-user"),c=e("div","im-bubble-user");return c.appendChild(e("p",null,a)),d.appendChild(c),d.appendChild(li("我","im-ava",o.玩家头像)),d}function Ya(a){let d=a.querySelector&&a.querySelector(".mz-qsin, .custom-mz-qsin"),c=a.querySelector&&a.querySelector(".mz-qwho, .custom-mz-qwho"),C=a.querySelector&&a.querySelector(".mz-t, .custom-mz-t"),z=d&&d.textContent?d.textContent.trim():"",T=c&&c.textContent?c.textContent.trim():"",V=C&&C.textContent?C.textContent.trim():String(a.textContent||"").trim(),N=la[z]||{色:"#d96a2b",字:z.slice(0,1)||"念"},Q=e("div","im-closeup-wrap"),Z=e("article","im-closeup");Z.style.setProperty("--cu-color",N.色),Z.appendChild(e("span","im-cu-wm",N.字)),Z.appendChild(li(T||"？","im-cu-ava"));let dt=e("div","im-cu-content"),pt=e("div","im-cu-meta");return z&&pt.appendChild(e("span","im-cu-sin",z)),T&&pt.appendChild(e("span","im-cu-who",T)),dt.appendChild(pt),dt.appendChild(e("p","im-cu-line",V)),Z.appendChild(dt),Q.appendChild(Z),Q}function dr(a,d,c,C){let z=String(a||"").split(/\n+/),T=C||ri(c.人物,c.在场),V=[];function N(){let Q=V.map(pt=>pt.trim()).filter(Boolean).join(`
`);if(V=[],!Q)return;let Z=e("div","im-narr-wrap"),dt=e("div","im-narr");Q.split(`
`).forEach(function(pt){dt.appendChild(e("p",null,pt))}),Z.appendChild(dt),d.push(Z)}z.forEach(function(Q){let Z=Q.trim();if(!Z||un(Z))return;let dt=Zi(Z,c.人物,c.在场,T);dt?(N(),d.push(Ua(dt.speaker,dt.content,dt.mixed))):V.push(Z)}),N()}function di(a,d){let c=a.getAttribute&&a.getAttribute("is_user")==="true",C=e("article","im-floor"+(c?" is-user":"")),z=a.querySelector&&a.querySelector(".mes_text")||a;if(!c&&Cn(a))return C;if(c)return C.appendChild(Ka(String(z.textContent||"").trim()||"（空消息）")),C;let T=ri(d.人物,d.在场),V=[],N=!1,Q=null;function Z(){Q&&Q.childNodes&&Q.childNodes.length&&V.push(Q),Q=null}function dt(){return Q||(Q=e("div","im-narr-wrap")),Q}function pt(at){if(!at)return;if(at.nodeType===3){let vt=String(at.textContent||"");if(!vt.trim())return;if(un(vt)){N=!0;return}vt.split(/\n+/).some(_t=>!!Zi(_t,d.人物,d.在场,T))?(Z(),dr(vt,V,d,T)):dt().appendChild(e("p","im-narr",vt.trim()));return}if(at.nodeType!==1)return;let Tt=String(at.tagName||"").toUpperCase();if(Ca(at,Tt)){N=!0;return}if(ae(at,"mz-d")){dt().appendChild(Xa(at));return}let st=Tt==="FIGURE"&&at.getAttribute&&at.getAttribute("data-id")?at:ae(at,"mz-cgw")&&at.querySelector?at.querySelector("figure[data-id]"):null;if(st&&st.getAttribute("data-id")){Z(),V.push(Va(st.getAttribute("data-id")));return}if(ae(at,"mz-qw")){Z(),V.push(Ya(at));return}if(Tt==="P"||Tt==="DIV"||Tt==="SECTION"||Tt==="BLOCKQUOTE"){if(!at.querySelector||!at.querySelector(wa)){let ht=String(at.textContent||"").trim();if(!ht)return;if(un(ht)){N=!0;return}Z(),dr(ht,V,d,T);return}Array.prototype.forEach.call(at.childNodes||[],pt),Z();return}Tt!=="BR"&&Array.prototype.forEach.call(at.childNodes||[],pt)}if(Array.prototype.forEach.call(z.childNodes||[],pt),Z(),V.length)V.forEach(function(at){C.appendChild(at)});else{if(N||Cn(a))return C;let at=e("div","im-narr-wrap");at.appendChild(e("p","im-narr",String(z.textContent||"").trim()||"（空消息）")),C.appendChild(at)}return C}function cr(){let a=n.querySelector("#chat");return!a||!a.querySelectorAll?[]:Array.prototype.slice.call(a.querySelectorAll(".mes"))}function Cn(a){if(!a)return!1;try{if(a.querySelector&&a.querySelector("#mf-setup"))return!0;let d=a.getAttribute?a.getAttribute("mesid"):null,c=a.getAttribute?a.getAttribute("is_user")==="true":!1,C=String(a.textContent||"");if(C.includes("【开局向导】")||(d==="0"||d===0)&&!c&&(C.includes("冒险者登记")||a.querySelector&&a.querySelector("iframe, .TH-render")||!ci()&&!C.trim()))return!0}catch{}return!1}function pr(){if(clearTimeout(h),h=0,m=0,P&&typeof P.销毁=="function")try{P.销毁()}catch{}P=null,O&&O.parentNode&&O.parentNode.removeChild(O),O=null}function Wa(){if(P&&O){if(typeof P.设定主题=="function")try{P.设定主题(o.主题)}catch{}return O}let a=t.__DMK_SETUP_LOADER__;if(!a||typeof a.挂载!="function")return null;let d=e("div","im-wizard-wrap"),c=e("div","im-wizard-bar");c.appendChild(e("b",null,"冒险者登记 · 沉浸建档"));let C=e("button","im-empty-act is-ghost","回原生 #0");C.type="button",C.style.padding="4px 10px",C.style.fontSize="11.5px",C.addEventListener("click",Se),c.appendChild(C),d.appendChild(c);let z=e("div","im-wizard-host");z.addEventListener("setup:done",function(){E=!0,bt("建档已完成，正在开启第一段剧情…"),En(!0),fi(!0)}),d.appendChild(z);try{let T=a.挂载(z,{影子根:!0,内嵌:!0,主题:o.主题,文档:n});return T?(P=T,O=d,m=0,clearTimeout(h),h=0,o.已滚动离开底部=!1,Ut.classList.remove("is-on"),d):null}catch(T){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",T&&T.message),null}}function ci(){try{let a=typeof getVariables=="function"?getVariables:t.getVariables;return typeof a!="function"?!1:!!(a({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function mr(a,d){let c=d.length===1&&(Cn(d[0])||String(d[0].getAttribute&&d[0].getAttribute("mesid"))==="0"||!!t.__DMK_SETUP_LOADER__);if(!ci()&&(c||d.length===0||!a||!a.就绪)||E){let V=Wa();if(V)return V;let N=e("div","im-empty-story");if((c||d.some(Cn))&&m<15&&!L){N.appendChild(e("b",null,"冒险者登记 · 正在载入")),N.appendChild(e("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),h||(h=setTimeout(function(){h=0,m+=1,!L&&o.显示&&!v&&Kt(Nt(),!0)},400));let dt=e("button","im-empty-act is-ghost","直接回原生建档 →");return dt.type="button",dt.addEventListener("click",Se),N.appendChild(dt),N}N.appendChild(e("b",null,"冒险者登记 · 尚未建档")),N.appendChild(e("p",null,c?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let Z=e("button","im-empty-act","切回原生完成建档 →");return Z.type="button",Z.addEventListener("click",Se),N.appendChild(Z),N}let T=e("div","im-empty-story");return T.appendChild(e("b",null,"建档已完成")),T.appendChild(e("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),T}function fr(a){let d=F.firstChild,c=d&&(d.className==="im-load-more"||d.classList&&d.classList.contains("im-load-more"))?d:F.querySelector?F.querySelector(".im-load-more"):null;if(a<=0){c&&c.parentNode&&c.parentNode.removeChild(c);return}let C="载入更早楼层（剩余 "+a+" 楼）";if(c){c.textContent=C;return}let z=e("button","im-load-more",C);z.type="button",z.addEventListener("click",function(){let T=F.scrollHeight||0,V=F.scrollTop||0;o.显示楼数+=o.每页楼数,Kt(Nt(),!0,!1,!0);let N=Math.max(0,V+((F.scrollHeight||0)-T));ne(),F.scrollTop=N,o.上次剧情顶=N,o.上次剧情底距=Math.max(0,(F.scrollHeight||0)-N-(F.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Ut.classList.toggle("is-on",o.已滚动离开底部)}),F.firstChild&&typeof F.insertBefore=="function"?F.insertBefore(z,F.firstChild):F.appendChild(z)}function Kt(a,d,c,C){let z=cr();if(!z.length){R=[];let st=mr(a,z);if(st&&st===O&&st.parentNode===F)return;ne(),qt(F),F.appendChild(st);return}let T=z.length,V=Math.max(0,T-o.显示楼数),N=z.slice(V),Q=V;if(!d&&R.length>0&&!P){let st=N.length?R.indexOf(N[0]):-1,vt=st>=0?R.length-st:0,ht=st>=0&&vt>0&&vt<=N.length;if(ht){for(let _t=0;_t<vt;_t++)if(R[st+_t]!==N[_t]){ht=!1;break}}if(ht&&Array.prototype.slice.call(F.children).filter(Ot=>!ae(Ot,"im-load-more")&&!ae(Ot,"im-empty-story")&&!ae(Ot,"im-wizard-wrap")).length>0){let Ot=!1,Vt=0;if(st>0){ne();for(let gt=0;gt<st;gt++){let Lt=l.get(R[gt]);Lt&&Lt.node&&Lt.node.parentNode===F&&(Vt+=Lt.node.offsetHeight||0,F.removeChild(Lt.node))}}fr(Q);let pe=c&&vt===N.length&&vt>0?vt-1:0;for(let gt=pe;gt<vt;gt++){let Lt=N[gt],xt=ii(Lt,o.玩家头像),kt=l.get(Lt);if(kt&&kt.fp===xt)continue;let Et=di(Lt,a),en=!Et||!Et.children||Et.children.length===0,Yt=kt&&kt.node;if(l.set(Lt,{fp:xt,node:Et,空:en}),en){Yt&&Yt.parentNode===F&&F.removeChild(Yt);continue}if(Yt&&Yt.parentNode===F)F.replaceChild(Et,Yt),gt===N.length-1&&(Ot=!0);else{Kt(a,!0);return}}for(let gt=vt;gt<N.length;gt++){let Lt=N[gt],xt=ii(Lt,o.玩家头像),kt=di(Lt,a),Et=!kt||!kt.children||kt.children.length===0;l.set(Lt,{fp:xt,node:kt,空:Et}),Et||(F.appendChild(kt),Ot=!0)}if(R=N.slice(),!Array.prototype.slice.call(F.children).some(gt=>ae(gt,"im-floor"))){Kt(a,!0);return}if(o.已滚动离开底部){if(Vt>0){let gt=Math.max(0,(F.scrollTop||0)-Vt);ne(),F.scrollTop=gt,o.上次剧情顶=gt}}else Ot&&_e(!1);return}}let Z=o.已滚动离开底部,dt=F.scrollTop||0,pt=Je()&&(dt>0||!o.已滚动离开底部)?dt:o.上次剧情顶,at=0,Tt=[];if(N.forEach(function(st){let vt=ii(st,o.玩家头像),ht=di(st,a),_t=!ht||!ht.children||ht.children.length===0;l.set(st,{fp:vt,node:ht,空:_t}),_t||(Tt.push(ht),at+=1)}),at===0){R=[];let st=mr(a,z);if(st&&st===O&&st.parentNode===F)return;ne(),qt(F),F.appendChild(st);return}E=!1,pr(),ne(),qt(F),fr(Q),Tt.forEach(function(st){F.appendChild(st)}),R=N.slice(),C||rr(Z,pt)}function pi(a){if(o.页==="剧情"){let c=g||!F.children.length;g=!1,Kt(a,c);return}let d=se.scrollTop||0;if(qt(se),!a.就绪){se.appendChild(e("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}Da.渲染页(o.页,a),se.scrollTop=d}function En(a){if(L||v||!o.显示)return;let d=Nt();lr(),Pa(d),Fa(d);let c=o.页==="剧情";if(Ae.classList.toggle("is-hide",!c),qe.classList.toggle("is-hide",!c),Me.classList.toggle("is-hide",!c),se.classList.toggle("is-hide",c),c){let C=!!a||g;g=!1,Kt(d,C)}else pi(d)}function mi(){if(L||v||!o.显示||o.页!=="剧情")return;let a=Date.now();S=a+700,clearTimeout(j);let d=a-u,c=function(){x=0,u=Date.now(),!(L||v||!o.显示||o.页!=="剧情")&&Kt(Nt(),!1,!0)};d>=300?(clearTimeout(x),c()):x||(x=setTimeout(c,300-d))}function fi(a){if(a&&(g=!0),!a&&Date.now()<S){mi();return}clearTimeout(j),j=setTimeout(function(){if(L||v||!o.显示||o.页!=="剧情")return;let d=function(){D=0;let c=g;g=!1,Kt(Nt(),c,!1)};typeof t.requestAnimationFrame=="function"?(D&&t.cancelAnimationFrame(D),D=t.requestAnimationFrame(d)):d()},80)}function Za(){if(b||typeof MutationObserver!="function")return;let a=n.querySelector("#chat");if(a)try{b=new MutationObserver(function(){Date.now()<S?mi():fi(!1)}),b.observe(a,{childList:!0,subtree:!0,characterData:!0})}catch{}}function ui(){if(b){try{b.disconnect()}catch{}b=null}if(clearTimeout(j),clearTimeout(x),x=0,D&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(D)}catch{}D=0}}function ur(){if(!(L||v)){o.显示=!0,r.removeAttribute("data-hidden"),n.body.setAttribute("data-dmk-mode","immersion"),Ha();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}Za(),En(!0);try{t.localStorage.setItem(Xi,"immersion")}catch{}}}function Qa(){L||(o.页==="剧情"&&oi(),tn(),o.显示=!1,r.setAttribute("data-hidden","1"),yn(!1),le.关灯箱(),de(),ui(),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si())}let hr=function(a){if(!(!o.显示||v||L||a.key!=="Escape")){if(le.已开()){a.stopPropagation(),le.关灯箱();return}if(et){a.stopPropagation(),de();return}r.getAttribute("data-more")==="1"&&(a.stopPropagation(),ee(!1))}};n.addEventListener("keydown",hr);let Ja=Nn(function(){o.显示&&!v&&!L&&En(!1)}),Sn=Ki(t);function gr(a){L||(v=!a,a?o.显示&&ur():(o.页==="剧情"&&oi(),tn(),r.setAttribute("data-hidden","1"),ui(),le.关灯箱(),de(),ue(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si()))}function xr(){if(L||M)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a||!a.CHAT_CHANGED){A<20&&(A+=1,y=setTimeout(xr,500));return}try{let d=eventOn(a.CHAT_CHANGED,function(){if(L)return;let c=Ki(t);if(c!==void 0){if(!Sn&&c){Sn=c,gr(!0);return}Sn&&gr(c===Sn)}});M=function(){d&&typeof d.stop=="function"&&d.stop()}}catch{}}xr();function hi(){if(L)return;let a=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!a){mt<20&&(mt+=1,tt=setTimeout(hi,500));return}let d=["MESSAGE_EDITED","MESSAGE_DELETED"],c=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],C=d.concat(c,["STREAM_TOKEN_RECEIVED"]),z=!1;C.forEach(function(T){if(!Y.has(T)){if(!a[T]){z=!0;return}try{let V=T==="STREAM_TOKEN_RECEIVED"?mi:function(){fi(d.includes(T))},N=eventOn(a[T],V);Y.add(T),q.push(function(){N&&typeof N.stop=="function"&&N.stop()})}catch{}}}),z&&mt<20&&(mt+=1,tt=setTimeout(hi,500))}hi();let br=function(){L||!o.显示||v||P||cr().length>1||ci()&&!E||(m=0,Kt(Nt(),!0))};try{t.addEventListener("dmk-setup-ready",br)}catch{}let vr=function(){try{let a=t.localStorage.getItem(ei)==="light"?"light":"dark";a!==o.主题&&H(a,!1)}catch{}};try{t.addEventListener("mz-theme-change",vr)}catch{}let Ln=typeof window<"u"?window:t,An=function(){L||qn.销毁()};try{Ln.addEventListener("pagehide",An,{once:!0})}catch{}try{Ln.addEventListener("unload",An,{once:!0})}catch{}let qn={显示:ur,隐藏:Qa,切换页面:ce,刷新:function(){En(!0)},状态:o,销毁:function(){if(!L){if(L=!0,ui(),tn(),_&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(_)}catch{}_=0}clearTimeout(y),clearTimeout(tt);try{Ja()}catch{}try{M&&(M(),M=null)}catch{}q.forEach(function(a){try{a()}catch{}}),q=[],Y.clear();try{t.removeEventListener("dmk-setup-ready",br)}catch{}try{t.removeEventListener("mz-theme-change",vr)}catch{}try{n.removeEventListener("keydown",hr)}catch{}try{Ln.removeEventListener("pagehide",An)}catch{}try{Ln.removeEventListener("unload",An)}catch{}pr(),le.关灯箱(),de(),ue(n),n.body.getAttribute("data-dmk-mode")==="immersion"&&n.body.removeAttribute("data-dmk-mode"),si(),s.clear(),r.parentNode&&r.parentNode.removeChild(r);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}La=null}}};return t.__DMK_IMMERSION__=qn,La=qn,qn}var La,Vo,Ma=Wt(()=>{rn();on();Oe();Ei();qi();Qn();Kn();oa();Pi();Sa();La=null;Vo=Aa});var kr=`/* ============================================================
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
`;on();Ei();qi();Qn();Kn();var Ke="dmk-root",gn="dmk-capsule",Na="dmk:shell:pos",Ba="dmk:shell:page",$a="dmk:theme",tr="dmk:mode",Xo={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},Uo=`
#${Ke}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${Ke}[data-theme="dark"]{color-scheme:dark}
#${Ke}[data-theme="light"]{color-scheme:light}
#${Ke} *{box-sizing:border-box;min-width:0}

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
`,za=null;function he(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Ta(t){try{let n=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!n)return;let i=n.getContext();if(!i)return;if(i.groupId)return"g:"+String(i.groupId);if(i.characterId!==void 0&&i.characterId!==null&&i.characterId!==""){let e=i.characters&&i.characters[i.characterId];return"c:"+String(e&&e.avatar||i.characterId)}return""}catch{return}}function rt(t,n,i){let e=he().document.createElement(t);return n&&(e.className=n),i!=null&&(e.textContent=String(i)),e}function hn(t){let n=rt("span");return n.style.display="inline-flex",n.innerHTML=Xo[t]||"",n.firstChild||n}function Ue(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Ko(){try{let t=he().localStorage.getItem(Na);if(t){let n=JSON.parse(t);if(typeof n.x=="number"&&typeof n.y=="number")return n}}catch{}return{x:.96,y:.42}}function Yo(t){try{he().localStorage.setItem(Na,JSON.stringify(t))}catch{}}function ja(){try{return he().localStorage.getItem($a)==="dark"?"dark":"light"}catch{return"light"}}function Wo(t){try{he().localStorage.setItem($a,t==="dark"?"dark":"light")}catch{}}function Zo(){try{let t=he().localStorage.getItem(Ba)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":fn.includes(t)?t:""}catch{return""}}function _a(t){try{he().localStorage.setItem(Ba,t)}catch{}}function Ji(t){try{return t.localStorage.getItem(tr)==="immersion"?"immersion":"native"}catch{return"native"}}function Ia(){let t=he(),n=t.__DMK_SHELL__;if(n){if(t.document.getElementById(Ke))return n;n.销毁()}let i=t.document,e=rt("div");e.id=Ke;let s=rt("style");s.textContent=kr+`
`+Yn+`
`+Uo,e.appendChild(s);let l={开:!1,页:Zo()||"玩家",主题:ja(),骰子:Re(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮"};function r(k,ot){if(l.主题=k==="dark"?"dark":"light",e.setAttribute("data-theme",l.主题),_&&(Ue(_),_.appendChild(hn(l.主题==="dark"?"日":"夜")),_.title=l.主题==="dark"?"切换日间":"切换夜间",_.setAttribute("aria-label",_.title)),ot){Wo(l.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let p=rt("button",null);p.id=gn,p.title="打开迷宫饭面板",p.setAttribute("aria-label","打开迷宫饭面板"),p.appendChild(hn("锅")),e.appendChild(p);let f=rt("div","dmk-scrim"),o=rt("div","dmk-wm",l.页),v=rt("div","dmk-drawer");v.setAttribute("role","dialog"),v.setAttribute("aria-modal","true"),v.setAttribute("aria-label","迷宫饭"),e.appendChild(f),e.appendChild(o),e.appendChild(v);let L=rt("div","dmk-top"),$=rt("div","dmk-tabs");$.setAttribute("role","tablist");let G=rt("div","dmk-tools"),I=rt("button","dmk-mode-btn","沉浸");I.type="button",I.title="进入全屏沉浸模式",I.setAttribute("aria-label","进入全屏沉浸模式");let _=rt("button","dmk-ico"),K=rt("button","dmk-gear");K.title="设置",K.setAttribute("aria-label","设置"),K.appendChild(hn("齿轮"));let R=rt("button","dmk-close");R.title="关闭",R.setAttribute("aria-label","关闭面板"),R.appendChild(hn("关")),G.appendChild(I),G.appendChild(_),G.appendChild(K),G.appendChild(R),L.appendChild($),L.appendChild(G);let P=rt("div","dmk-gm");P.appendChild(rt("b",null,"GM"));let O=rt("span");P.appendChild(O);let h=rt("div","dmk-body dmk-pages-scope");v.appendChild(L),v.appendChild(P),v.appendChild(h),i.body.appendChild(e);let m=Wn({root:e,元素:rt,清空:Ue}),E=Zn({win:t,容器:h,状态:l,请求渲染:nt,切页:function(k){l.页=k,_a(k),h.scrollTop=0,nt()},元素:rt,清空:Ue,开灯箱:m.开灯箱});r(l.主题,!1),Fn(t,i),_.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),it&&J()});async function b(){if(!(A||y)){try{t.localStorage.setItem(tr,"immersion")}catch{}q(!1);try{let k=await Promise.resolve().then(()=>(Ma(),qa)),ot=k&&typeof k.挂载沉浸=="function"?k.挂载沉浸():t.__DMK_IMMERSION__;if(ot&&typeof ot.显示=="function"){ot.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(k){try{t.localStorage.setItem(tr,"native")}catch{}i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),bt("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",k&&k.message)}}}I.addEventListener("click",b);let j=function(){if(A)return;let k=Ji(t)==="immersion";k&&l.开&&q(!1),k||M()};try{t.addEventListener("mz-mode-change",j)}catch{}let D=44,x=22,u=6,S=null,g=null,M=function(){},y=!1,A=!1;(function(){let k=Ko(),ot=function(lt,Mt){let St=t.innerWidth||1280,Ht=t.innerHeight||800;return{l:Math.max(u,Math.min(St-D-u,lt)),t:Math.max(u,Math.min(Ht-D-u,Mt))}};M=function(){let lt=t.innerWidth||1280,Mt=t.innerHeight||800,St=ot(k.x*lt-x,k.y*Mt-x);p.style.left=St.l+"px",p.style.top=St.t+"px"},M(),g=function(){y||A||(clearTimeout(S),S=setTimeout(M,120))};try{t.addEventListener("resize",g)}catch{}let ut=null;p.addEventListener("pointerdown",function(lt){ut={x:lt.clientX,y:lt.clientY,l:parseFloat(p.style.left)||0,t:parseFloat(p.style.top)||0,moved:!1};try{p.setPointerCapture(lt.pointerId)}catch{}}),p.addEventListener("pointermove",function(lt){if(!ut)return;let Mt=lt.clientX-ut.x,St=lt.clientY-ut.y;(Math.abs(Mt)>3||Math.abs(St)>3)&&(ut.moved=!0);let Ht=ot(ut.l+Mt,ut.t+St);p.style.left=Ht.l+"px",p.style.top=Ht.t+"px"}),p.addEventListener("pointerup",function(){if(ut){if(ut.moved){let lt=t.innerWidth||1280,Mt=t.innerHeight||800,St=ot(parseFloat(p.style.left)||0,parseFloat(p.style.top)||0);p.style.left=St.l+"px",p.style.top=St.t+"px",k.x=(St.l+x)/lt,k.y=(St.t+x)/Mt,Yo(k)}else q(!l.开);ut=null}}),p.addEventListener("pointercancel",function(){ut=null}),p.addEventListener("keydown",function(lt){(lt.key==="Enter"||lt.key===" ")&&(lt.preventDefault(),q(!l.开))})})();function q(k){if(!(A||y&&k))if(l.开=k,v.classList.toggle("dmk-on",k),f.classList.toggle("dmk-on",k),o.classList.toggle("dmk-on",k),k){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}nt();try{v.setAttribute("tabindex","-1"),v.focus()}catch{}}else m.关灯箱(),B(),ue(i),l.滚=h.scrollTop||0}let Y=function(){l.开&&q(!1)},tt=function(){let k=ja();k!==l.主题&&r(k,!1)};try{t.addEventListener("mz-shell-close",Y)}catch{}try{t.addEventListener("mz-theme-change",tt)}catch{}f.addEventListener("click",function(){if(it){B();return}q(!1)}),R.addEventListener("click",function(){q(!1)});let mt=function(k){if(!y&&k.key==="Escape"&&l.开){if(k.stopPropagation(),m.已开()){m.关灯箱();return}if(it){B();return}q(!1)}};i.addEventListener("keydown",mt);function et(){Ue($),fn.forEach(function(k){let ot=rt("button","dmk-tab",k);ot.setAttribute("role","tab"),ot.setAttribute("aria-selected",String(l.页===k)),ot.addEventListener("click",function(){l.页=k,_a(k),h.scrollTop=0,nt()}),$.appendChild(ot)}),o.textContent=l.页}function nt(){let k=Nt();et(),k.GM锐评?(P.style.display="flex",O.textContent=k.GM锐评):(P.style.display="none",O.textContent="");let ot=h.scrollTop||0;if(Ue(h),!k.就绪){h.appendChild(rt("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}E.渲染页(l.页,k),h.scrollTop=Math.max(ot,l.滚),l.滚=0}let it=null,ct=null,X=null;function J(){ct&&(ct.textContent=l.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}K.addEventListener("click",function(){if(it){B();return}it=rt("div","dmk-set-scrim"),it.addEventListener("click",function(Le){Le.target===it&&B()});let k=rt("div","dmk-set dmk-on");k.setAttribute("role","dialog"),k.setAttribute("aria-modal","true"),k.setAttribute("aria-label","设置");let ot=rt("div","dmk-set-hd");ot.appendChild(rt("b",null,"设置"));let ut=rt("button","dmk-ico");ut.setAttribute("aria-label","返回"),ut.appendChild(hn("关")),ut.addEventListener("click",B),ot.appendChild(ut);let lt=rt("div","dmk-set-bd"),Mt=rt("div","dmk-row");Mt.appendChild(rt("span","k","界面模式"));let St=rt("button","dmk-btn","切到沉浸模式");St.addEventListener("click",function(){B(),b()}),Mt.appendChild(St),lt.appendChild(Mt);let Ht=rt("div","dmk-row");Ht.appendChild(rt("span","k","外观")),ct=rt("button","dmk-btn is-ghost"),J(),ct.addEventListener("click",function(){r(l.主题==="dark"?"light":"dark",!0),J()}),Ht.appendChild(ct),lt.appendChild(Ht);let Gt=rt("button","dmk-switch"+(l.骰子?" dmk-on":""));Gt.setAttribute("aria-label","骰子开关"),Gt.setAttribute("aria-pressed",String(!!l.骰子)),Ce(Gt,function(){l.骰子=Dn(!l.骰子),Gt.classList.toggle("dmk-on",l.骰子),Gt.setAttribute("aria-pressed",String(l.骰子)),X&&X.刷新()});let oe=rt("div","dmk-row");oe.appendChild(rt("span","k","暗骰池")),oe.appendChild(Gt),lt.appendChild(oe),X=On({doc:i,元素:rt,清空:Ue,读池:Hn,掷一轮:ln,订阅骰池:Rn,骰子已开:Re}),lt.appendChild(X.node),lt.appendChild(Un({doc:i,元素:rt,提示:bt,win:t})),k.appendChild(ot),k.appendChild(lt),it.appendChild(k),e.appendChild(it)});function B(){X&&(X.销毁(),X=null),it&&it.parentNode&&it.parentNode.removeChild(it),it=null,ct=null}let U=Nn(function(){l.开&&!y&&!A&&nt()}),ft=Ta(t),Ct=null,jt=null,Pt=0;function Dt(k){A||(y=!k,e.style.display=k?"":"none",k?(M(),l.开&&nt()):l.开?q(!1):B())}function $t(){if(A||Ct)return;let k=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!k||!k.CHAT_CHANGED){Pt<20&&(Pt+=1,jt=setTimeout($t,500));return}try{let ot=eventOn(k.CHAT_CHANGED,function(){if(A)return;let ut=Ta(t);if(ut!==void 0){if(!ft&&ut){ft=ut,Dt(!0);return}ft&&Dt(ut===ft)}});Ct=function(){ot&&typeof ot.stop=="function"&&ot.stop()}}catch{}}$t();let w=typeof window<"u"?window:t,H=function(){A||yt.销毁()};try{w.addEventListener("pagehide",H,{once:!0})}catch{}try{w.addEventListener("unload",H,{once:!0})}catch{}let yt={开:function(){q(!0)},关:function(){q(!1)},切换:function(){q(!l.开)},进入沉浸:b,刷新:nt,状态:l,销毁:function(){if(!A){A=!0;try{U()}catch{}try{clearTimeout(jt),jt=null}catch{}try{Ct&&(Ct(),Ct=null)}catch{}try{clearTimeout(S),g&&t.removeEventListener("resize",g)}catch{}try{t.removeEventListener("mz-shell-close",Y)}catch{}try{t.removeEventListener("mz-theme-change",tt)}catch{}try{t.removeEventListener("mz-mode-change",j)}catch{}try{i.removeEventListener("keydown",mt)}catch{}try{w.removeEventListener("pagehide",H)}catch{}try{w.removeEventListener("unload",H)}catch{}m.关灯箱(),B(),He(),Gr(t,i);try{let k=i.querySelector(".dmk-toast");k&&k.parentNode&&k.parentNode.removeChild(k)}catch{}e.parentNode&&e.parentNode.removeChild(e);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}za=null}}};return t.__DMK_SHELL__=yt,za=yt,Ji(t)==="immersion"&&setTimeout(function(){!A&&!y&&Ji(t)==="immersion"&&b()},0),yt}typeof window<"u"&&typeof document<"u"&&(Ia(),Hr());var Os=Ia;export{Os as default,Ia as 挂载};
