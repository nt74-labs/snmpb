<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="uk_UA">
<context>
    <name>Agent</name>
    <message>
        <source>not listening</source>
        <translation>не прослуховує</translation>
    </message>
    <message>
        <source>reception disabled: %1</source>
        <translation>приймання вимкнено: %1</translation>
    </message>
    <message>
        <source>listening on %1</source>
        <translation>прослуховує %1</translation>
    </message>
    <message>
        <source>Rejected</source>
        <translation>Відхилено</translation>
    </message>
    <message>
        <source>Unknown</source>
        <translation>Невідомо</translation>
    </message>
    <message>
        <source>Notification rejected: %1</source>
        <translation>Сповіщення відхилено: %1</translation>
    </message>
    <message>
        <source>the file has no entry for this installation</source>
        <translation>у файлі немає запису для цього встановлення</translation>
    </message>
    <message>
        <source>the file could not be opened</source>
        <translation>не вдалося відкрити файл</translation>
    </message>
    <message>
        <source>the stored engine ID is too long</source>
        <translation>збережений engine ID занадто довгий</translation>
    </message>
    <message>
        <source>the file is damaged</source>
        <translation>файл пошкоджено</translation>
    </message>
    <message>
        <source>the file could not be created (is the directory writable?)</source>
        <translation>не вдалося створити файл (чи доступний каталог для запису?)</translation>
    </message>
    <message>
        <source>the new file could not be moved into place</source>
        <translation>не вдалося перемістити новий файл на місце</translation>
    </message>
    <message>
        <source>status %1</source>
        <translation>стан %1</translation>
    </message>
    <message>
        <source>Trap reception on %1 stopped: the socket failed permanently.</source>
        <translation>Приймання пасток на %1 зупинено: сокет остаточно вийшов з ладу.</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Не вдалося прочитати лічильник завантажень рушія SNMPv3 з %1:
%2.

Запити SNMPv3 усе ще працюють; лічильник починається з нуля, тому агент, який пам’ятає цей клієнт, може відповідати NotInTimeWindow, доки не вивчить його заново.</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>Не вдалося записати лічильник завантажень рушія SNMPv3 у %1:
%2.

Виправте дозволи цього каталогу. Без лічильника агент може відхиляти запити цього клієнта як повторні після перезапуску.</translation>
    </message>
    <message>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Не вдалося створити модель обробки повідомлень SNMPv3: %1.

SNMPv1 і v2c працюють як раніше; запити SNMPv3 завершуватимуться помилкою, доки це не виправлено.</translation>
    </message>
    <message>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Не вдалося завантажити файл користувачів USM %1 (%2). Запити SNMPv3 завершуватимуться помилкою Unknown SecurityName, доки користувачів не буде введено повторно.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готовий. Перевірте стартове повідомлення на вкладці «Журнал».</translation>
    </message>
    <message>
        <source>The OID of this request is not valid: %1</source>
        <translation>OID цього запиту недійсний: %1</translation>
    </message>
    <message>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Профіль TLS «%1» потребує SNMPv3 (TSM). Виберіть SNMPv3 для цього агента.</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation>Недійсна адреса або DNS-ім’я: %1</translation>
    </message>
    <message>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>Не вдалося використати налаштування TLS профілю «%1»: %2</translation>
    </message>
    <message>
        <source>Could not establish the TLS context of profile &quot;%1&quot;: %2</source>
        <translation>Не вдалося встановити контекст TLS профілю «%1»: %2</translation>
    </message>
    <message>
        <source>Could not send the %1 request: %2</source>
        <translation>Не вдалося надіслати запит %1: %2</translation>
    </message>
    <message>
        <source>Query started</source>
        <translation>Опитування розпочато</translation>
    </message>
    <message>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Завершено: 1 запит, 1 об’єкт — єдиний об’єкт без вкладених, тому використано GET.</translation>
    </message>
    <message>
        <source>The response contained no variable bindings</source>
        <translation>Відповідь не містила прив’язок змінних</translation>
    </message>
    <message>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID не зростає: обхід зупинено на %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Зупинено після %1 запит(ів), %2 об’єкт(ів)</translation>
    </message>
    <message>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Завершено: %1 запит(ів), %2 об’єкт(ів)</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент на %1:%2 не відповів на запит engine ID за RFC 5343:
%3

Або з’єднання TLS не встановилося, або воно встановилося, але агент не відповідає на snmpEngineID.0. Перевірте, що агент обслуговує TLS на цьому порту і що він довіряє цьому сертифікату клієнта; якщо обидві умови виконуються, введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>З’єднання TLS з %1:%2 не вдалося встановити до обміну engine ID:
%3

Перевірте, що агент приймає TLS на цьому порту і що він довіряє цьому сертифікату клієнта.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>У відповіді агента на запит engine ID не було varbind.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент відповів на запит engine ID значенням %1.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>Агент повернув порожній engine ID.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Запит не сформовано: поточний профіль агента не можна використати (див. щойно показане повідомлення).</translation>
    </message>
    <message>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Профіль агента «%1» більше не існує. Додайте його знову або вилучіть цю серію з опитування.</translation>
    </message>
    <message>
        <source>The agent did not answer: %1</source>
        <translation>Агент не відповів: %1</translation>
    </message>
    <message>
        <source>The agent refused the request: %1</source>
        <translation>Агент відхилив запит: %1</translation>
    </message>
    <message>
        <source>End of MIB View</source>
        <translation>Кінець перегляду MIB</translation>
    </message>
    <message>
        <source>INFORM not answered: %1</source>
        <translation>INFORM без відповіді: %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Зупинено після %1 запит(ів), %2 рядк(ів)</translation>
    </message>
    <message>
        <source>Loading %1…</source>
        <translation>Завантаження %1…</translation>
    </message>
    <message>
        <source>Transport error: %1</source>
        <translation>Помилка транспортного рівня: %1</translation>
    </message>
    <message>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>немає нічого на %1 або нижче; наступний об’єкт агента — %2</translation>
    </message>
    <message>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 є вузлом скаляра; його екземпляр — %1.0</translation>
    </message>
    <message>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 є вузлом %2, а не екземпляром; використайте Get Next, Bulk або Walk, щоб дістатися екземплярів під ним</translation>
    </message>
    <message>
        <source>table</source>
        <translation>таблиця</translation>
    </message>
    <message>
        <source>table column</source>
        <translation>стовпець таблиці</translation>
    </message>
    <message>
        <source>group</source>
        <translation>група</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Завершено: 0 об’єктів: агент не повернув нічого на %1 або нижче.</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Завершено: 0 об’єктів: %1.</translation>
    </message>
    <message>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, згорнуто %1 дубльованих OID</translation>
    </message>
    <message>
        <source>Set finished: %1 object(s)</source>
        <translation>Set завершено: %1 об’єкт(ів)</translation>
    </message>
    <message>
        <source>Set failed: %1</source>
        <translation>Помилка Set: %1</translation>
    </message>
    <message>
        <source>Set started</source>
        <translation>Set розпочато</translation>
    </message>
    <message>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Переривання: вибране не є таблицею або рядком</translation>
    </message>
    <message>
        <source>Aborting: the table has no row</source>
        <translation>Переривання: таблиця не має жодного рядка</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Екземпляр</translation>
    </message>
    <message>
        <source>Collecting table objects…</source>
        <translation>Збирання об’єктів таблиці…</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the first row request</source>
        <translation>Не вдалося прочитати таблицю: не вдалося надіслати запит першого рядка</translation>
    </message>
    <message>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID не зростає: агент знову повернув %1</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a row request</source>
        <translation>Не вдалося прочитати таблицю: не вдалося надіслати запит рядка</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a cell request</source>
        <translation>Не вдалося прочитати таблицю: не вдалося надіслати запит комірки</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <source>Could not read the table: %1</source>
        <translation>Не вдалося прочитати таблицю: %1</translation>
    </message>
    <message>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Тайм-аут: немає відповіді від %1 після %2 с × %3 повторів</translation>
    </message>
    <message>
        <source>No response received: %1</source>
        <translation>Відповіді не отримано: %1</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the next row request</source>
        <translation>Не вдалося прочитати таблицю: не вдалося надіслати запит наступного рядка</translation>
    </message>
    <message>
        <source>Finished: %1 row(s)</source>
        <translation>Завершено: %1 рядк(ів)</translation>
    </message>
    <message>
        <source>Select the table instance to query</source>
        <translation>Виберіть екземпляр таблиці для запиту</translation>
    </message>
    <message>
        <source>Type the table instance to query</source>
        <translation>Введіть екземпляр таблиці для запиту</translation>
    </message>
    <message>
        <source>Type an Instance</source>
        <translation>Введіть екземпляр</translation>
    </message>
    <message>
        <source>No Such Object</source>
        <translation>Немає такого об’єкта</translation>
    </message>
    <message>
        <source>No Such Instance</source>
        <translation>Немає такого екземпляра</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Виберіть екземпляр</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <source>Profile</source>
        <translation>Профіль</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <source>Target SNMP Agent</source>
        <translation>Цільовий SNMP-агент</translation>
    </message>
    <message>
        <source>Address/hostname</source>
        <translation>Адреса/ім’я хоста</translation>
    </message>
    <message>
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <source>Timeout and Retries</source>
        <translation>Тайм-аут і повтори</translation>
    </message>
    <message>
        <source>Timeout (sec)</source>
        <translation>Тайм-аут (с)</translation>
    </message>
    <message>
        <source>Retries</source>
        <translation>Повтори</translation>
    </message>
    <message>
        <source>Select the SNMP version to use</source>
        <translation>Виберіть версію SNMP</translation>
    </message>
    <message>
        <source>Supported SNMP Version</source>
        <translation>Підтримувана версія SNMP</translation>
    </message>
    <message>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Тут можна ввести community-рядки для SNMPv1/v2c</translation>
    </message>
    <message>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Community-рядки</translation>
    </message>
    <message>
        <source>Read community</source>
        <translation>Community для читання</translation>
    </message>
    <message>
        <source>Write community</source>
        <translation>Community для запису</translation>
    </message>
    <message>
        <source>SNMP Agent Profiles</source>
        <translation>Профілі SNMP-агента</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP — типовий для SNMP. TCP — це RFC 3430 для агентів, які не приймають дейтаграми (або які брандмауер пропускає лише як потік).</translation>
    </message>
    <message>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) або TLS через TCP (RFC 6353). TLS потребує SNMPv3 з Transport Security Model (TSM); поля користувача USM не використовуються.</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Загальні властивості&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Без повторів</translation>
    </message>
    <message>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Макс. повторень</translation>
    </message>
    <message>
        <source>SNMPv3 context</source>
        <translation>Контекст SNMPv3</translation>
    </message>
    <message>
        <source>Context Name</source>
        <translation>Ім&apos;я контексту</translation>
    </message>
    <message>
        <source>Context Engine ID</source>
        <translation>Ідентифікатор рушія контексту</translation>
    </message>
    <message>
        <source>SNMPv3 user (USM)</source>
        <translation>Користувач SNMPv3 (USM)</translation>
    </message>
    <message>
        <source>Security Level</source>
        <translation>Рівень безпеки</translation>
    </message>
    <message>
        <source>Security Name</source>
        <translation>Ім&apos;я безпеки</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS — це SNMPv3 з Transport Security Model (RFC 5591): сертифікат засвідчує особу, тому користувач USM не використовується. Ім&apos;я безпеки нижче має збігатися з тим, що агент отримує з цього сертифіката клієнта (net-snmp: certSecName; SNMP4J: зіставлення сертифіката). Шляхи мають бути абсолютними.</translation>
    </message>
    <message>
        <source>Client certificate</source>
        <translation>Сертифікат клієнта</translation>
    </message>
    <message>
        <source>Certificate (PEM)</source>
        <translation>Сертифікат (PEM)</translation>
    </message>
    <message>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <source>Private key (PEM)</source>
        <translation>Приватний ключ (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Парольна фраза ключа</translation>
    </message>
    <message>
        <source>Trust store (CA)</source>
        <translation>Сховище довіри (CA)</translation>
    </message>
    <message>
        <source>Security name (TSM)</source>
        <translation>Ім&apos;я безпеки (TSM)</translation>
    </message>
    <message>
        <source>Server verification</source>
        <translation>Перевірка сервера</translation>
    </message>
    <message>
        <source>Expected server identity</source>
        <translation>Очікувана ідентичність сервера</translation>
    </message>
    <message>
        <source>profile address when empty</source>
        <translation>адреса профілю, якщо порожньо</translation>
    </message>
    <message>
        <source>Minimum TLS version</source>
        <translation>Мінімальна версія TLS</translation>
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
        <translation>Перевіряти ідентичність сертифіката сервера</translation>
    </message>
    <message>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Закріплений відбиток SHA-256</translation>
    </message>
    <message>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>необов’язково; AA:BB:… або 64 шістнадцяткові цифри</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Помилка SnmpB</translation>
    </message>
    <message>
        <source>At least one protocol must be selected
</source>
        <translation>Потрібно вибрати принаймні один протокол
</translation>
    </message>
    <message>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Рядок спільноти не може бути порожнім (RFC 3584 обмежує його 1..255 октетами).</translation>
    </message>
    <message>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>Рядок спільноти довший за 255 байтів під час передавання (обмеження RFC 3584; не-ASCII символи займають більше ніж один байт).</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Контекстний ідентифікатор рушія (context engine ID) має складатися з парної кількості шістнадцяткових цифр (наприклад, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Контекстний ідентифікатор рушія декодується у %1 октетів, але RFC 3411 обмежує snmpEngineID у межах 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <source>&amp;New agent profile</source>
        <translation>&amp;Новий профіль агента</translation>
    </message>
    <message>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Видалити профіль агента</translation>
    </message>
    <message>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>IP-адреса, IPv6-літерал ([::1]) або DNS-ім&apos;я (switch-01.example.net)</translation>
    </message>
    <message>
        <source>agent profiles</source>
        <translation>профілі агентів</translation>
    </message>
    <message>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB не вдалося зберегти профілі агентів: не вдалося отримати доступ до сховища облікових даних операційної системи, наприклад через заблоковане сховище ключів. Нічого не записано; профілі на диску не змінено.</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <source>TLS profile</source>
        <translation>Профіль TLS</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>Профіль &quot;%1&quot; ще не можна використовувати:

%2</translation>
    </message>
    <message>
        <source>Select the TLS client certificate</source>
        <translation>Виберіть клієнтський сертифікат TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Файли PEM (*.pem *.crt *.cer);;Усі файли (*)</translation>
    </message>
    <message>
        <source>Select the TLS client private key</source>
        <translation>Виберіть приватний ключ клієнта TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Файли PEM (*.pem *.key);;Усі файли (*)</translation>
    </message>
    <message>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Виберіть сховище довіри TLS (файл CA або введіть каталог)</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Файли PEM (*.pem *.crt);;Усі файли (*)</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
    <message>
        <source>(unnamed profile)</source>
        <translation>(профіль без назви)</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Профіль &quot;%1&quot; має недійсний порт &quot;%2&quot;.

Порт — це число від 1 до 65535: SNMP використовує 161 для запитів і 162 для сповіщень.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <source>Expand</source>
        <translation>Розгорнути</translation>
    </message>
    <message>
        <source>Collapse</source>
        <translation>Згорнути</translation>
    </message>
    <message>
        <source>Find</source>
        <translation>Знайти</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Операції</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Додати агента(-ів) до списку профілів</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Виберіть коректний профіль агента перед запуском виявлення</translation>
    </message>
    <message>
        <source>&quot;From&quot; address</source>
        <translation>Адреса &quot;Від&quot;</translation>
    </message>
    <message>
        <source>Invalid Address: %1</source>
        <translation>Некоректна адреса: %1</translation>
    </message>
    <message>
        <source>&quot;To&quot; address</source>
        <translation>Адреса &quot;До&quot;</translation>
    </message>
    <message>
        <source>IP version mismatch</source>
        <translation>Невідповідність версії IP</translation>
    </message>
    <message>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Невідповідність версії IP-адреси: %1 -&gt; %2</translation>
    </message>
    <message>
        <source>IP transport</source>
        <translation>IP-транспорт</translation>
    </message>
    <message>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Вказано адресу IPv4, але транспорт недоступний (див. меню Параметри-&gt;Налаштування-&gt;Транспорт)</translation>
    </message>
    <message>
        <source>Invalid address range</source>
        <translation>Некоректний діапазон адрес</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>Адреса &apos;До&apos; має бути більшою за адресу &apos;Від&apos;</translation>
    </message>
    <message>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Вказано адресу IPv6, але транспорт недоступний (див. меню Параметри-&gt;Налаштування-&gt;Транспорт)</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>Адреса &apos;До&apos; має бути більшою за адресу &apos;Від&apos;, а діапазон не повинен перевищувати 2^64 адрес</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <source>Unsupported transport type</source>
        <translation>Непідтримуваний тип транспорту</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <source>Find Text</source>
        <translation>Знайти текст</translation>
    </message>
    <message>
        <source>F&amp;ind:</source>
        <translation>&amp;Знайти:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>&amp;Тільки цілі слова</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>З урахуванням &amp;регістру</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Шукати &amp;назад</translation>
    </message>
    <message>
        <source>&amp;Find Next</source>
        <translation>&amp;Знайти далі</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <source>Go to Line</source>
        <translation>Перейти до рядка</translation>
    </message>
    <message>
        <source>&amp;Line:</source>
        <translation>&amp;Рядок:</translation>
    </message>
    <message>
        <source>&amp;Go to</source>
        <translation>&amp;Перейти</translation>
    </message>
    <message>
        <source>&amp;Cancel</source>
        <translation>&amp;Скасувати</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <source>Getting started</source>
        <translation>Початок роботи</translation>
    </message>
    <message>
        <source>How to</source>
        <translation>Як це зробити</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Довідник</translation>
    </message>
    <message>
        <source>Troubleshooting</source>
        <translation>Усунення несправностей</translation>
    </message>
    <message>
        <source>Terminology</source>
        <translation>Термінологія</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <source>Raw bytes</source>
        <translation>Необроблені байти</translation>
    </message>
    <message>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Байти, надіслані агентом, у вигляді шістнадцяткової сітки</translation>
    </message>
    <message>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <source>(no octets)</source>
        <translation>(немає октетів)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <source>&amp;Settings</source>
        <translation>&amp;Налаштування</translation>
    </message>
    <message>
        <source>Remote SNMP Agent</source>
        <translation>Віддалений агент SNMP</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Результати запиту</translation>
    </message>
    <message>
        <source>Verification log</source>
        <translation>Журнал перевірки</translation>
    </message>
    <message>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Виявлення</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>сек.</translation>
    </message>
    <message>
        <source>Use probe packet for SNMPv3</source>
        <translation>Використовувати пробний пакет для SNMPv3</translation>
    </message>
    <message>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Використовувати налаштування з профілю SNMP-агента</translation>
    </message>
    <message>
        <source>Scan range</source>
        <translation>Діапазон сканування</translation>
    </message>
    <message>
        <source>To address</source>
        <translation>Кінцева адреса</translation>
    </message>
    <message>
        <source>From address</source>
        <translation>Початкова адреса</translation>
    </message>
    <message>
        <source>Local subnet(s)</source>
        <translation>Локальні підмережі</translation>
    </message>
    <message>
        <source>IP networks</source>
        <translation>IP-мережі</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <source>Address/Port</source>
        <translation>Адреса/порт</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <source>Contact Person</source>
        <translation>Контактна особа</translation>
    </message>
    <message>
        <source>System Location</source>
        <translation>Розташування системи</translation>
    </message>
    <message>
        <source>System Description</source>
        <translation>Опис системи</translation>
    </message>
    <message>
        <source>Abort</source>
        <translation>Перервати</translation>
    </message>
    <message>
        <source>Scan</source>
        <translation>Сканувати</translation>
    </message>
    <message>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — переглядач MIB SNMP</translation>
    </message>
    <message>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - переглядач MIB SNMP</translation>
    </message>
    <message>
        <source>MIB tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <source>SNMP agent settings</source>
        <translation>Налаштування SNMP-агента</translation>
    </message>
    <message>
        <source>Object details</source>
        <translation>Деталі об&apos;єкта</translation>
    </message>
    <message>
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <source>Loaded MIB module</source>
        <translation>Завантажений модуль MIB</translation>
    </message>
    <message>
        <source>Timeout per protocol version</source>
        <translation>Тайм-аут для кожної версії протоколу</translation>
    </message>
    <message>
        <source>Discovery agent settings</source>
        <translation>Налаштування агента виявлення</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Час роботи</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Приймач трапів</translation>
    </message>
    <message>
        <source>Trap log</source>
        <translation>Журнал трапів</translation>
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
        <translation>Час</translation>
    </message>
    <message>
        <source>Timestamp</source>
        <translation>Позначка часу</translation>
    </message>
    <message>
        <source>Notification Type</source>
        <translation>Тип сповіщення</translation>
    </message>
    <message>
        <source>Message Type</source>
        <translation>Тип повідомлення</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Версія</translation>
    </message>
    <message>
        <source>Agent Address</source>
        <translation>Адреса агента</translation>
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
        <translation>Опи&amp;тування</translation>
    </message>
    <message>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Новий модуль MIB…</translation>
    </message>
    <message>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Відкрити модуль MIB…</translation>
    </message>
    <message>
        <source>&amp;Save</source>
        <translation>&amp;Зберегти</translation>
    </message>
    <message>
        <source>Save &amp;As…</source>
        <translation>Зберегти &amp;як…</translation>
    </message>
    <message>
        <source>Export &amp;Traps…</source>
        <translation>Експорт &amp;пасток…</translation>
    </message>
    <message>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Про SnmpB</translation>
    </message>
    <message>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Перезавантажити індекс MIB</translation>
    </message>
    <message>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Повторно прочитати шляхи пошуку MIB і перебудувати дерево MIB</translation>
    </message>
    <message>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Імпортувати MIB…</translation>
    </message>
    <message>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Скопіювати файли MIB постачальника до бібліотеки та завантажити їх</translation>
    </message>
    <message>
        <source>MIB &amp;Library</source>
        <translation>&amp;Бібліотека MIB</translation>
    </message>
    <message>
        <source>List every indexed MIB module</source>
        <translation>Показати всі проіндексовані модулі MIB</translation>
    </message>
    <message>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Перевірити синтаксис</translation>
    </message>
    <message>
        <source>Run the structural checks and list every finding</source>
        <translation>Виконати структурні перевірки та показати всі виявлені проблеми</translation>
    </message>
    <message>
        <source>&amp;Format Document</source>
        <translation>&amp;Форматувати документ</translation>
    </message>
    <message>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Переформатувати відступи модуля згідно з RFC</translation>
    </message>
    <message>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Перевірити синтаксис MIB</translation>
    </message>
    <message>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Видобути модуль MIB з RFC…</translation>
    </message>
    <message>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Профілі агентів…</translation>
    </message>
    <message>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Дерево MIB</translation>
    </message>
    <message>
        <source>MIB M&amp;odules</source>
        <translation>&amp;Модулі MIB</translation>
    </message>
    <message>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Редактор MIB</translation>
    </message>
    <message>
        <source>&amp;Discovery</source>
        <translation>&amp;Виявлення</translation>
    </message>
    <message>
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Приймач пасток</translation>
    </message>
    <message>
        <source>&amp;Log</source>
        <translation>&amp;Журнал</translation>
    </message>
    <message>
        <source>&amp;Polls</source>
        <translation>&amp;Опитування</translation>
    </message>
    <message>
        <source>E&amp;xpand All</source>
        <translation>Роз&amp;горнути все</translation>
    </message>
    <message>
        <source>&amp;Collapse All</source>
        <translation>&amp;Згорнути все</translation>
    </message>
    <message>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Клавіатурні скорочення</translation>
    </message>
    <message>
        <source>About &amp;Qt</source>
        <translation>Про &amp;Qt</translation>
    </message>
    <message>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Профілі &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <source>&amp;Preferences…</source>
        <translation>&amp;Параметри…</translation>
    </message>
    <message>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Перейти до рядка…</translation>
    </message>
    <message>
        <source>Find in Results</source>
        <translation>Знайти в результатах</translation>
    </message>
    <message>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <source>&amp;Find…</source>
        <translation>&amp;Знайти…</translation>
    </message>
    <message>
        <source>&amp;Replace…</source>
        <translation>&amp;Замінити…</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Знайти &amp;далі</translation>
    </message>
    <message>
        <source>Find Next</source>
        <translation>Знайти далі</translation>
    </message>
    <message>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Кілька прив&apos;язок змінних…</translation>
    </message>
    <message>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Зупинити обхід</translation>
    </message>
    <message>
        <source>Trap content</source>
        <translation>Вміст пастки</translation>
    </message>
    <message>
        <source>Trap info</source>
        <translation>Інформація про пастку</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <source>Enable SNMP stack logging</source>
        <translation>Увімкнути журналювання стека SNMP</translation>
    </message>
    <message>
        <source>Logging levels</source>
        <translation>Рівні журналювання</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Попередження</translation>
    </message>
    <message>
        <source>Event</source>
        <translation>Подія</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Інформація</translation>
    </message>
    <message>
        <source>Debug</source>
        <translation>Налагодження</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Редагувати</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Перегляд</translation>
    </message>
    <message>
        <source>&amp;Operations</source>
        <translation>&amp;Операції</translation>
    </message>
    <message>
        <source>&amp;Help</source>
        <translation>&amp;Довідка</translation>
    </message>
    <message>
        <source>&amp;Tools</source>
        <translation>&amp;Інструменти</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Створити</translation>
    </message>
    <message>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <source>Open</source>
        <translation>Відкрити</translation>
    </message>
    <message>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Зберегти</translation>
    </message>
    <message>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <source>Save As</source>
        <translation>Зберегти як</translation>
    </message>
    <message>
        <source>Export Traps</source>
        <translation>Експорт пасток</translation>
    </message>
    <message>
        <source>Export &amp;Query Results…</source>
        <translation>Експорт &amp;результатів запитів…</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Експорт результатів запитів</translation>
    </message>
    <message>
        <source>E&amp;xit</source>
        <translation>В&amp;ихід</translation>
    </message>
    <message>
        <source>Exit</source>
        <translation>Вихід</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Про програму</translation>
    </message>
    <message>
        <source>&amp;Watches</source>
        <translation>&amp;Спостереження</translation>
    </message>
    <message>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Додати цей OID до закладок…</translation>
    </message>
    <message>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Керувати закладками…</translation>
    </message>
    <message>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Створити опитування…</translation>
    </message>
    <message>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Керувати опитуваннями…</translation>
    </message>
    <message>
        <source>&amp;Manual</source>
        <translation>&amp;Посібник</translation>
    </message>
    <message>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>Тестовий SNMP-&amp;агент…</translation>
    </message>
    <message>
        <source>Find in Res&amp;ults…</source>
        <translation>Знайти в &amp;результатах…</translation>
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
        <translation>Знайти далі</translation>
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
        <translation>&amp;Мова</translation>
    </message>
    <message>
        <source>Listen for &amp;Traps</source>
        <translation>Слухати &amp;пастки</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <source>SnmpB Manual</source>
        <translation>Посібник SnmpB</translation>
    </message>
    <message>
        <source>Back</source>
        <translation>Назад</translation>
    </message>
    <message>
        <source>Go back one page</source>
        <translation>На одну сторінку назад</translation>
    </message>
    <message>
        <source>Forward</source>
        <translation>Уперед</translation>
    </message>
    <message>
        <source>Go forward one page</source>
        <translation>На одну сторінку вперед</translation>
    </message>
    <message>
        <source>Contents</source>
        <translation>Зміст</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <source>Node</source>
        <translation>Вузол</translation>
    </message>
    <message>
        <source>Scalar</source>
        <translation>Скаляр</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Таблиця</translation>
    </message>
    <message>
        <source>Row</source>
        <translation>Рядок</translation>
    </message>
    <message>
        <source>Column</source>
        <translation>Стовпець</translation>
    </message>
    <message>
        <source>Notification</source>
        <translation>Сповіщення</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Група</translation>
    </message>
    <message>
        <source>Notification group</source>
        <translation>Група сповіщень</translation>
    </message>
    <message>
        <source>Compliance</source>
        <translation>Відповідність</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Можливості</translation>
    </message>
    <message>
        <source>Module identity</source>
        <translation>Ідентичність модуля</translation>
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
        <translation>поточний</translation>
    </message>
    <message>
        <source>deprecated</source>
        <translation>застарілий</translation>
    </message>
    <message>
        <source>mandatory</source>
        <translation>обов&apos;язковий</translation>
    </message>
    <message>
        <source>optional</source>
        <translation>необов&apos;язковий</translation>
    </message>
    <message>
        <source>obsolete</source>
        <translation>застарілий</translation>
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
        <translation>SnmpB: Відкрити файл MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не вдалося відкрити файл %1: %2.
</translation>
    </message>
    <message>
        <source>Open File</source>
        <translation>Відкрити файл</translation>
    </message>
    <message>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Зберегти файл MIB</translation>
    </message>
    <message>
        <source>Error </source>
        <translation>Помилка </translation>
    </message>
    <message>
        <source>Warning </source>
        <translation>Попередження </translation>
    </message>
    <message>
        <source>Info </source>
        <translation>Інформація </translation>
    </message>
    <message>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(рівень %1), рядок %2: [%3] %4</translation>
    </message>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Файли MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Усі файли (*)</translation>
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
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Редагувати</translation>
    </message>
    <message>
        <source>&amp;Undo</source>
        <translation>&amp;Скасувати</translation>
    </message>
    <message>
        <source>&amp;Redo</source>
        <translation>&amp;Повторити</translation>
    </message>
    <message>
        <source>Cu&amp;t</source>
        <translation>&amp;Вирізати</translation>
    </message>
    <message>
        <source>&amp;Copy</source>
        <translation>&amp;Копіювати</translation>
    </message>
    <message>
        <source>&amp;Paste</source>
        <translation>&amp;Вставити</translation>
    </message>
    <message>
        <source>Toggle &amp;Comment</source>
        <translation>Перемкнути &amp;коментар</translation>
    </message>
    <message>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Дублювати рядок</translation>
    </message>
    <message>
        <source>De&amp;lete Line</source>
        <translation>Ви&amp;далити рядок</translation>
    </message>
    <message>
        <source>Move Line &amp;Up</source>
        <translation>Перемістити рядок &amp;вгору</translation>
    </message>
    <message>
        <source>Move Line Do&amp;wn</source>
        <translation>Перемістити рядок &amp;вниз</translation>
    </message>
    <message>
        <source>&amp;Indent</source>
        <translation>&amp;Збільшити відступ</translation>
    </message>
    <message>
        <source>Unin&amp;dent</source>
        <translation>Зменшити &amp;відступ</translation>
    </message>
    <message>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Доповнити символ</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Вигляд</translation>
    </message>
    <message>
        <source>Zoom &amp;In</source>
        <translation>З&amp;більшити масштаб</translation>
    </message>
    <message>
        <source>Zoom &amp;Out</source>
        <translation>З&amp;меншити масштаб</translation>
    </message>
    <message>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Скинути масштаб</translation>
    </message>
    <message>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Перенесення слів</translation>
    </message>
    <message>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <source>Untitled</source>
        <translation>Без назви</translation>
    </message>
    <message>
        <source> [read-only]</source>
        <translation> [лише для читання]</translation>
    </message>
    <message>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Редактор MIB</translation>
    </message>
    <message>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 має незбережені зміни.

Зберегти їх перед закриттям?</translation>
    </message>
    <message>
        <source>Replace All</source>
        <translation>Замінити все</translation>
    </message>
    <message>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>«Замінити все» не може працювати у зворотному напрямку, якщо заміна містить текст пошуку: воно продовжуватиме знаходити щойно вставлений текст. Натомість шукайте вперед або використовуйте заміну, яка не містить тексту пошуку.</translation>
    </message>
    <message>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 доступний лише для читання.

Натомість збережіть копію до своєї колекції MIB.</translation>
    </message>
    <message>
        <source>Cannot save file %1: %2</source>
        <translation>Не вдалося зберегти файл %1: %2</translation>
    </message>
    <message>
        <source>Save As…</source>
        <translation>Зберегти як…</translation>
    </message>
    <message>
        <source>(level %1), line %2: %3</source>
        <translation>(рівень %1), рядок %2: %3</translation>
    </message>
    <message>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Спочатку збережіть модуль: перевірка читає файл із диска.</translation>
    </message>
    <message>
        <source>Starting MIB verification…</source>
        <translation>Початок перевірки MIB…</translation>
    </message>
    <message>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>Компілятор MIB не створив жодного модуля з цього файлу.</translation>
    </message>
    <message>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Перевірку завершено. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <source>%n errors</source>
        <translation>
            <numerusform>%n помилок</numerusform>
            <numerusform>[&apos;%n помилка&apos;, &apos;%n помилки&apos;, &apos;%n помилок&apos;]</numerusform>
            <numerusform>[&apos;%n помилка&apos;, &apos;%n помилки&apos;, &apos;%n помилок&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n warnings</source>
        <translation>
            <numerusform>%n попереджень</numerusform>
            <numerusform>[&apos;%n попередження&apos;, &apos;%n попередження&apos;, &apos;%n попереджень&apos;]</numerusform>
            <numerusform>[&apos;%n попередження&apos;, &apos;%n попередження&apos;, &apos;%n попереджень&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n infos</source>
        <translation>
            <numerusform>%n інформаційних повідомлень</numerusform>
            <numerusform>[&apos;%n інформаційне повідомлення&apos;, &apos;%n інформаційні повідомлення&apos;, &apos;%n інформаційних повідомлень&apos;]</numerusform>
            <numerusform>[&apos;%n інформаційне повідомлення&apos;, &apos;%n інформаційні повідомлення&apos;, &apos;%n інформаційних повідомлень&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Lint: no problems</source>
        <translation>Lint: проблем немає</translation>
    </message>
    <message>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Структурні перевірки: фігурні дужки, рядки, IMPORTS, батьківські OID, значення ключових слів. &quot;Verify MIB&quot; запускає справжній компілятор для збереженого файлу.</translation>
    </message>
    <message numerus="yes">
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n приміток -- натисніть F7, щоб переглянути їх.</numerusform>
            <numerusform>[&apos;%n примітка -- натисніть F7, щоб переглянути її.&apos;, &apos;%n примітки -- натисніть F7, щоб переглянути їх.&apos;, &apos;%n приміток -- натисніть F7, щоб переглянути їх.&apos;]</numerusform>
            <numerusform>[&apos;%n примітка -- натисніть F7, щоб переглянути їх.&apos;, &apos;%n примітки -- натисніть F7, щоб переглянути їх.&apos;, &apos;%n приміток -- натисніть F7, щоб переглянути їх.&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n проблем</numerusform>
            <numerusform>[&apos;Перевірка: %n проблема&apos;, &apos;Перевірка: %n проблеми&apos;, &apos;Перевірка: %n проблем&apos;]</numerusform>
            <numerusform>[&apos;Перевірка: %n проблема&apos;, &apos;Перевірка: %n проблеми&apos;, &apos;Перевірка: %n проблем&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>First: line %1 — %2</source>
        <translation>Перше: рядок %1 — %2</translation>
    </message>
    <message>
        <source>Syntax check: no problems found.</source>
        <translation>Перевірка синтаксису: проблем не знайдено.</translation>
    </message>
    <message>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Лише структурні перевірки. &quot;Verify MIB&quot; компілює збережений файл за допомогою net-snmp для отримання достовірної відповіді.</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Попередження</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Інформація</translation>
    </message>
    <message>
        <source>%1, line %2: %3</source>
        <translation>%1, рядок %2: %3</translation>
    </message>
    <message>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>Помилок: %1; попереджень: %2; інформаційних повідомлень: %3</translation>
    </message>
    <message>
        <source>Open RFC file</source>
        <translation>Відкрити файл RFC</translation>
    </message>
    <message>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Файли RFC (*.txt);;Усі файли (*.*)</translation>
    </message>
    <message>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: видобути MIB з RFC</translation>
    </message>
    <message>
        <source>Cannot read file %1: %2
</source>
        <translation>Не вдалося прочитати файл %1: %2
</translation>
    </message>
    <message>
        <source>Select a destination folder for MIB modules</source>
        <translation>Виберіть папку призначення для модулів MIB</translation>
    </message>
    <message>
        <source>No directory selected. Aborting.
</source>
        <translation>Каталог не вибрано. Дію перервано.
</translation>
    </message>
    <message>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Користувач не має права запису в цей каталог. Дію перервано.
</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Не вдалося створити файл %1: %2. Дію перервано.
</translation>
    </message>
    <message>
        <source>The file %1 already exists.
</source>
        <translation>Файл %1 вже існує.
</translation>
    </message>
    <message>
        <source>Overwrite</source>
        <translation>Перезаписати</translation>
    </message>
    <message>
        <source>Skip</source>
        <translation>Пропустити</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Не вдалося створити файл %1: %2. Файл пропущено.
</translation>
    </message>
    <message numerus="yes">
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Видобуто модулів MIB: %n. Створено такі модулі MIB: %1</numerusform>
            <numerusform>[&apos;Витягнуто %n модуль MIB. Створено такі модулі MIB: %1&apos;, &apos;Витягнуто %n модулі MIB. Створено такі модулі MIB: %1&apos;, &apos;Витягнуто %n модулів MIB. Створено такі модулі MIB: %1&apos;]</numerusform>
            <numerusform>[&apos;Видобуто %n модуль MIB. Створено такі модулі MIB: %1&apos;, &apos;Видобуто %n модулі MIB. Створено такі модулі MIB: %1&apos;, &apos;Видобуто %n модулів MIB. Створено такі модулі MIB: %1&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>Line: %1, Col: %2</source>
        <translation>Рядок: %1, стовпець: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Файли MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Усі файли (*)</translation>
    </message>
    <message>
        <source>Import MIB Files</source>
        <translation>Імпортувати файли MIB</translation>
    </message>
    <message>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Виберіть файли MIB, надані постачальником. Кожен файл читається для визначення оголошеного імені модуля, копіюється до вашої колекції MIB (або використовується на місці), індексується та компілюється. Про відсутні імпорти буде повідомлено перед завантаженням будь-чого.</translation>
    </message>
    <message>
        <source>Add Files…</source>
        <translation>Додати файли…</translation>
    </message>
    <message>
        <source>Add Folder…</source>
        <translation>Додати папку…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <source>Where the files go:</source>
        <translation>Куди розмістити файли:</translation>
    </message>
    <message>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Копіювати до моєї колекції MIB: %1</translation>
    </message>
    <message>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Використовувати файли на місці (додає їхню папку до шляху пошуку MIB)</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Скасувати</translation>
    </message>
    <message>
        <source>Import</source>
        <translation>Імпортувати</translation>
    </message>
    <message>
        <source>Add MIB Files</source>
        <translation>Додати файли MIB</translation>
    </message>
    <message>
        <source>Add MIB Folder</source>
        <translation>Додати папку MIB</translation>
    </message>
    <message>
        <source>Not a MIB file: %1</source>
        <translation>Не є файлом MIB: %1</translation>
    </message>
    <message>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>Вибрано файлів: %n</numerusform>
            <numerusform>[&apos;Вибрано %n файл&apos;, &apos;Вибрано %n файли&apos;, &apos;Вибрано %n файлів&apos;]</numerusform>
            <numerusform>[&apos;Вибрано %n файл&apos;, &apos;Вибрано %n файли&apos;, &apos;Вибрано %n файлів&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n файл(ів) буде пропущено (не MIB)</numerusform>
            <numerusform>[&apos;Буде пропущено %n файл (не MIB)&apos;, &apos;Буде пропущено %n файли (не MIB)&apos;, &apos;Буде пропущено %n файлів (не MIB)&apos;]</numerusform>
            <numerusform>[&apos;Буде пропущено %n файл (не MIB)&apos;, &apos;Буде пропущено %n файли (не MIB)&apos;, &apos;Буде пропущено %n файлів (не MIB)&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n модул(ів) буде імпортовано</numerusform>
            <numerusform>[&apos;%n модуль для імпорту&apos;, &apos;%n модулі для імпорту&apos;, &apos;%n модулів для імпорту&apos;]</numerusform>
            <numerusform>[&apos;%n модуль для імпорту&apos;, &apos;%n модулі для імпорту&apos;, &apos;%n модулів для імпорту&apos;]</numerusform>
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
        <translation>%1 уже існує у вашій колекції MIB.

Замінити його?</translation>
    </message>
    <message>
        <source>Import MIB</source>
        <translation>Імпорт MIB</translation>
    </message>
    <message>
        <source>kept the copy already in the collection (%1)</source>
        <translation>залишено наявну копію в колекції (%1)</translation>
    </message>
    <message>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — не вдалося скопіювати до %2</translation>
    </message>
    <message>
        <source>failed — cannot copy to %1</source>
        <translation>помилка — не вдалося скопіювати до %1</translation>
    </message>
    <message>
        <source>imported as %1</source>
        <translation>імпортовано як %1</translation>
    </message>
    <message>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 файл(ів) прочитано, %2 модул(ів) імпортовано, %3 з помилками, %4 перекрито</translation>
    </message>
    <message>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 файл(ів))</translation>
    </message>
    <message>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Перекрито копією, що стоїть раніше в шляху пошуку MIB:</translation>
    </message>
    <message>
        <source>Import MIB — Result</source>
        <translation>Імпорт MIB — результат</translation>
    </message>
    <message>
        <source>Missing Imports</source>
        <translation>Відсутні імпорти</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Копіювати</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Закрити</translation>
    </message>
    <message>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Ці модулі імпортуються, але відсутні в бібліотеці MIB:</translation>
    </message>
    <message>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Модуль, який імпортує відсутній модуль, не можна скомпілювати. Знайдіть файл постачальника, що визначає його, або проігноруйте це й завантажте модуль пізніше.</translation>
    </message>
    <message>
        <source>Locate…</source>
        <translation>Знайти…</translation>
    </message>
    <message>
        <source>Ignore</source>
        <translation>Ігнорувати</translation>
    </message>
    <message>
        <source>Locate Missing MIB Modules</source>
        <translation>Знайти відсутні модулі MIB</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <source>Filter by module, file or path…</source>
        <translation>Фільтр за модулем, файлом або шляхом…</translation>
    </message>
    <message>
        <source>Loaded only</source>
        <translation>Лише завантажені</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Стан</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Мова</translation>
    </message>
    <message>
        <source>Revision</source>
        <translation>Редакція</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Import…</source>
        <translation>Імпорт…</translation>
    </message>
    <message>
        <source>Add MIB files to the library</source>
        <translation>Додати файли MIB до бібліотеки</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Завантажити</translation>
    </message>
    <message>
        <source>Compile the module and load it again at every start</source>
        <translation>Компілювати модуль і завантажувати його повторно під час кожного запуску</translation>
    </message>
    <message>
        <source>Unload</source>
        <translation>Вивантажити</translation>
    </message>
    <message>
        <source>Remove the module from the loaded set</source>
        <translation>Вилучити модуль із набору завантажених</translation>
    </message>
    <message>
        <source>Edit</source>
        <translation>Редагувати</translation>
    </message>
    <message>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Відкрити файл модуля в редакторі MIB</translation>
    </message>
    <message>
        <source>Reveal</source>
        <translation>Показати</translation>
    </message>
    <message>
        <source>Show the file in the system file manager</source>
        <translation>Показати файл у системному файловому менеджері</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <source>Move the file to the trash and unload the module</source>
        <translation>Перемістити файл у кошик і вивантажити модуль</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <source>Shadowed</source>
        <translation>Перекритий</translation>
    </message>
    <message>
        <source>Not loaded</source>
        <translation>Не завантажено</translation>
    </message>
    <message>
        <source>Loaded</source>
        <translation>Завантажено</translation>
    </message>
    <message>
        <source>Loaded (dependency)</source>
        <translation>Завантажено (залежність)</translation>
    </message>
    <message>
        <source>Pending</source>
        <translation>Очікує</translation>
    </message>
    <message>
        <source>Not a MIB</source>
        <translation>Не є MIB</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Доступний</translation>
    </message>
    <message>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Не використовується: модуль уже визначено у %1, який розташований раніше в шляху пошуку MIB.</translation>
    </message>
    <message>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>Проіндексовано модулів: %1, завантажено: %2, з помилками: %3</translation>
    </message>
    <message>
        <source> · %1 shadowed</source>
        <translation> · перекрито: %1</translation>
    </message>
    <message>
        <source> · %1 MIB paths</source>
        <translation> · шляхів MIB: %1</translation>
    </message>
    <message>
        <source> · collection: %1</source>
        <translation> · колекція: %1</translation>
    </message>
    <message>
        <source>MIB collection: %1</source>
        <translation>Колекція MIB: %1</translation>
    </message>
    <message>
        <source>%1 MIB search paths:</source>
        <translation>Шляхів пошуку MIB: %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Мова:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Остання редакція:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Розмір:&lt;/b&gt; %1 байт</translation>
    </message>
    <message>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Перекрито модулем:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(не використовується)&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Помилка:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Не завантажено:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Відсутні імпорти: %1. Модуль не скомпілюється, доки їх немає в бібліотеці; додайте їх через «Імпорт».</translation>
    </message>
    <message>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Завантажте модуль, щоб прочитати його DESCRIPTION.</translation>
    </message>
    <message>
        <source>Edit MIB</source>
        <translation>Редагувати MIB</translation>
    </message>
    <message>
        <source>The file does not exist any more:
%1</source>
        <translation>Файл більше не існує:
%1</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>Уже завантажено %n модуль(ів) під час кожного запуску.</numerusform>
            <numerusform>[&apos;%n модуль уже завантажується під час кожного запуску.&apos;, &apos;%n модулі уже завантажуються під час кожного запуску.&apos;, &apos;%n модулів уже завантажуються під час кожного запуску.&apos;]</numerusform>
            <numerusform>[&apos;%n модуль уже завантажено під час кожного запуску.&apos;, &apos;%n модулі уже завантажено під час кожного запуску.&apos;, &apos;%n модулів уже завантажено під час кожного запуску.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 (required by %2)</source>
        <translation>%1 (потрібний для %2)</translation>
    </message>
    <message>
        <source>Unload MIB</source>
        <translation>Вивантажити MIB</translation>
    </message>
    <message>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Спочатку вивантажте модулі, які його імпортують.</translation>
    </message>
    <message>
        <source>Delete MIB</source>
        <translation>Видалити MIB</translation>
    </message>
    <message>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Цих модулів немає у вашій колекції MIB, тому їхні файли залишаються без змін:

%1

Використайте «Вивантажити», щоб припинити компіляцію модуля, або імпортуйте копію -- файл у вашій колекції перекриває вбудований із тією самою назвою модуля.</translation>
    </message>
    <message numerus="yes">
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Перемістити %n файл(ів) модулів у кошик?</numerusform>
            <numerusform>[&apos;Перемістити %n файл модуля до кошика?&apos;, &apos;Перемістити %n файли модулів до кошика?&apos;, &apos;Перемістити %n файлів модулів до кошика?&apos;]</numerusform>
            <numerusform>[&apos;Перемістити %n файл модуля до кошика?&apos;, &apos;Перемістити %n файли модулів до кошика?&apos;, &apos;Перемістити %n файлів модулів до кошика?&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Ці модулі імпортують те, що ви видаляєте:
%1</translation>
    </message>
    <message>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Ці файли не вдалося перемістити в кошик:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <source>line %1: %2</source>
        <translation>рядок %1: %2</translation>
    </message>
    <message>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ПОМИЛКА(%1) під час завантаження %2: %3</translation>
    </message>
    <message numerus="yes">
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Повторна спроба для %n модуль(ів) перед рештою: компілятор читає їх лише на чистому дереві.</numerusform>
            <numerusform>[&apos;Повторна спроба для %n модуля перед рештою: компілятор читає їх лише на свіжому дереві.&apos;, &apos;Повторна спроба для %n модулів перед рештою: компілятор читає їх лише на свіжому дереві.&apos;, &apos;Повторна спроба для %n модулів перед рештою: компілятор читає їх лише на свіжому дереві.&apos;]</numerusform>
            <numerusform>[&apos;Повторюємо %n модуль перед рештою: компілятор читає їх лише в новому дереві.&apos;, &apos;Повторюємо %n модулі перед рештою: компілятор читає їх лише в новому дереві.&apos;, &apos;Повторюємо %n модулів перед рештою: компілятор читає їх лише в новому дереві.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Жоден файл у шляхах пошуку MIB не оголошує %1.</translation>
    </message>
    <message>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Компілятор MIB прочитав %1, але не створив для нього модуля. Ця MIB може потребувати іншої версії net-snmp.</translation>
    </message>
    <message>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 більше не існує на диску. Видаліть модуль або імпортуйте файл знову.</translation>
    </message>
    <message>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Помилка: не вдалося завантажити `%1`: %2</translation>
    </message>
    <message>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Невідомий OID %1
Спробувати завантажити модуль MIB %2, у якому визначено цей OID?</translation>
    </message>
    <message>
        <source>SnmpB automatic MIB loading</source>
        <translation>Автоматичне завантаження MIB у SnmpB</translation>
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
        <translation>&lt;b&gt;Значення:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>MIB Operation</source>
        <translation>Операція MIB</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Спочатку виберіть об&apos;єкт у дереві MIB або рядок результату</translation>
    </message>
    <message>
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 не вписується в підідентифікатор OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Діапазон:&lt;/b&gt; </translation>
    </message>
    <message>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;УВАГА: об&apos;єкт недоступний для запису!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: відкрити файл MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не вдалося відкрити файл %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <source>Walk</source>
        <translation>Обхід</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Отримати</translation>
    </message>
    <message>
        <source>Prompt for Instance…</source>
        <translation>Запитати екземпляр…</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Встановити…</translation>
    </message>
    <message>
        <source>Multiple Varbinds…</source>
        <translation>Кількість змінних прив&apos;язок (varbind)…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Додати до спостережень</translation>
    </message>
    <message>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Закріпити екземпляр цього об&apos;єкта в списку спостережень (скаляр читається одним GET)</translation>
    </message>
    <message>
        <source>Edit MIB File</source>
        <translation>Редагувати файл MIB</translation>
    </message>
    <message>
        <source>Reveal MIB File</source>
        <translation>Показати файл MIB</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Вибрати екземпляр</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Отримати наступний</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Зупинити</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Табличний вигляд</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Операції</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Дерево перегляду перебудовано за %1 мс (%2 модулів скомпільовано за %3 мс).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Адреса агента порожня. Введіть IP-адресу (наприклад, 192.0.2.10) або DNS-ім&apos;я (наприклад, switch-01.example.net).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>&quot;%1&quot; є коректним DNS-ім&apos;ям, але цей комп&apos;ютер не може його розв&apos;язати. Перевірте написання або введіть числову адресу (наприклад, 192.0.2.10).</translation>
    </message>
    <message>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Адреса агента містить пробіл. IP-адреса або DNS-ім&apos;я не можуть містити пробілів.</translation>
    </message>
    <message>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>Адреса агента містить &quot;/&quot;. Порт має окреме поле; приберіть &quot;/&quot; і число після нього.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>&quot;%1&quot; не є коректною IPv4-адресою: кожна з чотирьох частин має бути числом від 0 до 255.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>&quot;%1&quot; не є ні IP-адресою, ні DNS-ім&apos;ям. DNS-ім&apos;я складається з літер, цифр, дефісів і підкреслень, розділених крапками (наприклад, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <source>Copy OID</source>
        <translation>Копіювати OID</translation>
    </message>
    <message>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Копіювати числовий ідентифікатор об&apos;єкта до буфера обміну</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Скопійовано</translation>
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
        <translation>Також визначено в</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Базовий тип</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Одиниці</translation>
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
        <translation>Індекси</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Значення</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Опис</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Посилання</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree.</source>
        <translation>Виберіть об&apos;єкт у дереві MIB.</translation>
    </message>
    <message>
        <source>(unnamed node)</source>
        <translation>(безіменний вузол)</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Походить із пункта INDEX рядка, до якого належить цей стовпець.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — виберіть вузол дерева або рядок результату чи введіть OID</translation>
    </message>
    <message>
        <source>OID to operate on</source>
        <translation>OID для операції</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Отримати</translation>
    </message>
    <message>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Виконати GET для екземпляра в полі OID (Enter)</translation>
    </message>
    <message>
        <source>Next</source>
        <translation>Далі</translation>
    </message>
    <message>
        <source>GETNEXT the OID in the field</source>
        <translation>Виконати GETNEXT для OID у полі</translation>
    </message>
    <message>
        <source>Bulk</source>
        <translation>Масовий</translation>
    </message>
    <message>
        <source>GETBULK the OID in the field</source>
        <translation>Виконати GETBULK для OID у полі</translation>
    </message>
    <message>
        <source>Walk</source>
        <translation>Обхід</translation>
    </message>
    <message>
        <source>Walk every instance at or below the OID</source>
        <translation>Обійти всі екземпляри на вказаному OID і нижче</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Встановити…</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Відкрити редактор значень із підтримкою типів і надіслати SET</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Таблиця</translation>
    </message>
    <message>
        <source>Show the MIB table that owns this OID</source>
        <translation>Показати таблицю MIB, якій належить цей OID</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Зупинити</translation>
    </message>
    <message>
        <source>Stop the running walk (Esc)</source>
        <translation>Зупинити поточний обхід (Esc)</translation>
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
        <translation>&amp;Нове…</translation>
    </message>
    <message>
        <source>Create a new poll</source>
        <translation>Створити нове опитування</translation>
    </message>
    <message>
        <source>&amp;Edit…</source>
        <translation>&amp;Редагувати…</translation>
    </message>
    <message>
        <source>Edit the selected poll</source>
        <translation>Редагувати вибране опитування</translation>
    </message>
    <message>
        <source>&amp;Start</source>
        <translation>&amp;Запустити</translation>
    </message>
    <message>
        <source>Run or pause the selected poll</source>
        <translation>Запустити або призупинити вибране опитування</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Вилучити</translation>
    </message>
    <message>
        <source>Delete the selected poll (Delete)</source>
        <translation>Видалити вибране опитування (Delete)</translation>
    </message>
    <message>
        <source>&amp;Export…</source>
        <translation>&amp;Експорт…</translation>
    </message>
    <message>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Записати вибірки вибраного опитування у файл CSV</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>Interval</source>
        <translation>Інтервал</translation>
    </message>
    <message>
        <source>Series</source>
        <translation>Серії</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Опитування</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Поточне</translation>
    </message>
    <message>
        <source>Min</source>
        <translation>Мін.</translation>
    </message>
    <message>
        <source>Average</source>
        <translation>Середнє</translation>
    </message>
    <message>
        <source>Max</source>
        <translation>Макс.</translation>
    </message>
    <message>
        <source>Poll statistics</source>
        <translation>Статистика опитування</translation>
    </message>
    <message>
        <source>No polls defined. Create one with New.</source>
        <translation>Опитувань не визначено. Створіть нове командою «Нове».</translation>
    </message>
    <message>
        <source>%1 polls restored from the previous session.</source>
        <translation>З попереднього сеансу відновлено опитувань: %1.</translation>
    </message>
    <message>
        <source>Sto&amp;p</source>
        <translation>&amp;Зупинити</translation>
    </message>
    <message>
        <source>running</source>
        <translation>виконується</translation>
    </message>
    <message>
        <source>stopped</source>
        <translation>зупинено</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Профілю агента ще немає. Створіть його в розділі «Інструменти → Профілі агентів», потім створіть опитування.</translation>
    </message>
    <message>
        <source>Created poll %1 with %2 series.</source>
        <translation>Створено опитування %1 (серій: %2).</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Опитування не вибрано. Виберіть опитування, потім відредагуйте його.</translation>
    </message>
    <message>
        <source>Saved poll %1.</source>
        <translation>Опитування %1 збережено.</translation>
    </message>
    <message>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Опитування %1 виконується; графік заповнюється кожні %2 с.</translation>
    </message>
    <message>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Опитування %1 зупинено. Його вибірки зберігаються до закриття програми.</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Опитування не вибрано. Виберіть опитування, потім вилучіть його.</translation>
    </message>
    <message>
        <source>Removed poll %1.</source>
        <translation>Видалено опитування %1.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готовий. Перевірте повідомлення про запуск на вкладці «Журнал».</translation>
    </message>
    <message>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Агент повернув значення, яке не є числом (%1). На графіках можна відображати лише лічильники, датчики, цілі числа та тактові таймери.</translation>
    </message>
    <message>
        <source>Total (all series)</source>
        <translation>Усього (усі серії)</translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Time (UTC)</source>
        <translation>Час (UTC)</translation>
    </message>
    <message>
        <source>Poll</source>
        <translation>Опитування</translation>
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
        <translation>Значення</translation>
    </message>
    <message>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>Для %1 ще немає вибірок. Запустіть опитування та виконайте експорт після його завершення.</translation>
    </message>
    <message>
        <source>Export poll samples</source>
        <translation>Експорт вибірок опитування</translation>
    </message>
    <message>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Файли CSV (*.csv);;Усі файли (*)</translation>
    </message>
    <message>
        <source>Could not open %1: %2</source>
        <translation>Не вдалося відкрити %1: %2</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не вдалося записати у %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 samples to %2.</source>
        <translation>Експортовано %1 вибірок у %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <source>Preferences</source>
        <translation>Налаштування</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості транспорту&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Увімкнути Internet Protocol v4 (IPv4)</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Увімкнути Internet Protocol v6 (IPv6)</translation>
    </message>
    <message>
        <source>Automatic MIB loading on walk</source>
        <translation>Автоматичне завантаження MIB під час walk</translation>
    </message>
    <message>
        <source>Enable</source>
        <translation>Увімкнути</translation>
    </message>
    <message>
        <source>Enable and prompt for loading</source>
        <translation>Увімкнути й запитувати перед завантаженням</translation>
    </message>
    <message>
        <source>Disable</source>
        <translation>Вимкнути</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості дерева MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Reset to defaults</source>
        <translation>Скинути до типових</translation>
    </message>
    <message>
        <source>MIB Module Search Paths</source>
        <translation>Шляхи пошуку модулів MIB</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості модулів&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <source>Add</source>
        <translation>Додати</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості трапів&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Trap listening ports</source>
        <translation>Порти прослуховування трапів</translation>
    </message>
    <message>
        <source>IPv4 port number</source>
        <translation>Номер порту IPv4</translation>
    </message>
    <message>
        <source>IPv6 port number</source>
        <translation>Номер порту IPv6</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Відображення</translation>
    </message>
    <message>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Показувати ім&apos;я хоста агента (розв&apos;язання DNS)</translation>
    </message>
    <message>
        <source>Always expand trap content bindings</source>
        <translation>Завжди розгортати прив&apos;язки вмісту трапа</translation>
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
        <translation>Модулі</translation>
    </message>
    <message>
        <source>Traps</source>
        <translation>Пастки</translation>
    </message>
    <message>
        <source>Restart needed</source>
        <translation>Потрібен перезапуск</translation>
    </message>
    <message>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Протокол транспорту SnmpB змінено.
Перезапустіть SnmpB, щоб зміни набули чинності.</translation>
    </message>
    <message>
        <source>MIB Paths</source>
        <translation>Шляхи MIB</translation>
    </message>
    <message>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Ці каталоги MIB не є повними шляхами:

%1

Скористайтеся кнопкою «Додати», щоб вибрати каталог, або введіть повний шлях (наприклад, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <source>Add MIB Directory</source>
        <translation>Додати каталог MIB</translation>
    </message>
    <message>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Принаймні один каталог MIB має залишатися в шляху пошуку. Видалення не вдалося.</translation>
    </message>
    <message>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Ваша колекція MIB. Сюди надходять імпортовані файли та файли, збережені в редакторі; вона завжди стоїть першою.</translation>
    </message>
    <message>
        <source>SnmpB warning</source>
        <translation>Попередження SnmpB</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Помилка SnmpB</translation>
    </message>
    <message>
        <source>Must enable at least one transport protocol.</source>
        <translation>Потрібно ввімкнути принаймні один протокол транспорту.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Браузер SNMP MIB, редактор і приймач пасток</translation>
    </message>
    <message>
        <source>MIB module file to open in the editor</source>
        <translation>Файл модуля MIB для відкриття в редакторі</translation>
    </message>
    <message>
        <source>cannot read file: %1</source>
        <translation>не вдалося прочитати файл: %1</translation>
    </message>
    <message>
        <source>not a MIB: file is too short</source>
        <translation>не MIB: файл надто короткий</translation>
    </message>
    <message>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>не MIB: відсутнє &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>Відсутнє &quot;%1 DEFINITIONS ::= BEGIN&quot;: це не модуль MIB.</translation>
    </message>
    <message>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>Модуль не завершено: у кінці файлу відсутнє &quot;END&quot;.</translation>
    </message>
    <message>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Рядок у лапках не закрито. Усе після нього розбирається як текст.</translation>
    </message>
    <message>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Немає пари для &quot;}&quot;: тут не відкрито жодної фігурної дужки.</translation>
    </message>
    <message>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Немає пари для &quot;)&quot;: тут не відкрито жодної круглої дужки.</translation>
    </message>
    <message>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Ця &quot;{&quot; не закривається. Зазвичай причина — відсутнє призначення OID або зайва фігурна дужка в DESCRIPTION.</translation>
    </message>
    <message>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Ця &quot;(&quot; не закривається.</translation>
    </message>
    <message>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>У розділі IMPORTS немає завершальної &quot;;&quot;.</translation>
    </message>
    <message>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Імпорт із &quot;%1&quot;, якого немає в бібліотеці MIB. Імпортуйте його, інакше модуль не скомпілюється.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; уже визначено в рядку %2.</translation>
    </message>
    <message>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>За домовленістю назви об’єктів починаються з малої літери.</translation>
    </message>
    <message>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Кількість оголошень MODULE-IDENTITY у цьому файлі: %1; модуль повинен мати рівно одне.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; не визначено в цьому модулі й не імпортовано. Додайте його до розділу IMPORTS, інакше OID не вдасться розв’язати.</translation>
    </message>
    <message>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Цей OID ({%1 %2}) уже призначено в рядку %3.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має розділу SYNTAX.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має розділу STATUS.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має розділу доступу (MAX-ACCESS у SMIv2, ACCESS у SMIv1).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; не є значенням доступу. Використовуйте одне з: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; не є значенням STATUS. Використовуйте current, deprecated або obsolete.</translation>
    </message>
    <message>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Зайва кома перед &quot;}&quot;.</translation>
    </message>
    <message>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Текст після &quot;END&quot;. Усе тут ігнорується компілятором.</translation>
    </message>
    <message>
        <source>the port is already in use by another process</source>
        <translation>порт уже використовується іншим процесом</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have</source>
        <translation>порту потрібен привілей, якого цей користувач не має</translation>
    </message>
    <message>
        <source>the address is not an address of this host</source>
        <translation>адреса не є адресою цього хоста</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>порту потрібен привілей, якого цей користувач не має (порти з номерами нижче 1024)</translation>
    </message>
    <message>
        <source>socket error %1</source>
        <translation>помилка сокета %1</translation>
    </message>
    <message>
        <source>Bookmark This OID</source>
        <translation>Додати цей OID до закладок</translation>
    </message>
    <message>
        <source>Bookmark name</source>
        <translation>Назва закладки</translation>
    </message>
    <message>
        <source>Object identifier</source>
        <translation>Ідентифікатор об&apos;єкта</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <source>Bookmark</source>
        <translation>Закладка</translation>
    </message>
    <message>
        <source>&amp;Name</source>
        <translation>&amp;Назва</translation>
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
        <translation>Керування закладками</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Назва</translation>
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
        <translation>&amp;Відновити</translation>
    </message>
    <message>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Виберіть агента й об&apos;єкт цієї закладки в головному вікні</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Видалити</translation>
    </message>
    <message>
        <source>Remove the selected bookmark from the list</source>
        <translation>Видалити вибрану закладку зі списку</translation>
    </message>
    <message>
        <source>No bookmarks yet</source>
        <translation>Закладок ще немає</translation>
    </message>
    <message>
        <source>%1 — agent %2</source>
        <translation>%1 — агент %2</translation>
    </message>
    <message>
        <source>current</source>
        <translation>поточний</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Поле OID порожнє. Виберіть об&apos;єкт у дереві MIB або рядок результату, або введіть OID, а потім знову додайте його до закладок.</translation>
    </message>
    <message>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID порожній. Виберіть об&apos;єкт або введіть OID, а потім знову додайте його до закладок.</translation>
    </message>
    <message>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 уже додано до закладок як &quot;%2&quot; для цього агента. Видаліть ту закладку або виберіть іншого агента.</translation>
    </message>
    <message>
        <source>Edit Poll</source>
        <translation>Редагувати опитування</translation>
    </message>
    <message>
        <source>Create Poll</source>
        <translation>Створити опитування</translation>
    </message>
    <message>
        <source>Poll name</source>
        <translation>Назва опитування</translation>
    </message>
    <message>
        <source>Poll interval in seconds</source>
        <translation>Інтервал опитування в секундах</translation>
    </message>
    <message>
        <source>Agents to poll</source>
        <translation>Агенти для опитування</translation>
    </message>
    <message>
        <source>Variables to poll</source>
        <translation>Змінні для опитування</translation>
    </message>
    <message>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <source>Object identifier to add</source>
        <translation>Ідентифікатор об&apos;єкта для додавання</translation>
    </message>
    <message>
        <source>&amp;Add</source>
        <translation>&amp;Додати</translation>
    </message>
    <message>
        <source>Add &amp;Current</source>
        <translation>Додати &amp;поточний</translation>
    </message>
    <message>
        <source>Add the OID the address bar currently shows</source>
        <translation>Додати OID, який зараз показує адресний рядок</translation>
    </message>
    <message>
        <source>Start immediately</source>
        <translation>Почати негайно</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Зберегти</translation>
    </message>
    <message>
        <source>Inter&amp;val</source>
        <translation>Інтер&amp;вал</translation>
    </message>
    <message>
        <source>&amp;Agents</source>
        <translation>&amp;Агенти</translation>
    </message>
    <message>
        <source>&amp;Variables</source>
        <translation>&amp;Змінні</translation>
    </message>
    <message>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Поле OID порожнє. Спочатку введіть OID або виберіть об&apos;єкт у дереві MIB.</translation>
    </message>
    <message>
        <source>%1 is already in the variable list.</source>
        <translation>%1 уже є у списку змінних.</translation>
    </message>
    <message>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Назва опитування порожня. Дайте опитуванню назву, яка описує, за чим воно стежить.</translation>
    </message>
    <message>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Опитування з назвою &quot;%1&quot; уже існує. Виберіть іншу назву.</translation>
    </message>
    <message>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Інтервал має бути від 1 до 3600 секунд.</translation>
    </message>
    <message>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>Опитування не має агента. Додайте до опитування хоча б один профіль агента.</translation>
    </message>
    <message>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>Опитування не має змінної. Додайте до опитування хоча б один OID.</translation>
    </message>
    <message>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 на %2 зустрічається двічі у списку змінних. Видаліть дублікат.</translation>
    </message>
    <message>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Тут немає доступного сховища облікових даних операційної системи, тому %1 зберігаються на диску у вигляді простого тексту, який може прочитати лише ваш обліковий запис. На комп&apos;ютері з keyring або keychain вони зберігаються зашифрованими.</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1</source>
        <translation>Не вдалося створити сеанс IPv4.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Не вдалося створити сеанси IPv4 та IPv6.
%1
Переривання.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1</source>
        <translation>Не вдалося створити сеанс IPv6.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Не вдалося створити сеанс IPv4.
%1
Переривання.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Не вдалося створити сеанс IPv6.
%1
Переривання.</translation>
    </message>
    <message>
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Не ввімкнено жодного транспортного протоколу. Переривання.</translation>
    </message>
    <message>
        <source>The agent rejected the request</source>
        <translation>Агент відхилив запит</translation>
    </message>
    <message>
        <source>The agent rejected the request: %1</source>
        <translation>Агент відхилив запит: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <source>Copy OID</source>
        <translation>Копіювати OID</translation>
    </message>
    <message>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Копіювати числовий OID екземпляра до буфера обміну</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Скопійовано</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Екземпляр</translation>
    </message>
    <message>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <source>Also defined by</source>
        <translation>Також визначено в</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Базовий тип</translation>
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
        <translation>Індекси</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Одиниці</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Значення</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Посилання</translation>
    </message>
    <message>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Цей OID не визначено жодним завантаженим модулем MIB. Завантажте модуль, який його оголошує, щоб переглянути його синтаксис, доступ і опис.</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
    <message>
        <source>Show hex</source>
        <translation>Показати hex</translation>
    </message>
    <message>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Показати надіслані агентом байти як шістнадцятковий дамп замість відображеного тексту</translation>
    </message>
    <message>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Значення, яке повернув цей агент, у формі, визначеній його синтаксисом.</translation>
    </message>
    <message>
        <source>Wire type</source>
        <translation>Тип у форматі передачі</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Опис</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;GET</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>GET &amp;наступний</translation>
    </message>
    <message>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Обхід піддерева</translation>
    </message>
    <message>
        <source>&amp;Table View</source>
        <translation>&amp;Перегляд таблиці</translation>
    </message>
    <message>
        <source>S&amp;et…</source>
        <translation>S&amp;ET…</translation>
    </message>
    <message>
        <source>Read this exact instance again (GET)</source>
        <translation>Прочитати цей самий екземпляр ще раз (GET)</translation>
    </message>
    <message>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Прочитати наступний екземпляр у дереві (GETNEXT)</translation>
    </message>
    <message>
        <source>Walk every instance at or below this object</source>
        <translation>Обійти всі екземпляри на цьому об’єкті або під ним</translation>
    </message>
    <message>
        <source>Open the MIB table this object belongs to</source>
        <translation>Відкрити MIB-таблицю, до якої належить цей об’єкт</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Відкрити редактор значень з урахуванням типу й надіслати SET</translation>
    </message>
    <message>
        <source>Copy &amp;Value</source>
        <translation>Копіювати &amp;значення</translation>
    </message>
    <message>
        <source>Copy &amp;Row</source>
        <translation>Копіювати &amp;рядок</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <source>(no MIB name)</source>
        <translation>(немає назви MIB)</translation>
    </message>
    <message>
        <source>Unresolved object</source>
        <translation>Нерозв’язаний об’єкт</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Походить із конструкції INDEX рядка, до якого належить цей стовпець.</translation>
    </message>
    <message>
        <source>%1 byte(s)</source>
        <translation>%1 байт(ів)</translation>
    </message>
    <message>
        <source>%1 character(s)</source>
        <translation>%1 символ(ів)</translation>
    </message>
    <message>
        <source>This object is not part of a MIB table</source>
        <translation>Цей об’єкт не є частиною MIB-таблиці</translation>
    </message>
    <message>
        <source>Open the table this object belongs to</source>
        <translation>Відкрити таблицю, до якої належить цей об’єкт</translation>
    </message>
    <message>
        <source>%1 — Variable Binding</source>
        <translation>%1 — прив’язування змінної</translation>
    </message>
    <message>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>Вибрано %1 байт з 0x%2</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <source>raw: </source>
        <translation>сирі дані: </translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Об’єкт</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Стан</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значення</translation>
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
        <translation>Екземпляр індексу %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <source>Filter results by OID, name or value</source>
        <translation>Фільтрувати результати за OID, назвою або значенням</translation>
    </message>
    <message>
        <source>Filter results</source>
        <translation>Фільтрувати результати</translation>
    </message>
    <message>
        <source>Hide errors</source>
        <translation>Приховати помилки</translation>
    </message>
    <message>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Приховати рядки, стан яких повідомляє про виняток (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Копіювати</translation>
    </message>
    <message>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Копіювати вибрані рядки як текст, розділений табуляцією (Ctrl+C)</translation>
    </message>
    <message>
        <source>Copy all</source>
        <translation>Копіювати все</translation>
    </message>
    <message>
        <source>Copy every visible row, with a header line</source>
        <translation>Копіювати всі доступні для перегляду рядки з рядком заголовка</translation>
    </message>
    <message>
        <source>Export CSV</source>
        <translation>Експорт до CSV</translation>
    </message>
    <message>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Записати видимі рядки у файл CSV (RFC 4180)</translation>
    </message>
    <message>
        <source>Query results</source>
        <translation>Результати запиту</translation>
    </message>
    <message>
        <source>Table view result</source>
        <translation>Результат табличного вигляду</translation>
    </message>
    <message>
        <source>No query has been run yet</source>
        <translation>Запит ще не виконувався</translation>
    </message>
    <message>
        <source>%1 of %2 rows</source>
        <translation>%1 з %2 рядків</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Експорт результатів запиту</translation>
    </message>
    <message>
        <source>CSV files (*.csv)</source>
        <translation>Файли CSV (*.csv)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Не вдалося записати %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 rows to %2</source>
        <translation>Експортовано %1 рядків у %2</translation>
    </message>
    <message>
        <source>Show Details…</source>
        <translation>Показати подробиці…</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Отримати</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Отримати наступний</translation>
    </message>
    <message>
        <source>Walk Subtree</source>
        <translation>Обійти піддерево</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Табличний вигляд</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Встановити…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Додати до спостережень</translation>
    </message>
    <message>
        <source>Copy Cell</source>
        <translation>Копіювати клітинку</translation>
    </message>
    <message>
        <source>Copy Row</source>
        <translation>Копіювати рядок</translation>
    </message>
    <message>
        <source>Copy All Rows</source>
        <translation>Копіювати всі рядки</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <source>Replace Text</source>
        <translation>Замінити текст</translation>
    </message>
    <message>
        <source>R&amp;eplace:</source>
        <translation>&amp;Замінити:</translation>
    </message>
    <message>
        <source>&amp;Find:</source>
        <translation>&amp;Знайти:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>&amp;Лише цілі слова</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>Враховувати &amp;регістр</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Шукати &amp;назад</translation>
    </message>
    <message>
        <source>&amp;Replace</source>
        <translation>&amp;Замінити</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Знайти &amp;далі</translation>
    </message>
    <message>
        <source>Replace &amp;All</source>
        <translation>Замінити &amp;все</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 поза діапазоном, дозволеним цим типом (%2). Введіть значення між ними або іменоване значення.%3</translation>
    </message>
    <message>
        <source> The type is %1.</source>
        <translation> Тип — %1.</translation>
    </message>
    <message>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 довше, ніж може вмістити TimeTicks. Лічильник зберігає соті частки секунди, від 0 до 4294967295 -- приблизно 497 днів -- тому довшу тривалість установити неможливо.</translation>
    </message>
    <message>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Hex-значення має містити парну кількість цифр після 0x, наприклад 0x00a1ff. Звичайний текст також приймається та надсилається як його байти UTF-8.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 не є іменованим значенням цього типу. Іменовані значення: %2.</translation>
    </message>
    <message>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 і %2 позначають різні значення. Введіть лише мітку, лише число або виправте число в дужках.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 не є іменованим значенням цього типу. Іменовані значення: %2. Також приймається звичайне число.</translation>
    </message>
    <message>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 не є невід’ємним числом. Лічильники рахують угору: введіть значення від 0 до 4294967295.</translation>
    </message>
    <message>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 не є цілим числом. Введіть число або іменоване значення у формі &quot;мітка (число)&quot;.</translation>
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
        <translation>%1 не є значенням 64-бітного лічильника. Введіть число від 0 до 18446744073709551615.</translation>
    </message>
    <message>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 не є тривалістю. Введіть значення у формі, яку показує ця програма (наприклад, &quot;14d 06:56:07.89&quot; або &quot;7.89&quot;), або кількість сотих часток секунди.</translation>
    </message>
    <message>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 занадто велике. Ця форма приймає номери бітів до 1023, а MIB не називає біти далі кількох десятків; довше значення вводиться у шістнадцятковому вигляді (наприклад, 0x00a1ff).</translation>
    </message>
    <message>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 не є назвою біта цього типу. Названі біти: %2. Також приймаються номери бітів та шістнадцяткові значення з префіксом 0x.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER. Введіть його в точковій цифровій формі (наприклад, 1.3.6.1.2.1.1.5.0); необроблений стовпець рядка результату має саме таку форму.</translation>
    </message>
    <message>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 не має чотирьох байтів. IPv4-адреса — це чотири байти: введіть її в точковій формі (192.0.2.10) або вкажіть рівно чотири шістнадцяткові байти (0x0a171713).</translation>
    </message>
    <message>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 не є IPv4-адресою. Введіть її в точковій формі (наприклад, 192.0.2.10).</translation>
    </message>
    <message>
        <source>This syntax cannot be set.</source>
        <translation>Цей синтаксис не можна задати.</translation>
    </message>
    <message>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID порожній. Введіть його в точковій цифровій формі (наприклад, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER. Введіть його в точковій цифровій формі (наприклад, 1.3.6.1.2.1.1.5.0), не більше ніж зі 128 дугами.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: дуга %2 не є числом. Введіть його в точковій цифровій формі (наприклад, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: дуга %2 не вкладається в беззнаковий субідентифікатор.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: під %2 друга дуга не перевищує 39 (RFC 2578, розділ 3.5).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: перша дуга не перевищує 2 (RFC 2578, розділ 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <source>Unable to drop root privileges: %1</source>
        <translation>Не вдалося скинути привілеї root: %1</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Початкове завантаження MIB завершилося за %1 мс. Вкладка «Журнал» показує, на що кожне завантаження витрачало час (компіляція чи побудова дерева).</translation>
    </message>
    <message>
        <source>MIB Explorer</source>
        <translation>Провідник MIB</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Результати запитів</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Відстеження</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Опитування</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Приймач пасток</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <source>Discovery</source>
        <translation>Виявлення</translation>
    </message>
    <message>
        <source>MIB Library</source>
        <translation>Бібліотека MIB</translation>
    </message>
    <message>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Не вдалося зберегти налаштування: %1 недоступний для запису.

Профілі, шляхи MIB і розташування вікон буде втрачено після завершення SnmpB. Виправте дозволи цього каталогу або вкажіть для XDG_CONFIG_HOME каталог, який вам належить.</translation>
    </message>
    <message>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Агент закладки &quot;%1&quot; більше не існує; поточний вибраний агент продовжує використовуватися. Додайте профіль повторно або відредагуйте закладку.</translation>
    </message>
    <message>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>OID %1 із закладки не вказує на об&apos;єкт у завантажених модулях MIB. Завантажте його модуль або перевірте закладку.</translation>
    </message>
    <message>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Переглядач MIB, редактор MIB і приймач пасток для SNMP.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторські права&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (оригінальний автор)&lt;br&gt;Домашня сторінка проєкту: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Оригінальний проєкт: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реалізовані стандарти&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфіденційність USM — AES, RFC 3826&lt;br&gt;Автентифікація USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — це модель контролю доступу на боці агента, і її не реалізує програма керування.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Використано&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — компілятор MIB&lt;br&gt;Qt %6 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Ліцензія&lt;/b&gt;&lt;br&gt;Ця програма є вільним програмним забезпеченням: ви можете розповсюджувати її та/або змінювати її на умовах GNU General Public License, опублікованої Free Software Foundation, версії 2 Ліцензії або (на ваш вибір) будь-якої пізнішої версії.&lt;br&gt;Ця програма розповсюджується в надії, що вона буде корисною, але БЕЗ БУДЬ-ЯКИХ ГАРАНТІЙ; навіть без неявної гарантії ПРИДАТНОСТІ ДЛЯ ПРОДАЖУ чи ПРИДАТНОСТІ ДЛЯ ПЕВНОЇ МЕТИ. Докладніше див. GNU General Public License: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Джерело&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <source>About SnmpB</source>
        <translation>Про SnmpB</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Змінити мову інтерфейсу на %1? Програму буде перезапущено.</translation>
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
        <translation>Рядки таблиці</translation>
    </message>
    <message>
        <source> ms</source>
        <translation> мс</translation>
    </message>
    <message>
        <source>Minimum delay before each answer</source>
        <translation>Мінімальна затримка перед кожною відповіддю</translation>
    </message>
    <message>
        <source>Maximum delay before each answer</source>
        <translation>Максимальна затримка перед кожною відповіддю</translation>
    </message>
    <message>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Обмеження відповіді GETBULK (змінні прив&apos;язки)</translation>
    </message>
    <message>
        <source>Listen on UDP</source>
        <translation>Слухати UDP</translation>
    </message>
    <message>
        <source>Listen on TCP</source>
        <translation>Слухати TCP</translation>
    </message>
    <message>
        <source>Transports</source>
        <translation>Транспортні протоколи</translation>
    </message>
    <message>
        <source>Community</source>
        <translation>Спільнота</translation>
    </message>
    <message>
        <source>never</source>
        <translation>ніколи</translation>
    </message>
    <message>
        <source>Drop every Nth request</source>
        <translation>Відкидати кожен N-й запит</translation>
    </message>
    <message>
        <source>Send only half of each answer</source>
        <translation>Надсилати лише половину кожної відповіді</translation>
    </message>
    <message>
        <source>Faults</source>
        <translation>Збої</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Закрити</translation>
    </message>
    <message>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Закриття цього вікна зупинить агент і звільнить порти.</translation>
    </message>
    <message>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Не прослуховується: спільнота не повинна бути порожньою (RFC 3584 обмежує її довжиною 1..255).</translation>
    </message>
    <message>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Не прослуховується: спільнота займає %1 байтів у мережі, це понад 255 із RFC 3584 (символи поза ASCII займають більше одного байта кожен).</translation>
    </message>
    <message>
        <source>Not listening: no transport is enabled.</source>
        <translation>Не прослуховується: жоден транспорт не ввімкнено.</translation>
    </message>
    <message>
        <source>Listening on %1</source>
        <translation>Прослуховування на %1</translation>
    </message>
    <message>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Не вдалося прослуховувати udp:%1: %2</translation>
    </message>
    <message>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Не вдалося прослуховувати tcp:%1: %2</translation>
    </message>
    <message>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Не прослуховує: діалог закрито; порти звільнено.</translation>
    </message>
    <message>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Запити: %1, відповідей: %2, відкинуто: %3</translation>
    </message>
    <message>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: пошкоджений заголовок BER, з’єднання закрито</translation>
    </message>
    <message>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: не є повідомленням SNMP (тег %1, довжина %2), з’єднання закрито</translation>
    </message>
    <message>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Запит %1: дейтаграма не декодується, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Запит %1: PDU не декодується, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: refused (%2), dropped</source>
        <translation>Запит %1: відхилено (%2), відкинуто</translation>
    </message>
    <message>
        <source>v3 is not served</source>
        <translation>v3 не обслуговується</translation>
    </message>
    <message>
        <source>wrong community</source>
        <translation>неправильна спільнота</translation>
    </message>
    <message>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Запит %1: непідтримуваний тип PDU %2, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: could not encode the answer</source>
        <translation>Запит %1: не вдалося закодувати відповідь</translation>
    </message>
    <message>
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Запит %1: %2 відповів (%3 прив&apos;язок змінних), наразі відповідей: %4</translation>
    </message>
    <message>
        <source>Request %1: dropped on purpose</source>
        <translation>Запит %1: відкинуто навмисно</translation>
    </message>
    <message>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Не вдається прослуховувати tls:%1: порт використовується TCP-прослуховувачем</translation>
    </message>
    <message>
        <source>Client CA bundle</source>
        <translation>Набір CA клієнта</translation>
    </message>
    <message>
        <source>Client CA bundle (PEM)</source>
        <translation>Набір CA клієнта (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Парольна фраза ключа</translation>
    </message>
    <message>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Прослуховувати TLS (SNMP через TLS)</translation>
    </message>
    <message>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>Прослуховування на %1, спільнота &quot;%2&quot;</translation>
    </message>
    <message>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Набір CA у форматі PEM для перевірки сертифікатів клієнтів</translation>
    </message>
    <message>
        <source>PEM certificate file</source>
        <translation>Файл сертифіката PEM</translation>
    </message>
    <message>
        <source>PEM private key file</source>
        <translation>Файл закритого ключа PEM</translation>
    </message>
    <message>
        <source>Require a client certificate</source>
        <translation>Вимагати сертифікат клієнта</translation>
    </message>
    <message>
        <source>Server certificate</source>
        <translation>Сертифікат сервера</translation>
    </message>
    <message>
        <source>Server certificate (PEM)</source>
        <translation>Сертифікат сервера (PEM)</translation>
    </message>
    <message>
        <source>Server key</source>
        <translation>Ключ сервера</translation>
    </message>
    <message>
        <source>Server private key (PEM)</source>
        <translation>Закритий ключ сервера (PEM)</translation>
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
        <translation>TLS-з&apos;єднання від %1:%2</translation>
    </message>
    <message>
        <source>TLS listening on port %1</source>
        <translation>TLS прослуховує порт %1</translation>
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
        <translation>для перевірки сертифікатів клієнтів потрібен набір CA клієнта</translation>
    </message>
    <message>
        <source>certificate file not readable</source>
        <translation>файл сертифіката не читається</translation>
    </message>
    <message>
        <source>certificate is not a valid PEM certificate</source>
        <translation>сертифікат не є дійсним сертифікатом PEM</translation>
    </message>
    <message>
        <source>client CA file holds no PEM certificates</source>
        <translation>файл CA клієнта не містить сертифікатів PEM</translation>
    </message>
    <message>
        <source>client CA file not readable</source>
        <translation>файл CA клієнта не читається</translation>
    </message>
    <message>
        <source>key file not readable</source>
        <translation>файл ключа не читається</translation>
    </message>
    <message>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>ключ не читається як ключ PEM (неправильна парольна фраза?)</translation>
    </message>
    <message>
        <source>tcp port %1</source>
        <translation>порт tcp %1</translation>
    </message>
    <message>
        <source>tcp port %1: %2</source>
        <translation>порт tcp %1: %2</translation>
    </message>
    <message>
        <source>tls port %1</source>
        <translation>порт tls %1</translation>
    </message>
    <message>
        <source>tls port %1: %2</source>
        <translation>порт tls %1: %2</translation>
    </message>
    <message>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>порт tls %1: TCP і TLS обидва працюють через TCP і не можуть ділити цей порт; вкажіть для одного з них інший порт</translation>
    </message>
    <message>
        <source>udp port %1</source>
        <translation>порт udp %1</translation>
    </message>
    <message>
        <source>udp port %1: %2</source>
        <translation>порт udp %1: %2</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <source>Poll graph</source>
        <translation>Графік опитування</translation>
    </message>
    <message>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Ще немає вимірів. Графік заповнюється в міру виконання опитування.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <source>%1 is not set.</source>
        <translation>%1 не задано.</translation>
    </message>
    <message>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 має бути абсолютним шляхом: %2</translation>
    </message>
    <message>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 не повинен містити &quot;..&quot;: %2</translation>
    </message>
    <message>
        <source>%1 does not exist: %2</source>
        <translation>%1 не існує: %2</translation>
    </message>
    <message>
        <source>%1 is not a directory: %2</source>
        <translation>%1 не є каталогом: %2</translation>
    </message>
    <message>
        <source>%1 is not a file: %2</source>
        <translation>%1 не є файлом: %2</translation>
    </message>
    <message>
        <source>cannot read the certificate: %1</source>
        <translation>не вдалося прочитати сертифікат: %1</translation>
    </message>
    <message>
        <source>not a PEM certificate: %1</source>
        <translation>не є сертифікатом PEM: %1</translation>
    </message>
    <message>
        <source>cannot read the private key: %1</source>
        <translation>не вдалося прочитати закритий ключ: %1</translation>
    </message>
    <message>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Ім&apos;я безпеки TLS порожнє. Агент визначає його на основі сертифіката клієнта, і контроль доступу перевіряється за ним.</translation>
    </message>
    <message>
        <source>Unsupported minimum TLS version.</source>
        <translation>Непідтримувана мінімальна версія TLS.</translation>
    </message>
    <message>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Закритий ключ не відповідає сертифікату: %1</translation>
    </message>
    <message>
        <source>The client certificate is not valid yet: %1</source>
        <translation>Клієнтський сертифікат ще не чинний: %1</translation>
    </message>
    <message>
        <source>The client certificate has expired: %1</source>
        <translation>Термін дії клієнтського сертифіката минув: %1</translation>
    </message>
    <message>
        <source>Cannot allocate the trust store.</source>
        <translation>Не вдалося виділити сховище довіри.</translation>
    </message>
    <message>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Сховище довіри не містить придатних сертифікатів CA (для каталогу виконайте c_rehash): %1</translation>
    </message>
    <message>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Закріплений відбиток має бути дайджестом SHA-256 (64 шістнадцяткові цифри).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <source>Trap log (%1)</source>
        <translation>Журнал трапів (%1)</translation>
    </message>
    <message>
        <source>Export All Traps…</source>
        <translation>Експортувати всі трапи…</translation>
    </message>
    <message>
        <source>Export Selected Traps…</source>
        <translation>Експортувати вибрані трапи…</translation>
    </message>
    <message>
        <source>Clear Log</source>
        <translation>Очистити журнал</translation>
    </message>
    <message>
        <source>Export traps</source>
        <translation>Експортувати трапи</translation>
    </message>
    <message>
        <source>There is no trap to export.</source>
        <translation>Немає трапів для експорту.</translation>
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
        <translation>Не вдалося записати %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Назва:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Одиниці:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Модуль:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Посилання:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Опис:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Підприємство:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <source>Community: %1</source>
        <translation>Спільнота: %1</translation>
    </message>
    <message>
        <source>Bindings (%1)</source>
        <translation>Прив&apos;язки (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <source>Cannot listen on %1: %2</source>
        <translation>Не вдалося почати прослуховування на %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <source>SNMPv3 USM Profiles</source>
        <translation>Профілі USM для SNMPv3</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Безпека</translation>
    </message>
    <message>
        <source>None</source>
        <translation>Немає</translation>
    </message>
    <message>
        <source>Privacy Protocol</source>
        <translation>Протокол конфіденційності</translation>
    </message>
    <message>
        <source>Authentication Password</source>
        <translation>Пароль автентифікації</translation>
    </message>
    <message>
        <source>Authentication Protocol</source>
        <translation>Протокол автентифікації</translation>
    </message>
    <message>
        <source>Privacy Password</source>
        <translation>Пароль конфіденційності</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Користувач</translation>
    </message>
    <message>
        <source>Security User Name</source>
        <translation>Ім&apos;я користувача безпеки</translation>
    </message>
    <message>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Парольна фраза коротша за 8 октетів (мінімум згідно з RFC 3414; вона локалізується з її байтів UTF-8, а кожен символ не-ASCII займає більше одного байта).</translation>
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
        <translation>&amp;Новий профіль USM</translation>
    </message>
    <message>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Видалити профіль USM</translation>
    </message>
    <message>
        <source>USM users</source>
        <translation>Користувачі USM</translation>
    </message>
    <message>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB не вдалося зберегти користувачів USM: не вдалося звернутися до сховища облікових даних операційної системи, наприклад тому, що сховище ключів заблоковане. Нічого не записано; користувачі на диску не змінилися.</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <source>Multiple Variable Bindings</source>
        <translation>Кілька прив&apos;язок змінних</translation>
    </message>
    <message>
        <source>Binding Operation</source>
        <translation>Операція прив&apos;язки</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <source>SNMP Operation</source>
        <translation>Операція SNMP</translation>
    </message>
    <message>
        <source>&amp;New</source>
        <translation>&amp;Створити</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Редагувати</translation>
    </message>
    <message>
        <source>&amp;Delete</source>
        <translation>&amp;Видалити</translation>
    </message>
    <message>
        <source>Delete A&amp;ll</source>
        <translation>Видалити &amp;все</translation>
    </message>
    <message>
        <source>Move &amp;Up</source>
        <translation>Перемістити &amp;вгору</translation>
    </message>
    <message>
        <source>Move Do&amp;wn</source>
        <translation>Перемістити в&amp;низ</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;Отримати</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>Отримати &amp;наступний</translation>
    </message>
    <message>
        <source>Get &amp;Bulk</source>
        <translation>Отримати &amp;пакетом</translation>
    </message>
    <message>
        <source>&amp;Set</source>
        <translation>&amp;Встановити</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Назва</translation>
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
        <translation>Значення</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <source>New VarBind</source>
        <translation>Новий VarBind</translation>
    </message>
    <message>
        <source>Edit VarBind</source>
        <translation>Редагувати VarBind</translation>
    </message>
    <message>
        <source>Select a single variable binding</source>
        <translation>Виберіть одну прив&apos;язку змінної</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <source>changed</source>
        <translation>змінено</translation>
    </message>
    <message>
        <source>previous: %1</source>
        <translation>попереднє: %1</translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Об&apos;єкт</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <source>Changed</source>
        <translation>Змінено</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <source>Add Current</source>
        <translation>Додати поточний</translation>
    </message>
    <message>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Закріпити OID, який зараз показано в адресному рядку</translation>
    </message>
    <message>
        <source>Add watch</source>
        <translation>Додати спостереження</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <source>Remove the selected watch (Delete)</source>
        <translation>Видалити вибране спостереження (Delete)</translation>
    </message>
    <message>
        <source>Remove watch</source>
        <translation>Видалити спостереження</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Оновити</translation>
    </message>
    <message>
        <source>Query every watch against the currently selected agent</source>
        <translation>Виконати запит кожного спостереження до поточного вибраного агента</translation>
    </message>
    <message>
        <source>Refresh watches</source>
        <translation>Оновити спостереження</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Спостереження</translation>
    </message>
    <message>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Ще немає закріплених спостережень. Додайте одне з адресного рядка.</translation>
    </message>
    <message>
        <source>%1 watches restored from the previous session.</source>
        <translation>Відновлено спостережень із попереднього сеансу: %1.</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Поле OID порожнє. Виберіть об&apos;єкт у дереві MIB, рядок результату або введіть OID, потім знову додайте спостереження.</translation>
    </message>
    <message>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 уже закріплено. Спостереження відповідає на запитання один раз, а не двічі.</translation>
    </message>
    <message>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Закріплено %1. Натисніть «Оновити», щоб його опитати.</translation>
    </message>
    <message>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Немає чого оновлювати. Спершу додайте спостереження.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Сеанс SNMP не готовий. Перевірте повідомлення про запуск на вкладці «Журнал», потім оновіть ще раз.</translation>
    </message>
    <message>
        <source>%1 answered</source>
        <translation>%1: відповідь отримано</translation>
    </message>
    <message>
        <source>%1 failed</source>
        <translation>%1: помилка</translation>
    </message>
    <message>
        <source>%1 changed</source>
        <translation>%1: змінено</translation>
    </message>
    <message>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 не опитано: запит не вдався, а решта спостережень стосується того самого агента.</translation>
    </message>
    <message>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Оновлено спостережень (%1): %2.</translation>
    </message>
    <message>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Не вибрано жодного спостереження. Клацніть рядок або перейдіть на нього стрілками, потім видаліть його.</translation>
    </message>
    <message>
        <source>Removed the watch for %1.</source>
        <translation>Видалено спостереження для %1.</translation>
    </message>
</context>
</TS>
