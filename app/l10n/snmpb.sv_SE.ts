<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sv_SE">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="255"/>
        <location filename="../agent.cpp" line="256"/>
        <source>not listening</source>
        <translation>lyssnar inte</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="257"/>
        <source>reception disabled: %1</source>
        <translation>mottagning inaktiverad: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="259"/>
        <source>listening on %1</source>
        <translation>lyssnar på %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="280"/>
        <location filename="../agent.cpp" line="281"/>
        <source>Rejected</source>
        <translation>Avvisad</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="282"/>
        <source>Unknown</source>
        <translation>Okänd</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="293"/>
        <source>Notification rejected: %1</source>
        <translation>Avisering avvisad: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="392"/>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>SNMPv3-motorns booträknare kunde inte läsas från %1:
%2.

SNMPv3-förfrågningar fungerar fortfarande; räknaren börjar från noll, så en agent som kommer ihåg denna klient kan svara NotInTimeWindow tills den har lärts in på nytt.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="401"/>
        <location filename="../agent.cpp" line="419"/>
        <location filename="../agent.cpp" line="430"/>
        <location filename="../agent.cpp" line="787"/>
        <location filename="../agent.cpp" line="2083"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="411"/>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>SNMPv3-motorns booträknare kunde inte skrivas till %1:
%2.

Korrigera behörigheterna för den katalogen. Utan räknaren kan en agent avvisa denna klients förfrågningar som återuppspelningar efter en omstart.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="424"/>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>SNMPv3-meddelandebehandlingsmodellen kunde inte skapas: %1.

SNMPv1 och v2c påverkas inte; SNMPv3-förfrågningar misslyckas tills detta har åtgärdats.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="449"/>
        <location filename="../agent.cpp" line="463"/>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>USM-användarfilen %1 kunde inte läsas in (%2). SNMPv3-förfrågningar misslyckas med Unknown SecurityName tills användarna har angetts på nytt.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="807"/>
        <location filename="../agent.cpp" line="2084"/>
        <location filename="../agent.cpp" line="2319"/>
        <source>The OID of this request is not valid: %1</source>
        <translation>Ogiltig OID för denna förfrågan: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="817"/>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>TLS-profilen &quot;%1&quot; kräver SNMPv3 (TSM). Välj SNMPv3 för denna agent.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="852"/>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>TLS-inställningarna för profilen &quot;%1&quot; kan inte användas: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="969"/>
        <source>Could not send the %1 request: %2</source>
        <translation>Det gick inte att skicka %1-begäran: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1856"/>
        <location filename="../agent.cpp" line="2113"/>
        <source>Query started</source>
        <translation>Förfrågan startad</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1894"/>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Slutfört: 1 anrop, 1 objekt – ett enda objekt utan något under det, så GET användes.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1453"/>
        <source>The response contained no variable bindings</source>
        <translation>Svaret innehöll inga variabelbindningar</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1666"/>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID ökar inte: genomgången stoppades vid %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1708"/>
        <location filename="../agent.cpp" line="2512"/>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Stoppad efter %1 anrop, %2 objekt</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1710"/>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Slutfört: %1 anrop, %2 objekt</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="714"/>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Förfrågan skapades inte: den aktuella agentprofilen kan inte användas (se meddelandet som just visades).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="736"/>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Agentprofilen &quot;%1&quot; finns inte längre. Lägg till den igen eller ta bort den här serien från pollningen.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="882"/>
        <source>The agent did not answer: %1</source>
        <translation>Agenten svarade inte: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="896"/>
        <source>The agent refused the request: %1</source>
        <translation>Agenten avvisade förfrågan: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="919"/>
        <source>End of MIB View</source>
        <translation>Slut på MIB-vyn</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1104"/>
        <source>INFORM not answered: %1</source>
        <translation>INFORM besvarades inte: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1797"/>
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/s, %5 s</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1804"/>
        <source> - large result, Esc stops it</source>
        <translation> - stort resultat, Esc avbryter</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2526"/>
        <location filename="../agent.cpp" line="3140"/>
        <source>Could not open %1: %2</source>
        <translation>Kunde inte öppna %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2775"/>
        <source>Could not read the table: could not send %1</source>
        <translation>Det gick inte att läsa tabellen: det gick inte att skicka %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3057"/>
        <source>Collecting</source>
        <translation>Samlar in</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3058"/>
        <source>rows</source>
        <translation>rader</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3092"/>
        <location filename="../agent.cpp" line="3128"/>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Stoppad efter %1 anrop, %2 rader</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1299"/>
        <location filename="../agent.cpp" line="1311"/>
        <location filename="../agent.cpp" line="1334"/>
        <source>Loading %1…</source>
        <translation>Läser in %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1408"/>
        <location filename="../agent.cpp" line="2744"/>
        <source>Transport error: %1</source>
        <translation>Transportfel: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1587"/>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>inget på eller under %1; agentens nästa objekt är %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1617"/>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 är noden för en skalär; dess instans är %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1621"/>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 är en %2-nod, inte en instans; använd Get Next, Bulk eller Walk för att nå instanserna under den</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1626"/>
        <source>table</source>
        <translation>tabell</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1628"/>
        <source>table column</source>
        <translation>tabellkolumn</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1629"/>
        <source>group</source>
        <translation>grupp</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1676"/>
        <source>Walking</source>
        <translation>Går igenom</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1677"/>
        <source>objects</source>
        <translation>objekt</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1699"/>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Klart: 0 objekt: agenten returnerade inget på eller under %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1701"/>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Klart: 0 objekt: %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1717"/>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 dubbletter av OID har slagits samman</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1521"/>
        <source>Set finished: %1 object(s)</source>
        <translation>Set slutfört: %1 objekt</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1523"/>
        <source>Set failed: %1</source>
        <translation>Set misslyckades: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2592"/>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Avbryter: markeringen är inte en tabell eller en rad</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2607"/>
        <source>Aborting: the table has no row</source>
        <translation>Avbryter: tabellen har ingen rad</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2649"/>
        <source>Instance</source>
        <translation>Instans</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2658"/>
        <source>Collecting table objects…</source>
        <translation>Samlar in tabellobjekt…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2884"/>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID ökar inte: agenten returnerade %1 igen</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2978"/>
        <location filename="../agent.cpp" line="3014"/>
        <source>not available</source>
        <translation>inte tillgänglig</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2963"/>
        <source>Could not read the table: %1</source>
        <translation>Kunde inte läsa tabellen: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1393"/>
        <location filename="../agent.cpp" line="2735"/>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Timeout: inget svar från %1 efter %2s x %3 återförsök</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1412"/>
        <location filename="../agent.cpp" line="2746"/>
        <source>No response received: %1</source>
        <translation>Inget svar mottaget: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3086"/>
        <source>Finished: %1 row(s)</source>
        <translation>Klart: %1 rad(er)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3171"/>
        <source>Could not send the group locator request</source>
        <translation>Kunde inte skicka grupplokaliseringsbegäran</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3227"/>
        <source>Select the table instance to query</source>
        <translation>Välj tabellinstansen som ska frågas</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3350"/>
        <source>Type the table instance to query</source>
        <translation>Ange tabellinstansen som ska frågas</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3357"/>
        <source>Type an Instance</source>
        <translation>Ange en instans</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="913"/>
        <location filename="../agent.cpp" line="1508"/>
        <location filename="../agent.cpp" line="1599"/>
        <source>No Such Object</source>
        <translation>Inget sådant objekt</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="916"/>
        <location filename="../agent.cpp" line="1510"/>
        <location filename="../agent.cpp" line="1601"/>
        <source>No Such Instance</source>
        <translation>Ingen sådan instans</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3234"/>
        <source>Select Instance</source>
        <translation>Välj instans</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2294"/>
        <source>Another operation is already running.</source>
        <translation>En annan åtgärd pågår redan.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2360"/>
        <location filename="../agent.cpp" line="2400"/>
        <source>Snapshot stopped.</source>
        <translation>Ögonblicksbilden stoppades.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2407"/>
        <source>Snapshot failed.</source>
        <translation>Ögonblicksbilden misslyckades.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2559"/>
        <source>Could not send to %1: %2</source>
        <translation>Kunde inte skicka till %1: %2</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94"/>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115"/>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136"/>
        <source>Target SNMP Agent</source>
        <translation>SNMP-målagent</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157"/>
        <source>Address/hostname</source>
        <translation>Adress/värdnamn</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182"/>
        <source>Agent Port</source>
        <translation>Agentport</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231"/>
        <source>Timeout and Retries</source>
        <translation>Timeout och återförsök</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252"/>
        <location filename="../agentsimulator.cpp" line="429"/>
        <source>Timeout (sec)</source>
        <translation>Timeout (s)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263"/>
        <location filename="../agentsimulator.cpp" line="435"/>
        <source>Retries</source>
        <translation>Återförsök</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303"/>
        <source>Select the SNMP version to use</source>
        <translation>Välj SNMP-version att använda</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306"/>
        <source>Supported SNMP Version</source>
        <translation>SNMP-version som stöds</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424"/>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Community-strängar som är specifika för SNMPv1/v2c kan anges här</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427"/>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Community-strängar</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="461"/>
        <source>Read community</source>
        <translation>Läs-community</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="485"/>
        <source>Write community</source>
        <translation>Skriv-community</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22"/>
        <source>SNMP Agent Profiles</source>
        <translation>SNMP-agentprofiler</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193"/>
        <source>Transport</source>
        <translation>Transport</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196"/>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP är SNMP-standard. TCP specificeras i RFC 3430, för agenter som inte tar emot datagram (eller som en brandvägg bara släpper igenom som ström).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206"/>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) eller TLS över TCP (RFC 6353). TLS kräver SNMPv3 med Transport Security Model (TSM); fälten för USM-användare används inte.</translation>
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
        <translation> s</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="369"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Allmänna egenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="448"/>
        <source>The community string for GET, GETNEXT, GETBULK and WALK requests. Most agents ship with &quot;public&quot; as their read community.</source>
        <translation>Community-strängen för GET-, GETNEXT-, GETBULK- och WALK-begäranden. De flesta agenter levereras med &quot;public&quot; som läs-community.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="472"/>
        <source>The community string for SET requests. Devices commonly separate it from the read community; the usual default is &quot;private&quot;. A SET sent with the read community is silently dropped by most agents and shows up as a timeout.</source>
        <translation>Community-strängen för SET-begäranden. Enheter skiljer den ofta från läs-communityn; det vanliga standardvärdet är &quot;private&quot;. En SET med läs-communityn släpps tyst av de flesta agenter och visar sig som en timeout.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="499"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Egenskaper för SNMPv1/v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="554"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK-egenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="561"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="602"/>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Non-repeaters</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="612"/>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Max repetitioner</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="657"/>
        <source>SNMPv3 context</source>
        <translation>SNMPv3-kontext</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="688"/>
        <source>Context Name</source>
        <translation>Kontextnamn</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="699"/>
        <source>Context Engine ID</source>
        <translation>Kontext-engine-ID</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="716"/>
        <source>SNMPv3 user (USM)</source>
        <translation>SNMPv3-användare (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="737"/>
        <source>Security Level</source>
        <translation>Säkerhetsnivå</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="748"/>
        <source>Security Name</source>
        <translation>Säkerhetsnamn</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="760"/>
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="765"/>
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="770"/>
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="784"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Egenskaper för SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="826"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS-egenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="833"/>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS är SNMPv3 med Transport Security Model (RFC 5591): certifikatet styrker identiteten, så ingen USM-användare används. Säkerhetsnamnet nedan måste matcha det som agenten härleder från detta klientcertifikat (net-snmp: certSecName; SNMP4J: certifikatmappningen). Sökvägar måste vara absoluta.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="843"/>
        <source>Client certificate</source>
        <translation>Klientcertifikat</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="864"/>
        <source>Certificate (PEM)</source>
        <translation>Certifikat (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="877"/>
        <location filename="../agentprofile.ui" line="903"/>
        <location filename="../agentprofile.ui" line="946"/>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="880"/>
        <location filename="../agentprofile.ui" line="883"/>
        <source>Choose the TLS certificate file</source>
        <translation>Välj TLS-certifikatfil</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="890"/>
        <source>Private key (PEM)</source>
        <translation>Privat nyckel (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="906"/>
        <location filename="../agentprofile.ui" line="909"/>
        <source>Choose the TLS private key file</source>
        <translation>Välj fil för TLS-privat nyckel</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="916"/>
        <source>Key passphrase</source>
        <translation>Lösenfras för nyckel</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="933"/>
        <source>Trust store (CA)</source>
        <translation>Förtroendelager (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="949"/>
        <location filename="../agentprofile.ui" line="952"/>
        <source>Choose the TLS trust store (CA) file</source>
        <translation>Välj fil för TLS-förtroendelager (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="959"/>
        <source>Security name (TSM)</source>
        <translation>Säkerhetsnamn (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="979"/>
        <source>Server verification</source>
        <translation>Serververifiering</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1000"/>
        <source>Expected server identity</source>
        <translation>Förväntad serveridentitet</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1010"/>
        <source>profile address when empty</source>
        <translation>profilens adress när fältet är tomt</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1020"/>
        <source>Minimum TLS version</source>
        <translation>Lägsta TLS-version</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1031"/>
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1036"/>
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1044"/>
        <source>Verify the server certificate identity</source>
        <translation>Verifiera servercertifikatets identitet</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1054"/>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Fastlåst SHA-256-fingeravtryck</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1064"/>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>valfritt; AA:BB:… eller 64 hexadecimala siffror</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1112"/>
        <location filename="../agentprofile.cpp" line="1137"/>
        <location filename="../agentprofile.cpp" line="1170"/>
        <source>SnmpB error</source>
        <translation>SnmpB-fel</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1113"/>
        <location filename="../agentprofile.cpp" line="1138"/>
        <location filename="../agentprofile.cpp" line="1171"/>
        <source>At least one protocol must be selected
</source>
        <translation>Minst ett protokoll måste väljas
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1492"/>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Community-namnet får inte vara tomt (RFC 3584 begränsar det till 1..255 oktetter).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1495"/>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>Community-namnet är längre än 255 byte i överföringen (RFC 3584:s gräns; tecken utanför ASCII tar mer än en byte vardera).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1500"/>
        <location filename="../agentprofile.cpp" line="1621"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1610"/>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Context engine ID måste bestå av ett jämnt antal hexadecimala siffror (till exempel 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1615"/>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Context engine ID avkodas till %1 oktetter, men RFC 3411 begränsar snmpEngineID till 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="226"/>
        <source>&amp;New agent profile</source>
        <translation>&amp;Ny agentprofil</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="229"/>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Ta bort agentprofil</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="256"/>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net); separate multiple addresses with commas for an address group</source>
        <translation>IP-adress, IPv6-literal ([::1]) eller DNS-namn (switch-01.example.net); separera flera adresser med kommatecken för en adressgrupp</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="464"/>
        <source>agent profiles</source>
        <translation>agentprofiler</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="474"/>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB kunde inte spara agentprofilerna: operativsystemets lagring av autentiseringsuppgifter kunde inte nås, till exempel därför att nyckelringen är låst. Ingenting skrevs; profilerna på disken är oförändrade.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="537"/>
        <source>Agent profile</source>
        <translation>Agentprofil</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="547"/>
        <source>TLS profile</source>
        <translation>TLS-profil</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="548"/>
        <location filename="../agentprofile.cpp" line="1040"/>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>Profilen &quot;%1&quot; kan inte användas ännu:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="772"/>
        <source>Select the TLS client certificate</source>
        <translation>Välj TLS-klientcertifikatet</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="773"/>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>PEM-filer (*.pem *.crt *.cer);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="780"/>
        <source>Select the TLS client private key</source>
        <translation>Välj TLS-klientens privata nyckel</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="781"/>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>PEM-filer (*.pem *.key);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="788"/>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Välj TLS-förtroendearkiv (en CA-fil eller ange en katalog)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="789"/>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>PEM-filer (*.pem *.crt);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="794"/>
        <source>Actions</source>
        <translation>Åtgärder</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1025"/>
        <source>(unnamed profile)</source>
        <translation>(namnlös profil)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1048"/>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Profilen &quot;%1&quot; har en ogiltig port &quot;%2&quot;.

En port är ett tal mellan 1 och 65535: SNMP använder 161 för förfrågningar och 162 för notifieringar.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="113"/>
        <source>SnmpB Agent Simulator</source>
        <translation>SnmpB agentsimulator</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="121"/>
        <source>Table rows</source>
        <translation>Tabellrader</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128"/>
        <location filename="../agentsimulator.cpp" line="132"/>
        <location filename="../agentsimulator.cpp" line="457"/>
        <location filename="../agentsimulator.cpp" line="461"/>
        <source> ms</source>
        <translation> ms</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="143"/>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Svarsgräns för GETBULK (varbinds)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="167"/>
        <source>Listen on UDP</source>
        <translation>Lyssna på UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="169"/>
        <source>Listen on TCP</source>
        <translation>Lyssna på TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="171"/>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Lyssna på TLS (SNMP över TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="183"/>
        <source>Transports</source>
        <translation>Transportprotokoll</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="190"/>
        <source>TLS port</source>
        <translation>TLS-port</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="200"/>
        <location filename="../agentsimulator.cpp" line="214"/>
        <location filename="../agentsimulator.cpp" line="229"/>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="201"/>
        <source>PEM certificate file</source>
        <translation>PEM-certifikatfil</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206"/>
        <source>Server certificate (PEM)</source>
        <translation>Servercertifikat (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211"/>
        <source>Server certificate</source>
        <translation>Servercertifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215"/>
        <source>PEM private key file</source>
        <translation>PEM-privatnyckelfil</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="220"/>
        <source>Server private key (PEM)</source>
        <translation>Serverprivatnyckel (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="225"/>
        <source>Server key</source>
        <translation>Servernyckel</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226"/>
        <source>Key passphrase</source>
        <translation>Nyckelns lösenfras</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="230"/>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>PEM-CA-paket som används för att verifiera klientcertifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="236"/>
        <source>Client CA bundle (PEM)</source>
        <translation>Klient-CA-paket (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="241"/>
        <source>Client CA bundle</source>
        <translation>Klient-CA-paket</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="243"/>
        <source>Require a client certificate</source>
        <translation>Kräv ett klientcertifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="247"/>
        <location filename="../agentsimulator.cpp" line="395"/>
        <source>Community</source>
        <translation>Community</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="276"/>
        <location filename="../agentsimulator.cpp" line="472"/>
        <source>never</source>
        <translation>aldrig</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="277"/>
        <source>Drop every Nth request</source>
        <translation>Tappa var N:te begäran</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278"/>
        <source>Send only half of each answer</source>
        <translation>Skicka endast halva varje svar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="287"/>
        <source>Trap hooks</source>
        <translation>Trap-krokar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="280"/>
        <source>Trap on GET</source>
        <translation>Trap vid GET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="281"/>
        <source>Trap on SET</source>
        <translation>Trap vid SET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1134"/>
        <source>Hook: trap on %1 sent</source>
        <translation>Krok: trap vid %1 skickad</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1109"/>
        <location filename="../agentsimulator.cpp" line="1118"/>
        <location filename="../agentsimulator.cpp" line="1125"/>
        <location filename="../agentsimulator.cpp" line="1131"/>
        <source>Hook: trap on %1 failed: %2</source>
        <translation>Krok: trap vid %1 misslyckades: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="279"/>
        <source>Faults</source>
        <translation>Fel</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="302"/>
        <source>Close</source>
        <translation>Stäng</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="309"/>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Om du stänger det här fönstret stoppas agenten och portarna frigörs.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="370"/>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="397"/>
        <source>USM user</source>
        <translation>USM-användare</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="399"/>
        <source>noAuthNoPriv</source>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="400"/>
        <source>authNoPriv</source>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="401"/>
        <source>authPriv</source>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="402"/>
        <source>Security level</source>
        <translation>Säkerhetsnivå</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="404"/>
        <source>coldStart</source>
        <translation>coldStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="405"/>
        <source>warmStart</source>
        <translation>warmStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="406"/>
        <source>linkDown</source>
        <translation>linkDown</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="407"/>
        <source>linkUp</source>
        <translation>linkUp</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="408"/>
        <source>authenticationFailure</source>
        <translation>authenticationFailure</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="409"/>
        <source>egpNeighborLoss</source>
        <translation>egpNeighborLoss</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="410"/>
        <source>Custom</source>
        <translation>Anpassad</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="411"/>
        <source>Notification</source>
        <translation>Avisering</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="413"/>
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>Numerisk punktseparerad OID, eller ett namn från de inlästa MIB:erna.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="415"/>
        <source>Trap OID</source>
        <translation>Trap-OID</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="418"/>
        <source>Specific code (v1 custom)</source>
        <translation>Specifik kod (v1 anpassad)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="420"/>
        <source>empty: the library&apos;s default enterprise</source>
        <translation>tom: bibliotekets standard-enterprise</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="422"/>
        <source>Enterprise OID (v1)</source>
        <translation>Enterprise-OID (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="423"/>
        <source>Request acknowledgement (inform)</source>
        <translation>Begäran om bekräftelse (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="442"/>
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>En varbind per rad, OID=typ:värde. Typer: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. OID:et är numeriskt eller ett namn från de inlästa MIB:erna.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="447"/>
        <source>Payload varbinds</source>
        <translation>Varbinds i nyttolasten</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="451"/>
        <source>Count</source>
        <translation>Antal</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="137"/>
        <location filename="../agentsimulator.cpp" line="466"/>
        <source>to</source>
        <translation>till</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="139"/>
        <source>Answer delay range</source>
        <translation>Svarsfördröjningsintervall</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="160"/>
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="163"/>
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="165"/>
        <source>Ports</source>
        <translation>Portar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="181"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="207"/>
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Certifikat (*.pem *.crt *.cer);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221"/>
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Privata nycklar (*.pem *.key);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="237"/>
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Certifikatpaket (*.pem *.crt *.cer);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="359"/>
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="364"/>
        <source>Destination</source>
        <translation>Destination</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="468"/>
        <source>Notification delay range</source>
        <translation>Aviseringsfördröjningsintervall</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="473"/>
        <source>Drop every Nth notification</source>
        <translation>Hoppa över var N:te notifikation</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="474"/>
        <location filename="../agentsimulator.cpp" line="1374"/>
        <location filename="../agentsimulator.cpp" line="1460"/>
        <source>Send</source>
        <translation>Skicka</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="479"/>
        <source>Sends traps</source>
        <translation>Skickar traps</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="537"/>
        <source>Answers queries</source>
        <translation>Svarar på förfrågningar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="626"/>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Lyssnar inte: community får inte vara tomt (RFC 3584 begränsar det till 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="634"/>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Lyssnar inte: community är %1 byte på tråden, över RFC 3584:s 255 (tecken utanför ASCII räknas som mer än en byte vardera).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="696"/>
        <source>udp port %1</source>
        <translation>udp-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="697"/>
        <source>udp port %1: %2</source>
        <translation>udp-port %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="701"/>
        <source>tcp port %1</source>
        <translation>tcp-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702"/>
        <source>tcp port %1: %2</source>
        <translation>tcp-port %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="707"/>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>tls-port %1: TCP och TLS är båda TCP-baserade och kan inte dela den här porten; ge en av dem en annan port</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="712"/>
        <source>tls port %1</source>
        <translation>tls-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="713"/>
        <source>tls port %1: %2</source>
        <translation>tls-port %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="718"/>
        <source>udp6 port %1</source>
        <translation>udp6-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="719"/>
        <source>udp6 port %1: %2</source>
        <translation>udp6-port%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="723"/>
        <source>tcp6 port %1</source>
        <translation>tcp6-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="724"/>
        <source>tcp6 port %1: %2</source>
        <translation>tcp6-port%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="732"/>
        <source>tls6 port %1</source>
        <translation>tls6-port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="733"/>
        <source>tls6 port %1: %2</source>
        <translation>tls6-port%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="742"/>
        <source>Not listening: no transport is enabled.</source>
        <translation>Lyssnar inte: ingen transport är aktiverad.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="756"/>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>Lyssnar på %1, community &quot;%2&quot;</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="761"/>
        <source>Listening on %1</source>
        <translation>Lyssnar på %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="763"/>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Kan inte lyssna på udp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="766"/>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Kan inte lyssna på tcp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="769"/>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Kan inte lyssna på tls:%1: porten används av TCP-lyssnaren</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="804"/>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Lyssnar inte: dialogen är stängd; portarna har frigjorts.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="825"/>
        <source>certificate file not readable</source>
        <translation>certifikatfilen kan inte läsas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="828"/>
        <source>certificate is not a valid PEM certificate</source>
        <translation>certifikatet är inte ett giltigt PEM-certifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="832"/>
        <source>key file not readable</source>
        <translation>nyckelfilen kan inte läsas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="844"/>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>nyckeln är inte en läsbar PEM-nyckel (fel lösenfras?)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="854"/>
        <source>client CA file not readable</source>
        <translation>klientens CA-fil kan inte läsas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="857"/>
        <source>client CA file holds no PEM certificates</source>
        <translation>klientens CA-fil innehåller inga PEM-certifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="867"/>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>en CA-bunt för klienter krävs för att verifiera klientcertifikat</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="875"/>
        <source>TLS listening on port %1</source>
        <translation>TLS lyssnar på port %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="896"/>
        <source>TLS connection from %1:%2</source>
        <translation>TLS-anslutning från %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="906"/>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="939"/>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Förfrågningar: %1, besvarade: %2, kasserade: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1007"/>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: felaktig BER-header, anslutningen stängd</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1009"/>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: inte ett SNMP-meddelande (tagg %1, längd %2), anslutningen stängd</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1213"/>
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Trap-OID %1 är varken numerisk punktnotation eller ett namn i de inlästa MIB:erna.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1223"/>
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Enterprise-OID %1 är varken numerisk punktnotation eller ett namn i de inlästa MIB:erna.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1246"/>
        <source>The USM user %1 is not in the application&apos;s user table (USM Profiles).</source>
        <translation>USM-användaren %1 finns inte i programmets användartabell (USM-profiler).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1287"/>
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>Nyttolast-raden %1 är inte OID=typ:värde.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1297"/>
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Nyttolast-OID %1 är varken numerisk punktnotation eller ett namn i de inlästa MIB:erna.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1354"/>
        <source>Inform request %1 acknowledged</source>
        <translation>Inform-begäran %1 bekräftad</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1357"/>
        <source>Inform request %1 timed out</source>
        <translation>Inform-begäran %1 tog timeout</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1360"/>
        <source>Inform request %1 could not be sent</source>
        <translation>Inform-begäran %1 kunde inte skickas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1383"/>
        <source>Cannot send: %1</source>
        <translation>Kan inte skicka: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1391"/>
        <source>Stop</source>
        <translation>Stoppa</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1401"/>
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Burst avslutad: %1 skickade, %2 förkastade av %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1412"/>
        <source>Notification %1: dropped on purpose</source>
        <translation>Notifikation %1: medvetet förkastad</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1425"/>
        <source>Notification %1: could not be built: %2</source>
        <translation>Notifikation %1: kunde inte skapas: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1427"/>
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Burst avbruten efter %1 skickade, %2 förkastade</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1434"/>
        <source>Notification %1: send failed: %2</source>
        <translation>Notifikation %1: sändning misslyckades: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1440"/>
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Notifikation %1 av %2: %3 skickad till %4:%5</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="112"/>
        <source>SNMP Trap Sender</source>
        <translation>SNMP-trapsändare</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386"/>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Saved presets</source>
        <translation>Sparade förval</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="372"/>
        <source>Saved presets do not store the community or passphrases.</source>
        <translation>Sparade förval lagrar inte community eller lösenfraser.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Preset name</source>
        <translation>Namn på förval</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="313"/>
        <source>Run Scenario…</source>
        <translation>Kör scenario…</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316"/>
        <source>Run a deterministic simulator scenario JSON</source>
        <translation>Kör ett deterministiskt JSON-scenario för simulatorn</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319"/>
        <source>Select Simulator Scenario</source>
        <translation>Välj simulatorscenario</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320"/>
        <source>Scenario JSON (*.json)</source>
        <translation>Scenario JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323"/>
        <source>Running scenario %1</source>
        <translation>Kör scenario %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="331"/>
        <source>Could not start scenario: %1</source>
        <translation>Kunde inte starta scenariot: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339"/>
        <source>Scenario timed out.</source>
        <translation>Scenariot tog för lång tid.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="345"/>
        <source>Scenario finished with status %1</source>
        <translation>Scenariot avslutades med status %1</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="107"/>
        <source>Expand</source>
        <translation>Expandera</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="110"/>
        <source>Collapse</source>
        <translation>Fäll ihop</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="113"/>
        <source>Find</source>
        <translation>Sök</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="469"/>
        <source>Operations</source>
        <translation>Operationer</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="503"/>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Lägg till agent(er) i profillistan</translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1325"/>
        <source>Aborted: %n device(s) found</source>
        <translation>
            <numerusform>Avbrutet: %n enhet hittades</numerusform>
            <numerusform>Avbrutet: %n enheter hittades</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1326"/>
        <source>Finished: %n device(s) found</source>
        <translation>
            <numerusform>Slutfört: %n enhet hittades</numerusform>
            <numerusform>Slutfört: %n enheter hittades</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1328"/>
        <source>; %1 of %2 passes not sent (see Log)</source>
        <translation>; %1 av %2 omgångar skickades inte (se loggen)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1342"/>
        <source>Actions</source>
        <translation>Åtgärder</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1423"/>
        <source>Agent profile</source>
        <translation>Agentprofil</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1424"/>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Välj en giltig agentprofil innan du startar en upptäcktskörning</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1473"/>
        <source>&quot;From&quot; address</source>
        <translation>&quot;Från&quot;-adress</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1474"/>
        <location filename="../discovery.cpp" line="1487"/>
        <source>Invalid Address: %1</source>
        <translation>Ogiltig adress: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1486"/>
        <source>&quot;To&quot; address</source>
        <translation>&quot;Till&quot;-adress</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1501"/>
        <source>IP version mismatch</source>
        <translation>IP-versionen matchar inte</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1502"/>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>IP-adressversionen matchar inte: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1515"/>
        <location filename="../discovery.cpp" line="1541"/>
        <source>IP transport</source>
        <translation>IP-transport</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1516"/>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>IPv4-adress angiven men transporten är otillgänglig (se menyn Alternativ-&gt;Inställningar-&gt;Transport)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1530"/>
        <location filename="../discovery.cpp" line="1568"/>
        <source>Invalid address range</source>
        <translation>Ogiltigt adressintervall</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1531"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>&apos;Till-adress&apos; måste vara större än &apos;Från-adress&apos;</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1542"/>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>IPv6-adress har angetts men transporten är inte tillgänglig (se menyn Alternativ-&gt;Inställningar-&gt;Transport)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1569"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>&apos;Till adress&apos; måste vara större än &apos;Från adress&apos;, med ett intervall på högst 2^64 adresser</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1584"/>
        <source>Discovery range too large</source>
        <translation>Sökintervallet är för stort</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1585"/>
        <source>The selected range covers %1 addresses; the limit is %2. Narrow the range and try again.</source>
        <translation>Det valda intervallet omfattar %1 adresser; gränsen är %2. Begränsa intervallet och försök igen.</translation>
    </message>
</context>
<context>
    <name>DiscoveryThread</name>
    <message>
        <location filename="../discovery.cpp" line="645"/>
        <source>Discovery: no network socket could be opened (%1).</source>
        <translation>Upptäckt: ingen nätverkssocket kunde öppnas (%1).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="648"/>
        <source>Discovery could not start: no network socket could be opened.</source>
        <translation>Upptäckten kunde inte starta: ingen nätverkssocket kunde öppnas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="660"/>
        <source>Discovery: pass not sent: %1</source>
        <translation>Upptäckt: omgången skickades inte: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="662"/>
        <source>Discovery: %1 of %2 requests could not be sent.</source>
        <translation>Upptäckt: %1 av %2 förfrågningar kunde inte skickas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="667"/>
        <source>Discovery: %1 requests went to addresses at which no device answered the address request.</source>
        <translation>Upptäckt: %1 förfrågningar gick till adresser där ingen enhet svarade på adressförfrågan.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="672"/>
        <source>Discovery aborted: %1 of %2 passes completed.</source>
        <translation>Upptäckten avbröts: %1 av %2 omgångar slutfördes.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="676"/>
        <source>Discovery finished: %1 addresses per pass; %2 of %3 passes sent.</source>
        <translation>Upptäckten slutfördes: %1 adresser per omgång; %2 av %3 omgångar skickades.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="741"/>
        <source>the SNMPv3 engine identity is not known</source>
        <translation>SNMPv3-motorns identitet är inte känd</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="764"/>
        <source>the request could not be built</source>
        <translation>förfrågan kunde inte byggas</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="775"/>
        <source>unsupported address</source>
        <translation>adressen stöds inte</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="959"/>
        <source>no device answered the address request</source>
        <translation>ingen enhet svarade på adressförfrågan</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="960"/>
        <source>nothing to send</source>
        <translation>inget att skicka</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="967"/>
        <source>Discovery: %1: %2 of %3 requests could not be sent (%4).</source>
        <translation>Upptäckt: %1: %2 av %3 förfrågningar kunde inte skickas (%4).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1004"/>
        <source>Discovery: no %1 socket could be opened; that address family is skipped.</source>
        <translation>Upptäckt: ingen %1-socket kunde öppnas; den adressfamiljen hoppas över.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1006"/>
        <location filename="../discovery.cpp" line="1062"/>
        <location filename="../discovery.cpp" line="1091"/>
        <source>IPv4</source>
        <translation>IPv4</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1006"/>
        <location filename="../discovery.cpp" line="1062"/>
        <location filename="../discovery.cpp" line="1091"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1027"/>
        <source>Discovery: the local IPv4 subnets hold more than %1 host addresses; the local broadcast address is used instead.</source>
        <translation>Upptäckt: de lokala IPv4-subnäten innehåller fler än %1 värdadresser; den lokala broadcast-adressen används i stället.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1034"/>
        <source>Discovery: no eligible local IPv4 subnet was found; the local broadcast address is used instead.</source>
        <translation>Upptäckt: inget lämpligt lokalt IPv4-subnät hittades; den lokala broadcast-adressen används i stället.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1039"/>
        <source>Discovery: no eligible IPv6 interface was found; IPv6 is skipped.</source>
        <translation>Upptäckt: inget lämpligt IPv6-gränssnitt hittades; IPv6 hoppas över.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1212"/>
        <source>Discovery: %1: no SNMPv3 agent answered the discovery probe.</source>
        <translation>Upptäckt: %1: ingen SNMPv3-agent svarade på upptäcktssonden.</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16"/>
        <source>Find Text</source>
        <translation>Sök text</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54"/>
        <source>F&amp;ind:</source>
        <translation>S&amp;ök:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85"/>
        <source>Options</source>
        <translation>Alternativ</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106"/>
        <source>&amp;Whole words only</source>
        <translation>&amp;Endast hela ord</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113"/>
        <source>Case &amp;sensitive</source>
        <translation>Skiftläges&amp;känslig</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120"/>
        <source>Search &amp;backward</source>
        <translation>Sök &amp;bakåt</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174"/>
        <source>&amp;Find Next</source>
        <translation>&amp;Sök nästa</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164"/>
        <source>&amp;Close</source>
        <translation>&amp;Stäng</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16"/>
        <source>Go to Line</source>
        <translation>Gå till rad</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37"/>
        <source>&amp;Line:</source>
        <translation>&amp;Rad:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112"/>
        <source>&amp;Go to</source>
        <translation>&amp;Gå till</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100"/>
        <source>&amp;Cancel</source>
        <translation>&amp;Avbryt</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="37"/>
        <source>Getting started</source>
        <translation>Kom igång</translation>
    </message>
    <message>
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
        <location filename="../manualhelp.cpp" line="49"/>
        <location filename="../manualhelp.cpp" line="50"/>
        <location filename="../manualhelp.cpp" line="51"/>
        <source>How to</source>
        <translation>Så här gör du</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="53"/>
        <location filename="../manualhelp.cpp" line="54"/>
        <location filename="../manualhelp.cpp" line="55"/>
        <location filename="../manualhelp.cpp" line="56"/>
        <source>Reference</source>
        <translation>Referens</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="57"/>
        <source>Troubleshooting</source>
        <translation>Felsökning</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="58"/>
        <source>Terminology</source>
        <translation>Terminologi</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45"/>
        <source>Raw bytes</source>
        <translation>Råa byte</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47"/>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>De byte som agenten skickade, i form av ett hexadecimalt rutnät</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322"/>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450"/>
        <source>(no octets)</source>
        <translation>(inga oktetter)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114"/>
        <source>Remote SNMP Agent</source>
        <translation>Fjärr-SNMP-agent</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295"/>
        <source>Query Results</source>
        <translation>Frågeresultat</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442"/>
        <source>Verification log</source>
        <translation>Verifieringslogg</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471"/>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Upptäckning</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492"/>
        <source>Options</source>
        <translation>Alternativ</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513"/>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>sek.</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544"/>
        <source>Use probe packet for SNMPv3</source>
        <translation>Använd sondpaket för SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563"/>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Använd inställningar från SNMP-agentprofilen</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661"/>
        <source>Scan range</source>
        <translation>Skanningsområde</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736"/>
        <source>To address</source>
        <translation>Till adress</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747"/>
        <source>From address</source>
        <translation>Från adress</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783"/>
        <source>Local subnet(s)</source>
        <translation>Lokala subnät</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="803"/>
        <source>IP networks</source>
        <translation>IP-nätverk</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="826"/>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="831"/>
        <source>Address/Port</source>
        <translation>Adress/port</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="836"/>
        <source>Protocol</source>
        <translation>Protokoll</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="846"/>
        <source>Contact Person</source>
        <translation>Kontaktperson</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="851"/>
        <source>System Location</source>
        <translation>Systemplats</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="856"/>
        <source>System Description</source>
        <translation>Systembeskrivning</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="873"/>
        <source>Abort</source>
        <translation>Avbryt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="890"/>
        <source>Scan</source>
        <translation>Skanna</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35"/>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — SNMP MIB-läsare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28"/>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - SNMP MIB-läsare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67"/>
        <location filename="../mainw.ui" line="218"/>
        <source>MIB tree</source>
        <translation>MIB-träd</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185"/>
        <location filename="../mainw.ui" line="188"/>
        <source>SNMP agent settings</source>
        <translation>SNMP-agentinställningar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261"/>
        <source>Object details</source>
        <translation>Objektinformation</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315"/>
        <source>MIB Editor</source>
        <translation>MIB-redigerare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358"/>
        <source>Loaded MIB module</source>
        <translation>Laddad MIB-modul</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533"/>
        <source>Timeout per protocol version</source>
        <translation>Timeout per protokollversion</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628"/>
        <location filename="../mainw.ui" line="631"/>
        <source>Discovery agent settings</source>
        <translation>Inställningar för upptäcktsagent</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="793"/>
        <source>-&gt; own IPv4 subnets / FF02::1</source>
        <translation>-&gt; egna IPv4-subnät / FF02::1</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="841"/>
        <source>Uptime</source>
        <translation>Drifttid</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="915"/>
        <source>Trap Receiver</source>
        <translation>Trap-mottagare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="958"/>
        <source>Trap log</source>
        <translation>Trap-logg</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="989"/>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="994"/>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="999"/>
        <source>Time</source>
        <translation>Tid</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1004"/>
        <source>Timestamp</source>
        <translation>Tidsstämpel</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1009"/>
        <source>Notification Type</source>
        <translation>Notifikationstyp</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1014"/>
        <source>Message Type</source>
        <translation>Meddelandetyp</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1019"/>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1024"/>
        <source>Agent Address</source>
        <translation>Agentadress</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1029"/>
        <source>Agent Port</source>
        <translation>Agentport</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1376"/>
        <source>&amp;Settings</source>
        <translation>&amp;Inställningar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1383"/>
        <source>&amp;Language</source>
        <translation>&amp;Språk</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1388"/>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Bokmärken</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1395"/>
        <source>Po&amp;lls</source>
        <translation>Po&amp;llningar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1426"/>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Ny MIB-modul…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1441"/>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Öppna MIB-modul…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1456"/>
        <source>&amp;Save</source>
        <translation>&amp;Spara</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1471"/>
        <source>Save &amp;As…</source>
        <translation>Spara &amp;som…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1486"/>
        <source>Export &amp;Traps…</source>
        <translation>Exportera &amp;traps…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1531"/>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Om SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1542"/>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Ladda om MIB-index</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1545"/>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1548"/>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Läs in MIB-sökvägarna igen och bygg om MIB-trädet</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1553"/>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importera MIB:er…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1556"/>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1559"/>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Kopiera leverantörs-MIB-filer till biblioteket och läs in dem</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1564"/>
        <source>MIB &amp;Library</source>
        <translation>MIB-&amp;bibliotek</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1567"/>
        <source>List every indexed MIB module</source>
        <translation>Visa alla indexerade MIB-moduler</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1572"/>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Kontrollera syntax</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1575"/>
        <source>Run the structural checks and list every finding</source>
        <translation>Kör de strukturella kontrollerna och lista alla fynd</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1580"/>
        <source>&amp;Format Document</source>
        <translation>&amp;Formatera dokument</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1583"/>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Indentera om modulen så som RFC:erna föreskriver</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1592"/>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verifiera MIB-syntax</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1595"/>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1600"/>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extrahera MIB-modul från RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1605"/>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Agentprofiler…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1610"/>
        <source>&amp;MIB Tree</source>
        <translation>&amp;MIB-träd</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1615"/>
        <source>MIB M&amp;odules</source>
        <translation>MIB-m&amp;oduler</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1620"/>
        <source>MIB &amp;Editor</source>
        <translation>MIB-&amp;redigerare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1625"/>
        <source>&amp;Discovery</source>
        <translation>&amp;Upptäckt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1630"/>
        <source>Trap &amp;Receiver</source>
        <translation>Trap-mott&amp;agare</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1635"/>
        <source>&amp;Log</source>
        <translation>&amp;Logg</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1655"/>
        <source>&amp;Polls</source>
        <translation>&amp;Pollningar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1670"/>
        <source>E&amp;xpand All</source>
        <translation>E&amp;xpandera alla</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1675"/>
        <source>&amp;Collapse All</source>
        <translation>&amp;Fäll ihop alla</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1680"/>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Kortkommandon</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1690"/>
        <source>About &amp;Qt</source>
        <translation>Om &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1695"/>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>SNMPv3 &amp;USM-profiler…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1728"/>
        <source>&amp;Preferences…</source>
        <translation>&amp;Inställningar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1733"/>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Gå till rad…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1748"/>
        <source>Find in Results</source>
        <translation>Sök i resultaten</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1751"/>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1760"/>
        <source>&amp;Find…</source>
        <translation>&amp;Sök…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1772"/>
        <source>&amp;Replace…</source>
        <translation>&amp;Ersätt…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1780"/>
        <source>Find &amp;Next</source>
        <translation>Sök &amp;nästa</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1783"/>
        <source>Find Next</source>
        <translation>Sök nästa</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1799"/>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Flera variabelbindningar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1807"/>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Stoppa walk</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1070"/>
        <source>Trap content</source>
        <translation>Trapinnehåll</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1116"/>
        <source>Trap info</source>
        <translation>Trapinformation</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1152"/>
        <source>Log</source>
        <translation>Logg</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1190"/>
        <source>Enable SNMP stack logging</source>
        <translation>Aktivera loggning för SNMP-stacken</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1203"/>
        <source>Logging levels</source>
        <translation>Loggningsnivåer</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1224"/>
        <source>Error</source>
        <translation>Fel</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1237"/>
        <source>Warning</source>
        <translation>Varning</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1250"/>
        <source>Event</source>
        <translation>Händelse</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1263"/>
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1276"/>
        <source>Debug</source>
        <translation>Debug</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1329"/>
        <source>&amp;Edit</source>
        <translation>&amp;Redigera</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1341"/>
        <source>&amp;View</source>
        <translation>&amp;Visa</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1356"/>
        <source>&amp;Operations</source>
        <translation>&amp;Åtgärder</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1402"/>
        <source>&amp;Help</source>
        <translation>&amp;Hjälp</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1361"/>
        <source>&amp;Tools</source>
        <translation>&amp;Verktyg</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1318"/>
        <source>&amp;File</source>
        <translation>&amp;Arkiv</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1429"/>
        <source>New</source>
        <translation>Ny</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1432"/>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1444"/>
        <source>Open</source>
        <translation>Öppna</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1447"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1459"/>
        <source>Save</source>
        <translation>Spara</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1462"/>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1474"/>
        <source>Save As</source>
        <translation>Spara som</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1489"/>
        <source>Export Traps</source>
        <translation>Exportera traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1501"/>
        <source>Export &amp;Query Results…</source>
        <translation>Exportera &amp;frågeresultat…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1504"/>
        <source>Export Query Results</source>
        <translation>Exportera frågeresultat</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1516"/>
        <source>E&amp;xit</source>
        <translation>A&amp;vsluta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1519"/>
        <source>Exit</source>
        <translation>Avsluta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1534"/>
        <source>About</source>
        <translation>Om</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1640"/>
        <source>&amp;Watches</source>
        <translation>&amp;Bevakningar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1645"/>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Bokmärk denna OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1650"/>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Hantera bokmärken…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1660"/>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Skapa pollning…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1665"/>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Hantera pollningar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1685"/>
        <source>&amp;Manual</source>
        <translation>&amp;Handbok</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1700"/>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>SnmpB agent &amp;simulator…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1723"/>
        <source>Listen for &amp;Traps</source>
        <translation>Lyssna efter &amp;traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1745"/>
        <source>Find in Res&amp;ults…</source>
        <translation>Sök i &amp;resultat…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1775"/>
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1736"/>
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1763"/>
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1786"/>
        <source>Find next</source>
        <translation>Sök nästa</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1789"/>
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1810"/>
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1794"/>
        <source>Go to &amp;OID…</source>
        <translation>Gå till &amp;OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1705"/>
        <source>Trap Sende&amp;r…</source>
        <translation>Trapsända&amp;re…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1034"/>
        <source>Severity</source>
        <translation>Allvarlighetsgrad</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1039"/>
        <source>Acknowledged</source>
        <translation>Bekräftad</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="969"/>
        <source>Filter traps by text, address, OID or varbind</source>
        <translation>Filtrera trappar efter text, adress, OID eller varbind</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1710"/>
        <source>Take Device S&amp;napshot…</source>
        <translation>Ta enhets&amp;ögonblicksbild…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1715"/>
        <source>&amp;Compare Snapshots…</source>
        <translation>&amp;Jämför ögonblicksbilder…</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="230"/>
        <source>SnmpB Manual</source>
        <translation>SnmpB-handbok</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="249"/>
        <source>Back</source>
        <translation>Tillbaka</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="256"/>
        <source>Go back one page</source>
        <translation>Gå tillbaka en sida</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="262"/>
        <source>Forward</source>
        <translation>Framåt</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="266"/>
        <source>Go forward one page</source>
        <translation>Gå framåt en sida</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="326"/>
        <source>Contents</source>
        <translation>Innehåll</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16"/>
        <source>Node</source>
        <translation>Nod</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17"/>
        <source>Scalar</source>
        <translation>Skalär</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18"/>
        <source>Table</source>
        <translation>Tabell</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19"/>
        <source>Row</source>
        <translation>Rad</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20"/>
        <source>Column</source>
        <translation>Kolumn</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21"/>
        <source>Notification</source>
        <translation>Notifikation</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22"/>
        <source>Group</source>
        <translation>Grupp</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23"/>
        <source>Notification group</source>
        <translation>Notifikationsgrupp</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24"/>
        <source>Compliance</source>
        <translation>Efterlevnad</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25"/>
        <source>Capabilities</source>
        <translation>Kapabiliteter</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26"/>
        <source>Module identity</source>
        <translation>Modulidentitet</translation>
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
        <translation>aktuell</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97"/>
        <source>deprecated</source>
        <translation>utfasad</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98"/>
        <source>mandatory</source>
        <translation>obligatorisk</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99"/>
        <source>optional</source>
        <translation>valfri</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100"/>
        <source>obsolete</source>
        <translation>föråldrad</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <location filename="../mibeditor.cpp" line="425"/>
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="427"/>
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="680"/>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Öppna MIB-fil</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="681"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Kan inte öppna filen %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="701"/>
        <source>Open File</source>
        <translation>Öppna fil</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="775"/>
        <location filename="../mibeditor.cpp" line="785"/>
        <location filename="../mibeditor.cpp" line="805"/>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Spara MIB-fil</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="826"/>
        <source>Error </source>
        <translation>Fel </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="832"/>
        <source>Warning </source>
        <translation>Varning </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="840"/>
        <source>Info </source>
        <translation>Info </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="854"/>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nivå %1), rad %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="43"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>MIB-filer (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="145"/>
        <location filename="../mibeditor.cpp" line="377"/>
        <source>MIB Editor</source>
        <translation>MIB-redigerare</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="191"/>
        <source>&amp;File</source>
        <translation>&amp;Arkiv</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="202"/>
        <source>&amp;Close</source>
        <translation>&amp;Stäng</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="207"/>
        <source>&amp;Edit</source>
        <translation>&amp;Redigera</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="212"/>
        <source>&amp;Undo</source>
        <translation>&amp;Ångra</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="216"/>
        <source>&amp;Redo</source>
        <translation>&amp;Gör om</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="222"/>
        <source>Cu&amp;t</source>
        <translation>Klipp u&amp;t</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="226"/>
        <source>&amp;Copy</source>
        <translation>&amp;Kopiera</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="230"/>
        <source>&amp;Paste</source>
        <translation>&amp;Klistra in</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="252"/>
        <source>Toggle &amp;Comment</source>
        <translation>Växla &amp;kommentar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="254"/>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicera rad</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="256"/>
        <source>De&amp;lete Line</source>
        <translation>&amp;Radera rad</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="258"/>
        <source>Move Line &amp;Up</source>
        <translation>Flytta rad &amp;upp</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="260"/>
        <source>Move Line Do&amp;wn</source>
        <translation>Flytta rad &amp;ned</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="262"/>
        <source>&amp;Indent</source>
        <translation>&amp;Indentera</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="264"/>
        <source>Unin&amp;dent</source>
        <translation>&amp;Minska indrag</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278"/>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Komplettera symbol</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="283"/>
        <source>&amp;View</source>
        <translation>&amp;Visa</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="286"/>
        <source>Zoom &amp;In</source>
        <translation>Zooma &amp;in</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="287"/>
        <source>Zoom &amp;Out</source>
        <translation>Zooma &amp;ut</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="288"/>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Återställ zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="289"/>
        <source>&amp;Word Wrap</source>
        <translation>Rad&amp;brytning</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="299"/>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="353"/>
        <location filename="../mibeditor.cpp" line="373"/>
        <source>Untitled</source>
        <translation>Namnlös</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="360"/>
        <source> [read-only]</source>
        <translation> [skrivskyddad]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="365"/>
        <source>%1 — MIB Editor</source>
        <translation>%1 — MIB-redigerare</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="378"/>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 har osparade ändringar.

Spara dem innan du stänger?</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="420"/>
        <source>UNTITLED-MIB</source>
        <translation>UNTITLED-MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="601"/>
        <source>Replace All</source>
        <translation>Ersätt alla</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="602"/>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Ersätt alla kan inte köras bakåt när ersättningstexten innehåller söktexten: den skulle fortsätta hitta texten den just infogade. Sök framåt i stället, eller använd en ersättning som inte innehåller söktexten.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="728"/>
        <source>The MIB text could not be written.</source>
        <translation>MIB-texten kunde inte skrivas.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="776"/>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 är skrivskyddad.

Spara en kopia i din MIB-samling i stället.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="786"/>
        <location filename="../mibeditor.cpp" line="806"/>
        <source>Cannot save file %1: %2</source>
        <translation>Det gick inte att spara filen %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="797"/>
        <source>Save As…</source>
        <translation>Spara som…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="850"/>
        <source>(level %1), line %2: %3</source>
        <translation>(nivå %1), rad %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="868"/>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Spara modulen först: verifieringen läser filen från disk.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="878"/>
        <source>Starting MIB verification…</source>
        <translation>Startar MIB-verifiering…</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1049"/>
        <source>%n note(s) -- press Ctrl+Shift+V to list them.</source>
        <translation>
<numerusform>%n not -- tryck Ctrl+Shift+V för att lista den.</numerusform><numerusform>%n noter -- tryck Ctrl+Shift+V för att lista dem.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="50"/>
        <source>The MIB verifier could not complete its check.</source>
        <translation>MIB-verifieraren kunde inte slutföra kontrollen.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="59"/>
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>MIB-verifieraren returnerade ett oläsbart resultat.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="73"/>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>MIB-kompilatorn skapade ingen modul från den här filen.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="888"/>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verifieringen är klar. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="889"/>
        <source>%n errors</source>
        <translation>
            <numerusform>%n fel</numerusform>
            <numerusform>%n fel</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="890"/>
        <source>%n warnings</source>
        <translation>
            <numerusform>%n varning</numerusform>
            <numerusform>%n varningar</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="891"/>
        <source>%n infos</source>
        <translation>
            <numerusform>%n info</numerusform>
            <numerusform>%n info</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1000"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1042"/>
        <source>Lint: no problems</source>
        <translation>Lint: inga problem</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1043"/>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Strukturkontroller: klammerparenteser, strängar, IMPORTS, OID-föräldrar, nyckelordsvärden. &quot;Verifiera MIB&quot; kör den riktiga kompilatorn på den sparade filen.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1054"/>
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n problem</numerusform>
            <numerusform>Lint: %n problem</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1064"/>
        <source>First: line %1 — %2</source>
        <translation>Först: rad %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1077"/>
        <source>Syntax check: no problems found.</source>
        <translation>Syntaxkontroll: inga problem hittades.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1079"/>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Endast strukturkontroller. &quot;Verifiera MIB&quot; kompilerar den sparade filen med net-snmp för det definitiva svaret.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1094"/>
        <source>Error</source>
        <translation>Fel</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1099"/>
        <source>Warning</source>
        <translation>Varning</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1103"/>
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1108"/>
        <source>%1, line %2: %3</source>
        <translation>%1, rad %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1119"/>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 fel, %2 varningar, %3 info</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1164"/>
        <source>Open RFC file</source>
        <translation>Öppna RFC-fil</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1165"/>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>RFC-filer (*.txt);;Alla filer (*.*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1172"/>
        <location filename="../mibeditor.cpp" line="1188"/>
        <location filename="../mibeditor.cpp" line="1196"/>
        <location filename="../mibeditor.cpp" line="1230"/>
        <location filename="../mibeditor.cpp" line="1249"/>
        <location filename="../mibeditor.cpp" line="1277"/>
        <location filename="../mibeditor.cpp" line="1404"/>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: Extrahera MIB från RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1173"/>
        <source>Cannot read file %1: %2
</source>
        <translation>Kan inte läsa filen %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1184"/>
        <source>Select a destination folder for MIB modules</source>
        <translation>Välj en målmapp för MIB-moduler</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1189"/>
        <source>No directory selected. Aborting.
</source>
        <translation>Ingen katalog vald. Avbryter.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1197"/>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Katalogen är inte skrivbar för den här användaren. Avbryter.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1231"/>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Kan inte skapa filen %1: %2. Avbryter.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1250"/>
        <source>The file %1 already exists.
</source>
        <translation>Filen %1 finns redan.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1252"/>
        <source>Overwrite</source>
        <translation>Skriv över</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1254"/>
        <source>Skip</source>
        <translation>Hoppa över</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1278"/>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Kan inte skapa filen %1: %2. Hoppar över.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1406"/>
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>%n MIB-modul(er) har extraherats. Följande MIB-moduler skapades: %1</numerusform>
            <numerusform>%n MIB-modul(er) har extraherats. Följande MIB-moduler skapades: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1424"/>
        <source>Line: %1, Col: %2</source>
        <translation>Rad: %1, kolumn: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="131"/>
        <source>Group name:</source>
        <translation>Gruppnamn:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="49"/>
        <location filename="../miblibrary.cpp" line="611"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>MIB-filer (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="81"/>
        <source>Import MIB Files</source>
        <translation>Importera MIB-filer</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="88"/>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Välj de MIB-filer som en leverantör har skickat. Varje fil läses för att hitta sitt deklarerade modulnamn, kopieras till din MIB-samling (eller används där den finns), indexeras och kompileras. Saknade importer rapporteras innan något läses in.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="101"/>
        <source>Add Files…</source>
        <translation>Lägg till filer…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="103"/>
        <source>Add Folder…</source>
        <translation>Lägg till mapp…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="105"/>
        <source>Remove</source>
        <translation>Ta bort</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113"/>
        <source>Where the files go:</source>
        <translation>Var filerna ska placeras:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="120"/>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Kopiera till min MIB-samling: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="124"/>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Använd filerna där de ligger (lägger till deras mapp i MIB-sökvägen)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="151"/>
        <source>Cancel</source>
        <translation>Avbryt</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="153"/>
        <source>Import</source>
        <translation>Importera</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="176"/>
        <source>Add MIB Files</source>
        <translation>Lägg till MIB-filer</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187"/>
        <source>Add MIB Folder</source>
        <translation>Lägg till MIB-mapp</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="238"/>
        <source>Not a MIB file: %1</source>
        <translation>Inte en MIB-fil: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="242"/>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="269"/>
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>%n fil vald</numerusform>
            <numerusform>%n filer valda</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="274"/>
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n fil kommer att hoppas över (inte en MIB)</numerusform>
            <numerusform>%n filer kommer att hoppas över (inte en MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="276"/>
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n modul att importera</numerusform>
            <numerusform>%n moduler att importera</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="289"/>
        <location filename="../mibimport.cpp" line="449"/>
        <location filename="../mibimport.cpp" line="454"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="290"/>
        <source>skipped — %1</source>
        <translation>överhoppad — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="309"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 finns redan i din MIB-samling.

Vill du ersätta den?</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="313"/>
        <source>Import MIB</source>
        <translation>Importera MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="325"/>
        <source>kept the copy already in the collection (%1)</source>
        <translation>behöll kopian som redan finns i samlingen (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="345"/>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — kan inte kopiera till %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="346"/>
        <source>failed — cannot copy to %1</source>
        <translation>misslyckades — kan inte kopiera till %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="364"/>
        <source>imported as %1</source>
        <translation>importerad som %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="423"/>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>lästa filer: %1, importerade moduler: %2, misslyckade: %3, skuggade: %4</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="433"/>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 fil(er))</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="440"/>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Skuggad av en kopia tidigare i MIB-sökvägen:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="479"/>
        <source>Import MIB — Result</source>
        <translation>Importera MIB — resultat</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="535"/>
        <source>Missing Imports</source>
        <translation>Saknade importer</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="494"/>
        <source>Copy</source>
        <translation>Kopiera</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="495"/>
        <source>Close</source>
        <translation>Stäng</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="537"/>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Dessa moduler importeras men finns inte i MIB-biblioteket:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="539"/>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>En modul som importerar en saknad modul kan inte kompileras. Leta upp leverantörsfilen som definierar den, eller ignorera detta och läs in modulen senare.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="543"/>
        <source>Locate…</source>
        <translation>Leta upp…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="544"/>
        <source>Ignore</source>
        <translation>Ignorera</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="552"/>
        <source>Locate Missing MIB Modules</source>
        <translation>Leta upp saknade MIB-moduler</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="460"/>
        <source>Imported but failed to compile:</source>
        <translation>Importerade men kunde inte kompileras:</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="111"/>
        <source>Filter by module, file or path…</source>
        <translation>Filtrera på modul, fil eller sökväg…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="114"/>
        <source>Loaded only</source>
        <translation>Endast inlästa</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="49"/>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="50"/>
        <source>State</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <source>Language</source>
        <translation>Språk</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="51"/>
        <source>Revision</source>
        <translation>Revision</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="134"/>
        <location filename="../mibsummary.cpp" line="52"/>
        <source>File</source>
        <translation>Fil</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="162"/>
        <source>New…</source>
        <translation>Ny…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="163"/>
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Skapa en ny MIB-modul i MIB-redigeraren</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="164"/>
        <source>Import…</source>
        <translation>Importera…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="165"/>
        <source>Add MIB files to the library</source>
        <translation>Lägg till MIB-filer i biblioteket</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="171"/>
        <source>Load</source>
        <translation>Läs in</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="172"/>
        <source>Compile the module and load it again at every start</source>
        <translation>Kompilera modulen och läs in den igen vid varje start</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="173"/>
        <source>Unload</source>
        <translation>Läs ut</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="174"/>
        <source>Remove the module from the loaded set</source>
        <translation>Ta bort modulen från de inlästa modulerna</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="175"/>
        <source>Edit</source>
        <translation>Redigera</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="176"/>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Öppna modulens fil i MIB-redigeraren</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="183"/>
        <source>Show in Folder</source>
        <translation>Visa i mapp</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="184"/>
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Öppna mappen som innehåller filen i systemets filhanterare</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381"/>
        <location filename="../miblibrary.cpp" line="186"/>
        <source>Delete</source>
        <translation>Ta bort</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="187"/>
        <source>Move the file to the trash and unload the module</source>
        <translation>Flytta filen till papperskorgen och lasta ur modulen</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="272"/>
        <source>Error</source>
        <translation>Fel</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="281"/>
        <source>Shadowed</source>
        <translation>Skuggad</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="286"/>
        <source>Not loaded</source>
        <translation>Inte inläst</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="291"/>
        <source>Loaded</source>
        <translation>Inläst</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="296"/>
        <source>Loaded (dependency)</source>
        <translation>Inläst (beroende)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="301"/>
        <source>Pending</source>
        <translation>Väntar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="305"/>
        <source>Not a MIB</source>
        <translation>Inte en MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="309"/>
        <source>Available</source>
        <translation>Tillgänglig</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="373"/>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Används inte: modulen definieras redan av %1, som kommer tidigare i MIB-sökvägen.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="410"/>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 moduler indexerade, %2 inlästa, %3 med fel</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="415"/>
        <source> · %1 shadowed</source>
        <translation> · %1 skuggade</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="417"/>
        <source> · %1 MIB paths</source>
        <translation> · %1 MIB-sökvägar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="419"/>
        <source> · collection: %1</source>
        <translation> · samling: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="424"/>
        <source>MIB collection: %1</source>
        <translation>MIB-samling: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="427"/>
        <source>%1 MIB search paths:</source>
        <translation>%1 MIB-sökvägar:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="523"/>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Språk:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="525"/>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Senaste revision:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="526"/>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Storlek:&lt;/b&gt; %1 byte</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="528"/>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Överskuggad av:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(används inte)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="531"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Fel:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="533"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Ej inläst:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="556"/>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Saknade importer: %1. Modulen kan inte kompileras förrän de finns i biblioteket; använd Importera för att lägga till dem.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="571"/>
        <source>Description:</source>
        <translation>Beskrivning:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="579"/>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Läs in modulen för att läsa dess DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="700"/>
        <source>Edit MIB</source>
        <translation>Redigera MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="701"/>
        <location filename="../miblibrary.cpp" line="716"/>
        <source>The file does not exist any more:
%1</source>
        <translation>Filen finns inte längre:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="842"/>
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>%n modul är redan inläst vid varje start.</numerusform>
            <numerusform>%n moduler är redan inlästa vid varje start.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="893"/>
        <source>%1 (required by %2)</source>
        <translation>%1 (krävs av %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="899"/>
        <source>Unload MIB</source>
        <translation>Ladda ur MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="900"/>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Ladda ur modulerna som importerar den först.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="954"/>
        <location filename="../miblibrary.cpp" line="983"/>
        <location filename="../miblibrary.cpp" line="1005"/>
        <source>Delete MIB</source>
        <translation>Ta bort MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="955"/>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Dessa moduler finns inte i din MIB-samling, så deras filer lämnas orörda:

%1

Använd Ladda ur för att sluta kompilera en modul, eller Importera en kopia -- en fil i din samling överskuggar den medföljande filen med samma modulnamn.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="973"/>
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Flytta %n modulfil till papperskorgen?</numerusform>
            <numerusform>Flytta %n modulfiler till papperskorgen?</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="979"/>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Dessa moduler importerar det du tar bort:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="1006"/>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Dessa filer kunde inte flyttas till papperskorgen:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="421"/>
        <source> · including subfolders</source>
        <translation> · inklusive undermappar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="177"/>
        <source>Repair…</source>
        <translation>Reparera…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="178"/>
        <source>Repair underscores, odd comment dashes and nested comment openers in a copy of the selected MIB</source>
        <translation>Reparera understreck, udda strecksekvenser och nästlade kommentarsöppningar i en kopia av den valda MIB:en</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="316"/>
        <source>Loaded (repaired)</source>
        <translation>Laddad (reparerad)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="319"/>
        <source>Repaired</source>
        <translation>Reparerad</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="734"/>
        <source>No repair was needed for %1.</source>
        <translation>Ingen reparation behövdes för %1.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="715"/>
        <location filename="../miblibrary.cpp" line="723"/>
        <location filename="../miblibrary.cpp" line="739"/>
        <location filename="../miblibrary.cpp" line="769"/>
        <location filename="../miblibrary.cpp" line="781"/>
        <location filename="../miblibrary.cpp" line="813"/>
        <source>Repair MIB</source>
        <translation>Reparera MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="724"/>
        <source>Could not read %1: %2</source>
        <translation>Kunde inte läsa %1: %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="740"/>
        <source>Apply the following repairs to a copy of %1? The original file is left untouched.

%2</source>
        <translation>Tillämpa följande reparationer på en kopia av %1? Originalfilen lämnas orörd.

%2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="770"/>
        <source>Could not back up %1 to %2</source>
        <translation>Kunde inte säkerhetskopiera %1 till %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="782"/>
        <source>Could not write %1: %2</source>
        <translation>Kunde inte skriva %1: %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="808"/>
        <source>%1 repaired and saved as %2.</source>
        <translation>%1 reparerad och sparad som %2.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="811"/>
        <source>Original backup: %1</source>
        <translation>Ursprunglig säkerhetskopia: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="169"/>
        <source>Summary…</source>
        <translation>Sammanfattning…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="170"/>
        <source>Show the MIB Modules summary</source>
        <translation>Visa sammanfattning av MIB-moduler</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="166"/>
        <source>Load MIBs…</source>
        <translation>Läs in MIB:er…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="167"/>
        <source>Open MIB files and load them; files outside the collection are copied into it first</source>
        <translation>Öppna MIB-filer och läs in dem; filer utanför samlingen kopieras in dit först</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="615"/>
        <location filename="../miblibrary.cpp" line="648"/>
        <location filename="../miblibrary.cpp" line="685"/>
        <source>Load MIB Files</source>
        <translation>Läs in MIB-filer</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="649"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 finns redan i din MIB-samling.

Ersätta?</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="665"/>
        <source>Could not copy %1</source>
        <translation>Kunde inte kopiera %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="688"/>
        <source>Loaded %1 module(s).</source>
        <translation>Laddade %1 modul(er).</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="60"/>
        <source>line %1: %2</source>
        <translation>rad %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="64"/>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>FEL(%1) vid inläsning av %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="495"/>
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Försöker igen med %n modul före resten: kompilatorn läser den bara på ett nytt träd.</numerusform>
            <numerusform>Försöker igen med %n moduler före resten: kompilatorn läser dem bara på ett nytt träd.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="571"/>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ingen fil på MIB-sökvägarna deklarerar %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="573"/>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>MIB-kompilatorn läste %1 men producerade ingen modul för den. Denna MIB kan kräva en annan version av net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="577"/>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 finns inte längre på disken. Ta bort modulen eller importera filen igen.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="581"/>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Fel: `%1` kan inte laddas: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="725"/>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Okänt OID %1
Försök läsa in MIB-modulen %2 där detta OID är definierat?</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="724"/>
        <source>SnmpB automatic MIB loading</source>
        <translation>SnmpB:s automatiska MIB-inläsning</translation>
    </message>
</context>
<context>
    <name>MibRepair</name>
    <message>
        <location filename="../mibreparer.cpp" line="118"/>
        <source>Line %1: underscores in identifiers replaced with hyphens</source>
        <translation>Rad %1: understreck i identifierare ersatta med bindestreck</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="128"/>
        <source>Line %1: odd comment dash run made even</source>
        <translation>Rad %1: udda strecksekvens i kommentar jämnad ut</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="123"/>
        <source>Line %1: nested comment opener flattened</source>
        <translation>Rad %1: nästlad kommentarsöppning förenklad</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="46"/>
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="58"/>
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Syntax:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="63"/>
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="64"/>
        <source>UInteger32</source>
        <translation>UInteger32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="65"/>
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="66"/>
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="67"/>
        <source>Octet String</source>
        <translation>Octet String</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="68"/>
        <source>Bits</source>
        <translation>Bits</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="69"/>
        <source>Object Identifier</source>
        <translation>Object Identifier</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="70"/>
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="71"/>
        <source>Timeticks</source>
        <translation>Timeticks</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="72"/>
        <source>IP address</source>
        <translation>IP-adress</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="73"/>
        <source>Opaque</source>
        <translation>Opaque</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="90"/>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Värde:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="240"/>
        <location filename="../mibselection.cpp" line="273"/>
        <source>MIB Operation</source>
        <translation>MIB-åtgärd</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="241"/>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Välj först ett objekt i MIB-trädet eller en resultatrad</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="424"/>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Intervall:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="427"/>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="438"/>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;VARNING: objektet är inte skrivbart!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibSummaryDialog</name>
    <message>
        <location filename="../mibsummary.cpp" line="26"/>
        <source>MIB Modules Summary</source>
        <translation>Sammanfattning av MIB-moduler</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="106"/>
        <source>%1 loaded, %2 preloaded, %3 errors, %4 repaired</source>
        <translation>%1 laddade, %2 förladdade, %3 fel, %4 reparerade</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="89"/>
        <location filename="../mibsummary.cpp" line="91"/>
        <source>Loaded (repaired)</source>
        <translation>Laddad (reparerad)</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="487"/>
        <source>Walk</source>
        <translation>Traversera</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="492"/>
        <location filename="../mibview.cpp" line="775"/>
        <source>Get</source>
        <translation>Hämta</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="494"/>
        <location filename="../mibview.cpp" line="503"/>
        <location filename="../mibview.cpp" line="512"/>
        <source>Prompt for Instance…</source>
        <translation>Ange instans…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="510"/>
        <location filename="../mibview.cpp" line="784"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="519"/>
        <source>Set…</source>
        <translation>Ange…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="526"/>
        <source>Multiple Varbinds…</source>
        <translation>Flera varbinds…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="528"/>
        <source>Add to Watches</source>
        <translation>Lägg till i bevakningar</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="533"/>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fäst det här objektets instans i bevakningslistan (en skalär läses med en GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="818"/>
        <source>Edit MIB File</source>
        <translation>Redigera MIB-fil</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="820"/>
        <source>Unload MIB</source>
        <translation>Ladda ur MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="819"/>
        <source>Show MIB File in Folder</source>
        <translation>Visa MIB-filen i mappen</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="497"/>
        <location filename="../mibview.cpp" line="506"/>
        <location filename="../mibview.cpp" line="515"/>
        <source>Select Instance</source>
        <translation>Välj instans</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="501"/>
        <location filename="../mibview.cpp" line="779"/>
        <source>Get Next</source>
        <translation>Hämta nästa</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="521"/>
        <source>Stop</source>
        <translation>Stoppa</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="523"/>
        <source>Table View</source>
        <translation>Tabellvy</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="761"/>
        <source>Operations</source>
        <translation>Operationer</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="537"/>
        <source>Send Trap…</source>
        <translation>Skicka trap…</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="913"/>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Trädvyn byggdes om på %1 ms (%2 moduler kompilerades på %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216"/>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Agentadressen är tom. Ange en IP-adress (till exempel 192.0.2.10) eller ett DNS-namn (till exempel switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231"/>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>&quot;%1&quot; är ett giltigt DNS-namn men den här datorn kan inte lösa upp det. Kontrollera stavningen eller ange den numeriska adressen (till exempel 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242"/>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Agentadressen innehåller ett blanksteg. En IP-adress eller ett DNS-namn kan inte innehålla blanksteg.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248"/>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>Agentadressen innehåller &quot;/&quot;. Porten har ett eget fält; ta bort &quot;/&quot; och numret efter det.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259"/>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>&quot;%1&quot; är inte en giltig IPv4-adress: var och en av de fyra delarna måste vara ett tal mellan 0 och 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264"/>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>&quot;%1&quot; är varken en IP-adress eller ett DNS-namn. Ett DNS-namn består av bokstäver, siffror, bindestreck och understreck, åtskilda av punkter (till exempel switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="42"/>
        <location filename="../objectdetails.cpp" line="56"/>
        <source>Copy OID</source>
        <translation>Kopiera OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="43"/>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Kopiera den numeriska objektidentifieraren till urklipp</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="53"/>
        <source>Copied</source>
        <translation>Kopierat</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="115"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="116"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="117"/>
        <source>Also defined by</source>
        <translation>Definieras även av</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118"/>
        <source>Syntax</source>
        <translation>Syntax</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119"/>
        <source>Base type</source>
        <translation>Bastyp</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120"/>
        <source>Units</source>
        <translation>Enheter</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121"/>
        <source>Access</source>
        <translation>Åtkomst</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122"/>
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124"/>
        <source>Indexes</source>
        <translation>Index</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="125"/>
        <source>Values</source>
        <translation>Värden</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="130"/>
        <source>Description</source>
        <translation>Beskrivning</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="141"/>
        <source>Reference</source>
        <translation>Referens</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="157"/>
        <source>Select an object in the MIB tree.</source>
        <translation>Välj ett objekt i MIB-trädet.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="260"/>
        <source>(unnamed node)</source>
        <translation>(namnlös nod)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="312"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Härleds från INDEX-satsen i raden som kolumnen tillhör.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="17"/>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — välj en trädnod eller en resultatrad, eller ange ett OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="26"/>
        <source>OID to operate on</source>
        <translation>OID att utföra åtgärden på</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28"/>
        <source>Get</source>
        <translation>Hämta</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="29"/>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Kör GET på instansen i OID-fältet (Enter)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31"/>
        <source>Next</source>
        <translation>Nästa</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="32"/>
        <source>GETNEXT the OID in the field</source>
        <translation>Kör GETNEXT på OID:t i fältet</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34"/>
        <source>Bulk</source>
        <translation>Massvis</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="35"/>
        <source>GETBULK the OID in the field</source>
        <translation>Kör GETBULK på OID:t i fältet</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37"/>
        <source>Walk</source>
        <translation>Traversera</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="38"/>
        <source>Walk every instance at or below the OID</source>
        <translation>Gå igenom varje instans på eller under OID:t</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40"/>
        <source>Set…</source>
        <translation>Ange…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="41"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Öppna den typanpassade värdeeditorn och skicka ett SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43"/>
        <source>Table</source>
        <translation>Tabell</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="44"/>
        <source>Show the MIB table that owns this OID</source>
        <translation>Visa MIB-tabellen som OID:t tillhör</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46"/>
        <source>Stop</source>
        <translation>Stoppa</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="47"/>
        <source>Stop the running walk (Esc)</source>
        <translation>Stoppa den pågående genomgången (Esc)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="50"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <location filename="../pollpanel.cpp" line="364"/>
        <source>&amp;New…</source>
        <translation>&amp;Ny…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="365"/>
        <source>Create a new poll</source>
        <translation>Skapa en ny pollning</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="366"/>
        <source>&amp;Edit…</source>
        <translation>&amp;Redigera…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="367"/>
        <source>Edit the selected poll</source>
        <translation>Redigera den valda pollningen</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="368"/>
        <location filename="../pollpanel.cpp" line="567"/>
        <location filename="../pollpanel.cpp" line="571"/>
        <source>&amp;Start</source>
        <translation>&amp;Starta</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="369"/>
        <source>Run or pause the selected poll</source>
        <translation>Kör eller pausa den valda pollningen</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="370"/>
        <source>&amp;Remove</source>
        <translation>&amp;Ta bort</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="371"/>
        <source>Delete the selected poll (Delete)</source>
        <translation>Ta bort den valda pollningen (Delete)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="372"/>
        <source>&amp;Export…</source>
        <translation>&amp;Exportera…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="373"/>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Skriv den valda pollningens mätvärden till en CSV-fil</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Interval</source>
        <translation>Intervall</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="388"/>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Series</source>
        <translation>Serier</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="394"/>
        <source>Polls</source>
        <translation>Pollningar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Current</source>
        <translation>Aktuell</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Min</source>
        <translation>Min</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Average</source>
        <translation>Medel</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Max</source>
        <translation>Max</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="419"/>
        <source>Poll statistics</source>
        <translation>Pollningsstatistik</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="501"/>
        <source>No polls defined. Create one with New.</source>
        <translation>Inga pollningar definierade. Skapa en med Ny.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="523"/>
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 pollningar återställdes från föregående session.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="567"/>
        <source>Sto&amp;p</source>
        <translation>Sto&amp;pp</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>running</source>
        <translation>körs</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>stopped</source>
        <translation>stoppad</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="586"/>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="610"/>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Det finns ingen agentprofil ännu. Skapa en under Verktyg → Agentprofiler och skapa sedan pollningen.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="643"/>
        <source>Created poll %1 with %2 series.</source>
        <translation>Skapade pollning %1 med %2 serier.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="653"/>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Ingen pollning vald. Välj en pollning och redigera den.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="688"/>
        <source>Saved poll %1.</source>
        <translation>Sparade pollning %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="704"/>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Pollningen %1 körs; diagrammet fylls på var %2 s.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="710"/>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Pollningen %1 är stoppad. Dess mätvärden ligger kvar tills programmet stängs.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="724"/>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Ingen pollning vald. Välj en pollning och ta bort den.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="735"/>
        <source>Removed poll %1.</source>
        <translation>Tog bort pollning %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="779"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>SNMP-sessionen är inte redo. Kontrollera startmeddelandet på fliken Logg.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="813"/>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Agenten svarade med ett värde som inte är ett tal (%1). Endast Counter, Gauge, Integer och TimeTicks kan visas i diagram.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="922"/>
        <source>Total (all series)</source>
        <translation>Totalt (alla serier)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="941"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Time (UTC)</source>
        <translation>Tid (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Poll</source>
        <translation>Pollning</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="963"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="983"/>
        <location filename="../pollpanel.cpp" line="1036"/>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 har inga mätvärden ännu. Starta pollningen och exportera efter att den har körts.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="994"/>
        <source>Export poll samples</source>
        <translation>Exportera mätvärden för pollning</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="995"/>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>CSV-filer (*.csv);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1002"/>
        <source>Could not open %1: %2</source>
        <translation>Kunde inte öppna %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1010"/>
        <source>Could not write %1: %2</source>
        <translation>Kunde inte skriva %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1015"/>
        <source>Exported %1 samples to %2.</source>
        <translation>Exporterade %1 mätvärden till %2.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="375"/>
        <source>Export PNG…</source>
        <translation>Exportera PNG…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="376"/>
        <source>Write the selected poll&apos;s graph to a PNG image</source>
        <translation>Skriv den valda polleningsgrafen till en PNG-bild</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1047"/>
        <source>Export poll graph</source>
        <translation>Exportera pollgraf</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1048"/>
        <source>PNG images (*.png);;All files (*)</source>
        <translation>PNG-bilder (*.png);;Alla filer (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1059"/>
        <source>Could not write %1.</source>
        <translation>Kunde inte skriva %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1062"/>
        <source>Exported graph to %1.</source>
        <translation>Exporterade grafen till %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="379"/>
        <source>Values</source>
        <translation>Värden</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="380"/>
        <source>Delta</source>
        <translation>Delta</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="381"/>
        <source>Rate / s</source>
        <translation>Hastighet / s</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="382"/>
        <source>How the chart converts samples</source>
        <translation>Hur diagrammet omvandlar prover</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="383"/>
        <source>Graph mode</source>
        <translation>Diagramläge</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22"/>
        <source>Preferences</source>
        <translation>Inställningar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transportegenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92"/>
        <source>Protocol</source>
        <translation>Protokoll</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113"/>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Aktivera Internet Protocol v4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120"/>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Aktivera Internet Protocol v6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="172"/>
        <source>Automatic MIB loading on walk</source>
        <translation>Automatisk MIB-inläsning vid walk</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193"/>
        <source>Enable</source>
        <translation>Aktivera</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200"/>
        <source>Enable and prompt for loading</source>
        <translation>Aktivera och fråga vid inläsning</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="207"/>
        <source>Disable</source>
        <translation>Inaktivera</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="230"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB-trädets egenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="282"/>
        <source>Reset to defaults</source>
        <translation>Återställ till standard</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="293"/>
        <source>MIB Module Search Paths</source>
        <translation>Sökvägar för MIB-moduler</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modulegenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="311"/>
        <source>Delete</source>
        <translation>Ta bort</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="322"/>
        <source>Add</source>
        <translation>Lägg till</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="344"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Trap-egenskaper&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="367"/>
        <source>Trap listening ports</source>
        <translation>Lyssnarportar för trap</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="401"/>
        <source>IPv4 port number</source>
        <translation>IPv4-portnummer</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425"/>
        <source>IPv6 port number</source>
        <translation>IPv6-portnummer</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="436"/>
        <source>Listen address</source>
        <translation>Lyssningsadress</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="104"/>
        <source>All interfaces</source>
        <translation>Alla gränssnitt</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="452"/>
        <source>Display</source>
        <translation>Visning</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="473"/>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Visa agentvärdnamn (DNS-uppslagning)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="480"/>
        <source>Always expand trap content bindings</source>
        <translation>Expandera alltid trap-innehållets bindningar</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="127"/>
        <source>Transport</source>
        <translation>Transport</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="129"/>
        <source>MIB Tree</source>
        <translation>MIB-träd</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="131"/>
        <source>Modules</source>
        <translation>Moduler</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="133"/>
        <source>Traps</source>
        <translation>Traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="272"/>
        <source>Restart needed</source>
        <translation>Omstart krävs</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="273"/>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Transportprotokollet för SnmpB har ändrats.
Starta om SnmpB för att ändringarna ska träda i kraft.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="320"/>
        <source>MIB Paths</source>
        <translation>MIB-sökvägar</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="321"/>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>De här MIB-katalogerna är inte fullständiga sökvägar:

%1

Använd Lägg till för att välja en katalog, eller skriv den fullständiga sökvägen (till exempel /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="463"/>
        <source>Add MIB Directory</source>
        <translation>Lägg till MIB-katalog</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="496"/>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Minst en MIB-katalog måste finnas kvar i sökvägen. Borttagningen misslyckades.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="530"/>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Din MIB-samling. Importer och sparningar från redigeraren hamnar här, och den kommer alltid först.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="495"/>
        <source>SnmpB warning</source>
        <translation>SnmpB-varning</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="605"/>
        <location filename="../preferences.cpp" line="619"/>
        <source>SnmpB error</source>
        <translation>SnmpB-fel</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="606"/>
        <location filename="../preferences.cpp" line="620"/>
        <source>Must enable at least one transport protocol.</source>
        <translation>Minst ett transportprotokoll måste vara aktiverat.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="334"/>
        <source>Enable a command to run on notifications or clear the checkbox.</source>
        <translation>Aktivera ett kommando som körs vid aviseringar eller avmarkera kryssrutan.</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="518"/>
        <source>For example: /path/to/notify.sh</source>
        <translation>Till exempel: /path/to/notify.sh</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="333"/>
        <source>Include subfolders in each search path</source>
        <translation>Ta med undermappar i varje sökväg</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="490"/>
        <location filename="../preferences.cpp" line="333"/>
        <source>Notification command</source>
        <translation>Aviseringskommando</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="511"/>
        <source>Run a command when a notification arrives</source>
        <translation>Kör ett kommando när en notifiering anländer</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165"/>
        <source>Show OID arc number beside each node name</source>
        <translation>Visa OID-bågnummer bredvid varje nodnamn</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="525"/>
        <source>The command is executed directly, not through a shell. The notification is written as JSON to standard input.</source>
        <translation>Kommandot körs direkt, inte via ett skal. Notifieringen skrivs som JSON till standardindata.</translation>
    </message>
</context>
<context>
    <name>PrivilegedPorts</name>
    <message>
        <location filename="../privilegedports.cpp" line="298"/>
        <source>The privileged-port helper did not run as root.</source>
        <translation>Hjälpprogrammet för privilegierad port kördes inte som root.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="319"/>
        <source>The privileged-port helper closed the connection without an answer.</source>
        <translation>Hjälpprogrammet för privilegierad port stängde anslutningen utan svar.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="348"/>
        <source>The privileged trap port could not be opened.</source>
        <translation>Den privilegierade trap-porten kunde inte öppnas.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="377"/>
        <source>The privileged-port helper is missing from this installation; set another trap port in Preferences, for example 10162.</source>
        <translation>Hjälpprogrammet för privilegierad port saknas i den här installationen; ange en annan trap-port i Inställningar, till exempel 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="395"/>
        <source>The runtime directory path is too long for the privileged-port helper; set another trap port in Preferences, for example 10162.</source>
        <translation>Sökvägen till körningskatalogen är för lång för hjälpprogrammet för privilegierad port; ange en annan trap-port i Inställningar, till exempel 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="406"/>
        <location filename="../privilegedports.cpp" line="421"/>
        <source>The privileged-port helper socket could not be created: %1</source>
        <translation>Socketen för hjälpprogrammet för privilegierad port kunde inte skapas: %1</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="462"/>
        <location filename="../privilegedports.cpp" line="508"/>
        <source>Authentication was cancelled; the notification receiver was not started on the privileged port.</source>
        <translation>Autentiseringen avbröts; notifikationsmottagaren startades inte på den privilegierade porten.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="479"/>
        <source>No password prompt is available: pkexec has no authentication agent and sudo was not found; set another trap port in Preferences, for example 10162.</source>
        <translation>Ingen lösenordsfråga är tillgänglig: pkexec har ingen autentiseringsagent och sudo hittades inte; ange en annan trap-port i Inställningar, till exempel 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="500"/>
        <source>Enter your administrator password to let SnmpB listen on the privileged trap port.</source>
        <translation>Ange ditt administratörslösenord så att SnmpB kan lyssna på den privilegierade trap-porten.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="530"/>
        <source>The administrator password could not be obtained; the notification receiver was not started on the privileged port.</source>
        <translation>Administratörslösenordet kunde inte hämtas; notifikationsmottagaren startades inte på den privilegierade porten.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="534"/>
        <source>The administrator password could not be obtained: %1</source>
        <translation>Administratörslösenordet kunde inte hämtas: %1</translation>
    </message>
</context>
<context>
    <name>QCommandLineParser</name>
    <message>
        <location filename="../main.cpp" line="150"/>
        <source>Displays version information.</source>
        <translation>Visar versionsinformation.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="144"/>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>SNMP MIB-bläddrare, redigerare och trap-mottagare</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="153"/>
        <source>MIB module file to open in the editor</source>
        <translation>MIB-modulfil att öppna i redigeraren</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="113"/>
        <source>cannot read file: %1</source>
        <translation>kan inte läsa filen: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="129"/>
        <source>not a MIB: file is too short</source>
        <translation>inte en MIB: filen är för kort</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="130"/>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>inte en MIB: ingen &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344"/>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>&quot;%1 DEFINITIONS ::= BEGIN&quot; saknas: det här är inte en MIB-modul.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346"/>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352"/>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>Modulen är inte avslutad: &quot;END&quot; saknas i slutet av filen.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359"/>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>En sträng inom citattecken avslutas aldrig. Allt efter den tolkas som text.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391"/>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Ingen matchande &quot;}&quot;: ingen klammerparentes är öppen här.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402"/>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Ingen matchande &quot;)&quot;: ingen parentes är öppen här.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414"/>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Det här &quot;{&quot; stängs aldrig. Vanligaste orsaken är en saknad OID-tilldelning eller en överflödig klammerparentes i en DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422"/>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Det här &quot;(&quot; stängs aldrig.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431"/>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>IMPORTS-satsen avslutas inte med &quot;;&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442"/>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Importer från &quot;%1&quot;, som inte finns i MIB-biblioteket. Importera den, eller så kan modulen inte kompileras.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474"/>
        <location filename="../miblint.cpp" line="510"/>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; är redan definierat på rad %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490"/>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Objektnamn inleds enligt konvention med en liten bokstav.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530"/>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Den här filen deklarerar %1 MODULE-IDENTITY-satser; en modul måste ha exakt en.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553"/>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; är inte definierad i den här modulen och importeras inte. Lägg till den i IMPORTS-satsen, annars kan OID:et inte lösas.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564"/>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Detta OID ({%1 %2}) är redan tilldelat på rad %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; saknar en SYNTAX-sats.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>OBJECT-TYPE &quot;%1&quot; saknar en STATUS-sats.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE &quot;%1&quot; saknar en åtkomstsats (MAX-ACCESS i SMIv2, ACCESS i SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659"/>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; är inte ett åtkomstvärde. Använd något av not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670"/>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; är inte ett STATUS-värde. Använd current, deprecated eller obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684"/>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Avslutande kommatecken före &quot;}&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701"/>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Text efter &quot;END&quot;. Allt här ignoreras av kompilatorn.</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="52"/>
        <location filename="../bookmarks.cpp" line="341"/>
        <location filename="../bookmarks.cpp" line="365"/>
        <source>Bookmark This OID</source>
        <translation>Bokmärk detta OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="56"/>
        <source>Bookmark name</source>
        <translation>Bokmärkesnamn</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="66"/>
        <source>Object identifier</source>
        <translation>Objektidentifierare</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="74"/>
        <source>Agent profile</source>
        <translation>Agentprofil</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="86"/>
        <source>Bookmark</source>
        <translation>Bokmärke</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="91"/>
        <location filename="../pollpanel.cpp" line="210"/>
        <source>&amp;Name</source>
        <translation>&amp;Namn</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="92"/>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="93"/>
        <source>A&amp;gent</source>
        <translation>A&amp;gent</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133"/>
        <source>Manage Bookmarks</source>
        <translation>Hantera bokmärken</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="137"/>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="139"/>
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="147"/>
        <source>Bookmarks</source>
        <translation>Bokmärken</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="175"/>
        <source>&amp;Restore</source>
        <translation>&amp;Återställ</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="176"/>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Välj det här bokmärkets agent och objekt i huvudfönstret</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="179"/>
        <location filename="../pollpanel.cpp" line="186"/>
        <source>&amp;Remove</source>
        <translation>&amp;Ta bort</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="180"/>
        <source>Remove the selected bookmark from the list</source>
        <translation>Ta bort det valda bokmärket från listan</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="311"/>
        <source>No bookmarks yet</source>
        <translation>Inga bokmärken ännu</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="323"/>
        <source>%1 — agent %2</source>
        <translation>%1 — agent %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="326"/>
        <source>current</source>
        <translation>aktuell</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="342"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>OID-fältet är tomt. Välj ett objekt i MIB-trädet eller en resultatrad, eller skriv ett OID och bokmärk det igen.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12"/>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID:t är tomt. Välj ett objekt eller skriv ett OID och bokmärk det igen.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19"/>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 är redan bokmärkt som &quot;%2&quot; för den här agenten. Ta bort det bokmärket eller välj en annan agent.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="127"/>
        <source>Edit Poll</source>
        <translation>Redigera avfrågning</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="128"/>
        <source>Create Poll</source>
        <translation>Skapa avfrågning</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="132"/>
        <source>Poll name</source>
        <translation>Avfrågningsnamn</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="138"/>
        <source>Poll interval in seconds</source>
        <translation>Avfrågningsintervall i sekunder</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142"/>
        <source>Agents to poll</source>
        <translation>Agenter att polla</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="163"/>
        <source>Variables to poll</source>
        <translation>Variabler att polla</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172"/>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173"/>
        <source>Object identifier to add</source>
        <translation>Objektidentifierare att lägga till</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="181"/>
        <source>&amp;Add</source>
        <translation>&amp;Lägg till</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="182"/>
        <source>Add &amp;Current</source>
        <translation>Lägg till &amp;aktuell</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="183"/>
        <source>Add the OID the address bar currently shows</source>
        <translation>Lägg till den OID som adressfältet visar just nu</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="189"/>
        <source>Start immediately</source>
        <translation>Starta omedelbart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="379"/>
        <location filename="../pollpanel.cpp" line="199"/>
        <source>Save</source>
        <translation>Spara</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="211"/>
        <source>Inter&amp;val</source>
        <translation>Inter&amp;vall</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="212"/>
        <source>&amp;Agents</source>
        <translation>&amp;Agenter</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="213"/>
        <source>&amp;Variables</source>
        <translation>&amp;Variabler</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320"/>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>OID-fältet är tomt. Ange en OID eller välj ett objekt i MIB-trädet först.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303"/>
        <source>%1 is not numeric (%2). Polls can chart counters, gauges, integers and time ticks.</source>
        <translation>%1 är inte numeriskt (%2). Endast Counter, Gauge, Integer och TimeTicks kan visas i diagram.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="328"/>
        <source>%1 is already in the variable list.</source>
        <translation>%1 finns redan i variabellistan.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54"/>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Namnet på pollningen är tomt. Ge pollningen ett namn som beskriver vad den bevakar.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61"/>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>En pollning med namnet &quot;%1&quot; finns redan. Välj ett annat namn.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68"/>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Intervallet måste vara mellan 1 och 3600 sekunder.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83"/>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>Pollningen har ingen agent. Lägg till minst en agentprofil att polla.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86"/>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>Pollningen har ingen variabel. Lägg till minst en OID att polla.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97"/>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 på %2 förekommer två gånger i variabellistan. Ta bort dubbletten.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="69"/>
        <location filename="../usmprofile.cpp" line="146"/>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Det finns ingen lagring av inloggningsuppgifter i operativsystemet här, så %1 ligger kvar på disken som klartext och kan bara läsas av ditt användarkonto. En dator med keyring eller keychain lagrar dem krypterat.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="193"/>
        <source>The agent rejected the request</source>
        <translation>Agenten avvisade begäran</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="225"/>
        <location filename="../vbview.cpp" line="229"/>
        <source>The agent rejected the request: %1</source>
        <translation>Agenten avvisade begäran: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271"/>
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>SNMPv1 har inga bekräftade notifieringar; en inform kräver v2c eller v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296"/>
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>Företags-OID:n %1 är inte i numerisk punktnotation.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320"/>
        <source>The notification&apos;s mandatory varbinds could not be encoded.</source>
        <translation>Notifieringens obligatoriska varbinds kunde inte kodas.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339"/>
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>Varbind %1 = %2 kan inte kodas.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="92"/>
        <source>The USM user %1 could not be seeded into the engine&apos;s user table.</source>
        <translation>USM-användaren %1 kunde inte läggas in i motorns användartabell.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="107"/>
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>Sändarsessionen till %1 kunde inte öppnas: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="133"/>
        <source>the library refused the message: %1</source>
        <translation>biblioteket avvisade meddelandet: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="305"/>
        <source>The TLS transport requires SNMPv3</source>
        <translation>TLS-transporten kräver SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="315"/>
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>TLS-certifikatmaterialet finns inte (cert: %1, trust: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="325"/>
        <source>The TLS transport needs a security name</source>
        <translation>TLS-transporten behöver ett säkerhetsnamn</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="345"/>
        <source>The TLS transport configuration could not be prepared</source>
        <translation>TLS-transportens konfiguration kunde inte förberedas</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="417"/>
        <source>No v3 user named %1 is seeded</source>
        <translation>Ingen v3-användare med namnet %1 har lagts in</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="423"/>
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>v3-profilen för %1 kan inte uppfyllas av denna motor</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="486"/>
        <source>The session to %1 could not be opened: %2</source>
        <translation>Sessionen till %1 kunde inte öppnas: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="504"/>
        <source>The TLS session was not established.</source>
        <translation>TLS-sessionen upprättades inte.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="556"/>
        <location filename="../snmpengine_netsnmp.cpp" line="683"/>
        <source>The engine is not bound to a target</source>
        <translation>Motorn är inte bunden till ett mål</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="563"/>
        <location filename="../snmpengine_netsnmp.cpp" line="690"/>
        <source>The request is not a command the engine can send</source>
        <translation>Begäran är inte ett kommando som motorn kan skicka</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="606"/>
        <source>Timeout: No Response from %1</source>
        <translation>Timeout: Inget svar från %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="829"/>
        <source>the boot counter entry is not a number</source>
        <translation>posten för boot-räknaren är inte ett tal</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="894"/>
        <source>the user file could not be opened</source>
        <translation>användarfilen kunde inte öppnas</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="972"/>
        <source>%1 user record(s) could not be seeded</source>
        <translation>%1 användarpost(er) kunde inte läggas in</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="773"/>
        <source>The trap receiver is not running</source>
        <translation>Trap-mottagaren körs inte</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="844"/>
        <source>the file could not be opened</source>
        <translation>filen kunde inte öppnas</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="167"/>
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>Varbind-OID %1 är inte i numerisk punktnotation.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="230"/>
        <source>The varbind %1 does not carry a numeric OID value.</source>
        <translation>Variabelbindningen %1 innehåller inget numeriskt OID-värde.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="247"/>
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>IP-adressvarbinden %1 innehåller inte fyra oktetter.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="268"/>
        <source>The varbind %1 cannot be encoded.</source>
        <translation>Varbinden %1 kan inte kodas.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="51"/>
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Förfrågan %1: kunde inte koda v3-svaret</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="161"/>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Förfrågan %1: datagram som inte kan avkodas, droppat</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="176"/>
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Förfrågan %1: nekad (v3 hanteras inte), droppad</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="187"/>
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Förfrågan %1: nekad (fel community), droppad</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="224"/>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Förfrågan %1: PDU-typ %2 stöds inte, droppad</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="349"/>
        <source>Request %1: could not encode the answer</source>
        <translation>Förfrågan %1: kunde inte koda svaret</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="363"/>
        <source>Request %1: dropped on purpose</source>
        <translation>Förfrågan %1: droppad avsiktligt</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="372"/>
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Förfrågan %1: %2 svarade (%3 varbindar)</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="211"/>
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; portar under 1024 kräver administratörsrättigheter i Linux och macOS -- ange en annan trap-port i Inställningar, till exempel 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="215"/>
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>Trap-lyssnaren %1 kunde inte bindas: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="246"/>
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>Trap-lyssnaren %1 kunde inte öppnas: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="326"/>
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>Ingen avisering som väntar på kvittens från %1 att besvara.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="84"/>
        <location filename="../querydetail.cpp" line="95"/>
        <source>Copy OID</source>
        <translation>Kopiera OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="85"/>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Kopiera det numeriska instans-OID:t till urklipp</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="93"/>
        <source>Copied</source>
        <translation>Kopierat</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="156"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="157"/>
        <source>Instance</source>
        <translation>Instans</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="158"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="159"/>
        <source>Also defined by</source>
        <translation>Definieras även av</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="160"/>
        <source>Syntax</source>
        <translation>Syntax</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="161"/>
        <source>Base type</source>
        <translation>Bastyp</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="162"/>
        <source>Access</source>
        <translation>Åtkomst</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="163"/>
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="164"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="165"/>
        <source>Indexes</source>
        <translation>Index</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="166"/>
        <source>Units</source>
        <translation>Enheter</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="167"/>
        <source>Values</source>
        <translation>Värden</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="168"/>
        <source>Reference</source>
        <translation>Referens</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="174"/>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Det här OID:t definieras inte av någon inläst MIB-modul. Läs in modulen som deklarerar det för att se dess syntax, åtkomst och beskrivning.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="184"/>
        <location filename="../querydetail.cpp" line="217"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="193"/>
        <source>Show hex</source>
        <translation>Visa hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="194"/>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Visa bytearna som agenten skickade som en hex-dump i stället för den formaterade texten</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="219"/>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Värdet som agenten returnerade, i den form som dess syntax definierar</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="238"/>
        <source>Wire type</source>
        <translation>Trådtyp</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="242"/>
        <source>Description</source>
        <translation>Beskrivning</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261"/>
        <source>&amp;Get</source>
        <translation>&amp;Hämta</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="262"/>
        <source>Get &amp;Next</source>
        <translation>Hämta &amp;nästa</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="263"/>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Gå igenom subträd</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="264"/>
        <source>&amp;Table View</source>
        <translation>&amp;Tabellvy</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="265"/>
        <source>S&amp;et…</source>
        <translation>S&amp;ätt…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="268"/>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Läs nästa instans i trädet (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="269"/>
        <source>Walk every instance at or below this object</source>
        <translation>Gå igenom alla instanser på eller under det här objektet</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="270"/>
        <source>Open the MIB table this object belongs to</source>
        <translation>Öppna MIB-tabellen som det här objektet tillhör</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="271"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Öppna värdeditorn med typstöd och skicka ett SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="273"/>
        <source>Copy &amp;Value</source>
        <translation>Kopiera &amp;värde</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="274"/>
        <source>Copy &amp;Row</source>
        <translation>Kopiera &amp;rad</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="275"/>
        <source>&amp;Close</source>
        <translation>&amp;Stäng</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="444"/>
        <source>(no MIB name)</source>
        <translation>(inget MIB-namn)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="458"/>
        <source>Unresolved object</source>
        <translation>Oupplöst objekt</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="499"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Härledd från INDEX-klausulen i raden som den här kolumnen tillhör.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="514"/>
        <source>%1 byte(s)</source>
        <translation>%1 byte</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="517"/>
        <source>%1 character(s)</source>
        <translation>%1 tecken</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="560"/>
        <source>This object is not part of a MIB table</source>
        <translation>Det här objektet ingår inte i någon MIB-tabell</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="561"/>
        <source>Open the table this object belongs to</source>
        <translation>Öppna tabellen som det här objektet tillhör</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="563"/>
        <source>%1 — Variable Binding</source>
        <translation>%1 — Variabelbindning</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="695"/>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 byte(s) selected from 0x%2</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="616"/>
        <source>Add to Watches</source>
        <translation>Lägg till i bevakningar</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="267"/>
        <source>Read this exact instance again, refreshing its row without leaving the results</source>
        <translation>Läs denna exakta instans igen och uppdatera dess rad utan att lämna resultatet</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="617"/>
        <source>Find in MIB tree</source>
        <translation>Sök i MIB-trädet</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="94"/>
        <source>raw: </source>
        <translation>rå: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169"/>
        <source>Object</source>
        <translation>Objekt</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="171"/>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="172"/>
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="173"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="174"/>
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="283"/>
        <location filename="../querymodels.cpp" line="314"/>
        <source>not available</source>
        <translation>ej tillgängligt</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="292"/>
        <source>Column %1</source>
        <translation>Kolumn %1</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="335"/>
        <source>Index instance %1</source>
        <translation>Indexinstans %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="150"/>
        <source>Filter results by OID, name or value</source>
        <translation>Filtrera resultat efter OID, namn eller värde</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="152"/>
        <source>Filter results</source>
        <translation>Filtrera resultat</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="154"/>
        <source>Hide errors</source>
        <translation>Dölj fel</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="155"/>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Dölj rader vars status rapporterar ett undantag (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="158"/>
        <source>Copy</source>
        <translation>Kopiera</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="159"/>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Kopiera de markerade raderna som tabbseparerad text (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="161"/>
        <source>Copy all</source>
        <translation>Kopiera alla</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="162"/>
        <source>Copy every visible row, with a header line</source>
        <translation>Kopiera alla synliga rader, med en rubrikrad</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="164"/>
        <source>Export CSV</source>
        <translation>Exportera CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="165"/>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Skriv de synliga raderna till en CSV-fil (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="402"/>
        <source>Query results</source>
        <translation>Frågeresultat</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="403"/>
        <source>Table view result</source>
        <translation>Resultat för tabellvy</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="405"/>
        <source>No query has been run yet</source>
        <translation>Ingen fråga har körts ännu</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="774"/>
        <source>%1 of %2 rows</source>
        <translation>%1 av %2 rader</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>Export Query Results</source>
        <translation>Exportera frågeresultat</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>CSV files (*.csv)</source>
        <translation>CSV-filer (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="956"/>
        <location filename="../queryview.cpp" line="964"/>
        <source>Could not write %1: %2</source>
        <translation>Det gick inte att skriva %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="969"/>
        <source>Exported %1 rows to %2</source>
        <translation>Exporterade %1 rader till %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1042"/>
        <location filename="../queryview.cpp" line="1056"/>
        <source>Show Details…</source>
        <translation>Visa detaljer…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1044"/>
        <source>Get</source>
        <translation>Hämta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1045"/>
        <source>Get Next</source>
        <translation>Hämta nästa</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1046"/>
        <source>Walk Subtree</source>
        <translation>Gå igenom underträd</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1047"/>
        <source>Table View</source>
        <translation>Tabellvy</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1049"/>
        <location filename="../queryview.cpp" line="1057"/>
        <source>Set…</source>
        <translation>Ange…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1050"/>
        <location filename="../queryview.cpp" line="1058"/>
        <source>Add to Watches</source>
        <translation>Lägg till i bevakningar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1070"/>
        <source>Copy Cell</source>
        <translation>Kopiera cell</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1071"/>
        <source>Copy Row</source>
        <translation>Kopiera rad</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1073"/>
        <source>Copy All Rows</source>
        <translation>Kopiera alla rader</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="167"/>
        <source>Refresh</source>
        <translation>Uppdatera</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="171"/>
        <source>Rotate</source>
        <translation>Rotera</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="168"/>
        <source>Refresh the current table</source>
        <translation>Uppdatera den aktuella tabellen</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="172"/>
        <source>Rotate the table by 90 degrees</source>
        <translation>Rotera tabellen 90 grader</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1064"/>
        <source>Create Row…</source>
        <translation>Skapa rad…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1065"/>
        <source>Delete Row…</source>
        <translation>Ta bort rad…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1124"/>
        <location filename="../queryview.cpp" line="1132"/>
        <location filename="../queryview.cpp" line="1138"/>
        <source>Create Row</source>
        <translation>Skapa rad</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1149"/>
        <source>Delete Row</source>
        <translation>Ta bort rad</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1125"/>
        <source>Row index instance (dotted numeric):</source>
        <translation>Radindexinstans (punkseparerad numerisk):</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1133"/>
        <source>Invalid row index instance. Use dotted numeric arcs such as 7 or 1.2.</source>
        <translation>Ogiltig radindexinstans. Använd numeriska delar med punkt, till exempel 7 eller 1.2.</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1139"/>
        <source>Set %1 to createAndGo(4) for instance %2?</source>
        <translation>Ange %1 till createAndGo(4) för instans %2?</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1150"/>
        <source>Set %1 to destroy(6) for instance %2?</source>
        <translation>Ange %1 till destroy(6) för instans %2?</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="175"/>
        <source>Auto-refresh</source>
        <translation>Automatisk uppdatering</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="176"/>
        <source>Refresh the table automatically while the Table View is open</source>
        <translation>Uppdatera tabellen automatiskt medan tabellvyn är öppen</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="184"/>
        <source>Refresh interval</source>
        <translation>Uppdateringsintervall</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="185"/>
        <source>Seconds between automatic table refreshes</source>
        <translation>Sekunder mellan automatiska tabelluppdateringar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="183"/>
        <source> s</source>
        <translation> s</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1051"/>
        <location filename="../queryview.cpp" line="1059"/>
        <source>Find in MIB tree</source>
        <translation>Sök i MIB-trädet</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16"/>
        <source>Replace Text</source>
        <translation>Ersätt text</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39"/>
        <source>R&amp;eplace:</source>
        <translation>&amp;Ersätt:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52"/>
        <source>&amp;Find:</source>
        <translation>&amp;Sök:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99"/>
        <source>Options</source>
        <translation>Alternativ</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120"/>
        <source>&amp;Whole words only</source>
        <translation>Endast &amp;hela ord</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127"/>
        <source>Case &amp;sensitive</source>
        <translation>Skiftläges&amp;känslig</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134"/>
        <source>Search &amp;backward</source>
        <translation>Sök &amp;bakåt</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175"/>
        <source>&amp;Replace</source>
        <translation>&amp;Ersätt</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165"/>
        <source>Find &amp;Next</source>
        <translation>Sök &amp;nästa</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196"/>
        <source>Replace &amp;All</source>
        <translation>Ersätt &amp;alla</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186"/>
        <source>&amp;Close</source>
        <translation>&amp;Stäng</translation>
    </message>
</context>
<context>
    <name>SnapshotCompareDialog</name>
    <message>
        <location filename="../snapshotdialog.cpp" line="72"/>
        <source>Device Snapshot Compare</source>
        <translation>Jämför enhetsögonblicksbilder</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Change</source>
        <translation>Ändring</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="83"/>
        <source>Open two snapshot files to compare.</source>
        <translation>Öppna två ögonblicksbildfiler att jämföra.</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="85"/>
        <source>Open…</source>
        <translation>Öppna…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="86"/>
        <source>Export CSV…</source>
        <translation>Exportera CSV…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="87"/>
        <source>Export HTML…</source>
        <translation>Exportera HTML…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="88"/>
        <source>Close</source>
        <translation>Stäng</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="116"/>
        <source>Select Before Snapshot</source>
        <translation>Välj ögonblicksbild före</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="121"/>
        <source>Select After Snapshot</source>
        <translation>Välj ögonblicksbild efter</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="117"/>
        <location filename="../snapshotdialog.cpp" line="122"/>
        <source>Snapshot JSON (*.json)</source>
        <translation>Ögonblicksbild JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="195"/>
        <source>%1 added, %2 removed, %3 changed, %4 unchanged</source>
        <translation>%1 tillagda, %2 borttagna, %3 ändrade, %4 oförändrade</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>Save Comparison CSV</source>
        <translation>Spara jämförelse CSV</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>CSV files (*.csv)</source>
        <translation>CSV-filer (*.csv)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>Save Comparison HTML</source>
        <translation>Spara jämförelse HTML</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>HTML files (*.html)</source>
        <translation>HTML-filer (*.html)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="212"/>
        <location filename="../snapshotdialog.cpp" line="230"/>
        <source>Could not write %1: %2</source>
        <translation>Kunde inte skriva %1: %2</translation>
    </message>
</context>
<context>
    <name>SnmpB::NetSnmpEngine</name>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="542"/>
        <source>The session was closed before the request completed</source>
        <translation>Sessionen stängdes innan begäran slutfördes</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="164"/>
        <source>%1 is the display text of this type&apos;s DISPLAY-HINT (%2), not the octets to send. Type the value as hex with a 0x prefix (for example 0x00a1ff).</source>
        <translation>%1 är visningstexten för den här typens DISPLAY-HINT (%2), inte oktetterna som ska skickas. Ange värdet som hexadecimalt med prefixet 0x (till exempel 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="99"/>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 ligger utanför det intervall som den här typen tillåter (%2). Ange ett värde mellan dem, eller ett namngivet värde.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104"/>
        <source> The type is %1.</source>
        <translation> Typen är %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130"/>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 är längre än TimeTicks kan rymma. Räknaren rymmer hundradelar av en sekund, 0 till 4294967295 – cirka 497 dagar – så en längre varaktighet kan inte anges.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139"/>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Hex måste bestå av ett jämnt antal siffror efter 0x, till exempel 0x00a1ff. Vanlig text accepteras också och skickas som UTF-8-byte.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="270"/>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 är inte ett namngivet värde för den här typen. De namngivna värdena är: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="277"/>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 och %2 betecknar olika värden. Ange bara etiketten, bara numret, eller rätta numret i parentesen.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="311"/>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 är inte ett namngivet värde för den här typen. De namngivna värdena är: %2. Ett vanligt tal accepteras också.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="325"/>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 är inte ett icke-negativt tal. Räknare räknar uppåt: ange ett värde från 0 till 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="339"/>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 är inte ett heltal. Ange ett tal, eller ett namngivet värde i formen &quot;etikett (nummer)&quot;.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="402"/>
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="405"/>
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="408"/>
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="416"/>
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>%1 är inte ett 64-bitars räknarvärde. Ange ett tal från 0 till 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="457"/>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 är inte en varaktighet. Ange det format som programmet visar (till exempel &quot;14d 06:56:07.89&quot; eller &quot;7.89&quot;) eller råvärdet i hundradelssekunder.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="576"/>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 är för högt. Det här formuläret accepterar bitnummer upp till 1023, och ingen MIB namnger bitar bortom några tiotal; ett längre värde anges som hex (till exempel 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589"/>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 är inte ett bitnamn för den här typen. De namngivna bitarna är: %2. Bitnummer och 0x-hex accepteras också.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="634"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde. Ange det punktseparerat och numeriskt (till exempel 1.3.6.1.2.1.1.5.0); råkolumnen i en resultatrad har exakt det här formatet.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="671"/>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 har inte fyra byte. En IPv4-adress är fyra byte: ange den punktseparerad (192.0.2.10) eller ange exakt fyra hex-byte (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="684"/>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 är inte en IPv4-adress. Ange den punktseparerad (till exempel 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="691"/>
        <source>This syntax cannot be set.</source>
        <translation>Den här syntaxen kan inte ställas in.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="703"/>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID:n är tom. Ange den punktseparerad och numeriskt (till exempel 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="708"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde. Ange det punktseparerat och numeriskt (till exempel 1.3.6.1.2.1.1.5.0), med högst 128 bågar.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="718"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde: båge %2 är inte ett tal. Ange det punktseparerat och numeriskt (till exempel 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="727"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde: båge %2 får inte plats i en osignerad subidentifierare.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="735"/>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde: vid %2 är den andra bågen högst 39 (RFC 2578 avsnitt 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="741"/>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 är inte ett OBJECT IDENTIFIER-värde: den första bågen är högst 2 (RFC 2578 avsnitt 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="114"/>
        <location filename="../snmpb.cpp" line="128"/>
        <source>Unable to drop root privileges: %1</source>
        <translation>Det gick inte att släppa root-behörigheter: %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="141"/>
        <location filename="../snmpb.cpp" line="161"/>
        <location filename="../snmpb.cpp" line="740"/>
        <location filename="../snmpb.cpp" line="803"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="555"/>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>MIB-inläsningen vid start slutfördes på %1 ms. Loggfliken visar var varje inläsning lade sin tid (kompilering kontra trädbygge).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="589"/>
        <source>MIB Explorer</source>
        <translation>MIB-utforskaren</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="622"/>
        <source>Query Results</source>
        <translation>Frågeresultat</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="623"/>
        <source>Watches</source>
        <translation>Bevakningar</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="624"/>
        <source>Polls</source>
        <translation>Pollningar</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="625"/>
        <source>Trap Receiver</source>
        <translation>Trap-mottagare</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="626"/>
        <source>Log</source>
        <translation>Logg</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="627"/>
        <source>Discovery</source>
        <translation>Upptäckt</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="628"/>
        <source>MIB Library</source>
        <translation>MIB-bibliotek</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="734"/>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Inställningarna kan inte sparas: %1 är inte skrivbar.

Profiler, MIB-sökvägar och fönsterlayouten går förlorade när SnmpB avslutas. Åtgärda behörigheterna för den katalogen eller peka XDG_CONFIG_HOME mot en katalog som du äger.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="804"/>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Byta gränssnittsspråk till %1? Programmet startas om.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="865"/>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Bokmärkets agent &quot;%1&quot; finns inte längre; den för närvarande valda agenten används fortfarande. Lägg till profilen igen eller redigera bokmärket.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="881"/>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>Det bokmärkta OID:t %1 matchar inte något objekt i de inläsda MIB-modulerna. Läs in dess modul eller kontrollera bokmärket.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1179"/>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB-bläddrare, MIB-redigerare och trap-mottagare.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Upphovsrätt&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (ursprunglig författare)&lt;br&gt;Projektsida: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Ursprungligt projekt: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Implementerade standarder&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;USM-sekretess — AES, RFC 3826&lt;br&gt;USM-autentisering — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP över TCP — RFC 3430&lt;br&gt;SNMP över TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID-identifiering — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) är en åtkomstkontrollmodell på agent-sidan och implementeras inte av en hanteringsapplikation.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Byggd med&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP-motor och MIB-kompilator) — &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licens&lt;/b&gt;&lt;br&gt;Detta program är fri programvara: du kan distribuera det vidare och/eller ändra det enligt villkoren i GNU General Public License såsom publicerad av Free Software Foundation, antingen version 2 av licensen eller (enligt ditt val) någon senare version.&lt;br&gt;Detta program distribueras i hopp om att det ska vara användbart, men UTAN NÅGON GARANTI; utan ens den underförstådda garantin för SÄLJBARHET eller LÄMPLIGHET FÖR ETT VISST ÄNDAMÅL. Se GNU General Public License för fler detaljer: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Källkod&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1245"/>
        <source>Build %1</source>
        <translation>Bygg %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1247"/>
        <source>About SnmpB</source>
        <translation>Om SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="479"/>
        <location filename="../snmpb.cpp" line="939"/>
        <location filename="../snmpb.cpp" line="949"/>
        <location filename="../snmpb.cpp" line="958"/>
        <source>Go to OID</source>
        <translation>Gå till OID</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="480"/>
        <location filename="../snmpb.cpp" line="959"/>
        <source>No loaded MIB node matches OID %1. Load the module that defines it in Tools -&gt; MIB Library.</source>
        <translation>Ingen inläst MIB-nod matchar OID %1. Läs in modulen som definierar den under Verktyg -&gt; MIB-bibliotek.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="940"/>
        <source>OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):</source>
        <translation>OID (numerisk med punkter, till exempel 1.3.6.1.2.1.1.5.0):</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="164"/>
        <source>build %1</source>
        <translation>bygg %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="303"/>
        <location filename="../snmpb.cpp" line="320"/>
        <source>Device Snapshot</source>
        <translation>Enhetsögonblicksbild</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="311"/>
        <source>Save Device Snapshot</source>
        <translation>Spara enhetsögonblicksbild</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="312"/>
        <source>JSON files (*.json)</source>
        <translation>JSON-filer (*.json)</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="321"/>
        <source>Could not write %1: %2</source>
        <translation>Kunde inte skriva %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="325"/>
        <source>Snapshot saved to %1</source>
        <translation>Ögonblicksbilden sparades till %1</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="55"/>
        <source>Poll graph</source>
        <translation>Pollningsdiagram</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="56"/>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Inga prover ännu. Diagrammet fylls på medan pollningen körs.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62"/>
        <source>%1 is not set.</source>
        <translation>%1 är inte satt.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67"/>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 måste vara en absolut sökväg: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74"/>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 får inte innehålla &quot;..&quot;: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82"/>
        <source>%1 does not exist: %2</source>
        <translation>%1 finns inte: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87"/>
        <source>%1 is not a directory: %2</source>
        <translation>%1 är inte en katalog: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92"/>
        <source>%1 is not a file: %2</source>
        <translation>%1 är inte en fil: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114"/>
        <source>cannot read the certificate: %1</source>
        <translation>kan inte läsa certifikatet: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121"/>
        <source>not a PEM certificate: %1</source>
        <translation>inte ett PEM-certifikat: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133"/>
        <source>cannot read the private key: %1</source>
        <translation>Kan inte läsa den privata nyckeln: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="215"/>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>TLS-säkerhetsnamnet är tomt. Agenten härleder det från klientcertifikatet och åtkomstkontrollen kontrolleras mot det.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="222"/>
        <source>Unsupported minimum TLS version.</source>
        <translation>Lägsta TLS-version stöds inte.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="259"/>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Den privata nyckeln tillhör inte certifikatet: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="267"/>
        <source>The client certificate is not valid yet: %1</source>
        <translation>Klientcertifikatet är ännu inte giltigt: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="274"/>
        <source>The client certificate has expired: %1</source>
        <translation>Klientcertifikatet har gått ut: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="287"/>
        <source>Cannot allocate the trust store.</source>
        <translation>Kan inte allokera förtroendelagret.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="298"/>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Förtroendelagret innehåller inga användbara CA-certifikat (kör c_rehash för en katalog): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="313"/>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Det pinnade fingeravtrycket måste vara en SHA-256-sammanfattning (64 hexadecimala siffror).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="346"/>
        <source>Trap log (%1)</source>
        <translation>Trap-logg (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="795"/>
        <source>Export All Traps…</source>
        <translation>Exportera alla trap…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="796"/>
        <source>Export Selected Traps…</source>
        <translation>Exportera markerade trap…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="841"/>
        <source>Clear Log</source>
        <translation>Rensa logg</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1070"/>
        <location filename="../trap.cpp" line="1083"/>
        <location filename="../trap.cpp" line="1103"/>
        <location filename="../trap.cpp" line="1152"/>
        <source>Export traps</source>
        <translation>Exportera trap</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1071"/>
        <source>There is no trap to export.</source>
        <translation>Det finns ingen trap att exportera.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1075"/>
        <source>CSV file (*.csv)</source>
        <translation>CSV-fil (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1076"/>
        <source>JSON file (*.json)</source>
        <translation>JSON-fil (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1104"/>
        <location filename="../trap.cpp" line="1153"/>
        <source>Cannot write %1: %2</source>
        <translation>Kan inte skriva %1: %2</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="803"/>
        <source>Acknowledge Selected</source>
        <translation>Bekräfta markerade</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="804"/>
        <source>Unacknowledge Selected</source>
        <translation>Ångra bekräftelse för markerade</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="817"/>
        <source>Suppress This Notification Type</source>
        <translation>Ignorera denna meddelandetyp</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="818"/>
        <source>Suppress This Source</source>
        <translation>Ignorera denna källa</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="824"/>
        <source>Clear Suppression Rules</source>
        <translation>Rensa undertryckningsregler</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="826"/>
        <source>Delay Hook for This Notification…</source>
        <translation>Fördröj åtgärd för denna notifiering…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="830"/>
        <source>Cancel Delayed Hooks for This Notification Type</source>
        <translation>Avbryt fördröjda åtgärder för denna notifieringstyp</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="834"/>
        <source>Cancel Delayed Hooks for This Source</source>
        <translation>Avbryt fördröjda åtgärder för denna källa</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="838"/>
        <source>Clear Delay and Cancellation Rules</source>
        <translation>Rensa regler för fördröjning och avbrytande</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="888"/>
        <source>Delay notification command</source>
        <translation>Fördröj notifieringskommando</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="889"/>
        <source>Delay in milliseconds:</source>
        <translation>Fördröjning i millisekunder:</translation>
    </message>
</context>
<context>
    <name>TrapHook</name>
    <message>
        <location filename="../traphook.cpp" line="216"/>
        <source>Could not start notification command: %1</source>
        <translation>Kunde inte starta aviseringskommandot: %1</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="199"/>
        <source>Notification command crashed.</source>
        <translation>Aviseringskommandot kraschade.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="202"/>
        <source>Notification command exited with status %1.</source>
        <translation>Aviseringskommandot avslutades med status %1.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="141"/>
        <source>Notification command is empty or invalid.</source>
        <translation>Aviseringskommandot är tomt eller ogiltigt.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="78"/>
        <source>Notification command queue is full; further notifications are dropped.</source>
        <translation>Kön för aviseringskommandon är full; ytterligare aviseringar ignoreras.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="173"/>
        <source>Notification command timed out after %1 ms.</source>
        <translation>Aviseringskommandot fick timeout efter %1 ms.</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="137"/>
        <location filename="../trap.cpp" line="171"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="142"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enheter:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="147"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Modul:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="157"/>
        <location filename="../trap.cpp" line="165"/>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="179"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Företag:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="181"/>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="188"/>
        <source>Community: %1</source>
        <translation>Community: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="209"/>
        <source>Bindings (%1)</source>
        <translation>Bindningar (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="81"/>
        <source>Error</source>
        <translation>Fel</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="85"/>
        <source>Major</source>
        <translation>Allvarlig</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="87"/>
        <source>Warning</source>
        <translation>Varning</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="88"/>
        <source>Info</source>
        <translation>Information</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="93"/>
        <source>Yes</source>
        <translation>Ja</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="132"/>
        <source>Name:</source>
        <translation>Namn:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="154"/>
        <source>Reference:</source>
        <translation>Referens:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="162"/>
        <source>Description:</source>
        <translation>Beskrivning:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="204"/>
        <source>Notification command suppressed by rule: %1</source>
        <translation>Aviseringskommandot undertrycktes av regel: %1</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22"/>
        <source>SNMPv3 USM Profiles</source>
        <translation>SNMPv3 USM-profiler</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72"/>
        <source>Security</source>
        <translation>Säkerhet</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101"/>
        <location filename="../usmprofile.ui" line="137"/>
        <source>None</source>
        <translation>Ingen</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="175"/>
        <source>Privacy Protocol</source>
        <translation>Sekretessprotokoll</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="186"/>
        <source>Authentication Password</source>
        <translation>Autentiseringslösenord</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="197"/>
        <source>Authentication Protocol</source>
        <translation>Autentiseringsprotokoll</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="208"/>
        <source>Privacy Password</source>
        <translation>Sekretesslösenord</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="222"/>
        <source>User</source>
        <translation>Användare</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="250"/>
        <source>Security User Name</source>
        <translation>Säkerhetsanvändarnamn</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="663"/>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Lösenfrasen är kortare än 8 oktetter (RFC 3414:s minimikrav; den lokaliseras från sina UTF-8-byte och icke-ASCII-tecken räknas som mer än en byte vardera).</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="669"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <location filename="../usmprofile.cpp" line="184"/>
        <source>&amp;New USM profile</source>
        <translation>&amp;Ny USM-profil</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="186"/>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Ta bort USM-profil</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="324"/>
        <source>USM users</source>
        <translation>USM-användare</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="333"/>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB kunde inte spara USM-användarna: operativsystemets autentiseringsarkiv kunde inte nås, till exempel eftersom nyckelringen är låst. Ingenting skrevs; användarna på disken är oförändrade.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="480"/>
        <source>Actions</source>
        <translation>Åtgärder</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16"/>
        <source>Multiple Variable Bindings</source>
        <translation>Flera variabelbindningar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22"/>
        <source>Binding Operation</source>
        <translation>Bindningsoperation</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106"/>
        <source>&amp;Close</source>
        <translation>&amp;Stäng</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123"/>
        <source>SNMP Operation</source>
        <translation>SNMP-operation</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28"/>
        <source>&amp;New</source>
        <translation>&amp;Ny</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42"/>
        <source>&amp;Edit</source>
        <translation>&amp;Redigera</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56"/>
        <source>&amp;Delete</source>
        <translation>&amp;Ta bort</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67"/>
        <source>Delete A&amp;ll</source>
        <translation>Ta bort a&amp;lla</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81"/>
        <source>Move &amp;Up</source>
        <translation>Flytta &amp;upp</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95"/>
        <source>Move Do&amp;wn</source>
        <translation>Flytta &amp;ned</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="129"/>
        <source>&amp;Get</source>
        <translation>&amp;Get</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="140"/>
        <source>Get &amp;Next</source>
        <translation>Get &amp;Next</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="151"/>
        <source>Get &amp;Bulk</source>
        <translation>Get &amp;Bulk</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="162"/>
        <source>&amp;Set</source>
        <translation>&amp;Set</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="189"/>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199"/>
        <source>Syntax</source>
        <translation>Syntax</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="73"/>
        <location filename="../varbindsdialog.cpp" line="117"/>
        <source>New VarBind</source>
        <translation>Ny VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="151"/>
        <location filename="../varbindsdialog.cpp" line="157"/>
        <source>Edit VarBind</source>
        <translation>Redigera VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152"/>
        <source>Select a single variable binding</source>
        <translation>Välj en enskild variabelbindning</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49"/>
        <source>changed</source>
        <translation>ändrad</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="83"/>
        <source>previous: %1</source>
        <translation>föregående: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="119"/>
        <source>Object</source>
        <translation>Objekt</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="121"/>
        <source>Value</source>
        <translation>Värde</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="122"/>
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="123"/>
        <source>Changed</source>
        <translation>Ändrad</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="31"/>
        <source>Add Current</source>
        <translation>Lägg till aktuell</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32"/>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fäst OID:n som visas i adressfältet</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33"/>
        <source>Add watch</source>
        <translation>Lägg till bevakning</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="35"/>
        <source>Remove</source>
        <translation>Ta bort</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36"/>
        <source>Remove the selected watch (Delete)</source>
        <translation>Ta bort den valda bevakningen (Delete)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="37"/>
        <source>Remove watch</source>
        <translation>Ta bort bevakning</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39"/>
        <source>Refresh</source>
        <translation>Uppdatera</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="41"/>
        <source>Query every watch against the currently selected agent</source>
        <translation>Fråga alla bevakningar mot den valda agenten</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="42"/>
        <source>Refresh watches</source>
        <translation>Uppdatera bevakningar</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="65"/>
        <source>Watches</source>
        <translation>Bevakningar</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="156"/>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Inga bevakningar fästa ännu. Lägg till en från adressfältet.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="178"/>
        <source>%1 watches restored from the previous session.</source>
        <translation>%1 bevakningar återställdes från föregående session.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="187"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>OID-fältet är tomt. Välj ett objekt i MIB-trädet eller en resultatrad, eller skriv en OID och lägg till bevakningen igen.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="200"/>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 är redan fäst. En bevakning besvarar en fråga en gång, inte två.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="206"/>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>%1 fäst. Tryck på Uppdatera för att fråga den.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="216"/>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Inget att uppdatera. Lägg till en bevakning först.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="223"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>SNMP-sessionen är inte redo. Kontrollera startmeddelandet på fliken Logg och uppdatera sedan igen.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="231"/>
        <source>Another SNMP operation is in progress; the watch refresh was skipped.</source>
        <translation>En annan SNMP-åtgärd pågår; uppdateringen av bevakningen hoppades över.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="285"/>
        <source>%1 answered</source>
        <translation>%1 svarade</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="286"/>
        <source>%1 failed</source>
        <translation>%1 misslyckades</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="287"/>
        <source>%1 changed</source>
        <translation>%1 ändrades</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="289"/>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 frågades inte: begäran misslyckades och återstående bevakningar går till samma agent.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="291"/>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Uppdaterade %1 bevakningar: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="292"/>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="311"/>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Ingen bevakning markerad. Klicka eller använd piltangenterna till en rad och ta sedan bort den.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="320"/>
        <source>Removed the watch for %1.</source>
        <translation>Tog bort bevakningen för %1.</translation>
    </message>
</context>
</TS>
