"use strict";
(()=>{
const $=id=>document.getElementById(id),canvas=$("canvas"),ctx=canvas.getContext("2d"),view=$("viewport"),langs=["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"];
const words={
opening:"Opening drawing…|Открываю рисунок…|Відкриваю рисунок…|Ouverture du dessin…|Abriendo dibujo…|جارٍ فتح الرسم…|चित्र खोल रहे हैं…|ਚਿੱਤਰ ਖੋਲ੍ਹ ਰਹੇ ਹਾਂ…|ڈرائنگ کھل رہی ہے…|Binubuksan ang drawing…|正在打开图纸…|正在開啟圖面…",
openFailed:"Could not open this drawing. Its saved record was not deleted. Try again or back up your projects.|Не удалось открыть рисунок. Сохранённая запись не удалена. Повтори или сделай резервную копию проектов.|Не вдалося відкрити рисунок. Збережений запис не видалено. Повтори або зроби резервну копію.|Impossible d’ouvrir le dessin. Il n’a pas été supprimé. Réessayez ou sauvegardez vos projets.|No se pudo abrir el dibujo. No se eliminó el registro. Reintenta o haz una copia de seguridad.|تعذر فتح الرسم. لم يُحذف السجل المحفوظ. أعد المحاولة أو انسخ المشاريع احتياطياً.|चित्र नहीं खुला। सहेजा रिकॉर्ड नहीं हटाया गया। फिर प्रयास करें या बैकअप लें।|ਚਿੱਤਰ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਸੰਭਾਲਿਆ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਟਿਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਬੈਕਅੱਪ ਲਵੋ।|ڈرائنگ نہیں کھلی۔ محفوظ ریکارڈ حذف نہیں ہوا۔ دوبارہ کوشش کریں یا بیک اپ لیں۔|Hindi mabuksan ang drawing. Hindi nabura ang saved record. Subukan muli o mag-backup.|无法打开图纸。保存的记录未删除。请重试或备份项目。|無法開啟圖面。儲存的記錄未刪除。請重試或備份專案。",
libraryFailed:"Could not read saved projects. Refresh to retry.|Не удалось прочитать библиотеку. Нажми «Обновить».|Не вдалося прочитати бібліотеку. Натисни «Оновити».|Impossible de lire les projets. Actualisez pour réessayer.|No se pudieron leer los proyectos. Actualiza para reintentar.|تعذرت قراءة المشاريع. حدّث للمحاولة مجدداً.|सहेजे प्रोजेक्ट नहीं पढ़ सके। रीफ़्रेश करें।|ਸੰਭਾਲੇ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਰੀਫ੍ਰੈਸ਼ ਕਰੋ।|محفوظ پروجیکٹ نہیں پڑھے جا سکے۔ ریفریش کریں۔|Hindi mabasa ang projects. I-refresh para subukan muli.|无法读取已保存项目，请刷新重试。|無法讀取已儲存專案，請重新整理。",
newProject:"New project|Новый проект|Новий проєкт|Nouveau projet|Nuevo proyecto|مشروع جديد|नया प्रोजेक्ट|ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ|نیا پروجیکٹ|Bagong project|新项目|新專案",
newProjectHint:"Choose how to start. Your existing drawings stay saved.|Выбери, с чего начать. Существующие рисунки останутся в библиотеке.|Обери, з чого почати. Наявні рисунки залишаться в бібліотеці.|Choisissez comment commencer. Vos dessins existants restent enregistrés.|Elige cómo empezar. Tus dibujos existentes se conservan.|اختر طريقة البدء. تبقى رسوماتك الحالية محفوظة.|शुरू करने का तरीका चुनें। पुराने चित्र सुरक्षित रहेंगे।|ਸ਼ੁਰੂ ਕਰਨ ਦਾ ਤਰੀਕਾ ਚੁਣੋ। ਮੌਜੂਦਾ ਚਿੱਤਰ ਸੁਰੱਖਿਅਤ ਰਹਿਣਗੇ।|شروع کرنے کا طریقہ چنیں۔ موجودہ ڈرائنگ محفوظ رہیں گی۔|Piliin kung paano magsisimula. Mananatiling naka-save ang mga drawing mo.|选择开始方式。现有图纸仍将保留。|選擇開始方式。現有圖面仍將保留。",

displayName:"Your name|Твоё имя|Твоє ім’я|Votre nom|Tu nombre|اسمك|आपका नाम|ਤੁਹਾਡਾ ਨਾਮ|آپ کا نام|Pangalan mo|你的名字|你的名字",
nameHint:"Enter a name to publish or comment. Visible to everyone.|Укажи имя для публикаций и комментариев. Его увидят все.|Вкажи ім’я для публікацій і коментарів. Його бачитимуть усі.|Indiquez un nom pour publier ou commenter. Il sera public.|Indica un nombre para publicar o comentar. Será público.|أدخل اسماً للنشر أو التعليق. سيكون مرئياً للجميع.|प्रकाशन या टिप्पणी के लिए नाम दें। सभी देख सकेंगे।|ਪ੍ਰਕਾਸ਼ਨ ਜਾਂ ਟਿੱਪਣੀ ਲਈ ਨਾਮ ਦਿਓ। ਸਭ ਵੇਖ ਸਕਣਗੇ।|اشاعت یا تبصرے کے لیے نام دیں۔ سب دیکھ سکیں گے۔|Maglagay ng pangalan para mag-publish o mag-comment. Makikita ng lahat.|输入用于发布或评论的名字，所有人可见。|輸入用於發布或留言的名字，所有人可見。",
authorLabel:"Author|Автор|Автор|Auteur|Autor|الكاتب|लेखक|ਲੇਖਕ|مصنف|May-akda|作者|作者",
unnamed:"Unnamed author|Без имени|Без імені|Auteur anonyme|Sin nombre|بلا اسم|बिना नाम|ਬਿਨਾਂ ਨਾਮ|بے نام|Walang pangalan|未署名|未署名",
discussion:"Team discussion|Обсуждение с коллегами|Обговорення з колегами|Discussion d’équipe|Conversación del equipo|نقاش الفريق|टीम चर्चा|ਟੀਮ ਚਰਚਾ|ٹیم گفتگو|Talakayan ng team|团队讨论|團隊討論",
discussionHint:"Public comments are visible to all visitors. Names are self-declared.|Комментарии видны всем. Имена указаны самими посетителями.|Коментарі видно всім. Імена вказані самими відвідувачами.|Commentaires publics. Noms déclarés par les visiteurs.|Comentarios públicos. Nombres declarados por visitantes.|التعليقات عامة والأسماء يختارها الزوار.|टिप्पणियाँ सार्वजनिक हैं। नाम आगंतुक स्वयं देते हैं।|ਟਿੱਪਣੀਆਂ ਜਨਤਕ ਹਨ। ਨਾਮ ਦਰਸ਼ਕ ਆਪ ਦਿੰਦੇ ਹਨ।|تبصرے عوامی ہیں۔ نام صارف خود لکھتے ہیں۔|Pampubliko ang mga komento. Sariling pili ang pangalan.|评论公开，名字由访客自行填写。|留言公開，名字由訪客自行填寫。",
commentPrompt:"Write a question or comment…|Напиши вопрос или комментарий…|Напиши запитання або коментар…|Écrivez une question ou un commentaire…|Escribe una pregunta o comentario…|اكتب سؤالاً أو تعليقاً…|सवाल या टिप्पणी लिखें…|ਸਵਾਲ ਜਾਂ ਟਿੱਪਣੀ ਲਿਖੋ…|سوال یا تبصرہ لکھیں…|Sumulat ng tanong o komento…|写下问题或评论…|寫下問題或留言…",
sendComment:"Send comment|Отправить комментарий|Надіслати коментар|Envoyer|Enviar comentario|إرسال تعليق|टिप्पणी भेजें|ਟਿੱਪਣੀ ਭੇਜੋ|تبصرہ بھیجیں|Ipadala ang komento|发送评论|傳送留言",
comments:"Comments|Комментарии|Коментарі|Commentaires|Comentarios|التعليقات|टिप्पणियाँ|ਟਿੱਪਣੀਆਂ|تبصرے|Mga komento|评论|留言",
newComments:"New comments|Новые комментарии|Нові коментарі|Nouveaux commentaires|Comentarios nuevos|تعليقات جديدة|नई टिप्पणियाँ|ਨਵੀਆਂ ਟਿੱਪਣੀਆਂ|نئے تبصرے|Bagong komento|新评论|新留言",
noComments:"No comments yet.|Комментариев пока нет.|Коментарів ще немає.|Aucun commentaire.|No hay comentarios.|لا توجد تعليقات.|अभी कोई टिप्पणी नहीं।|ਹਾਲੇ ਕੋਈ ਟਿੱਪਣੀ ਨਹੀਂ।|ابھی کوئی تبصرہ نہیں۔|Wala pang komento.|暂无评论。|尚無留言。",
commentFailed:"Comment not confirmed. Try again.|Комментарий не подтверждён. Повтори отправку.|Коментар не підтверджено. Повтори надсилання.|Envoi non confirmé. Réessayez.|Envío no confirmado. Reintenta.|لم يتأكد التعليق. حاول مجدداً.|टिप्पणी की पुष्टि नहीं हुई। फिर प्रयास करें।|ਟਿੱਪਣੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।|تبصرہ کی تصدیق نہیں ہوئی۔ دوبارہ کوشش کریں۔|Hindi kumpirmado ang komento. Subukan muli.|评论未确认，请重试。|留言未確認，請重試。",
commentSent:"Comment sent|Комментарий отправлен|Коментар надіслано|Commentaire envoyé|Comentario enviado|تم إرسال التعليق|टिप्पणी भेजी गई|ਟਿੱਪਣੀ ਭੇਜੀ ਗਈ|تبصرہ بھیج دیا گیا|Naipadala ang komento|评论已发送|留言已傳送",
removeComment:"Remove comment|Удалить комментарий|Видалити коментар|Supprimer le commentaire|Eliminar comentario|حذف التعليق|टिप्पणी हटाएँ|ਟਿੱਪਣੀ ਹਟਾਓ|تبصرہ حذف کریں|Alisin ang komento|删除评论|刪除留言",
discussionUnavailable:"Discussion unavailable or drawing no longer shared.|Обсуждение недоступно или рисунок больше не опубликован.|Обговорення недоступне або рисунок більше не опубліковано.|Discussion indisponible ou dessin retiré.|Conversación no disponible o dibujo retirado.|النقاش غير متاح أو الرسم غير مشترك.|चर्चा उपलब्ध नहीं या चित्र अब साझा नहीं है।|ਚਰਚਾ ਉਪਲਬਧ ਨਹੀਂ ਜਾਂ ਚਿੱਤਰ ਸਾਂਝਾ ਨਹੀਂ।|گفتگو دستیاب نہیں یا ڈرائنگ شیئر نہیں۔|Hindi available ang talakayan o hindi na shared ang drawing.|讨论不可用或图纸已取消共享。|討論不可用或圖面已取消共享。",
focus:"Start drawing|Начать рисование|Почати малювання|Commencer à dessiner|Empezar a dibujar|بدء الرسم|चित्र बनाना शुरू करें|ਚਿੱਤਰ ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ|ڈرائنگ شروع کریں|Magsimulang gumuhit|开始绘制|開始繪製",
showTools:"Done|Готово|Готово|Terminé|Listo|تم|हो गया|ਹੋ ਗਿਆ|ہو گیا|Tapos na|完成|完成",
backup:"Back up projects|Резервная копия проектов|Резервна копія проєктів|Sauvegarder les projets|Respaldar proyectos|نسخ المشاريع احتياطياً|प्रोजेक्ट बैकअप|ਪ੍ਰੋਜੈਕਟ ਬੈਕਅੱਪ|پروجیکٹ بیک اپ|Backup ng projects|备份项目|備份專案",
restore:"Restore backup|Восстановить копию|Відновити копію|Restaurer la sauvegarde|Restaurar copia|استعادة النسخة|बैकअप बहाल करें|ਬੈਕਅੱਪ ਬਹਾਲ ਕਰੋ|بیک اپ بحال کریں|I-restore ang backup|恢复备份|還原備份",
backupWarning:"The backup contains private drawings and ownership keys. Keep it secure. Do not share this file.|Копия содержит личные рисунки и ключи владельца. Храни её в безопасности, не отправляй другим.|Копія містить приватні рисунки й ключі власника. Зберігай безпечно, не надсилай іншим.|La sauvegarde contient des dessins privés et des clés de propriété. Gardez-la en sécurité, ne la partagez pas.|La copia contiene dibujos privados y claves de propiedad. Guárdala de forma segura, no la compartas.|تتضمن النسخة رسومات خاصة ومفاتيح ملكية. احفظها بأمان ولا تشاركها.|बैकअप में निजी चित्र और स्वामित्व कुंजियाँ हैं। सुरक्षित रखें, साझा न करें।|ਬੈਕਅੱਪ ਵਿੱਚ ਨਿੱਜੀ ਚਿੱਤਰ ਤੇ ਮਾਲਕੀ ਕੁੰਜੀਆਂ ਹਨ। ਸੁਰੱਖਿਅਤ ਰੱਖੋ, ਸਾਂਝਾ ਨਾ ਕਰੋ।|بیک اپ میں نجی ڈرائنگ اور ملکیت کی چابیاں ہیں۔ محفوظ رکھیں، شیئر نہ کریں۔|May pribadong drawing at ownership key ang backup. Ingatan ito at huwag ibahagi.|备份包含私密图纸和所有权密钥。请妥善保管，不要分享。|備份包含私人圖面和所有權金鑰。請妥善保管，不要分享。",
backupDone:"Backup created|Резервная копия создана|Резервну копію створено|Sauvegarde créée|Copia creada|تم إنشاء النسخة|बैकअप बना|ਬੈਕਅੱਪ ਬਣਿਆ|بیک اپ بن گیا|Nagawa ang backup|备份已创建|備份已建立",
restored:"Restored / existing skipped|Восстановлено / существующие пропущены|Відновлено / наявні пропущено|Restaurés / existants ignorés|Restaurados / existentes omitidos|تمت الاستعادة / تم تخطي الموجود|बहाल / मौजूदा छोड़े गए|ਬਹਾਲ / ਮੌਜੂਦਾ ਛੱਡੇ|بحال / موجودہ چھوڑے گئے|Na-restore / nilaktawan ang existing|已恢复 / 跳过现有|已還原 / 略過現有",
backupFailed:"Backup or restore failed. Existing projects were not overwritten.|Ошибка резервного копирования или восстановления. Существующие проекты не перезаписаны.|Помилка резервного копіювання або відновлення. Наявні проєкти не перезаписано.|Échec de sauvegarde ou de restauration. Les projets existants ne sont pas écrasés.|Falló la copia o restauración. No se sobrescribieron proyectos existentes.|فشل النسخ أو الاستعادة. لم يتم استبدال المشاريع الموجودة.|बैकअप या बहाली विफल। मौजूदा प्रोजेक्ट नहीं बदले।|ਬੈਕਅੱਪ ਜਾਂ ਬਹਾਲੀ ਅਸਫਲ। ਮੌਜੂਦਾ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ ਬਦਲੇ।|بیک اپ یا بحالی ناکام۔ موجودہ پروجیکٹ تبدیل نہیں ہوئے۔|Nabigo ang backup o restore. Hindi napalitan ang existing projects.|备份或恢复失败。现有项目未被覆盖。|備份或還原失敗。現有專案未被覆蓋。",
offlineSync:"Local copy saved. Sync resumes online.|Локальная копия сохранена. Синхронизация продолжится при подключении.|Локальну копію збережено. Синхронізація продовжиться онлайн.|Copie locale enregistrée. Synchronisation au retour en ligne.|Copia local guardada. Sincronización al reconectar.|تم حفظ النسخة المحلية. تستأنف المزامنة عند الاتصال.|स्थानीय प्रति सहेजी गई। ऑनलाइन होने पर सिंक होगा।|ਲੋਕਲ ਕਾਪੀ ਸੰਭਾਲੀ। ਆਨਲਾਈਨ ਹੋਣ ’ਤੇ ਸਿੰਕ ਹੋਵੇਗਾ।|مقامی کاپی محفوظ۔ آن لائن ہونے پر سنک ہوگا۔|Naka-save ang local copy. Magsi-sync kapag online.|本地副本已保存。联网后继续同步。|本機副本已儲存。連線後繼續同步。",
markupMode:"Drawing tools|Инструменты|Інструменти|Outils de dessin|Herramientas|أدوات الرسم|चित्र उपकरण|ਡਰਾਇੰਗ ਟੂਲ|ڈرائنگ ٹولز|Mga tool|绘图工具|繪圖工具",
reviewMode:"Review|Просмотр|Перегляд|Consultation|Ver|عرض|देखें|ਵੇਖੋ|جائزہ|Review|查看|檢視",
lockedHint:"Drawing is off. Drag or pinch to view; tap Start drawing to edit.|Рисование выключено. Перемещай и увеличивай фото; для рисования нажми «Начать рисование».|Малювання вимкнено. Переміщуй і збільшуй фото; для малювання натисни «Почати малювання».|Dessin désactivé. Déplacez ou zoomez ; appuyez sur Commencer à dessiner pour modifier.|Dibujo desactivado. Mueve o amplía; pulsa Empezar a dibujar para editar.|الرسم متوقف. حرّك الصورة أو كبّرها؛ اضغط بدء الرسم للتعديل.|चित्र बनाना बंद है। देखने के लिए खिसकाएँ या ज़ूम करें; संपादन के लिए चित्र बनाना शुरू करें दबाएँ।|ਡਰਾਇੰਗ ਬੰਦ ਹੈ। ਵੇਖਣ ਲਈ ਖਿੱਚੋ ਜਾਂ ਜ਼ੂਮ ਕਰੋ; ਸੋਧ ਲਈ ਡਰਾਇੰਗ ਸ਼ੁਰੂ ਕਰੋ।|ڈرائنگ بند ہے۔ دیکھنے کے لیے کھینچیں یا زوم کریں؛ ترمیم کے لیے ڈرائنگ شروع کریں دبائیں۔|Naka-off ang pagguhit. I-drag o i-zoom; pindutin ang Magsimulang gumuhit para mag-edit.|绘图已关闭。拖动或缩放查看；点击开始绘制进行编辑。|繪圖已關閉。拖曳或縮放檢視；點擊開始繪製進行編輯。",
reviewHint:"Drag with one finger. Pinch to zoom; double-tap to zoom in or reset.|Двигай одним пальцем. Масштабируй двумя; двойное касание — увеличить или сбросить.|Рухай одним пальцем. Масштабуй двома; подвійний дотик — збільшити або скинути.|Glissez avec un doigt. Pincez pour zoomer ; double-tap pour agrandir ou réinitialiser.|Arrastra con un dedo. Pellizca para ampliar; doble toque para ampliar o restablecer.|اسحب بإصبع واحد. كبّر بإصبعين؛ انقر مرتين للتكبير أو إعادة الضبط.|एक उंगली से खिसकाएँ। दो से ज़ूम करें; डबल टैप से बढ़ाएँ या रीसेट करें।|ਇੱਕ ਉਂਗਲ ਨਾਲ ਖਿੱਚੋ। ਦੋ ਨਾਲ ਜ਼ੂਮ ਕਰੋ; ਡਬਲ ਟੈਪ ਨਾਲ ਵਧਾਓ ਜਾਂ ਰੀਸੈੱਟ ਕਰੋ।|ایک انگلی سے کھینچیں۔ دو سے زوم کریں؛ ڈبل ٹیپ سے بڑا یا ری سیٹ کریں۔|I-drag gamit ang isang daliri. Pinch para mag-zoom; double-tap para palakihin o i-reset.|单指平移，双指缩放；双击放大或复位。|單指平移，雙指縮放；雙擊放大或重設。",
notes:"Project notes|Заметка к рисунку|Нотатка до рисунка|Notes du projet|Notas del proyecto|ملاحظات المشروع|प्रोजेक्ट नोट्स|ਪ੍ਰੋਜੈਕਟ ਨੋਟਸ|پروجیکٹ نوٹس|Mga tala ng proyekto|项目备注|專案備註",
authorNotes:"Author’s notes (read only)|Заметка автора (только чтение)|Нотатка автора (лише читання)|Notes de l’auteur (lecture seule)|Notas del autor (solo lectura)|ملاحظات المؤلف (للقراءة فقط)|लेखक के नोट्स (केवल पढ़ें)|ਲੇਖਕ ਦੇ ਨੋਟ (ਸਿਰਫ਼ ਪੜ੍ਹੋ)|مصنف کے نوٹس (صرف پڑھیں)|Tala ng may-akda (read-only)|作者备注（只读）|作者備註（唯讀）",
writeComment:"Write a comment|Написать комментарий|Написати коментар|Écrire un commentaire|Escribir un comentario|اكتب تعليقًا|टिप्पणी लिखें|ਟਿੱਪਣੀ ਲਿਖੋ|تبصرہ لکھیں|Sumulat ng komento|写评论|寫留言",
notesHint:"Add instructions, room numbers or details…|Добавь пояснение, номер помещения или указания…|Додай пояснення, номер приміщення або вказівки…|Ajoutez des consignes, numéros de pièces ou détails…|Añade instrucciones, números de sala o detalles…|أضف تعليمات أو أرقام الغرف أو تفاصيل…|निर्देश, कमरा नंबर या विवरण जोड़ें…|ਹਦਾਇਤਾਂ, ਕਮਰੇ ਨੰਬਰ ਜਾਂ ਵੇਰਵੇ ਜੋੜੋ…|ہدایات، کمرہ نمبر یا تفصیل شامل کریں…|Magdagdag ng tagubilin, room number o detalye…|添加说明、房间号或详细信息…|新增說明、房間號或詳細資訊…",
noNotes:"No notes yet|Нет заметки|Немає нотатки|Aucune note|Sin notas|لا توجد ملاحظات|कोई नोट नहीं|ਕੋਈ ਨੋਟ ਨਹੀਂ|کوئی نوٹ نہیں|Wala pang tala|暂无备注|尚無備註",
notesPrivacy:"Notes are private until you publish this markup.|Комментарий личный, пока рисунок не опубликован.|Коментар приватний до публікації рисунка.|Les notes restent privées jusqu’à la publication.|Las notas son privadas hasta publicar el dibujo.|الملاحظات خاصة حتى نشر الرسم.|प्रकाशन तक नोट निजी हैं।|ਪ੍ਰਕਾਸ਼ਨ ਤੱਕ ਨੋਟ ਨਿੱਜੀ ਹਨ।|اشاعت تک نوٹس نجی ہیں۔|Pribado ang tala hanggang i-publish ang markup.|发布前备注为私密。|發布前備註為私人。",
notesPublic:"Public with the drawing. Do not include confidential information.|Комментарий виден всем вместе с рисунком. Не добавляй конфиденциальные данные.|Коментар видно всім разом із рисунком. Не додавай конфіденційних даних.|Public avec le dessin. N’ajoutez aucune information confidentielle.|Públicas con el dibujo. No incluyas información confidencial.|عامة مع الرسم. لا تضف معلومات سرية.|चित्र के साथ सार्वजनिक। गोपनीय जानकारी न डालें।|ਚਿੱਤਰ ਨਾਲ ਜਨਤਕ। ਗੁਪਤ ਜਾਣਕਾਰੀ ਨਾ ਜੋੜੋ।|ڈرائنگ کے ساتھ عوامی۔ خفیہ معلومات شامل نہ کریں۔|Pampubliko kasama ang drawing. Huwag maglagay ng kumpidensiyal na impormasyon.|随图公开。请勿包含机密信息。|隨圖公開。請勿包含機密資訊。",
sharedBoard:"Shared Markups|Общие рисунки|Спільні рисунки|Annotations partagées|Dibujos compartidos|الرسومات المشتركة|साझा मार्कअप|ਸਾਂਝੇ ਮਾਰਕਅੱਪ|مشترکہ مارک اپ|Mga shared markup|共享标注|共享標註",
boardHint:"Public drawings for everyone on MyBAS Tools. Open in read-only review mode.|Общие рисунки для всех посетителей MyBAS Tools. Открываются только для просмотра.|Спільні рисунки для всіх відвідувачів MyBAS Tools. Відкриваються лише для перегляду.|Dessins publics pour tous les visiteurs de MyBAS Tools, en lecture seule.|Dibujos públicos para todos en MyBAS Tools, solo lectura.|رسومات عامة لجميع زوار MyBAS Tools، للعرض فقط.|MyBAS Tools के सभी आगंतुकों के लिए सार्वजनिक चित्र, केवल देखने हेतु।|MyBAS Tools ਦੇ ਸਾਰੇ ਦਰਸ਼ਕਾਂ ਲਈ ਜਨਤਕ ਚਿੱਤਰ, ਸਿਰਫ਼ ਵੇਖਣ ਲਈ।|MyBAS Tools کے تمام صارفین کے لیے عوامی ڈرائنگ، صرف دیکھنے کے لیے۔|Pampublikong drawing para sa lahat sa MyBAS Tools, read-only.|MyBAS Tools 所有访客均可查看公开图纸，仅供查看。|MyBAS Tools 所有訪客均可檢視公開圖面，僅供檢視。",
share:"Shared|Общий доступ|Спільний доступ|Partagé|Compartido|مشاركة|साझा|ਸਾਂਝਾ|مشترکہ|Shared|共享|共享",
privateOnly:"Private|Личный|Приватний|Privé|Privado|خاص|निजी|ਨਿੱਜੀ|نجی|Pribado|私密|私人",
viewOnly:"View only|Только просмотр|Лише перегляд|Lecture seule|Solo lectura|عرض فقط|केवल देखें|ਸਿਰਫ਼ ਵੇਖੋ|صرف دیکھیں|View only|仅查看|僅檢視",
publicConfirm:"Publish this drawing and its notes for ANY visitor? Share only authorized, non-confidential material. Copies already downloaded cannot be recalled.|Опубликовать рисунок и комментарий для ЛЮБОГО посетителя? Делись только разрешёнными, неконфиденциальными материалами. Уже скачанные копии нельзя отозвать.|Опублікувати рисунок і коментар для БУДЬ-ЯКОГО відвідувача? Поширюй лише дозволені, неконфіденційні матеріали. Завантажені копії не можна відкликати.|Publier le dessin et ses notes pour TOUS les visiteurs ? Partagez uniquement du contenu autorisé et non confidentiel. Les copies téléchargées ne peuvent être rappelées.|¿Publicar dibujo y notas para CUALQUIER visitante? Comparte solo material autorizado y no confidencial. No se pueden retirar copias ya descargadas.|نشر الرسم وملاحظاته لأي زائر؟ شارك مواد مصرحاً بها وغير سرية فقط. لا يمكن استرجاع النسخ المحملة.|चित्र और नोट सभी आगंतुकों के लिए प्रकाशित करें? केवल अधिकृत गैर-गोपनीय सामग्री साझा करें। डाउनलोड की गई प्रतियाँ वापस नहीं ली जा सकतीं।|ਚਿੱਤਰ ਅਤੇ ਨੋਟ ਹਰ ਦਰਸ਼ਕ ਲਈ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨੇ ਹਨ? ਸਿਰਫ਼ ਮਨਜ਼ੂਰ ਗੈਰ-ਗੁਪਤ ਸਮੱਗਰੀ ਸਾਂਝੀ ਕਰੋ। ਡਾਊਨਲੋਡ ਕੀਤੀਆਂ ਕਾਪੀਆਂ ਵਾਪਸ ਨਹੀਂ ਲਈਆਂ ਜਾ ਸਕਦੀਆਂ।|ڈرائنگ اور نوٹس ہر وزیٹر کے لیے شائع کریں؟ صرف مجاز غیر خفیہ مواد شیئر کریں۔ ڈاؤن لوڈ کی گئی کاپیاں واپس نہیں لی جا سکتیں۔|I-publish ang drawing at tala para sa LAHAT? Awtorisado at hindi kumpidensiyal na materyal lamang. Hindi mababawi ang na-download na kopya.|向所有访客公开图纸和备注？仅分享获授权的非机密材料。已下载的副本无法收回。|向所有訪客公開圖面和備註？僅分享獲授權的非機密材料。已下載的副本無法收回。",
shareUnavailable:"Shared storage is not connected. Your drawings remain local.|Общее хранилище не подключено. Рисунки остаются на устройстве.|Спільне сховище не підключено. Рисунки залишаються локально.|Stockage partagé non connecté. Les dessins restent locaux.|Almacenamiento compartido no conectado. Los dibujos siguen locales.|التخزين المشترك غير متصل. تبقى الرسومات محلية.|साझा स्टोरेज जुड़ा नहीं है। चित्र स्थानीय हैं।|ਸਾਂਝੀ ਸਟੋਰੇਜ ਜੁੜੀ ਨਹੀਂ। ਚਿੱਤਰ ਲੋਕਲ ਹਨ।|مشترکہ اسٹوریج منسلک نہیں۔ ڈرائنگ مقامی ہیں۔|Hindi nakakonekta ang shared storage. Lokal pa rin ang drawings.|共享存储尚未连接。图纸仍保存在本地。|共享儲存尚未連接。圖面仍儲存在本機。",
sharePending:"Sync pending…|Ожидает синхронизации…|Очікує синхронізації…|Synchronisation en attente…|Sincronización pendiente…|المزامنة معلقة…|सिंक बाकी…|ਸਿੰਕ ਬਾਕੀ…|سنک باقی…|Naghihintay ng sync…|等待同步…|等待同步…",
shareFailed:"Sync not confirmed. Refresh or retry; previous public copy may remain.|Синхронизация не подтверждена. Повтори; прежняя публичная копия может оставаться доступной.|Синхронізацію не підтверджено. Повтори; попередня публічна копія може залишатися доступною.|Synchronisation non confirmée. Réessayez ; l’ancienne copie publique peut rester disponible.|Sincronización no confirmada. Reintenta; la copia pública anterior puede seguir visible.|لم تتأكد المزامنة. أعد المحاولة؛ قد تبقى النسخة العامة السابقة.|सिंक की पुष्टि नहीं। फिर कोशिश करें; पुरानी सार्वजनिक प्रति रह सकती है।|ਸਿੰਕ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ; ਪੁਰਾਣੀ ਜਨਤਕ ਕਾਪੀ ਰਹਿ ਸਕਦੀ ਹੈ।|سنک کی تصدیق نہیں۔ دوبارہ کوشش کریں؛ پرانی عوامی کاپی باقی رہ سکتی ہے۔|Hindi kumpirmado ang sync. Subukang muli; maaaring manatili ang dating public copy.|同步未确认。请重试；旧公开副本可能仍可见。|同步未確認。請重試；舊公開副本可能仍可見。",
published:"Published|Опубликовано|Опубліковано|Publié|Publicado|منشور|प्रकाशित|ਪ੍ਰਕਾਸ਼ਿਤ|شائع|Published|已发布|已發布",
boardEmpty:"No shared drawings yet.|Общих рисунков пока нет.|Спільних рисунків ще немає.|Aucun dessin partagé.|Aún no hay dibujos compartidos.|لا توجد رسومات مشتركة بعد.|अभी कोई साझा चित्र नहीं।|ਹਾਲੇ ਕੋਈ ਸਾਂਝਾ ਚਿੱਤਰ ਨਹੀਂ।|ابھی کوئی مشترکہ ڈرائنگ نہیں۔|Wala pang shared drawing.|暂无共享图纸。|尚無共享圖面。",
boardLoading:"Loading shared drawings…|Загрузка общих рисунков…|Завантаження спільних рисунків…|Chargement des dessins…|Cargando dibujos…|تحميل الرسومات…|साझा चित्र लोड हो रहे हैं…|ਸਾਂਝੇ ਚਿੱਤਰ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…|مشترکہ ڈرائنگ لوڈ ہو رہی ہیں…|Nilo-load ang shared drawings…|正在加载共享图纸…|正在載入共享圖面…",
openDrawing:"Open drawing|Открыть рисунок|Відкрити рисунок|Ouvrir le dessin|Abrir dibujo|فتح الرسم|चित्र खोलें|ਚਿੱਤਰ ਖੋਲ੍ਹੋ|ڈرائنگ کھولیں|Buksan ang drawing|打开图纸|開啟圖面",
retry:"Retry sync|Повторить синхронизацию|Повторити синхронізацію|Réessayer|Reintentar|إعادة المحاولة|फिर कोशिश करें|ਮੁੜ ਕੋਸ਼ਿਸ਼|دوبارہ کوشش|Subukan muli|重试同步|重試同步",
more:"Load more|Показать ещё|Показати ще|Afficher plus|Ver más|عرض المزيد|और दिखाएँ|ਹੋਰ ਵੇਖੋ|مزید دیکھیں|Magpakita pa|加载更多|載入更多",
returnMine:"My drawings|Мои рисунки|Мої рисунки|Mes dessins|Mis dibujos|رسوماتي|मेरे चित्र|ਮੇਰੇ ਚਿੱਤਰ|میری ڈرائنگ|Mga drawing ko|我的图纸|我的圖面",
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
hint:"One finger draws. Two fingers move or zoom. Tap Done to stop drawing.|Один палец — рисование. Два пальца — перемещение и масштаб. «Готово» — выход.|Один палець — малювання. Два пальці — переміщення та масштаб. «Готово» — вихід.|Un doigt pour dessiner. Deux pour déplacer ou zoomer. Terminé pour arrêter.|Un dedo dibuja. Dos desplazan o amplían. Pulsa Listo para salir.|ارسم بإصبع واحد. حرّك أو كبّر بإصبعين. اضغط تم للخروج.|एक उंगली से बनाएं। दो से खिसकाएं या ज़ूम करें। रोकने के लिए हो गया दबाएं।|ਇੱਕ ਉਂਗਲ ਨਾਲ ਬਣਾਓ। ਦੋ ਨਾਲ ਹਿਲਾਓ ਜਾਂ ਜ਼ੂਮ ਕਰੋ। ਰੋਕਣ ਲਈ ਹੋ ਗਿਆ ਦਬਾਓ।|ایک انگلی سے بنائیں۔ دو سے حرکت یا زوم کریں۔ روکنے کے لیے ہو گیا دبائیں۔|Isang daliri para gumuhit. Dalawa para ilipat o i-zoom. Pindutin ang Tapos na para lumabas.|单指绘制，双指移动或缩放，点击完成退出。|單指繪製，雙指移動或縮放，點擊完成退出。",
drawReady:"Draw now|Рисуй|Малюй|Dessinez|Dibuja|ارسم الآن|अब बनाएं|ਹੁਣ ਬਣਾਓ|اب بنائیں|Gumuhit na|现在绘制|現在繪製",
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
let statusKey="empty",statusError=false,extra="",project=null,bg=null,tool="pen",color="#e23d3d",width=5,scale=1,fitMode=true,draft=null,pointers=new Map(),gesture=null,busy=false,dirty=false,revision=0,saveTimer=0,saveDeadline=0,queue=Promise.resolve(),mode='markup',remote=false,focusMode=false,reviewFocus=false,dbHandle=null,writingRevision=-1,shareFlushTimer=0;
function status(k,error=false,x=""){statusKey=k;statusError=error;extra=x;$("status").textContent=T(k)+(x?" · "+x:"");$("status").classList.toggle("error",error)}
function localize(){document.documentElement.lang=lang;document.documentElement.dir=["ar","ur"].includes(lang)?"rtl":"ltr";$("language").value=lang;document.querySelectorAll("[data-t]").forEach(n=>n.textContent=T(n.dataset.t));$("labelText").placeholder=T("label");$("home").href="index.html?lang="+encodeURIComponent(lang);$("about").href="about-project.html?lang="+encodeURIComponent(lang);status(statusKey,statusError,extra);controls();list();renderBoard();renderDiscussion();renderUnread()}
$("language").onchange=()=>{lang=$("language").value;try{localStorage.setItem("bas.language",lang);const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(null,"",u)}catch{}localize()};
let openingDb=null;
const DB_TIMEOUT=8000;
 function getDb(){
 if(dbHandle)return Promise.resolve(dbHandle);if(openingDb)return openingDb;
 openingDb=new Promise((resolve,reject)=>{let settled=false;const timer=setTimeout(()=>fail(Error("database open timeout")),DB_TIMEOUT);function fail(e){if(settled)return;settled=true;clearTimeout(timer);reject(e)}try{
 const req=indexedDB.open("mybas.fieldmarkup",1);
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("projects"))req.result.createObjectStore("projects",{keyPath:"id"})};
 req.onsuccess=()=>{const d=req.result;if(settled){d.close();return}settled=true;clearTimeout(timer);dbHandle=d;d.onversionchange=()=>{d.close();if(dbHandle===d)dbHandle=null};d.onclose=()=>{if(dbHandle===d)dbHandle=null};resolve(d)};
 req.onerror=()=>fail(req.error||Error("database"));req.onblocked=()=>fail(Error("blocked"));
 }catch(e){fail(e)}}).finally(()=>{openingDb=null});
 return openingDb
}
async function transaction(mode){
 let d=await getDb();for(let i=0;i<2;i++){try{try{return d.transaction("projects",mode,mode==="readwrite"?{durability:"strict"}:undefined)}catch(e){if(e.name!=="TypeError")throw e;return d.transaction("projects",mode)}}catch(e){if(i||e.name!=="InvalidStateError")throw e;if(dbHandle===d)dbHandle=null;d=await getDb()}}
}
async function db(mode,fn){const tx=await transaction(mode);return new Promise((resolve,reject)=>{let request;const timer=setTimeout(()=>{try{tx.abort()}catch{}reject(Error("database transaction timeout"))},DB_TIMEOUT);const fail=e=>{clearTimeout(timer);reject(e)};try{request=fn(tx.objectStore("projects"))}catch(e){fail(e);return}tx.oncomplete=()=>{clearTimeout(timer);resolve(request.result)};tx.onerror=()=>fail(tx.error||request.error);tx.onabort=()=>fail(tx.error||Error("aborted"))})}
// A list scan retains only small display metadata, never all images and undo histories.
async function projectHeaders(){const tx=await transaction("readonly");return new Promise((resolve,reject)=>{const rows=[],r=tx.objectStore("projects").openCursor(),timer=setTimeout(()=>{try{tx.abort()}catch{}reject(Error("library timeout"))},DB_TIMEOUT);r.onsuccess=()=>{const c=r.result;if(!c)return;const p=c.value;rows.push({id:p.id,name:p.name,w:p.w,h:p.h,updated:p.updated,favorite:p.favorite,comment:p.comment,author:p.author,thumbnail:p.thumbnail,shared:p.shared,shareConfirmed:p.shareConfirmed,syncIntent:p.syncIntent,markCount:Array.isArray(p.marks)?p.marks.length:0});c.continue()};tx.oncomplete=()=>{clearTimeout(timer);resolve(rows)};tx.onerror=()=>{clearTimeout(timer);reject(tx.error)};tx.onabort=()=>{clearTimeout(timer);reject(tx.error||Error("aborted"))}})}
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
const photoBlob=p=>p.blob||(p.photoBytes?new Blob([p.photoBytes],{type:"image/png"}):null);
const clone=p=>({...p,marks:p.marks.slice(),undo:p.undo.slice(),redo:p.redo.slice()});
function rememberActive(v){try{if(v)localStorage.setItem("mybas.markup.active",v);else localStorage.removeItem("mybas.markup.active")}catch{}}
function cancelSave(){clearTimeout(saveTimer);clearTimeout(saveDeadline);saveTimer=saveDeadline=0}
function markSync(p,action){p.syncIntent=action;p.syncVersion=id()}
function saveNow(sync=true){
  cancelSave();if(!project||remote)return Promise.resolve(true);if(!dirty||writingRevision===revision)return queue;
  const rev=revision;
  if(sync&&project.shared&&project.syncIntent!=="unpublish"){markSync(project,project.syncIntent==="publish"?"publish":"update");setShareState(project.id,"sharePending")}
  const snap=clone(project);snap.updated=Date.now();project.updated=snap.updated;writingRevision=rev;
  try{snap.thumbnail=makeThumb(snap,bg);project.thumbnail=snap.thumbnail}catch{}
  status("saving");
  // Start the IndexedDB transaction immediately, including when a page is being hidden.
  const write=db("readwrite",s=>s.put(snap)).then(()=>{
    if(project?.id===snap.id&&!remote&&revision===rev){dirty=false;status("saved")}
    if(sync&&snap.syncIntent)scheduleShareFlush();return true
  },e=>{console.warn("Markup storage write failed:",e?.name||"Error",e?.message||"");if(project?.id===snap.id&&!remote&&revision===rev){dirty=true;status("failed",true)}return false}).finally(()=>{if(writingRevision===rev)writingRevision=-1});
  queue=Promise.all([queue.catch(()=>false),write]).then(x=>x[1]);return queue
}
function changed(immediate=true){if(remote||!project)return;dirty=true;revision++;status("saving");clearTimeout(saveTimer);if(immediate){saveNow();return}saveTimer=setTimeout(saveNow,180);if(!saveDeadline)saveDeadline=setTimeout(saveNow,1000)}
async function canSwitch(){if(remote||!project||!dirty){await queue;return true}return await saveNow()||confirm(T("unsaved"))}
const startNearCanvas=document.createElement('button');startNearCanvas.id='startNearCanvas';startNearCanvas.type='button';startNearCanvas.className='primary';startNearCanvas.hidden=true;startNearCanvas.style.cssText='width:100%;min-height:48px;margin:8px 0 10px;touch-action:manipulation;font-size:16px';view.before(startNearCanvas);
let workspaceView="mine",workspaceRevision=0;
function setWorkspace(next,scroll=true){
 if(scroll)workspaceRevision++;
 if(next==="editor"&&!project)next="mine";workspaceView=next;document.body.dataset.markupWorkspace=next;
 for(const [key,id] of [["editor","jumpEditor"],["mine","jumpMine"],["shared","jumpShared"]])$(id).setAttribute("aria-pressed",String(next===key));
 if(scroll){window.scrollTo({top:0,left:0,behavior:"instant"});if(next==="editor")resizeView();}
}
function drawingEnabled(){return !!project&&!remote&&mode==="markup"&&focusMode&&!busy}
 function controls(){
  const on=!!project,edit=on&&!remote&&mode==="markup";
  $("editor").hidden=!on;$("jumpEditor").disabled=!on;if(!on&&workspaceView==="editor")setWorkspace("mine",false);
  startNearCanvas.hidden=!edit||focusMode;startNearCanvas.style.display=startNearCanvas.hidden?"none":"block";startNearCanvas.disabled=busy;startNearCanvas.textContent="✎  "+T("focus");$("focusToggle").disabled=busy;
  for(const n of ["save","name"])$(n).disabled=!on||remote;
  $("name").readOnly=!edit||busy;$("export").disabled=!on;
  $("undo").disabled=!edit||!project?.undo.length;$("redo").disabled=!edit||!project?.redo.length;$("clear").disabled=!edit||!project?.marks.length;
  $("tools").hidden=!edit||focusMode;document.querySelector(".settings").hidden=!edit||focusMode;$("focusToggle").hidden=!edit&&!reviewFocus;$("focusToggle").setAttribute("aria-pressed",String(focusMode||reviewFocus));$("focusLabel").textContent=T(focusMode||reviewFocus?"showTools":"focus");$("quickHistory").hidden=true;$("quickUndo").disabled=!edit||!project?.undo.length;$("quickRedo").disabled=!edit||!project?.redo.length;document.body.classList.toggle("markup-focus",edit&&focusMode);document.body.classList.toggle("markup-review",on&&reviewFocus);
  $("modeMarkup").disabled=remote;$("modeMarkup").setAttribute("aria-pressed",String(edit));$("modeReview").setAttribute("aria-pressed",String(on&&!edit));
  $("editor").dataset.mode=edit?"markup":"review";$("viewOnly").hidden=!remote;$("originalHint").hidden=remote;
  $("editor").dataset.drawing=String(drawingEnabled());if($("drawGestureHint"))$("drawGestureHint").textContent=T($("editor").dataset.armed==="true"?"drawReady":"hint");$("hint").textContent=T(edit?(focusMode?"hint":"lockedHint"):"reviewHint");$("focusToggle").firstElementChild.textContent=focusMode||reviewFocus?"✓":"✎";
  const notes=$("notes");notes.readOnly=!edit||busy;notes.placeholder=edit?T("notesHint"):T("noNotes");notes.hidden=!edit;notesPreview.hidden=edit;notesPreview.textContent=notes.value||T("noNotes");notesHeading.textContent=T(edit?"notes":"authorNotes");$("noteCount").hidden=!edit;writeCommentButton.hidden=!visibleThread();writeCommentButton.textContent=T("writeComment");
  $("notePolicy").textContent=T(remote||project?.shared?"notesPublic":"notesPrivacy");$("noteCount").textContent=($("notes").value.length)+" / 2000";
  document.querySelectorAll("[data-tool]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tool===tool)));document.querySelectorAll("[data-color]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===color)));
  $("textRow").hidden=!edit||focusMode||tool!=="text";canvas.dataset.pan=String(!drawingEnabled()||tool==="pan");$("widthVal").textContent=width;
  updateShareControls();updateDiscussionControls()
}
function setMode(next){if(!project||busy||remote&&next==="markup")return;resetInteraction();mode=next;reviewFocus=false;if(next!=="markup")focusMode=false;controls();resizeView();if(dirty&&!remote)saveNow()}
function setDrawingFocus(next){if(!project||busy||remote||mode!=="markup"||focusMode===next)return;resetInteraction();if(next&&tool==="text"&&!$("labelText").value.trim()){status("label");$("labelText").focus();return}if(next&&tool==="pan")tool="pen";focusMode=next;lastReviewTap=null;controls();resizeView();if(!next){window.scrollTo({top:0,left:0,behavior:"instant"});if(dirty)saveNow()}}
function enterReview(){if(!project)return;resetInteraction();lastReviewTap=null;focusMode=false;mode="review";reviewFocus=true;controls();fit();if(dirty&&!remote)saveNow();$("focusToggle").focus({preventScroll:true})}
function finishReview(){if(!reviewFocus)return;resetInteraction();lastReviewTap=null;reviewFocus=false;mode=remote?"review":"markup";controls();fit();window.scrollTo({top:0,left:0,behavior:"instant"});$("modeReview").focus({preventScroll:true})}
startNearCanvas.onclick=()=>setDrawingFocus(true);
$("focusToggle").onclick=()=>reviewFocus?finishReview():setDrawingFocus(!focusMode);$("quickUndo").onclick=undo;$("quickRedo").onclick=redo;
$("modeMarkup").onclick=()=>{if(remote||busy||!project)return;if(mode!=="markup")setMode("markup");else $("focusToggle").focus({preventScroll:true})};$("modeReview").onclick=()=>{if(!busy)enterReview()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(reviewFocus||focusMode)){e.preventDefault();if(reviewFocus)finishReview();else setDrawingFocus(false)}});
// A viewport-sized raster avoids huge GPU layers when a large photo is zoomed.
let offsetX=0,offsetY=0,viewW=0,viewH=0,dpr=1,cameraFit=1;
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
    if(!drawingEnabled()){
      offsetX=w<=viewW?(viewW-w)/2:clamp(x,viewW-w,0);
      offsetY=h<=viewH?(viewH-h)/2:clamp(y,viewH-h,0);
    }else{
      const bx=Math.min(viewW/2,w/2),by=Math.min(viewH/2,h/2);
      offsetX=clamp(x,bx-w,viewW-bx);offsetY=clamp(y,by-h,viewH-by);
    }
  }
  cameraFit=fitScale();const pct=Math.round(scale/cameraFit*100);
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
function resizeView(){if(!project||pointers.size||!view.clientWidth||!view.clientHeight)return;if(viewW===view.clientWidth&&viewH===view.clientHeight)return;if(fitMode){fit();return}const anchor=imagePoint(viewW/2,viewH/2),relative=scale/cameraFit;zoomAt(relative*fitScale(),anchor,view.clientWidth/2,view.clientHeight/2)}
async function loadImage(blob){
 const decode=(src)=>new Promise((resolve,reject)=>{const im=new Image(),timer=setTimeout(()=>{im.onload=im.onerror=null;reject(Error("decode timeout"))},10000);im.onload=()=>{clearTimeout(timer);im.onload=im.onerror=null;if(im.naturalWidth&&im.naturalHeight)resolve(im);else reject(Error("empty image"))};im.onerror=()=>{clearTimeout(timer);im.onload=im.onerror=null;reject(Error("decode"))};im.src=src});
 const u=URL.createObjectURL(blob);try{return await decode(u)}catch{return await decode(await blobData(blob))}finally{URL.revokeObjectURL(u)}
}
const blobOf=c=>new Promise((resolve,reject)=>{let done=false;const finish=(b)=>{if(done)return;done=true;clearTimeout(timer);if(b?.size)resolve(b);else reject(Error("encode"))};const fallback=()=>{try{const data=c.toDataURL("image/png"),bytes=Uint8Array.from(atob(data.split(",")[1]),v=>v.charCodeAt(0));finish(new Blob([bytes],{type:"image/png"}))}catch{finish(null)}};const timer=setTimeout(fallback,5000);try{c.toBlob(b=>b?.size?finish(b):fallback(),"image/png")}catch{fallback()}});
async function normalize(file){if(!file||file.size>30*1024*1024||!/^image\//.test(file.type)&&!/\.(png|jpe?g|webp|heic|heif|avif)$/i.test(file.name||""))throw Error("file");const im=await loadImage(file),w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw Error("size");const ratio=Math.min(1,4096/Math.max(w,h),Math.sqrt(12000000/(w*h)));const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*ratio));c.height=Math.max(1,Math.round(h*ratio));const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const wOut=c.width,hOut=c.height,blob=await blobOf(c);c.width=c.height=1;return {blob,w:wOut,h:hOut,scaled:ratio<1,image:ratio===1?im:null}}
function fresh(name,w,h,blob=null){return {id:id(),name,w,h,blob,marks:[],undo:[],redo:[],favorite:false,comment:"",author:"",shared:false,created:Date.now(),updated:Date.now()}}
async function open(p,isNew=false,isRemote=false,decoded=null,restoreWorkspaceRevision=null){if(!p||!Number.isFinite(p.w)||!Number.isFinite(p.h)||p.w<1||p.h<1)throw Error("invalid project");const image=decoded||(photoBlob(p)?await loadImage(photoBlob(p)):null);const normalized={...p,marks:Array.isArray(p.marks)?p.marks:[],undo:Array.isArray(p.undo)?p.undo:[],redo:Array.isArray(p.redo)?p.redo:[]};p=normalized;cancelSave();project=p;bg=image;tool="pen";remote=isRemote;mode=isRemote?"review":"markup";focusMode=false;reviewFocus=isRemote;lastReviewTap=null;dirty=false;revision++;resetInteraction();$("name").value=p.name;$("notes").value=p.comment||"";if(!isRemote)rememberActive(p.id);const preserveWorkspace=restoreWorkspaceRevision!==null&&restoreWorkspaceRevision!==workspaceRevision;
 setWorkspace(preserveWorkspace?workspaceView:"editor",false);controls();
 if(workspaceView==="editor"){fit();render()}else{fitMode=true;viewW=0;viewH=0}
 status(isRemote?"viewOnly":isNew?"saving":"saved");openDiscussion()}
async function create(file){if(busy)return;busy=true;try{if(!await canSwitch())return;let p,scaled=false,decoded=null;if(file){const n=await normalize(file);scaled=n.scaled;decoded=n.image;p=fresh((file.name||T("name")).replace(/\.[^.]+$/,"").slice(0,100)||T("name"),n.w,n.h,null);p.photoBytes=await n.blob.arrayBuffer()}else p=fresh(T("blank"),1600,1000);await open(p,true,false,decoded);dirty=true;revision++;busy=false;controls();window.scrollTo({top:0,left:0,behavior:"instant"});const createdId=p.id,createdRev=revision;saveNow().then(ok=>{if(ok&&scaled&&project?.id===createdId&&revision===createdRev)status("saved",false,T("large"));list()}).catch(()=>status("failed",true))}catch(e){status("bad",true);console.warn("Markup import failed:",e?.name||"Error",e?.message||"")}finally{busy=false;controls()}}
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
function commit(op){if(remote||mode!=="markup"||busy)return;apply(op);project.undo.push(op);if(project.undo.length>40)project.undo.shift();project.redo=[];render();controls();changed()}
function addMark(m){if(!drawingEnabled())return;if(project.marks.length>=500){status("limit",true);return}commit({kind:"add",index:project.marks.length,mark:m})}
function undo(){if(remote||mode!=="markup"||busy||!project?.undo.length)return;const op=project.undo.pop();apply(op,true);project.redo.push(op);render();controls();changed()}
function redo(){if(remote||mode!=="markup"||busy||!project?.redo.length)return;const op=project.redo.pop();apply(op);project.undo.push(op);render();controls();changed()}
function distSeg(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/d)):0;return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
function hit(m,p){const a=m.points[0],b=m.points[m.points.length-1],tol=12/scale+m.width*(m.type==="highlight"?1.5:.5);if(m.type==="text"){ctx.save();ctx.font="700 "+m.font+"px system-ui, sans-serif";const w=ctx.measureText(m.text).width;ctx.restore();return p.x>=a.x-tol&&p.x<=a.x+w+tol&&p.y>=a.y-tol&&p.y<=a.y+m.font+tol}if(m.type==="rect"){const c={x:a.x,y:b.y},d={x:b.x,y:a.y};return Math.min(distSeg(p,a,c),distSeg(p,c,b),distSeg(p,b,d),distSeg(p,d,a))<=tol}if(m.type==="ellipse"){const rx=Math.max(.1,Math.abs(b.x-a.x)/2),ry=Math.max(.1,Math.abs(b.y-a.y)/2);return Math.abs(Math.hypot((p.x-(a.x+b.x)/2)/rx,(p.y-(a.y+b.y)/2)/ry)-1)*Math.min(rx,ry)<=tol}if(m.type==="arrow"&&Math.hypot(p.x-b.x,p.y-b.y)<=tol+m.width*4)return true;if(m.points.length===1)return distSeg(p,a,a)<=tol;return m.points.slice(1).some((q,i)=>distSeg(p,m.points[i],q)<=tol)}
function eraseAt(p){if(!drawingEnabled())return;for(let i=project.marks.length-1;i>=0;i--)if(hit(project.marks[i],p)){commit({kind:"remove",index:i,mark:project.marks[i]});return}}
// Touch snapshots are authoritative on iOS; never combine touch with pointer events.
function preventNativeGesture(e){if(project&&e.cancelable)e.preventDefault()}
for(const type of ["gesturestart","gesturechange","gestureend","contextmenu"])view.addEventListener(type,preventNativeGesture,{passive:false,capture:true});
function point(p){const q=imagePoint(p.x,p.y);return {x:clamp(q.x,0,project.w),y:clamp(q.y,0,project.h)}}
const SWIPE_SLOP=8, STROKE_SLOP=5;
 let inputKind=null,mouseId=null;
 function setArmed(on){$("editor").dataset.armed=String(on);if($("drawGestureHint"))$("drawGestureHint").textContent=T(on?"drawReady":"hint")}
function moving(on){view.dataset.moving=String(on);if(on)$("editor").dataset.interacting="true";else if(!pointers.size)$("editor").dataset.interacting="false"}
function resetInteraction(){setArmed(false);draft=null;pointers.clear();gesture=null;inputKind=null;mouseId=null;moving(false);$("editor").dataset.interacting="false";scheduleRender();if(project)requestAnimationFrame(resizeView)}
function pinch(){const [a,b]=[...pointers.values()];return {distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function startPan(p){setArmed(false);draft=null;gesture={type:"pan",x:p.x,y:p.y,left:offsetX,top:offsetY};moving(true);scheduleRender()}
function startPinch(){setArmed(false);lastReviewTap=null;draft=null;gesture={type:"pinch",last:pinch()};moving(true);scheduleRender()}
function tapAction(mode,p){if(mode==="erase"){eraseAt(p);return}const t=$("labelText").value.trim();if(!t){status("label");$("labelText").focus();return}addMark({type:"text",color,width:width/scale,font:Math.max(14,width*4)/scale,text:t,points:[p]})}
function armDrawing(p,touch){
  gesture={type:tool==="erase"||tool==="text"?"tap":"draw",mode:tool,x:p.x,y:p.y,moved:false,touch};
  if(gesture.type==="draw")draft={type:tool,color,width:width/scale,points:[point(p)]};
  if(touch)setArmed(true);
  scheduleRender()
}
function beginSingle(p,touch){
  $("editor").dataset.interacting="true";
  if(!drawingEnabled()||tool==="pan"||!inImage(p)){startPan(p);return}
  // Explicit Start drawing is the intent gate. A second finger cancels the draft.
  armDrawing(p,touch)
}
function moveSingle(p){
  if(gesture?.type==="pan"){if(Math.hypot(p.x-gesture.x,p.y-gesture.y)>8){gesture.moved=true;lastReviewTap=null}setPosition(gesture.left+p.x-gesture.x,gesture.top+p.y-gesture.y);return}
  if(!gesture)return;
  if(Math.hypot(p.x-gesture.x,p.y-gesture.y)>=(gesture.type==="draw"?STROKE_SLOP:SWIPE_SLOP))gesture.moved=true;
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
let lastReviewTap=null;
function reviewTap(p){const now=Date.now();if(lastReviewTap&&now-lastReviewTap.t<330&&Math.hypot(p.x-lastReviewTap.x,p.y-lastReviewTap.y)<25){lastReviewTap=null;if(fitMode)zoom(scale*2.5,p.x,p.y);else fit()}else lastReviewTap={...p,t:now}}
function finishSingle(p){
  const g=gesture;if(!drawingEnabled()){resetInteraction();return}
  if(g?.type==="draw"&&draft&&(g.moved||Math.hypot(p.x-g.x,p.y-g.y)>=STROKE_SLOP)){const q=point(p);if(!["pen","highlight"].includes(draft.type))draft.points=[draft.points[0],q];else if(draft.points.length<2500)draft.points.push(q);const m=draft;draft=null;addMark(m)}
  else if(g?.type==="tap"&&!g.moved&&Math.hypot(p.x-g.x,p.y-g.y)<SWIPE_SLOP)tapAction(g.mode,point(p));
  resetInteraction();
  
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
  if(pointers.size===1){draft=null;gesture=null;moving(false);beginSingle([...pointers.values()][0],true)}
  else if(pointers.size===2)startPinch();
  else if(pointers.size>2){setArmed(false);draft=null;gesture={type:"blocked"};moving(true);scheduleRender()}
}
function touchMove(e){
  if(!project)return;preventNativeGesture(e);
  if(inputKind!=="touch")return;
  const same=syncTouches(e);
  if(pointers.size===2){if(!same||gesture?.type!=="pinch")startPinch();else movePinch()}
  else if(pointers.size===1){const p=[...pointers.values()][0];if(!same||gesture?.type==="pinch"||gesture?.type==="blocked")startPan(p);else moveSingle(p)}
  else if(!pointers.size)resetInteraction();
  else{setArmed(false);draft=null;gesture={type:"blocked"};scheduleRender()}
}
function touchEnd(e){
  if(project)preventNativeGesture(e);if(inputKind!=="touch")return;
  const was=pointers.size,g=gesture;syncTouches(e);
  if(!pointers.size){
    if(was===1&&e.changedTouches.length){const t=e.changedTouches[0],p=localPoint(t.clientX,t.clientY);if(g?.type==="draw"||g?.type==="tap")finishSingle(p);else{if(!drawingEnabled()&&g?.type==="pan"&&!g.fromPinch&&!g.moved&&Math.hypot(p.x-g.x,p.y-g.y)<8)reviewTap(p);resetInteraction()}}else resetInteraction()
  }else if(pointers.size===1){startPan([...pointers.values()][0]);gesture.fromPinch=true}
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
view.addEventListener("dblclick",e=>{if(project&&!drawingEnabled()){e.preventDefault();const p=localPoint(e.clientX,e.clientY);if(fitMode)zoom(scale*2.5,p.x,p.y);else fit()}});
view.addEventListener("wheel",e=>{if(!project||pointers.size||!(e.ctrlKey||e.metaKey))return;e.preventDefault();const p=localPoint(e.clientX,e.clientY);zoom(scale*Math.exp(-clamp(e.deltaY,-100,100)*.01),p.x,p.y)},{passive:false});
document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{resetInteraction();tool=b.dataset.tool;controls()});document.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{color=b.dataset.color;controls()});$("width").oninput=()=>{width=Number($("width").value);controls()};$("undo").onclick=undo;$("redo").onclick=redo;for(const n of ["undo","redo","quickUndo","quickRedo","clear","plus","minus","fit"]){$(n).addEventListener("dblclick",e=>e.preventDefault());$(n).addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")e.preventDefault()})}$("clear").onclick=()=>{if(project?.marks.length&&confirm(T("clear")+"?"))commit({kind:"clear",marks:project.marks.slice()})};$("minus").onclick=()=>{resetInteraction();zoom(scale/1.3)};$("plus").onclick=()=>{resetInteraction();zoom(scale*1.3)};$("fit").onclick=()=>{resetInteraction();fit()};window.addEventListener("resize",resizeView);if(typeof ResizeObserver!=="undefined"){let resizeFrame=0;const observer=new ResizeObserver(()=>{if(resizeFrame)return;resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;resizeView()})});observer.observe(view)}
$("upload").onclick=()=>{requestPersistence();$("file").click()};$("file").onchange=async()=>{const input=$("file"),file=input.files[0];if(!file)return;try{if(file.size>30*1024*1024)throw Error("file too large");const name=file.name,type=file.type;const bytes=await file.arrayBuffer();const stable=new File([bytes],name,{type});input.value="";await create(stable)}catch{input.value="";status("bad",true)}};$("blank").onclick=()=>{requestPersistence();create(null)};$("name").oninput=()=>{if(project&&!remote&&!busy&&mode==="markup"){project.name=$("name").value.slice(0,100);changed(false)}};$("notes").oninput=()=>{if(project&&!remote&&!busy&&mode==="markup"){project.comment=$("notes").value.slice(0,2000);$("noteCount").textContent=project.comment.length+" / 2000";changed(false)}};$("notes").onblur=()=>{if(dirty&&!remote)saveNow().then(list)};$("name").onblur=()=>{if(project)(dirty?saveNow():queue).then(list)};$("save").onclick=()=>saveNow().then(list);$("refresh").onclick=()=>{list();refreshActivity(true);flushShares()};$("boardRefresh").onclick=()=>refreshBoard();$("boardMore").onclick=()=>refreshBoard(true);$("jumpNew").onclick=()=>{if(!busy)showNewProject()};$("newProjectCancel").onclick=closeNewProject;$("newPhoto").onclick=()=>{closeNewProject();$("upload").click()};$("newBlank").onclick=()=>{closeNewProject();$("blank").click()};$("jumpEditor").onclick=()=>setWorkspace("editor");$("jumpMine").onclick=()=>{setWorkspace("mine");if(!busy&&dirty&&!remote)saveNow()};$("jumpShared").onclick=()=>{setWorkspace("shared");if(!busy&&dirty&&!remote)saveNow();refreshBoard()};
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
    if(project?.id===pid&&!remote){
      Object.assign(project,patch);
      if("name" in patch)$("name").value=project.name;
      dirty=true;revision++;
      if(!await saveNow())return false;
    }else{
      await queue;
      const updated=await patchStored(pid,p=>{
        Object.assign(p,patch);p.updated=Date.now();
        if(p.shared&&"name" in patch&&p.syncIntent!=="unpublish")markSync(p,p.syncIntent==="publish"?"publish":"update");
      });
      if(!updated)throw Error("Missing project");
      if(updated.syncIntent){setShareState(pid,"sharePending");scheduleShareFlush()}
      if(!dirty&&!remote)status("saved");
    }
    await list();return true;
  }catch{status("failed",true);return false}finally{busy=false;controls()}
}
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
function action(cls,icon,label){const b=make("button",cls);b.type="button";b.setAttribute("aria-label",label);b.title=label;const i=make("span","projectIcon",icon);i.setAttribute("aria-hidden","true");b.append(i);return b}
let librarySignature="",libraryRun=null,libraryAgain=false;
function list(){if(libraryRun){libraryAgain=true;return libraryRun}libraryRun=(async()=>{do{libraryAgain=false;await renderLibrary()}while(libraryAgain)})().finally(()=>{libraryRun=null});return libraryRun}
async function renderLibrary(){
  const root=$("library");
  try{
    const projects=await projectHeaders();
    projects.sort((a,b)=>Number(!!b.favorite)-Number(!!a.favorite)||b.updated-a.updated);
    const signature=JSON.stringify([lang,remote?null:project?.id,shareReady,projects.map(({thumbnail,...p})=>[p,thumbnail?.length||0,activity.get(p.id),seen(p.id),shareStates.get(p.id)])]);
    if($("libraryStatus").textContent===T("libraryFailed"))$("libraryStatus").textContent="";if(signature===librarySignature)return;
    const fragment=document.createDocumentFragment();
    for(const p of projects){
      const active=!remote&&project?.id===p.id,row=make("div","saved"),b=make("button","open"),small=make("small"),tools=make("div","savedActions");
      row.dataset.projectId=p.id;row.dataset.favorite=String(!!p.favorite);row.dataset.active=String(active);
      b.type="button";if(p.thumbnail){const img=make("img","localThumb");img.src=p.thumbnail;img.alt="";img.loading="lazy";img.decoding="async";b.append(img)}b.append(make("span","projectTitle",p.name||T("name")));
      if(active)b.append(make("span","activeProject",T("activeProject")));
      small.textContent=new Date(p.updated).toLocaleString(lang)+" · "+p.w+" × "+p.h+" · "+p.markCount;b.append(small);if(p.comment)b.append(make("small","noteExcerpt",p.comment));if(p.shared){const a=activity.get(p.id);if(p.author)b.append(make("small","drawingAuthor",T("authorLabel")+": "+p.author));if(a?.comment_count)b.append(make("span","discussionBadge"+(hasUnread(p.id,a)?" unread":""),T(hasUnread(p.id,a)?"newComments":"comments")+" · "+a.comment_count))}if(p.shared||p.syncIntent)b.append(make("small","shareState",T(shareStates.get(p.id)|| (p.syncIntent?"sharePending":p.shareConfirmed?"published":"shareFailed"))));
      b.onclick=()=>openLocal(p.id);
      const star=action("favorite",p.favorite?"★":"☆",T(p.favorite?"unfavorite":"favorite"));
      star.setAttribute("aria-pressed",String(!!p.favorite));star.onclick=()=>updateProjectMeta(p.id,{favorite:!p.favorite});
      const rename=action("rename","✎",T("rename"));rename.onclick=()=>openRename(p);
      const share=action("shareToggle",p.shared?"●":"○",T("share"));share.setAttribute("role","switch");share.dataset.state=p.shared?(shareStates.get(p.id)||(p.syncIntent?"sharePending":p.shareConfirmed?"published":"shareFailed")):"privateOnly";share.setAttribute("aria-checked",String(!!p.shared));share.disabled=!shareReady;share.onclick=()=>toggleShare(p.id);const del=action("delete","×",T("del"));del.onclick=async()=>{if(busy||!confirm(T("confirmDel")))return;busy=true;try{if(!remote&&project?.id===p.id&&dirty&&!await saveNow())return;await queue;const latest=await db("readonly",s=>s.get(p.id));if(latest?.shared||latest?.syncIntent){if(!shareReady||!await requestUnpublish(latest))return}if(!remote&&project?.id===p.id){cancelSave();project=null;bg=null;resetInteraction();dirty=false;rememberActive(null);$("name").value="";$("notes").value="";controls();status("empty")}await db("readwrite",s=>s.delete(p.id));await list();refreshBoard()}catch{status("failed",true)}finally{busy=false}};
      tools.append(share,star,rename,del);row.append(b,tools);fragment.append(row)
    }
    if(!projects.length)fragment.append(document.createTextNode(T("none")));root.replaceChildren(fragment);librarySignature=signature;
  }catch{librarySignature="";$("libraryStatus").textContent=T("libraryFailed")}
}
let sharingBusy=false,pendingLocalOpen=null;
async function openLocal(pid){
 if(busy){if(sharingBusy)pendingLocalOpen=pid;return}
 if(!remote&&project?.id===pid){setWorkspace("editor");return}
 busy=true;$("libraryStatus").textContent=T("opening");
 try{if(!await canSwitch())return;const p=await db("readonly",s=>s.get(pid));if(!p)throw Error("missing");await open(p);window.scrollTo({top:0,left:0,behavior:"instant"});list()}
 catch{$("libraryStatus").textContent=T("openFailed");if(!project)status("openFailed",true)}finally{busy=false;controls();if($("libraryStatus").textContent===T("opening"))$("libraryStatus").textContent=""}
}
// Shared copies are flattened images; edit history and owner capabilities never leave the local editor.
const cfg=window.MB_SHARE_CONFIG||{},shareReady=typeof cfg.url==="string"&&/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url)&&typeof cfg.key==="string"&&publicKey(cfg.key);
function publicKey(key){if(/^sb_publishable_[A-Za-z0-9_-]{12,}$/.test(key))return true;try{return key.split(".").length===3&&JSON.parse(atob(key.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="anon"}catch{return false}}
const shareStates=new Map();let shareQueue=Promise.resolve(),board=[],boardState=shareReady?"boardLoading":"shareUnavailable",boardOffset=0,boardMore=false,boardRequest=0;
function ownerToken(){const bytes=new Uint8Array(32);crypto.getRandomValues(bytes);return Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("")}
function snapshotCanvas(p,image,maxSide){
 const ratio=Math.min(1,maxSide/Math.max(p.w,p.h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(p.w*ratio));c.height=Math.max(1,Math.round(p.h*ratio));
 const g=c.getContext("2d");g.scale(c.width/p.w,c.height/p.h);g.fillStyle="#fff";g.fillRect(0,0,p.w,p.h);if(image)g.drawImage(image,0,0,p.w,p.h);for(const m of p.marks)paintMark(m,g);return c
}
function makeThumb(p,image){const c=snapshotCanvas(p,image,400);const out=c.toDataURL("image/jpeg",.78);c.width=c.height=1;return out}
async function shareSnapshot(p){
 const image=photoBlob(p)?await loadImage(photoBlob(p)):null,c=snapshotCanvas(p,image,4096);let data=c.toDataURL("image/png");
 if(data.length>5500000)data=c.toDataURL("image/jpeg",.9);
 if(data.length>5500000)data=c.toDataURL("image/jpeg",.72);
 if(data.length>5500000){c.width=c.height=1;throw Error("image too large")}
 const w=c.width,h=c.height;c.width=c.height=1;
 return {p_id:p.id,p_token:p.shareToken,p_title:(p.name||"Markup").slice(0,100),p_comment:(p.comment||"").slice(0,2000),p_width:w,p_height:h,p_image:data,p_thumb:makeThumb(p,image)}
}
async function rpc(name,args={}){
 if(!shareReady)throw Error("storage not configured");
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try{const res=await fetch(cfg.url.replace(/\/$/,"")+"/rest/v1/rpc/"+name,{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.key,...(cfg.key.startsWith("eyJ")?{Authorization:"Bearer "+cfg.key}:{})},body:JSON.stringify(args),cache:"no-store",signal:controller.signal});
 if(!res.ok)throw Error("share "+res.status);return await res.json()}finally{clearTimeout(timer)}
}
function updateShareControls(){
 const p=project,on=!!p&&!remote,wanted=on&&!!p.shared,state=wanted?(shareStates.get(p.id)||(p.syncIntent?"sharePending":p.shareConfirmed?"published":"shareFailed")):"privateOnly";
 $("shareProject").hidden=!on;$("shareProject").disabled=!on||!shareReady||busy;$("shareProject").setAttribute("aria-checked",String(wanted));
 $("shareLabel").textContent=T("share");$("shareInfo").textContent=T(!shareReady?"shareUnavailable":state);$("shareInfo").hidden=!on;
 $("shareRetry").hidden=!wanted||!["shareFailed","offlineSync","sharePending"].includes(state);$("shareRetry").disabled=!shareReady||busy;
}
function setShareState(pid,state){shareStates.set(pid,state);updateShareControls();for(const row of document.querySelectorAll(".saved[data-project-id]"))if(row.dataset.projectId===pid){const node=row.querySelector(".shareState");if(node)node.textContent=T(state);const toggle=row.querySelector(".shareToggle");if(toggle)toggle.dataset.state=state}}
// Persistent per-project outbox. Network completion never replaces local drawing data.
async function patchStored(pid,fn){
 const tx=await transaction("readwrite");return new Promise((resolve,reject)=>{
  const store=tx.objectStore("projects"),r=store.get(pid);let result=null;
  const fail=e=>{clearTimeout(timer);reject(e)};
  const timer=setTimeout(()=>{try{tx.abort()}catch{}fail(Error("sync storage timeout"))},DB_TIMEOUT);
  r.onsuccess=()=>{try{if(r.result){const p=r.result;if(fn(p)!==false){store.put(p);result=p}}}catch(e){try{tx.abort()}catch{}fail(e)}};
  tx.oncomplete=()=>{clearTimeout(timer);resolve(result)};tx.onerror=()=>fail(tx.error||r.error||Error("sync storage"));tx.onabort=()=>fail(tx.error||Error("aborted"))
 })
}
function mirrorSync(p){
 if(!remote&&project?.id===p.id){for(const k of ["shared","shareToken","shareConfirmed","syncIntent","syncVersion","author"])project[k]=p[k]}
}
async function stageShare(p,action){
 const version=id(),token=p.shareToken||ownerToken(),author=p.author||profileName();
 const result=await patchStored(p.id,latest=>{latest.shareToken=token;if(action==="publish"||!latest.author)latest.author=author;latest.shared=action!=="unpublish"||latest.shared;latest.syncIntent=action;latest.syncVersion=version});
 if(result){mirrorSync(result);setShareState(p.id,"sharePending")}return result
}
function scheduleShareFlush(){if(!shareReady)return;clearTimeout(shareFlushTimer);shareFlushTimer=setTimeout(()=>flushShares(),850)}
let flushing=false,flushAgain=false,flushPromise=Promise.resolve(false),retryTimer=0,retryDelay=3000;
function scheduleRetry(){clearTimeout(retryTimer);if(!shareReady||!navigator.onLine||document.hidden)return;retryTimer=setTimeout(()=>flushShares(),retryDelay);retryDelay=Math.min(60000,retryDelay*2)}
function flushShares(){
 if(!shareReady)return Promise.resolve(false);
 if(flushing){flushAgain=true;return flushPromise}
 clearTimeout(retryTimer);flushing=true;flushPromise=(async()=>{
  let all=true;
  try{
   const rows=await projectHeaders();
   for(const row of rows){
    if(!row.syncIntent)continue;
    if(!navigator.onLine){setShareState(row.id,"offlineSync");all=false;continue}
    const p=await db("readonly",s=>s.get(row.id));if(!p?.syncIntent)continue;
    const action=p.syncIntent,version=p.syncVersion;
    setShareState(p.id,"sharePending");
    try{
     if(action==="unpublish"){if(await rpc("markup_unpublish",{p_id:p.id,p_token:p.shareToken})!==true)throw Error("unpublish")}
     else{const args={...await shareSnapshot(p),p_activate:action==="publish"};if(await (p.author?rpc("markup_publish_named",{...args,p_author:p.author}):rpc("markup_publish",args))!==true)throw Error("publish")}
     const done=await patchStored(p.id,latest=>{if(latest.syncVersion!==version)return false;latest.syncIntent=null;latest.shareConfirmed=action!=="unpublish";latest.shared=action!=="unpublish"});
     if(done){
      // A newer in-memory edit can be waiting for its IndexedDB commit.
      if(remote||project?.id!==done.id||project.syncVersion===version){mirrorSync(done);setShareState(p.id,action==="unpublish"?"privateOnly":"published")}else{flushAgain=true;setShareState(p.id,"sharePending")}
     }else flushAgain=true;
    }catch{setShareState(p.id,navigator.onLine?"shareFailed":"offlineSync");all=false}
   }
   refreshBoard();refreshActivity();updateDiscussionControls();if(visibleThread())loadDiscussion();if(all)retryDelay=3000;else scheduleRetry();return all
  }catch{scheduleRetry();return false}
  finally{flushing=false;if(flushAgain){flushAgain=false;scheduleShareFlush()}}
 })();return flushPromise
}
async function requestUnpublish(p){
 await stageShare(p,"unpublish");await flushShares();const latest=await db("readonly",s=>s.get(p.id));
 return !!latest&&!latest.shared&&!latest.syncIntent
}
async function toggleShare(pid){
 if(!shareReady||busy)return;busy=true;sharingBusy=true;$("name").readOnly=true;$("notes").readOnly=true;resetInteraction();controls();
 try{
  if(!remote&&project?.id===pid&&dirty&&!await saveNow(false))return;
  await queue;
  const p=await db("readonly",s=>s.get(pid));if(!p)return;
  if(!p.shared&&!requireName())return;
  if(!p.shared&&!confirm(T("publicConfirm")))return;
  if(p.shared){await stageShare(p,"unpublish")}else{await stageShare(p,"publish")}
  controls();list();flushShares()
 }catch{setShareState(pid,"shareFailed")}finally{sharingBusy=false;busy=false;controls();const next=pendingLocalOpen;pendingLocalOpen=null;if(next)openLocal(next)}
}
$("shareProject").onclick=()=>{if(project&&!remote)toggleShare(project.id)};
$("shareRetry").onclick=async()=>{if(!project||remote||!project.shared||busy)return;const pid=project.id;if(dirty&&!await saveNow(false))return;const p=await db("readonly",s=>s.get(pid));if(!p)return;if(!p.syncIntent){if(!confirm(T("publicConfirm")))return;await stageShare(p,"publish")}await flushShares()};
window.addEventListener("online",()=>{retryDelay=3000;flushShares();refreshBoard()});
window.addEventListener("offline",()=>{clearTimeout(retryTimer);if(project&&!remote&&project.syncIntent)setShareState(project.id,"offlineSync")});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&shareReady){flushShares();refreshBoard()}});
let boardSignature="",boardFlight=null,boardAgain=false;
function renderBoard(){
 const root=$("sharedLibrary");$("boardRefresh").disabled=!shareReady;$("boardMore").hidden=!boardMore;
 $("boardStatus").textContent=T(boardState||"");$("boardStatus").hidden=!boardState;
 const sig=JSON.stringify([lang,board.map(({thumb,...p})=>[p,thumb?.length||0])]);if(sig===boardSignature)return;boardSignature=sig;const fragment=document.createDocumentFragment();
 for(const p of board){const card=make("article","sharedCard"),img=make("img","sharedThumb"),content=make("div","sharedContent"),b=make("button","sharedOpen",T("openDrawing"));img.alt="";img.loading="lazy";img.decoding="async";if(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(p.thumb||""))img.src=p.thumb;
 content.append(make("span","viewTag",T("viewOnly")),make("h3","",p.title||"Markup"),make("small","",new Date(p.updated_at).toLocaleString(lang)));
 content.append(make("small","drawingAuthor",T("authorLabel")+": "+(p.author||T("unnamed"))),make("span","discussionBadge",T("comments")+" · "+(p.comment_count||0)));if(p.comment)content.append(make("p","noteExcerpt",p.comment));b.onclick=()=>openShared(p.id);content.append(b);card.append(img,content);fragment.append(card)}root.replaceChildren(fragment)
}
function refreshBoard(append=false){if(boardFlight){if(!append)boardAgain=true;return boardFlight}boardFlight=(async()=>{await loadBoard(append);if(boardAgain){boardAgain=false;await loadBoard(false)}})().finally(()=>{boardFlight=null;if(boardAgain){boardAgain=false;refreshBoard()}});return boardFlight}
async function loadBoard(append=false){
 if(!shareReady){renderBoard();return}
 const req=++boardRequest,offset=append?boardOffset:0;boardState="boardLoading";renderBoard();
 try{const rows=await rpc("markup_list",{p_offset:offset});if(req!==boardRequest)return;if(!Array.isArray(rows))throw Error("list");
   board=append?[...new Map([...board,...rows].map(p=>[p.id,p])).values()]:rows;boardOffset=offset+rows.length;boardMore=rows.length===30;boardState=board.length?"":"boardEmpty";renderBoard()
 }catch{if(req!==boardRequest)return;boardState="shareFailed";renderBoard()}
}
async function openShared(pid){
 if(busy)return;busy=true;$("boardStatus").hidden=false;$("boardStatus").textContent=T("opening");
 try{if(!await canSwitch())return;const p=await rpc("markup_read",{p_id:pid});if(!p||!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(p.image||""))throw Error("missing");
 const res=await fetch(p.image),blob=await res.blob();await open({id:p.id,name:p.title,author:p.author||"",comment:p.comment||"",w:p.width,h:p.height,blob,marks:[],undo:[],redo:[],updated:Date.parse(p.updated_at)},false,true);await list()
 }catch{boardState="shareFailed";renderBoard()}finally{busy=false;controls();renderBoard()}
}
// Portable local backup (including the owner's private capability). Never upload this file.
function downloadFile(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
function blobData(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})}
function backupStatus(key,details=""){$("backupStatus").textContent=T(key)+(details?" · "+details:"")}
$("backup").onclick=async()=>{
 if(busy)return;busy=true;
 try{if(dirty&&!await saveNow())return;await queue;const rows=await db("readonly",s=>s.getAll()),out=[];
 for(const p of rows){const {blob,photoBytes,...meta}=p;const image=photoBlob(p);out.push({...meta,background:image?await blobData(image):null})}
 downloadFile(new Blob([JSON.stringify({format:"mybas-markups",version:1,projects:out})],{type:"application/json"}),"MyBAS-Markups-"+new Date().toISOString().slice(0,10)+".json");backupStatus("backupDone",String(rows.length))
 }catch{backupStatus("backupFailed")}finally{busy=false}
};
const allowedMark=new Set(["pen","line","arrow","rect","ellipse","text","highlight"]);
function validMark(m){return !!m&&allowedMark.has(m.type)&&/^#[0-9a-f]{6}$/i.test(m.color)&&Number.isFinite(m.width)&&m.width>0&&m.width<100000&&Array.isArray(m.points)&&m.points.length>0&&m.points.length<=2500&&m.points.every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.x)<=10000&&Math.abs(p.y)<=10000)&&(m.type!=="text"||typeof m.text==="string"&&m.text.length<=160&&Number.isFinite(m.font)&&m.font>0&&m.font<100000)}
function validOp(o){return !!o&&(o.kind==="clear"?Array.isArray(o.marks)&&o.marks.length<=500&&o.marks.every(validMark):["add","remove"].includes(o.kind)&&Number.isInteger(o.index)&&o.index>=0&&o.index<=500&&validMark(o.mark))}
async function restoreRecord(p){
 if(!p||typeof p.id!=="string"||!(/^[A-Za-z0-9-]{10,80}$/).test(p.id)||!Number.isInteger(p.w)||!Number.isInteger(p.h)||p.w<1||p.h<1||p.w>4096||p.h>4096||p.w*p.h>12000000||!Array.isArray(p.marks)||p.marks.length>500||!p.marks.every(validMark))throw Error("record");
 let blob=null,image=null;
 if(p.background){if(typeof p.background!=="string"||!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p.background))throw Error("image");blob=await (await fetch(p.background)).blob();image=await loadImage(blob);if(image.naturalWidth!==p.w||image.naturalHeight!==p.h)throw Error("size")}
 const token=typeof p.shareToken==="string"&&/^[a-f0-9]{64}$/.test(p.shareToken)?p.shareToken:null;
 const restored={id:p.id,name:String(p.name||"Markup").slice(0,100),comment:String(p.comment||"").slice(0,2000),author:String(p.author||"").slice(0,60),w:p.w,h:p.h,blob:null,photoBytes:blob?await blob.arrayBuffer():null,marks:p.marks,undo:Array.isArray(p.undo)&&p.undo.length<=40&&p.undo.every(validOp)?p.undo:[],redo:Array.isArray(p.redo)&&p.redo.length<=40&&p.redo.every(validOp)?p.redo:[],favorite:!!p.favorite,created:Number.isFinite(p.created)?p.created:Date.now(),updated:Number.isFinite(p.updated)?p.updated:Date.now(),shared:!!p.shared&&!!token,shareToken:token,shareConfirmed:false,syncIntent:null,syncVersion:null};
 restored.thumbnail=makeThumb(restored,image);return restored
}
$("restore").onclick=()=>$("backupFile").click();
$("backupFile").onchange=async()=>{const file=$("backupFile").files[0];$("backupFile").value="";if(!file||busy)return;busy=true;
 try{if(file.size>150*1024*1024)throw Error("size");if(dirty&&!await saveNow())return;await queue;const data=JSON.parse(await file.text());if(data.format!=="mybas-markups"||data.version!==1||!Array.isArray(data.projects)||data.projects.length>1000)throw Error("format");
 const current=await db("readonly",s=>s.getAll()),ids=new Set(current.map(p=>p.id)),records=[];let skipped=0;
 for(const p of data.projects){if(ids.has(p?.id)){skipped++;continue}const r=await restoreRecord(p);ids.add(r.id);records.push(r)}
 // All-or-nothing import; add() never overwrites an existing ID.
 const d=await getDb();await new Promise((resolve,reject)=>{const tx=d.transaction("projects","readwrite"),store=tx.objectStore("projects");for(const r of records)store.add(r);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error("aborted"))});
 await list();backupStatus("restored",records.length+" / "+skipped)
 }catch{backupStatus("backupFailed")}finally{busy=false}
};
function showNewProject(){const d=$("newProjectDialog");if(d.open)return;try{if(typeof d.showModal==="function"){d.showModal();return}}catch{}d.setAttribute("open","");d.classList.add("dialogFallback")}
 function closeNewProject(){const d=$("newProjectDialog");if(d.classList.contains("dialogFallback")){d.classList.remove("dialogFallback");d.removeAttribute("open")}else if(typeof d.close==="function")d.close();else d.removeAttribute("open")}
 function requestPersistence(){try{if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{})}catch{}}
// Public discussion is independent of drawing ownership; names are not credentials.
const activity=new Map(),commentDrafts=new Map();let thread=[],threadId=null,threadStatus="",threadRequest=0,sending=false,pendingComment=null,activityBusy=false,activityQueued=false;
const notesHeading=document.querySelector('.notesHead [data-t="notes"]');
const notesPreview=document.createElement("p");notesPreview.id="notesPreview";notesPreview.className="notesPreview";notesPreview.hidden=true;$("notes").after(notesPreview);
const writeCommentButton=document.createElement("button");writeCommentButton.id="writeComment";writeCommentButton.type="button";writeCommentButton.className="primary";writeCommentButton.hidden=true;$("notePolicy").after(writeCommentButton);
const composer=$("commentForm"),commentInput=$("commentInput");
$("discussionList").before(composer);
const commentNameLabel=document.createElement("label");commentNameLabel.htmlFor="commentName";commentNameLabel.dataset.t="displayName";commentNameLabel.textContent=T("displayName");
const commentName=document.createElement("input");commentName.id="commentName";commentName.maxLength=60;commentName.autocomplete="nickname";commentName.type="text";commentName.required=true;composer.prepend(commentNameLabel,commentName);
const commentLabel=document.createElement("label");commentLabel.htmlFor="commentInput";commentLabel.dataset.t="writeComment";commentLabel.textContent=T("writeComment");commentInput.before(commentLabel);
commentInput.setAttribute("inputmode","text");commentInput.setAttribute("autocapitalize","sentences");commentInput.spellcheck=true;
writeCommentButton.onclick=()=>{if(!visibleThread())return;const target=profileName()?commentInput:commentName;target.focus();target.scrollIntoView({block:"center",behavior:"instant"})};
const editingText=el=>!!el?.matches?.("input:not([type=range]):not([type=file]):not([readonly]):not([disabled]),textarea:not([readonly]):not([disabled])");
document.addEventListener("focusin",e=>{if(editingText(e.target))document.body.classList.add("markup-typing")});
document.addEventListener("focusout",()=>{requestAnimationFrame(()=>{document.body.classList.toggle("markup-typing",editingText(document.activeElement))})});
const profile=$("displayName");
try{profile.value=localStorage.getItem("mybas.markup.displayName")||""}catch{}
function profileName(){return profile.value.trim().slice(0,60)}
profile.addEventListener("input",()=>{try{localStorage.setItem("mybas.markup.displayName",profileName())}catch{}});
function requireName(){if(profileName())return true;profile.setCustomValidity(T("nameHint"));profile.scrollIntoView({block:"center"});profile.focus();profile.reportValidity();return false}
profile.addEventListener("input",()=>{profile.setCustomValidity("");commentName.value=profile.value;commentName.setCustomValidity("")});
commentName.value=profile.value;commentName.addEventListener("input",()=>{commentName.setCustomValidity("");profile.value=commentName.value;profile.dispatchEvent(new Event("input"))});
function seen(pid){try{return Number(localStorage.getItem("mybas.markup.seen."+pid))||0}catch{return 0}}
function hasUnread(pid,a){return Number(a.last_seq)>seen(pid)}
function renderUnread(){const count=[...activity].filter(([id,a])=>hasUnread(id,a)).length,b=$("unreadCount");b.hidden=!count;b.textContent=String(count);b.setAttribute("aria-label",T("newComments")+": "+count)}
function visibleThread(){return !!project&&(remote||project.shared&&project.shareConfirmed)&&shareReady}
function updateDiscussionControls(){
 $("discussionPanel").hidden=!visibleThread();writeCommentButton.hidden=!visibleThread();
 $("discussionAuthor").textContent=project?T("authorLabel")+": "+(project.author||T("unnamed")):"";
 $("commentInput").placeholder=T("commentPrompt");$("commentInput").setAttribute("aria-label",T("commentPrompt"));if(commentInput.readOnly!==sending)commentInput.readOnly=sending;commentName.readOnly=sending;$("sendComment").disabled=sending||!visibleThread();
 if(visibleThread()&&threadId!==project.id)openDiscussion();
}
function openDiscussion(){threadRequest++;thread=[];threadId=project?.id||null;threadStatus="";$("commentInput").value=commentDrafts.get(threadId)||"";pendingComment=null;renderDiscussion();if(visibleThread())loadDiscussion()}
$("commentInput").addEventListener("input",()=>{if(threadId)commentDrafts.set(threadId,$("commentInput").value)});
function renderDiscussion(){
 const root=$("discussionList");root.replaceChildren();
 $("discussionStatus").textContent=threadStatus?T(threadStatus):!thread.length?T("noComments"):"";
 for(const c of thread){const row=make("article","discussionMessage"),top=make("div","discussionMeta"),avatar=make("span","discussionAvatar",Array.from(c.author||"?")[0].toUpperCase()),who=make("div","discussionWho");who.append(make("strong","",c.author),make("small","",new Date(c.created_at).toLocaleString(lang)));top.append(avatar,who);
 if(project&&!remote&&project.shareToken){const b=action("commentRemove","×",T("removeComment"));b.onclick=async()=>{const p=project;if(!confirm(T("removeComment")+"?"))return;try{if(!await rpc("markup_comment_remove",{p_id:p.id,p_token:p.shareToken,p_seq:c.seq}))throw Error("remove");if(project?.id===p.id)await loadDiscussion();refreshActivity()}catch{threadStatus="commentFailed";renderDiscussion()}};top.append(b)}
 row.append(top,make("p","",c.body));root.append(row)}
}
async function loadDiscussion(){
 if(!visibleThread()||pointers.size)return;const pid=project.id,request=++threadRequest;
 try{const rows=await rpc("markup_discuss",{p_id:pid});if(request!==threadRequest||project?.id!==pid)return;
 if(!Array.isArray(rows)){thread=[];threadStatus="discussionUnavailable";renderDiscussion();return}
 const changed=JSON.stringify(thread)!==JSON.stringify(rows)||threadStatus==="discussionUnavailable";thread=rows;threadId=pid;if(threadStatus==="discussionUnavailable")threadStatus="";if(changed)renderDiscussion()
 }catch{if(request===threadRequest){threadStatus="discussionUnavailable";renderDiscussion()}}
}
function markThreadRead(){
 if(!visibleThread()||remote||threadId!==project.id||document.hidden||workspaceView!=="editor")return;
 const r=$("discussionPanel").getBoundingClientRect();if(!r.width||!r.height||r.top>=innerHeight||r.bottom<=0)return;
 const last=Math.max(0,...thread.map(c=>Number(c.seq)||0));if(last>seen(project.id)){try{localStorage.setItem("mybas.markup.seen."+project.id,String(last))}catch{}renderUnread();list()}
}
let readTimer=0;window.addEventListener("scroll",()=>{clearTimeout(readTimer);readTimer=setTimeout(markThreadRead,250)},{passive:true});
async function refreshActivity(manual=false){
 if(!shareReady||(!manual&&document.hidden))return;if(activityBusy){if(manual)activityQueued=true;return}activityBusy=true;
 try{const own=(await projectHeaders()).filter(p=>p.shared).map(p=>p.id),next=new Map();
 for(let i=0;i<own.length;i+=100){const a=await rpc("markup_activity",{p_ids:own.slice(i,i+100)});if(Array.isArray(a))for(const p of a)next.set(p.id,p)}
 activity.clear();for(const [k,v] of next)activity.set(k,v);renderUnread();await list()
 }catch{}finally{activityBusy=false;if(activityQueued){activityQueued=false;refreshActivity(true)}}
}
$("discussionRefresh").onclick=async()=>{await loadDiscussion();markThreadRead();refreshActivity(true)};
$("commentForm").onsubmit=async e=>{
 e.preventDefault();if(sending||!visibleThread())return;if(!profileName()){commentName.setCustomValidity(T("nameHint"));commentName.focus();commentName.reportValidity();return}
 const pid=project.id,body=$("commentInput").value.trim(),author=profileName();if(!body){commentInput.focus();return}
 if(!pendingComment||pendingComment.pid!==pid||pendingComment.body!==body||pendingComment.author!==author)pendingComment={pid,body,author,request:id()};
 const request=pendingComment.request;sending=true;updateDiscussionControls();
 try{if(!await rpc("markup_comment_add",{p_id:pid,p_request:request,p_author:author,p_body:body}))throw Error("comment");
 if(project?.id===pid){if($("commentInput").value.trim()===body){$("commentInput").value="";commentDrafts.delete(pid)}pendingComment=null;threadStatus="commentSent";await loadDiscussion();markThreadRead()}refreshActivity();refreshBoard()
 }catch{if(project?.id===pid){threadStatus="commentFailed";renderDiscussion()}}finally{sending=false;updateDiscussionControls()}
};
function pollDiscussion(){if(document.hidden||!shareReady)return;refreshActivity();if(visibleThread())loadDiscussion().then(markThreadRead)}
window.addEventListener("online",pollDiscussion);document.addEventListener("visibilitychange",pollDiscussion);setInterval(pollDiscussion,20000);
async function init(){busy=true;const initialWorkspaceRevision=workspaceRevision;try{localize();const key=localStorage.getItem("mybas.markup.active");if(key){const p=await db("readonly",s=>s.get(key));if(p)await open(p,false,false,null,initialWorkspaceRevision)}}catch(e){console.warn("Markup startup:",e?.message||e);status("openFailed",true)}finally{busy=false;controls()}list();refreshBoard();flushShares();pollDiscussion()}
init();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();