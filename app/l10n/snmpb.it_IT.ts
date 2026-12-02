<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="it_IT">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>non in ascolto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>ricezione disabilitata: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>in ascolto su %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>Rifiutato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>Sconosciuto</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>Notifica rifiutata: %1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>il file non contiene una voce per questa installazione</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>impossibile aprire il file</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>l'engine ID memorizzato è troppo lungo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>il file è danneggiato</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>impossibile creare il file (la directory è scrivibile?)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>impossibile spostare il nuovo file nella posizione corretta</translation>
    </message>
    <message>
        <location line="+2" />
        <source>status %1</source>
        <translation>stato %1</translation>
    </message>
    <message>
        <location line="+82" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Impossibile leggere il contatore di avvio dell'engine SNMPv3 da %1:
%2.

Le richieste SNMPv3 funzionano comunque; il contatore parte da zero, quindi un agente che ricorda questo client può rispondere NotInTimeWindow finché non lo apprende di nuovo.</translation>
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
        <translation>Impossibile scrivere il contatore di avvio dell'engine SNMPv3 in %1:
%2.

Correggi i permessi di quella directory. Senza il contatore, un agente può rifiutare le richieste di questo client come replay dopo un riavvio.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Impossibile creare il modello di elaborazione dei messaggi SNMPv3: %1.

SNMPv1 e v2c non sono interessati; le richieste SNMPv3 falliranno finché il problema non viene risolto.</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La sessione SNMP non è pronta. Controlla il messaggio di avvio nella scheda Log.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>L'OID di questa richiesta non è valido: %1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Il profilo TLS "%1" richiede SNMPv3 (TSM). Seleziona SNMPv3 per questo agente.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>Indirizzo o nome DNS non valido: %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>Impossibile usare le impostazioni TLS del profilo "%1": %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>Impossibile stabilire il contesto TLS del profilo "%1": %2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>Impossibile inviare la richiesta %1: %2</translation>
    </message>
    <message>
        <location line="+33" />
        <location line="+1410" />
        <location line="+178" />
        <source>Query started</source>
        <translation>Interrogazione avviata</translation>
    </message>
    <message>
        <location line="-1571" />
        <location line="+1411" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Completato: 1 richiesta, 1 oggetto — un singolo oggetto senza elementi sotto, quindi è stato usato GET.</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>La risposta non conteneva alcuna associazione di variabili (varbind)</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID non crescente: il walk si è fermato a %1</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Fermato dopo %1 richiesta/e, %2 oggetto/i</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Completato: %1 richiesta/e, %2 oggetto/i</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agente su %1:%2 non ha risposto alla richiesta dell'engine ID RFC 5343:
%3

O la connessione TLS non è mai stata stabilita, oppure è stata stabilita e l'agente non risponde a snmpEngineID.0. Verifica che l'agente fornisca TLS su quella porta e che consideri attendibile questo certificato client; se entrambe le condizioni sono vere, inserisci l'engine ID dell'agente nel campo contesto SNMPv3 del profilo.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>La connessione TLS a %1:%2 non è riuscita prima dello scambio dell'engine ID:
%3

Verifica che l'agente accetti TLS su quella porta e che consideri attendibile questo certificato client.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>La risposta dell'agente con l'engine ID non conteneva alcun varbind.

Inserisci l'engine ID dell'agente nel campo contesto SNMPv3 del profilo.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agente ha risposto alla richiesta dell'engine ID con %1.

Inserisci l'engine ID dell'agente nel campo contesto SNMPv3 del profilo.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agente ha restituito un engine ID vuoto.

Inserisci l'engine ID dell'agente nel campo contesto SNMPv3 del profilo.</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>La richiesta non è stata costruita: il profilo agente corrente non può essere usato (vedi il messaggio appena mostrato).</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Il profilo agente "%1" non esiste più. Aggiungilo di nuovo o rimuovi questa serie dal polling.</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>L'agente non ha risposto: %1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>L'agente ha rifiutato la richiesta: %1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>Fine della vista MIB</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM senza risposta: %1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Interrotto dopo %1 richiesta/e, %2 riga/righe</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>Caricamento di %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>Errore di trasporto: %1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>nulla in corrispondenza o al di sotto di %1; il prossimo oggetto dell'agente è %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 è il nodo di uno scalare; la sua istanza è %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 è un nodo di tipo %2, non un'istanza; usa Get Next, Bulk o Walk per raggiungere le istanze sottostanti</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>tabella</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>colonna di tabella</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>gruppo</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Completato: 0 oggetto/i: l'agente non ha restituito nulla in corrispondenza o al di sotto di %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Completato: 0 oggetto/i: %1.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID duplicato/i accorpato/i</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set completato: %1 oggetto/i</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Set non riuscito: %1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Set avviato</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Interruzione: la selezione non è una tabella né una riga</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>Interruzione: la tabella non ha righe</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>Istanza</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>Raccolta degli oggetti della tabella…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>Impossibile leggere la tabella: impossibile inviare la prima richiesta di riga</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID non crescente: l'agente ha restituito di nuovo %1</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>Impossibile leggere la tabella: impossibile inviare una richiesta di riga</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>Impossibile leggere la tabella: impossibile inviare una richiesta di cella</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>non disponibile</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>Impossibile leggere la tabella: %1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Timeout: nessuna risposta da %1 dopo %2s x %3 tentativi</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>Nessuna risposta ricevuta: %1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>Impossibile leggere la tabella: impossibile inviare la richiesta di riga successiva</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>Completato: %1 riga/righe</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>Seleziona l'istanza della tabella da interrogare</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>Digita l'istanza della tabella da interrogare</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>Digita un'istanza</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>Oggetto inesistente</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>Istanza inesistente</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>Seleziona istanza</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="+94" />
        <source>Profile</source>
        <translation>Profilo</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP di destinazione</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>Indirizzo/nome host</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>Porta dell'agente</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>Timeout e tentativi</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>Timeout (s)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>Tentativi</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>Selezionare la versione SNMP da usare</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>Versione SNMP supportata</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Le community string specifiche per SNMPv1/v2c possono essere inserite qui</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Community</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Read community</source>
        <translation>Community di lettura</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>Community di scrittura</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>Profili agente SNMP</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>Trasporto</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP è il valore predefinito di SNMP. TCP è RFC 3430, per agenti che non accettano datagrammi (o che un firewall lascia passare solo come flusso).</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) o TLS su TCP (RFC 6353). TLS richiede SNMPv3 con il Transport Security Model (TSM); i campi utente USM non si applicano.</translation>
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
        <translation> s</translation>
    </message>
    <message>
        <location line="+85" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà generali&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà GETBULK&lt;/span&gt;</translation>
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
        <translation>Non-repeaters</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Ripetizioni massime</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>Contesto SNMPv3</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>Nome contesto</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>Engine ID del contesto</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>Utente SNMPv3 (USM)</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>Livello di sicurezza</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>Nome di sicurezza</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS è SNMPv3 con il Transport Security Model (RFC 5591): il certificato prova l'identità, quindi non viene usato alcun utente USM. Il nome di sicurezza seguente deve corrispondere a quello che l'agente ricava da questo certificato client (net-snmp: certSecName; SNMP4J: la mappatura del certificato). I percorsi devono essere assoluti.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Client certificate</source>
        <translation>Certificato client</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Certificate (PEM)</source>
        <translation>Certificato (PEM)</translation>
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
        <translation>Chiave privata (PEM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>Passphrase della chiave</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>Archivio attendibile (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>Nome di sicurezza (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>Verifica server</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>Identità prevista del server</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>indirizzo del profilo se vuoto</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>Versione TLS minima</translation>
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
        <translation>Verifica l'identità del certificato del server</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Impronta SHA-256 fissata</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opzionale; AA:BB:… o 64 cifre esadecimali</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>Errore di SnmpB</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>Deve essere selezionato almeno un protocollo
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>La community non deve essere vuota (RFC 3584 la limita a 1..255 ottetti).</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>La community supera i 255 byte sulla rete (limite RFC 3584; i caratteri non ASCII occupano più di un byte ciascuno).</translation>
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
        <translation>Il context engine ID deve contenere un numero pari di cifre esadecimali (ad esempio 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Il context engine ID si decodifica in %1 ottetti, ma RFC 3411 limita snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Nuovo profilo agente</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Elimina profilo agente</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Indirizzo IP, letterale IPv6 ([::1]) o nome DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>profili agente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB non è riuscito a salvare i profili agente: non è stato possibile raggiungere l'archivio delle credenziali del sistema operativo, ad esempio perché il portachiavi è bloccato. Non è stato scritto nulla; i profili su disco sono invariati.</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Agent profile</source>
        <translation>Profilo agente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS profile</source>
        <translation>Profilo TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+490" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>Il profilo "%1" non è ancora utilizzabile:

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>Seleziona il certificato client TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>File PEM (*.pem *.crt *.cer);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>Seleziona la chiave privata client TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>File PEM (*.pem *.key);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Seleziona l'archivio attendibile TLS (un file CA o digita una cartella)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>File PEM (*.pem *.crt);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>Azioni</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>(profilo senza nome)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Il profilo "%1" ha una porta "%2" non valida.

Una porta è un numero compreso tra 1 e 65535: SNMP usa la 161 per le query e la 162 per le notifiche.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="+105" />
        <source>Expand</source>
        <translation>Espandi</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Collapse</source>
        <translation>Comprimi</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>Trova</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>Operazioni</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Aggiungi agente/i all'elenco dei profili</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>Azioni</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>Profilo agente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Selezionare un profilo agente valido prima di avviare una scoperta</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>Indirizzo "Da"</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>Indirizzo non valido: %1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>Indirizzo "A"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>Versione IP non corrispondente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Versione indirizzo IP non corrispondente: %1 -&gt; %2</translation>
    </message>
    <message>
        <location line="+15" />
        <location line="+29" />
        <source>IP transport</source>
        <translation>Trasporto IP</translation>
    </message>
    <message>
        <location line="-28" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Indirizzo IPv4 specificato ma trasporto non disponibile (vedere menu Opzioni-&gt;Preferenze-&gt;Trasporto)</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>Intervallo di indirizzi non valido</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>L'indirizzo 'A' deve essere maggiore dell'indirizzo 'Da'</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Indirizzo IPv6 specificato ma trasporto non disponibile (vedere menu Opzioni-&gt;Preferenze-&gt;Trasporto)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>L'indirizzo 'A' deve essere maggiore dell'indirizzo 'Da' con un intervallo non superiore a 2^64 indirizzi</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>Trasporto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>Tipo di trasporto non supportato</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>Trova testo</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>&amp;Trova:</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>Opzioni</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Solo parole intere</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distingui maiuscole/minuscole</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Cerca &amp;all'indietro</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>&amp;Trova successivo</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Chiudi</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>Vai alla riga</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>&amp;Riga:</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>&amp;Vai a</translation>
    </message>
    <message>
        <location line="-12" />
        <source>&amp;Cancel</source>
        <translation>&amp;Annulla</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="+34" />
        <source>Getting started</source>
        <translation>Per iniziare</translation>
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
        <translation>Come fare</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>Riferimento</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>Risoluzione dei problemi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Terminology</source>
        <translation>Terminologia</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="+1356"/>
        <source>&amp;Settings</source>
        <translation>&amp;Impostazioni</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>Risultati query</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>Registro di verifica</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Scoperta</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>Opzioni</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>sec.</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Usa pacchetto probe per SNMPv3</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Usa le impostazioni del profilo dell'agente SNMP</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>Intervallo di scansione</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>Indirizzo finale</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>Indirizzo iniziale</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>Subnet locali</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>Reti IP</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>Indirizzo/Porta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>Protocollo</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>Persona di contatto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>Ubicazione del sistema</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>Descrizione del sistema</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>Interrompi</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>Scansiona</translation>
    </message>
    <message>
        <location line="-852" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Browser MIB SNMP</translation>
    </message>
    <message>
        <location line="-7" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Browser MIB SNMP</translation>
    </message>
    <message>
        <location line="+39" />
        <location line="+151" />
        <source>MIB tree</source>
        <translation>Albero MIB</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>Impostazioni agente SNMP</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>Dettagli oggetto</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>Editor MIB</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>Modulo MIB caricato</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>Timeout per versione del protocollo</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>Impostazioni agente di scoperta</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>Tempo di attività</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Ricevitore trap</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Registro trap</translation>
    </message>
    <message>
        <location line="+21" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Time</source>
        <translation>Ora</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>Timestamp</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>Tipo di notifica</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>Tipo di messaggio</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>Versione</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>Indirizzo agente</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>Porta agente</translation>
    </message>
    <message>
        <location line="+330" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Segnalibri</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+279" />
        <source>Po&amp;lls</source>
        <translation>Son&amp;daggi</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Nuovo modulo MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Apri modulo MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Save</source>
        <translation>&amp;Salva</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Save &amp;As…</source>
        <translation>Salva &amp;con nome…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;Informazioni su SnmpB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Ricarica indice MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Rileggi i percorsi di ricerca dei MIB e ricostruisci l'albero MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importa MIB…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copia i file MIB del fornitore nella libreria e caricali</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Libreria MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>Elenca ogni modulo MIB indicizzato</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Controlla sintassi</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>Esegui i controlli strutturali ed elenca tutti i rilevamenti</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>&amp;Formatta documento</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Reindenta il modulo come previsto dalle RFC</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verifica sintassi MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Estrai modulo MIB da RFC…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Profili agente…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Albero MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB M&amp;odules</source>
        <translation>M&amp;oduli MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Editor MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Discovery</source>
        <translation>&amp;Rilevamento</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Ricevitore trap</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>&amp;Registro</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>E&amp;spandi tutto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Comprimi tutto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Scorciatoie da tastiera</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>Informazioni su &amp;Qt</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Profili &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>Agente di &amp;test SNMP…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>&amp;Ricevitore trap</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferenze…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Vai alla riga…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>Cerca nei &amp;risultati…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>Cerca nei risultati</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>&amp;Cerca…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>&amp;Sostituisci…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>Cerca &amp;successivo</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>Trova successivo</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Binding multipli di variabili…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Interrompi walk</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Contenuto Trap</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Info Trap</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>Abilita logging dello stack SNMP</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>Livelli di logging</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>Errore</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>Avviso</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>Debug</translation>
    </message>
    <message>
        <location line="+48" />
        <source>&amp;Edit</source>
        <translation>&amp;Modifica</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;View</source>
        <translation>&amp;Visualizza</translation>
    </message>
    <message>
        <location line="+17" />
        <source>&amp;Operations</source>
        <translation>&amp;Operazioni</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>&amp;Aiuto</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;Strumenti</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;File</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>Nuovo</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Open</source>
        <translation>Apri</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save</source>
        <translation>Salva</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save As</source>
        <translation>Salva con nome</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xport Traps…</source>
        <translation>&amp;Esporta Trap…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>Esporta Trap</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>Esporta &amp;Risultati query…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>Esporta risultati query</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>&amp;Esci</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>Esci</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>Informazioni</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>&amp;Monitoraggi</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Aggiungi questo OID ai segnalibri…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gestisci segnalibri…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Crea poll…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gestisci poll…</translation>
    </message>
    <message>
        <location line="+20" />
        <source>&amp;Manual</source>
        <translation>&amp;Manuale</translation>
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
        <translation>Trova successivo</translation>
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
        <translation>&amp;Lingua</translation>
    </message>
    <message>
        <source>English</source>
        <translation>Inglese</translation>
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
        <translation>Ascolta i &amp;trap</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>Manuale di SnmpB</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>Indietro</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>Torna indietro di una pagina</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>Avanti</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>Vai avanti di una pagina</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>Contenuti</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="+16" />
        <source>Node</source>
        <translation>Nodo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Scalar</source>
        <translation>Scalare</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>Tabella</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>Riga</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>Colonna</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>Notifica</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>Gruppo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>Gruppo di notifiche</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>Conformità</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>Capacità</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>Identità del modulo</translation>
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
        <translation>corrente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>deprecato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>obbligatorio</translation>
    </message>
    <message>
        <location line="+1" />
        <source>optional</source>
        <translation>opzionale</translation>
    </message>
    <message>
        <location line="+1" />
        <source>obsolete</source>
        <translation>obsoleto</translation>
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
        <translation>SnmpB: Apri file MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Impossibile aprire il file %1: %2.
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>Apri file</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Salva file MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>Errore </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>Avviso </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>Info </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(livello %1), riga %2: [%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>File MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+102" />
        <location line="+232" />
        <source>MIB Editor</source>
        <translation>Editor MIB</translation>
    </message>
    <message>
        <location line="-186" />
        <source>&amp;File</source>
        <translation>&amp;File</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>&amp;Chiudi</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>&amp;Modifica</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>&amp;Annulla</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>&amp;Ripeti</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Cu&amp;t</source>
        <translation>&amp;Taglia</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Copy</source>
        <translation>&amp;Copia</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Paste</source>
        <translation>&amp;Incolla</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>Commuta &amp;commento</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplica riga</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>&amp;Elimina riga</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>Sposta riga &amp;su</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>Sposta riga &amp;giù</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>&amp;Rientra</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>Riduci &amp;rientro</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Completa simbolo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;View</source>
        <translation>&amp;Visualizza</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Zoom &amp;In</source>
        <translation>Zoom &amp;avanti</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>Zoom &amp;indietro</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Reimposta zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;A capo automatico</translation>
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
        <translation>Senza titolo</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [sola lettura]</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Editor MIB</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 presenta modifiche non salvate.

Salvarle prima di chiudere?</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 è di sola lettura.

Salvarne invece una copia nella raccolta MIB.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>Impossibile salvare il file %1: %2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>Salva con nome…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(livello %1), riga %2: %3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Salvare prima il modulo: la verifica legge il file dal disco.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>Avvio verifica MIB…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verifica completata. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>%n errori</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>%n avvisi</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>%n informazioni</numerusform>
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
        <translation>Lint: nessun problema</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Controlli strutturali: parentesi graffe, stringhe, IMPORTS, OID padre, valori delle parole chiave. "Verifica MIB" esegue il compilatore reale sul file salvato.</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>%n nota/e -- premere F7 per elencarle.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>Lint: %n problem(s)</source>
        <translation><numerusform>Lint: %n problema/i</numerusform>
        </translation>
    </message>
    <message>
        <location line="+10" />
        <source>First: line %1 — %2</source>
        <translation>Primo: riga %1 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>Controllo sintattico: nessun problema trovato.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Solo controlli strutturali. "Verifica MIB" compila il file salvato con net-snmp per la risposta autorevole.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>Errore</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>Avviso</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1, riga %2: %3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 errori, %2 avvisi, %3 informazioni</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>Apri file RFC</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>File RFC (*.txt);;Tutti i file (*.*)</translation>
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
        <translation>SnmpB: Estrai MIB da RFC</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>Impossibile leggere il file %1: %2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Selezionare una cartella di destinazione per i moduli MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>Nessuna directory selezionata. Interruzione.
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Directory non scrivibile da questo utente. Interruzione.
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Impossibile creare il file %1: %2. Interruzione.
</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>Il file %1 esiste già.
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>Sovrascrivi</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>Salta</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Impossibile creare il file %1: %2. File ignorato.</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>%n modulo/i MIB estratti. Sono stati creati i seguenti moduli MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>Riga: %1, Col: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>File MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>Importa file MIB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Seleziona i file MIB forniti da un fornitore. Ogni file viene letto per ricavarne il nome del modulo dichiarato, copiato nella tua raccolta MIB (o usato dove si trova), indicizzato e compilato. Le importazioni mancanti vengono segnalate prima di caricare qualsiasi cosa.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>Aggiungi file…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>Aggiungi cartella…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Rimuovi</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>Dove vanno i file:</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copia nella mia raccolta MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Usa i file dove si trovano (aggiunge la loro cartella al percorso di ricerca MIB)</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cancel</source>
        <translation>Annulla</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Import</source>
        <translation>Importa</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Add MIB Files</source>
        <translation>Aggiungi file MIB</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>Aggiungi cartella MIB</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>Non è un file MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>%n file selezionati</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>%n file verranno ignorati (non sono file MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>%n moduli da importare</numerusform>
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
        <translation>saltato — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 esiste già nella tua raccolta MIB.

Sostituirlo?</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>Importa MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>mantenuta la copia già presente nella raccolta (%1)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — impossibile copiare in %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>non riuscito — impossibile copiare in %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>importato come %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 file letti, %2 moduli importati, %3 non riusciti, %4 oscurati</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 file)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Oscurato da una copia precedente nel percorso di ricerca MIB:</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>Importazione MIB — Risultato</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>Import mancanti</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>Copia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>Chiudi</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Questi moduli sono importati ma non sono nella libreria MIB:</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Un modulo che importa un modulo mancante non può essere compilato. Individua il file del fornitore che lo definisce oppure ignoralo e carica il modulo in un secondo momento.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Locate…</source>
        <translation>Individua…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Ignore</source>
        <translation>Ignora</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Locate Missing MIB Modules</source>
        <translation>Individua moduli MIB mancanti</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>Filtra per modulo, file o percorso…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>Solo caricati</translation>
    </message>
    <message>
        <location line="+18" />
        <source>Module</source>
        <translation>Modulo</translation>
    </message>
    <message>
        <location line="+0" />
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Language</source>
        <translation>Lingua</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Revision</source>
        <translation>Revisione</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>File</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>Importa…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>Aggiungi file MIB alla libreria</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>Carica</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>Compila il modulo e caricalo di nuovo a ogni avvio</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>Scarica</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>Rimuovi il modulo dai moduli caricati</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>Modifica</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Apri il file del modulo nell'editor MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>Rivela</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>Mostra il file nel gestore file di sistema</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>Elimina</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Sposta il file nel cestino e scarica il modulo</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>Errore</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>Ombreggiato</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>Non caricato</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>Caricato</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>Caricato (dipendenza)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>In attesa</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>Non è un MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>Disponibile</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Non in uso: il modulo è già definito da %1, che si trova prima nel percorso di ricerca dei MIB.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 moduli indicizzati, %2 caricati, %3 con errori</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · %1 oscurati</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · %1 percorsi MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · raccolta: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>Raccolta MIB: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>%1 percorsi di ricerca dei MIB:</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Lingua:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Ultima revisione:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Dimensione:&lt;/b&gt; %1 byte</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Oscurato da:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(non in uso)&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Errore:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Non caricato:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Import mancanti: %1. Il modulo non può essere compilato finché questi non sono presenti nella libreria; usa Importa per aggiungerli.</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Carica il modulo per leggerne la DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>Edit MIB</source>
        <translation>Modifica MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>The file does not exist any more:
%1</source>
        <translation>Il file non esiste più:
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>%n modulo/i sono già caricati a ogni avvio.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1 (richiesto da %2)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>Rimuovi MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Rimuovi prima i moduli che lo importano.</translation>
    </message>
    <message>
        <location line="+49" />
        <location line="+29" />
        <location line="+22" />
        <source>Delete MIB</source>
        <translation>Elimina MIB</translation>
    </message>
    <message>
        <location line="-50" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Questi moduli non sono nella tua raccolta MIB, quindi i loro file non vengono toccati:

%1

Usa Rimuovi per interrompere la compilazione di un modulo, oppure Importa una copia -- un file nella tua raccolta ha la precedenza su quello incluso con lo stesso nome di modulo.</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>Spostare %n file di modulo nel cestino?</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Questi moduli importano ciò che stai eliminando:
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Impossibile spostare questi file nel cestino:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>riga %1: %2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERRORE(%1) durante il caricamento di %2: %3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>Nuovo tentativo per %n modulo/i prima degli altri: il compilatore li legge solo su un albero appena creato.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Nessun file nei percorsi di ricerca MIB dichiara %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Il compilatore MIB ha letto %1 ma non ha prodotto alcun modulo per esso. Questo MIB potrebbe richiedere una versione diversa di net-snmp.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 non è più presente su disco. Rimuovi il modulo oppure importa di nuovo il file.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Errore: impossibile caricare `%1`: %2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID %1 sconosciuto
Tentare di caricare il modulo MIB %2 in cui è definito questo OID?</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Caricamento automatico MIB di SnmpB</translation>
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
        <translation>&lt;b&gt;Sintassi:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+32" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valore:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+150" />
        <location line="+33" />
        <location line="+71" />
        <source>MIB Operation</source>
        <translation>Operazione MIB</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Seleziona prima un oggetto nell'albero MIB o una riga di risultato</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 non rientra in un sottoidentificatore OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Intervallo:&lt;/b&gt; </translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ATTENZIONE: l'oggetto non è scrivibile!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Apri file MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Impossibile aprire il file %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="+18" />
        <source>Walk</source>
        <translation>Walk</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+268" />
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location line="-266" />
        <location line="+9" />
        <location line="+9" />
        <source>Prompt for Instance…</source>
        <translation>Richiedi istanza…</translation>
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
        <translation>Set…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Multiple Varbinds…</source>
        <translation>Varbind multipli…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>Aggiungi alla lista di osservazione</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fissa l'istanza di questo oggetto nella lista di osservazione (uno scalare viene letto con un solo GET)</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>Modifica file MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>Mostra file MIB</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>Seleziona istanza</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>Interrompi</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>Vista tabella</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>Operazioni</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista ad albero ricostruita in %1 ms (%2 moduli compilati in %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>L'indirizzo dell'agente è vuoto. Immettere un indirizzo IP (ad esempio 192.0.2.10) o un nome DNS (ad esempio switch-01.example.net).</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>"%1" è un nome DNS valido, ma questa macchina non riesce a risolverlo. Controllare l'ortografia oppure immettere l'indirizzo numerico (ad esempio 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>L'indirizzo dell'agente contiene uno spazio. Un indirizzo IP o un nome DNS non può contenere spazi.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>L'indirizzo dell'agente contiene "/". La porta dispone di un campo dedicato; rimuovere la "/" e il numero che la segue.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>"%1" non è un indirizzo IPv4 valido: ognuna delle quattro parti deve essere un numero compreso tra 0 e 255.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>"%1" non è né un indirizzo IP né un nome DNS. Un nome DNS è composto da lettere, cifre, trattini e caratteri di sottolineatura, separati da punti (ad esempio switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="+41" />
        <location line="+14" />
        <source>Copy OID</source>
        <translation>Copia OID</translation>
    </message>
    <message>
        <location line="-13" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copia negli appunti l'identificatore numerico dell'oggetto</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Copied</source>
        <translation>Copiato</translation>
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
        <translation>Definito anche da</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintassi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Tipo di base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unità</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Accesso</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Indici</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valori</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Description</source>
        <translation>Descrizione</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>Riferimento</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>Selezionare un oggetto nell'albero MIB.</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>(nodo senza nome)</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivato dalla clausola INDEX della riga a cui appartiene questa colonna.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — selezionare un nodo dell'albero o una riga di risultati, oppure digitare un OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>OID su cui operare</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Esegue GET sull'istanza nel campo OID (Invio)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>Next</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>Esegue GETNEXT sull'OID nel campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>Esegue GETBULK sull'OID nel campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>Walk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>Esegue il walk di tutte le istanze al livello dell'OID o al di sotto di esso</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Imposta…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Apri l'editor dei valori con riconoscimento del tipo e invia un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>Tabella</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostra la tabella MIB a cui appartiene questo OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>Ferma</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>Ferma il walk in corso (Esc)</translation>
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
        <translation>&amp;Nuovo…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>Crea un nuovo poll</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;Modifica…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>Modifica il poll selezionato</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+178" />
        <location line="+4" />
        <source>&amp;Start</source>
        <translation>&amp;Avvia</translation>
    </message>
    <message>
        <location line="-181" />
        <source>Run or pause the selected poll</source>
        <translation>Avvia o metti in pausa il poll selezionato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;Rimuovi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Elimina il poll selezionato (Canc)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;Esporta…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Scrivi i campioni del poll selezionato in un file CSV</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Status</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Interval</source>
        <translation>Intervallo</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+17" />
        <source>Series</source>
        <translation>Serie</translation>
    </message>
    <message>
        <location line="-11" />
        <source>Polls</source>
        <translation>Poll</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>Corrente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>Min</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>Media</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>Max</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>Statistiche del poll</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>Nessun poll definito. Creane uno con Nuovo.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 poll ripristinati dalla sessione precedente.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>&amp;Ferma</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>in esecuzione</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>fermo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Non esiste ancora un profilo agente. Creane uno in Strumenti → Profili agente, poi crea il poll.</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Creato il poll %1 con %2 serie.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Nessun poll selezionato. Seleziona un poll, poi modificalo.</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>Poll %1 salvato.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Il poll %1 è in esecuzione; il grafico si riempie ogni %2 s.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Il poll %1 è fermo. I suoi campioni restano fino alla chiusura dell'applicazione.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Nessun poll selezionato. Seleziona un poll, poi rimuovilo.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>Poll %1 rimosso.</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La sessione SNMP non è pronta. Controlla il messaggio di avvio nella scheda Log.</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>L'agente ha risposto con un valore che non è un numero (%1). Solo contatori, gauge, interi e time ticks possono essere rappresentati in un grafico.</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>Totale (tutte le serie)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>Ora (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>Interroga</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location line="+0" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <location line="+20" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 non ha ancora campioni. Avvia il poll ed esporta dopo l'esecuzione.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>Esporta campioni del poll</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>File CSV (*.csv);;Tutti i file (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>Impossibile aprire %1: %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Impossibile scrivere %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>Esportati %1 campioni in %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>Preferenze</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà trasporto&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>Protocollo</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Abilita Internet Protocol v4 (IPv4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Abilita Internet Protocol v6 (IPv6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>Caricamento automatico dei MIB durante il walk</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>Abilita</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>Abilita e chiedi conferma per il caricamento</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>Disabilita</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà albero MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>Ripristina valori predefiniti</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>Percorsi di ricerca dei moduli MIB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà moduli&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>Elimina</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>Aggiungi</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Proprietà trap&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Porte di ascolto trap</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>Numero porta IPv4</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>Numero porta IPv6</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>Visualizzazione</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostra hostname dell'agente (risoluzione DNS)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>Espandi sempre i binding del contenuto delle trap</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>Trasporto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>Albero MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Modules</source>
        <translation>Moduli</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Traps</source>
        <translation>Trap</translation>
    </message>
    <message>
        <location line="+108" />
        <source>Restart needed</source>
        <translation>Riavvio necessario</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Il protocollo di trasporto di SnmpB è cambiato.
Riavviare SnmpB per applicare le modifiche.</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>Percorsi MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Queste directory MIB non sono percorsi completi:

%1

Usare Aggiungi per scegliere una directory, oppure scrivere il percorso completo (ad esempio /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>Aggiungi directory MIB</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Almeno una directory MIB deve rimanere nel percorso di ricerca. Eliminazione non riuscita.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>La tua raccolta MIB. Le importazioni e i salvataggi dell'editor vanno qui, e questa viene sempre per prima.</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>Avviso SnmpB</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>Errore SnmpB</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>È necessario abilitare almeno un protocollo di trasporto.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Browser MIB SNMP, editor e ricevitore di trap</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>File di modulo MIB da aprire nell'editor</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>impossibile leggere il file: %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>non è un MIB: il file è troppo corto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>non è un MIB: manca "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>Manca "%1 DEFINITIONS ::= BEGIN": non è un modulo MIB.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>NOME-MODULO</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>Il modulo non è terminato: manca "END" alla fine del file.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Una stringa tra virgolette non viene mai chiusa. Tutto ciò che segue viene interpretato come testo.</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>"}" non corrispondente: qui non è aperta alcuna graffa.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>")" non corrispondente: qui non è aperta alcuna parentesi.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Questa "{" non viene mai chiusa. La causa abituale è un'assegnazione OID mancante o una graffa superflua in una DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>Questa "(" non viene mai chiusa.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>La clausola IMPORTS non termina con ";".</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Importazione da "%1", che non è nella libreria MIB. È necessario importarlo, altrimenti il modulo non può essere compilato.</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" è già definito alla riga %2.</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Per convenzione, i nomi degli oggetti iniziano con una lettera minuscola.</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Questo file dichiara %1 clausole MODULE-IDENTITY; un modulo deve averne esattamente una.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" non è definito in questo modulo né importato. Aggiungerlo alla clausola IMPORTS, altrimenti l'OID non può essere risolto.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Questo OID ({%1 %2}) è già assegnato alla riga %3.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE "%1" non ha una clausola SYNTAX.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>OBJECT-TYPE "%1" non ha una clausola STATUS.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE "%1" non ha una clausola di accesso (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" non è un valore di accesso. Usare uno tra not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" non è un valore STATUS. Usare current, deprecated o obsolete.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>Virgola finale prima di "}".</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Testo dopo "END". Tutto ciò che segue viene ignorato dal compilatore.</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>la porta è già in uso da un altro processo</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>la porta richiede un privilegio che questo utente non ha</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>l'indirizzo non è un indirizzo di questo host</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>la porta richiede un privilegio che questo utente non ha (porte sotto 1024)</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>Errore socket %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>Aggiungi questo OID ai segnalibri</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>Nome segnalibro</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>Identificatore oggetto</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>Profilo agente</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>Segnalibro</translation>
    </message>
    <message>
        <location line="+5" />
        <location filename="../pollpanel.cpp" line="-746" />
        <source>&amp;Name</source>
        <translation>&amp;Nome</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>A&amp;gent</source>
        <translation>A&amp;gente</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Manage Bookmarks</source>
        <translation>Gestisci segnalibri</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Bookmarks</source>
        <translation>Segnalibri</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>&amp;Ripristina</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Seleziona l'agente e l'oggetto di questo segnalibro nella finestra principale</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>&amp;Rimuovi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Rimuovi il segnalibro selezionato dall'elenco</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>Nessun segnalibro</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>corrente</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Il campo OID è vuoto. Seleziona un oggetto nell'albero MIB o una riga di risultato, oppure digita un OID, quindi aggiungilo di nuovo ai segnalibri.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>L'OID è vuoto. Seleziona un oggetto o digita un OID, quindi aggiungilo di nuovo ai segnalibri.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 è già presente nei segnalibri come "%2" per questo agente. Rimuovi quel segnalibro o scegli un agente diverso.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>Modifica polling</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>Crea polling</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>Nome del polling</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>Intervallo di polling in secondi</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>Agenti da interrogare</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>Variabili da interrogare</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>Identificatore oggetto da aggiungere</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>&amp;Aggiungi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>Aggiungi &amp;corrente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Aggiungi l'OID attualmente mostrato nella barra degli indirizzi</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>Avvia subito</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Save</source>
        <translation>Salva</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Inter&amp;val</source>
        <translation>Inter&amp;vallo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Agents</source>
        <translation>&amp;Agenti</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Variables</source>
        <translation>&amp;Variabili</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Il campo OID è vuoto. Digita un OID o seleziona prima un oggetto nell'albero MIB.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 è già nell'elenco delle variabili.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Il nome del polling è vuoto. Assegna al polling un nome che indichi cosa monitora.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Esiste già un polling denominato "%1". Scegli un nome diverso.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>L'intervallo deve essere compreso tra 1 e 3600 secondi.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>Il polling non ha agenti. Aggiungi almeno un profilo agente al polling.</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>Il polling non ha variabili. Aggiungi almeno un OID da monitors.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 su %2 compare due volte nell'elenco delle variabili. Rimuovi il duplicato.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Non è disponibile alcun archivio delle credenziali del sistema operativo, quindi le %1 restano su disco in testo in chiaro, leggibili solo dal tuo account utente. Un computer con portachiavi (keyring o keychain) le archivia cifrate.</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>Impossibile creare la sessione IPv4.
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Impossibile creare le sessioni IPv4 e IPv6.
%1
Interruzione.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>Impossibile creare la sessione IPv6.
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Impossibile creare la sessione IPv4.
%1
Interruzione.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Impossibile creare la sessione IPv6.
%1
Interruzione.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Nessun protocollo di trasporto abilitato. Interruzione.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>L'agente ha rifiutato la richiesta</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>L'agente ha rifiutato la richiesta: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="+112" />
        <location line="+11" />
        <source>Copy OID</source>
        <translation>Copia OID</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copia negli appunti l'OID numerico dell'istanza</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Copied</source>
        <translation>Copiato</translation>
    </message>
    <message>
        <location line="+63" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Instance</source>
        <translation>Istanza</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>Definito anche da</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintassi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Tipo di base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Accesso</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Indici</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unità</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valori</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reference</source>
        <translation>Riferimento</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Questo OID non è definito da alcun modulo MIB caricato. Carica il modulo che lo dichiara per visualizzarne sintassi, accesso e descrizione.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+26" />
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <location line="-17" />
        <source>Show raw bytes</source>
        <translation>Mostra byte grezzi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostra i byte inviati dall'agente come dump esadecimale invece del testo visualizzato</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Il valore restituito da questo agente, nella forma definita dalla sua sintassi</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>Tipo ASN.1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>Descrizione</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>&amp;Ottieni</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>Ottieni &amp;successivo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Percorri sottoalbero</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>&amp;Vista tabella</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>Im&amp;posta…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>Rileggi questa istanza esatta (GET)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Leggi l'istanza successiva nell'albero (GETNEXT)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>Percorri ogni istanza a questo livello o al di sotto di questo oggetto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Apri la tabella MIB a cui appartiene questo oggetto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Apri l'editor di valori basato sul tipo e invia un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>Copia &amp;valore</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>Copia &amp;riga</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>&amp;Chiudi</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>(nessun nome MIB)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>Oggetto non risolto</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivato dalla clausola INDEX della riga a cui appartiene questa colonna.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 byte</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 carattere/i</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>Questo oggetto non fa parte di una tabella MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>Apri la tabella a cui appartiene questo oggetto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — Variable Binding</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>grezzo: </translation>
    </message>
    <message>
        <location line="+75" />
        <source>Object</source>
        <translation>Oggetto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Valore</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location line="+94" />
        <source>not available</source>
        <translation>non disponibile</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>Istanza indice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>Filtra i risultati per OID, nome o valore</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>Filtra i risultati</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>Nascondi errori</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Nascondi le righe il cui stato segnala un'eccezione (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>Copia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copia le righe selezionate come testo separato da tabulazioni (Ctrl+C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>Copia tutto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>Copia tutte le righe visibili, con una riga di intestazione</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>Esporta CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Scrivi le righe visibili in un file CSV (RFC 4180)</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>Risultati query</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>Risultato vista tabella</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>Nessuna query è stata ancora eseguita</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%1 di %2 righe</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>Esporta risultati query</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>File CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Impossibile scrivere %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>Esportate %1 righe in %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>Mostra dettagli…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk Subtree</source>
        <translation>Walk del sottoalbero</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>Vista tabella</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>Aggiungi ai Watch</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>Copia cella</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>Copia riga</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>Copia tutte le righe</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>Sostituisci testo</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>&amp;Sostituisci:</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>&amp;Trova:</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>Opzioni</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>Solo &amp;parole intere</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distingui maiuscole/minuscole</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Cerca all'&amp;indietro</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>&amp;Sostituisci</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>Trova &amp;successivo</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>Sostituisci &amp;tutto</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Chiudi</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 è fuori dall'intervallo consentito per questo tipo (%2). Digita un valore compreso tra essi oppure un valore con nome.%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> Il tipo è %1.</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 supera la capacità di TimeTicks. Il contatore memorizza centesimi di secondo, da 0 a 4294967295 -- circa 497 giorni -- quindi non è possibile impostare una durata superiore.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Il valore esadecimale deve avere un numero pari di cifre dopo 0x, ad esempio 0x00a1ff. È accettato anche il testo semplice, che viene inviato come byte UTF-8.</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 non è un valore con nome di questo tipo. I valori con nome sono: %2.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 e %2 indicano valori diversi. Digita solo l'etichetta, solo il numero oppure correggi il numero tra parentesi.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 non è un valore con nome di questo tipo. I valori con nome sono: %2. È accettato anche un numero semplice.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 non è un numero non negativo. I contatori crescono: digita un valore da 0 a 4294967295.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 non è un numero intero. Digita un numero oppure un valore con nome nel formato "etichetta (numero)".</translation>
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
        <translation>%1 non è un valore di contatore a 64 bit. Immettere un numero da 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 non è una durata. Immettere il formato mostrato da questa applicazione (ad esempio "14d 06:56:07.89" o "7.89") oppure il valore grezzo in centesimi di secondo.</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 è troppo grande. Questo campo accetta numeri di bit fino a 1023 e nessun MIB assegna nomi a bit oltre qualche decina; un valore più lungo va inserito come esadecimale (ad esempio 0x00a1ff).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 non è un nome di bit di questo tipo. I bit denominati sono: %2. Sono accettati anche numeri di bit e valori esadecimali 0x.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER. Immetterlo in forma puntata e numerica (ad esempio 1.3.6.1.2.1.1.5.0); la colonna grezza di una riga di risultato è esattamente in questa forma.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 non ha quattro byte. Un indirizzo IPv4 è composto da quattro byte: immetterlo in forma puntata (192.0.2.10) oppure fornire esattamente quattro byte esadecimali (0x0a171713).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 non è un indirizzo IPv4. Immetterlo in forma puntata (ad esempio 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>Questa sintassi non può essere impostata.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>L'OID è vuoto. Immetterlo in forma puntata e numerica (ad esempio 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER. Immetterlo in forma puntata e numerica (ad esempio 1.3.6.1.2.1.1.5.0), con al massimo 128 archi.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER: l'arco %2 non è un numero. Immetterlo in forma puntata e numerica (ad esempio 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER: l'arco %2 non rientra in un sottoidentificatore senza segno.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER: sotto %2 il secondo arco è al massimo 39 (RFC 2578 sezione 3.5).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 non è un valore OBJECT IDENTIFIER: il primo arco è al massimo 2 (RFC 2578 sezione 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>Impossibile abbandonare i privilegi di root: %1</translation>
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
        <translation>Caricamento MIB all'avvio completato in %1 ms. La scheda Log riporta dove ciascun caricamento ha trascorso il proprio tempo (compilazione vs costruzione dell'albero).</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>Esplora MIB</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>Risultati query</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>Monitoraggi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>Polling</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Ricevitore trap</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>Scoperta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB Library</source>
        <translation>Libreria MIB</translation>
    </message>
    <message>
        <location line="+106" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Impossibile salvare le impostazioni: %1 non è scrivibile.

I profili, i percorsi MIB e il layout della finestra andranno persi all'uscita di SnmpB. Correggere i permessi di quella directory o impostare XDG_CONFIG_HOME su una directory di cui si è proprietari.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>L'agente del segnalibro "%1" non esiste più; resta in uso l'agente attualmente selezionato. Aggiungere di nuovo il profilo o modificare il segnalibro.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>L'OID %1 del segnalibro non corrisponde ad alcun oggetto nei moduli MIB caricati. Caricare il relativo modulo o controllare il segnalibro.</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Browser MIB SNMP, editor MIB e ricevitore trap.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autore originale)&lt;br&gt;Sito del progetto: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Progetto originale: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standard implementati&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Riservatezza USM — AES, RFC 3826&lt;br&gt;Autenticazione USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) è un modello di controllo degli accessi lato agente e non è implementato da un'applicazione di gestione.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Realizzato con&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — compilatore MIB&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licenza&lt;/b&gt;&lt;br&gt;Questo programma è software libero: è possibile ridistribuirlo e/o modificarlo secondo i termini della GNU General Public License come pubblicata dalla Free Software Foundation, versione 2 della Licenza o (a scelta) una versione successiva.&lt;br&gt;Questo programma è distribuito nella speranza che sia utile, ma SENZA ALCUNA GARANZIA; senza neppure la garanzia implicita di COMMERCIABILITÀ o IDONEITÀ PER UNO SCOPO PARTICOLARE. Consultare la GNU General Public License per maggiori dettagli: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Sorgente&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>Informazioni su SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>La modifica della lingua avrà effetto dopo il riavvio dell'applicazione.</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Passare la lingua dell'interfaccia a %1? L'applicazione verrà riavviata.</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>Agente di test SnmpB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>Righe della tabella</translation>
    </message>
    <message>
        <location line="+6" />
        <location line="+5" />
        <source> ms</source>
        <translation> ms</translation>
    </message>
    <message>
        <location line="-4" />
        <source>Minimum delay before each answer</source>
        <translation>Ritardo minimo prima di ogni risposta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>Ritardo massimo prima di ogni risposta</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Limite massimo della risposta GETBULK (varbind)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>Ascolta su UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>Ascolta su TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>Trasporti</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>Community</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>mai</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>Scarta ogni N-esima richiesta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>Invia solo metà di ogni risposta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>Guasti</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>Chiudi</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Chiudendo questa finestra l'agente viene arrestato e le porte vengono rilasciate.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Non in ascolto: la community non deve essere vuota (RFC 3584 la limita a 1..255).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Non in ascolto: la community occupa %1 byte sulla rete, oltre i 255 previsti dalla RFC 3584 (i caratteri non ASCII contano più di un byte ciascuno).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Impossibile ascoltare su udp:%1: %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Impossibile ascoltare su tcp:%1: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Richieste: %1, risposte: %2, scartate: %3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Richiesta %1: datagramma non decodificabile, scartata</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Richiesta %1: PDU non decodificabile, scartata</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>Richiesta %1: rifiutata (%2, community diversa), scartata</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Richiesta %1: tipo PDU %2 non supportato, scartata</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>Richiesta %1: impossibile codificare la risposta</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Richiesta %1: %2 ha risposto (%3 varbind), %4 risposte finora</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>Richiesta %1: scartata intenzionalmente</translation>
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
        <translation>Impossibile mettersi in ascolto su tls:%1: la porta è in uso dal listener TCP</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>Bundle CA client</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>Bundle CA client (PEM)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>Passphrase della chiave</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Ascolta su TLS (SNMP su TLS)</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>In ascolto su %1, community &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Bundle CA PEM usato per verificare i certificati client</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>File certificato PEM</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>File chiave privata PEM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>Richiedi un certificato client</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>Certificato server</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>Certificato server (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>Chiave server</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>Chiave privata server (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>TCP port</source>
        <translation>Porta TCP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>TLS connection from %1:%2</source>
        <translation>Connessione TLS da %1:%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>TLS in ascolto sulla porta %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>TLS port</source>
        <translation>Porta TLS</translation>
    </message>
    <message>
        <location line="+7" />
        <source>UDP port</source>
        <translation>Porta UDP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>serve un bundle CA client per verificare i certificati client</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>file certificato non leggibile</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>il certificato non è un certificato PEM valido</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>il file CA client non contiene certificati PEM</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>file CA client non leggibile</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>file chiave non leggibile</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>la chiave non è una chiave PEM leggibile (passphrase errata?)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>tcp port %1</source>
        <translation>porta TCP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tcp port %1: %2</source>
        <translation>porta TCP %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1</source>
        <translation>porta TLS %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tls port %1: %2</source>
        <translation>porta TLS %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>porta TLS %1: TCP e TLS sono entrambi basati su TCP e non possono condividere questa porta; assegna un&#x27;altra porta a uno dei due</translation>
    </message>
    <message>
        <location line="+38" />
        <source>udp port %1</source>
        <translation>porta UDP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>udp port %1: %2</source>
        <translation>porta UDP %1: %2</translation>
    </message></context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="+38" />
        <source>Poll graph</source>
        <translation>Grafico polling</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Nessun campione. Il grafico si popola durante il polling.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 non è impostato.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 deve essere un percorso assoluto: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 non può contenere "..": %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 non esiste: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 non è una directory: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 non è un file: %2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>impossibile leggere il certificato: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>non è un certificato PEM: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>impossibile leggere la chiave privata: %1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Il nome di sicurezza TLS è vuoto. L'agente lo ricava dal certificato client e su di esso viene verificato il controllo degli accessi.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Versione TLS minima non supportata.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>La chiave privata non appartiene al certificato: %1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>Il certificato client non è ancora valido: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>Il certificato client è scaduto: %1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>Impossibile allocare il trust store.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Il trust store non contiene certificati CA utilizzabili (per una directory, eseguire c_rehash): %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>L'impronta digitale bloccata deve essere un digest SHA-256 (64 cifre esadecimali).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Registro trap (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>Esporta tutte le trap…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>Esporta le trap selezionate…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>Svuota registro</translation>
    </message>
    <message>
        <location line="+26" />
        <location line="+13" />
        <location line="+16" />
        <source>Export traps</source>
        <translation>Esporta trap</translation>
    </message>
    <message>
        <location line="-28" />
        <source>There is no trap to export.</source>
        <translation>Non ci sono trap da esportare.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>File CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>File JSON (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>Impossibile scrivere %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location line="-516" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Nome:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unità:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Modulo:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+6" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Riferimento:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Descrizione:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+16" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Community: %1</source>
        <translation>Community: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>Binding (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>Impossibile mettersi in ascolto su %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Profili USM SNMPv3</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>Sicurezza</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>Nessuno</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>Protocollo di privacy</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>Password di autenticazione</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>Protocollo di autenticazione</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>Password di privacy</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>Utente</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>Nome utente di sicurezza</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>La passphrase è più breve di 8 ottetti (minimo RFC 3414; è localizzata dai suoi byte UTF-8 e i caratteri non ASCII contano più di un byte ciascuno).</translation>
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
        <translation>&amp;Nuovo profilo USM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Elimina profilo USM</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>Utenti USM</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB non è riuscito a salvare gli utenti USM: non è stato possibile raggiungere l'archivio delle credenziali del sistema operativo, ad esempio perché il portachiavi è bloccato. Non è stato scritto nulla; gli utenti su disco sono invariati.</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>Azioni</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>Binding multipli di variabili</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>Operazione di binding</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>&amp;Chiudi</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>Operazione SNMP</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>&amp;Nuovo</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Edit</source>
        <translation>&amp;Modifica</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Delete</source>
        <translation>&amp;Elimina</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Delete A&amp;ll</source>
        <translation>Elimina &amp;tutti</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>Sposta &amp;su</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>Sposta &amp;giù</translation>
    </message>
    <message>
        <location line="+34" />
        <source>&amp;Get</source>
        <translation>&amp;Get</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Next</source>
        <translation>Get &amp;Next</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Bulk</source>
        <translation>Get &amp;Bulk</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Set</source>
        <translation>&amp;Set</translation>
    </message>
    <message>
        <location line="+27" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+5" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Syntax</source>
        <translation>Sintassi</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Value</source>
        <translation>Valore</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="+74" />
        <location line="+44" />
        <source>New VarBind</source>
        <translation>Nuovo VarBind</translation>
    </message>
    <message>
        <location line="+34" />
        <location line="+6" />
        <source>Edit VarBind</source>
        <translation>Modifica VarBind</translation>
    </message>
    <message>
        <location line="-5" />
        <source>Select a single variable binding</source>
        <translation>Seleziona una singola associazione di variabile</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>modificato</translation>
    </message>
    <message>
        <location line="+33" />
        <source>previous: %1</source>
        <translation>precedente: %1</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Object</source>
        <translation>Oggetto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Stato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Changed</source>
        <translation>Modificato</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>Aggiungi quello corrente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fissa l'OID attualmente visualizzato nella barra degli indirizzi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>Aggiungi monitoraggio</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Rimuovi</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Rimuovi il monitoraggio selezionato (Canc)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>Rimuovi monitoraggio</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>Aggiorna</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Interroga tutti i monitoraggi sull'agente attualmente selezionato</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>Aggiorna monitoraggi</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>Monitoraggi</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Nessun monitoraggio fissato. Aggiungine uno dalla barra degli indirizzi.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>%1 monitoraggi ripristinati dalla sessione precedente.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Il campo OID è vuoto. Seleziona un oggetto nell'albero MIB o una riga dei risultati, oppure digita un OID, quindi aggiungi di nuovo il monitoraggio.</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 è già fissato. Un monitoraggio risponde a una domanda una volta, non due.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Fissato %1. Premi Aggiorna per interrogarlo.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Niente da aggiornare. Aggiungi prima un controllo.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>La sessione SNMP non è pronta. Controlla il messaggio di avvio nella scheda Log, quindi aggiorna di nuovo.</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 ha risposto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 non riuscito</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 modificato</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 non interrogato: la richiesta non è riuscita e i controlli rimanenti si riferiscono allo stesso agente.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Aggiornati %1 controlli: %2.</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Nessun controllo selezionato. Fai clic su una riga o spostati con le frecce, quindi rimuovila.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>Rimosso il controllo per %1.</translation>
    </message>
</context>
</TS>