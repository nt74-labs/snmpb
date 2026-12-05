<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ru_RU">
<context>
    <name>Agent</name>
    <message>
        <source>not listening</source>
        <translation>не прослушивается</translation>
    </message>
    <message>
        <source>reception disabled: %1</source>
        <translation>приём отключён: %1</translation>
    </message>
    <message>
        <source>listening on %1</source>
        <translation>прослушивание на %1</translation>
    </message>
    <message>
        <source>Rejected</source>
        <translation>Отклонено</translation>
    </message>
    <message>
        <source>Unknown</source>
        <translation>Неизвестно</translation>
    </message>
    <message>
        <source>Notification rejected: %1</source>
        <translation>Уведомление отклонено: %1</translation>
    </message>
    <message>
        <source>the file has no entry for this installation</source>
        <translation>в файле нет записи для этой установки</translation>
    </message>
    <message>
        <source>the file could not be opened</source>
        <translation>не удалось открыть файл</translation>
    </message>
    <message>
        <source>the stored engine ID is too long</source>
        <translation>сохранённый engine ID слишком длинный</translation>
    </message>
    <message>
        <source>the file is damaged</source>
        <translation>файл повреждён</translation>
    </message>
    <message>
        <source>the file could not be created (is the directory writable?)</source>
        <translation>не удалось создать файл (каталог доступен для записи?)</translation>
    </message>
    <message>
        <source>the new file could not be moved into place</source>
        <translation>не удалось переместить новый файл на место</translation>
    </message>
    <message>
        <source>status %1</source>
        <translation>состояние %1</translation>
    </message>
    <message>
        <source>Trap reception on %1 stopped: the socket failed permanently.</source>
        <translation>Приём ловушек на %1 остановлен: сокет окончательно отказал.</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Не удалось прочитать счётчик загрузок движка SNMPv3 из %1:
%2.

Запросы SNMPv3 по-прежнему работают; счётчик начинается с нуля, поэтому агент, который помнит этого клиента, может отвечать NotInTimeWindow, пока не запомнит его заново.</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>Не удалось записать счётчик загрузок движка SNMPv3 в %1:
%2.

Исправьте права доступа к этому каталогу. Без счётчика агент после перезапуска может отклонять запросы этого клиента как воспроизведённые.</translation>
    </message>
    <message>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Не удалось создать модель обработки сообщений SNMPv3: %1.

SNMPv1 и v2c не затронуты; запросы SNMPv3 будут завершаться ошибкой, пока это не будет исправлено.</translation>
    </message>
    <message>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Не удалось загрузить файл пользователей USM %1 (%2). Запросы SNMPv3 будут завершаться с ошибкой Unknown SecurityName, пока пользователи не будут введены заново.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение при запуске на вкладке «Журнал».</translation>
    </message>
    <message>
        <source>The OID of this request is not valid: %1</source>
        <translation>OID этого запроса недействителен: %1</translation>
    </message>
    <message>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Профиль TLS &quot;%1&quot; требует SNMPv3 (TSM). Выберите SNMPv3 для этого агента.</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation>Недопустимый адрес или DNS-имя: %1</translation>
    </message>
    <message>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>Нельзя использовать настройки TLS профиля &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>Could not establish the TLS context of profile &quot;%1&quot;: %2</source>
        <translation>Не удалось установить контекст TLS профиля &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>Could not send the %1 request: %2</source>
        <translation>Не удалось отправить запрос %1: %2</translation>
    </message>
    <message>
        <source>Query started</source>
        <translation>Запрос запущен</translation>
    </message>
    <message>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Завершено: 1 запрос, 1 объект — единственный объект без вложенных, поэтому использован GET.</translation>
    </message>
    <message>
        <source>The response contained no variable bindings</source>
        <translation>Ответ не содержал привязок переменных</translation>
    </message>
    <message>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID не возрастает: обход остановлен на %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Остановлено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Завершено: запросов — %1, объектов — %2</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент по адресу %1:%2 не ответил на запрос engine ID по RFC 5343:
%3

Либо соединение TLS не установилось, либо оно установилось, но агент не отвечает на snmpEngineID.0. Проверьте, что агент обслуживает TLS на этом порту и что он доверяет этому сертификату клиента; если оба условия выполняются, введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>Соединение TLS с %1:%2 завершилось ошибкой до обмена engine ID:
%3

Проверьте, что агент принимает TLS на этом порту и что он доверяет этому сертификату клиента.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Ответ агента с engine ID не содержал varbind.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент ответил на запрос engine ID значением %1.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент вернул пустой engine ID.

Введите engine ID агента в поле контекста SNMPv3 профиля.</translation>
    </message>
    <message>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Запрос не был сформирован: текущий профиль агента нельзя использовать (см. только что показанное сообщение).</translation>
    </message>
    <message>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Профиль агента &quot;%1&quot; больше не существует. Добавьте его снова или удалите эту серию из опроса.</translation>
    </message>
    <message>
        <source>The agent did not answer: %1</source>
        <translation>Агент не ответил: %1</translation>
    </message>
    <message>
        <source>The agent refused the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
    <message>
        <source>End of MIB View</source>
        <translation>Конец представления MIB</translation>
    </message>
    <message>
        <source>INFORM not answered: %1</source>
        <translation>Нет ответа на INFORM: %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Остановлено после %1 запрос(ов), %2 строк(и)</translation>
    </message>
    <message>
        <source>Loading %1…</source>
        <translation>Загрузка %1…</translation>
    </message>
    <message>
        <source>Transport error: %1</source>
        <translation>Ошибка транспорта: %1</translation>
    </message>
    <message>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>Нет объектов на %1 или ниже; следующий объект агента — %2</translation>
    </message>
    <message>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 — узел скаляра; его экземпляр — %1.0</translation>
    </message>
    <message>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 — узел типа «%2», а не экземпляр; используйте Get Next, Bulk или Walk, чтобы перейти к экземплярам ниже него</translation>
    </message>
    <message>
        <source>table</source>
        <translation>таблица</translation>
    </message>
    <message>
        <source>table column</source>
        <translation>столбец таблицы</translation>
    </message>
    <message>
        <source>group</source>
        <translation>группа</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Готово: 0 объектов: агент не вернул ничего на %1 или ниже.</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Готово: 0 объектов: %1.</translation>
    </message>
    <message>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, дубликатов OID объединено: %1</translation>
    </message>
    <message>
        <source>Set finished: %1 object(s)</source>
        <translation>Операция Set завершена: объектов: %1</translation>
    </message>
    <message>
        <source>Set failed: %1</source>
        <translation>Ошибка операции Set: %1</translation>
    </message>
    <message>
        <source>Set started</source>
        <translation>Операция Set запущена</translation>
    </message>
    <message>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Отмена: выделение не является таблицей или строкой</translation>
    </message>
    <message>
        <source>Aborting: the table has no row</source>
        <translation>Отмена: в таблице нет строк</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <source>Collecting table objects…</source>
        <translation>Сбор объектов таблицы…</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the first row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос первой строки</translation>
    </message>
    <message>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID не возрастает: агент снова вернул %1</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос строки</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a cell request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос ячейки</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <source>Could not read the table: %1</source>
        <translation>Не удалось прочитать таблицу: %1</translation>
    </message>
    <message>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Тайм-аут: нет ответа от %1 после %2 с × %3 повторных попыток</translation>
    </message>
    <message>
        <source>No response received: %1</source>
        <translation>Ответ не получен: %1</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the next row request</source>
        <translation>Не удалось прочитать таблицу: не удалось отправить запрос следующей строки</translation>
    </message>
    <message>
        <source>Finished: %1 row(s)</source>
        <translation>Готово: %1 строк(и)</translation>
    </message>
    <message>
        <source>Select the table instance to query</source>
        <translation>Выберите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <source>Type the table instance to query</source>
        <translation>Введите экземпляр таблицы для запроса</translation>
    </message>
    <message>
        <source>Type an Instance</source>
        <translation>Введите экземпляр</translation>
    </message>
    <message>
        <source>No Such Object</source>
        <translation>Нет такого объекта</translation>
    </message>
    <message>
        <source>No Such Instance</source>
        <translation>Нет такого экземпляра</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Выбрать экземпляр</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <source>Profile</source>
        <translation>Профиль</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Target SNMP Agent</source>
        <translation>Целевой SNMP-агент</translation>
    </message>
    <message>
        <source>Address/hostname</source>
        <translation>Адрес/имя хоста</translation>
    </message>
    <message>
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <source>Timeout and Retries</source>
        <translation>Тайм-аут и повторы</translation>
    </message>
    <message>
        <source>Timeout (sec)</source>
        <translation>Тайм-аут (с)</translation>
    </message>
    <message>
        <source>Retries</source>
        <translation>Число повторов</translation>
    </message>
    <message>
        <source>Select the SNMP version to use</source>
        <translation>Выберите используемую версию SNMP</translation>
    </message>
    <message>
        <source>Supported SNMP Version</source>
        <translation>Поддерживаемая версия SNMP</translation>
    </message>
    <message>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Строки сообщества для SNMPv1/v2c можно ввести здесь</translation>
    </message>
    <message>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Сообщества</translation>
    </message>
    <message>
        <source>Read community</source>
        <translation>Сообщество для чтения</translation>
    </message>
    <message>
        <source>Write community</source>
        <translation>Сообщество для записи</translation>
    </message>
    <message>
        <source>SNMP Agent Profiles</source>
        <translation>Профили SNMP-агента</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP — транспорт SNMP по умолчанию. TCP описан в RFC 3430 и предназначен для агентов, не принимающих дейтаграммы (или когда межсетевой экран пропускает их только как поток).</translation>
    </message>
    <message>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) или TLS поверх TCP (RFC 6353). TLS требует SNMPv3 с моделью транспортной безопасности (TSM); поля пользователя USM в этом случае не используются.</translation>
    </message>
    <message>
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <source>TLS</source>
        <translation>TLS</translation>
    </message>
    <message>
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Общие свойства&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Неповторяемые</translation>
    </message>
    <message>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Макс. число повторений</translation>
    </message>
    <message>
        <source>SNMPv3 context</source>
        <translation>Контекст SNMPv3</translation>
    </message>
    <message>
        <source>Context Name</source>
        <translation>Имя контекста</translation>
    </message>
    <message>
        <source>Context Engine ID</source>
        <translation>Engine ID контекста</translation>
    </message>
    <message>
        <source>SNMPv3 user (USM)</source>
        <translation>Пользователь SNMPv3 (USM)</translation>
    </message>
    <message>
        <source>Security Level</source>
        <translation>Уровень безопасности</translation>
    </message>
    <message>
        <source>Security Name</source>
        <translation>Имя безопасности</translation>
    </message>
    <message>
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS — это SNMPv3 с моделью транспортной безопасности (RFC 5591): сертификат удостоверяет идентичность, поэтому пользователь USM не используется. Указанное ниже имя безопасности должно совпадать с тем, которое агент извлекает из сертификата этого клиента (net-snmp: certSecName; SNMP4J: сопоставление сертификата). Пути должны быть абсолютными.</translation>
    </message>
    <message>
        <source>Client certificate</source>
        <translation>Сертификат клиента</translation>
    </message>
    <message>
        <source>Certificate (PEM)</source>
        <translation>Сертификат (PEM)</translation>
    </message>
    <message>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <source>Private key (PEM)</source>
        <translation>Закрытый ключ (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <source>Trust store (CA)</source>
        <translation>Хранилище доверия (CA)</translation>
    </message>
    <message>
        <source>Security name (TSM)</source>
        <translation>Имя безопасности (TSM)</translation>
    </message>
    <message>
        <source>Server verification</source>
        <translation>Проверка сервера</translation>
    </message>
    <message>
        <source>Expected server identity</source>
        <translation>Ожидаемый идентификатор сервера</translation>
    </message>
    <message>
        <source>profile address when empty</source>
        <translation>адрес профиля, если пусто</translation>
    </message>
    <message>
        <source>Minimum TLS version</source>
        <translation>Минимальная версия TLS</translation>
    </message>
    <message>
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <source>Verify the server certificate identity</source>
        <translation>Проверять идентификатор сертификата сервера</translation>
    </message>
    <message>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Закреплённый отпечаток SHA-256</translation>
    </message>
    <message>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>необязательно; AA:BB:… или 64 шестнадцатеричные цифры</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <source>At least one protocol must be selected
</source>
        <translation>Нужно выбрать хотя бы один протокол
</translation>
    </message>
    <message>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Имя сообщества не должно быть пустым (RFC 3584 ограничивает его 1..255 октетами).</translation>
    </message>
    <message>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>Имя сообщества длиннее 255 байт в передаваемом виде (ограничение RFC 3584; символы вне ASCII занимают больше одного байта).</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Context engine ID должен состоять из чётного числа шестнадцатеричных цифр (например, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Context engine ID имеет длину %1 октет(ов), но RFC 3411 ограничивает snmpEngineID диапазоном 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <source>&amp;New agent profile</source>
        <translation>&amp;Новый профиль агента</translation>
    </message>
    <message>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Удалить профиль агента</translation>
    </message>
    <message>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>IP-адрес, IPv6-литерал ([::1]) или DNS-имя (switch-01.example.net)</translation>
    </message>
    <message>
        <source>agent profiles</source>
        <translation>профили агентов</translation>
    </message>
    <message>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить профили агентов: хранилище учётных данных операционной системы недоступно, например из-за блокировки связки ключей. Ничего не записано; профили на диске не изменены.</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <source>TLS profile</source>
        <translation>Профиль TLS</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>Профиль &quot;%1&quot; пока нельзя использовать:

%2</translation>
    </message>
    <message>
        <source>Select the TLS client certificate</source>
        <translation>Выберите сертификат клиента TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt *.cer);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Select the TLS client private key</source>
        <translation>Выберите закрытый ключ клиента TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.key);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Выберите хранилище доверия TLS (файл CA или введите путь к каталогу)</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Файлы PEM (*.pem *.crt);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <source>(unnamed profile)</source>
        <translation>(профиль без имени)</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Профиль &quot;%1&quot; содержит недопустимый порт &quot;%2&quot;.

Порт — число от 1 до 65535: SNMP использует 161 для запросов и 162 для уведомлений.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <source>Expand</source>
        <translation>Развернуть</translation>
    </message>
    <message>
        <source>Collapse</source>
        <translation>Свернуть</translation>
    </message>
    <message>
        <source>Find</source>
        <translation>Найти</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Добавить агентов в список профилей</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Перед запуском обнаружения выберите корректный профиль агента</translation>
    </message>
    <message>
        <source>&quot;From&quot; address</source>
        <translation>Адрес &quot;От&quot;</translation>
    </message>
    <message>
        <source>Invalid Address: %1</source>
        <translation>Недопустимый адрес: %1</translation>
    </message>
    <message>
        <source>&quot;To&quot; address</source>
        <translation>Адрес &quot;До&quot;</translation>
    </message>
    <message>
        <source>IP version mismatch</source>
        <translation>Несовпадение версий IP</translation>
    </message>
    <message>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Несовпадение версии IP-адреса: %1 -&gt; %2</translation>
    </message>
    <message>
        <source>IP transport</source>
        <translation>IP-транспорт</translation>
    </message>
    <message>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан адрес IPv4, но транспорт недоступен (см. меню &quot;Параметры&quot;-&gt;&quot;Настройки&quot;-&gt;&quot;Транспорт&quot;)</translation>
    </message>
    <message>
        <source>Invalid address range</source>
        <translation>Недопустимый диапазон адресов</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>Адрес &quot;До&quot; должен быть больше адреса &quot;От&quot;</translation>
    </message>
    <message>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Указан адрес IPv6, но транспорт недоступен (см. меню &quot;Параметры&quot;-&gt;&quot;Настройки&quot;-&gt;&quot;Транспорт&quot;)</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>Адрес &quot;До&quot; должен быть больше адреса &quot;От&quot;, а диапазон не должен превышать 2^64 адресов</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <source>Unsupported transport type</source>
        <translation>Неподдерживаемый тип транспорта</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <source>Find Text</source>
        <translation>Найти текст</translation>
    </message>
    <message>
        <source>F&amp;ind:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>С учётом &amp;регистра</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <source>&amp;Find Next</source>
        <translation>&amp;Найти далее</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <source>Go to Line</source>
        <translation>Перейти к строке</translation>
    </message>
    <message>
        <source>&amp;Line:</source>
        <translation>&amp;Строка:</translation>
    </message>
    <message>
        <source>&amp;Go to</source>
        <translation>&amp;Перейти</translation>
    </message>
    <message>
        <source>&amp;Cancel</source>
        <translation>&amp;Отмена</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <source>Getting started</source>
        <translation>Начало работы</translation>
    </message>
    <message>
        <source>How to</source>
        <translation>Инструкции</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Справочник</translation>
    </message>
    <message>
        <source>Troubleshooting</source>
        <translation>Устранение неполадок</translation>
    </message>
    <message>
        <source>Terminology</source>
        <translation>Терминология</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <source>Raw bytes</source>
        <translation>Необработанные байты</translation>
    </message>
    <message>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Байты, отправленные агентом, в виде шестнадцатеричной сетки</translation>
    </message>
    <message>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <source>(no octets)</source>
        <translation>(нет октетов)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <source>&amp;Settings</source>
        <translation>&amp;Настройки</translation>
    </message>
    <message>
        <source>Remote SNMP Agent</source>
        <translation>Удалённый SNMP-агент</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <source>Verification log</source>
        <translation>Журнал проверки</translation>
    </message>
    <message>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>сек.</translation>
    </message>
    <message>
        <source>Use probe packet for SNMPv3</source>
        <translation>Использовать пробный пакет для SNMPv3</translation>
    </message>
    <message>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Использовать настройки из профиля SNMP-агента</translation>
    </message>
    <message>
        <source>Scan range</source>
        <translation>Диапазон сканирования</translation>
    </message>
    <message>
        <source>To address</source>
        <translation>Конечный адрес</translation>
    </message>
    <message>
        <source>From address</source>
        <translation>Начальный адрес</translation>
    </message>
    <message>
        <source>Local subnet(s)</source>
        <translation>Локальные подсети</translation>
    </message>
    <message>
        <source>IP networks</source>
        <translation>IP-сети</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Address/Port</source>
        <translation>Адрес/порт</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <source>Contact Person</source>
        <translation>Контактное лицо</translation>
    </message>
    <message>
        <source>System Location</source>
        <translation>Расположение системы</translation>
    </message>
    <message>
        <source>System Description</source>
        <translation>Описание системы</translation>
    </message>
    <message>
        <source>Abort</source>
        <translation>Прервать</translation>
    </message>
    <message>
        <source>Scan</source>
        <translation>Сканировать</translation>
    </message>
    <message>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — браузер SNMP MIB</translation>
    </message>
    <message>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - браузер SNMP MIB</translation>
    </message>
    <message>
        <source>MIB tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <source>SNMP agent settings</source>
        <translation>Настройки SNMP-агента</translation>
    </message>
    <message>
        <source>Object details</source>
        <translation>Сведения об объекте</translation>
    </message>
    <message>
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <source>Loaded MIB module</source>
        <translation>Загруженный модуль MIB</translation>
    </message>
    <message>
        <source>Timeout per protocol version</source>
        <translation>Тайм-аут для каждой версии протокола</translation>
    </message>
    <message>
        <source>Discovery agent settings</source>
        <translation>Настройки агента обнаружения</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Время работы</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Приёмник ловушек</translation>
    </message>
    <message>
        <source>Trap log</source>
        <translation>Журнал ловушек</translation>
    </message>
    <message>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <source>Timestamp</source>
        <translation>Метка времени</translation>
    </message>
    <message>
        <source>Notification Type</source>
        <translation>Тип уведомления</translation>
    </message>
    <message>
        <source>Message Type</source>
        <translation>Тип сообщения</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <source>Agent Address</source>
        <translation>Адрес агента</translation>
    </message>
    <message>
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Закладки</translation>
    </message>
    <message>
        <source>Po&amp;lls</source>
        <translation>О&amp;просы</translation>
    </message>
    <message>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Новый модуль MIB…</translation>
    </message>
    <message>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Открыть модуль MIB…</translation>
    </message>
    <message>
        <source>&amp;Save</source>
        <translation>&amp;Сохранить</translation>
    </message>
    <message>
        <source>Save &amp;As…</source>
        <translation>Сохранить &amp;как…</translation>
    </message>
    <message>
        <source>Export &amp;Traps…</source>
        <translation>Экспорт &amp;ловушек…</translation>
    </message>
    <message>
        <source>&amp;About SnmpB</source>
        <translation>&amp;О программе SnmpB</translation>
    </message>
    <message>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Перезагрузить индекс MIB</translation>
    </message>
    <message>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Перечитать пути поиска MIB и перестроить дерево MIB</translation>
    </message>
    <message>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Импорт MIB…</translation>
    </message>
    <message>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Скопировать файлы MIB производителя в библиотеку и загрузить их</translation>
    </message>
    <message>
        <source>MIB &amp;Library</source>
        <translation>&amp;Библиотека MIB</translation>
    </message>
    <message>
        <source>List every indexed MIB module</source>
        <translation>Показать все индексированные модули MIB</translation>
    </message>
    <message>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Проверить синтаксис</translation>
    </message>
    <message>
        <source>Run the structural checks and list every finding</source>
        <translation>Выполнить структурные проверки и перечислить все найденные проблемы</translation>
    </message>
    <message>
        <source>&amp;Format Document</source>
        <translation>&amp;Форматировать документ</translation>
    </message>
    <message>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Привести отступы модуля к виду, принятому в RFC</translation>
    </message>
    <message>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Проверить синтаксис MIB</translation>
    </message>
    <message>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Извлечь модуль MIB из RFC…</translation>
    </message>
    <message>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Профили агентов…</translation>
    </message>
    <message>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Дерево MIB</translation>
    </message>
    <message>
        <source>MIB M&amp;odules</source>
        <translation>&amp;Модули MIB</translation>
    </message>
    <message>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Редактор MIB</translation>
    </message>
    <message>
        <source>&amp;Discovery</source>
        <translation>&amp;Обнаружение</translation>
    </message>
    <message>
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Приёмник ловушек</translation>
    </message>
    <message>
        <source>&amp;Log</source>
        <translation>&amp;Журнал</translation>
    </message>
    <message>
        <source>&amp;Polls</source>
        <translation>&amp;Опросы</translation>
    </message>
    <message>
        <source>E&amp;xpand All</source>
        <translation>&amp;Развернуть всё</translation>
    </message>
    <message>
        <source>&amp;Collapse All</source>
        <translation>&amp;Свернуть всё</translation>
    </message>
    <message>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Сочетания клавиш</translation>
    </message>
    <message>
        <source>About &amp;Qt</source>
        <translation>О &amp;Qt</translation>
    </message>
    <message>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Профили &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <source>&amp;Preferences…</source>
        <translation>&amp;Параметры…</translation>
    </message>
    <message>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Перейти к строке…</translation>
    </message>
    <message>
        <source>Find in Results</source>
        <translation>Найти в результатах</translation>
    </message>
    <message>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <source>&amp;Find…</source>
        <translation>&amp;Найти…</translation>
    </message>
    <message>
        <source>&amp;Replace…</source>
        <translation>&amp;Заменить…</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <source>Find Next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Несколько привязок переменных…</translation>
    </message>
    <message>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Остановить обход</translation>
    </message>
    <message>
        <source>Trap content</source>
        <translation>Содержимое ловушки</translation>
    </message>
    <message>
        <source>Trap info</source>
        <translation>Информация о ловушке</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <source>Enable SNMP stack logging</source>
        <translation>Включить журналирование стека SNMP</translation>
    </message>
    <message>
        <source>Logging levels</source>
        <translation>Уровни журналирования</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <source>Event</source>
        <translation>Событие</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Информация</translation>
    </message>
    <message>
        <source>Debug</source>
        <translation>Отладка</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <source>&amp;Operations</source>
        <translation>&amp;Операции</translation>
    </message>
    <message>
        <source>&amp;Help</source>
        <translation>&amp;Справка</translation>
    </message>
    <message>
        <source>&amp;Tools</source>
        <translation>&amp;Инструменты</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Создать</translation>
    </message>
    <message>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <source>Open</source>
        <translation>Открыть</translation>
    </message>
    <message>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <source>Save As</source>
        <translation>Сохранить как</translation>
    </message>
    <message>
        <source>Export Traps</source>
        <translation>Экспорт ловушек</translation>
    </message>
    <message>
        <source>Export &amp;Query Results…</source>
        <translation>Экспорт &amp;результатов запроса…</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <source>E&amp;xit</source>
        <translation>В&amp;ыход</translation>
    </message>
    <message>
        <source>Exit</source>
        <translation>Выход</translation>
    </message>
    <message>
        <source>About</source>
        <translation>О программе</translation>
    </message>
    <message>
        <source>&amp;Watches</source>
        <translation>&amp;Наблюдения</translation>
    </message>
    <message>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Добавить этот OID в закладки…</translation>
    </message>
    <message>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Управление закладками…</translation>
    </message>
    <message>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Создать опрос…</translation>
    </message>
    <message>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Управление опросами…</translation>
    </message>
    <message>
        <source>&amp;Manual</source>
        <translation>&amp;Руководство</translation>
    </message>
    <message>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>SNMP-тест а&amp;гента…</translation>
    </message>
    <message>
        <source>Find in Res&amp;ults…</source>
        <translation>Найти в ре&amp;зультатах…</translation>
    </message>
    <message>
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <source>Find next</source>
        <translation>Найти далее</translation>
    </message>
    <message>
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
    <message>
        <source>&amp;Language</source>
        <translation>&amp;Язык</translation>
    </message>
    <message>
        <source>Listen for &amp;Traps</source>
        <translation>Слушать &amp;трапы</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <source>SnmpB Manual</source>
        <translation>Руководство SnmpB</translation>
    </message>
    <message>
        <source>Back</source>
        <translation>Назад</translation>
    </message>
    <message>
        <source>Go back one page</source>
        <translation>Перейти на страницу назад</translation>
    </message>
    <message>
        <source>Forward</source>
        <translation>Вперёд</translation>
    </message>
    <message>
        <source>Go forward one page</source>
        <translation>Перейти на страницу вперёд</translation>
    </message>
    <message>
        <source>Contents</source>
        <translation>Содержание</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <source>Node</source>
        <translation>Узел</translation>
    </message>
    <message>
        <source>Scalar</source>
        <translation>Скаляр</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <source>Row</source>
        <translation>Строка</translation>
    </message>
    <message>
        <source>Column</source>
        <translation>Столбец</translation>
    </message>
    <message>
        <source>Notification</source>
        <translation>Уведомление</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Группа</translation>
    </message>
    <message>
        <source>Notification group</source>
        <translation>Группа уведомлений</translation>
    </message>
    <message>
        <source>Compliance</source>
        <translation>Соответствие</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Возможности</translation>
    </message>
    <message>
        <source>Module identity</source>
        <translation>Идентификация модуля</translation>
    </message>
    <message>
        <source>OBJECT-TYPE</source>
        <translation>OBJECT-TYPE</translation>
    </message>
    <message>
        <source>OBJECT-IDENTITY</source>
        <translation>OBJECT-IDENTITY</translation>
    </message>
    <message>
        <source>MODULE-IDENTITY</source>
        <translation>MODULE-IDENTITY</translation>
    </message>
    <message>
        <source>NOTIFICATION-TYPE</source>
        <translation>NOTIFICATION-TYPE</translation>
    </message>
    <message>
        <source>TRAP-TYPE</source>
        <translation>TRAP-TYPE</translation>
    </message>
    <message>
        <source>OBJECT-GROUP</source>
        <translation>OBJECT-GROUP</translation>
    </message>
    <message>
        <source>NOTIFICATION-GROUP</source>
        <translation>NOTIFICATION-GROUP</translation>
    </message>
    <message>
        <source>MODULE-COMPLIANCE</source>
        <translation>MODULE-COMPLIANCE</translation>
    </message>
    <message>
        <source>AGENT-CAPABILITIES</source>
        <translation>AGENT-CAPABILITIES</translation>
    </message>
    <message>
        <source>OBJECT IDENTIFIER</source>
        <translation>OBJECT IDENTIFIER</translation>
    </message>
    <message>
        <source>INTEGER</source>
        <translation>INTEGER</translation>
    </message>
    <message>
        <source>OCTET STRING</source>
        <translation>OCTET STRING</translation>
    </message>
    <message>
        <source>Unsigned32</source>
        <translation>Unsigned32</translation>
    </message>
    <message>
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <source>BITS</source>
        <translation>BITS</translation>
    </message>
    <message>
        <source>current</source>
        <translation>текущий</translation>
    </message>
    <message>
        <source>deprecated</source>
        <translation>устаревший</translation>
    </message>
    <message>
        <source>mandatory</source>
        <translation>обязательный</translation>
    </message>
    <message>
        <source>optional</source>
        <translation>необязательный</translation>
    </message>
    <message>
        <source>obsolete</source>
        <translation>устаревший</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Открыть файл MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удалось открыть файл %1: %2.
</translation>
    </message>
    <message>
        <source>Open File</source>
        <translation>Открыть файл</translation>
    </message>
    <message>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Сохранить файл MIB</translation>
    </message>
    <message>
        <source>Error </source>
        <translation>Ошибка </translation>
    </message>
    <message>
        <source>Warning </source>
        <translation>Предупреждение </translation>
    </message>
    <message>
        <source>Info </source>
        <translation>Информация </translation>
    </message>
    <message>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(уровень %1), строка %2: [%3] %4</translation>
    </message>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Все файлы (*)</translation>
    </message>
    <message>
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Правка</translation>
    </message>
    <message>
        <source>&amp;Undo</source>
        <translation>&amp;Отменить</translation>
    </message>
    <message>
        <source>&amp;Redo</source>
        <translation>&amp;Повторить</translation>
    </message>
    <message>
        <source>Cu&amp;t</source>
        <translation>Вы&amp;резать</translation>
    </message>
    <message>
        <source>&amp;Copy</source>
        <translation>&amp;Копировать</translation>
    </message>
    <message>
        <source>&amp;Paste</source>
        <translation>&amp;Вставить</translation>
    </message>
    <message>
        <source>Toggle &amp;Comment</source>
        <translation>Переключить &amp;комментарий</translation>
    </message>
    <message>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Дублировать строку</translation>
    </message>
    <message>
        <source>De&amp;lete Line</source>
        <translation>Удалить &amp;строку</translation>
    </message>
    <message>
        <source>Move Line &amp;Up</source>
        <translation>Переместить строку &amp;вверх</translation>
    </message>
    <message>
        <source>Move Line Do&amp;wn</source>
        <translation>Переместить строку &amp;вниз</translation>
    </message>
    <message>
        <source>&amp;Indent</source>
        <translation>&amp;Увеличить отступ</translation>
    </message>
    <message>
        <source>Unin&amp;dent</source>
        <translation>&amp;Уменьшить отступ</translation>
    </message>
    <message>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Дополнить символ</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Вид</translation>
    </message>
    <message>
        <source>Zoom &amp;In</source>
        <translation>Увеличить &amp;масштаб</translation>
    </message>
    <message>
        <source>Zoom &amp;Out</source>
        <translation>Уменьшить &amp;масштаб</translation>
    </message>
    <message>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Сбросить масштаб</translation>
    </message>
    <message>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Перенос слов</translation>
    </message>
    <message>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <source>Untitled</source>
        <translation>Без имени</translation>
    </message>
    <message>
        <source> [read-only]</source>
        <translation> [только для чтения]</translation>
    </message>
    <message>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Редактор MIB</translation>
    </message>
    <message>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 содержит несохранённые изменения.

Сохранить их перед закрытием?</translation>
    </message>
    <message>
        <source>Replace All</source>
        <translation>Заменить все</translation>
    </message>
    <message>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Заменить все не может выполняться в обратном направлении, если строка замены содержит искомый текст: она будет продолжать находить только что вставленный текст. Ищите вперёд или используйте замену, не содержащую искомый текст.</translation>
    </message>
    <message>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 доступен только для чтения.

Вместо этого сохраните копию в коллекцию MIB.</translation>
    </message>
    <message>
        <source>Cannot save file %1: %2</source>
        <translation>Не удалось сохранить файл %1: %2</translation>
    </message>
    <message>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <source>(level %1), line %2: %3</source>
        <translation>(уровень %1), строка %2: %3</translation>
    </message>
    <message>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Сначала сохраните модуль: проверка читает файл с диска.</translation>
    </message>
    <message>
        <source>Starting MIB verification…</source>
        <translation>Запуск проверки MIB…</translation>
    </message>
    <message>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>Компилятор MIB не создал ни одного модуля из этого файла.</translation>
    </message>
    <message>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Проверка завершена. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <source>%n errors</source>
        <translation>
            <numerusform>Ошибок: %n</numerusform>
            <numerusform>[&apos;%n ошибка&apos;, &apos;%n ошибки&apos;, &apos;%n ошибок&apos;]</numerusform>
            <numerusform>[&apos;%n ошибка&apos;, &apos;%n ошибки&apos;, &apos;%n ошибок&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n warnings</source>
        <translation>
            <numerusform>Предупреждений: %n</numerusform>
            <numerusform>[&apos;%n предупреждение&apos;, &apos;%n предупреждения&apos;, &apos;%n предупреждений&apos;]</numerusform>
            <numerusform>[&apos;%n предупреждение&apos;, &apos;%n предупреждения&apos;, &apos;%n предупреждений&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n infos</source>
        <translation>
            <numerusform>Информационных сообщений: %n</numerusform>
            <numerusform>[&apos;%n информационное сообщение&apos;, &apos;%n информационных сообщения&apos;, &apos;%n информационных сообщений&apos;]</numerusform>
            <numerusform>[&apos;%n информационное сообщение&apos;, &apos;%n информационных сообщения&apos;, &apos;%n информационных сообщений&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Lint: no problems</source>
        <translation>Линт: проблем нет</translation>
    </message>
    <message>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Структурные проверки: фигурные скобки, строки, IMPORTS, родительские OID, значения ключевых слов. «Проверить MIB» запускает настоящий компилятор для сохранённого файла.</translation>
    </message>
    <message numerus="yes">
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>Примечаний: %n — нажмите F7, чтобы показать их.</numerusform>
            <numerusform>[&apos;%n примечание -- нажмите F7, чтобы вывести его список&apos;, &apos;%n примечания -- нажмите F7, чтобы вывести их список&apos;, &apos;%n примечаний -- нажмите F7, чтобы вывести их список&apos;]</numerusform>
            <numerusform>[&apos;%n примечание -- нажмите F7, чтобы просмотреть список.&apos;, &apos;%n примечания -- нажмите F7, чтобы просмотреть список.&apos;, &apos;%n примечаний -- нажмите F7, чтобы просмотреть список.&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Линт: проблем — %n</numerusform>
            <numerusform>[&apos;Проверка: %n проблема&apos;, &apos;Проверка: %n проблемы&apos;, &apos;Проверка: %n проблем&apos;]</numerusform>
            <numerusform>[&apos;Проверка: %n проблема&apos;, &apos;Проверка: %n проблемы&apos;, &apos;Проверка: %n проблем&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>First: line %1 — %2</source>
        <translation>Первое: строка %1 — %2</translation>
    </message>
    <message>
        <source>Syntax check: no problems found.</source>
        <translation>Проверка синтаксиса: проблем не найдено.</translation>
    </message>
    <message>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Только структурные проверки. «Проверить MIB» компилирует сохранённый файл с помощью net-snmp для получения достоверного результата.</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Ошибка</translation>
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
        <source>%1, line %2: %3</source>
        <translation>%1, строка %2: %3</translation>
    </message>
    <message>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>Ошибок: %1, предупреждений: %2, информационных сообщений: %3</translation>
    </message>
    <message>
        <source>Open RFC file</source>
        <translation>Открыть файл RFC</translation>
    </message>
    <message>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Файлы RFC (*.txt);;Все файлы (*.*)</translation>
    </message>
    <message>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: извлечение MIB из RFC</translation>
    </message>
    <message>
        <source>Cannot read file %1: %2
</source>
        <translation>Не удалось прочитать файл %1: %2
</translation>
    </message>
    <message>
        <source>Select a destination folder for MIB modules</source>
        <translation>Выберите папку назначения для модулей MIB</translation>
    </message>
    <message>
        <source>No directory selected. Aborting.
</source>
        <translation>Каталог не выбран. Отмена.
</translation>
    </message>
    <message>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Пользователь не имеет прав на запись в каталог. Отмена.
</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Не удалось создать файл %1: %2. Отмена.
</translation>
    </message>
    <message>
        <source>The file %1 already exists.
</source>
        <translation>Файл %1 уже существует.
</translation>
    </message>
    <message>
        <source>Overwrite</source>
        <translation>Перезаписать</translation>
    </message>
    <message>
        <source>Skip</source>
        <translation>Пропустить</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Не удалось создать файл %1: %2. Пропуск.
</translation>
    </message>
    <message numerus="yes">
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Извлечено модулей MIB: %n. Созданы следующие модули MIB: %1</numerusform>
            <numerusform>[&apos;%n MIB-модуль извлечён. Создан следующий MIB-модуль: %1&apos;, &apos;%n MIB-модуля извлечены. Созданы следующие MIB-модули: %1&apos;, &apos;%n MIB-модулей извлечено. Созданы следующие MIB-модули: %1&apos;]</numerusform>
            <numerusform>[&apos;%n MIB-модуль извлечён. Созданы следующие MIB-модули: %1&apos;, &apos;%n MIB-модуля извлечены. Созданы следующие MIB-модули: %1&apos;, &apos;%n MIB-модулей извлечено. Созданы следующие MIB-модули: %1&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>Line: %1, Col: %2</source>
        <translation>Строка: %1, столбец: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Файлы MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Import MIB Files</source>
        <translation>Импорт файлов MIB</translation>
    </message>
    <message>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Выберите файлы MIB, поставляемые производителем. У каждого файла считывается объявленное имя модуля, файл копируется в вашу коллекцию MIB (или используется на месте), индексируется и компилируется. О недостающих импортах сообщается до того, как что-либо будет загружено.</translation>
    </message>
    <message>
        <source>Add Files…</source>
        <translation>Добавить файлы…</translation>
    </message>
    <message>
        <source>Add Folder…</source>
        <translation>Добавить папку…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <source>Where the files go:</source>
        <translation>Куда помещать файлы:</translation>
    </message>
    <message>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Копировать в мою коллекцию MIB: %1</translation>
    </message>
    <message>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Использовать файлы на месте (их папка добавляется в путь поиска MIB)</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Отмена</translation>
    </message>
    <message>
        <source>Import</source>
        <translation>Импорт</translation>
    </message>
    <message>
        <source>Add MIB Files</source>
        <translation>Добавить файлы MIB</translation>
    </message>
    <message>
        <source>Add MIB Folder</source>
        <translation>Добавить папку MIB</translation>
    </message>
    <message>
        <source>Not a MIB file: %1</source>
        <translation>Не файл MIB: %1</translation>
    </message>
    <message>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>Выбрано файлов: %n</numerusform>
            <numerusform>[&apos;%n файл выбран&apos;, &apos;%n файла выбрано&apos;, &apos;%n файлов выбрано&apos;]</numerusform>
            <numerusform>[&apos;Выбран %n файл&apos;, &apos;Выбрано %n файла&apos;, &apos;Выбрано %n файлов&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>Будет пропущено файлов: %n (не MIB)</numerusform>
            <numerusform>[&apos;%n файл будет пропущен (не MIB)&apos;, &apos;%n файла будут пропущены (не MIB)&apos;, &apos;%n файлов будут пропущены (не MIB)&apos;]</numerusform>
            <numerusform>[&apos;%n файл будет пропущен (не MIB)&apos;, &apos;%n файла будут пропущены (не MIB)&apos;, &apos;%n файлов будут пропущены (не MIB)&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>Модулей к импорту: %n</numerusform>
            <numerusform>[&apos;%n модуль для импорта&apos;, &apos;%n модуля для импорта&apos;, &apos;%n модулей для импорта&apos;]</numerusform>
            <numerusform>[&apos;%n модуль для импорта&apos;, &apos;%n модуля для импорта&apos;, &apos;%n модулей для импорта&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <source>skipped — %1</source>
        <translation>пропущено — %1</translation>
    </message>
    <message>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 уже существует в вашей коллекции MIB.

Заменить его?</translation>
    </message>
    <message>
        <source>Import MIB</source>
        <translation>Импорт MIB</translation>
    </message>
    <message>
        <source>kept the copy already in the collection (%1)</source>
        <translation>оставлена копия, уже имеющаяся в коллекции (%1)</translation>
    </message>
    <message>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — не удаётся скопировать в %2</translation>
    </message>
    <message>
        <source>failed — cannot copy to %1</source>
        <translation>ошибка — не удаётся скопировать в %1</translation>
    </message>
    <message>
        <source>imported as %1</source>
        <translation>импортировано как %1</translation>
    </message>
    <message>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>Прочитано файлов: %1, импортировано модулей: %2, ошибок: %3, перекрыто: %4</translation>
    </message>
    <message>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 файл(ов))</translation>
    </message>
    <message>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Перекрыто копией, расположенной ранее в пути поиска MIB:</translation>
    </message>
    <message>
        <source>Import MIB — Result</source>
        <translation>Импорт MIB — Результат</translation>
    </message>
    <message>
        <source>Missing Imports</source>
        <translation>Недостающие импорты</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Эти модули импортируются, но отсутствуют в библиотеке MIB:</translation>
    </message>
    <message>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Модуль, импортирующий недостающий модуль, не может быть скомпилирован. Найдите файл производителя, определяющий его, или проигнорируйте это и загрузите модуль позже.</translation>
    </message>
    <message>
        <source>Locate…</source>
        <translation>Найти…</translation>
    </message>
    <message>
        <source>Ignore</source>
        <translation>Игнорировать</translation>
    </message>
    <message>
        <source>Locate Missing MIB Modules</source>
        <translation>Поиск недостающих модулей MIB</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <source>Filter by module, file or path…</source>
        <translation>Фильтр по модулю, файлу или пути…</translation>
    </message>
    <message>
        <source>Loaded only</source>
        <translation>Только загруженные</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Язык</translation>
    </message>
    <message>
        <source>Revision</source>
        <translation>Редакция</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Import…</source>
        <translation>Импорт…</translation>
    </message>
    <message>
        <source>Add MIB files to the library</source>
        <translation>Добавить файлы MIB в библиотеку</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Загрузить</translation>
    </message>
    <message>
        <source>Compile the module and load it again at every start</source>
        <translation>Компилировать модуль и загружать его заново при каждом запуске</translation>
    </message>
    <message>
        <source>Unload</source>
        <translation>Выгрузить</translation>
    </message>
    <message>
        <source>Remove the module from the loaded set</source>
        <translation>Убрать модуль из загруженного набора</translation>
    </message>
    <message>
        <source>Edit</source>
        <translation>Редактировать</translation>
    </message>
    <message>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Открыть файл модуля в редакторе MIB</translation>
    </message>
    <message>
        <source>Reveal</source>
        <translation>Показать</translation>
    </message>
    <message>
        <source>Show the file in the system file manager</source>
        <translation>Показать файл в системном файловом менеджере</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <source>Move the file to the trash and unload the module</source>
        <translation>Переместить файл в корзину и выгрузить модуль</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Ошибка</translation>
    </message>
    <message>
        <source>Shadowed</source>
        <translation>Перекрыт</translation>
    </message>
    <message>
        <source>Not loaded</source>
        <translation>Не загружен</translation>
    </message>
    <message>
        <source>Loaded</source>
        <translation>Загружен</translation>
    </message>
    <message>
        <source>Loaded (dependency)</source>
        <translation>Загружен (зависимость)</translation>
    </message>
    <message>
        <source>Pending</source>
        <translation>Ожидает</translation>
    </message>
    <message>
        <source>Not a MIB</source>
        <translation>Не MIB</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Доступен</translation>
    </message>
    <message>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Не используется: модуль уже определён модулем %1, который расположен раньше в пути поиска MIB.</translation>
    </message>
    <message>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>Проиндексировано модулей: %1, загружено: %2, с ошибками: %3</translation>
    </message>
    <message>
        <source> · %1 shadowed</source>
        <translation> · перекрыто: %1</translation>
    </message>
    <message>
        <source> · %1 MIB paths</source>
        <translation> · путей MIB: %1</translation>
    </message>
    <message>
        <source> · collection: %1</source>
        <translation> · коллекция: %1</translation>
    </message>
    <message>
        <source>MIB collection: %1</source>
        <translation>Коллекция MIB: %1</translation>
    </message>
    <message>
        <source>%1 MIB search paths:</source>
        <translation>Пути поиска MIB (%1):</translation>
    </message>
    <message>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Язык:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Последняя ревизия:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Размер:&lt;/b&gt; %1 байт</translation>
    </message>
    <message>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Перекрыт:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(не используется)&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Ошибка:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Не загружен:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Отсутствуют импорты: %1. Модуль не скомпилируется, пока они не будут в библиотеке; добавьте их через «Импорт».</translation>
    </message>
    <message>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Загрузите модуль, чтобы прочитать его DESCRIPTION.</translation>
    </message>
    <message>
        <source>Edit MIB</source>
        <translation>Редактировать MIB</translation>
    </message>
    <message>
        <source>The file does not exist any more:
%1</source>
        <translation>Файл больше не существует:
%1</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>При каждом запуске уже загружено %n модуль(ей).</numerusform>
            <numerusform>[&apos;%n модуль уже загружается при каждом запуске.&apos;, &apos;%n модуля уже загружаются при каждом запуске.&apos;, &apos;%n модулей уже загружаются при каждом запуске.&apos;]</numerusform>
            <numerusform>[&apos;%n модуль уже загружен при каждом запуске.&apos;, &apos;%n модуля уже загружены при каждом запуске.&apos;, &apos;%n модулей уже загружены при каждом запуске.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 (required by %2)</source>
        <translation>%1 (требуется для %2)</translation>
    </message>
    <message>
        <source>Unload MIB</source>
        <translation>Выгрузить MIB</translation>
    </message>
    <message>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Сначала выгрузите модули, которые его импортируют.</translation>
    </message>
    <message>
        <source>Delete MIB</source>
        <translation>Удалить MIB</translation>
    </message>
    <message>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Эти модули отсутствуют в вашей коллекции MIB, поэтому их файлы не затрагиваются:

%1

Используйте «Выгрузить», чтобы прекратить компиляцию модуля, или импортируйте копию — файл в вашей коллекции перекрывает встроенный файл с тем же именем модуля.</translation>
    </message>
    <message numerus="yes">
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Переместить %n файл(ов) модулей в корзину?</numerusform>
            <numerusform>[&apos;Переместить %n файл модуля в корзину?&apos;, &apos;Переместить %n файла модуля в корзину?&apos;, &apos;Переместить %n файлов модуля в корзину?&apos;]</numerusform>
            <numerusform>[&apos;Переместить %n файл модуля в корзину?&apos;, &apos;Переместить %n файла модуля в корзину?&apos;, &apos;Переместить %n файлов модуля в корзину?&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Эти модули импортируют удаляемое:
%1</translation>
    </message>
    <message>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Эти файлы не удалось переместить в корзину:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <source>line %1: %2</source>
        <translation>строка %1: %2</translation>
    </message>
    <message>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ОШИБКА(%1) при загрузке %2: %3</translation>
    </message>
    <message numerus="yes">
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Повторная загрузка %n модуль(ей) перед остальными: компилятор читает их только на новом дереве.</numerusform>
            <numerusform>[&apos;Повторяем %n модуль перед остальными: компилятор читает его только в свежем дереве.&apos;, &apos;Повторяем %n модуля перед остальными: компилятор читает их только в свежем дереве.&apos;, &apos;Повторяем %n модулей перед остальными: компилятор читает их только в свежем дереве.&apos;]</numerusform>
            <numerusform>[&apos;Повторная попытка: %n модуль перед остальными: компилятор читает их только на новом дереве.&apos;, &apos;Повторная попытка: %n модуля перед остальными: компилятор читает их только на новом дереве.&apos;, &apos;Повторная попытка: %n модулей перед остальными: компилятор читает их только на новом дереве.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ни один файл в путях поиска MIB не объявляет %1.</translation>
    </message>
    <message>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Компилятор MIB прочитал %1, но не создал для него модуль. Возможно, этому MIB нужна другая версия net-snmp.</translation>
    </message>
    <message>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 больше нет на диске. Удалите модуль или импортируйте файл снова.</translation>
    </message>
    <message>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Ошибка: `%1` невозможно загрузить: %2</translation>
    </message>
    <message>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Неизвестный OID %1
Попытаться загрузить модуль MIB %2, где определён этот OID?</translation>
    </message>
    <message>
        <source>SnmpB automatic MIB loading</source>
        <translation>Автоматическая загрузка MIB в SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Синтаксис:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Значение:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>MIB Operation</source>
        <translation>Операция MIB</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Сначала выберите объект в дереве MIB или строку результата</translation>
    </message>
    <message>
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 не помещается в подидентификатор OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Диапазон:&lt;/b&gt; </translation>
    </message>
    <message>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ВНИМАНИЕ: объект недоступен для записи!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: открыть файл MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не удаётся открыть файл %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <source>Prompt for Instance…</source>
        <translation>Запросить экземпляр…</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Установить…</translation>
    </message>
    <message>
        <source>Multiple Varbinds…</source>
        <translation>Несколько VarBind…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Добавить в список наблюдения</translation>
    </message>
    <message>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Закрепить экземпляр этого объекта в списке наблюдения (скаляр читается одним GET)</translation>
    </message>
    <message>
        <source>Edit MIB File</source>
        <translation>Редактировать файл MIB</translation>
    </message>
    <message>
        <source>Reveal MIB File</source>
        <translation>Показать файл MIB</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Выбрать экземпляр</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Получить следующий</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Табличный вид</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Дерево перестроено за %1 мс (модулей: %2, компиляция за %3 мс).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Адрес агента пуст. Введите IP-адрес (например, 192.0.2.10) или DNS-имя (например, switch-01.example.net).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>«%1» — корректное DNS-имя, но этот компьютер не может его разрешить. Проверьте написание или введите числовой адрес (например, 192.0.2.10).</translation>
    </message>
    <message>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Адрес агента содержит пробел. IP-адрес или DNS-имя не могут содержать пробелы.</translation>
    </message>
    <message>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>Адрес агента содержит «/». У порта есть отдельное поле; удалите «/» и число после него.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>«%1» не является корректным IPv4-адресом: каждая из четырёх частей должна быть числом от 0 до 255.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>«%1» не является ни IP-адресом, ни DNS-именем. DNS-имя состоит из букв, цифр, дефисов и подчёркиваний, разделённых точками (например, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Копировать числовой идентификатор объекта в буфер обмена</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <source>Also defined by</source>
        <translation>Также определён в</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree.</source>
        <translation>Выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <source>(unnamed node)</source>
        <translation>(безымянный узел)</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Производные от предложения INDEX строки, к которой принадлежит этот столбец.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — выберите узел дерева или строку результата либо введите OID</translation>
    </message>
    <message>
        <source>OID to operate on</source>
        <translation>OID для операции</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Выполнить GET для экземпляра из поля OID (Enter)</translation>
    </message>
    <message>
        <source>Next</source>
        <translation>Следующий</translation>
    </message>
    <message>
        <source>GETNEXT the OID in the field</source>
        <translation>Выполнить GETNEXT для OID в поле</translation>
    </message>
    <message>
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <source>GETBULK the OID in the field</source>
        <translation>Выполнить GETBULK для OID в поле</translation>
    </message>
    <message>
        <source>Walk</source>
        <translation>Обход</translation>
    </message>
    <message>
        <source>Walk every instance at or below the OID</source>
        <translation>Обойти все экземпляры с указанного OID и ниже</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Задать…</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Таблица</translation>
    </message>
    <message>
        <source>Show the MIB table that owns this OID</source>
        <translation>Показать таблицу MIB, которой принадлежит этот OID</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <source>Stop the running walk (Esc)</source>
        <translation>Остановить выполняющийся обход (Esc)</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <source>&amp;New…</source>
        <translation>&amp;Создать…</translation>
    </message>
    <message>
        <source>Create a new poll</source>
        <translation>Создать новый опрос</translation>
    </message>
    <message>
        <source>&amp;Edit…</source>
        <translation>&amp;Изменить…</translation>
    </message>
    <message>
        <source>Edit the selected poll</source>
        <translation>Изменить выбранный опрос</translation>
    </message>
    <message>
        <source>&amp;Start</source>
        <translation>&amp;Запустить</translation>
    </message>
    <message>
        <source>Run or pause the selected poll</source>
        <translation>Запустить или приостановить выбранный опрос</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <source>Delete the selected poll (Delete)</source>
        <translation>Удалить выбранный опрос (Delete)</translation>
    </message>
    <message>
        <source>&amp;Export…</source>
        <translation>&amp;Экспорт…</translation>
    </message>
    <message>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Записать выборки выбранного опроса в файл CSV</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Interval</source>
        <translation>Интервал</translation>
    </message>
    <message>
        <source>Series</source>
        <translation>Ряды</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Текущее</translation>
    </message>
    <message>
        <source>Min</source>
        <translation>Мин.</translation>
    </message>
    <message>
        <source>Average</source>
        <translation>Среднее</translation>
    </message>
    <message>
        <source>Max</source>
        <translation>Макс.</translation>
    </message>
    <message>
        <source>Poll statistics</source>
        <translation>Статистика опроса</translation>
    </message>
    <message>
        <source>No polls defined. Create one with New.</source>
        <translation>Опросы не заданы. Создайте опрос с помощью «Создать».</translation>
    </message>
    <message>
        <source>%1 polls restored from the previous session.</source>
        <translation>Из предыдущего сеанса восстановлено опросов: %1.</translation>
    </message>
    <message>
        <source>Sto&amp;p</source>
        <translation>Остано&amp;вить</translation>
    </message>
    <message>
        <source>running</source>
        <translation>выполняется</translation>
    </message>
    <message>
        <source>stopped</source>
        <translation>остановлен</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Профиль агента ещё не создан. Создайте его в разделе «Инструменты → Профили агентов», затем создайте опрос.</translation>
    </message>
    <message>
        <source>Created poll %1 with %2 series.</source>
        <translation>Создан опрос %1; рядов: %2.</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем измените его.</translation>
    </message>
    <message>
        <source>Saved poll %1.</source>
        <translation>Опрос %1 сохранён.</translation>
    </message>
    <message>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Опрос %1 выполняется; график заполняется каждые %2 с.</translation>
    </message>
    <message>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Опрос %1 остановлен. Его выборки сохраняются до закрытия приложения.</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Опрос не выбран. Выберите опрос, затем удалите его.</translation>
    </message>
    <message>
        <source>Removed poll %1.</source>
        <translation>Опрос %1 удалён.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал».</translation>
    </message>
    <message>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Агент вернул значение, не являющееся числом (%1). На график можно выводить только счётчики, датчики, целые числа и тики времени.</translation>
    </message>
    <message>
        <source>Total (all series)</source>
        <translation>Итого (все ряды)</translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Time (UTC)</source>
        <translation>Время (UTC)</translation>
    </message>
    <message>
        <source>Poll</source>
        <translation>Опрос</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Агент</translation>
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
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>У %1 пока нет выборок. Запустите опрос и выполните экспорт после его завершения.</translation>
    </message>
    <message>
        <source>Export poll samples</source>
        <translation>Экспорт выборок опроса</translation>
    </message>
    <message>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Файлы CSV (*.csv);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Could not open %1: %2</source>
        <translation>Не удалось открыть %1: %2</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 samples to %2.</source>
        <translation>Экспортировано %1 выборок в %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <source>Preferences</source>
        <translation>Настройки</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства транспорта&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Включить протокол IPv4 (Internet Protocol v4)</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Включить протокол IPv6 (Internet Protocol v6)</translation>
    </message>
    <message>
        <source>Automatic MIB loading on walk</source>
        <translation>Автоматическая загрузка MIB при обходе</translation>
    </message>
    <message>
        <source>Enable</source>
        <translation>Включить</translation>
    </message>
    <message>
        <source>Enable and prompt for loading</source>
        <translation>Включать и запрашивать загрузку</translation>
    </message>
    <message>
        <source>Disable</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства дерева MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Reset to defaults</source>
        <translation>Сбросить настройки по умолчанию</translation>
    </message>
    <message>
        <source>MIB Module Search Paths</source>
        <translation>Пути поиска модулей MIB</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства модулей&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <source>Add</source>
        <translation>Добавить</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Свойства ловушек&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Trap listening ports</source>
        <translation>Порты прослушивания ловушек</translation>
    </message>
    <message>
        <source>IPv4 port number</source>
        <translation>Номер порта IPv4</translation>
    </message>
    <message>
        <source>IPv6 port number</source>
        <translation>Номер порта IPv6</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Отображение</translation>
    </message>
    <message>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Показывать имя хоста агента (разрешение DNS)</translation>
    </message>
    <message>
        <source>Always expand trap content bindings</source>
        <translation>Всегда разворачивать привязки содержимого ловушек</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <source>MIB Tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Модули</translation>
    </message>
    <message>
        <source>Traps</source>
        <translation>Трапы</translation>
    </message>
    <message>
        <source>Restart needed</source>
        <translation>Требуется перезапуск</translation>
    </message>
    <message>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Транспортный протокол SnmpB изменился.
Перезапустите SnmpB, чтобы изменения вступили в силу.</translation>
    </message>
    <message>
        <source>MIB Paths</source>
        <translation>Пути к MIB</translation>
    </message>
    <message>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Эти каталоги MIB не являются полными путями:

%1

Нажмите «Добавить», чтобы выбрать каталог, или укажите полный путь (например, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <source>Add MIB Directory</source>
        <translation>Добавить каталог MIB</translation>
    </message>
    <message>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>В пути поиска должен оставаться хотя бы один каталог MIB. Удаление не выполнено.</translation>
    </message>
    <message>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Ваша коллекция MIB. Сюда попадают импортируемые файлы и сохранения из редактора; она всегда идёт первой.</translation>
    </message>
    <message>
        <source>SnmpB warning</source>
        <translation>Предупреждение SnmpB</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Ошибка SnmpB</translation>
    </message>
    <message>
        <source>Must enable at least one transport protocol.</source>
        <translation>Необходимо включить хотя бы один транспортный протокол.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Браузер SNMP MIB, редактор и приёмник трапов</translation>
    </message>
    <message>
        <source>MIB module file to open in the editor</source>
        <translation>Файл модуля MIB для открытия в редакторе</translation>
    </message>
    <message>
        <source>cannot read file: %1</source>
        <translation>не удаётся прочитать файл: %1</translation>
    </message>
    <message>
        <source>not a MIB: file is too short</source>
        <translation>не MIB: файл слишком короткий</translation>
    </message>
    <message>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>не MIB: отсутствует &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>Отсутствует &quot;%1 DEFINITIONS ::= BEGIN&quot;: это не модуль MIB.</translation>
    </message>
    <message>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>Модуль не завершён: в конце файла отсутствует &quot;END&quot;.</translation>
    </message>
    <message>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Строка в кавычках не закрыта. Всё после неё разбирается как текст.</translation>
    </message>
    <message>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Непарная &quot;}&quot;: здесь нет открытой фигурной скобки.</translation>
    </message>
    <message>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Непарная &quot;)&quot;: здесь нет открытой круглой скобки.</translation>
    </message>
    <message>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Эта &quot;{&quot; не закрыта. Обычно причина — отсутствующее назначение OID или лишняя фигурная скобка в DESCRIPTION.</translation>
    </message>
    <message>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Эта &quot;(&quot; не закрыта.</translation>
    </message>
    <message>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>В предложении IMPORTS отсутствует завершающая &quot;;&quot;.</translation>
    </message>
    <message>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Импорт из &quot;%1&quot;, который отсутствует в библиотеке MIB. Импортируйте его, иначе модуль не скомпилируется.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; уже определён в строке %2.</translation>
    </message>
    <message>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>По соглашению имена объектов начинаются со строчной буквы.</translation>
    </message>
    <message>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>В этом файле объявлено предложений MODULE-IDENTITY: %1; в модуле должно быть ровно одно.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; не определён в этом модуле и не импортирован. Добавьте его в предложение IMPORTS, иначе OID не будет разрешён.</translation>
    </message>
    <message>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Этот OID ({%1 %2}) уже назначен в строке %3.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>В OBJECT-TYPE &quot;%1&quot; отсутствует предложение SYNTAX.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>В OBJECT-TYPE &quot;%1&quot; отсутствует предложение STATUS.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>В OBJECT-TYPE &quot;%1&quot; отсутствует предложение доступа (MAX-ACCESS в SMIv2, ACCESS в SMIv1).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; не является значением доступа. Используйте одно из значений: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; не является значением STATUS. Используйте current, deprecated или obsolete.</translation>
    </message>
    <message>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Лишняя запятая перед &quot;}&quot;.</translation>
    </message>
    <message>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Текст после &quot;END&quot;. Всё здесь игнорируется компилятором.</translation>
    </message>
    <message>
        <source>the port is already in use by another process</source>
        <translation>порт уже используется другим процессом</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have</source>
        <translation>для порта требуется привилегия, которой у этого пользователя нет</translation>
    </message>
    <message>
        <source>the address is not an address of this host</source>
        <translation>адрес не принадлежит этому хосту</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>для порта требуется привилегия, которой у этого пользователя нет (порты ниже 1024)</translation>
    </message>
    <message>
        <source>socket error %1</source>
        <translation>ошибка сокета %1</translation>
    </message>
    <message>
        <source>Bookmark This OID</source>
        <translation>Добавить этот OID в закладки</translation>
    </message>
    <message>
        <source>Bookmark name</source>
        <translation>Имя закладки</translation>
    </message>
    <message>
        <source>Object identifier</source>
        <translation>Идентификатор объекта</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профиль агента</translation>
    </message>
    <message>
        <source>Bookmark</source>
        <translation>Закладка</translation>
    </message>
    <message>
        <source>&amp;Name</source>
        <translation>&amp;Имя</translation>
    </message>
    <message>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <source>A&amp;gent</source>
        <translation>А&amp;гент</translation>
    </message>
    <message>
        <source>Manage Bookmarks</source>
        <translation>Управление закладками</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <source>Bookmarks</source>
        <translation>Закладки</translation>
    </message>
    <message>
        <source>&amp;Restore</source>
        <translation>&amp;Восстановить</translation>
    </message>
    <message>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Выбрать агента и объект этой закладки в главном окне</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <source>Remove the selected bookmark from the list</source>
        <translation>Удалить выбранную закладку из списка</translation>
    </message>
    <message>
        <source>No bookmarks yet</source>
        <translation>Закладок пока нет</translation>
    </message>
    <message>
        <source>%1 — agent %2</source>
        <translation>%1 — агент %2</translation>
    </message>
    <message>
        <source>current</source>
        <translation>текущий</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата либо введите OID, затем снова добавьте его в закладки.</translation>
    </message>
    <message>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID пуст. Выберите объект или введите OID, затем снова добавьте его в закладки.</translation>
    </message>
    <message>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 уже добавлен в закладки как &quot;%2&quot; для этого агента. Удалите эту закладку или выберите другого агента.</translation>
    </message>
    <message>
        <source>Edit Poll</source>
        <translation>Изменить опрос</translation>
    </message>
    <message>
        <source>Create Poll</source>
        <translation>Создать опрос</translation>
    </message>
    <message>
        <source>Poll name</source>
        <translation>Имя опроса</translation>
    </message>
    <message>
        <source>Poll interval in seconds</source>
        <translation>Интервал опроса в секундах</translation>
    </message>
    <message>
        <source>Agents to poll</source>
        <translation>Агенты для опроса</translation>
    </message>
    <message>
        <source>Variables to poll</source>
        <translation>Переменные для опроса</translation>
    </message>
    <message>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <source>Object identifier to add</source>
        <translation>Идентификатор объекта для добавления</translation>
    </message>
    <message>
        <source>&amp;Add</source>
        <translation>&amp;Добавить</translation>
    </message>
    <message>
        <source>Add &amp;Current</source>
        <translation>Добавить &amp;текущий</translation>
    </message>
    <message>
        <source>Add the OID the address bar currently shows</source>
        <translation>Добавить OID, который сейчас показан в адресной строке</translation>
    </message>
    <message>
        <source>Start immediately</source>
        <translation>Начать сразу</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Сохранить</translation>
    </message>
    <message>
        <source>Inter&amp;val</source>
        <translation>Интер&amp;вал</translation>
    </message>
    <message>
        <source>&amp;Agents</source>
        <translation>&amp;Агенты</translation>
    </message>
    <message>
        <source>&amp;Variables</source>
        <translation>&amp;Переменные</translation>
    </message>
    <message>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Поле OID пусто. Введите OID или сначала выберите объект в дереве MIB.</translation>
    </message>
    <message>
        <source>%1 is already in the variable list.</source>
        <translation>%1 уже есть в списке переменных.</translation>
    </message>
    <message>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Имя опроса не задано. Назовите опрос так, чтобы было понятно, что он отслеживает.</translation>
    </message>
    <message>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Опрос с именем &quot;%1&quot; уже существует. Выберите другое имя.</translation>
    </message>
    <message>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Интервал должен быть от 1 до 3600 секунд.</translation>
    </message>
    <message>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>В опросе нет агента. Добавьте в опрос хотя бы один профиль агента.</translation>
    </message>
    <message>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>В опросе нет переменной. Добавьте в опрос хотя бы один OID.</translation>
    </message>
    <message>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 на %2 встречается дважды в списке переменных. Удалите дубликат.</translation>
    </message>
    <message>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Здесь нет хранилища учётных данных операционной системы, поэтому %1 хранятся на диске в виде открытого текста и доступны только вашей учётной записи. На машине с keyring или keychain они хранятся в зашифрованном виде.</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1</source>
        <translation>Не удалось создать сессию IPv4.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Не удалось создать сессии IPv4 и IPv6.
%1
Прерывание.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1</source>
        <translation>Не удалось создать сессию IPv6.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Не удалось создать сессию IPv4.
%1
Прерывание.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Не удалось создать сессию IPv6.
%1
Прерывание.</translation>
    </message>
    <message>
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Не включён ни один транспортный протокол. Прерывание.</translation>
    </message>
    <message>
        <source>The agent rejected the request</source>
        <translation>Агент отклонил запрос</translation>
    </message>
    <message>
        <source>The agent rejected the request: %1</source>
        <translation>Агент отклонил запрос: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <source>Copy OID</source>
        <translation>Копировать OID</translation>
    </message>
    <message>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Копировать числовой OID экземпляра в буфер обмена</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Скопировано</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Экземпляр</translation>
    </message>
    <message>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <source>Also defined by</source>
        <translation>Также определён в</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Базовый тип</translation>
    </message>
    <message>
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>DefVal</source>
        <translation>Значение по умолчанию</translation>
    </message>
    <message>
        <source>Indexes</source>
        <translation>Индексы</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Единицы</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Значения</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Ссылка</translation>
    </message>
    <message>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Этот OID не определён ни в одном загруженном модуле MIB. Загрузите модуль, который его объявляет, чтобы увидеть синтаксис, доступ и описание.</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Show hex</source>
        <translation>Показать hex</translation>
    </message>
    <message>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Показать байты, отправленные агентом, в виде шестнадцатеричного дампа вместо отформатированного текста</translation>
    </message>
    <message>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Значение, которое вернул этот агент, в виде, определённом его синтаксисом.</translation>
    </message>
    <message>
        <source>Wire type</source>
        <translation>Тип при передаче</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;Получить</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>Получить &amp;следующий</translation>
    </message>
    <message>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Обход поддерева</translation>
    </message>
    <message>
        <source>&amp;Table View</source>
        <translation>&amp;Табличный вид</translation>
    </message>
    <message>
        <source>S&amp;et…</source>
        <translation>З&amp;адать…</translation>
    </message>
    <message>
        <source>Read this exact instance again (GET)</source>
        <translation>Прочитать этот экземпляр ещё раз (GET)</translation>
    </message>
    <message>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Прочитать следующий экземпляр в дереве (GETNEXT)</translation>
    </message>
    <message>
        <source>Walk every instance at or below this object</source>
        <translation>Обойти все экземпляры на этом объекте и ниже</translation>
    </message>
    <message>
        <source>Open the MIB table this object belongs to</source>
        <translation>Открыть MIB-таблицу, к которой относится этот объект</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Открыть редактор значений с учётом типа и отправить SET</translation>
    </message>
    <message>
        <source>Copy &amp;Value</source>
        <translation>Копировать &amp;значение</translation>
    </message>
    <message>
        <source>Copy &amp;Row</source>
        <translation>Копировать &amp;строку</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <source>(no MIB name)</source>
        <translation>(без имени MIB)</translation>
    </message>
    <message>
        <source>Unresolved object</source>
        <translation>Неразрешённый объект</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Получено из предложения INDEX строки, к которой относится этот столбец.</translation>
    </message>
    <message>
        <source>%1 byte(s)</source>
        <translation>%1 байт(ов)</translation>
    </message>
    <message>
        <source>%1 character(s)</source>
        <translation>%1 символ(ов)</translation>
    </message>
    <message>
        <source>This object is not part of a MIB table</source>
        <translation>Этот объект не входит в MIB-таблицу</translation>
    </message>
    <message>
        <source>Open the table this object belongs to</source>
        <translation>Открыть таблицу, к которой относится этот объект</translation>
    </message>
    <message>
        <source>%1 — Variable Binding</source>
        <translation>%1 — привязка переменной</translation>
    </message>
    <message>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>Выбрано %1 байт с 0x%2</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <source>raw: </source>
        <translation>необработанное: </translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <source>Index instance %1</source>
        <translation>Экземпляр индекса %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <source>Filter results by OID, name or value</source>
        <translation>Фильтровать результаты по OID, имени или значению</translation>
    </message>
    <message>
        <source>Filter results</source>
        <translation>Фильтр результатов</translation>
    </message>
    <message>
        <source>Hide errors</source>
        <translation>Скрыть ошибки</translation>
    </message>
    <message>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Скрыть строки, в статусе которых указано исключение (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Копировать</translation>
    </message>
    <message>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Копировать выбранные строки в виде текста, разделённого табуляцией (Ctrl+C)</translation>
    </message>
    <message>
        <source>Copy all</source>
        <translation>Копировать все</translation>
    </message>
    <message>
        <source>Copy every visible row, with a header line</source>
        <translation>Копировать все видимые строки со строкой заголовка</translation>
    </message>
    <message>
        <source>Export CSV</source>
        <translation>Экспорт CSV</translation>
    </message>
    <message>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Записать видимые строки в CSV-файл (RFC 4180)</translation>
    </message>
    <message>
        <source>Query results</source>
        <translation>Результаты запроса</translation>
    </message>
    <message>
        <source>Table view result</source>
        <translation>Результат табличного представления</translation>
    </message>
    <message>
        <source>No query has been run yet</source>
        <translation>Запрос ещё не выполнялся</translation>
    </message>
    <message>
        <source>%1 of %2 rows</source>
        <translation>%1 из %2 строк</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Экспорт результатов запроса</translation>
    </message>
    <message>
        <source>CSV files (*.csv)</source>
        <translation>Файлы CSV (*.csv)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 rows to %2</source>
        <translation>Экспортировано %1 строк в %2</translation>
    </message>
    <message>
        <source>Show Details…</source>
        <translation>Показать подробности…</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Получить</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Получить следующий</translation>
    </message>
    <message>
        <source>Walk Subtree</source>
        <translation>Обход поддерева</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Табличный вид</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Установить…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Добавить в наблюдаемые</translation>
    </message>
    <message>
        <source>Copy Cell</source>
        <translation>Копировать ячейку</translation>
    </message>
    <message>
        <source>Copy Row</source>
        <translation>Копировать строку</translation>
    </message>
    <message>
        <source>Copy All Rows</source>
        <translation>Копировать все строки</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <source>Replace Text</source>
        <translation>Замена текста</translation>
    </message>
    <message>
        <source>R&amp;eplace:</source>
        <translation>&amp;Заменить:</translation>
    </message>
    <message>
        <source>&amp;Find:</source>
        <translation>&amp;Найти:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>&amp;Только целые слова</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>С &amp;учётом регистра</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Искать &amp;назад</translation>
    </message>
    <message>
        <source>&amp;Replace</source>
        <translation>&amp;Заменить</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Найти &amp;далее</translation>
    </message>
    <message>
        <source>Replace &amp;All</source>
        <translation>Заменить &amp;все</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 вне диапазона, допускаемого этим типом (%2). Введите значение из этого диапазона или именованное значение.%3</translation>
    </message>
    <message>
        <source> The type is %1.</source>
        <translation> Тип: %1.</translation>
    </message>
    <message>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 — слишком длинный интервал для TimeTicks. Счётчик хранит сотые доли секунды, от 0 до 4294967295 (примерно 497 дней), поэтому более длительный интервал задать нельзя.</translation>
    </message>
    <message>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Шестнадцатеричное значение после 0x должно содержать чётное число цифр, например 0x00a1ff. Допускается также обычный текст: он отправляется как свои байты в UTF-8.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2.</translation>
    </message>
    <message>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 и %2 обозначают разные значения. Введите только метку, только число или исправьте число в скобках.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 не является именованным значением этого типа. Именованные значения: %2. Допускается также обычное число.</translation>
    </message>
    <message>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 не является неотрицательным числом. Счётчики считают только вверх: введите значение от 0 до 4294967295.</translation>
    </message>
    <message>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 не является целым числом. Введите число или именованное значение в виде &quot;метка (число)&quot;.</translation>
    </message>
    <message>
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>%1 не является значением 64-битного счётчика. Введите число от 0 до 18446744073709551615.</translation>
    </message>
    <message>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 не является длительностью. Введите в формате, который показывает это приложение (например «14d 06:56:07.89» или «7.89»), либо исходное значение в сотых долях секунды.</translation>
    </message>
    <message>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 слишком велико. В этом поле допустимы номера битов до 1023, а MIB-модули не именуют биты дальше нескольких десятков; более длинное значение вводите в шестнадцатеричном виде (например, 0x00a1ff).</translation>
    </message>
    <message>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 не является именем бита этого типа. Именованные биты: %2. Также принимаются номера битов и шестнадцатеричные значения с 0x.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0); столбец необработанных данных в строке результата имеет именно такой вид.</translation>
    </message>
    <message>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 не состоит из четырёх байт. IPv4-адрес состоит из четырёх байт: введите его в точечном виде (192.0.2.10) или укажите ровно четыре байта в hex (0x0a171713).</translation>
    </message>
    <message>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 не является IPv4-адресом. Введите его в точечном виде (например, 192.0.2.10).</translation>
    </message>
    <message>
        <source>This syntax cannot be set.</source>
        <translation>Этот синтаксис нельзя установить.</translation>
    </message>
    <message>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID пуст. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0), не более 128 дуг.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не является числом. Введите его в точечно-цифровом виде (например, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: дуга %2 не помещается в беззнаковый субидентификатор.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: при %2 вторая дуга не больше 39 (RFC 2578, раздел 3.5).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 не является значением OBJECT IDENTIFIER: первая дуга не больше 2 (RFC 2578, раздел 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <source>Unable to drop root privileges: %1</source>
        <translation>Не удалось сбросить привилегии root: %1</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Загрузка MIB при запуске завершена за %1 мс. Вкладка «Журнал» сообщает, на что ушло время каждой загрузки (компиляция или построение дерева).</translation>
    </message>
    <message>
        <source>MIB Explorer</source>
        <translation>Обозреватель MIB</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Результаты запросов</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Опросы</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Приёмник трапов</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <source>Discovery</source>
        <translation>Обнаружение</translation>
    </message>
    <message>
        <source>MIB Library</source>
        <translation>Библиотека MIB</translation>
    </message>
    <message>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Не удалось сохранить настройки: %1 недоступен для записи.

Профили, пути MIB и раскладка окон будут потеряны при выходе из SnmpB. Исправьте права доступа к этому каталогу или укажите в переменной XDG_CONFIG_HOME принадлежащий вам каталог.</translation>
    </message>
    <message>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Агент из закладки «%1» больше не существует; продолжает использоваться текущий выбранный агент. Добавьте профиль заново или измените закладку.</translation>
    </message>
    <message>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>OID из закладки %1 не соответствует объекту в загруженных MIB-модулях. Загрузите его модуль или проверьте закладку.</translation>
    </message>
    <message>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Обозреватель SNMP MIB, редактор MIB и приёмник трапов.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторские права&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (первоначальный автор)&lt;br&gt;Домашняя страница проекта: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Первоначальный проект: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реализованные стандарты&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфиденциальность USM — AES, RFC 3826&lt;br&gt;Аутентификация USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — модель управления доступом на стороне агента; приложение управления её не реализует.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Собрано с использованием&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — компилятор MIB&lt;br&gt;Qt %6 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Лицензия&lt;/b&gt;&lt;br&gt;Эта программа является свободным программным обеспечением: вы можете распространять её и/или изменять на условиях GNU General Public License, опубликованной Фондом свободного программного обеспечения, версии 2 Лицензии или (по вашему выбору) любой более поздней версии.&lt;br&gt;Эта программа распространяется в надежде, что она будет полезной, но БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ; даже без подразумеваемой гарантии ТОВАРНОЙ ПРИГОДНОСТИ или ПРИГОДНОСТИ ДЛЯ КОНКРЕТНОЙ ЦЕЛИ. Подробнее см. GNU General Public License: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Исходный код&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <source>About SnmpB</source>
        <translation>О SnmpB</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Переключить язык интерфейса на %1? Приложение будет перезапущено.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <source>SnmpB Agent Simulator</source>
        <translation>Симулятор агента SnmpB</translation>
    </message>
    <message>
        <source>Table rows</source>
        <translation>Строки таблицы</translation>
    </message>
    <message>
        <source> ms</source>
        <translation> мс</translation>
    </message>
    <message>
        <source>Minimum delay before each answer</source>
        <translation>Минимальная задержка перед каждым ответом</translation>
    </message>
    <message>
        <source>Maximum delay before each answer</source>
        <translation>Максимальная задержка перед каждым ответом</translation>
    </message>
    <message>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Ограничение ответа GETBULK (varbinds)</translation>
    </message>
    <message>
        <source>Listen on UDP</source>
        <translation>Прослушивать UDP</translation>
    </message>
    <message>
        <source>Listen on TCP</source>
        <translation>Прослушивать TCP</translation>
    </message>
    <message>
        <source>Transports</source>
        <translation>Транспорты</translation>
    </message>
    <message>
        <source>Community</source>
        <translation>Сообщество</translation>
    </message>
    <message>
        <source>never</source>
        <translation>никогда</translation>
    </message>
    <message>
        <source>Drop every Nth request</source>
        <translation>Отбрасывать каждый N-й запрос</translation>
    </message>
    <message>
        <source>Send only half of each answer</source>
        <translation>Отправлять только половину каждого ответа</translation>
    </message>
    <message>
        <source>Faults</source>
        <translation>Сбои</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Закрытие этого окна останавливает агент и освобождает порты.</translation>
    </message>
    <message>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Не прослушивается: сообщество не должно быть пустым (RFC 3584 ограничивает длину диапазоном 1..255).</translation>
    </message>
    <message>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Не прослушивается: на проводе сообщество занимает %1 байт — больше 255, допустимых RFC 3584 (не-ASCII символы занимают более одного байта).</translation>
    </message>
    <message>
        <source>Not listening: no transport is enabled.</source>
        <translation>Не прослушивается: не включён ни один транспорт.</translation>
    </message>
    <message>
        <source>Listening on %1</source>
        <translation>Прослушивание на %1</translation>
    </message>
    <message>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Невозможно прослушивать udp:%1: %2</translation>
    </message>
    <message>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Невозможно прослушивать tcp:%1: %2</translation>
    </message>
    <message>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Прослушивание не ведётся: диалог закрыт, порты освобождены.</translation>
    </message>
    <message>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Запросов: %1, отвечено: %2, отброшено: %3</translation>
    </message>
    <message>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: некорректный заголовок BER, соединение закрыто</translation>
    </message>
    <message>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: не является сообщением SNMP (тег %1, длина %2), соединение закрыто</translation>
    </message>
    <message>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Запрос %1: дейтаграмма не декодируется, отброшен</translation>
    </message>
    <message>
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Запрос %1: PDU не декодируется, отброшен</translation>
    </message>
    <message>
        <source>Request %1: refused (%2), dropped</source>
        <translation>Запрос %1: отклонён (%2), отброшен</translation>
    </message>
    <message>
        <source>v3 is not served</source>
        <translation>v3 не обслуживается</translation>
    </message>
    <message>
        <source>wrong community</source>
        <translation>неверное сообщество</translation>
    </message>
    <message>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Запрос %1: неподдерживаемый тип PDU %2, отброшен</translation>
    </message>
    <message>
        <source>Request %1: could not encode the answer</source>
        <translation>Запрос %1: не удалось закодировать ответ</translation>
    </message>
    <message>
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Запрос %1: получен ответ от %2 (%3 varbinds), всего ответов: %4</translation>
    </message>
    <message>
        <source>Request %1: dropped on purpose</source>
        <translation>Запрос %1: отброшен намеренно</translation>
    </message>
    <message>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Не удается прослушивать tls:%1: порт занят TCP-прослушивателем</translation>
    </message>
    <message>
        <source>Client CA bundle</source>
        <translation>Набор сертификатов CA клиента</translation>
    </message>
    <message>
        <source>Client CA bundle (PEM)</source>
        <translation>Набор сертификатов CA клиента (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Парольная фраза ключа</translation>
    </message>
    <message>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Прослушивать TLS (SNMP через TLS)</translation>
    </message>
    <message>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>Прослушивание на %1, сообщество &quot;%2&quot;</translation>
    </message>
    <message>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Набор сертификатов CA в формате PEM для проверки клиентских сертификатов</translation>
    </message>
    <message>
        <source>PEM certificate file</source>
        <translation>Файл сертификата PEM</translation>
    </message>
    <message>
        <source>PEM private key file</source>
        <translation>Файл закрытого ключа PEM</translation>
    </message>
    <message>
        <source>Require a client certificate</source>
        <translation>Требовать клиентский сертификат</translation>
    </message>
    <message>
        <source>Server certificate</source>
        <translation>Сертификат сервера</translation>
    </message>
    <message>
        <source>Server certificate (PEM)</source>
        <translation>Сертификат сервера (PEM)</translation>
    </message>
    <message>
        <source>Server key</source>
        <translation>Ключ сервера</translation>
    </message>
    <message>
        <source>Server private key (PEM)</source>
        <translation>Закрытый ключ сервера (PEM)</translation>
    </message>
    <message>
        <source>TCP port</source>
        <translation>Порт TCP</translation>
    </message>
    <message>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <source>TLS connection from %1:%2</source>
        <translation>TLS-подключение от %1:%2</translation>
    </message>
    <message>
        <source>TLS listening on port %1</source>
        <translation>Прослушивание TLS на порту %1</translation>
    </message>
    <message>
        <source>TLS port</source>
        <translation>Порт TLS</translation>
    </message>
    <message>
        <source>UDP port</source>
        <translation>Порт UDP</translation>
    </message>
    <message>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>для проверки клиентских сертификатов требуется набор сертификатов CA клиента</translation>
    </message>
    <message>
        <source>certificate file not readable</source>
        <translation>не удается прочитать файл сертификата</translation>
    </message>
    <message>
        <source>certificate is not a valid PEM certificate</source>
        <translation>сертификат не является корректным PEM-сертификатом</translation>
    </message>
    <message>
        <source>client CA file holds no PEM certificates</source>
        <translation>файл CA клиента не содержит сертификатов PEM</translation>
    </message>
    <message>
        <source>client CA file not readable</source>
        <translation>не удается прочитать файл CA клиента</translation>
    </message>
    <message>
        <source>key file not readable</source>
        <translation>не удается прочитать файл ключа</translation>
    </message>
    <message>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>не удается прочитать ключ PEM (неверная парольная фраза?)</translation>
    </message>
    <message>
        <source>tcp port %1</source>
        <translation>порт TCP %1</translation>
    </message>
    <message>
        <source>tcp port %1: %2</source>
        <translation>порт TCP %1: %2</translation>
    </message>
    <message>
        <source>tls port %1</source>
        <translation>порт TLS %1</translation>
    </message>
    <message>
        <source>tls port %1: %2</source>
        <translation>порт TLS %1: %2</translation>
    </message>
    <message>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>порт TLS %1: и TCP, и TLS работают поверх TCP и не могут использовать один порт; назначьте одному из них другой порт</translation>
    </message>
    <message>
        <source>udp port %1</source>
        <translation>порт UDP %1</translation>
    </message>
    <message>
        <source>udp port %1: %2</source>
        <translation>порт UDP %1: %2</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <source>Poll graph</source>
        <translation>График опроса</translation>
    </message>
    <message>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Данных пока нет. График заполняется по мере опроса.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <source>%1 is not set.</source>
        <translation>%1 не задан.</translation>
    </message>
    <message>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 должен быть абсолютным путём: %2</translation>
    </message>
    <message>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 не должен содержать &quot;..&quot;: %2</translation>
    </message>
    <message>
        <source>%1 does not exist: %2</source>
        <translation>%1 не существует: %2</translation>
    </message>
    <message>
        <source>%1 is not a directory: %2</source>
        <translation>%1 не является каталогом: %2</translation>
    </message>
    <message>
        <source>%1 is not a file: %2</source>
        <translation>%1 не является файлом: %2</translation>
    </message>
    <message>
        <source>cannot read the certificate: %1</source>
        <translation>не удалось прочитать сертификат: %1</translation>
    </message>
    <message>
        <source>not a PEM certificate: %1</source>
        <translation>не является сертификатом PEM: %1</translation>
    </message>
    <message>
        <source>cannot read the private key: %1</source>
        <translation>не удалось прочитать закрытый ключ: %1</translation>
    </message>
    <message>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Имя безопасности TLS пусто. Агент извлекает его из клиентского сертификата, и контроль доступа выполняется по нему.</translation>
    </message>
    <message>
        <source>Unsupported minimum TLS version.</source>
        <translation>Неподдерживаемая минимальная версия TLS.</translation>
    </message>
    <message>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Закрытый ключ не соответствует сертификату: %1</translation>
    </message>
    <message>
        <source>The client certificate is not valid yet: %1</source>
        <translation>Клиентский сертификат ещё не вступил в силу: %1</translation>
    </message>
    <message>
        <source>The client certificate has expired: %1</source>
        <translation>Срок действия клиентского сертификата истёк: %1</translation>
    </message>
    <message>
        <source>Cannot allocate the trust store.</source>
        <translation>Не удалось выделить хранилище доверенных сертификатов.</translation>
    </message>
    <message>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Хранилище доверенных сертификатов не содержит пригодных сертификатов CA (для каталога выполните c_rehash): %1</translation>
    </message>
    <message>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Закреплённый отпечаток должен быть дайджестом SHA-256 (64 шестнадцатеричные цифры).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <source>Trap log (%1)</source>
        <translation>Журнал трапов (%1)</translation>
    </message>
    <message>
        <source>Export All Traps…</source>
        <translation>Экспортировать все трапы…</translation>
    </message>
    <message>
        <source>Export Selected Traps…</source>
        <translation>Экспортировать выбранные трапы…</translation>
    </message>
    <message>
        <source>Clear Log</source>
        <translation>Очистить журнал</translation>
    </message>
    <message>
        <source>Export traps</source>
        <translation>Экспорт трапов</translation>
    </message>
    <message>
        <source>There is no trap to export.</source>
        <translation>Нет трапов для экспорта.</translation>
    </message>
    <message>
        <source>CSV file (*.csv)</source>
        <translation>Файл CSV (*.csv)</translation>
    </message>
    <message>
        <source>JSON file (*.json)</source>
        <translation>Файл JSON (*.json)</translation>
    </message>
    <message>
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Имя:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Единицы:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Модуль:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Ссылка:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Описание:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Предприятие:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <source>Community: %1</source>
        <translation>Сообщество: %1</translation>
    </message>
    <message>
        <source>Bindings (%1)</source>
        <translation>Привязки (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <source>Cannot listen on %1: %2</source>
        <translation>Не удалось начать прослушивание на %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <source>SNMPv3 USM Profiles</source>
        <translation>Профили USM SNMPv3</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <source>None</source>
        <translation>Нет</translation>
    </message>
    <message>
        <source>Privacy Protocol</source>
        <translation>Протокол шифрования</translation>
    </message>
    <message>
        <source>Authentication Password</source>
        <translation>Пароль аутентификации</translation>
    </message>
    <message>
        <source>Authentication Protocol</source>
        <translation>Протокол аутентификации</translation>
    </message>
    <message>
        <source>Privacy Password</source>
        <translation>Пароль шифрования</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <source>Security User Name</source>
        <translation>Имя пользователя безопасности</translation>
    </message>
    <message>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Парольная фраза короче 8 октетов (минимум по RFC 3414; она локализуется из байтов UTF-8, причём символы вне ASCII занимают более одного байта каждый).</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <source>&amp;New USM profile</source>
        <translation>&amp;Создать профиль USM</translation>
    </message>
    <message>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Удалить профиль USM</translation>
    </message>
    <message>
        <source>USM users</source>
        <translation>Пользователи USM</translation>
    </message>
    <message>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB не удалось сохранить пользователей USM: не удалось обратиться к хранилищу учётных данных операционной системы, например, потому что связка ключей заблокирована. Ничего не было записано; пользователи на диске не изменены.</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Действия</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <source>Multiple Variable Bindings</source>
        <translation>Множественные привязки переменных</translation>
    </message>
    <message>
        <source>Binding Operation</source>
        <translation>Операция привязки</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрыть</translation>
    </message>
    <message>
        <source>SNMP Operation</source>
        <translation>Операция SNMP</translation>
    </message>
    <message>
        <source>&amp;New</source>
        <translation>&amp;Создать</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Изменить</translation>
    </message>
    <message>
        <source>&amp;Delete</source>
        <translation>&amp;Удалить</translation>
    </message>
    <message>
        <source>Delete A&amp;ll</source>
        <translation>Удалить &amp;все</translation>
    </message>
    <message>
        <source>Move &amp;Up</source>
        <translation>Переместить &amp;вверх</translation>
    </message>
    <message>
        <source>Move Do&amp;wn</source>
        <translation>Переместить в&amp;низ</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;GET</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>GET &amp;NEXT</translation>
    </message>
    <message>
        <source>Get &amp;Bulk</source>
        <translation>GET &amp;BULK</translation>
    </message>
    <message>
        <source>&amp;Set</source>
        <translation>&amp;SET</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <source>New VarBind</source>
        <translation>Новый VarBind</translation>
    </message>
    <message>
        <source>Edit VarBind</source>
        <translation>Изменить VarBind</translation>
    </message>
    <message>
        <source>Select a single variable binding</source>
        <translation>Выберите одну привязку переменной</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <source>changed</source>
        <translation>изменено</translation>
    </message>
    <message>
        <source>previous: %1</source>
        <translation>предыдущее: %1</translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Объект</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>Changed</source>
        <translation>Изменено</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <source>Add Current</source>
        <translation>Добавить текущий</translation>
    </message>
    <message>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Закрепить OID, отображаемый в адресной строке</translation>
    </message>
    <message>
        <source>Add watch</source>
        <translation>Добавить наблюдение</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <source>Remove the selected watch (Delete)</source>
        <translation>Удалить выбранное наблюдение (Delete)</translation>
    </message>
    <message>
        <source>Remove watch</source>
        <translation>Удалить наблюдение</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <source>Query every watch against the currently selected agent</source>
        <translation>Опросить все наблюдения у выбранного агента</translation>
    </message>
    <message>
        <source>Refresh watches</source>
        <translation>Обновить наблюдения</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Наблюдения</translation>
    </message>
    <message>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Пока нет закреплённых наблюдений. Добавьте одно из адресной строки.</translation>
    </message>
    <message>
        <source>%1 watches restored from the previous session.</source>
        <translation>Из предыдущего сеанса восстановлено наблюдений: %1.</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Поле OID пусто. Выберите объект в дереве MIB или строку результата, либо введите OID, затем снова добавьте наблюдение.</translation>
    </message>
    <message>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 уже закреплён. Наблюдение выполняет запрос один раз, а не два.</translation>
    </message>
    <message>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Закреплён %1. Нажмите «Обновить», чтобы выполнить запрос.</translation>
    </message>
    <message>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Нечего обновлять. Сначала добавьте наблюдение.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Сеанс SNMP не готов. Проверьте сообщение о запуске на вкладке «Журнал» и повторите обновление.</translation>
    </message>
    <message>
        <source>%1 answered</source>
        <translation>%1 — ответ получен</translation>
    </message>
    <message>
        <source>%1 failed</source>
        <translation>%1 — сбой</translation>
    </message>
    <message>
        <source>%1 changed</source>
        <translation>%1 — изменено</translation>
    </message>
    <message>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 не опрошен: запрос завершился ошибкой, остальные наблюдения относятся к тому же агенту.</translation>
    </message>
    <message>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Обновлено наблюдений: %1; %2.</translation>
    </message>
    <message>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Наблюдение не выбрано. Щёлкните строку или выберите её стрелками, затем удалите.</translation>
    </message>
    <message>
        <source>Removed the watch for %1.</source>
        <translation>Наблюдение для %1 удалено.</translation>
    </message>
</context>
</TS>
