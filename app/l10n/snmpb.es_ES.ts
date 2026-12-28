<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="es_ES">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="213" />
        <location filename="../agent.cpp" line="214" />
        <source>not listening</source>
        <translation>no escucha</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="215" />
        <source>reception disabled: %1</source>
        <translation>recepción deshabilitada: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="217" />
        <source>listening on %1</source>
        <translation>escuchando en %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="238" />
        <location filename="../agent.cpp" line="239" />
        <source>Rejected</source>
        <translation>Rechazado</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="240" />
        <source>Unknown</source>
        <translation>Desconocido</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="251" />
        <source>Notification rejected: %1</source>
        <translation>Notificación rechazada: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="350" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>No se pudo leer el contador de arranque del engine SNMPv3 desde %1:
%2.

Las peticiones SNMPv3 siguen funcionando; el contador empieza en cero, por lo que un agente que recuerde este cliente puede responder NotInTimeWindow hasta que se vuelva a aprender.</translation>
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
        <translation>No se pudo escribir el contador de arranque del engine SNMPv3 en %1:
%2.

Corrija los permisos de ese directorio. Sin el contador, un agente puede rechazar las peticiones de este cliente como repeticiones tras un reinicio.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="382" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>No se pudo crear el modelo de procesamiento de mensajes SNMPv3: %1.

SNMPv1 y v2c no se ven afectados; las peticiones SNMPv3 fallarán hasta que se corrija.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="407" />
        <location filename="../agent.cpp" line="421" />
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>No se pudo cargar el archivo de usuarios USM %1 (%2). Las peticiones SNMPv3 fallarán con Unknown SecurityName hasta que se vuelvan a introducir los usuarios.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="765" />
        <location filename="../agent.cpp" line="1943" />
        <source>The OID of this request is not valid: %1</source>
        <translation>El OID de esta petición no es válido: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="775" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>El perfil TLS "%1" requiere SNMPv3 (TSM). Seleccione SNMPv3 para este agente.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="809" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>No se puede usar la configuración TLS del perfil "%1": %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="926" />
        <source>Could not send the %1 request: %2</source>
        <translation>No se pudo enviar la petición %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1734" />
        <location filename="../agent.cpp" line="1968" />
        <source>Query started</source>
        <translation>Consulta iniciada</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1768" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Finalizado: 1 petición, 1 objeto — un único objeto sin nada por debajo, por lo que se usó GET.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1356" />
        <source>The response contained no variable bindings</source>
        <translation>La respuesta no contenía vinculaciones de variables</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1553" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID no creciente: el recorrido se detuvo en %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1593" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Detenido tras %1 petición(es), %2 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1595" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Finalizado: %1 petición(es), %2 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="672" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>No se construyó la petición: no se puede usar el perfil de agente actual (véase el mensaje que se acaba de mostrar).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="694" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>El perfil de agente "%1" ya no existe. Vuelva a añadirlo o quite esta serie del sondeo.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="839" />
        <source>The agent did not answer: %1</source>
        <translation>El agente no respondió: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="853" />
        <source>The agent refused the request: %1</source>
        <translation>El agente rechazó la petición: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="876" />
        <source>End of MIB View</source>
        <translation>End of MIB View</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1061" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM sin respuesta: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1678" />
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/s, %5 s</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1685" />
        <source> - large result, Esc stops it</source>
        <translation> - resultado extenso, Esc para detener</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2247" />
        <source>Could not read the table: could not send %1</source>
        <translation>No se pudo leer la tabla: no se pudo enviar %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2511" />
        <source>Collecting</source>
        <translation>Recopilando</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2512" />
        <source>rows</source>
        <translation>filas</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2543" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Detenido tras %1 petición(es), %2 fila(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1163" />
        <location filename="../agent.cpp" line="1175" />
        <location filename="../agent.cpp" line="1198" />
        <source>Loading %1…</source>
        <translation>Cargando %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1311" />
        <location filename="../agent.cpp" line="2216" />
        <source>Transport error: %1</source>
        <translation>Error de transporte: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1486" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>no hay nada en %1 ni por debajo; el siguiente objeto del agente es %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1516" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 es el nodo de un escalar; su instancia es %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1520" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 es un nodo de tipo %2, no una instancia; use Get Next, Bulk o Walk para llegar a las instancias que hay debajo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1525" />
        <source>table</source>
        <translation>tabla</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1527" />
        <source>table column</source>
        <translation>columna de tabla</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1528" />
        <source>group</source>
        <translation>grupo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1563" />
        <source>Walking</source>
        <translation>Recorriendo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1564" />
        <source>objects</source>
        <translation>objetos</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1586" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Finalizado: 0 objeto(s): el agente no devolvió nada en %1 ni por debajo.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1588" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Finalizado: 0 objeto(s): %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1602" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID(s) duplicado(s) contraído(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1422" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set finalizado: %1 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1424" />
        <source>Set failed: %1</source>
        <translation>Error en Set: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2103" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Cancelando: la selección no es una tabla ni una fila</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2114" />
        <source>Aborting: the table has no row</source>
        <translation>Cancelando: la tabla no tiene ninguna fila</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2138" />
        <source>Instance</source>
        <translation>Instancia</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2139" />
        <source>Collecting table objects…</source>
        <translation>Recopilando objetos de tabla…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2356" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>El OID no aumenta: el agente devolvió %1 de nuevo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2450" />
        <location filename="../agent.cpp" line="2478" />
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2435" />
        <source>Could not read the table: %1</source>
        <translation>No se pudo leer la tabla: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1296" />
        <location filename="../agent.cpp" line="2207" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Tiempo de espera agotado: no hay respuesta de %1 tras %2s x %3 reintentos</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1315" />
        <location filename="../agent.cpp" line="2218" />
        <source>No response received: %1</source>
        <translation>No se recibió respuesta: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2537" />
        <source>Finished: %1 row(s)</source>
        <translation>Finalizado: %1 fila(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2604" />
        <source>Select the table instance to query</source>
        <translation>Seleccione la instancia de tabla que desea consultar</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2727" />
        <source>Type the table instance to query</source>
        <translation>Escriba la instancia de tabla que desea consultar</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2734" />
        <source>Type an Instance</source>
        <translation>Escriba una instancia</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="870" />
        <location filename="../agent.cpp" line="1411" />
        <location filename="../agent.cpp" line="1498" />
        <source>No Such Object</source>
        <translation>No existe el objeto</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="873" />
        <location filename="../agent.cpp" line="1413" />
        <location filename="../agent.cpp" line="1500" />
        <source>No Such Instance</source>
        <translation>No existe la instancia</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2611" />
        <source>Select Instance</source>
        <translation>Seleccionar instancia</translation>
    </message>

    <message>
        <source>Another operation is already running.</source>
        <translation>Ya hay otra operación en curso.</translation>
    </message>
    <message>
        <source>Snapshot stopped.</source>
        <translation>Instantánea detenida.</translation>
    </message>
    <message>
        <source>Snapshot failed.</source>
        <translation>Error al crear la instantánea.</translation>
    </message>
        <message>
        <source>Could not send to %1: %2</source>
        <translation>No se pudo enviar a %1: %2</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94" />
        <source>Profile</source>
        <translation>Perfil</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136" />
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP de destino</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157" />
        <source>Address/hostname</source>
        <translation>Dirección/nombre de host</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182" />
        <source>Agent Port</source>
        <translation>Puerto del agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231" />
        <source>Timeout and Retries</source>
        <translation>Tiempo de espera y reintentos</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252" />
        <source>Timeout (sec)</source>
        <translation>Tiempo de espera (s)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263" />
        <source>Retries</source>
        <translation>Reintentos</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303" />
        <source>Select the SNMP version to use</source>
        <translation>Seleccione la versión de SNMP que desea usar</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306" />
        <source>Supported SNMP Version</source>
        <translation>Versión de SNMP compatible</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Aquí se pueden introducir las cadenas de comunidad específicas de SNMPv1/v2c</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Comunidades</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="458" />
        <source>Read community</source>
        <translation>Comunidad de lectura</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="479" />
        <source>Write community</source>
        <translation>Comunidad de escritura</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22" />
        <source>SNMP Agent Profiles</source>
        <translation>Perfiles de agentes SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP es el valor predeterminado de SNMP. TCP es RFC 3430, para agentes que no aceptan datagramas (o que un cortafuegos solo deja pasar como flujo).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) o TLS sobre TCP (RFC 6353). TLS requiere SNMPv3 con el Modelo de seguridad de transporte (TSM); los campos de usuario USM no se aplican.</translation>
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
        <translation> s</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="369" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades generales&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="493" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="548" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de GETBULK&lt;/span&gt;</translation>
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
        <translation>No repetidores</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="606" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Repeticiones máximas</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="651" />
        <source>SNMPv3 context</source>
        <translation>Contexto de SNMPv3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="682" />
        <source>Context Name</source>
        <translation>Nombre del contexto</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="693" />
        <source>Context Engine ID</source>
        <translation>Engine ID del contexto</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="710" />
        <source>SNMPv3 user (USM)</source>
        <translation>Usuario de SNMPv3 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="731" />
        <source>Security Level</source>
        <translation>Nivel de seguridad</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="742" />
        <source>Security Name</source>
        <translation>Nombre de seguridad</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="820" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="827" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS es SNMPv3 con el Modelo de seguridad de transporte (RFC 5591): el certificado demuestra la identidad, por lo que no se usa ningún usuario USM. El nombre de seguridad siguiente debe coincidir con el que el agente deriva de este certificado de cliente (net-snmp: certSecName; SNMP4J: la asignación de certificados). Las rutas deben ser absolutas.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="837" />
        <source>Client certificate</source>
        <translation>Certificado de cliente</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="858" />
        <source>Certificate (PEM)</source>
        <translation>Certificado (PEM)</translation>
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
        <translation>Seleccione el archivo de certificado TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="884" />
        <source>Private key (PEM)</source>
        <translation>Clave privada (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="900" />
        <location filename="../agentprofile.ui" line="903" />
        <source>Choose the TLS private key file</source>
        <translation>Seleccione el archivo de clave privada TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="910" />
        <source>Key passphrase</source>
        <translation>Frase de contraseña de la clave</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="927" />
        <source>Trust store (CA)</source>
        <translation>Almacén de confianza (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="943" />
        <location filename="../agentprofile.ui" line="946" />
        <source>Choose the TLS trust store (CA) file</source>
        <translation>Seleccione el archivo del almacén de confianza (CA) de TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="953" />
        <source>Security name (TSM)</source>
        <translation>Nombre de seguridad (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="973" />
        <source>Server verification</source>
        <translation>Verificación del servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="994" />
        <source>Expected server identity</source>
        <translation>Identidad esperada del servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1004" />
        <source>profile address when empty</source>
        <translation>dirección del perfil si se deja vacío</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1014" />
        <source>Minimum TLS version</source>
        <translation>Versión mínima de TLS</translation>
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
        <translation>Verificar la identidad del certificado del servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1048" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Huella SHA-256 fijada</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1058" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opcional; AA:BB:… o 64 dígitos hexadecimales</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1108" />
        <location filename="../agentprofile.cpp" line="1133" />
        <location filename="../agentprofile.cpp" line="1166" />
        <source>SnmpB error</source>
        <translation>Error de SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1109" />
        <location filename="../agentprofile.cpp" line="1134" />
        <location filename="../agentprofile.cpp" line="1167" />
        <source>At least one protocol must be selected
</source>
        <translation>Debe seleccionarse al menos un protocolo
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1465" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>El nombre de comunidad no debe estar vacío (RFC 3584 lo limita a 1..255 octetos).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1468" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>El nombre de comunidad ocupa más de 255 bytes en la transmisión (límite de RFC 3584; los caracteres no ASCII cuentan más de un byte cada uno).</translation>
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
        <translation>El context engine ID debe tener un número par de dígitos hexadecimales (por ejemplo, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1588" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>El context engine ID se decodifica a %1 octetos, pero RFC 3411 limita snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="227" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Nuevo perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="230" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Eliminar perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="257" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net); separate multiple addresses with commas for an address group</source>
        <translation>Dirección IP, literal IPv6 ([::1]) o nombre DNS (switch-01.example.net); separe varias direcciones con comas para un grupo de direcciones</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="464" />
        <source>agent profiles</source>
        <translation>perfiles de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="474" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB no pudo guardar los perfiles de agente: no se pudo acceder al almacén de credenciales del sistema operativo, por ejemplo porque el llavero está bloqueado. No se escribió nada; los perfiles en disco no han cambiado.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="537" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="547" />
        <source>TLS profile</source>
        <translation>Perfil TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="548" />
        <location filename="../agentprofile.cpp" line="1037" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>El perfil «%1» aún no se puede usar:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="772" />
        <source>Select the TLS client certificate</source>
        <translation>Seleccionar el certificado de cliente TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="773" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.crt *.cer);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="780" />
        <source>Select the TLS client private key</source>
        <translation>Seleccionar la clave privada de cliente TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="781" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.key);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="788" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Seleccionar el almacén de confianza TLS (un archivo de CA o escriba un directorio)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="789" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.crt);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="794" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1025" />
        <source>(unnamed profile)</source>
        <translation>(perfil sin nombre)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1044" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>El perfil «%1» tiene un puerto no válido «%2».

Un puerto es un número entre 1 y 65535: SNMP usa el 161 para consultas y el 162 para notificaciones.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="99" />
        <source>SnmpB Agent Simulator</source>
        <translation>Simulador de agentes SnmpB</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="106" />
        <source>Table rows</source>
        <translation>Filas de la tabla</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="113" />
        <location filename="../agentsimulator.cpp" line="117" />
        <location filename="../agentsimulator.cpp" line="364" />
        <location filename="../agentsimulator.cpp" line="368" />
        <source> ms</source>
        <translation> ms</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Límite de respuesta GETBULK (varbinds)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="152" />
        <source>Listen on UDP</source>
        <translation>Escuchar en UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="154" />
        <source>Listen on TCP</source>
        <translation>Escuchar en TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="156" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Escuchar en TLS (SNMP sobre TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="168" />
        <source>Transports</source>
        <translation>Transportes</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="175" />
        <source>TLS port</source>
        <translation>Puerto TLS</translation>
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
        <translation>Archivo de certificado PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="191" />
        <source>Server certificate (PEM)</source>
        <translation>Certificado del servidor (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="196" />
        <source>Server certificate</source>
        <translation>Certificado del servidor</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="200" />
        <source>PEM private key file</source>
        <translation>Archivo de clave privada PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="205" />
        <source>Server private key (PEM)</source>
        <translation>Clave privada del servidor (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="210" />
        <source>Server key</source>
        <translation>Clave del servidor</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211" />
        <source>Key passphrase</source>
        <translation>Frase de contraseña de la clave</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Paquete de CA PEM usado para verificar certificados de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221" />
        <source>Client CA bundle (PEM)</source>
        <translation>Paquete de CA de cliente (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226" />
        <source>Client CA bundle</source>
        <translation>Paquete de CA de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="228" />
        <source>Require a client certificate</source>
        <translation>Exigir un certificado de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="232" />
        <location filename="../agentsimulator.cpp" line="314" />
        <source>Community</source>
        <translation>Comunidad</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="261" />
        <location filename="../agentsimulator.cpp" line="379" />
        <source>never</source>
        <translation>nunca</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="262" />
        <source>Drop every Nth request</source>
        <translation>Descartar una de cada N solicitudes</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="263" />
        <source>Send only half of each answer</source>
        <translation>Enviar solo la mitad de cada respuesta</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264" />
        <source>Trap hooks</source>
        <translation>Ganchos de trap</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="265" />
        <source>Trap on GET</source>
        <translation>Trap en GET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="266" />
        <source>Trap on SET</source>
        <translation>Trap en SET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1160" />
        <source>Hook: trap on %1 sent</source>
        <translation>Hook: trap en %1 enviado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1168" />
        <source>Hook: trap on %1 failed: %2</source>
        <translation>Hook: trap en %1 falló: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264" />
        <source>Faults</source>
        <translation>Fallos</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278" />
        <source>Close</source>
        <translation>Cerrar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="285" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Al cerrar esta ventana se detiene el agente y se liberan los puertos.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="311" />
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316" />
        <source>USM user</source>
        <translation>Usuario USM</translation>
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
        <translation>Nivel de seguridad</translation>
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
        <translation>Personalizado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="330" />
        <source>Notification</source>
        <translation>Notificación</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="332" />
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>OID numérico con puntos o un nombre de las MIB cargadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="334" />
        <source>Trap OID</source>
        <translation>OID de trap</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="337" />
        <source>Specific code (v1 custom)</source>
        <translation>Código específico (personalizado v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339" />
        <source>empty: the library's default enterprise</source>
        <translation>vacío: empresa predeterminada de la biblioteca</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="341" />
        <source>Enterprise OID (v1)</source>
        <translation>OID de empresa (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="342" />
        <source>Request acknowledgement (inform)</source>
        <translation>Confirmación de solicitud (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="349" />
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>Un varbind por línea, OID=tipo:valor. Tipos: i entero, u sin signo, s cadena, x hexadecimal, d decimal hexadecimal, o identificador de objeto, t timeticks, a dirección, b bits, U counter64. El OID es numérico o un nombre de las MIB cargadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="354" />
        <source>Payload varbinds</source>
        <translation>Varbinds de carga útil</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="358" />
        <source>Count</source>
        <translation>Número</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="122" />
        <location filename="../agentsimulator.cpp" line="373" />
        <source>to</source>
        <translation>a</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="124" />
        <source>Answer delay range</source>
        <translation>Intervalo de retardo de respuesta</translation>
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
        <translation>Puertos</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="166" />
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="192" />
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Certificados (*.pem *.crt *.cer);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206" />
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Claves privadas (*.pem *.key);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="222" />
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Paquetes de certificados (*.pem *.crt *.cer);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="300" />
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="305" />
        <source>Destination</source>
        <translation>Destino</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="375" />
        <source>Notification delay range</source>
        <translation>Intervalo de retardo de notificación</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="380" />
        <source>Drop every Nth notification</source>
        <translation>Descartar 1 de cada N notificaciones</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381" />
        <location filename="../agentsimulator.cpp" line="1169" />
        <location filename="../agentsimulator.cpp" line="1255" />
        <source>Send</source>
        <translation>Enviar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386" />
        <source>Sends traps</source>
        <translation>Envía traps</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="444" />
        <source>Answers queries</source>
        <translation>Responde a consultas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="518" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>No está escuchando: la comunidad no debe estar vacía (RFC 3584 la limita a 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="525" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>No está escuchando: la comunidad ocupa %1 bytes en la red, por encima de los 255 de RFC 3584 (los caracteres no ASCII cuentan más de un byte cada uno).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="585" />
        <source>udp port %1</source>
        <translation>puerto UDP %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="586" />
        <source>udp port %1: %2</source>
        <translation>puerto UDP %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="590" />
        <source>tcp port %1</source>
        <translation>puerto TCP %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="591" />
        <source>tcp port %1: %2</source>
        <translation>puerto TCP %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="596" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>puerto TLS %1: TCP y TLS se basan en TCP y no pueden compartir este puerto; asigne otro puerto a uno de ellos</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="601" />
        <source>tls port %1</source>
        <translation>puerto TLS %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="602" />
        <source>tls port %1: %2</source>
        <translation>puerto TLS %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="607" />
        <source>udp6 port %1</source>
        <translation>puerto UDP6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="608" />
        <source>udp6 port %1: %2</source>
        <translation>puerto UDP6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="612" />
        <source>tcp6 port %1</source>
        <translation>puerto TCP6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="613" />
        <source>tcp6 port %1: %2</source>
        <translation>puerto TCP6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="621" />
        <source>tls6 port %1</source>
        <translation>puerto TLS6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="622" />
        <source>tls6 port %1: %2</source>
        <translation>puerto TLS6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="630" />
        <source>Not listening: no transport is enabled.</source>
        <translation>No está escuchando: no hay ningún transporte habilitado.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="643" />
        <source>Listening on %1, community "%2"</source>
        <translation>Escuchando en %1, comunidad "%2"</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="648" />
        <source>Listening on %1</source>
        <translation>Escuchando en %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="650" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>No se puede escuchar en UDP:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="653" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>No se puede escuchar en TCP:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="656" />
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>No se puede escuchar en TLS:%1: el puerto está en uso por el escucha TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="682" />
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>No está escuchando: el diálogo está cerrado; los puertos se han liberado.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702" />
        <source>certificate file not readable</source>
        <translation>no se puede leer el archivo de certificado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="705" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>el certificado no es un certificado PEM válido</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="709" />
        <source>key file not readable</source>
        <translation>no se puede leer el archivo de clave</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="721" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>la clave no es una clave PEM legible (¿frase de contraseña incorrecta?)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="731" />
        <source>client CA file not readable</source>
        <translation>no se puede leer el archivo de CA de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="734" />
        <source>client CA file holds no PEM certificates</source>
        <translation>el archivo de CA de cliente no contiene certificados PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="744" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>se necesita un conjunto de CA de cliente para verificar los certificados de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="752" />
        <source>TLS listening on port %1</source>
        <translation>Escucha TLS en el puerto %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="773" />
        <source>TLS connection from %1:%2</source>
        <translation>Conexión TLS desde %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="783" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="816" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Solicitudes: %1, respondidas: %2, descartadas: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="884" />
        <source>tcp: malformed BER header, connection closed</source>
        <translation>TCP: cabecera BER mal formada, conexión cerrada</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="886" />
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>TCP: no es un mensaje SNMP (etiqueta %1, longitud %2), conexión cerrada</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1015" />
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>El OID de trap %1 no es una forma numérica con puntos ni un nombre de los MIB cargados.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1025" />
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>El OID de empresa %1 no es una forma numérica con puntos ni un nombre de los MIB cargados.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1048" />
        <source>The USM user %1 is not in the application's user table (USM Profiles).</source>
        <translation>El usuario USM %1 no está en la tabla de usuarios de la aplicación (Perfiles USM).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1084" />
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>La línea de carga útil %1 no es OID=tipo:valor.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1094" />
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>El OID de carga útil %1 no es una forma numérica con puntos ni un nombre de los MIB cargados.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1149" />
        <source>Inform request %1 acknowledged</source>
        <translation>Solicitud Inform %1 confirmada</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1152" />
        <source>Inform request %1 timed out</source>
        <translation>Solicitud Inform %1: tiempo de espera agotado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1155" />
        <source>Inform request %1 could not be sent</source>
        <translation>No se pudo enviar la solicitud Inform %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1178" />
        <source>Cannot send: %1</source>
        <translation>No se puede enviar: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1186" />
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1196" />
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Ráfaga finalizada: %1 enviados, %2 descartados de %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1207" />
        <source>Notification %1: dropped on purpose</source>
        <translation>Notificación %1: descartada a propósito</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1220" />
        <source>Notification %1: could not be built: %2</source>
        <translation>Notificación %1: no se pudo construir: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1222" />
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Ráfaga abortada tras %1 enviados, %2 descartados</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1229" />
        <source>Notification %1: send failed: %2</source>
        <translation>Notificación %1: error de envío: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1235" />
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Notificación %1 de %2: %3 enviada a %4:%5</translation>
    </message>
    <message>
        <source>SNMP Trap Sender</source>
        <translation>Emisor de traps SNMP</translation>
    </message>
    <message>
        <source>Saved presets</source>
        <translation>Preajustes guardados</translation>
    </message>
    <message>
        <source>Saved presets do not store the community or passphrases.</source>
        <translation>Los preajustes guardados no almacenan la comunidad ni las frases de contraseña.</translation>
    </message>
    <message>
        <source>Preset name</source>
        <translation>Nombre del preajuste</translation>
    </message>
    <message>
        <source>Run Scenario…</source>
        <translation>Ejecutar escenario…</translation>
    </message>
    <message>
        <source>Run a deterministic simulator scenario JSON</source>
        <translation>Ejecutar un escenario JSON determinista del simulador</translation>
    </message>
    <message>
        <source>Select Simulator Scenario</source>
        <translation>Seleccionar escenario del simulador</translation>
    </message>
    <message>
        <source>Scenario JSON (*.json)</source>
        <translation>Escenario JSON (*.json)</translation>
    </message>
    <message>
        <source>Running scenario %1</source>
        <translation>Ejecutando escenario %1</translation>
    </message>
    <message>
        <source>Could not start scenario: %1</source>
        <translation>No se pudo iniciar el escenario: %1</translation>
    </message>
    <message>
        <source>Scenario timed out.</source>
        <translation>El escenario agotó el tiempo de espera.</translation>
    </message>
    <message>
        <source>Scenario finished with status %1</source>
        <translation>El escenario terminó con estado %1</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="107" />
        <source>Expand</source>
        <translation>Expandir</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="110" />
        <source>Collapse</source>
        <translation>Contraer</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="113" />
        <source>Find</source>
        <translation>Buscar</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="469" />
        <source>Operations</source>
        <translation>Operaciones</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="503" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Añadir agente(s) a la lista de perfiles</translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1312" />
        <source>Aborted: %n device(s) found</source>
        <translation><numerusform>Abortado: %n dispositivo encontrado</numerusform><numerusform>Abortado: %n dispositivos encontrados</numerusform></translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1313" />
        <source>Finished: %n device(s) found</source>
        <translation><numerusform>Finalizado: %n dispositivo encontrado</numerusform><numerusform>Finalizado: %n dispositivos encontrados</numerusform></translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1315" />
        <source>; %1 of %2 passes not sent (see Log)</source>
        <translation>; %1 de %2 pasadas no enviadas (consulte el registro)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1329" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1410" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1411" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Seleccione un perfil de agente válido antes de iniciar un descubrimiento</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1460" />
        <source>"From" address</source>
        <translation>Dirección "De"</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1461" />
        <location filename="../discovery.cpp" line="1474" />
        <source>Invalid Address: %1</source>
        <translation>Dirección no válida: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1473" />
        <source>"To" address</source>
        <translation>Dirección "A"</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1488" />
        <source>IP version mismatch</source>
        <translation>Discrepancia de versión de IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1489" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Discrepancia de versión de dirección IP: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1502" />
        <location filename="../discovery.cpp" line="1528" />
        <source>IP transport</source>
        <translation>Transporte IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1503" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Se especificó una dirección IPv4, pero el transporte no está disponible (consulte menú Opciones-&gt;Preferencias-&gt;Transporte)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1517" />
        <location filename="../discovery.cpp" line="1555" />
        <source>Invalid address range</source>
        <translation>Rango de direcciones no válido</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1518" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>La dirección 'A' debe ser mayor que la dirección 'De'</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1529" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Se especificó una dirección IPv6, pero el transporte no está disponible (consulte menú Opciones-&gt;Preferencias-&gt;Transporte)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1556" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>La 'Dirección final' debe ser mayor que la 'Dirección inicial', con un intervalo no superior a 2^64 direcciones</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1571" />
        <source>Discovery range too large</source>
        <translation>Intervalo de descubrimiento demasiado grande</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1572" />
        <source>The selected range covers %1 addresses; the limit is %2. Narrow the range and try again.</source>
        <translation>El intervalo seleccionado abarca %1 direcciones; el límite es %2. Reduzca el intervalo e inténtelo de nuevo.</translation>
    </message>
</context>
<context>
    <name>DiscoveryThread</name>
    <message>
        <location filename="../discovery.cpp" line="644" />
        <source>Discovery: no network socket could be opened (%1).</source>
        <translation>Descubrimiento: no se pudo abrir ningún socket de red (%1).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="647" />
        <source>Discovery could not start: no network socket could be opened.</source>
        <translation>No se pudo iniciar el descubrimiento: no se pudo abrir ningún socket de red.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="659" />
        <source>Discovery: pass not sent: %1</source>
        <translation>Descubrimiento: pasada no enviada: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="661" />
        <source>Discovery: %1 of %2 requests could not be sent.</source>
        <translation>Descubrimiento: no se pudieron enviar %1 de %2 solicitudes.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="666" />
        <source>Discovery: %1 requests went to addresses at which no device answered the address request.</source>
        <translation>Descubrimiento: %1 solicitudes se dirigieron a direcciones en las que ningún dispositivo respondió a la solicitud de dirección.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="671" />
        <source>Discovery aborted: %1 of %2 passes completed.</source>
        <translation>Descubrimiento abortado: %1 de %2 pasadas completadas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="675" />
        <source>Discovery finished: %1 addresses per pass; %2 of %3 passes sent.</source>
        <translation>Descubrimiento finalizado: %1 direcciones por pasada; %2 de %3 pasadas enviadas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="740" />
        <source>the SNMPv3 engine identity is not known</source>
        <translation>no se conoce la identidad del motor SNMPv3</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="763" />
        <source>the request could not be built</source>
        <translation>no se pudo construir la solicitud</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="774" />
        <source>unsupported address</source>
        <translation>dirección no admitida</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="952" />
        <source>no device answered the address request</source>
        <translation>ningún dispositivo respondió a la solicitud de dirección</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="953" />
        <source>nothing to send</source>
        <translation>no hay nada que enviar</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="960" />
        <source>Discovery: %1: %2 of %3 requests could not be sent (%4).</source>
        <translation>Descubrimiento: %1: no se pudieron enviar %2 de %3 solicitudes (%4).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="997" />
        <source>Discovery: no %1 socket could be opened; that address family is skipped.</source>
        <translation>Descubrimiento: no se pudo abrir ningún socket %1; se omite esa familia de direcciones.</translation>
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
        <translation>Descubrimiento: las subredes IPv4 locales tienen más de %1 direcciones de host; en su lugar se usa la dirección de difusión local.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1027" />
        <source>Discovery: no eligible local IPv4 subnet was found; the local broadcast address is used instead.</source>
        <translation>Descubrimiento: no se encontró ninguna subred IPv4 local apta; en su lugar se usa la dirección de difusión local.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1032" />
        <source>Discovery: no eligible IPv6 interface was found; IPv6 is skipped.</source>
        <translation>Descubrimiento: no se encontró ninguna interfaz IPv6 apta; se omite IPv6.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1202" />
        <source>Discovery: %1: no SNMPv3 agent answered the discovery probe.</source>
        <translation>Descubrimiento: %1: ningún agente SNMPv3 respondió a la sonda de descubrimiento.</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16" />
        <source>Find Text</source>
        <translation>Buscar texto</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54" />
        <source>F&amp;ind:</source>
        <translation>B&amp;uscar:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Solo palabras completas</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113" />
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;mayúsculas y minúsculas</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120" />
        <source>Search &amp;backward</source>
        <translation>Buscar &amp;hacia atrás</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174" />
        <source>&amp;Find Next</source>
        <translation>&amp;Buscar siguiente</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16" />
        <source>Go to Line</source>
        <translation>Ir a la línea</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37" />
        <source>&amp;Line:</source>
        <translation>&amp;Línea:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112" />
        <source>&amp;Go to</source>
        <translation>&amp;Ir a</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100" />
        <source>&amp;Cancel</source>
        <translation>&amp;Cancelar</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="35" />
        <source>Getting started</source>
        <translation>Primeros pasos</translation>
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
        <translation>Procedimientos</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="50" />
        <location filename="../manualhelp.cpp" line="51" />
        <location filename="../manualhelp.cpp" line="52" />
        <location filename="../manualhelp.cpp" line="53" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="54" />
        <source>Troubleshooting</source>
        <translation>Solución de problemas</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="55" />
        <source>Terminology</source>
        <translation>Terminología</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45" />
        <source>Raw bytes</source>
        <translation>Bytes sin procesar</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47" />
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Los bytes enviados por el agente, como una cuadrícula hexadecimal</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322" />
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450" />
        <source>(no octets)</source>
        <translation>(sin octetos)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114" />
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295" />
        <source>Query Results</source>
        <translation>Resultados de la consulta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442" />
        <source>Verification log</source>
        <translation>Registro de verificación</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Descubrimiento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>s</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Usar paquete de sondeo para SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Usar la configuración del perfil de agente SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661" />
        <source>Scan range</source>
        <translation>Intervalo de exploración</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736" />
        <source>To address</source>
        <translation>Dirección final</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747" />
        <source>From address</source>
        <translation>Dirección inicial</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783" />
        <source>Local subnet(s)</source>
        <translation>Subredes locales</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="803" />
        <source>IP networks</source>
        <translation>Redes IP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="826" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="831" />
        <source>Address/Port</source>
        <translation>Dirección/puerto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="836" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="846" />
        <source>Contact Person</source>
        <translation>Persona de contacto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="851" />
        <source>System Location</source>
        <translation>Ubicación del sistema</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="856" />
        <source>System Description</source>
        <translation>Descripción del sistema</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="873" />
        <source>Abort</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="890" />
        <source>Scan</source>
        <translation>Escanear</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67" />
        <location filename="../mainw.ui" line="218" />
        <source>MIB tree</source>
        <translation>Árbol MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185" />
        <location filename="../mainw.ui" line="188" />
        <source>SNMP agent settings</source>
        <translation>Configuración del agente SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261" />
        <source>Object details</source>
        <translation>Detalles del objeto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315" />
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358" />
        <source>Loaded MIB module</source>
        <translation>Módulo MIB cargado</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533" />
        <source>Timeout per protocol version</source>
        <translation>Tiempo de espera por versión de protocolo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628" />
        <location filename="../mainw.ui" line="631" />
        <source>Discovery agent settings</source>
        <translation>Configuración del agente de descubrimiento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="793" />
        <source>-&gt; own IPv4 subnets / FF02::1</source>
        <translation>-&gt; subredes IPv4 propias / FF02::1</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="841" />
        <source>Uptime</source>
        <translation>Tiempo de actividad</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="915" />
        <source>Trap Receiver</source>
        <translation>Receptor de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="958" />
        <source>Trap log</source>
        <translation>Registro de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="979" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="984" />
        <source>Date</source>
        <translation>Fecha</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="989" />
        <source>Time</source>
        <translation>Hora</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="994" />
        <source>Timestamp</source>
        <translation>Marca de tiempo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="999" />
        <source>Notification Type</source>
        <translation>Tipo de notificación</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1004" />
        <source>Message Type</source>
        <translation>Tipo de mensaje</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1009" />
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1014" />
        <source>Agent Address</source>
        <translation>Dirección del agente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1019" />
        <source>Agent Port</source>
        <translation>Puerto del agente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1350" />
        <source>&amp;Settings</source>
        <translation>&amp;Configuración</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1357" />
        <source>&amp;Language</source>
        <translation>&amp;Idioma</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1362" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Marcadores</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1369" />
        <source>Po&amp;lls</source>
        <translation>Son&amp;deos</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1400" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Nuevo módulo MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1415" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Abrir módulo MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1430" />
        <source>&amp;Save</source>
        <translation>&amp;Guardar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1445" />
        <source>Save &amp;As…</source>
        <translation>Guardar &amp;como…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1460" />
        <source>Export &amp;Traps…</source>
        <translation>Exportar &amp;traps…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1505" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;Acerca de SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1516" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recargar índice MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1519" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1522" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Releer las rutas de búsqueda de MIB y reconstruir el árbol MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1527" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importar MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1530" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1533" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copiar los archivos MIB del proveedor en la biblioteca y cargarlos</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1538" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Biblioteca de MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1541" />
        <source>List every indexed MIB module</source>
        <translation>Listar todos los módulos MIB indexados</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1546" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Comprobar sintaxis</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1549" />
        <source>Run the structural checks and list every finding</source>
        <translation>Ejecutar las comprobaciones estructurales y listar todos los hallazgos</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1554" />
        <source>&amp;Format Document</source>
        <translation>&amp;Formatear documento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1557" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Volver a aplicar sangría al módulo como indican las RFC</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1566" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verificar sintaxis MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1569" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1574" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extraer módulo MIB de RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1579" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Perfiles de agente…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1584" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Árbol MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1589" />
        <source>MIB M&amp;odules</source>
        <translation>M&amp;ódulos MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1594" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Editor MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1599" />
        <source>&amp;Discovery</source>
        <translation>&amp;Descubrimiento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1604" />
        <source>Trap &amp;Receiver</source>
        <translation>Recep&amp;tor de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1609" />
        <source>&amp;Log</source>
        <translation>&amp;Registro</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1629" />
        <source>&amp;Polls</source>
        <translation>&amp;Sondeos</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1644" />
        <source>E&amp;xpand All</source>
        <translation>E&amp;xpandir todo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1649" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Contraer todo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1654" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Atajos de teclado</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1664" />
        <source>About &amp;Qt</source>
        <translation>Acerca de &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1669" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Perfiles &amp;USM de SNMPv3…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1687" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferencias…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1692" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Ir a la línea…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1707" />
        <source>Find in Results</source>
        <translation>Buscar en resultados</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1710" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1719" />
        <source>&amp;Find…</source>
        <translation>&amp;Buscar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1731" />
        <source>&amp;Replace…</source>
        <translation>&amp;Reemplazar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1739" />
        <source>Find &amp;Next</source>
        <translation>Buscar &amp;siguiente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1742" />
        <source>Find Next</source>
        <translation>Buscar siguiente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1758" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Múltiples enlaces de variables…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1766" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Detener walk</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1050" />
        <source>Trap content</source>
        <translation>Contenido del trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1096" />
        <source>Trap info</source>
        <translation>Información del trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1132" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1170" />
        <source>Enable SNMP stack logging</source>
        <translation>Activar el registro de la pila SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1183" />
        <source>Logging levels</source>
        <translation>Niveles de registro</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1204" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1217" />
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1230" />
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1243" />
        <source>Info</source>
        <translation>Información</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1256" />
        <source>Debug</source>
        <translation>Depuración</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1306" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1318" />
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1333" />
        <source>&amp;Operations</source>
        <translation>&amp;Operaciones</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1376" />
        <source>&amp;Help</source>
        <translation>&amp;Ayuda</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1338" />
        <source>&amp;Tools</source>
        <translation>&amp;Herramientas</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1295" />
        <source>&amp;File</source>
        <translation>&amp;Archivo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1403" />
        <source>New</source>
        <translation>Nuevo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1406" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1418" />
        <source>Open</source>
        <translation>Abrir</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1421" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1433" />
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1436" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1448" />
        <source>Save As</source>
        <translation>Guardar como</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1463" />
        <source>Export Traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1475" />
        <source>Export &amp;Query Results…</source>
        <translation>Exportar &amp;resultados de consulta…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1478" />
        <source>Export Query Results</source>
        <translation>Exportar resultados de consulta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1490" />
        <source>E&amp;xit</source>
        <translation>&amp;Salir</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1493" />
        <source>Exit</source>
        <translation>Salir</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1508" />
        <source>About</source>
        <translation>Acerca de</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1614" />
        <source>&amp;Watches</source>
        <translation>&amp;Vigilancias</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1619" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Marcar este OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1624" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gestionar marcadores…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1634" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Crear sondeo…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1639" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gestionar sondeos…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1659" />
        <source>&amp;Manual</source>
        <translation>&amp;Manual</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1674" />
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Simulador de agente de SnmpB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1682" />
        <source>Listen for &amp;Traps</source>
        <translation>Escuchar &amp;traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1704" />
        <source>Find in Res&amp;ults…</source>
        <translation>Buscar en &amp;los resultados…</translation>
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
        <translation>Buscar siguiente</translation>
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
        <translation>Ir a &amp;OID…</translation>
    </message>
    <message>
        <source>Trap Sende&amp;r…</source>
        <translation>&amp;Emisor de traps…</translation>
    </message>
    <message>
        <source>Severity</source>
        <translation>Gravedad</translation>
    </message>
    <message>
        <source>Acknowledged</source>
        <translation>Confirmado</translation>
    </message>
    <message>
        <source>Filter traps by text, address, OID or varbind</source>
        <translation>Filtrar traps por texto, dirección, OID o varbind</translation>
    </message>

    <message>
        <source>Take Device S&amp;napshot…</source>
        <translation>Tomar &amp;instantánea del dispositivo…</translation>
    </message>
    <message>
        <source>&amp;Compare Snapshots…</source>
        <translation>&amp;Comparar instantáneas…</translation>
    </message>
    </context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="218" />
        <source>SnmpB Manual</source>
        <translation>Manual de SnmpB</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="235" />
        <source>Back</source>
        <translation>Atrás</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="242" />
        <source>Go back one page</source>
        <translation>Retroceder una página</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="248" />
        <source>Forward</source>
        <translation>Adelante</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="252" />
        <source>Go forward one page</source>
        <translation>Avanzar una página</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="312" />
        <source>Contents</source>
        <translation>Contenido</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16" />
        <source>Node</source>
        <translation>Nodo</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17" />
        <source>Scalar</source>
        <translation>Escalar</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18" />
        <source>Table</source>
        <translation>Tabla</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19" />
        <source>Row</source>
        <translation>Fila</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20" />
        <source>Column</source>
        <translation>Columna</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21" />
        <source>Notification</source>
        <translation>Notificación</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22" />
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23" />
        <source>Notification group</source>
        <translation>Grupo de notificaciones</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24" />
        <source>Compliance</source>
        <translation>Conformidad</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25" />
        <source>Capabilities</source>
        <translation>Capacidades</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26" />
        <source>Module identity</source>
        <translation>Identidad del módulo</translation>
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
        <translation>SnmpB: Abrir archivo MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="675" />
        <source>Cannot open file %1: %2.
</source>
        <translation>No se puede abrir el archivo %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="695" />
        <source>Open File</source>
        <translation>Abrir archivo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="769" />
        <location filename="../mibeditor.cpp" line="779" />
        <location filename="../mibeditor.cpp" line="799" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Guardar archivo MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="820" />
        <source>Error </source>
        <translation>Error </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="826" />
        <source>Warning </source>
        <translation>Advertencia </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="834" />
        <source>Info </source>
        <translation>Información </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="848" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nivel %1), línea %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="33" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Archivos MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="135" />
        <location filename="../mibeditor.cpp" line="367" />
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="181" />
        <source>&amp;File</source>
        <translation>&amp;Archivo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="192" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="197" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="202" />
        <source>&amp;Undo</source>
        <translation>&amp;Deshacer</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="206" />
        <source>&amp;Redo</source>
        <translation>&amp;Rehacer</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="212" />
        <source>Cu&amp;t</source>
        <translation>Cor&amp;tar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="216" />
        <source>&amp;Copy</source>
        <translation>&amp;Copiar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="220" />
        <source>&amp;Paste</source>
        <translation>&amp;Pegar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="242" />
        <source>Toggle &amp;Comment</source>
        <translation>Alternar &amp;comentario</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="244" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicar línea</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="246" />
        <source>De&amp;lete Line</source>
        <translation>Elimi&amp;nar línea</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="248" />
        <source>Move Line &amp;Up</source>
        <translation>Mover línea &amp;arriba</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="250" />
        <source>Move Line Do&amp;wn</source>
        <translation>Mover línea a&amp;bajo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="252" />
        <source>&amp;Indent</source>
        <translation>&amp;Sangrar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="254" />
        <source>Unin&amp;dent</source>
        <translation>&amp;Quitar sangría</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="268" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Completar símbolo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="273" />
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="276" />
        <source>Zoom &amp;In</source>
        <translation>Aumentar &amp;zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="277" />
        <source>Zoom &amp;Out</source>
        <translation>Reducir &amp;zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Restablecer zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="279" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Ajuste de línea</translation>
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
        <translation>Sin título</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="350" />
        <source> [read-only]</source>
        <translation> [solo lectura]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="355" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="368" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 tiene cambios sin guardar.

¿Desea guardarlos antes de cerrar?</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="410" />
        <source>UNTITLED-MIB</source>
        <translation>UNTITLED-MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="591" />
        <source>Replace All</source>
        <translation>Reemplazar todo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="592" />
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Reemplazar todo no puede ejecutarse hacia atrás cuando el reemplazo contiene el texto de búsqueda: seguiría encontrando el texto que acaba de insertar. Busque hacia delante o utilice un reemplazo que no contenga el texto de búsqueda.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="722" />
        <source>The MIB text could not be written.</source>
        <translation>No se pudo escribir el texto de la MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="770" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 es de solo lectura.

En su lugar, guarde una copia en su colección de MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="780" />
        <location filename="../mibeditor.cpp" line="800" />
        <source>Cannot save file %1: %2</source>
        <translation>No se puede guardar el archivo %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="791" />
        <source>Save As…</source>
        <translation>Guardar como…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="844" />
        <source>(level %1), line %2: %3</source>
        <translation>(nivel %1), línea %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="862" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Guarde el módulo primero: la verificación lee el archivo del disco.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="872" />
        <source>Starting MIB verification…</source>
        <translation>Iniciando la verificación del MIB…</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="50" />
        <source>The MIB verifier could not complete its check.</source>
        <translation>El verificador de MIB no pudo completar su comprobación.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="59" />
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>El verificador de MIB devolvió un resultado ilegible.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="73" />
        <source>The MIB compiler produced no module from this file.</source>
        <translation>El compilador de MIB no generó ningún módulo a partir de este archivo.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="882" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verificación completada. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="883" />
        <source>%n errors</source>
        <translation>
            <numerusform>%n error</numerusform>
            <numerusform>%n errores</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="884" />
        <source>%n warnings</source>
        <translation>
            <numerusform>%n advertencia</numerusform>
            <numerusform>%n advertencias</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="885" />
        <source>%n infos</source>
        <translation>
            <numerusform>%n aviso</numerusform>
            <numerusform>%n avisos</numerusform>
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
        <translation>Lint: sin problemas</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1037" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Comprobaciones estructurales: llaves, cadenas, IMPORTS, OID padres, valores de palabras clave. "Verificar MIB" ejecuta el compilador real en el archivo guardado.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1043" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n nota -- pulsa F7 para listarla.</numerusform>
            <numerusform>%n notas -- pulsa F7 para listarlas.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1048" />
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n problema</numerusform>
            <numerusform>Lint: %n problemas</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1058" />
        <source>First: line %1 — %2</source>
        <translation>Primero: línea %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1071" />
        <source>Syntax check: no problems found.</source>
        <translation>Comprobación de sintaxis: sin problemas.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1073" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Solo comprobaciones estructurales. "Verificar MIB" compila el archivo guardado con net-snmp para obtener la respuesta autoritativa.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1088" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1093" />
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1097" />
        <source>Info</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1102" />
        <source>%1, line %2: %3</source>
        <translation>%1, línea %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1112" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 errores, %2 advertencias, %3 avisos</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1157" />
        <source>Open RFC file</source>
        <translation>Abrir archivo RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1158" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Archivos RFC (*.txt);;Todos los archivos (*.*)</translation>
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
        <translation>SnmpB: Extraer MIB de RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1166" />
        <source>Cannot read file %1: %2
</source>
        <translation>No se puede leer el archivo %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1177" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Seleccione una carpeta de destino para los módulos MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1182" />
        <source>No directory selected. Aborting.
</source>
        <translation>No se ha seleccionado ningún directorio. Abortando.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1190" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Este usuario no tiene permiso de escritura en el directorio. Abortando.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1224" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>No se puede crear el archivo %1: %2. Abortando.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1243" />
        <source>The file %1 already exists.
</source>
        <translation>El archivo %1 ya existe.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1245" />
        <source>Overwrite</source>
        <translation>Sobrescribir</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1247" />
        <source>Skip</source>
        <translation>Omitir</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1271" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>No se puede crear el archivo %1: %2. Omitiendo.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1399" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>%n módulo(s) MIB se han extraído. Se han creado los siguientes módulos MIB: %1</numerusform>
            <numerusform>Se han extraído %n módulo(s) MIB. Se han creado los siguientes módulos MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1417" />
        <source>Line: %1, Col: %2</source>
        <translation>Línea: %1, Col: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="98"/>
        <source>Group name:</source>
        <translation>Nombre del grupo:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="46" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Archivos MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="56" />
        <source>Import MIB Files</source>
        <translation>Importar archivos MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="63" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Seleccione los archivos MIB que distribuye un proveedor. De cada archivo se lee el nombre de módulo declarado; se copia en su colección MIB (o se usa donde está), se indexa y se compila. Las importaciones que falten se notifican antes de cargar nada.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="75" />
        <source>Add Files…</source>
        <translation>Añadir archivos…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="77" />
        <source>Add Folder…</source>
        <translation>Añadir carpeta…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="79" />
        <source>Remove</source>
        <translation>Quitar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="87" />
        <source>Where the files go:</source>
        <translation>Dónde se colocan los archivos:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="94" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copiar en mi colección MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="98" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Usar los archivos donde están (añade su carpeta a la ruta de búsqueda de MIB)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="111" />
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113" />
        <source>Import</source>
        <translation>Importar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="133" />
        <source>Add MIB Files</source>
        <translation>Añadir archivos MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="141" />
        <source>Add MIB Folder</source>
        <translation>Añadir carpeta MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="183" />
        <source>Not a MIB file: %1</source>
        <translation>No es un archivo MIB: %1</translation>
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
            <numerusform>%n archivo seleccionado</numerusform>
            <numerusform>%n archivos seleccionados</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="219" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n archivo se omitirá (no es un MIB)</numerusform>
            <numerusform>%n archivos se omitirán (no son MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="221" />
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n módulo para importar</numerusform>
            <numerusform>%n módulos para importar</numerusform>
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
        <translation>omitido — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="250" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 ya existe en su colección MIB.

¿Desea reemplazarlo?</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="254" />
        <source>Import MIB</source>
        <translation>Importar MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="266" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>se conserva la copia que ya hay en la colección (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="286" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — no se puede copiar a %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="287" />
        <source>failed — cannot copy to %1</source>
        <translation>error — no se puede copiar a %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="305" />
        <source>imported as %1</source>
        <translation>importado como %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="363" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 archivo(s) leídos, %2 módulo(s) importados, %3 con error, %4 sustituidos</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="373" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 archivo(s))</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="380" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Sustituidos por una copia anterior en la ruta de búsqueda de MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="399" />
        <source>Import MIB — Result</source>
        <translation>Importar MIB — Resultado</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="453" />
        <source>Missing Imports</source>
        <translation>Importaciones que faltan</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="413" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="414" />
        <source>Close</source>
        <translation>Cerrar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="455" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Estos módulos se han importado pero no están en la biblioteca MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="457" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Un módulo que importa un módulo que falta no se puede compilar. Localice el archivo del proveedor que lo define, o ignore esto y cargue el módulo más adelante.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="461" />
        <source>Locate…</source>
        <translation>Localizar…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="462" />
        <source>Ignore</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="470" />
        <source>Locate Missing MIB Modules</source>
        <translation>Localizar módulos MIB faltantes</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="431" />
        <source>Imported but failed to compile:</source>
        <translation>Importados pero no se pudieron compilar:</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="99" />
        <source>Filter by module, file or path…</source>
        <translation>Filtrar por módulo, archivo o ruta…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="102" />
        <source>Loaded only</source>
        <translation>Solo cargados</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Language</source>
        <translation>Idioma</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120" />
        <source>Revision</source>
        <translation>Revisión</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="121" />
        <source>File</source>
        <translation>Archivo</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="146" />
        <source>New…</source>
        <translation>Nuevo…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="147" />
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Crear un nuevo módulo MIB en el editor de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="148" />
        <source>Import…</source>
        <translation>Importar…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="149" />
        <source>Add MIB files to the library</source>
        <translation>Añadir archivos MIB a la biblioteca</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="150" />
        <source>Load</source>
        <translation>Cargar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="151" />
        <source>Compile the module and load it again at every start</source>
        <translation>Compilar el módulo y cargarlo de nuevo en cada inicio</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="152" />
        <source>Unload</source>
        <translation>Descargar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="153" />
        <source>Remove the module from the loaded set</source>
        <translation>Quitar el módulo del conjunto cargado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="154" />
        <source>Edit</source>
        <translation>Editar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="155" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Abrir el archivo del módulo en el editor de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="159" />
        <source>Show in Folder</source>
        <translation>Mostrar en la carpeta</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="160" />
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Abrir la carpeta que contiene el archivo en el gestor de archivos del sistema</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="162" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="163" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Mover el archivo a la papelera y descargar el módulo</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="235" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="244" />
        <source>Shadowed</source>
        <translation>Sombreado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="249" />
        <source>Not loaded</source>
        <translation>No cargado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="254" />
        <source>Loaded</source>
        <translation>Cargado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="259" />
        <source>Loaded (dependency)</source>
        <translation>Cargado (dependencia)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="264" />
        <source>Pending</source>
        <translation>Pendiente</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="268" />
        <source>Not a MIB</source>
        <translation>No es una MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="272" />
        <source>Available</source>
        <translation>Disponible</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="327" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>No está en uso: el módulo ya está definido por %1, que aparece antes en la ruta de búsqueda de MIB.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="364" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 módulos indexados, %2 cargados, %3 con errores</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="369" />
        <source> · %1 shadowed</source>
        <translation> · %1 sombreados</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="371" />
        <source> · %1 MIB paths</source>
        <translation> · %1 rutas de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="373" />
        <source> · collection: %1</source>
        <translation> · colección: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="378" />
        <source>MIB collection: %1</source>
        <translation>Colección MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="381" />
        <source>%1 MIB search paths:</source>
        <translation>%1 rutas de búsqueda de MIB:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="475" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Idioma:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="477" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Última revisión:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="478" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Tamaño:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="480" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Ocultado por:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(no está en uso)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="483" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="485" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;No cargado:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="505" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Faltan importaciones: %1. El módulo no se puede compilar hasta que estén en la biblioteca; use Importar para añadirlas.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="526" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Cargue el módulo para leer su DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="565" />
        <source>Edit MIB</source>
        <translation>Editar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="566" />
        <source>The file does not exist any more:
%1</source>
        <translation>El archivo ya no existe:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="599" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>%n módulo ya está cargado en cada inicio.</numerusform>
            <numerusform>%n módulos ya están cargados en cada inicio.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="631" />
        <source>%1 (required by %2)</source>
        <translation>%1 (requerido por %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="637" />
        <source>Unload MIB</source>
        <translation>Descargar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="638" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Descargue primero los módulos que lo importan.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="692" />
        <location filename="../miblibrary.cpp" line="721" />
        <location filename="../miblibrary.cpp" line="743" />
        <source>Delete MIB</source>
        <translation>Eliminar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="693" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Estos módulos no están en su colección de MIB, por lo que sus archivos se dejan intactos:

%1

Use Descargar para dejar de compilar un módulo, o Importar una copia: un archivo de su colección oculta el incluido con el mismo nombre de módulo.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="711" />
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>¿Mover %n archivo de módulo a la papelera?</numerusform>
            <numerusform>¿Mover %n archivos de módulo a la papelera?</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="717" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Estos módulos importan lo que está eliminando:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="744" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>No se pudieron mover estos archivos a la papelera:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="375" />
        <source> · including subfolders</source>
        <translation> · incluidas subcarpetas</translation>
    </message>
    <message>
        <source>Repair…</source>
        <translation>Reparar…</translation>
    </message>
    <message>
        <source>Repair underscores, odd comment dashes and nested comment openers in a copy of the selected MIB</source>
        <translation>Reparar guiones bajos, secuencias impares de guiones y aperturas de comentarios anidados en una copia del MIB seleccionado</translation>
    </message>
    <message>
        <source>Loaded (repaired)</source>
        <translation>Cargado (reparado)</translation>
    </message>
    <message>
        <source>Repaired</source>
        <translation>Reparado</translation>
    </message>
    <message>
        <source>No repair was needed for %1.</source>
        <translation>No fue necesaria ninguna reparación para %1.</translation>
    </message>
    <message>
        <source>Repair MIB</source>
        <translation>Reparar MIB</translation>
    </message>
    <message>
        <source>Could not read %1: %2</source>
        <translation>No se pudo leer %1: %2</translation>
    </message>
    <message>
        <source>Apply the following repairs to a copy of %1? The original file is left untouched.

%2</source>
        <translation>¿Aplicar las siguientes reparaciones a una copia de %1? El archivo original no se modifica.

%2</translation>
    </message>
    <message>
        <source>Could not back up %1 to %2</source>
        <translation>No se pudo hacer copia de seguridad de %1 en %2</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
    <message>
        <source>%1 repaired and saved as %2.</source>
        <translation>%1 reparado y guardado como %2.</translation>
    </message>
    <message>
        <source>Original backup: %1</source>
        <translation>Copia de seguridad original: %1</translation>
    </message>
    <message>
        <source>Summary…</source>
        <translation>Resumen…</translation>
    </message>
    <message>
        <source>Show the MIB Modules summary</source>
        <translation>Mostrar el resumen de módulos MIB</translation>
    </message>
    <message>
        <source>Load MIBs…</source>
        <translation>Cargar MIB…</translation>
    </message>
    <message>
        <source>Open MIB files and load them; files outside the collection are copied into it first</source>
        <translation>Abrir archivos MIB y cargarlos; los archivos fuera de la colección se copian primero en ella</translation>
    </message>
    <message>
        <source>Load MIB Files</source>
        <translation>Cargar archivos MIB</translation>
    </message>
    <message>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 ya existe en su colección MIB.

¿Reemplazarlo?</translation>
    </message>
    <message>
        <source>Could not copy %1</source>
        <translation>No se pudo copiar %1</translation>
    </message>
    <message>
        <source>Loaded %1 module(s).</source>
        <translation>Se cargaron %1 módulo(s).</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="61" />
        <source>line %1: %2</source>
        <translation>línea %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="65" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERROR(%1) al cargar %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="495" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Se reintentará %n módulo antes que el resto: el compilador solo lo lee en un árbol nuevo.</numerusform>
            <numerusform>Se reintentarán %n módulos antes que el resto: el compilador solo los lee en un árbol nuevo.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="571" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ningún archivo de las rutas de búsqueda de MIB declara %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="573" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>El compilador de MIB leyó %1, pero no generó ningún módulo para él. Puede que esta MIB necesite otra versión de net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="577" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 ya no está en disco. Elimine el módulo o vuelva a importar el archivo.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="581" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Error: no se puede cargar `%1`: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="720" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID desconocido %1
¿Intentar cargar el módulo MIB %2 donde se define este OID?</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="719" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Carga automática de MIB de SnmpB</translation>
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
        <translation>&lt;b&gt;Sintaxis:&lt;/b&gt;</translation>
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
        <translation>Dirección IP</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="68" />
        <source>Opaque</source>
        <translation>Opaque</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="85" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valor:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="235" />
        <location filename="../mibselection.cpp" line="268" />
        <source>MIB Operation</source>
        <translation>Operación MIB</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="236" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Seleccione primero un objeto del árbol MIB o una fila de resultados</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="419" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Rango:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="422" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="432" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ADVERTENCIA: el objeto no se puede escribir.&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Abrir archivo MIB</translation>
    </message>
    <message>
        <location filename="../mibtextedit.cpp" line="118" />
        <source>Cannot open file %1: %2.
</source>
        <translation>No se puede abrir el archivo %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="487" />
        <source>Walk</source>
        <translation>Recorrer</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="492" />
        <location filename="../mibview.cpp" line="760" />
        <source>Get</source>
        <translation>Obtener</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="494" />
        <location filename="../mibview.cpp" line="503" />
        <location filename="../mibview.cpp" line="512" />
        <source>Prompt for Instance…</source>
        <translation>Solicitar instancia…</translation>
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
        <translation>Establecer…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="526" />
        <source>Multiple Varbinds…</source>
        <translation>Múltiples varbinds…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="528" />
        <source>Add to Watches</source>
        <translation>Añadir a la lista de vigilancia</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="533" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fijar la instancia de este objeto en la lista de vigilancia (un escalar se lee en un GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="801" />
        <source>Edit MIB File</source>
        <translation>Editar archivo MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="804" />
        <source>Unload MIB</source>
        <translation>Descargar MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="802" />
        <source>Show MIB File in Folder</source>
        <translation>Mostrar el archivo MIB en la carpeta</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="497" />
        <location filename="../mibview.cpp" line="506" />
        <location filename="../mibview.cpp" line="515" />
        <source>Select Instance</source>
        <translation>Seleccionar instancia</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="501" />
        <location filename="../mibview.cpp" line="764" />
        <source>Get Next</source>
        <translation>Obtener siguiente</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="521" />
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="523" />
        <source>Table View</source>
        <translation>Vista de tabla</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="746" />
        <source>Operations</source>
        <translation>Operaciones</translation>
    </message>
    <message>
        <source>Send Trap…</source>
        <translation>Enviar trap…</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="892" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista de árbol reconstruida en %1 ms (%2 módulos compilados en %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>La dirección del agente está vacía. Introduzca una dirección IP (por ejemplo, 192.0.2.10) o un nombre DNS (por ejemplo, switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>"%1" es un nombre DNS válido, pero este equipo no puede resolverlo. Compruebe la ortografía o introduzca la dirección numérica (por ejemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>La dirección del agente contiene un espacio. Una dirección IP o un nombre DNS no pueden contener espacios.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>La dirección del agente contiene "/". El puerto tiene su propio campo; elimine el "/" y el número que le sigue.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>"%1" no es una dirección IPv4 válida: cada una de las cuatro partes debe ser un número entre 0 y 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>"%1" no es ni una dirección IP ni un nombre DNS. Un nombre DNS se compone de letras, dígitos, guiones y guiones bajos, separados por puntos (por ejemplo, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="41" />
        <location filename="../objectdetails.cpp" line="55" />
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="42" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copiar el identificador de objeto numérico al portapapeles</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="52" />
        <source>Copied</source>
        <translation>Copiado</translation>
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
        <translation>También definido por</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="117" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118" />
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119" />
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120" />
        <source>Access</source>
        <translation>Acceso</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123" />
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124" />
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="129" />
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="140" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="156" />
        <source>Select an object in the MIB tree.</source>
        <translation>Seleccione un objeto en el árbol MIB.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="259" />
        <source>(unnamed node)</source>
        <translation>(nodo sin nombre)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="311" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado de la cláusula INDEX de la fila a la que pertenece esta columna.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — seleccione un nodo del árbol o una fila de resultados, o escriba un OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="25" />
        <source>OID to operate on</source>
        <translation>OID sobre el que operar</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="27" />
        <source>Get</source>
        <translation>Obtener</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Hacer GET de la instancia del campo OID (Intro)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="30" />
        <source>Next</source>
        <translation>Siguiente</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31" />
        <source>GETNEXT the OID in the field</source>
        <translation>Hacer GETNEXT del OID del campo</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="33" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34" />
        <source>GETBULK the OID in the field</source>
        <translation>Hacer GETBULK del OID del campo</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="36" />
        <source>Walk</source>
        <translation>Recorrer</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37" />
        <source>Walk every instance at or below the OID</source>
        <translation>Recorrer todas las instancias en el OID o por debajo de él</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="39" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir el editor de valores según el tipo y enviar un SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="42" />
        <source>Table</source>
        <translation>Tabla</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostrar la tabla MIB a la que pertenece este OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="45" />
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46" />
        <source>Stop the running walk (Esc)</source>
        <translation>Detener el walk en curso (Esc)</translation>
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
        <translation>&amp;Nuevo…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="300" />
        <source>Create a new poll</source>
        <translation>Crear un sondeo nuevo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="301" />
        <source>&amp;Edit…</source>
        <translation>&amp;Editar…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="302" />
        <source>Edit the selected poll</source>
        <translation>Editar el sondeo seleccionado</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303" />
        <location filename="../pollpanel.cpp" line="487" />
        <location filename="../pollpanel.cpp" line="491" />
        <source>&amp;Start</source>
        <translation>&amp;Iniciar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="304" />
        <source>Run or pause the selected poll</source>
        <translation>Iniciar o pausar el sondeo seleccionado</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="305" />
        <source>&amp;Remove</source>
        <translation>&amp;Quitar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="306" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Eliminar el sondeo seleccionado (Supr)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="307" />
        <source>&amp;Export…</source>
        <translation>&amp;Exportar…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="308" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Escribir las muestras del sondeo seleccionado en un archivo CSV</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313" />
        <source>Interval</source>
        <translation>Intervalo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="314" />
        <location filename="../pollpanel.cpp" line="331" />
        <source>Series</source>
        <translation>Series</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320" />
        <source>Polls</source>
        <translation>Sondeos</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="331" />
        <source>Current</source>
        <translation>Actual</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Min</source>
        <translation>Mín.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Average</source>
        <translation>Media</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332" />
        <source>Max</source>
        <translation>Máx.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="345" />
        <source>Poll statistics</source>
        <translation>Estadísticas del sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="422" />
        <source>No polls defined. Create one with New.</source>
        <translation>No hay sondeos definidos. Cree uno con Nuevo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="444" />
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 sondeos restaurados de la sesión anterior.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="487" />
        <source>Sto&amp;p</source>
        <translation>Detene&amp;r</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505" />
        <source>running</source>
        <translation>en ejecución</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505" />
        <source>stopped</source>
        <translation>detenido</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="506" />
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="530" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Aún no hay ningún perfil de agente. Cree uno en Herramientas → Perfiles de agente y, después, cree el sondeo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="563" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Se ha creado el sondeo %1 con %2 series.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="573" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>No hay ningún sondeo seleccionado. Seleccione un sondeo y, después, edítelo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="608" />
        <source>Saved poll %1.</source>
        <translation>Se ha guardado el sondeo %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="624" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>El sondeo %1 está en ejecución; el gráfico se rellena cada %2 s.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="630" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>El sondeo %1 está detenido. Sus muestras se conservan hasta que se cierre la aplicación.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="644" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>No hay ningún sondeo seleccionado. Seleccione un sondeo y, después, elimínelo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="655" />
        <source>Removed poll %1.</source>
        <translation>Se ha eliminado el sondeo %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="699" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La sesión SNMP no está lista. Consulte el mensaje de inicio en la pestaña Registro.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="733" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>El agente ha respondido con un valor que no es un número (%1). Solo se pueden representar contadores, medidores, enteros y TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="835" />
        <source>Total (all series)</source>
        <translation>Total (todas las series)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="854" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Time (UTC)</source>
        <translation>Hora (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Poll</source>
        <translation>Sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="875" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="876" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="896" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 aún no tiene muestras. Inicie el sondeo y exporte cuando se haya ejecutado.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="907" />
        <source>Export poll samples</source>
        <translation>Exportar muestras del sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="908" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Archivos CSV (*.csv);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="915" />
        <source>Could not open %1: %2</source>
        <translation>No se ha podido abrir %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="923" />
        <source>Could not write %1: %2</source>
        <translation>No se ha podido escribir %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="928" />
        <source>Exported %1 samples to %2.</source>
        <translation>Se han exportado %1 muestras a %2.</translation>
    </message>
    <message>
        <source>Export PNG…</source>
        <translation>Exportar PNG…</translation>
    </message>
    <message>
        <source>Write the selected poll's graph to a PNG image</source>
        <translation>Guardar el gráfico de la encuesta seleccionada como imagen PNG</translation>
    </message>
    <message>
        <source>Export poll graph</source>
        <translation>Exportar gráfico de encuesta</translation>
    </message>
    <message>
        <source>PNG images (*.png);;All files (*)</source>
        <translation>Imágenes PNG (*.png);;Todos los archivos (*)</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation>No se pudo escribir %1.</translation>
    </message>
    <message>
        <source>Exported graph to %1.</source>
        <translation>Gráfico exportado a %1.</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <source>Delta</source>
        <translation>Delta</translation>
    </message>
    <message>
        <source>Rate / s</source>
        <translation>Tasa / s</translation>
    </message>
    <message>
        <source>How the chart converts samples</source>
        <translation>Cómo el gráfico convierte las muestras</translation>
    </message>
    <message>
        <source>Graph mode</source>
        <translation>Modo del gráfico</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22" />
        <source>Preferences</source>
        <translation>Preferencias</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades del transporte&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Habilitar el Protocolo de Internet v4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Habilitar el Protocolo de Internet v6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="172" />
        <source>Automatic MIB loading on walk</source>
        <translation>Carga automática de MIB al realizar walk</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193" />
        <source>Enable</source>
        <translation>Habilitar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200" />
        <source>Enable and prompt for loading</source>
        <translation>Habilitar y preguntar antes de cargar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="207" />
        <source>Disable</source>
        <translation>Deshabilitar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="230" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades del árbol MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="282" />
        <source>Reset to defaults</source>
        <translation>Restablecer valores predeterminados</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="293" />
        <source>MIB Module Search Paths</source>
        <translation>Rutas de búsqueda de módulos MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de los módulos&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="311" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="322" />
        <source>Add</source>
        <translation>Añadir</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="344" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de trampas&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="367" />
        <source>Trap listening ports</source>
        <translation>Puertos de escucha de trampas</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="401" />
        <source>IPv4 port number</source>
        <translation>Número de puerto IPv4</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425" />
        <source>IPv6 port number</source>
        <translation>Número de puerto IPv6</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="435" />
        <source>Listen address</source>
        <translation>Dirección de escucha</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="443" />
        <source>All interfaces</source>
        <translation>Todas las interfaces</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="439" />
        <source>Display</source>
        <translation>Visualización</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="460" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostrar nombre de host del agente (resolución DNS)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="467" />
        <source>Always expand trap content bindings</source>
        <translation>Expandir siempre las vinculaciones de contenido de las trampas</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="90" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="92" />
        <source>MIB Tree</source>
        <translation>Árbol MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="94" />
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="96" />
        <source>Traps</source>
        <translation>Trampas</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="228" />
        <source>Restart needed</source>
        <translation>Es necesario reiniciar</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="229" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>El protocolo de transporte de SnmpB ha cambiado.
Reinicie SnmpB para que los cambios surtan efecto.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="276" />
        <source>MIB Paths</source>
        <translation>Rutas de MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="277" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Estos directorios de MIB no son rutas completas:

%1

Use Añadir para elegir un directorio o escriba la ruta completa (por ejemplo, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="418" />
        <source>Add MIB Directory</source>
        <translation>Añadir directorio MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="451" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Debe quedar al menos un directorio MIB en la ruta de búsqueda. Error al eliminar.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="485" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Su colección de MIB. Aquí van las importaciones y los guardados del editor, y siempre va primero.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="450" />
        <source>SnmpB warning</source>
        <translation>Aviso de SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="560" />
        <location filename="../preferences.cpp" line="574" />
        <source>SnmpB error</source>
        <translation>Error de SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="561" />
        <location filename="../preferences.cpp" line="575" />
        <source>Must enable at least one transport protocol.</source>
        <translation>Debe habilitar al menos un protocolo de transporte.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="290" />
        <source>Enable a command to run on notifications or clear the checkbox.</source>
        <translation>Active un comando para ejecutar al recibir notificaciones o desmarque la casilla.</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="505" />
        <source>For example: /path/to/notify.sh</source>
        <translation>Por ejemplo: /path/to/notify.sh</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="333" />
        <source>Include subfolders in each search path</source>
        <translation>Incluir subcarpetas en cada ruta de búsqueda</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="477" />
        <location filename="../preferences.cpp" line="289" />
        <source>Notification command</source>
        <translation>Comando de notificación</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="498" />
        <source>Run a command when a notification arrives</source>
        <translation>Ejecutar un comando cuando llegue una notificación</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165" />
        <source>Show OID arc number beside each node name</source>
        <translation>Mostrar el número de arco del OID junto a cada nombre de nodo</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="512" />
        <source>The command is executed directly, not through a shell. The notification is written as JSON to standard input.</source>
        <translation>El comando se ejecuta directamente, no mediante un shell. La notificación se escribe como JSON en la entrada estándar.</translation>
    </message>
</context>
<context>
    <name>PrivilegedPorts</name>
    <message>
        <location filename="../privilegedports.cpp" line="271" />
        <source>The privileged-port helper did not run as root.</source>
        <translation>El auxiliar de puerto privilegiado no se ejecutó como root.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="292" />
        <source>The privileged-port helper closed the connection without an answer.</source>
        <translation>El auxiliar de puerto privilegiado cerró la conexión sin dar respuesta.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="321" />
        <source>The privileged trap port could not be opened.</source>
        <translation>No se pudo abrir el puerto de trap privilegiado.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="350" />
        <source>The privileged-port helper is missing from this installation; set another trap port in Preferences, for example 10162.</source>
        <translation>Falta el auxiliar de puerto privilegiado en esta instalación; configure otro puerto de trap en Preferencias, por ejemplo, 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="368" />
        <source>The runtime directory path is too long for the privileged-port helper; set another trap port in Preferences, for example 10162.</source>
        <translation>La ruta del directorio de ejecución es demasiado larga para el auxiliar de puerto privilegiado; configure otro puerto de trap en Preferencias, por ejemplo, 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="379" />
        <location filename="../privilegedports.cpp" line="394" />
        <source>The privileged-port helper socket could not be created: %1</source>
        <translation>No se pudo crear el socket del auxiliar de puerto privilegiado: %1</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="435" />
        <location filename="../privilegedports.cpp" line="481" />
        <source>Authentication was cancelled; the notification receiver was not started on the privileged port.</source>
        <translation>Se canceló la autenticación; el receptor de notificaciones no se inició en el puerto privilegiado.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="452" />
        <source>No password prompt is available: pkexec has no authentication agent and sudo was not found; set another trap port in Preferences, for example 10162.</source>
        <translation>No hay diálogo de contraseña disponible: pkexec no tiene agente de autenticación y no se encontró sudo; configure otro puerto de trap en Preferencias, por ejemplo, 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="473" />
        <source>Enter your administrator password to let SnmpB listen on the privileged trap port.</source>
        <translation>Introduzca su contraseña de administrador para que SnmpB escuche en el puerto de trap privilegiado.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="503" />
        <source>The administrator password could not be obtained; the notification receiver was not started on the privileged port.</source>
        <translation>No se pudo obtener la contraseña de administrador; el receptor de notificaciones no se inició en el puerto privilegiado.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="507" />
        <source>The administrator password could not be obtained: %1</source>
        <translation>No se pudo obtener la contraseña de administrador: %1</translation>
    </message>
</context>
<context>
    <name>QCommandLineParser</name>
    <message>
        <location filename="../main.cpp" line="135" />
        <source>Displays version information.</source>
        <translation>Muestra la información de versión.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="129" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navegador de MIB SNMP, editor y receptor de trampas</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="138" />
        <source>MIB module file to open in the editor</source>
        <translation>Archivo de módulo MIB para abrir en el editor</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="111" />
        <source>cannot read file: %1</source>
        <translation>no se puede leer el archivo: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="126" />
        <source>not a MIB: file is too short</source>
        <translation>no es una MIB: el archivo es demasiado corto</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="127" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>no es una MIB: falta "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>Falta "%1 DEFINITIONS ::= BEGIN": esto no es un módulo MIB.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>El módulo no está terminado: falta "END" al final del archivo.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Una cadena entre comillas nunca se cierra. Todo lo que sigue se analiza como texto.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>"}" sin coincidencia: aquí no hay ninguna llave abierta.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>")" sin coincidencia: aquí no hay ningún paréntesis abierto.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Esta llave "{" nunca se cierra. La causa habitual es una asignación de OID que falta o una llave suelta en una DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422" />
        <source>This "(" is never closed.</source>
        <translation>Este paréntesis "(" nunca se cierra.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>La cláusula IMPORTS no termina en ";".</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Hay importaciones desde "%1", que no está en la biblioteca MIB. Impórtelo o el módulo no se podrá compilar.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474" />
        <location filename="../miblint.cpp" line="510" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" ya está definido en la línea %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Por convención, los nombres de objeto empiezan con minúscula.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Este archivo declara %1 cláusulas MODULE-IDENTITY; un módulo debe tener exactamente una.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" no está definido en este módulo ni se ha importado. Añádalo a la cláusula IMPORTS o el OID no se podrá resolver.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Este OID ({%1 %2}) ya está asignado en la línea %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula SYNTAX.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula STATUS.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula de acceso (MAX-ACCESS en SMIv2, ACCESS en SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" no es un valor de acceso. Utilice uno de estos: not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" no es un valor de STATUS. Utilice current, deprecated u obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684" />
        <source>Trailing comma before "}".</source>
        <translation>Coma final antes de "}".</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Texto después de "END". El compilador ignora todo lo que hay aquí.</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="49" />
        <location filename="../bookmarks.cpp" line="335" />
        <location filename="../bookmarks.cpp" line="359" />
        <source>Bookmark This OID</source>
        <translation>Añadir este OID a marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="53" />
        <source>Bookmark name</source>
        <translation>Nombre del marcador</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="63" />
        <source>Object identifier</source>
        <translation>Identificador de objeto</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="71" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="83" />
        <source>Bookmark</source>
        <translation>Marcador</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="88" />
        <location filename="../pollpanel.cpp" line="171" />
        <source>&amp;Name</source>
        <translation>&amp;Nombre</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="89" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="90" />
        <source>A&amp;gent</source>
        <translation>A&amp;gente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="127" />
        <source>Manage Bookmarks</source>
        <translation>Gestionar marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="131" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133" />
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="141" />
        <source>Bookmarks</source>
        <translation>Marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="169" />
        <source>&amp;Restore</source>
        <translation>&amp;Restaurar</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="170" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Seleccione el agente y el objeto de este marcador en la ventana principal</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="173" />
        <location filename="../pollpanel.cpp" line="147" />
        <source>&amp;Remove</source>
        <translation>&amp;Quitar</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="174" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Quitar el marcador seleccionado de la lista</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="305" />
        <source>No bookmarks yet</source>
        <translation>Aún no hay marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="317" />
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="320" />
        <source>current</source>
        <translation>actual</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="336" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>El campo OID está vacío. Seleccione un objeto en el árbol MIB o una fila de resultados, o escriba un OID y vuelva a añadirlo a marcadores.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>El OID está vacío. Seleccione un objeto o escriba un OID y vuelva a añadirlo a marcadores.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 ya está marcado como "%2" para este agente. Quite ese marcador o elija otro agente.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="88" />
        <source>Edit Poll</source>
        <translation>Editar sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="89" />
        <source>Create Poll</source>
        <translation>Crear sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="93" />
        <source>Poll name</source>
        <translation>Nombre del sondeo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="99" />
        <source>Poll interval in seconds</source>
        <translation>Intervalo de sondeo en segundos</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="103" />
        <source>Agents to poll</source>
        <translation>Agentes a sondear</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="124" />
        <source>Variables to poll</source>
        <translation>Variables a sondear</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="133" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="134" />
        <source>Object identifier to add</source>
        <translation>Identificador de objeto que añadir</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142" />
        <source>&amp;Add</source>
        <translation>&amp;Añadir</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="143" />
        <source>Add &amp;Current</source>
        <translation>Añadir &amp;actual</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="144" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Añadir el OID que muestra actualmente la barra de direcciones</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="150" />
        <source>Start immediately</source>
        <translation>Iniciar inmediatamente</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="160" />
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172" />
        <source>Inter&amp;val</source>
        <translation>Inter&amp;valo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173" />
        <source>&amp;Agents</source>
        <translation>&amp;Agentes</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="174" />
        <source>&amp;Variables</source>
        <translation>&amp;Variables</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="258" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>El campo OID está vacío. Escribe un OID o selecciona primero un objeto del árbol MIB.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="299" />
        <source>%1 is not numeric (%2). Polls can chart counters, gauges, integers and time ticks.</source>
        <translation>%1 no es numérico (%2). Solo se pueden representar contadores, medidores, enteros y TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="266" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 ya está en la lista de variables.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>El nombre del sondeo está vacío. Pon al sondeo un nombre que indique qué vigila.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Ya existe un sondeo llamado «%1». Elige otro nombre.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>El intervalo debe estar entre 1 y 3600 segundos.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>El sondeo no tiene ningún agente. Añade al menos un perfil de agente al sondeo.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>El sondeo no tiene ninguna variable. Añade al menos un OID al sondeo.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 en %2 aparece dos veces en la lista de variables. Elimina el duplicado.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="70" />
        <location filename="../usmprofile.cpp" line="123" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Aquí no hay ningún almacén de credenciales del sistema operativo disponible, por lo que %1 permanecen en disco como texto sin formato, legibles solo por tu cuenta de usuario. En una máquina con llavero o keychain se almacenan de forma cifrada.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="189" />
        <source>The agent rejected the request</source>
        <translation>El agente rechazó la solicitud</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="221" />
        <location filename="../vbview.cpp" line="225" />
        <source>The agent rejected the request: %1</source>
        <translation>El agente rechazó la solicitud: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271" />
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>SNMPv1 no admite notificaciones confirmadas; un inform requiere v2c o v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296" />
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>El OID de empresa %1 no está en notación numérica con puntos.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320" />
        <source>The notification's mandatory varbinds could not be encoded.</source>
        <translation>No se pudieron codificar los varbinds obligatorios de la notificación.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339" />
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>El varbind %1 = %2 no se puede codificar.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="91" />
        <source>The USM user %1 could not be seeded into the engine's user table.</source>
        <translation>No se pudo insertar el usuario USM %1 en la tabla de usuarios del motor.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="106" />
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>No se pudo abrir la sesión de envío a %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="132" />
        <source>the library refused the message: %1</source>
        <translation>la biblioteca rechazó el mensaje: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="302" />
        <source>The TLS transport requires SNMPv3</source>
        <translation>El transporte TLS requiere SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="312" />
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>No existe el material de certificados TLS (cert.: %1, confianza: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="322" />
        <source>The TLS transport needs a security name</source>
        <translation>El transporte TLS necesita un nombre de seguridad</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="341" />
        <source>The TLS transport configuration could not be prepared</source>
        <translation>No se pudo preparar la configuración del transporte TLS</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="413" />
        <source>No v3 user named %1 is seeded</source>
        <translation>No se ha dado de alta ningún usuario v3 llamado %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="419" />
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>Este motor no puede aplicar el perfil v3 de %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="482" />
        <source>The session to %1 could not be opened: %2</source>
        <translation>No se pudo abrir la sesión con %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="500" />
        <source>The TLS session was not established.</source>
        <translation>No se estableció la sesión TLS.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="552" />
        <location filename="../snmpengine_netsnmp.cpp" line="679" />
        <source>The engine is not bound to a target</source>
        <translation>El motor no está vinculado a un destino</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="559" />
        <location filename="../snmpengine_netsnmp.cpp" line="686" />
        <source>The request is not a command the engine can send</source>
        <translation>La solicitud no es un comando que el motor pueda enviar</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="593" />
        <source>the agent reported: %1</source>
        <translation>el agente informó: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="602" />
        <source>Timeout: No Response from %1</source>
        <translation>Tiempo de espera agotado: sin respuesta de %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="825" />
        <source>the boot counter entry is not a number</source>
        <translation>la entrada del contador de arranque no es un número</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="890" />
        <source>the user file could not be opened</source>
        <translation>no se pudo abrir el archivo de usuarios</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="968" />
        <source>%1 user record(s) could not be seeded</source>
        <translation>No se pudieron dar de alta %1 registro(s) de usuario</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="769" />
        <source>The trap receiver is not running</source>
        <translation>El receptor de traps no está en ejecución</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="840" />
        <source>the file could not be opened</source>
        <translation>no se pudo abrir el archivo</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="167" />
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>El OID de varbind %1 no tiene formato numérico con puntos.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="230" />
        <source>The varbind %1 does not carry a numeric OID value.</source>
        <translation>El varbind %1 no contiene un valor OID numérico.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="247" />
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>El varbind %1 de dirección IP no contiene cuatro octetos.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="268" />
        <source>The varbind %1 cannot be encoded.</source>
        <translation>El varbind %1 no se puede codificar.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="51" />
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Petición %1: no se pudo codificar la respuesta v3</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="159" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Petición %1: datagrama no decodificable, descartado</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="174" />
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Petición %1: rechazada (no se sirve v3), descartada</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="185" />
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Petición %1: rechazada (comunidad incorrecta), descartada</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="222" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Petición %1: tipo de PDU %2 no compatible, descartada</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="343" />
        <source>Request %1: could not encode the answer</source>
        <translation>Petición %1: no se pudo codificar la respuesta</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="357" />
        <source>Request %1: dropped on purpose</source>
        <translation>Petición %1: descartada a propósito</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="366" />
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Petición %1: %2 respondió (%3 varbinds)</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="205" />
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; los puertos por debajo de 1024 requieren privilegios de administrador en Linux y macOS -- configure otro puerto de traps en Preferencias, por ejemplo, 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="209" />
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>No se pudo enlazar el receptor de traps %1: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="233" />
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>No se pudo abrir el receptor de traps %1: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="313" />
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>No hay ninguna notificación de %1 pendiente de acuse a la que responder.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="71" />
        <location filename="../querydetail.cpp" line="82" />
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="72" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copiar el OID numérico de la instancia al portapapeles</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="80" />
        <source>Copied</source>
        <translation>Copiado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="143" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="144" />
        <source>Instance</source>
        <translation>Instancia</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="145" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="146" />
        <source>Also defined by</source>
        <translation>También definido por</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="147" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="148" />
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="149" />
        <source>Access</source>
        <translation>Acceso</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="150" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="151" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="152" />
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="153" />
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="154" />
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="155" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="161" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Ningún módulo MIB cargado define este OID. Cargue el módulo que lo declara para ver su sintaxis, acceso y descripción.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="171" />
        <location filename="../querydetail.cpp" line="204" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="180" />
        <source>Show hex</source>
        <translation>Mostrar hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="181" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostrar los bytes enviados por el agente como volcado hexadecimal en lugar del texto representado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="206" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>El valor que devolvió este agente, en la forma que define su sintaxis</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="225" />
        <source>Wire type</source>
        <translation>Tipo de codificación</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="229" />
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="248" />
        <source>&amp;Get</source>
        <translation>&amp;Obtener</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="249" />
        <source>Get &amp;Next</source>
        <translation>Obtener &amp;siguiente</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="250" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Recorrer subárbol</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="251" />
        <source>&amp;Table View</source>
        <translation>&amp;Vista de tabla</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="252" />
        <source>S&amp;et…</source>
        <translation>E&amp;stablecer…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="254" />
        <source>Read this exact instance again (GET)</source>
        <translation>Leer de nuevo esta instancia exacta (GET)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="255" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Leer la siguiente instancia del árbol (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="256" />
        <source>Walk every instance at or below this object</source>
        <translation>Recorrer todas las instancias de este objeto y de los niveles inferiores</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="257" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Abrir la tabla MIB a la que pertenece este objeto</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="258" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir el editor de valores según el tipo y enviar un SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="260" />
        <source>Copy &amp;Value</source>
        <translation>Copiar &amp;valor</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261" />
        <source>Copy &amp;Row</source>
        <translation>Copiar &amp;fila</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="262" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="418" />
        <source>(no MIB name)</source>
        <translation>(sin nombre de MIB)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="432" />
        <source>Unresolved object</source>
        <translation>Objeto no resuelto</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="473" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado de la cláusula INDEX de la fila a la que pertenece esta columna.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="488" />
        <source>%1 byte(s)</source>
        <translation>%1 byte(s)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="491" />
        <source>%1 character(s)</source>
        <translation>%1 carácter(es)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="534" />
        <source>This object is not part of a MIB table</source>
        <translation>Este objeto no forma parte de una tabla MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="535" />
        <source>Open the table this object belongs to</source>
        <translation>Abrir la tabla a la que pertenece este objeto</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="537" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — Vinculación de variable</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="582" />
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 byte(s) seleccionados desde 0x%2</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="616" />
        <source>Add to Watches</source>
        <translation>Añadir a vigilancia</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="617" />
        <source>Find in MIB tree</source>
        <translation>Buscar en el árbol MIB</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="92" />
        <source>raw: </source>
        <translation>en bruto: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="167" />
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169" />
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="170" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="171" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="270" />
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="291" />
        <source>Index instance %1</source>
        <translation>Instancia de índice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="126" />
        <source>Filter results by OID, name or value</source>
        <translation>Filtrar resultados por OID, nombre o valor</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="128" />
        <source>Filter results</source>
        <translation>Filtrar resultados</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="130" />
        <source>Hide errors</source>
        <translation>Ocultar errores</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="131" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Ocultar las filas cuyo estado informa de una excepción (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="134" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="135" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copiar las filas seleccionadas como texto separado por tabulaciones (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="137" />
        <source>Copy all</source>
        <translation>Copiar todo</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="138" />
        <source>Copy every visible row, with a header line</source>
        <translation>Copiar todas las filas visibles, con una línea de encabezado</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="140" />
        <source>Export CSV</source>
        <translation>Exportar CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="141" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Escribir las filas visibles en un archivo CSV (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="274" />
        <source>Query results</source>
        <translation>Resultados de la consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="275" />
        <source>Table view result</source>
        <translation>Resultado de la vista de tabla</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="277" />
        <source>No query has been run yet</source>
        <translation>Todavía no se ha ejecutado ninguna consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="487" />
        <source>%1 of %2 rows</source>
        <translation>%1 de %2 filas</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="663" />
        <source>Export Query Results</source>
        <translation>Exportar resultados de la consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="663" />
        <source>CSV files (*.csv)</source>
        <translation>Archivos CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671" />
        <location filename="../queryview.cpp" line="679" />
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="684" />
        <source>Exported %1 rows to %2</source>
        <translation>Se exportaron %1 filas a %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="730" />
        <source>Show Details…</source>
        <translation>Mostrar detalles…</translation>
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
        <translation>Recorrer subárbol</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="735" />
        <source>Table View</source>
        <translation>Vista de tabla</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="737" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="738" />
        <source>Add to Watches</source>
        <translation>Añadir a vigilancia</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="742" />
        <source>Copy Cell</source>
        <translation>Copiar celda</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="743" />
        <source>Copy Row</source>
        <translation>Copiar fila</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="745" />
        <source>Copy All Rows</source>
        <translation>Copiar todas las filas</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <source>Rotate</source>
        <translation>Rotar</translation>
    </message>
    <message>
        <source>Refresh the current table</source>
        <translation>Actualizar la tabla actual</translation>
    </message>
    <message>
        <source>Rotate the table by 90 degrees</source>
        <translation>Rotar la tabla 90 grados</translation>
    </message>
    <message>
        <source>Create Row…</source>
        <translation>Crear fila…</translation>
    </message>
    <message>
        <source>Delete Row…</source>
        <translation>Eliminar fila…</translation>
    </message>
    <message>
        <source>Create Row</source>
        <translation>Crear fila</translation>
    </message>
    <message>
        <source>Delete Row</source>
        <translation>Eliminar fila</translation>
    </message>
    <message>
        <source>Row index instance (dotted numeric):</source>
        <translation>Instancia de índice de fila (numérica con puntos):</translation>
    </message>
    <message>
        <source>Invalid row index instance. Use dotted numeric arcs such as 7 or 1.2.</source>
        <translation>Instancia de índice de fila no válida. Use arcos numéricos con puntos, por ejemplo 7 o 1.2.</translation>
    </message>
    <message>
        <source>Set %1 to createAndGo(4) for instance %2?</source>
        <translation>¿Establecer %1 en createAndGo(4) para la instancia %2?</translation>
    </message>
    <message>
        <source>Set %1 to destroy(6) for instance %2?</source>
        <translation>¿Establecer %1 en destroy(6) para la instancia %2?</translation>
    </message>
    <message>
        <source>Auto-refresh</source>
        <translation>Actualización automática</translation>
    </message>
    <message>
        <source>Refresh the table automatically while the Table View is open</source>
        <translation>Actualizar la tabla automáticamente mientras la vista de tabla está abierta</translation>
    </message>
    <message>
        <source>Refresh interval</source>
        <translation>Intervalo de actualización</translation>
    </message>
    <message>
        <source>Seconds between automatic table refreshes</source>
        <translation>Segundos entre actualizaciones automáticas de la tabla</translation>
    </message>
    <message>
        <source> s</source>
        <translation> s</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1049" />
        <location filename="../queryview.cpp" line="1057" />
        <source>Find in MIB tree</source>
        <translation>Buscar en el árbol MIB</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16" />
        <source>Replace Text</source>
        <translation>Reemplazar texto</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39" />
        <source>R&amp;eplace:</source>
        <translation>R&amp;eemplazar:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52" />
        <source>&amp;Find:</source>
        <translation>&amp;Buscar:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120" />
        <source>&amp;Whole words only</source>
        <translation>Solo palabras &amp;completas</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distinguir mayúsculas y minúsculas</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134" />
        <source>Search &amp;backward</source>
        <translation>Buscar hacia &amp;atrás</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175" />
        <source>&amp;Replace</source>
        <translation>&amp;Reemplazar</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165" />
        <source>Find &amp;Next</source>
        <translation>Buscar &amp;siguiente</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196" />
        <source>Replace &amp;All</source>
        <translation>Reemplazar &amp;todo</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
</context>
<context>
    <name>SnmpB::NetSnmpEngine</name>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="538" />
        <source>The session was closed before the request completed</source>
        <translation>La sesión se cerró antes de que se completara la solicitud</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="164"/>
        <source>%1 is the display text of this type's DISPLAY-HINT (%2), not the octets to send. Type the value as hex with a 0x prefix (for example 0x00a1ff).</source>
        <translation>%1 es el texto mostrado de la DISPLAY-HINT de este tipo (%2), no los octetos que se envían. Escriba el valor en hexadecimal con el prefijo 0x (por ejemplo 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 está fuera del intervalo que permite este tipo (%2). Introduzca un valor dentro de ese intervalo o un valor con nombre.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104" />
        <source> The type is %1.</source>
        <translation> El tipo es %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 es mayor de lo que TimeTicks puede admitir. El contador guarda centésimas de segundo, de 0 a 4294967295 --unos 497 días--, así que no se puede establecer una duración mayor.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>El hexadecimal debe tener un número par de dígitos después de 0x, por ejemplo 0x00a1ff. También se acepta texto sin formato y se envía como sus bytes UTF-8.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="243" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 no es un valor con nombre de este tipo. Los valores con nombre son: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="250" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 y %2 nombran valores distintos. Escriba solo la etiqueta, solo el número o corrija el número entre corchetes.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="284" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 no es un valor con nombre de este tipo. Los valores con nombre son: %2. También se acepta un número simple.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="298" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 no es un número no negativo. Los contadores cuentan hacia arriba: introduzca un valor de 0 a 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="312" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 no es un número entero. Introduzca un número o un valor con nombre con el formato "etiqueta (número)".</translation>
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
        <translation>%1 no es un valor de contador de 64 bits. Introduzca un número de 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="430" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 no es una duración. Escriba el formato que muestra esta aplicación (por ejemplo, «14d 06:56:07.89» o «7.89») o el valor bruto en centésimas de segundo.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="537" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 es demasiado alto. Este formulario acepta números de bit hasta 1023, y ningún MIB define nombres de bits más allá de unas pocas docenas; un valor más largo se introduce como hexadecimal (por ejemplo, 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="550" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 no es un nombre de bit de este tipo. Los bits con nombre son: %2. También se aceptan números de bit y hexadecimal 0x.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER. Escríbalo con puntos y números (por ejemplo, 1.3.6.1.2.1.1.5.0); la columna sin procesar de una fila de resultados tiene exactamente este formato.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="626" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 no tiene cuatro bytes. Una dirección IPv4 son cuatro bytes: escríbala con puntos (192.0.2.10) o indique exactamente cuatro bytes en hexadecimal (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="639" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 no es una dirección IPv4. Escríbala con puntos (por ejemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="646" />
        <source>This syntax cannot be set.</source>
        <translation>Esta sintaxis no se puede establecer.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="658" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>El OID está vacío. Escríbalo con puntos y números (por ejemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="663" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER. Escríbalo con puntos y números (por ejemplo, 1.3.6.1.2.1.1.5.0), con un máximo de 128 arcos.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="673" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el arco %2 no es un número. Escríbalo con puntos y números (por ejemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="682" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el arco %2 no cabe en un subidentificador sin signo.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="690" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: con %2 como primer arco, el segundo arco es como máximo 39 (RFC 2578, sección 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="696" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el primer arco es como máximo 2 (RFC 2578, sección 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="100" />
        <location filename="../snmpb.cpp" line="110" />
        <source>Unable to drop root privileges: %1</source>
        <translation>No se pudo renunciar a los privilegios de root: %1</translation>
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
        <translation>La carga inicial de MIB finalizó en %1 ms. La pestaña Registro indica en qué empleó el tiempo cada carga (compilación frente a creación del árbol).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="501" />
        <source>MIB Explorer</source>
        <translation>Explorador de MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="548" />
        <source>Query Results</source>
        <translation>Resultados de consulta</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="549" />
        <source>Watches</source>
        <translation>Vigilancia</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="550" />
        <source>Polls</source>
        <translation>Sondeos</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="551" />
        <source>Trap Receiver</source>
        <translation>Receptor de traps</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="552" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="553" />
        <source>Discovery</source>
        <translation>Descubrimiento</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="554" />
        <source>MIB Library</source>
        <translation>Biblioteca de MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="660" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>No se pueden guardar los ajustes: no se puede escribir en %1.

Los perfiles, las rutas de MIB y la disposición de la ventana se perderán al salir de SnmpB. Corrija los permisos de ese directorio o apunte XDG_CONFIG_HOME a un directorio del que sea propietario.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="730" />
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>¿Cambiar el idioma de la interfaz a %1? La aplicación se reiniciará.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="791" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>El agente «%1» del marcador ya no existe; se seguirá usando el agente seleccionado actualmente. Vuelva a añadir el perfil o edite el marcador.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="807" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>El OID del marcador %1 no se resuelve a un objeto en los módulos MIB cargados. Cargue su módulo o compruebe el marcador.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1081" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74-labs/snmpb"&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href="https://www.net-snmp.org"&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navegador de MIB SNMP, editor de MIB y receptor de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autor original)&lt;br&gt;Página del proyecto: &lt;a href="https://github.com/nt74-labs/snmpb"&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Proyecto original: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Estándares implementados&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Privacidad USM — AES, RFC 3826&lt;br&gt;Autenticación USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP sobre TCP — RFC 3430&lt;br&gt;SNMP sobre TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Descubrimiento de Engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) es un modelo de control de acceso del lado del agente y no lo implementa una aplicación de gestión.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Compilado con&lt;/b&gt;&lt;br&gt;net-snmp %2 (motor SNMP y compilador de MIB) — &lt;a href="https://www.net-snmp.org"&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licencia&lt;/b&gt;&lt;br&gt;Este programa es software libre: puede redistribuirlo y/o modificarlo bajo los términos de la Licencia Pública General de GNU tal como la publica la Free Software Foundation, ya sea la versión 2 de la Licencia o (a su elección) cualquier versión posterior.&lt;br&gt;Este programa se distribuye con la esperanza de que sea útil, pero SIN NINGUNA GARANTÍA; sin siquiera la garantía implícita de COMERCIABILIDAD o IDONEIDAD PARA UN FIN DETERMINADO. Consulte la Licencia Pública General de GNU para obtener más detalles: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Código fuente&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1147" />
        <source>Build %1</source>
        <translation>Compilación %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1149" />
        <source>About SnmpB</source>
        <translation>Acerca de SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="865" />
        <location filename="../snmpb.cpp" line="875" />
        <location filename="../snmpb.cpp" line="884" />
        <source>Go to OID</source>
        <translation>Ir al OID</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="885" />
        <source>No loaded MIB node matches OID %1. Load the module that defines it in Tools -&gt; MIB Library.</source>
        <translation>Ningún nodo MIB cargado coincide con el OID %1. Cargue el módulo que lo define en Herramientas -&gt; Biblioteca MIB.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="866" />
        <source>OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):</source>
        <translation>OID (numérico con puntos, por ejemplo 1.3.6.1.2.1.1.5.0):</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="149" />
        <source>build %1</source>
        <translation>compilación %1</translation>
    </message>

    <message>
        <source>Device Snapshot</source>
        <translation>Instantánea del dispositivo</translation>
    </message>
    <message>
        <source>Save Device Snapshot</source>
        <translation>Guardar instantánea del dispositivo</translation>
    </message>
    <message>
        <source>JSON files (*.json)</source>
        <translation>Archivos JSON (*.json)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
    <message>
        <source>Snapshot saved to %1</source>
        <translation>Instantánea guardada en %1</translation>
    </message>
    </context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="38" />
        <source>Poll graph</source>
        <translation>Gráfico de sondeo</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="39" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Aún no hay muestras. El gráfico se rellena a medida que avanza el sondeo.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62" />
        <source>%1 is not set.</source>
        <translation>%1 no está establecido.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 debe ser una ruta absoluta: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 no debe contener «..»: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82" />
        <source>%1 does not exist: %2</source>
        <translation>%1 no existe: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 no es un directorio: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92" />
        <source>%1 is not a file: %2</source>
        <translation>%1 no es un archivo: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114" />
        <source>cannot read the certificate: %1</source>
        <translation>no se puede leer el certificado: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121" />
        <source>not a PEM certificate: %1</source>
        <translation>no es un certificado PEM: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133" />
        <source>cannot read the private key: %1</source>
        <translation>no se puede leer la clave privada: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="215" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>El nombre de seguridad TLS está vacío. El agente lo deriva del certificado de cliente y el control de acceso se comprueba con él.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="222" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Versión mínima de TLS no compatible.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="259" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>La clave privada no pertenece al certificado: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="267" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>El certificado de cliente aún no es válido: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="274" />
        <source>The client certificate has expired: %1</source>
        <translation>El certificado de cliente ha caducado: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="287" />
        <source>Cannot allocate the trust store.</source>
        <translation>No se puede asignar el almacén de confianza.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="298" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>El almacén de confianza no contiene certificados de CA utilizables (para un directorio, ejecute c_rehash): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="313" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>La huella fijada debe ser un resumen SHA-256 (64 dígitos hexadecimales).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="268" />
        <source>Trap log (%1)</source>
        <translation>Registro de traps (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="552" />
        <source>Export All Traps…</source>
        <translation>Exportar todos los traps…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="553" />
        <source>Export Selected Traps…</source>
        <translation>Exportar los traps seleccionados…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="556" />
        <source>Clear Log</source>
        <translation>Borrar registro</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="582" />
        <location filename="../trap.cpp" line="595" />
        <location filename="../trap.cpp" line="615" />
        <location filename="../trap.cpp" line="664" />
        <source>Export traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="583" />
        <source>There is no trap to export.</source>
        <translation>No hay ningún trap para exportar.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="587" />
        <source>CSV file (*.csv)</source>
        <translation>Archivo CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="588" />
        <source>JSON file (*.json)</source>
        <translation>Archivo JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="616" />
        <location filename="../trap.cpp" line="665" />
        <source>Cannot write %1: %2</source>
        <translation>No se puede escribir %1: %2</translation>
    </message>
    <message>
        <source>Acknowledge Selected</source>
        <translation>Confirmar seleccionados</translation>
    </message>
    <message>
        <source>Unacknowledge Selected</source>
        <translation>Anular confirmación de seleccionados</translation>
    </message>
    <message>
        <source>Suppress This Notification Type</source>
        <translation>Suprimir este tipo de notificación</translation>
    </message>
    <message>
        <source>Suppress This Source</source>
        <translation>Suprimir esta origen</translation>
    </message>
    <message>
        <source>Clear Suppression Rules</source>
        <translation>Borrar reglas de supresión</translation>
    </message>
    <message>
        <source>Delay Hook for This Notification…</source>
        <translation>Retrasar acción para esta notificación…</translation>
    </message>
    <message>
        <source>Cancel Delayed Hooks for This Notification Type</source>
        <translation>Cancelar acciones retrasadas para este tipo de notificación</translation>
    </message>
    <message>
        <source>Cancel Delayed Hooks for This Source</source>
        <translation>Cancelar acciones retrasadas para esta fuente</translation>
    </message>
    <message>
        <source>Clear Delay and Cancellation Rules</source>
        <translation>Borrar reglas de retraso y cancelación</translation>
    </message>
    <message>
        <source>Delay notification command</source>
        <translation>Retrasar comando de notificación</translation>
    </message>
    <message>
        <source>Delay in milliseconds:</source>
        <translation>Retraso en milisegundos:</translation>
    </message>
</context>
<context>
    <name>TrapHook</name>
    <message>
        <location filename="../traphook.cpp" line="166" />
        <source>Could not start notification command: %1</source>
        <translation>No se pudo iniciar el comando de notificación: %1</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="149" />
        <source>Notification command crashed.</source>
        <translation>El comando de notificación ha fallado inesperadamente.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="152" />
        <source>Notification command exited with status %1.</source>
        <translation>El comando de notificación finalizó con el estado %1.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="91" />
        <source>Notification command is empty or invalid.</source>
        <translation>El comando de notificación está vacío o no es válido.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="71" />
        <source>Notification command queue is full; further notifications are dropped.</source>
        <translation>La cola de comandos de notificación está llena; se descartan las notificaciones adicionales.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="123" />
        <source>Notification command timed out after %1 ms.</source>
        <translation>Se agotó el tiempo de espera del comando de notificación tras %1 ms.</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="93" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Nombre:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unidades:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="107" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Módulo:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="113" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Referencia:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Descripción:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="135" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Empresa:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="137" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="144" />
        <source>Community: %1</source>
        <translation>Comunidad: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="156" />
        <source>Bindings (%1)</source>
        <translation>Vinculaciones (%1)</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <source>Major</source>
        <translation>Grave</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Información</translation>
    </message>
    <message>
        <source>Yes</source>
        <translation>Sí</translation>
    </message>
    <message>
        <source>Notification command suppressed by rule: %1</source>
        <translation>Comando de notificación suprimido por regla: %1</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Perfiles USM de SNMPv3</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72" />
        <source>Security</source>
        <translation>Seguridad</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101" />
        <location filename="../usmprofile.ui" line="137" />
        <source>None</source>
        <translation>Ninguno</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="175" />
        <source>Privacy Protocol</source>
        <translation>Protocolo de privacidad</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="186" />
        <source>Authentication Password</source>
        <translation>Contraseña de autenticación</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="197" />
        <source>Authentication Protocol</source>
        <translation>Protocolo de autenticación</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="208" />
        <source>Privacy Password</source>
        <translation>Contraseña de privacidad</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="222" />
        <source>User</source>
        <translation>Usuario</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="250" />
        <source>Security User Name</source>
        <translation>Nombre de usuario de seguridad</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="640" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>La frase de contraseña tiene menos de 8 octetos (el mínimo de la RFC 3414; se localiza a partir de sus bytes UTF-8 y los caracteres no ASCII cuentan como más de un byte cada uno).</translation>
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
        <translation>&amp;Nuevo perfil USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="163" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Eliminar perfil USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="301" />
        <source>USM users</source>
        <translation>Usuarios USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="310" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB no pudo guardar los usuarios USM: no se pudo acceder al almacén de credenciales del sistema operativo, por ejemplo porque el llavero está bloqueado. No se escribió nada; los usuarios del disco no han cambiado.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="457" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16" />
        <source>Multiple Variable Bindings</source>
        <translation>Varias vinculaciones de variables</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22" />
        <source>Binding Operation</source>
        <translation>Operación de vinculación</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123" />
        <source>SNMP Operation</source>
        <translation>Operación SNMP</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28" />
        <source>&amp;New</source>
        <translation>&amp;Nuevo</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56" />
        <source>&amp;Delete</source>
        <translation>&amp;Eliminar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67" />
        <source>Delete A&amp;ll</source>
        <translation>Eliminar &amp;todo</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81" />
        <source>Move &amp;Up</source>
        <translation>Mover &amp;arriba</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95" />
        <source>Move Do&amp;wn</source>
        <translation>Mover a&amp;bajo</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="129" />
        <source>&amp;Get</source>
        <translation>&amp;Obtener</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="140" />
        <source>Get &amp;Next</source>
        <translation>Obtener &amp;siguiente</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="151" />
        <source>Get &amp;Bulk</source>
        <translation>Get &amp;Bulk</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="162" />
        <source>&amp;Set</source>
        <translation>&amp;Establecer</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="189" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="74" />
        <location filename="../varbindsdialog.cpp" line="118" />
        <source>New VarBind</source>
        <translation>Nuevo VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152" />
        <location filename="../varbindsdialog.cpp" line="158" />
        <source>Edit VarBind</source>
        <translation>Editar VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="153" />
        <source>Select a single variable binding</source>
        <translation>Seleccione una sola vinculación de variable</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49" />
        <source>changed</source>
        <translation>cambiado</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="82" />
        <source>previous: %1</source>
        <translation>anterior: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="118" />
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="120" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="121" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="122" />
        <source>Changed</source>
        <translation>Cambiado</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="28" />
        <source>Add Current</source>
        <translation>Añadir actual</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="29" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fijar el OID que se muestra actualmente en la barra de direcciones</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="30" />
        <source>Add watch</source>
        <translation>Añadir vigilancia</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32" />
        <source>Remove</source>
        <translation>Quitar</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Quitar la vigilancia seleccionada (Supr)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="34" />
        <source>Remove watch</source>
        <translation>Quitar vigilancia</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36" />
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="38" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Consultar todas las vigilancias con el agente seleccionado actualmente</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39" />
        <source>Refresh watches</source>
        <translation>Actualizar vigilancias</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="62" />
        <source>Watches</source>
        <translation>Vigilancias</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="154" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Aún no hay vigilancias fijadas. Añade una desde la barra de direcciones.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="176" />
        <source>%1 watches restored from the previous session.</source>
        <translation>Vigilancias restauradas de la sesión anterior: %1.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="185" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>El campo OID está vacío. Selecciona un objeto en el árbol MIB o una fila de resultados, o escribe un OID y vuelve a añadir la vigilancia.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="198" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 ya está fijado. Una vigilancia responde a una pregunta una vez, no dos.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="204" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Se ha fijado %1. Pulsa Actualizar para consultarlo.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="214" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>No hay nada que actualizar. Añade primero una vigilancia.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="221" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>La sesión SNMP no está lista. Consulta el mensaje de inicio en la pestaña Registro y vuelve a actualizar.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="229" />
        <source>Another SNMP operation is in progress; the watch refresh was skipped.</source>
        <translation>Hay otra operación SNMP en curso; se omitió la actualización del monitor.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="283" />
        <source>%1 answered</source>
        <translation>%1 respondió</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="284" />
        <source>%1 failed</source>
        <translation>%1 falló</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="285" />
        <source>%1 changed</source>
        <translation>%1 cambió</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="287" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>No se consultó %1: la solicitud falló y las vigilancias restantes se dirigen al mismo agente.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="289" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Se han actualizado %1 vigilancias: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="290" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="309" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>No hay ninguna vigilancia seleccionada. Haz clic o usa las flechas para ir a una fila y elimínala.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="318" />
        <source>Removed the watch for %1.</source>
        <translation>Se ha eliminado la vigilancia de %1.</translation>
    </message>
</context>
<context>
    <name>MibRepair</name>
    <message>
        <source>Line %1: underscores in identifiers replaced with hyphens</source>
        <translation>Línea %1: guiones bajos en identificadores reemplazados por guiones</translation>
    </message>
    <message>
        <source>Line %1: odd comment dash run made even</source>
        <translation>Línea %1: secuencia impar de guiones en comentario igualada</translation>
    </message>
    <message>
        <source>Line %1: nested comment opener flattened</source>
        <translation>Línea %1: apertura de comentario anidado simplificada</translation>
    </message>
</context>
<context>
    <name>MibSummaryDialog</name>
    <message>
        <source>MIB Modules Summary</source>
        <translation>Resumen de módulos MIB</translation>
    </message>
    <message>
        <source>%1 loaded, %2 preloaded, %3 errors, %4 repaired</source>
        <translation>%1 cargados, %2 precargados, %3 errores, %4 reparados</translation>
    </message>
    <message>
        <source>Loaded (repaired)</source>
        <translation>Cargado (reparado)</translation>
    </message>
</context>
<context>
    <name>SnapshotCompareDialog</name>
    <message>
        <source>Device Snapshot Compare</source>
        <translation>Comparar instantáneas de dispositivo</translation>
    </message>
    <message>
        <source>Change</source>
        <translation>Cambio</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Open two snapshot files to compare.</source>
        <translation>Abra dos archivos de instantánea para compararlos.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Abrir…</translation>
    </message>
    <message>
        <source>Export CSV…</source>
        <translation>Exportar CSV…</translation>
    </message>
    <message>
        <source>Export HTML…</source>
        <translation>Exportar HTML…</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Cerrar</translation>
    </message>
    <message>
        <source>Select Before Snapshot</source>
        <translation>Seleccionar instantánea anterior</translation>
    </message>
    <message>
        <source>Select After Snapshot</source>
        <translation>Seleccionar instantánea posterior</translation>
    </message>
    <message>
        <source>Snapshot JSON (*.json)</source>
        <translation>Instantánea JSON (*.json)</translation>
    </message>
    <message>
        <source>%1 added, %2 removed, %3 changed, %4 unchanged</source>
        <translation>%1 añadidos, %2 eliminados, %3 cambiados, %4 sin cambios</translation>
    </message>
    <message>
        <source>Save Comparison CSV</source>
        <translation>Guardar comparación CSV</translation>
    </message>
    <message>
        <source>CSV files (*.csv)</source>
        <translation>Archivos CSV (*.csv)</translation>
    </message>
    <message>
        <source>Save Comparison HTML</source>
        <translation>Guardar comparación HTML</translation>
    </message>
    <message>
        <source>HTML files (*.html)</source>
        <translation>Archivos HTML (*.html)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
</context>
</TS>