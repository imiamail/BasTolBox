"use strict";
(()=>{
const $=id=>document.getElementById(id),canvas=$("canvas"),ctx=canvas.getContext("2d"),view=$("viewport"),langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const words={
rename:"Rename|Переименовать|Перейменувати|Renommer|Renombrar|إعادة التسمية|नाम बदलें|ਨਾਮ ਬਦਲੋ|نام تبدیل کریں|Palitan ang pangalan|重命名|重新命名",
favorite:"Add to favorites|В избранное|До обраного|Ajouter aux favoris|Añadir a favoritos|إضافة إلى المفضلة|पसंदीदा में जोड़ें|ਮਨਪਸੰਦ ਵਿੱਚ ਜੋੜੋ|پسندیدہ میں شامل کریں|Idagdag sa mga paborito|添加收藏|加入收藏",
unfavorite:"Remove from favorites|Убрать из избранного|Видалити з обраного|Retirer des favoris|Quitar de favoritos|إزالة من المفضلة|पसंदीदा से हटाएं|ਮਨਪਸੰਦ ਤੋਂ ਹਟਾਓ|پسندیدہ سے ہٹائیں|Alisin sa mga paborito|取消收藏|取消收藏",
favoritesFirst:"Starred projects appear first.|Избранные проекты отображаются первыми.|Обрані проєкти відображаються першими.|Les favoris apparaissent en premier.|Los favoritos aparecen primero.|تظهر المشاريع المفضلة أولاً.|पसंदीदा प्रोजेक्ट पहले दिखते हैं।|ਮਨਪਸੰਦ ਪ੍ਰੋਜੈਕਟ ਪਹਿਲਾਂ ਦਿਖਦੇ ਹਨ।|پسندیدہ پروجیکٹ پہلے دکھائی دیتے ہیں۔|Nauuna ang mga paboritong proyekto.|收藏项目优先显示。|收藏專案優先顯示。",
cancel:"Cancel|Отмена|Скасувати|Annuler|Cancelar|إلغاء|रद्द करें|ਰੱਦ ਕਰੋ|منسوخ کریں|Kanselahin|取消|取消",
activeProject:"Open now|Открыт сейчас|Відкрито зараз|Ouvert|Abierto|مفتوح الآن|अभी खुला|ਹੁਣ ਖੁੱਲ੍ਹਾ|ابھی کھلا|Bukas ngayon|当前打开|目前開啟",
title:"Field Markup|Разметка планов (Field Markup)|Розмітка планів (Field Markup)|Annotation de plans|Marcado de planos|تعليم المخططات|प्लान मार्कअप|ਪਲਾਨ ਮਾਰਕਅੱਪ|پلان مارک اپ|Field Markup|图纸标注|圖紙標註",
intro:"Draw routes, arrows and notes on plans or site photos.|Рисуй маршруты, стрелки и заметки на планах или фотографиях объекта.|Малюй маршрути, стрілки й нотатки на планах або фото об’єкта.|Tracez des parcours, flèches et notes sur les plans ou photos.|Dibuja rutas, flechas y notas en planos o fotos.|ارسم المسارات والأسهم والملاحظات على المخططات أو الصور.|प्लान या फोटो पर मार्ग, तीर और नोट बनाएं।|ਪਲਾਨ ਜਾਂ ਫੋਟੋ ਉੱਤੇ ਰਸਤੇ, ਤੀਰ ਅਤੇ ਨੋਟ ਬਣਾਓ।|نقشوں یا تصاویر پر راستے، تیر اور نوٹس بنائیں۔|Gumuhit ng ruta, arrow at tala sa plano o larawan.|在图纸或现场照片上绘制路线、箭头和备注。|在圖紙或現場照片上繪製路線、箭頭和備註。",
upload:"Import image|Загрузить фото|Завантажити фото|Importer image|Importar imagen|استيراد صورة|चित्र आयात|ਚਿੱਤਰ ਲੋਡ|تصویر درآمد|Mag-import ng larawan|导入图片|匯入圖片",
blank:"Blank canvas|Чистый лист|Чистий аркуш|Page blanche|Lienzo vacío|صفحة فارغة|खाली कैनवास|ਖਾਲੀ ਕੈਨਵਸ|خالی کینوس|Blankong canvas|空白画布|空白畫布",
save:"Save|Сохранить|Зберегти|Enregistrer|Guardar|حفظ|सहेजें|ਸੰਭਾਲੋ|محفوظ کریں|I-save|保存|儲存",
export:"Export PNG|Экспорт PNG|Експорт PNG|Exporter PNG|Exportar PNG|تصدير PNG|PNG निर्यात|PNG ਨਿਰਯਾਤ|PNG برآمد|I-export PNG|导出 PNG|匯出 PNG",
name:"Project name|Название проекта|Назва проєкту|Nom du projet|Nombre del proyecto|اسم المشروع|प्रोजेक्ट का नाम|ਪ੍ਰੋਜੈਕਟ ਨਾਮ|پروجیکٹ کا نام|Pangalan ng proyekto|项目名称|專案名稱",
empty:"Import an image or start a blank canvas.|Загрузи изображение или открой чистый лист.|Завантаж зображення або відкрий чистий аркуш.|Importez une image ou une page blanche.|Importa una imagen o abre un lienzo vacío.|استورد صورة أو ابدأ صفحة فارغة.|चित्र आयात करें या खाली कैनवास खोलें।|ਚਿੱਤਰ ਲੋਡ ਕਰੋ ਜਾਂ ਖਾਲੀ ਕੈਨਵਸ ਖੋਲ੍ਹੋ।|تصویر درآمد کریں یا خالی کینوس کھولیں۔|Mag-import ng larawan o blankong canvas.|导入图片或新建空白画布。|匯入圖片或建立空白畫布。",
pen:"Pen|Карандаш|Олівець|Stylo|Lápiz|قلم|पेन|ਪੈਨ|قلم|Panulat|画笔|畫筆",
line:"Line|Линия|Лінія|Ligne|Línea|خط|रेखा|ਲਾਈਨ|لکیر|Linya|直线|直線",
arrow:"Arrow|Стрелка|Стрілка|Flèche|Flecha|سهم|तीर|ਤੀਰ|تیر|Arrow|箭头|箭頭",
rect:"Box|Рамка|Рамка|Cadre|Cuadro|مربع|बॉक्स|ਡੱਬਾ|خانہ|Kahon|矩形|矩形",
ellipse:"Circle|Круг|Коло|Cercle|Círculo|دائرة|वृत्त|ਚੱਕਰ|دائرہ|Bilog|圆形|圓形",
text:"Text|Текст|Текст|Texte|Texto|نص|टेक्स्ट|ਟੈਕਸਟ|متن|Teksto|文字|文字",
highlight:"Marker|Маркер|Маркер|Surligneur|Resaltador|تمييز|मार्कर|ਮਾਰਕਰ|مارکر|Marker|荧光笔|螢光筆",
erase:"Eraser|Ластик|Гумка|Gomme|Borrador|ممحاة|इरेज़र|ਰਬੜ|ربڑ|Pambura|橡皮擦|橡皮擦",
pan:"Move|Двигать|Рухати|Déplacer|Mover|تحريك|खिसकाएं|ਹਿਲਾਓ|سرکائیں|Ilipat|移动|移動",
width:"Width|Толщина|Товщина|Épaisseur|Grosor|السماكة|मोटाई|ਮੋਟਾਈ|موٹائی|Kapal|线宽|線寬",
undo:"Undo|Отмена|Скасувати|Annuler|Deshacer|تراجع|पूर्ववत|ਵਾਪਸ|واپس|I-undo|撤销|復原",
redo:"Redo|Повтор|Повторити|Rétablir|Rehacer|إعادة|फिर करें|ਦੁਹਰਾਓ|دوبارہ|I-redo|重做|重做",
clear:"Clear marks|Очистить разметку|Очистити розмітку|Effacer marques|Borrar marcas|مسح العلامات|चिह्न हटाएं|ਨਿਸ਼ਾਨ ਹਟਾਓ|نشانات مٹائیں|Alisin ang marka|清除标注|清除標註",
fit:"Fit|Вписать|Вписати|Ajuster|Ajustar|ملاءمة|फिट|ਫਿੱਟ|فٹ|Fit|适应|符合",
hint:"Draw with one finger. Pinch or drag with two fingers. Hold still for a moment, then drag to move when zoomed.|Рисуй одним пальцем. Двумя пальцами увеличивай и перемещай. На увеличенном фото удержи палец, затем двигай план.|Малюй одним пальцем. Двома пальцями збільшуй і переміщуй. На збільшеному фото затримай палець, потім рухай план.|Dessinez avec un doigt. Pincez ou déplacez avec deux doigts. Sur une image agrandie, maintenez un doigt puis glissez.|Dibuja con un dedo. Pellizca o desplaza con dos dedos. Con zoom, mantén pulsado y arrastra.|ارسم بإصبع واحد. كبّر وحرّك بإصبعين. عند التكبير اضغط مطولاً ثم اسحب للتحريك.|एक उंगली से बनाएं। दो उंगलियों से ज़ूम या खिसकाएं। ज़ूम पर उंगली रोकें, फिर खिसकाएं।|ਇੱਕ ਉਂਗਲ ਨਾਲ ਬਣਾਓ। ਦੋ ਉਂਗਲਾਂ ਨਾਲ ਜ਼ੂਮ ਜਾਂ ਹਿਲਾਓ। ਜ਼ੂਮ ਕਰਨ ਮਗਰੋਂ ਉਂਗਲ ਰੋਕ ਕੇ ਖਿੱਚੋ।|ایک انگلی سے بنائیں۔ دو انگلیوں سے زوم یا حرکت دیں۔ زوم پر انگلی روک کر پھر کھینچیں۔|Gumuhit gamit ang isang daliri. Mag-pinch o mag-drag gamit ang dalawang daliri. Kapag naka-zoom, hawakan sandali at i-drag.|单指绘制，双指缩放或平移。放大后长按再拖动可移动图片。|單指繪製，雙指縮放或平移。放大後長按再拖曳可移動圖片。",
original:"Marks are editable separately; the background is not changed by drawing.|Разметка редактируется отдельно, фон при рисовании не меняется.|Розмітка редагується окремо, фон не змінюється.|Les annotations sont séparées du fond.|Las marcas se editan sin cambiar el fondo.|العلامات منفصلة عن الخلفية.|चिह्न पृष्ठभूमि से अलग संपादित होते हैं।|ਨਿਸ਼ਾਨ ਪਿਛੋਕੜ ਤੋਂ ਵੱਖ ਸੋਧੇ ਜਾਂਦੇ ਹਨ।|نشانات پس منظر سے الگ ہیں۔|Hiwalay ang mga marka sa background.|标注与底图分开编辑。|標註與底圖分開編輯。",
projects:"My saved markups|Мои сохранённые проекты|Мої збережені проєкти|Mes annotations|Mis proyectos guardados|مشاريعي المحفوظة|मेरे सहेजे प्रोजेक्ट|ਮੇਰੇ ਸੰਭਾਲੇ ਪ੍ਰੋਜੈਕਟ|میرے محفوظ پروجیکٹ|Mga naka-save na proyekto|我的已保存项目|我的已儲存專案",
refresh:"Refresh|Обновить|Оновити|Actualiser|Actualizar|تحديث|रीफ़्रेश|ਰਿਫ੍ਰੈਸ਼|تازہ کریں|I-refresh|刷新|重新整理",
privacy:"Projects stay in this browser. Clearing site data can remove them. Export important drawings and use authorized plans only.|Проекты хранятся в этом браузере. Очистка данных сайта может их удалить. Экспортируй важные рисунки и используй только разрешённые планы.|Проєкти зберігаються в цьому браузері. Очищення даних може їх видалити. Експортуй важливі малюнки та використовуй дозволені плани.|Les projets restent dans ce navigateur. Effacer ses données peut les supprimer. Exportez les dessins importants et utilisez des plans autorisés.|Los proyectos quedan en este navegador. Borrar sus datos puede eliminarlos. Exporta dibujos importantes y usa planos autorizados.|تبقى المشاريع في هذا المتصفح. قد يحذفها مسح البيانات. صدّر الرسومات المهمة واستخدم المخططات المصرح بها.|प्रोजेक्ट इसी ब्राउज़र में हैं। डेटा मिटाने से हट सकते हैं। ज़रूरी चित्र निर्यात करें और अधिकृत प्लान ही उपयोग करें।|ਪ੍ਰੋਜੈਕਟ ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹਨ। ਡਾਟਾ ਮਿਟਾਉਣ ਨਾਲ ਹਟ ਸਕਦੇ ਹਨ। ਜ਼ਰੂਰੀ ਚਿੱਤਰ ਨਿਰਯਾਤ ਕਰੋ ਅਤੇ ਅਧਿਕਾਰਤ ਪਲਾਨ ਵਰਤੋ।|پروجیکٹ اسی براؤزر میں ہیں۔ ڈیٹا صاف کرنے سے مٹ سکتے ہیں۔ اہم تصاویر برآمد کریں اور مجاز نقشے استعمال کریں۔|Nasa browser na ito ang proyekto. Maaaring mawala kapag nilinis ang data. I-export ang mahahalagang drawing at gumamit ng awtorisadong plano.|项目保存在此浏览器。清除数据可能删除项目。请导出重要图纸并仅使用授权图纸。|專案儲存在此瀏覽器。清除資料可能刪除專案。請匯出重要圖紙並僅使用授權圖紙。",
about:"About & sources|О проекте и источники|Про проєкт і джерела|À propos et sources|Acerca de y fuentes|حول ومصادر|परिचय व स्रोत|ਜਾਣਕਾਰੀ ਤੇ ਸਰੋਤ|تعارف اور ذرائع|Tungkol at sources|关于与来源|關於與來源",
saved:"Saved on this device|Сохранено на устройстве|Збережено на пристрої|Enregistré sur l’appareil|Guardado en el dispositivo|تم الحفظ على الجهاز|डिवाइस पर सहेजा गया|ਡਿਵਾਈਸ ਉੱਤੇ ਸੰਭਾਲਿਆ|ڈیوائس پر محفوظ|Naka-save sa device|已保存在本机|已儲存在本機",
saving:"Saving…|Сохранение…|Збереження…|Enregistrement…|Guardando…|جارٍ الحفظ…|सहेज रहे हैं…|ਸੰਭਾਲ ਰਹੇ ਹਾਂ…|محفوظ ہو رہا ہے…|Sine-save…|正在保存…|正在儲存…",
failed:"Not saved — export PNG to keep your work.|Не сохранено — экспортируй PNG, чтобы не потерять работу.|Не збережено — експортуй PNG, щоб не втратити роботу.|Non enregistré — exportez le PNG.|No guardado — exporta PNG.|لم يتم الحفظ — صدّر PNG.|नहीं सहेजा — PNG निर्यात करें।|ਸੰਭਾਲਿਆ ਨਹੀਂ — PNG ਨਿਰਯਾਤ ਕਰੋ।|محفوظ نہیں — PNG برآمد کریں۔|Hindi na-save — i-export ang PNG.|未保存，请导出 PNG。|未儲存，請匯出 PNG。",
bad:"Image could not be opened. Try a PNG or JPEG under 30 MB.|Не удалось открыть изображение. Попробуй PNG или JPEG до 30 МБ.|Не вдалося відкрити зображення. Спробуй PNG або JPEG до 30 МБ.|Image illisible. Essayez PNG ou JPEG de moins de 30 Mo.|No se abrió. Prueba PNG o JPEG de menos de 30 MB.|تعذر فتح الصورة. جرّب PNG أو JPEG أقل من 30 MB.|चित्र नहीं खुला। 30 MB से कम PNG या JPEG आज़माएं।|ਚਿੱਤਰ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। 30 MB ਤੋਂ ਘੱਟ PNG ਜਾਂ JPEG ਵਰਤੋ।|تصویر نہیں کھلی۔ 30 MB سے کم PNG یا JPEG آزمائیں۔|Hindi mabuksan. Subukan ang PNG o JPEG na mas mababa sa 30 MB.|无法打开图片。请尝试小于 30 MB 的 PNG 或 JPEG。|無法開啟圖片。請嘗試小於 30 MB 的 PNG 或 JPEG。",
none:"No saved projects yet.|Пока нет сохранённых проектов.|Поки немає збережених проєктів.|Aucun projet enregistré.|No hay proyectos guardados.|لا مشاريع محفوظة.|कोई सहेजा प्रोजेक्ट नहीं।|ਕੋਈ ਸੰਭਾਲਿਆ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ।|کوئی محفوظ پروجیکٹ نہیں۔|Wala pang naka-save na proyekto.|暂无已保存项目。|尚無已儲存專案。",
del:"Delete|Удалить|Видалити|Supprimer|Eliminar|حذف|हटाएं|ਮਿਟਾਓ|حذف|Burahin|删除|刪除",
confirmDel:"Delete this saved project?|Удалить сохранённый проект?|Видалити збережений проєкт?|Supprimer ce projet ?|¿Eliminar este proyecto?|حذف هذا المشروع؟|यह प्रोजेक्ट हटाएं?|ਇਹ ਪ੍ਰੋਜੈਕਟ ਮਿਟਾਉਣਾ ਹੈ?|یہ پروجیکٹ حذف کریں؟|Burahin ang proyekto?|删除此项目？|刪除此專案？",
unsaved:"Your work is not saved. Continue without saving?|Работа не сохранена. Продолжить без сохранения?|Роботу не збережено. Продовжити без збереження?|Travail non enregistré. Continuer ?|Trabajo sin guardar. ¿Continuar?|لم يحفظ العمل. متابعة؟|काम नहीं सहेजा। जारी रखें?|ਕੰਮ ਸੰਭਾਲਿਆ ਨਹੀਂ। ਜਾਰੀ ਰੱਖਣਾ ਹੈ?|کام محفوظ نہیں۔ جاری رکھیں؟|Hindi na-save. Magpatuloy?|未保存，继续？|未儲存，繼續？",
label:"Enter a label, then tap the plan.|Введи подпись и коснись плана.|Введи підпис і торкнись плану.|Saisissez le texte puis touchez le plan.|Escribe y toca el plano.|أدخل نصاً ثم اضغط المخطط.|लेबल लिखें, फिर प्लान टैप करें।|ਲੇਬਲ ਲਿਖੋ, ਫਿਰ ਪਲਾਨ ਛੂਹੋ।|لیبل لکھیں پھر نقشے کو چھوئیں۔|Maglagay ng label at i-tap ang plano.|输入文字，然后点击图纸。|輸入文字，然後點擊圖紙。",
large:"Large image scaled to a maximum of 4096 pixels per side.|Большое изображение уменьшено: максимум 4096 пикселей по стороне.|Велике зображення зменшено: максимум 4096 пікселів на сторону.|Image réduite à 4096 pixels maximum par côté.|Imagen reducida a 4096 píxeles por lado.|تم تصغير الصورة إلى 4096 بكسل كحد أقصى للضلع.|बड़ी छवि अधिकतम 4096 पिक्सेल प्रति किनारे तक घटाई गई।|ਵੱਡਾ ਚਿੱਤਰ ਵੱਧ ਤੋਂ ਵੱਧ 4096 ਪਿਕਸਲ ਪ੍ਰਤੀ ਪਾਸਾ ਕੀਤਾ।|بڑی تصویر ہر طرف زیادہ سے زیادہ 4096 پکسل تک کم کی گئی۔|Pinaliit sa maximum na 4096 pixel bawat gilid.|大图已缩小至每边最多 4096 像素。|大圖已縮小至每邊最多 4096 像素。",
limit:"Project limit reached. Export or start a new project.|Достигнут лимит проекта. Экспортируй или создай новый.|Досягнуто ліміт проєкту. Експортуй або створи новий.|Limite atteinte. Exportez ou créez un projet.|Límite alcanzado. Exporta o crea otro proyecto.|تم بلوغ الحد. صدّر أو أنشئ مشروعاً.|सीमा पूरी। निर्यात करें या नया प्रोजेक्ट बनाएं।|ਸੀਮਾ ਪੂਰੀ। ਨਿਰਯਾਤ ਕਰੋ ਜਾਂ ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।|حد پوری۔ برآمد کریں یا نیا پروجیکٹ بنائیں۔|Naabot ang limit. I-export o gumawa ng bago.|已达项目上限，请导出或新建。|已達專案上限，請匯出或新建。"
};
let lang="en";try{lang=new URLSearchParams(location.search).get("lang")||localStorage.getItem("bas.language")||"en"}catch{}if(!langs.includes(lang))lang="en";
const T=k=>(words[k]||k).split("|")[langs.indexOf(lang)]||(words[k]||k).split("|")[0];
let statusKey="empty",statusError=false,extra="",project=null,bg=null,tool="pen",color="#e23d3d",width=5,scale=1,fitMode=true,draft=null,pointers=new Map(),gesture=null,busy=false,dirty=false,revision=0,saveTimer=0,queue=Promise.resolve();
function status(k,error=false,x=""){statusKey=k;statusError=error;extra=x;$("status").textContent=T(k)+(x?" · "+x:"");$("status").classList.toggle("error",error)}
function localize(){document.documentElement.lang=lang;document.documentElement.dir=["ar","ur"].includes(lang)?"rtl":"ltr";$("language").value=lang;document.querySelectorAll("[data-t]").forEach(n=>n.textContent=T(n.dataset.t));$("labelText").placeholder=T("label");$("home").href="index.html?lang="+encodeURIComponent(lang);$("about").href="about-project.html?lang="+encodeURIComponent(lang);status(statusKey,statusError,extra);list()}
$("language").onchange=()=>{lang=$("language").value;try{localStorage.setItem("bas.language",lang);const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(null,"",u)}catch{}localize()};
const database=new Promise((resolve,reject)=>{try{const req=indexedDB.open("mybas.fieldmarkup",1);req.onupgradeneeded=()=>{req.result.createObjectStore("projects",{keyPath:"id"})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error("blocked"))}catch(e){reject(e)}});database.catch(()=>{});
async function db(mode,fn){const d=await database;return new Promise((resolve,reject)=>{const tx=d.transaction("projects",mode);let request;try{request=fn(tx.objectStore("projects"))}catch(e){reject(e);return}tx.oncomplete=()=>resolve(request.result);tx.onerror=()=>reject(tx.error||request.error);tx.onabort=()=>reject(tx.error||Error("aborted"))})}
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
const clone=p=>({...p,marks:p.marks.slice(),undo:p.undo.slice(),redo:p.redo.slice()});
function rememberActive(v){try{if(v)localStorage.setItem("mybas.markup.active",v);else localStorage.removeItem("mybas.markup.active")}catch{}}
function saveNow(){clearTimeout(saveTimer);if(!project)return Promise.resolve(true);const snap=clone(project),rev=revision;snap.updated=Date.now();project.updated=snap.updated;status("saving");queue=queue.catch(()=>{}).then(async()=>{try{await db("readwrite",s=>s.put(snap));if(project?.id===snap.id&&revision===rev){dirty=false;status("saved")}return true}catch{if(project?.id===snap.id&&revision===rev){dirty=true;status("failed",true)}return false}});return queue}
function changed(immediate=true){dirty=true;revision++;status("saving");clearTimeout(saveTimer);if(immediate)saveNow();else saveTimer=setTimeout(saveNow,300)}
async function canSwitch(){if(!project||!dirty){await queue;return true}return await saveNow()||confirm(T("unsaved"))}
function controls(){const on=!!project;$("editor").hidden=!on;for(const n of ["save","export","name"])$(n).disabled=!on;$("undo").disabled=!project?.undo.length;$("redo").disabled=!project?.redo.length;$("clear").disabled=!project?.marks.length;document.querySelectorAll("[data-tool]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tool===tool)));document.querySelectorAll("[data-color]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===color)));$("textRow").hidden=tool!=="text";canvas.dataset.pan=String(tool==="pan");$("widthVal").textContent=width}
// A viewport-sized raster avoids huge GPU layers when a large photo is zoomed.
let offsetX=0,offsetY=0,viewW=0,viewH=0,dpr=1;
const MAX_ZOOM=8, MIN_PINCH=24, clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
function fitScale(){return Math.min(Math.max(1,view.clientWidth-24)/project.w,Math.max(1,view.clientHeight-24)/project.h,1)}
function localPoint(x,y){const r=view.getBoundingClientRect();return {x:x-r.left-view.clientLeft,y:y-r.top-view.clientTop}}
function imagePoint(x,y){return {x:(x-offsetX)/scale,y:(y-offsetY)/scale}}
function inImage(p){const q=imagePoint(p.x,p.y);return q.x>=0&&q.y>=0&&q.x<=project.w&&q.y<=project.h}
function syncSurface(){
  viewW=view.clientWidth;viewH=view.clientHeight;dpr=Math.min(window.devicePixelRatio||1,2);
  const w=Math.max(1,Math.round(viewW*dpr)),h=Math.max(1,Math.round(viewH*dpr));
  if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
}
function setPosition(x,y){
  if(!project||!Number.isFinite(x)||!Number.isFinite(y))return;
  syncSurface();
  const w=project.w*scale,h=project.h*scale;
  if(fitMode){offsetX=(viewW-w)/2;offsetY=(viewH-h)/2}
  else{
    const bx=Math.min(viewW/2,w/2),by=Math.min(viewH/2,h/2);
    offsetX=clamp(x,bx-w,viewW-bx);offsetY=clamp(y,by-h,viewH-by);
  }
  const pct=Math.round(scale/fitScale()*100);
  $("zoomValue").textContent=pct+"%";$("minus").disabled=fitMode;$("plus").disabled=pct>=MAX_ZOOM*100;
  // Expose the logical image bounds for diagnostics and browser regression tests.
  Object.assign(view.dataset,{imageX:String(offsetX),imageY:String(offsetY),imageWidth:String(w),imageHeight:String(h),zoom:String(pct)});
  scheduleRender()
}
function fit(){if(!project)return;fitMode=true;scale=fitScale();setPosition(0,0)}
function zoomAt(next,anchor,x,y){
  if(!project||!Number.isFinite(next))return;
  const min=fitScale();scale=clamp(next,min,min*MAX_ZOOM);
  fitMode=scale<=min+1e-7;setPosition(x-anchor.x*scale,y-anchor.y*scale);
}
function zoom(next,cx=view.clientWidth/2,cy=view.clientHeight/2){if(!project)return;zoomAt(next,imagePoint(cx,cy),cx,cy)}
function resizeView(){if(!project||pointers.size)return;if(viewW===view.clientWidth&&viewH===view.clientHeight)return;if(fitMode){fit();return}const anchor=imagePoint(viewW/2,viewH/2);zoomAt(scale,anchor,view.clientWidth/2,view.clientHeight/2)}
function loadImage(blob){return new Promise((resolve,reject)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);resolve(im)};im.onerror=()=>{URL.revokeObjectURL(u);reject(Error("decode"))};im.src=u})}
const blobOf=c=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error("encode")),"image/png"));
async function normalize(file){if(!file||file.size>30*1024*1024||!/^image\//.test(file.type)&&!/\.(png|jpe?g|webp|heic|heif|avif)$/i.test(file.name||""))throw Error("file");const im=await loadImage(file),w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw Error("size");const ratio=Math.min(1,4096/Math.max(w,h),Math.sqrt(12000000/(w*h)));const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*ratio));c.height=Math.max(1,Math.round(h*ratio));const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return {blob:await blobOf(c),w:c.width,h:c.height,scaled:ratio<1}}
function fresh(name,w,h,blob=null){return {id:id(),name,w,h,blob,marks:[],undo:[],redo:[],favorite:false,updated:Date.now()}}
async function open(p,isNew=false){const image=p.blob?await loadImage(p.blob):null;project=p;bg=image;dirty=false;revision++;resetInteraction();$("name").value=p.name;rememberActive(p.id);controls();fit();render();status(isNew?"saving":"saved")}
async function create(file){if(busy)return;busy=true;try{if(!await canSwitch())return;let p,scaled=false;if(file){const n=await normalize(file);scaled=n.scaled;p=fresh((file.name||T("name")).replace(/\.[^.]+$/,"").slice(0,100)||T("name"),n.w,n.h,n.blob)}else p=fresh(T("blank"),1600,1000);await open(p,true);dirty=true;revision++;const ok=await saveNow();busy=false;if(ok&&scaled)status("saved",false,T("large"));await list()}catch{status("bad",true)}finally{busy=false}}
function paintMark(m,ctx=canvas.getContext("2d")){const p=m.points,a=p[0],b=p[p.length-1];ctx.save();ctx.strokeStyle=m.color;ctx.fillStyle=m.color;ctx.lineWidth=m.width;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();if(m.type==="text"){ctx.font="700 "+m.font+"px system-ui, sans-serif";ctx.textBaseline="top";ctx.fillText(m.text,a.x,a.y);ctx.restore();return}if(m.type==="highlight"){ctx.globalAlpha=.30;ctx.lineWidth=m.width*3}if(m.type==="pen"||m.type==="highlight"){ctx.moveTo(a.x,a.y);if(p.length===1){ctx.lineTo(a.x+.01,a.y+.01)}else for(let i=1;i<p.length;i++)ctx.lineTo(p[i].x,p[i].y)}else if(m.type==="rect"){ctx.rect(a.x,a.y,b.x-a.x,b.y-a.y)}else if(m.type==="ellipse"){ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.max(.1,Math.abs(b.x-a.x)/2),Math.max(.1,Math.abs(b.y-a.y)/2),0,0,Math.PI*2)}else{ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);if(m.type==="arrow"){const angle=Math.atan2(b.y-a.y,b.x-a.x),len=Math.min(Math.hypot(b.x-a.x,b.y-a.y)*.6,Math.max(m.width*4,12));ctx.moveTo(b.x-len*Math.cos(angle-.48),b.y-len*Math.sin(angle-.48));ctx.lineTo(b.x,b.y);ctx.lineTo(b.x-len*Math.cos(angle+.48),b.y-len*Math.sin(angle+.48))}}ctx.stroke();ctx.restore()}
let frame=0;
function scheduleRender(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;render()})}
function paintProject(g,withDraft=false){
  g.save();g.beginPath();g.rect(0,0,project.w,project.h);g.clip();
  g.fillStyle="#fff";g.fillRect(0,0,project.w,project.h);
  if(bg)g.drawImage(bg,0,0,project.w,project.h);
  for(const m of project.marks)paintMark(m,g);
  if(withDraft&&draft)paintMark(draft,g);g.restore()
}
function render(){
  if(!project)return;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*offsetX,dpr*offsetY);
  paintProject(ctx,true);ctx.setTransform(1,0,0,1,0,0)
}
function apply(op,reverse=false){if(op.kind==="add"){if(reverse)project.marks.splice(op.index,1);else project.marks.splice(op.index,0,op.mark)}else if(op.kind==="remove"){if(reverse)project.marks.splice(op.index,0,op.mark);else project.marks.splice(op.index,1)}else if(op.kind==="clear"){project.marks=reverse?op.marks.slice():[]}}
function commit(op){apply(op);project.undo.push(op);if(project.undo.length>40)project.undo.shift();project.redo=[];render();controls();changed()}
function addMark(m){if(project.marks.length>=500){status("limit",true);return}commit({kind:"add",index:project.marks.length,mark:m})}
function undo(){if(!project?.undo.length)return;const op=project.undo.pop();apply(op,true);project.redo.push(op);render();controls();changed()}
function redo(){if(!project?.redo.length)return;const op=project.redo.pop();apply(op);project.undo.push(op);render();controls();changed()}
function distSeg(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/d)):0;return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
function hit(m,p){const a=m.points[0],b=m.points[m.points.length-1],tol=12/scale+m.width*(m.type==="highlight"?1.5:.5);if(m.type==="text"){ctx.save();ctx.font="700 "+m.font+"px system-ui, sans-serif";const w=ctx.measureText(m.text).width;ctx.restore();return p.x>=a.x-tol&&p.x<=a.x+w+tol&&p.y>=a.y-tol&&p.y<=a.y+m.font+tol}if(m.type==="rect"){const c={x:a.x,y:b.y},d={x:b.x,y:a.y};return Math.min(distSeg(p,a,c),distSeg(p,c,b),distSeg(p,b,d),distSeg(p,d,a))<=tol}if(m.type==="ellipse"){const rx=Math.max(.1,Math.abs(b.x-a.x)/2),ry=Math.max(.1,Math.abs(b.y-a.y)/2);return Math.abs(Math.hypot((p.x-(a.x+b.x)/2)/rx,(p.y-(a.y+b.y)/2)/ry)-1)*Math.min(rx,ry)<=tol}if(m.type==="arrow"&&Math.hypot(p.x-b.x,p.y-b.y)<=tol+m.width*4)return true;if(m.points.length===1)return distSeg(p,a,a)<=tol;return m.points.slice(1).some((q,i)=>distSeg(p,m.points[i],q)<=tol)}
function eraseAt(p){for(let i=project.marks.length-1;i>=0;i--)if(hit(project.marks[i],p)){commit({kind:"remove",index:i,mark:project.marks[i]});return}}
// Touch snapshots are authoritative on iOS; never combine touch with pointer events.
function preventNativeGesture(e){if(project&&e.cancelable)e.preventDefault()}
for(const type of ["gesturestart","gesturechange","gestureend","contextmenu"])view.addEventListener(type,preventNativeGesture,{passive:false,capture:true});
function point(p){const q=imagePoint(p.x,p.y);return {x:clamp(q.x,0,project.w),y:clamp(q.y,0,project.h)}}
let holdTimer=0,inputKind=null,mouseId=null;
function stopHold(){clearTimeout(holdTimer);holdTimer=0}
function moving(on){view.dataset.moving=String(on)}
function resetInteraction(){stopHold();draft=null;pointers.clear();gesture=null;inputKind=null;mouseId=null;moving(false);scheduleRender()}
function pinch(){const [a,b]=[...pointers.values()];return {distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function startPan(p){stopHold();draft=null;gesture={type:"pan",x:p.x,y:p.y,left:offsetX,top:offsetY};moving(true);scheduleRender()}
function startPinch(){stopHold();draft=null;gesture={type:"pinch",last:pinch()};moving(true);scheduleRender()}
function tapAction(mode,p){if(mode==="erase"){eraseAt(p);return}const t=$("labelText").value.trim();if(!t){status("label");$("labelText").focus();return}addMark({type:"text",color,width:width/scale,font:Math.max(14,width*4)/scale,text:t,points:[p]})}
function beginSingle(p,touch){
  if(tool==="pan"||!inImage(p)){startPan(p);return}
  gesture={type:tool==="erase"||tool==="text"?"tap":"draw",mode:tool,x:p.x,y:p.y,moved:false};
  if(gesture.type==="draw"){draft={type:tool,color,width:width/scale,points:[point(p)]};scheduleRender()}
  if(touch&&!fitMode){
    const g=gesture;holdTimer=setTimeout(()=>{if(gesture===g&&!g.moved&&pointers.size===1)startPan([...pointers.values()][0])},750)
  }
}
function moveSingle(p){
  if(gesture?.type==="pan"){setPosition(gesture.left+p.x-gesture.x,gesture.top+p.y-gesture.y);return}
  if(!gesture)return;
  if(Math.hypot(p.x-gesture.x,p.y-gesture.y)>7){gesture.moved=true;stopHold()}
  if(!draft)return;const q=point(p);
  if(["pen","highlight"].includes(draft.type)){const last=draft.points[draft.points.length-1];if(draft.points.length<2500&&Math.hypot(q.x-last.x,q.y-last.y)>=.8/scale)draft.points.push(q)}else draft.points=[draft.points[0],q];
  scheduleRender()
}
function movePinch(){
  const q=pinch(),last=gesture.last;
  // Rebase on every complete snapshot, including at the zoom limits; no accumulated overshoot.
  const ratio=q.distance>=MIN_PINCH&&last.distance>=MIN_PINCH?q.distance/last.distance:1;
  const anchor=imagePoint(last.x,last.y);zoomAt(scale*ratio,anchor,q.x,q.y);gesture.last=q
}
function finishSingle(p){
  const g=gesture;stopHold();
  if(g?.type==="draw"&&draft){const q=point(p);if(!["pen","highlight"].includes(draft.type))draft.points=[draft.points[0],q];else if(draft.points.length<2500)draft.points.push(q);const m=draft;draft=null;addMark(m)}
  else if(g?.type==="tap"&&!g.moved)tapAction(g.mode,point(p));
  resetInteraction()
}
function syncTouches(e){
  const next=new Map();for(const t of e.touches){if(pointers.has(t.identifier)||view.contains(t.target))next.set(t.identifier,localPoint(t.clientX,t.clientY))}
  const same=next.size===pointers.size&&[...next.keys()].every(k=>pointers.has(k));
  pointers.clear();for(const [k,p] of next)pointers.set(k,p);
  return same
}
function touchStart(e){
  if(!project)return;preventNativeGesture(e);if(busy)return;
  if(inputKind!=="touch"){resetInteraction();inputKind="touch"}
  syncTouches(e);
  if(pointers.size===1){stopHold();draft=null;gesture=null;moving(false);beginSingle([...pointers.values()][0],true)}
  else if(pointers.size===2)startPinch();
  else if(pointers.size>2){stopHold();draft=null;gesture={type:"blocked"};moving(true);scheduleRender()}
}
function touchMove(e){
  if(!project)return;preventNativeGesture(e);
  if(inputKind!=="touch")return;
  const same=syncTouches(e);
  if(pointers.size===2){if(!same||gesture?.type!=="pinch")startPinch();else movePinch()}
  else if(pointers.size===1){const p=[...pointers.values()][0];if(!same||gesture?.type==="pinch"||gesture?.type==="blocked")startPan(p);else moveSingle(p)}
  else if(!pointers.size)resetInteraction();
  else{stopHold();draft=null;gesture={type:"blocked"};scheduleRender()}
}
function touchEnd(e){
  if(project)preventNativeGesture(e);if(inputKind!=="touch")return;
  const was=pointers.size,g=gesture;syncTouches(e);
  if(!pointers.size){
    if(was===1&&(g?.type==="draw"||g?.type==="tap")&&e.changedTouches.length){const t=e.changedTouches[0];finishSingle(localPoint(t.clientX,t.clientY))}
    else resetInteraction()
  }else if(pointers.size===1)startPan([...pointers.values()][0]);
  else if(pointers.size===2)startPinch();
}
view.addEventListener("touchstart",touchStart,{passive:false});
view.addEventListener("touchmove",touchMove,{passive:false});
view.addEventListener("touchend",touchEnd,{passive:false});
view.addEventListener("touchcancel",e=>{preventNativeGesture(e);resetInteraction()},{passive:false});
view.addEventListener("pointerdown",e=>{
  if(e.pointerType==="touch"||inputKind==="touch"||!project||busy||e.button!==0)return;
  e.preventDefault();resetInteraction();inputKind="mouse";mouseId=e.pointerId;
  const p=localPoint(e.clientX,e.clientY);pointers.set(mouseId,p);try{view.setPointerCapture(mouseId)}catch{}beginSingle(p,false)
});
view.addEventListener("pointermove",e=>{if(inputKind!=="mouse"||e.pointerId!==mouseId)return;if(e.buttons===0){resetInteraction();return}e.preventDefault();const p=localPoint(e.clientX,e.clientY);pointers.set(mouseId,p);moveSingle(p)});
view.addEventListener("pointerup",e=>{if(inputKind==="mouse"&&e.pointerId===mouseId)finishSingle(localPoint(e.clientX,e.clientY))});
for(const type of ["pointercancel","lostpointercapture"])view.addEventListener(type,e=>{if(inputKind==="mouse"&&e.pointerId===mouseId)resetInteraction()});
window.addEventListener("blur",resetInteraction);window.addEventListener("pagehide",resetInteraction);document.addEventListener("visibilitychange",()=>{if(document.hidden)resetInteraction()});
view.addEventListener("wheel",e=>{if(!project||pointers.size||!(e.ctrlKey||e.metaKey))return;e.preventDefault();const p=localPoint(e.clientX,e.clientY);zoom(scale*Math.exp(-clamp(e.deltaY,-100,100)*.01),p.x,p.y)},{passive:false});
document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{resetInteraction();tool=b.dataset.tool;controls()});document.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{color=b.dataset.color;controls()});$("width").oninput=()=>{width=Number($("width").value);controls()};$("undo").onclick=undo;$("redo").onclick=redo;$("clear").onclick=()=>{if(project?.marks.length&&confirm(T("clear")+"?"))commit({kind:"clear",marks:project.marks.slice()})};$("minus").onclick=()=>{resetInteraction();zoom(scale/1.3)};$("plus").onclick=()=>{resetInteraction();zoom(scale*1.3)};$("fit").onclick=()=>{resetInteraction();fit()};window.addEventListener("resize",resizeView);
$("upload").onclick=()=>$("file").click();$("file").onchange=()=>{const file=$("file").files[0];$("file").value="";if(file)create(file)};$("blank").onclick=()=>create(null);$("name").oninput=()=>{if(project){project.name=$("name").value.slice(0,100);changed(false)}};$("name").onblur=()=>{if(project)(dirty?saveNow():queue).then(list)};$("save").onclick=()=>saveNow().then(list);$("refresh").onclick=list;
document.addEventListener("paste",e=>{if(["INPUT","TEXTAREA"].includes(document.activeElement?.tagName))return;const f=[...(e.clipboardData?.items||[])].find(i=>i.type.startsWith("image/"))?.getAsFile();if(f){e.preventDefault();create(f)}});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&dirty)saveNow()});window.addEventListener("pagehide",()=>{if(dirty)saveNow()});
$("export").onclick=async()=>{if(!project)return;try{const out=document.createElement("canvas");out.width=project.w;out.height=project.h;paintProject(out.getContext("2d"));const name=(project.name||"markup").replace(/[\\/:*?"<>|]/g,"_");const png=await blobOf(out);out.width=out.height=1;const u=URL.createObjectURL(png),a=document.createElement("a");a.href=u;a.download=name+".png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}catch{status("failed",true)}};
let renameId=null;
const renameDialog=$("renameDialog"),renameInput=$("renameValue");
function openRename(p){if(busy)return;renameId=p.id;renameInput.value=project?.id===p.id?project.name:p.name;renameDialog.showModal();renameInput.focus();renameInput.select()}
renameDialog.addEventListener("close",()=>{renameId=null});
$("renameCancel").onclick=()=>renameDialog.close();
$("renameForm").onsubmit=async e=>{
  e.preventDefault();const name=renameInput.value.trim(),pid=renameId;
  if(!name||!pid||busy)return;
  if(await updateProjectMeta(pid,{name})){renameDialog.close()}
};
async function updateProjectMeta(pid,patch){
  if(busy)return false;busy=true;
  try{
    if(project?.id===pid){
      Object.assign(project,patch);
      if("name" in patch)$("name").value=project.name;
      dirty=true;revision++;
      if(!await saveNow())return false;
    }else{
      await queue;
      const d=await database;
      await new Promise((resolve,reject)=>{
        const tx=d.transaction("projects","readwrite"),store=tx.objectStore("projects"),req=store.get(pid);
        req.onsuccess=()=>{const p=req.result;if(!p){tx.abort();return}store.put({...p,...patch})};
        tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error("Missing project"));
      });
      if(!dirty)status("saved");
    }
    await list();return true;
  }catch{status("failed",true);return false}finally{busy=false}
}
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
function action(cls,icon,label){const b=make("button",cls);b.type="button";b.setAttribute("aria-label",label);b.title=label;const i=make("span","projectIcon",icon);i.setAttribute("aria-hidden","true");b.append(i);return b}
async function list(){
  const root=$("library");
  try{
    const projects=await db("readonly",s=>s.getAll());root.replaceChildren();
    projects.sort((a,b)=>Number(!!b.favorite)-Number(!!a.favorite)||b.updated-a.updated);
    for(const p of projects){
      const active=project?.id===p.id,row=make("div","saved"),b=make("button","open"),small=make("small"),tools=make("div","savedActions");
      row.dataset.projectId=p.id;row.dataset.favorite=String(!!p.favorite);row.dataset.active=String(active);
      b.type="button";b.append(make("span","projectTitle",p.name||T("name")));
      if(active)b.append(make("span","activeProject",T("activeProject")));
      small.textContent=new Date(p.updated).toLocaleString(lang)+" · "+p.w+" × "+p.h+" · "+p.marks.length;b.append(small);
      b.onclick=async()=>{if(busy||p.id===project?.id)return;busy=true;try{if(await canSwitch()){const latest=await db("readonly",s=>s.get(p.id));if(latest)await open(latest);await list()}}catch{status("failed",true)}finally{busy=false}};
      const star=action("favorite",p.favorite?"★":"☆",T(p.favorite?"unfavorite":"favorite"));
      star.setAttribute("aria-pressed",String(!!p.favorite));star.onclick=()=>updateProjectMeta(p.id,{favorite:!p.favorite});
      const rename=action("rename","✎",T("rename"));rename.onclick=()=>openRename(p);
      const del=action("delete","×",T("del"));del.onclick=async()=>{if(busy||!confirm(T("confirmDel")))return;busy=true;try{if(project?.id===p.id){clearTimeout(saveTimer);await queue;project=null;bg=null;resetInteraction();dirty=false;rememberActive(null);$("name").value="";controls();status("empty")}await db("readwrite",s=>s.delete(p.id));await list()}catch{status("failed",true)}finally{busy=false}};
      tools.append(star,rename,del);row.append(b,tools);root.append(row)
    }
    if(!projects.length)root.textContent=T("none");
  }catch{root.textContent=T("failed")}
}
async function init(){localize();controls();try{const key=localStorage.getItem("mybas.markup.active");if(key){const p=await db("readonly",s=>s.get(key));if(p)await open(p)}}catch{}await list()}
init();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();