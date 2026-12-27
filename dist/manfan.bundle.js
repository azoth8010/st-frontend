var Ca=Object.defineProperty;var Wt=(t,i,a)=>()=>{if(a)throw a[0];try{return t&&(i=t(t=0)),i}catch(e){throw a=[e],e}};var Ea=(t,i)=>{for(var a in i)Ca(t,a,{get:i[a],enumerable:!0})};function ye(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function wt(t,i){return ye(t)?t:i}function vi(t,i=0){let a=Number(t);return Number.isFinite(a)?a:i}function _e(t,i=""){return typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):i}function ir(t){return Array.isArray(t)?t:[]}function Ma(){try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.getMvuData=="function"){let t=Mvu.getMvuData({type:"message"});if(t&&t.data&&ye(t.data.stat_data))return t.data.stat_data;if(t&&ye(t.stat_data))return t.stat_data}}catch{}try{if(typeof getVariables=="function"){let t=getVariables({type:"message"});if(ye(t)&&ye(t.stat_data))return t.stat_data;if(ye(t))return t}}catch{}return{}}function ar(){let t=Ma(),i=Object.keys(t).length>0,a=wt(t.世界,{}),e=wt(t.玩家,{}),d=wt(wt(t.料理,{}).图鉴,{});return{就绪:i,世界:{时刻:{...nr,...wt(a.时刻,{})},位置:{...rr,...wt(a.位置,{})},深度:a.深度===void 0?"无":a.深度,天气:_e(a.天气),营地:_e(a.营地),成长度:vi(a.成长度,1),迷宫之主:_e(a.迷宫之主,"无"),君主:_e(a.君主,"无"),节点:wt(a.节点,{}),里程碑:wt(a.里程碑,{}),账本:wt(a.账本,{}),传闻:ir(a.传闻).filter(function(p){return typeof p=="string"&&p})},玩家:{身份:{...qa,...wt(e.身份,{})},属性:{...Sa,...wt(e.属性,{})},生命:{...La,...wt(e.生命,{})},金钱:vi(e.金钱,0),欲念:_e(e.欲念),技能:ir(e.技能).filter(ye),装备:{武器:null,防具:null,饰品:null,...wt(e.装备,{})},背包:wt(e.背包,{}),状态:{体虚:!1,异常:{},...wt(e.状态,{})}},人物:wt(t.人物,{}),在场:wt(t.在场,{}),委托:wt(t.委托,{}),料理:{图鉴:{原作:wt(d.原作,{}),原创:wt(d.原创,{})}},饱食度:vi(t.饱食度,0),士气:vi(t.士气,0),GM锐评:_e(t.GM锐评)}}function ki(t){let i=wt(t,nr);return!i.年&&!i.月&&!i.日?"时间未定":i.年+"年"+i.月+"月"+i.日+"日"+(i.时间?" "+i.时间:"")}function or(t){let i=wt(t,{}),a=i.深度,e=wt(i.位置,rr);if(a!=="无"&&a!==void 0){let d=Ze[a]||"第"+a+"层";return(e.小地点||e.小区域||d)+"·"+d}return[e.大区域,e.小区域,e.小地点].filter(Boolean).join("·")||"位置未定"}var La,Sa,qa,nr,rr,Ze,We=Wt(()=>{La={当前HP:0,最大HP:0,当前MP:0,最大MP:0},Sa={体魄:0,敏捷:0,学识:0,洞察:0,意志:0,魅力:0},qa={种族:"",年龄:0,战斗职业:"",生活职业:"",副业:null},nr={年:0,月:0,日:0,时间:""},rr={大区域:"",小区域:"",小地点:""};Ze={1:"第一层",2:"第二层",3:"第三层",4:"第四层",5:"第五层",6:"第六层",7:"第七层",8:"第八层",黄金之乡:"黄金之乡",无:"地面"}});function Ue(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Ci(){try{return Ue().document}catch{return document}}function jt(){return ar()}function vt(t){try{let i=Ci();(!Pt||!Pt.isConnected)&&(Pt=i.createElement("div"),Pt.className="dmk-toast",Pt.setAttribute("role","status"),Pt.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,90vw);padding:9px 14px;border-radius:4px;background:#352722;color:#f9f1df;border:1px solid #8c5a2b;font:13px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)",i.body.appendChild(Pt)),Pt.textContent=String(t),clearTimeout(sr),sr=setTimeout(function(){Pt&&Pt.parentNode&&Pt.parentNode.removeChild(Pt),Pt=null},2600)}catch{}}function Ne(t,i){let a=i||{},e=String(t||"").trim();if(!e)return!1;try{let p=Ci().querySelector("#send_textarea");if(!p)return lr(e,"没找到输入框，已复制文本");let r=String(p.value||"").replace(/\s+$/,"");p.value=r?r+`
`+e:e;try{p.dispatchEvent(new(Ue().Event||Event)("input",{bubbles:!0}))}catch{}try{p.focus()}catch{}try{p.setSelectionRange(p.value.length,p.value.length)}catch{}return vt(a.提示||"已填进输入框，检查后按发送"),!0}catch{return lr(e,"无法写入输入框，已复制文本")}}function lr(t,i){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t),vt(i),!0}catch{}return vt("无法写入输入框，也无法复制；请手动输入"),!1}function on(t,i){let a=Date.now(),e=i===void 0?600:i;return an[t]&&a-an[t]<e?!1:(an[t]=a,!0)}function dr(){let t=new Set,i=[],a=function(e){e&&!t.has(e)&&(t.add(e),i.push(e))};return Object.keys(wi).forEach(function(e){a(wi[e])}),a("宝藏虫零食"),a("红龙餐"),i}function _a(t){let i=String(t||"").trim().replace(/[（(][^）)]*[）)]$/g,"").trim();if(!i)return"";if(yi.has(i))return i;if(je[i])return je[i];let a=i.replace(za,"").trim();if(a&&a!==i){if(i=a,yi.has(i))return i;if(je[i])return je[i]}let e=i.replace(Ta,"").trim();return e&&yi.has(e)?e:e&&je[e]?je[e]:i}function pr(t,i){let a=_a(t);return Aa.has(a)?"宝藏虫零食":a==="红龙"?"红龙餐":wi[a+"|"+i]||null}function cr(t){let i=t||{},a=String(i.主材||"").trim(),e=String(i.做法||"").trim(),d=(i.辅材||[]).filter(Boolean),p=Object.keys(i.消耗||{}).map(function(P){return P+"×"+i.消耗[P]});if(!a||!e||!p.length)return"";let r=pr(a,e);return"〔料理｜"+(r||e+a)+"｜"+(r?"原作":"原创")+"｜主材 "+a+"｜做法 "+e+"｜辅材 "+(d.length?d.join("、"):"无")+"｜消耗 "+p.join("、")+"〕"}function mr(t,i){let a=[],e=Object.create(null),d=i||[],p=d.includes("烤");return(t||[]).forEach(function(r){d.forEach(function(E){let P=pr(r,E);if(P&&!e[P]){e[P]=1;let o=p&&(P==="宝藏虫零食"||P==="红龙餐")?"烤":E;a.push({菜名:P,主材:r,做法:o})}})}),a}function fr(t){let i=String(t||"").trim();return i?"我前往"+i+"。":""}function Ei(t){let i=[],a=0,e=function(){clearTimeout(a),a=setTimeout(function(){try{t()}catch{}},80)};try{let d=Ue();if(typeof eventOn=="function"&&d.tavern_events){let p=d.tavern_events;["MESSAGE_RECEIVED","CHAT_CHANGED","MESSAGE_UPDATED"].forEach(function(r){if(p[r]){let E=eventOn(p[r],e);i.push(function(){E&&typeof E.stop=="function"&&E.stop()})}})}typeof Mvu<"u"&&Mvu&&Mvu.events&&typeof eventOn=="function"&&["VARIABLE_UPDATE_ENDED","VARIABLE_INITIALIZED"].forEach(function(p){if(Mvu.events[p]){let r=eventOn(Mvu.events[p],e);i.push(function(){r&&typeof r.stop=="function"&&r.stop()})}})}catch{}return function(){clearTimeout(a),i.forEach(function(d){try{d()}catch{}})}}function we(t,i,a){t&&(a&&!t.getAttribute("aria-label")&&t.setAttribute("aria-label",a),t.addEventListener("click",function(e){i(e,t)}),t.addEventListener("keydown",function(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i(e,t))}))}var Pt,sr,an,Aa,wi,fe,yi,je,za,Ta,Qe=Wt(()=>{We();Pt=null,sr=0;an=Object.create(null);Aa=new Set(["宝物虫","珍珠蜈蚣","硬币虫"]),wi={"大蝎子|煮":"大蝎子与走路菇水炊","走路菇|烤":"烤走路菇","食人植物|烤":"食人植物果实塔","巴西利斯克|烤":"烤巴西利斯克","曼德拉草|煎":"曼德拉草与巴西利斯克欧姆蛋","曼德拉草|炸":"曼德拉草炸什锦","大蝙蝠|炸":"大蝙蝠天妇罗","巨魔像菜园蔬菜|凉拌":"巨魔像菜园蔬菜午餐","豆与根菜|煮":"掠夺蔬菜与鸡肉卷心菜煮","圣水|生食":"除灵雪酪","宝箱怪|煮":"盐煮宝箱怪","水栖马|烤":"烤水栖马","触手|炒":"触手团子","触手|炖":"触手与水栖马炖菜","谷物|煮":"随性谷物粥","鸡蛇|煮":"鸡蛇与树精芽酸菜","鹰身女妖蛋|煮":"灵魂班尼迪克蛋","鸡蛇|烤":"石烤鸡蛇蛋安卡克","圣水|煮":"特制无国籍风圣水","冰魔像|蒸":"冰魔像咸味蛋奶黄","曼德拉草|煮":"蜜饯曼德拉草","面团|炸":"变形怪饺子","鹰马|炖":"鹰马汤","腌肉|生食":"冒险者便携套餐"},fe=["煮","烤","煎","炸","炒","炖","蒸","凉拌","生食"];yi=new Set(["宝物虫","珍珠蜈蚣","硬币虫","红龙"]);Object.keys(wi).forEach(function(t){yi.add(t.split("|")[0])});je={炎龙:"红龙",炎龙肉:"红龙",炎龙排:"红龙",红龙排:"红龙",红龙肉:"红龙",红龙腿:"红龙",大蝎子肉:"大蝎子",大蝎子尾:"大蝎子",蝎子肉:"大蝎子",食人植物果实:"食人植物",食人植物果:"食人植物",巴西利斯克肉:"巴西利斯克",巴西利斯克腿:"巴西利斯克",曼德拉草根:"曼德拉草",曼德拉草茎:"曼德拉草",大蝙蝠肉:"大蝙蝠",大蝙蝠翅:"大蝙蝠",巨魔像菜园:"巨魔像菜园蔬菜",魔像菜园蔬菜:"巨魔像菜园蔬菜",菜园蔬菜:"巨魔像菜园蔬菜",宝箱怪肉:"宝箱怪",宝箱怪蟹肉:"宝箱怪",水栖马肉:"水栖马",水栖马肝:"水栖马",触手怪:"触手",触手肉:"触手",触手怪的触手:"触手",触手怪触手:"触手",鸡蛇肉:"鸡蛇",鸡蛇蛋:"鸡蛇",鸡蛇的蛋:"鸡蛇",鹰身女妖的蛋:"鹰身女妖蛋",冰魔像的鱼:"冰魔像",冰魔像鱼:"冰魔像",鹰马肉:"鹰马",大麦:"谷物",随性谷物:"谷物",干肉:"腌肉",肉干:"腌肉",风干肉:"腌肉",咸肉:"腌肉",除灵圣水:"圣水",变形怪面团:"面团"},za=/^(?:已处理|未处理|处理好的|晒干的|风干的|腌制的|腐败的|新鲜的|生)(?:的)?/,Ta=/(?:的)?(?:肉干|果实|肉|排|腿|肝|尾|爪|块|条|片|丁|末|干|果|根|茎|芽|蛋|鱼|壳|翅)$/});function pn(){try{if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return typeof window<"u"?window:globalThis}function xr(t){try{let i=t&&t.SillyTavern,a=i&&typeof i.getContext=="function"?i.getContext():null;if(!a)return;if(a.groupId!=null&&a.groupId!=="")return"group:"+String(a.groupId);let e=a.characterId;if(e==null||e==="")return null;let d=a.characters,p=(Array.isArray(d)||d)&&d[e];return p&&p.avatar?"char:"+String(p.avatar):"charId:"+String(e)}catch{return}}function ur(){let t=xr(pn());return t===void 0?!0:!Be&&t?(Be=t,!0):Be?t===Be:!0}function br(){try{return typeof getVariables!="function"?{}:getVariables({type:"chat"})||{}}catch{return{}}}function vr(t){try{return typeof insertOrAssignVariables!="function"?!1:(insertOrAssignVariables(t,{type:"chat"}),!0)}catch{return!1}}function cn(){let t=br()[gr];return Object.assign({},ja,t&&typeof t=="object"?t:{})}function He(){return!!cn().enabled}function Mi(t){let i=cn();return vr({[gr]:Object.assign({},i,{enabled:!!t})}),t||Je(),mn(),!!t}function Ai(){let t=br()[hr];return t&&Array.isArray(t.rolls)?t:null}function Na(t){try{let i=new Uint32Array(1);return(globalThis.crypto||window.crypto).getRandomValues(i),i[0]%t+1}catch{return Math.floor(Math.random()*t)+1}}function Ba(t,i){let a=[];for(let e=0;e<t;e++)a.push(Na(i));return a}function Ia(t,i){let a=t.map((e,d)=>"骰"+(d+1)+":"+e).join(", ");return`
<system_rng_mechanism>
[本轮暗骰池 D`+i+" × "+t.length+"：{ "+a+` }]
1. 只在本轮使用，从骰1开始顺序取用，不得顺延上一轮。
2. 每次判定必须报出取用的骰号与数值，例如「骰2=41 ≤ 55，成功」。
3. 骰值耗尽即停止判定，改为纯叙述，不要编造数字。
4. 没有触发判定的轮次不要消耗骰子。
</system_rng_mechanism>`}function Ha(t,i){if(typeof injectPrompts!="function")return!1;try{typeof uninjectPrompts=="function"&&uninjectPrompts([sn])}catch{}try{return injectPrompts([{id:sn,position:"in_chat",depth:0,role:"system",content:Ia(t,i),should_scan:!1}],{once:!0}),!0}catch{return!1}}function Je(){try{typeof uninjectPrompts=="function"&&uninjectPrompts([sn])}catch{}}function ti(){let t=cn();if(!t.enabled)return null;let i=Ba(t.count,t.faces);return vr({[hr]:{rolls:i,faces:t.faces,at:Date.now()}}),Ha(i,t.faces),mn(),i}function zi(t){return Si.push(t),function(){Si=Si.filter(i=>i!==t)}}function mn(){Si.forEach(t=>{try{t()}catch{}})}function Ie(){if(dn.forEach(t=>{try{t()}catch{}}),dn=[],qi){try{qi()}catch{}qi=null}Je(),Be=null,ln=!1}function kr(){if(ln)return Ie;ln=!0,Be=xr(pn());let t=pn(),i=typeof tavern_events<"u"&&tavern_events||t&&t.tavern_events;if(typeof eventOn!="function"||!i)return console.warn("[迷宫饭·骰子] 事件不可用，骰池不会自动掷；可手动调用 掷一轮()"),Ie;function a(p){p&&typeof p.stop=="function"&&dn.push(()=>p.stop())}if(i.MESSAGE_SENT)try{let p=typeof eventMakeFirst=="function"?eventMakeFirst:eventOn;a(p(i.MESSAGE_SENT,function(){if(!ur()){Je();return}ti()}))}catch(p){console.warn("[迷宫饭·骰子] 绑 MESSAGE_SENT 失败",p)}if(i.GENERATION_ENDED)try{a(eventOn(i.GENERATION_ENDED,Je))}catch{}if(i.CHAT_CHANGED)try{a(eventOn(i.CHAT_CHANGED,function(){Je(),ur()&&mn()}))}catch{}let e=typeof window<"u"?window:t,d=function(){Ie()};try{e.addEventListener("pagehide",d,{once:!0})}catch{}try{e.addEventListener("unload",d,{once:!0})}catch{}return qi=function(){try{e.removeEventListener("pagehide",d)}catch{}try{e.removeEventListener("unload",d)}catch{}},Ie}var gr,hr,sn,ja,ln,Si,Be,dn,qi,fn=Wt(()=>{gr="dice_lite_config",hr="dice_lite_pool",sn="dmk-dice-pool",ja={enabled:!0,faces:100,count:16},ln=!1,Si=[],Be=null,dn=[],qi=null});function Er(t){if(!(!t||!t.head))try{let i=t.getElementById(yr);if(i){i.textContent!==un&&(i.textContent=un);return}let a=t.createElement("style");a.id=yr,a.textContent=un,t.head.appendChild(a)}catch{}}function Ra(t){try{return t.localStorage.getItem(Da)==="dark"?"dark":"light"}catch{return"light"}}function Oa(){let t=jt()||{},i=t.世界&&t.世界.位置||{},a=String(i.小地点||"").trim();return a?"就在「"+a+"」扎营休整。":"就地扎营休整。"}function gn(t){let i=Oa();return typeof t=="function"?(t(i,"已填入扎营行动，可按需补充后发送"),i):(Ne(i,{提示:"已填入扎营行动，可按需补充后发送"}),i)}function Pa(t){try{let i=t&&t.crypto||(typeof crypto<"u"?crypto:null);if(i&&typeof i.getRandomValues=="function"){let a=new Uint32Array(1);return i.getRandomValues(a),a[0]%100+1}}catch{}return Math.floor(Math.random()*100)+1}function wr(t){return t===100?"00":String(t).padStart(2,"0")}function $a(t){return t<=5?{cls:"is-crit",text:"★ 大成功",color:"var(--qa-crit-tag)"}:t>=96?{cls:"is-fumble",text:"大失败",color:"#fff5f6"}:{cls:"",text:"已落定",color:"var(--qa-muted)"}}function Zt(t,i,a){let e=t.createElementNS?t.createElementNS("http://www.w3.org/2000/svg",i):t.createElement(i);return a&&Object.keys(a).forEach(function(d){e.setAttribute(d,String(a[d]))}),e}function Cr(t){let i=Zt(t,"svg",{class:"qa-die-svg",viewBox:"0 0 84 84","aria-hidden":"true"});return i.appendChild(Zt(t,"polygon",{class:"qa-d10-ul",points:"42,4 22,39 7,46 11,28"})),i.appendChild(Zt(t,"polygon",{class:"qa-d10-ur",points:"42,4 73,28 77,46 62,39"})),i.appendChild(Zt(t,"polygon",{class:"qa-d10-ll",points:"22,39 42,57 42,80 7,46"})),i.appendChild(Zt(t,"polygon",{class:"qa-d10-lr",points:"62,39 77,46 42,80 42,57"})),i.appendChild(Zt(t,"polygon",{class:"qa-d10-front",points:"42,4 62,39 42,57 22,39"})),i.appendChild(Zt(t,"polyline",{class:"qa-d10-hi",points:"24,38 42,7 60,38"})),i.appendChild(Zt(t,"polygon",{class:"qa-d10-outline",points:"42,4 73,28 77,46 42,80 7,46 11,28"})),i}function Fa(t){let i=Zt(t,"svg",{class:"qa-rays",viewBox:"0 0 120 120","aria-hidden":"true"}),a=Zt(t,"g",{stroke:"#e2a832","stroke-width":"2","stroke-linecap":"round"});return[["60","2","60","16"],["60","104","60","118"],["2","60","16","60"],["104","60","118","60"],["19","19","29","29"],["91","91","101","101"],["101","19","91","29"],["29","91","19","101"]].forEach(function(e){a.appendChild(Zt(t,"line",{x1:e[0],y1:e[1],x2:e[2],y2:e[3]}))}),i.appendChild(a),i}function ue(t){if(typeof Ti=="function"){let i=Ti;Ti=null;try{i()}catch{}}try{let i=t&&t.getElementById?t.getElementById(D):null;i&&i.parentNode&&i.parentNode.removeChild(i)}catch{}}function hn(t,i,a){let e=a||{},d=t||Ci(),p=i||Ue();Er(d),ue(d);let r=d.createElement("div");r.id=D,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","投掷 D100"),r.setAttribute("data-theme",e.主题||Ra(p));let E=d.createElement("div");E.className="qa-slip";let P=d.createElement("div");P.className="qa-sheen",E.appendChild(P);let o=d.createElement("div");o.className="qa-hd";let j=d.createElement("div");j.style.cssText="display:flex;align-items:center;gap:8px";let $=d.createElement("span");$.className="qa-badge",$.textContent="D100";let ft=d.createElement("span");ft.className="qa-tag",ft.textContent="掷出中…",j.appendChild($),j.appendChild(ft);let pt=d.createElement("button");pt.type="button",pt.className="qa-close",pt.setAttribute("aria-label","关闭"),pt.textContent="×",o.appendChild(j),o.appendChild(pt),E.appendChild(o);let st=d.createElement("div");st.className="qa-stage",st.title="点击可跳过动画直接定格",st.appendChild(Fa(d));let Z=d.createElement("div");Z.className="qa-die-wrap";let lt=Cr(d),nt=d.createElement("span");nt.className="qa-die-num",nt.textContent="0",Z.appendChild(lt),Z.appendChild(nt);let V=d.createElement("div");V.className="qa-die-wrap";let W=Cr(d),f=d.createElement("span");f.className="qa-die-num",f.textContent="0",V.appendChild(W),V.appendChild(f),st.appendChild(Z),st.appendChild(V),E.appendChild(st);let m=d.createElement("div");m.className="qa-ft";let N=d.createElement("span");N.className="qa-hint",N.textContent="点骰面可跳过";let C=d.createElement("div");C.className="qa-acts";let T=d.createElement("button");T.type="button",T.className="qa-btn",T.textContent="填入";let I=d.createElement("button");I.type="button",I.className="qa-btn is-pri",I.textContent="再掷",C.appendChild(T),C.appendChild(I),m.appendChild(N),m.appendChild(C),E.appendChild(m),r.appendChild(E),d.body.appendChild(r);let B=0,H=0,Y=[],h=null,S=!1,y=100,w="00",v=(()=>{try{return!!(p.matchMedia&&p.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}})(),F=typeof p.setTimeout=="function"?p.setTimeout.bind(p):setTimeout,U=typeof p.clearTimeout=="function"?p.clearTimeout.bind(p):clearTimeout;function ut(){if(typeof p.cancelAnimationFrame=="function"){if(B)try{p.cancelAnimationFrame(B)}catch{}if(H)try{p.cancelAnimationFrame(H)}catch{}}if(B=0,H=0,Y.forEach(function(A){try{U(A)}catch{}}),Y=[],h){try{typeof lt.removeEventListener=="function"&&lt.removeEventListener("animationend",h)}catch{}h=null}}function Q(A){ut(),S=!1;let G=wr(A);w=G,Z.classList.remove("spin-l"),V.classList.remove("spin-r"),nt.textContent=G[0],f.textContent=G[1];let q=$a(A);E.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),q.cls&&E.classList.add(q.cls);let _=q.cls==="is-fumble"?"anim-nudge":"anim-settle";typeof p.requestAnimationFrame=="function"?p.requestAnimationFrame(function(){E.classList.add(_)}):E.classList.add(_),ft.textContent=q.text,ft.style.color=q.color,N.textContent="结果："+G+(A===100?"（视作 100）":"")}function J(){ut(),y=Pa(p);let A=wr(y);if(E.classList.remove("is-crit","is-fumble","anim-settle","anim-nudge"),Z.classList.remove("spin-l"),V.classList.remove("spin-r"),v||typeof p.requestAnimationFrame!="function"){Q(y);return}S=!0,ft.textContent="掷出中…",ft.style.color="var(--qa-cyan)",N.textContent="点骰面可跳过",B=p.requestAnimationFrame(function(){B=0,H=p.requestAnimationFrame(function(){if(H=0,!!S){Z.classList.add("spin-l"),V.classList.add("spin-r"),[55,125,205,295].forEach(function(G){Y.push(F(function(){S&&(nt.textContent=String(Math.floor(Math.random()*10)),f.textContent=String(Math.floor(Math.random()*10)))},G))}),Y.push(F(function(){S&&(nt.textContent=A[0],f.textContent=A[1])},390)),h=function(){S&&Q(y)};try{typeof lt.addEventListener=="function"&&lt.addEventListener("animationend",h)}catch{}Y.push(F(function(){S&&Q(y)},690))}})})}function X(){ue(d)}let ct=function(A){A.key==="Escape"&&(A.stopPropagation(),X())};try{d.addEventListener("keydown",ct)}catch{}return r.addEventListener("click",function(A){A.target===r&&X()}),pt.addEventListener("click",X),st.addEventListener("click",function(){S&&Q(y)}),I.addEventListener("click",J),T.addEventListener("click",function(){S&&Q(y);let A="（自掷 D100 = "+w+"）";typeof e.填入=="function"?e.填入(A,"已填入自掷结果："+w):Ne(A,{提示:"已填入自掷结果："+w}),X()}),Ti=function(){ut();try{d.removeEventListener("keydown",ct)}catch{}r.parentNode&&r.parentNode.removeChild(r)},J(),{关:X,重掷:J}}function _i({doc:t,元素:i,清空:a,读池:e,掷一轮:d,订阅骰池:p,骰子已开:r}){Er(t);let E=i("div","dmk-pool-box"),P=i("div","dmk-pool-hd"),o=i("small"),j=i("button","dmk-pool-reroll","重摇本轮骰池");j.type="button",P.appendChild(o),P.appendChild(j),E.appendChild(P);let $=i("div");E.appendChild($);function ft(){a($);let st=typeof r=="function"?!!r():!0;if(j.disabled=!st,!st){o.textContent="暗骰池已关闭",$.appendChild(i("div","dmk-pool-empty","开启后每轮发送自动生成 D100 × 16 暗骰池。"));return}let Z=typeof e=="function"?e():null,lt=Z&&Array.isArray(Z.rolls)?Z.rolls:[];if(!lt.length){o.textContent="本轮尚未生成",$.appendChild(i("div","dmk-pool-empty","发送消息后自动掷，也可点右上重摇。"));return}o.textContent="本轮 D"+(Z.faces||100)+" × "+lt.length+"（只读）";let nt=i("div","dmk-pool-grid");lt.forEach(function(V,W){let f=i("div","dmk-pool-cell");f.appendChild(i("span",null,"骰"+(W+1))),f.appendChild(i("b",null,String(V))),nt.appendChild(f)}),$.appendChild(nt)}j.addEventListener("click",function(){let st=typeof d=="function"?d():null;ft(),vt(st?"已重摇本轮 D100 暗骰池":"暗骰池已关闭，未重摇")}),ft();let pt=typeof p=="function"?p(ft):function(){};return{node:E,刷新:ft,销毁:function(){try{pt()}catch{}}}}function ji(t,i){if(t)try{t.__DMK_ACTIONS__={扎营:function(){return gn()},投掷:function(){return hn(i,t)}}}catch{}}function Lr(t,i){ue(i);try{t&&t.__DMK_ACTIONS__&&delete t.__DMK_ACTIONS__}catch{}}var D,yr,Da,un,Ti,xn=Wt(()=>{Qe();D="dmk-d100-pop",yr="dmk-quick-actions-css",Da="dmk:theme",un=`
#${D}{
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
#${D}[data-theme="dark"]{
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
#${D} *{box-sizing:border-box}
#${D} .qa-slip{
  position:relative;width:min(324px,92vw);padding:14px 20px 15px;
  background:var(--qa-card);color:var(--qa-ink);
  border:1.5px solid var(--qa-die-stroke);
  box-shadow:var(--qa-shadow);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
  overflow:hidden;
}
#${D} .qa-slip.is-crit{
  border-color:var(--qa-gold);
  background:var(--qa-gold-bg);
  box-shadow:5px 5px 0 var(--qa-gold);
  --qa-d10-front:#fcecb8;--qa-d10-ul:#f3da8c;--qa-d10-ur:#e9c96c;
  --qa-d10-ll:#dab44f;--qa-d10-lr:#c99d36;--qa-die-stroke:#7d5207;
}
#${D}[data-theme="dark"] .qa-slip.is-crit{
  --qa-d10-front:#5e4411;--qa-d10-ul:#4d370c;--qa-d10-ur:#412e09;
  --qa-d10-ll:#342407;--qa-d10-lr:#271a05;--qa-die-stroke:#e8b84b;
}
#${D} .qa-slip.is-fumble{
  border-color:#2b2e33;
  background:var(--qa-fumble-bg);
  color:var(--qa-fumble-ink);
  box-shadow:5px 5px 0 rgba(43,46,51,.48);
  --qa-d10-front:#801c2a;--qa-d10-ul:#6d1623;--qa-d10-ur:#5e121e;
  --qa-d10-ll:#4d0e18;--qa-d10-lr:#3d0a12;--qa-die-stroke:#2b2e33;
}
#${D}[data-theme="dark"] .qa-slip.is-fumble{
  --qa-die-stroke:#ffd2d9;
}
#${D} .qa-sheen{
  position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 35%,rgba(226,168,50,.22) 50%,transparent 65%);
  transform:translateX(-110%);
}
#${D} .qa-slip.is-crit .qa-sheen{animation:qaSheen .55s ease-out forwards}
@keyframes qaSheen{0%{opacity:1;transform:translateX(-100%)}100%{opacity:0;transform:translateX(110%)}}
@keyframes qaSettle{0%{transform:scale(1.06)}55%{transform:scale(.99)}100%{transform:scale(1)}}
@keyframes qaNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}55%{transform:translateX(2px)}80%{transform:translateX(-1px)}}
@keyframes qaRays{0%{opacity:0;transform:scale(.85)}40%{opacity:.42;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
#${D} .qa-slip.anim-settle{animation:qaSettle .2s ease-out both}
#${D} .qa-slip.anim-nudge{animation:qaNudge .24s ease-out both}
#${D} .qa-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#${D} .qa-badge{
  padding:2px 10px 2px 8px;background:var(--qa-head);color:var(--qa-head-ink);
  font:800 11px/1.4 Georgia,"Noto Serif SC",serif;letter-spacing:.14em;
  clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#${D} .qa-slip.is-fumble .qa-badge{background:#2b2e33;color:#f7d5d9}
#${D} .qa-tag{font:700 12px/1.2 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--qa-muted)}
#${D} .qa-close{
  width:26px;height:26px;border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 14px/1 sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;
}
#${D} .qa-stage{
  position:relative;display:flex;align-items:center;justify-content:center;gap:16px;
  min-height:102px;cursor:pointer;user-select:none;
}
#${D} .qa-rays{position:absolute;width:128px;height:128px;pointer-events:none;opacity:0}
#${D} .qa-slip.is-crit .qa-rays{animation:qaRays .55s ease-out forwards}
#${D} .qa-die-wrap{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;contain:layout style}
#${D} .qa-die-svg{position:relative;z-index:1;width:76px;height:76px;display:block;overflow:visible;transform-origin:center center;will-change:transform;backface-visibility:hidden;transform:translate3d(0,0,0)}
#${D} .qa-d10-front{fill:var(--qa-d10-front);stroke:var(--qa-die-stroke);stroke-width:1.35;stroke-linejoin:round}
#${D} .qa-d10-ul{fill:var(--qa-d10-ul);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${D} .qa-d10-ur{fill:var(--qa-d10-ur);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${D} .qa-d10-ll{fill:var(--qa-d10-ll);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${D} .qa-d10-lr{fill:var(--qa-d10-lr);stroke:var(--qa-die-stroke);stroke-width:1.25;stroke-linejoin:round}
#${D} .qa-d10-hi{fill:none;stroke:var(--qa-d10-hi);stroke-width:1.1;stroke-linecap:round}
#${D} .qa-d10-outline{fill:none;stroke:var(--qa-die-stroke);stroke-width:2.1;stroke-linejoin:round}
#${D} .qa-die-num{
  position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;
  padding-bottom:9px;
  font:900 italic 23px/1 Georgia,"Noto Serif SC",serif;font-variant-numeric:tabular-nums;
  color:var(--qa-ink);pointer-events:none;will-change:transform,opacity;
}
#${D} .qa-slip.is-crit .qa-die-num{color:#543400}
#${D}[data-theme="dark"] .qa-slip.is-crit .qa-die-num{color:#fff0be}
#${D} .qa-slip.is-fumble .qa-die-num{color:#fff5f6}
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
#${D} .qa-die-wrap.spin-l .qa-die-svg{animation:qaSpinSvgL 640ms cubic-bezier(.18,.88,.32,1) both}
#${D} .qa-die-wrap.spin-r .qa-die-svg{animation:qaSpinSvgR 640ms cubic-bezier(.18,.88,.32,1) both}
#${D} .qa-die-wrap.spin-l .qa-die-num,
#${D} .qa-die-wrap.spin-r .qa-die-num{animation:qaNumHop 640ms cubic-bezier(.18,.88,.32,1) both}
#${D} .qa-ft{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin-top:10px;padding-top:9px;border-top:1px solid var(--qa-line);
}
#${D} .qa-hint{font:11.5px/1.3 sans-serif;color:var(--qa-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${D} .qa-slip.is-crit .qa-hint{color:var(--qa-crit-tag)}
#${D} .qa-slip.is-fumble .qa-hint{color:#ffd6dc}
#${D} .qa-acts{display:flex;gap:6px;flex:0 0 auto}
#${D} .qa-btn{
  border:1px solid var(--qa-line);background:transparent;color:inherit;
  font:700 12px/1 sans-serif;padding:6px 10px;cursor:pointer;white-space:nowrap;
}
#${D} .qa-btn.is-pri{
  border:0;background:var(--qa-crimson);color:#fff8f5;padding:6px 12px;
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#${D} .qa-slip.is-fumble .qa-btn.is-pri{background:#2b2e33;color:#fff}
#${D} .qa-slip.is-crit .qa-btn.is-pri{background:#7d5207;color:#fff7dc}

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
  #${D} .qa-slip,#${D} .qa-sheen,#${D} .qa-rays,
  #${D} .qa-die-svg,#${D} .qa-die-num{animation:none !important;transition:none !important}
}
`;Ti=null});function bn(t,i=0){return/^https?:\/\//.test(t)?t:(Sr[i]||Sr[0])+t}function Bi(t){let i=Ni[String(t||"").trim()];return!i||!Ga.has(i)?null:De+"file/manfan/"+i+".webp"}function ei(t){let i=qr[String(t||"").trim()];return i?De+"file/manfan/"+i+"-s.webp":null}function ii(t){let i=qr[String(t||"").trim()];return i?De+"file/manfan/"+i+".webp":null}var De,Sr,ie,Ni,Ga,qr,ni=Wt(()=>{De="https://cloudflare-imgbed-6au.pages.dev/",Sr=[De];ie={世界:{路径:"file/manfan/world-s.webp",备用:["file/manfan/world.webp","file/manfan/world.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630897656_world.png"],宽:1448,高:1086,比:1.333,节点:[{id:"北方大陆",x:54.7,y:13.7,半:46,注:"大半是极寒的冰天雪地与山川，一半以上被无尽的雪覆盖。居民多数为以长身人为首的短寿种，人口不多，聚落少。主要迷宫：不明。"},{id:"北中央大陆",x:32,y:27.3,半:40,注:"最大的精灵国家，西方精灵的王都，金丝雀的根据地，由 372 岁的精灵女王统治，是最宜居的地区。精灵占八成、其他种族两成。这里的精灵被称为「西方精灵」，对魔法秘密极保护。主要迷宫：中央监视塔。"},{id:"西方大陆",x:11,y:47.2,半:38,注:"经历古代战争留下最深创伤的地区，魔物多、破败的迷宫遗迹多，幅员辽阔但宜居地少。居民多为强壮的短寿种和亚人，领地纠纷不断。精灵文化在这里影响力很强。主要迷宫：乌塔亚的迷宫、龙的巢穴。"},{id:"南中央大陆",x:35.6,y:60.5,半:42,注:"第二大的精灵国家。两个精灵国家有同盟关系，却称不上友好。与北中央大陆相比，移民更多、更为混乱，精灵的规矩和移民的现实互相拉扯。主要迷宫：不明。"},{id:"南方大陆",x:56.1,y:84.3,半:46,注:"矮人诸国、地精聚落。最大的矮人都市所在地。矮人族、地精的国家通常是向下建造而不是向外建造，最内层非常深。战争频繁，边境争端永无止境。主要迷宫：不明。"},{id:"东方大陆",x:89.9,y:42.3,半:42,注:"最大的地精国家 + 最大的半身人国家的所在地。居民以矮人、地精为主，近期涌入了大量来自北方大陆和东方群岛的短寿种——多文化、多民族、各国人聚居。主要迷宫：布德竖坑、布鲁德迷宫群、夜啼之塔。"},{id:"东方群岛",x:88.5,y:73,半:30,注:"东南方海域的群岛，陆地带状分布。居民基本都是短寿种，长寿种按协议不干涉这里，几乎没受古代战争影响，也没有魔物、迷宫的麻烦。食物接近传统日本料理。这里的人类只指长身人，其他种族都不算人类——与「以骨骼数分人类/亚人」的大陆不同。没有迷宫。"},{id:"岛",x:63.8,y:46.5,半:34,注:"属于东方大陆卡卡布鲁德南部。过去是西方精灵从矮人手中夺来的领地，由精灵王赐予给人类。矮人、精灵、长身人一代又一代的各种族岛主给这个岛屿取过许多名字，这些名字都在时间中风化了，人们现在只把它称为「岛」。主要迷宫：黄金国迷宫。"}]},迷宫:{路径:"file/manfan/maze-s.webp",备用:["file/manfan/maze.webp","file/manfan/maze.png","https://cloudflare-imgbed-6au.pages.dev/file/manfan/1794630909064_maze.png"],宽:1280,高:1920,比:.667,层带:[{深度:1,y0:1.3,y1:11.56,中:6.43,名:"新手广场",魔物:"史莱姆、大蝎子、走路菇"},{深度:2,y0:11.56,y1:22.66,中:17.11,名:"尖塔之森",魔物:"大蝙蝠、巴西利斯克、曼德拉草、移动铠甲、食人植物"},{深度:3,y0:22.66,y1:33.75,中:28.2,名:"黄金城入口",魔物:"丧尸、宝物虫、宝箱怪、巨魔像、恶灵、活画、骷髅"},{深度:4,y0:33.75,y1:44.84,中:39.3,名:"湖",魔物:"人鱼、克拉肯、刃鱼、大海蛇、大青蛙、寄生虫、触手怪、水元素（温蒂妮）、水栖马、鱼人"},{深度:5,y0:44.84,y1:55.94,中:50.39,名:"城下町",魔物:"变形怪、变身菇、哈耳庇厄、恐狼、树精、梦魇、植物羊、石像鬼、红龙、迷宫清道夫、魔狼、鸡蛇"},{深度:6,y0:55.94,y1:67.03,中:61.48,名:"地下水道",魔物:"冰巨魔像、霜蜕、暖脉虫、霜肺苔"},{深度:"黄金之乡",y0:67.03,y1:78.13,中:72.58,名:"黄金之乡",魔物:"弥诺陶洛斯、独角兽"},{深度:7,y0:78.13,y1:89.22,中:83.67,名:"古代矮人都市",魔物:"不死鸟、东方龙、利维坦、双角兽、双足龙、杜拉汉、白龙、绿龙、蠕虫、阿里阿德涅大蜘蛛、魅魔、铜喉"},{深度:8,y0:89.22,y1:100,中:94.61,名:"希斯路之家",魔物:"杀手兔、恶魔（翼狮）、奇美拉、究极最强魔物、魔术师之眼"}]}},Ni={莱欧斯:"laios","莱欧斯·托登":"laios",莱奥斯:"laios",玛露希尔:"marcille","玛露希尔·多纳托":"marcille",玛露西尔:"marcille",马鹿:"marcille",齐尔查克:"chilchuck","齐尔查克·蒂姆兹":"chilchuck",奇尔查克:"chilchuck",森西:"senshi",先西:"senshi",法琳:"falin","法琳·托登":"falin",伊津津美:"izutsumi",马醉木:"izutsumi",莞苞:"izutsumi",娜玛莉:"namari",修洛:"shuro",半本俊朗:"shuro",俊朗:"shuro",剑助:"kensuke",卡布尔:"kabru",喀布尔:"kabru",铃夏:"rinsha","铃夏·法娜":"rinsha",林夏:"rinsha",米克贝尔:"mickbell","米克贝尔·托马兹":"mickbell",小黑:"kuro",黑子:"kuro",戴阿:"daya",戴娅:"daya",霍尔姆:"holm","霍尔姆·克兰诺姆":"holm",坦斯:"tansu","坦斯·弗洛卡":"tansu",雅恩:"yarn","雅恩·弗洛卡":"yarn",卡卡:"kaka",琪琪:"kiki",多尼:"doni",菲奥妮露:"fionil",米斯伦:"mithrun",西丝席思:"cithis",芙蕾琪:"fleki",黎希恩:"lycion",欧塔:"otta",帕塔朵:"pattadol",芙拉梅拉:"flamela",米尔西莉露:"milsiril",希斯路:"thistle",狂乱的魔法师:"thistle",迪尔加路:"delgal","迪尔加路·梅利尼":"delgal",亚阿多:"yaad","亚阿多·梅利尼":"yaad",翼狮:"winged-lion",祖恩:"zon",宗恩:"zon",莉多:"leed",黎德:"leed",犬蓼:"inutade",希若希:"inutade",飞燕:"hien",名香:"hien",舞鹤:"maizuru",红千鸟:"benichidori",吉林:"gillin",布里甘:"brigan",布里坎:"brigan",英帕:"invar",印巴:"invar",图坦:"totan",兜坦:"totan",奴鲁:"null","奴鲁·米尔切恩":"null",努鲁:"null",丹丹:"dandan",瓦恩兹:"wanz",阿西比雅:"asibia",梅尔杰克:"mayjack",芙兰托姆:"fullertom",帕克帕蒂:"packpatty",多纳托:"donato",希梅雅:"elf-queen",精灵女王:"elf-queen",岛主:"island-lord",里岛主:"inner-island-lord"},Ga=new Set(["laios","marcille","chilchuck","senshi","falin","izutsumi","namari","shuro","kensuke","kabru","rinsha","mickbell","kuro","daya","holm","tansu","yarn","kaka","kiki","doni","fionil","mithrun","cithis","fleki","lycion","otta","pattadol","flamela","milsiril","thistle","delgal","yaad","winged-lion","zon","leed","inutade","hien","maizuru","benichidori","gillin","brigan","invar","totan","dandan","donato","elf-queen"]);qr={大蝎子与走路菇水炊:"scorpion-mushroom-hotpot",烤走路菇:"grilled-walking-mushroom",食人植物果实塔:"man-eating-plant-tart",烤巴西利斯克:"roast-basilisk",曼德拉草与巴西利斯克欧姆蛋:"mandrake-basilisk-omelet",曼德拉草炸什锦:"mandrake-kakiage",大蝙蝠天妇罗:"giant-bat-tempura",巨魔像菜园蔬菜午餐:"golem-field-veggie-lunch",掠夺蔬菜与鸡肉卷心菜煮:"veggie-chicken-stew",除灵雪酪:"exorcism-sorbet",盐煮宝箱怪:"boiled-mimic",宝藏虫零食:"treasure-insect-snacks",烤水栖马:"grilled-kelpie",触手团子:"tentacle-gnocchi",触手与水栖马炖菜:"tentacle-kelpie-stew",随性谷物粥:"grain-porridge",红龙餐:"red-dragon-meal",鸡蛇与树精芽酸菜:"cockatrice-sauerkraut",灵魂班尼迪克蛋:"soul-eggs-benedict",石烤鸡蛇蛋安卡克:"stone-baked-cockatrice-egg",特制无国籍风圣水:"holy-water",冰魔像咸味蛋奶黄:"ice-golem-custard",蜜饯曼德拉草:"candied-mandrake",变形怪饺子:"changeling-dumplings",鹰马汤:"hippogriff-soup",冒险者便携套餐:"portable-meal"}});function Hi(t){let{root:i,元素:a,清空:e}=t,d=null;function p(){d&&d.parentNode&&d.parentNode.removeChild(d),d=null}function r(E,P){p();let o=P&&typeof P.url=="string"&&P.url?P.url:"",j=o||ii(E),$=o?"":ei(E);d=a("div","dmk-lightbox"),d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label",E),d.addEventListener("click",function(W){W.target===d&&p()});let ft=a("div","dmk-lb-card"),pt=a("div","dmk-lb-hd"),st=a("div");st.appendChild(a("b",null,E));let Z=[];P&&P.best&&Z.push(P.best+"★"),P&&P.times&&Z.push("做过 "+P.times+" 次"),P&&P.firstDate&&Z.push(P.firstDate),Z.length&&st.appendChild(a("small",null,Z.join(" · ")));let lt=a("button","dmk-lb-x");lt.setAttribute("aria-label","关闭大图");let nt=a("span");nt.style.display="inline-flex",nt.innerHTML=Va,nt.firstChild&&lt.appendChild(nt.firstChild),lt.addEventListener("click",p),pt.appendChild(st),pt.appendChild(lt);let V=a("div","dmk-lb-img");if(j||$){let W=a("img");W.alt=E,W.decoding="async";let f=!1;W.addEventListener("error",function(){if(!f&&$&&W.src!==$){f=!0,W.src=$;return}e(V),V.appendChild(a("div","dmk-lb-err","原图加载失败"))}),W.src=j||$,V.appendChild(W)}else V.appendChild(a("div","dmk-lb-err","暂无对应菜图"));ft.appendChild(pt),ft.appendChild(V),d.appendChild(ft),i.appendChild(d)}return{开灯箱:r,关灯箱:p,已开:function(){return!!d}}}function Di(t){let{win:i,容器:a,状态:e,请求渲染:d,切页:p,元素:r,清空:E,开灯箱:P}=t;function o(f,m,N){let C=r("div","dmk-rh"),T=r("h3",N?"is-"+N:"",f);return C.appendChild(T),m!=null&&m!==""&&C.appendChild(r("small",null,m)),C}function j(f,m,N){let C=r("div","dmk-row");return f!=null&&C.appendChild(r("span","k",f)),C.appendChild(r("span",N||"v",m===""||m===null||m===void 0?"—":m)),C}function $(f,m,N){let C=r("div","dmk-mtabs");return f.forEach(function(T){let I=r("button","dmk-mtab",T);I.setAttribute("aria-selected",String(m===T)),I.addEventListener("click",function(){N(T)}),C.appendChild(I)}),C}function ft(f){let m=["体魄","敏捷","学识","洞察","意志","魅力"],N=m.map(function(h){let S=Number(f&&f[h]);return isFinite(S)?S:0}),C=120,T=78;function I(h,S){let y=(-90+h*60)*Math.PI/180,w=T*Math.max(0,Math.min(100,S))/100;return[C+Math.cos(y)*w,C+Math.sin(y)*w]}let B='<svg viewBox="-12 4 264 232" role="img" aria-label="六维属性图">';[25,50,75,100].forEach(function(h){let S=m.map(function(y,w){let v=I(w,h);return v[0].toFixed(1)+","+v[1].toFixed(1)}).join(" ");B+='<polygon points="'+S+'" fill="none" stroke="var('+(h===100?"--hairline-strong":"--hairline")+')" stroke-width="1"/>'}),m.forEach(function(h,S){let y=I(S,100);B+='<line x1="'+C+'" y1="'+C+'" x2="'+y[0].toFixed(1)+'" y2="'+y[1].toFixed(1)+'" stroke="var(--hairline)" stroke-width="1"/>'});let H=N.map(function(h,S){let y=I(S,h);return y[0].toFixed(1)+","+y[1].toFixed(1)}).join(" ");B+='<polygon points="'+H+'" fill="rgba(207,31,60,.20)" stroke="var(--crimson)" stroke-width="2.2"/>',N.forEach(function(h,S){let y=I(S,h);B+='<rect x="'+(y[0]-3.5).toFixed(1)+'" y="'+(y[1]-3.5).toFixed(1)+'" width="7" height="7" transform="rotate(45 '+y[0].toFixed(1)+" "+y[1].toFixed(1)+')" fill="var(--crimson)" stroke="var(--slip)" stroke-width="1"/>'}),m.forEach(function(h,S){let y=(-90+S*60)*Math.PI/180,w=C+Math.cos(y)*(T+20),v=C+Math.sin(y)*(T+20),F=Math.abs(Math.cos(y))<.2?"middle":Math.cos(y)>0?"start":"end";B+='<text x="'+w.toFixed(1)+'" y="'+(v+4).toFixed(1)+'" text-anchor="'+F+'" font-size="13" font-weight="700" fill="var(--ink)">'+h+"</text>"}),B+="</svg>";let Y=r("div","dmk-radar");return Y.innerHTML=B,Y}function pt(f,m,N,C,T){let I=r("div","dmk-vt "+(C||"")),B=r("span","lb",f);T&&B.appendChild(r("em","w","低"));let H=r("span","tr"),Y=r("i");Y.style.width=(N>0?Math.max(0,Math.min(100,m/N*100)):0)+"%",H.appendChild(Y);let h=r("span","n",Math.max(0,Math.round(m))+"/"+Math.max(0,Math.round(N)));return I.appendChild(B),I.appendChild(H),I.appendChild(h),I}function st(f){let m=Bi(f);if(!m)return r("div","dmk-avatar",String(f).slice(0,1));let N=r("div","dmk-avatar"),C=r("img");return C.alt=f,C.loading="lazy",C.decoding="async",C.addEventListener("error",function(){N.textContent=String(f).slice(0,1)}),C.src=m,N.appendChild(C),N}function Z(f){let m=f.玩家,N=m.生命;a.appendChild($(["状态","装备·技能","里程碑"],e.手机玩家页,function(q){e.手机玩家页=q,a.scrollTop=0,d()}));let C=r("div","dmk-pl"),T=r("div","dmk-zone dmk-pl-id"+(e.手机玩家页!=="状态"?" dmk-hide-m":""));T.appendChild(o("档案",ki(f.世界.时刻))),T.appendChild(j("种族",m.身份.种族+(m.身份.年龄?" · "+m.身份.年龄+" 岁":""))),T.appendChild(j("战斗",m.身份.战斗职业)),T.appendChild(j("生活",m.身份.生活职业)),m.身份.副业&&T.appendChild(j("副业",m.身份.副业)),T.appendChild(j("金钱",m.金钱+" G","val")),m.欲念&&T.appendChild(j("欲念",m.欲念)),T.appendChild(j("位置",or(f.世界)+(f.世界.天气?" · "+f.世界.天气:"")));let I=r("div","dmk-vt-list"),B=N.最大HP>0&&N.当前HP/N.最大HP<.3;I.appendChild(pt("HP",N.当前HP,N.最大HP,B?"low":"hp",B)),N.最大MP>0&&I.appendChild(pt("MP",N.当前MP,N.最大MP,"mp",!1)),I.appendChild(pt("饱食",f.饱食度,100,f.饱食度<30?"low":"ok",f.饱食度<30)),I.appendChild(pt("士气",f.士气,100,f.士气<30?"low":"ok",f.士气<30)),T.appendChild(I);let H=r("div","dmk-zone dmk-pl-ail"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),Y=m.状态.异常||{},h=Object.keys(Y);m.状态.体虚&&h.unshift("体虚"),H.appendChild(o("状态异常",Object.keys(Y).length+" / 8"+(m.状态.体虚?" · 含体虚":"")));let S=r("div","dmk-chips");h.length?h.forEach(function(q){let _=Y[q]||{},it=r("span","dmk-chip");it.setAttribute("data-lv",q==="体虚"?"0":String(_.级||1)),it.appendChild(r("b",null,q+(q!=="体虚"&&_.级>1?"·"+_.级+"级":""))),_.部位&&it.appendChild(r("span","cp",_.部位)),_.剩余&&it.appendChild(r("span","cr",_.剩余)),S.appendChild(it)}):S.appendChild(r("span","dmk-empty","没有异常")),H.appendChild(S);let y=r("section","dmk-slip dmk-pl-stats"+(e.手机玩家页!=="状态"?" dmk-hide-m":"")),w=Object.keys(m.属性),v=0,F="",U=-1;w.forEach(function(q){let _=Number(m.属性[q])||0;v+=_,_>U&&(U=_,F=q)}),y.appendChild(o("六维星盘","合计 "+v,"red")),y.appendChild(ft(m.属性));let ut=r("div","dmk-grid");if(w.forEach(function(q){let _=r("div","dmk-cell");_.appendChild(r("span","n",q)),_.appendChild(r("b","q",m.属性[q])),ut.appendChild(_)}),y.appendChild(ut),F){let q=r("div","dmk-stat-meta");q.appendChild(r("span",null,"当前擅长")),q.appendChild(r("b",null,F+" "+U)),y.appendChild(q)}let Q=r("div","dmk-pl-right"),J=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));J.appendChild(o("装备","","teal")),["武器","防具","饰品"].forEach(function(q){let _=m.装备[q],it=_&&m.背包[_],yt=r("div","dmk-row");yt.appendChild(r("span","k",q)),yt.appendChild(r("span","v",_||"空")),it&&it.品质&&yt.appendChild(r("span","dmk-tag",it.品质)),J.appendChild(yt)});let X=r("div","dmk-zone"+(e.手机玩家页!=="装备·技能"?" dmk-hide-m":""));X.appendChild(o("技能",m.技能.length+" 项")),m.技能.length?m.技能.forEach(function(q){let _=r("div","dmk-row");_.appendChild(r("span","v",q.name||"—")),q.source&&_.appendChild(r("span","k",q.source)),_.appendChild(r("span","val","+"+(q.value||0))),X.appendChild(_)}):X.appendChild(r("div","dmk-empty","还没有技能"));let ct=f.世界.里程碑||{},A=vn.filter(function(q){return ct[q[0]]===!0}).length,G=r("div","dmk-zone"+(e.手机玩家页!=="里程碑"?" dmk-hide-m":""));G.appendChild(o("里程碑",A+" / "+vn.length,"red")),vn.forEach(function(q){let _=ct[q[0]]===!0,it=r("div","dmk-mile");_&&it.setAttribute("data-done","1"),it.appendChild(r("span","code",q[0])),it.appendChild(r("span","tx",q[1])),_&&it.appendChild(r("span","dmk-seal","达成")),G.appendChild(it)}),Q.appendChild(J),Q.appendChild(X),Q.appendChild(G),C.appendChild(T),C.appendChild(H),C.appendChild(y),C.appendChild(Q),a.appendChild(C)}function lt(f){let m=f.玩家.背包,N=Object.keys(m),C=r("div","dmk-bag-grid"),T=N.filter(function(h){return m[h]&&m[h].type==="食材"}),I=N.filter(function(h){return!(m[h]&&m[h].type==="食材")}),B=r("section","dmk-zone");if(B.appendChild(o("行囊物品",I.length+" 件")),!I.length)B.appendChild(r("div","dmk-empty","没有其他物品"));else{let h=r("div","dmk-bag-list");I.forEach(function(S){let y=m[S]||{},w=r("div","dmk-item");y.type&&w.setAttribute("data-type",y.type);let v=r("span","nm",S);y.品质&&v.appendChild(r("span","dmk-tag",y.品质)),w.appendChild(v),y.type&&w.appendChild(r("span","tp",y.type)),w.appendChild(r("span","qt","×"+(y.qty||0))),h.appendChild(w)}),B.appendChild(h)}let H=r("section","dmk-slip");if(H.appendChild(o("食材存量",T.length+" 种","teal")),!T.length)H.appendChild(r("div","dmk-empty","背包里没有食材"));else{let h=r("div","dmk-bag-list");T.forEach(function(S){let y=m[S]||{},w=r("div","dmk-item");w.setAttribute("data-type","食材"),w.appendChild(r("span","nm",S)),w.appendChild(r("span","qt","×"+(y.qty||0))),h.appendChild(w)}),H.appendChild(h)}let Y=r("div","dmk-bag-gold");if(Y.appendChild(r("span","k","金钱")),Y.appendChild(r("span","val",f.玩家.金钱+" G")),H.appendChild(Y),T.length){let h=r("button","dmk-btn dmk-bag-act","去料理台 →");h.addEventListener("click",function(){p("料理")}),H.appendChild(h)}C.appendChild(B),C.appendChild(H),a.appendChild(C)}function nt(f){let m=e.地图视图!=="世界";a.appendChild($(["地图","编年","传闻·委托"],e.手机世界页,function(u){e.手机世界页=u,a.scrollTop=0,d()}));let N=r("div","dmk-wd-top"+(e.手机世界页!=="地图"?" dmk-hide-m":"")),C=r("div","dmk-map-shell"),T=r("div","dmk-rh");T.appendChild(r("h3","",m?"迷宫剖面":"世界地图"));let I=r("div","dmk-maptools"),B=r("span","dmk-zoom"),H=r("button","dmk-zoom-btn","−");H.title="缩小地图",H.setAttribute("aria-label","缩小地图");let Y=r("span","dmk-zoom-lvl",e.地图缩放+"%"),h=r("button","dmk-zoom-btn","+");h.title="放大地图",h.setAttribute("aria-label","放大地图");let S=r("button","dmk-zoom-btn","1:1");S.title="重置地图缩放",S.setAttribute("aria-label","重置地图缩放"),B.appendChild(H),B.appendChild(Y),B.appendChild(h),B.appendChild(S),I.appendChild(B);let y=r("span","dmk-maptabs");[["迷宫","迷宫"],["世界","世界"]].forEach(function(u){let L=r("button","dmk-sub",u[1]);L.setAttribute("aria-selected",String(e.地图视图===u[0])),L.addEventListener("click",function(){e.地图视图=u[0],e.地图缩放=100,e.选中地点=null,d()}),y.appendChild(L)}),I.appendChild(y),T.appendChild(I),C.appendChild(T);let w=m?ie.迷宫:ie.世界,v=r("div","dmk-mapwrap"+(m?" is-maze":"")),F=r("div","dmk-map-inner");F.style.width=e.地图缩放+"%";let U=r("img");U.alt=m?"迷宫剖面":"世界地图",U.loading="eager",U.decoding="async",U.draggable=!1;let ut=[w.路径].concat(w.备用||[]),Q=0;U.addEventListener("error",function(){if(Q+=1,Q<ut.length){U.src=bn(ut[Q]);return}U.parentNode&&U.parentNode.removeChild(U),F.appendChild(r("div","dmk-diag","底图加载失败。检查网络或图床上的 world.webp / maze.webp。"))}),U.src=bn(ut[0]),F.appendChild(U);function J(u){let L=Math.max(100,Math.min(400,Math.round(u))),c=v.scrollWidth||1,tt=v.scrollHeight||1,mt=v.clientWidth?(v.scrollLeft+v.clientWidth/2)/c:.5,at=v.clientHeight?(v.scrollTop+v.clientHeight/2)/tt:.5;e.地图缩放=L,F.style.width=L+"%",Y.textContent=L+"%",H.disabled=L<=100,h.disabled=L>=400,S.disabled=L===100;let Ct=function(){if(L===100){v.scrollLeft=0,v.scrollTop=0;return}v.scrollLeft=Math.max(0,mt*(v.scrollWidth||0)-v.clientWidth/2),v.scrollTop=Math.max(0,at*(v.scrollHeight||0)-v.clientHeight/2)};typeof i.requestAnimationFrame=="function"?i.requestAnimationFrame(Ct):setTimeout(Ct,0)}H.disabled=e.地图缩放<=100,h.disabled=e.地图缩放>=400,S.disabled=e.地图缩放===100,H.addEventListener("click",function(u){u.stopPropagation(),J(e.地图缩放-25)}),h.addEventListener("click",function(u){u.stopPropagation(),J(e.地图缩放+25)}),S.addEventListener("click",function(u){u.stopPropagation(),J(100)}),v.addEventListener("wheel",function(u){u.ctrlKey||u.deltaY>0&&e.地图缩放<=100||(u.preventDefault(),u.stopPropagation(),J(e.地图缩放+(u.deltaY<0?25:-25)))},{passive:!1});let X=0;v.addEventListener("touchstart",function(u){u.touches&&u.touches.length===2&&(X=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY))},{passive:!1}),v.addEventListener("touchmove",function(u){if(u.touches&&u.touches.length===2&&X>0){let L=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY),c=(L-X)/X*100;Math.abs(c)>4&&(u.preventDefault(),J(e.地图缩放+c),X=L)}},{passive:!1}),v.addEventListener("touchend",function(){X=0});function ct(){if(e.选中地点)return e.选中地点;if(m){let L=ie.迷宫.层带.filter(function(c){return c.深度===f.世界.深度})[0]||ie.迷宫.层带[0];return{名:L.名,说明:"对应深度："+String(L.深度),魔物:L.魔物||""}}let u=ie.世界.节点.filter(function(L){return L.id===f.世界.位置.大区域})[0]||ie.世界.节点[0];return{名:u.id,说明:u.注||"",魔物:""}}let A=r("aside","dmk-slip dmk-detail");function G(u){E(A),A.appendChild(o(u.名,"当前："+(m?Ze[f.世界.深度]||"地面":f.世界.位置.大区域||"未定"),"red")),A.appendChild(r("p",null,u.说明||"")),u.魔物&&A.appendChild(r("div","mob","关键魔物："+u.魔物));let L=r("button","dmk-btn","前往此处 →");L.setAttribute("aria-label","把前往"+u.名+"填进输入框"),we(L,function(){on("前往:"+u.名,800)&&Ne(fr(u.名),{提示:"已把「前往"+u.名+"」填进输入框，检查后按发送"})}),A.appendChild(L)}m?ie.迷宫.层带.forEach(function(u){let L=r("button","dmk-band"+(u.深度===f.世界.深度?" dmk-here":""));L.style.top=u.y0+"%",L.style.height=u.y1-u.y0+"%",L.setAttribute("aria-label",u.名),L.appendChild(r("span",null,u.名)),we(L,function(){e.选中地点={名:u.名,说明:"对应深度："+String(u.深度),魔物:u.魔物||""},G(e.选中地点)}),F.appendChild(L)}):ie.世界.节点.forEach(function(u){let L=r("button","dmk-node"+(u.id===f.世界.位置.大区域?" dmk-here":""));L.style.left=u.x+"%",L.style.top=u.y+"%",L.title=u.id,L.setAttribute("aria-label",u.id),we(L,function(){e.选中地点={名:u.id,说明:u.注||"",魔物:""},G(e.选中地点)}),F.appendChild(L)}),G(ct()),v.appendChild(F),C.appendChild(v),N.appendChild(C),N.appendChild(A),a.appendChild(N);let q=r("div","dmk-wd-info"+(e.手机世界页==="地图"?" dmk-hide-m":"")),_=f.世界,it=r("section","dmk-zone"+(e.手机世界页!=="编年"?" dmk-hide-m":""));it.appendChild(o("世界编年","成长度 "+_.成长度+" / 5","teal")),it.appendChild(j("迷宫之主",_.迷宫之主)),it.appendChild(j("君主",_.君主)),it.appendChild(j("营地",_.营地));let yt=Object.keys(_.节点).filter(function(u){return _.节点[u]&&_.节点[u].状态!=="未触及"});yt.length?yt.forEach(function(u){let L=_.节点[u],c=L.状态===!0?"已发生":L.状态===!1?"未发生":L.状态==="changed"?"走法不同":"未触及";it.appendChild(j(u,c+(L.路径?" · "+L.路径:"")))}):it.appendChild(r("div","dmk-empty","还没有偏离开局的节点。")),Object.keys(_.账本||{}).forEach(function(u){let L=_.账本[u]||{};it.appendChild(j(u,(L.连锁||"")+(L.涉及节点&&L.涉及节点.length?" ["+L.涉及节点.join(" ")+"]":"")))});let Ht=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Rt=(_.传闻||[]).filter(Boolean);Ht.appendChild(o("传闻",Rt.length+" / 4")),Rt.length?Rt.forEach(function(u){Ht.appendChild(r("div","dmk-quote",u))}):Ht.appendChild(r("div","dmk-empty","今天没有新的传闻。"));let _t=r("section","dmk-zone"+(e.手机世界页!=="传闻·委托"?" dmk-hide-m":"")),Nt=Object.keys(f.委托||{});_t.appendChild(o("委托",Nt.length+" 项","red")),Nt.length?Nt.forEach(function(u){let L=f.委托[u]||{},c=r("div","dmk-quest"),tt=r("div","t");tt.appendChild(r("span",null,u)),L.状态&&tt.appendChild(r("span",L.状态==="进行中"?"dmk-seal":"dmk-tag",L.状态));let mt=[L.委托人,L.目标,L.报酬,L.期限].filter(Boolean);c.appendChild(tt),mt.length&&c.appendChild(r("div","s",mt.join(" · "))),_t.appendChild(c)}):_t.appendChild(r("div","dmk-empty","没有在进行的委托。")),q.appendChild(it),q.appendChild(Ht),q.appendChild(_t),a.appendChild(q)}function V(f){let m=f.在场||{},N=Object.keys(m);if(N.length){let I=r("section","dmk-rel-sec");I.appendChild(o("此刻在场",N.length+" 人","red"));let B=r("div","dmk-rel-grid"+(N.length===1?" is-solo":""));N.forEach(function(H){let Y=m[H]||{},h=(f.人物||{})[H],S=r("div","dmk-who is-here");S.appendChild(st(H));let y=r("div","info"),w=r("div","nm");if(w.appendChild(r("span",null,H)),h){let v=Number(h.好感||0);w.appendChild(r("span","aff"+(v<0?" neg":""),(v>=0?"+":"")+v+(h.同行?" · 同行":"")))}y.appendChild(w),Y.此刻状态&&y.appendChild(r("div","rel",Y.此刻状态)),Y.心声&&y.appendChild(r("div","rel","「"+Y.心声+"」")),S.appendChild(y),B.appendChild(S)}),I.appendChild(B),a.appendChild(I)}let C=Object.keys(f.人物||{}),T=r("section","dmk-rel-sec");if(T.appendChild(o("已结识",C.length+" 人","teal")),!C.length)T.appendChild(r("div","dmk-empty","还没认识谁"));else{let I=r("div","dmk-rel-grid"+(C.length===1?" is-solo":""));C.sort(function(B,H){let Y=m[B]?1:0,h=m[H]?1:0;return Y!==h?h-Y:(f.人物[H].好感||0)-(f.人物[B].好感||0)}).forEach(function(B){let H=f.人物[B]||{},Y=Number(H.好感||0),h=r("div","dmk-who");h.appendChild(st(B));let S=r("div","info"),y=r("div","nm"),w=r("span",null,B);m[B]&&w.appendChild(r("span","dmk-here-tag","在场")),y.appendChild(w),y.appendChild(r("span","aff"+(Y<0?" neg":""),(Y>=0?"+":"")+Y+(H.同行?" · 同行":""))),S.appendChild(y),H.身份&&S.appendChild(r("div","rel",H.身份)),H.关系&&S.appendChild(r("div","rel",H.关系)),H.欲念&&S.appendChild(r("div","rel","欲念："+H.欲念)),h.appendChild(S),I.appendChild(h)}),T.appendChild(I)}a.appendChild(T)}function W(f){a.appendChild($(["灶台","图鉴"],e.手机料理页,function(w){e.手机料理页=w,a.scrollTop=0,d()}));let m=Object.keys(f.玩家.背包).filter(function(w){let v=f.玩家.背包[w];return v&&v.type==="食材"&&Number(v.qty)>0}),N=r("div","dmk-ck-top"+(e.手机料理页!=="灶台"?" dmk-hide-m":"")),C=r("section","dmk-slip");if(C.appendChild(o("灶台","","red")),!m.length)C.appendChild(r("div","dmk-empty","背包里没有食材，做不了菜。")),N.appendChild(C);else{let w=function(G,q,_){let it=r("div","dmk-field");it.appendChild(r("label",null,G));let yt=r("select");return yt.setAttribute("aria-label",G),q.forEach(function(It){let Ht=r("option",null,It);Ht.value=It,yt.appendChild(Ht)}),yt.value=q.includes(_)?_:q[0]||"",it.appendChild(yt),C.appendChild(it),yt},J=function(){let G=Object.create(null);return v.value&&(G[v.value]=1),F.value&&F.value!=="无"&&(G[F.value]=(G[F.value]||0)+1),G},X=function(){e.灶台主材=v.value,e.灶台辅材=F.value,e.灶台做法=U.value;let G=cr({主材:v.value,辅材:F.value==="无"?[]:[F.value],做法:U.value,消耗:J()});return ut.textContent=G||"选好主材与做法后显示线索行。",Q.disabled=!G,G},v=w("主材",m,e.灶台主材||m[0]),F=w("辅材",["无"].concat(m),e.灶台辅材||"无"),U=w("做法",fe,e.灶台做法||fe[0]),ut=r("div","dmk-cook-preview"),Q=r("button","dmk-btn","填进输入框 →");Q.setAttribute("aria-label","把这次做菜写进玩家输入框"),[v,F,U].forEach(function(G){G.addEventListener("change",X)}),X(),we(Q,function(){let G=X();!G||!on("做菜:"+G,800)||Ne(G,{提示:"已填进输入框。发出后由 AI 结算扣料、饱食与图鉴。"})}),C.appendChild(ut),C.appendChild(Q),C.appendChild(r("p","dmk-cook-hint","只把线索行写入输入框，不改任何变量。")),N.appendChild(C);let ct=mr(m,fe),A=r("section","dmk-zone");A.appendChild(o("原作菜推荐","点选即填 · "+ct.length+" 道（也可自由搭配原创菜）")),ct.length?ct.forEach(function(G){let q=r("button","dmk-can"),_=r("div");_.appendChild(r("b",null,G.菜名)),_.appendChild(r("span",null,G.主材+" · "+G.做法)),q.appendChild(_),q.appendChild(r("em",null,"选用 →")),q.addEventListener("click",function(){e.灶台主材=G.主材,e.灶台做法=G.做法,d()}),A.appendChild(q)}):A.appendChild(r("div","dmk-empty","背包里的食材还凑不出一道原作菜，仍可在灶台自由搭配原创菜。")),N.appendChild(A)}a.appendChild(N);let T=r("section","dmk-zone"+(e.手机料理页!=="图鉴"?" dmk-hide-m":""));T.style.marginTop="18px";let I=dr(),B=f.料理.图鉴.原作||{},H=I.filter(function(w){return!!B[w]}).length;T.appendChild(o("原作菜单图鉴",H+" / "+I.length,"teal"));let Y=r("div","dmk-dish-grid");I.forEach(function(w,v){let F=B[w],U=r(F?"button":"div","dmk-dish"+(F?" done":""));if(F){U.type="button",U.setAttribute("aria-label","查看"+w+"大图");let Q=ei(w),J=ii(w);if(Q||J){let X=r("span","dmk-dish-pic"),ct=r("img");ct.alt=w,ct.loading="lazy",ct.decoding="async";let A=!1;ct.addEventListener("error",function(){if(!A&&J&&ct.src!==J){A=!0,ct.src=J;return}X.classList.add("is-err")}),ct.src=Q||J,X.appendChild(ct),U.appendChild(X)}U.addEventListener("click",function(){P(w,F)})}let ut=r("span","dmk-dish-meta");ut.appendChild(r("span","no",String(v+1).padStart(2,"0"))),ut.appendChild(r("span","nm",w)),F?ut.appendChild(r("span","st",(F.best||1)+"★")):ut.appendChild(r("span","lk","未解锁")),U.appendChild(ut),Y.appendChild(U)}),T.appendChild(Y);let h=f.料理.图鉴.原创||{},S=Object.keys(h),y=r("div","dmk-zone");y.style.marginTop="20px",y.appendChild(o("原创菜",S.length+" 道")),S.length?S.forEach(function(w){let v=h[w]||{},F=v.配方||{},U=[];if(v.best&&U.push(v.best+"★"),F.主材){let ut=Array.isArray(F.辅材)&&F.辅材.length?"（辅："+F.辅材.join("、")+"）":"";U.push(F.主材+(F.做法?" · "+F.做法:"")+ut)}U.push("做过 "+(v.times||0)+" 次"),v.firstDate&&U.push("首作 "+v.firstDate),y.appendChild(j(w,U.join(" · ")))}):y.appendChild(r("div","dmk-empty","还没做出原创菜。在灶台自由搭配主材、辅材与做法即可收录（最多 999 道）。")),T.appendChild(y),a.appendChild(T)}return{渲染页:function(f,m){f==="玩家"?Z(m):f==="背包"?lt(m):f==="世界"?nt(m):f==="关系"?V(m):W(m)},页玩家:Z,页背包:lt,页世界:nt,页关系:V,页料理:W,标头:o,行:j}}var ri,vn,Va,Ii,Ri=Wt(()=>{We();Qe();ni();ri=["玩家","背包","世界","关系","料理"],vn=[["M01","首次独自解决一次遭遇"],["M02","首次做出绝品料理"],["M03","首次带全队活着回来"],["M04","首次识别魔物并记录"],["M05","首次复活他人"],["M06","死过一次并复活"],["M07","成为黄金之国国王"]],Va='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Ii=`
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
`});var Mr,Ar=Wt(()=>{Mr=`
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
`});var $t,kn,yn,zr,Ut,Oi,Tr,_r,jr,Nr,wn=Wt(()=>{ni();$t="dmk-immersion",kn="dmk-immersion-hide-orbs",yn="dmk-immersion-fonts",zr={岛:"bright",B1:"dark",B2:"dark",B3:"dark",B4:"dark",B5:"dark",B6:"dark",黄金之乡:"bright",B7:"dark",B8:"bright"},Ut=De+"file/manfan/",Oi={岛:Ut+"bg-island.webp",B1:Ut+"bg-b1.webp",B2:Ut+"bg-b2.webp",B3:Ut+"bg-b3.webp",B4:Ut+"bg-b4.webp",B5:Ut+"bg-b5.webp",B6:Ut+"bg-b6.webp",黄金之乡:Ut+"bg-golden.webp",B7:Ut+"bg-b7.webp",B8:Ut+"bg-b8.webp"},Tr={傲慢:{色:"#8e67c9",字:"慢"},嫉妒:{色:"#47a367",字:"妒"},暴怒:{色:"#d6285a",字:"怒"},懒惰:{色:"#6f87a3",字:"惰"},贪婪:{色:"#e2a832",字:"婪"},暴食:{色:"#d96a2b",字:"食"},色欲:{色:"#c44d82",字:"欲"}},_r={音乐:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',变量:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',重写:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',扎营:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3.2L12 7l2.8-3.8"/><path d="M4.2 19.8L12 6.8l7.8 13"/><path d="M2 19.8h20"/><path d="M9.2 19.8L12 13l2.8 6.8z" fill="currentColor" fill-opacity=".35"/></svg>',投掷:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-10 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.4" fill="currentColor" stroke="none"/></g></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',状态:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',放大:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',下角:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.25L6 7.75l3.5-3.5"/></svg>',徽章:'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="var(--im-astro-stroke)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-opacity=".28" stroke-width=".9"/><path d="M32 2v5M32 57v5M2 32h5M57 32h5" stroke="var(--im-gold)" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M32 10l1.4 3.2L36.6 14.6l-3.2 1.4L32 19.2l-1.4-3.2-3.2-1.4 3.2-1.4L32 10z" fill="var(--im-gold)" opacity=".92"/><path d="M27 25c0-1.9 1.6-2 1.6-3.8M36.5 24.5c0-1.7 1.4-1.8 1.4-3.4" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15" stroke-linecap="round"/><path d="M18 30h28M21 30h22v7a11 11 0 0 1-22 0v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 30h4M44.5 30h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M24 50l16-4.5M24 45.5L40 50" stroke="currentColor" stroke-opacity=".68" stroke-width="1.35" stroke-linecap="round"/><path d="M32 41.5c1.8 2 2.4 3.2 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1 .6-2.2 2.4-4.2z" fill="var(--im-orange)" opacity=".92"/></svg>',全局星盘:'<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><filter id="imWoodGrain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="1280" height="800" filter="url(#imWoodGrain)" opacity=".032"/><circle cx="968" cy="248" r="260" stroke="var(--im-astro-stroke)" stroke-width=".9" stroke-dasharray="4 7"/><circle cx="968" cy="248" r="190" stroke="var(--im-astro-gold)" stroke-width=".8"/><circle cx="290" cy="640" r="320" stroke="var(--im-astro-stroke)" stroke-width=".8" stroke-dasharray="2 6"/><line x1="974" y1="0" x2="948" y2="800" stroke="var(--im-astro-stroke)" stroke-width=".8"/><line x1="112" y1="0" x2="1080" y2="800" stroke="var(--im-astro-gold)" stroke-width=".7"/><path d="M948 248h40M968 228v40" stroke="var(--im-gold)" stroke-opacity=".38" stroke-width="1"/><path d="M936 530h26M949 517v26" stroke="var(--im-astro-stroke)" stroke-width=".9"/></svg>',斜线分隔1:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="8.5" x2="308" y2="2.5" stroke="var(--im-outline)" stroke-width=".9"/><path d="M148 5.5h12M154 1v9" stroke="var(--im-gold)" stroke-opacity=".7" stroke-width="1"/></svg>',斜线分隔2:'<svg viewBox="0 0 308 12" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="3.5" x2="308" y2="8.5" stroke="var(--im-outline)" stroke-width=".9"/><circle cx="92" cy="5.2" r="2.2" stroke="var(--im-cyan)" stroke-opacity=".75" stroke-width=".9"/></svg>'},jr=`
body[data-dmk-mode="immersion"] #dmk-capsule,
body[data-dmk-mode="immersion"] #mz-jsz-host .mz-jsz-ball{
  visibility:hidden !important;
  pointer-events:none !important;
}
`,Nr=`
#${$t}{
  position:fixed;inset:0;z-index:2147482900;
  width:100vw;height:100vh;height:100dvh;
  display:grid;grid-template-columns:108px minmax(0,1fr) clamp(304px,27vw,356px);
  perspective:980px;perspective-origin:50% 48%;
  background:var(--im-bg-grad);
  background-color:var(--im-bg-main);
  color:var(--im-ivory);
  font-family:var(--sans);-webkit-font-smoothing:antialiased;
  overflow:hidden;
}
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
`});function Mn(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Dr(t){try{if(t.getElementById(yn))return;let i=["https://testingcf.jsdelivr.net/npm/","https://gcore.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/"],a="@fontsource/crimson-pro@5.2.5/700.css",e=0,d=t.createElement("link");d.id=yn,d.rel="stylesheet",d.href=i[0]+a,d.addEventListener("error",function(){e+=1,e<i.length?d.href=i[e]+a:d.parentNode&&d.parentNode.removeChild(d)}),(t.head||t.documentElement).appendChild(d)}catch{}}function An(t){try{let i=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!i)return;let a=i.getContext();if(!a)return;if(a.groupId)return"g:"+String(a.groupId);if(a.characterId!==void 0&&a.characterId!==null&&a.characterId!==""){let e=a.characters&&a.characters[a.characterId];return"c:"+String(e&&e.avatar||a.characterId)}return""}catch{return}}function Oe(t){let i=String(t||"").trim();return i&&(/^https?:\/\//i.test(i)||/^\/(?!\/)/.test(i)||/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(i))?i:""}function Xa(t){let i=2166136261;for(let a=0;a<t.length;a++)i^=t.charCodeAt(a),i=Math.imul(i,16777619);return(i>>>0).toString(36)}function Cn(t,i){try{return t&&t.querySelectorAll?t.querySelectorAll(i).length:0}catch{return 0}}function Gi(t,i){let a=t&&t.getAttribute&&t.getAttribute("mesid")||"",e=t&&t.getAttribute&&t.getAttribute("is_user")||"",d=String(t&&t.textContent||""),p=Cn(t,"figure[data-id]"),r=Cn(t,".mz-qw, .custom-mz-qw"),E=Cn(t,".mz-d, .custom-mz-d"),P=a+"|"+e+"|"+(i||"")+"|"+p+","+r+","+E+"|"+d;return d.length+":"+Xa(P)}function Rr(t){try{return Oe(t.localStorage.getItem(En))}catch{return""}}function zn(t,i){let a=Oe(i);try{a?t.localStorage.setItem(En,a):t.localStorage.removeItem(En)}catch{}return a}function Or(t){try{let i=t.localStorage.getItem(Ir)||"";return Re.includes(i)?i:"剧情"}catch{return"剧情"}}function Pr(t,i){try{t.localStorage.setItem(Ir,i)}catch{}}function $r(t){try{let i=Number(t.localStorage.getItem(Hr));return Fi.includes(i)?i:Ln}catch{return Ln}}function Fr(t,i){let a=Fi.includes(Number(i))?Number(i):Ln;try{t.localStorage.setItem(Hr,String(a))}catch{}return a}function Gr(t){let i=t&&t.位置||{},a=[i.大区域,i.小区域,i.小地点].filter(Boolean);return a.length?a:["位置未定"]}function Tn(t){if(!t)return{key:"",url:"",tone:"dark"};let i=t.深度==="黄金之乡"?"黄金之乡":t.深度&&t.深度!=="无"?"B"+t.深度:t.位置&&t.位置.大区域||"";return{key:i,url:Oi[i]||"",tone:zr[i]||"dark"}}function Vi(t,i){let a=(t?Object.keys(t).join(""):"")+""+(i?Object.keys(i).join(""):"");if(Pi.length&&a===Br)return Pi;let e=new Set;return Object.keys(Ni||{}).forEach(d=>{d&&e.add(d)}),t&&Object.keys(t).forEach(d=>{d&&e.add(d)}),i&&Object.keys(i).forEach(d=>{d&&e.add(d)}),Br=a,Pi=Array.from(e).sort((d,p)=>p.length-d.length),Pi}function Ka(t,i,a){let e="",d=1/0,p=0;for(let r=0;r<i.length;r++){let E=i[r],P=t.indexOf(E);P<0||P>a||(P<d||P===d&&E.length>p)&&(d=P,p=E.length,e=E)}return e}function _n(t,i,a,e){let d=String(t||"").trim();if(!d)return null;let p=d.match(Ya);if(p&&Za(p[1],i,a))return{speaker:p[1],content:p[2],mixed:!1};let r=e||Vi(i,a);if(!r.length)return null;let E=/[「『“"]/,P=/[」』”"]/,o=d.match(E);if(!o)return null;let j=o.index;if(j>0){let nt=d.slice(0,j).replace(/\s+$/,"");if(/[：:]$/.test(nt)&&P.test(d.slice(j+1)))for(let V=0;V<r.length;V++){let W=r[V];if(nt.startsWith(W))return{speaker:W,content:d,mixed:!0}}return null}let $=d.slice(1),ft=$.match(P);if(!ft)return null;let pt=$.slice(ft.index+1);if(!pt.trim())return null;let st=pt.search(E),Z=(st>=0?pt.slice(0,st):pt).trim();if(!Z)return null;let lt=Ka(Z,r,18);return lt?{speaker:lt,content:d,mixed:!0}:null}function ai(t){let i=String(t||"").trim();return i?!!(/^变量结算\s*·\s*(?:完成|进行中)$/.test(i)||/^(?:显示|隐藏)前端代码块(?:<[^>]*>)?/.test(i)&&i.length<80||/^<div\s+class=["']mz-sb["']/i.test(i)||/^function\s+扫\s*\(\)/.test(i)):!1}function ne(t,i){return!t||!t.classList?!1:t.classList.contains(i)||t.classList.contains("custom-"+i)}function Xr(t,i){if(i==="STYLE"||i==="SCRIPT"||i==="PRE"||i==="IFRAME"||i==="TEXTAREA"||i==="NOSCRIPT")return!0;for(let a=0;a<Sn.length;a++)if(ne(t,Sn[a]))return!0;if(i==="CODE"){let a=String(t.textContent||"");if(/mz-sb|<body>|<style>|<script>|function\s+扫\s*\(/i.test(a))return!0}return!!ai(t.textContent)}function Za(t,i,a){let e=String(t||"").trim();return e?!!(Ni[e]||i&&i[e]||a&&a[e]):!1}function jn(t,i,a,e){let d=t.createElement(i);return a&&(d.className=a),e!=null&&(d.textContent=String(e)),d}function qt(t,i){let a=jn(t,"span");return a.style.display="inline-flex",a.innerHTML=_r[i]||"",a.firstChild||a}function zt(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Yr(t){if(t.getElementById(kn))return;let i=t.createElement("style");i.id=kn,i.textContent=jr,(t.head||t.documentElement||t.body).appendChild(i)}function Ce(){let t=Mn();try{t.localStorage.setItem(qn,"native")}catch{}t.__DMK_IMMERSION__&&t.__DMK_IMMERSION__.隐藏();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}}var qn,$i,En,Ir,Hr,Fi,Ln,Re,Ya,Sn,Vr,Br,Pi,Kr=Wt(()=>{We();ni();Ri();wn();qn="dmk:mode",$i="dmk:theme",En="dmk:playerAvatar",Ir="dmk:immersion:page",Hr="dmk:immersion:pageSize",Fi=[5,10,20,50],Ln=10,Re=["剧情"].concat(ri);Ya=/^([^\s:：「『“"（）()]{1,10})\s*[：:]\s*([「『“"][\s\S]+[」』”"])$/,Sn=["mz-sb","mz-var","TH-render","TH-collapse-code-block-button","TH-code-block","code-block-wrapper","code-block-header","code-copy","mes_code","mes_iframe"],Vr=["figure[data-id]",".mz-cgw",".custom-mz-cgw",".mz-qw",".custom-mz-qw",".mz-d",".custom-mz-d","pre","iframe","style","script","textarea","noscript"].concat(Sn.flatMap(t=>["."+t,".custom-"+t])).join(", "),Br="",Pi=[]});var Ur={};Ea(Ur,{default:()=>Wa,场景背景映射:()=>Oi,挂载沉浸:()=>Wr});function Wr(){let t=Mn(),i=t.document,a=t.__DMK_IMMERSION__;if(a){if(i.getElementById($t))return a;a.销毁()}Yr(i),Dr(i);let e=(n,s,l)=>jn(i,n,s,l),d=new Map,p=new WeakMap,r=e("div");r.id=$t,r.setAttribute("data-more","0");let E=e("style");E.textContent=Mr+`
`+Ii+`
`+Nr,r.appendChild(E);let P=$r(t),o={显示:!1,页:Or(t),主题:(function(){try{return t.localStorage.getItem($i)==="light"?"light":"dark"}catch{return"dark"}})(),每页楼数:P,显示楼数:P,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮",委托展开:!0,传闻展开:!1,上次位置键:"",玩家头像:Rr(t),骰子:He(),已滚动离开底部:!1,上次剧情顶:null,上次剧情底距:0},j=!1,$=!1,ft="",pt=!1,st=!1,Z=0,lt=0,nt=[],V=null,W=null,f=0,m=0,N=!1,C=null,T=0,I=0,B=0,H=0,Y=0,h=!1,S=null,y=0,w=0,v=[],F=new Set,U=0,ut=0,Q=null,J=null,X=null,ct=e("div","im-backdrop"),A=e("img");A.alt="",A.loading="lazy",A.decoding="async",A.style.display="none",A.addEventListener("error",function(){A.style.display="none"});let G=e("div","im-backdrop-svg");G.appendChild(qt(i,"全局星盘")),ct.appendChild(A),ct.appendChild(G),r.appendChild(ct);let q=e("nav","im-spine");q.setAttribute("aria-label","沉浸模式主导航");let _=e("div","im-crest");_.setAttribute("aria-label","迷宫饭"),_.appendChild(qt(i,"徽章")),_.appendChild(e("span",null,"迷宫饭")),_.appendChild(e("small",null,"手账 · B-LOG")),q.appendChild(_);let it=e("div","im-nav"),yt={};Re.forEach(function(n,s){let l=e("button","im-nav-btn",n);l.type="button",l.setAttribute("data-side",s%2===1?"l":"r"),l.addEventListener("click",function(){pe(n)}),yt[n]=l,it.appendChild(l)});let It=e("button","im-nav-btn is-music");It.type="button",It.setAttribute("aria-label","音乐（尚未接入）"),It.appendChild(qt(i,"音乐")),It.appendChild(e("span",null,"音乐")),It.addEventListener("click",function(){vt("音频尚未接入，左栏入口已预留。")}),it.appendChild(It),q.appendChild(it);let Ht=e("div","im-spine-foot"),Rt=e("button","im-util-btn is-var");Rt.type="button",Rt.setAttribute("aria-label","打开变量管理器"),Rt.appendChild(qt(i,"变量")),Rt.appendChild(e("span",null,"改变量")),Rt.addEventListener("click",On);let _t=e("button","im-theme-head");_t.type="button",_t.addEventListener("click",function(){u(o.主题==="light"?"dark":"light",!0)});let Nt=e("button","im-util-btn is-set");Nt.type="button",Nt.setAttribute("aria-label","沉浸模式设置"),Nt.appendChild(qt(i,"齿轮")),Nt.appendChild(e("span",null,"设置")),Nt.addEventListener("click",Pn),Ht.appendChild(Rt),Ht.appendChild(Nt),q.appendChild(Ht),r.appendChild(q);function u(n,s){if(o.主题=n==="light"?"light":"dark",r.setAttribute("data-theme",o.主题),zt(_t),_t.appendChild(qt(i,o.主题==="light"?"夜":"日")),_t.title=o.主题==="light"?"切换到夜间主题":"切换到日间主题",_t.setAttribute("aria-label",_t.title),J&&X&&(zt(J),J.appendChild(qt(i,o.主题==="light"?"夜":"日")),X.textContent=o.主题==="light"?"切到夜间":"切到日间",J.appendChild(X)),V&&typeof V.设定主题=="function")try{V.设定主题(o.主题)}catch{}if(s){try{t.localStorage.setItem($i,o.主题)}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}u(o.主题,!1);let L=e("main","im-stage"),c=e("header","im-head"),tt=e("div","im-loc-group"),mt=e("div","im-loc-stack"),at=e("div","im-loc-eyebrow",""),Ct=e("div","im-loc-text","位置未定"),Lt=e("div","im-clock","时间未定");mt.appendChild(at),mt.appendChild(Ct),tt.appendChild(mt),tt.appendChild(Lt);let Dt=e("div","im-head-right"),Ft=e("div","im-mode-sw");Ft.setAttribute("role","group"),Ft.setAttribute("aria-label","界面模式切换");let re=e("button",null,"原生");re.type="button",re.setAttribute("aria-pressed","false"),re.addEventListener("click",Ce);let ae=e("button",null,"沉浸");ae.type="button",ae.setAttribute("aria-pressed","true"),ae.addEventListener("click",function(){pe("剧情")}),Ft.appendChild(re),Ft.appendChild(ae);let oe=e("button","im-m-exit","退出");oe.type="button",oe.setAttribute("aria-label","退出沉浸模式，返回原生酒馆"),oe.addEventListener("click",Ce);let Qt=e("button","im-bg-view is-hide");Qt.type="button",Qt.title="查看当前场景背景图",Qt.setAttribute("aria-label","查看当前场景背景图"),Qt.appendChild(qt(i,"放大")),Qt.addEventListener("click",function(){let n=jt().世界||{},s=Tn(n);if(!s.url){vt("当前层暂无场景全图。");return}let l=Ze[n.深度]||(n.深度&&n.深度!=="无"?"第"+n.深度+"层":"地面"),g=n.位置&&(n.位置.小地点||n.位置.小区域)||"";le.开灯箱(l+(g?" · "+g:""),{url:s.url})}),Dt.appendChild(Qt),Dt.appendChild(_t),Dt.appendChild(Ft),Dt.appendChild(oe),c.appendChild(tt),c.appendChild(Dt),L.appendChild(c);let Ee=e("div","im-m-vitals");L.appendChild(Ee);let Le=e("div","im-stream-wrap"),M=e("div","im-stream");M.setAttribute("role","log"),M.setAttribute("aria-live","polite"),M.addEventListener("scroll",function(){if(st||!Xe())return;if(V&&W&&W.parentNode===M){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Xt.classList.remove("is-on");return}let n=Math.max(0,(M.scrollHeight||0)-(M.scrollTop||0)-(M.clientHeight||0));o.上次剧情顶=M.scrollTop||0,o.上次剧情底距=n,o.已滚动离开底部=n>120,Xt.classList.toggle("is-on",o.已滚动离开底部)},{passive:!0});let Xt=e("button","im-jump-bottom","回到最新 ↓");Xt.type="button",Xt.addEventListener("click",function(){ze(!0)}),Le.appendChild(M),Le.appendChild(Xt),L.appendChild(Le);let se=e("div","im-page-host dmk-pages-scope is-hide");L.appendChild(se);let Se=e("div","im-composer"),In=e("div","im-comp-tools"),he=e("button","im-regen-btn");he.type="button",he.title="重新生成上一条回复",he.setAttribute("aria-label","重写上一条回复"),he.appendChild(qt(i,"重写")),he.appendChild(e("span",null,"重写")),he.addEventListener("click",da),In.appendChild(he);let Mt=e("textarea","im-input");Mt.rows=1,Mt.placeholder="输入你的行动…",Mt.setAttribute("aria-label","输入你的行动");function $e(){try{Mt.style.height="auto";let n=Mt.scrollHeight||0;n>0&&(Mt.style.height=Math.min(84,Math.max(34,n))+"px")}catch{}}Mt.addEventListener("input",$e),Mt.addEventListener("keydown",function(n){n.key==="Enter"&&!n.shiftKey&&!n.isComposing&&(n.preventDefault(),$n())});let Yi=e("button","im-send","发送");Yi.type="button",Yi.addEventListener("click",$n);function Hn(n,s){let l=String(Mt.value||"").replace(/\s+$/,"");Mt.value=l?l+`
`+n:n,$e();try{Mt.focus()}catch{}try{Mt.setSelectionRange(Mt.value.length,Mt.value.length)}catch{}vt(s||"已填进输入框")}let qe=e("button","im-comp-ico");qe.type="button",qe.title="扎营休整",qe.setAttribute("aria-label","填入扎营行动"),qe.appendChild(qt(i,"扎营")),qe.addEventListener("click",function(){gn(Hn)});let Me=e("button","im-comp-ico");Me.type="button",Me.title="随手掷一颗 D100",Me.setAttribute("aria-label","随手掷一颗 D100"),Me.appendChild(qt(i,"投掷")),Me.addEventListener("click",function(){hn(i,t,{主题:o.主题,填入:Hn})});let li=e("div","im-comp-right");li.appendChild(qe),li.appendChild(Me),li.appendChild(Yi),Se.appendChild(In),Se.appendChild(Mt),Se.appendChild(li),L.appendChild(Se),r.appendChild(L),ji(t,i);let Jt=e("aside","im-rail");Jt.setAttribute("aria-label","实时状态栏"),r.appendChild(Jt);let Dn=e("div","im-more-scrim");Dn.addEventListener("click",function(){te(!1)}),r.appendChild(Dn);let xe=e("div","im-more-sheet");xe.setAttribute("role","menu"),xe.setAttribute("aria-label","更多操作"),J=e("button"),J.type="button",J.appendChild(qt(i,o.主题==="light"?"夜":"日")),X=e("span",null,o.主题==="light"?"切到夜间":"切到日间"),J.appendChild(X),J.addEventListener("click",function(){u(o.主题==="light"?"dark":"light",!0),te(!1)});let Fe=e("button");Fe.type="button",Fe.appendChild(qt(i,"音乐")),Fe.appendChild(e("span",null,"音乐（尚未接入）")),Fe.addEventListener("click",function(){te(!1),vt("音频尚未接入，入口已预留。")});let Ge=e("button");Ge.type="button",Ge.appendChild(qt(i,"变量")),Ge.appendChild(e("span",null,"改变量")),Ge.addEventListener("click",function(){te(!1),On()});let Ve=e("button");Ve.type="button",Ve.appendChild(qt(i,"齿轮")),Ve.appendChild(e("span",null,"设置")),Ve.addEventListener("click",function(){te(!1),Pn()}),xe.appendChild(J),xe.appendChild(Fe),xe.appendChild(Ge),xe.appendChild(Ve),r.appendChild(xe);let di=e("nav","im-bnav");di.setAttribute("aria-label","底部导航");let pi={};Re.forEach(function(n){let s=e("button",null,n);s.type="button",s.addEventListener("click",function(){te(!1),pe(n)}),pi[n]=s,di.appendChild(s)});let Ae=e("button","is-more","更多");Ae.type="button",Ae.setAttribute("aria-expanded","false"),Ae.setAttribute("aria-haspopup","menu"),Ae.addEventListener("click",function(){te(r.getAttribute("data-more")!=="1")}),di.appendChild(Ae),r.appendChild(di),i.body.appendChild(r);let le=Hi({root:r,元素:e,清空:zt}),sa=Di({win:t,容器:se,状态:o,请求渲染:function(){Ji(jt())},切页:pe,元素:e,清空:zt,开灯箱:le.开灯箱});function te(n){r.setAttribute("data-more",n?"1":"0"),Ae.setAttribute("aria-expanded",n?"true":"false")}function ci(n){te(!1)}function Xe(){return!($||j||!o.显示||o.页!=="剧情"||r.getAttribute("data-hidden")==="1"||Le.classList.contains("is-hide")||typeof M.clientHeight=="number"&&M.clientHeight<=0)}function ee(){if(st=!0,Z&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(Z)}catch{}Z=0}typeof t.requestAnimationFrame=="function"?Z=t.requestAnimationFrame(function(){Z=0,st=!1}):st=!1}function Ki(){if(!Xe())return;if(V&&W&&W.parentNode===M){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0;return}let n=M.scrollHeight||0,s=M.clientHeight||0,l=M.scrollTop||0,g=Math.max(0,n-l-s);o.上次剧情顶=l,o.上次剧情底距=g,o.已滚动离开底部=g>120}function Ye(){if(lt&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(lt)}catch{}lt=0}}function ze(n){if(!n&&V&&W&&W.parentNode===M){o.已滚动离开底部=!1,o.上次剧情顶=0,o.上次剧情底距=0,Xt.classList.remove("is-on");return}!n&&o.已滚动离开底部||(Ye(),ee(),M.scrollTop=M.scrollHeight||0,o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=M.scrollTop||0,Xt.classList.remove("is-on"),typeof t.requestAnimationFrame=="function"&&(lt=t.requestAnimationFrame(function(){lt=0,!($||o.已滚动离开底部||!Xe())&&(ee(),M.scrollTop=M.scrollHeight||0,o.上次剧情顶=M.scrollTop||0,o.上次剧情底距=0)})))}function Rn(n,s){if(V&&W&&W.parentNode===M){o.已滚动离开底部=!1,Xt.classList.remove("is-on");return}if(!(n!==void 0?!!n:!!o.已滚动离开底部)){ze(!0);return}Ye();let g=function(){if($||!Xe())return;let k=Math.max(0,(M.scrollHeight||0)-(M.clientHeight||0)),b=s??(o.上次剧情顶!==null?o.上次剧情顶:k),z=Math.min(k,Math.max(0,b));ee(),M.scrollTop=z,o.上次剧情顶=z,o.上次剧情底距=Math.max(0,(M.scrollHeight||0)-z-(M.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Xt.classList.toggle("is-on",o.已滚动离开底部)};g(),typeof t.requestAnimationFrame=="function"&&(lt=t.requestAnimationFrame(function(){lt=0,g()}))}function la(){if(!pt)try{ft=i.body.style.overflow||"",i.body.style.overflow="hidden",pt=!0}catch{}}function Zi(){if(pt){try{i.body.style.overflow=ft}catch{}pt=!1}}function On(){ci(!1);let n=i.getElementById("mz-jsz-host"),s=n&&n.querySelector?n.querySelector(".mz-jsz-ball"):null;if(!s){vt("未检测到金手指模块。");return}try{let l=new(t.KeyboardEvent||KeyboardEvent)("keydown",{key:"Enter",bubbles:!0});s.dispatchEvent(l)}catch{vt("打开变量管理器失败。")}}let be=null;function de(){be&&(be.销毁(),be=null),Q&&Q.parentNode&&Q.parentNode.removeChild(Q),Q=null}function Pn(){if(ci(!1),Q){de();return}Q=e("div","im-set-scrim"),Q.setAttribute("role","dialog"),Q.setAttribute("aria-modal","true"),Q.setAttribute("aria-label","沉浸模式设置"),Q.addEventListener("click",function(xt){xt.target===Q&&de()});let n=e("div","im-set-card"),s=e("div","im-set-hd");s.appendChild(e("b",null,"沉浸模式设置"));let l=e("button","im-set-x");l.type="button",l.setAttribute("aria-label","关闭设置"),l.appendChild(qt(i,"关")),l.addEventListener("click",de),s.appendChild(l);let g=e("div","im-set-bd"),k=e("div","im-set-ava-box"),b=e("div","im-set-ava-top"),z=e("div","im-set-ava-prev");function x(xt){zt(z);let kt=Oe(xt);if(kt){let Et=e("img");Et.alt="玩家头像",Et.referrerPolicy="no-referrer",Et.addEventListener("error",function(){zt(z),z.textContent="我"}),Et.src=kt,z.appendChild(Et)}else z.textContent="我"}function R(xt){x(o.玩家头像),h=!0,clearTimeout(T),o.显示&&!j&&o.页==="剧情"&&(h=!1,Yt(jt(),!0)),vt(xt)}x(o.玩家头像);let O=e("div");O.appendChild(e("div",null,"玩家自定义头像 URL"));let ot=e("small",null,"支持 https://、http://、/相对路径 或 data:image/；保存在本地浏览器。");ot.style.color="var(--im-muted)",O.appendChild(ot),b.appendChild(z),b.appendChild(O),k.appendChild(b);let dt=e("input","im-set-url");dt.type="text",dt.inputMode="url",dt.placeholder="https://.../my-avatar.webp 或 /user/images/me.png",dt.value=o.玩家头像,dt.setAttribute("aria-label","玩家头像地址"),k.appendChild(dt);let et=e("div","im-set-acts"),At=e("button","im-set-btn","清空");At.type="button",At.addEventListener("click",function(){dt.value="",o.玩家头像=zn(t,""),R("已清空玩家头像")});let rt=e("button","im-set-btn is-pri","保存头像");rt.type="button",rt.addEventListener("click",function(){let xt=String(dt.value||"").trim(),kt=Oe(xt);if(xt&&!kt){vt("地址格式无效，请使用 http(s)://、/相对路径 或 data:image/。");return}o.玩家头像=zn(t,kt),R(o.玩家头像?"已保存玩家头像":"已清除玩家头像")}),et.appendChild(At),et.appendChild(rt),k.appendChild(et),g.appendChild(k);let bt=e("div","im-set-row");bt.appendChild(e("span","k","暗骰池"));let gt=e("button","im-switch");gt.type="button",gt.setAttribute("aria-label","暗骰池开关"),gt.setAttribute("aria-pressed",String(!!o.骰子)),gt.addEventListener("click",function(){o.骰子=Mi(!o.骰子),gt.setAttribute("aria-pressed",String(o.骰子)),be&&be.刷新()}),bt.appendChild(gt),g.appendChild(bt),be=_i({doc:i,元素:e,清空:zt,读池:Ai,掷一轮:ti,订阅骰池:zi,骰子已开:He}),g.appendChild(be.node);let Tt=e("div","im-set-row");Tt.appendChild(e("span","k","显示楼层数"));let ve=e("div","im-set-segs"),Ot=[];function Gt(){Ot.forEach(function(xt){xt.btn.setAttribute("aria-pressed",String(o.每页楼数===xt.val))})}Fi.forEach(function(xt){let kt=e("button","im-set-seg",String(xt));kt.type="button",kt.setAttribute("aria-label","默认显示 "+xt+" 层消息"),kt.addEventListener("click",function(){o.每页楼数===xt&&o.显示楼数===xt||(o.每页楼数=Fr(t,xt),o.显示楼数=o.每页楼数,Gt(),h=!0,clearTimeout(T),o.显示&&!j&&o.页==="剧情"&&(h=!1,Yt(jt(),!0)),vt("已切换为默认显示 "+xt+" 层"))}),Ot.push({val:xt,btn:kt}),ve.appendChild(kt)}),Gt(),Tt.appendChild(ve),g.appendChild(Tt);let ce=e("div","im-set-row");ce.appendChild(e("span","k","日夜主题"));let me=e("button","im-set-btn",o.主题==="light"?"切到夜间":"切到日间");me.type="button",me.addEventListener("click",function(){u(o.主题==="light"?"dark":"light",!0),me.textContent=o.主题==="light"?"切到夜间":"切到日间"}),ce.appendChild(me),g.appendChild(ce);let ht=e("div","im-set-row");ht.appendChild(e("span","k","界面模式"));let St=e("button","im-set-btn","切回原生模式");St.type="button",St.addEventListener("click",function(){de(),Ce()}),ht.appendChild(St),g.appendChild(ht),n.appendChild(s),n.appendChild(g),Q.appendChild(n),r.appendChild(Q)}function da(){try{let n=i.querySelector("#option_regenerate, #regenerate");if(n&&typeof n.click=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,n.click(),ze(!0),vt("已触发重写");return}let s=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern.getContext():null;if(s&&typeof s.regenerate=="function"){o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null,s.regenerate(),ze(!0),vt("已触发重写");return}vt("当前环境未检测到酒馆重写入口")}catch{vt("触发重写失败，请切回原生模式操作。")}}function $n(){let n=String(Mt.value||"").trim();if(!n)return;let s=i.querySelector("#send_textarea"),l=i.querySelector("#send_but");if(!s){vt("未找到酒馆输入框，草稿已保留。");return}let g=String(s.value||"").replace(/\s+$/,"");s.value=g?g+`
`+n:n;try{s.dispatchEvent(new(t.Event||Event)("input",{bubbles:!0}))}catch{}try{let k=i.querySelector("#options");if(k&&typeof t.getComputedStyle=="function"&&t.getComputedStyle(k).display!=="none"){let b=i.querySelector("#options_button");b&&typeof b.click=="function"&&b.click()}}catch{}if(l&&typeof l.click=="function"){Mt.value="",$e(),o.已滚动离开底部=!1,o.上次剧情底距=0,o.上次剧情顶=null;try{l.click()}catch{Mt.value=n,$e(),vt("触发发送失败，草稿已保留。");return}ze(!0),vt("已发送行动")}else Mt.value="",$e(),vt("已填入酒馆输入框，请切回原生模式手动发送。")}function Fn(){Re.forEach(function(n){let s=o.页===n;yt[n]&&(s?yt[n].setAttribute("aria-current","page"):yt[n].removeAttribute("aria-current")),pi[n]&&(s?pi[n].setAttribute("aria-current","page"):pi[n].removeAttribute("aria-current"))})}function pe(n){Re.includes(n)||(n="剧情"),o.页==="剧情"&&n!=="剧情"&&Ki(),o.页=n,Pr(t,n),Fn();let l=n==="剧情";Ee.classList.toggle("is-hide",!l),Le.classList.toggle("is-hide",!l),Se.classList.toggle("is-hide",!l),se.classList.toggle("is-hide",l);let g=jt();Ji(g),l&&Rn()}function pa(n){let s=n.世界||{};zt(at),zt(Ct);let l=Gr(s);l.length>1?(l.slice(0,-1).forEach(function(R,O){O>0&&at.appendChild(e("span","sep","/")),at.appendChild(i.createTextNode(R))}),at.style.display="",Ct.textContent=l[l.length-1]):(at.style.display="none",Ct.textContent=l[0]);let g=l.join(" · ");Ct.title=g,at.title=g,zt(Lt);let k=s.时刻||{};if(k.月&&k.日){let x=String(k.月).padStart(2,"0"),R=String(k.日).padStart(2,"0");Lt.appendChild(e("span","im-cal-big",x+"/"+R));let O=e("span","im-cal-sub"),ot=(k.年?k.年+"年":"")+(k.时间?(k.年?" · ":"")+k.时间:"");ot&&O.appendChild(e("b",null,ot)),s.天气&&O.appendChild(e("span",null,s.天气)),Lt.appendChild(O)}else Lt.textContent=ki(s.时刻)+(s.天气?" · "+s.天气:"");let b=Tn(s);ct.setAttribute("data-bg-tone",b.tone),Qt.classList.toggle("is-hide",!b.url),b.url?(A.src!==b.url&&(A.src=b.url),A.style.display="block"):A.style.display="none";let z=String(s.深度)+"|"+String(s.位置&&s.位置.小区域||"");o.上次位置键=z}function mi(n,s,l,g){let k=e("div","im-vg "+g),b=e("div","im-vg-top");b.appendChild(e("span","im-vg-lb",n));let z=e("span","im-vg-n"),x=String(s||"").split("/");z.appendChild(e("b",null,x[0])),x.length>1&&z.appendChild(e("small",null,"/"+x[1])),b.appendChild(z);let R=e("div","im-vg-tr"),O=e("i");return O.style.width=Math.max(0,Math.min(100,l))+"%",R.appendChild(O),k.appendChild(b),k.appendChild(R),k}function ca(n){zt(Ee);let s=n.玩家||{生命:{},状态:{异常:{}}},l=s.生命||{},g=l.最大HP>0&&l.当前HP/l.最大HP<.3,k=n.饱食度<30,b=n.士气<30,z=s.状态&&s.状态.异常||{},x=Object.keys(z);s.状态&&s.状态.体虚&&x.unshift("体虚");let R=e("button","im-mv-nums");R.type="button",R.setAttribute("aria-label","查看玩家状态详情");let O=(et,At,rt,bt)=>{let gt=e("span","im-mv-chip "+et+(bt?" is-low":""));gt.appendChild(e("i")),gt.appendChild(i.createTextNode(At+" "+Math.max(0,Math.round(rt||0)))),R.appendChild(gt)};O("hp","HP",l.当前HP,g),l.最大MP>0&&O("mp","MP",l.当前MP,!1),O("sat","饱",n.饱食度,k),O("mor","士",n.士气,b),x.length&&R.appendChild(e("span","im-mv-ail",x[0]+(x.length>1?"+"+(x.length-1):""))),R.addEventListener("click",function(){pe("玩家")}),Ee.appendChild(R);let ot=Object.keys(n.在场||{}).length,dt=e("button","im-mv-party","在场 "+ot+" ›");dt.type="button",dt.addEventListener("click",function(){pe("关系")}),Ee.appendChild(dt)}function ma(n){ca(n),zt(Jt);let s=n.玩家||{生命:{},状态:{异常:{}},金钱:0},l=s.生命||{},g=n.饱食度<30,k=n.士气<30,b=s.状态&&s.状态.异常||{},z=Object.keys(b);s.状态&&s.状态.体虚&&z.unshift("体虚");let x=e("section"),R=e("div","im-vitals-hd");R.appendChild(e("span",null,"状态 · VITALS")),R.appendChild(e("i")),x.appendChild(R);let O=e("div","im-vgrid");O.appendChild(mi("HP",Math.max(0,Math.round(l.当前HP||0))+"/"+Math.max(0,Math.round(l.最大HP||0)),l.最大HP>0?l.当前HP/l.最大HP*100:0,"hp")),O.appendChild(mi("MP",Math.max(0,Math.round(l.当前MP||0))+"/"+Math.max(0,Math.round(l.最大MP||0)),l.最大MP>0?l.当前MP/l.最大MP*100:0,"mp")),O.appendChild(mi(g?"饱食 · 低":"饱食",String(Math.max(0,Math.round(n.饱食度||0))),n.饱食度||0,g?"low":"sat")),O.appendChild(mi(k?"士气 · 低":"士气",String(Math.max(0,Math.round(n.士气||0))),n.士气||0,k?"low":"mor")),x.appendChild(O);let ot=e("div","im-sub-row"),dt=e("div","im-ail-wrap");z.length?z.forEach(function(Vt){let Bt=b[Vt]||{},ke=Vt+(Vt!=="体虚"&&Bt.级?"·"+Bt.级+"级":"")+(Bt.部位?" "+Bt.部位:"")+(Bt.剩余?" "+Bt.剩余:""),Te=e("span","im-pill",ke);Te.setAttribute("data-lv",Vt==="体虚"?"0":String(Bt.级||1)),dt.appendChild(Te)}):dt.appendChild(e("span","im-quiet","无异常")),ot.appendChild(dt),ot.appendChild(e("span","im-gold-camp",(s.金钱||0)+" G · "+(n.世界&&n.世界.营地||"未设营地"))),x.appendChild(ot),Jt.appendChild(x);let et=e("div","im-tilt-sep");et.appendChild(qt(i,"斜线分隔1")),Jt.appendChild(et);let At=n.在场||{},rt=Object.keys(At),bt=e("section","im-party-sec"),gt=e("div","im-party-hd");gt.appendChild(e("b",null,"此刻在场 · "+rt.length+" 人"));let Tt=e("button","im-party-link","查看全部 → 关系");Tt.type="button",Tt.addEventListener("click",function(){ci(!1),pe("关系")}),gt.appendChild(Tt),bt.appendChild(gt);let ve=e("div","im-party-list");rt.length?rt.forEach(function(Vt){let Bt=At[Vt]||{},ke=e("div","im-p-row"),Te=e("div","im-p-top");Te.appendChild(e("span","im-p-name",Vt)),Bt.此刻状态&&Te.appendChild(e("span","im-p-state",Bt.此刻状态)),ke.appendChild(Te),Bt.心声&&ke.appendChild(e("div","im-p-thought","「"+Bt.心声+"」")),ve.appendChild(ke)}):ve.appendChild(e("div","im-quiet","当前独自一人")),bt.appendChild(ve),Jt.appendChild(bt);let Ot=e("div","im-tilt-sep");Ot.appendChild(qt(i,"斜线分隔2")),Jt.appendChild(Ot);let Gt=e("section","im-acc-sec"),ce=n.委托||{},me=Object.keys(ce),ht=e("button","im-acc-btn is-gold");ht.type="button",ht.setAttribute("aria-expanded",String(o.委托展开)),ht.appendChild(e("span",null,"委托"));let St=e("span","arr");St.appendChild(qt(i,"下角")),ht.appendChild(St);let xt=e("div","im-acc-body"+(o.委托展开?"":" is-hide"));me.length?me.forEach(function(Vt){let Bt=ce[Vt]||{},ke=[Vt,Bt.报酬,Bt.状态].filter(Boolean).join(" · ");xt.appendChild(e("div","im-acc-line",ke))}):xt.appendChild(e("div","im-quiet","暂无进行中的委托")),ht.addEventListener("click",function(){o.委托展开=!o.委托展开,ht.setAttribute("aria-expanded",String(o.委托展开)),xt.classList.toggle("is-hide",!o.委托展开)}),Gt.appendChild(ht),Gt.appendChild(xt);let kt=(n.世界&&n.世界.传闻||[]).filter(Boolean),Et=e("button","im-acc-btn is-cyan");Et.type="button",Et.setAttribute("aria-expanded",String(o.传闻展开)),Et.appendChild(e("span",null,"传闻"));let Ke=e("span","arr");Ke.appendChild(qt(i,"下角")),Et.appendChild(Ke);let Kt=e("div","im-acc-body"+(o.传闻展开?"":" is-hide"));kt.length?kt.forEach(function(Vt){Kt.appendChild(e("div","im-acc-line is-muted",Vt))}):Kt.appendChild(e("div","im-quiet","今日暂无新传闻")),Et.addEventListener("click",function(){o.传闻展开=!o.传闻展开,Et.setAttribute("aria-expanded",String(o.传闻展开)),Kt.classList.toggle("is-hide",!o.传闻展开)}),Gt.appendChild(Et),Gt.appendChild(Kt),Jt.appendChild(Gt),n.GM锐评&&Jt.appendChild(e("div","im-gm-note","GM："+n.GM锐评))}function fa(n){if(d.has(n))return d.get(n);let s=Bi(n)||"";return d.set(n,s),s}function Wi(n,s,l){let g=e("div",s),k=l!==void 0?Oe(l):fa(n);if(!k)return g.textContent=String(n||"？").slice(0,1),g;let b=e("img");return b.alt=String(n||""),b.loading=l!==void 0?"eager":"lazy",b.decoding="async",l!==void 0&&(b.referrerPolicy="no-referrer"),b.addEventListener("error",function(){zt(g),g.textContent=String(n||"？").slice(0,1)}),b.src=k,g.appendChild(b),g}function ua(n){let s=String(n||"").trim(),l=e("button","im-codex");l.type="button",l.setAttribute("aria-label","查看"+s+"大图"),l.appendChild(e("span","im-codex-tab","图鉴"));let g=e("div","im-codex-pic"),k=ii(s),b=ei(s);if(k||b){let x=e("img");x.alt=s,x.loading="lazy",x.decoding="async";let R=!1;x.addEventListener("error",function(){if(!R&&b&&x.src!==b){R=!0,x.src=b;return}zt(g),g.appendChild(e("div","im-codex-fallback","CG · "+s))}),x.src=k||b,g.appendChild(x)}else g.appendChild(e("div","im-codex-fallback","CG · "+s));l.appendChild(g);let z=e("div","im-codex-foot");return z.appendChild(e("span","im-codex-name","图鉴 · "+s)),z.appendChild(e("span","im-codex-cue","点击放大")),l.appendChild(z),l.addEventListener("click",function(){le.开灯箱(s,null)}),l}function ga(n){let s=O=>{for(let ot of O){let dt=n.querySelector&&n.querySelector(ot);if(dt&&dt.textContent)return dt.textContent.trim()}return""},l=n.getAttribute("data-r")||s([".mz-r",".custom-mz-r"])||"判定",g=s([".mz-n",".custom-mz-n"]),k=s([".mz-v",".custom-mz-v"]),b=s(["em"]),z=s([".mz-sk",".custom-mz-sk"]),x=[];g&&x.push(g),k&&x.push(k+(b?"/"+b:"")),z&&x.push(z),x.push(l);let R=e("span","im-check",x.join("｜"));return R.setAttribute("data-r",l),R}function ha(n,s,l){let g=e("div","im-dlg is-npc");g.appendChild(Wi(n,"im-ava"));let k=e("div","im-dlg-body");k.appendChild(e("div","im-spk-tag",n));let b=e("div","im-bubble-npc"),z=e("p");return l?String(s||"").split(/([「『“"][^」』”"]*[」』”"])/g).forEach(function(R){R&&(/^[「『“"][\s\S]*[」』”"]$/.test(R)?z.appendChild(i.createTextNode(R)):z.appendChild(e("span","im-dlg-act",R)))}):z.textContent=String(s||""),b.appendChild(z),k.appendChild(b),g.appendChild(k),g}function xa(n){let s=e("div","im-dlg is-user"),l=e("div","im-bubble-user");return l.appendChild(e("p",null,n)),s.appendChild(l),s.appendChild(Wi("我","im-ava",o.玩家头像)),s}function ba(n){let s=n.querySelector&&n.querySelector(".mz-qsin, .custom-mz-qsin"),l=n.querySelector&&n.querySelector(".mz-qwho, .custom-mz-qwho"),g=n.querySelector&&n.querySelector(".mz-t, .custom-mz-t"),k=s&&s.textContent?s.textContent.trim():"",b=l&&l.textContent?l.textContent.trim():"",z=g&&g.textContent?g.textContent.trim():String(n.textContent||"").trim(),x=Tr[k]||{色:"#d96a2b",字:k.slice(0,1)||"念"},R=e("div","im-closeup-wrap"),O=e("article","im-closeup");O.style.setProperty("--cu-color",x.色),O.appendChild(e("span","im-cu-wm",x.字)),O.appendChild(Wi(b||"？","im-cu-ava"));let ot=e("div","im-cu-content"),dt=e("div","im-cu-meta");return k&&dt.appendChild(e("span","im-cu-sin",k)),b&&dt.appendChild(e("span","im-cu-who",b)),ot.appendChild(dt),ot.appendChild(e("p","im-cu-line",z)),O.appendChild(ot),R.appendChild(O),R}function Gn(n,s,l,g){let k=String(n||"").split(/\n+/),b=g||Vi(l.人物,l.在场),z=[];function x(){let R=z.map(dt=>dt.trim()).filter(Boolean).join(`
`);if(z=[],!R)return;let O=e("div","im-narr-wrap"),ot=e("div","im-narr");R.split(`
`).forEach(function(dt){ot.appendChild(e("p",null,dt))}),O.appendChild(ot),s.push(O)}k.forEach(function(R){let O=R.trim();if(!O||ai(O))return;let ot=_n(O,l.人物,l.在场,b);ot?(x(),s.push(ha(ot.speaker,ot.content,ot.mixed))):z.push(O)}),x()}function Ui(n,s){let l=n.getAttribute&&n.getAttribute("is_user")==="true",g=e("article","im-floor"+(l?" is-user":"")),k=n.querySelector&&n.querySelector(".mes_text")||n;if(!l&&fi(n))return g;if(l)return g.appendChild(xa(String(k.textContent||"").trim()||"（空消息）")),g;let b=Vi(s.人物,s.在场),z=[],x=!1,R=null;function O(){R&&R.childNodes&&R.childNodes.length&&z.push(R),R=null}function ot(){return R||(R=e("div","im-narr-wrap")),R}function dt(et){if(!et)return;if(et.nodeType===3){let bt=String(et.textContent||"");if(!bt.trim())return;if(ai(bt)){x=!0;return}bt.split(/\n+/).some(Tt=>!!_n(Tt,s.人物,s.在场,b))?(O(),Gn(bt,z,s,b)):ot().appendChild(e("p","im-narr",bt.trim()));return}if(et.nodeType!==1)return;let At=String(et.tagName||"").toUpperCase();if(Xr(et,At)){x=!0;return}if(ne(et,"mz-d")){ot().appendChild(ga(et));return}let rt=At==="FIGURE"&&et.getAttribute&&et.getAttribute("data-id")?et:ne(et,"mz-cgw")&&et.querySelector?et.querySelector("figure[data-id]"):null;if(rt&&rt.getAttribute("data-id")){O(),z.push(ua(rt.getAttribute("data-id")));return}if(ne(et,"mz-qw")){O(),z.push(ba(et));return}if(At==="P"||At==="DIV"||At==="SECTION"||At==="BLOCKQUOTE"){if(!et.querySelector||!et.querySelector(Vr)){let gt=String(et.textContent||"").trim();if(!gt)return;if(ai(gt)){x=!0;return}O(),Gn(gt,z,s,b);return}Array.prototype.forEach.call(et.childNodes||[],dt),O();return}At!=="BR"&&Array.prototype.forEach.call(et.childNodes||[],dt)}if(Array.prototype.forEach.call(k.childNodes||[],dt),O(),z.length)z.forEach(function(et){g.appendChild(et)});else{if(x||fi(n))return g;let et=e("div","im-narr-wrap");et.appendChild(e("p","im-narr",String(k.textContent||"").trim()||"（空消息）")),g.appendChild(et)}return g}function Vn(){let n=i.querySelector("#chat");return!n||!n.querySelectorAll?[]:Array.prototype.slice.call(n.querySelectorAll(".mes"))}function fi(n){if(!n)return!1;try{if(n.querySelector&&n.querySelector("#mf-setup"))return!0;let s=n.getAttribute?n.getAttribute("mesid"):null,l=n.getAttribute?n.getAttribute("is_user")==="true":!1,g=String(n.textContent||"");if(g.includes("【开局向导】")||(s==="0"||s===0)&&!l&&(g.includes("冒险者登记")||n.querySelector&&n.querySelector("iframe, .TH-render")||!Qi()&&!g.trim()))return!0}catch{}return!1}function Xn(){if(clearTimeout(f),f=0,m=0,V&&typeof V.销毁=="function")try{V.销毁()}catch{}V=null,W&&W.parentNode&&W.parentNode.removeChild(W),W=null}function va(){if(V&&W){if(typeof V.设定主题=="function")try{V.设定主题(o.主题)}catch{}return W}let n=t.__DMK_SETUP_LOADER__;if(!n||typeof n.挂载!="function")return null;let s=e("div","im-wizard-wrap"),l=e("div","im-wizard-bar");l.appendChild(e("b",null,"冒险者登记 · 沉浸建档"));let g=e("button","im-empty-act is-ghost","回原生 #0");g.type="button",g.style.padding="4px 10px",g.style.fontSize="11.5px",g.addEventListener("click",Ce),l.appendChild(g),s.appendChild(l);let k=e("div","im-wizard-host");k.addEventListener("setup:done",function(){N=!0,vt("建档已完成，正在开启第一段剧情…"),ui(!0),en(!0)}),s.appendChild(k);try{let b=n.挂载(k,{影子根:!0,内嵌:!0,主题:o.主题,文档:i});return b?(V=b,W=s,m=0,clearTimeout(f),f=0,o.已滚动离开底部=!1,Xt.classList.remove("is-on"),s):null}catch(b){return console.warn("[迷宫饭·沉浸] 内嵌建档挂载失败，回退原生入口",b&&b.message),null}}function Qi(){try{let n=typeof getVariables=="function"?getVariables:t.getVariables;return typeof n!="function"?!1:!!(n({type:"chat"})||{}).迷宫饭_已发建档消息}catch{return!1}}function Yn(n,s){let l=s.length===1&&(fi(s[0])||String(s[0].getAttribute&&s[0].getAttribute("mesid"))==="0"||!!t.__DMK_SETUP_LOADER__);if(!Qi()&&(l||s.length===0||!n||!n.就绪)||N){let z=va();if(z)return z;let x=e("div","im-empty-story");if((l||s.some(fi))&&m<15&&!$){x.appendChild(e("b",null,"冒险者登记 · 正在载入")),x.appendChild(e("p",null,"正在连接首楼建档向导，稍候片刻即可直接在此完成建档。")),f||(f=setTimeout(function(){f=0,m+=1,!$&&o.显示&&!j&&Yt(jt(),!0)},400));let ot=e("button","im-empty-act is-ghost","直接回原生建档 →");return ot.type="button",ot.addEventListener("click",Ce),x.appendChild(ot),x}x.appendChild(e("b",null,"冒险者登记 · 尚未建档")),x.appendChild(e("p",null,l?"未检测到运行中的建档向导入口。可以切回原生完成建档，或等首楼脚本载入后再试。":"当前变量还没初始化。先切回原生模式完成首楼建档，或检查 MVU 与 [initvar] 是否就位。"));let O=e("button","im-empty-act","切回原生完成建档 →");return O.type="button",O.addEventListener("click",Ce),x.appendChild(O),x}let b=e("div","im-empty-story");return b.appendChild(e("b",null,"建档已完成")),b.appendChild(e("p",null,"正在等待第一段剧情，也可以直接在下方输入框发出行动。")),b}function Kn(n){let s=M.firstChild,l=s&&(s.className==="im-load-more"||s.classList&&s.classList.contains("im-load-more"))?s:M.querySelector?M.querySelector(".im-load-more"):null;if(n<=0){l&&l.parentNode&&l.parentNode.removeChild(l);return}let g="载入更早楼层（剩余 "+n+" 楼）";if(l){l.textContent=g;return}let k=e("button","im-load-more",g);k.type="button",k.addEventListener("click",function(){let b=M.scrollHeight||0,z=M.scrollTop||0;o.显示楼数+=o.每页楼数,Yt(jt(),!0,!1,!0);let x=Math.max(0,z+((M.scrollHeight||0)-b));ee(),M.scrollTop=x,o.上次剧情顶=x,o.上次剧情底距=Math.max(0,(M.scrollHeight||0)-x-(M.clientHeight||0)),o.已滚动离开底部=o.上次剧情底距>120,Xt.classList.toggle("is-on",o.已滚动离开底部)}),M.firstChild&&typeof M.insertBefore=="function"?M.insertBefore(k,M.firstChild):M.appendChild(k)}function Yt(n,s,l,g){let k=Vn();if(!k.length){nt=[];let rt=Yn(n,k);if(rt&&rt===W&&rt.parentNode===M)return;ee(),zt(M),M.appendChild(rt);return}let b=k.length,z=Math.max(0,b-o.显示楼数),x=k.slice(z),R=z;if(!s&&nt.length>0&&!V){let rt=x.length?nt.indexOf(x[0]):-1,bt=rt>=0?nt.length-rt:0,gt=rt>=0&&bt>0&&bt<=x.length;if(gt){for(let Tt=0;Tt<bt;Tt++)if(nt[rt+Tt]!==x[Tt]){gt=!1;break}}if(gt&&Array.prototype.slice.call(M.children).filter(Ot=>!ne(Ot,"im-load-more")&&!ne(Ot,"im-empty-story")&&!ne(Ot,"im-wizard-wrap")).length>0){let Ot=!1,Gt=0;if(rt>0){ee();for(let ht=0;ht<rt;ht++){let St=p.get(nt[ht]);St&&St.node&&St.node.parentNode===M&&(Gt+=St.node.offsetHeight||0,M.removeChild(St.node))}}Kn(R);let ce=l&&bt===x.length&&bt>0?bt-1:0;for(let ht=ce;ht<bt;ht++){let St=x[ht],xt=Gi(St,o.玩家头像),kt=p.get(St);if(kt&&kt.fp===xt)continue;let Et=Ui(St,n),Ke=!Et||!Et.children||Et.children.length===0,Kt=kt&&kt.node;if(p.set(St,{fp:xt,node:Et,空:Ke}),Ke){Kt&&Kt.parentNode===M&&M.removeChild(Kt);continue}if(Kt&&Kt.parentNode===M)M.replaceChild(Et,Kt),ht===x.length-1&&(Ot=!0);else{Yt(n,!0);return}}for(let ht=bt;ht<x.length;ht++){let St=x[ht],xt=Gi(St,o.玩家头像),kt=Ui(St,n),Et=!kt||!kt.children||kt.children.length===0;p.set(St,{fp:xt,node:kt,空:Et}),Et||(M.appendChild(kt),Ot=!0)}if(nt=x.slice(),!Array.prototype.slice.call(M.children).some(ht=>ne(ht,"im-floor"))){Yt(n,!0);return}if(o.已滚动离开底部){if(Gt>0){let ht=Math.max(0,(M.scrollTop||0)-Gt);ee(),M.scrollTop=ht,o.上次剧情顶=ht}}else Ot&&ze(!1);return}}let O=o.已滚动离开底部,ot=M.scrollTop||0,dt=Xe()&&(ot>0||!o.已滚动离开底部)?ot:o.上次剧情顶,et=0,At=[];if(x.forEach(function(rt){let bt=Gi(rt,o.玩家头像),gt=Ui(rt,n),Tt=!gt||!gt.children||gt.children.length===0;p.set(rt,{fp:bt,node:gt,空:Tt}),Tt||(At.push(gt),et+=1)}),et===0){nt=[];let rt=Yn(n,k);if(rt&&rt===W&&rt.parentNode===M)return;ee(),zt(M),M.appendChild(rt);return}N=!1,Xn(),ee(),zt(M),Kn(R),At.forEach(function(rt){M.appendChild(rt)}),nt=x.slice(),g||Rn(O,dt)}function Ji(n){if(o.页==="剧情"){let l=h||!M.children.length;h=!1,Yt(n,l);return}let s=se.scrollTop||0;if(zt(se),!n.就绪){se.appendChild(e("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}sa.渲染页(o.页,n),se.scrollTop=s}function ui(n){if($||j||!o.显示)return;let s=jt();Fn(),pa(s),ma(s);let l=o.页==="剧情";if(Ee.classList.toggle("is-hide",!l),Le.classList.toggle("is-hide",!l),Se.classList.toggle("is-hide",!l),se.classList.toggle("is-hide",l),l){let g=!!n||h;h=!1,Yt(s,g)}else Ji(s)}function tn(){if($||j||!o.显示||o.页!=="剧情")return;let n=Date.now();Y=n+700,clearTimeout(T);let s=n-H,l=function(){B=0,H=Date.now(),!($||j||!o.显示||o.页!=="剧情")&&Yt(jt(),!1,!0)};s>=300?(clearTimeout(B),l()):B||(B=setTimeout(l,300-s))}function en(n){if(n&&(h=!0),!n&&Date.now()<Y){tn();return}clearTimeout(T),T=setTimeout(function(){if($||j||!o.显示||o.页!=="剧情")return;let s=function(){I=0;let l=h;h=!1,Yt(jt(),l,!1)};typeof t.requestAnimationFrame=="function"?(I&&t.cancelAnimationFrame(I),I=t.requestAnimationFrame(s)):s()},80)}function ka(){if(C||typeof MutationObserver!="function")return;let n=i.querySelector("#chat");if(n)try{C=new MutationObserver(function(){Date.now()<Y?tn():en(!1)}),C.observe(n,{childList:!0,subtree:!0,characterData:!0})}catch{}}function nn(){if(C){try{C.disconnect()}catch{}C=null}if(clearTimeout(T),clearTimeout(B),B=0,I&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(I)}catch{}I=0}}function Zn(){if(!($||j)){o.显示=!0,r.removeAttribute("data-hidden"),i.body.setAttribute("data-dmk-mode","immersion"),la();try{t.dispatchEvent(new(t.Event||Event)("mz-shell-close"))}catch{}try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}ka(),ui(!0);try{t.localStorage.setItem(qn,"immersion")}catch{}}}function ya(){$||(o.页==="剧情"&&Ki(),Ye(),o.显示=!1,r.setAttribute("data-hidden","1"),ci(!1),le.关灯箱(),de(),nn(),i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),Zi())}let Wn=function(n){if(!(!o.显示||j||$||n.key!=="Escape")){if(le.已开()){n.stopPropagation(),le.关灯箱();return}if(Q){n.stopPropagation(),de();return}r.getAttribute("data-more")==="1"&&(n.stopPropagation(),te(!1))}};i.addEventListener("keydown",Wn);let wa=Ei(function(){o.显示&&!j&&!$&&ui(!1)}),gi=An(t);function Un(n){$||(j=!n,n?o.显示&&Zn():(o.页==="剧情"&&Ki(),Ye(),r.setAttribute("data-hidden","1"),nn(),le.关灯箱(),de(),ue(i),i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),Zi()))}function Qn(){if($||S)return;let n=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!n||!n.CHAT_CHANGED){w<20&&(w+=1,y=setTimeout(Qn,500));return}try{let s=eventOn(n.CHAT_CHANGED,function(){if($)return;let l=An(t);if(l!==void 0){if(!gi&&l){gi=l,Un(!0);return}gi&&Un(l===gi)}});S=function(){s&&typeof s.stop=="function"&&s.stop()}}catch{}}Qn();function rn(){if($)return;let n=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!n){ut<20&&(ut+=1,U=setTimeout(rn,500));return}let s=["MESSAGE_EDITED","MESSAGE_DELETED"],l=["CHARACTER_MESSAGE_RENDERED","USER_MESSAGE_RENDERED","GENERATION_ENDED"],g=s.concat(l,["STREAM_TOKEN_RECEIVED"]),k=!1;g.forEach(function(b){if(!F.has(b)){if(!n[b]){k=!0;return}try{let z=b==="STREAM_TOKEN_RECEIVED"?tn:function(){en(s.includes(b))},x=eventOn(n[b],z);F.add(b),v.push(function(){x&&typeof x.stop=="function"&&x.stop()})}catch{}}}),k&&ut<20&&(ut+=1,U=setTimeout(rn,500))}rn();let Jn=function(){$||!o.显示||j||V||Vn().length>1||Qi()&&!N||(m=0,Yt(jt(),!0))};try{t.addEventListener("dmk-setup-ready",Jn)}catch{}let tr=function(){try{let n=t.localStorage.getItem($i)==="light"?"light":"dark";n!==o.主题&&u(n,!1)}catch{}};try{t.addEventListener("mz-theme-change",tr)}catch{}let hi=typeof window<"u"?window:t,xi=function(){$||bi.销毁()};try{hi.addEventListener("pagehide",xi,{once:!0})}catch{}try{hi.addEventListener("unload",xi,{once:!0})}catch{}let bi={显示:Zn,隐藏:ya,切换页面:pe,刷新:function(){ui(!0)},状态:o,销毁:function(){if(!$){if($=!0,nn(),Ye(),Z&&typeof t.cancelAnimationFrame=="function"){try{t.cancelAnimationFrame(Z)}catch{}Z=0}clearTimeout(y),clearTimeout(U);try{wa()}catch{}try{S&&(S(),S=null)}catch{}v.forEach(function(n){try{n()}catch{}}),v=[],F.clear();try{t.removeEventListener("dmk-setup-ready",Jn)}catch{}try{t.removeEventListener("mz-theme-change",tr)}catch{}try{i.removeEventListener("keydown",Wn)}catch{}try{hi.removeEventListener("pagehide",xi)}catch{}try{hi.removeEventListener("unload",xi)}catch{}Xn(),le.关灯箱(),de(),ue(i),i.body.getAttribute("data-dmk-mode")==="immersion"&&i.body.removeAttribute("data-dmk-mode"),Zi(),d.clear(),r.parentNode&&r.parentNode.removeChild(r);try{delete t.__DMK_IMMERSION__}catch{t.__DMK_IMMERSION__=void 0}Zr=null}}};return t.__DMK_IMMERSION__=bi,Zr=bi,bi}var Zr,Wa,Qr=Wt(()=>{We();Qe();ni();fn();xn();Ri();Ar();wn();Kr();Zr=null;Wa=Wr});var er=`/* ============================================================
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
`;Qe();fn();xn();Ri();var Xi="dmk-root",si="dmk-capsule",na="dmk:shell:pos",ra="dmk:shell:page",aa="dmk:theme",Bn="dmk:mode",Ua={锅:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M2 12h2M20 12h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3"/></svg>',日:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2 12h2.2M19.8 12H22M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/></svg>',夜:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',齿轮:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',关:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},Qa=`
#${Xi}{position:fixed;inset:0;z-index:2147483640;pointer-events:none;
  font-family:-apple-system,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;color:var(--ink)}
#${Xi} *{box-sizing:border-box;min-width:0}

/* ===== 悬浮球（八角斜切印章，与金手指同款） ===== */
#${si}{position:fixed;width:44px;height:44px;padding:0;pointer-events:auto;
  border:2px solid var(--ball-ring);background:var(--ball-bg);color:var(--ball-fg);
  display:flex;align-items:center;justify-content:center;cursor:grab;
  clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
  user-select:none;-webkit-user-select:none;touch-action:none;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.45);
  transition:background 120ms ease,color 120ms ease,transform 120ms ease;
  -webkit-tap-highlight-color:transparent}
#${si}:active{cursor:grabbing}
#${si}:hover{background:var(--crimson);border-color:var(--crimson);color:#fff}
#${si} svg{width:20px;height:20px;display:block;pointer-events:none}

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
`,Jr=null;function ge(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function ta(t){try{let i=t.SillyTavern&&typeof t.SillyTavern.getContext=="function"?t.SillyTavern:typeof window<"u"&&window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!i)return;let a=i.getContext();if(!a)return;if(a.groupId)return"g:"+String(a.groupId);if(a.characterId!==void 0&&a.characterId!==null&&a.characterId!==""){let e=a.characters&&a.characters[a.characterId];return"c:"+String(e&&e.avatar||a.characterId)}return""}catch{return}}function K(t,i,a){let e=ge().document.createElement(t);return i&&(e.className=i),a!=null&&(e.textContent=String(a)),e}function oi(t){let i=K("span");return i.style.display="inline-flex",i.innerHTML=Ua[t]||"",i.firstChild||i}function Pe(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Ja(){try{let t=ge().localStorage.getItem(na);if(t){let i=JSON.parse(t);if(typeof i.x=="number"&&typeof i.y=="number")return i}}catch{}return{x:.96,y:.42}}function to(t){try{ge().localStorage.setItem(na,JSON.stringify(t))}catch{}}function ea(){try{return ge().localStorage.getItem(aa)==="dark"?"dark":"light"}catch{return"light"}}function eo(t){try{ge().localStorage.setItem(aa,t==="dark"?"dark":"light")}catch{}}function io(){try{let t=ge().localStorage.getItem(ra)||"";return t==="角色"||t==="里程碑"?"玩家":t==="传闻"?"世界":ri.includes(t)?t:""}catch{return""}}function ia(t){try{ge().localStorage.setItem(ra,t)}catch{}}function Nn(t){try{return t.localStorage.getItem(Bn)==="immersion"?"immersion":"native"}catch{return"native"}}function oa(){let t=ge(),i=t.__DMK_SHELL__;if(i){if(t.document.getElementById(Xi))return i;i.销毁()}let a=t.document,e=K("div");e.id=Xi;let d=K("style");d.textContent=er+`
`+Ii+`
`+Qa,e.appendChild(d);let p={开:!1,页:io()||"玩家",主题:ea(),骰子:He(),滚:0,地图视图:"迷宫",地图缩放:100,选中地点:null,手机玩家页:"状态",手机世界页:"地图",手机料理页:"灶台",灶台主材:"",灶台辅材:"无",灶台做法:fe[0]||"煮"};function r(c,tt){if(p.主题=c==="dark"?"dark":"light",e.setAttribute("data-theme",p.主题),Z&&(Pe(Z),Z.appendChild(oi(p.主题==="dark"?"日":"夜")),Z.title=p.主题==="dark"?"切换日间":"切换夜间",Z.setAttribute("aria-label",Z.title)),tt){eo(p.主题);try{t.dispatchEvent(new(t.Event||Event)("mz-theme-change"))}catch{}}}let E=K("button",null);E.id=si,E.title="打开迷宫饭面板",E.setAttribute("aria-label","打开迷宫饭面板"),E.appendChild(oi("锅")),e.appendChild(E);let P=K("div","dmk-scrim"),o=K("div","dmk-wm",p.页),j=K("div","dmk-drawer");j.setAttribute("role","dialog"),j.setAttribute("aria-modal","true"),j.setAttribute("aria-label","迷宫饭"),e.appendChild(P),e.appendChild(o),e.appendChild(j);let $=K("div","dmk-top"),ft=K("div","dmk-tabs");ft.setAttribute("role","tablist");let pt=K("div","dmk-tools"),st=K("button","dmk-mode-btn","沉浸");st.type="button",st.title="进入全屏沉浸模式",st.setAttribute("aria-label","进入全屏沉浸模式");let Z=K("button","dmk-ico"),lt=K("button","dmk-gear");lt.title="设置",lt.setAttribute("aria-label","设置"),lt.appendChild(oi("齿轮"));let nt=K("button","dmk-close");nt.title="关闭",nt.setAttribute("aria-label","关闭面板"),nt.appendChild(oi("关")),pt.appendChild(st),pt.appendChild(Z),pt.appendChild(lt),pt.appendChild(nt),$.appendChild(ft),$.appendChild(pt);let V=K("div","dmk-gm");V.appendChild(K("b",null,"GM"));let W=K("span");V.appendChild(W);let f=K("div","dmk-body dmk-pages-scope");j.appendChild($),j.appendChild(V),j.appendChild(f),a.body.appendChild(e);let m=Hi({root:e,元素:K,清空:Pe}),N=Di({win:t,容器:f,状态:p,请求渲染:J,切页:function(c){p.页=c,ia(c),f.scrollTop=0,J()},元素:K,清空:Pe,开灯箱:m.开灯箱});r(p.主题,!1),ji(t,a),Z.addEventListener("click",function(){r(p.主题==="dark"?"light":"dark",!0),X&&G()});async function C(){if(!(w||y)){try{t.localStorage.setItem(Bn,"immersion")}catch{}v(!1);try{let c=await Promise.resolve().then(()=>(Qr(),Ur)),tt=c&&typeof c.挂载沉浸=="function"?c.挂载沉浸():t.__DMK_IMMERSION__;if(tt&&typeof tt.显示=="function"){tt.显示();try{t.dispatchEvent(new(t.Event||Event)("mz-mode-change"))}catch{}return}throw new Error("沉浸模块未返回挂载接口")}catch(c){try{t.localStorage.setItem(Bn,"native")}catch{}a.body.getAttribute("data-dmk-mode")==="immersion"&&a.body.removeAttribute("data-dmk-mode"),vt("沉浸模式加载失败，已保留原生模式。"),console.warn("[迷宫饭·前端] 沉浸模式加载失败：",c&&c.message)}}}st.addEventListener("click",C);let T=function(){if(w)return;let c=Nn(t)==="immersion";c&&p.开&&v(!1),c||S()};try{t.addEventListener("mz-mode-change",T)}catch{}let I=44,B=22,H=6,Y=null,h=null,S=function(){},y=!1,w=!1;(function(){let c=Ja(),tt=function(at,Ct){let Lt=t.innerWidth||1280,Dt=t.innerHeight||800;return{l:Math.max(H,Math.min(Lt-I-H,at)),t:Math.max(H,Math.min(Dt-I-H,Ct))}};S=function(){let at=t.innerWidth||1280,Ct=t.innerHeight||800,Lt=tt(c.x*at-B,c.y*Ct-B);E.style.left=Lt.l+"px",E.style.top=Lt.t+"px"},S(),h=function(){y||w||(clearTimeout(Y),Y=setTimeout(S,120))};try{t.addEventListener("resize",h)}catch{}let mt=null;E.addEventListener("pointerdown",function(at){mt={x:at.clientX,y:at.clientY,l:parseFloat(E.style.left)||0,t:parseFloat(E.style.top)||0,moved:!1};try{E.setPointerCapture(at.pointerId)}catch{}}),E.addEventListener("pointermove",function(at){if(!mt)return;let Ct=at.clientX-mt.x,Lt=at.clientY-mt.y;(Math.abs(Ct)>3||Math.abs(Lt)>3)&&(mt.moved=!0);let Dt=tt(mt.l+Ct,mt.t+Lt);E.style.left=Dt.l+"px",E.style.top=Dt.t+"px"}),E.addEventListener("pointerup",function(){if(mt){if(mt.moved){let at=t.innerWidth||1280,Ct=t.innerHeight||800,Lt=tt(parseFloat(E.style.left)||0,parseFloat(E.style.top)||0);E.style.left=Lt.l+"px",E.style.top=Lt.t+"px",c.x=(Lt.l+B)/at,c.y=(Lt.t+B)/Ct,to(c)}else v(!p.开);mt=null}}),E.addEventListener("pointercancel",function(){mt=null}),E.addEventListener("keydown",function(at){(at.key==="Enter"||at.key===" ")&&(at.preventDefault(),v(!p.开))})})();function v(c){if(!(w||y&&c))if(p.开=c,j.classList.toggle("dmk-on",c),P.classList.toggle("dmk-on",c),o.classList.toggle("dmk-on",c),c){try{t.dispatchEvent(new(t.Event||Event)("mz-jsz-close"))}catch{}J();try{j.setAttribute("tabindex","-1"),j.focus()}catch{}}else m.关灯箱(),q(),ue(a),p.滚=f.scrollTop||0}let F=function(){p.开&&v(!1)},U=function(){let c=ea();c!==p.主题&&r(c,!1)};try{t.addEventListener("mz-shell-close",F)}catch{}try{t.addEventListener("mz-theme-change",U)}catch{}P.addEventListener("click",function(){if(X){q();return}v(!1)}),nt.addEventListener("click",function(){v(!1)});let ut=function(c){if(!y&&c.key==="Escape"&&p.开){if(c.stopPropagation(),m.已开()){m.关灯箱();return}if(X){q();return}v(!1)}};a.addEventListener("keydown",ut);function Q(){Pe(ft),ri.forEach(function(c){let tt=K("button","dmk-tab",c);tt.setAttribute("role","tab"),tt.setAttribute("aria-selected",String(p.页===c)),tt.addEventListener("click",function(){p.页=c,ia(c),f.scrollTop=0,J()}),ft.appendChild(tt)}),o.textContent=p.页}function J(){let c=jt();Q(),c.GM锐评?(V.style.display="flex",W.textContent=c.GM锐评):(V.style.display="none",W.textContent="");let tt=f.scrollTop||0;if(Pe(f),!c.就绪){f.appendChild(K("div","dmk-empty","变量还没初始化。先确认 MVU 与 [initvar] 世界书条目就位。"));return}N.渲染页(p.页,c),f.scrollTop=Math.max(tt,p.滚),p.滚=0}let X=null,ct=null,A=null;function G(){ct&&(ct.textContent=p.主题==="dark"?"切回日间（素白）":"切到夜间（石青）")}lt.addEventListener("click",function(){if(X){q();return}X=K("div","dmk-set-scrim"),X.addEventListener("click",function(Qt){Qt.target===X&&q()});let c=K("div","dmk-set dmk-on");c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label","设置");let tt=K("div","dmk-set-hd");tt.appendChild(K("b",null,"设置"));let mt=K("button","dmk-ico");mt.setAttribute("aria-label","返回"),mt.appendChild(oi("关")),mt.addEventListener("click",q),tt.appendChild(mt);let at=K("div","dmk-set-bd"),Ct=K("div","dmk-row");Ct.appendChild(K("span","k","界面模式"));let Lt=K("button","dmk-btn","切到沉浸模式");Lt.addEventListener("click",function(){q(),C()}),Ct.appendChild(Lt),at.appendChild(Ct);let Dt=K("div","dmk-row");Dt.appendChild(K("span","k","外观")),ct=K("button","dmk-btn is-ghost"),G(),ct.addEventListener("click",function(){r(p.主题==="dark"?"light":"dark",!0),G()}),Dt.appendChild(ct),at.appendChild(Dt);let Ft=K("button","dmk-switch"+(p.骰子?" dmk-on":""));Ft.setAttribute("aria-label","骰子开关"),Ft.setAttribute("aria-pressed",String(!!p.骰子)),we(Ft,function(){p.骰子=Mi(!p.骰子),Ft.classList.toggle("dmk-on",p.骰子),Ft.setAttribute("aria-pressed",String(p.骰子)),A&&A.刷新()});let re=K("div","dmk-row");re.appendChild(K("span","k","暗骰池")),re.appendChild(Ft),at.appendChild(re),A=_i({doc:a,元素:K,清空:Pe,读池:Ai,掷一轮:ti,订阅骰池:zi,骰子已开:He}),at.appendChild(A.node);let ae=K("div","dmk-row");ae.appendChild(K("span","k","图床")),ae.appendChild(K("span","v","cloudflare-imgbed（自建）")),at.appendChild(ae);let oe=K("div","dmk-row");oe.appendChild(K("span","k","数据")),oe.appendChild(K("span","v","MVU stat_data（只读）")),at.appendChild(oe),c.appendChild(tt),c.appendChild(at),X.appendChild(c),e.appendChild(X)});function q(){A&&(A.销毁(),A=null),X&&X.parentNode&&X.parentNode.removeChild(X),X=null,ct=null}let _=Ei(function(){p.开&&!y&&!w&&J()}),it=ta(t),yt=null,It=null,Ht=0;function Rt(c){w||(y=!c,e.style.display=c?"":"none",c?(S(),p.开&&J()):p.开?v(!1):q())}function _t(){if(w||yt)return;let c=typeof tavern_events<"u"&&tavern_events||t.tavern_events;if(typeof eventOn!="function"||!c||!c.CHAT_CHANGED){Ht<20&&(Ht+=1,It=setTimeout(_t,500));return}try{let tt=eventOn(c.CHAT_CHANGED,function(){if(w)return;let mt=ta(t);if(mt!==void 0){if(!it&&mt){it=mt,Rt(!0);return}it&&Rt(mt===it)}});yt=function(){tt&&typeof tt.stop=="function"&&tt.stop()}}catch{}}_t();let Nt=typeof window<"u"?window:t,u=function(){w||L.销毁()};try{Nt.addEventListener("pagehide",u,{once:!0})}catch{}try{Nt.addEventListener("unload",u,{once:!0})}catch{}let L={开:function(){v(!0)},关:function(){v(!1)},切换:function(){v(!p.开)},进入沉浸:C,刷新:J,状态:p,销毁:function(){if(!w){w=!0;try{_()}catch{}try{clearTimeout(It),It=null}catch{}try{yt&&(yt(),yt=null)}catch{}try{clearTimeout(Y),h&&t.removeEventListener("resize",h)}catch{}try{t.removeEventListener("mz-shell-close",F)}catch{}try{t.removeEventListener("mz-theme-change",U)}catch{}try{t.removeEventListener("mz-mode-change",T)}catch{}try{a.removeEventListener("keydown",ut)}catch{}try{Nt.removeEventListener("pagehide",u)}catch{}try{Nt.removeEventListener("unload",u)}catch{}m.关灯箱(),q(),Ie(),Lr(t,a);try{let c=a.querySelector(".dmk-toast");c&&c.parentNode&&c.parentNode.removeChild(c)}catch{}e.parentNode&&e.parentNode.removeChild(e);try{delete t.__DMK_SHELL__}catch{t.__DMK_SHELL__=void 0}Jr=null}}};return t.__DMK_SHELL__=L,Jr=L,Nn(t)==="immersion"&&setTimeout(function(){!w&&!y&&Nn(t)==="immersion"&&C()},0),L}typeof window<"u"&&typeof document<"u"&&(oa(),kr());var $o=oa;export{$o as default,oa as 挂载};
