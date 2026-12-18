"use strict";
(()=>{
const data={"auto":[["Fundamentals|Основы BAS|Основи BAS","Sensor → controller → output → process","AI / BI / AO / BO|Типы точек|Типи точок","An analog input represents a measured quantity; a binary input represents two states. An analog output commands a range, while a binary output commands a state. Match the point list to the controller configuration before interpreting a value.|AI — измеряемая величина, BI — два состояния, AO — управляющий диапазон, BO — команда состояния. Сверяй точку с конфигурацией контроллера.|AI — вимірювана величина, BI — два стани, AO — керувальний діапазон, BO — команда стану. Звіряй точку з конфігурацією контролера.","A displayed 50% is a normalized command, not proof of 50% valve travel.|50% на экране — команда, а не доказательство положения клапана.|50% на екрані — команда, а не доказ положення клапана.","field-guides.html#wiring"],["Signals|Сигналы|Сигнали","0–10 V · 4–20 mA · NO / NC","Scaling and feedback|Масштабирование и обратная связь|Масштабування та зворотний зв’язок","Ideal 4–20 mA scaling maps 4 mA to the lower endpoint and 20 mA to the upper endpoint. NO and NC describe a contact in its normal condition, not a voltage. Check polarity, supply and signal type against the device documentation.|В идеальной шкале 4 мА — нижняя граница, 20 мА — верхняя. NO/NC описывают нормальное состояние контакта, а не напряжение. Сверяй полярность, питание и тип сигнала с документацией.|В ідеальній шкалі 4 мА — нижня межа, 20 мА — верхня. NO/NC описують нормальний стан контакту, а не напругу. Звіряй полярність, живлення й тип сигналу з документацією.","At 50% an ideal 4–20 mA command is 12 mA. Confirm the real configured range.|При 50% идеальный сигнал 4–20 мА равен 12 мА. Уточняй реальный диапазон.|При 50% ідеальний сигнал 4–20 мА дорівнює 12 мА. Уточнюй реальний діапазон.","learning-studio.html#lab"],["HVAC|HVAC и устройства|HVAC та пристрої","Thermostat → FCU · ERV · AHU","Fan coils, valves and airflow|Фанкойлы, клапаны и воздух|Фанкойли, клапани й повітря","A fan coil transfers heat through a coil and moves room air with a fan. An ERV exchanges energy between supply and exhaust air streams. A thermostat request may be limited by scheduling, interlocks, operating mode and the actual equipment sequence.|Фанкойл передаёт тепло через теплообменник и перемещает воздух вентилятором. ERV обменивается энергией между притоком и вытяжкой. Запрос термостата зависит от расписания, блокировок и алгоритма.|Фанкойл передає тепло через теплообмінник та переміщує повітря вентилятором. ERV обмінює енергію між припливом і витяжкою. Запит термостата залежить від розкладу, блокувань та алгоритму.","Record equipment tag, demand, mode and feedback before escalating a mismatch.|Запиши тег устройства, запрос, режим и обратную связь перед передачей проблемы.|Запиши тег пристрою, запит, режим і зворотний зв’язок перед передачею проблеми.","field-guides.html#equipment-pro"],["Wiring|Монтаж|Монтаж","22/4 · 18/2 · shield · terminal","Control cable and documentation|Кабели управления и документация|Кабелі керування та документація","Conductor count and gauge are only part of cable selection. Verify insulation rating, circuit class, shielding, approved cable schedule, routing and termination requirements. Identify both ends by the approved tag list; do not infer functions from insulation color.|Число жил и калибр — лишь часть выбора кабеля. Проверяй изоляцию, класс цепи, экран, кабельный журнал, трассу и оконцевание. Маркируй оба конца; не определяй назначение по цвету.|Кількість жил і калібр — лише частина вибору кабелю. Перевіряй ізоляцію, клас кола, екран, кабельний журнал, трасу й термінацію. Маркуй обидва кінці; не визначай функцію за кольором.","A 22/4 cable label means four 22 AWG conductors; it does not specify which is power or signal.|22/4 означает четыре жилы 22 AWG, но не определяет питание и сигнал.|22/4 означає чотири жили 22 AWG, але не визначає живлення й сигнал.","field-guides.html#wiring"],["Protocols|Протоколы|Протоколи","BACnet/IP · MS/TP · Niagara","Network objects and addressing|Объекты сети и адресация|Об’єкти мережі й адресація","BACnet supports several networking technologies. BACnet/IP uses IP networking, while MS/TP is designed for control networks over twisted pair. Niagara is a software framework; it is not itself a cable type. Record device instance and documented network settings without changing them.|BACnet поддерживает разные сетевые технологии. BACnet/IP работает через IP, MS/TP — через витую пару для управления. Niagara — программная платформа, а не тип кабеля. Записывай идентификатор и настройки без изменений.|BACnet підтримує різні мережеві технології. BACnet/IP працює через IP, MS/TP — через виту пару для керування. Niagara — програмна платформа, не тип кабелю. Записуй ідентифікатор та налаштування без змін.","An offline controller does not automatically mean a failed cable.|Недоступный контроллер не обязательно означает повреждение кабеля.|Недоступний контролер не обов’язково означає пошкодження кабелю.","field-guides.html#network"],["Diagnostics|Диагностика|Діагностика","Demand → command → feedback","Commissioning and service|Пусконаладка и сервис|Налагодження та сервіс","Compare the approved sequence of operation with recorded inputs, commands, alarms and available feedback. Document discrepancies with timestamps and point names. Motor drives, gas detection and safety interlocks require model-specific procedures and authorized personnel.|Сравни утверждённый алгоритм с входами, командами, авариями и обратной связью. Запиши расхождения с временем и именем точки. Частотники, газовые датчики и блокировки требуют специальных процедур и допуска.|Порівняй затверджений алгоритм із входами, командами, аваріями та зворотним зв’язком. Запиши розбіжності з часом та іменем точки. Частотники, газові датчики й блокування вимагають спеціальних процедур і допуску.","Never bypass a safety interlock to force a test.|Не обходи защитную блокировку ради проверки.|Не обходь захисне блокування заради перевірки.","professional.html#trouble"]],"electric":[["Theory|Теория|Теорія","V · A · Ω · W","Voltage, current and power|Напряжение, ток и мощность|Напруга, струм і потужність","For an ideal resistive circuit, V = I × R. In DC, P = V × I; AC power requires the appropriate circuit model and power factor. A formula result is not a conductor or breaker selection.|Для идеальной резистивной цепи V = I × R. В DC мощность P = V × I; в AC учитывают схему и коэффициент мощности. Расчёт не заменяет подбор проводника и автомата.|Для ідеального резистивного кола V = I × R. У DC потужність P = V × I; в AC враховують схему та коефіцієнт потужності. Розрахунок не замінює вибір провідника й автомата.","Example: 12 V across 6 Ω gives 2 A and 24 W in an ideal resistor.|Пример: 12 В и 6 Ом дают 2 А и 24 Вт на идеальном резисторе.|Приклад: 12 В та 6 Ом дають 2 А і 24 Вт на ідеальному резисторі.","index.html?tool=2:0"],["Drawings|Чертежи|Креслення","Panel schedule → circuit → device","Reading electrical drawings|Чтение электрических чертежей|Читання електричних креслень","Use the latest approved drawing revision, legend, one-line diagram, panel schedule and detail drawings together. Trace a circuit identifier from source to load and compare equipment tags against the schedule. Resolve discrepancies before installation.|Используй последнюю утверждённую ревизию, легенду, однолинейную схему, таблицу щита и детали. Проследи номер цепи от источника до нагрузки. Уточняй расхождения до монтажа.|Використовуй останню затверджену ревізію, легенду, однолінійну схему, таблицю щита та деталі. Простеж номер кола від джерела до навантаження. Уточнюй розбіжності до монтажу.","Record drawing number and revision in a request for information (RFI).|Указывай номер и ревизию чертежа в запросе RFI.|Вказуй номер і ревізію креслення в запиті RFI.","field-guides.html#plans"],["Raceways|Трубы и крепления|Труби й кріплення","EMT · flexible conduit · fittings","Conduit layout and bend planning|Разметка труб и гибка|Розмітка труб і згинання","Plan the route from a fixed reference point. Check trade size, compatible bender, bend radius, fittings, supports and enclosure entries. Measure actual rise and obstruction before selecting bend geometry; use the manufacturer's take-up marks.|Планируй трассу от постоянной точки. Проверяй размер трубы, бендер, радиус, фитинги, крепления и вводы. Измеряй реальное смещение и препятствие; используй метки производителя.|Плануй трасу від сталої точки. Перевіряй розмір труби, бендер, радіус, фітинги, кріплення та вводи. Вимірюй реальне зміщення й перешкоду; використовуй позначки виробника.","For a geometric 30° offset, spacing = rise / sin(30°) = 2 × rise, before tool-specific corrections.|Для геометрического offset 30° расстояние = высота / sin(30°) = 2 × высота, до поправок инструмента.|Для геометричного offset 30° відстань = висота / sin(30°) = 2 × висота, до поправок інструмента.","index.html?tool=0:1"],["Conductors|Проводники|Провідники","AWG · insulation · ampacity","Cable identification and selection|Маркировка и выбор кабеля|Маркування й вибір кабелю","AWG describes conductor size, not current capacity by itself. Ampacity depends on conductor material, insulation, terminal ratings, temperature, installation and applicable adjustment factors. Use the approved schedule and applicable code rather than selecting by color or gauge alone.|AWG описывает размер, а не допустимый ток сам по себе. Допустимый ток зависит от материала, изоляции, клемм, температуры, монтажа и поправок. Используй проект и нормы, а не только цвет или калибр.|AWG описує розмір, а не допустимий струм сам по собі. Допустимий струм залежить від матеріалу, ізоляції, клем, температури, монтажу та поправок. Використовуй проєкт і норми, а не лише колір чи калібр.","A wire with the correct gauge may still be unsuitable for the location or termination.|Провод нужного калибра может не подходить по условиям монтажа или клеммам.|Провід потрібного калібру може не підходити за умовами монтажу чи клемами.","field-guides.html#wiring"],["Protection|Защита и bonding|Захист та bonding","Breaker · fuse · bonding · grounding","Protective devices and bonding|Аппараты защиты и соединение|Апарати захисту та з’єднання","Overcurrent devices protect against specified overcurrent conditions. Bonding connects conductive parts to establish a fault-current path where required; grounding has distinct system functions. Neither makes an energized conductor safe to touch. Check the approved design and applicable requirements.|Защита от сверхтока действует при определённых сверхтоках. Bonding соединяет проводящие части для пути тока повреждения там, где это требуется; grounding выполняет другие функции системы. Ни одно не делает провод под напряжением безопасным.|Захист від надструму діє за визначених надструмів. Bonding з’єднує провідні частини для шляху струму пошкодження там, де потрібно; grounding виконує інші функції системи. Жодне не робить провід під напругою безпечним.","A tripped breaker is a symptom: do not repeatedly reset or increase its rating to clear a fault.|Сработавший автомат — симптом; не включай его повторно и не увеличивай номинал для устранения неисправности.|Автомат, що спрацював, — симптом; не вмикай його повторно й не збільшуй номінал для усунення несправності.","field-guides.html#equipment-pro"],["Testing|Проверка и сдача|Перевірка й здавання","Inspect → document → qualified test","Inspection and safe testing|Осмотр и безопасные проверки|Огляд і безпечні перевірки","Visual checks cover labels, accessible boxes, damage, routing and drawing consistency. Electrical testing and verification must follow the site isolation and qualified-worker procedure with suitable equipment. Record the result, circuit identifier, instrument and date.|Визуальный осмотр охватывает маркировку, доступность коробок, повреждения, трассу и соответствие чертежам. Электропроверки выполняют по процедуре изоляции и допуска подходящими приборами. Записывай результат, цепь, прибор и дату.|Візуальний огляд охоплює маркування, доступність коробок, пошкодження, трасу та відповідність кресленням. Електроперевірки виконують за процедурою ізоляції й допуску відповідними приладами. Записуй результат, коло, прилад і дату.","A non-contact voltage indicator alone cannot establish absence of voltage.|Бесконтактный индикатор сам по себе не подтверждает отсутствие напряжения.|Безконтактний індикатор сам по собі не підтверджує відсутність напруги.","field-guides.html#meter-pro"],["Lighting|Освещение|Освітлення","Driver · dimmer · sensor","Lighting controls and LED|Управление освещением и LED|Керування освітленням та LED","LED drivers convert supply power to the form required by a luminaire. Dimming compatibility, emergency functions and sensor behavior depend on the exact equipment and control protocol. Consult the approved fixture schedule and driver documentation.|LED-драйвер преобразует питание для светильника. Совместимость диммирования, аварийные функции и датчики зависят от оборудования и протокола. Сверяй проектную ведомость и документацию драйвера.|LED-драйвер перетворює живлення для світильника. Сумісність димування, аварійні функції й датчики залежать від обладнання та протоколу. Звіряй проєктну відомість і документацію драйвера.","Flicker may be related to incompatible control, driver, supply or configuration; document the conditions.|Мерцание может быть связано с управлением, драйвером, питанием или настройкой; запиши условия.|Мерехтіння може бути пов’язане з керуванням, драйвером, живленням або налаштуванням; запиши умови.","field-guides.html#trouble"]],"network":[["Cable types|Типы кабелей|Типи кабелів","Cat 5e · Cat 6 · Cat 6A · U/UTP","Copper twisted pair|Медная витая пара|Мідна вита пара","Category indicates performance requirements, not just jacket appearance. Solid conductors are common in fixed cabling and stranded conductors in flexible cords. Shielded systems require compatible components and a documented bonding approach. Verify cable fire rating and environment against the project.|Категория определяет требования к характеристикам, а не внешний вид. Одножильные проводники распространены в стационарных кабелях, многопроволочные — в гибких шнурах. Экранирование требует совместимых компонентов и схемы bonding. Сверяй пожарный рейтинг и среду.|Категорія визначає вимоги до характеристик, а не вигляд. Суцільні провідники поширені в стаціонарних кабелях, багатодротові — у гнучких шнурах. Екранування потребує сумісних компонентів та схеми bonding. Звіряй пожежний рейтинг і середовище.","A Cat 6A cable alone does not make an installed link Cat 6A; the complete link must meet the selected test limits.|Один кабель Cat 6A не делает всю линию Cat 6A; линия должна соответствовать выбранным пределам теста.|Один кабель Cat 6A не робить усю лінію Cat 6A; лінія має відповідати обраним межам тесту.","field-guides.html#network"],["Termination|Оконцевание|Термінація","Patch panel → keystone → outlet","T568A / T568B and pair integrity|T568A / T568B и целостность пар|T568A / T568B та цілісність пар","T568A and T568B are recognized pair assignments. Use the project scheme consistently and follow the connector's printed termination guide. Preserve pair twists as required by the component; verify wire map including split pairs after termination.|T568A и T568B — схемы назначения пар. Соблюдай выбранную схему проекта и маркировку разъёма. Сохраняй скрутку по требованиям компонента; после монтажа проверяй wire map, включая split pair.|T568A й T568B — схеми призначення пар. Дотримуйся обраної схеми проєкту й маркування роз’єму. Зберігай скрутку за вимогами компонента; після монтажу перевіряй wire map, зокрема split pair.","A split pair may show pin continuity yet fail performance testing.|Split pair может пройти проверку контактов, но не тест характеристик.|Split pair може пройти перевірку контактів, але не тест характеристик.","field-guides.html#network"],["Installation|Прокладка и стойки|Прокладання та стійки","TR → horizontal link → work area","Structured cabling and labeling|Структурированные сети и маркировка|Структуровані мережі й маркування","Plan the telecommunications room, patch panel ports, pathways and outlets. Respect manufacturer pull tension and bend radius, cable supports, separation and firestopping requirements. Label both ends and update the port schedule as installed.|Планируй телеком-комнату, порты панели, трассы и розетки. Соблюдай натяжение и радиус производителя, крепления, разделение и противопожарную заделку. Маркируй оба конца и обновляй таблицу портов.|Плануй телеком-кімнату, порти панелі, траси й розетки. Дотримуйся натягу та радіуса виробника, кріплень, розділення й протипожежного закладання. Маркуй обидва кінці й оновлюй таблицю портів.","Example label: TR2-PP01-24 and the matching outlet ID in the approved schedule.|Пример метки: TR2-PP01-24 и соответствующий ID розетки в журнале проекта.|Приклад мітки: TR2-PP01-24 та відповідний ID розетки в журналі проєкту.","field-guides.html#plans"],["Equipment|Оборудование|Обладнання","Switch · router · AP · PoE","Network devices and power|Сетевые устройства и питание|Мережеві пристрої та живлення","A switch forwards frames within a network; a router forwards packets between networks; an access point connects wireless clients. PoE supplies compatible devices through Ethernet cabling, subject to equipment class, available budget and cabling requirements. Do not connect an unknown passive injector to equipment.|Коммутатор пересылает кадры внутри сети, маршрутизатор — пакеты между сетями, AP подключает Wi‑Fi клиентов. PoE питает совместимые устройства через Ethernet с учётом класса, бюджета и кабеля. Не подключай неизвестный пассивный инжектор.|Комутатор пересилає кадри в мережі, маршрутизатор — пакети між мережами, AP підключає Wi‑Fi клієнтів. PoE живить сумісні пристрої через Ethernet з урахуванням класу, бюджету та кабелю. Не підключай невідомий пасивний інжектор.","A working data link does not guarantee that the power budget is sufficient for a PoE device.|Рабочая передача данных не гарантирует достаточный бюджет PoE.|Робоча передача даних не гарантує достатній бюджет PoE.","field-guides.html#equipment-pro"],["IP & BAS|IP и BAS|IP та BAS","IP address · subnet · VLAN · DHCP","Logical network fundamentals|Основы логической сети|Основи логічної мережі","An IP address identifies an interface within its addressing context. A subnet mask or prefix identifies the network portion; DHCP can assign configuration; VLANs separate logical broadcast domains. BACnet/IP and ordinary IP devices still require an approved network design. Do not alter production settings without authorization.|IP идентифицирует интерфейс в контексте адресации. Маска или префикс определяют сетевую часть; DHCP может выдавать настройки; VLAN разделяет логические домены. BACnet/IP требует согласованного дизайна сети. Не меняй настройки без допуска.|IP ідентифікує інтерфейс у контексті адресації. Маска або префікс визначають мережеву частину; DHCP може видавати налаштування; VLAN розділяє логічні домени. BACnet/IP потребує узгодженої мережі. Не змінюй налаштування без допуску.","A physical link light can be on even with an incorrect IP configuration.|Индикатор физической связи может гореть при неверном IP.|Індикатор фізичного зв’язку може світитися за неправильного IP.","field-guides.html#network"],["Testing|Тестирование|Тестування","Wire map · NEXT · insertion loss · return loss","Verification vs certification|Проверка и сертификация|Перевірка й сертифікація","A verifier checks basic connectivity and wiring. Qualification assesses support for a specified network application. Certification compares measured link parameters with the selected standard and test limit. Choose the appropriate permanent-link or channel adapters and save results by cable ID.|Верификатор проверяет соединения и разводку. Qualification оценивает поддержку заданного приложения. Certification сравнивает измеренные параметры с выбранным стандартом и пределом. Выбирай адаптеры permanent link или channel и сохраняй отчёты по ID.|Верифікатор перевіряє з’єднання й розводку. Qualification оцінює підтримку заданого застосунку. Certification порівнює параметри з обраним стандартом та межею. Обирай адаптери permanent link або channel та зберігай звіти за ID.","A basic wire-map PASS is not a category certification result.|PASS простой проверки wire map не означает сертификацию категории.|PASS простої перевірки wire map не означає сертифікацію категорії.","field-guides.html#network"],["Troubleshooting|Неисправности|Несправності","Scope → physical layer → configuration","Systematic fault isolation|Последовательная диагностика|Послідовна діагностика","Identify whether one endpoint or a group is affected. Record link state, port identifiers, available test history and recent authorized changes. Compare the permanent link and patch cords using approved methods; escalate switch, VLAN and IP issues to the network owner.|Определи, затронут один узел или группа. Запиши состояние линка, порты, историю тестов и изменения. Сравни стационарную линию и патч-корды разрешёнными методами; проблемы VLAN, IP и коммутатора передавай администратору.|Визнач, уражений один вузол чи група. Запиши стан лінка, порти, історію тестів і зміни. Порівняй стаціонарну лінію та патч-корди дозволеними методами; проблеми VLAN, IP і комутатора передавай адміністратору.","Do not reset an entire switch to diagnose a single failed outlet.|Не перезапускай весь коммутатор из-за одной неработающей розетки.|Не перезапускай увесь комутатор через одну неробочу розетку.","professional.html#trouble"]],"fiber":[["Fiber types|Типы волокна|Типи волокна","OS1 / OS2 · OM1–OM5 · 9/125 · 50/125","Singlemode and multimode|Одномодовое и многомодовое волокно|Одномодове й багатомодове волокно","Singlemode and multimode fiber support different optical propagation and transceiver systems. OS and OM classifications describe cable or fiber performance. Check the specified fiber, wavelength and transceiver reach; jacket color alone cannot establish compatibility.|Одномодовое и многомодовое волокно отличаются распространением света и применяемыми трансиверами. OS и OM — классы характеристик. Проверяй тип волокна, длину волны и дальность трансивера, а не только цвет оболочки.|Одномодове й багатомодове волокно відрізняються поширенням світла та трансиверами. OS й OM — класи характеристик. Перевіряй тип волокна, довжину хвилі й дальність трансивера, а не лише колір оболонки.","A connector that physically fits does not prove optical compatibility.|Подходящий по форме разъём не гарантирует оптическую совместимость.|Роз’єм, що підходить за формою, не гарантує оптичну сумісність.","field-guides.html#fiber-pro"],["Connectors|Коннекторы|Конектори","LC · SC · MPO · UPC · APC","End faces and polarity|Торцы и полярность|Торці й полярність","LC and SC are connector families; MPO is a multi-fiber connector family. UPC and APC describe different end-face geometries and must not be mated to each other. Verify fiber count, connector type, key orientation and documented transmit/receive polarity.|LC и SC — семейства коннекторов, MPO — многоволоконные. UPC и APC имеют разные торцы, их нельзя соединять между собой. Проверяй количество волокон, разъём, ориентацию ключа и полярность Tx/Rx.|LC та SC — сімейства конекторів, MPO — багатоволоконні. UPC й APC мають різні торці, їх не можна з’єднувати між собою. Перевіряй кількість волокон, роз’єм, орієнтацію ключа та полярність Tx/Rx.","Use the approved polarity method instead of swapping fibers at random.|Используй согласованную схему полярности, а не меняй волокна наугад.|Використовуй узгоджену схему полярності, а не міняй волокна навмання.","field-guides.html#fiber-pro"],["Splicing|Сварка волокна|Зварювання волокна","Strip → clean → cleave → splice → protect","Fusion splice workflow|Этапы сварки волокна|Етапи зварювання волокна","Fusion splicing joins prepared fiber ends by controlled heating. A trained technician prepares and cleans the fiber, uses a suitable cleaver and splicer program, protects the joint with the specified sleeve and routes it into the tray. Follow the equipment manual and approved procedures.|Сварка соединяет подготовленные торцы контролируемым нагревом. Обученный специалист зачищает и очищает волокно, использует подходящий скалыватель и программу аппарата, защищает соединение гильзой и укладывает в кассету. Следуй инструкциям оборудования.|Зварювання з’єднує підготовлені торці контрольованим нагріванням. Навчений фахівець очищає волокно, використовує відповідний сколювач і програму апарата, захищає з’єднання гільзою та укладає в касету. Дотримуйся інструкцій.","The splicer's estimated loss is not a substitute for the required link acceptance test.|Оценка потерь сварочного аппарата не заменяет приёмочный тест линии.|Оцінка втрат зварювального апарата не замінює приймальний тест лінії.","field-guides.html#fiber-pro"],["Installation|Прокладка и безопасность|Прокладання й безпека","ODF · splice tray · pigtail · patch cord","Handling and optical safety|Обращение и оптическая безопасность|Поводження й оптична безпека","Use cable-specific pulling, bend and storage limits. Protect end faces and route slack in approved trays. Never look into a fiber or transceiver port; confirm optical safety through the authorized procedure. Collect sharp fiber scraps in a suitable designated container.|Соблюдай ограничения производителя на протяжку, изгиб и хранение. Защищай торцы и укладывай запас в кассетах. Никогда не смотри в волокно или порт трансивера; соблюдай процедуру оптической безопасности. Осколки собирай в предназначенный контейнер.|Дотримуйся обмежень виробника на протягування, згин та зберігання. Захищай торці й укладай запас у касетах. Ніколи не дивися у волокно чи порт трансивера; дотримуйся оптичної безпеки. Уламки збирай у призначений контейнер.","Invisible infrared light can be present even when the port looks dark.|Невидимое ИК-излучение возможно даже при тёмном на вид порте.|Невидиме ІЧ-випромінювання можливе навіть у темному на вигляд порті.","field-guides.html#fiber-pro"],["Loss budget|Бюджет потерь|Бюджет втрат","dB · dBm · attenuation · margin","Optical loss planning|Расчёт оптических потерь|Розрахунок оптичних втрат","dBm expresses absolute optical power relative to 1 mW; dB expresses a ratio such as loss. Estimated link loss sums fiber attenuation, connector and splice losses. Compare with the approved equipment budget, test wavelengths and required margin; use project-specific values.|dBm — абсолютная мощность относительно 1 мВт; dB — отношение, например потери. Оценка линии складывает затухание волокна, коннекторов и сварок. Сравнивай с бюджетом оборудования, длинами волн и запасом проекта.|dBm — абсолютна потужність відносно 1 мВт; dB — відношення, наприклад втрати. Оцінка лінії складає затухання волокна, конекторів і зварок. Порівнюй із бюджетом обладнання, довжинами хвиль та запасом проєкту.","Illustrative only: 1 km × 0.4 dB/km + 2 × 0.3 dB + 0.2 dB = 1.2 dB.|Учебный пример: 1 км × 0,4 дБ/км + 2 × 0,3 дБ + 0,2 дБ = 1,2 дБ.|Навчальний приклад: 1 км × 0,4 дБ/км + 2 × 0,3 дБ + 0,2 дБ = 1,2 дБ.","learning-studio.html#lab"],["Testing|Измерения|Вимірювання","OLTS · OPM · OTDR · VFL","What each fiber tester measures|Что измеряет каждый прибор|Що вимірює кожен прилад","OLTS measures end-to-end insertion loss with a reference source and meter. An OTDR locates and characterizes events along a fiber; interpretation depends on settings and launch/receive leads. A VFL can assist continuity and visible-fault checks within its limits. Use the required acceptance method and trained personnel.|OLTS измеряет сквозные потери с источником и измерителем после референса. OTDR определяет события по длине волокна; результат зависит от настроек и вводных/приёмных шнуров. VFL помогает проверять непрерывность и видимые повреждения в пределах возможностей. Используй требуемый приёмочный метод.|OLTS вимірює наскрізні втрати з джерелом і вимірювачем після референсу. OTDR визначає події вздовж волокна; результат залежить від налаштувань і ввідних/приймальних шнурів. VFL допомагає перевіряти неперервність і видимі пошкодження в межах можливостей. Використовуй потрібний приймальний метод.","An OTDR event trace alone is not automatically an end-to-end loss certification.|Трасса OTDR сама по себе не является автоматической сертификацией сквозных потерь.|Траса OTDR сама по собі не є автоматичною сертифікацією наскрізних втрат.","field-guides.html#fiber-pro"],["Faults|Диагностика|Діагностика","Inspect safely → compare records → retest","Optical link troubleshooting|Диагностика оптической линии|Діагностика оптичної лінії","Compare link IDs, optical type, Tx/Rx polarity, transceiver compatibility and saved test results. Contamination, mismatched components, excessive bends or damaged joints can increase loss. Use approved inspection, cleaning and testing procedures; do not look into a potentially active connector.|Сравни ID линий, тип оптики, полярность Tx/Rx, совместимость трансиверов и отчёты. Загрязнение, несовместимые компоненты, изгибы и повреждения могут увеличить потери. Используй утверждённые процедуры осмотра, очистки и теста; не смотри в потенциально активный разъём.|Порівняй ID ліній, тип оптики, полярність Tx/Rx, сумісність трансиверів і звіти. Забруднення, несумісні компоненти, згини й пошкодження можуть збільшити втрати. Використовуй затверджені процедури огляду, очищення й тесту; не дивися у потенційно активний роз’єм.","Keep before/after test reports with wavelength, reference method and cable ID.|Храни отчёты до/после с длиной волны, методом референса и ID линии.|Зберігай звіти до/після з довжиною хвилі, методом референсу та ID лінії.","professional.html#trouble"]]};
const translations={"en":["Back","Home","Sections","Top","Close","Technical library","Topics","Field tip","Practice & existing tools","Training reference only. Follow approved drawings, manufacturer instructions, site procedures and applicable codes.","Existing lessons and calculators continue below.","Choose a section","Detailed content available in English, Russian and Ukrainian."],"ru":["Назад","Главная","Разделы","Наверх","Закрыть","Техническая библиотека","Темы","Совет на объекте","Практика и инструменты","Учебный справочник. Следуй утверждённым чертежам, инструкциям производителя, процедурам объекта и действующим нормам.","Существующие уроки и калькуляторы расположены ниже.","Выбери раздел","Подробный текст доступен на английском, русском и украинском."],"uk":["Назад","Головна","Розділи","Вгору","Закрити","Технічна бібліотека","Теми","Порада на об’єкті","Практика й інструменти","Навчальний довідник. Дотримуйся затверджених креслень, інструкцій виробника, процедур об’єкта й чинних норм.","Наявні уроки й калькулятори розташовані нижче.","Обери розділ","Детальний текст доступний англійською, російською та українською."],"fr":["Retour","Accueil","Rubriques","Haut","Fermer","Bibliothèque technique","Thèmes","Conseil terrain","Pratique et outils","Suivez les plans approuvés, les instructions et les règles applicables.","Les leçons et calculateurs existants suivent.","Choisir une rubrique","Contenu détaillé disponible en anglais, russe et ukrainien."],"es":["Atrás","Inicio","Secciones","Arriba","Cerrar","Biblioteca técnica","Temas","Consejo de campo","Práctica y herramientas","Siga los planos aprobados, instrucciones y normas aplicables.","Las lecciones y calculadoras existentes aparecen abajo.","Elegir sección","Contenido detallado disponible en inglés, ruso y ucraniano."],"ar":["رجوع","الرئيسية","الأقسام","أعلى","إغلاق","المكتبة التقنية","المواضيع","نصيحة ميدانية","التدريب والأدوات","اتبع الرسومات المعتمدة والتعليمات والقواعد المعمول بها.","الدروس والآلات الحاسبة الحالية أدناه.","اختر قسماً","المحتوى التفصيلي متاح بالإنجليزية والروسية والأوكرانية."],"hi":["वापस","होम","अनुभाग","ऊपर","बंद","तकनीकी पुस्तकालय","विषय","कार्यस्थल सुझाव","अभ्यास और उपकरण","स्वीकृत चित्र, निर्देश और लागू नियमों का पालन करें।","मौजूदा पाठ और कैलकुलेटर नीचे हैं।","अनुभाग चुनें","विस्तृत सामग्री अंग्रेज़ी, रूसी और यूक्रेनी में उपलब्ध है।"],"pa":["ਵਾਪਸ","ਮੁੱਖ","ਭਾਗ","ਉੱਪਰ","ਬੰਦ","ਤਕਨੀਕੀ ਲਾਇਬ੍ਰੇਰੀ","ਵਿਸ਼ੇ","ਕੰਮ ਦੀ ਸਲਾਹ","ਅਭਿਆਸ ਅਤੇ ਟੂਲ","ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਡਰਾਇੰਗ, ਹਦਾਇਤਾਂ ਅਤੇ ਲਾਗੂ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।","ਮੌਜੂਦਾ ਪਾਠ ਅਤੇ ਕੈਲਕੁਲੇਟਰ ਹੇਠਾਂ ਹਨ।","ਭਾਗ ਚੁਣੋ","ਵਿਸਤ੍ਰਿਤ ਸਮੱਗਰੀ ਅੰਗਰੇਜ਼ੀ, ਰੂਸੀ ਅਤੇ ਯੂਕਰੇਨੀ ਵਿੱਚ ਉਪਲਬਧ ਹੈ।"],"ur":["واپس","ہوم","حصے","اوپر","بند","تکنیکی لائبریری","موضوعات","عملی مشورہ","مشق اور اوزار","منظور شدہ ڈرائنگ، ہدایات اور قواعد کی پابندی کریں۔","موجودہ اسباق اور کیلکولیٹر نیچے ہیں۔","حصہ منتخب کریں","تفصیلی مواد انگریزی، روسی اور یوکرینی میں دستیاب ہے۔"],"tl":["Bumalik","Home","Mga seksyon","Itaas","Isara","Teknikal na library","Mga paksa","Tip sa trabaho","Pagsasanay at tools","Sundin ang aprubadong plano, tagubilin at mga tuntunin.","Nasa ibaba ang mga kasalukuyang aralin at calculator.","Pumili ng seksyon","Ang detalyadong nilalaman ay nasa English, Russian at Ukrainian."],"zh-CN":["返回","首页","栏目","顶部","关闭","技术资料库","主题","现场提示","练习和工具","遵循批准图纸、制造商说明和适用规范。","现有课程和计算器在下方。","选择栏目","详细内容提供英语、俄语和乌克兰语。"],"zh-TW":["返回","首頁","欄目","頂部","關閉","技術資料庫","主題","現場提示","練習和工具","遵循核准圖紙、製造商說明及適用規範。","現有課程與計算器在下方。","選擇欄目","詳細內容提供英語、俄語和烏克蘭語。"]};
const names={"auto":"Automation|Автоматизация|Автоматизація|Automatisation|Automatización|الأتمتة|स्वचालन|ਆਟੋਮੇਸ਼ਨ|آٹومیشن|Automation|自动化|自動化","electric":"Electrical|Электрика|Електрика|Électricité|Electricidad|الكهرباء|विद्युत|ਬਿਜਲੀ|بجلی|Electrical|电气|電氣","network":"Data networks|Сети|Мережі|Réseaux de données|Redes de datos|شبكات البيانات|डेटा नेटवर्क|ਡਾਟਾ ਨੈੱਟਵਰਕ|ڈیٹا نیٹ ورک|Mga data network|数据网络|資料網路","fiber":"Fiber optics|Оптоволокно|Оптоволокно|Fibre optique|Fibra óptica|الألياف الضوئية|ऑप्टिकल फाइबर|ਆਪਟੀਕਲ ਫਾਈਬਰ|آپٹیکل فائبر|Fiber optics|光纤|光纖"};
const q=(s,h=document)=>h.querySelector(s),qa=(s,h=document)=>Array.from(h.querySelectorAll(s));
const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!=null)n.textContent=t;return n};
const lng=()=>document.documentElement.dataset.mbLocale||document.documentElement.lang||"en",words=()=>translations[lng()]||translations.en;
const idx=()=>lng()==="ru"?1:lng()==="uk"?2:0;
function tr(s,bilingual=false){const a=s.split("|"),i=a.length===12?Math.max(0,["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"].indexOf(lng())):idx();return (a[i]||a[0])+(bilingual&&i&&a[i]!==a[0]?" ("+a[0]+")":"")}
const icons={back:"M19 12H5m7-7-7 7 7 7",home:"M3 10 12 3l9 7v10h-6v-6H9v6H3z",sections:"M3 4h18v4H3zM3 10h18v4H3zM3 16h18v4H3z",top:"M12 20V4m-7 7 7-7 7 7",auto:"M5 3v18M12 3v18M19 3v18M2 8h6m1 8h6m1-11h6",electric:"M13 2 4 14h8l-1 8 9-12h-8z",network:"M3 4h6v6H3zM15 14h6v6h-6zM6 10v7h9M18 14V7H9",fiber:"M3 4h5l8 16h5M3 20h5L16 4h5M3 12h18"};
function svg(name,size=24){const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24");n.setAttribute("width",size);n.setAttribute("height",size);n.setAttribute("aria-hidden","true");n.setAttribute("fill","none");n.setAttribute("stroke","currentColor");n.setAttribute("stroke-width","1.6");n.setAttribute("stroke-linecap","round");n.setAttribute("stroke-linejoin","round");const p=document.createElementNS(n.namespaceURI,"path");p.setAttribute("d",icons[name]);n.append(p);return n}
const nav=q("#nav"),pane=q("#home-pane"),mainApp=!!(nav&&pane);
const selected={};const stack=[];let lessonId="",restoring=false;
function activeNav(){return q("#nav [data-v11-nav].on")?.dataset.v11Nav||""}
function activeSub(){return q("#v11-subnav [data-v11-sub].on")?.dataset.v11Sub||""}
function inLesson(){return !!q("#home-pane [data-v11-back]")}
function snapshot(){let tool=null;if(pane?.hidden)try{if(Number.isInteger(c)&&Number.isInteger(j))tool=[c,j]}catch{}return {nav:activeNav(),sub:activeSub(),lesson:inLesson()?lessonId:"",tool,scroll:window.scrollY}}
function same(a,b){return a.nav===b.nav&&a.sub===b.sub&&a.lesson===b.lesson&&String(a.tool)===String(b.tool)}
if(mainApp)document.addEventListener("click",e=>{const b=e.target.closest?.("#nav [data-v11-nav],#home-logo,[data-welcome-page],[data-v11-sub],[data-v11-tool],[data-v11-lesson],[data-v11-back],#tool-tabs button,.catalog-grid button");if(!b||restoring||b.disabled)return;const prev=snapshot();if(!stack.length||!same(stack[stack.length-1],prev))stack.push(prev);else stack[stack.length-1]=prev;if(stack.length>40)stack.shift();if(b.dataset.v11Lesson)lessonId=b.dataset.v11Lesson;else if(!b.matches("#tool-tabs button"))lessonId=""},true);
const findNav=id=>qa("#nav [data-v11-nav]").find(b=>b.dataset.v11Nav===id);
const findSub=id=>qa("#v11-subnav [data-v11-sub]").find(b=>b.dataset.v11Sub===id);
function localRoute(path,hash=""){const u=new URL(path,location.href);u.searchParams.set("lang",lng());if(hash)u.hash=hash;return u.pathname+u.search+u.hash}
function goHome(){if(mainApp)q("#home-logo")?.click();else location.href=localRoute("index.html")}
function goSubject(id){if(mainApp){findNav(id)?.click()}else location.href=localRoute("index.html?section="+encodeURIComponent(id))}
function goBack(){if(!mainApp){try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){history.back();return}}catch{}if(location.pathname.endsWith("professional.html")&&history.length>1&&location.hash){history.back();return}goHome();return}
 const now=snapshot();let prev;while(stack.length){const v=stack.pop();if(!same(v,now)){prev=v;break}}
 if(!prev){if(inLesson()){q("#home-pane [data-v11-back]")?.click();return}if(activeNav()&&pane.hidden){findNav(activeNav())?.click();return}goHome();return}
 restoring=true;try{if(prev.nav)findNav(prev.nav)?.click();else goHome();if(prev.sub&&activeSub()!==prev.sub)findSub(prev.sub)?.click();if(prev.lesson){const l=qa("#home-pane [data-v11-lesson]").find(b=>b.dataset.v11Lesson===prev.lesson);if(l){lessonId=prev.lesson;l.click()}}if(prev.tool){try{selectCat(...prev.tool)}catch{}}}finally{restoring=false}
 requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo({top:prev.scroll,behavior:"instant"}))));
}
const dock=el("nav");dock.id="mb-bottom-dock";dock.setAttribute("aria-label","Site navigation");const dockRow=el("div");dock.append(dockRow);
const dialog=el("dialog");dialog.id="mb-section-sheet";dialog.setAttribute("aria-labelledby","mb-sheet-title");
function close(){if(dialog.open)dialog.close()}
function showSheet(){const t=words();dialog.replaceChildren();const head=el("div","mb-sheet-head"),title=el("h2","",""+t[11]);title.id="mb-sheet-title";const x=el("button","",t[4]);x.type="button";x.onclick=close;head.append(title,x);dialog.append(head,themeSettings());
 const grid=el("div","mb-sheet-grid");const add=(text,act,current=false,id="")=>{const b=el("button","",text);b.type="button";if(id)b.dataset.sheetSection=id;if(current)b.setAttribute("aria-current","page");b.onclick=()=>{close();act()};grid.append(b)};
 if(mainApp){for(const b of qa("#nav button")){const id=b.dataset.v11Nav;add(b.textContent.trim(),()=>b.click(),b.classList.contains("on"),id||"apprenticeship")}}
 else{for(const id of Object.keys(names))add(tr(names[id],true),()=>goSubject(id));add("EMT",()=>goSubject("emt"));add("Calculators",()=>goSubject("calc"));add("Field Guides",()=>location.href=localRoute("field-guides.html"));add("Apprenticeship",()=>location.href=localRoute("apprenticeship.html"))}
 const hp=window.MB_HVAC;const langIndex=hp?Math.max(0,hp.langs.indexOf(lng())):0;const pathsCopy={ru:["HVAC и автоматизация","Технические курсы","Рабочая зона"],uk:["HVAC та автоматизація","Технічні курси","Робоча зона"],fr:["HVAC et automatisation","Cours techniques","Espace terrain"],es:["HVAC y automatización","Cursos técnicos","Espacio de campo"],ar:["التكييف والأتمتة","دورات تقنية","مساحة العمل"],hi:["HVAC और स्वचालन","तकनीकी पाठ्यक्रम","कार्य क्षेत्र"],pa:["HVAC ਅਤੇ ਆਟੋਮੇਸ਼ਨ","ਤਕਨੀਕੀ ਕੋਰਸ","ਕੰਮ ਖੇਤਰ"],ur:["HVAC اور آٹومیشن","تکنیکی کورس","کام کی جگہ"],tl:["HVAC at automation","Teknikal na kurso","Field workspace"],"zh-CN":["暖通与自控","技术课程","现场工作区"],"zh-TW":["暖通與自控","技術課程","現場工作區"]};const pathNames=pathsCopy[lng()]||["HVAC / BAS Academy","Technical courses","Field workspace"];add(hp?.labels.hvac[langIndex]||pathNames[0],()=>location.href="hvac-academy.html?lang="+encodeURIComponent(lng()),false,"hvac-academy");add(hp?.labels.study[langIndex]||pathNames[1],()=>location.href="learning-studio.html?lang="+encodeURIComponent(lng()),false,"technical-courses");add(hp?.labels.field[langIndex]||pathNames[2],()=>location.href="professional.html?lang="+encodeURIComponent(lng())+"#trouble",false,"field-workspace");const studioLang=Math.max(0,["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"].indexOf(lng()));add(["Interactive Lab · Virtual Building","Учебная лаборатория · Виртуальное здание (Interactive Lab)","Навчальна лабораторія · Віртуальна будівля (Interactive Lab)","Laboratoire interactif · Bâtiment virtuel","Laboratorio interactivo · Edificio virtual","المختبر التفاعلي · المبنى الافتراضي","इंटरैक्टिव लैब · वर्चुअल बिल्डिंग","ਇੰਟਰਐਕਟਿਵ ਲੈਬ · ਵਰਚੁਅਲ ਬਿਲਡਿੰਗ","انٹرایکٹو لیب · ورچوئل عمارت","Interactive Lab · Virtual Building","交互实验室 · 虚拟建筑","互動實驗室 · 虛擬建築"][studioLang],()=>location.href=localRoute("virtual-building.html"),false,"interactive-lab");add(["Installation Studio","Монтажная студия (Installation Studio)","Монтажна студія (Installation Studio)","Atelier de montage","Estudio de instalación","استوديو التركيب","इंस्टॉलेशन स्टूडियो","ਇੰਸਟਾਲੇਸ਼ਨ ਸਟੂਡੀਓ","انسٹالیشن اسٹوڈیو","Installation Studio","安装工作室","安裝工作室"][studioLang],()=>location.href=localRoute("installation-studio.html"),false,"installation-studio");dialog.append(grid);
 const subs=mainApp?qa("#v11-subnav:not([hidden]) [data-v11-sub]"):[];if(subs.length){dialog.append(el("h3","",t[6]));const g=el("div","mb-sheet-grid");for(const b of subs){if(b.dataset.v11Sub==="fiber"&&findNav("fiber"))continue;const item=el("button","",b.textContent.trim());item.type="button";if(b.classList.contains("on"))item.setAttribute("aria-current","page");item.onclick=()=>{close();b.click()};g.append(item)}dialog.append(g)}
 if(!dialog.open)dialog.showModal();
}
/* Liquid Glass language sheet: delegates to the existing page language picker. */
const dockLanguages={en:["🇨🇦","English","Language"],fr:["🇫🇷","Français","Langue"],es:["🇪🇸","Español","Idioma"],"zh-CN":["🇨🇳","简体中文","语言"],"zh-TW":["🇹🇼","繁體中文","語言"],pa:["🇮🇳","ਪੰਜਾਬੀ","ਭਾਸ਼ਾ"],tl:["🇵🇭","Filipino","Wika"],ar:["🇸🇦","العربية","اللغة"],hi:["🇮🇳","हिन्दी","भाषा"],ur:["🇵🇰","اردو","زبان"],ru:["🇷🇺","Русский","Язык"],uk:["🇺🇦","Українська","Мова"]};
icons.language="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c2.6 2.8 4 6.2 4 10s-1.4 7.2-4 10c-2.6-2.8-4-6.2-4-10s1.4-7.2 4-10Z";
const languageSheet=el("dialog");languageSheet.id="mb-language-sheet";languageSheet.setAttribute("aria-labelledby","mb-language-title");
const languageLabel=()=> (dockLanguages[lng()]||dockLanguages.en)[2];
function languagePicker(){return q("select#language,select#lang,select[aria-label='Guide language']")}
const partialText={en:"Original text retained where translation is not yet available.",ru:"Где перевод ещё не готов, сохранён оригинальный текст.",uk:"Де переклад ще не готовий, збережено оригінальний текст.",fr:"Le texte original est conservé si la traduction n’est pas encore disponible.",es:"Se conserva el texto original si aún no hay traducción.",ar:"يُعرض النص الأصلي عند عدم توفر الترجمة بعد.",hi:"जहाँ अनुवाद उपलब्ध नहीं है, वहाँ मूल पाठ दिखाया गया है।",pa:"ਜਿੱਥੇ ਅਨੁਵਾਦ ਹਾਲੇ ਨਹੀਂ ਹੈ, ਉੱਥੇ ਮੂਲ ਪਾਠ ਦਿਖਾਇਆ ਗਿਆ ਹੈ।",ur:"جہاں ترجمہ دستیاب نہیں، وہاں اصل متن دکھایا گیا ہے۔",tl:"Orihinal na teksto kung wala pang salin.","zh-CN":"尚未提供译文的部分保留原文。","zh-TW":"尚未提供譯文的部分保留原文。"};
const partialLabel=code=>partialText[code]||partialText.en;
function setPreferred(code){try{localStorage.setItem("bas.language",code);const u=new URL(location.href);u.searchParams.set("lang",code);history.replaceState(history.state,"",u.pathname+u.search+u.hash)}catch{}}
function showPartial(code){let n=q("#mb-partial-language");if(!n){n=el("p","mb-partial-language");n.id="mb-partial-language";n.setAttribute("role","status");(q("main")||document.body).prepend(n)}n.textContent=partialLabel(code);n.lang=code;n.dir=["ar","ur"].includes(code)?"rtl":"ltr"}
// Preserve the actual reading anchor, not only the old pixel offset.
// Stable anchors survive translated content changing its height.
function anchorSelector(node){
 if(node.id)return "#"+CSS.escape(node.id);
 if(node.dataset.readingAnchor)return '[data-reading-anchor="'+CSS.escape(node.dataset.readingAnchor)+'"]';
 return null
}
const scrollPanelSelector="#form,#out,#field-guide,.ls-study-reading,.ls-study-quiz,#hv-content>.ls-grid,#ls-content>.ls-grid,main>.pane>.grid,main>.pane>.card,main.vb-main .vb-work>section.vb-card,main.vb-main>.vb-live.mb-workspace-content,main.vb-main>#vb-ddc.mb-workspace-content,main#top>.mb-workspace-content,main:has(>#search):has(>#groups)>#grid";
function visibleScrollPanels(){return qa(scrollPanelSelector).filter(n=>n.getClientRects().length)}
function panelOffsets(){
 return visibleScrollPanels().map((n,i)=>({i,top:n.scrollTop,left:n.scrollLeft,selector:anchorSelector(n)})).filter(v=>v.top||v.left);
}
function restorePanelOffsets(saved){
 const panels=visibleScrollPanels();
 for(const v of saved.panels||[]){const n=v.selector?q(v.selector):panels[v.i];if(n&&n.getClientRects().length){n.scrollTop=v.top;n.scrollLeft=v.left}}
}
function readingState(){
 const candidates=qa("main [data-reading-anchor], main section[id], main article[id], #home-pane [data-reading-anchor], #field-guide, #out, #editor").filter(n=>n.getClientRects().length);
 const line=Math.min(130,window.innerHeight*.25);let best=null,rank=Infinity;
 for(const n of candidates){const r=n.getBoundingClientRect();if(r.bottom<=0||r.top>=window.innerHeight)continue;const score=r.top<=line&&r.bottom>line?Math.abs(r.top-line)*.25:Math.abs(r.top-line)+100;if(score<rank){rank=score;best=n}}
 const details=qa("main details[open]").map(n=>{const parent=n.closest("[data-reading-anchor], section[id], article[id], #field-guide");const selector=parent&&anchorSelector(parent);return selector?{selector,index:qa("details",parent).indexOf(n)}:null}).filter(Boolean);
 return {y:scrollY,selector:best&&anchorSelector(best),offset:best?best.getBoundingClientRect().top:0,details,panels:panelOffsets()}
}
function restoreReading(saved){
 if(!saved)return;
 for(const d of saved.details||[]){const parent=q(d.selector),node=parent&&qa("details",parent)[d.index];if(node)node.open=true}
 restorePanelOffsets(saved);
 const n=saved.selector&&q(saved.selector);
 const panel=n?.closest(scrollPanelSelector);
 if(n&&n.getClientRects().length&&!(panel&&panel.scrollHeight>panel.clientHeight+2))scrollTo({top:scrollY+n.getBoundingClientRect().top-saved.offset,behavior:"instant"});
 else scrollTo({top:saved.y,behavior:"instant"})
}
function afterLanguage(saved){requestAnimationFrame(()=>requestAnimationFrame(()=>restoreReading(saved)))}
function selectLocale(code){
 const target=languagePicker(),supported=Array.from(target?.options||[]).some(o=>o.value===code&&!o.disabled);
 const saved=readingState();
 if(!supported){
   document.documentElement.dataset.mbLocale=code;setPreferred(code);showPartial(code);renderDock();afterLanguage(saved);return
 }
 delete document.documentElement.dataset.mbLocale;q("#mb-partial-language")?.remove();
 setPreferred(code);
 if(target.value!==code){target.value=code;target.dispatchEvent(new Event("change",{bubbles:true}));}
 // The page's own renderer owns the active lesson and input values.
 // Restore the reading position after its synchronous render.
 afterLanguage(saved);
 renderDock();
}
function initialLocale(){
 const requested=new URLSearchParams(location.search).get("lang");
 let code=requested;try{code=code||localStorage.getItem("bas.language")}catch{}
 if(!dockLanguages[code])return;
 const picker=languagePicker(),supported=Array.from(picker?.options||[]).some(o=>o.value===code&&!o.disabled);
 if(!supported&&code!=="en"){document.documentElement.dataset.mbLocale=code;setPreferred(code);showPartial(code)}
}
function showLanguageSheet(){
 const picker=languagePicker(),options=Array.from(picker?.options||[]),current=lng();
 const head=el("div","mb-language-head"),title=el("h2","",languageLabel()),x=el("button","mb-language-close",words()[4]);title.id="mb-language-title";x.type="button";x.onclick=()=>languageSheet.close();head.append(title,x);
 const list=el("div","mb-language-grid");
 for(const [code,[flag,name]] of Object.entries(dockLanguages)){
  const supported=options.some(o=>o.value===code&&!o.disabled);
  const b=el("button","mb-language-option");b.type="button";b.lang=code;b.dir="auto";b.dataset.dockLanguage=code;
  const f=el("span","mb-language-flag",flag);f.setAttribute("aria-hidden","true");
  const label=el("span","mb-language-name",name),mark=el("span","mb-language-mark",current===code?"✓":supported?"":"↗");
  mark.setAttribute("aria-hidden","true");b.append(f,label,mark);if(current===code)b.setAttribute("aria-current","true");
  if(!supported){const note=el("small","mb-language-note",partialLabel(code));label.append(note);mark.textContent=current===code?"✓":"·";}
  b.onclick=()=>{languageSheet.close();selectLocale(code)};
  list.append(b);
 }
 languageSheet.replaceChildren(head,list);
 if(!languageSheet.open)languageSheet.showModal();
}
languageSheet.addEventListener("click",e=>{if(e.target!==languageSheet)return;const r=languageSheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)languageSheet.close()});
function renderDock(){const t=words();if(dock.dataset.lang===lng())return;dock.dataset.lang=lng();dockRow.replaceChildren();[["back",t[0],goBack],["home",t[1],goHome],["sections",t[2],showSheet],["language",languageLabel(),showLanguageSheet],["top",t[3],()=>window.scrollTo({top:0,behavior:"instant"})]].forEach(([id,label,fn])=>{const b=el("button");b.type="button";b.dataset.dock=id;b.setAttribute("aria-label",label);b.append(svg(id),el("span","",label));b.onclick=fn;dockRow.append(b)})}
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
document.body.classList.add("mb-dock-active");document.body.append(dock,dialog,languageSheet);
const systemTheme=matchMedia("(prefers-color-scheme: dark)");
const themeKey="mybas.theme.v1",themeChoices=["system","light","dark"];
const themeCopy={
 en:["Appearance","System","Light","Dark","Theme changed for this page; saving is unavailable."],
 ru:["Оформление","Системное","Светлое","Тёмное","Тема изменена на этой странице; сохранение недоступно."],
 uk:["Оформлення","Системне","Світле","Темне","Тему змінено на цій сторінці; збереження недоступне."],
 fr:["Apparence","Système","Clair","Sombre","Thème modifié sur cette page ; enregistrement indisponible."],
 es:["Apariencia","Sistema","Claro","Oscuro","Tema cambiado en esta página; no se puede guardar."],
 ar:["المظهر","النظام","فاتح","داكن","تم تغيير المظهر لهذه الصفحة؛ الحفظ غير متاح."],
 hi:["दिखावट","सिस्टम","हल्का","गहरा","इस पृष्ठ की थीम बदल गई है; सहेजना उपलब्ध नहीं है।"],
 pa:["ਦਿੱਖ","ਸਿਸਟਮ","ਹਲਕਾ","ਗੂੜ੍ਹਾ","ਇਸ ਪੰਨੇ ਦੀ ਥੀਮ ਬਦਲੀ ਹੈ; ਸੰਭਾਲਣਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।"],
 ur:["ظاہری شکل","سسٹم","روشن","تاریک","اس صفحے کی تھیم بدل گئی ہے؛ محفوظ کرنا دستیاب نہیں۔"],
 tl:["Hitsura","System","Maliwanag","Madilim","Nabago ang tema sa pahinang ito; hindi ma-save."],
 "zh-CN":["外观","跟随系统","浅色","深色","本页主题已更改；无法保存。"],
 "zh-TW":["外觀","跟隨系統","淺色","深色","本頁主題已變更；無法儲存。"]
};
const validTheme=value=>themeChoices.includes(value)?value:"system";
let themePreference="system";
try{themePreference=validTheme(localStorage.getItem(themeKey))}catch{}
function syncThemeColor(){
 const dark=themePreference==="dark"||(themePreference==="system"&&systemTheme.matches);
 document.documentElement.dataset.mbTheme=dark?"dark":"light";
 let meta=document.querySelector('meta[name="theme-color"]');if(!meta){meta=document.createElement("meta");meta.name="theme-color";document.head.append(meta)}
 meta.content=dark?"#101c23":"#eef2f4";
 for(const b of qa("[data-mb-theme-choice]",dialog))b.setAttribute("aria-pressed",String(b.dataset.mbThemeChoice===themePreference));
}
function themeSettings(){
 const labels=themeCopy[lng()]||themeCopy.en;
 const region=el("div","mb-theme-settings"),label=el("h3","",labels[0]),options=el("div","mb-theme-options"),status=el("small","mb-theme-status");
 label.id="mb-theme-label";options.setAttribute("role","group");options.setAttribute("aria-labelledby",label.id);status.setAttribute("role","status");
 for(const [i,id] of themeChoices.entries()){
  const b=el("button","",labels[i+1]);b.type="button";b.dataset.mbThemeChoice=id;b.setAttribute("aria-pressed",String(themePreference===id));
  b.onclick=()=>{themePreference=id;try{localStorage.setItem(themeKey,id);status.textContent=""}catch{status.textContent=labels[4]}syncThemeColor()};options.append(b);
 }
 region.append(label,options,status);return region;
}
if(systemTheme.addEventListener)systemTheme.addEventListener("change",syncThemeColor);else systemTheme.addListener?.(syncThemeColor);
window.addEventListener("storage",event=>{if(event.key===themeKey||event.key===null){themePreference=validTheme(event.newValue);syncThemeColor()}});
syncThemeColor();
initialLocale();renderDock();
function topicDefault(id,sub){const map={auto:{bas:0,hvac:2,installation:3,software:4,systems:5,service:5},electric:{install:2,power:0,lighting:6,reference:3},network:{copper:0,testing:5,bacnet:4},fiber:{fiber:0}};return map[id]?.[sub]??0}
function mountLibrary(){if(!mainApp)return;const id=activeNav(),sub=activeSub(),hero=q("#home-pane .v11-hero");const old=q("#mb-subject-library",pane);if(!data[id]||pane.hidden||inLesson()||!hero){old?.remove();return}const sig=id+":"+sub+":"+lng();if(old?.dataset.sig===sig)return;old?.remove();const rows=data[id],t=words(),section=el("section");section.id="mb-subject-library";section.dataset.sig=sig;
 const head=el("div","mb-library-head"),label=el("div");label.append(el("small","",t[5]),el("h2","",tr(names[id],true)));head.append(label,svg(id,160));section.append(head);
 const body=el("div","mb-library-body");body.append(el("p","mb-library-note",t[9]));if(idx()===0&&lng()!=="en")body.append(el("p","mb-library-note",t[12]));
 const tabs=el("div","mb-topic-grid");tabs.setAttribute("role","group");tabs.setAttribute("aria-label",t[6]);const card=el("div","mb-lesson-card");card.setAttribute("aria-live","polite");
 let n=selected[id+":"+sub]??topicDefault(id,sub);
 function paint(){const [name,terms,title,info,tip,href]=rows[n];selected[id+":"+sub]=n;for(const [i,b] of Array.from(tabs.children).entries())b.setAttribute("aria-pressed",String(i===n));const left=el("div"),right=el("aside","mb-lesson-side");left.append(el("h3","",tr(title,true)),el("p","",tr(info)));const chips=el("div","mb-keywords");for(const s of terms.split(/ · | → /))chips.append(el("span","",s));right.append(chips,el("strong","",t[7]),el("p","",tr(tip)));const a=el("a","mb-lesson-link",t[8]+" →");const u=new URL(href,location.href);if(["professional.html","learning-studio.html","hvac-academy.html"].some(p=>u.pathname.endsWith(p)))u.searchParams.set("lang",lng());a.href=u.pathname+u.search+u.hash;left.append(a);card.replaceChildren(left,right)}
 rows.forEach((row,i)=>{const b=el("button","",tr(row[0],true));b.type="button";b.onclick=()=>{n=i;paint()};tabs.append(b)});body.append(tabs,card,el("p","mb-library-note",t[10]));section.append(body);hero.after(section);paint()
}
function mountSources(){if(!location.pathname.endsWith("about-project.html")||q("#mb-subject-sources"))return;const m=q("main");if(!m)return;const s=el("section");s.id="mb-subject-sources";s.append(el("h2","","Technical library — reference sources"));const entries=[["Alberta electrical codes and standards","https://www.alberta.ca/electrical-codes-and-standards"],["Alberta electrical STANDATA","https://www.alberta.ca/electrical-standata"],["Alberta occupational health and safety","https://www.alberta.ca/occupational-health-and-safety-code"],["BACnet Committee — FAQ","https://bacnet.org/faq/"],["Fluke Networks — cabling certification","https://www.flukenetworks.com/expertise/learn-about/cabling-certification"],["FOA — optical fiber","https://thefoa.org/tech/ref/basic/fiber.html"],["FOA — testing","https://www.thefoa.org/tech/ref/basic/test.html"],["FOA — installation","https://thefoa.org/tech/ref/OSP/install.html"]];const ul=el("ul");for(const [title,url] of entries){const li=el("li"),a=el("a","",title);a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);ul.append(li)}s.append(ul);(q("#sources")||m.lastElementChild||m).after(s);if(!m.contains(s))m.append(s)}
let pending=false;function sync(){renderDock();mountLibrary();mountSources()}function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;sync()})}
if(mainApp){new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});new MutationObserver(schedule).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});const sn=q("#v11-subnav");if(sn)new MutationObserver(schedule).observe(sn,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});const section=new URLSearchParams(location.search).get("section");if(section&&findNav(section)){restoring=true;try{findNav(section).click()}finally{restoring=false}const u=new URL(location.href);u.searchParams.delete("section");history.replaceState(history.state,"",u.pathname+u.search+u.hash)}}
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-mb-locale"]});
const picker=languagePicker();picker?.addEventListener("change",()=>{const saved=readingState();afterLanguage(saved)},{capture:true});picker?.addEventListener("change",()=>{delete document.documentElement.dataset.mbLocale;q("#mb-partial-language")?.remove();setPreferred(picker.value);schedule()});sync();
})();


/* Shared workspace navigation: preserve live DOM, handlers and input state. */
(()=>{
const main=document.querySelector("main");if(!main)return;
const file=location.pathname.split("/").pop();
const lang=()=>document.documentElement.lang||"en";
const words={
en:["Workspace","Choose a tool","3D model","Reference","Practice","Learning","Overview","Zones & equipment"],
ru:["Рабочая область","Выберите инструмент","3D-модель","Справочник","Практика","Обучение","Обзор","Зоны и оборудование"],
uk:["Робоча область","Оберіть інструмент","3D-модель","Довідник","Практика","Навчання","Огляд","Зони й обладнання"],
fr:["Espace de travail","Choisir un outil","Modèle 3D","Référence","Pratique","Formation","Aperçu","Zones et équipements"],
es:["Área de trabajo","Elegir herramienta","Modelo 3D","Referencia","Práctica","Formación","Vista general","Zonas y equipos"],
ar:["مساحة العمل","اختر أداة","نموذج ثلاثي الأبعاد","مرجع","تدريب","تعلم","نظرة عامة","المناطق والمعدات"],
hi:["कार्यस्थल","उपकरण चुनें","3D मॉडल","संदर्भ","अभ्यास","शिक्षण","अवलोकन","क्षेत्र और उपकरण"],
pa:["ਕਾਰਜ ਖੇਤਰ","ਟੂਲ ਚੁਣੋ","3D ਮਾਡਲ","ਹਵਾਲਾ","ਅਭਿਆਸ","ਸਿੱਖਿਆ","ਸੰਖੇਪ","ਖੇਤਰ ਅਤੇ ਉਪਕਰਣ"],
ur:["کام کی جگہ","آلہ منتخب کریں","3D ماڈل","حوالہ","مشق","تعلیم","جائزہ","علاقے اور آلات"],
tl:["Workspace","Pumili ng tool","3D model","Sanggunian","Pagsasanay","Pag-aaral","Pangkalahatan","Mga zone at kagamitan"],
"zh-CN":["工作区","选择工具","3D 模型","参考","练习","学习","概览","区域与设备"],
"zh-TW":["工作區","選擇工具","3D 模型","參考","練習","學習","概覽","區域與設備"]};
const tr=i=>(words[lang()]||words.en)[i];
const heading=n=>n.querySelector("h2,h3,[data-heading]")?.textContent?.trim()||n.getAttribute("aria-label")||n.id;
function navigator(groups,root,initial,keepPosition=false){
 if(groups.length<2)return;
 const nav=document.createElement("div");nav.className="mb-workspace-switch";
 const label=document.createElement("label"),select=document.createElement("select"),count=document.createElement("span");
 select.id="mb-workspace-"+(++serial);label.htmlFor=select.id;nav.append(label,select,count);
 root.before(nav);
 let active=Math.max(0,initial||0);
 const contains=(g,target)=>g.nodes.some(n=>n===target||n.contains(target));
 function labels(){label.textContent=tr(1);for(let i=0;i<groups.length;i++)select.options[i].textContent=groups[i].label();count.textContent=(active+1)+" / "+groups.length}
 groups.forEach((g,i)=>{const o=document.createElement("option");o.value=i;select.append(o);for(const n of g.nodes)n.classList.add("mb-workspace-content")});
 function show(i){if(!Number.isInteger(i)||!groups[i])return;active=i;for(const [j,g] of groups.entries())for(const n of g.nodes)n.classList.toggle("mb-workspace-inactive",j!==i);select.value=String(i);labels();requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))}
 select.addEventListener("change",()=>{show(Number(select.value));requestAnimationFrame(()=>{const r=nav.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)nav.scrollIntoView({block:"nearest",behavior:"instant"})})});
 function reveal(){let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}if(!target)return;const i=groups.findIndex(g=>contains(g,target));if(i>=0){show(i);const archive=target.closest("details");if(archive)archive.open=true;requestAnimationFrame(()=>{if(groups[i].nodes.includes(target))window.scrollTo({top:0,left:0,behavior:"instant"});else target.scrollIntoView({block:"nearest",behavior:"instant"})})}}
 window.addEventListener("hashchange",reveal);
 document.addEventListener("click",e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;let target;try{target=document.getElementById(decodeURIComponent(a.hash.slice(1)))}catch{}if(!target)return;const i=groups.findIndex(g=>contains(g,target));if(i>=0){show(i);const archive=target.closest("details");if(archive)archive.open=true}});
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 show(active);if(location.hash)reveal();
}
let serial=0;
const group=(nodes,label)=>({nodes:nodes.filter(Boolean),label});
if(file==="virtual-building.html"){
 const work=main.querySelector(".vb-work");const entry=main.querySelector(".vb-3d-entry");
 const panels=[...main.querySelectorAll(":scope > section.vb-live,:scope > #vb-ddc")];
 const groups=[group([entry],()=>tr(2)),group([work],()=>tr(7)),...panels.map(n=>group([n],()=>heading(n)))].filter(g=>g.nodes.length);
 navigator(groups,entry||work,0);
 if(work){
  const cards=[...work.querySelectorAll(":scope > section.vb-card")];
  if(cards.length===2){
   const tabs=document.createElement("div");tabs.className="vb-work-switch";tabs.setAttribute("role","group");
   const keys=["zones","equipment"],buttons=[];let current="zones";
   function refresh(){tabs.setAttribute("aria-label",tr(7));for(const [i,b] of buttons.entries()){b.textContent=heading(cards[i]);b.setAttribute("aria-pressed",String(keys[i]===current))}}
   function show(key){current=key;work.dataset.vbWorkView=key;refresh()}
   for(const [i,key] of keys.entries()){const card=cards[i],b=document.createElement("button");card.id=card.id||"vb-"+key+"-panel";card.dataset.vbWorkPanel=key;b.type="button";b.dataset.vbWorkView=key;b.setAttribute("aria-controls",card.id);b.onclick=()=>show(key);buttons.push(b);tabs.append(b)}
   work.prepend(tabs);show(current);
   function revealWork(){let n;try{n=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}if(n){const i=cards.findIndex(c=>c===n||c.contains(n));if(i>=0)show(keys[i])}}
   addEventListener("hashchange",revealWork);new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});revealWork();
  }
 }
}else if(file==="installation-studio.html"){
 const model=main.querySelector("#build3d"),refs=main.querySelector(".is-grid"),practice=main.querySelector("#is-worksite-archive")||main.querySelector("#is-worksite"),learning=main.querySelector("#is-learning");
 navigator([group([model],()=>tr(2)),group([refs],()=>tr(3)),group([learning,practice],()=>tr(5))].filter(g=>g.nodes.length),model,0);
}else if(file==="field-guides.html"){
 const sections=[...main.querySelectorAll(":scope > section[id]")].filter(n=>n.id!=="guide-sources");
 if(sections.length>1)navigator(sections.map(n=>group([n],()=>heading(n))),sections[0],0);
}else if(file==="professional.html"){
 for(const pane of main.querySelectorAll(".pane")){const grid=pane.querySelector(":scope > .grid");if(!grid)continue;const cards=[...grid.querySelectorAll(":scope > article.card")];if(cards.length>1)navigator(cards.map(n=>group([n],()=>heading(n))),grid,0)}
}
})();


/* Measure available workspace height from its real position and the persistent dock.
   Short viewports and on-screen keyboards retain normal document scrolling. */
(()=>{
 const main=document.querySelector("main");if(!main)return;
 const targets='main>.pane>.grid,main>.pane>.card,main.vb-main .vb-work>section.vb-card,main.vb-main>.vb-live.mb-workspace-content,main.vb-main>#vb-ddc.mb-workspace-content,#ls-content>.ls-grid,#hv-content>.ls-grid,.ls-study-reading,.ls-study-quiz,main#top>.mb-workspace-content,main:has(>#search):has(>#groups)>#grid';
 if(!/^(professional|learning-studio|hvac-academy|field-guides|fittings|virtual-building)\.html$/.test(location.pathname.split("/").pop()))return;
 let pending=false;
 function fit(){
  pending=false;
  const dock=document.getElementById("mb-bottom-dock"),viewport=window.visualViewport;
  const height=Math.min(innerHeight,viewport?.height||innerHeight);
  const bottom=Math.min(height,dock?.getBoundingClientRect().top||height)-12;
  for(const n of document.querySelectorAll(targets)){
   if(!n.getClientRects().length)continue;
   const top=n.getBoundingClientRect().top+scrollY;
   const available=Math.floor(bottom-top);
   const room=height>=650&&available>=235?available+"px":"none";
   if(n.style.getPropertyValue("--mb-panel-room")!==room)n.style.setProperty("--mb-panel-room",room);
   if(!n.classList.contains("mb-room-managed"))n.classList.add("mb-room-managed");
   if(room!=="none"&&n.scrollHeight>n.clientHeight+2&&!n.hasAttribute("tabindex")){n.setAttribute("tabindex","0");n.dataset.mbScrollFocus="true"}
   else if((room==="none"||n.scrollHeight<=n.clientHeight+2)&&n.dataset.mbScrollFocus==="true"){n.removeAttribute("tabindex");delete n.dataset.mbScrollFocus}
  }
 }
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(fit)}
 new MutationObserver(schedule).observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden","class","aria-pressed","data-ls-view","data-vb-work-view"]});
 if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(schedule);observer.observe(main);const header=document.querySelector("body>header");if(header)observer.observe(header)}
 window.addEventListener("resize",schedule,{passive:true});window.visualViewport?.addEventListener("resize",schedule,{passive:true});
 schedule();
})();

// Shared localized label for the compact study information disclosure.
(()=>{const nodes=[...document.querySelectorAll("[data-mb-context-label]")];if(!nodes.length)return;const labels={"en":"Training only · Scope & safety","ru":"Только обучение · Безопасность","uk":"Лише навчання · Безпека","fr":"Formation uniquement · Sécurité","es":"Solo formación · Seguridad","ar":"للتدريب فقط · السلامة","hi":"केवल प्रशिक्षण · सुरक्षा","pa":"ਸਿਰਫ਼ ਸਿਖਲਾਈ · ਸੁਰੱਖਿਆ","ur":"صرف تربیت · حفاظت","tl":"Pagsasanay lamang · Kaligtasan","zh-CN":"仅供培训 · 安全说明","zh-TW":"僅供訓練 · 安全說明"};function sync(){const text=labels[document.documentElement.lang]||labels.en;for(const n of nodes)n.textContent=text}sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})})();

/* EMT: cumulative bend profile derived from the existing marking sheets.
   The centreline is schematic: pencil marks are not tangent points or a cut-length template. */
(()=>{
 const out=document.getElementById("out");if(!out||typeof sheets==="undefined")return;
 const copy={
 en:["Bend by bend","Play bend","Previous","Next","Mark","Angle","Level reference","Illustrative single bend, not a full-size template. Confirm the actual shoe index, orientation, level and springback."],
 ru:["Гибка по шагам","Показать изгиб","Назад","Далее","Метка","Угол","Контроль уровнем","Условная схема одного изгиба, не шаблон 1:1. Проверь риску, направление, уровень и пружинение на реальном трубогибе."],
 uk:["Згинання по кроках","Показати згин","Назад","Далі","Мітка","Кут","Контроль рівнем","Умовна схема одного згину, не шаблон 1:1. Перевір позначку, напрямок, рівень і пружинення на реальному трубогибі."],
 fr:["Cintrage étape par étape","Animer","Précédent","Suivant","Repère","Angle","Référence de niveau","Schéma d’un pli, pas un gabarit grandeur réelle. Vérifier le repère, le sens, le niveau et le retour élastique sur l’outil réel."],
 es:["Curva paso a paso","Animar curva","Anterior","Siguiente","Marca","Ángulo","Referencia de nivel","Esquema de una curva, no una plantilla real. Compruebe la marca, el sentido, el nivel y la recuperación elástica en la herramienta."],
 ar:["الثني خطوة بخطوة","عرض الثنية","السابق","التالي","علامة","زاوية","مرجع المستوى","رسم توضيحي لثنية واحدة وليس قالبًا بالحجم الحقيقي. تحقق من علامة الأداة والاتجاه والمستوى والارتداد."],
 hi:["चरण-दर-चरण मोड़","मोड़ दिखाएँ","पिछला","अगला","निशान","कोण","लेवल संदर्भ","एक मोड़ का सांकेतिक चित्र, वास्तविक आकार का टेम्पलेट नहीं। वास्तविक औज़ार पर निशान, दिशा, लेवल और स्प्रिंगबैक जाँचें।"],
 pa:["ਕਦਮ-ਦਰ-ਕਦਮ ਮੋੜ","ਮੋੜ ਦਿਖਾਓ","ਪਿਛਲਾ","ਅਗਲਾ","ਨਿਸ਼ਾਨ","ਕੋਣ","ਲੈਵਲ ਹਵਾਲਾ","ਇੱਕ ਮੋੜ ਦਾ ਸੰਕੇਤਕ ਚਿੱਤਰ, ਅਸਲ ਆਕਾਰ ਦਾ ਟੈਂਪਲੇਟ ਨਹੀਂ। ਅਸਲ ਔਜ਼ਾਰ ਤੇ ਨਿਸ਼ਾਨ, ਦਿਸ਼ਾ, ਲੈਵਲ ਅਤੇ ਸਪ੍ਰਿੰਗਬੈਕ ਜਾਂਚੋ।"],
 ur:["مرحلہ وار موڑ","موڑ دکھائیں","پچھلا","اگلا","نشان","زاویہ","لیول کا حوالہ","ایک موڑ کا خاکہ، اصل سائز کا سانچہ نہیں۔ اصل آلے پر نشان، سمت، لیول اور اسپرنگ بیک چیک کریں۔"],
 tl:["Pagbaluktot bawat hakbang","Ipakita ang liko","Bumalik","Susunod","Marka","Anggulo","Gabay na level","Isang liko lamang ang diagram, hindi aktuwal na template. Suriin ang marka, direksiyon, level at springback sa tunay na bender."],
 "zh-CN":["逐步弯管","播放弯曲","上一步","下一步","标记","角度","水平基准","单次弯曲示意，并非实际尺寸模板。请核对真实弯管器的标记、方向、水平及回弹。"],
 "zh-TW":["逐步彎管","播放彎曲","上一步","下一步","標記","角度","水平基準","單次彎曲示意，並非實際尺寸模板。請核對真實彎管器的標記、方向、水平及回彈。"]
 };
 const profileCopy={
 en:["Conduit shape","Bends completed","Schematic shape; mark distances above are the calculator values, not a full-size template. Confirm shoe index, orientation, level and springback.","Separate operation: the calculator does not specify the kick leg or plane."],
 ru:["Форма трубы","Изгибы выполнены","Форма условная; расстояния между метками взяты из расчёта. Не шаблон 1:1. Проверь риску башмака, направление, уровень и пружинение.","Отдельная операция: калькулятор не задаёт плечо и плоскость Kick."],
 uk:["Форма труби","Згини виконано","Форма умовна; відстані між мітками взято з розрахунку. Не шаблон 1:1. Перевір позначку башмака, напрямок, рівень і пружинення.","Окрема операція: калькулятор не задає плече та площину Kick."],
 fr:["Forme du conduit","Plis terminés","Forme schématique ; les distances des repères viennent du calcul, pas d’un gabarit grandeur réelle. Vérifier le repère, le sens, le niveau et le retour élastique.","Opération distincte : le calculateur ne précise ni la branche ni le plan du kick."],
 es:["Forma del tubo","Curvas terminadas","Forma esquemática; las distancias de las marcas proceden del cálculo. No es una plantilla real. Compruebe la marca, el sentido, el nivel y la recuperación elástica.","Operación separada: el cálculo no determina el tramo ni el plano del kick."],
 ar:["شكل الأنبوب","الثنيات المكتملة","الشكل توضيحي؛ مسافات العلامات من الحساب وليست قالبًا بالحجم الحقيقي. تحقق من علامة الأداة والاتجاه والمستوى والارتداد.","عملية منفصلة: لا تحدد الحاسبة ضلع أو مستوى ثنية Kick."],
 hi:["पाइप का आकार","पूरे हुए मोड़","सांकेतिक आकार; निशानों की दूरी गणना से है, वास्तविक आकार का टेम्पलेट नहीं। औज़ार का निशान, दिशा, लेवल और स्प्रिंगबैक जाँचें।","अलग प्रक्रिया: कैलकुलेटर Kick की भुजा या तल तय नहीं करता।"],
 pa:["ਪਾਈਪ ਦਾ ਆਕਾਰ","ਪੂਰੇ ਹੋਏ ਮੋੜ","ਸੰਕੇਤਕ ਆਕਾਰ; ਨਿਸ਼ਾਨਾਂ ਦੀ ਦੂਰੀ ਗਣਨਾ ਤੋਂ ਹੈ, ਅਸਲ ਆਕਾਰ ਦਾ ਟੈਂਪਲੇਟ ਨਹੀਂ। ਔਜ਼ਾਰ ਦਾ ਨਿਸ਼ਾਨ, ਦਿਸ਼ਾ, ਲੈਵਲ ਅਤੇ ਸਪ੍ਰਿੰਗਬੈਕ ਜਾਂਚੋ।","ਵੱਖਰੀ ਕਾਰਵਾਈ: ਕੈਲਕੁਲੇਟਰ Kick ਦਾ ਪਾਸਾ ਜਾਂ ਪਲੇਨ ਨਹੀਂ ਦੱਸਦਾ।"],
 ur:["نالی کی شکل","مکمل موڑ","خاکہ علامتی ہے؛ نشانوں کی دوری حساب سے ہے، اصل سائز کا سانچہ نہیں۔ آلے کا نشان، سمت، لیول اور اسپرنگ بیک چیک کریں۔","الگ عمل: کیلکولیٹر Kick کا بازو یا سطح متعین نہیں کرتا۔"],
 tl:["Hugis ng tubo","Mga natapos na liko","Eskematiko ang hugis; mula sa kalkulasyon ang mga distansiya ng marka. Hindi aktuwal na template. Suriin ang marka, direksiyon, level at springback.","Hiwalay na hakbang: hindi tinutukoy ng calculator ang leg o plane ng kick."],
 "zh-CN":["导管形状","已完成弯曲","形状为示意；标记间距来自计算结果，并非实际尺寸模板。请核对弯管器标记、方向、水平及回弹。","独立操作：计算器不指定 Kick 弯曲所在的管段或平面。"],
 "zh-TW":["導管形狀","已完成彎曲","形狀為示意；標記間距來自計算結果，並非實際尺寸模板。請核對彎管器標記、方向、水平及回彈。","獨立操作：計算器不指定 Kick 彎曲所在的管段或平面。"]
 };
 // Profile order is physical mark order, independent of shop bending order.
 // Parallel offset pipes are separate. A 90° + kick has independent datums and an unspecified plane.
 function makeProfile(steps,active,tool,roll){
  const chosen=steps[active],group=steps.map((s,i)=>({...s,sequence:i})).filter(s=>![8,9].includes(tool)||s.si===chosen.si).sort((a,b)=>a.si-b.si||a.id-b.id);
  const signs=tool===4?[1,-1,1]:tool===5?[1,-1,-1,1]:[1,2,6,9].includes(tool)?[1,-1]:[];
  // Normalize inter-mark gaps for a readable preview; do not interpret pencil marks as arc centres.
  const raw=group.slice(1).map((s,i)=>s.si===group[i].si?Math.max(0,s.value-group[i].value):0);
  const maxGap=Math.max(...raw,0);
  const gaps=raw.map(g=>maxGap?Math.max(.18,g/maxGap):1);
  const total=gaps.reduce((a,b)=>a+b,0),lead=Math.max(.65,Math.min(2,total*.3)),tail=lead;
  const initial=tool===0||tool===3||tool===8&&chosen.si===0?-Math.PI/2:0;
  const pitch=tool===6?Math.max(0,Math.min(Math.PI/2,roll||0)):0;
  function shape(at,progress){
   let x=0,y=0,dir=initial;const points=[[x,y]],marks=[];
   const advance=d=>{x+=d*Math.cos(dir);y+=d*Math.sin(dir);points.push([x,y])};
   advance(lead);
   group.forEach((s,i)=>{
    const amount=s.sequence<at?1:s.sequence===at?progress:0;
    marks.push({point:[x,y],step:s,amount});
    dir+=(signs[i]??1)*s.angle*Math.PI/180*amount;
    advance(gaps[i]??tail);
   });
   const project=([u,v])=>[u+v*Math.sin(pitch)*.62,-v*Math.cos(pitch)+v*Math.sin(pitch)*.34];
   return {points:points.map(project),marks:marks.map(m=>({...m,point:project(m.point)})),elevation:Math.asin(Math.sin(dir)*Math.cos(pitch))*180/Math.PI,turn:(dir-initial)*180/Math.PI};
  }
  // Stable fit across every animation frame and step in this pipe group.
  const samples=group.flatMap(s=>[0,.25,.5,.75,1].flatMap(p=>shape(s.sequence,p).points));
  const xs=samples.map(p=>p[0]),ys=samples.map(p=>p[1]);
  const bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  return {shape,bounds,group};
 }
 const levelCopy={en:"Simulated level · end leg",ru:"Уровень модели · свободный конец",uk:"Рівень моделі · вільний кінець",fr:"Niveau simulé · branche finale",es:"Nivel simulado · tramo final",ar:"مستوى محاكى · الطرف الأخير",hi:"सिम्युलेटेड लेवल · अंतिम भाग",pa:"ਮਾਡਲ ਲੈਵਲ · ਆਖਰੀ ਸਿਰਾ",ur:"نقلی لیول · آخری سرا",tl:"Simulated na level · dulong bahagi","zh-CN":"模拟水平仪 · 末端管段","zh-TW":"模擬水平儀 · 末端管段"};
 const E=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n};
 let panel=null,frame=0,key="",selected=0,queued=false;
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
 function stepsFor(all){return all.flatMap((sheet,si)=>(sheet.order||sheet.a.map((_,i)=>i)).map(id=>({sheet,si,id,mark:(sheet.start||1)+id,value:sheet.a[id],angle:sheet.angle[id]??sheet.angle[0],symbol:sheet.sym[id]||sheet.sym[0],hook:sheet.hook?.[id],roll:sheet.roll?.[id]||0})))}
 function mount(){
  queued=false;const available=typeof c!=="undefined"&&c===0&&typeof valid!=="undefined"&&valid&&typeof homeActive!=="undefined"&&!homeActive&&Array.isArray(sheets)&&sheets.length;
  const steps=available?stepsFor(sheets):[];
  if(!steps.length||steps.some(x=>!Number.isFinite(x.value)||x.value<0||!Number.isFinite(x.angle)||x.angle<=0||x.angle>180)){stop();panel?.remove();panel=null;key="";return}
  const locale=document.documentElement.lang||"en",labels=copy[locale]||copy.en,profileLabels=profileCopy[locale]||profileCopy.en,terms=dimensionWords[locale]||dimensionWords.en;
  const fieldValue=name=>{const f=inputs.find(o=>o.l.startsWith(name));return f?parse(f.v,f.mode):0};
  const roll=j===6?Math.atan2(fieldValue("Side shift"),fieldValue("Offset height")):0;
  const sig=JSON.stringify([j,sheets,roll]),full=sig+locale;
  if(panel?.isConnected&&panel.dataset.signature===full)return;
  stop();panel?.remove();if(key!==sig)selected=0;key=sig;selected=Math.min(selected,steps.length-1);
  panel=E("section","mb-emt-steps");panel.dataset.signature=full;panel.id="mb-emt-steps";
  const head=E("h3","",labels[0]),select=E("select",""),controls=E("div","mb-emt-step-controls"),facts=E("div","mb-emt-facts"),canvas=E("canvas","mb-emt-canvas"),status=E("output","mb-emt-angle"),warning=E("p","mb-emt-caption",profileLabels[2]+(j===8?" "+profileLabels[3]:"")),buttons=E("div","mb-emt-step-buttons");
  const level=E("div","mb-emt-level"),levelLabel=E("span","",levelCopy[locale]||levelCopy.en),vial=E("span","mb-emt-vial"),bubble=E("span","mb-emt-bubble"),levelValue=E("span","mb-emt-level-value");
  vial.setAttribute("aria-hidden","true");vial.append(bubble);level.append(levelLabel,vial,levelValue);
  select.setAttribute("aria-label",labels[0]);canvas.width=720;canvas.height=504;canvas.setAttribute("role","img");canvas.setAttribute("aria-label",labels[0]+" · "+profileLabels[0]);
  const btn=(t,fn)=>{const b=E("button","",t);b.type="button";b.onclick=fn;return b};
  const prev=btn(labels[2],()=>show(selected-1)),play=btn(labels[1],animate),next=btn(labels[3],()=>show(selected+1));play.dataset.emtPlay="";
  steps.forEach((step,i)=>{const label=(j===9?(step.si?"B · ":"A · "):"")+terms[4]+" "+(i+1)+" · M"+step.mark+" · "+Number(step.angle.toFixed(2))+"°";const o=E("option","",label);o.value=i;select.append(o)});
  select.onchange=()=>show(Number(select.value));controls.append(select,status);buttons.append(prev,play,next);panel.append(head,controls,canvas,level,facts,buttons,warning);out.prepend(panel);
  const ctx=canvas.getContext("2d");if(!ctx){panel.remove();panel=null;return}
  let profile=null;
  function paint(p){
   const a=steps[selected],s=a.sheet,angle=a.angle*p;
   ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,360,252);
   const css=getComputedStyle(panel),bg=css.getPropertyValue("--app-raised").trim()||"#f5f8f9",ink=css.getPropertyValue("--app-ink").trim()||"#172d37",accent=css.getPropertyValue("--app-accent").trim()||"#12675e",line=css.getPropertyValue("--app-line").trim()||"#d0dce1";
   ctx.fillStyle=bg;ctx.fillRect(0,0,360,252);ctx.lineCap="round";ctx.lineJoin="round";
   const path=(points,color,width,dash=[])=>{ctx.beginPath();ctx.setLineDash(dash);for(let i=0;i<points.length;i++)i?ctx.lineTo(...points[i]):ctx.moveTo(...points[i]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([])};
   const label=(x,y,v,color=ink)=>{ctx.fillStyle=color;ctx.font="600 11px system-ui";ctx.textAlign="center";ctx.fillText(v,x,y)};
   const tube=points=>{path(points.map(([x,y])=>[x+2,y+4]),"#26374745",15);path(points,"#667983",13);path(points,"#aebdc3",9);path(points.map(([x,y])=>[x,y-2]),"#e2ebee",3)};
   const origin=s.right?330:30,dir=s.right?-1:1,max=Math.max(...s.a,1)*1.06,x=v=>origin+dir*300*v/max;
   tube([[20,41],[340,41]]);path([[origin,24],[origin,63]],ink,1.5);label(origin,76,"0″");
   s.a.forEach((v,i)=>{const m=x(v);path([[m,29],[m,53]],i===a.id?accent:"#778c96",i===a.id?4:1.5);if(i===a.id)label(Math.min(333,Math.max(27,m)),21,"M"+a.mark,accent)});
   const mark=x(a.value);path([[origin,62],[mark,62]],accent,1.5);ctx.fillStyle=accent;ctx.beginPath();ctx.arc(mark,62,3,0,Math.PI*2);ctx.fill();
   path([[15,89],[345,89]],line,1);
   const {points,marks,elevation}=profile.shape(selected,p),[minX,minY,maxX,maxY]=profile.bounds;
   const scale=Math.min(290/Math.max(.001,maxX-minX),107/Math.max(.001,maxY-minY));
   const fit=([x,y])=>[180+(x-(minX+maxX)/2)*scale,173+(y-(minY+maxY)/2)*scale];
   const screen=points.map(fit);
   label(180,106,profileLabels[0]);
   // Round corners for a visual pipe centreline; the radius is deliberately not dimensioned.
   const smooth=(color,width,dy=0)=>{ctx.beginPath();ctx.moveTo(screen[0][0],screen[0][1]+dy);
    for(let i=1;i<screen.length-1;i++){
     const v=screen[i],a=screen[i-1],b=screen[i+1],d1=Math.hypot(v[0]-a[0],v[1]-a[1]),d2=Math.hypot(b[0]-v[0],b[1]-v[1]),d=Math.min(13,d1*.32,d2*.32);
     if(d<.01){ctx.lineTo(v[0],v[1]+dy);continue}
     const left=[v[0]+(a[0]-v[0])*d/d1,v[1]+(a[1]-v[1])*d/d1],right=[v[0]+(b[0]-v[0])*d/d2,v[1]+(b[1]-v[1])*d/d2];
     ctx.lineTo(left[0],left[1]+dy);ctx.quadraticCurveTo(v[0],v[1]+dy,right[0],right[1]+dy);
    }
    ctx.lineTo(screen.at(-1)[0],screen.at(-1)[1]+dy);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
   };
   smooth("#26374745",15,3);smooth("#667983",13);smooth("#aebdc3",9);smooth("#e2ebee",3,-2);
   for(const m of marks){
    const [x,y]=fit(m.point),active=m.step.sequence===selected,done=m.amount===1;
    ctx.beginPath();ctx.arc(x,y,active?5:3.4,0,Math.PI*2);ctx.fillStyle=active?accent:done?ink:bg;ctx.fill();ctx.strokeStyle=active?accent:ink;ctx.lineWidth=1.4;ctx.stroke();
    if(active||marks.length<=5)label(Math.max(16,Math.min(344,x)),Math.max(117,y-11),"M"+m.step.mark,active?accent:ink);
   }
   const finished=marks.filter(m=>m.amount===1).length;
   label(180,241,profileLabels[1]+" · "+finished+" / "+marks.length,accent);
   canvas.dataset.completed=String(finished);canvas.dataset.bends=String(marks.length);
   const degrees=Math.round(elevation*10)/10||0;levelValue.textContent=degrees+"°";bubble.style.left=(50+36*Math.max(-1,Math.min(1,degrees/8)))+"%";
   status.value=Number(angle.toFixed(1))+"° / "+Number(a.angle.toFixed(2))+"°";
  }
  function show(i){if(!steps[i])return;stop();selected=i;const a=steps[i],s=a.sheet;profile=makeProfile(steps,selected,j,roll);select.value=i;prev.disabled=i===0;next.disabled=i===steps.length-1;facts.replaceChildren();
   const add=(label,value)=>{const row=E("div","");row.append(E("small","",label),E("strong","",value));facts.append(row)};
   add(terms[s.base],"0 → M"+a.mark+" = "+frac(a.value)+" · "+Number((a.value*25.4).toFixed(1))+" mm");
   if(a.id>0)add("M"+(a.mark-1)+" → M"+a.mark,frac(a.value-s.a[a.id-1]));
   if(a.id<s.a.length-1)add("M"+a.mark+" → M"+(a.mark+1),frac(s.a[a.id+1]-a.value));
   add(terms[5],a.symbol+" · "+Number(a.angle.toFixed(2))+"°");
   if(a.hook)add(terms[6],a.hook<0?"←":"→");
   if(a.roll)add(terms[7],a.roll+"°");
   if(j===6)add(terms[7],Number((roll*180/Math.PI).toFixed(1))+"° · ↗");
   paint(0);
  }
  function animate(){stop();if(matchMedia("(prefers-reduced-motion: reduce)").matches){paint(1);return}const start=performance.now();function loop(now){if(!panel?.isConnected){frame=0;return}const p=Math.min(1,(now-start)/1200);paint(p*p*(3-2*p));frame=p<1?requestAnimationFrame(loop):0}paint(0);frame=requestAnimationFrame(loop)}
  show(selected);
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(mount)}
 new MutationObserver(schedule).observe(out,{childList:true});new MutationObserver(()=>{if(panel?.isConnected)panel.dataset.signature="";schedule()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-mb-theme"]});schedule();
})();
