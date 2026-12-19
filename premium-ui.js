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


/* Home page: task-oriented editorial content; existing tool code untouched. */
(()=>{
"use strict";
const pane=document.getElementById("home-pane"),nav=document.getElementById("nav");
if(!pane||!nav)return;
const copy={"en":["From the jobsite to the next skill","Practical workflows for better preparation, clearer decisions and continuous learning.","01 · PLAN THE INSTALLATION","Measure before you cut","Review the route, approved drawings, required clearances and material before marking the conduit.","Check conduit dimensions","02 · UNDERSTAND THE SYSTEM","Know what you are connecting","Identify the equipment, control signal and wiring diagram before installation or troubleshooting.","Review control systems","AI-generated editorial imagery"],"ru":["От работы на объекте к новым навыкам","Практические рабочие сценарии для подготовки, обоснованных решений и профессионального роста.","01 · ПОДГОТОВКА МОНТАЖА","Измерь перед тем, как резать","Проверь трассу, утверждённые чертежи, необходимые зазоры и материалы перед разметкой трубы (conduit).","Рассчитать размеры трубы (EMT)","02 · ПОНИМАНИЕ СИСТЕМЫ","Разберись, что подключаешь","Определи оборудование, управляющий сигнал (control signal) и схему подключения (wiring diagram) до монтажа или диагностики.","Изучить системы управления (BAS)","Иллюстрации, созданные ИИ"],"uk":["Від роботи на об’єкті до нових навичок","Практичні сценарії для підготовки, обґрунтованих рішень і професійного розвитку.","01 · ПІДГОТОВКА МОНТАЖУ","Виміряй перед тим, як різати","Перевір трасу, затверджені креслення, необхідні зазори й матеріали перед розміткою труби (conduit).","Розрахувати розміри труби (EMT)","02 · РОЗУМІННЯ СИСТЕМИ","Зрозумій, що підключаєш","Визнач обладнання, керувальний сигнал (control signal) і схему підключення (wiring diagram) перед монтажем або діагностикою.","Вивчити системи керування (BAS)","Ілюстрації, створені ШІ"],"fr":["Du chantier aux nouvelles compétences","Des méthodes pratiques pour mieux préparer, décider et progresser.","01 · PRÉPARER L’INSTALLATION","Mesurer avant de couper","Vérifiez le parcours, les plans approuvés, les dégagements et les matériaux avant de tracer le conduit.","Calculer les dimensions (EMT)","02 · COMPRENDRE LE SYSTÈME","Savoir ce que l’on raccorde","Identifiez l’équipement, le signal de commande (control signal) et le schéma de câblage avant l’installation ou le diagnostic.","Étudier les systèmes de contrôle (BAS)","Illustrations générées par IA"],"es":["De la obra a nuevas habilidades","Métodos prácticos para prepararse, tomar decisiones y seguir aprendiendo.","01 · PLANIFICAR LA INSTALACIÓN","Mide antes de cortar","Revisa la ruta, los planos aprobados, las distancias necesarias y los materiales antes de marcar el conducto.","Calcular dimensiones (EMT)","02 · COMPRENDER EL SISTEMA","Conoce lo que conectas","Identifica el equipo, la señal de control (control signal) y el diagrama de cableado antes de instalar o diagnosticar.","Estudiar sistemas de control (BAS)","Ilustraciones generadas por IA"],"ar":["من موقع العمل إلى مهارات جديدة","خطوات عملية لتحسين التحضير واتخاذ القرارات والتعلم المستمر.","01 · التخطيط للتركيب","قس قبل القطع","راجع المسار والمخططات المعتمدة والخلوص المطلوب والمواد قبل تحديد علامات الأنبوب.","حساب أبعاد الأنبوب (EMT)","02 · فهم النظام","اعرف ما تقوم بتوصيله","حدد المعدات وإشارة التحكم (control signal) ومخطط التوصيل قبل التركيب أو التشخيص.","دراسة أنظمة التحكم (BAS)","صور توضيحية مولدة بالذكاء الاصطناعي"],"hi":["कार्यस्थल से नए कौशल तक","बेहतर तैयारी, निर्णय और निरंतर सीखने के लिए व्यावहारिक तरीके।","01 · स्थापना की योजना","काटने से पहले मापें","कंड्यूट पर निशान लगाने से पहले मार्ग, स्वीकृत ड्रॉइंग, आवश्यक दूरी और सामग्री जाँचें।","कंड्यूट का माप निकालें (EMT)","02 · सिस्टम को समझें","जानें कि आप क्या जोड़ रहे हैं","स्थापना या समस्या की जाँच से पहले उपकरण, नियंत्रण संकेत (control signal) और वायरिंग आरेख पहचानें।","नियंत्रण प्रणालियाँ पढ़ें (BAS)","AI द्वारा निर्मित चित्र"],"pa":["ਕੰਮ ਦੀ ਥਾਂ ਤੋਂ ਨਵੇਂ ਹੁਨਰਾਂ ਤੱਕ","ਬਿਹਤਰ ਤਿਆਰੀ, ਫ਼ੈਸਲਿਆਂ ਅਤੇ ਲਗਾਤਾਰ ਸਿੱਖਣ ਲਈ ਵਿਹਾਰਕ ਤਰੀਕੇ।","01 · ਇੰਸਟਾਲੇਸ਼ਨ ਦੀ ਯੋਜਨਾ","ਕੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਮਾਪੋ","ਕੰਡਿਊਟ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਰਸਤਾ, ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਡਰਾਇੰਗਾਂ, ਲੋੜੀਂਦੀ ਖਾਲੀ ਥਾਂ ਅਤੇ ਸਮੱਗਰੀ ਜਾਂਚੋ।","ਕੰਡਿਊਟ ਦੇ ਮਾਪ ਕੱਢੋ (EMT)","02 · ਸਿਸਟਮ ਨੂੰ ਸਮਝੋ","ਜਾਣੋ ਕਿ ਤੁਸੀਂ ਕੀ ਜੋੜ ਰਹੇ ਹੋ","ਇੰਸਟਾਲੇਸ਼ਨ ਜਾਂ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ ਉਪਕਰਣ, ਕੰਟਰੋਲ ਸਿਗਨਲ ਅਤੇ ਵਾਇਰਿੰਗ ਡਾਇਗ੍ਰਾਮ ਪਛਾਣੋ।","ਕੰਟਰੋਲ ਸਿਸਟਮ ਪੜ੍ਹੋ (BAS)","AI ਨਾਲ ਬਣੇ ਚਿੱਤਰ"],"ur":["کام کی جگہ سے نئی مہارتوں تک","بہتر تیاری، فیصلوں اور مسلسل سیکھنے کے لیے عملی طریقے۔","01 · تنصیب کی منصوبہ بندی","کاٹنے سے پہلے ناپیں","کنڈوئٹ پر نشان لگانے سے پہلے راستہ، منظور شدہ نقشے، ضروری فاصلہ اور مواد چیک کریں۔","کنڈوئٹ کی پیمائش کریں (EMT)","02 · نظام کو سمجھیں","جانیں کہ آپ کیا جوڑ رہے ہیں","تنصیب یا خرابی کی تشخیص سے پہلے آلات، کنٹرول سگنل اور وائرنگ ڈایاگرام کی شناخت کریں۔","کنٹرول سسٹمز کا مطالعہ (BAS)","AI سے تیار کردہ تصاویر"],"tl":["Mula sa jobsite tungo sa bagong kasanayan","Praktikal na paraan para sa mas mahusay na paghahanda, pagpapasya at patuloy na pag-aaral.","01 · PLANUHIN ANG PAG-INSTALL","Sukatin bago putulin","Suriin ang ruta, aprubadong plano, kinakailangang clearance at materyales bago markahan ang conduit.","Kalkulahin ang sukat (EMT)","02 · UNAWAIN ANG SISTEMA","Alamin kung ano ang ikinokonekta","Kilalanin ang kagamitan, control signal at wiring diagram bago mag-install o mag-troubleshoot.","Pag-aralan ang control systems (BAS)","Mga larawang binuo ng AI"],"zh-CN":["从施工现场到新技能","实用工作流程，帮助做好准备、作出判断并持续学习。","01 · 规划安装","先测量，再切割","标记导管前，检查路径、批准的图纸、所需净空及材料。","计算导管尺寸（EMT）","02 · 理解系统","了解所连接的设备","安装或故障排查前，确认设备、控制信号（control signal）和接线图。","学习控制系统（BAS）","AI 生成的示意图片"],"zh-TW":["從施工現場到新技能","實用工作流程，幫助做好準備、作出判斷並持續學習。","01 · 規劃安裝","先測量，再切割","標記導管前，檢查路徑、核准的圖紙、所需淨空及材料。","計算導管尺寸（EMT）","02 · 理解系統","了解所連接的設備","安裝或故障排查前，確認設備、控制訊號（control signal）和接線圖。","學習控制系統（BAS）","AI 生成的示意圖片"]};

const style=document.createElement("style");style.textContent="/* Home-only editorial layout */\n#home-pane .welcome-grid[hidden],#home-pane .welcome-heading[hidden]{display:none!important}\nbody>main #home-pane .welcome-hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:0;align-items:stretch;background:#233747;width:100%;margin:0 0 28px}\nbody>main #home-pane .welcome-copy{display:flex;flex-direction:column;justify-content:center;min-width:0}\nbody>main #home-pane .welcome-actions{display:flex;flex-wrap:wrap;gap:8px}\nbody>main #home-pane .welcome-actions>*{flex:1 1 145px;min-width:0}\nbody>main #home-pane .welcome-visual{display:grid;align-items:center;min-width:0;background:#e4ebf1}\nbody>main #home-pane .welcome-visual img{max-height:none;object-fit:contain;align-self:center}\nbody>main #home-pane .welcome-stats{grid-column:1/-1;background:#fff}\n#home-pane .mb-home-editorial{display:block;width:100%;margin:28px 0;min-width:0}\n#home-pane .mb-home-editorial h2{font-size:clamp(24px,3.8vw,34px);line-height:1.18;letter-spacing:-.035em;margin:0 0 7px;color:var(--mb-ink)}\n#home-pane .mb-home-intro{font-size:15px;color:var(--mb-muted);line-height:1.55;margin:0 0 18px}\n#home-pane .mb-home-stories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}\nbody>main #home-pane .mb-home-story{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--mb-line);border-radius:18px;background:white;padding:0;margin:0;box-shadow:var(--mb-shadow);min-width:0}\n#home-pane .mb-home-story img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;object-position:center 35%;height:auto;background:#e4ebf1}\n#home-pane .mb-home-story-copy{padding:clamp(18px,3vw,28px);display:flex;flex-direction:column;flex:1;align-items:flex-start}\n#home-pane .mb-home-kicker{color:var(--mb-accent);font-size:11px;font-weight:750;letter-spacing:.06em;line-height:1.5}\n#home-pane .mb-home-story h3{font-size:clamp(21px,3vw,28px);line-height:1.18;letter-spacing:-.025em;margin:9px 0;color:var(--mb-ink)}\n#home-pane .mb-home-story p{color:var(--mb-muted);font-size:15px;line-height:1.6;margin:0 0 20px}\n#home-pane .mb-home-story button{display:inline-flex;align-items:center;gap:12px;min-height:46px;max-width:100%;margin-top:auto;background:#fff;color:var(--mb-accent);border:1px solid var(--mb-line);border-radius:10px;text-align:start;padding:10px 14px;font-weight:700}\n#home-pane .mb-home-story button:hover{background:#f8f2f4;border-color:var(--mb-accent)}\n#home-pane .mb-home-credit{margin-top:8px;text-align:end;color:var(--mb-muted);font-size:11px}\n@media(max-width:850px){body>main #home-pane .welcome-hero{grid-template-columns:1fr}body>main #home-pane .welcome-visual img{max-height:360px}body>main #home-pane .welcome-copy{padding:24px}}\n@media(max-width:620px){#home-pane .mb-home-stories{grid-template-columns:1fr;gap:12px}#home-pane .mb-home-editorial{margin:22px 0}body>main #home-pane .welcome-copy{padding:21px 18px}body>main #home-pane .welcome-visual img{max-height:285px}body>main #home-pane .welcome-hero{margin-bottom:20px}}";document.head.append(style);
const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
function refresh(){
 const grid=pane.querySelector(".welcome-grid"),hero=pane.querySelector(".welcome-hero");
 if(!grid||!hero)return;
 const lang=document.documentElement.lang||"en",t=copy[lang]||copy.en;
 let panel=pane.querySelector(".mb-home-editorial");
 if(panel?.dataset.lang!==lang){panel?.remove();panel=null}
 if(!panel){
  panel=node("div","mb-home-editorial");panel.dataset.lang=lang;panel.setAttribute("role","region");
  const title=node("h2","",t[0]);title.id="mb-home-editorial-title";panel.setAttribute("aria-labelledby",title.id);
  panel.append(title,node("p","mb-home-intro",t[1]));
  const stories=node("div","mb-home-stories");
  for(const [key,start,target] of [["electrical",2,"emt"],["automation",6,"auto"]]){
   const card=node("article","mb-home-story"),img=node("img");
   const name=key==="electrical"?"Conduit_bender_in_use.jpg":"HVAC_Technicians_Power_Mission_Success_(8850031).jpg";
   img.src="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(name)+"?width=960";img.alt="";img.loading="lazy";img.decoding="async";img.width=960;img.height=640;img.referrerPolicy="no-referrer";img.style.objectPosition="center 45%";
   // Decorative covers must never fall back to a photo already used by another section.
   img.addEventListener("error",()=>{img.remove();card.querySelector(".mb-photo-attribution")?.remove();},{once:true});
   const content=node("div","mb-home-story-copy");
   const btn=node("button","",t[start+3]+"  ›");btn.type="button";
   btn.addEventListener("click",()=>{const existing=nav.querySelector('[data-v11-nav="'+target+'"]');if(existing)existing.click();else grid.querySelector('[data-welcome-page="'+target+'"]')?.click()});
   content.append(node("div","mb-home-kicker",t[start]),node("h3","",t[start+1]),node("p","",t[start+2]),btn);
   card.append(img);if(key==="electrical"){const credit=node("small","mb-photo-attribution");credit.style.cssText="padding:5px 12px;font-size:10px;color:var(--mb-muted);background:#f7f9fb";const author=node("a","","DanielBL / Wikimedia Commons");author.href="https://commons.wikimedia.org/wiki/File:Conduit_bender_in_use.jpg";author.target="_blank";author.rel="noopener noreferrer";const license=node("a","","CC BY 2.0");license.href="https://creativecommons.org/licenses/by/2.0/";license.target="_blank";license.rel="noopener noreferrer";credit.append(author,document.createTextNode(" · "),license,document.createTextNode(" · display cropped"));card.append(credit);}card.append(content);stories.append(card);
  }
  panel.append(stories);
  grid.before(panel);
 }
 grid.hidden=true;const heading=pane.querySelector(".welcome-heading");if(heading)heading.hidden=true;
}
let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;refresh()})}
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true});
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
refresh();
})();

/* Shared subject library and persistent dock. */
(()=>{if(document.getElementById("mb-library-script"))return;const css=document.createElement("link");css.rel="stylesheet";css.href="subject-library.css?v=20261219-diagram-40";document.head.append(css);const js=document.createElement("script");js.id="mb-library-script";js.src="subject-library.js?v=20261219-diagram-40";document.body.append(js)})();

(()=>{if(document.getElementById("mb-academy-style"))return;const c=document.createElement("link");c.id="mb-academy-style";c.rel="stylesheet";c.href="academy-theme.css";document.head.append(c);const s=document.createElement("script");s.src="academy-hub.js";document.body.append(s)})();

(()=>{if(!document.getElementById("home-pane"))return;const c=document.createElement("link");c.rel="stylesheet";c.href="home-paths.css?v=20261218-home-workspace-9";document.head.append(c);const j=document.createElement("script");j.src="home-paths.js?v=20261218-home-workspace-9";document.body.append(j)})();
/* Compact calculator desk: existing calculation engine, fields and results remain untouched. */
(()=>{
"use strict";
const body=document.body,tabs=document.getElementById("tool-tabs"),guide=document.getElementById("field-guide"),form=document.getElementById("form"),out=document.getElementById("out");
if(!tabs||!guide||!form||!out)return;
const media=matchMedia("(max-width:720px)");
const copy={en:["Tool","Calculation","Inputs","Results","Instructions"],ru:["Инструмент","Расчёт","Ввод","Результат","Инструкция"],uk:["Інструмент","Розрахунок","Ввід","Результат","Інструкція"],fr:["Outil","Calcul","Saisie","Résultats","Instructions"],es:["Herramienta","Cálculo","Datos","Resultados","Instrucciones"],ar:["الأداة","الحساب","الإدخال","النتائج","التعليمات"],hi:["उपकरण","गणना","इनपुट","परिणाम","निर्देश"],pa:["ਟੂਲ","ਗਣਨਾ","ਇਨਪੁੱਟ","ਨਤੀਜੇ","ਹਦਾਇਤਾਂ"],ur:["ٹول","حساب","ان پٹ","نتائج","ہدایات"],tl:["Tool","Kalkulasyon","Input","Resulta","Gabay"],"zh-CN":["工具","计算","输入","结果","说明"],"zh-TW":["工具","計算","輸入","結果","說明"]};
const animationCopy={en:["Animation","Enter valid dimensions to display the bending animation."],ru:["Анимация","Введите допустимые размеры, чтобы увидеть анимацию гибки."],uk:["Анімація","Введіть допустимі розміри, щоб побачити анімацію згинання."],fr:["Animation","Saisissez des dimensions valides pour afficher le cintrage."],es:["Animación","Introduce dimensiones válidas para ver el doblado."],ar:["الحركة","أدخل أبعادًا صحيحة لعرض حركة الثني."],hi:["एनीमेशन","मोड़ का एनीमेशन देखने के लिए सही माप दर्ज करें।"],pa:["ਐਨੀਮੇਸ਼ਨ","ਮੋੜ ਦੀ ਐਨੀਮੇਸ਼ਨ ਵੇਖਣ ਲਈ ਸਹੀ ਮਾਪ ਭਰੋ।"],ur:["اینیمیشن","موڑ کی اینیمیشن کے لیے درست پیمائشیں درج کریں۔"],tl:["Animasyon","Maglagay ng wastong sukat para makita ang pagbaluktot."],"zh-CN":["动画","请输入有效尺寸以显示弯管动画。"],"zh-TW":["動畫","請輸入有效尺寸以顯示彎管動畫。"]};
// EMT keeps dimensions, live geometry and working marks in one view.
const emtFlowCopy={
 en:["Sizes & diagram","How to bend","Live diagram","Show how to bend","All marks & results","Correct the highlighted dimensions to see the diagram."],
 ru:["Размеры и схема","Как гнуть","Схема по твоим размерам","Показать, как гнуть","Все метки и результаты","Исправь выделенные размеры, чтобы увидеть схему."],
 uk:["Розміри й схема","Як гнути","Схема за твоїми розмірами","Показати, як гнути","Усі мітки й результати","Виправ виділені розміри, щоб побачити схему."],
 fr:["Mesures et schéma","Comment cintrer","Schéma actualisé","Voir le cintrage","Tous les repères et résultats","Corrigez les mesures signalées pour afficher le schéma."],
 es:["Medidas y dibujo","Cómo doblar","Dibujo con tus medidas","Ver cómo doblar","Todas las marcas y resultados","Corrige las medidas señaladas para ver el dibujo."],
 ar:["الأبعاد والرسم","طريقة الثني","رسم حسب أبعادك","عرض طريقة الثني","كل العلامات والنتائج","صحح الأبعاد المحددة لعرض الرسم."],
 hi:["माप और आरेख","कैसे मोड़ें","आपके माप का आरेख","मोड़ने का तरीका देखें","सभी निशान और परिणाम","आरेख देखने के लिए चिह्नित माप ठीक करें।"],
 pa:["ਮਾਪ ਅਤੇ ਚਿੱਤਰ","ਕਿਵੇਂ ਮੋੜੀਏ","ਤੁਹਾਡੇ ਮਾਪਾਂ ਦਾ ਚਿੱਤਰ","ਮੋੜਨ ਦਾ ਤਰੀਕਾ ਵੇਖੋ","ਸਾਰੇ ਨਿਸ਼ਾਨ ਅਤੇ ਨਤੀਜੇ","ਚਿੱਤਰ ਵੇਖਣ ਲਈ ਦਰਸਾਏ ਮਾਪ ਠੀਕ ਕਰੋ।"],
 ur:["پیمائش اور خاکہ","موڑنے کا طریقہ","آپ کی پیمائش کا خاکہ","موڑنے کا طریقہ دیکھیں","تمام نشانات اور نتائج","خاکہ دیکھنے کے لیے نشان زدہ پیمائش درست کریں۔"],
 tl:["Sukat at guhit","Paano baluktutin","Guhit ng iyong mga sukat","Tingnan kung paano baluktutin","Lahat ng marka at resulta","Ayusin ang mga sukat na minarkahan para makita ang guhit."],
 "zh-CN":["尺寸与图示","如何弯管","按你的尺寸生成图示","查看弯管步骤","全部标记与结果","修正标出的尺寸以查看图示。"],
 "zh-TW":["尺寸與圖示","如何彎管","依你的尺寸產生圖示","查看彎管步驟","全部標記與結果","修正標出的尺寸以查看圖示。"]
};
const emtTools=new Set(["0:0","0:1","0:2","0:3","0:4","0:5","0:6","0:7","0:8","0:9","0:11"]);
let initialAnimation=new URLSearchParams(location.search).get("view")==="animation";
const bar=document.createElement("div");bar.id="mb-calc-toolbar";bar.hidden=true;guide.before(bar);
const label=document.createElement("label"),select=document.createElement("select"),labelText=document.createElement("span");select.id="mb-calc-tool";label.htmlFor=select.id;label.append(labelText,select);
const views=document.createElement("div");views.className="mb-calc-views";views.setAttribute("role","group");
const buttons={};let mode="",current="",lastOptions="",isEmt=false,hasAnimation=false;
const notice=document.createElement("aside"),noticeText=document.createElement("p"),noticeInput=document.createElement("button");
notice.id="mb-emt-animation-notice";notice.hidden=true;noticeInput.type="button";notice.append(noticeText,noticeInput);bar.after(notice);
const element=(tag,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;return el};
const live=element("div","mb-emt-live-card"),liveTitle=element("h3"),liveActions=element("div","mb-emt-live-actions"),livePlay=element("button","mb-emt-live-play"),liveResults=element("button","mb-emt-live-results"),liveArt=element("div","mb-emt-live-art"),liveMarks=element("div","mb-emt-live-marks"),liveStatus=element("p","mb-emt-live-status");
live.id="mb-emt-live-preview";live.hidden=true;liveTitle.id="mb-emt-live-title";live.setAttribute("aria-labelledby",liveTitle.id);
livePlay.type=liveResults.type="button";liveStatus.setAttribute("role","status");liveActions.append(livePlay);live.append(liveTitle,liveActions,liveArt,liveMarks,liveResults,liveStatus);document.getElementById("fields")?.after(live);
// Both previews use the exact rendered calculation, including its units and rounding.
const diagramCopy={
 en:["Expand diagram","Close","Zoom"],ru:["Увеличить схему","Закрыть","Масштаб"],uk:["Збільшити схему","Закрити","Масштаб"],
 fr:["Agrandir le schéma","Fermer","Zoom"],es:["Ampliar dibujo","Cerrar","Zoom"],ar:["تكبير الرسم","إغلاق","التكبير"],
 hi:["आरेख बड़ा करें","बंद करें","ज़ूम"],pa:["ਚਿੱਤਰ ਵੱਡਾ ਕਰੋ","ਬੰਦ ਕਰੋ","ਜ਼ੂਮ"],ur:["خاکہ بڑا کریں","بند کریں","زوم"],
 tl:["Palakihin ang guhit","Isara","Zoom"],"zh-CN":["放大图示","关闭","缩放"],"zh-TW":["放大圖示","關閉","縮放"]
};
const quickDiagram=element("button"),expandDiagram=element("button"),viewer=element("dialog");
quickDiagram.id="mb-emt-quick-diagram";viewer.id="mb-emt-viewer";expandDiagram.id="mb-emt-expand";
quickDiagram.hidden=expandDiagram.hidden=true;
document.getElementById("fields")?.before(quickDiagram);liveArt.after(expandDiagram);body.append(viewer);
for(const trigger of [quickDiagram,expandDiagram]){
 trigger.type="button";trigger.setAttribute("aria-haspopup","dialog");trigger.setAttribute("aria-controls",viewer.id);
 trigger.onclick=()=>openDiagram(trigger);
}
function diagramWords(){return diagramCopy[document.documentElement.lang]||diagramCopy.en}
function updateDiagramShortcut(source,drawing){
 const [open]=diagramWords();
 quickDiagram.replaceChildren();quickDiagram.hidden=expandDiagram.hidden=!source;
 if(viewer.open)viewer.close();
 if(!source)return;
 const thumb=source.cloneNode(true),info=element("span"),title=element("strong");
 thumb.setAttribute("aria-hidden","true");title.textContent=open+" ↗";info.append(title);
 for(const row of [...drawing.querySelectorAll(".cb-legend > div")].slice(0,2)){
  const value=element("bdi");value.dir="ltr";
  value.textContent=row.querySelector("b").textContent+" = "+row.querySelector("dd").textContent;info.append(value);
 }
 quickDiagram.append(thumb,info);expandDiagram.textContent=open+" ↗";
}
function openDiagram(trigger){
 if(live.dataset.ready!=="true"||viewer.open)return;
 const drawings=[...out.querySelectorAll(":scope > .cb-panel > .cb-drawing")];
 if(!drawings.length)return;
 const [open,close,zoom]=diagramWords(),head=element("div","diagram-head"),done=element("button"),scale=element("select"),content=element("div","diagram-content");
 viewer.setAttribute("aria-label",select.selectedOptions[0]?.textContent||open);
 done.type="button";done.textContent=close;const origin=window.scrollY;
 const restore=()=>{
  if(!trigger.isConnected||trigger.hidden||mode!=="work")return;
  trigger.focus({preventScroll:true});
  window.scrollTo({top:origin,behavior:"instant"});
 };
 const dismiss=()=>{viewer.close();restore()};
 done.onclick=dismiss;
 viewer.oncancel=e=>{e.preventDefault();dismiss()};
 scale.setAttribute("aria-label",zoom);
 for(const n of [100,150,200,300])scale.add(new Option(n+"%",String(n)));
 head.append(scale,done);
 for(const drawing of drawings){
  const frame=element("div","diagram-frame"),art=drawing.querySelector("svg").cloneNode(true);
  frame.dir="ltr";frame.tabIndex=0;frame.append(art);
  const section=element("section"),title=element("h3");
  title.textContent=drawing.querySelector("h5")?.textContent||liveTitle.textContent;
  section.append(title,frame);
  for(const n of drawing.querySelectorAll(".cb-legend,p"))section.append(n.cloneNode(true));
  content.append(section);
 }
 scale.onchange=()=>{for(const frame of content.querySelectorAll(".diagram-frame")){
  const ratio=Number(scale.value)/100,old=frame.scrollWidth||1;
  const centre=(frame.scrollLeft+frame.clientWidth/2)/old;
  frame.firstChild.style.width=scale.value+"%";
  frame.scrollLeft=frame.clientWidth*(centre*ratio-.5);
 }};
 viewer.replaceChildren(head,content);
 viewer.onclose=()=>{if(!viewer.open)viewer.replaceChildren()};
 viewer.showModal();viewer.scrollTop=0;done.focus({preventScroll:true});
}
let liveSource=null,liveMarkSource=null,liveLang="";
function jump(target){
 if(!target)return;
 if(document.activeElement?.matches("input,select"))document.activeElement.blur();
 // A deliberate navigation, never an automatic scroll while typing.
 requestAnimationFrame(()=>{
  if(!target.isConnected)return;
  const header=document.querySelector("body>header");
  const fixed=header&&["sticky","fixed"].includes(getComputedStyle(header).position);
  const offset=(fixed?header.getBoundingClientRect().height:0)+12;
  window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset),left:0,behavior:"auto"});
 });
}
function showSizes(){setMode(isEmt?"work":media.matches?"inputs":"work");jump(form)}
noticeInput.onclick=showSizes;
livePlay.onclick=()=>{if(livePlay.disabled)return;setMode("animation");jump(bar)};
liveResults.onclick=()=>jump(out.querySelector(".cb-panel")||out);
function updateNotice(){notice.hidden=bar.hidden||mode!=="animation"||Boolean(out.querySelector("#mb-emt-steps")||document.querySelector("dialog.mb-emt-presentation[open] #mb-emt-steps"));}
const setFlag=(node,prop,value)=>{if(node[prop]!==value)node[prop]=value};
function refreshLive(){
 setFlag(live,"hidden",!isEmt||bar.hidden);
 if(live.hidden){if(!quickDiagram.hidden)updateDiagramShortcut(null);liveSource=null;liveMarkSource=null;if(liveArt.childElementCount)liveArt.replaceChildren();if(liveMarks.childElementCount)liveMarks.replaceChildren();if(body.hasAttribute("data-mb-emt-preview"))delete body.dataset.mbEmtPreview;return}
 const lang=document.documentElement.lang||"en",t=emtFlowCopy[lang]||emtFlowCopy.en;
 const drawing=out.querySelector(":scope > .cb-panel > .cb-drawing");
 const source=drawing?.querySelector("svg"),markTables=out.querySelectorAll(":scope > .cb-panel > .cb-marks table");
 const usable=Boolean(source&&typeof valid!=="undefined"&&valid&&!out.querySelector(".validation-report"));
 const markTable=markTables.length===1?markTables[0]:null;
 if(liveLang!==lang){liveSource=null;liveLang=lang;liveTitle.textContent=t[2];livePlay.textContent=t[3];liveResults.textContent=t[4];liveStatus.textContent=t[5]}
 if(liveSource!==source||liveMarkSource!==markTable||live.dataset.ready!==String(usable)){
  updateDiagramShortcut(usable?source:null,drawing);
  liveSource=source;liveMarkSource=markTable;liveArt.replaceChildren();liveMarks.replaceChildren();
  if(usable){
   // The same calculator drawing, not a new approximation or duplicate calculation.
   liveArt.append(source.cloneNode(true));
   const legend=drawing.querySelector(".cb-legend");if(legend)liveArt.append(legend.cloneNode(true));
   const caption=drawing.querySelector("p:last-child");if(caption)liveArt.append(caption.cloneNode(true));
   const markRows=markTable?[...markTable.querySelectorAll("tbody tr")]:[];
   if(markRows.length&&markRows.length<=4)for(const row of markRows){const cells=row.cells;if(cells.length<2)continue;const item=element("div"),key=element("small"),value=element("strong");key.textContent="0 → "+cells[0].textContent;value.textContent=cells[1].textContent;item.append(key,value);liveMarks.append(item)}
  }
 }
 if(live.dataset.ready!==String(usable))live.dataset.ready=String(usable);
 const state=usable?"ready":"invalid";if(body.dataset.mbEmtPreview!==state)body.dataset.mbEmtPreview=state;
 setFlag(liveActions,"hidden",!hasAnimation);setFlag(livePlay,"hidden",!hasAnimation);setFlag(livePlay,"disabled",!usable||!out.querySelector("#mb-emt-steps .mb-emt-canvas"));
 setFlag(liveResults,"hidden",!usable);setFlag(liveArt,"hidden",!usable);setFlag(liveMarks,"hidden",!usable||!liveMarks.childElementCount);setFlag(liveStatus,"hidden",usable);
}
function setMode(next){mode=next;body.dataset.mbCalcView=next;for(const [key,b] of Object.entries(buttons))b.setAttribute("aria-pressed",String(key===next));updateNotice();}
for(const [k,idx] of [["work",1],["inputs",2],["results",3],["animation",5],["guide",4]]){const b=document.createElement("button");b.type="button";b.dataset.mbCalcView=k;b.dataset.copy=String(idx);b.addEventListener("click",()=>{const prior=mode;setMode(k);if(isEmt&&k==="work"&&prior!=="work")jump(bar);});buttons[k]=b;views.append(b)}
bar.append(label,views);
select.addEventListener("change",()=>tabs.querySelectorAll("button")[Number(select.value)]?.click());
function sync(){
 const items=[...tabs.querySelectorAll("button")],active=!body.classList.contains("home-active")&&!body.classList.contains("safety-active")&&!tabs.hidden&&items.length>0;
 bar.hidden=!active;body.classList.toggle("mb-calc-active",active);
 if(!active){current="";notice.hidden=true;isEmt=false;hasAnimation=false;delete body.dataset.mbCalcView;if(body.classList.contains("mb-emt-workspace"))body.classList.remove("mb-emt-workspace");refreshLive();return}
 const words=copy[document.documentElement.lang]||copy.en;
 labelText.textContent=words[0];views.setAttribute("aria-label",words[0]);
 const animationWords=animationCopy[document.documentElement.lang]||animationCopy.en;
 for(const b of Object.values(buttons))b.textContent=b===buttons.animation?animationWords[0]:words[Number(b.dataset.copy)];
 noticeText.textContent=animationWords[1];noticeInput.textContent=words[media.matches?2:1];
 const labels=items.map(b=>b.textContent.trim()),signature=JSON.stringify(labels);
 if(signature!==lastOptions){select.replaceChildren(...labels.map((text,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=text;return o}));lastOptions=signature}
 const selected=Math.max(0,items.findIndex(b=>b.classList.contains("on")));select.value=String(selected);
 const id=typeof c!=="undefined"&&typeof j!=="undefined"?c+":"+j:items[selected]?.getAttribute("onclick");
 isEmt=typeof id==="string"&&id.startsWith("0:");hasAnimation=emtTools.has(id);buttons.animation.hidden=!hasAnimation;
 if(body.classList.contains("mb-emt-workspace")!==isEmt)body.classList.toggle("mb-emt-workspace",isEmt);setFlag(buttons.inputs,"hidden",isEmt);setFlag(buttons.results,"hidden",isEmt);
 const flow=emtFlowCopy[document.documentElement.lang]||emtFlowCopy.en;
 if(isEmt){buttons.work.textContent=flow[0];buttons.animation.textContent=flow[1];noticeInput.textContent=flow[0]}
 if(id!==current||!mode){
  const keep=(initialAnimation||mode==="animation"&&current!=="")&&hasAnimation;
  current=id;initialAnimation=false;
  setMode(keep?"animation":id==="5:4"?"guide":isEmt?"work":media.matches?(document.getElementById("fields")?.childElementCount?"inputs":"results"):"work")
 }
 else if(isEmt&&(mode==="inputs"||mode==="results"))setMode("work");
 else if(!isEmt&&media.matches&&mode==="work")setMode("inputs");
 else if(!isEmt&&!media.matches&&(mode==="inputs"||mode==="results"))setMode("work");
 else setMode(mode);
 refreshLive();
}
out.addEventListener("click",e=>{if(e.target.closest?.(".validation-report button"))setMode(isEmt?"work":media.matches?"inputs":"work")},true);
let queued=false;function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;sync()})}
new MutationObserver(()=>{updateNotice();refreshLive()}).observe(out,{childList:true});
new MutationObserver(schedule).observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","class"]});
new MutationObserver(schedule).observe(body,{attributes:true,attributeFilter:["class"]});
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
media.addEventListener?.("change",sync);sync();
})();

