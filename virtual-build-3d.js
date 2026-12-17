/* Original educational 3D worksite; Babylon.js Apache-2.0, https://github.com/BabylonJS/Babylon.js */
(() => {
"use strict";
const host=document.getElementById("build3d"), picker=document.getElementById("language");
if(!host||!picker)return;
const langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const rows={
title:"Virtual Build Lab · 3D|Виртуальная стройплощадка (Virtual Build Lab) · 3D|Віртуальний будмайданчик (Virtual Build Lab) · 3D|Chantier virtuel · 3D|Obra virtual · 3D|موقع بناء افتراضي ثلاثي الأبعاد|वर्चुअल निर्माण स्थल 3D|ਵਰਚੁਅਲ ਨਿਰਮਾਣ ਸਾਈਟ 3D|ورچوئل تعمیراتی سائٹ 3D|Virtual Build Lab · 3D|虚拟施工实验室 · 3D|虛擬施工實驗室 · 3D",
intro:"Explore the room, select a tool and tap highlighted mounting points. Practice only, not a construction drawing.|Осмотрите помещение, выберите инструмент и нажимайте на выделенные точки. Только тренировка, не монтажный чертёж.|Огляньте приміщення, виберіть інструмент і натискайте виділені точки. Лише тренування, не монтажне креслення.|Explorez la pièce, choisissez un outil et touchez les points repérés. Exercice uniquement.|Explora la sala, elige una herramienta y toca los puntos marcados. Solo práctica.|استكشف الغرفة واختر أداة والمس نقاط التثبيت المحددة. للتدريب فقط.|कमरा देखें, औज़ार चुनें और चिह्नित बिंदु छुएँ। केवल अभ्यास।|ਕਮਰਾ ਵੇਖੋ, ਔਜ਼ਾਰ ਚੁਣੋ ਅਤੇ ਨਿਸ਼ਾਨ ਵਾਲੇ ਬਿੰਦੂ ਛੂਹੋ। ਸਿਰਫ਼ ਅਭਿਆਸ।|کمرہ دیکھیں، اوزار چنیں اور نشان زد نقاط چھوئیں۔ صرف مشق۔|Tingnan ang silid, pumili ng tool at i-tap ang mga punto. Pagsasanay lamang.|探索房间，选择工具并点击标记点。仅供练习。|探索房間，選擇工具並點擊標記點。僅供練習。",
start:"Launch 3D|Запустить 3D|Запустити 3D|Lancer la 3D|Iniciar 3D|تشغيل 3D|3D शुरू करें|3D ਚਲਾਓ|3D شروع کریں|Buksan ang 3D|启动 3D|啟動 3D",
close:"Close 3D|Закрыть 3D|Закрити 3D|Fermer la 3D|Cerrar 3D|إغلاق 3D|3D बंद करें|3D ਬੰਦ ਕਰੋ|3D بند کریں|Isara ang 3D|关闭 3D|關閉 3D",
res:"Residential|Жилой объект|Житловий об'єкт|Résidentiel|Residencial|سكني|आवासीय|ਰਿਹਾਇਸ਼ੀ|رہائشی|Residential|住宅|住宅",
com:"Commercial|Коммерческий объект|Комерційний об'єкт|Commercial|Comercial|تجاري|व्यावसायिक|ਵਪਾਰਕ|تجارتی|Commercial|商业|商業",
route:"Cable route|Трасса кабеля (Cable route)|Траса кабелю (Cable route)|Parcours câble|Ruta de cable|مسار الكابل|केबल मार्ग|ਕੇਬਲ ਰੂਟ|کیبل راستہ|Cable route|线缆路径|線纜路徑",
device:"Mount device|Монтаж устройства (Mount device)|Монтаж пристрою (Mount device)|Poser appareil|Montar dispositivo|تركيب جهاز|डिवाइस लगाएँ|ਡਿਵਾਈਸ ਲਗਾਓ|آلہ لگائیں|Mount device|安装设备|安裝設備",
view:"Reset camera|Сбросить камеру|Скинути камеру|Recentrer caméra|Restablecer cámara|إعادة الكاميرا|कैमरा रीसेट|ਕੈਮਰਾ ਰੀਸੈੱਟ|کیمرہ ری سیٹ|I-reset ang camera|重置视角|重設視角",
undo:"Undo|Отменить|Скасувати|Annuler|Deshacer|تراجع|पूर्ववत|ਵਾਪਸ|واپس|Undo|撤销|復原",
reset:"Clear work|Очистить монтаж|Очистити монтаж|Effacer travail|Borrar trabajo|مسح العمل|कार्य साफ़ करें|ਕੰਮ ਮਿਟਾਓ|کام صاف کریں|Linisin ang gawa|清空作业|清空作業",
loading:"Loading 3D…|Загрузка 3D…|Завантаження 3D…|Chargement 3D…|Cargando 3D…|تحميل 3D…|3D लोड हो रहा है…|3D ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…|3D لوڈ ہو رہا ہے…|Naglo-load ng 3D…|加载 3D…|載入 3D…",
unavailable:"3D unavailable. Use the worksite explorer above or reconnect and retry.|3D недоступно. Используйте схему выше или подключитесь к интернету и повторите.|3D недоступне. Використайте схему вище або підключіться до інтернету.|3D indisponible. Utilisez le schéma ci-dessus ou réessayez en ligne.|3D no disponible. Usa el esquema anterior o vuelve a conectar.|3D غير متاح. استخدم المخطط أعلاه أو أعد الاتصال.|3D उपलब्ध नहीं है। ऊपर का चित्र देखें या फिर कनेक्ट करें।|3D ਉਪਲਬਧ ਨਹੀਂ। ਉੱਪਰਲੀ ਸਕੀਮ ਵਰਤੋ ਜਾਂ ਮੁੜ ਜੁੜੋ।|3D دستیاب نہیں۔ اوپر کا خاکہ استعمال کریں یا دوبارہ جڑیں۔|Hindi available ang 3D. Gamitin ang diagram sa itaas.|3D 不可用。请使用上方示意图或重新连接。|3D 不可用。請使用上方示意圖或重新連線。",
hint:"Drag to orbit; pinch or scroll to zoom. Select two neighboring points to add a cable segment.|Вращайте одним пальцем, масштабируйте двумя. Выберите две соседние точки для участка кабеля.|Обертайте одним пальцем, масштабуйте двома. Виберіть дві сусідні точки для ділянки кабелю.|Glissez pour tourner, pincez pour zoomer. Sélectionnez deux points voisins.|Arrastra para girar, pellizca para ampliar. Elige dos puntos vecinos.|اسحب للتدوير وقرب بإصبعين. اختر نقطتين متجاورتين.|घुमाने के लिए खींचें, ज़ूम करें। दो पास के बिंदु चुनें।|ਘੁਮਾਉਣ ਲਈ ਖਿੱਚੋ, ਜ਼ੂਮ ਕਰੋ। ਦੋ ਨੇੜਲੇ ਬਿੰਦੂ ਚੁਣੋ।|گھمانے کے لیے کھینچیں، زوم کریں۔ دو قریبی نقاط چنیں۔|I-drag para umikot, pinch para zoom. Pumili ng dalawang magkatabing punto.|拖动旋转，双指缩放。选择两个相邻点。|拖動旋轉，雙指縮放。選擇兩個相鄰點。",
adjacent:"Choose a neighboring point.|Выберите соседнюю точку.|Виберіть сусідню точку.|Choisissez un point voisin.|Elige un punto vecino.|اختر نقطة مجاورة.|पास का बिंदु चुनें।|ਨੇੜਲਾ ਬਿੰਦੂ ਚੁਣੋ।|قریبی نقطہ چنیں۔|Pumili ng katabing punto.|请选择相邻点。|請選擇相鄰點。",
mount:"Choose a wall mounting point.|Выберите точку на стене.|Виберіть точку на стіні.|Choisissez un point mural.|Elige un punto de pared.|اختر نقطة على الجدار.|दीवार का बिंदु चुनें।|ਕੰਧ ਦਾ ਬਿੰਦੂ ਚੁਣੋ।|دیوار کا نقطہ چنیں۔|Pumili ng punto sa pader.|请选择墙面安装点。|請選擇牆面安裝點。",
progress:"Practice items|Элементы монтажа|Елементи монтажу|Éléments posés|Elementos instalados|عناصر التدريب|अभ्यास वस्तुएँ|ਅਭਿਆਸ ਆਈਟਮਾਂ|مشق کے اجزا|Mga practice item|练习项目|練習項目"};
const L=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.split("|")]));
const t=k=>L[k][Math.max(0,langs.indexOf(picker.value))]||L[k][0];
const url="https://cdnjs.cloudflare.com/ajax/libs/babylonjs/8.0.0/babylon.min.js";
let engine,scene,camera,anchors=[],items=[],pending=null,site="res",mode="route",active=false,generation=0,loadPromise,selectAnchor;
const el=(tag,parent,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;parent.append(n);return n};
const heading=el("h2",host),intro=el("p",host),bar=el("div",host,"is-tabs"),panel=el("div",host),toolbar=el("div",panel,"is-tabs"),canvas=el("canvas",panel,"build3d-canvas"),status=el("p",host),hint=el("p",panel,"is-note"),credit=el("a",host);
credit.href="https://github.com/BabylonJS/Babylon.js";credit.textContent="Babylon.js · Apache-2.0";credit.target="_blank";credit.rel="noopener noreferrer";
canvas.tabIndex=0;canvas.setAttribute("aria-label","Virtual Build Lab 3D");status.setAttribute("role","status");panel.hidden=true;
const buttons={};function button(parent,key,fn){const b=el("button",parent);b.type="button";b.dataset.buildAction=key;b.onclick=fn;buttons[key]=b;return b}
const toggle=button(bar,"start",()=>active?stop():start());
for(const k of ["res","com"])button(toolbar,k,()=>{if(site!==k){site=k;build();sync()}});
for(const k of ["route","device"])button(toolbar,k,()=>{mode=k;clearPending();sync()});
button(toolbar,"view",resetCamera);button(toolbar,"undo",()=>{clearPending();items.pop()?.mesh.dispose();sync()});
button(toolbar,"reset",()=>{clearPending();for(const i of items)i.mesh.dispose();items=[];sync()});
const pointBar=el("div",panel,"is-tabs");const pointButtons=Array.from({length:6},(_,i)=>{const b=el("button",pointBar);b.type="button";b.textContent=String(i+1);b.dataset.point=String(i);b.onclick=()=>selectAnchor?.(i);return b});
function sync(message){heading.textContent=t("title");intro.textContent=t("intro");hint.textContent=t("hint");for(const [k,b] of Object.entries(buttons))b.textContent=t(k==="start"&&active?"close":k);for(const k of ["res","com"])buttons[k].setAttribute("aria-pressed",String(k===site));for(const k of ["route","device"])buttons[k].setAttribute("aria-pressed",String(k===mode));for(const [i,b] of pointButtons.entries()){b.setAttribute("aria-label",String(i+1));b.setAttribute("aria-pressed",String(pending?.metadata?.anchor===i));b.disabled=mode==="device"&&![0,5].includes(i)}buttons.undo.disabled=!items.length;buttons.reset.disabled=!items.length;status.textContent=message?t(message):active?t("progress")+": "+items.length:"";}
function load(){if(window.BABYLON)return Promise.resolve();if(loadPromise)return loadPromise;loadPromise=new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=url;s.crossOrigin="anonymous";const fail=()=>{clearTimeout(timer);s.remove();reject(new Error("3D dependency unavailable"))};const timer=setTimeout(fail,18000);s.onload=()=>{clearTimeout(timer);window.BABYLON?resolve():fail()};s.onerror=fail;document.head.append(s)}).catch(e=>{loadPromise=null;throw e});return loadPromise}
async function start(){active=true;const token=++generation;toggle.disabled=true;sync("loading");try{await load();if(token!==generation)return;if(!BABYLON.Engine.isSupported())throw new Error("WebGL");panel.hidden=false;engine=new BABYLON.Engine(canvas,true,{preserveDrawingBuffer:false,stencil:true,doNotHandleContextLost:false},false);engine.setHardwareScalingLevel(Math.max(1,(devicePixelRatio||1)/1.5));build();engine.runRenderLoop(()=>{if(!document.hidden&&scene)scene.render()});engine.resize();sync()}catch{if(token===generation){stop();sync("unavailable")}}finally{toggle.disabled=false}}
function stop(){generation++;active=false;scene?.dispose();engine?.dispose();scene=engine=camera=null;selectAnchor=null;anchors=[];items=[];pending=null;panel.hidden=true;toggle.disabled=false;sync()}
function resetCamera(){if(!camera)return;camera.alpha=-Math.PI*.28;camera.beta=Math.PI*.34;camera.radius=13;camera.setTarget(new BABYLON.Vector3(0,1.1,0))}
function clearPending(){if(pending)pending.material=anchorMat;pending=null}
let anchorMat,selectedMat;
function build(){if(!engine)return;scene?.dispose();const B=BABYLON;scene=new B.Scene(engine);scene.clearColor=new B.Color4(.055,.10,.14,1);scene.ambientColor=new B.Color3(.35,.35,.35);
camera=new B.ArcRotateCamera("orbit",0,0,13,new B.Vector3(0,1,0),scene);camera.attachControl(canvas,true);camera.lowerRadiusLimit=4;camera.upperRadiusLimit=22;camera.lowerBetaLimit=.15;camera.upperBetaLimit=Math.PI*.48;camera.panningSensibility=0;camera.wheelDeltaPercentage=.04;camera.pinchDeltaPercentage=.01;resetCamera();
const hemi=new B.HemisphericLight("sky",new B.Vector3(0,1,0),scene);hemi.intensity=.85;const light=new B.DirectionalLight("sun",new B.Vector3(-.5,-1,.6),scene);light.intensity=1.4;light.position=new B.Vector3(5,8,-5);
const shadow=new B.ShadowGenerator(512,light);shadow.useBlurExponentialShadowMap=true;shadow.blurKernel=12;
const mat=(name,hex,metal=false)=>{const m=new B.StandardMaterial(name,scene);m.diffuseColor=B.Color3.FromHexString(hex);m.specularColor=new B.Color3(metal ? .5 : .08,metal ? .5 : .08,metal ? .5 : .08);return m};
const concrete=mat("concrete","#9da8ad"),wood=mat("wood","#bc8d5c"),steel=mat("steel","#6e8a9c",true),wall=mat("wall","#c2cdd0"),duct=mat("duct","#aab9bf",true),device=mat("device","#edf4f5"),cable=mat("cable",site==="com"?"#39d5df":"#f8ce73",true);anchorMat=mat("anchor","#38d9b0");anchorMat.emissiveColor=new B.Color3(.08,.55,.38);selectedMat=mat("selected","#ffd06a");selectedMat.emissiveColor=new B.Color3(.8,.38,.04);
function box(name,w,h,d,x,y,z,m,cast=true){const o=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);o.position.set(x,y,z);o.material=m;o.isPickable=false;o.receiveShadows=true;if(cast)shadow.addShadowCaster(o);return o}
box("floor",8,.2,6,0,-.12,0,concrete,false);
for(let x=-3.5;x<4;x+=.5){box("floorJoint",.012,.004,6,x,.001,0,steel,false)}
for(let z=-2.5;z<3;z+=.5)box("floorJoint",8,.004,.012,0,.001,z,steel,false);
box("back wall",8,3.2,.12,0,1.6,3,wall,false);box("side wall",.12,3.2,6,-4,1.6,0,wall,false);
if(site==="res"){for(let x=-3.8;x<4;x+=.65)box("stud",.085,3.12,.17,x,1.56,2.86,wood);for(let z=-2.8;z<3;z+=.65)box("stud",.17,3.12,.085,-3.85,1.56,z,wood);for(const y of [.08,3.14]){box("plate",8,.12,.2,0,y,2.85,wood);box("plate",.2,.12,6,-3.85,y,0,wood)}}
else{for(const x of [-3.8,0,3.8])box("column",.22,3.2,.25,x,1.6,2.75,steel);for(const x of [-3.65,0,3.65])box("ceiling beam",.18,.25,5.7,x,3.05,0,steel);box("duct",6.2,.5,.68,.1,2.77,1.2,duct);box("duct drop",.6,.9,.68,2.8,2.22,1.2,duct);for(let x=-2.7;x<3;x+=1.1)box("duct seam",.05,.53,.71,x,2.77,1.2,steel);box("control panel",.74,1,.22,-2.9,1.45,2.72,device);box("panel face",.6,.78,.025,-2.9,1.45,2.58,steel)}
items=[];pending=null;anchors=[];const pos=[[-2.2,1.2,2.64],[-2.2,2.45,2.64],[-.8,2.45,2.64],[.6,2.45,2.64],[2,2.45,2.64],[2,1.2,2.64]];
for(let i=0;i<pos.length;i++){const a=B.MeshBuilder.CreateSphere("point-"+i,{diameter:.22,segments:12},scene);a.position.set(...pos[i]);a.material=anchorMat;a.metadata={anchor:i};anchors.push(a)}
scene.onPointerObservable.add(info=>{const mesh=info.pickInfo?.pickedMesh;if(mesh?.metadata?.anchor===undefined)return;choose(mesh.metadata.anchor)},B.PointerEventTypes.POINTERTAP);
function place(name,mesh,ids){mesh.isPickable=false;shadow.addShadowCaster(mesh);items.push({name,mesh,ids});sync()}
function choose(i){const a=anchors[i];if(mode==="device"){clearPending();if(![0,5].includes(i)){sync("mount");return}if(items.some(o=>o.name==="device"&&o.ids[0]===i))return;const m=box("mounted device",.32,.42,.15,a.position.x,a.position.y,a.position.z-.16,device);place("device",m,[i]);return}
if(!pending){pending=a;a.material=selectedMat;sync();return}const j=pending.metadata.anchor;if(j===i){clearPending();sync();return}if(Math.abs(i-j)!==1){sync("adjacent");return}
if(!items.some(o=>o.name==="route"&&o.ids.includes(i)&&o.ids.includes(j))){const m=B.MeshBuilder.CreateTube("installed cable",{path:[pending.position.clone(),a.position.clone()],radius:site==="com" ? .043 : .025,tessellation:12},scene);m.material=cable;place("route",m,[i,j])}clearPending();sync()}
selectAnchor=choose;host.dataset.scene=site;}
window.addEventListener("resize",()=>engine?.resize());window.addEventListener("pagehide",stop);picker.addEventListener("change",()=>sync());sync();
})();