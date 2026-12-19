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
 requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo({top:prev.scroll,behavior:"auto"}))));
}
const dock=el("nav");dock.id="mb-bottom-dock";dock.setAttribute("aria-label","Site navigation");const dockRow=el("div");dock.append(dockRow);
const dialog=el("dialog");dialog.id="mb-section-sheet";dialog.setAttribute("aria-labelledby","mb-sheet-title");
function close(){if(dialog.open)dialog.close()}
const sectionLabels={
 security:"Building security|Безопасность зданий|Безпека будівель|Sécurité des bâtiments|Seguridad de edificios|أمن المباني|भवन सुरक्षा|ਇਮਾਰਤ ਸੁਰੱਖਿਆ|عمارت کی حفاظت|Seguridad ng gusali|楼宇安防|樓宇安防",
 safe:"Site safety|Охрана труда|Охорона праці|Sécurité au travail|Seguridad laboral|السلامة المهنية|कार्यस्थल सुरक्षा|ਕੰਮ ਦੀ ਸੁਰੱਖਿਆ|کام کی حفاظت|Kaligtasan sa trabaho|施工安全|施工安全",
 emt:"EMT",calc:"Calculators|Калькуляторы|Калькулятори|Calculatrices|Calculadoras|الحاسبات|कैलकुलेटर|ਕੈਲਕੁਲੇਟਰ|کیلکولیٹر|Mga kalkulator|计算器|計算機",
 guides:"Field guides|Практические руководства|Практичні посібники|Guides de terrain|Guías de campo|أدلة ميدانية|फील्ड गाइड|ਫੀਲਡ ਗਾਈਡ|فیلڈ گائیڈ|Mga gabay|现场指南|現場指南",
 work:"Work & trade|Работа и профессия|Робота й професія|Métiers|Trabajo y oficio|العمل والمهنة|काम और पेशा|ਕੰਮ ਅਤੇ ਪੇਸ਼ਾ|کام اور پیشہ|Trabaho at propesyon|职业与工作|職業與工作",
 apprenticeship:"Apprenticeship|Ученичество|Учнівство|Apprentissage|Aprendizaje|التدريب المهني|प्रशिक्षुता|ਅਪ੍ਰੈਂਟਿਸਸ਼ਿਪ|شاگردی|Pag-aaral ng trabaho|学徒培训|學徒培訓",
 contact:"About & sources|О проекте и источники|Про проєкт і джерела|À propos et sources|Acerca de y fuentes|عن المشروع والمصادر|परिचय और स्रोत|ਜਾਣਕਾਰੀ ਤੇ ਸਰੋਤ|تعارف اور ذرائع|Tungkol at sanggunian|关于与来源|關於與來源",
 markup:"Plan markup|Разметка планов|Розмітка планів|Annotation de plans|Anotar planos|تعليقات المخططات|प्लान पर अंकन|ਨਕਸ਼ੇ ਉੱਤੇ ਨਿਸ਼ਾਨ|نقشے پر نشان|Markahan ang plano|图纸标注|圖紙標註",
 fittings:"Fittings|Фитинги|Фітинги|Raccords|Accesorios|الوصلات|फिटिंग|ਫਿਟਿੰਗਾਂ|فٹنگز|Mga fitting|管件|管件",
 search:"Find a section|Найти раздел|Знайти розділ|Trouver une rubrique|Buscar sección|ابحث عن قسم|अनुभाग खोजें|ਭਾਗ ਲੱਭੋ|سیکشن تلاش کریں|Maghanap ng seksyon|查找栏目|尋找分類",
 empty:"No matching sections|Разделы не найдены|Розділи не знайдено|Aucune rubrique|Sin resultados|لا نتائج|कोई परिणाम नहीं|ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ|کوئی نتیجہ نہیں|Walang resulta|未找到栏目|找不到分類"
};
Object.assign(icons,{
 emt:"M4 20V10a6 6 0 0 1 6-6h10v4H10a2 2 0 0 0-2 2v10z",
 calc:"M5 2h14v20H5zM8 6h8M9 11h.1m5.9 0h.1M9 15h.1m5.9 0h.1M9 19h.1m5.9 0h.1",
 guides:"M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14",
 security:"M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-6",
 safe:"M3 16h18v3H3zM5 16v-3a7 7 0 0 1 14 0v3M10 5v6m4-6v6",
 work:"M3 7h18v13H3zM8 7V4h8v3M3 12h18m-10 0v2h2v-2",
 apprenticeship:"M2 8l10-5 10 5-10 5zM6 10v6q6 6 12 0v-6M22 8v8",
 contact:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.5",
 markup:"M12 4H3v17h17v-9M8 16l1-4L19 2l3 3-10 10z",
 fittings:"M4 7h16v10H4zM2 5h3v14H2zM19 5h3v14h-3zM10 7v10m4-10v10",
 "interactive-lab":"M4 21V5l10-3v19M14 9h6v12M2 21h20M8 8v1m2 3v1m-2 3v1",
 "installation-studio":"M3 7l9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5",
 "hvac-academy":"M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3",
 "technical-courses":icons.guides||"M3 4h18v13H3zM8 21h8m-4-4v4",
 "field-workspace":"M4 5h16v16H4zM9 3h6v4H9zM8 13l3 3 5-6",
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6"
});
const pageSection={"field-guides.html":"guides","apprenticeship.html":"apprenticeship","professional.html":"field-workspace","hvac-academy.html":"hvac-academy","learning-studio.html":"technical-courses","installation-studio.html":"installation-studio","virtual-building.html":"interactive-lab","field-markup.html":"markup","about-project.html":"contact","fittings.html":"fittings"};
function showSheet(){
 const t=words(),current=mainApp?activeNav():pageSection[location.pathname.split("/").pop()];
 const header=el("div","mb-directory-head"),head=el("div","mb-sheet-head"),title=el("h2","",t[11]),x=el("button","",t[4]);
 title.id="mb-sheet-title";x.type="button";x.onclick=close;head.append(title,x);
 const field=el("label","mb-directory-search"),input=el("input"),empty=el("p","mb-directory-empty",tr(sectionLabels.empty));
 input.type="search";input.autocomplete="off";input.placeholder=tr(sectionLabels.search);input.setAttribute("aria-label",input.placeholder);
 field.append(svg("search",19),input);header.append(head,field);empty.setAttribute("role","status");empty.hidden=true;
 const grid=el("div","mb-sheet-grid"),settings=themeSettings();
 dialog.replaceChildren(header,grid);
 const add=(text,act,active=false,id="")=>{
  const b=el("button");b.type="button";b.dataset.sheetSection=id;
  b.append(svg(icons[id]?id:"sections",20),el("span","",text));
  if(active||current===id)b.setAttribute("aria-current","page");
  b.onclick=()=>{close();act()};grid.append(b)
 };
 for(const id of ["auto","electric","emt","calc","network","fiber","security","safe","guides","work","apprenticeship","contact"]){
  const original=mainApp?(id==="apprenticeship"?q("#nav [data-apprenticeship]"):findNav(id)):null;
  const route={"apprenticeship":"apprenticeship.html","guides":"field-guides.html","contact":"about-project.html"}[id];
  add(tr(names[id]||sectionLabels[id]),()=>original?original.click():route?location.href=localRoute(route):goSubject(id),original?.classList.contains("on"),id)
 }
 for(const id of ["markup","fittings"])add(tr(sectionLabels[id]),()=>location.href=localRoute(id==="markup"?"field-markup.html":"fittings.html"),false,id);
 const hp=window.MB_HVAC;const langIndex=hp?Math.max(0,hp.langs.indexOf(lng())):0;const pathsCopy={ru:["HVAC и автоматизация","Технические курсы","Рабочая зона"],uk:["HVAC та автоматизація","Технічні курси","Робоча зона"],fr:["HVAC et automatisation","Cours techniques","Espace terrain"],es:["HVAC y automatización","Cursos técnicos","Espacio de campo"],ar:["التكييف والأتمتة","دورات تقنية","مساحة العمل"],hi:["HVAC और स्वचालन","तकनीकी पाठ्यक्रम","कार्य क्षेत्र"],pa:["HVAC ਅਤੇ ਆਟੋਮੇਸ਼ਨ","ਤਕਨੀਕੀ ਕੋਰਸ","ਕੰਮ ਖੇਤਰ"],ur:["HVAC اور آٹومیشن","تکنیکی کورس","کام کی جگہ"],tl:["HVAC at automation","Teknikal na kurso","Field workspace"],"zh-CN":["暖通与自控","技术课程","现场工作区"],"zh-TW":["暖通與自控","技術課程","現場工作區"]};const pathNames=pathsCopy[lng()]||["HVAC / BAS Academy","Technical courses","Field workspace"];add(hp?.labels.hvac[langIndex]||pathNames[0],()=>location.href="hvac-academy.html?lang="+encodeURIComponent(lng()),false,"hvac-academy");add(hp?.labels.study[langIndex]||pathNames[1],()=>location.href="learning-studio.html?lang="+encodeURIComponent(lng()),false,"technical-courses");add(hp?.labels.field[langIndex]||pathNames[2],()=>location.href="professional.html?lang="+encodeURIComponent(lng())+"#trouble",false,"field-workspace");const studioLang=Math.max(0,["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"].indexOf(lng()));add(["Interactive Lab · Virtual Building","Учебная лаборатория · Виртуальное здание (Interactive Lab)","Навчальна лабораторія · Віртуальна будівля (Interactive Lab)","Laboratoire interactif · Bâtiment virtuel","Laboratorio interactivo · Edificio virtual","المختبر التفاعلي · المبنى الافتراضي","इंटरैक्टिव लैब · वर्चुअल बिल्डिंग","ਇੰਟਰਐਕਟਿਵ ਲੈਬ · ਵਰਚੁਅਲ ਬਿਲਡਿੰਗ","انٹرایکٹو لیب · ورچوئل عمارت","Interactive Lab · Virtual Building","交互实验室 · 虚拟建筑","互動實驗室 · 虛擬建築"][studioLang],()=>location.href=localRoute("virtual-building.html"),false,"interactive-lab");add(["Installation Studio","Монтажная студия (Installation Studio)","Монтажна студія (Installation Studio)","Atelier de montage","Estudio de instalación","استوديو التركيب","इंस्टॉलेशन स्टूडियो","ਇੰਸਟਾਲੇਸ਼ਨ ਸਟੂਡੀਓ","انسٹالیشن اسٹوڈیو","Installation Studio","安装工作室","安裝工作室"][studioLang],()=>location.href=localRoute("installation-studio.html"),false,"installation-studio");dialog.append(grid);
 const subs=mainApp?qa("#v11-subnav:not([hidden]) [data-v11-sub]"):[];if(subs.length){dialog.append(el("h3","",t[6]));const g=el("div","mb-sheet-grid");for(const b of subs){if(b.dataset.v11Sub==="fiber"&&findNav("fiber"))continue;const item=el("button","",b.textContent.trim());item.type="button";if(b.classList.contains("on"))item.setAttribute("aria-current","page");item.onclick=()=>{close();b.click()};g.append(item)}dialog.append(g)}
 dialog.append(empty,settings);
 const normalize=s=>s.toLowerCase().replace(/ё/g,"е").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
 const entries=qa(".mb-sheet-grid button",dialog).map(b=>{
  const id=b.dataset.sheetSection||"";
  return [b,normalize([b.textContent,id,names[id],sectionLabels[id],id==="emt"?"bend offset гибка труба емт":id==="markup"?"drawing чертеж фото":id==="interactive-lab"?"3d здание building":""].join(" "))]
 });
 const groups=qa(".mb-sheet-grid",dialog);
 input.oninput=()=>{
  const query=normalize(input.value),parts=query.split(/\s+/);
  for(const [b,s] of entries)b.hidden=!parts.every(part=>s.includes(part));
  for(const g of groups){
   g.hidden=!q("button:not([hidden])",g);
   if(g.previousElementSibling?.matches("h3"))g.previousElementSibling.hidden=g.hidden;
  }
  empty.hidden=groups.some(g=>!g.hidden);settings.hidden=!!query;dialog.scrollTop=0;
 };
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==="Escape"&&input.value){e.preventDefault();input.value="";input.oninput()}
  if(e.key==="Enter"){e.preventDefault();const results=entries.filter(([b])=>!b.hidden);if(results.length===1)results[0][0].click();else results[0]?.[0].focus()}
 };
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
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
 if(n&&n.getClientRects().length&&!(panel&&panel.scrollHeight>panel.clientHeight+2))scrollTo({top:scrollY+n.getBoundingClientRect().top-saved.offset,behavior:"auto"});
 else scrollTo({top:saved.y,behavior:"auto"})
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
 if(!languageSheet.open)languageSheet.showModal();languageSheet.scrollTop=0;
}
languageSheet.addEventListener("click",e=>{if(e.target!==languageSheet)return;const r=languageSheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)languageSheet.close()});
function renderDock(){const t=words();if(dock.dataset.lang===lng())return;dock.dataset.lang=lng();dockRow.replaceChildren();[["back",t[0],goBack],["home",t[1],goHome],["sections",t[2],showSheet],["language",languageLabel(),showLanguageSheet],["top",t[3],()=>window.scrollTo({top:0,behavior:"auto"})]].forEach(([id,label,fn])=>{const b=el("button");b.type="button";b.dataset.dock=id;if(id==="sections"||id==="language"){b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-controls",id==="sections"?dialog.id:languageSheet.id)}b.setAttribute("aria-label",label);b.append(svg(id),el("span","",label));b.onclick=fn;dockRow.append(b)})}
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
 select.addEventListener("change",()=>{show(Number(select.value));requestAnimationFrame(()=>{const r=nav.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)nav.scrollIntoView({block:"nearest",behavior:"auto"})})});
 function reveal(){let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}if(!target)return;const i=groups.findIndex(g=>contains(g,target));if(i>=0){show(i);const archive=target.closest("details");if(archive)archive.open=true;requestAnimationFrame(()=>{if(groups[i].nodes.includes(target))window.scrollTo({top:0,left:0,behavior:"auto"});else target.scrollIntoView({block:"nearest",behavior:"auto"})})}}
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
 // True 3D teaching geometry rendered locally into the existing Canvas: no engine, CDN or network.
 // The tool is a generic stylized hand bender, not a manufacturer's calibrated shoe or a cut template.
 const emtSpatial=(()=>{
  const PI=Math.PI,EPS=1e-8,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]),mul=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm=a=>Math.hypot(...a),unit=a=>{const n=norm(a);return n<EPS?[1,0,0]:mul(a,1/n)};
  const mix=(a,b,p)=>add(a,mul(sub(b,a),p));
  function rotate(v,axis,t){return add(add(mul(v,Math.cos(t)),mul(cross(axis,v),Math.sin(t))),mul(axis,dot(axis,v)*(1-Math.cos(t))))}
  function rotateAbout(v,pivot,axis,t){return add(pivot,rotate(sub(v,pivot),axis,t))}
  function corner(a,v,b,plane,maxRadius,turnSign=1){
   const u=unit(sub(v,a)),w=unit(sub(b,v)),theta=Math.acos(clamp(dot(u,w),-1,1));
   const left=mul(unit(cross(plane,u)),turnSign);
   const towards=theta>EPS&&theta<PI-EPS?unit(sub(w,mul(u,Math.cos(theta)))):left;
   const cap=Math.min(norm(sub(v,a)),norm(sub(b,v)))*.38;
   // Tangent setback is limited by adjacent legs so small spacings never overlap fillets.
   const radius=theta<EPS?maxRadius:Math.max(EPS,Math.min(maxRadius,cap/Math.max(EPS,Math.tan(theta/2))));
   const setback=theta<EPS?0:Math.min(cap,radius*Math.tan(theta/2));
   const start=sub(v,mul(u,setback)),center=add(start,mul(towards,radius));
   const arc=t=>add(center,add(mul(towards,-radius*Math.cos(t)),mul(u,radius*Math.sin(t))));
   const tangent=t=>unit(add(mul(towards,Math.sin(t)),mul(u,Math.cos(t))));
   return {u,w,theta,towards,center,start,end:theta<EPS?v:arc(theta),radius,arc,tangent};
  }
  function geometry(shape,active,progress,rollProgress,rollDegrees,alignment=1){
   const p=shape.world,plane=shape.plane,marks=shape.marks,idx=marks.findIndex(m=>m.step.sequence===active);
   if(idx<0||p.length<3)return null;
   const vertex=p[idx+1],axis=unit(sub(vertex,p[idx]));
   // Start in the previous work orientation; rotate the conduit INTO this step's bend plane.
   // Final geometry always returns to the calculator's intended orientation.
   const rotation=-(rollDegrees||0)*PI/180*(1-rollProgress);
   const turn=v=>Math.abs(rotation)<EPS?v:rotateAbout(v,vertex,axis,rotation);
   const pipePlane=rotate(plane,axis,rotation),pipePoints=[turn(p[0])],markPoints=[];
   let toolCorner;
   for(let i=0;i<marks.length;i++){
    const c=corner(p[i],p[i+1],p[i+2],plane,.18,marks[i].sign);
    if(i===idx)toolCorner=c;
    if(c.theta<EPS)pipePoints.push(turn(p[i+1]));
    else {const n=marks.length>24?Math.max(2,Math.min(6,Math.ceil(c.theta/(PI/9)))):Math.max(3,Math.min(9,Math.ceil(c.theta/(PI/18))));for(let k=0;k<=n;k++)pipePoints.push(turn(c.arc(c.theta*k/n)))}
    markPoints.push({point:turn(c.arc(c.theta/2)),tangent:rotate(c.tangent(c.theta/2),axis,rotation),mark:marks[i].step.mark,symbol:marks[i].step.symbol,active:i===idx,done:marks[i].amount===1});
   }
   pipePoints.push(turn(p.at(-1)));
   // The shoe has a curved cradle under the active bend and a rotating handle in its bend plane.
   // This is a normalized training tool, not a model of a Klein/Ideal/Greenlee casting.
   const c=toolCorner,side=c.towards,t=c.u,r=Math.max(.11,c.radius),center=add(c.start,mul(side,r));
   const shoe=[];for(let i=0;i<=15;i++){const a=-.22+(PI/2+.30)*i/15;shoe.push(add(center,add(mul(side,-(r-.055)*Math.cos(a)),mul(t,(r-.055)*Math.sin(a)))))}
   const handleAngle=.35+c.theta*.72,handleDir=unit(add(mul(side,Math.cos(handleAngle)),mul(t,-Math.sin(handleAngle))));
   const handleBase=shoe[7],handleEnd=add(handleBase,mul(handleDir,.87)),gripStart=mix(handleBase,handleEnd,.66);
   const pedalA=shoe[1],pedalB=add(pedalA,mul(t,-.24));
   // Keep the shoe away from the conduit during the axial roll. Move to the active index only afterwards.
   // This is illustrative free-space motion, not a manufacturer-specific loading procedure.
   const offset=mul(add(add(mul(t,-.30),mul(plane,.36)),[0,.24,0]),1-alignment),place=v=>add(v,offset);
   return {pipePoints,markPoints,plane:pipePlane,shoe:shoe.map(place),shoeCenter:place(center),shoeRadius:r,shoeSide:side,shoeTangent:t,handleBase:place(handleBase),handleEnd:place(handleEnd),gripStart:place(gripStart),pedalA:place(pedalA),pedalB:place(pedalB),toolPlane:plane,vertex,indexPoint:place(c.start),angle:c.theta,rotation,alignment};
  }
  function ring(p,t,r,sides,ref){
   let n=ref?cross(t,ref):cross(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]);
   if(norm(n)<EPS)n=cross(t,Math.abs(t[2])<.9?[0,0,1]:[1,0,0]);
   n=unit(n);const b=unit(cross(t,n));
   return Array.from({length:sides},(_,i)=>add(p,add(mul(n,r*Math.cos(2*PI*i/sides)),mul(b,r*Math.sin(2*PI*i/sides)))));
  }
  // The mesh is made of real rings and shaded quads, not flat 2D painted pipe strokes.
  function tubeFaces(points,r,sides,palette,ref,ends=true){
   const clean=points.filter((p,i)=>!i||norm(sub(p,points[i-1]))>EPS);
   if(clean.length<2)return [];
   const rings=clean.map((p,i)=>ring(p,unit(sub(clean[Math.min(i+1,clean.length-1)],clean[Math.max(i-1,0)])),r,sides,ref));
   const faces=[];
   for(let i=0;i<rings.length-1;i++)for(let j=0;j<sides;j++){const k=(j+1)%sides;faces.push({v:[rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]],color:palette})}
   if(ends)for(const i of [0,rings.length-1])faces.push({v:rings[i],color:palette.map(v=>v*.66)});
   return faces;
  }
  function shoeFaces(g,color){
   const outer=Math.max(.063,g.shoeRadius-.029),inner=Math.max(.022,outer-.084),half=.071,n=g.toolPlane,rings=[];
   for(let i=0;i<=16;i++){
    const a=-.22+(PI/2+.30)*i/16,radial=add(mul(g.shoeSide,-Math.cos(a)),mul(g.shoeTangent,Math.sin(a)));
    rings.push([add(add(g.shoeCenter,mul(radial,outer)),mul(n,-half)),add(add(g.shoeCenter,mul(radial,outer)),mul(n,half)),add(add(g.shoeCenter,mul(radial,inner)),mul(n,half)),add(add(g.shoeCenter,mul(radial,inner)),mul(n,-half))]);
   }
   const faces=[];for(let i=0;i<rings.length-1;i++)for(let j=0;j<4;j++){const k=(j+1)%4;faces.push({v:[rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]],color})}
   faces.push({v:rings[0],color},{v:rings.at(-1),color});return faces;
  }
  function blockFaces(a,b,width,depth,normal,color){
   const t=unit(sub(b,a)),n=unit(normal),v=unit(cross(t,n));
   const ring=p=>[add(add(p,mul(n,-width/2)),mul(v,-depth/2)),add(add(p,mul(n,width/2)),mul(v,-depth/2)),add(add(p,mul(n,width/2)),mul(v,depth/2)),add(add(p,mul(n,-width/2)),mul(v,depth/2))];
   const q=ring(a),w=ring(b),faces=[{v:q,color},{v:w,color}];for(let i=0;i<4;i++){const j=(i+1)%4;faces.push({v:[q[i],q[j],w[j],w[i]],color})}return faces;
  }
  function openEnds(points,r,sides,plane,color){
   const faces=[];
   for(const [i,neighbor] of [[0,1],[points.length-1,points.length-2]]){
    const p=points[i],t=unit(sub(p,points[neighbor])),outer=ring(p,t,r,sides,plane),inner=ring(p,t,r*.69,sides,plane),back=ring(sub(p,mul(t,r*.7)),t,r*.69,sides,plane);
    for(let j=0;j<sides;j++){const k=(j+1)%sides;faces.push({v:[outer[j],outer[k],inner[k],inner[j]],color:color.map(v=>Math.min(255,v+31))},{v:[inner[j],inner[k],back[k],back[j]],color:[67,78,85]})}
    faces.push({v:back,color:[29,39,44]});
   }
   return faces;
  }
  function frameFor(profile,active,rollDegrees){
   const [lo,hi]=profile.worldBounds,points=[];
   for(const x of [lo[0],hi[0]])for(const y of [lo[1],hi[1]])for(const z of [lo[2],hi[2]])points.push([x,y,z]);
   const collect=(p,rp,alignment=1)=>{const g=geometry(profile.shape(active,p),active,p,rp,rollDegrees,alignment);if(g)points.push(...g.pipePoints,...g.shoe,g.handleBase,g.handleEnd,g.pedalA,g.pedalB,g.indexPoint)};
   for(const p of [0,.25,.5,.75,1])collect(p,1);
   for(const alignment of [0,.5])collect(0,1,alignment);
   if(rollDegrees)for(const rp of [0,.25,.5,.75])collect(0,rp,0);
   return points;
  }
  function makeCamera(yaw,pitch,scale,center,origin){
   const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
   function view(v){const [x,y,z]=sub(v,center),a=x*cy-z*sy,b=x*sy+z*cy;return [a,y*cp-b*sp,y*sp+b*cp]}
   function project(v){const [x,y,z]=view(v);return [origin[0]+x*scale,origin[1]-y*scale,z]}
   return {view,project};
  }
  function render(ctx,shape,profile,active,p,rp,rollDegrees,camera,colors,framePoints,alignment=1){
   const g=geometry(shape,active,p,rp,rollDegrees,alignment);if(!g)return;
   const {bg,ink,accent,line}=colors,box=profile.worldBounds;
   const fullCenter=box[0].map((v,i)=>(v+box[1][i])/2),extent=Math.max(.75,norm(sub(box[1],box[0]))/2);
   const center=camera.focus?g.vertex:fullCenter;
   // Fit once to all frames of this bend (including rotation and the tool), not the shape at a single instant.
   const unscaled=makeCamera(camera.yaw,camera.pitch,1,center,[0,0]),all=(framePoints||frameFor(profile,active,rollDegrees)).map(unscaled.view);
   const xs=all.map(v=>v[0]),ys=all.map(v=>v[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
   const scale=(camera.focus?112:Math.min(290/Math.max(.4,maxX-minX+.20),182/Math.max(.4,maxY-minY+.20)))*camera.zoom;
   const origin=camera.focus?[180,222]:[180-(minX+maxX)*scale/2,210+(minY+maxY)*scale/2];
   const view=makeCamera(camera.yaw,camera.pitch,scale,center,origin),project=view.project;
   const tubeR=camera.focus?.041:Math.max(.041,Math.min(.22,1.15/scale)),sides=g.pipePoints.length>90?(camera.focus?8:6):16;
   const pipe=[174,188,196],tool=[77,99,112],steel=[130,151,163],grip=[219,162,45],yellow=[251,190,58];
   const faces=tubeFaces(g.pipePoints,tubeR,sides,pipe,g.plane,false);
   faces.push(...openEnds(g.pipePoints,tubeR,sides,g.plane,pipe));
   faces.push(...shoeFaces(g,tool),...tubeFaces([g.handleBase,g.handleEnd],.035,12,steel,g.toolPlane),
    ...tubeFaces([g.handleBase,mix(g.handleBase,g.handleEnd,.16)],.062,12,tool,g.toolPlane),...tubeFaces([g.gripStart,g.handleEnd],.051,12,grip,g.toolPlane),...blockFaces(g.pedalA,g.pedalB,.15,.065,g.toolPlane,tool));
   // Textured foot-rest ridges and a collar are recognizable training details, not model-specific parts.
   const pedalDir=unit(sub(g.pedalB,g.pedalA)),pedalUp=unit(cross(pedalDir,g.toolPlane));
   for(let k=1;k<=4;k++){const a=add(mix(g.pedalA,g.pedalB,k/5),mul(pedalUp,.034));faces.push(...blockFaces(sub(a,mul(g.toolPlane,.067)),add(a,mul(g.toolPlane,.067)),.014,.013,pedalDir,[92,115,126]))}
   const activeMark=g.markPoints.findIndex(m=>m.active);
   for(const [i,m] of g.markPoints.entries()){if(g.markPoints.length>20&&Math.abs(i-activeMark)>3)continue;const d=m.active?.014:.009;faces.push(...tubeFaces([sub(m.point,mul(m.tangent,d)),add(m.point,mul(m.tangent,d))],tubeR+.004,10,m.active?yellow:m.done?[54,125,116]:[92,105,114],g.plane,false))}
   ctx.save();ctx.beginPath();ctx.rect(10,96,340,225);ctx.clip();
   // Sparse ground reference helps reveal true depth without obscuring the technical drawing.
   const groundY=Math.min(box[0][1],center[1]-.25)-.16,span=camera.focus?1.6:Math.max(1.5,extent*1.1),gridStep=span/4;
   ctx.strokeStyle=line;ctx.lineWidth=.65;ctx.globalAlpha=.55;ctx.beginPath();
   for(let i=-4;i<=4;i++){const x=center[0]+i*gridStep,z=center[2]+i*gridStep;
    const a=project([x,groundY,center[2]-span]),b=project([x,groundY,center[2]+span]),c=project([center[0]-span,groundY,z]),d=project([center[0]+span,groundY,z]);
    ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);
   }ctx.stroke();ctx.globalAlpha=1;
   // Depth-sort mesh polygons and shade in camera coordinates with a fixed upper-left key light.
   const light=unit([-.35,.75,-.55]),draw=[];
   for(const f of faces){const q=f.v.map(project),cam=f.v.map(view.view),n=unit(cross(sub(cam[1],cam[0]),sub(cam[2],cam[0]))),shade=.60+.46*Math.max(0,dot(n,light));
    draw.push({q,z:q.reduce((s,v)=>s+v[2],0)/q.length,color:'rgb('+f.color.map(v=>Math.round(clamp(v*shade,0,255))).join(',')+')'})}
   draw.sort((a,b)=>b.z-a.z);
   ctx.lineJoin='round';ctx.lineWidth=.55;
   for(const f of draw){ctx.beginPath();for(let i=0;i<f.q.length;i++)i?ctx.lineTo(f.q[i][0],f.q[i][1]):ctx.moveTo(f.q[i][0],f.q[i][1]);ctx.closePath();ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.fill();ctx.stroke()}
   if(alignment<1&&p<1e-6&&rp>=1){
    const activeMark=g.markPoints.find(m=>m.active),a=project(g.indexPoint),b=project(activeMark.point);
    ctx.beginPath();ctx.setLineDash([4,3]);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=accent;ctx.lineWidth=1.6;ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=bg;ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(a[0],a[1],3.5,0,2*PI);ctx.fill();ctx.stroke();
   }
   // Pencil-mark positions are highlighted on the metal; labels stay in screen space and legible.
   for(const m of g.markPoints){if(!m.active&&g.markPoints.length>5)continue;const [x,y]=project(m.point);if(x<20||x>340||y<115||y>306)continue;
    ctx.fillStyle=m.active?'#fbc13e':bg;ctx.strokeStyle=m.active?'#6f4a04':ink;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,m.active?4.6:3.4,0,2*PI);ctx.fill();ctx.stroke();
    const text="M"+m.mark+(m.active&&m.symbol?" · "+m.symbol:""),lx=clamp(x+12,32,328),ly=clamp(y-15,117,305);ctx.font='700 11px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle=bg;ctx.strokeText(text,lx,ly);ctx.fillStyle=m.active?accent:ink;ctx.fillText(text,lx,ly);
   }
   // Camera orientation indicator; axes are the model coordinates, not surveyed site directions.
   const base=[322,302],orientation=makeCamera(camera.yaw,camera.pitch,14,[0,0,0],base);
   for(const [axis,name,color] of [[[1,0,0],"X","#b9752d"],[[0,1,0],"Y","#438b71"],[[0,0,1],"Z","#6686ad"]]){
    const v=orientation.project(axis);ctx.beginPath();ctx.moveTo(...base);ctx.lineTo(v[0],v[1]);ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.stroke();ctx.font='700 9px system-ui';ctx.textAlign='center';ctx.fillStyle=ink;ctx.fillText(name,v[0],v[1]-3);
   }
   ctx.restore();return g;
  }
  return {geometry,corner,rotateAbout,tubeFaces,shoeFaces,frameFor,makeCamera,render};
 })();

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
    marks.push({point:[x,y],step:s,amount,sign:signs[i]??1});
    dir+=(signs[i]??1)*s.angle*Math.PI/180*amount;
    advance(gaps[i]??tail);
   });
   const project=([u,v])=>[u+v*Math.sin(pitch)*.62,-v*Math.cos(pitch)+v*Math.sin(pitch)*.34];
   const world=([u,v])=>[u,v*Math.cos(pitch),v*Math.sin(pitch)];
   return {points:points.map(project),world:points.map(world),plane:[0,-Math.sin(pitch),Math.cos(pitch)],marks:marks.map(m=>({...m,point:project(m.point)})),elevation:Math.asin(Math.sin(dir)*Math.cos(pitch))*180/Math.PI,turn:(dir-initial)*180/Math.PI};
  }
  // Stable fit across every animation frame and step in this pipe group.
  const stages=group.flatMap(s=>[0,.25,.5,.75,1].map(p=>shape(s.sequence,p)));
  const samples=stages.flatMap(s=>s.points),world=stages.flatMap(s=>s.world);
  const xs=samples.map(p=>p[0]),ys=samples.map(p=>p[1]);
  const bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  const worldBounds=[[0,1,2].map(i=>Math.min(...world.map(p=>p[i]))),[0,1,2].map(i=>Math.max(...world.map(p=>p[i])))];
  return {shape,bounds,worldBounds,group};
 }
 const levelCopy={en:"Simulated level · end leg",ru:"Уровень модели · свободный конец",uk:"Рівень моделі · вільний кінець",fr:"Niveau simulé · branche finale",es:"Nivel simulado · tramo final",ar:"مستوى محاكى · الطرف الأخير",hi:"सिम्युलेटेड लेवल · अंतिम भाग",pa:"ਮਾਡਲ ਲੈਵਲ · ਆਖਰੀ ਸਿਰਾ",ur:"نقلی لیول · آخری سرا",tl:"Simulated na level · dulong bahagi","zh-CN":"模拟水平仪 · 末端管段","zh-TW":"模擬水平儀 · 末端管段"};
 // A compact whole-pipe overview shares the same geometry and timeline as the local lesson.
 // Its fixed projection and stable frame show earlier bends during the axial roll, not a new straight tube.
 const overviewCopy={
 en:["Current shape","Target shape"],ru:["Сейчас","Готовая форма"],uk:["Зараз","Готова форма"],
 fr:["Forme actuelle","Forme finale"],es:["Forma actual","Forma final"],ar:["الشكل الحالي","الشكل النهائي"],
 hi:["वर्तमान आकार","अंतिम आकार"],pa:["ਮੌਜੂਦਾ ਆਕਾਰ","ਅੰਤਿਮ ਆਕਾਰ"],ur:["موجودہ شکل","آخری شکل"],
 tl:["Kasalukuyang hugis","Huling hugis"],"zh-CN":["当前形状","目标形状"],"zh-TW":["目前形狀","目標形狀"]
 };
 const emtOverview=(()=>{
  const extra=124,rect={x:8,y:92,w:344,h:118};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  // This fixed schematic projection matches makeProfile's design plane, including rolling offsets.
  const project=([x,y,z])=>[x+.62*z,-y+.34*z];
  function scene(profile,active,progress,rollProgress=1){
   const step=profile.group.find(m=>m.sequence===active);
   const g=emtSpatial.geometry(profile.shape(active,progress),active,progress,rollProgress,step?.roll||0,1);
   if(!g)return null;
   // Express every earlier stage in its actual pre-roll orientation. When the
   // next phase starts, its roll(0) must coincide with the previous phase's end.
   // Future marks are still straight, so their mark tangent is their axial pivot.
   let points=g.pipePoints,marks=g.markPoints;
   const upcoming=profile.group.map((m,i)=>({m,i})).filter(({m})=>m.sequence>active&&m.roll).sort((a,b)=>a.m.sequence-b.m.sequence);
   for(const {m,i} of upcoming){
    const pivot=marks[i].point,axis=marks[i].tangent,angle=-m.roll*Math.PI/180;
    const turn=v=>emtSpatial.rotateAbout(v,pivot,axis,angle);
    points=points.map(turn);
    marks=marks.map(mark=>({...mark,point:turn(mark.point),tangent:emtSpatial.rotateAbout(mark.tangent,[0,0,0],axis,angle)}));
   }
   return {points:points.map(project),marks:marks.map(m=>({...m,point:project(m.point)}))};
  }
  function frameFor(profile){
   const last=profile.group.reduce((a,b)=>a.sequence>b.sequence?a:b),target=scene(profile,last.sequence,1);
   let [minX,minY,maxX,maxY]=profile.bounds;
   const include=g=>{if(g)for(const [x,y] of g.points){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}};
   include(target);
   // Include preceding orientations and every roll, so advancing to a new mark
   // never changes the view scale or clips the already bent leg.
   if(profile.group.some(m=>m.roll))for(const m of profile.group){
    for(let i=0;i<=8;i++)include(scene(profile,m.sequence,i/8,1));
    if(m.roll)for(let i=0;i<=16;i++)include(scene(profile,m.sequence,0,i/16));
   }
   return {target,bounds:[minX,minY,maxX,maxY]};
  }
  function fit(frame,box=rect){
   const [x0,y0,x1,y1]=frame.bounds,scale=Math.min((box.w-36)/Math.max(.001,x1-x0),(box.h-36)/Math.max(.001,y1-y0));
   return ([x,y])=>[box.x+box.w/2+(x-(x0+x1)/2)*scale,box.y+22+(box.h-30)/2+(y-(y0+y1)/2)*scale];
  }
  function render(ctx,frame,current,colors,labels){
   if(!frame?.target||!current)return;
   const {bg,ink,accent,line}=colors,{x,y,w,h}=rect,screen=fit(frame);
   const path=(points,color,width,dash=[])=>{if(points.length<2)return;ctx.beginPath();ctx.setLineDash(dash);points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();ctx.setLineDash([])};
   const text=(str,px,py,color=ink,max=128,size=12)=>{ctx.save();ctx.font="600 "+size+"px system-ui,sans-serif";ctx.fillStyle=color;ctx.textAlign="left";const width=ctx.measureText(str).width;ctx.translate(px,py);ctx.scale(Math.min(1,max/Math.max(1,width)),1);ctx.fillText(str,0,0);ctx.restore()};
   const dot=(px,py,r,fill,edge,width=1.2)=>{ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()};
   ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.lineCap="round";ctx.lineJoin="round";
   ctx.fillStyle=line;ctx.globalAlpha=.11;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;
   // Solid and dashed styles distinguish current and target without depending on color.
   path([[x+9,y+11],[x+23,y+11]],accent,4.5);text(labels[0],x+29,y+15,ink,132);
   path([[x+w/2+4,y+11],[x+w/2+24,y+11]],ink,2,[4,3]);text(labels[1],x+w/2+30,y+15,ink,135);
   const target=frame.target.points.map(screen),actual=current.points.map(screen);
   ctx.globalAlpha=.50;path(target,ink,2.6,[5,4]);ctx.globalAlpha=1;
   path(actual,bg,7.5);path(actual,accent,5);path(actual,ink,1.2);
   const activeIndex=current.marks.findIndex(m=>m.active);
   for(const [i,m] of current.marks.entries()){
    if(m.active||current.marks.length>16&&Math.abs(i-activeIndex)>1)continue;
    const [px,py]=screen(m.point);dot(px,py,m.done?3.5:2.6,m.done?accent:bg,m.done?bg:ink,.95);
    if(m.done&&current.marks.length<=12){path([[px-1.8,py],[px-.4,py+1.5],[px+2,py-1.6]],bg,1.05)}
   }
   const active=current.marks[activeIndex];
   if(active){
    const [px,py]=screen(active.point),gold="#e9b64f";dot(px,py,5,bg,ink,1);dot(px,py,3.5,gold,"#77500b",1);
    // Keep the active mark label inside the strip, with a leader to the actual pipe point.
    const label="M"+active.mark,lx=clamp(px+9,x+6,x+w-31),ly=clamp(py<y+39?py+17:py-9,y+29,y+h-5);
    path([[px,py],[lx-2,ly-3]],ink,.9);ctx.font="700 12px system-ui,sans-serif";ctx.textAlign="left";ctx.lineWidth=3.2;ctx.strokeStyle=bg;ctx.strokeText(label,lx,ly);ctx.fillStyle=ink;ctx.fillText(label,lx,ly);
   }
   ctx.restore();path([[x+7,y+h],[x+w-7,y+h]],line,1);
  }
  return {extra,rect,scene,frameFor,fit,render};
 })();
 const spatialCopy={
 en:["Focus bend","Whole pipe","Rotate view left","Rotate view right","Zoom out","Zoom in","Reset view","Rotate conduit","3D training model · generic bender; not a calibrated tool. Drag to orbit, pinch to zoom."],
 ru:["К метке","Вся труба","Повернуть вид влево","Повернуть вид вправо","Отдалить","Приблизить","Сбросить вид","Поворот трубы","Учебная 3D-модель · условный трубогиб, не калиброванный инструмент. Вращай перетаскиванием, масштабируй двумя пальцами."],
 uk:["До мітки","Вся труба","Повернути вид ліворуч","Повернути вид праворуч","Віддалити","Наблизити","Скинути вид","Поворот труби","Навчальна 3D-модель · умовний трубогиб, не калібрований інструмент. Обертай перетягуванням, масштабуй двома пальцями."],
 fr:["Zoom sur le pli","Tube entier","Tourner à gauche","Tourner à droite","Réduire","Agrandir","Réinitialiser la vue","Rotation du tube","Modèle 3D pédagogique · cintreuse générique, non calibrée. Glisser pour tourner, pincer pour zoomer."],
 es:["Enfocar curva","Tubo completo","Girar vista a izquierda","Girar vista a derecha","Alejar","Acercar","Restablecer vista","Girar tubo","Modelo 3D didáctico · dobladora genérica, no calibrada. Arrastra para girar, pellizca para ampliar."],
 ar:["تركيز الثنية","الأنبوب كاملًا","تدوير العرض يسارًا","تدوير العرض يمينًا","تصغير","تكبير","إعادة ضبط العرض","تدوير الأنبوب","نموذج تدريبي ثلاثي الأبعاد · أداة عامة غير معايرة. اسحب للدوران، واقرص للتكبير."],
 hi:["मोड़ पर फ़ोकस","पूरा पाइप","बाएँ घुमाएँ","दाएँ घुमाएँ","ज़ूम घटाएँ","ज़ूम बढ़ाएँ","दृश्य रीसेट","पाइप घुमाएँ","प्रशिक्षण 3D मॉडल · सामान्य बेंडर, कैलिब्रेटेड टूल नहीं। घुमाने के लिए खींचें, ज़ूम के लिए पिंच करें।"],
 pa:["ਮੋੜ ਉੱਤੇ ਫੋਕਸ","ਪੂਰੀ ਪਾਈਪ","ਖੱਬੇ ਘੁਮਾਓ","ਸੱਜੇ ਘੁਮਾਓ","ਜ਼ੂਮ ਘਟਾਓ","ਜ਼ੂਮ ਵਧਾਓ","ਦ੍ਰਿਸ਼ ਰੀਸੈੱਟ","ਪਾਈਪ ਘੁਮਾਓ","ਸਿਖਲਾਈ 3D ਮਾਡਲ · ਆਮ ਬੈਂਡਰ, ਕੈਲੀਬ੍ਰੇਟਿਡ ਔਜ਼ਾਰ ਨਹੀਂ। ਘੁਮਾਉਣ ਲਈ ਖਿੱਚੋ, ਜ਼ੂਮ ਲਈ ਪਿੰਚ ਕਰੋ।"],
 ur:["موڑ پر فوکس","پوری نالی","بائیں گھمائیں","دائیں گھمائیں","زوم کم","زوم زیادہ","منظر ری سیٹ","نالی گھمائیں","تربیتی 3D ماڈل · عام بینڈر، کیلیبریٹڈ آلہ نہیں۔ گھمانے کے لیے کھینچیں، زوم کے لیے پنچ کریں۔"],
 tl:["Tumutok sa liko","Buong tubo","Ikutin pakaliwa","Ikutin pakanan","Liitan","Palakihin","I-reset ang view","Ikutin ang tubo","3D na modelo sa pagsasanay · pangkalahatang bender, hindi calibrated. I-drag para umikot, i-pinch para mag-zoom."],
 "zh-CN":["聚焦弯曲","整根导管","向左旋转视图","向右旋转视图","缩小","放大","重置视图","旋转导管","3D 教学模型 · 通用弯管器，非校准工具。拖动旋转，双指缩放。"],
 "zh-TW":["聚焦彎曲","整根導管","向左旋轉視圖","向右旋轉視圖","縮小","放大","重設視圖","旋轉導管","3D 教學模型 · 通用彎管器，非校準工具。拖曳旋轉，雙指縮放。"]
 };
 const phaseCopy={
 en:["Rotate","Align","Bend","Check","Align mark"],ru:["Поворот","Совмещение","Гибка","Контроль","Совмести метку"],uk:["Поворот","Суміщення","Згинання","Контроль","Сумісти мітку"],
 fr:["Rotation","Aligner","Cintrer","Vérifier","Aligner le repère"],es:["Girar","Alinear","Doblar","Comprobar","Alinear marca"],ar:["تدوير","محاذاة","ثني","تحقق","حاذِ العلامة"],
 hi:["घुमाएँ","मिलाएँ","मोड़ें","जाँचें","निशान मिलाएँ"],pa:["ਘੁਮਾਓ","ਮਿਲਾਓ","ਮੋੜੋ","ਜਾਂਚੋ","ਨਿਸ਼ਾਨ ਮਿਲਾਓ"],ur:["گھمائیں","ملائیں","موڑیں","جانچیں","نشان ملائیں"],
 tl:["Ikutin","Ihanay","Baluktutin","Suriin","Ihanay ang marka"],"zh-CN":["旋转","对齐","弯曲","检查","对齐标记"],"zh-TW":["旋轉","對齊","彎曲","檢查","對齊標記"]
 };
 const playbackCopy={
 en:["Progress","Speed","Pause","Resume","Replay","Animation stages"],ru:["Прогресс","Скорость","Пауза","Продолжить","Повторить","Этапы анимации"],uk:["Прогрес","Швидкість","Пауза","Продовжити","Повторити","Етапи анімації"],
 fr:["Progression","Vitesse","Pause","Reprendre","Rejouer","Étapes de l’animation"],es:["Progreso","Velocidad","Pausa","Continuar","Repetir","Etapas de animación"],ar:["التقدم","السرعة","إيقاف مؤقت","متابعة","إعادة","مراحل الرسوم المتحركة"],
 hi:["प्रगति","गति","रोकें","जारी रखें","फिर चलाएँ","एनीमेशन चरण"],pa:["ਤਰੱਕੀ","ਗਤੀ","ਰੋਕੋ","ਜਾਰੀ ਰੱਖੋ","ਮੁੜ ਚਲਾਓ","ਐਨੀਮੇਸ਼ਨ ਪੜਾਅ"],ur:["پیش رفت","رفتار","وقفہ","جاری رکھیں","دوبارہ چلائیں","اینیمیشن کے مراحل"],
 tl:["Progreso","Bilis","I-pause","Ituloy","Ulitin","Mga yugto ng animasyon"],"zh-CN":["进度","速度","暂停","继续","重播","动画阶段"],"zh-TW":["進度","速度","暫停","繼續","重播","動畫階段"]
 };
 const techniqueCopy={
 en:["How to bend","Pipe profile","Foot on pedal","Hook","Foot pedal","Guide handle","Foot pressure","Free end rises","Floor","Illustrated local floor-bend technique, not a scale template. Match the bender to the conduit and follow its instructions.","Hook direction is unspecified; verify the correct orientation for your tool.","Place one foot on the pedal, keep the other on the floor, and hold the handle.","Seat the conduit in the shoe and align the specified tool mark with the conduit mark.","Apply steady foot pressure to the pedal and guide the handle. Stop at the target angle.","Release pressure and check the actual angle and plane after springback.","Disengage the tool; rotate the conduit about its axis before aligning again.","Side view · local bend","This angle is beyond the illustrated floor technique. Use the pipe profile and the tool instructions."],
 ru:["Как гнуть","Форма трубы","Нога на педали","Крюк","Педаль","Направляй ручку","Дави ногой","Подъём конца","Пол","Учебная схема гибки на полу, не шаблон в масштабе. Подбери трубогиб (bender) по размеру трубы и следуй его инструкции.","Направление крюка не задано: проверь ориентацию по инструкции трубогиба.","Поставь одну ногу на педаль (foot pedal), вторую оставь на полу. Держи рукоятку.","Уложи трубу в паз и совмести указанную отметку трубогиба с меткой на трубе.","Плавно дави ногой на педаль и направляй рукоятку. Остановись на нужном угле.","Сними нагрузку. Проверь фактический угол и плоскость после пружинения (springback).","Освободи трубу от трубогиба, поверни её вокруг оси и снова совмести метку.","Вид сбоку · место гибки","Для этого угла схема техники не предусмотрена. Используй форму трубы и инструкцию трубогиба."],
 uk:["Як гнути","Форма труби","Нога на педалі","Гак","Педаль","Спрямовуй ручку","Тисни ногою","Підйом кінця","Підлога","Навчальна схема згинання на підлозі, не масштабний шаблон. Обери трубогиб за розміром та дотримуйся його інструкції.","Напрям гака не задано: перевір орієнтацію за інструкцією.","Постав одну ногу на педаль (foot pedal), другу залиш на підлозі. Тримай ручку.","Уклади трубу в паз і сумісти зазначену позначку трубогиба з міткою на трубі.","Плавно тисни ногою на педаль і спрямовуй ручку. Зупинись на потрібному куті.","Зніми навантаження. Перевір фактичний кут і площину після пружнення (springback).","Звільни трубу, поверни її навколо осі та знову сумісти мітку.","Вид збоку · місце згину","Цей кут виходить за межі схеми. Використовуй форму труби й інструкції."],
 fr:["Technique","Profil du tube","Pied sur pédale","Crochet","Pédale","Guider le manche","Pression du pied","Le bout monte","Sol","Schéma local de cintrage au sol, pas un gabarit à l’échelle. Choisir la cintreuse adaptée et suivre sa notice.","Orientation du crochet non précisée : vérifier la notice.","Poser un pied sur la pédale, garder l’autre au sol et tenir le manche.","Placer le tube dans le sabot et aligner le repère indiqué avec la marque.","Appuyer régulièrement sur la pédale et guider le manche jusqu’à l’angle voulu.","Relâcher la pression et vérifier l’angle réel et le plan après retour élastique.","Dégager l’outil, tourner le tube sur son axe puis réaligner.","Vue latérale · pli local","Angle hors du schéma illustré : consulter le profil et la notice."],
 es:["Cómo doblar","Perfil del tubo","Pie en pedal","Gancho","Pedal","Guía el mango","Presión del pie","Sube el extremo","Suelo","Esquema local de doblado en suelo, no plantilla a escala. Usa la dobladora del tamaño correcto y sigue su manual.","Orientación del gancho no indicada: consulta el manual.","Pon un pie en el pedal y deja el otro en el suelo; sujeta el mango.","Asienta el tubo en la zapata y alinea la referencia indicada con la marca.","Presiona el pedal de forma constante y guía el mango hasta el ángulo objetivo.","Suelta la presión y comprueba el ángulo real y el plano después de la recuperación elástica.","Retira la herramienta, gira el tubo sobre su eje y vuelve a alinear.","Vista lateral · curva local","Ángulo fuera del esquema: usa el perfil y el manual."],
 ar:["طريقة الثني","شكل الأنبوب","القدم على الدواسة","الخطاف","الدواسة","وجّه المقبض","ضغط القدم","ارتفاع الطرف","الأرض","رسم تعليمي للثني على الأرض وليس قالبًا بمقياس. استخدم أداة تناسب قطر الأنبوب واتبع تعليماتها.","اتجاه الخطاف غير محدد؛ راجع تعليمات الأداة.","ضع قدمًا على الدواسة والأخرى على الأرض وأمسك المقبض.","ضع الأنبوب في مجرى الأداة وحاذِ المؤشر المحدد مع العلامة.","اضغط بثبات على الدواسة ووجّه المقبض حتى الزاوية المطلوبة.","حرّر الضغط وتحقق من الزاوية والمستوى الفعليين بعد الارتداد المرن.","حرّر الأنبوب من الأداة ودوّره حول محوره ثم حاذِ العلامة.","منظر جانبي · ثنية محلية","هذه الزاوية خارج نطاق الرسم؛ استخدم شكل الأنبوب وتعليمات الأداة."],
 hi:["मोड़ने की विधि","पाइप का आकार","पैर पैडल पर","हुक","पैडल","हैंडल साधें","पैर का दबाव","सिरा उठता है","फर्श","फर्श पर स्थानीय मोड़ का चित्र है, स्केल वाला टेम्पलेट नहीं। सही आकार का बेंडर चुनें और निर्देश मानें।","हुक की दिशा निर्दिष्ट नहीं है; टूल के निर्देश देखें।","एक पैर पैडल पर, दूसरा फर्श पर रखें और हैंडल पकड़ें।","पाइप को शू में बैठाएँ और बताए गए निशान को पाइप के निशान से मिलाएँ।","पैडल पर लगातार पैर का दबाव दें और हैंडल साधें। लक्ष्य कोण पर रुकें।","दबाव हटाएँ और स्प्रिंगबैक के बाद वास्तविक कोण और तल जाँचें।","टूल हटाएँ, पाइप को उसकी धुरी पर घुमाएँ और फिर निशान मिलाएँ।","साइड व्यू · स्थानीय मोड़","यह कोण चित्र की सीमा से बाहर है; पाइप का आकार और निर्देश देखें।"],
 pa:["ਮੋੜਨ ਦਾ ਤਰੀਕਾ","ਪਾਈਪ ਦਾ ਆਕਾਰ","ਪੈਰ ਪੈਡਲ ਤੇ","ਹੁੱਕ","ਪੈਡਲ","ਹੈਂਡਲ ਸੰਭਾਲੋ","ਪੈਰ ਦਾ ਦਬਾਅ","ਸਿਰਾ ਉੱਠਦਾ","ਫਰਸ਼","ਫਰਸ਼ ਉੱਤੇ ਸਥਾਨਕ ਮੋੜ ਦਾ ਚਿੱਤਰ, ਮਾਪ ਦਾ ਨਮੂਨਾ ਨਹੀਂ। ਸਹੀ ਆਕਾਰ ਦਾ ਬੈਂਡਰ ਵਰਤੋ ਅਤੇ ਹਦਾਇਤਾਂ ਮੰਨੋ।","ਹੁੱਕ ਦੀ ਦਿਸ਼ਾ ਨਹੀਂ ਦਿੱਤੀ ਗਈ; ਔਜ਼ਾਰ ਦੀ ਹਦਾਇਤ ਵੇਖੋ।","ਇੱਕ ਪੈਰ ਪੈਡਲ ਉੱਤੇ ਤੇ ਦੂਜਾ ਫਰਸ਼ ਉੱਤੇ ਰੱਖੋ, ਹੈਂਡਲ ਫੜੋ।","ਪਾਈਪ ਨੂੰ ਸ਼ੂ ਵਿੱਚ ਬਿਠਾਓ ਅਤੇ ਦੱਸਿਆ ਨਿਸ਼ਾਨ ਪਾਈਪ ਦੇ ਨਿਸ਼ਾਨ ਨਾਲ ਮਿਲਾਓ।","ਪੈਡਲ ਉੱਤੇ ਪੈਰ ਨਾਲ ਇਕਸਾਰ ਦਬਾਅ ਪਾਓ ਅਤੇ ਹੈਂਡਲ ਸੰਭਾਲੋ। ਲੋੜੀਂਦੇ ਕੋਣ ਤੇ ਰੁਕੋ।","ਦਬਾਅ ਹਟਾਓ ਅਤੇ ਸਪ੍ਰਿੰਗਬੈਕ ਤੋਂ ਬਾਅਦ ਅਸਲ ਕੋਣ ਤੇ ਤਲ ਜਾਂਚੋ।","ਔਜ਼ਾਰ ਹਟਾਓ, ਪਾਈਪ ਨੂੰ ਧੁਰੇ ਉੱਤੇ ਘੁਮਾਓ ਅਤੇ ਨਿਸ਼ਾਨ ਦੁਬਾਰਾ ਮਿਲਾਓ।","ਪਾਸੇ ਤੋਂ · ਸਥਾਨਕ ਮੋੜ","ਇਹ ਕੋਣ ਚਿੱਤਰ ਦੀ ਸੀਮਾ ਤੋਂ ਬਾਹਰ ਹੈ; ਆਕਾਰ ਤੇ ਹਦਾਇਤ ਵੇਖੋ।"],
 ur:["موڑنے کا طریقہ","نالی کی شکل","پاؤں پیڈل پر","ہک","پیڈل","ہینڈل کو سنبھالیں","پاؤں کا دباؤ","سرا اٹھتا ہے","فرش","فرش پر مقامی موڑ کی تعلیمی شکل ہے، پیمانے کا سانچہ نہیں۔ درست سائز کا بینڈر اور اس کی ہدایات استعمال کریں۔","ہک کی سمت متعین نہیں؛ آلے کی ہدایات دیکھیں۔","ایک پاؤں پیڈل پر، دوسرا فرش پر رکھیں اور ہینڈل پکڑیں۔","نالی کو شو میں بٹھائیں اور مقررہ نشان نالی کے نشان سے ملائیں۔","پیڈل پر پاؤں سے مسلسل دباؤ دیں اور ہینڈل سنبھالیں۔ مطلوبہ زاویے پر رکیں۔","دباؤ ہٹائیں، اسپرنگ بیک کے بعد اصل زاویہ اور سطح جانچیں۔","آلہ الگ کریں، نالی کو محور پر گھمائیں، پھر نشان ملائیں۔","پہلو سے · مقامی موڑ","یہ زاویہ خاکے کی حد سے باہر ہے؛ نالی کی شکل اور ہدایات دیکھیں۔"],
 tl:["Paraan ng pagbaluktot","Hugis ng tubo","Paa sa pedal","Hook","Pedal","Gabayan ang hawakan","Diin ng paa","Umaangat ang dulo","Sahig","Gabay sa lokal na pagbaluktot sa sahig, hindi eksaktong template. Itugma ang bender sa tubo at sundin ang manual.","Hindi tinukoy ang direksiyon ng hook; tingnan ang manual.","Ilagay ang isang paa sa pedal, ang isa sa sahig, at hawakan ang handle.","Iupo ang tubo sa shoe at itapat ang tinukoy na index sa marka.","Diinan nang pantay ang pedal at gabayan ang handle. Huminto sa target na anggulo.","Bitawan ang pressure at suriin ang aktuwal na anggulo at plane matapos ang springback.","Alisin ang bender, ikutin ang tubo sa sariling axis, at ihanay muli.","Side view · lokal na liko","Lampas sa saklaw ang anggulo; tingnan ang hugis at manual."],
 "zh-CN":["弯管方法","导管形状","脚踩踏板","钩部","踏板","引导手柄","脚部压力","末端抬升","地面","地面局部弯管教学示意，并非等比例模板。选择尺寸匹配的弯管器并遵循其说明。","未指定钩部方向，请核对工具说明。","一只脚踩踏板，另一只脚留在地面，握住手柄。","将导管放入弯管槽，使指定工具标记与导管标记对齐。","平稳踩压踏板并引导手柄，到达目标角度后停止。","释放压力，回弹后检查实际角度和平面。","脱开工具，将导管绕自身轴线旋转，再次对齐。","侧视图 · 局部弯曲","此角度超出示意范围，请查看管形及工具说明。"],
 "zh-TW":["彎管方法","導管形狀","腳踩踏板","鉤部","踏板","引導手柄","腳部壓力","末端抬升","地面","地面局部彎管教學示意，並非等比例模板。選擇尺寸匹配的彎管器並遵循其說明。","未指定鉤部方向，請核對工具說明。","一隻腳踩踏板，另一隻腳留在地面，握住手柄。","將導管放入彎管槽，使指定工具標記與導管標記對齊。","平穩踩壓踏板並引導手柄，到達目標角度後停止。","釋放壓力，回彈後檢查實際角度和平面。","脫開工具，將導管繞自身軸線旋轉，再次對齊。","側視圖 · 局部彎曲","此角度超出示意範圍，請查看管形及工具說明。"]
 };
 // Local side view of a floor bend. The curved shoe rolls along a fixed leg; the free leg
 // follows it. Dimensions are normalized for teaching, never a manufacturer's scale template.
 const emtTechnique=(()=>{
  const PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function pose(angle,progress,alignment,stance,hookDirection){
   const dir=hookDirection<0?-1:1,mirror=([x,y])=>[dir<0?360-x:x,y],r=38,theta=clamp(angle,0,90)*PI/180*clamp(progress,0,1),c=[205-r*theta,294],pipeY=c[1]+r,ground=pipeY+6;
   const rot=([x,y])=>[x*Math.cos(theta)+y*Math.sin(theta),-x*Math.sin(theta)+y*Math.cos(theta)];
   const world=v=>{const q=rot(v);return [c[0]+q[0],c[1]+q[1]]};
   const shift=[-22*(1-alignment),-42*(1-alignment)];
   const tool=v=>{const q=world(v);return mirror([q[0]+shift[0],q[1]+shift[1]])};
   const tangent=[c[0],pipeY],mark=world([0,r]),end=world([125,r]),points=[[24,pipeY],tangent];
   for(let i=1;i<=Math.max(1,Math.ceil(theta*24));i++){const a=theta*i/Math.max(1,Math.ceil(theta*24));points.push([c[0]+r*Math.sin(a),c[1]+r*Math.cos(a)])}
   points.push(end);
   const pedal=tool([-29,-1]),contact=tool([-29,-2]),footStart=mirror([100,ground-2]),step=clamp(stance,0,1);
   // Lift the pressure boot from the floor, then lower its sole onto the pedal.
   const foot=[footStart[0]+(contact[0]-footStart[0])*step,footStart[1]+(contact[1]-footStart[1])*step-30*Math.sin(PI*step)];
   return {dir,theta,r,ground,points:points.map(mirror),mark:mirror(mark),end:mirror(end),tangent:mirror(tangent),index:tool([0,r]),pedal,contact,footStart,foot,grip:tool([0,-106]),handleBase:tool([0,-13]),tool,mirror};
  }
  // Magnified, schematic seat/index view uses the exact same displacement as the
  // main model. It does not imply a specific manufacturer shoe or physical scale.
  function alignmentDetail(g){
   const x=g.dir>0?12:200,y=119,w=148,h=96,mx=x+w/2,my=y+67;
   return {x,y,w,h,mark:[mx,my],index:[mx+(g.index[0]-g.mark[0])*1.2,my-8+(g.index[1]-g.mark[1])*.72]};
  }
  // Exact end-on rotation projected from the calculated roll. The indicated
  // side is schematic: the physical bend plane still has to be checked.
  function rollDetail(roll,progress,dir){
   const target=clamp(Math.abs(roll),0,360)*PI/180,rad=24,center=[dir>0?300:60,164];
   const point=(v,r=rad)=>[center[0]+dir*r*Math.sin(v),center[1]-r*Math.cos(v)];
   const path=Array.from({length:25},(_,i)=>point(target*i/24,rad+8));
   return {center,rad,path,start:point(0),tip:point(target*clamp(progress,0,1)),goal:point(target)};
  }
  function render(ctx,a,p,rp,alignment,stance,phase,colors,L,release=0,alignLabel="Align mark",checkLabel="Check"){
   const g=pose(a.angle,p,alignment,stance,a.hook),{ink,bg,line,accent}=colors,orange=/^#[0-9a-f]{6}$/i.test(bg)&&parseInt(bg.slice(1,3),16)<110?'#f4bc63':'#93590c',dark='#243843',gold='#e8b14e',steel='#8a9ca4';
   const {tool,mirror,dir,theta,r}=g;
   ctx.save();ctx.beginPath();ctx.rect(6,94,348,272);ctx.clip();ctx.lineCap='round';ctx.lineJoin='round';
   const stroke=(pts,color,w=1.5,dash=[])=>{ctx.beginPath();ctx.setLineDash(dash);pts.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();ctx.setLineDash([])};
   const fill=(pts,color,edge=null,w=1)=>{ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fillStyle=color;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke()}};
   const arrow=(from,to,color,w=2.2)=>{stroke([from,to],color,w);const v=Math.atan2(to[1]-from[1],to[0]-from[0]),n=7;fill([to,[to[0]-n*Math.cos(v-.52),to[1]-n*Math.sin(v-.52)],[to[0]-n*Math.cos(v+.52),to[1]-n*Math.sin(v+.52)]],color)};
   const text=(str,x,y,color=ink,max=110,size=12)=>{
    x=clamp(x,7+max/2,353-max/2);
    ctx.font='700 '+size+'px system-ui,sans-serif';const m=ctx.measureText(str).width;if(m>max)ctx.font='700 '+Math.max(8,size*max/m)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle=bg;ctx.strokeText(str,x,y);ctx.fillStyle=color;ctx.fillText(str,x,y);
   };
   const callout=(str,at,x,y,color=accent,max=98)=>{x=clamp(x,7+max/2,353-max/2);stroke([at,[x,y+4]],color,1.4);text(str,x,y,color,max,11)};
   const grad=(from,to,stops)=>{const v=ctx.createLinearGradient(...from,...to);stops.forEach(([p,c])=>v.addColorStop(p,c));return v};
   const releasing=phase==='release',working=phase==='stance'||phase==='bend',finished=phase==='complete',toolAlpha=releasing?1-clamp((release-.44)/.56,0,1):1;
   // Three contact cues use the same geometry: the physical pedal, the aligned sole and the guide arrow.
   const planted=working&&stance>=.97;
   // Floor and stable reference, not a 3D perspective grid.
   ctx.fillStyle=line;ctx.globalAlpha=.18;ctx.fillRect(10,g.ground,340,21);ctx.globalAlpha=1;
   stroke([[10,g.ground],[350,g.ground]],line,1.8);for(let x=14;x<350;x+=16)stroke([[x,g.ground+8],[x+6,g.ground+2]],line,.7);
   text(L[8],180,356,ink,100,11);
   // The fixed leg remains horizontal. Offset highlights by the local normal, not vertically,
   // so the galvanized conduit still looks cylindrical when the free leg reaches 90 degrees.
   const edge=(d)=>g.points.map((v,i)=>{const a=g.points[Math.max(0,i-1)],b=g.points[Math.min(g.points.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],n=Math.hypot(x,y)||1;return [v[0]+dir*y/n*d,v[1]-dir*x/n*d]});
   // Stable support boot in the background; never obscure the working contact.
   if(working||releasing)boot(mirror([34,g.ground-2]),0,releasing?.66*(1-release):.66,true);
   stroke(g.points.map(([x,y])=>[x,y+2]),'#26374745',13);
   stroke(g.points,dark,12.5);stroke(g.points,'#6c808c',10.3);stroke(edge(-1.8),'#8da2ae',5.2);stroke(edge(1.4),'#c9d5da',4);stroke(edge(2.5),'#eef4f6',1.25);
   // General cast-metal teaching tool, intentionally not an exact manufacturer replica.
   if(!finished&&toolAlpha>0){
   ctx.save();ctx.globalAlpha=toolAlpha;
   const arc=[];for(let i=0;i<=40;i++){const v=PI/2+i*PI/80;arc.push(tool([(r-8)*Math.cos(v),(r-8)*Math.sin(v)]))}
   stroke(arc,dark,20);stroke(arc,'#566e7b',16);stroke(arc,'#354e5b',11);stroke(arc.map(([x,y])=>[x,y-1.4]),'#9ab2bd',1.8);
   const cast=grad(tool([-37,-15]),tool([6,28]),[[0,'#8fa8b3'],[.48,'#506875'],[1,'#263f4b']]);
   fill([[-29,5],[-24,-13],[-7,-22],[10,-15],[14,-4],[5,22],[-12,25],[-26,16]].map(tool),cast,dark,1.5);
   stroke([tool([-24,8]),tool([-14,-11]),tool([2,-14]),tool([7,-7]),tool([0,14])],'#adc1c9',1.5);
   fill([[-18,2],[-10,-9],[3,-8],[0,3],[-6,13]].map(tool),'#2b434f','#78929e',1);
   const pad=[[-44,8],[-15,8],[-12,0],[-45,0]].map(tool);
   fill(pad,grad(tool([-42,0]),tool([-40,8]),[[0,'#b0c1c7'],[.38,'#637d88'],[1,'#334b57']]),dark,1.5);
   if(working){ctx.save();ctx.globalAlpha=planted?.58:.25;fill(pad,accent,gold,2.5);ctx.restore();}
   for(let i=0;i<6;i++){stroke([tool([-42+i*5,1]),tool([-39+i*5,1])],'#203b49',2.6);stroke([tool([-42+i*5,-.5]),tool([-39+i*5,-.5])],'#ecf2f3',1.1)}
   // Shoe angle ticks are indicative only; source/manufacturer markings govern real work.
   for(const deg of [10,22.5,30,45,60,90]){const v=PI/2+deg*PI/180;stroke([tool([(r-15)*Math.cos(v),(r-15)*Math.sin(v)]),tool([(r-10)*Math.cos(v),(r-10)*Math.sin(v)])],deg===a.angle?gold:'#c4d4d8',deg===a.angle?2:1)}
   stroke([g.handleBase,tool([0,-123])],dark,12);stroke([g.handleBase,tool([0,-123])],'#738b98',9);stroke([tool([-2,-14]),tool([-2,-123])],'#d2e0e4',2.2);
   stroke([tool([0,-85]),tool([0,-124])],dark,15);stroke([tool([0,-88]),tool([0,-122])],grad(tool([-6,-105]),tool([6,-105]),[[0,'#b47724'],[.45,'#ecc16c'],[1,'#945e19']]),11);
   for(let i=0;i<6;i++)stroke([tool([-4,-91-i*5]),tool([4,-91-i*5])],'#805827',1);
   // Hook embraces the free leg; the index sits at the selected pencil mark.
   stroke([tool([-3,r-8]),tool([10,r-8]),tool([16,r-4]),tool([16,r+3]),tool([11,r+5])],dark,8);
   stroke([tool([-3,r-8]),tool([10,r-8]),tool([16,r-4])],'#a7bac3',4);
   if(a.symbol==='↑')stroke([tool([-4,r-13]),tool([0,r-4]),tool([4,r-13])],gold,2.7);else{const q=tool([0,r-9]);text(a.symbol,q[0],q[1]+3,gold,15,12)}
   ctx.restore();
   }
   const m=g.mark;
   // A real pencil stripe follows the moving pipe cross-section instead of a
   // floating dot. Keep the high-contrast ends visible above the shoe.
   const normal=[dir*Math.sin(theta),Math.cos(theta)];
   stroke([[m[0]-normal[0]*6.5,m[1]-normal[1]*6.5],[m[0]+normal[0]*6.5,m[1]+normal[1]*6.5]],dark,5);
   stroke([[m[0]-normal[0]*6.5,m[1]-normal[1]*6.5],[m[0]+normal[0]*6.5,m[1]+normal[1]*6.5]],gold,3);
   if(phase==='bend'||phase==='stance')text('M'+a.mark,clamp(m[0]+dir*25,36,324),m[1]+17,orange,38,12);
   if(phase==='align'){
    if(Math.hypot(g.index[0]-m[0],g.index[1]-m[1])>3)arrow(g.index,m,accent,1.5);
    const spot=tool([15,r-4]),cx=clamp(spot[0]+dir*40,48,312);
    callout(L[3],spot,cx,clamp(spot[1]-33,112,305),accent,92);
    text('M'+a.mark+' · '+a.symbol,clamp(m[0]+dir*22,57,303),m[1]-14,accent,100,12);
    // A local detail at the empty side of the floor view: the moving tool index
    // approaches the pencil stripe; neither the mark nor the pipe slides.
    const d=alignmentDetail(g),[mx,my]=d.mark,[ix,iy]=d.index;
    ctx.save();
    ctx.fillStyle=bg;ctx.strokeStyle=line;ctx.lineWidth=1.3;ctx.beginPath();
    if(typeof ctx.roundRect==="function")ctx.roundRect(d.x,d.y,d.w,d.h,9);else ctx.rect(d.x,d.y,d.w,d.h);
    ctx.fill();ctx.stroke();
    text(alignLabel+" · "+a.symbol,d.x+d.w/2,d.y+14,ink,d.w-14,11);
    stroke([[d.x+12,my],[d.x+d.w-12,my]],dark,16);
    stroke([[d.x+12,my],[d.x+d.w-12,my]],steel,12);
    stroke([[d.x+12,my-3],[d.x+d.w-12,my-3]],'#dce6eb',3);
    stroke([[mx,my-7],[mx,my+7]],gold,3.5);
    // The pointer is an illustrative index location, not a branded shoe engraving.
    fill([[ix-10,iy-9],[ix+10,iy-9],[ix,iy]],accent,ink,.7);
    if(alignment<.995){
     stroke([[ix,iy],[mx,my-8]],accent,1.5,[3,3]);
    }else{
     ctx.beginPath();ctx.arc(mx,my-8,9,0,2*PI);ctx.strokeStyle=accent;ctx.lineWidth=1.7;ctx.stroke();
    }
    text('M'+a.mark,mx,my+22,orange,60,12);
    ctx.restore();
   }
   // Workwear illustrations are schematic lower limbs; keep the pressure sole centered on the tread.
   function boot(at,tilt,alpha=1,muted=false){
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(...at);ctx.scale(dir,1);ctx.rotate(tilt);
    fill([[-12,-17],[-13,-48],[3,-48],[6,-22],[10,-17]],grad([-13,-38],[8,-38],[[0,muted?'#687783':'#243b4d'],[.64,muted?'#91a0a9':'#476477'],[1,'#2d4453']]),dark,1);
    stroke([[-7,-46],[-5,-22]],muted?'#aab5bd':'#6c8798',1.2);
    ctx.beginPath();ctx.moveTo(-13,-19);ctx.lineTo(3,-19);ctx.lineTo(8,-11);ctx.quadraticCurveTo(20,-11,22,-5);ctx.lineTo(23,-1);ctx.lineTo(-15,-1);ctx.lineTo(-15,-9);ctx.quadraticCurveTo(-16,-16,-13,-19);ctx.closePath();
    ctx.fillStyle=grad([-13,-15],[20,-1],[[0,muted?'#697782':'#795130'],[.46,muted?'#a4afb6':'#ba9159'],[1,muted?'#85929a':'#8b6238']]);ctx.fill();ctx.strokeStyle=dark;ctx.lineWidth=1.4;ctx.stroke();
    stroke([[-15,-1],[23,-1]],dark,4);
    for(let x=-12;x<23;x+=5)stroke([[x,0],[x+2,1]],'#536673',1.2);
    stroke([[3,-12],[12,-12]],'#e5d7bf',1.7);stroke([[1,-16],[9,-16]],'#e5d7bf',1.7);stroke([[15,-8],[20,-6]],'#d5b98a',1.2);ctx.restore();
   }
   if(working||releasing){
    const withdraw=releasing?clamp(release/.55,0,1):0;
    const foot=releasing?[g.foot[0]+(g.footStart[0]-g.foot[0])*withdraw,g.foot[1]+(g.footStart[1]-g.foot[1])*withdraw-24*Math.sin(PI*withdraw)]:g.foot;
    if(phase==='stance'&&!planted)stroke([foot,g.contact],accent,2,[4,4]);
    if(working){ctx.save();ctx.globalAlpha=.78;ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.arc(...g.pedal,15,0,2*PI);ctx.stroke();ctx.restore();}
    boot(foot,-theta*(1-withdraw),releasing?1-withdraw:1);
    if(working){
     const q=[g.pedal[0],g.pedal[1]-30],px=clamp(q[0]-dir*56,60,300),py=clamp(q[1]-42,phase==="stance"?235:116,290);
     if(planted){arrow([q[0],q[1]-31],[g.pedal[0],g.pedal[1]-7],accent,2.7);text(L[6],px,py,accent,106,11);}
     else callout(L[4],g.pedal,px,py,accent,100);
     // Gloved hand wraps the handle; the cuff shows the direction of the guiding arm.
     ctx.save();ctx.translate(...g.grip);ctx.scale(dir,1);ctx.rotate(-theta);
     fill([[-22,-9],[-11,-12],[-10,10],[-22,12]],'#435e70',dark,1.4);
     fill([[-14,-12],[-6,-12],[-6,-7],[5,-8],[9,-4],[8,9],[-5,12],[-12,4]],grad([-14,-12],[8,9],[[0,'#f1ce8e'],[.55,'#c59651'],[1,'#97672e']]),dark,1.6);
     stroke([[-4,-3],[6,-3]],dark,1);stroke([[-4,2],[6,2]],dark,1);stroke([[-4,7],[6,7]],dark,1);ctx.restore();
     const steep=theta>PI/4,hx=clamp(g.grip[0]+dir*(steep?-18:48),59,301),hy=clamp(g.grip[1]-(steep?54:19),115,306);
     callout(L[5],g.grip,hx,hy,accent,102);
    }
   }
   if(phase==='stance'){
    // Clear close-up on the open side of the upright handle. The boot follows
    // the very same stance fraction as the main scene; no second simulation.
    const x=dir>0?10:208,y=113,w=142,h=106,cx=x+w/2,py=y+82,step=clamp(stance,0,1);
    ctx.save();ctx.fillStyle=bg;ctx.strokeStyle=line;ctx.lineWidth=1.3;ctx.beginPath();
    if(typeof ctx.roundRect==='function')ctx.roundRect(x,y,w,h,9);else ctx.rect(x,y,w,h);
    ctx.fill();ctx.stroke();
    text(L[2],cx,y+14,ink,w-12,11);
    const left=cx-37,right=cx+37;
    fill([[left,py],[right,py],[right-5,py+9],[left+5,py+9]],grad([left,py],[left,py+9],[[0,'#a5b6be'],[1,'#405b69']]),dark,1.4);
    for(let i=left+5;i<right-4;i+=7)stroke([[i,py+2],[i+3,py+2]],dark,1.7);
    if(planted){stroke([[cx-24,py-2],[cx+24,py-2]],accent,3);ctx.beginPath();ctx.arc(cx+37,py-15,9,0,2*PI);ctx.fillStyle=accent;ctx.fill();stroke([[cx+32,py-15],[cx+36,py-11],[cx+42,py-19]],bg,2)}
    const sole=[cx-dir*(1-step)*19,py-2-(1-step)*13-10*Math.sin(PI*step)];
    boot(sole,0,1);if(!planted)arrow([cx+dir*35,py-42],[cx+dir*35,py-5],accent,2);
    ctx.restore();
   }
   if(phase==='bend'&&p<.98){
    const next=pose(a.angle,Math.min(1,p+.18),1,1,a.hook);
    arrow(g.end,next.end,orange,2.5);text(L[7],clamp(g.end[0]-dir*18,52,308),clamp(g.end[1]-24,115,310),orange,94,11);
   }
   // Clear end-on view for axial rotation; no attempt to turn the side view into 3D.
   if(phase==='roll'){
    const {center,rad,path,start,tip,goal}=rollDetail(a.roll,rp,dir);
    ctx.fillStyle=bg;ctx.strokeStyle=line;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(...center,rad+14,0,2*PI);ctx.fill();ctx.stroke();
    ctx.strokeStyle=steel;ctx.lineWidth=5;ctx.beginPath();ctx.arc(...center,rad,0,2*PI);ctx.stroke();
    stroke([center,start],line,1.7,[3,3]);stroke([center,goal],accent,1.8,[3,3]);
    stroke([center,tip],orange,3);ctx.beginPath();ctx.arc(...tip,4.5,0,2*PI);ctx.fillStyle=gold;ctx.fill();
    stroke(path,accent,1.5);arrow(path.at(-2),path.at(-1),accent,1.5);text(Math.round(a.roll*rp)+'° / '+a.roll+'°',center[0],center[1]+51,accent,110,12);
   }else if(phase==='bend'||releasing||finished){
    // Angle gauge is explicitly a model reading, not a measured or compensated field angle.
    const cx=dir>0?307:53,cy=121;ctx.fillStyle=bg;ctx.strokeStyle=line;ctx.lineWidth=1;ctx.beginPath();if(typeof ctx.roundRect==="function")ctx.roundRect(cx-41,cy-18,82,34,8);else ctx.rect(cx-41,cy-18,82,34);ctx.fill();ctx.stroke();
    text(Number((a.angle*p).toFixed(1))+'° / '+Number(a.angle.toFixed(2))+'°',cx,cy+3,accent,76,12);
    if(finished){
     const end=g.end,mark=g.mark,dx=end[0]-mark[0],dy=end[1]-mark[1],len=Math.hypot(dx,dy)||1;
     const guide=[];const rad=38;
     stroke([mark,[mark[0]+dir*(rad+8),mark[1]]],accent,1.3,[4,4]);
     for(let i=0;i<=24;i++){const v=theta*i/24;guide.push([mark[0]+dir*rad*Math.cos(v),mark[1]-rad*Math.sin(v)])}
     stroke(guide,accent,1.8);
     const mid=[mark[0]+dx*.55,mark[1]+dy*.55],base=[mid[0]+dy/len*11,mid[1]-dx/len*11];
     // The little instrument is a model-angle check, not a real bubble reading.
     // A plumb-vial illustration is shown only for a model 90-degree stub.
     ctx.save();ctx.translate(...base);ctx.rotate(Math.atan2(dy,dx));ctx.fillStyle=dark;ctx.fillRect(-23,-5,46,10);ctx.fillStyle=gold;ctx.fillRect(-21,-4,42,8);
     ctx.fillStyle='#1f333e';ctx.fillRect(-11,-3,22,6);
     if(Math.abs(a.angle-90)<1e-6){ctx.fillStyle='#d9edb0';ctx.fillRect(-9,-2,18,4);ctx.fillStyle='#f5ffe5';ctx.beginPath();ctx.ellipse(0,0,3.6,1.8,0,0,2*PI);ctx.fill();stroke([[-5,-2],[-5,2]],'#537245',.7);stroke([[5,-2],[5,2]],'#537245',.7);}
     else{ctx.fillStyle='#d5efea';ctx.fillRect(-8,-2,16,4);stroke([[-6,0],[6,0]],'#276b62',1);}
     ctx.restore();
     // The check instrument is attached to the final straight leg, with a
     // localized callout separate from the modeled angle readout.
     callout(checkLabel,base,base[0]-dir*65,clamp(base[1]-43,145,291),accent,98);
    }
   }
   ctx.restore();return g;
  }
  return {pose,alignmentDetail,rollDetail,render};
 })();
 // Timeline time is independent of rendering, playback speed and zoom.
 function emtTimeline(hasRoll,mode){
  const tech=mode==="technique",rotate=hasRoll?(tech?1000:mode==="3d"?700:0):0,align=tech?1200:mode==="3d"?800:0,stance=tech?1100:0,bend=tech?2200:1400,release=tech?1000:0,pre=rotate+align+stance,endBend=pre+bend,duration=endBend+release;
  const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
  const sample=t=>{t=Math.max(0,Math.min(duration,Number.isFinite(t)?t:0));return {t,p:ease((t-pre)/bend),rp:rotate?ease(t/rotate):1,alignment:align?ease((t-rotate)/(tech?align*.70:align)):1,stance:stance?ease((t-rotate-align)/stance):1,release:release?ease((t-endBend)/release):1,phase:t<rotate?"roll":t<rotate+align?"align":t<pre?"stance":t<endBend?"bend":t<duration?"release":"complete"}};
  const starts={roll:0,align:rotate,stance:rotate+align,bend:pre,complete:duration};
  // Completed/released bends stay complete on a view switch; setup phases restart.
  const from=(t,other)=>{const old=other.sample(t);return old.t===0||old.t<other.pre?0:old.p===1?duration:pre+Math.min(bend,(old.t-other.pre)/other.bend*bend)};
  // Pause one millisecond before leaving the completed visual stage: the
  // seated index, planted boot and target angle remain visible until Continue.
  const guideStops=tech?[...(rotate?[rotate]:[]),rotate+align,pre,endBend].map(v=>v-1).concat(duration):[duration];
  const nextStop=t=>guideStops.find(v=>v>t)??duration;
  return {rotate,align,stance,bend,release,pre,endBend,duration,starts,sample,from,guideStops,nextStop};
 }
 const E=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n};
 const guidedCopy={
 en:["Mode","Full bend","Stepwise","Next stage"],ru:["Режим","Весь изгиб","По этапам","След. этап"],uk:["Режим","Весь згин","По етапах","Наст. етап"],
 fr:["Mode","Continu","Par étapes","Étape suivante"],es:["Modo","Continuo","Por etapas","Siguiente etapa"],ar:["الوضع","ثني كامل","خطوة بخطوة","المرحلة التالية"],
 hi:["मोड","पूरा मोड़","चरणबद्ध","अगला चरण"],pa:["ਮੋਡ","ਪੂਰਾ ਮੋੜ","ਕਦਮਵਾਰ","ਅਗਲਾ ਪੜਾਅ"],ur:["موڈ","مکمل موڑ","مرحلہ وار","اگلا مرحلہ"],
 tl:["Mode","Buong liko","Bawat hakbang","Susunod na yugto"],"zh-CN":["模式","完整弯曲","分步","下一阶段"],"zh-TW":["模式","完整彎曲","分步","下一階段"]
 };
 const practiceCopy={
 en:["Practice","Choose the next bend using the current calculation. This is a model exercise, not a field qualification.","Choose…","Check","Correct","Expected","Next bend","Exercise complete","Incorrect checks","Start again"],
 ru:["Практика","Выбери следующий изгиб по текущему расчёту. Это учебная проверка, не подтверждение навыка на объекте.","Выбери…","Проверить","Верно","Нужно","Следующий изгиб","Упражнение пройдено","Проверок с ошибками","Начать заново"],
 uk:["Практика","Обери наступний згин за поточним розрахунком. Це навчальна перевірка, не підтвердження навички на об’єкті.","Обери…","Перевірити","Правильно","Потрібно","Наступний згин","Вправу пройдено","Перевірок з помилками","Почати знову"],
 fr:["Pratique","Choisis le prochain pli selon le calcul actuel. Exercice sur modèle, pas une qualification sur chantier.","Choisir…","Vérifier","Correct","Attendu","Pli suivant","Exercice terminé","Essais incorrects","Recommencer"],
 es:["Práctica","Elige la siguiente curva según el cálculo actual. Es un ejercicio del modelo, no una certificación de obra.","Elegir…","Comprobar","Correcto","Esperado","Siguiente curva","Ejercicio completado","Intentos incorrectos","Empezar de nuevo"],
 ar:["تدريب","اختر الثنية التالية باستخدام الحساب الحالي. هذا تدريب على نموذج وليس تأهيلًا للعمل الميداني.","اختر…","تحقق","صحيح","المطلوب","الثنية التالية","اكتمل التدريب","المحاولات الخاطئة","ابدأ من جديد"],
 hi:["अभ्यास","वर्तमान गणना के अनुसार अगला मोड़ चुनें। यह मॉडल अभ्यास है, कार्यस्थल की योग्यता नहीं।","चुनें…","जाँचें","सही","अपेक्षित","अगला मोड़","अभ्यास पूरा","गलत प्रयास","फिर शुरू करें"],
 pa:["ਅਭਿਆਸ","ਮੌਜੂਦਾ ਗਣਨਾ ਅਨੁਸਾਰ ਅਗਲਾ ਮੋੜ ਚੁਣੋ। ਇਹ ਮਾਡਲ ਅਭਿਆਸ ਹੈ, ਕੰਮ ਦੀ ਯੋਗਤਾ ਨਹੀਂ।","ਚੁਣੋ…","ਜਾਂਚੋ","ਸਹੀ","ਲੋੜੀਂਦਾ","ਅਗਲਾ ਮੋੜ","ਅਭਿਆਸ ਪੂਰਾ","ਗਲਤ ਕੋਸ਼ਿਸ਼ਾਂ","ਫਿਰ ਸ਼ੁਰੂ ਕਰੋ"],
 ur:["مشق","موجودہ حساب کے مطابق اگلا موڑ منتخب کریں۔ یہ ماڈل کی مشق ہے، عملی کام کی اہلیت نہیں۔","منتخب کریں…","جانچیں","درست","مطلوبہ","اگلا موڑ","مشق مکمل","غلط کوششیں","دوبارہ شروع کریں"],
 tl:["Pagsasanay","Piliin ang susunod na liko gamit ang kasalukuyang kalkulasyon. Modelong pagsasanay ito, hindi sertipikasyon sa trabaho.","Pumili…","Suriin","Tama","Inaasahan","Susunod na liko","Tapos ang pagsasanay","Maling pagsubok","Magsimula ulit"],
 "zh-CN":["练习","根据当前计算选择下一次弯曲。这是模型练习，并非现场操作资格认证。","请选择…","检查","正确","应选","下一次弯曲","练习完成","错误尝试","重新开始"],
 "zh-TW":["練習","根據目前計算選擇下一次彎曲。這是模型練習，並非現場操作資格認證。","請選擇…","檢查","正確","應選","下一次彎曲","練習完成","錯誤嘗試","重新開始"]
 };
 // The exercise uses the same ordered steps as the lesson; never infer
 // unspecified hook orientations or invent a manufacturer calibration.
 function practicePlan(steps,i){
  const a=steps[i];if(!a)return [];
  const angle=v=>String(Number(v.toFixed(2))),mark=String(a.mark),target=angle(a.angle);
  const marks=steps.filter(s=>s.si===a.si).sort((a,b)=>a.mark-b.mark).map(s=>({value:String(s.mark),distance:s.value}));
  const angles=[...new Set([target,"10","15","22.5","30","45","60","90","120","180"])].sort((x,y)=>Math.abs(Number(x)-Number(target))-Math.abs(Number(y)-Number(target))).slice(0,5).sort((x,y)=>Number(x)-Number(y));
  const options=(values)=>[...new Set(values.map(String))].map(value=>({value}));
  const fields=[{id:"mark",answer:mark,options:marks},{id:"index",answer:String(a.symbol),options:options(["↑","★","⌒",a.symbol])},{id:"angle",answer:target,options:options(angles)}];
  if(a.hook===1||a.hook===-1)fields.push({id:"hook",answer:String(a.hook),options:options([-1,1])});
  if(a.roll)fields.push({id:"roll",answer:String(a.roll),options:options([0,90,180,a.roll]).sort((x,y)=>Number(x.value)-Number(y.value))});
  return fields;
 }
 const presentationCopy={
 en:["Full screen","Close full screen"],ru:["На весь экран","Закрыть"],uk:["На весь екран","Закрити"],
 fr:["Plein écran","Fermer"],es:["Pantalla completa","Cerrar"],ar:["ملء الشاشة","إغلاق"],
 hi:["पूर्ण स्क्रीन","बंद करें"],pa:["ਪੂਰੀ ਸਕ੍ਰੀਨ","ਬੰਦ ਕਰੋ"],ur:["پوری اسکرین","بند کریں"],
 tl:["Buong screen","Isara"],"zh-CN":["全屏","关闭"],"zh-TW":["全螢幕","關閉"]
 };
 let panel=null,frame=0,key="",selected=0,queued=false,viewMode="technique",lastTool=-1,lastTime=0,playbackRate=1,guidedMode=false,activePresentation=null,activePractice=null;
 // Reparent the same trainer rather than cloning or reinitializing its timeline.
 // A native modal isolates the rest of the site and handles focus on mobile Safari.
 function closePractice(returnFocus=true){
  const current=activePractice;if(!current)return;activePractice=null;
  const {dialog,button,scroll}=current;
  if(dialog.open)dialog.close();dialog.remove();
  document.documentElement.classList.remove("mb-emt-practice-open");
  button.setAttribute("aria-expanded","false");
  if(returnFocus&&button.isConnected){if(!activePresentation)window.scrollTo({left:scroll.x,top:scroll.y,behavior:"auto"});button.focus({preventScroll:true})}
 }
 function closePresentation(restore=true,returnFocus=true){
  if(activePractice)closePractice(false);
  const current=activePresentation;if(!current)return;activePresentation=null;
  const {dialog,anchor,node,button,labels,scroll}=current;
  if(dialog.open)dialog.close();
  if(restore&&anchor.isConnected)anchor.replaceWith(node);
  else if(restore&&node===panel&&out.isConnected)out.prepend(node);
  else anchor.remove();
  node.removeAttribute("data-presentation");button.textContent=labels[0];button.setAttribute("aria-expanded","false");button.setAttribute("aria-haspopup","dialog");
  dialog.remove();document.documentElement.classList.remove("mb-emt-presentation-open");
  if(restore&&returnFocus){window.scrollTo({left:scroll.x,top:scroll.y,behavior:"auto"});button.focus({preventScroll:true})}
 }
 const defaultCamera=()=>({yaw:.32,pitch:.19,zoom:1,focus:false,manual:false});let camera=defaultCamera();
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
 function stepsFor(all){return all.flatMap((sheet,si)=>(sheet.order||sheet.a.map((_,i)=>i)).map(id=>({sheet,si,id,mark:(sheet.start||1)+id,value:sheet.a[id],angle:sheet.angle[id]??sheet.angle[0],symbol:sheet.sym[id]||sheet.sym[0],hook:sheet.hook?.[id],roll:sheet.roll?.[id]||0})))}
 function mount(){
  queued=false;const available=typeof c!=="undefined"&&c===0&&typeof valid!=="undefined"&&valid&&typeof homeActive!=="undefined"&&!homeActive&&Array.isArray(sheets)&&sheets.length;
  if(typeof c!=="undefined"&&c===0&&typeof j!=="undefined"){if(lastTool!==j){lastTool=j;viewMode="technique";camera=defaultCamera()}}else lastTool=-1;
  const steps=available?stepsFor(sheets):[];
  if(!steps.length||steps.some(x=>!Number.isFinite(x.value)||x.value<0||!Number.isFinite(x.angle)||x.angle<=0||x.angle>180)){stop();closePresentation(false,false);panel?.remove();panel=null;key="";return}
  const locale=document.documentElement.lang||"en",labels=copy[locale]||copy.en,profileLabels=profileCopy[locale]||profileCopy.en,spatialLabels=spatialCopy[locale]||spatialCopy.en,phaseLabels=phaseCopy[locale]||phaseCopy.en,playbackLabels=playbackCopy[locale]||playbackCopy.en,techniqueLabels=techniqueCopy[locale]||techniqueCopy.en,overviewLabels=overviewCopy[locale]||overviewCopy.en,terms=dimensionWords[locale]||dimensionWords.en;
  const fieldValue=name=>{const f=inputs.find(o=>o.l.startsWith(name));return f?parse(f.v,f.mode):0};
  const roll=j===6?Math.atan2(fieldValue("Side shift"),fieldValue("Offset height")):0;
  const sig=JSON.stringify([j,sheets,roll]),full=sig+locale;
  if(panel?.isConnected&&panel.dataset.signature===full)return;
  const resume=key===sig?lastTime:0,unchanged=key===sig,reopen=unchanged&&activePresentation?activePresentation.scroll:null;
  if(!unchanged&&!camera.manual){camera.focus=j===11&&steps.length>20;camera.zoom=1}
  stop();closePresentation(false,false);panel?.remove();if(key!==sig)selected=0;key=sig;selected=Math.min(selected,steps.length-1);
  panel=E("section","mb-emt-steps");panel.dataset.signature=full;panel.id="mb-emt-steps";
  const head=E("h3","",labels[0]),select=E("select",""),controls=E("div","mb-emt-step-controls"),facts=E("div","mb-emt-facts"),canvas=E("canvas","mb-emt-canvas"),status=E("output","mb-emt-angle"),warning=E("p","mb-emt-caption",profileLabels[2]+(j===8?" "+profileLabels[3]:"")),buttons=E("div","mb-emt-step-buttons");
  const markSummary=E("div","mb-emt-active-mark"),markDistance=E("strong","mb-emt-active-distance"),markIndex=E("span","mb-emt-active-index");
  markSummary.append(markDistance,markIndex);
  const heading=E("div","mb-emt-heading"),presentationLabels=presentationCopy[locale]||presentationCopy.en,guideLabels=guidedCopy[locale]||guidedCopy.en;
  head.id="mb-emt-lesson-heading";heading.append(head);
  const overviewCanvas=E("canvas","mb-emt-overview");overviewCanvas.width=720;overviewCanvas.height=248;overviewCanvas.hidden=true;overviewCanvas.setAttribute("role","img");
  const level=E("div","mb-emt-level"),levelLabel=E("span","",levelCopy[locale]||levelCopy.en),vial=E("span","mb-emt-vial"),bubble=E("span","mb-emt-bubble"),levelValue=E("span","mb-emt-level-value");
  vial.setAttribute("aria-hidden","true");vial.append(bubble);level.append(levelLabel,vial,levelValue);
  select.setAttribute("aria-label",labels[0]);canvas.width=720;canvas.height=684;canvas.setAttribute("role","img");canvas.tabIndex=0;
  const modes=E("div","mb-emt-modes"),cameraBar=E("div","mb-emt-camera"),modelHint=E("p","mb-emt-model-hint",spatialLabels[8]),phases=E("div","mb-emt-phases"),instruction=E("p","mb-emt-tech-instruction");
  phases.setAttribute("role","group");phases.setAttribute("aria-label",playbackLabels[5]);let phaseNodes=[];
  const transport=E("div","mb-emt-transport"),timelineRow=E("div","mb-emt-timeline"),timelineField=E("div","mb-emt-timeline-field"),timelineHead=E("div","mb-emt-timeline-head"),timelineText=E("span","",playbackLabels[0]),timeText=E("span","mb-emt-time","0%"),scrub=E("input","mb-emt-scrub");
  scrub.type="range";scrub.min="0";scrub.max="1000";scrub.step="10";scrub.value="0";scrub.setAttribute("aria-label",playbackLabels[0]);scrub.dataset.emtScrub="";
  timelineHead.append(timelineText,timeText);timelineField.append(timelineHead,scrub);timelineRow.append(timelineField);
  transport.append(timelineRow);
  const btn=(t,fn)=>{const b=E("button","",t);b.type="button";b.onclick=fn;return b};
  const presentationButton=btn(presentationLabels[0],()=>activePresentation?closePresentation():openPresentation());
  presentationButton.className="mb-emt-presentation-toggle";presentationButton.dataset.emtPresentation="";
  presentationButton.setAttribute("aria-haspopup","dialog");presentationButton.setAttribute("aria-expanded","false");
  const presentationSupported=typeof HTMLDialogElement!=="undefined"&&typeof HTMLDialogElement.prototype.showModal==="function";
  presentationButton.hidden=!presentationSupported;
  const practiceLabels=practiceCopy[locale]||practiceCopy.en,practiceButton=btn(practiceLabels[0],openPractice),headingActions=E("div","mb-emt-heading-actions");
  practiceButton.className="mb-emt-practice-toggle";practiceButton.dataset.emtPractice="";
  practiceButton.setAttribute("aria-haspopup","dialog");practiceButton.setAttribute("aria-expanded","false");practiceButton.hidden=!presentationSupported;
  headingActions.append(practiceButton,presentationButton);heading.append(headingActions);
  function openPractice(){
   if(!presentationSupported||activePractice||!panel?.isConnected)return;
   stop();syncTransport();
   const dialog=E("dialog","mb-emt-practice"),card=E("div","mb-emt-practice-card"),top=E("div","mb-emt-practice-head"),title=E("h2","",practiceLabels[0]),close=btn(presentationLabels[1],()=>closePractice());
   dialog.id="mb-emt-practice";title.id="mb-emt-practice-title";dialog.setAttribute("aria-labelledby",title.id);close.dataset.practiceClose="";
   top.append(title,close);const intro=E("p","mb-emt-practice-intro",practiceLabels[1]),progress=E("div","mb-emt-practice-progress"),count=E("strong",""),mistakes=E("span",""),bar=E("progress","");
   bar.max=steps.length;bar.setAttribute("aria-label",profileLabels[1]);progress.append(count,mistakes,bar);
   const figure=E("div","mb-emt-practice-figure"),art=E("canvas","mb-emt-practice-art");art.width=720;art.height=252;art.setAttribute("role","img");
   const legend=E("div","mb-emt-practice-legend"),nowLabel=E("span","",overviewLabels[0]),targetLabel=E("span","",overviewLabels[1]),datum=E("span","mb-emt-practice-datum");legend.append(nowLabel,targetLabel,datum);figure.append(art,legend);
   const fields=E("div","mb-emt-practice-fields"),feedback=E("p","mb-emt-practice-feedback"),actions=E("div","mb-emt-practice-actions"),check=btn(practiceLabels[3],submit),advance=btn(practiceLabels[6],nextTask);
   check.dataset.practiceCheck="";advance.dataset.practiceNext="";feedback.setAttribute("role","status");actions.append(check,advance);
   const disclaimer=E("p","mb-emt-caption",profileLabels[2]+(j===8?" "+profileLabels[3]:""));
   card.append(top,intro,progress,figure,fields,feedback,actions,disclaimer);dialog.append(card);document.body.append(dialog);
   activePractice={dialog,button:practiceButton,scroll:{x:window.scrollX,y:window.scrollY}};
   document.documentElement.classList.add("mb-emt-practice-open");practiceButton.setAttribute("aria-expanded","true");
   dialog.addEventListener("cancel",event=>{event.preventDefault();if(activePractice?.dialog===dialog)closePractice()});
   dialog.addEventListener("close",()=>{if(activePractice?.dialog===dialog)closePractice()});
   let index=0,wrong=0,passed=false,rows=[];
   const fieldLabel={mark:labels[4],index:terms[5],angle:labels[5],hook:terms[6],roll:terms[7]};
   const optionText=(f,o)=>f.id==="mark"?"M"+o.value+" · "+frac(o.distance):f.id==="angle"||f.id==="roll"?o.value+"°":f.id==="hook"?(o.value==="-1"?"←":"→"):o.value;
   function updateProgress(){
    const done=Math.min(steps.length,index+(passed?1:0));count.textContent=profileLabels[1]+" · "+done+" / "+steps.length;mistakes.textContent=practiceLabels[8]+": "+wrong;
    bar.value=done;dialog.dataset.completed=String(done);dialog.dataset.incorrect=String(wrong);dialog.dataset.task=String(index);
   }
   function paintPractice(){
    const a=steps[Math.min(index,steps.length-1)],p=makeProfile(steps,Math.min(index,steps.length-1),j,roll),actual=p.shape(index,passed?1:0),target=p.shape(steps.length,1);
    datum.textContent=terms[a.sheet.base];
    let g=null;try{g=art.getContext("2d")}catch{}if(!g)return;
    const css=getComputedStyle(card),bg=css.getPropertyValue("--app-raised").trim()||"#f5f8f9",ink=css.getPropertyValue("--app-ink").trim()||"#172d37",accent=css.getPropertyValue("--app-accent").trim()||"#12675e";
    g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,360,126);g.fillStyle=bg;g.fillRect(0,0,360,126);g.lineCap="round";g.lineJoin="round";
    const line=(pts,color,w,dash=[])=>{g.beginPath();g.setLineDash(dash);pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=color;g.lineWidth=w;g.stroke();g.setLineDash([])};
    const text=(v,x,y,color=ink)=>{g.font="650 10px system-ui";g.textAlign="center";g.fillStyle=color;g.fillText(v,x,y)};
    const origin=a.sheet.right?335:25,dir=a.sheet.right?-1:1,max=Math.max(...a.sheet.a,1)*1.08;
    line([[17,30],[343,30]],"#637983",12);line([[17,28],[343,28]],"#c5d5da",5);line([[origin,19],[origin,41]],ink,1.5);text("0″",origin,52);
    let lastLabel=-Infinity;const ordered=a.sheet.a.map((value,i)=>({x:origin+dir*310*value/max,m:(a.sheet.start||1)+i})).sort((a,b)=>a.x-b.x);
    ordered.forEach(({x,m},i)=>{line([[x,23],[x,37]],ink,1.5);if(x-lastLabel>=26&&(i===ordered.length-1||ordered.at(-1).x-x>=26||i===0)){text("M"+m,Math.max(14,Math.min(346,x)),14);lastLabel=x}});
    const [x0,y0,x1,y1]=p.bounds,scale=Math.min(310/Math.max(.001,x1-x0),52/Math.max(.001,y1-y0)),fit=([x,y])=>[180+(x-(x0+x1)/2)*scale,94+(y-(y0+y1)/2)*scale];
    line(target.points.map(fit),ink,2,[5,4]);line(actual.points.map(fit),accent,4);
    art.setAttribute("aria-label",overviewLabels.join(" / ")+" · "+profileLabels[1]+" "+Math.min(index+(passed?1:0),steps.length)+"/"+steps.length);
   }
   function renderTask(){
    passed=false;feedback.textContent="";feedback.dataset.state="";fields.replaceChildren();rows=[];advance.hidden=true;check.hidden=false;figure.hidden=false;
    if(index===steps.length){
     fields.hidden=true;check.hidden=true;advance.hidden=false;advance.textContent=practiceLabels[9];feedback.textContent=practiceLabels[7];feedback.dataset.state="correct";paintPractice();updateProgress();return;
    }
    fields.hidden=false;advance.textContent=practiceLabels[6];
    for(const f of practicePlan(steps,index)){
     const label=E("label","mb-emt-practice-field"),name=E("span","",fieldLabel[f.id]+(f.id==="mark"&&j===9?" · "+(steps[index].si?"B":"A"):"")),select=E("select",""),hint=E("small","mb-emt-practice-hint");
     select.dataset.practiceField=f.id;const placeholder=E("option","",practiceLabels[2]);placeholder.value="";placeholder.disabled=true;placeholder.selected=true;select.append(placeholder);
     for(const o of f.options){const item=E("option","",optionText(f,o));item.value=o.value;select.append(item)}
     select.onchange=()=>{label.removeAttribute("data-result");select.removeAttribute("aria-invalid");hint.textContent="";feedback.textContent="";feedback.dataset.state="";check.disabled=rows.some(r=>!r.select.value)};
     label.append(name,select,hint);fields.append(label);rows.push({f,label,select,hint});
    }
    check.disabled=true;paintPractice();updateProgress();
   }
   function submit(){
    if(passed||rows.some(r=>!r.select.value))return;
    passed=rows.every(r=>r.select.value===r.f.answer);
    for(const {f,label,select,hint} of rows){
     const ok=select.value===f.answer;label.dataset.result=ok?"correct":"incorrect";
     if(ok)select.removeAttribute("aria-invalid");else select.setAttribute("aria-invalid","true");
     hint.textContent=ok?"✓ "+practiceLabels[4]:practiceLabels[5]+": "+optionText(f,f.options.find(o=>o.value===f.answer));
     select.disabled=passed;
    }
    if(passed){feedback.textContent="✓ "+practiceLabels[4];feedback.dataset.state="correct";check.hidden=true;advance.hidden=false;paintPractice();advance.focus({preventScroll:true})}
    else{wrong++;feedback.textContent=practiceLabels[5]+": "+rows.filter(r=>r.select.value!==r.f.answer).map(r=>fieldLabel[r.f.id]).join(" · ");feedback.dataset.state="incorrect"}
    updateProgress();
   }
   function nextTask(){
    if(index===steps.length){index=0;wrong=0}
    else if(passed)index++;else return;
    renderTask();if(!fields.hidden)rows[0]?.select.focus({preventScroll:true});
   }
   try{dialog.showModal();renderTask();close.focus({preventScroll:true})}catch{closePractice()}
  }
  function openPresentation(previousScroll){
   if(!presentationSupported||activePresentation||!panel?.isConnected||panel.parentNode!==out)return;
   const node=panel,dialog=E("dialog","mb-emt-presentation"),anchor=document.createComment("emt presentation anchor");
   dialog.id="mb-emt-presentation";dialog.setAttribute("aria-labelledby",head.id);dialog.setAttribute("aria-modal","true");
   const scroll=previousScroll||{x:window.scrollX,y:window.scrollY};
   out.insertBefore(anchor,node);document.body.append(dialog);dialog.append(node);
   activePresentation={dialog,anchor,node,button:presentationButton,labels:presentationLabels,scroll};
   node.dataset.presentation="true";presentationButton.textContent=presentationLabels[1];presentationButton.setAttribute("aria-expanded","true");presentationButton.removeAttribute("aria-haspopup");
   document.documentElement.classList.add("mb-emt-presentation-open");
   dialog.addEventListener("cancel",event=>{event.preventDefault();if(activePresentation?.dialog===dialog)closePresentation()});
   dialog.addEventListener("close",()=>{if(activePresentation?.dialog===dialog)closePresentation()});
   try{dialog.showModal();presentationButton.focus({preventScroll:true})}catch{closePresentation()}
  }
  const prev=btn(labels[2],()=>show(selected-1)),play=btn(labels[1],togglePlayback),next=btn(labels[3],()=>show(selected+1));play.dataset.emtPlay="";
  prev.dataset.emtNeighbor="previous";next.dataset.emtNeighbor="next";
  const speed=btn("",cycleSpeed),speedLabel=E("span","mb-emt-speed-label",playbackLabels[1]),speedValue=E("strong","mb-emt-speed-value");speed.dataset.emtSpeed="";speed.append(speedLabel,speedValue);
  const guide=btn("",()=>{stop();guidedMode=!guidedMode;syncTransport()}),guideLabel=E("span","mb-emt-speed-label",guideLabels[0]),guideValue=E("strong","mb-emt-guide-value");
  guide.dataset.emtGuided="";guide.append(guideLabel,guideValue);timelineRow.append(speed,guide);
  scrub.oninput=()=>seek(Number(scrub.value)/1000*timeline.duration);
  // Start moving the slider by stopping playback; native touch/keyboard controls remain available.
  scrub.addEventListener("pointerdown",()=>{if(frame){stop();syncTransport()}});
  const tech=btn(techniqueLabels[0],()=>setView("technique")),three=btn("3D",()=>setView("3d")),two=btn(techniqueLabels[1],()=>setView("2d")),focus=btn(spatialLabels[0],()=>{camera.focus=!camera.focus;camera.manual=true;camera.zoom=1;syncView();redraw()});
  tech.dataset.emtView="technique";three.dataset.emtView="3d";two.dataset.emtView="2d";focus.dataset.emtCamera="focus";modes.append(tech,two,three,focus);
  const cameraButton=(symbol,name,key,fn)=>{const b=btn(symbol,fn);b.setAttribute("aria-label",name);b.title=name;b.dataset.emtCamera=key;return b};
  const adjust=(yaw=0,pitch=0,zoom=1)=>{camera.manual=true;camera.yaw=(camera.yaw+yaw)%(Math.PI*2);camera.pitch=Math.max(-1.25,Math.min(1.25,camera.pitch+pitch));camera.zoom=Math.max(.65,Math.min(2.8,camera.zoom*zoom));redraw()};
  const reset=()=>{camera=defaultCamera();syncView();redraw()};
  cameraBar.append(cameraButton("←",spatialLabels[2],"left",()=>adjust(-.28)),cameraButton("→",spatialLabels[3],"right",()=>adjust(.28)),cameraButton("−",spatialLabels[4],"out",()=>adjust(0,0,1/1.2)),cameraButton("+",spatialLabels[5],"in",()=>adjust(0,0,1.2)),cameraButton("↺",spatialLabels[6],"reset",reset));
  function syncView(){
   const active=viewMode==="3d",teaching=viewMode==="technique",a=steps[selected],unsupported=a.angle>90;
   tech.disabled=unsupported;tech.title=unsupported?techniqueLabels[17]:"";
   for(const [button,mode] of [[tech,"technique"],[two,"2d"],[three,"3d"]])button.setAttribute("aria-pressed",String(viewMode===mode));
   modes.dataset.mode=viewMode;guide.hidden=!teaching;timelineRow.dataset.guidedAvailable=String(teaching);cameraBar.hidden=!active;focus.hidden=!active;modelHint.hidden=!active&&!teaching&&!unsupported;phases.hidden=!active&&!teaching;instruction.hidden=!teaching;level.hidden=teaching;
   modelHint.textContent=teaching?techniqueLabels[9]+(!a.hook?" "+techniqueLabels[10]:""):active?spatialLabels[8]:unsupported?techniqueLabels[17]:"";
   focus.textContent=camera.focus?spatialLabels[1]:spatialLabels[0];focus.setAttribute("aria-pressed",String(camera.focus));canvas.dataset.mode=viewMode;
   overviewCanvas.hidden=!(teaching&&overviewFrame&&overviewCtx);
   canvas.setAttribute("aria-label",labels[0]+" · "+(teaching?techniqueLabels[16]:profileLabels[0])+(teaching&&overviewFrame&&!overviewCtx?" · "+overviewLabels.join(" / "):"")+(active?" · "+spatialLabels[8]:""));
  }
  function setView(mode){if(viewMode===mode||mode==="technique"&&steps[selected].angle>90)return;stop();const old=timeline;viewMode=mode;timeline=emtTimeline(Boolean(steps[selected].roll),viewMode);phasePath(steps[selected]);syncView();seek(timeline.from(currentTime,old))}
  steps.forEach((step,i)=>{const label=(j===9?(step.si?"B · ":"A · "):"")+terms[4]+" "+(i+1)+" · M"+step.mark+" · "+Number(step.angle.toFixed(2))+"°";const o=E("option","",label);o.value=i;select.append(o)});
  select.onchange=()=>show(Number(select.value));controls.append(select,status,markSummary);buttons.append(prev,play,next);panel.append(heading,controls,instruction,buttons,canvas,transport,overviewCanvas,phases,modes,cameraBar,modelHint,level,facts,warning);out.prepend(panel);
  let ctx=null,overviewCtx=null;try{ctx=canvas.getContext("2d")}catch{}
  try{overviewCtx=overviewCanvas.getContext("2d")}catch{}
  if(!ctx){
   const fallback={en:"Animation is unavailable in this browser. Open Results for the diagram and marks.",ru:"Анимация недоступна в этом браузере. Откройте «Результат» для схемы и меток.",uk:"Анімація недоступна в цьому браузері. Відкрийте результати для схеми та міток.",fr:"Animation indisponible dans ce navigateur. Consultez les résultats pour le schéma et les repères.",es:"Animación no disponible en este navegador. Consulta los resultados para el dibujo y las marcas.",ar:"الحركة غير متاحة في هذا المتصفح. افتح النتائج لعرض الرسم والعلامات.",hi:"इस ब्राउज़र में एनीमेशन उपलब्ध नहीं है। चित्र और निशान के लिए परिणाम खोलें।",pa:"ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਐਨੀਮੇਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ। ਚਿੱਤਰ ਅਤੇ ਨਿਸ਼ਾਨ ਲਈ ਨਤੀਜੇ ਖੋਲ੍ਹੋ।",ur:"اس براؤزر میں اینیمیشن دستیاب نہیں۔ خاکہ اور نشان دیکھنے کے لیے نتائج کھولیں۔",tl:"Hindi available ang animasyon sa browser na ito. Buksan ang resulta para sa guhit at marka.","zh-CN":"此浏览器不支持动画。请打开结果查看图示和标记。","zh-TW":"此瀏覽器不支援動畫。請開啟結果查看圖示及標記。"};
   presentationButton.hidden=true;practiceButton.hidden=true;panel.replaceChildren(heading,E("p","mb-emt-render-error",fallback[locale]||fallback.en));return
  }
  let profile=null,spatialFrame=null,overviewFrame=null,timeline=null,currentTime=0;const overviewCache=new Map();
  const redraw=()=>{if(profile)renderAt(currentTime)};
  function syncTransport(){
   if(!timeline)return;
   const fraction=currentTime/timeline.duration,progress=Math.round(fraction*100);
   const value=String(progress*10);if(scrub.value!==value)scrub.value=value;if(timeText.textContent!==progress+"%")timeText.firstChild.nodeValue=progress+"%";
   const state=frame?"playing":currentTime===timeline.duration?"complete":currentTime>0?"paused":"ready";
   const guided=guidedMode&&viewMode==="technique",stageStop=guided&&!frame&&currentTime<timeline.duration&&timeline.guideStops.includes(currentTime);
   const playText=state==="playing"?playbackLabels[2]:state==="complete"?playbackLabels[4]:stageStop?guideLabels[3]:state==="paused"?playbackLabels[3]:labels[1];
   if(play.dataset.state!==state)play.dataset.state=state;
   if(play.textContent!==playText)play.textContent=playText;
   const guideText=guideLabels[guidedMode?2:1];if(guideValue.textContent!==guideText)guideValue.textContent=guideText;
   guide.setAttribute("aria-pressed",String(guidedMode));guide.setAttribute("aria-label",guideLabels[0]+" · "+guideText);
   canvas.dataset.guided=String(guided);canvas.dataset.stageStop=String(stageStop);
   const rateText=playbackRate+"×";if(speedValue.textContent!==rateText){speedValue.textContent=rateText;speed.setAttribute("aria-label",playbackLabels[1]+" · "+rateText);speed.title=playbackLabels[1]}
   canvas.dataset.time=String(Math.round(currentTime));canvas.dataset.duration=String(timeline.duration);canvas.dataset.playbackRate=String(playbackRate);
  }
  function renderAt(ms){const state=timeline.sample(ms);currentTime=state.t;lastTime=state.t;paint(state.p,state.rp,state.alignment,state.stance,state.phase,state.release);syncTransport()}
  function seek(ms){stop();renderAt(ms)}
  function cycleSpeed(){
   const wasPlaying=Boolean(frame);stop();const rates=[.5,1,1.5];playbackRate=rates[(rates.indexOf(playbackRate)+1)%rates.length];syncTransport();if(wasPlaying)startPlayback()
  }
  function phasePath(a){
   const names=[...(a.roll?["roll"]:[]),"align",...(viewMode==="technique"?["stance"]:[]),"bend","complete"],labels={roll:phaseLabels[0],align:phaseLabels[1],stance:techniqueLabels[2],bend:phaseLabels[2],complete:phaseLabels[3]};
   phaseNodes=names.map(id=>{const n=btn(labels[id],()=>seek(timeline.starts[id]));n.className="mb-emt-phase";n.dataset.emtPhase=id;return {id,n}});phases.replaceChildren(...phaseNodes.map(o=>o.n));
  }
  function phaseState(id){
   const current=phaseNodes.findIndex(o=>o.id===id);
   for(const [i,o] of phaseNodes.entries()){const state=i<current?"done":i===current?"active":"pending";if(o.n.dataset.state!==state){o.n.dataset.state=state;if(state==="active")o.n.setAttribute("aria-current","step");else o.n.removeAttribute("aria-current")}}
  }
  function paint(p,rp=1,alignment=1,stance=1,phase="complete",release=1){
   const a=steps[selected],s=a.sheet,angle=a.angle*p,in3d=viewMode==="3d",teaching=viewMode==="technique",overview=teaching&&Boolean(overviewFrame),extra=overview&&!overviewCtx?emtOverview.extra:0,height=teaching?376+extra:in3d?342:252;
   if(canvas.height!==height*2)canvas.height=height*2;
   ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,360,height);
   const css=getComputedStyle(panel),bg=css.getPropertyValue("--app-raised").trim()||"#f5f8f9",ink=css.getPropertyValue("--app-ink").trim()||"#172d37",accent=css.getPropertyValue("--app-accent").trim()||"#12675e",line=css.getPropertyValue("--app-line").trim()||"#d0dce1";
   ctx.fillStyle=bg;ctx.fillRect(0,0,360,height);ctx.lineCap="round";ctx.lineJoin="round";
   const path=(points,color,width,dash=[])=>{ctx.beginPath();ctx.setLineDash(dash);for(let i=0;i<points.length;i++)i?ctx.lineTo(...points[i]):ctx.moveTo(...points[i]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([])};
   const label=(x,y,v,color=ink)=>{ctx.fillStyle=color;ctx.font="600 11px system-ui";ctx.textAlign="center";ctx.fillText(v,x,y)};
   const tube=points=>{path(points.map(([x,y])=>[x+2,y+4]),"#26374745",15);path(points,"#667983",13);path(points,"#aebdc3",9);path(points.map(([x,y])=>[x,y-2]),"#e2ebee",3)};
   const origin=s.right?330:30,dir=s.right?-1:1,max=Math.max(...s.a,1)*1.06,x=v=>origin+dir*300*v/max;
   tube([[20,41],[340,41]]);path([[origin,24],[origin,63]],ink,1.5);label(origin,76,"0″");
   s.a.forEach((v,i)=>{const m=x(v);path([[m,29],[m,53]],i===a.id?accent:"#778c96",i===a.id?4:1.5);if(i===a.id)label(Math.min(333,Math.max(27,m)),21,"M"+a.mark,accent)});
   const mark=x(a.value);path([[origin,62],[mark,62]],accent,1.5);ctx.fillStyle=accent;ctx.beginPath();ctx.arc(mark,62,3,0,Math.PI*2);ctx.fill();
   if(teaching)label(180,77,"M"+a.mark+" = "+frac(a.value),accent);
   path([[15,89],[345,89]],line,1);
   const shape=profile.shape(selected,p),{points,marks}=shape,[minX,minY,maxX,maxY]=profile.bounds;
   let elevation=shape.elevation;
   if(teaching){
    if(overview){
     const whole=emtOverview.scene(profile,selected,p,rp),legend=j===9?[String(a.si?"B":"A")+" · "+overviewLabels[0],overviewLabels[1]]:overviewLabels;
     // Keep the floor view at full size; the synchronized overview is a separate
     // responsive surface. Inline drawing is a defensive fallback on canvas failure.
     const oc=overviewCtx||ctx;
     if(overviewCtx){oc.setTransform(2,0,0,2,0,0);oc.clearRect(0,0,360,124);oc.fillStyle=bg;oc.fillRect(0,0,360,124);oc.translate(0,3-emtOverview.rect.y)}
     emtOverview.render(oc,overviewFrame,whole,{bg,ink,accent,line},legend);
     const mark="M"+a.mark,done=String(whole?.marks.filter(m=>m.done).length??0),rollState=String(Math.round(rp*100));
     canvas.dataset.overviewMark=mark;canvas.dataset.overviewDone=done;canvas.dataset.overviewRoll=rollState;
     if(overviewCtx){
      overviewCanvas.dataset.mark=mark;overviewCanvas.dataset.completed=done;overviewCanvas.dataset.roll=rollState;
      const name=legend.join(" / ")+" · "+mark+" · "+profileLabels[1]+" "+done+" / "+profile.group.length;
      if(overviewCanvas.getAttribute("aria-label")!==name)overviewCanvas.setAttribute("aria-label",name);
     }
    }
    ctx.save();ctx.translate(0,extra);
    label(180,106,techniqueLabels[16]);
    emtTechnique.render(ctx,a,p,rp,alignment,stance,phase,{bg,ink,accent,line},techniqueLabels,release,phaseLabels[4],Math.abs(a.angle-90)<1e-6?labels[6]:labels[5]);
    ctx.restore();
    canvas.dataset.alignmentDetail=String(phase==="align");
    canvas.dataset.techniqueDirection=a.hook<0?"left":a.hook>0?"right":"unspecified";
    canvas.dataset.stanceProgress=String(Math.round(stance*100));
    canvas.dataset.releaseProgress=String(Math.round(release*100));
    canvas.dataset.footContact=String((phase==="stance"&&stance>=.97)||phase==="bend");
    const stageValue=phase==="roll"?a.roll+"°":phase==="align"?"M"+a.mark+" · "+a.symbol:phase==="bend"||phase==="release"||phase==="complete"?Number(a.angle.toFixed(2))+"°":"";
    const stageText=(stageValue?stageValue+" — ":"")+techniqueLabels[{roll:15,align:12,stance:11,bend:13,release:14,complete:14}[phase]];
    if(instruction.textContent!==stageText)instruction.textContent=stageText;
   }else if(in3d){
    label(180,106,profileLabels[0]+" · 3D");
    const g=emtSpatial.render(ctx,shape,profile,selected,p,rp,a.roll,camera,{bg,ink,accent,line},spatialFrame,alignment);
    if(g&&g.pipePoints.length>1){const v=g.pipePoints.at(-1).map((x,i)=>x-g.pipePoints.at(-2)[i]),len=Math.hypot(...v);if(len>1e-8)elevation=Math.asin(Math.max(-1,Math.min(1,v[1]/len)))*180/Math.PI}
    canvas.dataset.yaw=camera.yaw.toFixed(3);canvas.dataset.pitch=camera.pitch.toFixed(3);canvas.dataset.zoom=camera.zoom.toFixed(2);canvas.dataset.focus=String(camera.focus);
   }else{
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
   }
   canvas.dataset.overview=String(overview);
   if(!teaching)delete canvas.dataset.alignmentDetail;
   if(!overview){delete canvas.dataset.overviewMark;delete canvas.dataset.overviewDone;delete canvas.dataset.overviewRoll;delete overviewCanvas.dataset.mark;delete overviewCanvas.dataset.completed;delete overviewCanvas.dataset.roll;}
   const finished=marks.filter(m=>m.amount===1).length;
   label(180,height-6,profileLabels[1]+" · "+finished+" / "+marks.length,accent);
   canvas.dataset.rollProgress=String(Math.round(rp*100));canvas.dataset.alignmentProgress=String(Math.round(alignment*100));canvas.dataset.phase=phase;phaseState(phase==="release"?"complete":phase);
   canvas.dataset.completed=String(finished);canvas.dataset.bends=String(marks.length);
   const degrees=Math.round(elevation*10)/10||0;levelValue.textContent=degrees+"°";bubble.style.left=(50+36*Math.max(-1,Math.min(1,degrees/8)))+"%";
   status.value=phase==="roll"?spatialLabels[7]+" "+Math.round(a.roll*rp)+"° / "+a.roll+"°":phase==="align"?phaseLabels[4]+" M"+a.mark+" · "+a.symbol:phase==="stance"?techniqueLabels[2]:Number(angle.toFixed(1))+"° / "+Number(a.angle.toFixed(2))+"°";
  }
  function show(i,resumeTime=0){if(!steps[i])return;stop();selected=i;const a=steps[i],s=a.sheet;profile=makeProfile(steps,selected,j,roll);spatialFrame=emtSpatial.frameFor(profile,selected,a.roll);overviewFrame=null;
   if(profile.group.length>1){const groupKey=profile.group.map(m=>m.sequence).join(",");if(!overviewCache.has(groupKey))overviewCache.set(groupKey,emtOverview.frameFor(profile));overviewFrame=overviewCache.get(groupKey)}
   if(viewMode==="technique"&&a.angle>90)viewMode="2d";timeline=emtTimeline(Boolean(a.roll),viewMode);phasePath(a);syncView();select.value=i;prev.disabled=i===0;next.disabled=i===steps.length-1;facts.replaceChildren();
   markDistance.textContent=(j===9?(a.si?"B · ":"A · "):"")+"0 → M"+a.mark+" = "+frac(a.value);
   markIndex.textContent=terms[5]+" "+a.symbol+" · "+Number(a.angle.toFixed(2))+"°";
   markSummary.dataset.mark="M"+a.mark;
   // Bend order is not always M1 → M2; use the actual sequence (and pipe for
   // parallel offsets), including the real target mark on the navigation buttons.
   for(const [button,index,label] of [[prev,i-1,labels[2]],[next,i+1,labels[3]]]){
    const target=steps[index],mark=target?(j===9?(target.si?"B · ":"A · "):"")+"M"+target.mark:"";
    button.textContent=label+(mark?" · "+mark:"");button.dataset.targetMark=mark;
   }
   const add=(label,value)=>{const row=E("div","");row.append(E("small","",label),E("strong","",value));facts.append(row)};
   add(terms[s.base],"0 → M"+a.mark+" = "+frac(a.value)+" · "+Number((a.value*25.4).toFixed(1))+" mm");
   if(a.id>0)add("M"+(a.mark-1)+" → M"+a.mark,frac(a.value-s.a[a.id-1]));
   if(a.id<s.a.length-1)add("M"+a.mark+" → M"+(a.mark+1),frac(s.a[a.id+1]-a.value));
   add(terms[5],a.symbol+" · "+Number(a.angle.toFixed(2))+"°");
   if(a.hook)add(terms[6],a.hook<0?"←":"→");
   if(a.roll)add(terms[7],a.roll+"°");
   if(j===6)add(terms[7],Number((roll*180/Math.PI).toFixed(1))+"° · ↗");
   renderAt(resumeTime);
  }
  function togglePlayback(){
   if(frame){stop();syncTransport();return}
   if(currentTime===timeline.duration)renderAt(0);
   if(matchMedia("(prefers-reduced-motion: reduce)").matches){seek(guidedMode&&viewMode==="technique"?timeline.nextStop(currentTime):timeline.duration);return}
   startPlayback();
  }
  function startPlayback(){
   if(currentTime===timeline.duration)return;
   const start=performance.now(),base=currentTime,rate=playbackRate,limit=guidedMode&&viewMode==="technique"?timeline.nextStop(base):timeline.duration;let last=-Infinity;
   function loop(now){
    if(!canvas.isConnected){frame=0;return}
    const t=Math.min(limit,base+Math.max(0,now-start)*rate);
    if(t===limit){frame=0;renderAt(t);return}
    // Bound expensive software mesh rendering to ~35 fps on mobile; final frame is never skipped.
    if(now-last>=28){last=now;renderAt(t)}
    frame=requestAnimationFrame(loop);
   }
   frame=requestAnimationFrame(loop);syncTransport();
  }
  // Local pointer capture isolates model gestures from the page. Pinch baseline resets when fingers change.
  const pointers=new Map();let gesture=null;
  function baseline(){const a=[...pointers.values()];gesture=a.length===2?{distance:Math.max(12,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)),zoom:camera.zoom}:null}
  canvas.addEventListener("pointerdown",e=>{
   if(viewMode!=="3d"||pointers.size>=2||e.pointerType==="mouse"&&e.button!==0)return;
   e.preventDefault();pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId)}catch{}baseline();
  });
  canvas.addEventListener("pointermove",e=>{
   const old=pointers.get(e.pointerId);if(viewMode!=="3d"||!old)return;
   e.preventDefault();pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===2&&gesture){const a=[...pointers.values()],d=Math.max(12,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y));camera.manual=true;camera.zoom=Math.max(.65,Math.min(2.8,gesture.zoom*d/gesture.distance));redraw()}
   else adjust((e.clientX-old.x)*.009,(e.clientY-old.y)*.009);
  });
  const end=e=>{if(pointers.delete(e.pointerId))baseline()};
  for(const type of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(type,end);
  canvas.addEventListener("keydown",e=>{
   if(viewMode!=="3d")return;
   const keys={ArrowLeft:()=>adjust(-.2),ArrowRight:()=>adjust(.2),ArrowUp:()=>adjust(0,-.2),ArrowDown:()=>adjust(0,.2),"+":()=>adjust(0,0,1.2),"-":()=>adjust(0,0,1/1.2),Home:reset};
   if(keys[e.key]){e.preventDefault();keys[e.key]()}
  });
  show(selected,resume);if(reopen)openPresentation(reopen);
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(mount)}
 new MutationObserver(schedule).observe(out,{childList:true});new MutationObserver(()=>{if(panel?.isConnected)panel.dataset.signature="";schedule()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-mb-theme"]});schedule();
})();
