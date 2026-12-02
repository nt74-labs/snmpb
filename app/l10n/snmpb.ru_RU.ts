<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ru_RU">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>не прослушивается</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>приём отключён: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>прослушивание на %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>Отклонено</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>Неизвестно</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>Уведомление отклонено: %1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>в файле нет записи для этой установки</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>не удалось открыть файл</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>сохранённый engine ID слишком длинный</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>файл повреждён</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>не удалось создать файл (каталог доступен для записи?)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>не удалось переместить новый файл на место</translation>
    </message>
    <message>
        <location line="+2" />
        <source>status %1</source>
        <translation>состояние %1</translation>
    </message>
    <message>
        <location line="+82" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Не удалось прочитать счётчик загрузок движка SNMPv3 из %1:
%2.

Запросы SNMPv3 по-прежнему работают; счётчик начинается с нуля, поэтому агент, который помнит этого клиента, может отвечать NotInTimeWindow, пока не запомнит его заново.</translation>
    </message>
    <message>
        <location line="+9" />
        <location line="+19" />
        <location line="+14" />
        <location line="+233" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location line="-255" />
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client's requests as replays after a restart.</source>
        <translation>Не удалось записать счётчик загрузок движка SNMPv3 в %1:
%2.

Исправьте права доступа к этому каталогу. Без счётчика агент после перезапуска может отклонять запросы этого клиента как воспроизведённые.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Не удалось создать модель обработки сообщений SNMPv3: %1.

SNMPv1 и v2c не затронуты; запросы SNMPv3 будут завершаться ошибкой, пока это не будет исправлено.</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение при запуске на вкладке «Журнал».</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>OID этого запроса недействителен: %1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Профиль TLS "%1" требует SNMPv3 (TSM). Выберите SNMPv3 для этого агента.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>Недопустимый адрес или DNS-имя: %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>Нельзя использовать настройки TLS профиля "%1": %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>Не удалось установить контекст TLS профиля "%1": %2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>Не удалось отправить запрос %1: %2</translation>
    </message>
    <message>
        <location line="+33" />
        <location line="+1410" />
        <location line="+178" />
        <source>Query started</source>
        <translation>Запрос запущен</translation>
    </message>
    <message>
        <location line="-1571" />
        <location line="+1411" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Завершено: 1 запрос, 1 объект — единственный объект без вложенных, поэтому использован GET.</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>Ответ не содержал привязок переменных</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID не возрастает: обход остановлен на %1</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Остановлено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Завершено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>Агент по адресу %1:%2 не ответил на запрос engine ID по RFC 5343:
%3

Либо соединение TLS не установилось, либо оно установилось, но агент не отвечает на snmpEngineID.0. Проверьте, что агент обслуживает TLS на этом порту и что он доверяет этому сертификату клиента; если оба условия выполняются, введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>Соединение TLS с %1:%2 завершилось ошибкой до обмена engine ID:
%3

Проверьте, что агент принимает TLS на этом порту и что он доверяет этому сертификату клиента.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>Ответ агента с engine ID не содержал varbind.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>Агент ответил на запрос engine ID значением %1.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>Агент вернул пустой engine ID.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Запрос не был сформирован: текущий профиль агента нельзя использовать (см. только что показанное сообщение).</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Профиль агента "%1" больше не существует. Добавьте его снова или удалите эту серию из опроса.</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>Агент не ответил: %1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>Конец представления MIB</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>Нет ответа на INFORM: %1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Остановлено после %1 запрос(ов), %2 строк(и)</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>Загрузка %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>Ошибка транспорта: %1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>Нет объектов на %1 или ниже; следующий объект агента — %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 — узел скаляра; его экземпляр — %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 — узел типа «%2», а не экземпляр; используйте Get Next, Bulk или Walk, чтобы перейти к экземплярам ниже него</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>таблица</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>столбец таблицы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>группа</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Готово: 0 объектов: агент не вернул ничего на %1 или ниже.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Готово: 0 объектов: %1.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, дубликатов OID объединено: %1</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Операция Set завершена: объектов: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Ошибка операции Set: %1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Операция Set запущена</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Отмена: выделение не является таблицей или строкой</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>Отмена: в таблице нет строк</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>Сбор объектов таблицы…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос первой строки</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID не возрастает: агент снова вернул %1</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос строки</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос ячейки</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>Не удалось прочитать таблицу: %1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Тайм-аут: нет ответа от %1 после %2 с × %3 повторных попыток</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>Ответ не получен: %1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос следующей строки</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>Готово: %1 строк(и)</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>Выберите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>Введите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>Введите экземпляр</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>Нет такого объекта</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>Нет такого экземпляра</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>Выбрать экземпляр</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="+94" />
        <source>Profile</source>
        <translation>Профиль</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>Целевой SNMP-агент</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>Адрес/имя хоста</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>Тайм-аут и повторы</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>Тайм-аут (с)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>Число повторов</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>Выберите используемую версию SNMP</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>Поддерживаемая версия SNMP</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Строки сообщества для SNMPv1/v2c можно ввести здесь</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Сообщества</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Read community</source>
        <translation>Сообщество для чтения</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>Сообщество для записи</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>Профили SNMP-агента</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP — транспорт SNMP по умолчанию. TCP описан в RFC 3430 и предназначен для агентов, не принимающих дейтаграммы (или когда межсетевой экран пропускает их только как поток).</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) или TLS поверх TCP (RFC 6353). TLS требует SNMPv3 с моделью транспортной безопасности (TSM); поля пользователя USM в этом случае не используются.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location line="+5" />
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location line="+5" />
        <source>TLS</source>
        <translation>TLS</translation>
    </message>
    <message>
        <location line="+64" />
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <location line="+85" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Общие свойства&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Неповторяемые</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Макс. число повторений</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>Контекст SNMPv3</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>Имя контекста</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>Engine ID контекста</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>Пользователь SNMPv3 (USM)</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>Уровень безопасности</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>Имя безопасности</translation>
    </message>
    <message>
        <location line="+12" />
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location line="+5" />
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location line="+5" />
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS — это SNMPv3 с моделью транспортной безопасности (RFC 5591): сертификат удостоверяет идентичность, поэтому пользователь USM не используется. Указанное ниже имя безопасности должно совпадать с тем, которое агент извлекает из сертификата этого клиента (net-snmp: certSecName; SNMP4J: сопоставление сертификата). Пути должны быть абсолютными.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Client certificate</source>
        <translation>Сертификат клиента</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Certificate (PEM)</source>
        <translation>Сертификат (PEM)</translation>
    </message>
    <message>
        <location line="+13" />
        <location line="+20" />
        <location line="+37" />
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <location line="-50" />
        <source>Private key (PEM)</source>
        <translation>Закрытый ключ (PEM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>Хранилище доверия (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>Имя безопасности (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>Проверка сервера</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>Ожидаемый идентификатор сервера</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>адрес профиля, если пусто</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>Минимальная версия TLS</translation>
    </message>
    <message>
        <location line="+11" />
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Verify the server certificate identity</source>
        <translation>Проверять идентификатор сертификата сервера</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Закреплённый отпечаток SHA-256</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>необязательно; AA:BB:… или 64 шестнадцатеричные цифры</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>Нужно выбрать хотя бы один протокол
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Имя сообщества не должно быть пустым (RFC 3584 ограничивает его 1..255 октетами).</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>Имя сообщества длиннее 255 байт в передаваемом виде (ограничение RFC 3584; символы вне ASCII занимают больше одного байта).</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+121" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location line="-11" />
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Context engine ID должен состоять из чётного числа шестнадцатеричных цифр (например, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Context engine ID имеет длину %1 октет(ов), но RFC 3411 ограничивает snmpEngineID диапазоном 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Новый профиль агента</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Удалить профиль агента</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>IP-адрес, IPv6-литерал ([::1]) или DNS-имя (switch-01.example.net)</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>профили агентов</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить профили агентов: хранилище учётных данных операционной системы недоступно, например из-за блокировки связки ключей. Ничего не записано; профили на диске не изменены.</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS profile</source>
        <translation>Профиль TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+490" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>Профиль "%1" пока нельзя использовать:

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>Выберите сертификат клиента TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt *.cer);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>Выберите закрытый ключ клиента TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.key);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Выберите хранилище доверия TLS (файл CA или введите путь к каталогу)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>(профиль без имени)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Профиль "%1" содержит недопустимый порт "%2".

Порт — число от 1 до 65535: SNMP использует 161 для запросов и 162 для уведомлений.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="+105" />
        <source>Expand</source>
        <translation>Развернуть</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Collapse</source>
        <translation>Свернуть</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>Найти</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Добавить агентов в список профилей</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Перед запуском обнаружения выберите корректный профиль агента</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>Адрес "От"</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>Недопустимый адрес: %1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>Адрес "До"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>Несовпадение версий IP</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Несовпадение версии IP-адреса: %1 -&gt; %2</translation>
    </message>
    <message>
        <location line="+15" />
        <location line="+29" />
        <source>IP transport</source>
        <translation>IP-транспорт</translation>
    </message>
    <message>
        <location line="-28" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан адрес IPv4, но транспорт недоступен (см. меню "Параметры"-&gt;"Настройки"-&gt;"Транспорт")</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>Недопустимый диапазон адресов</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>Адрес "До" должен быть больше адреса "От"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан адрес IPv6, но транспорт недоступен (см. меню "Параметры"-&gt;"Настройки"-&gt;"Транспорт")</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>Адрес "До" должен быть больше адреса "От", а диапазон не должен превышать 2^64 адресов</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>Неподдерживаемый тип транспорта</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>Найти текст</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>С учётом &amp;регистра</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>&amp;Найти далее</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>Перейти к строке</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>&amp;Строка:</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>&amp;Перейти</translation>
    </message>
    <message>
        <location line="-12" />
        <source>&amp;Cancel</source>
        <translation>&amp;Отмена</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="+34" />
        <source>Getting started</source>
        <translation>Начало работы</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>How to</source>
        <translation>Инструкции</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>Справочник</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>Устранение неполадок</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Terminology</source>
        <translation>Терминология</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="+1356"/>
        <source>&amp;Settings</source>
        <translation>&amp;Настройки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>Удалённый SNMP-агент</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>Журнал проверки</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>сек.</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Использовать пробный пакет для SNMPv3</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Использовать настройки из профиля SNMP-агента</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>Диапазон сканирования</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>Конечный адрес</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>Начальный адрес</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>Локальные подсети</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>IP-сети</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>Адрес/порт</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>Контактное лицо</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>Расположение системы</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>Описание системы</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>Прервать</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>Сканировать</translation>
    </message>
    <message>
        <location line="-852" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — браузер SNMP MIB</translation>
    </message>
    <message>
        <location line="-7" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - браузер SNMP MIB</translation>
    </message>
    <message>
        <location line="+39" />
        <location line="+151" />
        <source>MIB tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>Настройки SNMP-агента</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>Сведения об объекте</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>Загруженный модуль MIB</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>Тайм-аут для каждой версии протокола</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>Настройки агента обнаружения</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>Время работы</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Приёмник ловушек</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Журнал ловушек</translation>
    </message>
    <message>
        <location line="+21" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>Метка времени</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>Тип уведомления</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>Тип сообщения</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>Адрес агента</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location line="+330" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Закладки</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+279" />
        <source>Po&amp;lls</source>
        <translation>О&amp;просы</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Новый модуль MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Открыть модуль MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Save</source>
        <translation>&amp;Сохранить</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Save &amp;As…</source>
        <translation>Сохранить &amp;как…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;О программе SnmpB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Перезагрузить индекс MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Перечитать пути поиска MIB и перестроить дерево MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Импорт MIB…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Скопировать файлы MIB производителя в библиотеку и загрузить их</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Библиотека MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>Показать все индексированные модули MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Проверить синтаксис</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>Выполнить структурные проверки и перечислить все найденные проблемы</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>&amp;Форматировать документ</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Привести отступы модуля к виду, принятому в RFC</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Проверить синтаксис MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Извлечь модуль MIB из RFC…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Профили агентов…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Дерево MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB M&amp;odules</source>
        <translation>&amp;Модули MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Редактор MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Discovery</source>
        <translation>&amp;Обнаружение</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Приёмник ловушек</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>&amp;Журнал</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>&amp;Развернуть всё</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Свернуть всё</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Сочетания клавиш</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>О &amp;Qt</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Профили &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>&amp;Тестовый агент SNMP…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>&amp;Приёмник ловушек</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Параметры…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Перейти к строке…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>Найти в &amp;результатах…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>Найти в результатах</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>&amp;Найти…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>&amp;Заменить…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Несколько привязок переменных…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Остановить обход</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Содержимое ловушки</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Информация о ловушке</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>Включить журналирование стека SNMP</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>Уровни журналирования</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>Событие</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>Отладка</translation>
    </message>
    <message>
        <location line="+48" />
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <location line="+17" />
        <source>&amp;Operations</source>
        <translation>&amp;Операции</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>&amp;Справка</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;Инструменты</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>Создать</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Open</source>
        <translation>Открыть</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save As</source>
        <translation>Сохранить как</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xport Traps…</source>
        <translation>Э&amp;кспорт ловушек…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>Экспорт ловушек</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>Экспорт &amp;результатов запроса…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>В&amp;ыход</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>Выход</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>О программе</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>&amp;Наблюдения</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Добавить этот OID в закладки…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Управление закладками…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Создать опрос…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Управление опросами…</translation>
    </message>
    <message>
        <location line="+20" />
        <source>&amp;Manual</source>
        <translation>&amp;Руководство</translation>
    </message>
    <message>
        <location line="+75" />
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <location line="-39" />
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <location line="+27" />
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Find next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
    <message>
        <source>&amp;Language</source>
        <translation>&amp;Язык</translation>
    </message>
    <message>
        <source>English</source>
        <translation>Английский</translation>
    </message>
    <message>
        <source>Українська</source>
        <translation>Українська</translation>
    </message>
    <message>
        <source>简体中文</source>
        <translation>简体中文</translation>
    </message>
    <message>
        <source>Русский</source>
        <translation>Русский</translation>
    </message>
    <message>
        <source>Svenska</source>
        <translation>Svenska</translation>
    </message>
    <message>
        <source>Ελληνικά</source>
        <translation>Ελληνικά</translation>
    </message>
    <message>
        <source>Français</source>
        <translation>Français</translation>
    </message>
    <message>
        <source>Italiano</source>
        <translation>Italiano</translation>
    </message>
    <message>
        <source>Español</source>
        <translation>Español</translation>
    </message>
    <message>
        <source>Português</source>
        <translation>Português</translation>
    </message>
    <message>
        <source>Listen for &amp;Traps</source>
        <translation>Слушать &amp;трапы</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>Руководство SnmpB</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>Назад</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>Перейти на страницу назад</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>Вперёд</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>Перейти на страницу вперёд</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>Содержание</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="+16" />
        <source>Node</source>
        <translation>Узел</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Scalar</source>
        <translation>Скаляр</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>Строка</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>Столбец</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>Уведомление</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>Группа</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>Группа уведомлений</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>Соответствие</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>Возможности</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>Идентификация модуля</translation>
    </message>
    <message>
        <location line="+11" />
        <source>OBJECT-TYPE</source>
        <translation>OBJECT-TYPE</translation>
    </message>
    <message>
        <location line="+1" />
        <source>OBJECT-IDENTITY</source>
        <translation>OBJECT-IDENTITY</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MODULE-IDENTITY</source>
        <translation>MODULE-IDENTITY</translation>
    </message>
    <message>
        <location line="+1" />
        <source>NOTIFICATION-TYPE</source>
        <translation>NOTIFICATION-TYPE</translation>
    </message>
    <message>
        <location line="+1" />
        <source>TRAP-TYPE</source>
        <translation>TRAP-TYPE</translation>
    </message>
    <message>
        <location line="+1" />
        <source>OBJECT-GROUP</source>
        <translation>OBJECT-GROUP</translation>
    </message>
    <message>
        <location line="+1" />
        <source>NOTIFICATION-GROUP</source>
        <translation>NOTIFICATION-GROUP</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MODULE-COMPLIANCE</source>
        <translation>MODULE-COMPLIANCE</translation>
    </message>
    <message>
        <location line="+1" />
        <source>AGENT-CAPABILITIES</source>
        <translation>AGENT-CAPABILITIES</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+13" />
        <source>OBJECT IDENTIFIER</source>
        <translation>OBJECT IDENTIFIER</translation>
    </message>
    <message>
        <location line="-2" />
        <location line="+5" />
        <source>INTEGER</source>
        <translation>INTEGER</translation>
    </message>
    <message>
        <location line="-4" />
        <source>OCTET STRING</source>
        <translation>OCTET STRING</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unsigned32</source>
        <translation>Unsigned32</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location line="+2" />
        <source>BITS</source>
        <translation>BITS</translation>
    </message>
    <message>
        <location line="+33" />
        <source>current</source>
        <translation>текущий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>устаревший</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>обязательный</translation>
    </message>
    <message>
        <location line="+1" />
        <source>optional</source>
        <translation>необязательный</translation>
    </message>
    <message>
        <location line="+1" />
        <source>obsolete</source>
        <translation>устаревший</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <location filename="../mibeditor.cpp" line="+414" />
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <location line="+229" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Открыть файл MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удалось открыть файл %1: %2.
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>Открыть файл</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Сохранить файл MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>Ошибка </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>Предупреждение </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>Информация </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(уровень %1), строка %2: [%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+102" />
        <location line="+232" />
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location line="-186" />
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>&amp;Отменить</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>&amp;Повторить</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Cu&amp;t</source>
        <translation>Вы&amp;резать</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Copy</source>
        <translation>&amp;Копировать</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Paste</source>
        <translation>&amp;Вставить</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>Переключить &amp;комментарий</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Дублировать строку</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>Удалить &amp;строку</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>Переместить строку &amp;вверх</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>Переместить строку &amp;вниз</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>&amp;Увеличить отступ</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>&amp;Уменьшить отступ</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Дополнить символ</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Zoom &amp;In</source>
        <translation>Увеличить &amp;масштаб</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>Уменьшить &amp;масштаб</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Сбросить масштаб</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Перенос слов</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+54" />
        <location line="+20" />
        <source>Untitled</source>
        <translation>Без имени</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [только для чтения]</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Редактор MIB</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 содержит несохранённые изменения.

Сохранить их перед закрытием?</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 доступен только для чтения.

Вместо этого сохраните копию в коллекцию MIB.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>Не удалось сохранить файл %1: %2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(уровень %1), строка %2: %3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Сначала сохраните модуль: проверка читает файл с диска.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>Запуск проверки MIB…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Проверка завершена. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>Ошибок: %n</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>Предупреждений: %n</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>Информационных сообщений: %n</numerusform>
        </translation>
    </message>
    <message>
        <location line="+112" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Lint: no problems</source>
        <translation>Линт: проблем нет</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Структурные проверки: фигурные скобки, строки, IMPORTS, родительские OID, значения ключевых слов. «Проверить MIB» запускает настоящий компилятор для сохранённого файла.</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>Примечаний: %n — нажмите F7, чтобы показать их.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>Lint: %n problem(s)</source>
        <translation><numerusform>Линт: проблем — %n</numerusform>
        </translation>
    </message>
    <message>
        <location line="+10" />
        <source>First: line %1 — %2</source>
        <translation>Первое: строка %1 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>Проверка синтаксиса: проблем не найдено.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Только структурные проверки. «Проверить MIB» компилирует сохранённый файл с помощью net-snmp для получения достоверного результата.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1, строка %2: %3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>Ошибок: %1, предупреждений: %2, информационных сообщений: %3</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>Открыть файл RFC</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Файлы RFC (*.txt);;Все файлы (*.*)</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+16" />
        <location line="+8" />
        <location line="+34" />
        <location line="+16" />
        <location line="+28" />
        <location line="+127" />
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: извлечение MIB из RFC</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>Не удалось прочитать файл %1: %2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Выберите папку назначения для модулей MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>Каталог не выбран. Отмена.
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Пользователь не имеет прав на запись в каталог. Отмена.
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Не удалось создать файл %1: %2. Отмена.
</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>Файл %1 уже существует.
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>Перезаписать</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>Пропустить</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Не удалось создать файл %1: %2. Пропуск.
</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>Извлечено модулей MIB: %n. Созданы следующие модули MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>Строка: %1, столбец: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>Импорт файлов MIB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Выберите файлы MIB, поставляемые производителем. У каждого файла считывается объявленное имя модуля, файл копируется в вашу коллекцию MIB (или используется на месте), индексируется и компилируется. О недостающих импортах сообщается до того, как что-либо будет загружено.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>Добавить файлы…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>Добавить папку…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>Куда помещать файлы:</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Копировать в мою коллекцию MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Использовать файлы на месте (их папка добавляется в путь поиска MIB)</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cancel</source>
        <translation>Отмена</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Import</source>
        <translation>Импорт</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Add MIB Files</source>
        <translation>Добавить файлы MIB</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>Добавить папку MIB</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>Не файл MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>Выбрано файлов: %n</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>Будет пропущено файлов: %n (не MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>Модулей к импорту: %n</numerusform>
        </translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>skipped — %1</source>
        <translation>пропущено — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 уже существует в вашей коллекции MIB.

Заменить его?</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>Импорт MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>оставлена копия, уже имеющаяся в коллекции (%1)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — не удаётся скопировать в %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>ошибка — не удаётся скопировать в %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>импортировано как %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>Прочитано файлов: %1, импортировано модулей: %2, ошибок: %3, перекрыто: %4</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 файл(ов))</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Перекрыто копией, расположенной ранее в пути поиска MIB:</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>Импорт MIB — Результат</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>Недостающие импорты</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Эти модули импортируются, но отсутствуют в библиотеке MIB:</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Модуль, импортирующий недостающий модуль, не может быть скомпилирован. Найдите файл производителя, определяющий его, или проигнорируйте это и загрузите модуль позже.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Locate…</source>
        <translation>Найти…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Ignore</source>
        <translation>Игнорировать</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Locate Missing MIB Modules</source>
        <translation>Поиск недостающих модулей MIB</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>Фильтр по модулю, файлу или пути…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>Только загруженные</translation>
    </message>
    <message>
        <location line="+18" />
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <location line="+0" />
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Language</source>
        <translation>Язык</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Revision</source>
        <translation>Редакция</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>Импорт…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>Добавить файлы MIB в библиотеку</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>Загрузить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>Компилировать модуль и загружать его заново при каждом запуске</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>Выгрузить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>Убрать модуль из загруженного набора</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>Редактировать</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Открыть файл модуля в редакторе MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>Показать</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>Показать файл в системном файловом менеджере</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Переместить файл в корзину и выгрузить модуль</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>Перекрыт</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>Не загружен</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>Загружен</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>Загружен (зависимость)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>Ожидает</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>Не MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>Доступен</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Не используется: модуль уже определён модулем %1, который расположен раньше в пути поиска MIB.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>Проиндексировано модулей: %1, загружено: %2, с ошибками: %3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · перекрыто: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · путей MIB: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · коллекция: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>Коллекция MIB: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>Пути поиска MIB (%1):</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Язык:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Последняя ревизия:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Размер:&lt;/b&gt; %1 байт</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Перекрыт:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(не используется)&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Ошибка:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Не загружен:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Отсутствуют импорты: %1. Модуль не скомпилируется, пока они не будут в библиотеке; добавьте их через «Импорт».</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Загрузите модуль, чтобы прочитать его DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>Edit MIB</source>
        <translation>Редактировать MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>The file does not exist any more:
%1</source>
        <translation>Файл больше не существует:
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>При каждом запуске уже загружено %n модуль(ей).</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1 (требуется для %2)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>Выгрузить MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Сначала выгрузите модули, которые его импортируют.</translation>
    </message>
    <message>
        <location line="+49" />
        <location line="+29" />
        <location line="+22" />
        <source>Delete MIB</source>
        <translation>Удалить MIB</translation>
    </message>
    <message>
        <location line="-50" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Эти модули отсутствуют в вашей коллекции MIB, поэтому их файлы не затрагиваются:

%1

Используйте «Выгрузить», чтобы прекратить компиляцию модуля, или импортируйте копию — файл в вашей коллекции перекрывает встроенный файл с тем же именем модуля.</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>Переместить %n файл(ов) модулей в корзину?</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Эти модули импортируют удаляемое:
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Эти файлы не удалось переместить в корзину:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>строка %1: %2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ОШИБКА(%1) при загрузке %2: %3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>Повторная загрузка %n модуль(ей) перед остальными: компилятор читает их только на новом дереве.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ни один файл в путях поиска MIB не объявляет %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Компилятор MIB прочитал %1, но не создал для него модуль. Возможно, этому MIB нужна другая версия net-snmp.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 больше нет на диске. Удалите модуль или импортируйте файл снова.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Ошибка: `%1` невозможно загрузить: %2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Неизвестный OID %1
Попытаться загрузить модуль MIB %2, где определён этот OID?</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Автоматическая загрузка MIB в SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="+31" />
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Синтаксис:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+32" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Значение:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+150" />
        <location line="+33" />
        <location line="+71" />
        <source>MIB Operation</source>
        <translation>Операция MIB</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Сначала выберите объект в дереве MIB или строку результата</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 не помещается в подидентификатор OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Диапазон:&lt;/b&gt; </translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ВНИМАНИЕ: объект недоступен для записи!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: открыть файл MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удаётся открыть файл %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="+18" />
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+268" />
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <location line="-266" />
        <location line="+9" />
        <location line="+9" />
        <source>Prompt for Instance…</source>
        <translation>Запросить экземпляр…</translation>
    </message>
    <message>
        <location line="-2" />
        <location line="+259" />
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location line="-250" />
        <source>Set…</source>
        <translation>Установить…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Multiple Varbinds…</source>
        <translation>Несколько VarBind…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>Добавить в список наблюдения</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Закрепить экземпляр этого объекта в списке наблюдения (скаляр читается одним GET)</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>Редактировать файл MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>Показать файл MIB</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>Выбрать экземпляр</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>Получить следующий</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>Табличный вид</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Дерево перестроено за %1 мс (модулей: %2, компиляция за %3 мс).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Адрес агента пуст. Введите IP-адрес (например, 192.0.2.10) или DNS-имя (например, switch-01.example.net).</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>«%1» — корректное DNS-имя, но этот компьютер не может его разрешить. Проверьте написание или введите числовой адрес (например, 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Адрес агента содержит пробел. IP-адрес или DNS-имя не могут содержать пробелы.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>Адрес агента содержит «/». У порта есть отдельное поле; удалите «/» и число после него.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>«%1» не является корректным IPv4-адресом: каждая из четырёх частей должна быть числом от 0 до 255.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>«%1» не является ни IP-адресом, ни DNS-именем. DNS-имя состоит из букв, цифр, дефисов и подчёркиваний, разделённых точками (например, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="+41" />
        <location line="+14" />
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <location line="-13" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Копировать числовой идентификатор объекта в буфер обмена</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <location line="+62" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>Также определён в</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>Выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>(безымянный узел)</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Производные от предложения INDEX строки, к которой принадлежит этот столбец.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — выберите узел дерева или строку результата либо введите OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>OID для операции</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Выполнить GET для экземпляра из поля OID (Enter)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>Следующий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>Выполнить GETNEXT для OID в поле</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>Выполнить GETBULK для OID в поле</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>Обойти все экземпляры с указанного OID и ниже</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Задать…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Показать таблицу MIB, которой принадлежит этот OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>Остановить выполняющийся обход (Esc)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <location filename="../pollpanel.cpp" line="+299" />
        <source>&amp;New…</source>
        <translation>&amp;Создать…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>Создать новый опрос</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;Изменить…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>Изменить выбранный опрос</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+178" />
        <location line="+4" />
        <source>&amp;Start</source>
        <translation>&amp;Запустить</translation>
    </message>
    <message>
        <location line="-181" />
        <source>Run or pause the selected poll</source>
        <translation>Запустить или приостановить выбранный опрос</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Удалить выбранный опрос (Delete)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;Экспорт…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Записать выборки выбранного опроса в файл CSV</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Status</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Interval</source>
        <translation>Интервал</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+17" />
        <source>Series</source>
        <translation>Ряды</translation>
    </message>
    <message>
        <location line="-11" />
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>Текущее</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>Мин.</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>Среднее</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>Макс.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>Статистика опроса</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>Опросы не заданы. Создайте опрос с помощью «Создать».</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>Из предыдущего сеанса восстановлено опросов: %1.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>Остано&amp;вить</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>выполняется</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>остановлен</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Профиль агента ещё не создан. Создайте его в разделе «Инструменты → Профили агентов», затем создайте опрос.</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Создан опрос %1; рядов: %2.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем измените его.</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>Опрос %1 сохранён.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Опрос %1 выполняется; график заполняется каждые %2 с.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Опрос %1 остановлен. Его выборки сохраняются до закрытия приложения.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем удалите его.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>Опрос %1 удалён.</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал».</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Агент вернул значение, не являющееся числом (%1). На график можно выводить только счётчики, датчики, целые числа и тики времени.</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>Итого (все ряды)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>Время (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>Опрос</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location line="+0" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location line="+20" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>У %1 пока нет выборок. Запустите опрос и выполните экспорт после его завершения.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>Экспорт выборок опроса</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Файлы CSV (*.csv);;Все файлы (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>Не удалось открыть %1: %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>Экспортировано %1 выборок в %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>Настройки</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства транспорта&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Включить протокол IPv4 (Internet Protocol v4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Включить протокол IPv6 (Internet Protocol v6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>Автоматическая загрузка MIB при обходе</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>Включить</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>Включать и запрашивать загрузку</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства дерева MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>Сбросить настройки по умолчанию</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>Пути поиска модулей MIB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства модулей&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>Добавить</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Свойства ловушек&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Порты прослушивания ловушек</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>Номер порта IPv4</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>Номер порта IPv6</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>Отображение</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Показывать имя хоста агента (разрешение DNS)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>Всегда разворачивать привязки содержимого ловушек</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Modules</source>
        <translation>Модули</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Traps</source>
        <translation>Трапы</translation>
    </message>
    <message>
        <location line="+108" />
        <source>Restart needed</source>
        <translation>Требуется перезапуск</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Транспортный протокол SnmpB изменился.
Перезапустите SnmpB, чтобы изменения вступили в силу.</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>Пути к MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Эти каталоги MIB не являются полными путями:

%1

Нажмите «Добавить», чтобы выбрать каталог, или укажите полный путь (например, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>Добавить каталог MIB</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>В пути поиска должен оставаться хотя бы один каталог MIB. Удаление не выполнено.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Ваша коллекция MIB. Сюда попадают импортируемые файлы и сохранения из редактора; она всегда идёт первой.</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>Предупреждение SnmpB</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>Необходимо включить хотя бы один транспортный протокол.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Браузер SNMP MIB, редактор и приёмник трапов</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>Файл модуля MIB для открытия в редакторе</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>не удаётся прочитать файл: %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>не MIB: файл слишком короткий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>не MIB: отсутствует "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>Отсутствует "%1 DEFINITIONS ::= BEGIN": это не модуль MIB.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>Модуль не завершён: в конце файла отсутствует "END".</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Строка в кавычках не закрыта. Всё после неё разбирается как текст.</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>Непарная "}": здесь нет открытой фигурной скобки.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>Непарная ")": здесь нет открытой круглой скобки.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Эта "{" не закрыта. Обычно причина — отсутствующее назначение OID или лишняя фигурная скобка в DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>Эта "(" не закрыта.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>В предложении IMPORTS отсутствует завершающая ";".</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Импорт из "%1", который отсутствует в библиотеке MIB. Импортируйте его, иначе модуль не скомпилируется.</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" уже определён в строке %2.</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>По соглашению имена объектов начинаются со строчной буквы.</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>В этом файле объявлено предложений MODULE-IDENTITY: %1; в модуле должно быть ровно одно.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" не определён в этом модуле и не импортирован. Добавьте его в предложение IMPORTS, иначе OID не будет разрешён.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Этот OID ({%1 %2}) уже назначен в строке %3.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>В OBJECT-TYPE "%1" отсутствует предложение SYNTAX.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>В OBJECT-TYPE "%1" отсутствует предложение STATUS.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>В OBJECT-TYPE "%1" отсутствует предложение доступа (MAX-ACCESS в SMIv2, ACCESS в SMIv1).</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" не является значением доступа. Используйте одно из значений: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" не является значением STATUS. Используйте current, deprecated или obsolete.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>Лишняя запятая перед "}".</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Текст после "END". Всё здесь игнорируется компилятором.</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>порт уже используется другим процессом</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>для порта требуется привилегия, которой у этого пользователя нет</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>адрес не принадлежит этому хосту</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>для порта требуется привилегия, которой у этого пользователя нет (порты ниже 1024)</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>ошибка сокета %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>Добавить этот OID в закладки</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>Имя закладки</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>Идентификатор объекта</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>Закладка</translation>
    </message>
    <message>
        <location line="+5" />
        <location filename="../pollpanel.cpp" line="-746" />
        <source>&amp;Name</source>
        <translation>&amp;Имя</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>A&amp;gent</source>
        <translation>А&amp;гент</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Manage Bookmarks</source>
        <translation>Управление закладками</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Bookmarks</source>
        <translation>Закладки</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>&amp;Восстановить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Выбрать агента и объект этой закладки в главном окне</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Удалить выбранную закладку из списка</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>Закладок пока нет</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — агент %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>текущий</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата либо введите OID, затем снова добавьте его в закладки.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID пуст. Выберите объект или введите OID, затем снова добавьте его в закладки.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 уже добавлен в закладки как "%2" для этого агента. Удалите эту закладку или выберите другого агента.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>Изменить опрос</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>Создать опрос</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>Имя опроса</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>Интервал опроса в секундах</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>Агенты для опроса</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>Переменные для опроса</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>Идентификатор объекта для добавления</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>&amp;Добавить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>Добавить &amp;текущий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Добавить OID, который сейчас показан в адресной строке</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>Начать сразу</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Inter&amp;val</source>
        <translation>Интер&amp;вал</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Agents</source>
        <translation>&amp;Агенты</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Variables</source>
        <translation>&amp;Переменные</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Поле OID пусто. Введите OID или сначала выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 уже есть в списке переменных.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Имя опроса не задано. Назовите опрос так, чтобы было понятно, что он отслеживает.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Опрос с именем "%1" уже существует. Выберите другое имя.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Интервал должен быть от 1 до 3600 секунд.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>В опросе нет агента. Добавьте в опрос хотя бы один профиль агента.</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>В опросе нет переменной. Добавьте в опрос хотя бы один OID.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 на %2 встречается дважды в списке переменных. Удалите дубликат.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Здесь нет хранилища учётных данных операционной системы, поэтому %1 хранятся на диске в виде открытого текста и доступны только вашей учётной записи. На машине с keyring или keychain они хранятся в зашифрованном виде.</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>Не удалось создать сессию IPv4.
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Не удалось создать сессии IPv4 и IPv6.
%1
Прерывание.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>Не удалось создать сессию IPv6.
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Не удалось создать сессию IPv4.
%1
Прерывание.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Не удалось создать сессию IPv6.
%1
Прерывание.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Не включён ни один транспортный протокол. Прерывание.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>Агент отклонил запрос</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="+112" />
        <location line="+11" />
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Копировать числовой OID экземпляра в буфер обмена</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <location line="+63" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>Также определён в</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>Значение по умолчанию</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Этот OID не определён ни в одном загруженном модуле MIB. Загрузите модуль, который его объявляет, чтобы увидеть синтаксис, доступ и описание.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+26" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location line="-17" />
        <source>Show raw bytes</source>
        <translation>Показать необработанные байты</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Показать байты, отправленные агентом, в виде шестнадцатеричного дампа вместо отформатированного текста</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Значение, которое вернул этот агент, в виде, определённом его синтаксисом.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>Тип при передаче</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>&amp;Получить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>Получить &amp;следующий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Обход поддерева</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>&amp;Табличный вид</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>З&amp;адать…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>Прочитать этот экземпляр ещё раз (GET)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Прочитать следующий экземпляр в дереве (GETNEXT)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>Обойти все экземпляры на этом объекте и ниже</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Открыть MIB-таблицу, к которой относится этот объект</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>Копировать &amp;значение</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>Копировать &amp;строку</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>(без имени MIB)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>Неразрешённый объект</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Получено из предложения INDEX строки, к которой относится этот столбец.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 байт(ов)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 символ(ов)</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>Этот объект не входит в MIB-таблицу</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>Открыть таблицу, к которой относится этот объект</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — привязка переменной</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>необработанное: </translation>
    </message>
    <message>
        <location line="+75" />
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location line="+94" />
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>Экземпляр индекса %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>Фильтровать результаты по OID, имени или значению</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>Фильтр результатов</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>Скрыть ошибки</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Скрыть строки, в статусе которых указано исключение (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Копировать выбранные строки в виде текста, разделённого табуляцией (Ctrl+C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>Копировать все</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>Копировать все видимые строки со строкой заголовка</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>Экспорт CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Записать видимые строки в CSV-файл (RFC 4180)</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>Результат табличного представления</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>Запрос ещё не выполнялся</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%1 из %2 строк</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>Файлы CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>Экспортировано %1 строк в %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>Показать подробности…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get Next</source>
        <translation>Получить следующий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk Subtree</source>
        <translation>Обход поддерева</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>Табличный вид</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Установить…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>Добавить в наблюдаемые</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>Копировать ячейку</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>Копировать строку</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>Копировать все строки</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>Замена текста</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>&amp;Заменить:</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>С &amp;учётом регистра</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>&amp;Заменить</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>Заменить &amp;все</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 вне диапазона, допускаемого этим типом (%2). Введите значение из этого диапазона или именованное значение.%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> Тип: %1.</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 — слишком длинный интервал для TimeTicks. Счётчик хранит сотые доли секунды, от 0 до 4294967295 (примерно 497 дней), поэтому более длительный интервал задать нельзя.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Шестнадцатеричное значение после 0x должно содержать чётное число цифр, например 0x00a1ff. Допускается также обычный текст: он отправляется как свои байты в UTF-8.</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 и %2 обозначают разные значения. Введите только метку, только число или исправьте число в скобках.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2. Допускается также обычное число.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 не является неотрицательным числом. Счётчики считают только вверх: введите значение от 0 до 4294967295.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 не является целым числом. Введите число или именованное значение в виде "метка (число)".</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>%1 не является значением 64-битного счётчика. Введите число от 0 до 18446744073709551615.</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 не является длительностью. Введите в формате, который показывает это приложение (например «14d 06:56:07.89» или «7.89»), либо исходное значение в сотых долях секунды.</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 слишком велико. В этом поле допустимы номера битов до 1023, а MIB-модули не именуют биты дальше нескольких десятков; более длинное значение вводите в шестнадцатеричном виде (например, 0x00a1ff).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 не является именем бита этого типа. Именованные биты: %2. Также принимаются номера битов и шестнадцатеричные значения с 0x.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0); столбец необработанных данных в строке результата имеет именно такой вид.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 не состоит из четырёх байт. IPv4-адрес состоит из четырёх байт: введите его в точечном виде (192.0.2.10) или укажите ровно четыре байта в hex (0x0a171713).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 не является IPv4-адресом. Введите его в точечном виде (например, 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>Этот синтаксис нельзя установить.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID пуст. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0), не более 128 дуг.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не является числом. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не помещается в беззнаковый субидентификатор.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: при %2 вторая дуга не больше 39 (RFC 2578, раздел 3.5).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: первая дуга не больше 2 (RFC 2578, раздел 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>Не удалось сбросить привилегии root: %1</translation>
    </message>
    <message>
        <location line="+13" />
        <location line="+16" />
        <location line="+446" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location line="-199" />
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Загрузка MIB при запуске завершена за %1 мс. Вкладка «Журнал» сообщает, на что ушло время каждой загрузки (компиляция или построение дерева).</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>Обозреватель MIB</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>Результаты запросов</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Приёмник трапов</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB Library</source>
        <translation>Библиотека MIB</translation>
    </message>
    <message>
        <location line="+106" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Не удалось сохранить настройки: %1 недоступен для записи.

Профили, пути MIB и раскладка окон будут потеряны при выходе из SnmpB. Исправьте права доступа к этому каталогу или укажите в переменной XDG_CONFIG_HOME принадлежащий вам каталог.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Агент из закладки «%1» больше не существует; продолжает использоваться текущий выбранный агент. Добавьте профиль заново или измените закладку.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>OID из закладки %1 не соответствует объекту в загруженных MIB-модулях. Загрузите его модуль или проверьте закладку.</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Обозреватель SNMP MIB, редактор MIB и приёмник трапов.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторские права&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (первоначальный автор)&lt;br&gt;Домашняя страница проекта: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Первоначальный проект: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реализованные стандарты&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфиденциальность USM — AES, RFC 3826&lt;br&gt;Аутентификация USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — модель управления доступом на стороне агента; приложение управления её не реализует.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Собрано с использованием&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — компилятор MIB&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Лицензия&lt;/b&gt;&lt;br&gt;Эта программа является свободным программным обеспечением: вы можете распространять её и/или изменять на условиях GNU General Public License, опубликованной Фондом свободного программного обеспечения, версии 2 Лицензии или (по вашему выбору) любой более поздней версии.&lt;br&gt;Эта программа распространяется в надежде, что она будет полезной, но БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ; даже без подразумеваемой гарантии ТОВАРНОЙ ПРИГОДНОСТИ или ПРИГОДНОСТИ ДЛЯ КОНКРЕТНОЙ ЦЕЛИ. Подробнее см. GNU General Public License: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Исходный код&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>О SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>Изменение языка вступит в силу после перезапуска приложения.</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Переключить язык интерфейса на %1? Приложение будет перезапущено.</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>Тестовый агент SnmpB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>Строки таблицы</translation>
    </message>
    <message>
        <location line="+6" />
        <location line="+5" />
        <source> ms</source>
        <translation> мс</translation>
    </message>
    <message>
        <location line="-4" />
        <source>Minimum delay before each answer</source>
        <translation>Минимальная задержка перед каждым ответом</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>Максимальная задержка перед каждым ответом</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Ограничение ответа GETBULK (varbinds)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>Прослушивать UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>Прослушивать TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>Транспорты</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>Сообщество</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>никогда</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>Отбрасывать каждый N-й запрос</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>Отправлять только половину каждого ответа</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>Сбои</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Закрытие этого окна останавливает агент и освобождает порты.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Не прослушивается: сообщество не должно быть пустым (RFC 3584 ограничивает длину диапазоном 1..255).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Не прослушивается: на проводе сообщество занимает %1 байт — больше 255, допустимых RFC 3584 (не-ASCII символы занимают более одного байта).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Невозможно прослушивать udp:%1: %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Невозможно прослушивать tcp:%1: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Запросов: %1, отвечено: %2, отброшено: %3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Запрос %1: дейтаграмма не декодируется, отброшен</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Запрос %1: PDU не декодируется, отброшен</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>Запрос %1: отклонён (%2, сообщество не совпадает), отброшен</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Запрос %1: неподдерживаемый тип PDU %2, отброшен</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>Запрос %1: не удалось закодировать ответ</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Запрос %1: получен ответ от %2 (%3 varbinds), всего ответов: %4</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>Запрос %1: отброшен намеренно</translation>
    </message>

    <message>
        <location line="+10" />
        <location line="+13" />
        <location line="+14" />
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Не удается прослушивать tls:%1: порт занят TCP-прослушивателем</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>Набор сертификатов CA клиента</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>Набор сертификатов CA клиента (PEM)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Прослушивать TLS (SNMP через TLS)</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>Прослушивание на %1, сообщество &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Набор сертификатов CA в формате PEM для проверки клиентских сертификатов</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>Файл сертификата PEM</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>Файл закрытого ключа PEM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>Требовать клиентский сертификат</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>Сертификат сервера</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>Сертификат сервера (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>Ключ сервера</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>Закрытый ключ сервера (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>TCP port</source>
        <translation>Порт TCP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>TLS connection from %1:%2</source>
        <translation>TLS-подключение от %1:%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>Прослушивание TLS на порту %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>TLS port</source>
        <translation>Порт TLS</translation>
    </message>
    <message>
        <location line="+7" />
        <source>UDP port</source>
        <translation>Порт UDP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>для проверки клиентских сертификатов требуется набор сертификатов CA клиента</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>не удается прочитать файл сертификата</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>сертификат не является корректным PEM-сертификатом</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>файл CA клиента не содержит сертификатов PEM</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>не удается прочитать файл CA клиента</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>не удается прочитать файл ключа</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>не удается прочитать ключ PEM (неверная парольная фраза?)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>tcp port %1</source>
        <translation>порт TCP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tcp port %1: %2</source>
        <translation>порт TCP %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1</source>
        <translation>порт TLS %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tls port %1: %2</source>
        <translation>порт TLS %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>порт TLS %1: и TCP, и TLS работают поверх TCP и не могут использовать один порт; назначьте одному из них другой порт</translation>
    </message>
    <message>
        <location line="+38" />
        <source>udp port %1</source>
        <translation>порт UDP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>udp port %1: %2</source>
        <translation>порт UDP %1: %2</translation>
    </message></context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="+38" />
        <source>Poll graph</source>
        <translation>График опроса</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Данных пока нет. График заполняется по мере опроса.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 не задан.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 должен быть абсолютным путём: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 не должен содержать "..": %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 не существует: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 не является каталогом: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 не является файлом: %2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>не удалось прочитать сертификат: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>не является сертификатом PEM: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>не удалось прочитать закрытый ключ: %1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Имя безопасности TLS пусто. Агент извлекает его из клиентского сертификата, и контроль доступа выполняется по нему.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Неподдерживаемая минимальная версия TLS.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Закрытый ключ не соответствует сертификату: %1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>Клиентский сертификат ещё не вступил в силу: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>Срок действия клиентского сертификата истёк: %1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>Не удалось выделить хранилище доверенных сертификатов.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Хранилище доверенных сертификатов не содержит пригодных сертификатов CA (для каталога выполните c_rehash): %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Закреплённый отпечаток должен быть дайджестом SHA-256 (64 шестнадцатеричные цифры).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Журнал трапов (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>Экспортировать все трапы…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>Экспортировать выбранные трапы…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>Очистить журнал</translation>
    </message>
    <message>
        <location line="+26" />
        <location line="+13" />
        <location line="+16" />
        <source>Export traps</source>
        <translation>Экспорт трапов</translation>
    </message>
    <message>
        <location line="-28" />
        <source>There is no trap to export.</source>
        <translation>Нет трапов для экспорта.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>Файл CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>Файл JSON (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location line="-516" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Имя:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location line="+4" />
        <location line="+30" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="-25" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Единицы:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Модуль:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+6" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Ссылка:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <location line="+6" />
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="-2" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Описание:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+16" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Предприятие:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Community: %1</source>
        <translation>Сообщество: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>Привязки (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>Не удалось начать прослушивание на %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Профили USM SNMPv3</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>Нет</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>Протокол шифрования</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>Пароль аутентификации</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>Протокол аутентификации</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>Пароль шифрования</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>Имя пользователя безопасности</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Парольная фраза короче 8 октетов (минимум по RFC 3414; она локализуется из байтов UTF-8, причём символы вне ASCII занимают более одного байта каждый).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <location line="-515" />
        <source>&amp;New USM profile</source>
        <translation>&amp;Создать профиль USM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Удалить профиль USM</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>Пользователи USM</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить пользователей USM: не удалось обратиться к хранилищу учётных данных операционной системы, например, потому что связка ключей заблокирована. Ничего не было записано; пользователи на диске не изменены.</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>Множественные привязки переменных</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>Операция привязки</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>Операция SNMP</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>&amp;Создать</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Edit</source>
        <translation>&amp;Изменить</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Delete</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Delete A&amp;ll</source>
        <translation>Удалить &amp;все</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>Переместить &amp;вверх</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>Переместить в&amp;низ</translation>
    </message>
    <message>
        <location line="+34" />
        <source>&amp;Get</source>
        <translation>&amp;GET</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Next</source>
        <translation>GET &amp;NEXT</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Bulk</source>
        <translation>GET &amp;BULK</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Set</source>
        <translation>&amp;SET</translation>
    </message>
    <message>
        <location line="+27" />
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location line="+5" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="+74" />
        <location line="+44" />
        <source>New VarBind</source>
        <translation>Новый VarBind</translation>
    </message>
    <message>
        <location line="+34" />
        <location line="+6" />
        <source>Edit VarBind</source>
        <translation>Изменить VarBind</translation>
    </message>
    <message>
        <location line="-5" />
        <source>Select a single variable binding</source>
        <translation>Выберите одну привязку переменной</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>изменено</translation>
    </message>
    <message>
        <location line="+33" />
        <source>previous: %1</source>
        <translation>предыдущее: %1</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Changed</source>
        <translation>Изменено</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>Добавить текущий</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Закрепить OID, отображаемый в адресной строке</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>Добавить наблюдение</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Удалить выбранное наблюдение (Delete)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>Удалить наблюдение</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Опросить все наблюдения у выбранного агента</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>Обновить наблюдения</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Пока нет закреплённых наблюдений. Добавьте одно из адресной строки.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>Из предыдущего сеанса восстановлено наблюдений: %1.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата, либо введите OID, затем снова добавьте наблюдение.</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 уже закреплён. Наблюдение выполняет запрос один раз, а не два.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Закреплён %1. Нажмите «Обновить», чтобы выполнить запрос.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Нечего обновлять. Сначала добавьте наблюдение.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал» и повторите обновление.</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 — ответ получен</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 — сбой</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 — изменено</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 не опрошен: запрос завершился ошибкой, остальные наблюдения относятся к тому же агенту.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Обновлено наблюдений: %1; %2.</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Наблюдение не выбрано. Щёлкните строку или выберите её стрелками, затем удалите.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>Наблюдение для %1 удалено.</translation>
    </message>
</context>
</TS>