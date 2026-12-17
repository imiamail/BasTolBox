(function(root){
"use strict";
const langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const rows={
title:"Electrical distribution lab|Лаборатория силовой электрики|Лабораторія силової електрики|Laboratoire de distribution électrique|Laboratorio de distribución eléctrica|مختبر توزيع الكهرباء|विद्युत वितरण प्रयोगशाला|ਬਿਜਲੀ ਵੰਡ ਲੈਬ|بجلی کی تقسیم کی لیب|Electrical distribution lab|配电实验室|配電實驗室",
intro:"Inspect the simulated panel, identify the cause, then verify normal operation.|Исследуйте учебный щит, определите причину и проверьте нормальную работу.|Дослідіть навчальний щит, визначте причину та перевірте роботу.|Examinez le tableau simulé, identifiez la cause et vérifiez le fonctionnement.|Inspeccione el cuadro simulado, identifique la causa y verifique el funcionamiento.|افحص اللوحة الافتراضية وحدد السبب وتحقق من التشغيل.|सिमुलेटेड पैनल जाँचें, कारण पहचानें और संचालन सत्यापित करें।|ਸਿਮੂਲੇਟਡ ਪੈਨਲ ਜਾਂਚੋ, ਕਾਰਨ ਪਛਾਣੋ ਅਤੇ ਚਾਲੂ ਹਾਲਤ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।|فرضی پینل دیکھیں، وجہ تلاش کریں اور کام کی تصدیق کریں۔|Suriin ang simulated panel, tukuyin ang sanhi at beripikahin ang operasyon.|检查模拟配电盘，识别原因并验证运行。|檢查模擬配電盤，識別原因並驗證運行。",
note:"Ideal resistive 120 V training model; 15 A is a fictional simulation threshold. No live testing, breaker sizing, wiring or reset instructions. Real protective devices have time-current characteristics.|Учебная модель резистивной нагрузки 120 В; 15 А — условный порог симуляции. Не инструкция по измерениям под напряжением, подбору автоматов, подключению или сбросу. Реальные автоматы имеют времятоковые характеристики.|Навчальна модель резистивного навантаження 120 В; 15 А — умовний поріг. Не інструкція з вимірювань під напругою, вибору автоматів, підключення чи скидання. Реальні автомати мають часострумові характеристики.|Modèle résistif idéal 120 V; seuil fictif de 15 A. Aucun conseil de mesure sous tension, de dimensionnement, de câblage ou de réarmement. Les protections réelles suivent des courbes temps-courant.|Modelo resistivo ideal de 120 V; umbral ficticio de 15 A. Sin instrucciones de pruebas en tensión, dimensionamiento, cableado ni rearme. Las protecciones reales tienen curvas tiempo-corriente.|نموذج مقاومة مثالي 120 فولت وحد افتراضي 15 أمبير. ليس تعليمات قياس حي أو اختيار قاطع أو توصيل أو إعادة ضبط. للحماية الحقيقية منحنيات زمن وتيار.|आदर्श 120 V प्रतिरोधी मॉडल; 15 A काल्पनिक सीमा है। लाइव परीक्षण, ब्रेकर चयन, वायरिंग या रीसेट निर्देश नहीं। वास्तविक सुरक्षा समय-धारा वक्र पर निर्भर है।|ਆਦਰਸ਼ 120 V ਰੋਧਕ ਮਾਡਲ; 15 A ਕਲਪਿਤ ਹੱਦ ਹੈ। ਲਾਈਵ ਟੈਸਟ, ਬ੍ਰੇਕਰ ਚੋਣ, ਵਾਇਰਿੰਗ ਜਾਂ ਰੀਸੈਟ ਹਦਾਇਤ ਨਹੀਂ। ਅਸਲ ਸੁਰੱਖਿਆ ਸਮਾਂ-ਕਰੰਟ ਵਕਰ ਉੱਤੇ ਨਿਰਭਰ ਹੈ।|مثالی 120 V مزاحمتی ماڈل؛ 15 A فرضی حد ہے۔ لائیو جانچ، بریکر انتخاب، وائرنگ یا ری سیٹ کی ہدایات نہیں۔ حقیقی تحفظ وقت اور کرنٹ کے منحنیات پر منحصر ہے۔|Ideal resistive 120 V model; kathang threshold ang 15 A. Hindi gabay sa live testing, breaker sizing, wiring o reset. May time-current curves ang tunay na protection.|理想120 V电阻负载模型；15 A为虚拟阈值。不提供带电测试、断路器选型、接线或复位指导。真实保护器件具有时间-电流特性。|理想120 V電阻負載模型；15 A為虛擬閾值。不提供帶電測試、斷路器選型、接線或復位指導。真實保護器件具有時間-電流特性。",
ticket:"Work order|Задание|Завдання|Intervention|Orden de trabajo|أمر العمل|कार्य आदेश|ਕੰਮ ਆਦੇਸ਼|کام کا حکم|Gawain|工单|工單",
a:"Entire zone dark|Вся зона без света|Уся зона без світла|Zone entière éteinte|Zona sin luz|المنطقة مظلمة|पूरा क्षेत्र अंधेरा|ਸਾਰਾ ਖੇਤਰ ਹਨੇਰਾ|پورا علاقہ تاریک|Madilim ang buong zone|整个区域无照明|整個區域無照明",
b:"One circuit unavailable|Одна цепь не работает|Одне коло не працює|Circuit indisponible|Circuito no disponible|دائرة غير متاحة|एक सर्किट अनुपलब्ध|ਇੱਕ ਸਰਕਟ ਬੰਦ|ایک سرکٹ بند|Isang circuit ang hindi gumagana|单个回路不可用|單個迴路不可用",
c:"High demand event|Событие высокой нагрузки|Подія високого навантаження|Demande élevée|Demanda elevada|طلب مرتفع|अधिक मांग|ਵੱਧ ਮੰਗ|زیادہ طلب|Mataas na demand|高负荷事件|高負載事件",
d:"Local light unavailable|Не работает местный свет|Не працює місцеве світло|Éclairage local indisponible|Luz local no disponible|إضاءة محلية متوقفة|स्थानीय प्रकाश बंद|ਸਥਾਨਕ ਬੱਤੀ ਬੰਦ|مقامی روشنی بند|Patay ang lokal na ilaw|局部照明不可用|局部照明不可用",
main:"Main disconnect|Главный выключатель (Main disconnect)|Головний вимикач (Main disconnect)|Sectionneur principal|Seccionador principal|الفاصل الرئيسي|मुख्य डिस्कनेक्ट|ਮੁੱਖ ਡਿਸਕਨੈਕਟ|مرکزی ڈس کنیکٹ|Main disconnect|主隔离开关|主隔離開關",
branch:"Branch breaker|Автомат цепи (Branch breaker)|Автомат кола (Branch breaker)|Disjoncteur divisionnaire|Interruptor de circuito|قاطع فرعي|शाखा ब्रेकर|ਸ਼ਾਖਾ ਬ੍ਰੇਕਰ|برانچ بریکر|Branch breaker|支路断路器|支路斷路器",
switch:"Local switch|Местный выключатель (Switch)|Місцевий вимикач (Switch)|Interrupteur local|Interruptor local|مفتاح محلي|स्थानीय स्विच|ਸਥਾਨਕ ਸਵਿੱਚ|مقامی سوئچ|Lokal na switch|本地开关|本地開關",
demand:"Requested load|Запрошенная нагрузка|Запитане навантаження|Charge demandée|Carga solicitada|الحمل المطلوب|मांगा गया भार|ਮੰਗਿਆ ਲੋਡ|مطلوبہ لوڈ|Hiniling na load|请求负载|請求負載",
current:"Actual current|Фактический ток|Фактичний струм|Courant réel|Corriente real|التيار الفعلي|वास्तविक धारा|ਅਸਲ ਕਰੰਟ|اصل کرنٹ|Aktuwal na current|实际电流|實際電流",
light:"Light|Освещение|Освітлення|Éclairage|Iluminación|إضاءة|प्रकाश|ਰੋਸ਼ਨੀ|روشنی|Ilaw|照明|照明",
closed:"Closed|Замкнут|Замкнений|Fermé|Cerrado|مغلق|बंद संपर्क|ਬੰਦ ਸੰਪਰਕ|بند رابطہ|Sarado|闭合|閉合",
open:"Open|Разомкнут|Розімкнений|Ouvert|Abierto|مفتوح|खुला|ਖੁੱਲ੍ਹਾ|کھلا|Bukas|断开|斷開",
tripped:"Tripped|Сработал|Спрацював|Déclenché|Disparado|مفصول بالحماية|ट्रिप|ਟ੍ਰਿਪ|ٹرپ|Nag-trip|跳闸|跳脫",
on:"On|Включено|Увімкнено|Allumé|Encendido|يعمل|चालू|ਚਾਲੂ|چالو|Naka-on|开启|開啟",
off:"Off|Выключено|Вимкнено|Éteint|Apagado|متوقف|बंद|ਬੰਦ|بند|Naka-off|关闭|關閉",
inspect:"Inspect panel|Осмотреть щит|Оглянути щит|Examiner le tableau|Inspeccionar cuadro|افحص اللوحة|पैनल जाँचें|ਪੈਨਲ ਜਾਂਚੋ|پینل دیکھیں|Suriin ang panel|检查配电盘|檢查配電盤",
cause:"Select cause|Выберите причину|Оберіть причину|Choisir la cause|Elegir causa|اختر السبب|कारण चुनें|ਕਾਰਨ ਚੁਣੋ|وجہ منتخب کریں|Piliin ang sanhi|选择原因|選擇原因",
overload:"Excess requested load|Избыточная запрошенная нагрузка|Надмірне запитане навантаження|Charge demandée excessive|Carga solicitada excesiva|حمل مطلوب زائد|अत्यधिक मांगा गया भार|ਵੱਧ ਮੰਗਿਆ ਲੋਡ|زیادہ مطلوبہ لوڈ|Sobrang hiniling na load|请求负载过大|請求負載過大",
check:"Check diagnosis|Проверить диагноз|Перевірити діагноз|Vérifier le diagnostic|Comprobar diagnóstico|تحقق من التشخيص|निदान जाँचें|ਨਿਦਾਨ ਜਾਂਚੋ|تشخیص جانچیں|Suriin ang diagnosis|检查诊断|檢查診斷",
retry:"Review the panel readings.|Пересмотрите показания щита.|Перегляньте показання щита.|Revoyez les mesures.|Revise las lecturas.|راجع قراءات اللوحة.|पैनल रीडिंग फिर देखें।|ਪੈਨਲ ਰੀਡਿੰਗ ਮੁੜ ਵੇਖੋ।|پینل ریڈنگ دوبارہ دیکھیں۔|Balikan ang mga reading.|重新检查读数。|重新檢查讀數。",
correct:"Diagnosis accepted|Диагноз принят|Діагноз прийнято|Diagnostic accepté|Diagnóstico aceptado|التشخيص صحيح|निदान सही|ਨਿਦਾਨ ਸਹੀ|تشخیص درست|Tamang diagnosis|诊断正确|診斷正確",
verify:"Apply and verify virtual correction|Применить и проверить учебное исправление|Застосувати та перевірити навчальне виправлення|Appliquer et vérifier la correction virtuelle|Aplicar y verificar corrección virtual|طبق وتحقق من التصحيح الافتراضي|आभासी सुधार लागू कर सत्यापित करें|ਵਰਚੁਅਲ ਸੁਧਾਰ ਲਾਗੂ ਤੇ ਜਾਂਚੋ|فرضی اصلاح لاگو اور جانچیں|Ilapat at beripikahin ang virtual correction|应用并验证虚拟修复|應用並驗證虛擬修復",
done:"Verified|Проверено|Перевірено|Vérifié|Verificado|تم التحقق|सत्यापित|ਜਾਂਚਿਆ|تصدیق شدہ|Beripikado|已验证|已驗證",
reset:"Restart scenario|Начать сценарий заново|Почати сценарій знову|Recommencer|Reiniciar|أعد البدء|फिर शुरू करें|ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ|دوبارہ شروع کریں|Ulitin|重新开始|重新開始"
};
const L=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.split("|")]));
const cases=[{id:"a",cause:"main"},{id:"b",cause:"branch"},{id:"c",cause:"overload"},{id:"d",cause:"switch"}];
function model(id,fixed=false){
 if(!cases.some(c=>c.id===id))return null;
 const watts=!fixed&&id==="c"?2400:600,voltage=120,limit=15;
 const demandAmps=watts/voltage,main=fixed||id!=="a",branch=!fixed&&id==="b"?"open":!fixed&&id==="c"?"tripped":"closed",sw=fixed||id!=="d";
 const light=main&&branch==="closed"&&sw;
 return {watts,voltage,limit,demandAmps,main,branch,sw,light,current:light?demandAmps:0};
}
function clean(s){const seen=s?.seen===true,diagnosed=seen&&s?.diagnosed===true;return {seen,diagnosed,verified:diagnosed&&s?.verified===true}}
function act(id,state,action,value){const s=clean(state),c=cases.find(x=>x.id===id);if(!c)return s;if(action==="inspect")s.seen=true;if(action==="diagnose"&&s.seen&&value===c.cause)s.diagnosed=true;if(action==="verify"&&s.diagnosed){const m=model(id,true);s.verified=m.light&&m.current===5;}return s}
root.MB_ELECTRICAL_LAB={langs,L,cases,model,clean,act};
if(typeof document==="undefined")return;
const main=document.querySelector(".vb-main");if(!main||document.getElementById("mb-electrical-lab"))return;
const host=document.createElement("section");host.className="vb-card vb-live";host.id="mb-electrical-lab";main.append(host);
const jump=document.createElement("a");jump.href="#mb-electrical-lab";jump.style.cssText="display:inline-block;color:#fff;text-decoration:underline;margin:8px";document.querySelector(".vb-hero")?.append(jump);
const key="toolbox.electrical.lab.v1";let data={};try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
let id=cases.some(c=>c.id===data.id)?data.id:"a",states=Object.fromEntries(cases.map(c=>[c.id,clean(data.states?.[c.id])])),answer="",message="";
const lang=()=>Math.max(0,langs.indexOf(document.getElementById("language")?.value||document.documentElement.lang));
const t=k=>L[k]?.[lang()]||k;
function save(){try{localStorage.setItem(key,JSON.stringify({id,states}))}catch{}}
function el(tag,txt,parent=host,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e}
function btn(txt,fn){const e=el("button",txt);e.type="button";e.onclick=fn;return e}
function select(label,choices,value,fn){const l=el("label",label),s=el("select",undefined,l);for(const [k,v] of choices){const o=el("option",v,s);o.value=k}s.value=value;s.onchange=()=>fn(s.value);return s}
function update(action,value){const next=act(id,states[id],action,value);states[id]=next;message=action==="diagnose"?(next.diagnosed?"correct":"retry"):"";save();render()}
function render(){
 const s=states[id],m=model(id,s.verified);host.replaceChildren();jump.textContent=t("title");el("h2",t("title"));el("p",t("intro"));el("p",t("note"),host,"vb-note");
 el("p",cases.filter(c=>states[c.id].verified).length+" / "+cases.length+" · "+t("done"));
 select(t("ticket"),cases.map((c,i)=>[c.id,"EL-0"+(i+1)+" · "+t(c.id)]),id,v=>{id=v;answer="";message="";save();render()});
 if(!s.seen)btn(t("inspect"),()=>update("inspect"));
 else {
 const grid=el("div",undefined,host,"vb-grid");
 for(const [k,v] of [["main",t(m.main?"closed":"open")],["branch",t(m.branch)],["switch",t(m.sw?"closed":"open")],["demand",m.watts+" W"],["current",m.current+" A"],["light",t(m.light?"on":"off")]]){const c=el("div",undefined,grid,"vb-value");el("span",t(k),c);el("strong",v,c)}
 el("p","I = P / U = "+m.watts+" W / "+m.voltage+" V = "+m.demandAmps+" A",host,"vb-note");
 if(!s.diagnosed){select(t("cause"),[["","—"],...["main","branch","switch","overload"].map(k=>[k,t(k)])],answer,v=>{answer=v});btn(t("check"),()=>update("diagnose",answer))}
 else if(!s.verified){el("p",t("correct"));btn(t("verify"),()=>update("verify"))}
 else el("h3","✓ "+t("done"));
 }
 const status=el("p",message?t(message):"");status.setAttribute("role","status");
 btn(t("reset"),()=>{states[id]=clean(null);answer="";message="";save();render()})
}
document.getElementById("language")?.addEventListener("change",render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});render();
})(typeof window==="undefined"?globalThis:window);
