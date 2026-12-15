/* Central reference library UI. Only presentation changes; no calculators or training content are removed. */
(()=>{
"use strict";
const style=document.createElement("style");
style.textContent="[data-central-source-hidden]{display:none!important}.central-source-credit{cursor:default!important;text-decoration:none!important}.central-library-link{display:block;margin:12px 0;padding:14px;border:1px solid #d8dfe4;border-left:3px solid #a71342;border-radius:9px;background:#fff;color:#24364a;font-size:14px}.central-library-link a{display:inline-block;font-weight:750;color:#941139;text-decoration:underline}";
document.head.append(style);
const pick=(en,ru,uk)=>{const l=document.querySelector("#language,#lang")?.value||document.documentElement.lang;return l==="ru"?ru:l==="uk"?uk:en};
const info=()=>!!document.querySelector('#nav [data-v11-nav="contact"].on');
function addInfoLink(){
 if(!info())return;
 const host=document.querySelector("#home-pane .v11-page")||document.querySelector("#home-pane");if(!host)return;
 const existing=host.querySelector(".central-library-link");
 const label=pick("Technical sources & reference library","Технические источники (Technical sources)","Технічні джерела (Technical sources)");
 if(existing){const a=existing.querySelector("a");if(a.textContent!==label)a.textContent=label;return}
 const card=document.createElement("div");card.className="central-library-link";
 const a=document.createElement("a");a.href="about-project.html#sources";a.textContent=label;
 card.append(a);const hero=host.querySelector(".v11-hero");if(hero)hero.after(card);else host.prepend(card);
}
function isService(a,u){
 return info()&&/(^|\.)bascontrols\.ca$/i.test(u.hostname);
}
function refresh(){
 const isInfo=info();
 addInfoLink();
 for(const a of document.querySelectorAll("a[href]")){
  const raw=a.getAttribute("href");if(!raw)continue;
  if(raw==="#guide-sources"||/^(?:\.\/)?field-guides\.html#guide-sources$/.test(raw)){
   a.setAttribute("data-central-source-hidden","");continue;
  }
  if(!/^https?:\/\//i.test(raw))continue;
  let u;try{u=new URL(raw,location.href)}catch{continue}
  if(isService(a,u))continue;
  // Keep image credit text and image/fallback content. Remove only the outbound action.
  if(a.querySelector("img,figure,svg,figcaption,.photo-fallback")||a.matches(".source-credit")||a.closest("figcaption")){
   a.removeAttribute("href");a.removeAttribute("target");a.removeAttribute("rel");a.classList.add("central-source-credit");continue;
  }
  a.setAttribute("data-central-source-hidden","");
 }
 // A heading with no visible source links is unnecessary; retain safety/limits text.
 for(const h of document.querySelectorAll("h2,h3,h4")){
  const t=h.textContent.trim();
  if(/^(?:Manufacturer documentation|Technical sources|Technical references|Official sources|Документация производителя|Технические источники|Официальные источники|Документація виробника|Технічні джерела|Офіційні джерела)(?:\s*[(/·].*)?$/i.test(t)&&!isInfo)h.setAttribute("data-central-source-hidden","");
 }
 const note=document.getElementById("photo-note");
 if(note){const old=note.textContent;const value=old.replace(/\s*Tap a photo for its source\./i,"").replace(/\s*Нажми на фото, чтобы открыть источник\./i,"").replace(/\s*Натисни на фото, щоб відкрити джерело\./i,"");if(value!==old)note.textContent=value}
 const refs=document.getElementById("refs");
 const summary=refs?.parentElement?.querySelector("summary");
 if(summary){const title=pick("Calculation limits","Ограничения расчётов (Calculation limits)","Обмеження розрахунків (Calculation limits)");if(summary.textContent!==title)summary.textContent=title;summary.removeAttribute("data-text")}
}
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;try{refresh()}catch(e){console.warn("Central library presentation",e)}})}
new MutationObserver(records=>{if(records.some(m=>!m.target.closest?.(".central-library-link")))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","href"]});
document.addEventListener("change",schedule);window.addEventListener("hashchange",schedule);refresh();
})();

/* Load deeper field training on pages using the shared reference UI. */
(()=>{const s=document.createElement("script");s.src="field-training-depth.js?v=1";s.defer=true;document.head.append(s)})();
