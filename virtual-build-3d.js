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
unavailable:"3D unavailable. Use the worksite explorer or reconnect and retry.|3D недоступно. Используйте схему стройплощадки или подключитесь к интернету и повторите.|3D недоступне. Використайте схему будмайданчика або підключіться до інтернету.|3D indisponible. Utilisez le schéma du chantier ou réessayez en ligne.|3D no disponible. Usa el esquema de obra o vuelve a conectar.|3D غير متاح. استخدم مخطط الموقع أو أعد الاتصال.|3D उपलब्ध नहीं है। निर्माण स्थल का चित्र देखें या फिर कनेक्ट करें।|3D ਉਪਲਬਧ ਨਹੀਂ। ਸਾਈਟ ਦੀ ਸਕੀਮ ਵਰਤੋ ਜਾਂ ਮੁੜ ਜੁੜੋ।|3D دستیاب نہیں۔ سائٹ کا خاکہ استعمال کریں یا دوبارہ جڑیں۔|Hindi available ang 3D. Gamitin ang diagram ng worksite.|3D 不可用。请使用施工现场示意图或重新连接。|3D 不可用。請使用施工現場示意圖或重新連線。",
hint:"Drag to orbit; pinch or scroll to zoom. Select two neighboring points to add a cable segment.|Вращайте одним пальцем, масштабируйте двумя. Выберите две соседние точки для участка кабеля.|Обертайте одним пальцем, масштабуйте двома. Виберіть дві сусідні точки для ділянки кабелю.|Glissez pour tourner, pincez pour zoomer. Sélectionnez deux points voisins.|Arrastra para girar, pellizca para ampliar. Elige dos puntos vecinos.|اسحب للتدوير وقرب بإصبعين. اختر نقطتين متجاورتين.|घुमाने के लिए खींचें, ज़ूम करें। दो पास के बिंदु चुनें।|ਘੁਮਾਉਣ ਲਈ ਖਿੱਚੋ, ਜ਼ੂਮ ਕਰੋ। ਦੋ ਨੇੜਲੇ ਬਿੰਦੂ ਚੁਣੋ।|گھمانے کے لیے کھینچیں، زوم کریں۔ دو قریبی نقاط چنیں۔|I-drag para umikot, pinch para zoom. Pumili ng dalawang magkatabing punto.|拖动旋转，双指缩放。选择两个相邻点。|拖動旋轉，雙指縮放。選擇兩個相鄰點。",
adjacent:"Choose a neighboring point.|Выберите соседнюю точку.|Виберіть сусідню точку.|Choisissez un point voisin.|Elige un punto vecino.|اختر نقطة مجاورة.|पास का बिंदु चुनें।|ਨੇੜਲਾ ਬਿੰਦੂ ਚੁਣੋ।|قریبی نقطہ چنیں۔|Pumili ng katabing punto.|请选择相邻点。|請選擇相鄰點。",
mount:"Choose a wall mounting point.|Выберите точку на стене.|Виберіть точку на стіні.|Choisissez un point mural.|Elige un punto de pared.|اختر نقطة على الجدار.|दीवार का बिंदु चुनें।|ਕੰਧ ਦਾ ਬਿੰਦੂ ਚੁਣੋ।|دیوار کا نقطہ چنیں۔|Pumili ng punto sa pader.|请选择墙面安装点。|請選擇牆面安裝點。",
progress:"Practice items|Элементы монтажа|Елементи монтажу|Éléments posés|Elementos instalados|عناصر التدريب|अभ्यास वस्तुएँ|ਅਭਿਆਸ ਆਈਟਮਾਂ|مشق کے اجزا|Mga practice item|练习项目|練習項目"};
Object.assign(rows,{
emt:"EMT conduit|Труба EMT|Труба EMT|Tube EMT|Tubo EMT|أنبوب EMT|EMT पाइप|EMT ਪਾਈਪ|EMT پائپ|EMT conduit|EMT 导管|EMT 導管",
tray:"Cable tray|Кабельный лоток (Cable tray)|Кабельний лоток (Cable tray)|Chemin de câbles|Bandeja de cables|حامل الكابلات|केबल ट्रे|ਕੇਬਲ ਟਰੇ|کیبل ٹرے|Cable tray|电缆桥架|電纜橋架",
drill:"Mark drill point|Разметить отверстие (Drill)|Позначити отвір (Drill)|Marquer perçage|Marcar perforación|تحديد نقطة الحفر|ड्रिल बिंदु चिह्नित करें|ਡ੍ਰਿਲ ਬਿੰਦੂ ਨਿਸ਼ਾਨ ਲਗਾਓ|ڈرل کا نشان|Markahan ang butas|标记钻孔点|標記鑽孔點",
sensor:"Mount sensor|Монтаж датчика (Sensor)|Монтаж датчика (Sensor)|Poser capteur|Montar sensor|تركيب مستشعر|सेंसर लगाएँ|ਸੈਂਸਰ ਲਗਾਓ|سینسر لگائیں|Mount sensor|安装传感器|安裝感測器",
front:"Front view|Вид спереди|Вид спереду|Vue de face|Vista frontal|منظر أمامي|सामने का दृश्य|ਸਾਹਮਣੇ ਦਾ ਦ੍ਰਿਸ਼|سامنے کا منظر|Front view|正视图|正視圖",
top:"Top view|Вид сверху|Вид зверху|Vue de dessus|Vista superior|منظر علوي|ऊपर का दृश्य|ਉੱਪਰਲਾ ਦ੍ਰਿਸ਼|اوپر کا منظر|Top view|顶视图|頂視圖",
expand:"Expand workspace|Развернуть рабочую зону|Розгорнути робочу зону|Agrandir espace|Ampliar área|توسيع مساحة العمل|कार्य क्षेत्र बढ़ाएँ|ਕਾਰਜ ਖੇਤਰ ਵਧਾਓ|جگہ وسیع کریں|Palawakin ang workspace|展开工作区|展開工作區",
compact:"Exit expanded view|Свернуть рабочую зону|Згорнути робочу зону|Réduire espace|Reducir área|تصغير مساحة العمل|कार्य क्षेत्र छोटा करें|ਕਾਰਜ ਖੇਤਰ ਘਟਾਓ|جگہ مختصر کریں|Ibalik ang workspace|退出展开视图|退出展開視圖",
save:"Save practice|Сохранить монтаж|Зберегти монтаж|Enregistrer exercice|Guardar práctica|حفظ التدريب|अभ्यास सहेजें|ਅਭਿਆਸ ਸੰਭਾਲੋ|مشق محفوظ کریں|I-save ang pagsasanay|保存练习|儲存練習",
restore:"Restore practice|Восстановить монтаж|Відновити монтаж|Restaurer exercice|Restaurar práctica|استعادة التدريب|अभ्यास पुनर्स्थापित करें|ਅਭਿਆਸ ਮੁੜ ਲਿਆਓ|مشق بحال کریں|Ibalik ang pagsasanay|恢复练习|還原練習",
saved:"Saved on this device.|Сохранено на этом устройстве.|Збережено на цьому пристрої.|Enregistré sur cet appareil.|Guardado en este dispositivo.|تم الحفظ على هذا الجهاز.|इस डिवाइस पर सहेजा गया।|ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਸੰਭਾਲਿਆ।|اس آلے پر محفوظ ہوا۔|Naka-save sa device na ito.|已保存在此设备。|已儲存在此裝置。",
nosave:"No saved practice for this room.|Нет сохранённого монтажа для этого помещения.|Немає збереженого монтажу для цієї кімнати.|Aucun exercice enregistré ici.|No hay práctica guardada aquí.|لا يوجد تدريب محفوظ لهذه الغرفة.|इस कमरे के लिए अभ्यास नहीं मिला।|ਇਸ ਕਮਰੇ ਲਈ ਅਭਿਆਸ ਨਹੀਂ ਮਿਲਿਆ।|اس کمرے کی محفوظ مشق نہیں ملی۔|Walang naka-save para sa silid na ito.|此房间没有保存的练习。|此房間沒有儲存的練習。",
storage:"Local storage unavailable.|Локальное сохранение недоступно.|Локальне збереження недоступне.|Stockage local indisponible.|Almacenamiento local no disponible.|التخزين المحلي غير متاح.|स्थानीय भंडारण उपलब्ध नहीं है।|ਸਥਾਨਕ ਸਟੋਰੇਜ ਉਪਲਬਧ ਨਹੀਂ।|مقامی اسٹوریج دستیاب نہیں۔|Hindi available ang local storage.|本地存储不可用。|本機儲存不可用。",
length:"Route length (model units)|Длина трассы (единицы модели)|Довжина траси (одиниці моделі)|Longueur (unités du modèle)|Longitud (unidades del modelo)|طول المسار (وحدات النموذج)|मार्ग लंबाई (मॉडल इकाइयाँ)|ਰੂਟ ਲੰਬਾਈ (ਮਾਡਲ ਇਕਾਈਆਂ)|راستے کی لمبائی (ماڈل یونٹ)|Haba (model units)|路径长度（模型单位）|路徑長度（模型單位）"
});
Object.assign(rows,{
overview:"Building designer|Конструктор здания (Building Designer)|Конструктор будівлі (Building Designer)|Concepteur de bâtiment|Diseñador de edificios|مصمم المباني|भवन डिज़ाइनर|ਇਮਾਰਤ ਡਿਜ਼ਾਈਨਰ|عمارت ڈیزائنر|Building designer|建筑设计器|建築設計器",
room:"Return to room|Вернуться к монтажу|Повернутися до монтажу|Retour à la pièce|Volver a la sala|العودة إلى الغرفة|कमरे में लौटें|ਕਮਰੇ ਵਿੱਚ ਵਾਪਸ|کمرے میں واپس|Bumalik sa silid|返回房间|返回房間",
floors:"Floors|Этажи (Floors)|Поверхи (Floors)|Étages|Pisos|الطوابق|मंज़िलें|ਮੰਜ਼ਿਲਾਂ|منزلیں|Mga palapag|楼层数|樓層數",
buildingWidth:"Width (m)|Ширина (м)|Ширина (м)|Largeur (m)|Ancho (m)|العرض (م)|चौड़ाई (मी)|ਚੌੜਾਈ (ਮੀ)|چوڑائی (م)|Lapad (m)|宽度（米）|寬度（米）",
buildingDepth:"Depth (m)|Глубина (м)|Глибина (м)|Profondeur (m)|Fondo (m)|العمق (م)|गहराई (मी)|ਡੂੰਘਾਈ (ਮੀ)|گہرائی (م)|Lalim (m)|进深（米）|進深（米）",
floorHeight:"Floor height (m)|Высота этажа (м)|Висота поверху (м)|Hauteur d’étage (m)|Altura de piso (m)|ارتفاع الطابق (م)|मंज़िल की ऊँचाई (मी)|ਮੰਜ਼ਿਲ ਦੀ ਉਚਾਈ (ਮੀ)|منزل کی اونچائی (م)|Taas ng palapag (m)|层高（米）|層高（米）",
buildingHeight:"Total height (m)|Высота здания (м)|Висота будівлі (м)|Hauteur totale (m)|Altura total (m)|الارتفاع الكلي (م)|कुल ऊँचाई (मी)|ਕੁੱਲ ਉਚਾਈ (ਮੀ)|کل اونچائی (م)|Kabuuang taas (m)|总高度（米）|總高度（米）",
buildingHint:"Concept model only. Change dimensions live; orbit and zoom. The room is a separate practice model.|Концептуальная модель. Меняйте размеры, вращайте и масштабируйте. Монтажная комната пока отдельная модель.|Концептуальна модель. Змінюйте розміри, обертайте й масштабуйте. Монтажна кімната поки окрема модель.|Modèle conceptuel. Modifiez les dimensions en direct. La pièce est un modèle distinct.|Modelo conceptual. Cambia las dimensiones en vivo. La sala es un modelo separado.|نموذج تصوري. غيّر الأبعاد مباشرة. غرفة التدريب نموذج منفصل.|अवधारणा मॉडल। आयाम बदलें। अभ्यास कक्ष अलग मॉडल है।|ਸੰਕਲਪ ਮਾਡਲ। ਆਕਾਰ ਬਦਲੋ। ਅਭਿਆਸ ਕਮਰਾ ਵੱਖਰਾ ਹੈ।|تصوری ماڈل۔ ابعاد بدلیں۔ مشق کا کمرہ الگ ہے۔|Konseptong modelo. Baguhin ang sukat. Hiwalay ang silid ng pagsasanay.|概念模型。实时修改尺寸、旋转及缩放。练习房间为独立模型。|概念模型。即時修改尺寸、旋轉及縮放。練習房間為獨立模型。"
});
Object.assign(rows,{
floorSelect:"Select floor|Выбрать этаж|Вибрати поверх|Choisir l’étage|Elegir piso|اختر الطابق|मंज़िल चुनें|ਮੰਜ਼ਿਲ ਚੁਣੋ|منزل منتخب کریں|Pumili ng palapag|选择楼层|選擇樓層",
floorLabel:"Floor|Этаж|Поверх|Étage|Piso|طابق|मंज़िल|ਮੰਜ਼ਿਲ|منزل|Palapag|楼层|樓層",
cutaway:"Explore selected floor|Посмотреть выбранный этаж|Переглянути вибраний поверх|Explorer l’étage|Explorar el piso|استكشف الطابق|मंज़िल देखें|ਮੰਜ਼ਿਲ ਵੇਖੋ|منزل دیکھیں|Tingnan ang palapag|查看选定楼层|查看選定樓層",
whole:"Show whole building|Показать всё здание|Показати всю будівлю|Voir tout le bâtiment|Ver edificio completo|عرض المبنى كاملاً|पूरा भवन दिखाएँ|ਪੂਰੀ ਇਮਾਰਤ ਦਿਖਾਓ|پوری عمارت دکھائیں|Ipakita ang buong gusali|显示整栋建筑|顯示整棟建築",
guide:"1. Set dimensions · 2. Choose a floor · 3. Explore its layout|1. Задайте размеры · 2. Выберите этаж · 3. Осмотрите планировку|1. Задайте розміри · 2. Виберіть поверх · 3. Огляньте планування|1. Dimensions · 2. Étage · 3. Explorer|1. Dimensiones · 2. Piso · 3. Explorar|١. الأبعاد · ٢. الطابق · ٣. الاستكشاف|1. आयाम · 2. मंज़िल · 3. देखें|1. ਆਕਾਰ · 2. ਮੰਜ਼ਿਲ · 3. ਵੇਖੋ|۱. ابعاد · ۲. منزل · ۳. دیکھیں|1. Sukat · 2. Palapag · 3. Suriin|1. 设置尺寸 · 2. 选择楼层 · 3. 查看布局|1. 設定尺寸 · 2. 選擇樓層 · 3. 查看配置",
layoutNote:"Illustrative open floor with corridor and service core; not an engineered plan.|Условный этаж с коридором и техническим ядром; не инженерный проект.|Умовний поверх із коридором і технічним ядром; не інженерний проєкт.|Étage indicatif avec couloir et noyau technique, non technique.|Piso ilustrativo con pasillo y núcleo técnico; no es un plano de ingeniería.|طابق توضيحي مع ممر ونواة خدمات؛ ليس مخططاً هندسياً.|गलियारे और सेवा केंद्र वाला उदाहरण; इंजीनियरिंग योजना नहीं।|ਗਲਿਆਰੇ ਅਤੇ ਸੇਵਾ ਕੇਂਦਰ ਵਾਲੀ ਉਦਾਹਰਨ; ਇੰਜੀਨੀਅਰਿੰਗ ਯੋਜਨਾ ਨਹੀਂ।|راہداری اور سروس مرکز کی مثال؛ انجینئرنگ پلان نہیں۔|Halimbawang palapag na may corridor at service core; hindi engineering plan.|示意楼层含走廊和设备核心，非工程图。|示意樓層含走廊和設備核心，非工程圖。"
});
Object.assign(rows,{
mepTitle:"Engineering systems · X-ray|Инженерные системы · рентген (X-ray)|Інженерні системи · рентген (X-ray)|Réseaux techniques · Rayons X|Instalaciones · Rayos X|الأنظمة الهندسية · عرض الأشعة|इंजीनियरिंग सिस्टम · एक्स-रे|ਇੰਜੀਨੀਅਰਿੰਗ ਸਿਸਟਮ · ਐਕਸ-ਰੇ|انجینئرنگ سسٹمز · ایکس رے|Engineering systems · X-ray|机电系统 · 透视|機電系統 · 透視",
mepElectrical:"Electrical|Электрика (Electrical)|Електрика (Electrical)|Électricité|Electricidad|الكهرباء|विद्युत|ਬਿਜਲੀ|بجلی|Electrical|电气|電氣",
mepBas:"BAS controls|Автоматика (BAS)|Автоматика (BAS)|Régulation GTB|Control BAS|أتمتة المباني|BAS नियंत्रण|BAS ਕੰਟਰੋਲ|BAS کنٹرول|BAS controls|楼宇自控|樓宇自控",
mepHvac:"Ventilation (HVAC)|Вентиляция (HVAC)|Вентиляція (HVAC)|Ventilation (CVC)|Ventilación (HVAC)|التهوية|वेंटिलेशन (HVAC)|ਹਵਾਦਾਰੀ (HVAC)|وینٹیلیشن (HVAC)|Ventilation (HVAC)|通风（HVAC）|通風（HVAC）",
mepRiser:"Vertical risers|Вертикальные стояки (Risers)|Вертикальні стояки (Risers)|Colonnes techniques|Montantes|المسارات الرأسية|वर्टिकल राइज़र|ਵਰਟੀਕਲ ਰਾਈਜ਼ਰ|عمودی رائزر|Vertical risers|竖向管线|豎向管線",
mepAll:"Show all|Показать всё|Показати все|Tout afficher|Mostrar todo|عرض الكل|सब दिखाएँ|ਸਭ ਦਿਖਾਓ|سب دکھائیں|Ipakita lahat|全部显示|全部顯示",
mepNone:"Hide all|Скрыть всё|Приховати все|Tout masquer|Ocultar todo|إخفاء الكل|सब छिपाएँ|ਸਭ ਲੁਕਾਓ|سب چھپائیں|Itago lahat|全部隐藏|全部隱藏",
mepNote:"Conceptual routes only. Layers reveal the building skeleton; no verified routing, sizing or installation design.|Условные трассы. Слои раскрывают каркас здания; маршруты, размеры коммуникаций и монтаж не проверены.|Умовні траси. Шари відкривають каркас будівлі; маршрути, розміри мереж і монтаж не перевірені.|Tracés indicatifs. Les couches révèlent la structure; aucun dimensionnement ni plan de pose validé.|Rutas conceptuales. Las capas muestran la estructura; no son planos ni dimensionamientos verificados.|مسارات توضيحية تكشف الهيكل؛ ليست تصميماً أو مقاسات تنفيذية معتمدة.|केवल वैचारिक मार्ग। परतें ढांचा दिखाती हैं; मार्ग और आकार सत्यापित नहीं हैं।|ਸਿਰਫ਼ ਸੰਕਲਪਕ ਰੂਟ। ਪਰਤਾਂ ਢਾਂਚਾ ਦਿਖਾਉਂਦੀਆਂ ਹਨ; ਰੂਟ ਜਾਂ ਮਾਪ ਪ੍ਰਮਾਣਿਤ ਨਹੀਂ।|صرف تصوراتی راستے۔ تہیں ڈھانچہ دکھاتی ہیں؛ راستے اور سائز تصدیق شدہ نہیں۔|Konseptong ruta lamang. Makikita ang balangkas; hindi beripikadong ruta o sukat.|仅为概念线路。图层显示建筑骨架，未经验证的布线与尺寸，不可用于施工。|僅為概念線路。圖層顯示建築骨架，未經驗證的佈線與尺寸，不可用於施工。"
});
Object.assign(rows,{
projectTitle:"Building project|Проект здания (Building project)|Проєкт будівлі|Projet de bâtiment|Proyecto de edificio|مشروع المبنى|भवन परियोजना|ਇਮਾਰਤ ਪ੍ਰੋਜੈਕਟ|عمارت کا منصوبہ|Proyekto ng gusali|建筑项目|建築專案",
projectSave:"Save building|Сохранить здание|Зберегти будівлю|Enregistrer le bâtiment|Guardar edificio|حفظ المبنى|भवन सहेजें|ਇਮਾਰਤ ਸੰਭਾਲੋ|عمارت محفوظ کریں|I-save ang gusali|保存建筑|儲存建築",
projectRestore:"Restore building|Восстановить здание|Відновити будівлю|Restaurer le bâtiment|Restaurar edificio|استعادة المبنى|भवन बहाल करें|ਇਮਾਰਤ ਮੁੜ ਲਿਆਓ|عمارت بحال کریں|Ibalik ang gusali|恢复建筑|還原建築",
projectExport:"Export JSON|Экспорт JSON|Експорт JSON|Exporter JSON|Exportar JSON|تصدير JSON|JSON निर्यात|JSON ਨਿਰਯਾਤ|JSON برآمد|I-export ang JSON|导出 JSON|匯出 JSON",
projectImport:"Import JSON|Импорт JSON|Імпорт JSON|Importer JSON|Importar JSON|استيراد JSON|JSON आयात|JSON ਆਯਾਤ|JSON درآمد|I-import ang JSON|导入 JSON|匯入 JSON",
projectRestored:"Building loaded.|Здание загружено.|Будівлю завантажено.|Bâtiment chargé.|Edificio cargado.|تم تحميل المبنى.|भवन लोड हुआ।|ਇਮਾਰਤ ਲੋਡ ਹੋਈ।|عمارت لوڈ ہو گئی۔|Na-load ang gusali.|建筑已加载。|建築已載入。",
projectInvalid:"Invalid building file.|Некорректный файл здания.|Некоректний файл будівлі.|Fichier invalide.|Archivo inválido.|ملف غير صالح.|अमान्य फ़ाइल।|ਗਲਤ ਫਾਈਲ।|غلط فائل۔|Di-wastong file.|文件无效。|檔案無效。",
projectMissing:"No saved building.|Нет сохранённого здания.|Немає збереженої будівлі.|Aucun bâtiment enregistré.|No hay edificio guardado.|لا يوجد مبنى محفوظ.|कोई सहेजा भवन नहीं।|ਕੋਈ ਸੰਭਾਲੀ ਇਮਾਰਤ ਨਹੀਂ।|کوئی محفوظ عمارت نہیں۔|Walang naka-save na gusali.|没有已保存的建筑。|沒有已儲存的建築。",
projectNote:"Dimensions, floor layouts, equipment and visible systems. Local save; JSON for transfer. Not construction drawings.|Размеры, планировки, оборудование и видимые системы. Локальное сохранение; JSON для переноса. Не рабочие чертежи.|Розміри, планування, обладнання й видимі системи. Локальне збереження; JSON для перенесення. Не робочі креслення.|Dimensions, plans, équipements et réseaux visibles. Sauvegarde locale; transfert JSON. Pas de plans d'exécution.|Dimensiones, distribuciones, equipos y sistemas visibles. Guardado local; transferencia JSON. No son planos de obra.|الأبعاد والتخطيطات والمعدات والأنظمة المرئية. حفظ محلي ونقل JSON. ليست مخططات تنفيذية.|आयाम, लेआउट, उपकरण और दिखने वाले सिस्टम। स्थानीय सहेजना; JSON हस्तांतरण। निर्माण चित्र नहीं।|ਆਕਾਰ, ਲੇਆਉਟ, ਉਪਕਰਣ ਤੇ ਦਿਖਦੇ ਸਿਸਟਮ। ਲੋਕਲ ਸੇਵ; JSON ਟ੍ਰਾਂਸਫਰ। ਨਿਰਮਾਣ ਡਰਾਇੰਗ ਨਹੀਂ।|ابعاد، ترتیب، آلات اور نظر آنے والے نظام۔ مقامی ذخیرہ؛ JSON منتقلی۔ تعمیراتی نقشے نہیں۔|Sukat, floor layout, equipment at nakikitang sistema. Local save; JSON transfer. Hindi construction drawings.|尺寸、布局、设备与可见系统。本地保存及JSON传输。非施工图。|尺寸、配置、設備與可見系統。本機儲存及JSON傳輸。非施工圖。",
projectArea:"Gross model floor area (m²)|Площадь этажа модели (м²)|Площа поверху моделі (м²)|Surface brute par étage (m²)|Área bruta por piso (m²)|المساحة الإجمالية للطابق (م²)|प्रति मंज़िल सकल क्षेत्र (m²)|ਪ੍ਰਤੀ ਮੰਜ਼ਿਲ ਕੁੱਲ ਖੇਤਰ (m²)|فی منزل مجموعی رقبہ (m²)|Gross area bawat palapag (m²)|单层模型建筑面积（平方米）|單層模型建築面積（平方米）",
projectTotalArea:"Gross model total area (m²)|Общая площадь модели (м²)|Загальна площа моделі (м²)|Surface brute totale (m²)|Área bruta total (m²)|المساحة الإجمالية للنموذج (م²)|कुल सकल मॉडल क्षेत्र (m²)|ਮਾਡਲ ਦਾ ਕੁੱਲ ਖੇਤਰ (m²)|ماڈل کا مجموعی رقبہ (m²)|Kabuuang gross area (m²)|模型总建筑面积（平方米）|模型總建築面積（平方米）"
});
Object.assign(rows,{
planTitle:"Floor layout|Планировка этажа (Floor layout)|Планування поверху|Plan d’étage|Distribución de planta|تخطيط الطابق|मंज़िल का लेआउट|ਮੰਜ਼ਿਲ ਦਾ ਲੇਆਉਟ|منزل کی ترتیب|Floor layout|楼层布局|樓層配置",
planStandard:"Standard|Стандартная|Стандартна|Standard|Estándar|قياسي|मानक|ਮਿਆਰੀ|معیاری|Standard|标准|標準",
planFour:"4 residential units|4 квартиры|4 квартири|4 logements|4 viviendas|٤ وحدات سكنية|4 आवासीय इकाइयाँ|4 ਰਿਹਾਇਸ਼ੀ ਇਕਾਈਆਂ|4 رہائشی یونٹ|4 tirahan|4 套住宅|4 戶住宅",
planSix:"6 residential units|6 квартир|6 квартир|6 logements|6 viviendas|٦ وحدات سكنية|6 आवासीय इकाइयाँ|6 ਰਿਹਾਇਸ਼ੀ ਇਕਾਈਆਂ|6 رہائشی یونٹ|6 tirahan|6 套住宅|6 戶住宅",
planOffice:"Open office|Открытый офис (Open office)|Відкритий офіс|Bureau ouvert|Oficina abierta|مكتب مفتوح|खुला कार्यालय|ਖੁੱਲ੍ਹਾ ਦਫ਼ਤਰ|کھلا دفتر|Open office|开放式办公室|開放式辦公室",
planApply:"Apply to all floors|Применить ко всем этажам|Застосувати до всіх поверхів|Appliquer à tous les étages|Aplicar a todas las plantas|تطبيق على كل الطوابق|सभी मंज़िलों पर लागू करें|ਸਾਰੀਆਂ ਮੰਜ਼ਿਲਾਂ ਉੱਤੇ ਲਾਗੂ ਕਰੋ|تمام منزلوں پر لاگو کریں|Ilapat sa lahat ng palapag|应用到所有楼层|套用至所有樓層",
planTop:"View floor from above|Вид этажа сверху|Вигляд поверху зверху|Vue de dessus de l’étage|Vista superior de planta|عرض الطابق من أعلى|मंज़िल का ऊपरी दृश्य|ਮੰਜ਼ਿਲ ਦਾ ਉੱਪਰਲਾ ਦ੍ਰਿਸ਼|منزل کا اوپری منظر|Tingnan ang palapag mula sa itaas|俯视楼层|俯視樓層",
planNote:"Choose a layout for this floor. Apartment blocks have corridor entrances; interiors and services are conceptual, not verified for construction.|Выберите планировку этого этажа. Квартиры имеют входы из коридора; интерьеры и коммуникации условные, не для монтажа.|Виберіть планування поверху. Квартири мають входи з коридору; інтер’єри й мережі умовні, не для монтажу.|Choisissez le plan de cet étage. Les logements ouvrent sur le couloir; plan indicatif, non destiné aux travaux.|Elija la distribución. Las viviendas tienen entradas al pasillo; modelo conceptual, no apto para obra.|اختر تخطيط الطابق. للوحدات مداخل من الممر؛ النموذج تصوري وليس للتنفيذ.|इस मंज़िल का लेआउट चुनें। आवासों के प्रवेश गलियारे से हैं; निर्माण हेतु सत्यापित नहीं।|ਮੰਜ਼ਿਲ ਦਾ ਲੇਆਉਟ ਚੁਣੋ। ਘਰਾਂ ਦੇ ਦਰਵਾਜ਼ੇ ਗਲਿਆਰੇ ਵੱਲ ਹਨ; ਉਸਾਰੀ ਲਈ ਪ੍ਰਮਾਣਿਤ ਨਹੀਂ।|منزل کی ترتیب چنیں۔ رہائش کے دروازے راہداری سے ہیں؛ تعمیر کے لیے تصدیق شدہ نہیں۔|Pumili ng layout. May pasukan mula sa corridor; konsepto lamang, hindi para sa construction.|选择本层布局。住宅入口通向走廊；仅为概念模型，非施工图。|選擇本層配置。住宅入口通往走廊；僅為概念模型，非施工圖。"
});
Object.assign(rows,{
eqTitle:"Equipment placement|Размещение оборудования|Розміщення обладнання|Placement des équipements|Colocación de equipos|وضع المعدات|उपकरण का स्थान|ਉਪਕਰਣ ਦੀ ਥਾਂ|آلات کی جگہ|Equipment placement|设备布置|設備配置",
eqType:"Equipment type|Тип оборудования|Тип обладнання|Type d’équipement|Tipo de equipo|نوع المعدات|उपकरण प्रकार|ਉਪਕਰਣ ਦੀ ਕਿਸਮ|آلات کی قسم|Uri ng equipment|设备类型|設備類型",
eqSlot:"Position|Позиция|Позиція|Position|Posición|الموضع|स्थिति|ਥਾਂ|مقام|Posisyon|位置|位置",
eqThermostat:"Thermostat|Термостат (Thermostat)|Термостат|Thermostat|Termostato|منظم الحرارة|थर्मोस्टैट|ਥਰਮੋਸਟੈਟ|تھرموسٹیٹ|Thermostat|温控器|溫控器",
eqFcu:"Fan coil (FCU)|Фанкойл (FCU)|Фанкойл (FCU)|Ventilo-convecteur (FCU)|Fan coil (FCU)|وحدة ملف ومروحة (FCU)|फैन कॉइल (FCU)|ਫੈਨ ਕੌਇਲ (FCU)|فین کوائل (FCU)|Fan coil (FCU)|风机盘管（FCU）|風機盤管（FCU）",
eqErv:"ERV|Вентустановка (ERV)|Вентустановка (ERV)|Récupérateur (ERV)|Recuperador (ERV)|وحدة تهوية (ERV)|ऊर्जा रिकवरी (ERV)|ਊਰਜਾ ਰਿਕਵਰੀ (ERV)|توانائی ریکوری (ERV)|ERV|能量回收机（ERV）|能量回收機（ERV）",
eqSensor:"Sensor|Датчик (Sensor)|Датчик|Capteur|Sensor|مستشعر|सेंसर|ਸੈਂਸਰ|سینسر|Sensor|传感器|感測器",
eqPanel:"Electrical panel|Электрощит (Panel)|Електрощит|Tableau électrique|Tablero eléctrico|لوحة كهربائية|विद्युत पैनल|ਬਿਜਲੀ ਪੈਨਲ|برقی پینل|Electrical panel|配电箱|配電箱",
eqDdc:"DDC controller|Контроллер DDC|Контролер DDC|Contrôleur DDC|Controlador DDC|وحدة تحكم DDC|DDC नियंत्रक|DDC ਕੰਟਰੋਲਰ|DDC کنٹرولر|DDC controller|DDC 控制器|DDC 控制器",
eqPlace:"Place / replace|Установить / заменить|Встановити / замінити|Placer / remplacer|Colocar / reemplazar|وضع / استبدال|लगाएँ / बदलें|ਲਗਾਓ / ਬਦਲੋ|لگائیں / بدلیں|Ilagay / palitan|放置 / 替换|放置 / 取代",
eqRemove:"Remove|Удалить|Видалити|Retirer|Eliminar|إزالة|हटाएँ|ਹਟਾਓ|ہٹائیں|Alisin|移除|移除",
eqEmpty:"Empty|Пусто|Порожньо|Vide|Vacío|فارغ|खाली|ਖਾਲੀ|خالی|Walang laman|空|空",
eqCount:"Equipment on floor / building|Оборудование на этаже / в здании|Обладнання на поверсі / в будівлі|Équipements étage / bâtiment|Equipos planta / edificio|معدات الطابق / المبنى|उपकरण मंज़िल / भवन|ਉਪਕਰਣ ਮੰਜ਼ਿਲ / ਇਮਾਰਤ|آلات منزل / عمارت|Equipment palapag / gusali|本层 / 全楼设备|本層 / 全樓設備",
eqNote:"Choose a numbered grid position and equipment. Positions scale with the building; symbolic placement only, no clearance or wiring validation.|Выберите позицию сетки и оборудование. Позиции масштабируются со зданием; условное размещение без проверки зазоров и подключения.|Виберіть позицію сітки й обладнання. Позиції масштабуються; умовне розміщення без перевірки зазорів і підключення.|Choisissez une position et un équipement. Placement symbolique, sans validation des distances ni du câblage.|Elija posición y equipo. Colocación simbólica, sin validar distancias ni cableado.|اختر موضعاً ومعدة. وضع رمزي دون التحقق من المسافات أو الأسلاك.|स्थिति और उपकरण चुनें। प्रतीकात्मक स्थान, दूरी या वायरिंग सत्यापित नहीं।|ਥਾਂ ਅਤੇ ਉਪਕਰਣ ਚੁਣੋ। ਪ੍ਰਤੀਕਾਤਮਕ ਸਥਾਨ, ਦੂਰੀ ਜਾਂ ਵਾਇਰਿੰਗ ਦੀ ਜਾਂਚ ਨਹੀਂ।|مقام اور آلہ چنیں۔ علامتی جگہ، فاصلے یا وائرنگ کی تصدیق نہیں۔|Pumili ng posisyon at equipment. Simbolikong placement; hindi validated ang clearance o wiring.|选择位置及设备。仅示意布置，未验证间距或接线。|選擇位置及設備。僅示意配置，未驗證間距或接線。"
});
const L=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.split("|")]));
const t=k=>L[k][Math.max(0,langs.indexOf(picker.value))]||L[k][0];
const url="https://cdnjs.cloudflare.com/ajax/libs/babylonjs/8.0.0/babylon.min.js";
let engine,scene,camera,anchors=[],items=[],pending=null,site="res",mode="route",active=false,generation=0,loadPromise,selectAnchor,expanded=false;
const el=(tag,parent,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;parent.append(n);return n};
const heading=el("h2",host),intro=el("p",host),bar=el("div",host,"is-tabs"),panel=el("div",host),toolbar=el("div",panel,"is-tabs"),canvas=el("canvas",panel,"build3d-canvas"),status=el("p",host),hint=el("p",panel,"is-note"),credit=el("a",host);
credit.href="https://github.com/BabylonJS/Babylon.js";credit.textContent="Babylon.js · Apache-2.0";credit.target="_blank";credit.rel="noopener noreferrer";
canvas.tabIndex=0;canvas.setAttribute("aria-label","Virtual Build Lab 3D");status.setAttribute("role","status");panel.hidden=true;
const buttons={};function button(parent,key,fn){const b=el("button",parent);b.type="button";b.dataset.buildAction=key;b.onclick=fn;buttons[key]=b;return b}
const toggle=button(bar,"start",()=>active?stop():start());
for(const k of ["res","com"])button(toolbar,k,()=>{if(site!==k){site=k;build();sync()}});
for(const k of ["route","emt","tray","device","sensor","drill"])button(toolbar,k,()=>{mode=k;clearPending();sync()});
button(toolbar,"view",resetCamera);button(toolbar,"undo",()=>{clearPending();items.pop()?.mesh.dispose();sync()});
button(toolbar,"reset",()=>{clearPending();for(const i of items)i.mesh.dispose();items=[];sync()});
const controls=el("div",panel,"is-tabs");
button(controls,"front",()=>{if(camera){camera.alpha=-Math.PI/2;camera.beta=Math.PI*.46;camera.radius=12}});
button(controls,"top",()=>{if(camera){camera.alpha=-Math.PI/2;camera.beta=.15;camera.radius=12}});
button(controls,"expand",()=>{expanded=!expanded;host.classList.toggle("build3d-expanded",expanded);engine?.resize();sync()});
button(controls,"save",()=>{try{localStorage.setItem("mybas-build3d-v2-"+site,JSON.stringify(items.map(({name,ids})=>({name,ids}))));sync("saved")}catch{sync("storage")}});
button(controls,"restore",()=>{try{const raw=localStorage.getItem("mybas-build3d-v2-"+site);if(!raw){sync("nosave");return}const records=JSON.parse(raw);if(!Array.isArray(records)||records.length>40||records.some(o=>!o||!["route","emt","tray","device","drill","sensor"].includes(o.name)||!Array.isArray(o.ids)||o.ids.length!==(["route","emt","tray"].includes(o.name)?2:1)||o.ids.some(i=>!Number.isInteger(i)||i<0||i>5)||(["route","emt","tray"].includes(o.name)&&Math.abs(o.ids[0]-o.ids[1])!==1)||(["device","sensor"].includes(o.name)&&![0,5].includes(o.ids[0]))))throw Error("invalid save");const previous=mode;clearPending();for(const item of items)item.mesh.dispose();items=[];for(const o of records){mode=o.name;for(const id of o.ids)selectAnchor?.(id);clearPending()}mode=previous;sync()}catch{sync("storage")}});
const systemKeys=["electrical","bas","hvac","riser"],systemLabels={electrical:"mepElectrical",bas:"mepBas",hvac:"mepHvac",riser:"mepRiser"},systemColors={electrical:"#ffc85a",bas:"#5ce2f3",hvac:"#78dfa5",riser:"#bf9cff"};
const systems=new Set();
let systemMeshCount=0,overview=false,selectedFloor=1,cutaway=false,towerMeshes=[],roomVisibility=[],towerMat=[],building={floors:5,buildingWidth:16,buildingDepth:12,floorHeight:3.2};
const planKeys=["standard","four","six","office"],planLabels={standard:"planStandard",four:"planFour",six:"planSix",office:"planOffice"};
let floorPlans={},equipment={};const eqTypes={thermostat:["eqThermostat","bas",.22,.28,.16],fcu:["eqFcu","hvac",.9,.42,.40],erv:["eqErv","hvac",.65,.38,.55],sensor:["eqSensor","bas",.18,.18,.18],panel:["eqPanel","electrical",.42,.75,.25],ddc:["eqDdc","bas",.38,.32,.22]};let eqType="thermostat",eqSlot=0;
const currentPlan=()=>floorPlans[selectedFloor]||"standard";
function setPlan(key){if(!planKeys.includes(key))return;floorPlans[selectedFloor]=key;cutaway=true;drawTower();syncDesigner()}
const designerBar=el("div",panel,"is-tabs");
const designerToggle=el("button",designerBar);designerToggle.type="button";designerToggle.dataset.buildDesigner="toggle";designerToggle.setAttribute("aria-pressed","false");designerToggle.onclick=()=>setOverview(!overview);
const designer=el("div",panel,"build3d-designer");designer.hidden=true;
const specs=[["floors",1,20,1],["buildingWidth",8,40,1],["buildingDepth",8,40,1],["floorHeight",2.5,4.5,.1]];
const fields={};
for(const [key,min,max,step] of specs){const label=el("div",designer,"build3d-param"),caption=el("label",label),input=el("input",label),number=el("input",label);input.type="range";number.type="number";input.id="build-param-"+key;caption.htmlFor=input.id;for(const control of [input,number]){control.min=min;control.max=max;control.step=step;control.value=building[key]}input.dataset.buildParam=key;number.dataset.buildNumber=key;fields[key]={caption,input,number};function apply(raw){if(raw==="")return;const n=Number(raw);if(!Number.isFinite(n)||n<min||n>max)return;const v=Number((Math.round((n-min)/step)*step+min).toFixed(2));building[key]=v;if(key==="floors"){for(const floor of Object.keys(floorPlans))if(Number(floor)>v)delete floorPlans[floor];for(const floor of Object.keys(equipment))if(Number(floor)>v)delete equipment[floor];}input.value=v;number.value=v;selectedFloor=Math.min(selectedFloor,building.floors);drawTower();syncDesigner()}input.oninput=()=>apply(input.value);number.oninput=()=>apply(number.value);number.onchange=()=>{apply(number.value);number.value=building[key]};}
const guide=el("p",designer,"build3d-guide");designer.prepend(guide);
const floorNav=el("div",designer,"build3d-floor-nav"),floorCaption=el("label",floorNav),floorPicker=el("select",floorNav),floorToggle=el("button",floorNav);floorPicker.id="build-floor-picker";floorPicker.dataset.buildFloor="select";floorCaption.htmlFor=floorPicker.id;floorToggle.type="button";floorToggle.dataset.buildFloor="cutaway";floorPicker.onchange=()=>{selectedFloor=Number(floorPicker.value);drawTower();syncDesigner()};floorToggle.onclick=()=>{cutaway=!cutaway;drawTower();syncDesigner()};
const plan=el("div",designer,"build3d-mep"),planTitle=el("h3",plan),planControls=el("div",plan,"build3d-mep-controls"),planButtons={};
for(const key of planKeys){const b=el("button",planControls);b.type="button";b.dataset.buildPlan=key;b.onclick=()=>setPlan(key);planButtons[key]=b}
const planActions=el("div",plan,"build3d-mep-controls"),applyPlan=el("button",planActions),topPlan=el("button",planActions),planNote=el("p",plan,"is-note");
applyPlan.type=topPlan.type="button";applyPlan.dataset.buildPlan="all";topPlan.dataset.buildPlan="top";
applyPlan.onclick=()=>{const key=currentPlan();floorPlans=Object.fromEntries(Array.from({length:building.floors},(_,i)=>[i+1,key]));cutaway=true;drawTower();syncDesigner()};
topPlan.onclick=()=>{cutaway=true;drawTower();camera.alpha=-Math.PI/2;camera.beta=.15;syncDesigner()};
function syncPlan(){planTitle.textContent=t("planTitle")+" · "+t("floorLabel")+" "+selectedFloor;for(const key of planKeys){planButtons[key].textContent=t(planLabels[key]);planButtons[key].setAttribute("aria-pressed",String(currentPlan()===key))}applyPlan.textContent=t("planApply");topPlan.textContent=t("planTop");planNote.textContent=t("planNote");host.dataset.buildPlan=currentPlan()}
const eq=el("div",designer,"build3d-mep"),eqHeading=el("h3",eq),eqControls=el("div",eq,"build3d-floor-nav"),eqTypeLabel=el("label",eqControls),eqSelect=el("select",eqControls);
eqSelect.id="build-equipment-type";eqSelect.dataset.buildEquipment="type";eqTypeLabel.htmlFor=eqSelect.id;
for(const key of Object.keys(eqTypes)){const o=el("option",eqSelect);o.value=key}
eqSelect.onchange=()=>{eqType=eqSelect.value;syncEquipment()};
const eqGrid=el("div",eq,"build3d-mep-controls");eqGrid.style.gridTemplateColumns="repeat(5,minmax(0,1fr))";eqGrid.style.display="grid";
const eqSlots=Array.from({length:15},(_,i)=>{const b=el("button",eqGrid);b.type="button";b.dataset.buildEquipmentSlot=String(i);b.onclick=()=>{eqSlot=i;cutaway=true;drawTower();syncDesigner()};return b});
const eqActions=el("div",eq,"build3d-mep-controls"),eqPlace=el("button",eqActions),eqRemove=el("button",eqActions),eqInfo=el("p",eq,"is-note"),eqCount=el("p",eq,"is-note"),eqNote=el("p",eq,"is-note");
eqPlace.type=eqRemove.type="button";eqPlace.dataset.buildEquipment="place";eqRemove.dataset.buildEquipment="remove";eqCount.dataset.buildEquipmentCount="true";
eqPlace.onclick=()=>{if(!Object.hasOwn(eqTypes,eqType))return;(equipment[selectedFloor]??={})[eqSlot]=eqType;const wasCutaway=cutaway;cutaway=true;drawTower(wasCutaway);syncDesigner()};
eqRemove.onclick=()=>{const floor=equipment[selectedFloor];if(!floor)return;delete floor[eqSlot];if(!Object.keys(floor).length)delete equipment[selectedFloor];drawTower(true);syncDesigner()};
function syncEquipment(){const floor=equipment[selectedFloor]||{};eqHeading.textContent=t("eqTitle")+" · "+t("floorLabel")+" "+selectedFloor;eqTypeLabel.textContent=t("eqType");for(const o of eqSelect.options)o.textContent=t(eqTypes[o.value][0]);eqSelect.value=eqType;for(const [i,b] of eqSlots.entries()){const key=floor[i];b.textContent=String(i+1)+(key?" •":"");b.setAttribute("aria-pressed",String(i===eqSlot));b.setAttribute("aria-label",t("eqSlot")+" "+(i+1)+": "+t(key?eqTypes[key][0]:"eqEmpty"));}eqPlace.textContent=t("eqPlace");eqRemove.textContent=t("eqRemove");eqRemove.disabled=!floor[eqSlot];eqInfo.textContent=t("eqSlot")+" "+(eqSlot+1)+": "+t(floor[eqSlot]?eqTypes[floor[eqSlot]][0]:"eqEmpty");const n=Object.keys(floor).length,total=Object.values(equipment).reduce((sum,o)=>sum+Object.keys(o).length,0);eqCount.textContent=t("eqCount")+": "+n+" / "+total;eqNote.textContent=t("eqNote");host.dataset.buildEquipmentCount=String(n);host.dataset.buildEquipmentTotal=String(total)}
const mep=el("div",designer,"build3d-mep"),mepHeading=el("h3",mep),mepControls=el("div",mep,"build3d-mep-controls"),mepButtons={};
function refreshLayers(){drawTower(true);syncDesigner()}
for(const key of systemKeys){const b=el("button",mepControls);b.type="button";b.dataset.buildSystem=key;b.style.setProperty("--system-color",systemColors[key]);b.onclick=()=>{systems.has(key)?systems.delete(key):systems.add(key);refreshLayers()};mepButtons[key]=b;}
const mepActions=el("div",mep,"build3d-mep-controls"),mepAll=el("button",mepActions),mepNone=el("button",mepActions);mepAll.type=mepNone.type="button";mepAll.dataset.buildSystem="all";mepNone.dataset.buildSystem="none";mepAll.onclick=()=>{systemKeys.forEach(k=>systems.add(k));refreshLayers()};mepNone.onclick=()=>{systems.clear();refreshLayers()};
const mepNote=el("p",mep,"is-note");
const project=el("div",designer,"build3d-mep"),projectHeading=el("h3",project),projectControls=el("div",project,"build3d-mep-controls"),projectButtons={};
const projectKey="mybas-build3d-building-v1",projectStatus=el("p",project,"is-note"),projectNote=el("p",project,"is-note"),projectArea=el("p",project,"is-note"),projectTotalArea=el("p",project,"is-note");
projectStatus.setAttribute("aria-live","polite");projectStatus.dataset.buildProjectStatus="true";projectArea.dataset.buildArea="floor";projectTotalArea.dataset.buildArea="total";
let projectMessage="",importToken=0;
function projectFeedback(key){projectMessage=key;projectStatus.textContent=t(key)}
function snapshot(){return {version:1,building:{...building},selectedFloor,cutaway,systems:systemKeys.filter(k=>systems.has(k)),floorPlans:{...floorPlans},equipment:JSON.parse(JSON.stringify(equipment))}}
function parseProject(raw){
 if(typeof raw!=="string"||raw.length>65536)throw Error("invalid project");
 const p=JSON.parse(raw);if(!p||p.version!==1||!p.building||typeof p.cutaway!=="boolean"||!Array.isArray(p.systems)||p.systems.length>systemKeys.length||new Set(p.systems).size!==p.systems.length||p.systems.some(k=>!systemKeys.includes(k)))throw Error("invalid project");
 const values={};for(const [key,min,max,step] of specs){const n=p.building[key];if(typeof n!=="number"||!Number.isFinite(n)||n<min||n>max||Math.abs((n-min)/step-Math.round((n-min)/step))>1e-7)throw Error("invalid dimension");values[key]=n}
 if(!Number.isInteger(p.selectedFloor)||p.selectedFloor<1||p.selectedFloor>values.floors)throw Error("invalid floor");
 const plans={};if(p.floorPlans!==undefined){if(!p.floorPlans||typeof p.floorPlans!=="object"||Array.isArray(p.floorPlans))throw Error("invalid layouts");for(const [key,value] of Object.entries(p.floorPlans)){const n=Number(key);if(!Number.isInteger(n)||String(n)!==key||n<1||n>values.floors||!planKeys.includes(value))throw Error("invalid layout");plans[n]=value}}
 const placed={};if(p.equipment!==undefined){if(!p.equipment||typeof p.equipment!=="object"||Array.isArray(p.equipment))throw Error("invalid equipment");for(const [floor,slots] of Object.entries(p.equipment)){const n=Number(floor);if(!Number.isInteger(n)||String(n)!==floor||n<1||n>values.floors||!slots||typeof slots!=="object"||Array.isArray(slots))throw Error("invalid equipment floor");const list={};for(const [slot,key] of Object.entries(slots)){const i=Number(slot);if(!Number.isInteger(i)||String(i)!==slot||i<0||i>=15||typeof key!=="string"||!Object.hasOwn(eqTypes,key))throw Error("invalid equipment position");list[i]=key}if(Object.keys(list).length)placed[n]=list}}
 return {building:values,selectedFloor:p.selectedFloor,cutaway:p.cutaway,systems:p.systems,floorPlans:plans,equipment:placed};
}
function loadProject(raw){let p;try{p=parseProject(raw)}catch{projectFeedback("projectInvalid");return false}building=p.building;floorPlans=p.floorPlans;equipment=p.equipment;selectedFloor=p.selectedFloor;cutaway=p.cutaway;systems.clear();p.systems.forEach(k=>systems.add(k));for(const [key,f] of Object.entries(fields)){f.input.value=building[key];f.number.value=building[key]}drawTower();syncDesigner();projectFeedback("projectRestored");return true}
const file=el("input",project);file.type="file";file.accept=".json,application/json";file.hidden=true;file.dataset.buildProjectFile="true";
file.onchange=async()=>{const selected=file.files?.[0],token=++importToken;file.value="";if(!selected)return;if(selected.size>65536){projectFeedback("projectInvalid");return}try{const raw=await selected.text();if(token===importToken&&overview)loadProject(raw)}catch{if(token===importToken&&overview)projectFeedback("projectInvalid")}};
const projectActions={
projectSave:()=>{try{localStorage.setItem(projectKey,JSON.stringify(snapshot()));projectFeedback("saved")}catch{projectFeedback("storage")}},
projectRestore:()=>{try{const raw=localStorage.getItem(projectKey);if(raw===null)projectFeedback("projectMissing");else loadProject(raw)}catch{projectFeedback("storage")}},
projectExport:()=>{try{const blob=new Blob([JSON.stringify(snapshot(),null,2)],{type:"application/json"}),href=URL.createObjectURL(blob),a=document.createElement("a");a.href=href;a.download="mybas-building.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)}catch{projectFeedback("storage")}},
projectImport:()=>file.click()
};
for(const [key,action] of Object.entries(projectActions)){const b=el("button",projectControls);b.type="button";b.dataset.buildProject=key;b.onclick=()=>{importToken++;action()};projectButtons[key]=b}
function syncProject(){projectHeading.textContent=t("projectTitle");projectNote.textContent=t("projectNote");for(const [key,b] of Object.entries(projectButtons))b.textContent=t(key);if(projectMessage)projectStatus.textContent=t(projectMessage);const area=building.buildingWidth*building.buildingDepth;projectArea.textContent=t("projectArea")+": "+area.toFixed(1);projectTotalArea.textContent=t("projectTotalArea")+": "+(area*building.floors).toFixed(1)}
const layoutNote=el("p",designer,"is-note");
const total=el("p",designer,"is-note");total.dataset.buildTotal="true";
const designHint=el("p",designer,"is-note");
panel.insertBefore(designerBar,canvas);panel.insertBefore(designer,canvas);
function syncDesigner(){syncProject();mepHeading.textContent=t("mepTitle");mepNote.textContent=t("mepNote");mepAll.textContent=t("mepAll");mepNone.textContent=t("mepNone");mepAll.disabled=systems.size===systemKeys.length;mepNone.disabled=systems.size===0;for(const key of systemKeys){mepButtons[key].textContent=t(systemLabels[key]);mepButtons[key].setAttribute("aria-pressed",String(systems.has(key)))}host.dataset.buildSystems=systemKeys.filter(k=>systems.has(k)).join(",");host.dataset.buildSystemMeshCount=String(overview?systemMeshCount:0);selectedFloor=Math.max(1,Math.min(building.floors,selectedFloor));guide.textContent=t("guide");floorCaption.textContent=t("floorSelect");floorToggle.textContent=t(cutaway?"whole":"cutaway");floorToggle.setAttribute("aria-pressed",String(cutaway));if(floorPicker.options.length!==building.floors||floorPicker.dataset.locale!==picker.value){floorPicker.replaceChildren();for(let i=1;i<=building.floors;i++){const o=el("option",floorPicker);o.value=i;o.textContent=t("floorLabel")+" "+i}floorPicker.dataset.locale=picker.value}floorPicker.value=selectedFloor;syncPlan();syncEquipment();layoutNote.hidden=!cutaway||currentPlan()!=="standard";layoutNote.textContent=t("layoutNote");host.dataset.buildSelectedFloor=String(selectedFloor);host.dataset.buildCutaway=String(cutaway&&overview);designerToggle.textContent=t(overview?"room":"overview");designerToggle.setAttribute("aria-pressed",String(overview));designer.hidden=!overview;for(const [key,f] of Object.entries(fields)){f.caption.textContent=t(key);f.number.setAttribute("aria-label",t(key));}total.textContent=t("buildingHeight")+": "+(building.floors*building.floorHeight).toFixed(1);designHint.textContent=t("buildingHint");host.dataset.buildOverview=String(overview);host.dataset.buildFloors=String(building.floors)}
function drawTower(preserveCamera=false){if(!overview||!scene)return;for(const m of towerMeshes)m.dispose();towerMeshes=[];systemMeshCount=0;const B=BABYLON,{floors,buildingWidth:w,buildingDepth:d,floorHeight:h}=building;const height=floors*h;
function block(name,x,y,z,a,b,c,mat){const m=B.MeshBuilder.CreateBox(name,{width:a,height:b,depth:c},scene);m.position.set(x,y,z);m.material=mat;m.isPickable=false;towerMeshes.push(m);return m}
block("tower foundation",0,-.25,0,w+3,.5,d+3,towerMat[0]);
for(let i=0;i<floors;i++){if(cutaway&&i>=selectedFloor)break;const y=i*h,chosen=i+1===selectedFloor;const slab=block("tower floor "+(i+1),0,y+.11,0,w,.22,d,chosen?towerMat[3]:towerMat[0]);slab.isPickable=true;slab.metadata={floor:i+1};
if(cutaway&&chosen&&currentPlan()!=="standard"){
 const kind=currentPlan(),wallHeight=h*.52,wallY=y+.22+wallHeight/2,th=.12,left=-w/2+.15,right=w*.22,edge=d/2-.15,corr=d*.10;
 const wall=(x,z,a,c)=>block("layout wall",x,wallY,z,a,wallHeight,c,towerMat[2]);
 for(const z of [-edge,edge])wall(0,z,w-.3,th);
 for(const x of [-w/2+.15,w/2-.15])wall(x,0,th,d-.3);
 block("service core",w*.35,wallY,0,w*.24,wallHeight,d*.28,towerMat[0]);
 block("corridor", (left+right)/2,y+.235,0,right-left,.025,corr*2,towerMat[4]);
 if(kind==="four"||kind==="six"){const n=kind==="four"?2:3,span=(right-left)/n;for(const sign of [-1,1]){
  for(let j=0;j<n;j++){const a=left+j*span,b=a+span,center=(a+b)/2,gap=Math.min(.95,span*.42),seg=(span-gap)/2,z=sign*corr;
   wall(a+seg/2,z,seg,th);wall(b-seg/2,z,seg,th);
   block("door threshold",center,y+.24,z,gap,.035,.20,towerMat[3]);
   if(j>0)wall(a,sign*(edge+corr)/2,th,edge-corr);
   block("suite floor",center,y+.225,sign*(edge+corr)/2,span-.16,.012,edge-corr-.16,towerMat[0]);
  }wall(right,sign*(edge+corr)/2,th,edge-corr);
 }}else{for(const sign of [-1,1])for(const x of [-w*.28,-w*.08,w*.12]){block("office desk",x,y+.95,sign*d*.29,Math.min(1.4,w*.13),.10,.65,towerMat[4]);block("office pedestal",x,y+.54,sign*d*.29,.40,.70,.48,towerMat[2]);}}
 }else if(cutaway&&chosen){for(const z of [-d*.27,d*.27]){block("partition",0,y+h*.35,z,w*.78,h*.52,.16,towerMat[2]);}for(const x of [-w*.24,w*.24])for(const z of [-d*.38,d*.38])block("room partition",x,y+h*.35,z,.16,h*.52,d*.22,towerMat[2]);block("service core",w*.34,y+h*.35,0,w*.22,h*.52,d*.28,towerMat[0]);block("corridor",0,y+.235,0,w*.76,.025,d*.45,towerMat[4]);}
else if(!systems.size){const facade=block("tower glazed volume",0,y+h*.53,0,w-.38,h-.26,d-.38,chosen?towerMat[3]:towerMat[1]);facade.isPickable=true;facade.metadata={floor:i+1};}for(const x of [-w*.5+.23,w*.5-.23])for(const z of [-d*.5+.23,d*.5-.23])block("tower column",x,y+h/2,z,.42,h,.42,towerMat[2]);for(const x of [-w*.25,0,w*.25])block("facade mullion",x,y+h/2,-d/2+.1,.10,h,.17,towerMat[2]);}
// Distinct conceptual systems: each floor receives independent illustrative routes.
const visibleFloors=cutaway?selectedFloor:floors;
function systemBlock(key,name,x,y,z,a,b,c){const m=block(name,x,y,z,a,b,c,towerMat[5+systemKeys.indexOf(key)]);systemMeshCount++;return m}
function line(key,name,points,radius){const path=points.map(([x,y,z])=>new B.Vector3(x,y,z));const m=B.MeshBuilder.CreateTube(name,{path,radius,tessellation:8,cap:B.Mesh.CAP_ALL},scene);m.material=towerMat[5+systemKeys.indexOf(key)];m.isPickable=false;towerMeshes.push(m);systemMeshCount++;}
for(let i=0;i<visibleFloors;i++){const y=i*h;
if(systems.has("electrical")){const z=-d*.11,level=y+h*.82;line("electrical","electrical trunk",[[-w*.4,level,z],[w*.34,level,z]],.045);for(const x of [-w*.28,0,w*.24]){line("electrical","electrical branch",[[x,level,z],[x,level,-d*.38],[x,y+h*.46,-d*.38]],.035);systemBlock("electrical","junction box",x,y+h*.46,-d*.38,.18,.18,.18)}}
if(systems.has("bas")){const level=y+h*.68,z=d*.11;line("bas","BAS trunk",[[-w*.38,level,z],[w*.32,level,z]],.027);for(const x of [-w*.28,0,w*.24]){line("bas","BAS branch",[[x,level,z],[x,level,d*.38],[x,y+h*.48,d*.38]],.023);systemBlock("bas","BAS sensor",x,y+h*.48,d*.38,.15,.20,.10)}}
if(systems.has("hvac")){const level=y+h*.89;systemBlock("hvac","main duct",0,level,0,w*.78,.22,.32);for(const x of [-w*.28,0,w*.24])for(const sign of [-1,1]){systemBlock("hvac","duct branch",x,level,sign*d*.19,.22,.18,d*.38);systemBlock("hvac","air terminal",x,level-.12,sign*d*.38,.38,.08,.38)}}
}
// Equipment is displayed independently of illustrative X-ray layers.
if(cutaway){const y=(selectedFloor-1)*h;for(let i=0;i<15;i++){const x=((i%5)-2)*w*.17,z=(Math.floor(i/5)-1)*d*.30,key=equipment[selectedFloor]?.[i];if(key){const [label,system,a,b,c]=eqTypes[key],mat=towerMat[5+systemKeys.indexOf(system)];block("placed "+key,x,y+.24+b/2,z,a,b,c,mat)}if(i===eqSlot)block("selected equipment position",x,y+.255,z,.48,.045,.48,towerMat[3]);}}
if(systems.has("riser")){const top=(visibleFloors-.10)*h;for(const z of [-d*.09,0,d*.09])line("riser","vertical service riser",[[w*.34,.25,z],[w*.34,top,z]],.08);}
if(!cutaway&&!systems.size){block("tower roof",0,height+.12,0,w,.24,d,towerMat[0]);block("roof core",w*.22,height+.85,0,Math.min(w*.24,5),1.45,Math.min(d*.32,6),towerMat[2]);}
if(!preserveCamera){camera.setTarget(new B.Vector3(0,cutaway?(selectedFloor-.65)*h:height*.48,0));const radius=Math.max(w,d,cutaway?h*2:height)*1.65+8;camera.upperRadiusLimit=radius*2.4;camera.lowerRadiusLimit=Math.max(4,Math.min(w,d)*.4);camera.radius=radius;}host.dataset.buildMeshCount=String(towerMeshes.length);host.dataset.buildSystemMeshCount=String(systemMeshCount);
}
function setOverview(on){if(!scene||overview===on)return;importToken++;clearPending();overview=on;if(on){roomVisibility=scene.meshes.map(m=>[m,m.isEnabled()]);for(const [m] of roomVisibility)m.setEnabled(false);const B=BABYLON;const material=(name,hex)=>{const m=new B.StandardMaterial(name,scene);m.diffuseColor=B.Color3.FromHexString(hex);m.specularColor=new B.Color3(.22,.22,.22);return m};towerMat=[material("tower slabs","#b7c2c9"),material("tower facade","#477f98"),material("tower structure","#e0e9ec"),material("selected floor","#35b9a4"),material("corridor","#657b87"),...systemKeys.map(k=>{const m=material("MEP "+k,systemColors[k]);m.emissiveColor=B.Color3.FromHexString(systemColors[k]).scale(.28);return m})];camera.alpha=-Math.PI*.29;camera.beta=Math.PI*.36;drawTower()}else{for(const m of towerMeshes)m.dispose();for(const m of towerMat)m.dispose();towerMeshes=[];towerMat=[];for(const [m,enabled] of roomVisibility)if(!m.isDisposed())m.setEnabled(enabled);roomVisibility=[];camera.lowerRadiusLimit=4;camera.upperRadiusLimit=22;resetCamera();host.dataset.buildMeshCount="0"}toolbar.hidden=overview;controls.hidden=overview;pointBar.hidden=overview;stats.hidden=overview;hint.hidden=overview;sync()}
const stats=el("p",panel,"is-note");stats.dataset.buildStats="true";
const pointBar=el("div",panel,"is-tabs");const pointButtons=Array.from({length:6},(_,i)=>{const b=el("button",pointBar);b.type="button";b.textContent=String(i+1);b.dataset.point=String(i);b.onclick=()=>selectAnchor?.(i);return b});
function sync(message){syncDesigner();heading.textContent=t("title");intro.textContent=t("intro");hint.textContent=t("hint");for(const [k,b] of Object.entries(buttons))b.textContent=t(k==="start"&&active?"close":k==="expand"&&expanded?"compact":k);for(const k of ["res","com"])buttons[k].setAttribute("aria-pressed",String(k===site));for(const k of ["route","emt","tray","device","sensor","drill"])buttons[k].setAttribute("aria-pressed",String(k===mode));for(const [i,b] of pointButtons.entries()){b.setAttribute("aria-label",String(i+1));b.setAttribute("aria-pressed",String(pending?.metadata?.anchor===i));b.disabled=["device","sensor"].includes(mode)&&![0,5].includes(i)}buttons.undo.disabled=!items.length;buttons.reset.disabled=!items.length;stats.textContent=t("length")+": "+items.reduce((sum,o)=>sum+(o.length||0),0).toFixed(2);status.textContent=message?t(message):active?t("progress")+": "+items.length:"";}
function load(){if(window.BABYLON)return Promise.resolve();if(loadPromise)return loadPromise;loadPromise=new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=url;s.crossOrigin="anonymous";const fail=()=>{clearTimeout(timer);s.remove();reject(new Error("3D dependency unavailable"))};const timer=setTimeout(fail,18000);s.onload=()=>{clearTimeout(timer);window.BABYLON?resolve():fail()};s.onerror=fail;document.head.append(s)}).catch(e=>{loadPromise=null;throw e});return loadPromise}
async function start(){active=true;const token=++generation;toggle.disabled=true;sync("loading");try{await load();if(token!==generation)return;if(!BABYLON.Engine.isSupported())throw new Error("WebGL");panel.hidden=false;engine=new BABYLON.Engine(canvas,true,{preserveDrawingBuffer:false,stencil:true,doNotHandleContextLost:false},false);engine.setHardwareScalingLevel(Math.max(1,(devicePixelRatio||1)/1.5));build();engine.runRenderLoop(()=>{if(!document.hidden&&scene)scene.render()});engine.resize();sync()}catch{if(token===generation){stop();sync("unavailable")}}finally{toggle.disabled=false}}
function stop(){importToken++;generation++;active=false;overview=false;towerMeshes=[];towerMat=[];roomVisibility=[];toolbar.hidden=false;controls.hidden=false;pointBar.hidden=false;stats.hidden=false;hint.hidden=false;host.dataset.buildMeshCount="0";scene?.dispose();engine?.dispose();scene=engine=camera=null;selectAnchor=null;anchors=[];items=[];pending=null;panel.hidden=true;expanded=false;host.classList.remove("build3d-expanded");toggle.disabled=false;sync()}
function resetCamera(){if(!camera)return;camera.alpha=-Math.PI*.28;camera.beta=Math.PI*.34;camera.radius=13;camera.setTarget(new BABYLON.Vector3(0,1.1,0))}
function clearPending(){if(pending)pending.material=anchorMat;pending=null}
let anchorMat,selectedMat;
function build(){if(!engine)return;scene?.dispose();const B=BABYLON;scene=new B.Scene(engine);scene.clearColor=new B.Color4(.055,.10,.14,1);scene.ambientColor=new B.Color3(.35,.35,.35);
camera=new B.ArcRotateCamera("orbit",0,0,13,new B.Vector3(0,1,0),scene);camera.attachControl(canvas,true);camera.lowerRadiusLimit=4;camera.upperRadiusLimit=22;camera.lowerBetaLimit=.15;camera.upperBetaLimit=Math.PI*.48;camera.panningSensibility=0;camera.wheelDeltaPercentage=.04;camera.pinchDeltaPercentage=.01;resetCamera();
const hemi=new B.HemisphericLight("sky",new B.Vector3(0,1,0),scene);hemi.intensity=.85;const light=new B.DirectionalLight("sun",new B.Vector3(-.5,-1,.6),scene);light.intensity=1.4;light.position=new B.Vector3(5,8,-5);
const shadow=new B.ShadowGenerator(512,light);shadow.useBlurExponentialShadowMap=true;shadow.blurKernel=12;
const mat=(name,hex,metal=false)=>{const m=new B.StandardMaterial(name,scene);m.diffuseColor=B.Color3.FromHexString(hex);m.specularColor=new B.Color3(metal ? .5 : .08,metal ? .5 : .08,metal ? .5 : .08);return m};
const copper=mat("copper","#c98646",true),black=mat("black","#202a31"),glass=mat("glass","#7baab7"),white=mat("white","#e7ebed"),orange=mat("mark","#e98542");const concrete=mat("concrete","#9da8ad"),wood=mat("wood","#bc8d5c"),steel=mat("steel","#6e8a9c",true),wall=mat("wall","#c2cdd0"),duct=mat("duct","#aab9bf",true),device=mat("device","#edf4f5"),cable=mat("cable",site==="com"?"#39d5df":"#f8ce73",true);anchorMat=mat("anchor","#38d9b0");anchorMat.emissiveColor=new B.Color3(.08,.55,.38);selectedMat=mat("selected","#ffd06a");selectedMat.emissiveColor=new B.Color3(.8,.38,.04);
function box(name,w,h,d,x,y,z,m,cast=true){const o=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);o.position.set(x,y,z);o.material=m;o.isPickable=false;o.receiveShadows=true;if(cast)shadow.addShadowCaster(o);return o}
box("floor",8,.2,6,0,-.12,0,concrete,false);
for(let x=-3.5;x<4;x+=.5){box("floorJoint",.012,.004,6,x,.001,0,steel,false)}
for(let z=-2.5;z<3;z+=.5)box("floorJoint",8,.004,.012,0,.001,z,steel,false);
box("back wall",8,3.2,.12,0,1.6,3,wall,false);box("side wall",.12,3.2,6,-4,1.6,0,wall,false);
if(site==="res"){for(let x=-3.8;x<4;x+=.65)box("stud",.085,3.12,.17,x,1.56,2.86,wood);for(let z=-2.8;z<3;z+=.65)box("stud",.17,3.12,.085,-3.85,1.56,z,wood);for(const y of [.08,3.14]){box("plate",8,.12,.2,0,y,2.85,wood);box("plate",.2,.12,6,-3.85,y,0,wood)}}
else{for(const x of [-3.8,0,3.8])box("column",.22,3.2,.25,x,1.6,2.75,steel);for(const x of [-3.65,0,3.65])box("ceiling beam",.18,.25,5.7,x,3.05,0,steel);box("duct",6.2,.5,.68,.1,2.77,1.2,duct);box("duct drop",.6,.9,.68,2.8,2.22,1.2,duct);for(let x=-2.7;x<3;x+=1.1)box("duct seam",.05,.53,.71,x,2.77,1.2,steel);box("control panel",.74,1,.22,-2.9,1.45,2.72,device);box("panel face",.6,.78,.025,-2.9,1.45,2.58,steel)}
// Original stylized context geometry; all dimensions are model units, not installation instructions.
box("door jamb left",.10,2.25,.14,2.55,1.125,2.63,site==="res"?wood:steel);
box("door jamb right",.10,2.25,.14,3.55,1.125,2.63,site==="res"?wood:steel);
box("door lintel",1.1,.12,.14,3.05,2.25,2.63,site==="res"?wood:steel);
box("door leaf",.9,2.12,.055,3.05,1.06,2.69,site==="res"?wood:white);
box("door handle",.12,.055,.08,3.38,1.02,2.63,steel);
if(site==="res"){
  box("window frame",1.65,1.2,.1,-1.0,1.8,2.63,white);
  box("window glass",1.46,1.01,.04,-1.0,1.8,2.54,glass);
  box("window mullion",.055,1.05,.055,-1.0,1.8,2.49,white);
  box("fan coil cabinet",1.25,.52,.32,-2.8,.38,2.48,device);
  for(let i=0;i<8;i++)box("fan coil grille",.92,.018,.018,-2.8,.23+i*.038,2.31,black,false);
}else{
  box("mechanical unit",1.5,1.15,.7,-.35,.65,2.36,device);
  for(let i=0;i<10;i++)box("mechanical grille",.85,.022,.02,-.35,.35+i*.065,1.99,black,false);
  for(const x of [-.78,-.57]){const pipe=B.MeshBuilder.CreateTube("service pipe",{path:[new B.Vector3(x,1.2,2.3),new B.Vector3(x,2.25,2.3),new B.Vector3(x+1,2.25,2.3)],radius:.045,tessellation:12},scene);pipe.material=copper;pipe.isPickable=false;shadow.addShadowCaster(pipe)}
  for(const x of [-2.3,0,2.3]){box("ceiling light",.34,.09,1.1,x,2.92,-.65,white);box("light diffuser",.28,.025,1.02,x,2.86,-.65,device,false)}
}
box("workbench top",1.7,.1,.72,-1.9,.92,-1.65,wood);
for(const x of [-2.65,-1.15])for(const z of [-1.94,-1.36])box("workbench leg",.075,.86,.075,x,.43,z,steel);
box("tool case",.46,.22,.34,-2.16,1.08,-1.65,black);
box("tool case latch",.14,.05,.03,-2.16,1.08,-1.84,orange);
items=[];pending=null;anchors=[];const pos=[[-2.2,1.2,2.64],[-2.2,2.45,2.64],[-.8,2.45,2.64],[.6,2.45,2.64],[2,2.45,2.64],[2,1.2,2.64]];
for(let i=0;i<pos.length;i++){const a=B.MeshBuilder.CreateSphere("point-"+i,{diameter:.22,segments:12},scene);a.position.set(...pos[i]);a.material=anchorMat;a.metadata={anchor:i};anchors.push(a)}
scene.onPointerObservable.add(info=>{const mesh=info.pickInfo?.pickedMesh;if(overview&&Number.isInteger(mesh?.metadata?.floor)){selectedFloor=mesh.metadata.floor;drawTower();syncDesigner();return}if(mesh?.metadata?.anchor===undefined)return;choose(mesh.metadata.anchor)},B.PointerEventTypes.POINTERTAP);
function place(name,mesh,ids,length=0){mesh.isPickable=false;shadow.addShadowCaster(mesh);items.push({name,mesh,ids,length});sync()}
function choose(i){if(overview)return;const a=anchors[i];if(!a)return;
if(mode==="drill"){clearPending();if(items.some(o=>o.name===mode&&o.ids[0]===i))return;const m=B.MeshBuilder.CreateTorus("drill layout marker",{diameter:.29,thickness:.045,tessellation:24},scene);m.rotation.x=Math.PI/2;m.position.copyFrom(a.position);m.position.z-=.11;m.material=orange;place(mode,m,[i]);return}
if(["device","sensor"].includes(mode)){clearPending();if(![0,5].includes(i)){sync("mount");return}if(items.some(o=>["device","sensor"].includes(o.name)&&o.ids[0]===i))return;const m=box(mode==="sensor"?"mounted sensor":"mounted device",mode==="sensor"?.22:.32,mode==="sensor"?.25:.42,.15,a.position.x,a.position.y,a.position.z-.20,mode==="sensor"?white:device);place(mode,m,[i]);return}
if(!pending){pending=a;a.material=selectedMat;sync();return}const j=pending.metadata.anchor;if(j===i){clearPending();sync();return}if(Math.abs(i-j)!==1){sync("adjacent");return}
if(!items.some(o=>["route","emt","tray"].includes(o.name)&&o.ids.includes(i)&&o.ids.includes(j))){
const p=pending.position.clone(),q=a.position.clone();const length=B.Vector3.Distance(p,q);p.z-=.15;q.z-=.15;let m;
if(mode==="tray"){m=box("installed tray",.30,length,.15,0,0,0,steel,false);m.position.copyFrom(p.add(q).scale(.5));m.rotation.z=Math.atan2(q.y-p.y,q.x-p.x)-Math.PI/2}
else{m=B.MeshBuilder.CreateTube(mode==="emt"?"installed EMT":"installed cable",{path:[p,q],radius:mode==="emt"?.065:site==="com"?.043:.025,tessellation:16},scene);m.material=mode==="emt"?steel:cable}
place(mode,m,[i,j],length)}clearPending();sync()}
selectAnchor=choose;host.dataset.scene=site;}
window.addEventListener("resize",()=>engine?.resize());window.addEventListener("pagehide",stop);picker.addEventListener("change",()=>sync());sync();
})();