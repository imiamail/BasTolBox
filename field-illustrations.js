/* Contextual field photography. Photo credits remain attached to each photograph. No endorsement implied. */
(()=>{
"use strict";
const records=[["bend","6/66","Demonstration_of_a_conduit_bender_(2).jpg",960,"Hand bender demonstration","Демонстрация ручного трубогиба","Демонстрація ручного трубогиба","US Department of Labor","by/2.0"],["shopbend","3/39","Fabricating_and_bending_conduit_for_a_switchgear_room_in_a_power_substation_in_Queens._05-15-2019_(46954791995).jpg",960,"Conduit fabrication on site","Гибка труб на объекте","Згинання труб на об’єкті","MTA Capital Construction Mega Projects","by/2.0"],["pull","7/7e","Electrician_pulling_wires_to_an_electrical_panel_in_a_substation_room_located_in_the_back_of_house_area_of_the_concourse._(CM014B,_11-14-2018)_(44096152510).jpg",960,"Cable pulling at an electrical panel","Протяжка кабеля к щиту","Протягування кабелю до щита","MTA Capital Construction Mega Projects","by/2.0"],["wire","d/de","Person_works_on_electrical_wiring_at_a_construction_site_in_the_afternoon.jpg",500,"Electrical installation details","Детали электромонтажа","Деталі електромонтажу","Shixart1985","by/2.0"],["heat","9/98","Beautiful_businesswoman_works_on_heating_system_in_a_utility_room.jpg",500,"Heating equipment inspection","Осмотр отопительного оборудования","Огляд опалювального обладнання","Shixart1985","by/2.0"],["hvac","4/41","Chillin'_120628-F-YG608-009.jpg",500,"HVAC technician at a chiller","Техник HVAC у чиллера","Технік HVAC біля чилера","U.S. Air Force / Kate Maurer","pd"],["splice","f/f4","Optical_fiber_fusion_splicing_-_USDA.jpg",960,"Hands-on fusion splicing","Сварка оптоволокна","Зварювання оптоволокна","USDA / Lance Cheung","pd"],["rack","6/63","Telecommunications_technician.jpg",960,"Fiber patching in a data centre","Подключение оптики в дата-центре","Підключення оптики у дата-центрі","USDA / Lance Cheung","pd"],["camera","2/2c","Servicetechniker_installiert_Videokamera.jpg",960,"Video surveillance maintenance","Обслуживание видеонаблюдения","Обслуговування відеоспостереження","DB Kommunikationstechnik","by-sa/4.0"],["ppe","b/b6","Safety_and_work.jpg",500,"Worker wearing protective equipment","Работник в защитной экипировке","Працівник у захисному спорядженні","Chmee2","by-sa/3.0"],["class","2/2f","ELEC_Learners_Collaborating_Theory_Work_Level_3_Classroom.jpg",960,"Electrical theory classroom","Занятие по теории электромонтажа","Заняття з теорії електромонтажу","Charanjitmannu","by-sa/4.0"],["measure","9/9a","Worker_measures_material_in_a_workshop.jpg",960,"Measuring material in the workshop","Измерение материала в мастерской","Вимірювання матеріалу в майстерні","Shixart1985","by/2.0"],["controls","1/1c","Technician_inspecting_exposed_wiring_and_circuit_components_inside_a_control_machine.jpg",960,"Inside control equipment","Внутри оборудования управления","Всередині обладнання керування","Shixart1985","by/2.0"]];
const photos=Object.fromEntries(records.map(r=>[r[0],r]));
const groups={auto:["hvac","controls","heat"],electric:["pull","wire","shopbend"],emt:["bend","shopbend","measure"],network:["rack","splice"],fiber:["splice","rack"],security:["camera"],safe:["ppe","pull"],calc:["measure","bend","controls"],guides:["bend","rack","class","pull"],work:["pull","shopbend","ppe"],apprentice:["class","bend","measure"]};
const style=document.createElement("style");
style.textContent=`
.bas-field-art{display:block!important;margin:16px 0 20px;padding:13px;background:#fff;border:1px solid #d5dce3;border-radius:16px;box-shadow:0 5px 20px #24364a0c;min-width:0;max-width:100%;width:auto;overflow:hidden}
.bas-photo-label{display:flex;align-items:center;gap:8px;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#526478;margin:0 0 10px}
.bas-photo-label:before{content:"";width:9px;height:9px;border-radius:3px;background:#a51440;flex:none}
.bas-photo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.bas-photo-grid figure{margin:0;min-width:0;display:flex;flex-direction:column;background:#eff3f6;border-radius:11px;overflow:hidden;border:1px solid #dce3e8}
.bas-photo-grid img{display:block;width:100%;height:clamp(145px,22vw,265px);object-fit:contain;background:#253647;max-width:none;max-height:none}
.bas-photo-grid figcaption{display:block;padding:9px 10px 10px;color:#263747;background:#f7f9fa;font-size:12px;line-height:1.4}
.bas-photo-grid figcaption strong{display:block;font-size:14px;margin-bottom:4px}
.bas-photo-grid figcaption a{color:#506579;text-decoration:underline;font-size:10px;overflow-wrap:anywhere}
.bas-photo-note{color:#526478;font-size:11px;line-height:1.45;margin:9px 0 0}
.bas-photo-error{min-height:100px;display:grid;place-items:center;padding:12px;background:#e4eaf0;text-align:center;color:#263747}
.bas-photo-compact .bas-photo-grid img{height:clamp(125px,17vw,200px)}
.bas-photo-inline{box-shadow:none;margin:12px 0;max-width:100%}
.bas-photo-inline .bas-photo-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}
.bas-field-art .bas-photo-grid figure{margin:0}
.bas-field-art .bas-photo-grid img{border:0;border-radius:0}
.bas-photo-grid a:focus-visible{outline:2px solid #a51440;outline-offset:2px}
@media(max-width:620px){.bas-field-art{padding:9px;margin:12px 0 15px}.bas-photo-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.bas-photo-grid:has(>figure:only-child){grid-template-columns:1fr}.bas-photo-grid img,.bas-photo-compact .bas-photo-grid img{height:clamp(120px,37vw,180px)}.bas-photo-grid figcaption{padding:7px}.bas-photo-grid figcaption strong{font-size:12px}.bas-photo-label{font-size:11px}.bas-photo-grid:has(>figure:only-child) img{height:220px}}
`;
document.head.append(style);
const lang=()=>{const s=document.querySelector("#language,#lang");const v=s?.value||document.documentElement.lang||new URLSearchParams(location.search).get("lang")||"en";return v==="ru"?1:v==="uk"?2:0;};
const local=(a,b,c)=>[a,b,c][lang()];
const mk=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const a=(url,txt)=>{const el=mk("a","",txt);el.href=url;el.target="_blank";el.rel="noopener noreferrer";return el;};
function card(k){
 const r=photos[k],name=encodeURIComponent(r[2]),source="https://commons.wikimedia.org/wiki/File:"+name;
 const fig=mk("figure"),img=mk("img");img.alt=r[4+lang()];img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";
 const fallback=()=>{const f=mk("div","bas-photo-error");f.append(a(source,local("Open original photograph","Открыть оригинал фотографии","Відкрити оригінал фотографії")));img.replaceWith(f);};
 const original="https://upload.wikimedia.org/wikipedia/commons/"+r[1]+"/"+name;
 const width=r[3]===500?500:960;
 const candidates=["https://upload.wikimedia.org/wikipedia/commons/thumb/"+r[1]+"/"+name+"/"+width+"px-"+name,original,"https://commons.wikimedia.org/wiki/Special:FilePath/"+name+"?width="+width];
 let attempt=0;img.addEventListener("error",()=>{attempt++;if(attempt<candidates.length){img.src=candidates[attempt]}else fallback()});
 img.src=candidates[0];img.setAttribute("width","960");img.setAttribute("height","640");
 const cap=mk("figcaption");cap.append(mk("strong","",r[4+lang()]),a(source,r[7]+" · Wikimedia Commons"),document.createTextNode(" · "),a(r[8]==="pd"?"https://creativecommons.org/publicdomain/mark/1.0/":"https://creativecommons.org/licenses/"+r[8]+"/",r[8]==="pd"?"Public domain (US)":"CC "+r[8].replace("/"," ").toUpperCase()));fig.append(img,cap);return fig;
}
function gallery(keys,compact,signature){
 const el=mk("div","bas-field-art"+(compact?" bas-photo-compact":""));el.dataset.scene=signature;el.append(mk("div","bas-photo-label",local("From the field","Работа на объекте (From the field)","Робота на об’єкті (From the field)")));
 const grid=mk("div","bas-photo-grid");keys.forEach(k=>grid.append(card(k)));el.append(grid);
 el.append(mk("p","bas-photo-note",local("Editorial photographs from independent sources. Not installation instructions or a company affiliation.","Иллюстративные фотографии из независимых источников. Не инструкция по монтажу и не представительство компаний.","Ілюстративні фотографії з незалежних джерел. Не інструкція з монтажу та не представництво компаній.")));return el;
}
function classify(text,base){
 const t=text.toLowerCase();
 if(/fiber|fibre|fusion|оптовол|оптич|сварк|зварю/.test(t))return "fiber";
 if(/cctv|camera|access control|security|видеонабл|відеосп|контроль доступа/.test(t))return "security";
 if(/ethernet|network|rj45|сете|мереж/.test(t))return "network";
 if(/\bemt\b|conduit|bend|трубогиб|гибка|згин/.test(t))return "emt";
 if(/hvac|bas |thermostat|chiller|fan coil|erv|bacnet|automation|автоматиз|термостат/.test(t))return "auto";
 if(/safety|hazard|ppe|fall protection|безопасност|безпек/.test(t))return "safe";
 if(/voltage|wire|electrical|электр|електр/.test(t))return "electric";
 return base;
}
// Keep image placement independent of calculator inputs and SVG animation.
const managed=new Set();
function mount(host,keys,id,compact=true){
 if(!host||!host.parentNode||!keys?.length)return;
 managed.add(id);
 const sig=keys.join(",")+"|"+lang()+"|"+compact;
 const old=document.getElementById(id);
 if(old?.dataset.scene===sig&&old.previousElementSibling===host)return;
 old?.remove();
 const el=gallery(keys,compact,sig);el.id=id;
 if(compact)el.classList.add("bas-photo-inline");
 host.after(el);
}
function selectPhotos(context,base){
 const t=context.toLowerCase();
 if(/fusion|splic|cleav|сварк|зварю|скалыв/.test(t))return ["splice","rack"];
 if(/fiber|fibre|optical|оптовол|оптич/.test(t))return ["rack","splice"];
 if(/cctv|camera|surveillance|видеонабл|відеосп/.test(t))return ["camera"];
 if(/ethernet|network|rj45|bacnet|modbus|сете|мереж/.test(t))return ["rack"];
 if(/wire pull|pulling|fish tape|протяж|протяг/.test(t))return ["pull"];
 if(/bend|bender|offset|saddle|трубогиб|гибка|згин/.test(t))return ["bend","shopbend"];
 if(/conduit|\bemt\b|flex|труб|гофр/.test(t))return ["shopbend","pull"];
 if(/chiller|hvac|fan coil|erv|heating|ventilat|отопл|вентил/.test(t))return ["hvac","heat"];
 if(/thermostat|sensor|actuator|control|ddc|signal|термостат|датчик|автоматиз/.test(t))return ["controls"];
 if(/safety|hazard|ppe|fall protection|безопасност|безпек/.test(t))return ["ppe"];
 if(/wire|electrical|wiring|электр|електр/.test(t))return ["wire","pull"];
 return (groups[base]||[]).slice(0,2);
}
function refresh(){
 managed.clear();
 const nav=document.getElementById("nav"),home=document.getElementById("home-pane"),app=document.getElementById("app");
 if(nav&&home){
  let key=nav.querySelector("[data-v11-nav].on")?.dataset.v11Nav;
  const sub=document.querySelector("#v11-subnav [data-v11-sub].on")?.dataset.v11Sub||"";
  if(sub==="fiber")key="fiber";if(sub==="safe")key="safe";
  const isPage=document.body.classList.contains("home-active");
  if(groups[key]){
   if(isPage){
    const lesson=home.querySelector(".v11-article");
    if(lesson){
     const title=lesson.querySelector("h2")?.textContent||"";
     const intro=lesson.querySelector(":scope > p")||lesson.querySelector("h2");
     mount(intro,selectPhotos(title,key),"bas-field-art");
    }else{
     const hero=home.querySelector(".v11-hero,.fg-hero,.a10-hero")||home.querySelector(".v11-page")?.firstElementChild;
     mount(hero,(groups[key]||[]).slice(0,3),"bas-field-art",false);
    }
   }else{
    const head=document.getElementById("head");
    const title=document.getElementById("titleTool")?.textContent||"";
    // A field photograph is supplementary: never place it inside the result or diagram.
    const guide=document.querySelector("#field-guide .lesson-body");
    const anchor=guide?.querySelector(":scope > ol")||guide?.querySelector(":scope > figure")||guide?.firstElementChild;
    const keys=selectPhotos(title,key);
    if(anchor)mount(anchor,keys,"bas-field-art");
    else if(head&&!head.hidden)mount(head,keys,"bas-field-art");
   }
  }
 }else if(app){
  const hero=app.querySelector(".hero")||app.firstElementChild;
  mount(hero,["class","bend"],"bas-field-art",false);
  const road=app.querySelector("#roadmap h2");
  mount(road,["measure"],"bas-field-roadmap");
 }else if(document.getElementById("guide-library")){
  const hero=document.querySelector("main .hero,.guide-hero");
  mount(hero,["bend","rack","controls"],"bas-field-art",false);
  // Each photo group matches its own technical chapter, rather than a random gallery.
  const sections={trouble:["hvac","controls"],wiring:["controls","wire"],plans:["wire"],tools:["bend","measure"],network:["rack"],estimate:["measure"],"fiber-pro":["splice","rack"],"equipment-pro":["controls","hvac"],"exam-pro":["class"]};
  for(const [id,keys] of Object.entries(sections)){
   const section=document.getElementById(id);
   if(!section)continue;
   const title=section.querySelector(".section-head")||section.querySelector("h2");
   mount(title,keys,"bas-field-chapter-"+id);
  }
 }
 document.querySelectorAll(".bas-field-art[id]").forEach(el=>{if(!managed.has(el.id))el.remove()});
}
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;try{refresh()}catch(e){console.error("Field photography",e)}})}
const root=document.body;new MutationObserver(records=>{if(records.some(m=>!m.target.closest?.(".bas-field-art")))schedule()}).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","lang"]});
document.addEventListener("change",schedule);window.addEventListener("hashchange",schedule);schedule();
})();
