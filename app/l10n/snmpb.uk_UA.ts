<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="uk_UA">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="162"/>
        <source>not listening</source>
        <translation>не прослуховується</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="163"/>
        <source>reception disabled: %1</source>
        <translation>приймання вимкнено: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="165"/>
        <source>listening on %1</source>
        <translation>прослуховування на %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="190"/>
        <location filename="../agent.cpp" line="191"/>
        <source>Rejected</source>
        <translation>Відхилено</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="192"/>
        <source>Unknown</source>
        <translation>Невідомо</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="203"/>
        <source>Notification rejected: %1</source>
        <translation>Сповіщення відхилено: %1</translation>
    </message>
    <message>
        <source>Trap reception on %1 stopped: the socket failed permanently.</source>
        <translation type="vanished">Приймання трапів на %1 зупинено: сокет остаточно вийшов з ладу.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="301"/>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Не вдалося прочитати лічильник завантажень механізму SNMPv3 з %1:
%2.

Запити SNMPv3 усе ще працюють; лічильник починається з нуля, тому агент, який пам’ятає цей клієнт, може відповідати NotInTimeWindow, доки агент не оновить дані про цей клієнт.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="310"/>
        <location filename="../agent.cpp" line="328"/>
        <location filename="../agent.cpp" line="339"/>
        <location filename="../agent.cpp" line="696"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="320"/>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>Не вдалося записати лічильник завантажень механізму SNMPv3 у %1:
%2.

Виправте дозволи цього каталогу. Без лічильника агент може відхиляти запити цього клієнта як повторні після перезапуску.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="333"/>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Не вдалося створити модель обробки повідомлень SNMPv3: %1.

На SNMPv1 і v2c це не впливає; запити SNMPv3 не працюватимуть, доки це не буде виправлено.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="358"/>
        <location filename="../agent.cpp" line="372"/>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Не вдалося завантажити файл користувачів USM %1 (%2). Запити SNMPv3 завершуватимуться помилкою Unknown SecurityName, доки користувачів не буде введено повторно.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation type="vanished">Сеанс SNMP не готовий. Перевірте повідомлення запуску на вкладці «Журнал».</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="712"/>
        <source>The OID of this request is not valid: %1</source>
        <translation>OID цього запиту недійсний: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="721"/>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Профіль TLS &quot;%1&quot; потребує SNMPv3 (TSM). Виберіть SNMPv3 для цього агента.</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation type="vanished">Недійсна адреса або ім’я DNS: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="755"/>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>Параметри TLS профілю &quot;%1&quot; неможливо використати: %2</translation>
    </message>
    <message>
        <source>Could not establish the TLS context of profile &quot;%1&quot;: %2</source>
        <translation type="vanished">Не вдалося створити контекст TLS для профілю &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="871"/>
        <source>Could not send the %1 request: %2</source>
        <translation>Не вдалося надіслати запит %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1678"/>
        <location filename="../agent.cpp" line="1892"/>
        <source>Query started</source>
        <translation>Запит розпочато</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1712"/>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Завершено: 1 запит, 1 об’єкт — єдиний об’єкт без вкладених, тому використано GET.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1300"/>
        <source>The response contained no variable bindings</source>
        <translation>Відповідь не містила прив’язок змінних</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1497"/>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID не зростає: обхід зупинено на %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1537"/>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Зупинено після %1 запит(ів), %2 об’єкт(ів)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1539"/>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Завершено: %1 запит(ів), %2 об’єкт(ів)</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент на %1:%2 не відповів на запит engine ID за RFC 5343:
%3

Або TLS-з’єднання так і не встановилося, або воно встановилося, але агент не відповідає на snmpEngineID.0. Перевірте, чи агент обслуговує TLS на цьому порту й чи довіряє сертифікату цього клієнта; якщо обидві умови виконуються, введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation type="vanished">TLS-з’єднання з %1:%2 завершилося помилкою до обміну engine ID:
%3

Перевірте, чи агент приймає TLS на цьому порту й чи довіряє сертифікату цього клієнта.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Відповідь агента з engine ID не містила прив’язок змінних.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент відповів на запит engine ID значенням %1.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент повернув порожній engine ID.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="623"/>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Запит не було сформовано: поточний профіль агента не вдається використати (див. щойно показане повідомлення).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="645"/>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Профіль агента &quot;%1&quot; більше не існує. Додайте його знову або вилучіть цю серію з опитування.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="784"/>
        <source>The agent did not answer: %1</source>
        <translation>Агент не відповів: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="798"/>
        <source>The agent refused the request: %1</source>
        <translation>Агент відхилив запит: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="821"/>
        <source>End of MIB View</source>
        <translation>End of MIB View</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1006"/>
        <source>INFORM not answered: %1</source>
        <translation>INFORM не отримав відповіді: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1622"/>
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/с, %5 с</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1629"/>
        <source> - large result, Esc stops it</source>
        <translation> - великий результат, Esc — зупинити</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2171"/>
        <source>Could not read the table: could not send %1</source>
        <translation>Не вдалося прочитати таблицю: не вдалося надіслати %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2432"/>
        <source>Collecting</source>
        <translation>Збирання</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2433"/>
        <source>rows</source>
        <translation>рядків</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2464"/>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Зупинено після %1 запит(ів), %2 рядк(ів)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1107"/>
        <location filename="../agent.cpp" line="1119"/>
        <location filename="../agent.cpp" line="1142"/>
        <source>Loading %1…</source>
        <translation>Завантаження %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1255"/>
        <location filename="../agent.cpp" line="2140"/>
        <source>Transport error: %1</source>
        <translation>Помилка транспорту: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1430"/>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>немає нічого на рівні %1 або нижче; наступний об&apos;єкт агента — %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1460"/>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 — це вузол скаляра; його екземпляр — %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1464"/>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 — це вузол типу %2, а не екземпляр; використовуйте Get Next, Bulk або Walk, щоб дістатися до екземплярів під ним</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1469"/>
        <source>table</source>
        <translation>таблиця</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1471"/>
        <source>table column</source>
        <translation>стовпець таблиці</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1472"/>
        <source>group</source>
        <translation>група</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1507"/>
        <source>Walking</source>
        <translation>Обхід</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1508"/>
        <source>objects</source>
        <translation>об’єктів</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1530"/>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Завершено: 0 об&apos;єктів: агент не повернув нічого на рівні %1 або нижче.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1532"/>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Завершено: 0 об&apos;єктів: %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1546"/>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 дубльованих OID згорнуто</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1366"/>
        <source>Set finished: %1 object(s)</source>
        <translation>Завершено Set: %1 об&apos;єктів</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1368"/>
        <source>Set failed: %1</source>
        <translation>Помилка Set: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2027"/>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Скасування: вибране не є таблицею або рядком</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2038"/>
        <source>Aborting: the table has no row</source>
        <translation>Скасування: у таблиці немає жодного рядка</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2062"/>
        <source>Instance</source>
        <translation>Екземпляр</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2063"/>
        <source>Collecting table objects…</source>
        <translation>Збирання об&apos;єктів таблиці…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2277"/>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID не зростає: агент знову повернув %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2371"/>
        <location filename="../agent.cpp" line="2399"/>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2356"/>
        <source>Could not read the table: %1</source>
        <translation>Не вдалося прочитати таблицю: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1240"/>
        <location filename="../agent.cpp" line="2131"/>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Тайм-аут: немає відповіді від %1 після %2 с x %3 повторів</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1259"/>
        <location filename="../agent.cpp" line="2142"/>
        <source>No response received: %1</source>
        <translation>Відповіді не отримано: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2458"/>
        <source>Finished: %1 row(s)</source>
        <translation>Завершено: %1 рядків</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2525"/>
        <source>Select the table instance to query</source>
        <translation>Виберіть екземпляр таблиці для запиту</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2648"/>
        <source>Type the table instance to query</source>
        <translation>Введіть екземпляр таблиці для запиту</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2655"/>
        <source>Type an Instance</source>
        <translation>Введіть екземпляр</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="815"/>
        <location filename="../agent.cpp" line="1355"/>
        <location filename="../agent.cpp" line="1442"/>
        <source>No Such Object</source>
        <translation>Немає такого об&apos;єкта</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="818"/>
        <location filename="../agent.cpp" line="1357"/>
        <location filename="../agent.cpp" line="1444"/>
        <source>No Such Instance</source>
        <translation>Немає такого екземпляра</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2532"/>
        <source>Select Instance</source>
        <translation>Виберіть екземпляр</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94"/>
        <source>Profile</source>
        <translation>Профіль</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115"/>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136"/>
        <source>Target SNMP Agent</source>
        <translation>Цільовий SNMP-агент</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157"/>
        <source>Address/hostname</source>
        <translation>Адреса/ім&apos;я хоста</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182"/>
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231"/>
        <source>Timeout and Retries</source>
        <translation>Тайм-аут і повтори</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252"/>
        <source>Timeout (sec)</source>
        <translation>Тайм-аут (с)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263"/>
        <source>Retries</source>
        <translation>Повтори</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303"/>
        <source>Select the SNMP version to use</source>
        <translation>Виберіть версію SNMP для використання</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306"/>
        <source>Supported SNMP Version</source>
        <translation>Підтримувана версія SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424"/>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Тут можна ввести community-рядки для SNMPv1/v2c</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427"/>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Спільноти</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="458"/>
        <source>Read community</source>
        <translation>Спільнота для читання</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="479"/>
        <source>Write community</source>
        <translation>Спільнота для запису</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22"/>
        <source>SNMP Agent Profiles</source>
        <translation>Профілі агентів SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193"/>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196"/>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP — стандартний транспорт SNMP. TCP — це RFC 3430, для агентів, які не приймають дейтаграми (або які брандмауер пропускає лише як потік).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206"/>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) або TLS поверх TCP (RFC 6353). TLS потребує SNMPv3 з моделлю транспортної безпеки (TSM); поля користувача USM не застосовуються.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="210"/>
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="215"/>
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="220"/>
        <source>TLS</source>
        <translation>TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="284"/>
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="369"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Загальні властивості&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="493"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="548"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="555"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="596"/>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Без повторів</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="603"/>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Макс. повторень</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="645"/>
        <source>SNMPv3 context</source>
        <translation>Контекст SNMPv3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="676"/>
        <source>Context Name</source>
        <translation>Назва контексту</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="687"/>
        <source>Context Engine ID</source>
        <translation>Engine ID контексту</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="704"/>
        <source>SNMPv3 user (USM)</source>
        <translation>Користувач SNMPv3 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="725"/>
        <source>Security Level</source>
        <translation>Рівень безпеки</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="736"/>
        <source>Security Name</source>
        <translation>Ім’я безпеки</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="748"/>
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="753"/>
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="758"/>
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="772"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="814"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="821"/>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS — це SNMPv3 з моделлю безпеки транспортного рівня (Transport Security Model, RFC 5591): сертифікат підтверджує ідентичність, тому користувач USM не використовується. Ім’я безпеки нижче має збігатися з тим, що агент виводить із цього клієнтського сертифіката (net-snmp: certSecName; SNMP4J: відображення сертифіката). Шляхи мають бути абсолютними.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="831"/>
        <source>Client certificate</source>
        <translation>Сертифікат клієнта</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="852"/>
        <source>Certificate (PEM)</source>
        <translation>Сертифікат (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="865"/>
        <location filename="../agentprofile.ui" line="885"/>
        <location filename="../agentprofile.ui" line="922"/>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="872"/>
        <source>Private key (PEM)</source>
        <translation>Закритий ключ (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="892"/>
        <source>Key passphrase</source>
        <translation>Парольна фраза ключа</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="909"/>
        <source>Trust store (CA)</source>
        <translation>Сховище довіри (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="929"/>
        <source>Security name (TSM)</source>
        <translation>Ім’я безпеки (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="949"/>
        <source>Server verification</source>
        <translation>Перевірка сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="970"/>
        <source>Expected server identity</source>
        <translation>Очікувана ідентичність сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="980"/>
        <source>profile address when empty</source>
        <translation>адреса профілю, якщо поле порожнє</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="990"/>
        <source>Minimum TLS version</source>
        <translation>Мінімальна версія TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1001"/>
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1006"/>
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1014"/>
        <source>Verify the server certificate identity</source>
        <translation>Перевіряти ідентичність сертифіката сервера</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1024"/>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Закріплений відбиток SHA-256</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1034"/>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>необов’язково; AA:BB:… або 64 шістнадцяткові цифри</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1066"/>
        <location filename="../agentprofile.cpp" line="1091"/>
        <location filename="../agentprofile.cpp" line="1124"/>
        <source>SnmpB error</source>
        <translation>Помилка SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1067"/>
        <location filename="../agentprofile.cpp" line="1092"/>
        <location filename="../agentprofile.cpp" line="1125"/>
        <source>At least one protocol must be selected
</source>
        <translation>Потрібно вибрати принаймні один протокол
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1423"/>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Ім’я спільноти не може бути порожнім (RFC 3584 обмежує його 1..255 октетами).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1426"/>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>Ім’я спільноти у мережевому поданні довше за 255 байтів (межа RFC 3584; символи поза ASCII займають більше одного байта кожен).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1431"/>
        <location filename="../agentprofile.cpp" line="1552"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1541"/>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Context engine ID має містити парну кількість шістнадцяткових цифр (наприклад, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1546"/>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Context engine ID декодується до %1 октетів, але RFC 3411 обмежує snmpEngineID діапазоном 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="184"/>
        <source>&amp;New agent profile</source>
        <translation>&amp;Новий профіль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="187"/>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Видалити профіль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="214"/>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>IP-адреса, IPv6-літерал ([::1]) або DNS-ім’я (switch-01.example.net)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="421"/>
        <source>agent profiles</source>
        <translation>профілі агентів</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="431"/>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB не вдалося зберегти профілі агентів: не вдалося отримати доступ до сховища облікових даних операційної системи, наприклад тому що зв’язка ключів заблокована. Нічого не записано; профілі на диску не змінено.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="494"/>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="504"/>
        <source>TLS profile</source>
        <translation>Профіль TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="505"/>
        <location filename="../agentprofile.cpp" line="995"/>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>Профіль &quot;%1&quot; ще не можна використовувати:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="729"/>
        <source>Select the TLS client certificate</source>
        <translation>Виберіть сертифікат клієнта TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="730"/>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Файли PEM (*.pem *.crt *.cer);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="737"/>
        <source>Select the TLS client private key</source>
        <translation>Виберіть закритий ключ клієнта TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="738"/>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Файли PEM (*.pem *.key);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="745"/>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Виберіть сховище довіри TLS (файл CA або введіть каталог)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="746"/>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Файли PEM (*.pem *.crt);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="751"/>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="983"/>
        <source>(unnamed profile)</source>
        <translation>(профіль без назви)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1002"/>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Профіль &quot;%1&quot; має недійсний порт &quot;%2&quot;.

Порт — це число від 1 до 65535: SNMP використовує 161 для запитів і 162 для сповіщень.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="99"/>
        <source>SnmpB Agent Simulator</source>
        <translation>Симулятор агента SnmpB</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="106"/>
        <source>Table rows</source>
        <translation>Рядки таблиці</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="113"/>
        <location filename="../agentsimulator.cpp" line="117"/>
        <location filename="../agentsimulator.cpp" line="364"/>
        <location filename="../agentsimulator.cpp" line="368"/>
        <source> ms</source>
        <translation> мс</translation>
    </message>
    <message>
        <source>Minimum delay before each answer</source>
        <translation type="vanished">Мінімальна затримка перед кожною відповіддю</translation>
    </message>
    <message>
        <source>Maximum delay before each answer</source>
        <translation type="vanished">Максимальна затримка перед кожною відповіддю</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128"/>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Обмеження відповіді GETBULK (varbinds)</translation>
    </message>
    <message>
        <source>UDP port</source>
        <translation type="vanished">Порт UDP</translation>
    </message>
    <message>
        <source>TCP port</source>
        <translation type="vanished">Порт TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="152"/>
        <source>Listen on UDP</source>
        <translation>Слухати UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="154"/>
        <source>Listen on TCP</source>
        <translation>Слухати TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="156"/>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Слухати TLS (SNMP через TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="168"/>
        <source>Transports</source>
        <translation>Транспорти</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="175"/>
        <source>TLS port</source>
        <translation>Порт TLS</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="185"/>
        <location filename="../agentsimulator.cpp" line="199"/>
        <location filename="../agentsimulator.cpp" line="214"/>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="186"/>
        <source>PEM certificate file</source>
        <translation>Файл сертифіката PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="191"/>
        <source>Server certificate (PEM)</source>
        <translation>Сертифікат сервера (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="196"/>
        <source>Server certificate</source>
        <translation>Сертифікат сервера</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="200"/>
        <source>PEM private key file</source>
        <translation>Файл закритого ключа PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="205"/>
        <source>Server private key (PEM)</source>
        <translation>Закритий ключ сервера (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="210"/>
        <source>Server key</source>
        <translation>Ключ сервера</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211"/>
        <source>Key passphrase</source>
        <translation>Парольна фраза ключа</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215"/>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Набір CA PEM для перевірки сертифікатів клієнтів</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221"/>
        <source>Client CA bundle (PEM)</source>
        <translation>Набір CA клієнтів (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226"/>
        <source>Client CA bundle</source>
        <translation>Набір CA клієнтів</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="228"/>
        <source>Require a client certificate</source>
        <translation>Вимагати сертифікат клієнта</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="232"/>
        <location filename="../agentsimulator.cpp" line="314"/>
        <source>Community</source>
        <translation>Спільнота</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="261"/>
        <location filename="../agentsimulator.cpp" line="379"/>
        <source>never</source>
        <translation>ніколи</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="262"/>
        <source>Drop every Nth request</source>
        <translation>Відкидати кожен N-й запит</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="263"/>
        <source>Send only half of each answer</source>
        <translation>Надсилати лише половину кожної відповіді</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264"/>
        <source>Faults</source>
        <translation>Збої</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278"/>
        <source>Close</source>
        <translation>Закрити</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="285"/>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Закриття цього вікна зупиняє агент і звільняє порти.</translation>
    </message>
    <message>
        <source>Destination host</source>
        <translation type="vanished">Хост призначення</translation>
    </message>
    <message>
        <source>Destination port</source>
        <translation type="vanished">Порт призначення</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="311"/>
        <source>Version</source>
        <translation>Версія</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316"/>
        <source>USM user</source>
        <translation>Користувач USM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="318"/>
        <source>noAuthNoPriv</source>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319"/>
        <source>authNoPriv</source>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320"/>
        <source>authPriv</source>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="321"/>
        <source>Security level</source>
        <translation>Рівень безпеки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323"/>
        <source>coldStart</source>
        <translation>coldStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="324"/>
        <source>warmStart</source>
        <translation>warmStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="325"/>
        <source>linkDown</source>
        <translation>linkDown</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="326"/>
        <source>linkUp</source>
        <translation>linkUp</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="327"/>
        <source>authenticationFailure</source>
        <translation>authenticationFailure</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="328"/>
        <source>egpNeighborLoss</source>
        <translation>egpNeighborLoss</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="329"/>
        <source>Custom</source>
        <translation>Власний</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="330"/>
        <source>Notification</source>
        <translation>Сповіщення</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="332"/>
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>Числовий точковий OID або назва із завантажених MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="334"/>
        <source>Trap OID</source>
        <translation>OID пастки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="337"/>
        <source>Specific code (v1 custom)</source>
        <translation>Специфічний код (власний для v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339"/>
        <source>empty: the library&apos;s default enterprise</source>
        <translation>порожньо: стандартний enterprise бібліотеки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="341"/>
        <source>Enterprise OID (v1)</source>
        <translation>Enterprise OID (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="342"/>
        <source>Request acknowledgement (inform)</source>
        <translation>Підтвердження запиту (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="349"/>
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>Один varbind на рядок, OID=type:value. Типи: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. OID — числовий або назва із завантажених MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="354"/>
        <source>Payload varbinds</source>
        <translation>Varbinds корисного навантаження</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="358"/>
        <source>Count</source>
        <translation>Кількість</translation>
    </message>
    <message>
        <source>Minimum delay between notifications</source>
        <translation type="vanished">Мінімальна затримка між сповіщеннями</translation>
    </message>
    <message>
        <source>Maximum delay between notifications</source>
        <translation type="vanished">Максимальна затримка між сповіщеннями</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="122"/>
        <location filename="../agentsimulator.cpp" line="373"/>
        <source>to</source>
        <translation>до</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="124"/>
        <source>Answer delay range</source>
        <translation>Діапазон затримки відповіді</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="145"/>
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="148"/>
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="150"/>
        <source>Ports</source>
        <translation>Порти</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="166"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="192"/>
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Сертифікати (*.pem *.crt *.cer);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206"/>
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Закриті ключі (*.pem *.key);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="222"/>
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Пакети сертифікатів (*.pem *.crt *.cer);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="300"/>
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="305"/>
        <source>Destination</source>
        <translation>Призначення</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="375"/>
        <source>Notification delay range</source>
        <translation>Діапазон затримки сповіщень</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="380"/>
        <source>Drop every Nth notification</source>
        <translation>Відкидати кожне N-те сповіщення</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381"/>
        <location filename="../agentsimulator.cpp" line="1155"/>
        <location filename="../agentsimulator.cpp" line="1241"/>
        <source>Send</source>
        <translation>Надіслати</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386"/>
        <source>Sends traps</source>
        <translation>Надсилає пастки</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="444"/>
        <source>Answers queries</source>
        <translation>Відповідає на запити</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="518"/>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Не прослуховує: назва спільноти не може бути порожньою (RFC 3584 обмежує її довжину до 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="525"/>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Не прослуховує: назва спільноти в мережі займає %1 байтів, що перевищує межу 255 за RFC 3584 (символи не-ASCII займають більше одного байта кожен).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="585"/>
        <source>udp port %1</source>
        <translation>udp-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="586"/>
        <source>udp port %1: %2</source>
        <translation>udp-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="590"/>
        <source>tcp port %1</source>
        <translation>tcp-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="591"/>
        <source>tcp port %1: %2</source>
        <translation>tcp-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="596"/>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>tls-порт %1: TCP і TLS обидва базуються на TCP і не можуть спільно використовувати цей порт; призначте одному з них інший порт</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="601"/>
        <source>tls port %1</source>
        <translation>tls-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="602"/>
        <source>tls port %1: %2</source>
        <translation>tls-порт %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="607"/>
        <source>udp6 port %1</source>
        <translation>udp6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="608"/>
        <source>udp6 port %1: %2</source>
        <translation>udp6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="612"/>
        <source>tcp6 port %1</source>
        <translation>tcp6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="613"/>
        <source>tcp6 port %1: %2</source>
        <translation>tcp6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="621"/>
        <source>tls6 port %1</source>
        <translation>tls6-порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="622"/>
        <source>tls6 port %1: %2</source>
        <translation>tls6-порт%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="630"/>
        <source>Not listening: no transport is enabled.</source>
        <translation>Не прослуховує: не ввімкнено жодного транспорту.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="643"/>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>Прослуховує %1, спільнота &quot;%2&quot;</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="648"/>
        <source>Listening on %1</source>
        <translation>Прослуховує %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="650"/>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Не вдається прослуховувати udp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="653"/>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Не вдається прослуховувати tcp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="656"/>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Не вдається прослуховувати tls:%1: порт зайнятий прослуховувачем TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="682"/>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Не прослуховує: діалог закрито; порти звільнено.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702"/>
        <source>certificate file not readable</source>
        <translation>файл сертифіката не читається</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="705"/>
        <source>certificate is not a valid PEM certificate</source>
        <translation>сертифікат не є дійсним PEM-сертифікатом</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="709"/>
        <source>key file not readable</source>
        <translation>файл ключа не читається</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="721"/>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>ключ не є читабельним PEM-ключем (неправильна парольна фраза?)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="731"/>
        <source>client CA file not readable</source>
        <translation>файл клієнтського CA не читається</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="734"/>
        <source>client CA file holds no PEM certificates</source>
        <translation>файл клієнтського CA не містить PEM-сертифікатів</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="744"/>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>для перевірки клієнтських сертифікатів потрібен набір сертифікатів CA клієнта</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="752"/>
        <source>TLS listening on port %1</source>
        <translation>TLS прослуховує порт %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="768"/>
        <source>TLS connection from %1:%2</source>
        <translation>TLS-з&apos;єднання з %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="778"/>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="811"/>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Запитів: %1, з відповіддю: %2, відкинуто: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="870"/>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: некоректний заголовок BER, з&apos;єднання закрито</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="872"/>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: не повідомлення SNMP (тег %1, довжина %2), з&apos;єднання закрито</translation>
    </message>
    <message>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation type="vanished">Запит %1: дейтаграму не вдалося декодувати, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: undecodable PDU, dropped</source>
        <translation type="vanished">Запит %1: PDU не вдалося декодувати, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: refused (%2), dropped</source>
        <translation type="vanished">Запит %1: відхилено (%2), відкинуто</translation>
    </message>
    <message>
        <source>v3 is not served</source>
        <translation type="vanished">SNMPv3 не обслуговується</translation>
    </message>
    <message>
        <source>wrong community</source>
        <translation type="vanished">неправильна спільнота</translation>
    </message>
    <message>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation type="vanished">Запит %1: непідтримуваний тип PDU %2, відкинуто</translation>
    </message>
    <message>
        <source>Request %1: could not encode the answer</source>
        <translation type="vanished">Запит %1: не вдалося закодувати відповідь</translation>
    </message>
    <message>
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation type="vanished">Запит %1: %2 відповів (%3 прив&apos;язок змінних), %4 відповідей наразі</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1001"/>
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID пастки %1 не є ні числовою крапковою формою, ні назвою в завантажених MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1011"/>
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID підприємства %1 не є ні числовою крапковою формою, ні назвою в завантажених MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1034"/>
        <source>The USM user %1 is not in the application&apos;s user table (USM Profiles).</source>
        <translation>Користувач USM %1 відсутній у таблиці користувачів програми (Профілі USM).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1070"/>
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>Рядок payload %1 не має вигляду OID=type:value.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1080"/>
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>OID у payload %1 не є ні числовою крапковою формою, ні назвою в завантажених MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1135"/>
        <source>Inform request %1 acknowledged</source>
        <translation>Inform-запит %1 підтверджено</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1138"/>
        <source>Inform request %1 timed out</source>
        <translation>Inform-запит %1: час очікування вичерпано</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1141"/>
        <source>Inform request %1 could not be sent</source>
        <translation>Inform-запит %1 не вдалося надіслати</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1164"/>
        <source>Cannot send: %1</source>
        <translation>Не вдається надіслати: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1172"/>
        <source>Stop</source>
        <translation>Зупинити</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1182"/>
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Серію завершено: надіслано %1, відкинуто %2 із %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1193"/>
        <source>Notification %1: dropped on purpose</source>
        <translation>Сповіщення %1: відкинуто навмисно</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1206"/>
        <source>Notification %1: could not be built: %2</source>
        <translation>Сповіщення %1: не вдалося сформувати: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1208"/>
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Серію перервано після надсилання %1, відкинуто %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1215"/>
        <source>Notification %1: send failed: %2</source>
        <translation>Сповіщення %1: помилка надсилання: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1221"/>
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Сповіщення %1 з %2: %3 надіслано на %4:%5</translation>
    </message>
    <message>
        <source>Request %1: dropped on purpose</source>
        <translation type="vanished">Запит %1: відкинуто навмисно</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="105"/>
        <source>Expand</source>
        <translation>Розгорнути</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="108"/>
        <source>Collapse</source>
        <translation>Згорнути</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="111"/>
        <source>Find</source>
        <translation>Знайти</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="420"/>
        <source>Operations</source>
        <translation>Операції</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="279"/>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Додати агент(и) до списку профілів</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="678"/>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="757"/>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="758"/>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Виберіть дійсний профіль агента перед початком виявлення</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="806"/>
        <source>&quot;From&quot; address</source>
        <translation>Адреса «Від»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="807"/>
        <location filename="../discovery.cpp" line="820"/>
        <source>Invalid Address: %1</source>
        <translation>Недійсна адреса: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="819"/>
        <source>&quot;To&quot; address</source>
        <translation>Адреса «До»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="834"/>
        <source>IP version mismatch</source>
        <translation>Невідповідність версії IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="835"/>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Невідповідність версії IP-адреси: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="848"/>
        <location filename="../discovery.cpp" line="874"/>
        <source>IP transport</source>
        <translation>IP-транспорт</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="849"/>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Вказано IPv4-адресу, але транспорт недоступний (див. меню Параметри-&gt;Налаштування-&gt;Транспорт)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="863"/>
        <location filename="../discovery.cpp" line="901"/>
        <source>Invalid address range</source>
        <translation>Недійсний діапазон адрес</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="864"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>«Адреса До» повинна бути більшою за «Адресу Від»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="875"/>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Вказано адресу IPv6, але транспорт недоступний (див. меню Параметри-&gt;Налаштування-&gt;Транспорт)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="902"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>«Кінцева адреса» має бути більшою за «Початкову адресу», а діапазон не повинен перевищувати 2^64 адрес</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation type="vanished">Транспорт</translation>
    </message>
    <message>
        <source>Unsupported transport type</source>
        <translation type="vanished">Непідтримуваний тип транспорту</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16"/>
        <source>Find Text</source>
        <translation>Знайти текст</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54"/>
        <source>F&amp;ind:</source>
        <translation>&amp;Знайти:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85"/>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106"/>
        <source>&amp;Whole words only</source>
        <translation>&amp;Тільки цілі слова</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113"/>
        <source>Case &amp;sensitive</source>
        <translation>&amp;Враховувати регістр</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120"/>
        <source>Search &amp;backward</source>
        <translation>Шукати &amp;назад</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174"/>
        <source>&amp;Find Next</source>
        <translation>&amp;Знайти далі</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164"/>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16"/>
        <source>Go to Line</source>
        <translation>Перейти до рядка</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37"/>
        <source>&amp;Line:</source>
        <translation>&amp;Рядок:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112"/>
        <source>&amp;Go to</source>
        <translation>&amp;Перейти</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100"/>
        <source>&amp;Cancel</source>
        <translation>&amp;Скасувати</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="35"/>
        <source>Getting started</source>
        <translation>Початок роботи</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="36"/>
        <location filename="../manualhelp.cpp" line="37"/>
        <location filename="../manualhelp.cpp" line="38"/>
        <location filename="../manualhelp.cpp" line="39"/>
        <location filename="../manualhelp.cpp" line="40"/>
        <location filename="../manualhelp.cpp" line="41"/>
        <location filename="../manualhelp.cpp" line="42"/>
        <location filename="../manualhelp.cpp" line="43"/>
        <location filename="../manualhelp.cpp" line="44"/>
        <location filename="../manualhelp.cpp" line="45"/>
        <location filename="../manualhelp.cpp" line="46"/>
        <location filename="../manualhelp.cpp" line="47"/>
        <location filename="../manualhelp.cpp" line="48"/>
        <source>How to</source>
        <translation>Як це зробити</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="49"/>
        <location filename="../manualhelp.cpp" line="50"/>
        <location filename="../manualhelp.cpp" line="51"/>
        <location filename="../manualhelp.cpp" line="52"/>
        <source>Reference</source>
        <translation>Довідник</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="53"/>
        <source>Troubleshooting</source>
        <translation>Усунення несправностей</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="54"/>
        <source>Terminology</source>
        <translation>Термінологія</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45"/>
        <source>Raw bytes</source>
        <translation>Необроблені байти</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47"/>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Байти, надіслані агентом, у вигляді шістнадцяткової таблиці</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322"/>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450"/>
        <source>(no octets)</source>
        <translation>(немає октетів)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114"/>
        <source>Remote SNMP Agent</source>
        <translation>Віддалений агент SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295"/>
        <source>Query Results</source>
        <translation>Результати запиту</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442"/>
        <source>Verification log</source>
        <translation>Журнал перевірки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471"/>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Виявлення</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492"/>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513"/>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>сек.</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544"/>
        <source>Use probe packet for SNMPv3</source>
        <translation>Використовувати пробний пакет для SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563"/>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Використовувати налаштування з профілю агента SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661"/>
        <source>Scan range</source>
        <translation>Діапазон сканування</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736"/>
        <source>To address</source>
        <translation>Кінцева адреса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747"/>
        <source>From address</source>
        <translation>Початкова адреса</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783"/>
        <source>Local subnet(s)</source>
        <translation>Локальні підмережі</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="800"/>
        <source>IP networks</source>
        <translation>IP-мережі</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="823"/>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="828"/>
        <source>Address/Port</source>
        <translation>Адреса/Порт</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="833"/>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="843"/>
        <source>Contact Person</source>
        <translation>Контактна особа</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="848"/>
        <source>System Location</source>
        <translation>Розташування системи</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="853"/>
        <source>System Description</source>
        <translation>Опис системи</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="870"/>
        <source>Abort</source>
        <translation>Перервати</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="887"/>
        <source>Scan</source>
        <translation>Сканувати</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35"/>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — переглядач MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28"/>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - переглядач MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67"/>
        <location filename="../mainw.ui" line="218"/>
        <source>MIB tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185"/>
        <location filename="../mainw.ui" line="188"/>
        <source>SNMP agent settings</source>
        <translation>Налаштування агента SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261"/>
        <source>Object details</source>
        <translation>Деталі об’єкта</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315"/>
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358"/>
        <source>Loaded MIB module</source>
        <translation>Завантажений модуль MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533"/>
        <source>Timeout per protocol version</source>
        <translation>Тайм-аут для версії протоколу</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628"/>
        <location filename="../mainw.ui" line="631"/>
        <source>Discovery agent settings</source>
        <translation>Налаштування агента виявлення</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="838"/>
        <source>Uptime</source>
        <translation>Час роботи</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="912"/>
        <source>Trap Receiver</source>
        <translation>Приймач пасток</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="955"/>
        <source>Trap log</source>
        <translation>Журнал пасток</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="976"/>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="981"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="986"/>
        <source>Time</source>
        <translation>Час</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="991"/>
        <source>Timestamp</source>
        <translation>Позначка часу</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="996"/>
        <source>Notification Type</source>
        <translation>Тип сповіщення</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1001"/>
        <source>Message Type</source>
        <translation>Тип повідомлення</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1006"/>
        <source>Version</source>
        <translation>Версія</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1011"/>
        <source>Agent Address</source>
        <translation>Адреса агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1016"/>
        <source>Agent Port</source>
        <translation>Порт агента</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1346"/>
        <source>&amp;Settings</source>
        <translation>&amp;Налаштування</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1353"/>
        <source>&amp;Language</source>
        <translation>&amp;Мова</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1358"/>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Закладки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1365"/>
        <source>Po&amp;lls</source>
        <translation>О&amp;питування</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1396"/>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Новий модуль MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1411"/>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Відкрити модуль MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1426"/>
        <source>&amp;Save</source>
        <translation>&amp;Зберегти</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1441"/>
        <source>Save &amp;As…</source>
        <translation>Зберегти &amp;як…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1456"/>
        <source>Export &amp;Traps…</source>
        <translation>Експорт &amp;пасток…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1501"/>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Про SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1512"/>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Перезавантажити індекс MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1515"/>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1518"/>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Повторно прочитати шляхи пошуку MIB і перебудувати дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1523"/>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Імпорт MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1526"/>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1529"/>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Скопіювати файли MIB постачальника до бібліотеки та завантажити їх</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1534"/>
        <source>MIB &amp;Library</source>
        <translation>&amp;Бібліотека MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1537"/>
        <source>List every indexed MIB module</source>
        <translation>Показати всі проіндексовані модулі MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1542"/>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Перевірити синтаксис</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1545"/>
        <source>Run the structural checks and list every finding</source>
        <translation>Виконати структурні перевірки та перелічити всі виявлені проблеми</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1550"/>
        <source>&amp;Format Document</source>
        <translation>&amp;Форматувати документ</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1553"/>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Переформатувати відступи модуля відповідно до RFC</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1562"/>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Перевірити синтаксис MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1565"/>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1570"/>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Видобути модуль MIB з RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1575"/>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Профілі агентів…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1580"/>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Дерево MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1585"/>
        <source>MIB M&amp;odules</source>
        <translation>&amp;Модулі MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1590"/>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1595"/>
        <source>&amp;Discovery</source>
        <translation>&amp;Виявлення</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1600"/>
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Приймач Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1605"/>
        <source>&amp;Log</source>
        <translation>&amp;Журнал</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1625"/>
        <source>&amp;Polls</source>
        <translation>&amp;Опитування</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1640"/>
        <source>E&amp;xpand All</source>
        <translation>&amp;Розгорнути все</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1645"/>
        <source>&amp;Collapse All</source>
        <translation>&amp;Згорнути все</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1650"/>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>Комбінації &amp;клавіш</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1660"/>
        <source>About &amp;Qt</source>
        <translation>Про &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1665"/>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Профілі &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1683"/>
        <source>&amp;Preferences…</source>
        <translation>&amp;Параметри…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1688"/>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Перейти до рядка…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1703"/>
        <source>Find in Results</source>
        <translation>Пошук у результатах</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1706"/>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1715"/>
        <source>&amp;Find…</source>
        <translation>&amp;Знайти…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1727"/>
        <source>&amp;Replace…</source>
        <translation>&amp;Замінити…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1735"/>
        <source>Find &amp;Next</source>
        <translation>Знайти &amp;далі</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1738"/>
        <source>Find Next</source>
        <translation>Знайти далі</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1749"/>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Кілька прив’язок змінних…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1757"/>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Зупинити обхід</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1047"/>
        <source>Trap content</source>
        <translation>Вміст Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1093"/>
        <source>Trap info</source>
        <translation>Інформація Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1129"/>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1167"/>
        <source>Enable SNMP stack logging</source>
        <translation>Увімкнути журналювання стека SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1180"/>
        <source>Logging levels</source>
        <translation>Рівні журналювання</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1201"/>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1214"/>
        <source>Warning</source>
        <translation>Попередження</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1227"/>
        <source>Event</source>
        <translation>Подія</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1240"/>
        <source>Info</source>
        <translation>Інформація</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1253"/>
        <source>Debug</source>
        <translation>Налагодження</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1303"/>
        <source>&amp;Edit</source>
        <translation>&amp;Редагувати</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1315"/>
        <source>&amp;View</source>
        <translation>&amp;Перегляд</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1329"/>
        <source>&amp;Operations</source>
        <translation>&amp;Операції</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1372"/>
        <source>&amp;Help</source>
        <translation>&amp;Довідка</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1334"/>
        <source>&amp;Tools</source>
        <translation>&amp;Інструменти</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1292"/>
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1399"/>
        <source>New</source>
        <translation>Створити</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1402"/>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1414"/>
        <source>Open</source>
        <translation>Відкрити</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1417"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1429"/>
        <source>Save</source>
        <translation>Зберегти</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1432"/>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1444"/>
        <source>Save As</source>
        <translation>Зберегти як</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1459"/>
        <source>Export Traps</source>
        <translation>Експорт пасток</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1471"/>
        <source>Export &amp;Query Results…</source>
        <translation>Експорт &amp;результатів запиту…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1474"/>
        <source>Export Query Results</source>
        <translation>Експорт результатів запиту</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1486"/>
        <source>E&amp;xit</source>
        <translation>В&amp;ихід</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1489"/>
        <source>Exit</source>
        <translation>Вихід</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1504"/>
        <source>About</source>
        <translation>Про програму</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1610"/>
        <source>&amp;Watches</source>
        <translation>&amp;Спостереження</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1615"/>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Додати цей OID до закладок…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1620"/>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Керувати закладками…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1630"/>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Створити опитування…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1635"/>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Керувати опитуваннями…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1655"/>
        <source>&amp;Manual</source>
        <translation>&amp;Посібник</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1670"/>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Симулятор агента SnmpB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1678"/>
        <source>Listen for &amp;Traps</source>
        <translation>Прослуховувати &amp;пастки</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1700"/>
        <source>Find in Res&amp;ults…</source>
        <translation>Знайти в &amp;результатах…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1730"/>
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1691"/>
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1718"/>
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1741"/>
        <source>Find next</source>
        <translation>Знайти далі</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1744"/>
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1760"/>
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="213"/>
        <source>SnmpB Manual</source>
        <translation>Посібник SnmpB</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="230"/>
        <source>Back</source>
        <translation>Назад</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="237"/>
        <source>Go back one page</source>
        <translation>Повернутися на одну сторінку</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="243"/>
        <source>Forward</source>
        <translation>Уперед</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="247"/>
        <source>Go forward one page</source>
        <translation>Перейти на одну сторінку вперед</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="307"/>
        <source>Contents</source>
        <translation>Зміст</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16"/>
        <source>Node</source>
        <translation>Вузол</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17"/>
        <source>Scalar</source>
        <translation>Скаляр</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18"/>
        <source>Table</source>
        <translation>Таблиця</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19"/>
        <source>Row</source>
        <translation>Рядок</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20"/>
        <source>Column</source>
        <translation>Стовпець</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21"/>
        <source>Notification</source>
        <translation>Сповіщення</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22"/>
        <source>Group</source>
        <translation>Група</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23"/>
        <source>Notification group</source>
        <translation>Група сповіщень</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24"/>
        <source>Compliance</source>
        <translation>Відповідність</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25"/>
        <source>Capabilities</source>
        <translation>Можливості</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26"/>
        <source>Module identity</source>
        <translation>Ідентичність модуля</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="37"/>
        <source>OBJECT-TYPE</source>
        <translation>OBJECT-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="38"/>
        <source>OBJECT-IDENTITY</source>
        <translation>OBJECT-IDENTITY</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="39"/>
        <source>MODULE-IDENTITY</source>
        <translation>MODULE-IDENTITY</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="40"/>
        <source>NOTIFICATION-TYPE</source>
        <translation>NOTIFICATION-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="41"/>
        <source>TRAP-TYPE</source>
        <translation>TRAP-TYPE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="42"/>
        <source>OBJECT-GROUP</source>
        <translation>OBJECT-GROUP</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="43"/>
        <source>NOTIFICATION-GROUP</source>
        <translation>NOTIFICATION-GROUP</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="44"/>
        <source>MODULE-COMPLIANCE</source>
        <translation>MODULE-COMPLIANCE</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="45"/>
        <source>AGENT-CAPABILITIES</source>
        <translation>AGENT-CAPABILITIES</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="46"/>
        <location filename="../mibdescribe.cpp" line="59"/>
        <source>OBJECT IDENTIFIER</source>
        <translation>OBJECT IDENTIFIER</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="57"/>
        <location filename="../mibdescribe.cpp" line="62"/>
        <source>INTEGER</source>
        <translation>INTEGER</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="58"/>
        <source>OCTET STRING</source>
        <translation>OCTET STRING</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="60"/>
        <source>Unsigned32</source>
        <translation>Unsigned32</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="61"/>
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="63"/>
        <source>BITS</source>
        <translation>BITS</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="96"/>
        <source>current</source>
        <translation>current</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97"/>
        <source>deprecated</source>
        <translation>deprecated</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98"/>
        <source>mandatory</source>
        <translation>mandatory</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99"/>
        <source>optional</source>
        <translation>optional</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100"/>
        <source>obsolete</source>
        <translation>obsolete</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <location filename="../mibeditor.cpp" line="414"/>
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="416"/>
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="667"/>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Відкрити файл MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="668"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не вдалося відкрити файл %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="688"/>
        <source>Open File</source>
        <translation>Відкрити файл</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="748"/>
        <location filename="../mibeditor.cpp" line="758"/>
        <location filename="../mibeditor.cpp" line="778"/>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Зберегти файл MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="799"/>
        <source>Error </source>
        <translation>Помилка </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="805"/>
        <source>Warning </source>
        <translation>Попередження </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="813"/>
        <source>Info </source>
        <translation>Інформація </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="827"/>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(рівень %1), рядок %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="32"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Файли MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="134"/>
        <location filename="../mibeditor.cpp" line="366"/>
        <source>MIB Editor</source>
        <translation>Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="180"/>
        <source>&amp;File</source>
        <translation>&amp;Файл</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="191"/>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="196"/>
        <source>&amp;Edit</source>
        <translation>&amp;Редагування</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="201"/>
        <source>&amp;Undo</source>
        <translation>&amp;Скасувати</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="205"/>
        <source>&amp;Redo</source>
        <translation>&amp;Повторити</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="211"/>
        <source>Cu&amp;t</source>
        <translation>Виріза&amp;ти</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="215"/>
        <source>&amp;Copy</source>
        <translation>&amp;Копіювати</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="219"/>
        <source>&amp;Paste</source>
        <translation>В&amp;ставити</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="241"/>
        <source>Toggle &amp;Comment</source>
        <translation>Перемкнути &amp;коментар</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="243"/>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Дублювати рядок</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="245"/>
        <source>De&amp;lete Line</source>
        <translation>Ви&amp;далити рядок</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="247"/>
        <source>Move Line &amp;Up</source>
        <translation>Перемістити рядок &amp;вгору</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="249"/>
        <source>Move Line Do&amp;wn</source>
        <translation>Перемістити рядок в&amp;низ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="251"/>
        <source>&amp;Indent</source>
        <translation>&amp;Збільшити відступ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="253"/>
        <source>Unin&amp;dent</source>
        <translation>Зменшити &amp;відступ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="267"/>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Доповнити символ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="272"/>
        <source>&amp;View</source>
        <translation>&amp;Вигляд</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="275"/>
        <source>Zoom &amp;In</source>
        <translation>Збільшити &amp;масштаб</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="276"/>
        <source>Zoom &amp;Out</source>
        <translation>Зменшити ма&amp;сштаб</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="277"/>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Скинути масштаб</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278"/>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Перенесення слів</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="288"/>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="342"/>
        <location filename="../mibeditor.cpp" line="362"/>
        <source>Untitled</source>
        <translation>Без назви</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="349"/>
        <source> [read-only]</source>
        <translation> [лише для читання]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="354"/>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Редактор MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="367"/>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 має незбережені зміни.

Зберегти їх перед закриттям?</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="590"/>
        <source>Replace All</source>
        <translation>Замінити все</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="591"/>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>«Замінити все» не працює у зворотному напрямку, якщо заміна містить шуканий текст: вона постійно знаходитиме щойно вставлений текст. Натомість шукайте вперед або використайте заміну, що не містить шуканого тексту.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="749"/>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 доступний лише для читання.

Натомість збережіть копію у свою колекцію MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="759"/>
        <location filename="../mibeditor.cpp" line="779"/>
        <source>Cannot save file %1: %2</source>
        <translation>Не вдалося зберегти файл %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="770"/>
        <source>Save As…</source>
        <translation>Зберегти як…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="823"/>
        <source>(level %1), line %2: %3</source>
        <translation>(рівень %1), рядок %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="841"/>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Спочатку збережіть модуль: перевірка зчитує файл з диска.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="851"/>
        <source>Starting MIB verification…</source>
        <translation>Початок перевірки MIB…</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="44"/>
        <source>The MIB verifier could not complete its check.</source>
        <translation>Засіб перевірки MIB не зміг завершити перевірку.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="53"/>
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>Засіб перевірки MIB повернув нечитабельний результат.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="67"/>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>Компілятор MIB не створив жодного модуля з цього файлу.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="861"/>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Перевірку завершено. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="862"/>
        <source>%n errors</source>
        <translation>
            <numerusform>%n помилка</numerusform>
            <numerusform>%n помилки</numerusform>
            <numerusform>%n помилок</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="863"/>
        <source>%n warnings</source>
        <translation>
            <numerusform>%n попередження</numerusform>
            <numerusform>%n попередження</numerusform>
            <numerusform>%n попереджень</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="864"/>
        <source>%n infos</source>
        <translation>
            <numerusform>%n інформаційне повідомлення</numerusform>
            <numerusform>%n інформаційні повідомлення</numerusform>
            <numerusform>%n інформаційних повідомлень</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="973"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1015"/>
        <source>Lint: no problems</source>
        <translation>Перевірка: немає проблем</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1016"/>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Структурні перевірки: фігурні дужки, рядки, IMPORTS, батьківські OID, значення ключових слів. «Перевірити MIB» запускає справжній компілятор для збереженого файлу.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1022"/>
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n примітка -- натисніть F7, щоб переглянути список.</numerusform>
            <numerusform>%n примітки -- натисніть F7, щоб переглянути список.</numerusform>
            <numerusform>%n приміток -- натисніть F7, щоб переглянути список.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1027"/>
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Перевірка: %n проблема</numerusform>
            <numerusform>Перевірка: %n проблеми</numerusform>
            <numerusform>Перевірка: %n проблем</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1037"/>
        <source>First: line %1 — %2</source>
        <translation>Перше: рядок %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1050"/>
        <source>Syntax check: no problems found.</source>
        <translation>Перевірка синтаксису: проблем не знайдено.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1052"/>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Лише структурні перевірки. «Перевірити MIB» компілює збережений файл за допомогою net-snmp для остаточної відповіді.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1067"/>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1072"/>
        <source>Warning</source>
        <translation>Попередження</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1076"/>
        <source>Info</source>
        <translation>Інфо</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1081"/>
        <source>%1, line %2: %3</source>
        <translation>%1, рядок %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1091"/>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>Помилок: %1, попереджень: %2, інфоповідомлень: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1136"/>
        <source>Open RFC file</source>
        <translation>Відкрити файл RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1137"/>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Файли RFC (*.txt);;Усі файлы (*.*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1144"/>
        <location filename="../mibeditor.cpp" line="1160"/>
        <location filename="../mibeditor.cpp" line="1168"/>
        <location filename="../mibeditor.cpp" line="1202"/>
        <location filename="../mibeditor.cpp" line="1218"/>
        <location filename="../mibeditor.cpp" line="1246"/>
        <location filename="../mibeditor.cpp" line="1373"/>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: Видобути MIB з RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1145"/>
        <source>Cannot read file %1: %2
</source>
        <translation>Не вдалося прочитати файл %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1156"/>
        <source>Select a destination folder for MIB modules</source>
        <translation>Виберіть папку призначення для модулів MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1161"/>
        <source>No directory selected. Aborting.
</source>
        <translation>Каталог не вибрано. Переривання.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1169"/>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Цей користувач не має прав на запис у каталог. Переривання.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1203"/>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Не вдалося створити файл %1: %2. Переривання.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1219"/>
        <source>The file %1 already exists.
</source>
        <translation>Файл %1 вже існує.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1221"/>
        <source>Overwrite</source>
        <translation>Перезаписати</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1223"/>
        <source>Skip</source>
        <translation>Пропустити</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1247"/>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Не вдалося створити файл %1: %2. Пропускаю.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1375"/>
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Видобуто %n модуль MIB. Створено такі модулі MIB: %1</numerusform>
            <numerusform>Видобуто %n модулі MIB. Створено такі модулі MIB: %1</numerusform>
            <numerusform>Видобуто %n модулів MIB. Створено такі модулі MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1393"/>
        <source>Line: %1, Col: %2</source>
        <translation>Рядок: %1, стовпець: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="46"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Файли MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="56"/>
        <source>Import MIB Files</source>
        <translation>Імпорт файлів MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="63"/>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Виберіть файли MIB, які надав постачальник. Для кожного файлу зчитується його оголошене ім’я модуля, він копіюється до вашої колекції MIB (або використовується на місці), індексується та компілюється. Про відсутні імпорти повідомляється до початку завантаження.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="75"/>
        <source>Add Files…</source>
        <translation>Додати файли…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="77"/>
        <source>Add Folder…</source>
        <translation>Додати папку…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="79"/>
        <source>Remove</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="87"/>
        <source>Where the files go:</source>
        <translation>Куди потрапляють файли:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="94"/>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Копіювати до моєї колекції MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="98"/>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Використовувати файли за їхнім розташуванням (додає їхню папку до шляху пошуку MIB)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="111"/>
        <source>Cancel</source>
        <translation>Скасувати</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113"/>
        <source>Import</source>
        <translation>Імпорт</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="133"/>
        <source>Add MIB Files</source>
        <translation>Додати файли MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="141"/>
        <source>Add MIB Folder</source>
        <translation>Додати папку MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="183"/>
        <source>Not a MIB file: %1</source>
        <translation>Не є файлом MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187"/>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="214"/>
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>Вибрано %n файл</numerusform>
            <numerusform>Вибрано %n файли</numerusform>
            <numerusform>Вибрано %n файлів</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="219"/>
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>Буде пропущено %n файл (не MIB)</numerusform>
            <numerusform>Буде пропущено %n файли (не MIB)</numerusform>
            <numerusform>Буде пропущено %n файлів (не MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="221"/>
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n модуль до імпорту</numerusform>
            <numerusform>%n модулі до імпорту</numerusform>
            <numerusform>%n модулів до імпорту</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="234"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="235"/>
        <source>skipped — %1</source>
        <translation>пропущено — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="250"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 уже існує у вашій колекції MIB.

Замінити його?</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="254"/>
        <source>Import MIB</source>
        <translation>Імпорт MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="266"/>
        <source>kept the copy already in the collection (%1)</source>
        <translation>залишено копію, яка вже є в колекції (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="286"/>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — не вдалося скопіювати до %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="287"/>
        <source>failed — cannot copy to %1</source>
        <translation>помилка — не вдалося скопіювати до %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="305"/>
        <source>imported as %1</source>
        <translation>імпортовано як %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="363"/>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 файл(ів) прочитано, %2 модул(ів) імпортовано, %3 не вдалося, %4 перекрито</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="373"/>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 файл(ів))</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="380"/>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Перекрито копією, розташованою раніше в шляху пошуку MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="399"/>
        <source>Import MIB — Result</source>
        <translation>Імпорт MIB — результат</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="453"/>
        <source>Missing Imports</source>
        <translation>Відсутні імпорти</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="413"/>
        <source>Copy</source>
        <translation>Копіювати</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="414"/>
        <source>Close</source>
        <translation>Закрити</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="455"/>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Ці модулі імпортовано, але їх немає в бібліотеці MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="457"/>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Модуль, що імпортує відсутній модуль, неможливо скомпілювати. Знайдіть файл постачальника, який його визначає, або проігноруйте це й завантажте модуль пізніше.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="461"/>
        <source>Locate…</source>
        <translation>Знайти…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="462"/>
        <source>Ignore</source>
        <translation>Ігнорувати</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="470"/>
        <source>Locate Missing MIB Modules</source>
        <translation>Пошук відсутніх модулів MIB</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="65"/>
        <source>Filter by module, file or path…</source>
        <translation>Фільтр за модулем, файлом або шляхом…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="68"/>
        <source>Loaded only</source>
        <translation>Лише завантажені</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>State</source>
        <translation>Стан</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Language</source>
        <translation>Мова</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Revision</source>
        <translation>Редакція</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="87"/>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="112"/>
        <source>New…</source>
        <translation>Створити…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="113"/>
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Створити новий модуль MIB у редакторі MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="114"/>
        <source>Import…</source>
        <translation>Імпортувати…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="115"/>
        <source>Add MIB files to the library</source>
        <translation>Додати файли MIB до бібліотеки</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="116"/>
        <source>Load</source>
        <translation>Завантажити</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="117"/>
        <source>Compile the module and load it again at every start</source>
        <translation>Скомпілювати модуль і завантажувати його знову під час кожного запуску</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="118"/>
        <source>Unload</source>
        <translation>Вивантажити</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="119"/>
        <source>Remove the module from the loaded set</source>
        <translation>Вилучити модуль із завантаженого набору</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120"/>
        <source>Edit</source>
        <translation>Редагувати</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="121"/>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Відкрити файл модуля в редакторі MIB</translation>
    </message>
    <message>
        <source>Reveal</source>
        <translation type="vanished">Показати</translation>
    </message>
    <message>
        <source>Show the file in the system file manager</source>
        <translation type="vanished">Показати файл у системному файловому менеджері</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="125"/>
        <source>Show in Folder</source>
        <translation>Показати у теці</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="126"/>
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Відкрити теку, що містить файл, у системному файловому менеджері</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="128"/>
        <source>Delete</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="129"/>
        <source>Move the file to the trash and unload the module</source>
        <translation>Перемістити файл до кошика та вивантажити модуль</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="198"/>
        <source>Error</source>
        <translation>Помилка</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="207"/>
        <source>Shadowed</source>
        <translation>Перекрито</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="212"/>
        <source>Not loaded</source>
        <translation>Не завантажено</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="217"/>
        <source>Loaded</source>
        <translation>Завантажено</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="222"/>
        <source>Loaded (dependency)</source>
        <translation>Завантажено (залежність)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="227"/>
        <source>Pending</source>
        <translation>Очікує</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="231"/>
        <source>Not a MIB</source>
        <translation>Не є MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="235"/>
        <source>Available</source>
        <translation>Доступно</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="274"/>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Не використовується: модуль уже визначено в %1, який стоїть раніше на шляху пошуку MIB.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="308"/>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 модулів проіндексовано, %2 завантажено, %3 з помилками</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="313"/>
        <source> · %1 shadowed</source>
        <translation> · %1 перекрито</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="315"/>
        <source> · %1 MIB paths</source>
        <translation> · MIB-шляхів: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="317"/>
        <source> · collection: %1</source>
        <translation> · колекція: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="320"/>
        <source>MIB collection: %1</source>
        <translation>Колекція MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="323"/>
        <source>%1 MIB search paths:</source>
        <translation>Шляхи пошуку MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="406"/>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Мова:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="408"/>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Остання редакція:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="409"/>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Розмір:&lt;/b&gt; %1 байтів</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="411"/>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Перекрито модулем:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(не використовується)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="414"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Помилка:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="416"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Не завантажено:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="436"/>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Відсутні імпорти: %1. Модуль не вдасться скомпілювати, доки їх немає в бібліотеці; скористайтеся «Імпорт», щоб їх додати.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="457"/>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Завантажте модуль, щоб прочитати його DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="496"/>
        <source>Edit MIB</source>
        <translation>Редагувати MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="497"/>
        <source>The file does not exist any more:
%1</source>
        <translation>Файл більше не існує:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="530"/>
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>Уже завантажено %n модуль під час кожного запуску.</numerusform>
            <numerusform>Уже завантажено %n модулі під час кожного запуску.</numerusform>
            <numerusform>Уже завантажено %n модулів під час кожного запуску.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="562"/>
        <source>%1 (required by %2)</source>
        <translation>%1 (потрібен для %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="568"/>
        <source>Unload MIB</source>
        <translation>Вивантажити MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="569"/>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Спершу вивантажте модулі, які його імпортують.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="618"/>
        <location filename="../miblibrary.cpp" line="647"/>
        <location filename="../miblibrary.cpp" line="669"/>
        <source>Delete MIB</source>
        <translation>Видалити MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="619"/>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Цих модулів немає у вашій колекції MIB, тому їхні файли залишаються без змін:

%1

Скористайтеся «Вивантажити», щоб припинити компіляцію модуля, або «Імпорт», щоб додати копію -- файл у вашій колекції перекриває вбудований файл із такою самою назвою модуля.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="637"/>
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Перемістити %n файл модуля у кошик?</numerusform>
            <numerusform>Перемістити %n файли модуля у кошик?</numerusform>
            <numerusform>Перемістити %n файлів модуля у кошик?</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="643"/>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Ці модулі імпортують те, що ви видаляєте:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="670"/>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Ці файли не вдалося перемістити до кошика:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="60"/>
        <source>line %1: %2</source>
        <translation>рядок %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="64"/>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ПОМИЛКА(%1) під час завантаження %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="478"/>
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Повторюю %n модуль перед рештою: компілятор читає його лише на новому дереві.</numerusform>
            <numerusform>Повторюю %n модулі перед рештою: компілятор читає їх лише на новому дереві.</numerusform>
            <numerusform>Повторюю %n модулів перед рештою: компілятор читає їх лише на новому дереві.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="554"/>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Жоден файл у шляхах пошуку MIB не визначає %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="556"/>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Компілятор MIB прочитав %1, але не створив для нього модуль. Цей MIB може потребувати іншої версії net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="560"/>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 більше немає на диску. Видаліть модуль або імпортуйте файл знову.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="564"/>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Помилка: `%1` не вдалося завантажити: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="703"/>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Невідомий OID %1
Спробувати завантажити модуль MIB %2, у якому визначено цей OID?</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="702"/>
        <source>SnmpB automatic MIB loading</source>
        <translation>Автоматичне завантаження MIB у SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="32"/>
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="44"/>
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Синтаксис:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="76"/>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Значення:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="226"/>
        <location filename="../mibselection.cpp" line="259"/>
        <source>MIB Operation</source>
        <translation>Операція з MIB</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="227"/>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Спочатку виберіть об’єкт у дереві MIB або рядок результату</translation>
    </message>
    <message>
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation type="vanished">%1 не є допустимим підідентифікатором OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="410"/>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Діапазон:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="413"/>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="423"/>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;УВАГА: об’єкт недоступний для запису!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="117"/>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Відкрити файл MIB</translation>
    </message>
    <message>
        <location filename="../mibtextedit.cpp" line="118"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Не вдалося відкрити файл %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="438"/>
        <source>Walk</source>
        <translation>Обхід</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="443"/>
        <location filename="../mibview.cpp" line="711"/>
        <source>Get</source>
        <translation>Отримати</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="445"/>
        <location filename="../mibview.cpp" line="454"/>
        <location filename="../mibview.cpp" line="463"/>
        <source>Prompt for Instance…</source>
        <translation>Запитати екземпляр…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="461"/>
        <location filename="../mibview.cpp" line="720"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="470"/>
        <source>Set…</source>
        <translation>Встановити…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="477"/>
        <source>Multiple Varbinds…</source>
        <translation>Кілька varbind…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="479"/>
        <source>Add to Watches</source>
        <translation>Додати до спостережень</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="484"/>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Закріпити екземпляр цього об’єкта у списку спостереження (скаляр читається одним GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="752"/>
        <source>Edit MIB File</source>
        <translation>Редагувати файл MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="753"/>
        <source>Show MIB File in Folder</source>
        <translation>Показати файл MIB у теці</translation>
    </message>
    <message>
        <source>Reveal MIB File</source>
        <translation type="vanished">Показати файл MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="448"/>
        <location filename="../mibview.cpp" line="457"/>
        <location filename="../mibview.cpp" line="466"/>
        <source>Select Instance</source>
        <translation>Вибір екземпляра</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="452"/>
        <location filename="../mibview.cpp" line="715"/>
        <source>Get Next</source>
        <translation>Отримати наступний</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="472"/>
        <source>Stop</source>
        <translation>Зупинити</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="474"/>
        <source>Table View</source>
        <translation>Табличний вигляд</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="697"/>
        <source>Operations</source>
        <translation>Операції</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="843"/>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Дерево перебудовано за %1 мс (%2 модулів скомпільовано за %3 мс).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216"/>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Адреса агента порожня. Введіть IP-адресу (наприклад, 192.0.2.10) або DNS-ім’я (наприклад, switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231"/>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>&quot;%1&quot; є допустимим DNS-ім’ям, але ця машина не може його розв’язати. Перевірте написання або введіть числову адресу (наприклад, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242"/>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Адреса агента містить пробіл. IP-адреса або DNS-ім’я не можуть містити пробілів.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248"/>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>Адреса агента містить &quot;/&quot;. Порт має окреме поле; вилучіть &quot;/&quot; і число після нього.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259"/>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>&quot;%1&quot; не є допустимою IPv4-адресою: кожна з чотирьох частин має бути числом від 0 до 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264"/>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>&quot;%1&quot; не є ні IP-адресою, ні DNS-ім’ям. DNS-ім’я складається з літер, цифр, дефісів і підкреслень, розділених крапками (наприклад, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="41"/>
        <location filename="../objectdetails.cpp" line="55"/>
        <source>Copy OID</source>
        <translation>Копіювати OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="42"/>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Копіювати числовий ідентифікатор об’єкта до буфера обміну</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="52"/>
        <source>Copied</source>
        <translation>Скопійовано</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="114"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="115"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="116"/>
        <source>Also defined by</source>
        <translation>Також визначено в</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="117"/>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118"/>
        <source>Base type</source>
        <translation>Базовий тип</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119"/>
        <source>Units</source>
        <translation>Одиниці</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120"/>
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121"/>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123"/>
        <source>Indexes</source>
        <translation>Індекси</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124"/>
        <source>Values</source>
        <translation>Значення</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="129"/>
        <source>Description</source>
        <translation>Опис</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="140"/>
        <source>Reference</source>
        <translation>Посилання</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="156"/>
        <source>Select an object in the MIB tree.</source>
        <translation>Виберіть об’єкт у дереві MIB.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="259"/>
        <source>(unnamed node)</source>
        <translation>(вузол без назви)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="311"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Походить із виразу INDEX рядка, якому належить цей стовпець.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="16"/>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — виберіть вузол дерева або рядок результату чи введіть OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="25"/>
        <source>OID to operate on</source>
        <translation>OID для виконання операції</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="27"/>
        <source>Get</source>
        <translation>Отримати</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28"/>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Виконати GET для екземпляра в полі OID (Enter)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="30"/>
        <source>Next</source>
        <translation>Далі</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31"/>
        <source>GETNEXT the OID in the field</source>
        <translation>Виконати GETNEXT для OID у полі</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="33"/>
        <source>Bulk</source>
        <translation>Пакетно</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34"/>
        <source>GETBULK the OID in the field</source>
        <translation>Виконати GETBULK для OID у полі</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="36"/>
        <source>Walk</source>
        <translation>Обхід</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37"/>
        <source>Walk every instance at or below the OID</source>
        <translation>Обійти всі екземпляри на рівні цього OID і нижче</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="39"/>
        <source>Set…</source>
        <translation>Встановити…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Відкрити редактор значень із урахуванням типу й надіслати SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="42"/>
        <source>Table</source>
        <translation>Таблиця</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43"/>
        <source>Show the MIB table that owns this OID</source>
        <translation>Показати таблицю MIB, до якої належить цей OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="45"/>
        <source>Stop</source>
        <translation>Зупинити</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46"/>
        <source>Stop the running walk (Esc)</source>
        <translation>Зупинити поточний обхід (Esc)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="49"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <location filename="../pollpanel.cpp" line="299"/>
        <source>&amp;New…</source>
        <translation>&amp;Створити…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="300"/>
        <source>Create a new poll</source>
        <translation>Створити нове опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="301"/>
        <source>&amp;Edit…</source>
        <translation>&amp;Редагувати…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="302"/>
        <source>Edit the selected poll</source>
        <translation>Редагувати вибране опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303"/>
        <location filename="../pollpanel.cpp" line="487"/>
        <location filename="../pollpanel.cpp" line="491"/>
        <source>&amp;Start</source>
        <translation>&amp;Запуск</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="304"/>
        <source>Run or pause the selected poll</source>
        <translation>Запустити або призупинити вибране опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="305"/>
        <source>&amp;Remove</source>
        <translation>&amp;Вилучити</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="306"/>
        <source>Delete the selected poll (Delete)</source>
        <translation>Видалити вибране опитування (Delete)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="307"/>
        <source>&amp;Export…</source>
        <translation>&amp;Експорт…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="308"/>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Записати вибірки даних вибраного опитування у файл CSV</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Interval</source>
        <translation>Інтервал</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="314"/>
        <location filename="../pollpanel.cpp" line="331"/>
        <source>Series</source>
        <translation>Ряди</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320"/>
        <source>Polls</source>
        <translation>Опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="331"/>
        <source>Current</source>
        <translation>Поточне</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Min</source>
        <translation>Мін.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Average</source>
        <translation>Середнє</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Max</source>
        <translation>Макс.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="345"/>
        <source>Poll statistics</source>
        <translation>Статистика опитувань</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="422"/>
        <source>No polls defined. Create one with New.</source>
        <translation>Опитувань не визначено. Створіть опитування за допомогою кнопки «Створити».</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="444"/>
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 опитувань відновлено з попереднього сеансу.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="487"/>
        <source>Sto&amp;p</source>
        <translation>Зупин&amp;ити</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505"/>
        <source>running</source>
        <translation>виконується</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505"/>
        <source>stopped</source>
        <translation>зупинено</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="506"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="530"/>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Профілю агента ще немає. Створіть його в розділі Інструменти → Профілі агентів, а потім створіть опитування.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="563"/>
        <source>Created poll %1 with %2 series.</source>
        <translation>Створено опитування %1 з %2 рядами.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="573"/>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Опитування не вибрано. Виберіть опитування, а потім відредагуйте його.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="608"/>
        <source>Saved poll %1.</source>
        <translation>Опитування %1 збережено.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="624"/>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Опитування %1 виконується; графік заповнюється кожні %2 с.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="630"/>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Опитування %1 зупинено. Його вибірки зберігаються до закриття програми.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="644"/>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Опитування не вибрано. Виберіть опитування, а потім видаліть його.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="655"/>
        <source>Removed poll %1.</source>
        <translation>Опитування %1 видалено.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="699"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Сеанс SNMP не готовий. Перевірте початкове повідомлення на вкладці «Журнал».</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="728"/>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Агент повернув значення, яке не є числом (%1). На графіку можна відображати лише Counter, Gauge, Integer і TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="830"/>
        <source>Total (all series)</source>
        <translation>Усього (усі ряди)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="849"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Time (UTC)</source>
        <translation>Час (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Poll</source>
        <translation>Опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="871"/>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="891"/>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 ще не має вибірок. Запустіть опитування й експортуйте після його виконання.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="902"/>
        <source>Export poll samples</source>
        <translation>Експорт вибірок опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="903"/>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Файли CSV (*.csv);;Усі файли (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="910"/>
        <source>Could not open %1: %2</source>
        <translation>Не вдалося відкрити %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="918"/>
        <source>Could not write %1: %2</source>
        <translation>Не вдалося записати %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="923"/>
        <source>Exported %1 samples to %2.</source>
        <translation>Експортовано %1 вибірок у %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22"/>
        <source>Preferences</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості транспорту&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92"/>
        <source>Protocol</source>
        <translation>Протокол</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113"/>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Увімкнути Internet Protocol v4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120"/>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Увімкнути Internet Protocol v6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165"/>
        <source>Automatic MIB loading on walk</source>
        <translation>Автоматичне завантаження MIB під час обходу</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="186"/>
        <source>Enable</source>
        <translation>Увімкнути</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193"/>
        <source>Enable and prompt for loading</source>
        <translation>Увімкнути та запитувати завантаження</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200"/>
        <source>Disable</source>
        <translation>Вимкнути</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="223"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості дерева MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="275"/>
        <source>Reset to defaults</source>
        <translation>Скинути до типових</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="286"/>
        <source>MIB Module Search Paths</source>
        <translation>Шляхи пошуку модулів MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="297"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості модулів&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304"/>
        <source>Delete</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="315"/>
        <source>Add</source>
        <translation>Додати</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="330"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Властивості пасток&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="353"/>
        <source>Trap listening ports</source>
        <translation>Порти прослуховування пасток</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="387"/>
        <source>IPv4 port number</source>
        <translation>Номер порту IPv4</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="411"/>
        <source>IPv6 port number</source>
        <translation>Номер порту IPv6</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425"/>
        <source>Display</source>
        <translation>Відображення</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="446"/>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Показувати ім’я хоста агента (розв’язання через DNS)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="453"/>
        <source>Always expand trap content bindings</source>
        <translation>Завжди розгортати прив’язки вмісту пастки</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="88"/>
        <source>Transport</source>
        <translation>Транспорт</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="90"/>
        <source>MIB Tree</source>
        <translation>Дерево MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="92"/>
        <source>Modules</source>
        <translation>Модулі</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="94"/>
        <source>Traps</source>
        <translation>Пастки</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="210"/>
        <source>Restart needed</source>
        <translation>Потрібен перезапуск</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="211"/>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Транспортний протокол SnmpB змінено.
Перезапустіть SnmpB, щоб зміни набули чинності.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="258"/>
        <source>MIB Paths</source>
        <translation>Шляхи MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="259"/>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Ці каталоги MIB не є повними шляхами:

%1

Скористайтеся «Додати», щоб вибрати каталог, або вкажіть повний шлях (наприклад, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="376"/>
        <source>Add MIB Directory</source>
        <translation>Додати каталог MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="409"/>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>На шляху пошуку має залишитися принаймні один каталог MIB. Не вдалося видалити.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="443"/>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Ваша колекція MIB. Сюди надходять імпортовані файли та збереження з редактора; вона завжди йде першою.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="408"/>
        <source>SnmpB warning</source>
        <translation>Попередження SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="518"/>
        <location filename="../preferences.cpp" line="532"/>
        <source>SnmpB error</source>
        <translation>Помилка SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="519"/>
        <location filename="../preferences.cpp" line="533"/>
        <source>Must enable at least one transport protocol.</source>
        <translation>Потрібно ввімкнути принаймні один транспортний протокол.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="129"/>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Браузер MIB, редактор і приймач пасток SNMP</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="133"/>
        <source>MIB module file to open in the editor</source>
        <translation>Файл модуля MIB для відкриття в редакторі</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="109"/>
        <source>cannot read file: %1</source>
        <translation>не вдалося прочитати файл: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="124"/>
        <source>not a MIB: file is too short</source>
        <translation>не є MIB: файл закороткий</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="125"/>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>не є MIB: немає &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344"/>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>&quot;%1 DEFINITIONS ::= BEGIN&quot; відсутнє: це не модуль MIB.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346"/>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352"/>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>Модуль не завершено: у кінці файлу відсутній &quot;END&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359"/>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Рядок у лапках не закрито. Усе після нього обробляється як текст.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391"/>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Непарна &quot;}&quot;: тут не відкрито жодної фігурної дужки.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402"/>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Непарна &quot;)&quot;: тут не відкрито жодної круглої дужки.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414"/>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Ця &quot;{&quot; не закривається. Звичайна причина — відсутнє призначення OID або зайва фігурна дужка в DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422"/>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Ця &quot;(&quot; не закривається.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431"/>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>У розділі IMPORTS відсутня завершальна &quot;;&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442"/>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Імпорт із &quot;%1&quot;, якого немає в бібліотеці MIB. Імпортуйте його, інакше модуль не скомпілюється.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474"/>
        <location filename="../miblint.cpp" line="510"/>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; уже визначено в рядку %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490"/>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>За домовленістю назви об&apos;єктів починаються з малої літери.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530"/>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Цей файл містить %1 оголошень MODULE-IDENTITY; модуль повинен мати рівно одне.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553"/>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; не визначено в цьому модулі й не імпортовано. Додайте його до розділу IMPORTS, інакше OID не вдасться розв&apos;язати.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564"/>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Цей OID ({%1 %2}) уже призначено в рядку %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має речення SYNTAX.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має речення STATUS.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE &quot;%1&quot; не має речення доступу (MAX-ACCESS у SMIv2, ACCESS у SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659"/>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; не є значенням доступу. Використовуйте одне з: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670"/>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; не є значенням STATUS. Використовуйте current, deprecated або obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684"/>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Завершальна кома перед &quot;}&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701"/>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Текст після &quot;END&quot;. Усе тут ігнорується компілятором.</translation>
    </message>
    <message>
        <source>the port is already in use by another process</source>
        <translation type="vanished">порт уже використовується іншим процесом</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have</source>
        <translation type="vanished">для порту потрібні привілеї, яких цей користувач не має</translation>
    </message>
    <message>
        <source>the address is not an address of this host</source>
        <translation type="vanished">ця адреса не є адресою цього хоста</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation type="vanished">для порту потрібні привілеї, яких цей користувач не має (порти нижче 1024)</translation>
    </message>
    <message>
        <source>socket error %1</source>
        <translation type="vanished">помилка сокета %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="49"/>
        <location filename="../bookmarks.cpp" line="335"/>
        <location filename="../bookmarks.cpp" line="359"/>
        <source>Bookmark This OID</source>
        <translation>Додати цей OID до закладок</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="53"/>
        <source>Bookmark name</source>
        <translation>Назва закладки</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="63"/>
        <source>Object identifier</source>
        <translation>Ідентифікатор об&apos;єкта</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="71"/>
        <source>Agent profile</source>
        <translation>Профіль агента</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="83"/>
        <source>Bookmark</source>
        <translation>Закладка</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="88"/>
        <location filename="../pollpanel.cpp" line="171"/>
        <source>&amp;Name</source>
        <translation>&amp;Назва</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="89"/>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="90"/>
        <source>A&amp;gent</source>
        <translation>А&amp;гент</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="127"/>
        <source>Manage Bookmarks</source>
        <translation>Керування закладками</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="131"/>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133"/>
        <source>Agent</source>
        <translation>Агент</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="141"/>
        <source>Bookmarks</source>
        <translation>Закладки</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="169"/>
        <source>&amp;Restore</source>
        <translation>&amp;Відновити</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="170"/>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Виберіть агента та об&apos;єкт цієї закладки в головному вікні</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="173"/>
        <location filename="../pollpanel.cpp" line="147"/>
        <source>&amp;Remove</source>
        <translation>&amp;Видалити</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="174"/>
        <source>Remove the selected bookmark from the list</source>
        <translation>Видалити вибрану закладку зі списку</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="305"/>
        <source>No bookmarks yet</source>
        <translation>Закладок ще немає</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="317"/>
        <source>%1 — agent %2</source>
        <translation>%1 — агент %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="320"/>
        <source>current</source>
        <translation>поточний</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="336"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Поле OID порожнє. Виберіть об’єкт у дереві MIB або рядок результату чи введіть OID, а потім знову додайте його до закладок.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12"/>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID порожній. Виберіть об’єкт або введіть OID, а потім знову додайте його до закладок.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19"/>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 уже додано до закладок як &quot;%2&quot; для цього агента. Видаліть цю закладку або виберіть іншого агента.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="88"/>
        <source>Edit Poll</source>
        <translation>Редагувати опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="89"/>
        <source>Create Poll</source>
        <translation>Створити опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="93"/>
        <source>Poll name</source>
        <translation>Назва опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="99"/>
        <source>Poll interval in seconds</source>
        <translation>Інтервал опитування в секундах</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="103"/>
        <source>Agents to poll</source>
        <translation>Агенти для опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="124"/>
        <source>Variables to poll</source>
        <translation>Змінні для опитування</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="133"/>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="134"/>
        <source>Object identifier to add</source>
        <translation>Ідентифікатор об’єкта для додавання</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142"/>
        <source>&amp;Add</source>
        <translation>&amp;Додати</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="143"/>
        <source>Add &amp;Current</source>
        <translation>Додати &amp;поточний</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="144"/>
        <source>Add the OID the address bar currently shows</source>
        <translation>Додати OID, який зараз показує адресний рядок</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="150"/>
        <source>Start immediately</source>
        <translation>Почати негайно</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="160"/>
        <source>Save</source>
        <translation>Зберегти</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172"/>
        <source>Inter&amp;val</source>
        <translation>Інтер&amp;вал</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173"/>
        <source>&amp;Agents</source>
        <translation>&amp;Агенти</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="174"/>
        <source>&amp;Variables</source>
        <translation>&amp;Змінні</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="258"/>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Поле OID порожнє. Спершу введіть OID або виберіть об’єкт у дереві MIB.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="266"/>
        <source>%1 is already in the variable list.</source>
        <translation>%1 уже є у списку змінних.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54"/>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Назва опитування порожня. Дайте опитуванню назву, яка описує, що воно відстежує.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61"/>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Опитування з назвою &quot;%1&quot; уже існує. Виберіть іншу назву.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68"/>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Інтервал має бути від 1 до 3600 секунд.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83"/>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>В опитуванні немає агента. Додайте принаймні один профіль агента для опитування.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86"/>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>В опитуванні немає змінної. Додайте принаймні один OID для опитування.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97"/>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 на %2 повторюється у списку змінних. Видаліть дублікат.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="40"/>
        <location filename="../usmprofile.cpp" line="100"/>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Тут немає доступного сховища облікових даних операційної системи, тому %1 зберігаються на диску як звичайний текст і доступні лише вашому обліковому запису. На комп’ютері з keyring або keychain вони зберігаються зашифрованими.</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1</source>
        <translation type="vanished">Не вдалося створити сеанс IPv4.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation type="vanished">Не вдалося створити сеанси IPv4 та IPv6.
%1
Переривання.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1</source>
        <translation type="vanished">Не вдалося створити сеанс IPv6.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation type="vanished">Не вдалося створити сеанс IPv4.
%1
Переривання.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation type="vanished">Не вдалося створити сеанс IPv6.
%1
Переривання.</translation>
    </message>
    <message>
        <source>No transport protocol enabled. Aborting.</source>
        <translation type="vanished">Не ввімкнено жодного транспортного протоколу. Переривання.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="189"/>
        <source>The agent rejected the request</source>
        <translation>Агент відхилив запит</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="221"/>
        <location filename="../vbview.cpp" line="225"/>
        <source>The agent rejected the request: %1</source>
        <translation>Агент відхилив запит: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271"/>
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>SNMPv1 не має підтверджених сповіщень; для inform потрібен v2c або v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296"/>
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>Корпоративний OID %1 не подано у числовому крапковому вигляді.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320"/>
        <source>The notification&apos;s mandatory varbinds could not be encoded.</source>
        <translation>Обов’язкові varbind сповіщення не вдалося закодувати.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339"/>
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>Varbind %1 = %2 не можна закодувати.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="76"/>
        <source>The USM user %1 could not be seeded into the engine&apos;s user table.</source>
        <translation>Не вдалося внести користувача USM %1 до таблиці користувачів рушія.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="90"/>
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>Не вдалося відкрити сеанс відправлення до %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="114"/>
        <source>the library refused the message: %1</source>
        <translation>бібліотека відхилила повідомлення: %1</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation type="vanished">Недійсна адреса або ім’я DNS: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="161"/>
        <source>The TLS transport requires SNMPv3</source>
        <translation>Транспорт TLS потребує SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="171"/>
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>Матеріали сертифіката TLS відсутні (cert: %1, trust: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="181"/>
        <source>The TLS transport needs a security name</source>
        <translation>Транспорту TLS потрібне ім&apos;я безпеки</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="190"/>
        <source>The TLS transport configuration could not be prepared</source>
        <translation>Не вдалося підготувати конфігурацію транспорту TLS</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="268"/>
        <source>No v3 user named %1 is seeded</source>
        <translation>Не додано початкового користувача v3 з іменем %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="274"/>
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>Цей рушій не може застосувати профіль v3 для %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="333"/>
        <source>The session to %1 could not be opened: %2</source>
        <translation>Не вдалося відкрити сеанс з %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="366"/>
        <location filename="../snmpengine_netsnmp.cpp" line="510"/>
        <source>The engine is not bound to a target</source>
        <translation>Рушій не прив’язано до цілі</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="373"/>
        <location filename="../snmpengine_netsnmp.cpp" line="517"/>
        <source>The request is not a command the engine can send</source>
        <translation>Запит не є командою, яку рушій може надіслати</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="432"/>
        <source>the agent reported: %1</source>
        <translation>агент повідомив: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="441"/>
        <source>Timeout: No Response from %1</source>
        <translation>Тайм-аут: немає відповіді від %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="652"/>
        <source>the boot counter entry is not a number</source>
        <translation>запис лічильника завантажень не є числом</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="717"/>
        <source>the user file could not be opened</source>
        <translation>не вдалося відкрити файл користувачів</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="764"/>
        <source>%1 user record(s) could not be seeded</source>
        <translation>%1 запис(ів) користувача не вдалося додати</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент за адресою %1:%2 не відповів на запит engine ID за RFC 5343:
%3

Або TLS-з’єднання так і не встановилося, або воно встановилося, але агент не відповідає на snmpEngineID.0. Перевірте, що агент обслуговує TLS на цьому порту і що він довіряє цьому клієнтському сертифікату; якщо обидві умови виконуються, введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation type="vanished">TLS-з’єднання з %1:%2 не вдалося до обміну engine ID:
%3

Перевірте, що агент приймає TLS на цьому порту і що він довіряє цьому клієнтському сертифікату.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Відповідь агента на запит engine ID не містила жодного varbind.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент відповів на запит engine ID значенням %1.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Агент повернув порожній engine ID.

Введіть engine ID агента в полі контексту SNMPv3 профілю.</translation>
    </message>
    <message>
        <source>This operation is not routed through the engine yet</source>
        <translation type="vanished">Ця операція ще не маршрутизується через рушій</translation>
    </message>
    <message>
        <source>Invalid trap listener specification: %1</source>
        <translation type="vanished">Недійсна специфікація слухача trap: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="597"/>
        <source>The trap receiver is not running</source>
        <translation>Приймач trap не запущено</translation>
    </message>
    <message>
        <source>No notification arrived from %1</source>
        <translation type="vanished">Від %1 не надійшло жодного сповіщення</translation>
    </message>
    <message>
        <source>the file has no entry for this installation</source>
        <translation type="vanished">у файлі немає запису для цієї інсталяції</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="667"/>
        <source>the file could not be opened</source>
        <translation>не вдалося відкрити файл</translation>
    </message>
    <message>
        <source>the stored engine ID is too long</source>
        <translation type="vanished">збережений engine ID задовгий</translation>
    </message>
    <message>
        <source>the file is damaged</source>
        <translation type="vanished">файл пошкоджено</translation>
    </message>
    <message>
        <source>the file could not be created (is the directory writable?)</source>
        <translation type="vanished">не вдалося створити файл (чи доступний каталог для запису?)</translation>
    </message>
    <message>
        <source>the new file could not be moved into place</source>
        <translation type="vanished">не вдалося перемістити новий файл на місце</translation>
    </message>
    <message>
        <source>status %1</source>
        <translation type="vanished">стан %1</translation>
    </message>
    <message>
        <source>The engine has no SNMPv3 user model</source>
        <translation type="vanished">Рушій не має моделі користувачів SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="166"/>
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>OID varbind %1 не має числової крапкової форми.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="210"/>
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>varbind IP-адреси %1 не містить чотирьох октетів.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="231"/>
        <source>The varbind %1 cannot be encoded.</source>
        <translation>varbind %1 неможливо закодувати.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="47"/>
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Запит %1: не вдалося закодувати відповідь v3</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="155"/>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Запит %1: датаграму не вдалося декодувати, відкинуто</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="170"/>
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Запит %1: відмовлено (v3 не обслуговується), відкинуто</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="181"/>
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Запит %1: відмовлено (невірне ім&apos;я спільноти), відкинуто</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="218"/>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Запит %1: непідтримуваний тип PDU %2, відкинуто</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="339"/>
        <source>Request %1: could not encode the answer</source>
        <translation>Запит %1: не вдалося закодувати відповідь</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="356"/>
        <source>Request %1: dropped on purpose</source>
        <translation>Запит %1: відкинуто навмисно</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="365"/>
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Запит %1: %2 відповів (%3 varbind-ів)</translation>
    </message>
    <message>
        <source>The trap listener %1 could not be bound: %2</source>
        <translation type="vanished">Не вдалося прив’язати слухач пасток %1: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="126"/>
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; порти нижче 1024 потребують прав адміністратора в Linux і macOS -- задайте інший порт пасток у Параметрах, наприклад, 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="130"/>
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>Не вдалося прив’язати слухач пасток %1: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="153"/>
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>Не вдалося відкрити слухач пасток %1: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="232"/>
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>Немає сповіщення від %1, що очікує підтвердження, для відповіді.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="70"/>
        <location filename="../querydetail.cpp" line="81"/>
        <source>Copy OID</source>
        <translation>Копіювати OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="71"/>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Копіювати числовий OID екземпляра до буфера обміну</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="79"/>
        <source>Copied</source>
        <translation>Скопійовано</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="142"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="143"/>
        <source>Instance</source>
        <translation>Екземпляр</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="144"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="145"/>
        <source>Also defined by</source>
        <translation>Також визначено в</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="146"/>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="147"/>
        <source>Base type</source>
        <translation>Базовий тип</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="148"/>
        <source>Access</source>
        <translation>Доступ</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="149"/>
        <source>Status</source>
        <translation>Стан</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="150"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="151"/>
        <source>Indexes</source>
        <translation>Індекси</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="152"/>
        <source>Units</source>
        <translation>Одиниці</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="153"/>
        <source>Values</source>
        <translation>Значення</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="154"/>
        <source>Reference</source>
        <translation>Посилання</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="160"/>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Цей OID не визначено жодним завантаженим модулем MIB. Завантажте модуль, який його оголошує, щоб переглянути його синтаксис, доступ і опис.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="170"/>
        <location filename="../querydetail.cpp" line="203"/>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="179"/>
        <source>Show hex</source>
        <translation>Показувати hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="180"/>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Показувати надіслані агентом байти як шістнадцятковий дамп замість відображеного тексту</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="205"/>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Значення, яке повернув цей агент, у формі, визначеній його синтаксисом</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="224"/>
        <source>Wire type</source>
        <translation>Тип у пакеті</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="228"/>
        <source>Description</source>
        <translation>Опис</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="247"/>
        <source>&amp;Get</source>
        <translation>&amp;Отримати</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="248"/>
        <source>Get &amp;Next</source>
        <translation>Отримати &amp;наступний</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="249"/>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Обхід піддерева</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="250"/>
        <source>&amp;Table View</source>
        <translation>&amp;Перегляд таблиці</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="251"/>
        <source>S&amp;et…</source>
        <translation>В&amp;становити…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="253"/>
        <source>Read this exact instance again (GET)</source>
        <translation>Прочитати цей самий екземпляр ще раз (GET)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="254"/>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Прочитати наступний екземпляр у дереві (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="255"/>
        <source>Walk every instance at or below this object</source>
        <translation>Обійти всі екземпляри на цьому об’єкті та нижче</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="256"/>
        <source>Open the MIB table this object belongs to</source>
        <translation>Відкрити MIB-таблицю, до якої належить цей об’єкт</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="257"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Відкрити редактор значень із урахуванням типу й надіслати SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="259"/>
        <source>Copy &amp;Value</source>
        <translation>Копіювати &amp;значення</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="260"/>
        <source>Copy &amp;Row</source>
        <translation>Копіювати &amp;рядок</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261"/>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="417"/>
        <source>(no MIB name)</source>
        <translation>(без назви MIB)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="431"/>
        <source>Unresolved object</source>
        <translation>Нерозв’язаний об’єкт</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="472"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Походить із клаузи INDEX рядка, до якого належить цей стовпець.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="487"/>
        <source>%1 byte(s)</source>
        <translation>%1 байт(ів)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="490"/>
        <source>%1 character(s)</source>
        <translation>%1 символ(ів)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="533"/>
        <source>This object is not part of a MIB table</source>
        <translation>Цей об’єкт не є частиною MIB-таблиці</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="534"/>
        <source>Open the table this object belongs to</source>
        <translation>Відкрити таблицю, до якої належить цей об’єкт</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="536"/>
        <source>%1 — Variable Binding</source>
        <translation>%1 — прив’язка змінної</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="581"/>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 байт(ів) вибрано з 0x%2</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="91"/>
        <source>raw: </source>
        <translation>необроблено: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="166"/>
        <source>Object</source>
        <translation>Об’єкт</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="168"/>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169"/>
        <source>Status</source>
        <translation>Статус</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="170"/>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="264"/>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="285"/>
        <source>Index instance %1</source>
        <translation>Екземпляр індексу %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="126"/>
        <source>Filter results by OID, name or value</source>
        <translation>Фільтрувати результати за OID, назвою або значенням</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="128"/>
        <source>Filter results</source>
        <translation>Фільтрувати результати</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="130"/>
        <source>Hide errors</source>
        <translation>Приховати помилки</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="131"/>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Приховати рядки, у яких стан повідомляє про виняток (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="134"/>
        <source>Copy</source>
        <translation>Копіювати</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="135"/>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Копіювати вибрані рядки як текст із розділенням табуляцією (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="137"/>
        <source>Copy all</source>
        <translation>Копіювати все</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="138"/>
        <source>Copy every visible row, with a header line</source>
        <translation>Копіювати всі видимі рядки з рядком заголовка</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="140"/>
        <source>Export CSV</source>
        <translation>Експортувати CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="141"/>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Записати видимі рядки у файл CSV (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="274"/>
        <source>Query results</source>
        <translation>Результати запиту</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="275"/>
        <source>Table view result</source>
        <translation>Результат у табличному вигляді</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="277"/>
        <source>No query has been run yet</source>
        <translation>Запит ще не виконувався</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="487"/>
        <source>%1 of %2 rows</source>
        <translation>%1 з %2 рядків</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671"/>
        <source>Export Query Results</source>
        <translation>Експортувати результати запиту</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671"/>
        <source>CSV files (*.csv)</source>
        <translation>Файли CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="679"/>
        <location filename="../queryview.cpp" line="687"/>
        <source>Could not write %1: %2</source>
        <translation>Не вдалося записати %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="692"/>
        <source>Exported %1 rows to %2</source>
        <translation>Експортовано %1 рядків у файл %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="738"/>
        <source>Show Details…</source>
        <translation>Показати подробиці…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="740"/>
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="741"/>
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="742"/>
        <source>Walk Subtree</source>
        <translation>Walk Subtree</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="743"/>
        <source>Table View</source>
        <translation>Табличний вигляд</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="745"/>
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="746"/>
        <source>Add to Watches</source>
        <translation>Додати до спостережень</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="750"/>
        <source>Copy Cell</source>
        <translation>Копіювати комірку</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="751"/>
        <source>Copy Row</source>
        <translation>Копіювати рядок</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="753"/>
        <source>Copy All Rows</source>
        <translation>Копіювати всі рядки</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16"/>
        <source>Replace Text</source>
        <translation>Замінити текст</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39"/>
        <source>R&amp;eplace:</source>
        <translation>&amp;Замінити:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52"/>
        <source>&amp;Find:</source>
        <translation>&amp;Знайти:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99"/>
        <source>Options</source>
        <translation>Параметри</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120"/>
        <source>&amp;Whole words only</source>
        <translation>&amp;Лише цілі слова</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127"/>
        <source>Case &amp;sensitive</source>
        <translation>З урахуванням &amp;регістру</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134"/>
        <source>Search &amp;backward</source>
        <translation>Шукати &amp;назад</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175"/>
        <source>&amp;Replace</source>
        <translation>&amp;Замінити</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165"/>
        <source>Find &amp;Next</source>
        <translation>Знайти &amp;далі</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196"/>
        <source>Replace &amp;All</source>
        <translation>Замінити &amp;все</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186"/>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="99"/>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 поза діапазоном, дозволеним для цього типу (%2). Введіть значення між ними або іменоване значення.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104"/>
        <source> The type is %1.</source>
        <translation> Тип — %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130"/>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 перевищує діапазон TimeTicks. Лічильник зберігає соті частки секунди, від 0 до 4294967295 -- приблизно 497 днів -- тому довшу тривалість установити неможливо.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139"/>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Після 0x має бути парна кількість шістнадцяткових цифр, наприклад 0x00a1ff. Звичайний текст також приймається й надсилається як його байти UTF-8.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="243"/>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 не є іменованим значенням цього типу. Іменовані значення: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="250"/>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 і %2 позначають різні значення. Введіть лише мітку, лише число або виправте число в дужках.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="284"/>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 не є іменованим значенням цього типу. Іменовані значення: %2. Звичайне число також приймається.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="298"/>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 не є невід’ємним числом. Лічильники зростають: введіть значення від 0 до 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="312"/>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 не є цілим числом. Введіть число або іменоване значення у формі &quot;назва (число)&quot;.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="375"/>
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="378"/>
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="381"/>
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="389"/>
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>%1 не є значенням 64-бітного лічильника. Введіть число від 0 до 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="430"/>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 не є тривалістю. Введіть у формі, яку показує ця програма (наприклад, &quot;14d 06:56:07.89&quot; або &quot;7.89&quot;), або безпосередньо кількість сотих секунди.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="537"/>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 завелике. Ця форма приймає номери бітів до 1023, а MIB не дає назв бітам після кількох десятків; довше значення вводьте як шістнадцяткове (наприклад, 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="550"/>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 не є назвою біта цього типу. Іменовані біти: %2. Також приймаються номери бітів і 0x-шістнадцяткові значення.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER. Введіть його в точковій числовій формі (наприклад, 1.3.6.1.2.1.1.5.0); стовпець raw рядка результату має саме такий вигляд.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="626"/>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 не має чотирьох байтів. IPv4-адреса складається з чотирьох байтів: введіть її в точковій формі (192.0.2.10) або вкажіть рівно чотири шістнадцяткові байти (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="639"/>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 не є IPv4-адресою. Введіть її в точковій формі (наприклад, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="646"/>
        <source>This syntax cannot be set.</source>
        <translation>Цей синтаксис не можна задати.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="658"/>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID порожній. Введіть його в точковій числовій формі (наприклад, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="663"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER. Введіть його в точковій числовій формі (наприклад, 1.3.6.1.2.1.1.5.0); допускається щонайбільше 128 дуг.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="673"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: дуга %2 не є числом. Введіть його в точковій числовій формі (наприклад, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="682"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: дуга %2 не вміщується в беззнаковий підідентифікатор.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="690"/>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: для %2 друга дуга не перевищує 39 (RFC 2578, розділ 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="696"/>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 не є значенням OBJECT IDENTIFIER: перша дуга не перевищує 2 (RFC 2578, розділ 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="96"/>
        <location filename="../snmpb.cpp" line="106"/>
        <source>Unable to drop root privileges: %1</source>
        <translation>Не вдалося скинути привілеї root: %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="119"/>
        <location filename="../snmpb.cpp" line="139"/>
        <location filename="../snmpb.cpp" line="650"/>
        <location filename="../snmpb.cpp" line="713"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="451"/>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Початкове завантаження MIB завершено за %1 мс. Вкладка «Журнал» повідомляє, на що витрачався час під час кожного завантаження (компіляція чи побудова дерева).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="485"/>
        <source>MIB Explorer</source>
        <translation>Провідник MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="532"/>
        <source>Query Results</source>
        <translation>Результати запитів</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="533"/>
        <source>Watches</source>
        <translation>Спостереження</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="534"/>
        <source>Polls</source>
        <translation>Опитування</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="535"/>
        <source>Trap Receiver</source>
        <translation>Приймач пасток</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="536"/>
        <source>Log</source>
        <translation>Журнал</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="537"/>
        <source>Discovery</source>
        <translation>Виявлення</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="538"/>
        <source>MIB Library</source>
        <translation>Бібліотека MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="644"/>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Не вдалося зберегти налаштування: %1 недоступний для запису.

Профілі, шляхи MIB і розкладку вікон буде втрачено після виходу SnmpB. Виправте дозволи цього каталогу або спрямуйте XDG_CONFIG_HOME на каталог, який належить вам.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="714"/>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Перемкнути мову інтерфейсу на %1? Програма перезапуститься.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="768"/>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Агент закладки &quot;%1&quot; більше не існує; наразі вибраний агент залишиться активним. Додайте профіль повторно або відредагуйте закладку.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="784"/>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>OID %1 із закладки не вказує на об’єкт у завантажених модулях MIB. Завантажте його модуль або перевірте закладку.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1028"/>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Переглядач SNMP MIB, редактор MIB і приймач пасток.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторські права&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (оригінальний автор)&lt;br&gt;Домашня сторінка проєкту: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Оригінальний проєкт: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реалізовані стандарти&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфіденційність USM — AES, RFC 3826&lt;br&gt;Автентифікація USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP через TCP — RFC 3430&lt;br&gt;SNMP через TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Виявлення engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — це модель контролю доступу на боці агента, і її не реалізує програма керування.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Зібрано з&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP-рушій і компілятор MIB) — &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Ліцензія&lt;/b&gt;&lt;br&gt;Ця програма є вільним програмним забезпеченням: ви можете поширювати її та/або змінювати її на умовах GNU General Public License, опублікованої Фондом вільного програмного забезпечення, версії 2 цієї Ліцензії або (за вашим вибором) будь-якої пізнішої версії.&lt;br&gt;Ця програма поширюється з надією, що вона буде корисною, але БЕЗ БУДЬ-ЯКИХ ГАРАНТІЙ; навіть без неявної гарантії КОМЕРЦІЙНОЇ ПРИДАТНОСТІ чи ПРИДАТНОСТІ ДЛЯ ПЕВНОЇ МЕТИ. Див. GNU General Public License для докладнішої інформації: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Джерело&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation type="vanished">&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Переглядач MIB для SNMP, редактор MIB і приймач трапів.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Авторське право&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&apos;mailto:nikos.toutou@protonmail.com&apos;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&apos;mailto:snmpb1@gmail.com&apos;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (первісний автор)&lt;br&gt;Домашня сторінка проєкту: &lt;a href=&apos;https://github.com/nt74-labs/snmpb&apos;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Оригінальний проєкт: &lt;a href=&apos;https://sourceforge.net/projects/snmpb/&apos;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Реалізовані стандарти&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Конфіденційність USM — AES, RFC 3826&lt;br&gt;Автентифікація USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP через TCP — RFC 3430&lt;br&gt;SNMP через TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Виявлення engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) — це модель контролю доступу на боці агента, і вона не реалізується застосунком керування.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Створено з використанням&lt;/b&gt;&lt;br&gt;net-snmp %2 — &lt;a href=&apos;https://www.net-snmp.org&apos;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&apos;https://www.openssl.org&apos;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — компілятор MIB&lt;br&gt;Qt %6 — &lt;a href=&apos;https://www.qt.io&apos;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Ліцензія&lt;/b&gt;&lt;br&gt;Ця програма є вільним програмним забезпеченням: ви можете поширювати її та/або змінювати її на умовах GNU General Public License, опублікованої Free Software Foundation, версії 2 Ліцензії або (за вашим вибором) будь-якої пізнішої версії.&lt;br&gt;Ця програма поширюється в надії, що вона буде корисною, але БЕЗ БУДЬ-ЯКИХ ГАРАНТІЙ; навіть без непрямої гарантії ПРИДАТНОСТІ ДО ПРОДАЖУ або ПРИДАТНОСТІ ДЛЯ ПЕВНОЇ МЕТИ. Докладніше див. у GNU General Public License: &lt;a href=&apos;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&apos;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Джерельний код&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1086"/>
        <source>About SnmpB</source>
        <translation>Про SnmpB</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="38"/>
        <source>Poll graph</source>
        <translation>Графік опитування</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="39"/>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Ще немає зразків. Діаграма заповнюватиметься під час опитування.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62"/>
        <source>%1 is not set.</source>
        <translation>%1 не задано.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67"/>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 має бути абсолютним шляхом: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74"/>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 не має містити &quot;..&quot;: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82"/>
        <source>%1 does not exist: %2</source>
        <translation>%1 не існує: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87"/>
        <source>%1 is not a directory: %2</source>
        <translation>%1 не є каталогом: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92"/>
        <source>%1 is not a file: %2</source>
        <translation>%1 не є файлом: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114"/>
        <source>cannot read the certificate: %1</source>
        <translation>не вдалося прочитати сертифікат: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121"/>
        <source>not a PEM certificate: %1</source>
        <translation>не є сертифікатом PEM: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133"/>
        <source>cannot read the private key: %1</source>
        <translation>не вдалося прочитати закритий ключ: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="238"/>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Ім’я безпеки TLS порожнє. Агент виводить його з клієнтського сертифіката, і за ним перевіряється контроль доступу.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="245"/>
        <source>Unsupported minimum TLS version.</source>
        <translation>Непідтримувана мінімальна версія TLS.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="282"/>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Закритий ключ не належить сертифікату: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="290"/>
        <source>The client certificate is not valid yet: %1</source>
        <translation>Клієнтський сертифікат ще не чинний: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="297"/>
        <source>The client certificate has expired: %1</source>
        <translation>Термін дії клієнтського сертифіката минув: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="310"/>
        <source>Cannot allocate the trust store.</source>
        <translation>Не вдалося виділити сховище довіри.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="321"/>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Сховище довіри не містить придатних сертифікатів CA (для каталогу виконайте c_rehash): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="336"/>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Закріплений відбиток має бути дайджестом SHA-256 (64 шістнадцяткові цифри).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="262"/>
        <source>Trap log (%1)</source>
        <translation>Журнал пасток (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="529"/>
        <source>Export All Traps…</source>
        <translation>Експортувати всі пастки…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="530"/>
        <source>Export Selected Traps…</source>
        <translation>Експортувати вибрані пастки…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="533"/>
        <source>Clear Log</source>
        <translation>Очистити журнал</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="559"/>
        <location filename="../trap.cpp" line="572"/>
        <location filename="../trap.cpp" line="592"/>
        <location filename="../trap.cpp" line="641"/>
        <source>Export traps</source>
        <translation>Експорт пасток</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="560"/>
        <source>There is no trap to export.</source>
        <translation>Немає пасток для експорту.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="564"/>
        <source>CSV file (*.csv)</source>
        <translation>Файл CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="565"/>
        <source>JSON file (*.json)</source>
        <translation>Файл JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="593"/>
        <location filename="../trap.cpp" line="642"/>
        <source>Cannot write %1: %2</source>
        <translation>Не вдалося записати %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="92"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Ім’я:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="96"/>
        <location filename="../trap.cpp" line="126"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="101"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Одиниці:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="106"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Модуль:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="112"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Посилання:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="114"/>
        <location filename="../trap.cpp" line="120"/>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="118"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Опис:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="134"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Підприємство:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="136"/>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="143"/>
        <source>Community: %1</source>
        <translation>Спільнота: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="155"/>
        <source>Bindings (%1)</source>
        <translation>Прив&apos;язки (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <source>Cannot listen on %1: %2</source>
        <translation type="vanished">Не вдалося відкрити прослуховування на %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22"/>
        <source>SNMPv3 USM Profiles</source>
        <translation>Профілі USM SNMPv3</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72"/>
        <source>Security</source>
        <translation>Безпека</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101"/>
        <location filename="../usmprofile.ui" line="147"/>
        <source>None</source>
        <translation>Немає</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="185"/>
        <source>Privacy Protocol</source>
        <translation>Протокол конфіденційності</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="196"/>
        <source>Authentication Password</source>
        <translation>Пароль автентифікації</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="207"/>
        <source>Authentication Protocol</source>
        <translation>Протокол автентифікації</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="218"/>
        <source>Privacy Password</source>
        <translation>Пароль конфіденційності</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="232"/>
        <source>User</source>
        <translation>Користувач</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="260"/>
        <source>Security User Name</source>
        <translation>Ім&apos;я користувача безпеки</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="606"/>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Парольна фраза коротша за 8 октетів (мінімум RFC 3414; вона обчислюється з її байтів UTF-8, а не-ASCII-символи займають більше одного байта кожен).</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="612"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <location filename="../usmprofile.cpp" line="138"/>
        <source>&amp;New USM profile</source>
        <translation>&amp;Новий профіль USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="140"/>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Видалити профіль USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="268"/>
        <source>USM users</source>
        <translation>Користувачі USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="277"/>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB не зміг зберегти користувачів USM: не вдалося звернутися до сховища облікових даних операційної системи, наприклад через те, що сховище ключів заблоковане. Нічого не записано; користувачі на диску не змінилися.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="423"/>
        <source>Actions</source>
        <translation>Дії</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16"/>
        <source>Multiple Variable Bindings</source>
        <translation>Кілька прив&apos;язок змінних</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22"/>
        <source>Binding Operation</source>
        <translation>Операція прив&apos;язки</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106"/>
        <source>&amp;Close</source>
        <translation>&amp;Закрити</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123"/>
        <source>SNMP Operation</source>
        <translation>Операція SNMP</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28"/>
        <source>&amp;New</source>
        <translation>&amp;Створити</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42"/>
        <source>&amp;Edit</source>
        <translation>&amp;Редагувати</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56"/>
        <source>&amp;Delete</source>
        <translation>&amp;Видалити</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67"/>
        <source>Delete A&amp;ll</source>
        <translation>Видалити &amp;все</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81"/>
        <source>Move &amp;Up</source>
        <translation>Перемістити &amp;вгору</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95"/>
        <source>Move Do&amp;wn</source>
        <translation>Перемістити в&amp;низ</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="129"/>
        <source>&amp;Get</source>
        <translation>&amp;GET</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="140"/>
        <source>Get &amp;Next</source>
        <translation>GET &amp;NEXT</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="151"/>
        <source>Get &amp;Bulk</source>
        <translation>GET &amp;BULK</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="162"/>
        <source>&amp;Set</source>
        <translation>&amp;SET</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="189"/>
        <source>Name</source>
        <translation>Назва</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199"/>
        <source>Syntax</source>
        <translation>Синтаксис</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204"/>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="74"/>
        <location filename="../varbindsdialog.cpp" line="118"/>
        <source>New VarBind</source>
        <translation>Нова прив&apos;язка змінної</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152"/>
        <location filename="../varbindsdialog.cpp" line="158"/>
        <source>Edit VarBind</source>
        <translation>Редагувати прив&apos;язку змінної</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="153"/>
        <source>Select a single variable binding</source>
        <translation>Виберіть одну прив&apos;язку змінної</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49"/>
        <source>changed</source>
        <translation>змінено</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="82"/>
        <source>previous: %1</source>
        <translation>попередній: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="116"/>
        <source>Object</source>
        <translation>Об&apos;єкт</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="118"/>
        <source>Value</source>
        <translation>Значення</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="119"/>
        <source>Status</source>
        <translation>Стан</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="120"/>
        <source>Changed</source>
        <translation>Змінено</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="28"/>
        <source>Add Current</source>
        <translation>Додати поточний</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="29"/>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Закріпити OID, що зараз показаний в адресному рядку</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="30"/>
        <source>Add watch</source>
        <translation>Додати спостереження</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32"/>
        <source>Remove</source>
        <translation>Видалити</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33"/>
        <source>Remove the selected watch (Delete)</source>
        <translation>Видалити вибране спостереження (Delete)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="34"/>
        <source>Remove watch</source>
        <translation>Видалити спостереження</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36"/>
        <source>Refresh</source>
        <translation>Оновити</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="38"/>
        <source>Query every watch against the currently selected agent</source>
        <translation>Опитати всі спостереження на поточному вибраному агенті</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39"/>
        <source>Refresh watches</source>
        <translation>Оновити спостереження</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="62"/>
        <source>Watches</source>
        <translation>Спостереження</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="154"/>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Ще немає закріплених спостережень. Додайте одне з адресного рядка.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="176"/>
        <source>%1 watches restored from the previous session.</source>
        <translation>Відновлено %1 спостережень із попереднього сеансу.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="185"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Поле OID порожнє. Виберіть об&apos;єкт у дереві MIB або рядок результату чи введіть OID, потім додайте спостереження знову.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="198"/>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 уже закріплено. Спостереження відповідає на питання один раз, а не двічі.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="204"/>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Закріплено %1. Натисніть «Оновити», щоб опитати його.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="214"/>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Немає що оновлювати. Спершу додайте спостереження.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="221"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Сеанс SNMP не готовий. Перевірте початкове повідомлення на вкладці «Журнал», потім оновіть ще раз.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="275"/>
        <source>%1 answered</source>
        <translation>%1: відповідь отримано</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="276"/>
        <source>%1 failed</source>
        <translation>%1: помилка</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="277"/>
        <source>%1 changed</source>
        <translation>%1: змінено</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="279"/>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 не опитано: запит не вдався, а решта спостережень спрямовані до того самого агента.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="281"/>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Оновлено %1 спостережень: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="282"/>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="301"/>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Не вибрано жодного спостереження. Клацніть або перейдіть стрілками на рядок, потім видаліть його.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="310"/>
        <source>Removed the watch for %1.</source>
        <translation>Видалено спостереження для %1.</translation>
    </message>
</context>
</TS>
