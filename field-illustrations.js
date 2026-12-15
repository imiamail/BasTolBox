/* Original contextual editorial illustrations. No company marks or external images. */
(() => {
"use strict";
const id="bas-field-art", NS="http://www.w3.org/2000/svg";
const css=document.createElement("style");
css.textContent=`
.bas-field-art{display:block;margin:10px 0 14px;border:1px solid #d5dfe5;border-radius:13px;overflow:hidden;background:#e9eff2;box-shadow:0 2px 5px #24364a0a;pointer-events:none}
.bas-field-art svg{display:block;width:100%;height:clamp(100px,20vw,176px)}
.bas-field-art.bas-compact svg{height:clamp(76px,15vw,120px)}
@media(max-width:620px){.bas-field-art{margin:8px 0 10px;border-radius:10px}.bas-field-art svg{height:auto;aspect-ratio:3.3}.bas-field-art.bas-compact svg{aspect-ratio:4.2;height:auto}}
`;
document.head.append(css);
const line=(d,c="#344c60",w=2,fill="none")=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,w,h,f="#fff",r=4,s="none")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
const circle=(x,y,r,f,s="none")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
const g=(x,y,scale,body)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
const ink="#293f51",steel="#9aadb9",dark="#30495d",gold="#efb747";
const people=[
 {skin:"#c88f6e",shade:"#a7674c",hair:"#382b29",helmet:"#f4f6f5",vest:"#d8e666",shirt:"#263f55",long:true},
 {skin:"#78503d",shade:"#563b31",hair:"#24272c",helmet:"#f4c75c",vest:"#f3a342",shirt:"#344f64",beard:true},
 {skin:"#e3b092",shade:"#b88168",hair:"#825b3e",helmet:"#ebf0f4",vest:"#eeb64e",shirt:"#526c7c",long:true},
 {skin:"#c69b78",shade:"#97694f",hair:"#26303a",helmet:"#f4f5f3",vest:"#d7e563",shirt:"#43576c"},
 {skin:"#94634f",shade:"#704736",hair:"#272127",helmet:"#f5c44e",vest:"#e8a343",shirt:"#3e5669",long:true},
 {skin:"#e3bba0",shade:"#b88c72",hair:"#4d4038",helmet:"#f1f5f7",vest:"#c8df69",shirt:"#2c4b64",beard:true},
 {skin:"#b57e5b",shade:"#8b5b42",hair:"#352a2c",helmet:"#e9eff3",vest:"#e8b34a",shirt:"#43596a"},
 {skin:"#e3b29a",shade:"#bd8b73",hair:"#5e3432",helmet:"#f5f6f4",vest:"#cfe475",shirt:"#334e62",long:true}
];
function person(p,pose="tablet"){
 const hair=p.long?line("M-22 32Q-40 47-34 73L-14 68Q-24 48-8 36","none",0,p.hair)+line("M19 31Q34 40 34 63L20 66L10 40","none",0,p.hair):"";
 const arm=pose==="point"?line("M26 76Q47 83 59 63L83 37",p.shirt,20)+line("M81 39L93 27",p.skin,12)+line("M91 27L100 17",p.skin,4):line("M25 77L48 104L20 121",p.shirt,20)+line("M23 119L12 119",p.skin,13);
 const other=line("M-25 75L-43 106L-13 123",p.shirt,20)+line("M-15 122L-5 120",p.skin,13);
 let obj=pose==="tablet"?g(-20,97,1,rect(0,0,46,34,"#263c50",4)+rect(4,4,38,25,"#a8cfda",2)+line("M9 20l8-7 8 4 8-9","#416a83",1.8)+circle(35,29,1.3,"#fff")):pose==="meter"?g(-12,90,1,rect(0,0,31,46,"#dc9b3b",5)+rect(5,5,21,14,"#bcd3d3",2)+circle(15,31,8,"#344b5e")+line("M15 31l4-5","#fff",2)+line("M7 45q-22 21-17 34M24 45q25 13 22 34","#a04443",2)):pose==="clipboard"?g(-23,94,1,rect(0,0,48,45,"#718a9c",3)+rect(4,4,40,37,"#f7f8f6",2)+rect(15,0,18,7,"#3b5365",2)+line("M10 14h26M10 22h26M10 30h17","#9babb4",1.5)):pose==="cable"?line("M-9 121q31-30 49 0t47 2","#247c84",5)+line("M-7 125q31-30 49 0t47 2","#e5a64e",2.3):pose==="bender"?line("M8 125L68 58","#526c7e",8)+line("M8 125L68 58","#bdcbd2",3)+line("M55 61l14-15 12 9-15 19z",ink,2,"#8a9eaa"):pose==="camera"?g(-14,102,1,rect(0,0,44,25,"#e1e8eb",4,steel)+circle(34,12,9,ink)+circle(34,12,4,"#73a6b4")+rect(5,24,10,9,steel,2)):"";
 return '<g>'+hair+line("M-42 145L-35 84Q-31 65-14 60H14Q34 65 37 84L45 145Z",ink,1.5,p.shirt)+line("M-20 61L-31 91-29 145H29L31 91 20 61L8 76H-8Z","none",0,p.vest)+line("M-20 75l-3 66M20 75l3 66M-29 119h58","#eef3ee",5)+line("M0 78v67",ink,1.6)+rect(-7,47,14,21,p.skin,4)+line("M-23 25Q-24 52 0 57Q22 52 23 25Q22 3 0 3Q-22 3-23 25Z",p.shade,1.2,p.skin)+circle(-23,34,4,p.skin)+circle(23,34,4,p.skin)+line("M-22 25Q-11 18-2 22Q13 20 23 27L23 14Q12 3-3 3Q-22 6-22 25Z","none",0,p.hair)+line("M-13 31q4-3 8 0M5 31q4-3 8 0",p.hair,1.5)+circle(-9,35,1.5,ink)+circle(9,35,1.5,ink)+line("M0 35l-2 7 4 1",p.shade,1.2)+line("M-7 47q7 4 14 0",p.shade,1.5)+(p.beard?line("M-17 43Q0 65 17 43Q10 56 0 57Q-12 56-17 43Z","none",0,p.hair):"")+line("M-19 30h14l4 5 5-5h15l-2 10H6l-5-4-5 4h-13z","#b9d2dd",1.4,"#d7eef044")+line("M-27 24Q-28-4-4-9H6Q27-4 27 24Z",steel,1.3,p.helmet)+line("M-5-8v24M5-8v24","#a4b3bc",1.4)+rect(-31,20,62,7,p.helmet,3,steel)+arm+other+obj+'</g>';
}
function equipment(k){
 switch(k){
 case "auto":return g(278,24,1,rect(0,0,130,124,"#d9e3e9",7,steel)+rect(7,8,116,108,"#f2f5f6",3)+rect(15,16,100,25,"#334f63",3)+rect(22,22,52,13,"#95cbd1",2)+[0,1,2].map(i=>circle(88+i*10,29,3,i===2?"#dba547":"#85c6a4")).join("")+[0,1,2].map(i=>rect(15+i*34,48,30,40,"#8599a7",2)+rect(20+i*34,54,20,7,"#dce5eb",1)+line("M"+(25+i*34)+" 64v17m6-17v17","#eef4f6",2)).join("")+line("M25 88v14h80M59 88v9M94 88v9","#c58c54",2)+rect(12,105,105,6,"#aab9c3",1));
 case "electric":case "emt":return g(278,24,1,line("M0 5h100q20 0 20 20v75M0 22h78q20 0 20 20v58M0 39h57q20 0 20 20v41","#8197a5",10)+line("M0 3h100q20 0 20 20v75M0 20h78q20 0 20 20v58M0 37h57q20 0 20 20v41","#dce7ec",3)+rect(64,94,70,36,"#a9bbc5",4,steel)+rect(72,101,54,22,"#dce5e9",3)+circle(80,112,3,ink)+circle(118,112,3,ink));
 case "network":return g(275,12,1,rect(0,0,123,142,"#314c60",5)+[0,1,2,3].map(i=>rect(8,10+31*i,107,25,"#6e8796",3)+Array.from({length:8},(_,j)=>rect(14+j*12,17+i*31,8,8,"#dce9ee",1)+circle(18+j*12,29+i*31,1.6,"#a9db9e")).join("")).join("")+[0,1,2,3].map(i=>line("M"+(18+i*23)+" 22q-10 63 60 75l-10 26",["#70afbb","#e5b75d","#7291d0","#97c08a"][i],3)).join(""));
 case "fiber":return g(270,45,1,rect(0,30,136,61,"#5a7488",6,ink)+rect(13,37,54,34,"#263c50",3)+rect(18,42,44,24,"#a8d4da",2)+line("M23 58l12-9 12 5 10-8","#4c8196",2)+rect(75,37,48,34,"#b6c7d2",3)+rect(85,44,26,19,"#506c7d",3)+line("M96 53H145q23 0 23-28","#edba57",3)+line("M96 57H-25q-20 0-20 27","#57a4ad",3)+rect(35,78,54,7,"#d5e0e6",2));
 case "security":return g(276,18,1,rect(22,28,104,113,"#b7c9d2",5)+rect(30,36,87,105,"#e9eff1",3)+rect(39,46,69,95,"#d7e3e8",2)+circle(100,91,4,dark)+rect(3,78,19,33,dark,3)+circle(12,86,3,"#a3dbb8")+line("M9 95h6m-6 4h6","#dce9eb",1.4)+g(78,0,.9,rect(0,0,61,25,"#f4f7f7",5,steel)+circle(49,12,10,ink)+circle(49,12,4,"#7da7ba")+line("M14 25v9l-15 8",steel,4)));
 case "safe":return g(272,32,1,line("M64 1l49 85H15Z","#d49d39",3,"#f6d786")+line("M64 28v29",ink,7)+circle(64,70,4,ink)+rect(3,95,128,34,"#e9f0f1",4,steel)+rect(12,101,23,22,"#d1e6d0",2)+line("M23 105v14M16 112h14","#367b69",3)+line("M45 105h72m-72 8h60m-60 8h46",steel,2));
 case "calc":return g(280,20,1,rect(4,0,86,132,"#3c5569",8)+rect(13,10,68,31,"#b6d8d3",4)+line("M22 32l17-14m7 12h23","#577e85",2)+Array.from({length:15},(_,i)=>rect(14+i%3*23,49+Math.floor(i/3)*15,18,11,i===14?"#e7b75c":"#e1e9ec",2)).join("")+rect(103,30,36,87,"#efd184",4)+line("M107 38h14m-14 12h8m-8 12h14m-14 12h8m-8 12h14m-14 12h8","#776d48",1.7));
 case "guides":case "apprentice":return g(275,22,1,line("M0 21Q34 7 65 24Q96 7 130 21V112Q94 96 65 111Q34 96 0 112Z",steel,2,"#f8f9f5")+line("M65 24v87",steel,2)+[0,1,2,3].map(i=>line("M12 "+(36+i*15)+"q22-8 40 2m25 0q20-8 40-2","#91a6b3",2)).join("")+line("M83 42l9 7 14-17","#52968b",3)+line("M5 117q30-10 60 4 30-14 60-4","#526c7d",3));
 default:return g(280,27,1,rect(0,15,130,101,"#a6bbc6",6)+rect(9,25,112,80,"#edf3f3",3)+rect(22,36,40,24,"#6b96a3",3)+line("M30 53l8-8 8 3 8-6","#fff",2)+line("M75 38h33m-33 9h33m-33 9h25M22 72h87M22 83h67M22 94h83","#97adb9",2));
 }
}
const scenes={auto:[0,3,"tablet","point"],electric:[1,2,"meter","clipboard"],emt:[3,5,"bender","point"],network:[4,6,"cable","tablet"],fiber:[2,1,"cable","point"],security:[6,7,"camera","tablet"],safe:[7,1,"clipboard","point"],calc:[5,0,"meter","tablet"],guides:[0,6,"clipboard","tablet"],work:[1,4,"clipboard","tablet"],apprentice:[7,3,"clipboard","point"]};
function artwork(k,variant=0){
 const s=scenes[k]||scenes.work;
 let a=people[s[0]],b=people[s[1]];
 if(variant%2===1){a=people[s[1]];b=people[s[0]]}
 return '<svg viewBox="0 0 600 180" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet" xmlns="'+NS+'"><defs><linearGradient id="bfa-bg" x2="1" y2="1"><stop stop-color="#eaf1f3"/><stop offset="1" stop-color="#c8d8df"/></linearGradient><pattern id="bfa-grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#fff" opacity=".45"/></pattern></defs>'+rect(0,0,600,180,"url(#bfa-bg)",0)+rect(0,0,600,180,"url(#bfa-grid)",0)+line("M0 154H600M0 160H600","#a6bbc7",1)+line("M12 0v48h38m512-48v57h38","#a5b9c5",6)+line("M12 0v48h38m512-48v57h38","#e4ecef",2)+circle(190,84,73,"#f4f8f8aa")+circle(457,86,76,"#f4f8f877")+equipment(k)+g(130,39,.99,person(a,s[2]))+g(463,39,.99,person(b,s[3]))+rect(0,174,600,6,"#8ea6b4",0)+'</svg>';
}
function refresh(){
 const app=document.getElementById("app"),nav=document.getElementById("nav"),home=document.getElementById("home-pane");
 let host,key,compact=false,variant=0;
 if(app&&!nav){key="apprentice";host=app.querySelector(".hero");}
 else if(home&&nav){
  const active=nav.querySelector("[data-v11-nav].on");
  const k=active?.dataset.v11Nav;
  if(!k||k==="contact"||!scenes[k]){document.getElementById(id)?.remove();return}
  key=k;
  const sub=document.querySelector("#v11-subnav [data-v11-sub].on");
  variant=(sub?.dataset.v11Sub||"").split("").reduce((n,c)=>n+c.charCodeAt(0),0)%2;
  const onHome=document.body.classList.contains("home-active");
  if(onHome){
   if(home.querySelector(".v11-article")){host=home.querySelector(".v11-article > p")||home.querySelector(".v11-article > h2");compact=true;}
   else host=home.querySelector(".v11-hero")||home.querySelector(".fg-integrated")?.firstElementChild||home.querySelector(".v11-page")?.firstElementChild;
  }else{host=document.getElementById("head");compact=true}
 }
 const old=document.getElementById(id);
 if(!host||!key){old?.remove();return}
 const signature=key+"-"+variant+"-"+compact;
 if(old?.dataset.scene===signature&&old.previousElementSibling===host)return;
 old?.remove();
 const el=document.createElement("div");el.id=id;el.className="bas-field-art"+(compact?" bas-compact":"");el.dataset.scene=signature;el.setAttribute("aria-hidden","true");el.innerHTML=artwork(key,variant);host.after(el);
}
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;refresh()})}
for(const node of [document.getElementById("nav"),document.getElementById("home-pane"),document.getElementById("v11-subnav"),document.getElementById("app")].filter(Boolean))new MutationObserver(schedule).observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});
schedule();
})();