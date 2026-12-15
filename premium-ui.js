/* Main section navigation only. Existing tool handlers and values are retained. */
(()=>{"use strict";
 const body=document.body,nav=document.getElementById("nav");
 if(!nav){body.classList.add("mb-secondary");return}
 body.classList.add("mb-toolbox","mb-nav-closed");
 const toggle=document.createElement("button");toggle.id="mb-section-toggle";toggle.type="button";toggle.setAttribute("aria-controls","nav");
 const text=document.createElement("span"),hint=document.createElement("small"),label=document.createElement("b");
 text.append(hint,label);toggle.append(text);toggle.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>');
 nav.before(toggle);
 const translations={en:["Sections","Home"],ru:["Разделы","Главная"],uk:["Розділи","Головна"],fr:["Rubriques","Accueil"],es:["Secciones","Inicio"],ar:["الأقسام","الرئيسية"],hi:["अनुभाग","होम"],pa:["ਭਾਗ","ਮੁੱਖ"],ur:["حصے","ہوم"],tl:["Mga seksyon","Home"],"zh-CN":["栏目","首页"],"zh-TW":["欄目","首頁"]};
 const media=matchMedia("(max-width:720px)");
 function sync(){const words=translations[document.documentElement.lang]||translations.en;const active=nav.querySelector('[aria-current="page"],button.on');hint.textContent=words[0];label.textContent=active?.textContent.trim()||words[1];toggle.setAttribute("aria-expanded",String(!media.matches||!body.classList.contains("mb-nav-closed")))}
 function close(){body.classList.add("mb-nav-closed");sync()}
 toggle.addEventListener("click",()=>{body.classList.toggle("mb-nav-closed");sync()});
 toggle.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
 nav.addEventListener("keydown",e=>{if(e.key==="Escape"&&media.matches){close();toggle.focus({preventScroll:true})}});
 const observer=new MutationObserver(sync);observer.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:["class","aria-current"]});observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});media.addEventListener?.("change",sync);sync();
 let generation=0;
 function resetPosition(){const token=++generation;const reset=()=>{if(token===generation)window.scrollTo({top:0,left:0,behavior:"instant"})};reset();requestAnimationFrame(()=>{reset();requestAnimationFrame(reset)})}
 const selectors="#nav button,#home-logo,[data-welcome-page],[data-v11-sub],[data-v11-tool],[data-v11-lesson],[data-v11-back],#tool-tabs button,.catalog-grid button,[data-a10-lesson],#a10-prev,#a10-next";
 document.addEventListener("click",e=>{const el=e.target.closest?.(selectors);if(!el||el.disabled)return;const primary=el.matches("#nav button,#home-logo,[data-welcome-page]");queueMicrotask(()=>{if(primary)close();if(!el.isConnected||primary){const focus=media.matches?toggle:nav.querySelector('[aria-current="page"],button.on');if(focus&&focus.getClientRects().length)focus.focus({preventScroll:true})}resetPosition()})},true);
})();
