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

/* Technical visual corrections: scoped to static Academy and PPE illustrations.
   Existing calculation, lesson content and interactive geometry are untouched. */
(()=>{
"use strict";
const NS="http://www.w3.org/2000/svg";
const style=document.createElement("style");
style.textContent=".tv-photo{margin:12px 0;display:grid;gap:5px}.tv-photo img{width:100%;max-height:220px;object-fit:contain;background:#f4f6f8;border-radius:8px}.tv-photo figcaption{font-size:11px;line-height:1.4;color:#526679}.tv-ppe img{display:block;width:90px;height:90px;object-fit:contain;margin:8px auto}.tv-academy-art{width:100%;height:auto;max-height:126px;display:block;background:#f4f8fb;border-radius:8px}.tv-ppe small{display:block;text-align:center}.tv-credits{font-size:13px;overflow-wrap:anywhere}";
document.head.append(style);
const drawings={
"emt":'<path d="M-25-8H19V8H-25" fill="#d0d9df"/><ellipse cx="19" rx="5" ry="8" fill="#fff"/><path d="M-25-4H15" stroke="#fff"/>',
"coupling":'<rect x="-25" y="-9" width="50" height="18" rx="3" fill="#c6d1d8"/><path d="M0-9V9M-14-9v-7h6v7M8-9v-7h6v7M-16-16h10M6-16h10"/>',
"strap":'<path d="M-25 12H-14Q-14-15 0-15T14 12H25" stroke-width="5"/><circle cx="-22" cy="12" r="2" fill="#fff"/><circle cx="22" cy="12" r="2" fill="#fff"/>',
"box":'<path d="M-21-12H12L22-5V15H-12L-21 8Z" fill="#d2dce2"/><path d="M-12-5H22M-12-5V15"/><circle cx="4" cy="5" r="6" fill="#fff"/><circle cx="-17" cy="0" r="3"/>',
"cover":'<path d="M-23-12H20L25 8-20 13Z" fill="#d9e1e7"/><circle cx="-16" cy="-5" r="2"/><circle cx="16" cy="4" r="2"/>',
"offset":'<path d="M-25 13H-10L10-13H25" stroke-width="6"/><path d="M-10 13H10M10-13V13" stroke="#9b2847" stroke-width="1" stroke-dasharray="2 2"/>',
"datum":'<path d="M-25 9H25M-17-15V17M-22-10l5-5 5 5" stroke="#9b2847"/><path d="M-25 5H25" stroke-width="5"/>',
"mark 1":'<path d="M-25 4H25" stroke-width="7"/><path d="M-12-10V16" stroke="#9b2847" stroke-width="3"/>',
"mark 2":'<path d="M-25 4H25" stroke-width="7"/><path d="M12-10V16" stroke="#9b2847" stroke-width="3"/>',
"flexible raceway":'<path d="M-25 10Q-15-16 0-7T25 10" stroke-width="12" stroke="#c6d1d8"/><path d="M-22 0l9 7m-3-15 8 9m1-12 5 10m3-9 1 10m7-7-2 9m9-3-5 8m11-1-8 6"/>',
"cable jacket":'<path d="M-25-10H4V10H-25" stroke-width="3" fill="#445767"/><path d="M4-5L23-12M4 0H25M4 5L23 12" stroke="#b5763e" stroke-width="3"/>',
"armour":'<path d="M-24-9H18V9H-24" fill="#c6d1d8"/><path d="M-20-9l-4 18m12-18-4 18m12-18-4 18m12-18-4 18m12-18-4 18m12-18-4 18"/>',
"connector":'<path d="M-23-9H-7L-3-14H10L15-8H24V8H15L10 14H-3L-7 9H-23Z" fill="#d2dce2"/><path d="M15-7l-3 14m8-14-3 14m7-14-3 14M-13-9v-6h6v6"/>',
"reel":'<circle r="17" fill="#d5dfe6"/><circle r="10" stroke-width="4"/><circle r="3" fill="#fff"/><path d="M13 11Q23 15 25 2"/>',
"guide roller":'<path d="M-24 14V-12M24 14V-12M-24 14H24"/><circle cy="3" r="13" fill="#c5d4df"/><circle cy="3" r="3"/><path d="M-26-13H26" stroke="#9b2847" stroke-width="3"/>',
"bell mouth":'<path d="M-25-15Q-6-15 2-7H24V7H2Q-6 15-25 15Z" fill="#c6d1d8"/><path d="M-25-11Q-5-11 1-3H24M-25 11Q-5 11 1 3H24" stroke="#fff"/>',
"pull point":'<path d="M-25 0H-15M15 0H25"/><rect x="-15" y="-14" width="30" height="28" rx="2" fill="#d2dce2"/><path d="M-9 0H9M4-5l5 5-5 5" stroke="#9b2847"/>',
"splice space":'<path d="M-25-10Q-8-10 0 0T25 10M-25 10Q-8 10 0 0T25-10" stroke="#247698" stroke-width="3"/><rect x="-5" y="-6" width="10" height="12" rx="2" fill="#d9b36d"/>',
"bond path":'<path d="M-24-10H-13V9H13V-10H24" stroke="#24805b" stroke-width="4"/><circle cx="-24" cy="-10" r="3" fill="#fff"/><circle cx="24" cy="-10" r="3" fill="#fff"/>',
"system ground":'<path d="M0-18V2M-16 2H16M-10 8H10M-5 14H5" stroke-width="2.7"/>',
"rated wall":'<path d="M-12-18H12V18H-12Z" fill="#d0d9df"/><path d="M-12-8H12M-12 5H12M0-18V-8M0 5V18"/>',
"sleeve":'<path d="M-24-9H18V9H-24Z" fill="#c6d1d8"/><ellipse cx="18" rx="6" ry="9" fill="#fff"/><path d="M-20-18V18M-14-18V18" stroke="#9b2847"/>',
"listed system":'<path d="M-13-18H13V18H-13Z" fill="#d2dce2"/><path d="M-24-4H24V4H-24" stroke="#c17c4c" stroke-width="6"/><path d="M-14-8H14V8H-14Z" stroke="#9b2847" stroke-width="3"/>',
"plan":'<path d="M-23-17H23V17H-23Z M-23-3H3V17M3-17V-3H23M-13-3V8H3" fill="#fff"/>',
"circuit id":'<path d="M-23-11H17L25 0 17 11H-23Z" fill="#dce8ef"/><text x="-1" y="4" text-anchor="middle" fill="#24364a" stroke="none" font-size="10">C-12</text>',
"panel schedule":'<rect x="-20" y="-17" width="40" height="34" fill="#fff"/><path d="M-20-8H20M-20 0H20M-20 8H20M-8-8V17M8-8V17"/>',
"source v":'<circle r="13"/><path d="M-25 0H-13M13 0H25M-7-4H-1M-4-7V-1M2 4H8"/>',
"current i":'<path d="M-24 0H24M12-6l12 6-12 6" stroke-width="2.5"/>',
"resistor r":'<path d="M-25 0H-18l4-8 7 16 7-16 7 16 7-16 4 8H25"/>',
"return":'<path d="M-25-12H16V12H-25M-19 7l-6 5 6 5"/>',
"ac waveform":'<path d="M-25 0H25M-25 0Q-19-18-12 0T0 0T12 0T24 0" stroke="#126c84"/>',
"frequency":'<path d="M-25 0Q-19-14-12 0T0 0T12 0T24 0M-24 15H0M-24 12v6M0 12v6"/>',
"magnetic core":'<path d="M-20-15H20V15H-20Z M-10-7H10V7H-10Z" fill="#c6d1d8" fill-rule="evenodd"/>',
"primary":'<path d="M-25 0H-16q0-14 8-14t8 14q0-14 8-14t8 14H25M-16 9H16M-16 13H16"/>',
"secondary":'<path d="M-25 0H-16q0 14 8 14t8-14q0 14 8 14t8-14H25M-16-9H16M-16-13H16"/>',
"contactor":'<path d="M-25-12H-10L6-20M12-12H25M-25 0H-10L6-8M12 0H25M-25 12H-10L6 4M12 12H25M0-10V12" stroke-dasharray="0"/>',
"overload":'<path d="M-25-8H-12Q-2-8-2 0T8 8H25M-12 8Q-2 8-2 0T8-8" stroke="#9b2847"/>',
"motor":'<circle r="15"/><path d="M-25 0H-15M15 0H25"/><text y="5" text-anchor="middle" font-size="14" stroke="none" fill="#24364a">M</text>',
"luminaire":'<path d="M-23-8H23L17 6H-17Z" fill="#f4d58d"/><path d="M-17 11l-5 5M0 11v7M17 11l5 5"/>',
"driver":'<rect x="-23" y="-12" width="46" height="24" rx="2" fill="#d2dce2"/><path d="M-28-6H-23M-28 6H-23M23-6H28M23 6H28"/><text y="4" text-anchor="middle" font-size="9" fill="#24364a" stroke="none">AC/DC</text>',
"led output":'<path d="M-25 0H-10L7 0-10-10V10L7 0M7-10V10M7 0H25M0-10l9-9m0 6v-6h-6M9-7l9-9"/>',
"occupancy":'<circle cy="-10" r="5" fill="#c6d1d8"/><path d="M0-5V7M-10 0L0-3 10 0M0 7l-8 11M0 7l8 11M-15-10q-9 10 0 20M15-10q9 10 0 20"/>',
"daylight":'<circle r="8" fill="#f4d58d"/><path d="M0-18V-12M0 12V18M-18 0H-12M12 0H18M-13-13l5 5M13 13l-5-5M13-13l-5 5M-13 13l5-5"/>',
"exit sign":'<rect x="-25" y="-12" width="50" height="24" rx="2" fill="#26764b"/><text y="4" text-anchor="middle" font-size="12" fill="#fff" stroke="none">EXIT</text>',
"protection":'<path d="M-25 0H-14M14 0H25"/><rect x="-14" y="-7" width="28" height="14" fill="#fff"/><path d="M-14 0H14"/>',
"conductor area":'<circle r="16" fill="#b97842"/><path d="M-16 0H16M-16-4v8M16-4v8" stroke="#fff"/>',
"raceway fill":'<circle r="19" fill="#d2dce2"/><circle r="15" fill="#fff"/><circle cx="-6" cy="-5" r="5" fill="#9b2847"/><circle cx="6" cy="-5" r="5" fill="#126c84"/><circle cy="7" r="5" fill="#516879"/>',
"box volume":'<path d="M-20-10L0-17 20-10V10L0 17-20 10Z M-20-10L0-3 20-10M0-3V17" fill="#dce8ef"/>',
"leads":'<path d="M-20 15Q-26-4-8-6L-8-17M20 15Q26-4 8-6L8-17" stroke-width="3"/><path d="M-8-6V-17" stroke="#9b2847" stroke-width="5"/>',
"isolate":'<rect x="-12" y="-1" width="24" height="17" rx="2" fill="#9b2847"/><path d="M-8-1V-9a8 8 0 0 1 16 0V-1"/><circle cy="6" r="2" fill="#fff"/>',
"verify":'<circle cx="-5" cy="-3" r="12"/><path d="M4 6L20 18M-11-3l4 4 8-9" stroke="#26764b" stroke-width="3"/>',
"meter":'<rect x="-13" y="-18" width="26" height="36" rx="3" fill="#d6e0e6"/><rect x="-9" y="-13" width="18" height="9" fill="#fff"/><circle cy="5" r="6"/><path d="M0 5l4-4M-5 13v4M5 13v4"/>',
"network":'<rect x="-24" y="-10" width="48" height="20" rx="3" fill="#d6e0e6"/>'+Array.from({length:6},(_,i)=>'<rect x="'+(-20+i*7)+'" y="-2" width="5" height="5" fill="#fff"/>').join(""),
"fiber":'<path d="M-25-6H-7M7-6H25M-25 6H-7M7 6H25" stroke="#2876a1" stroke-width="4"/><rect x="-7" y="-12" width="14" height="24" rx="2" fill="#e0d2a0"/><path d="M-4 0H4" stroke="#9b2847"/>',
"tools":'<path d="M-20-15L-4 1M-11-17L0-7 8-15 15-8 6 1 20 15 15 20-2 3-13 12-20 5-11-4" fill="#d4dfe6"/>',
"exam":'<rect x="-17" y="-18" width="34" height="36" rx="2" fill="#fff"/><path d="M-10-8l3 3 5-6M3-7H11M-10 2l3 3 5-6M3 3H11M-10 12H11" stroke="#26764b"/>',
"estimate":'<rect x="-16" y="-18" width="32" height="36" rx="3" fill="#d6e0e6"/><rect x="-11" y="-13" width="22" height="8" fill="#fff"/><path d="M-10 1H10M-10 7H10M-10 13H10M-4-1V15M4-1V15"/>',
"actuator":'<path d="M-25 12H25M-10 6L10 18M0 12V-3"/><rect x="-14" y="-18" width="28" height="15" rx="3" fill="#efc27b"/><circle cx="6" cy="-10" r="4"/>',
"wiring":'<path d="M-25-12H-10V0H10V12H25M-25 12H-10V5M10-5V-12H25" stroke="#126c84"/><circle cx="-10" cy="0" r="2" fill="#126c84"/><circle cx="10" cy="0" r="2" fill="#126c84"/>'
};
Object.assign(drawings,{"equipment":"<rect x=\"-22\" y=\"-14\" width=\"44\" height=\"28\" rx=\"3\" fill=\"#d5e0e6\"/><circle cx=\"-7\" r=\"10\"/><path d=\"M-7-9V9M-16 0H2M9-8H17M9 0H17M9 8H17\"/>","rms":"<path d=\"M-24 0Q-18-16-12 0T0 0T12 0T24 0M-24-10H24\" stroke=\"#126c84\" stroke-dasharray=\"0\"/><text y=\"17\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\" font-size=\"9\">V RMS</text>","l1":"<path d=\"M-25 0H25\" stroke=\"#42586a\" stroke-width=\"4\"/><circle cx=\"-18\" r=\"4\" fill=\"#fff\"/><text y=\"-8\" font-size=\"9\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\">L1</text>","l2":"<path d=\"M-25 0H25\" stroke=\"#42586a\" stroke-width=\"4\" stroke-dasharray=\"8 3\"/><circle cx=\"-18\" r=\"4\" fill=\"#fff\"/><text y=\"-8\" font-size=\"9\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\">L2</text>","l3":"<path d=\"M-25 0H25\" stroke=\"#42586a\" stroke-width=\"4\" stroke-dasharray=\"2 3\"/><circle cx=\"-18\" r=\"4\" fill=\"#fff\"/><text y=\"-8\" font-size=\"9\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\">L3</text>","p kw":"<path d=\"M-21 12H21\" stroke=\"#126c84\" stroke-width=\"4\"/><text y=\"-2\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\" font-size=\"13\">kW</text>","q kvar":"<path d=\"M0 15V-16M-5-10L0-16l5 6\" stroke=\"#bd7842\" stroke-width=\"3\"/><text x=\"10\" y=\"3\" fill=\"#24364a\" stroke=\"none\" font-size=\"9\">Q</text>","s kva":"<path d=\"M-21 14H20V-14Z\" fill=\"#dce9ef\"/><path d=\"M-21 14L20-14\" stroke=\"#9b2847\" stroke-width=\"3\"/><text x=\"9\" y=\"9\" fill=\"#24364a\" stroke=\"none\" font-size=\"10\">S</text>","power factor":"<path d=\"M-20 13H22M-20 13L22-13M-1 13Q-3 6-5 4\" stroke=\"#126c84\"/><text x=\"5\" y=\"2\" fill=\"#24364a\" stroke=\"none\" font-size=\"10\">φ</text>","conductor r":"<path d=\"M-25 0H25\" stroke=\"#b5763e\" stroke-width=\"7\"/><path d=\"M-22-9H22M-22-12v6M22-12v6\" stroke=\"#24364a\"/><text y=\"16\" text-anchor=\"middle\" fill=\"#24364a\" stroke=\"none\" font-size=\"9\">Ω</text>","emergency source":"<rect x=\"-22\" y=\"-10\" width=\"39\" height=\"20\" rx=\"2\" fill=\"#d6e7dd\"/><path d=\"M17-5h5v10h-5M-13-4h10M-8-9V1M5-4h8\"/>","lumens":"<circle r=\"7\" fill=\"#f6d179\"/><path d=\"M0-12V-21M0 12V21M-12 0H-21M12 0H21M-9-9l-6-6M9 9l6 6M9-9l6-6M-9 9l-6 6\" stroke=\"#be8a24\"/>","lux":"<path d=\"M-23 14H23M-16-15L-7 8M0-15V8M16-15L7 8\" stroke=\"#c28b27\" stroke-width=\"3\"/><text y=\"-17\" text-anchor=\"middle\" font-size=\"9\" fill=\"#24364a\" stroke=\"none\">lx</text>","cct / cri":"<path d=\"M-24 0H-8\" stroke=\"#d6a34d\" stroke-width=\"12\"/><path d=\"M-8 0H8\" stroke=\"#ece8d2\" stroke-width=\"12\"/><path d=\"M8 0H24\" stroke=\"#83b2d3\" stroke-width=\"12\"/><text y=\"18\" text-anchor=\"middle\" font-size=\"9\" fill=\"#24364a\" stroke=\"none\">CCT / CRI</text>","kwh":"<rect x=\"-24\" y=\"-13\" width=\"48\" height=\"26\" rx=\"3\" fill=\"#d6e0e6\"/><rect x=\"-18\" y=\"-7\" width=\"36\" height=\"14\" fill=\"#fff\"/><text y=\"3\" text-anchor=\"middle\" font-size=\"9\" stroke=\"none\" fill=\"#24364a\">kWh</text>","cec":"<path d=\"M-20-16H17V16H-20Z\" fill=\"#b72849\"/><path d=\"M-15-16V16\" stroke=\"#fff\"/><text x=\"1\" y=\"3\" text-anchor=\"middle\" font-size=\"10\" fill=\"#fff\" stroke=\"none\">CEC</text>","standata":"<path d=\"M-16-17H10L18-9V17H-16Z\" fill=\"#dce9ef\"/><path d=\"M10-17V-9H18M-9 4H10M-9 10H10\"/><text y=\"-3\" text-anchor=\"middle\" font-size=\"9\" stroke=\"none\" fill=\"#24364a\">AB</text>","project specs":"<rect x=\"-18\" y=\"-17\" width=\"32\" height=\"34\" fill=\"#d6dce2\"/><rect x=\"-11\" y=\"-12\" width=\"32\" height=\"34\" fill=\"#fff\"/><path d=\"M-5-4H14M-5 3H14M-5 10H14\"/>","authority":"<path d=\"M-24-8L0-20 24-8Z M-24 15H24M-17-8V13M-6-8V13M6-8V13M17-8V13\" fill=\"#dce7ed\"/>","awg":"<circle cx=\"-13\" r=\"4\" fill=\"#b5763e\"/><circle cx=\"0\" r=\"7\" fill=\"#b5763e\"/><circle cx=\"16\" r=\"10\" fill=\"#b5763e\"/><text y=\"19\" text-anchor=\"middle\" stroke=\"none\" fill=\"#24364a\" font-size=\"9\">AWG</text>","insulation":"<circle r=\"17\" fill=\"#26764b\"/><circle r=\"9\" fill=\"#b5763e\"/><path d=\"M10-12L23-19\" stroke=\"#24364a\"/>","terminals":"<rect x=\"-25\" y=\"-11\" width=\"50\" height=\"22\" rx=\"2\" fill=\"#d7e1e6\"/><circle cx=\"-16\" r=\"5\" fill=\"#fff\"/><circle r=\"5\" fill=\"#fff\"/><circle cx=\"16\" r=\"5\" fill=\"#fff\"/><path d=\"M-16-3v6M0-3v6M16-3v6\"/>","circuit":"<path d=\"M-24-14H24V14H-24V-14\"/><path d=\"M-7-14l3-5 4 10 4-10 3 5\" stroke=\"#9b2847\"/>","fault path":"<path d=\"M-24-10H-4L4 10H24\" stroke=\"#9b2847\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><path d=\"M1-15l-7 12h7l-5 13\" stroke=\"#be8127\" stroke-width=\"2\"/>","ampacity":"<path d=\"M-24 3H24\" stroke=\"#b5763e\" stroke-width=\"7\"/><path d=\"M-11-6q-5-5 0-10M0-6q-5-5 0-10M11-6q-5-5 0-10\" stroke=\"#a83242\"/>","function":"<circle r=\"17\" fill=\"#dce7ed\"/><path d=\"M0 0L11-11M-12-6l-4-2M-6-12l-2-4M0-13v-4M12-6l4-2\" stroke=\"#24364a\"/><circle r=\"3\" fill=\"#9b2847\"/>","symptom":"<path d=\"M-22 13H22L0-18Z\" fill=\"#f4d58d\" stroke=\"#835e23\"/><path d=\"M0-7V3M0 8v1\" stroke=\"#835e23\" stroke-width=\"3\"/>"});
const alias={"raceway":"emt","fixed box":"box","metal box":"box","junction box":"box","enclosure":"box","listed fitting":"connector","meter rating":"meter","drawing":"plan","as-built":"plan","material":"tools","installation":"offset","inspection":"verify","source":"source v","supply":"source v","normal power":"source v","ac input":"ac waveform","lighting":"luminaire","branch a":"resistor r","branch b":"resistor r","load":"resistor r","control":"wiring","logic":"wiring","safe checks":"verify","test record":"exam","record":"exam","identify energy":"ac waveform","authorized work":"exam"};
const get=s=>drawings[s.toLowerCase()]||drawings[alias[s.toLowerCase()]];
// L1/L2/L3 colors are schematic identifiers, never Canadian conductor color requirements.
function electric(){for(const svg of document.querySelectorAll(".elacademy figure > svg:not([data-tv])")){
 const groups=Array.from(svg.querySelectorAll(":scope > g[transform]"));
 const labels=(svg.getAttribute("aria-label")||"").split(", ").map(s=>s.trim());
 if(groups.length!==4||labels.length!==4)continue;
 groups.forEach((g,i)=>{const d=get(labels[i]);if(d)g.innerHTML='<g fill="none" stroke="#24364a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+d+'</g>';});
 svg.setAttribute("data-tv","1");if(labels.some(x=>/^l[123]$/i.test(x))){const note=svg.parentElement.querySelector("figcaption");if(note&&!note.dataset.phaseNote){note.dataset.phaseNote="1";note.append(document.createTextNode(" · Phase colours illustrative only; check approved drawings."))}}
}}
const cardKeys={"trouble":"verify","wiring":"wiring","equipment-pro":"actuator","plans":"plan","meter-pro":"meter","estimate":"estimate","network":"network","fiber-pro":"fiber","exam-pro":"exam","tools":"tools"};
function cards(){for(const a of document.querySelectorAll('a.v11-lesson-card[href^="field-guides.html#"]:not([data-tv])')){
 const key=cardKeys[a.getAttribute("href").split("#")[1]],old=a.querySelector("svg");if(!key||!old)continue;
 const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 160 80");svg.setAttribute("class","tv-academy-art");svg.setAttribute("role","img");svg.setAttribute("aria-label",a.querySelector("b")?.textContent||key);
 svg.innerHTML='<g transform="translate(80 40) scale(1.65)" fill="none" stroke="#24364a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+drawings[key]+'</g>';old.replaceWith(svg);a.dataset.tv="1";
}}
const commons="https://commons.wikimedia.org/wiki/";
const photos=[
 ["Raceways & supports","EMT tubing ends (Торцы EMT)","https://upload.wikimedia.org/wikipedia/commons/9/99/EMT_tubing_conduit_after_deburring_J._Morris_CC_BY-SA-3.0.jpg","EMT_tubing_conduit_after_deburring_J._Morris_CC_BY-SA-3.0.jpg","Jeremy Morris · CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Boxes, junctions & enclosures","Installed conduit and enclosures (Трубы и корпуса на объекте)","https://upload.wikimedia.org/wikipedia/commons/e/e7/Conduit_junction_boxes.jpg","Conduit_junction_boxes.jpg","Achim Hering · CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"]
];
function photoCards(){for(const d of document.querySelectorAll(".elacademy details:not([data-tv-photo])")){
 const name=d.querySelector("summary")?.textContent||"",p=photos.find(x=>name.includes(x[0]));if(!p)continue;
 d.dataset.tvPhoto="1";const f=document.createElement("figure");f.className="tv-photo";const img=document.createElement("img");img.alt=p[1];img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";img.src=p[2];img.onerror=()=>f.remove();
 const caption=document.createElement("figcaption");caption.textContent=p[1]+" · "+p[4]+" · Wikimedia Commons";f.append(img,caption);d.querySelector("figure")?.after(f);
}}
const signs=[["M014","Head protection"],["M004","Eye protection"],["M009","Protective gloves"],null,null,["M003","Hearing protection"]];
function ppe(){for(const [i,d] of Array.from(document.querySelectorAll("#safety-pane .ppe-item")).entries()){
 const a=signs[i],old=d.querySelector(".v11-ppe");if(!a||!old||old.dataset.tv)continue;old.dataset.tv="1";
 const box=document.createElement("div");box.className="tv-ppe";const img=document.createElement("img");img.alt=a[1];img.loading="eager";img.referrerPolicy="no-referrer";img.src=commons+"Special:FilePath/ISO_7010_"+a[0]+".svg";const label=document.createElement("small");label.textContent="ISO 7010 "+a[0]+" · "+a[1];box.append(img,label);img.onload=()=>{if(old.isConnected)old.replaceWith(box)};img.onerror=()=>{};
}}
function credits(){if(!document.querySelector('#nav [data-v11-nav="contact"].on'))return;const h=document.querySelector(".central-library-link");if(!h||h.querySelector(".tv-credits"))return;
 const box=document.createElement("div");box.className="tv-credits";const title=document.createElement("p");title.textContent="Technical visual credits / Источники изображений";box.append(title);
 for(const p of photos){const row=document.createElement("p"),a=document.createElement("a");a.href=commons+"File:"+p[3];a.textContent=p[4]+" — "+p[0];const l=document.createElement("a");l.href=p[5];l.textContent=" License";row.append(a,l);box.append(row)}
 for(const a of signs.filter(Boolean)){const p=document.createElement("p"),l=document.createElement("a");l.href=commons+"File:ISO_7010_"+a[0]+".svg";l.textContent="ISO 7010 "+a[0]+" — "+a[1]+" (Wikimedia Commons)";p.append(l);box.append(p)}h.append(box);
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{electric();cards();photoCards();ppe()}catch(e){console.warn("Technical visual corrections",e)}})}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});document.addEventListener("change",schedule);schedule();
})();

/* Real technical reference photographs, verified source descriptions and reuse licenses.
   No generated illustrations or calculator modifications. */
(()=>{
"use strict";
const items=[["thermostat","Digital_thermostat_wall.JPG","90","Digital thermostat with cover removed","Термостат без крышки","Термостат без кришки",960,"Dvortygirl","CC BY-SA 3.0","by-sa/3.0"],["ahu","HVAC_Air_Handler_Unit,_pic1.JPG","ff","Air handling unit (AHU)","Приточно-вентиляционная установка (AHU)","Вентиляційна установка (AHU)",960,"Alf van Beem","CC0 1.0","publicdomain/zero/1.0"],["fcu","Fan_coil_1.jpg","e2","Hot-water fan coil unit (FCU)","Водяной фанкойл (FCU)","Водяний фанкойл (FCU)",0,"P199","Public domain",""],["actuator","Installation_of_Damper_Actuator_and_Ventilation_Damper_Switch_in_the_Plaza_Vent_Facility_(CS179,_02-20-2018)_(39727884614).jpg","bb","Installed ventilation damper actuator and switch","Привод заслонки и выключатель на объекте","Привід заслінки та вимикач на об'єкті",960,"MTA Capital Construction Mega Projects","CC BY 2.0","by/2.0"],["splice","Optical_fiber_fusion_splicing_-_USDA.jpg","f4","Fiber fusion splicing in the field","Сварка оптоволокна на объекте","Зварювання оптоволокна на об'єкті",960,"Lance Cheung / USDA","Public domain (USDA)",""],["lcsc","Lc-sc-fiber-connectors.jpg","cb","LC (left) and SC (right) fiber connectors","Оптические коннекторы LC (слева) и SC (справа)","Оптичні конектори LC (ліворуч) і SC (праворуч)",0,"Poil~commonswiki","CC BY-SA 3.0","by-sa/3.0"],["cabletools","Cable_stripper,_cable_tester_(RJ45,_RJ11),_LSA-Tool_and_crimping_tool.jpg","18","Stripper, tester, punch-down and crimping tools","Стриппер, тестер, punch-down и кримпер","Стрипер, тестер, punch-down та кримпер",960,"www.heimnetzwerke.net","CC BY 4.0","by/4.0"],["access","Electronic_access_control_(BSL3_Lab)_using_magnetic_swipe_card.jpg","4d","Card-based electronic access control","Электронный контроль доступа по карте","Електронний контроль доступу за карткою",960,"Ca.garcia.s / UASLP Viral & Human Genomics Lab","CC BY-SA 4.0","by-sa/4.0"],["switch","Network_switches.jpg","e5","Ethernet network switches with CAT5 cables","Сетевые коммутаторы с кабелями CAT5","Мережеві комутатори з кабелями CAT5",960,"Jon 'ShakataGaNai' Davis","CC BY-SA 3.0","by-sa/3.0"],["meter","Digital_Multimeter_Aka.jpg","a6","Digital multimeter and probes","Цифровой мультиметр и щупы","Цифровий мультиметр та щупи",0,"André Karwath aka Aka","CC BY-SA 2.5","by-sa/2.5"],["camera","CCTV_camera.JPG","c9","CCTV surveillance camera","Камера видеонаблюдения CCTV","Камера відеоспостереження CCTV",960,"KRoock74","CC BY-SA 3.0","by-sa/3.0"],["otdr","OTDR_-_Yokogawa_AQ7270_-_1.jpg","08","Yokogawa AQ7270 optical time-domain reflectometer (OTDR)","Оптический рефлектометр Yokogawa AQ7270 (OTDR)","Оптичний рефлектометр Yokogawa AQ7270 (OTDR)",960,"Electron","CC BY 3.0","by/3.0"],["rj45","Patch_cable_with_RJ45_connector.jpg","78","Patch cable with RJ45 plug","Патч-корд со штекером RJ45","Патч-корд зі штекером RJ45",500,"www.heimnetzwerke.net","CC BY 4.0","by/4.0"],["patch","Patch_Panel.jpg","b9","Installed home-network patch panel example","Пример установленной патч-панели домашней сети","Приклад встановленої патч-панелі домашньої мережі",500,"Agott at English Wikipedia","CC BY-SA 3.0","by-sa/3.0"],["wiring","Wiring_diagram_of_air_fans_control_centre.JPG","32","Example ventilation control drawing — study only, not an approved site wiring plan","Пример чертежа управления вентиляцией — только для обучения","Приклад креслення керування вентиляцією — лише для навчання",0,"Dmitry G","CC BY-SA 3.0","by-sa/3.0"],["relay","Releco_relay_for_DIN_rail.JPG","40","Burnt DIN-rail relay — failure identification example","Сгоревшее реле на DIN-рейку — пример неисправности","Згоріле реле на DIN-рейку — приклад несправності",960,"Dmitry G","Public domain",""]];
const data=new Map(items.map(p=>[p[0],p]));
const st=document.createElement("style");
st.textContent=".real-reference{margin:14px 0;padding:12px;background:#fff;border:1px solid #d8e1e9;border-radius:10px;min-width:0}.real-reference h3{font-size:16px;margin:0 0 10px}.real-reference-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px;align-items:start}.real-reference figure{min-width:0;margin:0;padding:7px;border:1px solid #e0e6eb;border-radius:8px;background:#fff}.real-reference img{display:block;width:100%;height:clamp(120px,28vw,210px);object-fit:contain;background:#f3f6f8;border-radius:5px}.real-reference figcaption{font-size:12px;line-height:1.4;color:#34495c;margin:7px 0 0;overflow-wrap:anywhere}.real-reference figcaption small{display:block;font-size:10px;color:#637587;margin-top:4px}.real-reference [hidden]{display:none!important}.real-reference a{color:inherit;text-decoration:underline}.real-card-photo{display:block;width:100%;height:142px;object-fit:contain;background:#f4f6f8;border-radius:6px}.real-card-credit{font-size:10px;color:#526679;display:block;margin:4px 0;overflow-wrap:anywhere}";
document.head.append(st);
const q=(s,h=document)=>h.querySelector(s);
const lang=()=>{const x=q("#lang,#language")?.value||document.documentElement.lang;return x==="ru"?4:x==="uk"?5:3};
const title=p=>lang()===3?p[3]:p[lang()]+" ("+p[3]+")";
const origin=p=>"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(p[1]);
const file=p=>{const n=encodeURIComponent(p[1]),base="https://upload.wikimedia.org/wikipedia/commons/";return base+p[2][0]+"/"+p[2]+"/"+n};
const thumbnail=p=>{const n=encodeURIComponent(p[1]);return p[6]?"https://upload.wikimedia.org/wikipedia/commons/thumb/"+p[2][0]+"/"+p[2]+"/"+n+"/"+p[6]+"px-"+n:file(p)};
const license=p=>p[9]?(p[9].startsWith("publicdomain/")?"https://creativecommons.org/"+p[9]+"/":"https://creativecommons.org/licenses/"+p[9]+"/"):origin(p);
function image(p,eager=false){const img=document.createElement("img");img.alt=title(p);img.loading=eager?"eager":"lazy";img.decoding="async";img.referrerPolicy="no-referrer";const urls=[...new Set([thumbnail(p),file(p),"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(p[1])])];let step=0;img.addEventListener("error",()=>{step++;if(step<urls.length){img.src=urls[step]}else{img.hidden=true;img.dispatchEvent(new Event("reference-unavailable"))}});img.src=urls[0];return img}
function figure(p){const f=document.createElement("figure"),img=image(p),cap=document.createElement("figcaption"),credit=document.createElement("small");cap.textContent=title(p);credit.textContent=p[7]+" · "+p[8]+" · Wikimedia Commons";cap.append(credit);f.append(img,cap);img.addEventListener("reference-unavailable",()=>{f.hidden=true;const host=f.closest(".real-reference");if(host&&[...host.querySelectorAll("figure")].every(x=>x.hidden))host.hidden=true});return f}
function gallery(host,keys,anchor){if(!host||!keys?.length||host.querySelector(":scope > .real-reference"))return;const g=document.createElement("section");g.className="real-reference";const h=document.createElement("h3");h.textContent=lang()===4?"Реальные технические фотографии (Field reference)":lang()===5?"Реальні технічні фотографії (Field reference)":"Real-world technical references";const grid=document.createElement("div");grid.className="real-reference-grid";for(const k of new Set(keys)){const p=data.get(k);if(p)grid.append(figure(p))}if(!grid.children.length)return;g.append(h,grid);if(anchor?.parentElement===host)anchor.after(g);else host.prepend(g)}
const guideMap={"fiber-pro":["splice","lcsc","otdr"],"meter-pro":["meter"],"equipment-pro":["thermostat","fcu","ahu","actuator"],"network":["switch","patch","rj45"],"tools":["cabletools"],"wiring":["wiring","relay"]};
const cardMap={"fcu":"fcu","ahu":"ahu","thermostat":"thermostat","actuator":"actuator","fiber":"splice","cable":"rj45","bacnet":"switch","security":"access","drawings":"wiring"};
const academyMap={"equipment-pro":"actuator","fiber-pro":"lcsc","meter-pro":"meter","network":"switch","tools":"cabletools","wiring":"wiring","trouble":"relay"};
function cards(host){const used=new Set();for(const card of host.querySelectorAll(".v11-lesson-card")){
 const id=card.getAttribute("data-v11-lesson")||card.getAttribute("href")?.split("#")[1];const key=cardMap[id]||academyMap[id];if(!key||used.has(key))continue;used.add(key);
 if(card.dataset.realReference)continue;const old=card.querySelector("svg");if(!old)continue;const p=data.get(key);card.dataset.realReference=key;const img=image(p,true);img.className="real-card-photo";const credit=document.createElement("small");credit.className="real-card-credit";credit.textContent=p[7]+" · "+p[8];img.addEventListener("load",()=>{if(old.isConnected&&img.naturalWidth>0){old.hidden=true;old.style.display="none";img.hidden=false;credit.hidden=false}});img.addEventListener("reference-unavailable",()=>{old.hidden=false;old.style.display="";credit.hidden=true});img.hidden=true;credit.hidden=true;old.after(img,credit);if(img.complete&&img.naturalWidth){old.hidden=true;old.style.display="none";img.hidden=false;credit.hidden=false}
}}
const tabMap={"auto:bas":["thermostat","relay"],"auto:hvac":["fcu","ahu","actuator"],"auto:installation":["wiring"],"auto:software":["switch"],"auto:service":["relay","meter"],"network:copper":["rj45","patch","cabletools"],"network:fiber":["splice","lcsc","otdr"],"network:testing":["otdr","cabletools"],"network:bacnet":["switch"],"security:access":["access"],"security:video":["camera"],"security:integration":["access","camera"],"security:testing":["camera","access"],"electric:reference":["meter"],"work:tools":["cabletools","meter"]};
function refresh(){const path=location.pathname.split("/").pop();if(path==="field-guides.html"){for(const [id,keys] of Object.entries(guideMap)){const el=document.getElementById(id);if(el)gallery(el,keys,q(":scope > figure,:scope > .section-head",el))}return}
if(path&&path!=="index.html")return;
const pane=q("#home-pane");if(!pane||pane.hidden||!document.body.classList.contains("home-active"))return;const page=q(".v11-page",pane)||pane;
const nav=q("#nav [data-v11-nav].on")?.dataset.v11Nav,sub=q("#v11-subnav [data-v11-sub].on")?.dataset.v11Sub,article=q(".v11-article",pane);
if(article){const t=q("h2",article)?.textContent||"", rules=[[/thermostat|термостат/i,["thermostat"]],[/FCU|fan coil|фанкойл/i,["fcu"]],[/AHU|air handling/i,["ahu"]],[/actuator|привод|привід/i,["actuator"]],[/fiber|fibre|оптоволок|волокон/i,["splice","lcsc","otdr"]],[/cable|кабел/i,["rj45","patch","cabletools"]],[/BACnet|Modbus/i,["switch"]],[/security|безопасност|безпек/i,["access","camera"]],[/drawing|чертеж|креслен/i,["wiring"]]];const keys=rules.find(r=>r[0].test(t))?.[1];gallery(article,keys,q(":scope > figure",article));return}
cards(page);const normalized=nav==="fiber"?"network":nav;const keys=tabMap[normalized+":"+sub];const used=new Set([...page.querySelectorAll("[data-real-reference]")].map(x=>x.dataset.realReference));gallery(page,keys?.filter(k=>!used.has(k)),q(":scope > .v11-hero",page));
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{refresh()}catch(e){console.warn("Real technical reference photos",e)}})}
new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.(".real-reference")))schedule()}).observe(document.body,{childList:true,subtree:true});document.addEventListener("change",schedule);schedule();
})();

/* Replace generic BAS flowchart drawings with actual functional layouts or readable study sequences. */
(()=>{
"use strict";
const NS="http://www.w3.org/2000/svg";
const style=document.createElement("style");style.textContent=".bas-real-diagram{display:block;width:100%;height:auto;background:#f4f7fa;border-radius:8px}.bas-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:7px;list-style:none;counter-reset:step;margin:10px 0;padding:0}.bas-steps li{counter-increment:step;border-left:3px solid #126c84;padding:7px 9px;border-radius:6px;background:#edf3f7;font-size:13px;font-weight:600;overflow-wrap:anywhere}.bas-steps li:before{content:counter(step,decimal-leading-zero);display:block;font-size:11px;color:#8f1740}.bas-diagram-note{font-size:11px!important;color:#526679;margin:3px 0 10px!important}";document.head.append(style);
const ink="#344b5c",cool="#167492",warm="#b34b40",gold="#d8a34c",gray="#dce6ec",green="#347a58";
const path=(d,c=ink,w=2)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,w,h,fill=gray)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.5"/>';
const txt=(x,y,t,size=11,c=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif">'+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</text>';
const circ=(x,y,r,fill="#fff")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.6"/>';
const arrow=(x1,y1,x2,y2,c=cool)=>{let a=Math.atan2(y2-y1,x2-x1),d=7;return path("M"+x1+" "+y1+"L"+x2+" "+y2+"M"+(x2-d*Math.cos(a-.5))+" "+(y2-d*Math.sin(a-.5))+"L"+x2+" "+y2+"L"+(x2-d*Math.cos(a+.5))+" "+(y2-d*Math.sin(a+.5)),c,2.3)};
const fan=(x,y)=>circ(x,y,20)+Array.from({length:3},(_,i)=>'<path d="M'+x+' '+y+'q-18 -20 0 -15q13 3 0 15Z" transform="rotate('+(120*i)+' '+x+' '+y+')" fill="#8db6c6" stroke="'+ink+'" stroke-width="1"/>').join("")+circ(x,y,3,ink);
const coil=(x,y)=>rect(x,y,28,52,"#e5edf2")+path("M"+(x+5)+" "+(y+5)+"l18 7-18 7 18 7-18 7 18 7",warm,2);
const actuator=(x,y)=>rect(x-18,y-22,36,22,gold)+circ(x+9,y-11,4)+path("M"+x+" "+y+"v13",ink,2.5);
const valve=(x,y)=>'<path d="M'+(x-13)+' '+(y-9)+'L'+(x+13)+' '+(y+9)+'V'+(y-9)+'L'+(x-13)+' '+(y+9)+'Z" fill="#e9c98e" stroke="'+ink+'" stroke-width="2"/>';
const sensor=(x,y)=>rect(x-22,y-21,44,36,"#fff")+rect(x-14,y-14,28,13,"#d6e9d8")+txt(x,y-4,"21°",10)+path("M"+(x-12)+" "+(y+4)+"h24",ink);
const ddc=(x,y)=>rect(x-28,y-19,56,38,gray)+path("M"+(x-22)+" "+(y-14)+"h44M"+(x-22)+" "+(y+14)+"h44",ink,5)+txt(x,y+4,"DDC",12);
const plot=()=>path("M34 102V24M34 102H306",ink,1.4)+path("M34 97L306 30",cool,2.8)+circ(170,64,4,gold)+txt(34,118,"0%",10)+txt(170,118,"50%",10)+txt(306,118,"100%",10)+txt(170,20,"Linear scaling",12)+txt(170,84,"50%: 6 V (2–10 V) / 12 mA",11);
const D={
"Room sensor → controller → fan & water valve":()=>sensor(38,35)+txt(38,68,"Room sensor")+ddc(132,35)+arrow(61,35,102,35)+rect(195,12,140,83,"#fff")+fan(221,57)+coil(279,31)+txt(265,108,"FCU")+arrow(161,28,213,28)+path("M160 43H170V115H292V99",green,2)+valve(292,115)+txt(292,137,"Water valve")+txt(220,20,"Fan / coil",10),
"Outdoor air → heat exchanger → supply air":()=>rect(112,15,116,101,"#fff")+rect(151,26,38,78,"#d8bc86")+path("M153 31l34 15-34 15 34 15-34 15",ink,1.5)+arrow(10,46,151,46,cool)+arrow(189,46,328,46,cool)+arrow(328,85,189,85,warm)+arrow(151,85,10,85,warm)+txt(55,35,"Outdoor air")+txt(280,35,"Supply air")+txt(280,103,"Extract air")+txt(55,103,"Exhaust air")+txt(170,135,"ERV · two separate air streams",12),
"Outdoor + return air → filter → coil → fan → supply":()=>rect(52,31,253,73,"#fff")+arrow(8,57,52,57)+arrow(8,88,52,88,warm)+txt(27,47,"OA",10)+txt(27,103,"RA",10)+rect(74,43,21,48,"#d7d9c9")+path("M76 45l17 8-17 8 17 8-17 8 17 8",ink,1.5)+coil(129,41)+fan(217,67)+arrow(244,67,331,67)+txt(85,120,"Filter")+txt(143,120,"Coil")+txt(217,120,"Fan")+txt(309,49,"Supply",10),
"Duct pressure sensor → VAV controller → damper":()=>rect(15,59,310,57,"#fff")+path("M66 60V38H95M66 115V49H95",cool,1.4)+rect(95,24,67,30,gray)+txt(128,42,"ΔP sensor")+ddc(212,25)+arrow(162,35,184,35)+actuator(273,60)+path("M273 60V87M250 65L293 110",ink,4)+arrow(18,87,53,87)+arrow(293,87,325,87)+txt(273,133,"Damper")+txt(91,133,"Airflow pickup"),
"AO command → actuator → valve → flow":()=>ddc(47,28)+txt(47,62,"AO command")+actuator(180,67)+arrow(76,28,179,28)+path("M179 28V45",cool)+path("M12 93H328",cool,7)+valve(180,93)+arrow(213,93,320,93,cool)+txt(180,130,"Modulating valve")+txt(290,78,"Flow"),
"Pump → supply → coil/valve → return":()=>path("M42 41H293V108H42V41",cool,5)+circ(42,41,18,"#dce9ef")+path("M31 47L42 29L53 47Z",ink,2)+valve(167,41)+rect(272,53,42,43,"#fff")+path("M278 59l30 6-30 6 30 6-30 6 30 6",warm,2)+arrow(74,41,145,41,cool)+arrow(258,108,89,108,warm)+txt(42,15,"Pump")+txt(167,22,"Valve")+txt(293,126,"Coil")+txt(168,128,"Return",10),
"Transmitter → input → scaling":plot,
"DDC enable + speed reference → VFD → motor → proof":()=>ddc(46,51)+arrow(74,41,125,41)+arrow(74,60,125,60,green)+rect(125,20,83,66,gray)+rect(137,29,59,20,"#fff")+txt(166,43,"Hz",12)+txt(166,70,"VFD",13)+circ(274,53,27,"#fff")+txt(274,59,"M",18)+[0,1,2].map(i=>path("M208 "+(43+i*10)+"H247",warm,1.8)).join("")+path("M274 81V116H46V71",green,2)+txt(170,134,"Status / proof as specified",11),
"Controller DO → relay coil → isolated contact → equipment":()=>ddc(48,35)+arrow(76,35,118,35)+rect(118,15,85,42,"#dbe6ec")+txt(160,40,"Relay coil")+path("M160 57V77",ink,1.3)+path("M160 77V89",ink,1.3)+path("M113 99H144L174 80M180 99H210",warm,2.5)+circ(144,99,3)+circ(180,99,3)+rect(240,80,89,38,"#fff")+txt(284,104,"Equipment")+path("M210 99H240",warm,2)+txt(160,127,"Isolated contact",11)
};
const note=()=>{const l=document.querySelector("#lang,#language")?.value||document.documentElement.lang;return l==="ru"?"Учебная схема принципа, не монтажная схема (Concept only).":l==="uk"?"Навчальна схема принципу, не монтажна схема (Concept only).":"Concept only · not a terminal wiring or installation drawing."};
function refresh(){for(const old of document.querySelectorAll('.basx svg[viewBox^="0 0 560 "],.basx svg[viewBox^="0 0 560"]')){
 if(old.classList.contains("bas-real-diagram"))continue;
 const label=old.getAttribute("aria-label")||"";if(!label.includes("→"))continue;
 const fn=D[label];if(fn){const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 340 145");svg.setAttribute("role","img");svg.setAttribute("aria-label",label);svg.setAttribute("class","bas-real-diagram");svg.innerHTML='<rect width="340" height="145" rx="9" fill="#f4f7fa"/>'+fn();const p=document.createElement("p");p.className="bas-diagram-note";p.textContent=note();old.replaceWith(svg,p);}
 else{const ol=document.createElement("ol");ol.className="bas-steps";ol.setAttribute("aria-label",label);for(const term of label.split("→")){const li=document.createElement("li");li.textContent=term.trim();ol.append(li)}old.replaceWith(ol)}
}}
let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;try{refresh()}catch(e){console.warn("BAS visual audit",e)}})}new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();
})();
