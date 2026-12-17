(function(root){
"use strict";
const langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const rows={
title:"Building systems · work orders|Системы здания · рабочие задания|Системи будівлі · робочі завдання|Systèmes du bâtiment · interventions|Sistemas del edificio · órdenes|أنظمة المبنى · أوامر العمل|भवन प्रणालियाँ · कार्य आदेश|ਇਮਾਰਤ ਪ੍ਰਣਾਲੀਆਂ · ਕੰਮ ਆਦੇਸ਼|عمارت کے نظام · کام کے احکامات|Mga sistema ng gusali · mga gawain|楼宇系统 · 工单|樓宇系統 · 工單",
intro:"Inspect the model, identify the fault, correct it and verify both operating conditions.|Исследуйте модель, найдите неисправность, устраните её и проверьте два режима работы.|Дослідіть модель, знайдіть несправність, усуньте її та перевірте два режими.|Inspectez, diagnostiquez, corrigez et vérifiez les deux régimes.|Inspeccione, diagnostique, corrija y verifique ambos estados.|افحص وشخّص وأصلح وتحقق من حالتي التشغيل.|मॉडल जाँचें, दोष पहचानें, सुधारें और दोनों अवस्थाएँ सत्यापित करें।|ਮਾਡਲ ਜਾਂਚੋ, ਨੁਕਸ ਲੱਭੋ, ਠੀਕ ਕਰੋ ਅਤੇ ਦੋਵੇਂ ਹਾਲਤਾਂ ਜਾਂਚੋ।|ماڈل دیکھیں، خرابی تلاش کریں، درست کریں اور دونوں حالتیں جانچیں۔|Suriin, tukuyin, itama at beripikahin ang dalawang kondisyon.|检查模型、诊断、修复并验证两种工况。|檢查模型、診斷、修復並驗證兩種工況。",
note:"Conceptual training only; not equipment wiring instructions. Electrical distribution is reserved for later simulation.|Учебная модель, не схема реального подключения. Силовое распределение зарезервировано для будущего симулятора.|Навчальна модель, не схема реального підключення. Силовий розподіл зарезервовано для майбутнього симулятора.|Modèle pédagogique, pas un schéma de câblage. Distribution électrique prévue ultérieurement.|Modelo didáctico, no esquema de cableado. Distribución eléctrica prevista para el futuro.|نموذج تدريبي لا مخطط توصيل. توزيع الكهرباء مخصص لمحاكاة لاحقة.|केवल प्रशिक्षण मॉडल, वास्तविक वायरिंग नहीं। विद्युत वितरण भविष्य के लिए आरक्षित है।|ਸਿਰਫ਼ ਸਿਖਲਾਈ ਮਾਡਲ, ਅਸਲੀ ਵਾਇਰਿੰਗ ਨਹੀਂ। ਬਿਜਲੀ ਵੰਡ ਅਗਲੇ ਪੜਾਅ ਲਈ ਹੈ।|صرف تربیتی ماڈل، حقیقی وائرنگ نہیں۔ بجلی کی تقسیم آئندہ کے لیے ہے۔|Modelo lamang, hindi gabay sa wiring. Para sa susunod na yugto ang electrical distribution.|仅为教学模型，非接线指南。配电仿真留待后续。|僅為教學模型，非接線指南。配電模擬留待後續。",
ticket:"Work order|Рабочее задание|Робоче завдання|Ordre de travail|Orden de trabajo|أمر العمل|कार्य आदेश|ਕੰਮ ਦਾ ਆਦੇਸ਼|کام کا حکم|Gawain|工单|工單",
power:"Control power|Питание управления|Живлення керування|Alimentation commande|Alimentación de control|تغذية التحكم|नियंत्रण आपूर्ति|ਕੰਟਰੋਲ ਸਪਲਾਈ|کنٹرول سپلائی|Control power|控制电源|控制電源",
network:"Network link|Сетевая связь|Мережевий зв'язок|Liaison réseau|Enlace de red|اتصال الشبكة|नेटवर्क लिंक|ਨੈੱਟਵਰਕ ਲਿੰਕ|نیٹ ورک رابطہ|Koneksyon sa network|网络连接|網路連線",
permit:"Permissive|Разрешение работы|Дозвіл роботи|Autorisation|Permiso de marcha|إذن التشغيل|संचालन अनुमति|ਚਲਾਉਣ ਦੀ ਆਗਿਆ|اجازت تشغيل|Pahintulot|运行许可|運行許可",
sensor:"Sensor validity|Достоверность датчика|Достовірність датчика|Validité capteur|Validez del sensor|صلاحية المستشعر|सेंसर वैधता|ਸੈਂਸਰ ਵੈਧਤਾ|سینسر کی درستگی|Bisa ng sensor|传感器有效性|感測器有效性",
command:"Command|Команда|Команда|Commande|Comando|أمر التحكم|कमांड|ਕਮਾਂਡ|کمانڈ|Utos|命令|命令",
feedback:"Feedback|Обратная связь|Зворотний зв'язок|Retour|Realimentación|تغذية راجعة|फीडबैक|ਫੀਡਬੈਕ|فیڈبیک|Feedback|反馈|回饋",
trip:"Drive fault|Авария привода|Аварія приводу|Défaut variateur|Fallo del variador|عطل المشغل|ड्राइव दोष|ਡਰਾਈਵ ਨੁਕਸ|ڈرائیو خرابی|Drive fault|驱动故障|驅動故障",
read:"Inspect|Проверить|Перевірити|Inspecter|Inspeccionar|افحص|जाँचें|ਜਾਂਚੋ|جانچیں|Suriin|检查|檢查",
diagnose:"Identify the failed point|Определите неисправную точку|Визначте несправну точку|Identifier le point défaillant|Identificar el punto defectuoso|حدد نقطة العطل|दोषपूर्ण बिंदु पहचानें|ਖ਼ਰਾਬ ਪੁਆਇੰਟ ਪਛਾਣੋ|خراب پوائنٹ شناخت کریں|Tukuyin ang sirang point|确定故障点|確定故障點",
repair:"Apply simulated correction|Применить учебное исправление|Застосувати навчальне виправлення|Appliquer la correction simulée|Aplicar corrección simulada|طبّق الإصلاح المحاكى|सिमुलेटेड सुधार करें|ਸਿਮੂਲੇਟਿਡ ਸੁਧਾਰ ਕਰੋ|فرضی اصلاح کریں|Ilapat ang simulated na pagwawasto|执行模拟修复|執行模擬修復",
choose:"Select…|Выберите…|Виберіть…|Choisir…|Elegir…|اختر…|चुनें…|ਚੁਣੋ…|منتخب کریں…|Pumili…|请选择…|請選擇…",
check:"Check|Проверить ответ|Перевірити відповідь|Vérifier|Comprobar|تحقق|जाँचें|ਜਾਂਚੋ|جانچیں|Beripikahin|验证|驗證",
low:"Low demand|Низкий запрос|Низький запит|Faible demande|Demanda baja|طلب منخفض|कम मांग|ਘੱਟ ਮੰਗ|کم طلب|Mababang demand|低需求|低需求",
high:"High demand|Высокий запрос|Високий запит|Forte demande|Demanda alta|طلب مرتفع|अधिक मांग|ਵੱਧ ਮੰਗ|زیادہ طلب|Mataas na demand|高需求|高需求",
done:"Verified|Проверено|Перевірено|Vérifié|Verificado|تم التحقق|सत्यापित|ਜਾਂਚਿਆ|تصدیق شدہ|Beripikado|已验证|已驗證",
retry:"Not accepted. Review the observations.|Не принято. Проверьте наблюдения.|Не прийнято. Перевірте спостереження.|Non accepté. Revoyez les observations.|No aceptado. Revise las observaciones.|غير مقبول. راجع الملاحظات.|स्वीकृत नहीं। अवलोकन देखें।|ਮਨਜ਼ੂਰ ਨਹੀਂ। ਨਿਰੀਖਣ ਵੇਖੋ।|منظور نہیں۔ مشاہدات دیکھیں۔|Hindi tinanggap. Suriin ang obserbasyon.|未通过，请查看观测值。|未通過，請查看觀測值。",
reset:"Restart work order|Начать задание заново|Почати завдання знову|Recommencer|Reiniciar|أعد البدء|फिर शुरू करें|ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ|دوبارہ شروع کریں|Ulitin|重启工单|重啟工單",
ok:"OK|Норма|Норма|OK|OK|سليم|ठीक|ਠੀਕ|درست|OK|正常|正常",
bad:"Fault|Неисправность|Несправність|Défaut|Fallo|عطل|दोष|ਨੁਕਸ|خرابی|Sira|故障|故障",
distribution:"Electrical distribution|Силовое распределение|Силовий розподіл|Distribution électrique|Distribución eléctrica|توزيع الكهرباء|विद्युत वितरण|ਬਿਜਲੀ ਵੰਡ|بجلی کی تقسیم|Electrical distribution|配电|配電",
lighting:"Lighting and receptacles|Освещение и розетки|Освітлення та розетки|Éclairage et prises|Iluminación y tomas|الإضاءة والمقابس|प्रकाश और सॉकेट|ਰੋਸ਼ਨੀ ਅਤੇ ਸਾਕਟ|روشنی اور ساکٹ|Ilaw at mga saksakan|照明和插座|照明與插座",
future:"Future module|Будущий модуль|Майбутній модуль|Module futur|Módulo futuro|وحدة مستقبلية|भावी मॉड्यूल|ਭਵਿੱਖ ਮੋਡੀਊਲ|آئندہ ماڈیول|Susunod na module|未来模块|未來模組",
};
const L=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.split("|")]));
// Stable equipment IDs, locations and dependency IDs; no assumptions about real equipment ratings.
const nodes=[
{id:"electrical.distribution",discipline:"electrical",zone:"electrical-room",label:"distribution",planned:true,deps:[]},
{id:"electrical.branch",discipline:"electrical",zone:"occupied-floors",label:"lighting",planned:true,deps:["electrical.distribution"]},
{id:"bas.power",discipline:"bas",zone:"mechanical-room",label:"power",deps:["electrical.distribution"]},
{id:"bas.network",discipline:"bas",zone:"mechanical-room",label:"BACnet",deps:["bas.power"],fault:"network"},
{id:"bas.fcu",discipline:"bas",zone:"occupied-floors",label:"FCU",deps:["bas.power","bas.network"],fault:"command"},
{id:"bas.erv",discipline:"bas",zone:"mechanical-room",label:"ERV / HRV",deps:["bas.power","bas.network"],fault:"permit"},
{id:"bas.ahu",discipline:"bas",zone:"roof",label:"AHU",deps:["bas.power","bas.network"],fault:"feedback"},
{id:"bas.vav",discipline:"bas",zone:"occupied-floors",label:"VAV",deps:["bas.power","bas.network"],fault:"sensor"},
{id:"bas.vfd",discipline:"bas",zone:"mechanical-room",label:"VFD",deps:["bas.power","bas.network"],fault:"trip"},
{id:"bas.sensor",discipline:"bas",zone:"occupied-floors",label:"AI · °C / Pa",deps:["bas.power","bas.network"],fault:"sensor"}
];
const cases=nodes.filter(n=>n.fault),points=["power","network","permit","sensor","command","feedback","trip"], causes=points.filter(k=>k!=="power");
function model(id,repaired=false,demand=100,upstream={}){const n=cases.find(n=>n.id===id);if(!n)return null;const fault=repaired?null:n.fault;const power=upstream.power!==false,network=power&&upstream.network!==false&&fault!=="network",permit=power&&fault!=="permit",sensor=power&&fault!=="sensor",trip=power&&fault==="trip";const requested=demand===0?0:100;const command=power&&network&&permit&&sensor&&fault!=="command"?requested:0;const feedback=command&&!trip&&fault!=="feedback"?100:0;return {power,network,permit,sensor,command,feedback,trip}}
function blank(){return {seen:[],diagnosed:false,repaired:false,checks:[],attempts:0}}
function clean(s){const n=blank();if(!s||typeof s!=="object")return n;n.seen=points.filter(k=>Array.isArray(s.seen)&&s.seen.includes(k));n.diagnosed=n.seen.length===points.length&&s.diagnosed===true;n.repaired=n.diagnosed&&s.repaired===true;n.checks=n.repaired?[0,100].filter(k=>Array.isArray(s.checks)&&s.checks.includes(k)):[];n.attempts=Number.isSafeInteger(s.attempts)&&s.attempts>=0?s.attempts:0;return n}
function act(id,s,action,value){const n=clean(s),c=cases.find(c=>c.id===id);if(!c)return n;if(action==="read"&&points.includes(value)&&!n.diagnosed)n.seen=[...new Set([...n.seen,value])];else if(action==="diagnose"&&n.seen.length===points.length&&!n.diagnosed){if(value===c.fault)n.diagnosed=true;else n.attempts++}else if(action==="repair"&&n.diagnosed&&!n.repaired){if(value===c.fault)n.repaired=true;else n.attempts++}else if(action==="verify"&&n.repaired&&[0,100].includes(value)){const m=model(id,true,value);if(m.command===value&&m.feedback===value&&m.power&&m.network&&m.permit&&m.sensor&&!m.trip)n.checks=[...new Set([...n.checks,value])]}return n}
root.MB_BUILDING_SYSTEMS={langs,L,nodes,cases,points,blank,clean,model,act};
if(typeof document==="undefined")return;
const main=document.querySelector(".vb-main");if(!main||document.getElementById("mb-building-systems"))return;
const host=document.createElement("section");host.id="mb-building-systems";host.className="vb-card vb-live";main.append(host);
const hero=document.querySelector(".vb-hero");const jump=document.createElement("a");jump.href="#mb-building-systems";jump.style.cssText="display:inline-block;color:#fff;text-decoration:underline;margin-top:8px";if(hero)hero.append(jump);
const lang=()=>Math.max(0,langs.indexOf(document.getElementById("language")?.value||document.documentElement.lang)),t=k=>L[k]?.[lang()]||k;
const key="mybas.building.systems.v1";let saved={};try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
let id=cases.some(c=>c.id===saved.id)?saved.id:cases[0].id,states=Object.fromEntries(cases.map(c=>[c.id,clean(saved.states?.[c.id])])),answer="",repair="",status="";
function save(){try{localStorage.setItem(key,JSON.stringify({id,states}))}catch{}}
function el(tag,txt,parent=host,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e}
function btn(txt,fn,parent=host){const b=el("button",txt,parent);b.type="button";b.onclick=fn;return b}
function sel(label,choices,v,fn){const l=el("label",label),s=el("select",undefined,l);for(const [k,txt] of choices){const o=el("option",txt,s);o.value=k}s.value=v;s.onchange=()=>fn(s.value);return s}
function run(action,value){const old=states[id],next=act(id,old,action,value);states[id]=next;status=next.attempts>old.attempts?"retry":"";save();render()}
function display(k,v){if(k==="command"||k==="feedback")return v+"%";if(k==="power")return v?"24 V AC":"0 V AC";return t((k==="trip"?!v:v)?"ok":"bad")}
function render(){host.replaceChildren();jump.textContent=t("title");el("small","MYBAS / WORK ORDERS");el("h2",t("title"));el("p",t("intro"));el("p",t("note"),host,"vb-note");const topo=el("div",undefined,host,"vb-grid");for(const n of nodes.filter(n=>n.planned)){const c=el("div",undefined,topo,"vb-value");el("strong",t(n.label),c);el("span",t("future"),c)}
const count=cases.filter(c=>states[c.id].checks.length===2).length;el("p",count+" / "+cases.length+" · "+t("done"));
sel(t("ticket"),cases.map((c,i)=>[c.id,"WO-20"+(i+1)+" · "+c.label]),id,v=>{id=v;answer="";repair="";status="";save();render()});
const s=states[id],m=model(id,s.repaired);const grid=el("div",undefined,host,"vb-grid");for(const k of points){const card=el("div",undefined,grid,"vb-value");el("span",t(k),card);if(s.seen.includes(k))el("strong",display(k,m[k]),card);else{const b=btn(t("read"),()=>run("read",k),card);b.setAttribute("aria-label",t("read")+" "+t(k))}}
if(!s.diagnosed){sel(t("diagnose"),[["",t("choose")],...causes.map(k=>[k,t(k)])],answer,v=>answer=v);const b=btn(t("check"),()=>run("diagnose",answer));b.disabled=s.seen.length!==points.length}
else if(!s.repaired){el("p","✓ "+t("diagnose")+": "+t(cases.find(c=>c.id===id).fault));sel(t("repair"),[["",t("choose")],...causes.map(k=>[k,t(k)])],repair,v=>repair=v);btn(t("repair"),()=>run("repair",repair))}
else {const verify=el("div",undefined,host,"vb-grid");for(const v of [0,100]){const b=btn((s.checks.includes(v)?"✓ ":"")+t(v?"high":"low"),()=>run("verify",v),verify);b.disabled=s.checks.includes(v);if(s.checks.includes(v))el("p",t("command")+" / "+t("feedback")+": "+v+"% / "+v+"%",verify)}if(s.checks.length===2)el("h3","✓ "+t("done"))}
const msg=el("p",status?t(status):"",host,"vb-note");msg.setAttribute("role","status");btn(t("reset"),()=>{states[id]=blank();answer="";repair="";status="";save();render()});
}
document.getElementById("language")?.addEventListener("change",render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});render();
})(typeof window==="undefined"?globalThis:window);
