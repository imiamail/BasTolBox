(function(root){
"use strict";
const langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const rows={
title:"Building systems · work orders|Системы здания · рабочие задания|Системи будівлі · робочі завдання|Systèmes du bâtiment · interventions|Sistemas del edificio · órdenes|أنظمة المبنى · أوامر العمل|भवन प्रणालियाँ · कार्य आदेश|ਇਮਾਰਤ ਪ੍ਰਣਾਲੀਆਂ · ਕੰਮ ਆਦੇਸ਼|عمارت کے نظام · کام کے احکامات|Mga sistema ng gusali · mga gawain|楼宇系统 · 工单|樓宇系統 · 工單",
intro:"Inspect the model, identify the fault, correct it and verify both operating conditions.|Исследуйте модель, найдите неисправность, устраните её и проверьте два режима работы.|Дослідіть модель, знайдіть несправність, усуньте її та перевірте два режими.|Inspectez, diagnostiquez, corrigez et vérifiez les deux régimes.|Inspeccione, diagnostique, corrija y verifique ambos estados.|افحص وشخّص وأصلح وتحقق من حالتي التشغيل.|मॉडल जाँचें, दोष पहचानें, सुधारें और दोनों अवस्थाएँ सत्यापित करें।|ਮਾਡਲ ਜਾਂਚੋ, ਨੁਕਸ ਲੱਭੋ, ਠੀਕ ਕਰੋ ਅਤੇ ਦੋਵੇਂ ਹਾਲਤਾਂ ਜਾਂਚੋ।|ماڈل دیکھیں، خرابی تلاش کریں، درست کریں اور دونوں حالتیں جانچیں۔|Suriin, tukuyin, itama at beripikahin ang dalawang kondisyon.|检查模型、诊断、修复并验证两种工况。|檢查模型、診斷、修復並驗證兩種工況。",
note:"Conceptual training only; not equipment wiring instructions.|Учебная модель, не схема реального подключения.|Навчальна модель, не схема реального підключення.|Modèle pédagogique, pas un schéma de câblage.|Modelo didáctico, no esquema de cableado.|نموذج تدريبي لا مخطط توصيل.|केवल प्रशिक्षण मॉडल, वास्तविक वायरिंग नहीं।|ਸਿਰਫ਼ ਸਿਖਲਾਈ ਮਾਡਲ, ਅਸਲੀ ਵਾਇਰਿੰਗ ਨਹੀਂ।|صرف تربیتی ماڈل، حقیقی وائرنگ نہیں۔|Modelo lamang, hindi gabay sa wiring.|仅为教学模型，非接线指南。|僅為教學模型，非接線指南。",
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
future:"Electrical lab|Лаборатория электрики|Лабораторія електрики|Laboratoire électrique|Laboratorio eléctrico|مختبر الكهرباء|विद्युत प्रयोगशाला|ਬਿਜਲੀ ਲੈਬ|بجلی کی لیب|Electrical lab|电气实验室|電氣實驗室",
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
function render(){host.replaceChildren();jump.textContent=t("title");el("small","MYBAS / WORK ORDERS");el("h2",t("title"));el("p",t("intro"));el("p",t("note"),host,"vb-note");const topo=el("div",undefined,host,"vb-grid");for(const n of nodes.filter(n=>n.planned)){const c=el("div",undefined,topo,"vb-value");el("strong",t(n.label),c);const a=el("a",t("future"),c);a.href="#mb-electrical-lab"}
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

;(function(root){
"use strict";
const langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const rows={
title:"Integrated power & control|Связь питания и управления|Зв’язок живлення та керування|Puissance et commande intégrées|Potencia y control integrados|تكامل القدرة والتحكم|एकीकृत शक्ति और नियंत्रण|ਇਕੱਠੀ ਪਾਵਰ ਅਤੇ ਕੰਟਰੋਲ|مربوط پاور اور کنٹرول|Pinagsamang power at control|供电与控制联动|供電與控制聯動",
intro:"Explore a simplified fan system. Change each condition and trace its effects on the power and control paths.|Изучите учебную модель вентилятора. Меняйте условия и наблюдайте влияние на силовую цепь и управление.|Дослідіть навчальну модель вентилятора. Змінюйте умови та спостерігайте за силовим колом і керуванням.|Explorez un modèle de ventilateur simplifié et les effets de chaque condition.|Explore un ventilador simplificado y observe el efecto de cada condición.|استكشف نموذج مروحة مبسطًا وتأثير كل حالة على القدرة والتحكم.|सरल पंखा मॉडल में हर स्थिति का प्रभाव देखें।|ਸਰਲ ਪੱਖੇ ਦੇ ਮਾਡਲ ਵਿੱਚ ਹਰ ਹਾਲਤ ਦਾ ਅਸਰ ਵੇਖੋ।|سادہ پنکھے کے ماڈل میں ہر حالت کا اثر دیکھیں۔|Galugarin ang simpleng fan model at epekto ng bawat kondisyon.|探索简化风机模型，观察各条件对供电和控制的影响。|探索簡化風機模型，觀察各條件對供電和控制的影響。",
note:"Conceptual model only. Isolated AC and DC control supplies; nominal values are illustrative. Not a wiring diagram or a live-work procedure.|Только учебная модель. Раздельные источники AC и DC; номиналы условные. Не схема подключения и не инструкция для работы под напряжением.|Лише навчальна модель. Окремі джерела AC та DC; номінали умовні. Не схема підключення чи інструкція роботи під напругою.|Modèle pédagogique uniquement, alimentations CA et CC isolées, valeurs indicatives. Pas un schéma de câblage.|Solo modelo didáctico, fuentes CA y CC aisladas y valores ilustrativos. No es un esquema de cableado.|نموذج تعليمي فقط، تغذيتا AC وDC معزولتان وقيم توضيحية. ليس مخطط توصيل.|केवल प्रशिक्षण मॉडल, अलग AC/DC आपूर्ति, उदाहरणात्मक मान। वायरिंग निर्देश नहीं।|ਸਿਰਫ਼ ਸਿਖਲਾਈ ਮਾਡਲ, ਵੱਖ AC/DC ਸਪਲਾਈ, ਉਦਾਹਰਨ ਮੁੱਲ। ਵਾਇਰਿੰਗ ਹਦਾਇਤ ਨਹੀਂ।|صرف تربیتی ماڈل، الگ AC/DC سپلائیاں اور مثالی قدریں۔ وائرنگ ہدایات نہیں۔|Modelo lamang, magkahiwalay na AC/DC supply at halimbawang halaga. Hindi gabay sa wiring.|仅教学模型，AC/DC 电源隔离，数值为示例，并非接线或带电作业指南。|僅教學模型，AC/DC 電源隔離，數值為示例，並非接線或帶電作業指南。",
source:"Incoming supply|Вводное питание|Ввідне живлення|Alimentation principale|Alimentación principal|التغذية الرئيسية|मुख्य आपूर्ति|ਮੁੱਖ ਸਪਲਾਈ|مرکزی سپلائی|Pangunahing supply|进线电源|進線電源",
controlBreaker:"Control breaker|Автомат управления|Автомат керування|Disjoncteur de commande|Interruptor de control|قاطع التحكم|नियंत्रण ब्रेकर|ਕੰਟਰੋਲ ਬ੍ਰੇਕਰ|کنٹرول بریکر|Control breaker|控制断路器|控制斷路器",
motorBreaker:"Motor breaker|Автомат двигателя|Автомат двигуна|Disjoncteur moteur|Interruptor del motor|قاطع المحرك|मोटर ब्रेकर|ਮੋਟਰ ਬ੍ਰੇਕਰ|موٹر بریکر|Motor breaker|电机断路器|馬達斷路器",
transformer:"Transformer|Трансформатор|Трансформатор|Transformateur|Transformador|محول|ट्रांसफॉर्मर|ਟ੍ਰਾਂਸਫਾਰਮਰ|ٹرانسفارمر|Transformer|变压器|變壓器",
dcSupply:"DC power supply|Блок питания DC|Блок живлення DC|Alimentation CC|Fuente CC|مصدر DC|DC आपूर्ति|DC ਸਪਲਾਈ|DC سپلائی|DC supply|直流电源|直流電源",
demand:"Fan demand|Запрос вентиляции|Запит вентиляції|Demande ventilation|Demanda de ventilación|طلب التهوية|पंखे की मांग|ਪੱਖੇ ਦੀ ਮੰਗ|پنکھے کی طلب|Fan demand|风机需求|風機需求",
permit:"Safety permissive|Разрешение безопасности|Дозвіл безпеки|Autorisation de sécurité|Permiso de seguridad|إذن السلامة|सुरक्षा अनुमति|ਸੁਰੱਖਿਆ ਆਗਿਆ|حفاظتی اجازت|Safety permit|安全许可|安全許可",
relay:"Relay functional|Реле исправно|Реле справне|Relais fonctionnel|Relé operativo|المرحل سليم|रिले ठीक|ਰਿਲੇ ਠੀਕ|ریلے درست|Relay gumagana|继电器正常|繼電器正常",
contactor:"Contactor functional|Контактор исправен|Контактор справний|Contacteur fonctionnel|Contactor operativo|الكونتاكتور سليم|कॉन्टैक्टर ठीक|ਕਾਂਟੈਕਟਰ ਠੀਕ|کانٹیکٹر درست|Contactor gumagana|接触器正常|接觸器正常",
motor:"Motor functional|Двигатель исправен|Двигун справний|Moteur fonctionnel|Motor operativo|المحرك سليم|मोटर ठीक|ਮੋਟਰ ਠੀਕ|موٹر درست|Motor gumagana|电机正常|馬達正常",
proof:"Proof sensor functional|Датчик подтверждения исправен|Датчик підтвердження справний|Capteur de preuve fonctionnel|Sensor de confirmación operativo|مستشعر التأكيد سليم|पुष्टि सेंसर ठीक|ਪੁਸ਼ਟੀ ਸੈਂਸਰ ਠੀਕ|تصدیقی سینسر درست|Proof sensor gumagana|运行反馈传感器正常|運轉回饋感測器正常",
command:"DDC command|Команда DDC|Команда DDC|Commande DDC|Comando DDC|أمر DDC|DDC कमांड|DDC ਕਮਾਂਡ|DDC کمانڈ|DDC command|DDC 命令|DDC 命令",
coil:"Contactor coil|Катушка контактора|Котушка контактора|Bobine contacteur|Bobina del contactor|ملف الكونتاكتور|कॉन्टैक्टर कॉइल|ਕਾਂਟੈਕਟਰ ਕੋਇਲ|کانٹیکٹر کوائل|Contactor coil|接触器线圈|接觸器線圈",
running:"Fan running|Вентилятор работает|Вентилятор працює|Ventilateur en marche|Ventilador en marcha|المروحة تعمل|पंखा चल रहा है|ਪੱਖਾ ਚੱਲਦਾ ਹੈ|پنکھا چل رہا ہے|Fan tumatakbo|风机运行|風機運轉",
feedback:"DDC proof|Подтверждение DDC|Підтвердження DDC|Retour DDC|Confirmación DDC|تأكيد DDC|DDC पुष्टि|DDC ਪੁਸ਼ਟੀ|DDC تصدیق|DDC proof|DDC 反馈|DDC 回饋",
alarm:"Command / proof mismatch|Команда без подтверждения|Команда без підтвердження|Commande sans retour|Comando sin confirmación|أمر بلا تأكيد|कमांड बिना पुष्टि|ਕਮਾਂਡ ਬਿਨਾਂ ਪੁਸ਼ਟੀ|کمانڈ بلا تصدیق|Utos na walang proof|命令与反馈不一致|命令與回饋不一致",
reset:"Reset model|Сбросить модель|Скинути модель|Réinitialiser|Restablecer|إعادة ضبط|रीसेट|ਰੀਸੈੱਟ|ری سیٹ|I-reset|重置|重設",
on:"On|Вкл.|Увімк.|Actif|Activo|تشغيل|चालू|ਚਾਲੂ|چالو|On|开|開",
off:"Off|Выкл.|Вимк.|Inactif|Inactivo|إيقاف|बंद|ਬੰਦ|بند|Off|关|關"
};
const L=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.split("|")]));
const initial=Object.freeze({source:true,controlBreaker:true,motorBreaker:true,transformer:true,dcSupply:true,demand:true,permit:true,relay:true,contactor:true,motor:true,proof:true});
function model(input={}){
const s={...initial,...input};
const line=!!s.source,controlLine=line&&!!s.controlBreaker,motorLine=line&&!!s.motorBreaker;
const ac=controlLine&&!!s.transformer,dc=controlLine&&!!s.dcSupply;
const command=dc&&!!s.demand&&!!s.permit,relay=command&&!!s.relay;
const coil=ac&&relay,contacts=coil&&!!s.contactor,running=motorLine&&contacts&&!!s.motor;
const feedback=dc&&running&&!!s.proof;
return {line,controlLine,motorLine,ac:ac?24:0,dc:dc?24:0,command,relay,coil,contacts,running,feedback,alarm:command&&!feedback};
}
root.MB_INTEGRATED_POWER={langs,L,initial,model};
if(typeof document==="undefined")return;
const main=document.querySelector(".vb-main");if(!main||document.getElementById("mb-integrated-power"))return;
const host=document.createElement("section");host.id="mb-integrated-power";host.className="vb-card vb-live";main.append(host);
const style=document.createElement("style");style.textContent="#mb-integrated-power .ip-flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin:12px 0}#mb-integrated-power .ip-node{padding:10px;border:1px solid currentColor;border-radius:12px;min-width:0;overflow-wrap:anywhere}#mb-integrated-power .ip-node[data-active=true]{border-color:#169b77;box-shadow:inset 0 -3px #169b77}#mb-integrated-power .ip-node[data-active=true] strong{animation:ip-pulse 1.4s ease-in-out infinite alternate}#mb-integrated-power .ip-input{display:flex;align-items:center;gap:8px;padding:6px;min-width:0;overflow-wrap:anywhere}#mb-integrated-power .ip-input input{flex:none;accent-color:#169b77}#mb-integrated-power .ip-node strong{display:block;margin-top:4px}@keyframes ip-pulse{from{opacity:1}to{opacity:.65}}@media(prefers-reduced-motion:reduce){#mb-integrated-power .ip-node strong{animation:none!important}}";document.head.append(style);
const jump=document.createElement("a");jump.href="#mb-integrated-power";jump.style.cssText="display:inline-block;color:#fff;text-decoration:underline;margin:8px";document.querySelector(".vb-hero")?.append(jump);
const t=k=>L[k]?.[Math.max(0,langs.indexOf(document.getElementById("language")?.value||document.documentElement.lang))]||k;
let state={...initial};const el=(tag,txt,parent=host,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;parent.append(n);return n};
let values={},readout;
function paintValues(){const m=model(state);for(const [key,node] of Object.entries(values)){const v=m[key];node.parentElement.dataset.active=String(Boolean(v));node.textContent=typeof v==="number"?v+" V "+(key==="ac"?"AC":"DC"):t(v?"on":"off")}readout.textContent=t("alarm")+": "+t(m.alarm?"on":"off")}
function render(){host.replaceChildren();values={};jump.textContent=t("title");el("small","MYBAS / POWER & CONTROL");el("h2",t("title"));el("p",t("intro"));el("p",t("note"),host,"vb-note");const controls=el("div",undefined,host,"vb-grid");for(const k of Object.keys(initial)){const label=el("label",undefined,controls,"ip-input"),input=el("input",undefined,label);input.type="checkbox";input.checked=state[k];el("span",t(k),label);input.onchange=()=>{state[k]=input.checked;paintValues()}}const flow=el("div",undefined,host,"ip-flow");for(const [k,label] of [["line","source"],["ac","transformer"],["dc","dcSupply"],["command","command"],["relay","relay"],["coil","coil"],["contacts","contactor"],["motorLine","motorBreaker"],["running","running"],["feedback","feedback"]]){const card=el("div",undefined,flow,"ip-node");el("span",t(label),card);values[k]=el("strong","",card)}readout=el("p","",host,"vb-note");readout.setAttribute("role","status");const b=el("button",t("reset"));b.type="button";b.onclick=()=>{state={...initial};render()};paintValues()}
document.getElementById("language")?.addEventListener("change",render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});render();
})(typeof window==="undefined"?globalThis:window);
