<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ru_RU">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="213" />
        <location filename="../agent.cpp" line="214" />
        <source>not listening</source>
        <translation>прослушивание не ведётся</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="215" />
        <source>reception disabled: %1</source>
        <translation>приём отключён: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="217" />
        <source>listening on %1</source>
        <translation>прослушивание на %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="238" />
        <location filename="../agent.cpp" line="239" />
        <source>Rejected</source>
        <translation>Отклонено</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="240" />
        <source>Unknown</source>
        <translation>Неизвестно</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="251" />
        <source>Notification rejected: %1</source>
        <translation>Уведомление отклонено: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="350" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Не удалось прочитать счётчик загрузок движка SNMPv3 из %1:
%2.

Запросы SNMPv3 по-прежнему работают; счётчик начинается с нуля, поэтому агент, который помнит этого клиента, может отвечать NotInTimeWindow, пока не переизучит его.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="359" />
        <location filename="../agent.cpp" line="377" />
        <location filename="../agent.cpp" line="388" />
        <location filename="../agent.cpp" line="745" />
        <location filename="../agent.cpp" line="1942" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="369" />
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client's requests as replays after a restart.</source>
        <translation>Не удалось записать счётчик загрузок движка SNMPv3 в %1:
%2.

Исправьте права доступа к этому каталогу. Без счётчика агент может отклонять запросы этого клиента как повторные пакеты после перезапуска.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="382" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Не удалось создать модель обработки сообщений SNMPv3: %1.

SNMPv1 и v2c не затронуты; запросы SNMPv3 будут завершаться ошибкой, пока это не исправлено.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="407" />
        <location filename="../agent.cpp" line="421" />
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Не удалось загрузить файл пользователей USM %1 (%2). Запросы SNMPv3 будут завершаться ошибкой Unknown SecurityName, пока пользователи не будут введены повторно.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="765" />
        <location filename="../agent.cpp" line="1943" />
        <source>The OID of this request is not valid: %1</source>
        <translation>OID этого запроса недействителен: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="775" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Профиль TLS «%1» требует SNMPv3 (TSM). Выберите SNMPv3 для этого агента.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="809" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>Настройки TLS профиля «%1» нельзя использовать: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="926" />
        <source>Could not send the %1 request: %2</source>
        <translation>Не удалось отправить запрос %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1734" />
        <location filename="../agent.cpp" line="1968" />
        <source>Query started</source>
        <translation>Запрос запущен</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1768" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Завершено: 1 запрос, 1 объект — одиночный объект без дочерних элементов, поэтому был использован GET.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1356" />
        <source>The response contained no variable bindings</source>
        <translation>Ответ не содержал привязок переменных</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1553" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID не возрастает: обход остановлен на %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1593" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Остановлено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1595" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Завершено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="672" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Запрос не был сформирован: текущий профиль агента нельзя использовать (см. только что показанное сообщение).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="694" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Профиль агента «%1» больше не существует. Добавьте его заново или удалите эту серию из опроса.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="839" />
        <source>The agent did not answer: %1</source>
        <translation>Агент не ответил: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="853" />
        <source>The agent refused the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="876" />
        <source>End of MIB View</source>
        <translation>End of MIB View</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1061" />
        <source>INFORM not answered: %1</source>
        <translation>Нет ответа на INFORM: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1678" />
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/с, %5 с</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1685" />
        <source> - large result, Esc stops it</source>
        <translation> - большой результат, Esc — остановить</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2247" />
        <source>Could not read the table: could not send %1</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2511" />
        <source>Collecting</source>
        <translation>Сбор</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2512" />
        <source>rows</source>
        <translation>строк</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2543" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Остановлено: запросов — %1, строк — %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1163" />
        <location filename="../agent.cpp" line="1175" />
        <location filename="../agent.cpp" line="1198" />
        <source>Loading %1…</source>
        <translation>Загрузка %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1311" />
        <location filename="../agent.cpp" line="2216" />
        <source>Transport error: %1</source>
        <translation>Ошибка транспорта: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1486" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>ничего на уровне %1 или ниже; следующий объект агента — %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1516" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 — узел скаляра; его экземпляр — %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1520" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 — узел типа %2, а не экземпляр; используйте Get Next, Bulk или Walk, чтобы перейти к экземплярам ниже него</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1525" />
        <source>table</source>
        <translation>таблица</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1527" />
        <source>table column</source>
        <translation>столбец таблицы</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1528" />
        <source>group</source>
        <translation>группа</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1563" />
        <source>Walking</source>
        <translation>Обход</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1564" />
        <source>objects</source>
        <translation>объектов</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1586" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Завершено: 0 объектов: агент не вернул ничего на уровне %1 или ниже.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1588" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Завершено: 0 объектов: %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1602" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 повторяющихся OID свёрнуто</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1422" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set завершён: %1 объектов</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1424" />
        <source>Set failed: %1</source>
        <translation>Set не выполнен: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2103" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Прерывание: выбранный элемент не является таблицей или строкой</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2114" />
        <source>Aborting: the table has no row</source>
        <translation>Прерывание: в таблице нет строки</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2138" />
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2139" />
        <source>Collecting table objects…</source>
        <translation>Сбор объектов таблицы…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2356" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID не возрастает: агент снова вернул %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2450" />
        <location filename="../agent.cpp" line="2478" />
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2435" />
        <source>Could not read the table: %1</source>
        <translation>Не удалось прочитать таблицу: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1296" />
        <location filename="../agent.cpp" line="2207" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Тайм-аут: нет ответа от %1 после %3 повторов по %2 с</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1315" />
        <location filename="../agent.cpp" line="2218" />
        <source>No response received: %1</source>
        <translation>Ответ не получен: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2537" />
        <source>Finished: %1 row(s)</source>
        <translation>Завершено: %1 строк</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2604" />
        <source>Select the table instance to query</source>
        <translation>Выберите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2727" />
        <source>Type the table instance to query</source>
        <translation>Введите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2734" />
        <source>Type an Instance</source>
        <translation>Введите экземпляр</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="870" />
        <location filename="../agent.cpp" line="1411" />
        <location filename="../agent.cpp" line="1498" />
        <source>No Such Object</source>
        <translation>No Such Object</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="873" />
        <location filename="../agent.cpp" line="1413" />
        <location filename="../agent.cpp" line="1500" />
        <source>No Such Instance</source>
        <translation>No Such Instance</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2611" />
        <source>Select Instance</source>
        <translation>Выберите экземпляр</translation>
    </message>

    <message>
        <source>Another operation is already running.</source>
        <translation>Уже выполняется другая операция.</translation>
    </message>
    <message>
        <source>Snapshot stopped.</source>
        <translation>Создание снимка остановлено.</translation>
    </message>
    <message>
        <source>Snapshot failed.</source>
        <translation>Ошибка создания снимка.</translation>
    </message>
        <message>
        <source>Could not send to %1: %2</source>
        <translation>Не удалось отправить в %1: %2</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94" />
        <source>Profile</source>
        <translation>Профиль</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136" />
        <source>Target SNMP Agent</source>
        <translation>Целевой SNMP-агент</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157" />
        <source>Address/hostname</source>
        <translation>Адрес/имя хоста</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182" />
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231" />
        <source>Timeout and Retries</source>
        <translation>Тайм-аут и повторы</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252" />
        <source>Timeout (sec)</source>
        <translation>Тайм-аут (с)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263" />
        <source>Retries</source>
        <translation>Повторы</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303" />
        <source>Select the SNMP version to use</source>
        <translation>Выберите используемую версию SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306" />
        <source>Supported SNMP Version</source>
        <translation>Поддерживаемая версия SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Здесь можно ввести строки сообщества для SNMPv1/v2c</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Сообщества</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="458" />
        <source>Read community</source>
        <translation>Сообщество для чтения</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="479" />
        <source>Write community</source>
        <translation>Community для записи</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22" />
        <source>SNMP Agent Profiles</source>
        <translation>Профили SNMP-агентов</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193" />
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP — протокол SNMP по умолчанию. TCP (RFC 3430) — для агентов, которые не принимают датаграммы (или которые межсетевой экран пропускает только как поток).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) или TLS поверх TCP (RFC 6353). TLS требует SNMPv3 с Transport Security Model (TSM); поля пользователя USM не применяются.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="210" />
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="215" />
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="220" />
        <source>TLS</source>
        <translation>TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="284" />
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="369" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Общие свойства&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="493" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="548" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="555" />
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="596" />
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Non-repeaters</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="606" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Максимум повторений</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="651" />
        <source>SNMPv3 context</source>
        <translation>Контекст SNMPv3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="682" />
        <source>Context Name</source>
        <translation>Имя контекста</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="693" />
        <source>Context Engine ID</source>
        <translation>Engine ID контекста</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="710" />
        <source>SNMPv3 user (USM)</source>
        <translation>Пользователь SNMPv3 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="731" />
        <source>Security Level</source>
        <translation>Уровень безопасности</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="742" />
        <source>Security Name</source>
        <translation>Имя безопасности</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="754" />
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="759" />
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="764" />
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="778" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="820" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="827" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS — это SNMPv3 с Transport Security Model (RFC 5591): сертификат подтверждает идентичность, поэтому пользователь USM не используется. Имя безопасности ниже должно совпадать с тем, что агент извлекает из этого клиентского сертификата (net-snmp: certSecName; SNMP4J: сопоставление сертификата). Пути должны быть абсолютными.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="837" />
        <source>Client certificate</source>
        <translation>Клиентский сертификат</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="858" />
        <source>Certificate (PEM)</source>
        <translation>Сертификат (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="871" />
        <location filename="../agentprofile.ui" line="897" />
        <location filename="../agentprofile.ui" line="940" />
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="874" />
        <location filename="../agentprofile.ui" line="877" />
        <source>Choose the TLS certificate file</source>
        <translation>Выберите файл сертификата TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="884" />
        <source>Private key (PEM)</source>
        <translation>Закрытый ключ (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="900" />
        <location filename="../agentprofile.ui" line="903" />
        <source>Choose the TLS private key file</source>
        <translation>Выберите файл закрытого ключа TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="910" />
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="927" />
        <source>Trust store (CA)</source>
        <translation>Хранилище доверенных сертификатов (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="943" />
        <location filename="../agentprofile.ui" line="946" />
        <source>Choose the TLS trust store (CA) file</source>
        <translation>Выберите файл хранилища доверенных сертификатов (CA) для TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="953" />
        <source>Security name (TSM)</source>
        <translation>Имя безопасности (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="973" />
        <source>Server verification</source>
        <translation>Проверка сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="994" />
        <source>Expected server identity</source>
        <translation>Ожидаемая идентичность сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1004" />
        <source>profile address when empty</source>
        <translation>адрес профиля, если пусто</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1014" />
        <source>Minimum TLS version</source>
        <translation>Минимальная версия TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1025" />
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1030" />
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1038" />
        <source>Verify the server certificate identity</source>
        <translation>Проверять подлинность сертификата сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1048" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Закреплённый отпечаток SHA-256</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1058" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>необязательно; AA:BB:… или 64 шестнадцатеричных знака</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1108" />
        <location filename="../agentprofile.cpp" line="1133" />
        <location filename="../agentprofile.cpp" line="1166" />
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1109" />
        <location filename="../agentprofile.cpp" line="1134" />
        <location filename="../agentprofile.cpp" line="1167" />
        <source>At least one protocol must be selected
</source>
        <translation>Должен быть выбран хотя бы один протокол
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1465" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Строка community не должна быть пустой (RFC 3584 ограничивает её длину 1..255 октетами).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1468" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>Длина строки community превышает 255 байт в сетевом представлении (ограничение RFC 3584; символы вне ASCII занимают больше одного байта каждый).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1473" />
        <location filename="../agentprofile.cpp" line="1594" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1583" />
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Context engine ID должен состоять из чётного числа шестнадцатеричных цифр (например, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1588" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Context engine ID декодируется в %1 октетов, но RFC 3411 ограничивает snmpEngineID диапазоном 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="227" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Новый профиль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="230" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Удалить профиль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="257" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net); separate multiple addresses with commas for an address group</source>
        <translation>IP-адрес, IPv6-литерал ([::1]) или DNS-имя (switch-01.example.net); разделяйте несколько адресов запятыми для группы адресов</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="464" />
        <source>agent profiles</source>
        <translation>профили агентов</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="474" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить профили агентов: не удалось обратиться к хранилищу учётных данных операционной системы, например потому что связка ключей заблокирована. Ничего не было записано; профили на диске не изменены.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="537" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="547" />
        <source>TLS profile</source>
        <translation>Профиль TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="548" />
        <location filename="../agentprofile.cpp" line="1037" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>Профиль "%1" пока нельзя использовать:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="772" />
        <source>Select the TLS client certificate</source>
        <translation>Выберите клиентский сертификат TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="773" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt *.cer);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="780" />
        <source>Select the TLS client private key</source>
        <translation>Выберите закрытый ключ клиента TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="781" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.key);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="788" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Выберите хранилище доверия TLS (файл CA или введите каталог)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="789" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="794" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1025" />
        <source>(unnamed profile)</source>
        <translation>(профиль без имени)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1044" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>В профиле "%1" указан недопустимый порт "%2".

Порт — это число от 1 до 65535: SNMP использует 161 для запросов и 162 для уведомлений.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="99" />
        <source>SnmpB Agent Simulator</source>
        <translation>Симулятор агента SnmpB</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="106" />
        <source>Table rows</source>
        <translation>Строки таблицы</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="113" />
        <location filename="../agentsimulator.cpp" line="117" />
        <location filename="../agentsimulator.cpp" line="364" />
        <location filename="../agentsimulator.cpp" line="368" />
        <source> ms</source>
        <translation> мс</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Ограничение числа varbind в ответе GETBULK</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="152" />
        <source>Listen on UDP</source>
        <translation>Прослушивать UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="154" />
        <source>Listen on TCP</source>
        <translation>Прослушивать TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="156" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Прослушивать TLS (SNMP поверх TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="168" />
        <source>Transports</source>
        <translation>Транспорты</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="175" />
        <source>TLS port</source>
        <translation>Порт TLS</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="185" />
        <location filename="../agentsimulator.cpp" line="199" />
        <location filename="../agentsimulator.cpp" line="214" />
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="186" />
        <source>PEM certificate file</source>
        <translation>PEM-файл сертификата</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="191" />
        <source>Server certificate (PEM)</source>
        <translation>Сертификат сервера (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="196" />
        <source>Server certificate</source>
        <translation>Сертификат сервера</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="200" />
        <source>PEM private key file</source>
        <translation>PEM-файл закрытого ключа</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="205" />
        <source>Server private key (PEM)</source>
        <translation>Закрытый ключ сервера (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="210" />
        <source>Server key</source>
        <translation>Ключ сервера</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211" />
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Пакет CA (PEM) для проверки сертификатов клиентов</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221" />
        <source>Client CA bundle (PEM)</source>
        <translation>Пакет CA клиентов (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226" />
        <source>Client CA bundle</source>
        <translation>Пакет CA клиентов</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="228" />
        <source>Require a client certificate</source>
        <translation>Требовать сертификат клиента</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="232" />
        <location filename="../agentsimulator.cpp" line="314" />
        <source>Community</source>
        <translation>Сообщество</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="261" />
        <location filename="../agentsimulator.cpp" line="379" />
        <source>never</source>
        <translation>никогда</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="262" />
        <source>Drop every Nth request</source>
        <translation>Отбрасывать каждый N-й запрос</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="263" />
        <source>Send only half of each answer</source>
        <translation>Отправлять только половину каждого ответа</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264" />
        <source>Trap hooks</source>
        <translation>Хуки trap</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="265" />
        <source>Trap on GET</source>
        <translation>Trap при GET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="266" />
        <source>Trap on SET</source>
        <translation>Trap при SET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1160" />
        <source>Hook: trap on %1 sent</source>
        <translation>Хук: trap при %1 отправлен</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1168" />
        <source>Hook: trap on %1 failed: %2</source>
        <translation>Хук: trap при %1 не отправлен: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264" />
        <source>Faults</source>
        <translation>Сбои</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278" />
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="285" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Закрытие этого окна останавливает агент и освобождает порты.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="311" />
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316" />
        <source>USM user</source>
        <translation>Пользователь USM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="318" />
        <source>noAuthNoPriv</source>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319" />
        <source>authNoPriv</source>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320" />
        <source>authPriv</source>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="321" />
        <source>Security level</source>
        <translation>Уровень безопасности</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323" />
        <source>coldStart</source>
        <translation>coldStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="324" />
        <source>warmStart</source>
        <translation>warmStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="325" />
        <source>linkDown</source>
        <translation>linkDown</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="326" />
        <source>linkUp</source>
        <translation>linkUp</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="327" />
        <source>authenticationFailure</source>
        <translation>authenticationFailure</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="328" />
        <source>egpNeighborLoss</source>
        <translation>egpNeighborLoss</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="329" />
        <source>Custom</source>
        <translation>Пользовательский</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="330" />
        <source>Notification</source>
        <translation>Уведомление</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="332" />
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>Числовой OID в точечной нотации или имя из загруженных MIB-модулей.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="334" />
        <source>Trap OID</source>
        <translation>OID ловушки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="337" />
        <source>Specific code (v1 custom)</source>
        <translation>Специальный код (пользовательский v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339" />
        <source>empty: the library's default enterprise</source>
        <translation>пусто: enterprise библиотеки по умолчанию</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="341" />
        <source>Enterprise OID (v1)</source>
        <translation>Enterprise OID (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="342" />
        <source>Request acknowledgement (inform)</source>
        <translation>Подтверждение запроса (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="349" />
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>Один varbind на строку, OID=тип:значение. Типы: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. OID задаётся числом или именем из загруженных MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="354" />
        <source>Payload varbinds</source>
        <translation>Varbind'ы полезной нагрузки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="358" />
        <source>Count</source>
        <translation>Количество</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="122" />
        <location filename="../agentsimulator.cpp" line="373" />
        <source>to</source>
        <translation>до</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="124" />
        <source>Answer delay range</source>
        <translation>Диапазон задержки ответа</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="145" />
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="148" />
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="150" />
        <source>Ports</source>
        <translation>Порты</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="166" />
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="192" />
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Сертификаты (*.pem *.crt *.cer);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206" />
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Закрытые ключи (*.pem *.key);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="222" />
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Наборы сертификатов (*.pem *.crt *.cer);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="300" />
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="305" />
        <source>Destination</source>
        <translation>Назначение</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="375" />
        <source>Notification delay range</source>
        <translation>Диапазон задержки уведомлений</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="380" />
        <source>Drop every Nth notification</source>
        <translation>Отбрасывать каждое N-е уведомление</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381" />
        <location filename="../agentsimulator.cpp" line="1169" />
        <location filename="../agentsimulator.cpp" line="1255" />
        <source>Send</source>
        <translation>Отправить</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386" />
        <source>Sends traps</source>
        <translation>Отправляет трапы</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="444" />
        <source>Answers queries</source>
        <translation>Отвечает на запросы</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="518" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Не прослушивается: community не должен быть пустым (RFC 3584 ограничивает длину 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="525" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Не прослушивается: community занимает %1 байт в передаче, что превышает 255 по RFC 3584 (не-ASCII символы занимают более одного байта каждый).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="585" />
        <source>udp port %1</source>
        <translation>UDP-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="586" />
        <source>udp port %1: %2</source>
        <translation>UDP-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="590" />
        <source>tcp port %1</source>
        <translation>TCP-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="591" />
        <source>tcp port %1: %2</source>
        <translation>TCP-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="596" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>TLS-порт %1: TCP и TLS оба работают поверх TCP и не могут использовать один порт; назначьте одному из них другой порт</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="601" />
        <source>tls port %1</source>
        <translation>TLS-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="602" />
        <source>tls port %1: %2</source>
        <translation>TLS-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="607" />
        <source>udp6 port %1</source>
        <translation>UDP6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="608" />
        <source>udp6 port %1: %2</source>
        <translation>UDP6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="612" />
        <source>tcp6 port %1</source>
        <translation>TCP6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="613" />
        <source>tcp6 port %1: %2</source>
        <translation>TCP6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="621" />
        <source>tls6 port %1</source>
        <translation>TLS6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="622" />
        <source>tls6 port %1: %2</source>
        <translation>TLS6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="630" />
        <source>Not listening: no transport is enabled.</source>
        <translation>Не прослушивается: ни один транспорт не включён.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="643" />
        <source>Listening on %1, community "%2"</source>
        <translation>Прослушивание на %1, community "%2"</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="648" />
        <source>Listening on %1</source>
        <translation>Прослушивание на %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="650" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Не удаётся начать прослушивание на udp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="653" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Не удаётся начать прослушивание на tcp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="656" />
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Не удаётся начать прослушивание на tls:%1: порт занят TCP-слушателем</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="682" />
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Прослушивание не ведётся: диалог закрыт; порты освобождены.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702" />
        <source>certificate file not readable</source>
        <translation>файл сертификата недоступен для чтения</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="705" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>сертификат не является корректным сертификатом PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="709" />
        <source>key file not readable</source>
        <translation>файл ключа недоступен для чтения</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="721" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>ключ не читается как PEM-ключ (неверная парольная фраза?)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="731" />
        <source>client CA file not readable</source>
        <translation>файл клиентского CA недоступен для чтения</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="734" />
        <source>client CA file holds no PEM certificates</source>
        <translation>в файле клиентского CA нет сертификатов PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="744" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>для проверки клиентских сертификатов нужен набор клиентских CA</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="752" />
        <source>TLS listening on port %1</source>
        <translation>Прослушивание TLS на порту %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="773" />
        <source>TLS connection from %1:%2</source>
        <translation>TLS-подключение от %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="783" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="816" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Запросы: %1, с ответом: %2, отброшено: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="884" />
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: некорректный заголовок BER, соединение закрыто</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="886" />
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: не сообщение SNMP (тег %1, длина %2), соединение закрыто</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1015" />
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID ловушки %1 не является ни числовой точечной записью, ни именем в загруженных MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1025" />
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID предприятия %1 не является ни числовой точечной записью, ни именем в загруженных MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1048" />
        <source>The USM user %1 is not in the application's user table (USM Profiles).</source>
        <translation>Пользователь USM %1 отсутствует в таблице пользователей приложения (Профили USM).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1084" />
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>Строка полезной нагрузки %1 не соответствует формату OID=type:value.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1094" />
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID полезной нагрузки %1 не является ни числовой точечной записью, ни именем в загруженных MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1149" />
        <source>Inform request %1 acknowledged</source>
        <translation>Inform-запрос %1 подтверждён</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1152" />
        <source>Inform request %1 timed out</source>
        <translation>Inform-запрос %1: истёк тайм-аут</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1155" />
        <source>Inform request %1 could not be sent</source>
        <translation>Inform-запрос %1 не удалось отправить</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1178" />
        <source>Cannot send: %1</source>
        <translation>Не удалось отправить: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1186" />
        <source>Stop</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1196" />
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Серия завершена: отправлено %1, отброшено %2 из %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1207" />
        <source>Notification %1: dropped on purpose</source>
        <translation>Уведомление %1: отброшено намеренно</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1220" />
        <source>Notification %1: could not be built: %2</source>
        <translation>Уведомление %1: не удалось сформировать: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1222" />
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Серия прервана после отправки %1, отброшено %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1229" />
        <source>Notification %1: send failed: %2</source>
        <translation>Уведомление %1: ошибка отправки: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1235" />
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Уведомление %1 из %2: %3 отправлено на %4:%5</translation>
    </message>
    <message>
        <source>SNMP Trap Sender</source>
        <translation>Отправитель SNMP-ловушек</translation>
    </message>
    <message>
        <source>Saved presets</source>
        <translation>Сохранённые шаблоны</translation>
    </message>
    <message>
        <source>Saved presets do not store the community or passphrases.</source>
        <translation>Сохранённые шаблоны не хранят community и парольные фразы.</translation>
    </message>
    <message>
        <source>Preset name</source>
        <translation>Имя шаблона</translation>
    </message>
    <message>
        <source>Run Scenario…</source>
        <translation>Выполнить сценарий…</translation>
    </message>
    <message>
        <source>Run a deterministic simulator scenario JSON</source>
        <translation>Выполнить детерминированный JSON-сценарий симулятора</translation>
    </message>
    <message>
        <source>Select Simulator Scenario</source>
        <translation>Выбрать сценарий симулятора</translation>
    </message>
    <message>
        <source>Scenario JSON (*.json)</source>
        <translation>Сценарий JSON (*.json)</translation>
    </message>
    <message>
        <source>Running scenario %1</source>
        <translation>Выполнение сценария %1</translation>
    </message>
    <message>
        <source>Could not start scenario: %1</source>
        <translation>Не удалось запустить сценарий: %1</translation>
    </message>
    <message>
        <source>Scenario timed out.</source>
        <translation>Время выполнения сценария истекло.</translation>
    </message>
    <message>
        <source>Scenario finished with status %1</source>
        <translation>Сценарий завершён со статусом %1</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="107" />
        <source>Expand</source>
        <translation>Развернуть</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="110" />
        <source>Collapse</source>
        <translation>Свернуть</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="113" />
        <source>Find</source>
        <translation>Найти</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="469" />
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="503" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Добавить агента(ов) в список профилей</translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1312" />
        <source>Aborted: %n device(s) found</source>
        <translation><numerusform>Прервано: найдено %n устройство</numerusform><numerusform>Прервано: найдено %n устройства</numerusform><numerusform>Прервано: найдено %n устройств</numerusform></translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1313" />
        <source>Finished: %n device(s) found</source>
        <translation><numerusform>Завершено: найдено %n устройство</numerusform><numerusform>Завершено: найдено %n устройства</numerusform><numerusform>Завершено: найдено %n устройств</numerusform></translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1315" />
        <source>; %1 of %2 passes not sent (see Log)</source>
        <translation>; %1 из %2 проходов не отправлено (см. журнал)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1329" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1410" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1411" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Выберите допустимый профиль агента перед началом обнаружения</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1460" />
        <source>"From" address</source>
        <translation>Адрес "От"</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1461" />
        <location filename="../discovery.cpp" line="1474" />
        <source>Invalid Address: %1</source>
        <translation>Неверный адрес: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1473" />
        <source>"To" address</source>
        <translation>Адрес "До"</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1488" />
        <source>IP version mismatch</source>
        <translation>Несовпадение версий IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1489" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Несовпадение версии IP-адресов: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1502" />
        <location filename="../discovery.cpp" line="1528" />
        <source>IP transport</source>
        <translation>IP-транспорт</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1503" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан IPv4-адрес, но транспорт недоступен (см. меню "Параметры" -&gt; "Настройки" -&gt; "Транспорт")</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1517" />
        <location filename="../discovery.cpp" line="1555" />
        <source>Invalid address range</source>
        <translation>Неверный диапазон адресов</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1518" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>Адрес "До" должен быть больше адреса "От"</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1529" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан адрес IPv6, но транспорт недоступен (см. меню «Параметры» -&gt; «Настройки» -&gt; «Транспорт»)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1556" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>«Адрес до» должен быть больше «Адреса от», а диапазон не должен превышать 2^64 адресов</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1571" />
        <source>Discovery range too large</source>
        <translation>Диапазон обнаружения слишком велик</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1572" />
        <source>The selected range covers %1 addresses; the limit is %2. Narrow the range and try again.</source>
        <translation>Выбранный диапазон охватывает %1 адресов; предел — %2. Сузьте диапазон и повторите попытку.</translation>
    </message>
</context>
<context>
    <name>DiscoveryThread</name>
    <message>
        <location filename="../discovery.cpp" line="644" />
        <source>Discovery: no network socket could be opened (%1).</source>
        <translation>Обнаружение: не удалось открыть сетевой сокет (%1).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="647" />
        <source>Discovery could not start: no network socket could be opened.</source>
        <translation>Не удалось запустить обнаружение: не удалось открыть сетевой сокет.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="659" />
        <source>Discovery: pass not sent: %1</source>
        <translation>Обнаружение: проход не отправлен: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="661" />
        <source>Discovery: %1 of %2 requests could not be sent.</source>
        <translation>Обнаружение: не удалось отправить %1 из %2 запросов.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="666" />
        <source>Discovery: %1 requests went to addresses at which no device answered the address request.</source>
        <translation>Обнаружение: %1 запросов направлено на адреса, по которым ни одно устройство не ответило на запрос адреса.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="671" />
        <source>Discovery aborted: %1 of %2 passes completed.</source>
        <translation>Обнаружение прервано: выполнено %1 из %2 проходов.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="675" />
        <source>Discovery finished: %1 addresses per pass; %2 of %3 passes sent.</source>
        <translation>Обнаружение завершено: %1 адресов за проход; отправлено %2 из %3 проходов.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="740" />
        <source>the SNMPv3 engine identity is not known</source>
        <translation>идентификатор движка SNMPv3 неизвестен</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="763" />
        <source>the request could not be built</source>
        <translation>не удалось сформировать запрос</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="774" />
        <source>unsupported address</source>
        <translation>неподдерживаемый адрес</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="952" />
        <source>no device answered the address request</source>
        <translation>ни одно устройство не ответило на запрос адреса</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="953" />
        <source>nothing to send</source>
        <translation>нечего отправлять</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="960" />
        <source>Discovery: %1: %2 of %3 requests could not be sent (%4).</source>
        <translation>Обнаружение: %1: не удалось отправить %2 из %3 запросов (%4).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="997" />
        <source>Discovery: no %1 socket could be opened; that address family is skipped.</source>
        <translation>Обнаружение: не удалось открыть сокет %1; это семейство адресов пропускается.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="999" />
        <location filename="../discovery.cpp" line="1055" />
        <location filename="../discovery.cpp" line="1084" />
        <source>IPv4</source>
        <translation>IPv4</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="999" />
        <location filename="../discovery.cpp" line="1055" />
        <location filename="../discovery.cpp" line="1084" />
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1020" />
        <source>Discovery: the local IPv4 subnets hold more than %1 host addresses; the local broadcast address is used instead.</source>
        <translation>Обнаружение: в локальных подсетях IPv4 более %1 адресов узлов; вместо этого используется локальный широковещательный адрес.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1027" />
        <source>Discovery: no eligible local IPv4 subnet was found; the local broadcast address is used instead.</source>
        <translation>Обнаружение: подходящая локальная подсеть IPv4 не найдена; вместо этого используется локальный широковещательный адрес.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1032" />
        <source>Discovery: no eligible IPv6 interface was found; IPv6 is skipped.</source>
        <translation>Обнаружение: подходящий интерфейс IPv6 не найден; IPv6 пропускается.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1202" />
        <source>Discovery: %1: no SNMPv3 agent answered the discovery probe.</source>
        <translation>Обнаружение: %1: ни один агент SNMPv3 не ответил на пробный запрос обнаружения.</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16" />
        <source>Find Text</source>
        <translation>Поиск текста</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54" />
        <source>F&amp;ind:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;С учетом регистра</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120" />
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174" />
        <source>&amp;Find Next</source>
        <translation>&amp;Найти далее</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16" />
        <source>Go to Line</source>
        <translation>Перейти к строке</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37" />
        <source>&amp;Line:</source>
        <translation>&amp;Строка:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112" />
        <source>&amp;Go to</source>
        <translation>&amp;Перейти</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100" />
        <source>&amp;Cancel</source>
        <translation>&amp;Отмена</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="35" />
        <source>Getting started</source>
        <translation>Начало работы</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="36" />
        <location filename="../manualhelp.cpp" line="37" />
        <location filename="../manualhelp.cpp" line="38" />
        <location filename="../manualhelp.cpp" line="39" />
        <location filename="../manualhelp.cpp" line="40" />
        <location filename="../manualhelp.cpp" line="41" />
        <location filename="../manualhelp.cpp" line="42" />
        <location filename="../manualhelp.cpp" line="43" />
        <location filename="../manualhelp.cpp" line="44" />
        <location filename="../manualhelp.cpp" line="45" />
        <location filename="../manualhelp.cpp" line="46" />
        <location filename="../manualhelp.cpp" line="47" />
        <location filename="../manualhelp.cpp" line="48" />
        <location filename="../manualhelp.cpp" line="49" />
        <source>How to</source>
        <translation>Инструкции</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="50" />
        <location filename="../manualhelp.cpp" line="51" />
        <location filename="../manualhelp.cpp" line="52" />
        <location filename="../manualhelp.cpp" line="53" />
        <source>Reference</source>
        <translation>Справочник</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="54" />
        <source>Troubleshooting</source>
        <translation>Устранение неполадок</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="55" />
        <source>Terminology</source>
        <translation>Терминология</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45" />
        <source>Raw bytes</source>
        <translation>Необработанные байты</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47" />
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Байты, отправленные агентом, в виде шестнадцатеричной сетки</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322" />
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450" />
        <source>(no octets)</source>
        <translation>(нет октетов)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114" />
        <source>Remote SNMP Agent</source>
        <translation>Удалённый SNMP-агент</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295" />
        <source>Query Results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442" />
        <source>Verification log</source>
        <translation>Журнал проверки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>сек.</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Использовать пробный пакет для SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Использовать настройки из профиля SNMP-агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661" />
        <source>Scan range</source>
        <translation>Диапазон сканирования</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736" />
        <source>To address</source>
        <translation>До адреса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747" />
        <source>From address</source>
        <translation>От адреса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783" />
        <source>Local subnet(s)</source>
        <translation>Локальные подсети</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="803" />
        <source>IP networks</source>
        <translation>IP-сети</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="826" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="831" />
        <source>Address/Port</source>
        <translation>Адрес/порт</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="836" />
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="846" />
        <source>Contact Person</source>
        <translation>Контактное лицо</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="851" />
        <source>System Location</source>
        <translation>Местоположение системы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="856" />
        <source>System Description</source>
        <translation>Описание системы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="873" />
        <source>Abort</source>
        <translation>Прервать</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="890" />
        <source>Scan</source>
        <translation>Сканировать</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — SNMP MIB-браузер</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - SNMP MIB-браузер</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67" />
        <location filename="../mainw.ui" line="218" />
        <source>MIB tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185" />
        <location filename="../mainw.ui" line="188" />
        <source>SNMP agent settings</source>
        <translation>Настройки SNMP-агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261" />
        <source>Object details</source>
        <translation>Сведения об объекте</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315" />
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358" />
        <source>Loaded MIB module</source>
        <translation>Загруженный модуль MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533" />
        <source>Timeout per protocol version</source>
        <translation>Таймаут для каждой версии протокола</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628" />
        <location filename="../mainw.ui" line="631" />
        <source>Discovery agent settings</source>
        <translation>Настройки агента обнаружения</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="793" />
        <source>-&gt; own IPv4 subnets / FF02::1</source>
        <translation>-&gt; собственные подсети IPv4 / FF02::1</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="841" />
        <source>Uptime</source>
        <translation>Время работы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="915" />
        <source>Trap Receiver</source>
        <translation>Приёмник ловушек</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="958" />
        <source>Trap log</source>
        <translation>Журнал ловушек</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="979" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="984" />
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="989" />
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="994" />
        <source>Timestamp</source>
        <translation>Метка времени</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="999" />
        <source>Notification Type</source>
        <translation>Тип уведомления</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1004" />
        <source>Message Type</source>
        <translation>Тип сообщения</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1009" />
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1014" />
        <source>Agent Address</source>
        <translation>Адрес агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1019" />
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1350" />
        <source>&amp;Settings</source>
        <translation>&amp;Настройки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1357" />
        <source>&amp;Language</source>
        <translation>&amp;Язык</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1362" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Закладки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1369" />
        <source>Po&amp;lls</source>
        <translation>О&amp;просы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1400" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Новый модуль MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1415" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Открыть модуль MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1430" />
        <source>&amp;Save</source>
        <translation>&amp;Сохранить</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1445" />
        <source>Save &amp;As…</source>
        <translation>Сохранить &amp;как…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1460" />
        <source>Export &amp;Traps…</source>
        <translation>Экспорт &amp;ловушек…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1505" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;О программе SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1516" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Перезагрузить индекс MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1519" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1522" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Перечитать пути поиска MIB и перестроить дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1527" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Импорт MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1530" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1533" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Скопировать MIB-файлы производителя в библиотеку и загрузить их</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1538" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Библиотека MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1541" />
        <source>List every indexed MIB module</source>
        <translation>Перечислить все индексированные модули MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1546" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Проверить синтаксис</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1549" />
        <source>Run the structural checks and list every finding</source>
        <translation>Выполнить структурные проверки и перечислить все найденные проблемы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1554" />
        <source>&amp;Format Document</source>
        <translation>&amp;Форматировать документ</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1557" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Привести отступы модуля к виду, заданному в RFC</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1566" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Проверить синтаксис MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1569" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1574" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Извлечь модуль MIB из RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1579" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Профили агентов…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1584" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1589" />
        <source>MIB M&amp;odules</source>
        <translation>М&amp;одули MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1594" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1599" />
        <source>&amp;Discovery</source>
        <translation>О&amp;бнаружение</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1604" />
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Приёмник Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1609" />
        <source>&amp;Log</source>
        <translation>&amp;Журнал</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1629" />
        <source>&amp;Polls</source>
        <translation>&amp;Опросы</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1644" />
        <source>E&amp;xpand All</source>
        <translation>Раз&amp;вернуть все</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1649" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Свернуть все</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1654" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Горячие клавиши</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1664" />
        <source>About &amp;Qt</source>
        <translation>О &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1669" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Профили &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1687" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Параметры…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1692" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Перейти к строке…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1707" />
        <source>Find in Results</source>
        <translation>Найти в результатах</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1710" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1719" />
        <source>&amp;Find…</source>
        <translation>&amp;Найти…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1731" />
        <source>&amp;Replace…</source>
        <translation>&amp;Заменить…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1739" />
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1742" />
        <source>Find Next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1758" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Несколько привязок переменных…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1766" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Остановить обход</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1050" />
        <source>Trap content</source>
        <translation>Содержимое Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1096" />
        <source>Trap info</source>
        <translation>Сведения о Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1132" />
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1170" />
        <source>Enable SNMP stack logging</source>
        <translation>Включить журналирование стека SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1183" />
        <source>Logging levels</source>
        <translation>Уровни журналирования</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1204" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1217" />
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1230" />
        <source>Event</source>
        <translation>Событие</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1243" />
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1256" />
        <source>Debug</source>
        <translation>Отладка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1306" />
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1318" />
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1333" />
        <source>&amp;Operations</source>
        <translation>&amp;Операции</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1376" />
        <source>&amp;Help</source>
        <translation>&amp;Справка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1338" />
        <source>&amp;Tools</source>
        <translation>&amp;Инструменты</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1295" />
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1403" />
        <source>New</source>
        <translation>Создать</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1406" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1418" />
        <source>Open</source>
        <translation>Открыть</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1421" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1433" />
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1436" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1448" />
        <source>Save As</source>
        <translation>Сохранить как</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1463" />
        <source>Export Traps</source>
        <translation>Экспорт ловушек</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1475" />
        <source>Export &amp;Query Results…</source>
        <translation>Экспорт &amp;результатов запроса…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1478" />
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1490" />
        <source>E&amp;xit</source>
        <translation>В&amp;ыход</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1493" />
        <source>Exit</source>
        <translation>Выход</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1508" />
        <source>About</source>
        <translation>О программе</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1614" />
        <source>&amp;Watches</source>
        <translation>&amp;Наблюдения</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1619" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Добавить этот OID в закладки…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1624" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Управление закладками…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1634" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Создать опрос…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1639" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Управление опросами…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1659" />
        <source>&amp;Manual</source>
        <translation>&amp;Руководство</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1674" />
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Симулятор агента SnmpB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1682" />
        <source>Listen for &amp;Traps</source>
        <translation>Прослушивать &amp;ловушки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1704" />
        <source>Find in Res&amp;ults…</source>
        <translation>Найти в резу&amp;льтатах…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1734" />
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1695" />
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1722" />
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1745" />
        <source>Find next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1748" />
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1769" />
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1753" />
        <source>Go to &amp;OID…</source>
        <translation>Перейти к &amp;OID…</translation>
    </message>
    <message>
        <source>Trap Sende&amp;r…</source>
        <translation>&amp;Отправитель ловушек…</translation>
    </message>
    <message>
        <source>Severity</source>
        <translation>Важность</translation>
    </message>
    <message>
        <source>Acknowledged</source>
        <translation>Подтверждено</translation>
    </message>
    <message>
        <source>Filter traps by text, address, OID or varbind</source>
        <translation>Фильтр ловушек по тексту, адресу, OID или varbind</translation>
    </message>

    <message>
        <source>Take Device S&amp;napshot…</source>
        <translation>Со&amp;здать снимок устройства…</translation>
    </message>
    <message>
        <source>&amp;Compare Snapshots…</source>
        <translation>Ср&amp;авнить снимки…</translation>
    </message>
    </context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="218" />
        <source>SnmpB Manual</source>
        <translation>Руководство SnmpB</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="235" />
        <source>Back</source>
        <translation>Назад</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="242" />
        <source>Go back one page</source>
        <translation>Перейти на одну страницу назад</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="248" />
        <source>Forward</source>
        <translation>Вперёд</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="252" />
        <source>Go forward one page</source>
        <translation>Перейти на одну страницу вперёд</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="312" />
        <source>Contents</source>
        <translation>Содержание</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16" />
        <source>Node</source>
        <translation>Узел</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17" />
        <source>Scalar</source>
        <translation>Скаляр</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18" />
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19" />
        <source>Row</source>
        <translation>Строка</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20" />
        <source>Column</source>
        <translation>Столбец</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21" />
        <source>Notification</source>
        <translation>Уведомление</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22" />
        <source>Group</source>
        <translation>Группа</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23" />
        <source>Notification group</source>
        <translation>Группа уведомлений</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24" />
        <source>Compliance</source>
        <translation>Соответствие</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25" />
        <source>Capabilities</source>
        <translation>Возможности</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26" />
        <source>Module identity</source>
        <translation>Идентификация модуля</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="37" />
        <source>OBJECT-TYPE</source>
        <translation>OBJECT-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="38" />
        <source>OBJECT-IDENTITY</source>
        <translation>OBJECT-IDENTITY</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="39" />
        <source>MODULE-IDENTITY</source>
        <translation>MODULE-IDENTITY</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="40" />
        <source>NOTIFICATION-TYPE</source>
        <translation>NOTIFICATION-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="41" />
        <source>TRAP-TYPE</source>
        <translation>TRAP-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="42" />
        <source>OBJECT-GROUP</source>
        <translation>OBJECT-GROUP</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="43" />
        <source>NOTIFICATION-GROUP</source>
        <translation>NOTIFICATION-GROUP</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="44" />
        <source>MODULE-COMPLIANCE</source>
        <translation>MODULE-COMPLIANCE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="45" />
        <source>AGENT-CAPABILITIES</source>
        <translation>AGENT-CAPABILITIES</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="46" />
        <location filename="../mibdescribe.cpp" line="59" />
        <source>OBJECT IDENTIFIER</source>
        <translation>OBJECT IDENTIFIER</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="57" />
        <location filename="../mibdescribe.cpp" line="62" />
        <source>INTEGER</source>
        <translation>INTEGER</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="58" />
        <source>OCTET STRING</source>
        <translation>OCTET STRING</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="60" />
        <source>Unsigned32</source>
        <translation>Unsigned32</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="61" />
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="63" />
        <source>BITS</source>
        <translation>BITS</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="96" />
        <source>current</source>
        <translation>current</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97" />
        <source>deprecated</source>
        <translation>deprecated</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98" />
        <source>mandatory</source>
        <translation>mandatory</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99" />
        <source>optional</source>
        <translation>optional</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100" />
        <source>obsolete</source>
        <translation>obsolete</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <location filename="../mibeditor.cpp" line="415" />
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="417" />
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="674" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Открыть файл MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="675" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удалось открыть файл %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="695" />
        <source>Open File</source>
        <translation>Открыть файл</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="769" />
        <location filename="../mibeditor.cpp" line="779" />
        <location filename="../mibeditor.cpp" line="799" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Сохранить файл MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="820" />
        <source>Error </source>
        <translation>Ошибка </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="826" />
        <source>Warning </source>
        <translation>Предупреждение </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="834" />
        <source>Info </source>
        <translation>Информация </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="848" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(уровень %1), строка %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="33" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="135" />
        <location filename="../mibeditor.cpp" line="367" />
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="181" />
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="192" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="197" />
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="202" />
        <source>&amp;Undo</source>
        <translation>&amp;Отменить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="206" />
        <source>&amp;Redo</source>
        <translation>&amp;Повторить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="212" />
        <source>Cu&amp;t</source>
        <translation>Выреза&amp;ть</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="216" />
        <source>&amp;Copy</source>
        <translation>&amp;Копировать</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="220" />
        <source>&amp;Paste</source>
        <translation>&amp;Вставить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="242" />
        <source>Toggle &amp;Comment</source>
        <translation>Переключить &amp;комментарий</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="244" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Дублировать строку</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="246" />
        <source>De&amp;lete Line</source>
        <translation>Уда&amp;лить строку</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="248" />
        <source>Move Line &amp;Up</source>
        <translation>Переместить строку &amp;вверх</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="250" />
        <source>Move Line Do&amp;wn</source>
        <translation>Переместить строку &amp;вниз</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="252" />
        <source>&amp;Indent</source>
        <translation>&amp;Отступ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="254" />
        <source>Unin&amp;dent</source>
        <translation>Убрать &amp;отступ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="268" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Дополнить символ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="273" />
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="276" />
        <source>Zoom &amp;In</source>
        <translation>&amp;Увеличить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="277" />
        <source>Zoom &amp;Out</source>
        <translation>У&amp;меньшить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Сбросить масштаб</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="279" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Перенос слов</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="289" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="343" />
        <location filename="../mibeditor.cpp" line="363" />
        <source>Untitled</source>
        <translation>Без имени</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="350" />
        <source> [read-only]</source>
        <translation> [только для чтения]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="355" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="368" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 содержит несохранённые изменения.

Сохранить их перед закрытием?</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="410" />
        <source>UNTITLED-MIB</source>
        <translation>UNTITLED-MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="591" />
        <source>Replace All</source>
        <translation>Заменить все</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="592" />
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>«Заменить все» не может работать в обратном направлении, если текст замены содержит искомый текст: она будет продолжать находить только что вставленный текст. Выполните поиск вперёд или используйте замену, не содержащую искомый текст.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="722" />
        <source>The MIB text could not be written.</source>
        <translation>Не удалось записать текст MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="770" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 доступен только для чтения.

Вместо этого сохраните копию в свою коллекцию MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="780" />
        <location filename="../mibeditor.cpp" line="800" />
        <source>Cannot save file %1: %2</source>
        <translation>Не удалось сохранить файл %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="791" />
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="844" />
        <source>(level %1), line %2: %3</source>
        <translation>(уровень %1), строка %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="862" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Сначала сохраните модуль: проверка читает файл с диска.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="872" />
        <source>Starting MIB verification…</source>
        <translation>Запуск проверки MIB…</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="50" />
        <source>The MIB verifier could not complete its check.</source>
        <translation>Верификатор MIB не смог завершить проверку.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="59" />
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>Верификатор MIB вернул нечитаемый результат.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="73" />
        <source>The MIB compiler produced no module from this file.</source>
        <translation>Компилятор MIB не создал модуль из этого файла.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="882" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Проверка завершена. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="883" />
        <source>%n errors</source>
        <translation>
            <numerusform>%n ошибка</numerusform>
            <numerusform>%n ошибки</numerusform>
            <numerusform>%n ошибок</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="884" />
        <source>%n warnings</source>
        <translation>
            <numerusform>%n предупреждение</numerusform>
            <numerusform>%n предупреждения</numerusform>
            <numerusform>%n предупреждений</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="885" />
        <source>%n infos</source>
        <translation>
            <numerusform>%n сообщение</numerusform>
            <numerusform>%n сообщения</numerusform>
            <numerusform>%n сообщений</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="994" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1036" />
        <source>Lint: no problems</source>
        <translation>Lint: проблем нет</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1037" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Структурные проверки: фигурные скобки, строки, IMPORTS, родительские OID, значения ключевых слов. «Проверить MIB» запускает настоящий компилятор для сохранённого файла.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1043" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n примечание -- нажмите F7 для вывода списка.</numerusform>
            <numerusform>%n примечания/примечаний -- нажмите F7 для вывода списка.</numerusform>
            <numerusform>%n примечаний -- нажмите F7 для вывода списка.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1048" />
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n проблема</numerusform>
            <numerusform>Lint: %n проблемы</numerusform>
            <numerusform>Lint: %n проблем</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1058" />
        <source>First: line %1 — %2</source>
        <translation>Первое: строка %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1071" />
        <source>Syntax check: no problems found.</source>
        <translation>Проверка синтаксиса: проблем не найдено.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1073" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Только структурные проверки. «Проверить MIB» компилирует сохранённый файл с помощью net-snmp для получения окончательного ответа.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1088" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1093" />
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1097" />
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1102" />
        <source>%1, line %2: %3</source>
        <translation>%1, строка %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1112" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 ошибок, %2 предупреждений, %3 сообщений</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1157" />
        <source>Open RFC file</source>
        <translation>Открыть файл RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1158" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Файлы RFC (*.txt);;Все файлы (*.*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1165" />
        <location filename="../mibeditor.cpp" line="1181" />
        <location filename="../mibeditor.cpp" line="1189" />
        <location filename="../mibeditor.cpp" line="1223" />
        <location filename="../mibeditor.cpp" line="1242" />
        <location filename="../mibeditor.cpp" line="1270" />
        <location filename="../mibeditor.cpp" line="1397" />
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: извлечение MIB из RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1166" />
        <source>Cannot read file %1: %2
</source>
        <translation>Не удалось прочитать файл %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1177" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Выберите папку назначения для модулей MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1182" />
        <source>No directory selected. Aborting.
</source>
        <translation>Каталог не выбран. Отмена.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1190" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>У этого пользователя нет прав на запись в каталог. Отмена.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1224" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Не удалось создать файл %1: %2. Отмена.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1243" />
        <source>The file %1 already exists.
</source>
        <translation>Файл %1 уже существует.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1245" />
        <source>Overwrite</source>
        <translation>Перезаписать</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1247" />
        <source>Skip</source>
        <translation>Пропустить</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1271" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Не удалось создать файл %1: %2. Пропуск.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1399" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Извлечён %n MIB-модуль. Созданы следующие MIB-модули: %1</numerusform>
            <numerusform>Извлечено %n MIB-модуля. Созданы следующие MIB-модули: %1</numerusform>
            <numerusform>Извлечено %n MIB-модулей. Созданы следующие MIB-модули: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1417" />
        <source>Line: %1, Col: %2</source>
        <translation>Строка: %1, столбец: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="98"/>
        <source>Group name:</source>
        <translation>Имя группы:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="46" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="56" />
        <source>Import MIB Files</source>
        <translation>Импорт файлов MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="63" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Выберите файлы MIB, поставляемые производителем. У каждого файла определяется объявленное имя модуля; файл копируется в вашу коллекцию MIB (или используется на месте), индексируется и компилируется. Недостающие импорты сообщаются до загрузки.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="75" />
        <source>Add Files…</source>
        <translation>Добавить файлы…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="77" />
        <source>Add Folder…</source>
        <translation>Добавить папку…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="79" />
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="87" />
        <source>Where the files go:</source>
        <translation>Куда помещать файлы:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="94" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Копировать в мою коллекцию MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="98" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Использовать файлы на месте (добавляет их папку в путь поиска MIB)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="111" />
        <source>Cancel</source>
        <translation>Отмена</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113" />
        <source>Import</source>
        <translation>Импорт</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="133" />
        <source>Add MIB Files</source>
        <translation>Добавить файлы MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="141" />
        <source>Add MIB Folder</source>
        <translation>Добавить папку MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="183" />
        <source>Not a MIB file: %1</source>
        <translation>Не является файлом MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="214" />
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>Выбран %n файл</numerusform>
            <numerusform>Выбрано %n файла</numerusform>
            <numerusform>Выбрано %n файлов</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="219" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>Будет пропущен %n файл (не MIB)</numerusform>
            <numerusform>Будет пропущено %n файла (не MIB)</numerusform>
            <numerusform>Будет пропущено %n файлов (не MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="221" />
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>Импортировать %n модуль</numerusform>
            <numerusform>Импортировать %n модуля</numerusform>
            <numerusform>Импортировать %n модулей</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="234" />
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="235" />
        <source>skipped — %1</source>
        <translation>пропущен — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="250" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 уже существует в вашей коллекции MIB.

Заменить?</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="254" />
        <source>Import MIB</source>
        <translation>Импорт MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="266" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>оставлена копия, уже имеющаяся в коллекции (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="286" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — не удалось скопировать в %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="287" />
        <source>failed — cannot copy to %1</source>
        <translation>сбой — не удалось скопировать в %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="305" />
        <source>imported as %1</source>
        <translation>импортирован как %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="363" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>Прочитано файлов: %1, импортировано модулей: %2, ошибок: %3, перекрыто: %4</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="373" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 файл(ов))</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="380" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Перекрыт копией, расположенной раньше в пути поиска MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="399" />
        <source>Import MIB — Result</source>
        <translation>Импорт MIB — результат</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="453" />
        <source>Missing Imports</source>
        <translation>Отсутствующие импорты</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="413" />
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="414" />
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="455" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Эти модули импортированы, но отсутствуют в библиотеке MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="457" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Модуль, импортирующий отсутствующий модуль, не может быть скомпилирован. Найдите файл производителя, в котором он определён, или проигнорируйте это и загрузите модуль позже.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="461" />
        <source>Locate…</source>
        <translation>Найти…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="462" />
        <source>Ignore</source>
        <translation>Игнорировать</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="470" />
        <source>Locate Missing MIB Modules</source>
        <translation>Поиск отсутствующих модулей MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="431" />
        <source>Imported but failed to compile:</source>
        <translation>Импортированы, но не скомпилированы:</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="99" />
        <source>Filter by module, file or path…</source>
        <translation>Фильтр по модулю, файлу или пути…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="102" />
        <source>Loaded only</source>
        <translation>Только загруженные</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Language</source>
        <translation>Язык</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Revision</source>
        <translation>Ревизия</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="121" />
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="146" />
        <source>New…</source>
        <translation>Создать…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="147" />
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Создать новый модуль MIB в редакторе MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="148" />
        <source>Import…</source>
        <translation>Импорт…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="149" />
        <source>Add MIB files to the library</source>
        <translation>Добавить файлы MIB в библиотеку</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="150" />
        <source>Load</source>
        <translation>Загрузить</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="151" />
        <source>Compile the module and load it again at every start</source>
        <translation>Компилировать модуль и загружать его при каждом запуске</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="152" />
        <source>Unload</source>
        <translation>Выгрузить</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="153" />
        <source>Remove the module from the loaded set</source>
        <translation>Убрать модуль из набора загруженных модулей</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="154" />
        <source>Edit</source>
        <translation>Редактировать</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="155" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Открыть файл модуля в редакторе MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="159" />
        <source>Show in Folder</source>
        <translation>Показать в папке</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="160" />
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Открыть папку с этим файлом в системном файловом менеджере</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="162" />
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="163" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Переместить файл в корзину и выгрузить модуль</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="235" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="244" />
        <source>Shadowed</source>
        <translation>Перекрыт</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="249" />
        <source>Not loaded</source>
        <translation>Не загружен</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="254" />
        <source>Loaded</source>
        <translation>Загружен</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="259" />
        <source>Loaded (dependency)</source>
        <translation>Загружен (как зависимость)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="264" />
        <source>Pending</source>
        <translation>Ожидает</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="268" />
        <source>Not a MIB</source>
        <translation>Не MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="272" />
        <source>Available</source>
        <translation>Доступен</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="327" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Не используется: модуль уже определён в %1, который расположен раньше по пути поиска MIB.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="364" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>Проиндексировано модулей: %1, загружено: %2, с ошибками: %3</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="369" />
        <source> · %1 shadowed</source>
        <translation> · перекрыто: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="371" />
        <source> · %1 MIB paths</source>
        <translation> · путей MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="373" />
        <source> · collection: %1</source>
        <translation> · коллекция: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="378" />
        <source>MIB collection: %1</source>
        <translation>Коллекция MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="381" />
        <source>%1 MIB search paths:</source>
        <translation>Пути поиска MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="475" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Язык:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="477" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Последняя редакция:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="478" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Размер:&lt;/b&gt; %1 байт</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="480" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Перекрыт:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(не используется)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="483" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Ошибка:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="485" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Не загружено:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="505" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Отсутствуют импорты: %1. Модуль не скомпилируется, пока они не появятся в библиотеке; используйте «Импорт», чтобы добавить их.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="526" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Загрузите модуль, чтобы прочитать его DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="565" />
        <source>Edit MIB</source>
        <translation>Редактировать MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="566" />
        <source>The file does not exist any more:
%1</source>
        <translation>Файл больше не существует:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="599" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>%n модуль уже загружается при каждом запуске.</numerusform>
            <numerusform>%n модуля уже загружаются при каждом запуске.</numerusform>
            <numerusform>%n модулей уже загружаются при каждом запуске.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="631" />
        <source>%1 (required by %2)</source>
        <translation>%1 (требуется в %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="637" />
        <source>Unload MIB</source>
        <translation>Выгрузить MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="638" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Сначала выгрузите модули, которые его импортируют.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="692" />
        <location filename="../miblibrary.cpp" line="721" />
        <location filename="../miblibrary.cpp" line="743" />
        <source>Delete MIB</source>
        <translation>Удалить MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="693" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Эти модули отсутствуют в вашей коллекции MIB, поэтому их файлы не затрагиваются:

%1

Используйте «Выгрузить», чтобы остановить компиляцию модуля, или «Импорт», чтобы добавить копию — файл в вашей коллекции перекрывает встроенный файл с тем же именем модуля.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="711" />
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Переместить %n файл модуля в корзину?</numerusform>
            <numerusform>Переместить %n файла модулей в корзину?</numerusform>
            <numerusform>Переместить %n файлов модулей в корзину?</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="717" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Эти модули импортируют то, что вы удаляете:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="744" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Эти файлы не удалось переместить в корзину:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="375" />
        <source> · including subfolders</source>
        <translation> · включая вложенные папки</translation>
    </message>
    <message>
        <source>Repair…</source>
        <translation>Исправить…</translation>
    </message>
    <message>
        <source>Repair underscores, odd comment dashes and nested comment openers in a copy of the selected MIB</source>
        <translation>Исправить подчёркивания, нечётные последовательности дефисов и вложенные открывающие комментарии в копии выбранного MIB</translation>
    </message>
    <message>
        <source>Loaded (repaired)</source>
        <translation>Загружен (исправлен)</translation>
    </message>
    <message>
        <source>Repaired</source>
        <translation>Исправлен</translation>
    </message>
    <message>
        <source>No repair was needed for %1.</source>
        <translation>Для %1 исправления не требовались.</translation>
    </message>
    <message>
        <source>Repair MIB</source>
        <translation>Исправить MIB</translation>
    </message>
    <message>
        <source>Could not read %1: %2</source>
        <translation>Не удалось прочитать %1: %2</translation>
    </message>
    <message>
        <source>Apply the following repairs to a copy of %1? The original file is left untouched.

%2</source>
        <translation>Применить следующие исправления к копии %1? Исходный файл не изменяется.

%2</translation>
    </message>
    <message>
        <source>Could not back up %1 to %2</source>
        <translation>Не удалось создать резервную копию %1 в %2</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <source>%1 repaired and saved as %2.</source>
        <translation>%1 исправлен и сохранён как %2.</translation>
    </message>
    <message>
        <source>Original backup: %1</source>
        <translation>Резервная копия оригинала: %1</translation>
    </message>
    <message>
        <source>Summary…</source>
        <translation>Сводка…</translation>
    </message>
    <message>
        <source>Show the MIB Modules summary</source>
        <translation>Показать сводку модулей MIB</translation>
    </message>
    <message>
        <source>Load MIBs…</source>
        <translation>Загрузить MIB…</translation>
    </message>
    <message>
        <source>Open MIB files and load them; files outside the collection are copied into it first</source>
        <translation>Открыть файлы MIB и загрузить их; файлы вне коллекции сначала копируются в неё</translation>
    </message>
    <message>
        <source>Load MIB Files</source>
        <translation>Загрузить файлы MIB</translation>
    </message>
    <message>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 уже существует в вашей коллекции MIB.

Заменить?</translation>
    </message>
    <message>
        <source>Could not copy %1</source>
        <translation>Не удалось скопировать %1</translation>
    </message>
    <message>
        <source>Loaded %1 module(s).</source>
        <translation>Загружено модулей: %1.</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="61" />
        <source>line %1: %2</source>
        <translation>строка %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="65" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ОШИБКА(%1) при загрузке %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="495" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Повторяем %n модуль перед остальными: компилятор читает его только в новом дереве.</numerusform>
            <numerusform>Повторяем %n модуля перед остальными: компилятор читает их только в новом дереве.</numerusform>
            <numerusform>Повторяем %n модулей перед остальными: компилятор читает их только в новом дереве.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="571" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ни один файл в путях поиска MIB не объявляет %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="573" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Компилятор MIB прочитал %1, но не создал для него модуль. Возможно, для этого MIB нужна другая версия net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="577" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 больше нет на диске. Удалите модуль или импортируйте файл заново.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="581" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Ошибка: `%1` не удается загрузить: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="720" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Неизвестный OID %1
Попытаться загрузить модуль MIB %2, в котором определён этот OID?</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="719" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Автоматическая загрузка MIB в SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="41" />
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="53" />
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Синтаксис:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="58" />
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="59" />
        <source>UInteger32</source>
        <translation>UInteger32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="60" />
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="61" />
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="62" />
        <source>Octet String</source>
        <translation>Octet String</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="63" />
        <source>Bits</source>
        <translation>Bits</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="64" />
        <source>Object Identifier</source>
        <translation>Object Identifier</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="65" />
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="66" />
        <source>Timeticks</source>
        <translation>Timeticks</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="67" />
        <source>IP address</source>
        <translation>IP address</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="68" />
        <source>Opaque</source>
        <translation>Opaque</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="85" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Значение:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="235" />
        <location filename="../mibselection.cpp" line="268" />
        <source>MIB Operation</source>
        <translation>Операция MIB</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="236" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Сначала выберите объект в дереве MIB или строку результата</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="419" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Диапазон:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="422" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="432" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ВНИМАНИЕ: объект недоступен для записи!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Открыть файл MIB</translation>
    </message>
    <message>
        <location filename="../mibtextedit.cpp" line="118" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удалось открыть файл %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="487" />
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="492" />
        <location filename="../mibview.cpp" line="760" />
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="494" />
        <location filename="../mibview.cpp" line="503" />
        <location filename="../mibview.cpp" line="512" />
        <source>Prompt for Instance…</source>
        <translation>Запросить экземпляр…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="510" />
        <location filename="../mibview.cpp" line="769" />
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="519" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="526" />
        <source>Multiple Varbinds…</source>
        <translation>Несколько varbinds…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="528" />
        <source>Add to Watches</source>
        <translation>Добавить в наблюдения</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="533" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Закрепить экземпляр этого объекта в списке наблюдения (скаляр читается одним GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="801" />
        <source>Edit MIB File</source>
        <translation>Изменить файл MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="804" />
        <source>Unload MIB</source>
        <translation>Выгрузить MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="802" />
        <source>Show MIB File in Folder</source>
        <translation>Показать файл MIB в папке</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="497" />
        <location filename="../mibview.cpp" line="506" />
        <location filename="../mibview.cpp" line="515" />
        <source>Select Instance</source>
        <translation>Выбрать экземпляр</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="501" />
        <location filename="../mibview.cpp" line="764" />
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="521" />
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="523" />
        <source>Table View</source>
        <translation>Табличный вид</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="746" />
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
    <message>
        <source>Send Trap…</source>
        <translation>Отправить ловушку…</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="892" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Дерево перестроено за %1 мс (%2 модулей скомпилировано за %3 мс).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Адрес агента пуст. Введите IP-адрес (например, 192.0.2.10) или DNS-имя (например, switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>«%1» — допустимое DNS-имя, но этот компьютер не может его разрешить. Проверьте написание или введите числовой адрес (например, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Адрес агента содержит пробел. IP-адрес или DNS-имя не может содержать пробелов.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>Адрес агента содержит «/». Порт задаётся в отдельном поле; удалите «/» и число после него.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>«%1» — недопустимый IPv4-адрес: каждая из четырёх частей должна быть числом от 0 до 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>«%1» не является ни IP-адресом, ни DNS-именем. DNS-имя состоит из букв, цифр, дефисов и знаков подчёркивания, разделённых точками (например, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="41" />
        <location filename="../objectdetails.cpp" line="55" />
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="42" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Скопировать числовой идентификатор объекта в буфер обмена</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="52" />
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="114" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="115" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="116" />
        <source>Also defined by</source>
        <translation>Также определено в</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="117" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118" />
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119" />
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120" />
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123" />
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124" />
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="129" />
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="140" />
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="156" />
        <source>Select an object in the MIB tree.</source>
        <translation>Выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="259" />
        <source>(unnamed node)</source>
        <translation>(узел без имени)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="311" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Определяется предложением INDEX строки, к которой относится этот столбец.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — выберите узел дерева или строку результата либо введите OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="25" />
        <source>OID to operate on</source>
        <translation>OID для операции</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="27" />
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Выполнить GET для экземпляра в поле OID (Enter)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="30" />
        <source>Next</source>
        <translation>Следующий</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31" />
        <source>GETNEXT the OID in the field</source>
        <translation>Выполнить GETNEXT для OID в поле</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="33" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34" />
        <source>GETBULK the OID in the field</source>
        <translation>Выполнить GETBULK для OID в поле</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="36" />
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37" />
        <source>Walk every instance at or below the OID</source>
        <translation>Обойти все экземпляры по данному OID и ниже</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="39" />
        <source>Set…</source>
        <translation>Установить…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="42" />
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Показать таблицу MIB, которой принадлежит этот OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="45" />
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46" />
        <source>Stop the running walk (Esc)</source>
        <translation>Остановить выполняемый обход (Esc)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="49" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <location filename="../pollpanel.cpp" line="299" />
        <source>&amp;New…</source>
        <translation>&amp;Создать…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="300" />
        <source>Create a new poll</source>
        <translation>Создать новый опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="301" />
        <source>&amp;Edit…</source>
        <translation>&amp;Изменить…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="302" />
        <source>Edit the selected poll</source>
        <translation>Изменить выбранный опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303" />
        <location filename="../pollpanel.cpp" line="487" />
        <location filename="../pollpanel.cpp" line="491" />
        <source>&amp;Start</source>
        <translation>&amp;Запуск</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="304" />
        <source>Run or pause the selected poll</source>
        <translation>Запустить или приостановить выбранный опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="305" />
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="306" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Удалить выбранный опрос (Delete)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="307" />
        <source>&amp;Export…</source>
        <translation>&amp;Экспорт…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="308" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Записать выборки выбранного опроса в файл CSV</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Status</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Interval</source>
        <translation>Интервал</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="314" />
        <location filename="../pollpanel.cpp" line="331" />
        <source>Series</source>
        <translation>Ряды</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320" />
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="331" />
        <source>Current</source>
        <translation>Текущее</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Min</source>
        <translation>Мин.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Average</source>
        <translation>Среднее</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Max</source>
        <translation>Макс.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="345" />
        <source>Poll statistics</source>
        <translation>Статистика опросов</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="422" />
        <source>No polls defined. Create one with New.</source>
        <translation>Опросы не заданы. Создайте опрос с помощью «Создать».</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="444" />
        <source>%1 polls restored from the previous session.</source>
        <translation>Из предыдущего сеанса восстановлено опросов: %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="487" />
        <source>Sto&amp;p</source>
        <translation>Сто&amp;п</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505" />
        <source>running</source>
        <translation>выполняется</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505" />
        <source>stopped</source>
        <translation>остановлен</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="506" />
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="530" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Профиль агента ещё не создан. Создайте его в разделе «Инструменты → Профили агентов», затем создайте опрос.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="563" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Создан опрос %1, рядов: %2.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="573" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем измените его.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="608" />
        <source>Saved poll %1.</source>
        <translation>Опрос %1 сохранён.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="624" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Опрос %1 выполняется; график заполняется каждые %2 с.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="630" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Опрос %1 остановлен. Его выборки сохраняются до закрытия приложения.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="644" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем удалите его.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="655" />
        <source>Removed poll %1.</source>
        <translation>Опрос %1 удалён.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="699" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал».</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="733" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Агент вернул значение, не являющееся числом (%1). На графике можно отображать только Counter, Gauge, INTEGER и TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="835" />
        <source>Total (all series)</source>
        <translation>Итого (все ряды)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="854" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Time (UTC)</source>
        <translation>Время (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Poll</source>
        <translation>Опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="876" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="896" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>Для %1 ещё нет выборок. Запустите опрос и экспортируйте данные после его завершения.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="907" />
        <source>Export poll samples</source>
        <translation>Экспорт выборок опроса</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="908" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Файлы CSV (*.csv);;Все файлы (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="915" />
        <source>Could not open %1: %2</source>
        <translation>Не удалось открыть %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="923" />
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="928" />
        <source>Exported %1 samples to %2.</source>
        <translation>Экспортировано выборок: %1 в %2.</translation>
    </message>
    <message>
        <source>Export PNG…</source>
        <translation>Экспорт PNG…</translation>
    </message>
    <message>
        <source>Write the selected poll's graph to a PNG image</source>
        <translation>Сохранить график выбранного опроса как PNG-изображение</translation>
    </message>
    <message>
        <source>Export poll graph</source>
        <translation>Экспорт графика опроса</translation>
    </message>
    <message>
        <source>PNG images (*.png);;All files (*)</source>
        <translation>Изображения PNG (*.png);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation>Не удалось записать %1.</translation>
    </message>
    <message>
        <source>Exported graph to %1.</source>
        <translation>График экспортирован в %1.</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <source>Delta</source>
        <translation>Дельта</translation>
    </message>
    <message>
        <source>Rate / s</source>
        <translation>Скорость / с</translation>
    </message>
    <message>
        <source>How the chart converts samples</source>
        <translation>Как график преобразует отсчёты</translation>
    </message>
    <message>
        <source>Graph mode</source>
        <translation>Режим графика</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22" />
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства транспорта&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92" />
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Включить протокол IPv4 (Internet Protocol v4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Включить протокол IPv6 (Internet Protocol v6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="172" />
        <source>Automatic MIB loading on walk</source>
        <translation>Автоматическая загрузка MIB при обходе</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193" />
        <source>Enable</source>
        <translation>Включить</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200" />
        <source>Enable and prompt for loading</source>
        <translation>Включить и запрашивать загрузку</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="207" />
        <source>Disable</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="230" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства дерева MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="282" />
        <source>Reset to defaults</source>
        <translation>Сбросить настройки по умолчанию</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="293" />
        <source>MIB Module Search Paths</source>
        <translation>Пути поиска модулей MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства модулей&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="311" />
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="322" />
        <source>Add</source>
        <translation>Добавить</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="344" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства ловушек&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="367" />
        <source>Trap listening ports</source>
        <translation>Порты прослушивания ловушек</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="401" />
        <source>IPv4 port number</source>
        <translation>Номер порта IPv4</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425" />
        <source>IPv6 port number</source>
        <translation>Номер порта IPv6</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="435" />
        <source>Listen address</source>
        <translation>Адрес прослушивания</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="443" />
        <source>All interfaces</source>
        <translation>Все интерфейсы</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="439" />
        <source>Display</source>
        <translation>Отображение</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="460" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Показывать имя хоста агента (разрешение DNS)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="467" />
        <source>Always expand trap content bindings</source>
        <translation>Всегда разворачивать привязки содержимого ловушек</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="90" />
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="92" />
        <source>MIB Tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="94" />
        <source>Modules</source>
        <translation>Модули</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="96" />
        <source>Traps</source>
        <translation>Ловушки</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="228" />
        <source>Restart needed</source>
        <translation>Требуется перезапуск</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="229" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Транспортный протокол SnmpB изменён.
Перезапустите SnmpB, чтобы изменения вступили в силу.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="276" />
        <source>MIB Paths</source>
        <translation>Пути MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="277" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Эти каталоги MIB не являются полными путями:

%1

Используйте «Добавить», чтобы выбрать каталог, или укажите полный путь (например, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="418" />
        <source>Add MIB Directory</source>
        <translation>Добавить каталог MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="451" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>В пути поиска должен оставаться хотя бы один каталог MIB. Удаление не выполнено.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="485" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Ваша коллекция MIB. Сюда попадают импорты и сохранения из редактора; она всегда идёт первой.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="450" />
        <source>SnmpB warning</source>
        <translation>Предупреждение SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="560" />
        <location filename="../preferences.cpp" line="574" />
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="561" />
        <location filename="../preferences.cpp" line="575" />
        <source>Must enable at least one transport protocol.</source>
        <translation>Необходимо включить хотя бы один транспортный протокол.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="290" />
        <source>Enable a command to run on notifications or clear the checkbox.</source>
        <translation>Включите выполнение команды при уведомлениях или снимите флажок.</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="505" />
        <source>For example: /path/to/notify.sh</source>
        <translation>Например: /path/to/notify.sh</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="333" />
        <source>Include subfolders in each search path</source>
        <translation>Включать вложенные папки в каждый путь поиска</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="477" />
        <location filename="../preferences.cpp" line="289" />
        <source>Notification command</source>
        <translation>Команда уведомлений</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="498" />
        <source>Run a command when a notification arrives</source>
        <translation>Запускать команду при получении уведомления</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165" />
        <source>Show OID arc number beside each node name</source>
        <translation>Показывать номер дуги OID рядом с именем каждого узла</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="512" />
        <source>The command is executed directly, not through a shell. The notification is written as JSON to standard input.</source>
        <translation>Команда выполняется напрямую, не через оболочку. Уведомление записывается как JSON в стандартный ввод.</translation>
    </message>
</context>
<context>
    <name>PrivilegedPorts</name>
    <message>
        <location filename="../privilegedports.cpp" line="271" />
        <source>The privileged-port helper did not run as root.</source>
        <translation>Вспомогательная программа для привилегированного порта не запущена от имени root.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="292" />
        <source>The privileged-port helper closed the connection without an answer.</source>
        <translation>Вспомогательная программа для привилегированного порта закрыла соединение без ответа.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="321" />
        <source>The privileged trap port could not be opened.</source>
        <translation>Не удалось открыть привилегированный trap-порт.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="350" />
        <source>The privileged-port helper is missing from this installation; set another trap port in Preferences, for example 10162.</source>
        <translation>Вспомогательная программа для привилегированного порта отсутствует в этой установке; задайте другой trap-порт в настройках, например 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="368" />
        <source>The runtime directory path is too long for the privileged-port helper; set another trap port in Preferences, for example 10162.</source>
        <translation>Путь к каталогу среды выполнения слишком длинен для вспомогательной программы привилегированного порта; задайте другой trap-порт в настройках, например 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="379" />
        <location filename="../privilegedports.cpp" line="394" />
        <source>The privileged-port helper socket could not be created: %1</source>
        <translation>Не удалось создать сокет вспомогательной программы для привилегированного порта: %1</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="435" />
        <location filename="../privilegedports.cpp" line="481" />
        <source>Authentication was cancelled; the notification receiver was not started on the privileged port.</source>
        <translation>Аутентификация отменена; приёмник уведомлений не был запущен на привилегированном порту.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="452" />
        <source>No password prompt is available: pkexec has no authentication agent and sudo was not found; set another trap port in Preferences, for example 10162.</source>
        <translation>Запрос пароля недоступен: у pkexec нет агента аутентификации, а sudo не найден; задайте другой trap-порт в настройках, например 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="473" />
        <source>Enter your administrator password to let SnmpB listen on the privileged trap port.</source>
        <translation>Введите пароль администратора, чтобы разрешить SnmpB прослушивать привилегированный trap-порт.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="503" />
        <source>The administrator password could not be obtained; the notification receiver was not started on the privileged port.</source>
        <translation>Не удалось получить пароль администратора; приёмник уведомлений не был запущен на привилегированном порту.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="507" />
        <source>The administrator password could not be obtained: %1</source>
        <translation>Не удалось получить пароль администратора: %1</translation>
    </message>
</context>
<context>
    <name>QCommandLineParser</name>
    <message>
        <location filename="../main.cpp" line="135" />
        <source>Displays version information.</source>
        <translation>Отображает сведения о версии.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="129" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Браузер SNMP MIB, редактор и приёмник ловушек</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="138" />
        <source>MIB module file to open in the editor</source>
        <translation>Файл модуля MIB для открытия в редакторе</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="111" />
        <source>cannot read file: %1</source>
        <translation>не удалось прочитать файл: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="126" />
        <source>not a MIB: file is too short</source>
        <translation>не MIB: файл слишком короткий</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="127" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>не MIB: отсутствует "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>Отсутствует "%1 DEFINITIONS ::= BEGIN": это не модуль MIB.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>Модуль не завершён: в конце файла отсутствует "END".</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Строка в кавычках не закрыта. Всё после неё разбирается как текст.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>Непарная "}": здесь нет открытой фигурной скобки.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>Непарная ")": здесь нет открытой круглой скобки.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Эта "{" не закрыта. Обычно причина — пропущенное назначение OID или лишняя фигурная скобка в DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422" />
        <source>This "(" is never closed.</source>
        <translation>Эта "(" не закрыта.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>В конструкции IMPORTS нет завершающей ";".</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Импорт из "%1", которого нет в библиотеке MIB. Импортируйте его, иначе модуль не скомпилируется.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474" />
        <location filename="../miblint.cpp" line="510" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" уже определено в строке %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>По соглашению имена объектов начинаются со строчной буквы.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>В этом файле объявлено %1 конструкций MODULE-IDENTITY; в модуле должна быть ровно одна.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" не определено в этом модуле и не импортировано. Добавьте его в IMPORTS, иначе OID не будет разрешён.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Этот OID ({%1 %2}) уже назначен в строке %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>У OBJECT-TYPE "%1" нет конструкции SYNTAX.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>У OBJECT-TYPE "%1" нет конструкции STATUS.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>У OBJECT-TYPE "%1" нет конструкции доступа (MAX-ACCESS в SMIv2, ACCESS в SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" не является значением доступа. Используйте одно из: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" не является значением STATUS. Используйте current, deprecated или obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684" />
        <source>Trailing comma before "}".</source>
        <translation>Лишняя запятая перед "}".</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Текст после "END". Всё здесь игнорируется компилятором.</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="49" />
        <location filename="../bookmarks.cpp" line="335" />
        <location filename="../bookmarks.cpp" line="359" />
        <source>Bookmark This OID</source>
        <translation>Добавить этот OID в закладки</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="53" />
        <source>Bookmark name</source>
        <translation>Имя закладки</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="63" />
        <source>Object identifier</source>
        <translation>Идентификатор объекта</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="71" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="83" />
        <source>Bookmark</source>
        <translation>Закладка</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="88" />
        <location filename="../pollpanel.cpp" line="171" />
        <source>&amp;Name</source>
        <translation>&amp;Имя</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="89" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="90" />
        <source>A&amp;gent</source>
        <translation>А&amp;гент</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="127" />
        <source>Manage Bookmarks</source>
        <translation>Управление закладками</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="131" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133" />
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="141" />
        <source>Bookmarks</source>
        <translation>Закладки</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="169" />
        <source>&amp;Restore</source>
        <translation>&amp;Восстановить</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="170" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Выберите агента и объект этой закладки в главном окне</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="173" />
        <location filename="../pollpanel.cpp" line="147" />
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="174" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Удалить выбранную закладку из списка</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="305" />
        <source>No bookmarks yet</source>
        <translation>Закладок пока нет</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="317" />
        <source>%1 — agent %2</source>
        <translation>%1 — агент %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="320" />
        <source>current</source>
        <translation>текущий</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="336" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата либо введите OID, затем снова создайте закладку.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID пуст. Выберите объект или введите OID, затем снова создайте закладку.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 уже отмечен закладкой как "%2" для этого агента. Удалите эту закладку или выберите другого агента.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="88" />
        <source>Edit Poll</source>
        <translation>Изменить опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="89" />
        <source>Create Poll</source>
        <translation>Создать опрос</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="93" />
        <source>Poll name</source>
        <translation>Имя опроса</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="99" />
        <source>Poll interval in seconds</source>
        <translation>Интервал опроса в секундах</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="103" />
        <source>Agents to poll</source>
        <translation>Агенты для опроса</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="124" />
        <source>Variables to poll</source>
        <translation>Переменные для опроса</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="133" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="134" />
        <source>Object identifier to add</source>
        <translation>Идентификатор объекта для добавления</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142" />
        <source>&amp;Add</source>
        <translation>&amp;Добавить</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="143" />
        <source>Add &amp;Current</source>
        <translation>Добавить &amp;текущий</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="144" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Добавить OID, который сейчас показан в адресной строке</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="150" />
        <source>Start immediately</source>
        <translation>Начать сразу</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="160" />
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172" />
        <source>Inter&amp;val</source>
        <translation>Интер&amp;вал</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173" />
        <source>&amp;Agents</source>
        <translation>&amp;Агенты</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="174" />
        <source>&amp;Variables</source>
        <translation>&amp;Переменные</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="258" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Поле OID пусто. Сначала введите OID или выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="299" />
        <source>%1 is not numeric (%2). Polls can chart counters, gauges, integers and time ticks.</source>
        <translation>%1 не является числом (%2). На графике можно отображать только Counter, Gauge, INTEGER и TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="266" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 уже есть в списке переменных.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Имя опроса пусто. Задайте опросу имя, отражающее, что он отслеживает.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Опрос с именем "%1" уже существует. Выберите другое имя.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Интервал должен быть от 1 до 3600 секунд.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>В опросе нет агента. Добавьте хотя бы один профиль агента для опроса.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>В опросе нет переменной. Добавьте хотя бы один OID для опроса.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 на %2 встречается в списке переменных дважды. Удалите дубликат.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="70" />
        <location filename="../usmprofile.cpp" line="123" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Хранилище учётных данных операционной системы здесь недоступно, поэтому %1 остаются на диске в виде простого текста и доступны для чтения только вашей учётной записи. На машине со связкой ключей (keyring или keychain) они хранятся в зашифрованном виде.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="189" />
        <source>The agent rejected the request</source>
        <translation>Агент отклонил запрос</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="221" />
        <location filename="../vbview.cpp" line="225" />
        <source>The agent rejected the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271" />
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>SNMPv1 не поддерживает подтверждённые уведомления; для inform нужен v2c или v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296" />
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>Корпоративный OID %1 не задан в числовой точечной форме.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320" />
        <source>The notification's mandatory varbinds could not be encoded.</source>
        <translation>Обязательные varbind-ы уведомления не удалось закодировать.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339" />
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>Невозможно закодировать varbind %1 = %2.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="91" />
        <source>The USM user %1 could not be seeded into the engine's user table.</source>
        <translation>Не удалось занести USM-пользователя %1 в таблицу пользователей движка.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="106" />
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>Не удалось открыть сеанс отправителя с %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="132" />
        <source>the library refused the message: %1</source>
        <translation>библиотека отклонила сообщение: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="302" />
        <source>The TLS transport requires SNMPv3</source>
        <translation>Транспорт TLS требует SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="312" />
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>Материалы сертификата TLS отсутствуют (сертификат: %1, доверие: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="322" />
        <source>The TLS transport needs a security name</source>
        <translation>Транспорту TLS требуется имя безопасности</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="341" />
        <source>The TLS transport configuration could not be prepared</source>
        <translation>Не удалось подготовить конфигурацию транспорта TLS</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="413" />
        <source>No v3 user named %1 is seeded</source>
        <translation>Не добавлен пользователь v3 с именем %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="419" />
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>Профиль v3 для %1 не поддерживается этим механизмом</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="482" />
        <source>The session to %1 could not be opened: %2</source>
        <translation>Не удалось открыть сеанс с %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="500" />
        <source>The TLS session was not established.</source>
        <translation>Сеанс TLS не был установлен.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="552" />
        <location filename="../snmpengine_netsnmp.cpp" line="679" />
        <source>The engine is not bound to a target</source>
        <translation>Движок не привязан к цели</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="559" />
        <location filename="../snmpengine_netsnmp.cpp" line="686" />
        <source>The request is not a command the engine can send</source>
        <translation>Запрос не является командой, которую движок может отправить</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="593" />
        <source>the agent reported: %1</source>
        <translation>агент сообщил: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="602" />
        <source>Timeout: No Response from %1</source>
        <translation>Тайм-аут: нет ответа от %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="825" />
        <source>the boot counter entry is not a number</source>
        <translation>запись счётчика загрузок не является числом</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="890" />
        <source>the user file could not be opened</source>
        <translation>не удалось открыть файл пользователей</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="968" />
        <source>%1 user record(s) could not be seeded</source>
        <translation>Не удалось добавить %1 записей пользователей</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="769" />
        <source>The trap receiver is not running</source>
        <translation>Приёмник trap не запущен</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="840" />
        <source>the file could not be opened</source>
        <translation>не удалось открыть файл</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="167" />
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>OID varbind %1 не задан в числовой точечной записи.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="230" />
        <source>The varbind %1 does not carry a numeric OID value.</source>
        <translation>Привязка переменной %1 не содержит числового значения OID.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="247" />
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>varbind IP-адреса %1 не содержит четырёх октетов.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="268" />
        <source>The varbind %1 cannot be encoded.</source>
        <translation>Не удалось закодировать varbind %1.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="51" />
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Запрос %1: не удалось закодировать ответ v3</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="159" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Запрос %1: датаграмма не декодируется, отброшена</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="174" />
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Запрос %1: отклонён (v3 не обслуживается), отброшен</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="185" />
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Запрос %1: отклонён (неверное имя сообщества), отброшен</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="222" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Запрос %1: неподдерживаемый тип PDU %2, отброшен</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="343" />
        <source>Request %1: could not encode the answer</source>
        <translation>Запрос %1: не удалось закодировать ответ</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="357" />
        <source>Request %1: dropped on purpose</source>
        <translation>Запрос %1: отброшен намеренно</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="366" />
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Запрос %1: %2 ответил (varbind: %3)</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="205" />
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; порты ниже 1024 требуют прав администратора в Linux и macOS -- задайте другой порт trap в Параметрах, например, 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="209" />
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>Не удалось привязать слушатель trap %1: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="233" />
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>Не удалось открыть слушатель trap %1: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="313" />
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>Нет ожидающих подтверждения уведомлений от %1, на которые нужно ответить.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="71" />
        <location filename="../querydetail.cpp" line="82" />
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="72" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Скопировать числовой OID экземпляра в буфер обмена</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="80" />
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="143" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="144" />
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="145" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="146" />
        <source>Also defined by</source>
        <translation>Также определён в</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="147" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="148" />
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="149" />
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="150" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="151" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="152" />
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="153" />
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="154" />
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="155" />
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="161" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Этот OID не определён ни в одном загруженном модуле MIB. Загрузите модуль, в котором он объявлен, чтобы увидеть его синтаксис, доступ и описание.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="171" />
        <location filename="../querydetail.cpp" line="204" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="180" />
        <source>Show hex</source>
        <translation>Показывать hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="181" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Показывать байты, отправленные агентом, в виде hex-дампа вместо отформатированного текста</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="206" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Значение, возвращённое агентом, в форме, заданной его синтаксисом</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="225" />
        <source>Wire type</source>
        <translation>Тип в протоколе</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="229" />
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="248" />
        <source>&amp;Get</source>
        <translation>&amp;Get</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="249" />
        <source>Get &amp;Next</source>
        <translation>Get &amp;Next</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="250" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Обход поддерева</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="251" />
        <source>&amp;Table View</source>
        <translation>&amp;Табличный вид</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="252" />
        <source>S&amp;et…</source>
        <translation>S&amp;et…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="254" />
        <source>Read this exact instance again (GET)</source>
        <translation>Прочитать этот экземпляр ещё раз (GET)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="255" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Прочитать следующий экземпляр в дереве (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="256" />
        <source>Walk every instance at or below this object</source>
        <translation>Обойти все экземпляры на этом объекте и ниже</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="257" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Открыть таблицу MIB, к которой принадлежит этот объект</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="258" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="260" />
        <source>Copy &amp;Value</source>
        <translation>Копировать &amp;значение</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261" />
        <source>Copy &amp;Row</source>
        <translation>Копировать &amp;строку</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="262" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="418" />
        <source>(no MIB name)</source>
        <translation>(без имени MIB)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="432" />
        <source>Unresolved object</source>
        <translation>Неразрешённый объект</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="473" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Определяется предложением INDEX строки, к которой относится этот столбец.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="488" />
        <source>%1 byte(s)</source>
        <translation>Байт: %1</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="491" />
        <source>%1 character(s)</source>
        <translation>Символов: %1</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="534" />
        <source>This object is not part of a MIB table</source>
        <translation>Этот объект не входит в таблицу MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="535" />
        <source>Open the table this object belongs to</source>
        <translation>Открыть таблицу, к которой принадлежит этот объект</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="537" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — привязка переменной</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="582" />
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>Выбрано байт: %1 из 0x%2</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="616" />
        <source>Add to Watches</source>
        <translation>Добавить в наблюдения</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="617" />
        <source>Find in MIB tree</source>
        <translation>Найти в дереве MIB</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="92" />
        <source>raw: </source>
        <translation>необработанные: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="167" />
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169" />
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="170" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="171" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="270" />
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="291" />
        <source>Index instance %1</source>
        <translation>Экземпляр индекса %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="126" />
        <source>Filter results by OID, name or value</source>
        <translation>Фильтровать результаты по OID, имени или значению</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="128" />
        <source>Filter results</source>
        <translation>Фильтровать результаты</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="130" />
        <source>Hide errors</source>
        <translation>Скрывать ошибки</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="131" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Скрывать строки, в статусе которых указано исключение (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="134" />
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="135" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Копировать выбранные строки как текст с разделителями табуляции (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="137" />
        <source>Copy all</source>
        <translation>Копировать все</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="138" />
        <source>Copy every visible row, with a header line</source>
        <translation>Копировать все видимые строки с заголовком</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="140" />
        <source>Export CSV</source>
        <translation>Экспорт CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="141" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Записать видимые строки в файл CSV (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="274" />
        <source>Query results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="275" />
        <source>Table view result</source>
        <translation>Результат табличного представления</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="277" />
        <source>No query has been run yet</source>
        <translation>Запрос ещё не выполнялся</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="487" />
        <source>%1 of %2 rows</source>
        <translation>Строк: %1 из %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="663" />
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="663" />
        <source>CSV files (*.csv)</source>
        <translation>Файлы CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671" />
        <location filename="../queryview.cpp" line="679" />
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="684" />
        <source>Exported %1 rows to %2</source>
        <translation>Экспортировано строк: %1 в %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="730" />
        <source>Show Details…</source>
        <translation>Показать подробности…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="732" />
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="733" />
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="734" />
        <source>Walk Subtree</source>
        <translation>Обход поддерева</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="735" />
        <source>Table View</source>
        <translation>Табличное представление</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="737" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="738" />
        <source>Add to Watches</source>
        <translation>Добавить в наблюдения</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="742" />
        <source>Copy Cell</source>
        <translation>Копировать ячейку</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="743" />
        <source>Copy Row</source>
        <translation>Копировать строку</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="745" />
        <source>Copy All Rows</source>
        <translation>Копировать все строки</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <source>Rotate</source>
        <translation>Повернуть</translation>
    </message>
    <message>
        <source>Refresh the current table</source>
        <translation>Обновить текущую таблицу</translation>
    </message>
    <message>
        <source>Rotate the table by 90 degrees</source>
        <translation>Повернуть таблицу на 90 градусов</translation>
    </message>
    <message>
        <source>Create Row…</source>
        <translation>Создать строку…</translation>
    </message>
    <message>
        <source>Delete Row…</source>
        <translation>Удалить строку…</translation>
    </message>
    <message>
        <source>Create Row</source>
        <translation>Создать строку</translation>
    </message>
    <message>
        <source>Delete Row</source>
        <translation>Удалить строку</translation>
    </message>
    <message>
        <source>Row index instance (dotted numeric):</source>
        <translation>Индекс экземпляра строки (числовой с точками):</translation>
    </message>
    <message>
        <source>Invalid row index instance. Use dotted numeric arcs such as 7 or 1.2.</source>
        <translation>Неверный индекс экземпляра строки. Используйте числовые дуги с точками, например 7 или 1.2.</translation>
    </message>
    <message>
        <source>Set %1 to createAndGo(4) for instance %2?</source>
        <translation>Установить %1 в createAndGo(4) для экземпляра %2?</translation>
    </message>
    <message>
        <source>Set %1 to destroy(6) for instance %2?</source>
        <translation>Установить %1 в destroy(6) для экземпляра %2?</translation>
    </message>
    <message>
        <source>Auto-refresh</source>
        <translation>Автообновление</translation>
    </message>
    <message>
        <source>Refresh the table automatically while the Table View is open</source>
        <translation>Автоматически обновлять таблицу, пока открыта таблица</translation>
    </message>
    <message>
        <source>Refresh interval</source>
        <translation>Интервал обновления</translation>
    </message>
    <message>
        <source>Seconds between automatic table refreshes</source>
        <translation>Секунды между автоматическими обновлениями таблицы</translation>
    </message>
    <message>
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1049" />
        <location filename="../queryview.cpp" line="1057" />
        <source>Find in MIB tree</source>
        <translation>Найти в дереве MIB</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16" />
        <source>Replace Text</source>
        <translation>Замена текста</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39" />
        <source>R&amp;eplace:</source>
        <translation>&amp;Заменить:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52" />
        <source>&amp;Find:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127" />
        <source>Case &amp;sensitive</source>
        <translation>С учётом &amp;регистра</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134" />
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175" />
        <source>&amp;Replace</source>
        <translation>&amp;Заменить</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165" />
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196" />
        <source>Replace &amp;All</source>
        <translation>Заменить &amp;все</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>SnmpB::NetSnmpEngine</name>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="538" />
        <source>The session was closed before the request completed</source>
        <translation>Сеанс был закрыт до завершения запроса</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="164"/>
        <source>%1 is the display text of this type's DISPLAY-HINT (%2), not the octets to send. Type the value as hex with a 0x prefix (for example 0x00a1ff).</source>
        <translation>%1 — это отображаемый текст DISPLAY-HINT этого типа (%2), а не байты для отправки. Введите значение в шестнадцатеричном виде с префиксом 0x (например, 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 выходит за пределы диапазона, допустимого для этого типа (%2). Введите значение в этих пределах или именованное значение.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104" />
        <source> The type is %1.</source>
        <translation>Тип: %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>Значение %1 длиннее, чем может вместить TimeTicks. Счётчик хранит сотые доли секунды, от 0 до 4294967295 — примерно 497 дней — поэтому более длительный интервал задать нельзя.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>После 0x должно идти чётное число шестнадцатеричных цифр, например 0x00a1ff. Обычный текст также принимается и отправляется как его байты UTF-8.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="243" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="250" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 и %2 обозначают разные значения. Введите только метку, только число или исправьте число в скобках.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="284" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2. Обычное число тоже принимается.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="298" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 не является неотрицательным числом. Счётчики только увеличиваются: введите значение от 0 до 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="312" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 не является целым числом. Введите число или именованное значение в виде "метка (число)".</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="375" />
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="378" />
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="381" />
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="389" />
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>%1 не является значением 64-битного счётчика. Введите число от 0 до 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="430" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 не является длительностью. Введите значение в формате, который показывает это приложение (например, "14d 06:56:07.89" или "7.89"), либо исходное число сотых долей секунды.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="537" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>Значение %1 слишком велико. Эта форма принимает номера битов до 1023, а ни один MIB не именует биты дальше нескольких десятков; более длинное значение вводится в шестнадцатеричном виде (например, 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="550" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 не является именем бита этого типа. Именованные биты: %2. Номера битов и шестнадцатеричный вид 0x тоже принимаются.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-числовом виде (например, 1.3.6.1.2.1.1.5.0); необработанный столбец строки результата имеет именно такой вид.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="626" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>Значение %1 не занимает четыре байта. IPv4-адрес — это четыре байта: введите его в точечном виде (192.0.2.10) или укажите ровно четыре шестнадцатеричных байта (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="639" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 не является IPv4-адресом. Введите его в точечном виде (например, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="646" />
        <source>This syntax cannot be set.</source>
        <translation>Этот синтаксис нельзя задать.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="658" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID пуст. Введите его в точечно-числовом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="663" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-числовом виде (например, 1.3.6.1.2.1.1.5.0); допускается не более 128 дуг.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="673" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не является числом. Введите его в точечно-числовом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="682" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не помещается в беззнаковый субидентификатор.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="690" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: при %2 вторая дуга не больше 39 (RFC 2578, раздел 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="696" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: первая дуга не больше 2 (RFC 2578, раздел 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="100" />
        <location filename="../snmpb.cpp" line="110" />
        <source>Unable to drop root privileges: %1</source>
        <translation>Не удалось сбросить привилегии root: %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="123" />
        <location filename="../snmpb.cpp" line="143" />
        <location filename="../snmpb.cpp" line="666" />
        <location filename="../snmpb.cpp" line="729" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="467" />
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Загрузка MIB при запуске завершена за %1 мс. На вкладке "Журнал" указано, на что ушло время каждой загрузки (компиляция или построение дерева).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="501" />
        <source>MIB Explorer</source>
        <translation>Обозреватель MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="548" />
        <source>Query Results</source>
        <translation>Результаты запросов</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="549" />
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="550" />
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="551" />
        <source>Trap Receiver</source>
        <translation>Приёмник ловушек</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="552" />
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="553" />
        <source>Discovery</source>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="554" />
        <source>MIB Library</source>
        <translation>Библиотека MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="660" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Не удалось сохранить настройки: запись в %1 невозможна.

Профили, пути MIB и расположение окон будут потеряны при выходе из SnmpB. Исправьте права доступа к этому каталогу или укажите в XDG_CONFIG_HOME каталог, принадлежащий вам.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="730" />
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Переключить язык интерфейса на %1? Приложение будет перезапущено.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="791" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Агент "%1" из закладки больше не существует; используется текущий выбранный агент. Добавьте профиль заново или измените закладку.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="807" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>OID %1 из закладки не соответствует объекту в загруженных модулях MIB. Загрузите его модуль или проверьте закладку.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1081" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74-labs/snmpb"&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href="https://www.net-snmp.org"&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Браузер MIB SNMP, редактор MIB и приёмник трапов.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторские права&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (первоначальный автор)&lt;br&gt;Домашняя страница проекта: &lt;a href="https://github.com/nt74-labs/snmpb"&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Исходный проект: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реализованные стандарты&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфиденциальность USM — AES, RFC 3826&lt;br&gt;Аутентификация USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP поверх TCP — RFC 3430&lt;br&gt;SNMP поверх TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Обнаружение engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — это модель управления доступом на стороне агента, и она не реализуется приложением управления.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Собрано с использованием&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP-движок и компилятор MIB) — &lt;a href="https://www.net-snmp.org"&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Лицензия&lt;/b&gt;&lt;br&gt;Эта программа является свободным программным обеспечением: вы можете распространять и/или изменять её на условиях GNU General Public License, опубликованной Free Software Foundation, версии 2 или (по вашему выбору) любой более поздней версии.&lt;br&gt;Эта программа распространяется в надежде, что она будет полезной, но БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ; даже без подразумеваемой гарантии КОММЕРЧЕСКОЙ ЦЕННОСТИ или ПРИГОДНОСТИ ДЛЯ КОНКРЕТНОЙ ЦЕЛИ. Подробнее см. GNU General Public License: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Исходный код&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1147" />
        <source>Build %1</source>
        <translation>Сборка %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1149" />
        <source>About SnmpB</source>
        <translation>О SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="865" />
        <location filename="../snmpb.cpp" line="875" />
        <location filename="../snmpb.cpp" line="884" />
        <source>Go to OID</source>
        <translation>Перейти к OID</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="885" />
        <source>No loaded MIB node matches OID %1. Load the module that defines it in Tools -&gt; MIB Library.</source>
        <translation>Ни один загруженный узел MIB не соответствует OID %1. Загрузите определяющий его модуль в разделе «Инструменты -&gt; Библиотека MIB».</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="866" />
        <source>OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):</source>
        <translation>OID (числовой с точками, например 1.3.6.1.2.1.1.5.0):</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="149" />
        <source>build %1</source>
        <translation>сборка %1</translation>
    </message>

    <message>
        <source>Device Snapshot</source>
        <translation>Снимок устройства</translation>
    </message>
    <message>
        <source>Save Device Snapshot</source>
        <translation>Сохранить снимок устройства</translation>
    </message>
    <message>
        <source>JSON files (*.json)</source>
        <translation>Файлы JSON (*.json)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <source>Snapshot saved to %1</source>
        <translation>Снимок сохранён в %1</translation>
    </message>
    </context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="38" />
        <source>Poll graph</source>
        <translation>График опроса</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="39" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Пока нет выборок. График заполняется по мере выполнения опроса.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62" />
        <source>%1 is not set.</source>
        <translation>%1 не задан.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 должен быть абсолютным путём: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 не должен содержать "..": %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82" />
        <source>%1 does not exist: %2</source>
        <translation>%1 не существует: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 не является каталогом: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92" />
        <source>%1 is not a file: %2</source>
        <translation>%1 не является файлом: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114" />
        <source>cannot read the certificate: %1</source>
        <translation>не удалось прочитать сертификат: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121" />
        <source>not a PEM certificate: %1</source>
        <translation>не является сертификатом PEM: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133" />
        <source>cannot read the private key: %1</source>
        <translation>не удалось прочитать закрытый ключ: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="215" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Имя безопасности TLS не задано. Агент выводит его из сертификата клиента; на его основе проверяется контроль доступа.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="222" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Неподдерживаемая минимальная версия TLS.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="259" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Закрытый ключ не принадлежит сертификату: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="267" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>Клиентский сертификат ещё не действителен: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="274" />
        <source>The client certificate has expired: %1</source>
        <translation>Срок действия клиентского сертификата истёк: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="287" />
        <source>Cannot allocate the trust store.</source>
        <translation>Не удалось выделить хранилище доверия.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="298" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Хранилище доверия не содержит пригодных сертификатов CA (для каталога выполните c_rehash): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="313" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Закреплённый отпечаток должен быть дайджестом SHA-256 (64 шестнадцатеричных цифры).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="268" />
        <source>Trap log (%1)</source>
        <translation>Журнал ловушек (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="552" />
        <source>Export All Traps…</source>
        <translation>Экспортировать все ловушки…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="553" />
        <source>Export Selected Traps…</source>
        <translation>Экспортировать выбранные ловушки…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="556" />
        <source>Clear Log</source>
        <translation>Очистить журнал</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="582" />
        <location filename="../trap.cpp" line="595" />
        <location filename="../trap.cpp" line="615" />
        <location filename="../trap.cpp" line="664" />
        <source>Export traps</source>
        <translation>Экспорт ловушек</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="583" />
        <source>There is no trap to export.</source>
        <translation>Нет ловушек для экспорта.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="587" />
        <source>CSV file (*.csv)</source>
        <translation>Файл CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="588" />
        <source>JSON file (*.json)</source>
        <translation>Файл JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="616" />
        <location filename="../trap.cpp" line="665" />
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <source>Acknowledge Selected</source>
        <translation>Подтвердить выбранные</translation>
    </message>
    <message>
        <source>Unacknowledge Selected</source>
        <translation>Снять подтверждение с выбранных</translation>
    </message>
    <message>
        <source>Suppress This Notification Type</source>
        <translation>Подавить этот тип уведомления</translation>
    </message>
    <message>
        <source>Suppress This Source</source>
        <translation>Подавить этот источник</translation>
    </message>
    <message>
        <source>Clear Suppression Rules</source>
        <translation>Очистить правила подавления</translation>
    </message>
    <message>
        <source>Delay Hook for This Notification…</source>
        <translation>Отложить действие для этого уведомления…</translation>
    </message>
    <message>
        <source>Cancel Delayed Hooks for This Notification Type</source>
        <translation>Отменить отложенные действия для этого типа уведомлений</translation>
    </message>
    <message>
        <source>Cancel Delayed Hooks for This Source</source>
        <translation>Отменить отложенные действия для этого источника</translation>
    </message>
    <message>
        <source>Clear Delay and Cancellation Rules</source>
        <translation>Очистить правила задержки и отмены</translation>
    </message>
    <message>
        <source>Delay notification command</source>
        <translation>Отложить команду уведомления</translation>
    </message>
    <message>
        <source>Delay in milliseconds:</source>
        <translation>Задержка в миллисекундах:</translation>
    </message>
</context>
<context>
    <name>TrapHook</name>
    <message>
        <location filename="../traphook.cpp" line="166" />
        <source>Could not start notification command: %1</source>
        <translation>Не удалось запустить команду уведомления: %1</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="149" />
        <source>Notification command crashed.</source>
        <translation>Команда уведомления завершилась аварийно.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="152" />
        <source>Notification command exited with status %1.</source>
        <translation>Команда уведомления завершилась со статусом %1.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="91" />
        <source>Notification command is empty or invalid.</source>
        <translation>Команда уведомления пуста или некорректна.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="71" />
        <source>Notification command queue is full; further notifications are dropped.</source>
        <translation>Очередь команд уведомления заполнена; дальнейшие уведомления отбрасываются.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="123" />
        <source>Notification command timed out after %1 ms.</source>
        <translation>Превышено время ожидания команды уведомления: %1 мс.</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="93" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Имя:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="97" />
        <location filename="../trap.cpp" line="127" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="102" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Единицы:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="107" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Модуль:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="113" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Ссылка:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="115" />
        <location filename="../trap.cpp" line="121" />
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="119" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Описание:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="135" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="137" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="144" />
        <source>Community: %1</source>
        <translation>Сообщество: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="156" />
        <source>Bindings (%1)</source>
        <translation>Привязки (%1)</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <source>Major</source>
        <translation>Серьёзная</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <source>Yes</source>
        <translation>Да</translation>
    </message>
    <message>
        <source>Notification command suppressed by rule: %1</source>
        <translation>Команда уведомления подавлена правилом: %1</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Профили USM SNMPv3</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72" />
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101" />
        <location filename="../usmprofile.ui" line="137" />
        <source>None</source>
        <translation>Нет</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="175" />
        <source>Privacy Protocol</source>
        <translation>Протокол конфиденциальности</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="186" />
        <source>Authentication Password</source>
        <translation>Пароль аутентификации</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="197" />
        <source>Authentication Protocol</source>
        <translation>Протокол аутентификации</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="208" />
        <source>Privacy Password</source>
        <translation>Пароль конфиденциальности</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="222" />
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="250" />
        <source>Security User Name</source>
        <translation>Имя пользователя безопасности</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="640" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Парольная фраза короче 8 октетов (минимум по RFC 3414; она локализуется из своих байтов UTF-8, а символы, отличные от ASCII, занимают более одного байта каждый).</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="646" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <location filename="../usmprofile.cpp" line="161" />
        <source>&amp;New USM profile</source>
        <translation>&amp;Новый профиль USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="163" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Удалить профиль USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="301" />
        <source>USM users</source>
        <translation>Пользователи USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="310" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить пользователей USM: не удалось получить доступ к хранилищу учетных данных операционной системы, например потому что связка ключей заблокирована. Ничего не записано; пользователи на диске не изменены.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="457" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16" />
        <source>Multiple Variable Bindings</source>
        <translation>Множественные привязки переменных</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22" />
        <source>Binding Operation</source>
        <translation>Операция привязки</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123" />
        <source>SNMP Operation</source>
        <translation>Операция SNMP</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28" />
        <source>&amp;New</source>
        <translation>&amp;Создать</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42" />
        <source>&amp;Edit</source>
        <translation>&amp;Изменить</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56" />
        <source>&amp;Delete</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67" />
        <source>Delete A&amp;ll</source>
        <translation>Удалить &amp;все</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81" />
        <source>Move &amp;Up</source>
        <translation>Переместить &amp;вверх</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95" />
        <source>Move Do&amp;wn</source>
        <translation>Переместить &amp;вниз</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="129" />
        <source>&amp;Get</source>
        <translation>&amp;Get</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="140" />
        <source>Get &amp;Next</source>
        <translation>Get &amp;Next</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="151" />
        <source>Get &amp;Bulk</source>
        <translation>Get &amp;Bulk</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="162" />
        <source>&amp;Set</source>
        <translation>&amp;Set</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="189" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="74" />
        <location filename="../varbindsdialog.cpp" line="118" />
        <source>New VarBind</source>
        <translation>Новая привязка переменной</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152" />
        <location filename="../varbindsdialog.cpp" line="158" />
        <source>Edit VarBind</source>
        <translation>Изменить привязку переменной</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="153" />
        <source>Select a single variable binding</source>
        <translation>Выберите одну привязку переменной</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49" />
        <source>changed</source>
        <translation>изменено</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="82" />
        <source>previous: %1</source>
        <translation>предыдущий: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="118" />
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="120" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="121" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="122" />
        <source>Changed</source>
        <translation>Изменено</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="28" />
        <source>Add Current</source>
        <translation>Добавить текущий</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="29" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Закрепить OID, отображаемый в адресной строке</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="30" />
        <source>Add watch</source>
        <translation>Добавить наблюдение</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32" />
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Удалить выбранное наблюдение (Delete)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="34" />
        <source>Remove watch</source>
        <translation>Удалить наблюдение</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36" />
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="38" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Опросить все наблюдения на выбранном агенте</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39" />
        <source>Refresh watches</source>
        <translation>Обновить наблюдения</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="62" />
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="154" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Пока нет закреплённых наблюдений. Добавьте наблюдение из адресной строки.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="176" />
        <source>%1 watches restored from the previous session.</source>
        <translation>Восстановлено наблюдений из предыдущего сеанса: %1.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="185" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата либо введите OID, затем снова добавьте наблюдение.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="198" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 уже закреплён. Наблюдение отвечает на вопрос один раз, а не дважды.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="204" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Закреплено: %1. Нажмите «Обновить», чтобы опросить его.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="214" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Нечего обновлять. Сначала добавьте наблюдение.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="221" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал», затем повторите обновление.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="229" />
        <source>Another SNMP operation is in progress; the watch refresh was skipped.</source>
        <translation>Выполняется другая операция SNMP; обновление наблюдения пропущено.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="283" />
        <source>%1 answered</source>
        <translation>%1: ответ получен</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="284" />
        <source>%1 failed</source>
        <translation>%1: ошибка</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="285" />
        <source>%1 changed</source>
        <translation>%1: изменение</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="287" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1: опрос не выполнен; запрос завершился ошибкой, а оставшиеся наблюдения относятся к тому же агенту.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="289" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Обновлено наблюдений: %1; результат: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="290" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="309" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Наблюдение не выбрано. Щёлкните строку или перейдите на неё стрелками, затем удалите.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="318" />
        <source>Removed the watch for %1.</source>
        <translation>Наблюдение для %1 удалено.</translation>
    </message>
</context>
<context>
    <name>MibRepair</name>
    <message>
        <source>Line %1: underscores in identifiers replaced with hyphens</source>
        <translation>Строка %1: подчёркивания в идентификаторах заменены дефисами</translation>
    </message>
    <message>
        <source>Line %1: odd comment dash run made even</source>
        <translation>Строка %1: нечётная последовательность дефисов в комментарии выровнена</translation>
    </message>
    <message>
        <source>Line %1: nested comment opener flattened</source>
        <translation>Строка %1: вложенное начало комментария заменено</translation>
    </message>
</context>
<context>
    <name>MibSummaryDialog</name>
    <message>
        <source>MIB Modules Summary</source>
        <translation>Сводка модулей MIB</translation>
    </message>
    <message>
        <source>%1 loaded, %2 preloaded, %3 errors, %4 repaired</source>
        <translation>%1 загружено, %2 предзагружено, %3 ошибок, %4 исправлено</translation>
    </message>
    <message>
        <source>Loaded (repaired)</source>
        <translation>Загружен (исправлен)</translation>
    </message>
</context>
<context>
    <name>SnapshotCompareDialog</name>
    <message>
        <source>Device Snapshot Compare</source>
        <translation>Сравнение снимков устройств</translation>
    </message>
    <message>
        <source>Change</source>
        <translation>Изменение</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Open two snapshot files to compare.</source>
        <translation>Откройте два файла снимков для сравнения.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Открыть…</translation>
    </message>
    <message>
        <source>Export CSV…</source>
        <translation>Экспорт в CSV…</translation>
    </message>
    <message>
        <source>Export HTML…</source>
        <translation>Экспорт в HTML…</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <source>Select Before Snapshot</source>
        <translation>Выбрать предыдущий снимок</translation>
    </message>
    <message>
        <source>Select After Snapshot</source>
        <translation>Выбрать следующий снимок</translation>
    </message>
    <message>
        <source>Snapshot JSON (*.json)</source>
        <translation>Снимок JSON (*.json)</translation>
    </message>
    <message>
        <source>%1 added, %2 removed, %3 changed, %4 unchanged</source>
        <translation>%1 добавлено, %2 удалено, %3 изменено, %4 без изменений</translation>
    </message>
    <message>
        <source>Save Comparison CSV</source>
        <translation>Сохранить сравнение CSV</translation>
    </message>
    <message>
        <source>CSV files (*.csv)</source>
        <translation>Файлы CSV (*.csv)</translation>
    </message>
    <message>
        <source>Save Comparison HTML</source>
        <translation>Сохранить сравнение HTML</translation>
    </message>
    <message>
        <source>HTML files (*.html)</source>
        <translation>Файлы HTML (*.html)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
</TS>