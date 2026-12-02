<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="es_ES">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>no está escuchando</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>recepción desactivada: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>escuchando en %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>Rechazado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>Desconocido</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>Notificación rechazada: %1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>el archivo no tiene ninguna entrada para esta instalación</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>no se pudo abrir el archivo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>el engine ID almacenado es demasiado largo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>el archivo está dañado</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>no se pudo crear el archivo (¿se puede escribir en el directorio?)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>no se pudo mover el nuevo archivo a su ubicación</translation>
    </message>
    <message>
        <location line="+2" />
        <source>status %1</source>
        <translation>estado %1</translation>
    </message>
    <message>
        <location line="+82" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>No se pudo leer el contador de arranque del motor SNMPv3 desde %1:
%2.

Las solicitudes SNMPv3 siguen funcionando; el contador empieza desde cero, por lo que un agente que recuerde a este cliente puede responder NotInTimeWindow hasta que lo vuelva a aprender.</translation>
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
        <translation>No se pudo escribir el contador de arranque del motor SNMPv3 en %1:
%2.

Corrija los permisos de ese directorio. Sin el contador, un agente puede rechazar las solicitudes de este cliente por considerarlas repeticiones tras un reinicio.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>No se pudo crear el modelo de procesamiento de mensajes SNMPv3: %1.

SNMPv1 y v2c no se ven afectados; las solicitudes SNMPv3 fallarán hasta que se corrija.</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La sesión SNMP no está lista. Compruebe el mensaje de inicio en la pestaña Registro.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>El OID de esta solicitud no es válido: %1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>El perfil TLS "%1" requiere SNMPv3 (TSM). Seleccione SNMPv3 para este agente.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>Dirección o nombre DNS no válidos: %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>No se puede usar la configuración TLS del perfil "%1": %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>No se pudo establecer el contexto TLS del perfil "%1": %2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>No se pudo enviar la solicitud %1: %2</translation>
    </message>
    <message>
        <location line="+33" />
        <location line="+1410" />
        <location line="+178" />
        <source>Query started</source>
        <translation>Consulta iniciada</translation>
    </message>
    <message>
        <location line="-1571" />
        <location line="+1411" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Finalizado: 1 solicitud, 1 objeto — un único objeto sin nada debajo, así que se usó GET.</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>La respuesta no contenía enlaces de variables</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>El OID no es creciente: el recorrido se detuvo en %1</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Detenido tras %1 solicitud(es), %2 objeto(s)</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Finalizado: %1 solicitud(es), %2 objeto(s)</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>El agente en %1:%2 no respondió a la solicitud de engine ID de RFC 5343:
%3

O la conexión TLS nunca se estableció, o se estableció y el agente no responde a snmpEngineID.0. Compruebe que el agente ofrece TLS en ese puerto y que confía en este certificado de cliente; si se cumplen ambas condiciones, introduzca el engine ID del agente en el campo de contexto SNMPv3 del perfil.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>La conexión TLS con %1:%2 falló antes del intercambio de engine ID:
%3

Compruebe que el agente acepta TLS en ese puerto y que confía en este certificado de cliente.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>La respuesta de engine ID del agente no contenía ningún varbind.

Introduzca el engine ID del agente en el campo de contexto SNMPv3 del perfil.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>El agente respondió a la solicitud de engine ID con %1.

Introduzca el engine ID del agente en el campo de contexto SNMPv3 del perfil.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>El agente devolvió un engine ID vacío.

Introduzca el engine ID del agente en el campo de contexto SNMPv3 del perfil.</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>No se construyó la solicitud: no se puede usar el perfil de agente actual (consulte el mensaje que se acaba de mostrar).</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>El perfil de agente "%1" ya no existe. Vuelva a añadirlo o elimine esta serie del sondeo.</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>El agente no respondió: %1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>El agente rechazó la solicitud: %1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>Fin de la vista MIB</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM sin respuesta: %1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Detenido tras %1 solicitud(es), %2 fila(s)</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>Cargando %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>Error de transporte: %1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>no hay nada en %1 ni por debajo de él; el siguiente objeto del agente es %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 es el nodo de un escalar; su instancia es %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 es un nodo de tipo %2, no una instancia; utilice Get Next, Bulk o Walk para llegar a las instancias que hay debajo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>tabla</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>columna de tabla</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>grupo</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Finalizado: 0 objeto(s): el agente no devolvió nada en %1 ni por debajo de él.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Finalizado: 0 objeto(s): %1.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID duplicado(s) combinado(s)</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set finalizado: %1 objeto(s)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Set fallido: %1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Set iniciado</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Abortando: la selección no es una tabla ni una fila</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>Abortando: la tabla no tiene ninguna fila</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>Instancia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>Recopilando objetos de tabla…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>No se pudo leer la tabla: no se pudo enviar la solicitud de la primera fila</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID no creciente: el agente devolvió %1 de nuevo</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>No se pudo leer la tabla: no se pudo enviar una solicitud de fila</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>No se pudo leer la tabla: no se pudo enviar una solicitud de celda</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>No se pudo leer la tabla: %1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Tiempo de espera: no hay respuesta de %1 tras %2s x %3 reintentos</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>No se recibió respuesta: %1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>No se pudo leer la tabla: no se pudo enviar la solicitud de la siguiente fila</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>Finalizado: %1 fila(s)</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>Seleccione la instancia de tabla que desea consultar</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>Escriba la instancia de tabla que desea consultar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>Escriba una instancia</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>No existe el objeto</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>No existe la instancia</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>Seleccionar instancia</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="+94" />
        <source>Profile</source>
        <translation>Perfil</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP de destino</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>Dirección/nombre de host</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>Puerto del agente</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>Tiempo de espera y reintentos</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>Tiempo de espera (s)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>Reintentos</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>Seleccione la versión de SNMP que desea usar</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>Versión de SNMP admitida</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Las cadenas de comunidad específicas de SNMPv1/v2c pueden introducirse aquí</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Comunidades</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Read community</source>
        <translation>Comunidad de lectura</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>Comunidad de escritura</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>Perfiles de agentes SNMP</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP es el valor predeterminado de SNMP. TCP es RFC 3430, para agentes que no aceptan datagramas (o que un cortafuegos solo deja pasar como flujo).</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) o TLS sobre TCP (RFC 6353). TLS requiere SNMPv3 con el modelo de seguridad de transporte (TSM); los campos de usuario de USM no se aplican.</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades generales&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de GETBULK&lt;/span&gt;</translation>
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
        <translation>No repetidores</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Repeticiones máximas</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>Contexto de SNMPv3</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>Nombre del contexto</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>ID de motor del contexto</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>Usuario de SNMPv3 (USM)</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>Nivel de seguridad</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>Nombre de seguridad</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS es SNMPv3 con el modelo de seguridad de transporte (RFC 5591): el certificado demuestra la identidad, por lo que no se usa ningún usuario de USM. El nombre de seguridad siguiente debe coincidir con el que el agente deriva de este certificado de cliente (net-snmp: certSecName; SNMP4J: la asignación del certificado). Las rutas deben ser absolutas.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Client certificate</source>
        <translation>Certificado de cliente</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Certificate (PEM)</source>
        <translation>Certificado (PEM)</translation>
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
        <translation>Clave privada (PEM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>Frase de contraseña de la clave</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>Almacén de confianza (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>Nombre de seguridad (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>Verificación del servidor</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>Identidad esperada del servidor</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>dirección del perfil cuando esté vacía</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>Versión mínima de TLS</translation>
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
        <translation>Verificar la identidad del certificado del servidor</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Huella SHA-256 fijada</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opcional; AA:BB:… o 64 dígitos hexadecimales</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>Error de SnmpB</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>Debe seleccionarse al menos un protocolo
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>La comunidad no debe estar vacía (la RFC 3584 la limita a 1..255 octetos).</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>La comunidad supera los 255 bytes en la red (límite de la RFC 3584; los caracteres no ASCII ocupan más de un byte cada uno).</translation>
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
        <translation>El ID de motor de contexto debe ser un número par de dígitos hexadecimales (por ejemplo, 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>El ID de motor de contexto se decodifica en %1 octetos, pero la RFC 3411 limita snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Nuevo perfil de agente</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Eliminar perfil de agente</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Dirección IP, literal IPv6 ([::1]) o nombre DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>perfiles de agente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB no pudo guardar los perfiles de agente: no se pudo acceder al almacén de credenciales del sistema operativo, por ejemplo porque el llavero está bloqueado. No se escribió nada; los perfiles del disco no han cambiado.</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS profile</source>
        <translation>Perfil TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+490" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>El perfil "%1" aún no se puede usar:

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>Seleccionar el certificado de cliente TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.crt *.cer);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>Seleccionar la clave privada de cliente TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.key);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Seleccionar el almacén de confianza TLS (un archivo de CA o escriba un directorio)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Archivos PEM (*.pem *.crt);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>(perfil sin nombre)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>El perfil "%1" tiene un puerto no válido "%2".

Un puerto es un número entre 1 y 65535: SNMP usa 161 para consultas y 162 para notificaciones.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="+105" />
        <source>Expand</source>
        <translation>Expandir</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Collapse</source>
        <translation>Contraer</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>Buscar</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>Operaciones</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Añadir agente(s) a la lista de perfiles</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Seleccione un perfil de agente válido antes de iniciar un descubrimiento</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>Dirección "Desde"</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>Dirección no válida: %1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>Dirección "Hasta"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>Discrepancia de versión de IP</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Discrepancia de versión de dirección IP: %1 -&gt; %2</translation>
    </message>
    <message>
        <location line="+15" />
        <location line="+29" />
        <source>IP transport</source>
        <translation>Transporte IP</translation>
    </message>
    <message>
        <location line="-28" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Se ha especificado una dirección IPv4, pero el transporte no está disponible (consulte el menú Opciones-&gt;Preferencias-&gt;Transporte)</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>Rango de direcciones no válido</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>'Dirección Hasta' debe ser mayor que 'Dirección Desde'</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Se ha especificado una dirección IPv6, pero el transporte no está disponible (consulte el menú Opciones-&gt;Preferencias-&gt;Transporte)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>'Dirección Hasta' debe ser mayor que 'Dirección Desde' con un rango no superior a 2^64 direcciones</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>Tipo de transporte no compatible</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>Buscar texto</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>B&amp;uscar:</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Solo palabras completas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distinguir mayúsculas y minúsculas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Buscar hacia &amp;atrás</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>&amp;Buscar siguiente</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>Ir a la línea</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>&amp;Línea:</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>&amp;Ir a</translation>
    </message>
    <message>
        <location line="-12" />
        <source>&amp;Cancel</source>
        <translation>&amp;Cancelar</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="+34" />
        <source>Getting started</source>
        <translation>Primeros pasos</translation>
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
        <translation>Procedimientos</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>Solución de problemas</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Terminology</source>
        <translation>Terminología</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="+1356"/>
        <source>&amp;Settings</source>
        <translation>&amp;Configuración</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>Resultados de la consulta</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>Registro de verificación</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Descubrimiento</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>s</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Usar paquete de sondeo para SNMPv3</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Usar ajustes del perfil de agente SNMP</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>Rango de escaneo</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>Dirección final</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>Dirección inicial</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>Subredes locales</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>Redes IP</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>Dirección/Puerto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>Persona de contacto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>Ubicación del sistema</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>Descripción del sistema</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>Abortar</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>Escanear</translation>
    </message>
    <message>
        <location line="-852" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location line="-7" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location line="+39" />
        <location line="+151" />
        <source>MIB tree</source>
        <translation>Árbol de MIB</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>Ajustes del agente SNMP</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>Detalles del objeto</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>Módulo MIB cargado</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>Tiempo de espera por versión de protocolo</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>Ajustes del agente de descubrimiento</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>Tiempo de actividad</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Receptor de traps</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Registro de traps</translation>
    </message>
    <message>
        <location line="+21" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Date</source>
        <translation>Fecha</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Time</source>
        <translation>Hora</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>Marca de tiempo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>Tipo de notificación</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>Tipo de mensaje</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>Dirección del agente</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>Puerto del agente</translation>
    </message>
    <message>
        <location line="+330" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Marcadores</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+279" />
        <source>Po&amp;lls</source>
        <translation>Son&amp;deos</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Nuevo módulo MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Abrir módulo MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Save</source>
        <translation>&amp;Guardar</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Save &amp;As…</source>
        <translation>Guardar &amp;como…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;Acerca de SnmpB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recargar índice MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Vuelve a leer las rutas de búsqueda de MIB y reconstruye el árbol MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importar MIB…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copia los archivos MIB del fabricante en la biblioteca y cárgalos</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Biblioteca de MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>Enumera todos los módulos MIB indexados</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Comprobar sintaxis</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>Ejecuta las comprobaciones estructurales y enumera todos los resultados</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>&amp;Formatear documento</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Vuelve a sangrar el módulo tal como lo disponen los RFC</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verificar sintaxis MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Mayús+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extraer módulo MIB de un RFC…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Perfiles de agente…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Árbol MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB M&amp;odules</source>
        <translation>M&amp;ódulos MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Editor de MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Discovery</source>
        <translation>&amp;Descubrimiento</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Receptor de traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>&amp;Registro</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>&amp;Expandir todo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Contraer todo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Atajos de teclado</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>Acerca de &amp;Qt</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Perfiles &amp;USM de SNMPv3…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>&amp;Agente de prueba SNMP…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>&amp;Receptor de traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferencias…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Ir a la línea…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>Buscar en &amp;resultados…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>Buscar en resultados</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Mayús+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>&amp;Buscar…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>&amp;Reemplazar…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>Buscar &amp;siguiente</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>Buscar siguiente</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Múltiples enlaces de variables…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Detener walk</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Contenido de trap</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Información de trap</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>Habilitar el registro de la pila SNMP</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>Niveles de registro</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>Información</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>Depuración</translation>
    </message>
    <message>
        <location line="+48" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location line="+17" />
        <source>&amp;Operations</source>
        <translation>&amp;Operaciones</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>A&amp;yuda</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;Herramientas</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;Archivo</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>Nuevo</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Open</source>
        <translation>Abrir</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save As</source>
        <translation>Guardar como</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xport Traps…</source>
        <translation>E&amp;xportar trampas…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>Exportar trampas</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>Exportar resultados de &amp;consulta…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>Exportar resultados de consulta</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>&amp;Salir</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>Salir</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>Acerca de</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>&amp;Vigilancias</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Añadir este OID a marcadores…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gestionar marcadores…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Crear sondeo…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gestionar sondeos…</translation>
    </message>
    <message>
        <location line="+20" />
        <source>&amp;Manual</source>
        <translation>&amp;Manual</translation>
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
        <translation>Buscar siguiente</translation>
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
        <translation>&amp;Idioma</translation>
    </message>
    <message>
        <source>English</source>
        <translation>Inglés</translation>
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
        <translation>Escuchar &amp;traps</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>Manual de SnmpB</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>Atrás</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>Retroceder una página</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>Adelante</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>Avanzar una página</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>Contenido</translation>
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
        <translation>Escalar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>Tabla</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>Fila</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>Columna</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>Notificación</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>Grupo de notificaciones</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>Cumplimiento</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>Capacidades</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>Identidad de módulo</translation>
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
        <translation>vigente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>obsoleto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>obligatorio</translation>
    </message>
    <message>
        <location line="+1" />
        <source>optional</source>
        <translation>opcional</translation>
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
        <translation>SnmpB: Abrir archivo MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>No se puede abrir el archivo %1: %2.
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>Abrir archivo</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Guardar archivo MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>Error </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>Aviso </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>Información </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nivel %1), línea %2: [%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Archivos MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+102" />
        <location line="+232" />
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location line="-186" />
        <source>&amp;File</source>
        <translation>&amp;Archivo</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>&amp;Edición</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>&amp;Deshacer</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>&amp;Rehacer</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Cu&amp;t</source>
        <translation>Cor&amp;tar</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Copy</source>
        <translation>&amp;Copiar</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Paste</source>
        <translation>&amp;Pegar</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>Alternar &amp;comentario</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicar línea</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>&amp;Eliminar línea</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>Mover línea &amp;arriba</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>Mover línea a&amp;bajo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>&amp;Sangrar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>Quitar &amp;sangría</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Completar símbolo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Zoom &amp;In</source>
        <translation>Ampliar &amp;zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>Reducir &amp;zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Restablecer zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Ajuste de línea</translation>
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
        <translation>Sin título</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [solo lectura]</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Editor de MIB</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 tiene cambios sin guardar.

¿Guardarlos antes de cerrar?</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 es de solo lectura.

En su lugar, guarde una copia en su colección de MIB.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>No se puede guardar el archivo %1: %2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>Guardar como…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(nivel %1), línea %2: %3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Guarde primero el módulo: la verificación lee el archivo del disco.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>Iniciando la verificación de MIB…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verificación completada. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>%n errores</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>%n advertencias</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>%n avisos</numerusform>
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
        <translation>Lint: sin problemas</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Comprobaciones estructurales: llaves, cadenas, IMPORTS, OID padre, valores de palabras clave. "Verificar MIB" ejecuta el compilador real en el archivo guardado.</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>%n nota(s): pulse F7 para verlas.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>Lint: %n problem(s)</source>
        <translation><numerusform>Lint: %n problema(s)</numerusform>
        </translation>
    </message>
    <message>
        <location line="+10" />
        <source>First: line %1 — %2</source>
        <translation>Primero: línea %1 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>Comprobación de sintaxis: no se han encontrado problemas.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Solo comprobaciones estructurales. "Verificar MIB" compila el archivo guardado con net-snmp para obtener la respuesta autoritativa.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>Información</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1, línea %2: %3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 errores, %2 advertencias, %3 informaciones</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>Abrir archivo RFC</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Archivos RFC (*.txt);;Todos los archivos (*.*)</translation>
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
        <translation>SnmpB: Extraer MIB de RFC</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>No se puede leer el archivo %1: %2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Seleccione una carpeta de destino para los módulos MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>No se ha seleccionado ninguna carpeta. Se cancela.
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>El usuario no tiene permiso de escritura en el directorio. Se cancela.
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>No se puede crear el archivo %1: %2. Se aborta.
</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>El archivo %1 ya existe.
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>Sobrescribir</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>Omitir</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>No se puede crear el archivo %1: %2. Se omite.
</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>Se han extraído %n módulo(s) MIB. Se han creado los siguientes módulos MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>Línea: %1, Col.: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Archivos MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>Importar archivos MIB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Seleccione los archivos MIB que proporciona un proveedor. Cada archivo se lee para obtener el nombre de módulo declarado, se copia en su colección de MIB (o se usa donde está), se indexa y se compila. Las importaciones que falten se notifican antes de cargar nada.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>Añadir archivos…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>Añadir carpeta…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Quitar</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>Dónde se colocan los archivos:</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copiar en mi colección de MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Usar los archivos donde están (añade su carpeta a la ruta de búsqueda de MIB)</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Import</source>
        <translation>Importar</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Add MIB Files</source>
        <translation>Añadir archivos MIB</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>Añadir carpeta MIB</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>No es un archivo MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>%n archivo(s) seleccionado(s)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>Se omitirá(n) %n archivo(s) (no es un MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>%n módulo(s) para importar</numerusform>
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
        <translation>omitido — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 ya existe en su colección de MIB.

¿Desea reemplazarlo?</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>Importar MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>se mantuvo la copia que ya estaba en la colección (%1)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — no se puede copiar a %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>falló — no se puede copiar a %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>importado como %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 archivo(s) leído(s), %2 módulo(s) importado(s), %3 fallido(s), %4 ocultado(s)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 archivo(s))</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Ocultado por una copia anterior en la ruta de búsqueda de MIB:</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>Importar MIB — Resultado</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>Importaciones que faltan</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>Cerrar</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Estos módulos se importan, pero no están en la biblioteca de MIB:</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Un módulo que importa un módulo ausente no se puede compilar. Localice el archivo del proveedor que lo define o ignore este aviso y cargue el módulo más adelante.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Locate…</source>
        <translation>Localizar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Ignore</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Locate Missing MIB Modules</source>
        <translation>Localizar módulos MIB ausentes</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>Filtrar por módulo, archivo o ruta…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>Solo cargados</translation>
    </message>
    <message>
        <location line="+18" />
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <location line="+0" />
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Language</source>
        <translation>Idioma</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Revision</source>
        <translation>Revisión</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>Archivo</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>Importar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>Añadir archivos MIB a la biblioteca</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>Cargar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>Compilar el módulo y volver a cargarlo en cada inicio</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>Descargar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>Quitar el módulo del conjunto cargado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>Editar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Abrir el archivo del módulo en el editor de MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>Mostrar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>Mostrar el archivo en el gestor de archivos del sistema</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Mover el archivo a la papelera y descargar el módulo</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>Ocultado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>No cargado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>Cargado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>Cargado (dependencia)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>Pendiente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>No es una MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>Disponible</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>No está en uso: el módulo ya está definido por %1, que aparece antes en la ruta de búsqueda de MIB.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 módulos indexados, %2 cargados, %3 con errores</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · %1 ocultos</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · %1 rutas de MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · colección: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>Colección de MIB: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>%1 rutas de búsqueda de MIB:</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Idioma:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Última revisión:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Tamaño:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Ocultado por:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(no está en uso)&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;No cargado:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Faltan importaciones: %1. El módulo no se puede compilar hasta que estén en la biblioteca; use Importar para añadirlas.</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Cargue el módulo para leer su DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>Edit MIB</source>
        <translation>Editar MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>The file does not exist any more:
%1</source>
        <translation>El archivo ya no existe:
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>%n módulo(s) ya están cargados en cada inicio.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1 (requerido por %2)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>Descargar MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Descargue primero los módulos que lo importan.</translation>
    </message>
    <message>
        <location line="+49" />
        <location line="+29" />
        <location line="+22" />
        <source>Delete MIB</source>
        <translation>Eliminar MIB</translation>
    </message>
    <message>
        <location line="-50" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Estos módulos no están en su colección de MIB, por lo que sus archivos se dejan intactos:

%1

Use Descargar para dejar de compilar un módulo, o Importar una copia: un archivo de su colección tiene prioridad sobre el incluido con el mismo nombre de módulo.</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>¿Mover %n archivo(s) de módulo a la papelera?</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Estos módulos importan lo que está eliminando:
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>No se pudieron mover estos archivos a la papelera:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>línea %1: %2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERROR(%1) al cargar %2: %3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>Reintentando %n módulo(s) antes que el resto: el compilador solo los lee en un árbol nuevo.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Ningún archivo de las rutas de búsqueda de MIB declara %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>El compilador de MIB leyó %1 pero no generó ningún módulo para él. Es posible que esta MIB necesite otra versión de net-snmp.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 ya no está en el disco. Elimine el módulo o vuelva a importar el archivo.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Error: no se puede cargar `%1`: %2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID desconocido %1
¿Intentar cargar el módulo MIB %2 donde se define este OID?</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Carga automática de MIB de SnmpB</translation>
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
        <translation>&lt;b&gt;Sintaxis:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+32" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valor:&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+150" />
        <location line="+33" />
        <location line="+71" />
        <source>MIB Operation</source>
        <translation>Operación MIB</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Seleccione primero un objeto en el árbol MIB o una fila de resultados</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 no cabe en un subidentificador de OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Intervalo:&lt;/b&gt; </translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;¡ADVERTENCIA: el objeto no admite escritura!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Abrir archivo MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>No se puede abrir el archivo %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="+18" />
        <source>Walk</source>
        <translation>Recorrer</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+268" />
        <source>Get</source>
        <translation>Obtener</translation>
    </message>
    <message>
        <location line="-266" />
        <location line="+9" />
        <location line="+9" />
        <source>Prompt for Instance…</source>
        <translation>Solicitar instancia…</translation>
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
        <translation>Establecer…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Multiple Varbinds…</source>
        <translation>Varios varbinds…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>Añadir a la lista de vigilancia</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fijar la instancia de este objeto en la lista de vigilancia (un escalar se lee en un solo GET)</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>Editar archivo MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>Mostrar archivo MIB</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>Seleccionar instancia</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>Obtener siguiente</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>Vista de tabla</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>Operaciones</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista de árbol reconstruida en %1 ms (%2 módulos compilados en %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>La dirección del agente está vacía. Introduzca una dirección IP (por ejemplo, 192.0.2.10) o un nombre DNS (por ejemplo, switch-01.example.net).</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>"%1" es un nombre DNS válido, pero esta máquina no puede resolverlo. Compruebe la ortografía o introduzca la dirección numérica (por ejemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>La dirección del agente contiene un espacio. Una dirección IP o un nombre DNS no pueden contener espacios.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>La dirección del agente contiene "/". El puerto tiene su propio campo; elimine el "/" y el número que le sigue.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>"%1" no es una dirección IPv4 válida: cada una de las cuatro partes debe ser un número entre 0 y 255.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>"%1" no es una dirección IP ni un nombre DNS. Un nombre DNS se compone de letras, dígitos, guiones y guiones bajos, separados por puntos (por ejemplo, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="+41" />
        <location line="+14" />
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location line="-13" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copia el identificador de objeto numérico al portapapeles</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Copied</source>
        <translation>Copiado</translation>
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
        <translation>También definido por</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Acceso</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>Seleccione un objeto en el árbol MIB.</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>(nodo sin nombre)</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado de la cláusula INDEX de la fila a la que pertenece esta columna.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — seleccione un nodo del árbol o una fila de resultados, o escriba un OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>OID sobre el que operar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Obtener</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>GET de la instancia del campo OID (Intro)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>Siguiente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>GETNEXT del OID del campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>GETBULK del OID del campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>Recorrer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>Recorre todas las instancias en el OID o por debajo de él.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>SET…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir el editor de valores con reconocimiento de tipos y enviar un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>Tabla</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostrar la tabla MIB a la que pertenece este OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>Detener el recorrido en curso (Esc)</translation>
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
        <translation>&amp;Nuevo…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>Crear un sondeo nuevo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;Editar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>Editar el sondeo seleccionado</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+178" />
        <location line="+4" />
        <source>&amp;Start</source>
        <translation>&amp;Iniciar</translation>
    </message>
    <message>
        <location line="-181" />
        <source>Run or pause the selected poll</source>
        <translation>Iniciar o pausar el sondeo seleccionado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;Quitar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Eliminar el sondeo seleccionado (Supr)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;Exportar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Escribir las muestras del sondeo seleccionado en un archivo CSV</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Interval</source>
        <translation>Intervalo</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+17" />
        <source>Series</source>
        <translation>Series</translation>
    </message>
    <message>
        <location line="-11" />
        <source>Polls</source>
        <translation>Sondeos</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>Actual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>Mín.</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>Media</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>Máx.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>Estadísticas de sondeos</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>No hay sondeos definidos. Cree uno con Nuevo.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 sondeos restaurados desde la sesión anterior.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>De&amp;tener</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>en ejecución</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>detenido</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Todavía no hay ningún perfil de agente. Cree uno en Herramientas → Perfiles de agente y, después, cree el sondeo.</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Sondeo %1 creado con %2 series.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>No hay ningún sondeo seleccionado. Seleccione un sondeo y edítelo.</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>Sondeo %1 guardado.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>El sondeo %1 está en ejecución; el gráfico se rellena cada %2 s.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>El sondeo %1 está detenido. Sus muestras permanecen hasta que se cierre la aplicación.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>No hay ningún sondeo seleccionado. Seleccione un sondeo y elimínelo.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>Se eliminó el sondeo %1.</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La sesión SNMP no está lista. Compruebe el mensaje de inicio en la pestaña Registro.</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>El agente respondió con un valor que no es un número (%1). Solo se pueden representar en gráficos contadores, medidores, enteros y tics de tiempo.</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>Total (todas las series)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>Tiempo (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>Sondeo</translation>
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
        <translation>Valor</translation>
    </message>
    <message>
        <location line="+20" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 aún no tiene muestras. Inicie el sondeo y exportelas después de que se haya ejecutado.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>Exportar muestras del sondeo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Archivos CSV (*.csv);;Todos los archivos (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>No se pudo abrir %1: %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>Se exportaron %1 muestras a %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>Preferencias</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de transporte&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Habilitar Protocolo de Internet versión 4 (IPv4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Habilitar Protocolo de Internet v6 (IPv6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>Carga automática de MIB al hacer walk</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>Habilitar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>Habilitar y preguntar antes de cargar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>Deshabilitar</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades del árbol de MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>Restablecer valores predeterminados</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>Rutas de búsqueda de módulos MIB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de los módulos&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>Añadir</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propiedades de las traps&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Puertos de escucha de traps</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>Número de puerto IPv4</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>Número de puerto IPv6</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>Visualización</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostrar nombre de host del agente (resolución DNS)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>Expandir siempre los bindings de contenido de las traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>Árbol MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Traps</source>
        <translation>Traps</translation>
    </message>
    <message>
        <location line="+108" />
        <source>Restart needed</source>
        <translation>Reinicio necesario</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>El protocolo de transporte de SnmpB ha cambiado.
Reinicia SnmpB para que los cambios surtan efecto.</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>Rutas de MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Estos directorios de MIB no son rutas completas:

%1

Usa Añadir para elegir un directorio o escribe la ruta completa (por ejemplo, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>Añadir directorio de MIB</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Debe permanecer al menos un directorio de MIB en la ruta de búsqueda. Error al eliminar.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Tu colección de MIB. Aquí van las importaciones y lo que guarda el editor, y siempre va primero.</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>Advertencia de SnmpB</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>Error de SnmpB</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>Debe habilitarse al menos un protocolo de transporte.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navegador de MIB SNMP, editor y receptor de traps</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>Archivo de módulo MIB para abrir en el editor</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>no se puede leer el archivo: %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>no es una MIB: el archivo es demasiado corto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>no es una MIB: falta "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>Falta "%1 DEFINITIONS ::= BEGIN": esto no es un módulo MIB.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>El módulo no está terminado: falta "END" al final del archivo.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Una cadena entrecomillada no se cierra nunca. Todo lo que sigue se analiza como texto.</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>"}" sin coincidencia: aquí no hay ninguna llave abierta.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>")" sin coincidencia: aquí no hay ningún paréntesis abierto.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Este "{" no se cierra nunca. La causa habitual es una asignación de OID ausente o una llave suelta en un DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>Este "(" no se cierra nunca.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>La cláusula IMPORTS no termina en ";".</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Hay importaciones desde "%1", que no está en la biblioteca de MIB. Impórtalo o el módulo no se podrá compilar.</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" ya está definido en la línea %2.</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Por convención, los nombres de objeto empiezan por minúscula.</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Este archivo declara %1 cláusulas MODULE-IDENTITY; un módulo debe tener exactamente una.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" no está definido en este módulo ni se ha importado. Añádelo a la cláusula IMPORTS o el OID no podrá resolverse.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Este OID ({%1 %2}) ya está asignado en la línea %3.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula SYNTAX.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula STATUS.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE "%1" no tiene cláusula de acceso (MAX-ACCESS en SMIv2, ACCESS en SMIv1).</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" no es un valor de acceso. Usa uno de not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" no es un valor de STATUS. Usa current, deprecated u obsolete.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>Coma final antes de "}".</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Texto después de "END". El compilador ignora todo lo que hay aquí.</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>el puerto ya está en uso por otro proceso</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>el puerto requiere un privilegio que este usuario no tiene</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>la dirección no es una dirección de este host</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>el puerto requiere un privilegio que este usuario no tiene (puertos por debajo de 1024)</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>error de socket %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>Añadir este OID a marcadores</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>Nombre del marcador</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>Identificador de objeto</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>Marcador</translation>
    </message>
    <message>
        <location line="+5" />
        <location filename="../pollpanel.cpp" line="-746" />
        <source>&amp;Name</source>
        <translation>&amp;Nombre</translation>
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
        <translation>Gestionar marcadores</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Bookmarks</source>
        <translation>Marcadores</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>&amp;Restaurar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Seleccione el agente y el objeto de este marcador en la ventana principal</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>&amp;Quitar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Quitar el marcador seleccionado de la lista</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>Aún no hay marcadores</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>actual</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>El campo OID está vacío. Seleccione un objeto en el árbol MIB o una fila de resultados, o escriba un OID y vuelva a añadirlo a marcadores.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>El OID está vacío. Seleccione un objeto o escriba un OID y vuelva a añadirlo a marcadores.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 ya está en marcadores como "%2" para este agente. Quite ese marcador o elija otro agente.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>Editar sondeo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>Crear sondeo</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>Nombre del sondeo</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>Intervalo de sondeo en segundos</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>Agentes a sondear</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>Variables a sondear</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>Identificador de objeto a añadir</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>&amp;Añadir</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>Añadir &amp;actual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Añadir el OID que muestra actualmente la barra de direcciones</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>Iniciar inmediatamente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Inter&amp;val</source>
        <translation>Inter&amp;valo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Agents</source>
        <translation>&amp;Agentes</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Variables</source>
        <translation>&amp;Variables</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>El campo OID está vacío. Escribe un OID o selecciona primero un objeto en el árbol MIB.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 ya está en la lista de variables.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>El nombre del sondeo está vacío. Asigna al sondeo un nombre que indique qué vigila.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Ya existe un sondeo llamado "%1". Elige otro nombre.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>El intervalo debe estar entre 1 y 3600 segundos.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>El sondeo no tiene ningún agente. Añade al menos un perfil de agente al sondeo.</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>El sondeo no tiene ninguna variable. Añade al menos un OID al sondeo.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 en %2 aparece dos veces en la lista de variables. Elimina el duplicado.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>No hay disponible ningún almacén de credenciales del sistema operativo, por lo que %1 se guardan en disco como texto sin formato, legibles solo por tu cuenta de usuario. Un equipo con un llavero o cadena de claves las almacena cifradas.</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>No se pudo crear la sesión IPv4.
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>No se pudieron crear las sesiones IPv4 e IPv6.
%1
Se cancela.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>No se pudo crear la sesión IPv6.
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>No se pudo crear la sesión IPv4.
%1
Se cancela.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>No se pudo crear la sesión IPv6.
%1
Se cancela.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>No hay ningún protocolo de transporte habilitado. Se cancela.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>El agente rechazó la solicitud</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>El agente rechazó la solicitud: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="+112" />
        <location line="+11" />
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copia el OID numérico de la instancia al portapapeles</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Copied</source>
        <translation>Copiado</translation>
    </message>
    <message>
        <location line="+63" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Instance</source>
        <translation>Instancia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>También definido por</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Acceso</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Este OID no está definido por ningún módulo MIB cargado. Carga el módulo que lo declara para ver su sintaxis, acceso y descripción.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+26" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location line="-17" />
        <source>Show raw bytes</source>
        <translation>Mostrar bytes sin procesar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostrar los bytes que envió el agente como un volcado hexadecimal en lugar del texto representado</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>El valor que devolvió este agente, en la forma que define su sintaxis</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>Tipo de codificación</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>&amp;Obtener</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>Obtener &amp;siguiente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Recorrer subárbol</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>&amp;Vista de tabla</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>E&amp;stablecer…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>Leer de nuevo esta instancia exacta (GET)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Leer la siguiente instancia del árbol (GETNEXT)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>Recorrer todas las instancias en este objeto o por debajo de él</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Abrir la tabla MIB a la que pertenece este objeto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir el editor de valores según el tipo y enviar un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>Copiar &amp;valor</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>Copiar &amp;fila</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>(sin nombre de MIB)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>Objeto no resuelto</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado de la cláusula INDEX de la fila a la que pertenece esta columna.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 byte(s)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 carácter(es)</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>Este objeto no forma parte de una tabla MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>Abrir la tabla a la que pertenece este objeto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — Vinculación de variable</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>en bruto: </translation>
    </message>
    <message>
        <location line="+75" />
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location line="+94" />
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>Instancia de índice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>Filtrar resultados por OID, nombre o valor</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>Filtrar resultados</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>Ocultar errores</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Ocultar las filas cuyo estado indique una excepción (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copiar las filas seleccionadas como texto separado por tabulaciones (Ctrl+C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>Copiar todo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>Copiar todas las filas visibles, con una línea de encabezado</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>Exportar CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Escribir las filas visibles en un archivo CSV (RFC 4180)</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>Resultados de la consulta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>Resultado de la vista de tabla</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>Todavía no se ha ejecutado ninguna consulta</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%1 de %2 filas</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>Exportar resultados de la consulta</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>Archivos CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>No se pudo escribir %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>Se exportaron %1 filas a %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>Mostrar detalles…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Obtener</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get Next</source>
        <translation>Obtener siguiente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk Subtree</source>
        <translation>Recorrer subárbol</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>Vista de tabla</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Establecer…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>Añadir a seguimiento</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>Copiar celda</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>Copiar fila</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>Copiar todas las filas</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>Reemplazar texto</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>R&amp;eemplazar:</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>&amp;Buscar:</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>Opciones</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>Solo &amp;palabras completas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;mayúsculas y minúsculas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Buscar hacia &amp;atrás</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>&amp;Reemplazar</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>Buscar &amp;siguiente</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>Reemplazar &amp;todo</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 está fuera del intervalo que permite este tipo (%2). Escriba un valor entre ambos, o un valor con nombre.%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> El tipo es %1.</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 supera lo que TimeTicks puede representar. El contador almacena centésimas de segundo, de 0 a 4294967295 --unos 497 días--, así que no se puede establecer una duración mayor.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>El hexadecimal debe tener un número par de dígitos después de 0x, por ejemplo 0x00a1ff. También se acepta texto sin formato y se envía como sus bytes UTF-8.</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 no es un valor con nombre de este tipo. Los valores con nombre son: %2.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 y %2 nombran valores distintos. Escriba solo la etiqueta, solo el número, o corrija el número entre corchetes.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 no es un valor con nombre de este tipo. Los valores con nombre son: %2. También se acepta un número simple.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 no es un número no negativo. Los contadores cuentan hacia arriba: escriba un valor de 0 a 4294967295.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 no es un número entero. Escriba un número, o un valor con nombre con el formato "etiqueta (número)".</translation>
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
        <translation>%1 no es un valor de contador de 64 bits. Introduzca un número de 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 no es una duración. Introduzca el formato que muestra esta aplicación (por ejemplo, "14d 06:56:07.89" o "7.89") o el valor bruto en centésimas de segundo.</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 es demasiado alto. Este formulario acepta números de bit hasta 1023, y ningún MIB da nombre a bits más allá de unas pocas docenas; un valor más largo se introduce como hexadecimal (por ejemplo, 0x00a1ff).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 no es un nombre de bit de este tipo. Los bits con nombre son: %2. También se aceptan números de bit y hexadecimal 0x.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER. Introdúzcalo en notación numérica con puntos (por ejemplo, 1.3.6.1.2.1.1.5.0); la columna sin formato de una fila de resultados tiene exactamente este formato.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 no tiene cuatro bytes. Una dirección IPv4 son cuatro bytes: introdúzcala en notación con puntos (192.0.2.10) o proporcione exactamente cuatro bytes hexadecimales (0x0a171713).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 no es una dirección IPv4. Introdúzcala en notación con puntos (por ejemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>Esta sintaxis no se puede establecer.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>El OID está vacío. Introdúzcalo en notación numérica con puntos (por ejemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER. Introdúzcalo en notación numérica con puntos (por ejemplo, 1.3.6.1.2.1.1.5.0), con un máximo de 128 arcos.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el arco %2 no es un número. Introdúzcalo en notación numérica con puntos (por ejemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el arco %2 no cabe en un subidentificador sin signo.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: para %2, el segundo arco es como máximo 39 (RFC 2578, sección 3.5).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 no es un valor OBJECT IDENTIFIER: el primer arco es como máximo 2 (RFC 2578, sección 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>No se pudo abandonar los privilegios de root: %1</translation>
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
        <translation>La carga inicial de MIB terminó en %1 ms. La pestaña Registro indica en qué empleó el tiempo cada carga (compilación frente a creación del árbol).</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>Explorador de MIB</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>Resultados de consulta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>Vigilancia</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>Sondeos</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Receptor de traps</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>Registro</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>Descubrimiento</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB Library</source>
        <translation>Biblioteca de MIB</translation>
    </message>
    <message>
        <location line="+106" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>No se pueden guardar los ajustes: %1 no tiene permiso de escritura.

Los perfiles, las rutas de MIB y la disposición de la ventana se perderán al salir de SnmpB. Corrija los permisos de ese directorio o haga que XDG_CONFIG_HOME apunte a un directorio del que sea propietario.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>El agente del marcador "%1" ya no existe; se seguirá usando el agente seleccionado actualmente. Vuelva a añadir el perfil o edite el marcador.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>El OID marcado %1 no se resuelve a un objeto de los módulos MIB cargados. Cargue su módulo o compruebe el marcador.</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navegador de MIB SNMP, editor de MIB y receptor de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autor original)&lt;br&gt;Página del proyecto: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Proyecto original: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Estándares implementados&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Privacidad USM — AES, RFC 3826&lt;br&gt;Autenticación USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) es un modelo de control de acceso del lado del agente y no lo implementa una aplicación de gestión.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Compilado con&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — compilador de MIB&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licencia&lt;/b&gt;&lt;br&gt;Este programa es software libre: puede redistribuirlo y/o modificarlo según los términos de la Licencia Pública General de GNU tal como la publica la Free Software Foundation, ya sea la versión 2 de la Licencia o (a su elección) cualquier versión posterior.&lt;br&gt;Este programa se distribuye con la esperanza de que sea útil, pero SIN NINGUNA GARANTÍA; ni siquiera la garantía implícita de COMERCIABILIDAD o IDONEIDAD PARA UN FIN PARTICULAR. Consulte la Licencia Pública General de GNU para obtener más detalles: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Código fuente&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>Acerca de SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>El cambio de idioma surtirá efecto después de reiniciar la aplicación.</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>¿Cambiar el idioma de la interfaz a %1? La aplicación se reiniciará.</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>Agente de pruebas SnmpB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>Filas de tabla</translation>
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
        <translation>Retardo mínimo antes de cada respuesta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>Retardo máximo antes de cada respuesta</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Límite de respuesta GETBULK (varbinds)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>Escuchar en UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>Escuchar en TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>Transportes</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>Comunidad</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>nunca</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>Descartar una de cada N solicitudes</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>Enviar solo la mitad de cada respuesta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>Fallos</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>Cerrar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Al cerrar esta ventana se detiene el agente y se liberan los puertos.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>No se está escuchando: la comunidad no debe estar vacía (RFC 3584 la limita a 1..255).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>No se está escuchando: la comunidad tiene %1 bytes en la red y supera los 255 de RFC 3584 (los caracteres no ASCII cuentan más de un byte cada uno).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>No se puede escuchar en udp:%1: %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>No se puede escuchar en tcp:%1: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Solicitudes: %1, respondidas: %2, descartadas: %3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Solicitud %1: datagrama no decodificable, descartada</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Solicitud %1: PDU no decodificable, descartada</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>Solicitud %1: rechazada (%2, la comunidad no coincide), descartada</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Solicitud %1: tipo de PDU %2 no admitido, descartada</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>Solicitud %1: no se pudo codificar la respuesta</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Solicitud %1: %2 respondió (%3 varbinds), %4 respuesta(s) hasta ahora</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>Solicitud %1: descartada a propósito</translation>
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
        <translation>No se puede escuchar en tls:%1: el puerto está en uso por el oyente TCP</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>Conjunto de CA de cliente</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>Conjunto de CA de cliente (PEM)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>Frase de contraseña de la clave</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Escuchar en TLS (SNMP sobre TLS)</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>Escuchando en %1, comunidad &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Conjunto de CA PEM usado para verificar certificados de cliente</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>Archivo de certificado PEM</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>Archivo de clave privada PEM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>Exigir un certificado de cliente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>Certificado del servidor</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>Certificado del servidor (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>Clave del servidor</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>Clave privada del servidor (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>TCP port</source>
        <translation>Puerto TCP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>TLS connection from %1:%2</source>
        <translation>Conexión TLS desde %1:%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>TLS escuchando en el puerto %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>TLS port</source>
        <translation>Puerto TLS</translation>
    </message>
    <message>
        <location line="+7" />
        <source>UDP port</source>
        <translation>Puerto UDP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>se necesita un conjunto de CA de cliente para verificar certificados de cliente</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>no se puede leer el archivo de certificado</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>el certificado no es un certificado PEM válido</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>el archivo de CA de cliente no contiene certificados PEM</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>no se puede leer el archivo de CA de cliente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>no se puede leer el archivo de clave</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>la clave no es una clave PEM legible (¿frase de contraseña incorrecta?)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>tcp port %1</source>
        <translation>puerto TCP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tcp port %1: %2</source>
        <translation>puerto TCP %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1</source>
        <translation>puerto TLS %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tls port %1: %2</source>
        <translation>puerto TLS %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>puerto TLS %1: TCP y TLS se basan ambos en TCP y no pueden compartir este puerto; asigne otro puerto a uno de ellos</translation>
    </message>
    <message>
        <location line="+38" />
        <source>udp port %1</source>
        <translation>puerto UDP %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>udp port %1: %2</source>
        <translation>puerto UDP %1: %2</translation>
    </message></context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="+38" />
        <source>Poll graph</source>
        <translation>Gráfico de sondeo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Aún no hay muestras. El gráfico se va rellenando mientras se ejecuta el sondeo.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 no está establecido.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 debe ser una ruta absoluta: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 no debe contener "..": %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 no existe: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 no es un directorio: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 no es un archivo: %2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>no se puede leer el certificado: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>no es un certificado PEM: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>no se puede leer la clave privada: %1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>El nombre de seguridad TLS está vacío. El agente lo deriva del certificado de cliente y el control de acceso se comprueba con él.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Versión mínima de TLS no admitida.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>La clave privada no corresponde al certificado: %1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>El certificado de cliente aún no es válido: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>El certificado de cliente ha caducado: %1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>No se puede asignar el almacén de confianza.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>El almacén de confianza no contiene certificados de CA utilizables (para un directorio, ejecute c_rehash): %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>La huella fijada debe ser un resumen SHA-256 (64 dígitos hexadecimales).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Registro de traps (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>Exportar todos los traps…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>Exportar los traps seleccionados…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>Vaciar registro</translation>
    </message>
    <message>
        <location line="+26" />
        <location line="+13" />
        <location line="+16" />
        <source>Export traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location line="-28" />
        <source>There is no trap to export.</source>
        <translation>No hay ningún trap para exportar.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>Archivo CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>Archivo JSON (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>No se puede escribir %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location line="-516" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Nombre:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unidades:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Módulo:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+6" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Referencia:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Descripción:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+16" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Empresa:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Community: %1</source>
        <translation>Comunidad: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>Vinculaciones (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>No se puede escuchar en %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Perfiles USM de SNMPv3</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>Seguridad</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>Ninguno</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>Protocolo de privacidad</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>Contraseña de autenticación</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>Protocolo de autenticación</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>Contraseña de privacidad</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>Usuario</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>Nombre de usuario de seguridad</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>La frase de contraseña tiene menos de 8 octetos (el mínimo de la RFC 3414; se localiza a partir de sus bytes UTF-8 y los caracteres no ASCII ocupan más de un byte cada uno).</translation>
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
        <translation>&amp;Nuevo perfil USM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Eliminar perfil USM</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>Usuarios USM</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB no pudo guardar los usuarios USM: no se pudo acceder al almacén de credenciales del sistema operativo, por ejemplo porque el llavero está bloqueado. No se escribió nada; los usuarios en disco no han cambiado.</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>Acciones</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>Múltiples vinculaciones de variables</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>Operación de vinculación</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>&amp;Cerrar</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>Operación SNMP</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>&amp;Nuevo</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Delete</source>
        <translation>&amp;Eliminar</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Delete A&amp;ll</source>
        <translation>Eliminar &amp;todo</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>&amp;Subir</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>Ba&amp;jar</translation>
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
        <translation>Nombre</translation>
    </message>
    <message>
        <location line="+5" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Syntax</source>
        <translation>Sintaxis</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="+74" />
        <location line="+44" />
        <source>New VarBind</source>
        <translation>Nuevo VarBind</translation>
    </message>
    <message>
        <location line="+34" />
        <location line="+6" />
        <source>Edit VarBind</source>
        <translation>Editar VarBind</translation>
    </message>
    <message>
        <location line="-5" />
        <source>Select a single variable binding</source>
        <translation>Seleccione un solo enlace de variable</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>cambiado</translation>
    </message>
    <message>
        <location line="+33" />
        <source>previous: %1</source>
        <translation>anterior: %1</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Changed</source>
        <translation>Cambiado</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>Añadir actual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fija el OID que se muestra actualmente en la barra de direcciones</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>Añadir seguimiento</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Quitar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Quitar el seguimiento seleccionado (Supr)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>Quitar seguimiento</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Consultar todos los seguimientos con el agente seleccionado actualmente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>Actualizar seguimientos</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>Seguimientos</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Aún no hay seguimientos fijados. Añada uno desde la barra de direcciones.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>Se han restaurado %1 seguimientos de la sesión anterior.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>El campo OID está vacío. Seleccione un objeto en el árbol MIB o una fila de resultados, o escriba un OID, y vuelva a añadir el seguimiento.</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 ya está fijado. Un seguimiento responde a una pregunta una vez, no dos.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Se ha fijado %1. Pulse Actualizar para consultarlo.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>No hay nada que actualizar. Añada primero una vigilancia.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>La sesión SNMP no está lista. Compruebe el mensaje de inicio en la pestaña Registro y vuelva a actualizar.</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 ha respondido</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 ha fallado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 ha cambiado</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 no consultado: la solicitud ha fallado y las vigilancias restantes se dirigen al mismo agente.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Actualizadas %1 vigilancias: %2.</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>No hay ninguna vigilancia seleccionada. Haga clic o use las flechas para situarse en una fila y, a continuación, elimínela.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>Se ha eliminado la vigilancia de %1.</translation>
    </message>
</context>
</TS>