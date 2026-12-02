<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="pt_PT">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>não está à escuta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>receção desativada: %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>à escuta em %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>Rejeitado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>Desconhecido</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>Notificação rejeitada: %1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>o ficheiro não tem entrada para esta instalação</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>não foi possível abrir o ficheiro</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>o engine ID armazenado é demasiado longo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>o ficheiro está danificado</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>não foi possível criar o ficheiro (é possível escrever no diretório?)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>não foi possível mover o novo ficheiro para o local</translation>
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
        <translation>Não foi possível ler o contador de arranque do engine SNMPv3 a partir de %1:
%2.

Os pedidos SNMPv3 continuam a funcionar; o contador começa em zero, pelo que um agente que se lembre deste cliente pode responder NotInTimeWindow até que volte a ser reconhecido.</translation>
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
        <translation>Não foi possível escrever o contador de arranque do engine SNMPv3 em %1:
%2.

Corrija as permissões desse diretório. Sem o contador, um agente pode rejeitar os pedidos deste cliente como repetições após um reinício.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Não foi possível criar o modelo de processamento de mensagens SNMPv3: %1.

O SNMPv1 e o v2c não são afetados; os pedidos SNMPv3 falharão até isto ser corrigido.</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de arranque no separador Registo.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>O OID deste pedido não é válido: %1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>O perfil TLS "%1" requer SNMPv3 (TSM). Selecione SNMPv3 para este agente.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>Endereço ou nome DNS inválido: %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>As definições TLS do perfil "%1" não podem ser usadas: %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>Não foi possível estabelecer o contexto TLS do perfil "%1": %2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>Não foi possível enviar o pedido %1: %2</translation>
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
        <translation>Concluído: 1 pedido(s), 1 objeto(s) — um único objeto sem nada abaixo dele, pelo que foi usado GET.</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>A resposta não continha nenhum varbind.</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID não está a aumentar: a travessia parou em %1</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Parou após %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Concluído: %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>O agente em %1:%2 não respondeu ao pedido de engine-ID da RFC 5343:
%3

Ou a ligação TLS nunca foi estabelecida, ou foi estabelecida e o agente não responde a snmpEngineID.0. Verifique se o agente serve TLS nessa porta e se confia neste certificado de cliente; se ambas as condições se verificarem, introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>A ligação TLS a %1:%2 falhou antes da troca de engine ID:
%3

Verifique se o agente aceita TLS nessa porta e se confia neste certificado de cliente.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>A resposta de engine ID do agente não continha nenhum varbind.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>O agente respondeu ao pedido de engine ID com %1.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>O agente devolveu um engine ID vazio.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>O pedido não foi construído: o perfil de agente atual não pode ser usado (ver a mensagem acabada de mostrar).</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>O perfil de agente "%1" já não existe. Adicione-o novamente ou remova esta série da sondagem.</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>O agente não respondeu: %1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>O agente recusou o pedido: %1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>Fim da vista MIB</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM sem resposta: %1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Parou após %1 pedido(s), %2 linha(s)</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>A carregar %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>Erro de transporte: %1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>nada em %1 ou abaixo; o próximo objeto do agente é %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 é o nó de um escalar; a sua instância é %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 é um nó do tipo %2, não uma instância; utilize Get Next, Bulk ou Walk para alcançar as instâncias abaixo dele</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>tabela</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>coluna da tabela</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>grupo</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Concluído: 0 objeto(s): o agente não devolveu nada em %1 ou abaixo.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Concluído: 0 objeto(s): %1.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID(s) duplicado(s) consolidado(s)</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set concluído: %1 objeto(s)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Set falhou: %1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Set iniciado</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>A abortar: a seleção não é uma tabela nem uma linha</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>A abortar: a tabela não tem nenhuma linha</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>Instância</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>A recolher objetos da tabela…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar o primeiro pedido de linha</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID não está a aumentar: o agente devolveu %1 novamente</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar um pedido de linha</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar um pedido de célula</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>Não foi possível ler a tabela: %1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Tempo limite: sem resposta de %1 após %2s x %3 tentativas</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>Nenhuma resposta recebida: %1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar o pedido da linha seguinte</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>Concluído: %1 linha(s)</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>Selecione a instância da tabela a consultar</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>Introduza a instância da tabela a consultar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>Introduza uma instância</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>Objeto inexistente</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>Instância inexistente</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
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
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP de destino</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>Endereço/nome do anfitrião</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>Timeout e tentativas</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>Timeout (s)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>Tentativas</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>Selecione a versão SNMP a utilizar</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>Versão SNMP suportada</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>As community strings específicas do SNMPv1/v2c podem ser introduzidas aqui</translation>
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
        <translation>Comunidade de leitura</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>Comunidade de escrita</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>Perfis de agente SNMP</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP é a predefinição do SNMP. O TCP é a RFC 3430, para agentes que não aceitam datagramas (ou que uma firewall só deixa passar como fluxo).</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) ou TLS sobre TCP (RFC 6353). O TLS exige SNMPv3 com o Transport Security Model (TSM); os campos de utilizador USM não se aplicam.</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades gerais&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades do SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades do GETBULK&lt;/span&gt;</translation>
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
        <translation>Não repetidores</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Máximo de repetições</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>Contexto SNMPv3</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>Nome do contexto</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>Engine ID do contexto</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>Utilizador SNMPv3 (USM)</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>Nível de segurança</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>Nome de segurança</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades do SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades do TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>O TLS é SNMPv3 com o Transport Security Model (RFC 5591): o certificado prova a identidade, pelo que não é utilizado qualquer utilizador USM. O nome de segurança abaixo tem de corresponder ao que o agente obtém a partir deste certificado de cliente (net-snmp: certSecName; SNMP4J: o mapeamento do certificado). Os caminhos têm de ser absolutos.</translation>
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
        <translation>Chave privada (PEM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>Palavra-passe da chave</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>Arquivo de confiança (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>Nome de segurança (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>Verificação do servidor</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>Identidade esperada do servidor</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>endereço do perfil quando vazio</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>Versão mínima de TLS</translation>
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
        <translation>Verificar a identidade do certificado do servidor</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Impressão digital SHA-256 fixada</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opcional; AA:BB:… ou 64 dígitos hexadecimais</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>É necessário selecionar pelo menos um protocolo
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>A comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255 octetos).</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>A comunidade ocupa mais de 255 bytes na rede (limite da RFC 3584; os caracteres não ASCII ocupam mais de um byte cada).</translation>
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
        <translation>O context engine ID tem de ter um número par de dígitos hexadecimais (por exemplo 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>O context engine ID descodifica para %1 octetos, mas a RFC 3411 limita o snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Novo perfil de agente</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Eliminar perfil de agente</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Endereço IP, literal IPv6 ([::1]) ou nome DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>perfis de agente</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os perfis de agente: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o porta-chaves está bloqueado. Nada foi escrito; os perfis no disco estão inalterados.</translation>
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
        <translation>O perfil "%1" ainda não pode ser utilizado:

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>Selecionar o certificado de cliente TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt *.cer);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>Selecionar a chave privada de cliente TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.key);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Selecionar o armazenamento de confiança TLS (um ficheiro de CA ou escreva um diretório)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>(perfil sem nome)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>O perfil "%1" tem uma porta inválida "%2".

A porta é um número entre 1 e 65535: o SNMP utiliza a 161 para consultas e a 162 para notificações.</translation>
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
        <translation>Reduzir</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>Localizar</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Adicionar agente(s) à lista de perfis</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Selecione um perfil de agente válido antes de iniciar uma descoberta</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>Endereço "De"</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>Endereço inválido: %1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>Endereço "Para"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>Versão de IP incompatível</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Versão do endereço IP incompatível: %1 -&gt; %2</translation>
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
        <translation>Endereço IPv4 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>Intervalo de endereços inválido</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>O endereço "Para" tem de ser superior ao endereço "De"</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Endereço IPv6 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>O endereço "Para" tem de ser superior ao endereço "De", com um intervalo não superior a 2^64 endereços</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>Tipo de transporte não suportado</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>Localizar texto</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distinguir maiúsculas de minúsculas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Procurar para &amp;trás</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>Ir para a linha</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>&amp;Linha:</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>&amp;Ir para</translation>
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
        <translation>Introdução</translation>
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
        <translation>Como fazer</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>Resolução de problemas</translation>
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
        <translation>&amp;Configurações</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>Registo de verificação</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Descoberta</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>seg.</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Utilizar pacote de sonda para SNMPv3</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Utilizar definições do perfil de agente SNMP</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>Intervalo de varrimento</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>Endereço de destino</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>Endereço de origem</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>Sub-rede(s) local(ais)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>Redes IP</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>Endereço/Porta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>Pessoa de contacto</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>Localização do sistema</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>Descrição do sistema</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>Abortar</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>Varrer</translation>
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
        <translation>Árvore MIB</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>Definições do agente SNMP</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>Detalhes do objeto</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>Módulo MIB carregado</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>Tempo limite por versão de protocolo</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>Definições do agente de descoberta</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>Tempo de atividade</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Recetor de traps</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Registo de traps</translation>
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
        <translation>Hora</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>Data/hora</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>Tipo de notificação</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>Tipo de mensagem</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>Endereço do agente</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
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
        <translation>So&amp;ndagens</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Novo módulo MIB…</translation>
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
        <translation>Guardar &amp;Como…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>&amp;Acerca do SnmpB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recarregar Índice MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Voltar a ler os caminhos de pesquisa de MIB e reconstruir a árvore MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importar MIBs…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copiar ficheiros MIB do fornecedor para a biblioteca e carregá-los</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Biblioteca de MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>Listar todos os módulos MIB indexados</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Verificar Sintaxe</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>Executar as verificações estruturais e listar todas as ocorrências</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>&amp;Formatar Documento</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Voltar a indentar o módulo conforme a disposição dos RFC</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verificar Sintaxe MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extrair Módulo MIB do RFC…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Perfis de Agente…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Árvore MIB</translation>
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
        <translation>&amp;Descoberta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Recetor de Traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>&amp;Registo</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>E&amp;xpandir Tudo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>&amp;Recolher Tudo</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Atalhos de Teclado</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>Acerca do &amp;Qt</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Perfis &amp;USM de SNMPv3…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>&amp;Agente de Teste SNMP…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>&amp;Recetor de Traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferências…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Ir para a Linha…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>Localizar nos &amp;Resultados…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>Localizar nos Resultados</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>&amp;Localizar…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>&amp;Substituir…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;Seguinte</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>Localizar seguinte</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Múltiplas ligações de variáveis…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Parar walk</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Conteúdo do trap</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Informação do trap</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>Ativar registo da pilha SNMP</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>Níveis de registo</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>Depuração</translation>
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
        <translation>&amp;Operações</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>&amp;Ajuda</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;Ferramentas</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>Novo</translation>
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
        <translation>E&amp;xportar traps…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>Exportar &amp;resultados da consulta…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>S&amp;air</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>Sair</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>Sobre</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>&amp;Monitorizações</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Marcar este OID…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gerir marcadores…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Criar sondagem…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gerir sondagens…</translation>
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
        <translation>Localizar seguinte</translation>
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
        <translation>Inglês</translation>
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
        <translation>Escutar &amp;traps</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>Manual do SnmpB</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>Retroceder</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>Retroceder uma página</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>Avançar</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>Avançar uma página</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>Índice</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="+16" />
        <source>Node</source>
        <translation>Nó</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Scalar</source>
        <translation>Escalar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>Linha</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>Coluna</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>Notificação</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>Grupo de notificações</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>Conformidade</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>Capacidades</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>Identidade do módulo</translation>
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
        <translation>atual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>obsoleto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>obrigatório</translation>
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
        <translation>SnmpB: Abrir ficheiro MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Não é possível abrir o ficheiro %1: %2.
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>Abrir ficheiro</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Guardar ficheiro MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>Erro </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>Aviso </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>Informação </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nível %1), linha %2: [%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Todos os ficheiros (*)</translation>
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
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>&amp;Desfazer</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>&amp;Refazer</translation>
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
        <translation>C&amp;olar</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>Alternar &amp;comentário</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicar linha</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>E&amp;liminar linha</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>Mover linha para &amp;cima</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>Mover linha para &amp;baixo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>&amp;Indentar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>Desin&amp;dentar</translation>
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
        <translation>Aumentar &amp;zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>Reduzir &amp;zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Repor zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Quebra automática de linha</translation>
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
        <translation>Sem título</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [só de leitura]</translation>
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
        <translation>%1 tem alterações não guardadas.

Guardar antes de fechar?</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 é só de leitura.

Guarde, em vez disso, uma cópia na sua coleção de MIB.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>Não é possível guardar o ficheiro %1: %2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>Guardar como…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(nível %1), linha %2: %3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Guarde primeiro o módulo: a verificação lê o ficheiro do disco.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>A iniciar a verificação do MIB…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verificação concluída. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>%n erros</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>%n avisos</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>%n informações</numerusform>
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
        <translation>Lint: sem problemas</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Verificações estruturais: chavetas, cadeias de caracteres, IMPORTS, OIDs pai, valores das palavras-chave. "Verificar MIB" executa o compilador real no ficheiro guardado.</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>%n nota(s) -- prima F7 para as listar.</numerusform>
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
        <translation>Primeiro: linha %1 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>Verificação de sintaxe: não foram encontrados problemas.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Apenas verificações estruturais. "Verificar MIB" compila o ficheiro guardado com net-snmp para obter a resposta definitiva.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1, linha %2: %3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 erros, %2 avisos, %3 informações</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>Abrir ficheiro RFC</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Ficheiros RFC (*.txt);;Todos os ficheiros (*.*)</translation>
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
        <translation>SnmpB: Extrair MIB do RFC</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>Não é possível ler o ficheiro %1: %2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Selecione uma pasta de destino para os módulos MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>Nenhuma pasta selecionada. A cancelar.
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>A pasta não permite escrita a este utilizador. A cancelar.
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A cancelar.
</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>O ficheiro %1 já existe.
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>Substituir</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A ignorar.
</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>Foram extraídos %n módulo(s) MIB. Foram criados os seguintes módulos MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>Linha: %1, Coluna: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>Importar ficheiros MIB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Selecione os ficheiros MIB fornecidos por um fabricante. Cada ficheiro é lido para obter o nome do módulo declarado, copiado para a sua coleção de MIBs (ou utilizado no local onde está), indexado e compilado. As importações em falta são comunicadas antes de qualquer carregamento.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>Adicionar ficheiros…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>Adicionar pasta…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>Onde colocar os ficheiros:</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copiar para a minha coleção de MIBs: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Utilizar os ficheiros no local (adiciona a respetiva pasta ao caminho de pesquisa de MIBs)</translation>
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
        <translation>Adicionar ficheiros MIB</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>Adicionar pasta de MIBs</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>Não é um ficheiro MIB: %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>%n ficheiro(s) selecionado(s)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>%n ficheiro(s) serão ignorados (não são MIBs)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>%n módulo(s) a importar</numerusform>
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
        <translation>ignorado — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 já existe na sua coleção de MIBs.

Substituir?</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>Importar MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>mantida a cópia já existente na coleção (%1)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — não é possível copiar para %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>falhou — não é possível copiar para %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>importado como %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 ficheiro(s) lido(s), %2 módulo(s) importado(s), %3 falha(s), %4 encoberto(s)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 ficheiro(s))</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Encoberto por uma cópia anterior no caminho de pesquisa de MIBs:</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>Importar MIB — Resultado</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>Importações em falta</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Estes módulos são importados mas não estão na biblioteca de MIBs:</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Um módulo que importa um módulo em falta não pode ser compilado. Localize o ficheiro do fornecedor que o define ou ignore isto e carregue o módulo mais tarde.</translation>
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
        <translation>Localizar módulos MIB em falta</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>Filtrar por módulo, ficheiro ou caminho…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>Apenas carregados</translation>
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
        <translation>Revisão</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>Importar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>Adicionar ficheiros MIB à biblioteca</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>Carregar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>Compilar o módulo e carregá-lo novamente a cada arranque</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>Descarregar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>Remover o módulo do conjunto carregado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>Editar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Abrir o ficheiro do módulo no editor de MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>Mostrar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>Mostrar o ficheiro no gestor de ficheiros do sistema</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Mover o ficheiro para o lixo e descarregar o módulo</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>Sombreado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>Não carregado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>Carregado</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>Carregado (dependência)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>Pendente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>Não é um MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>Disponível</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Não está em utilização: o módulo já está definido por %1, que surge antes no caminho de pesquisa de MIB.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 módulos indexados, %2 carregados, %3 com erros</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · %1 sombreados</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · %1 caminhos de MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · coleção: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>Coleção MIB: %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>%1 caminhos de pesquisa de MIB:</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Idioma:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Última revisão:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Tamanho:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Sombreado por:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(não está em utilização)&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Erro:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Não carregado:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Importações em falta: %1. O módulo não pode ser compilado até que estejam na biblioteca; utilize Importar para as adicionar.</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Carregue o módulo para ler a sua DESCRIPTION.</translation>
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
        <translation>O ficheiro já não existe:
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>%n módulo(s) já estão carregados em cada arranque.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1 (necessário para %2)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>Descarregar MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Descarregue primeiro os módulos que o importam.</translation>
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
        <translation>Estes módulos não estão na sua coleção de MIB, por isso os respetivos ficheiros são deixados como estão:

%1

Use Descarregar para parar de compilar um módulo, ou Importar uma cópia -- um ficheiro na sua coleção tem precedência sobre o incluído com o mesmo nome de módulo.</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>Mover %n ficheiro(s) de módulo para o lixo?</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Estes módulos importam o que está a eliminar:
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Não foi possível mover estes ficheiros para o lixo:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>linha %1: %2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERRO(%1) ao carregar %2: %3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>A tentar novamente %n módulo(s) antes dos restantes: o compilador só os lê numa árvore nova.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Nenhum ficheiro nos caminhos de pesquisa de MIB declara %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>O compilador de MIB leu %1 mas não produziu nenhum módulo para ele. Esta MIB pode precisar de uma versão diferente do net-snmp.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 já não está no disco. Remova o módulo ou importe novamente o ficheiro.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Erro: `%1` não pode ser carregado: %2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID desconhecido %1
Tentar carregar o módulo MIB %2 onde este OID está definido?</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Carregamento automático de MIB do SnmpB</translation>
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
        <translation>&lt;b&gt;Sintaxe:&lt;/b&gt;</translation>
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
        <translation>Operação MIB</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Selecione primeiro um objeto na árvore MIB ou uma linha de resultados</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 não cabe num subidentificador de OBJECT IDENTIFIER.</translation>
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
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;AVISO: o objeto não permite escrita!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Abrir ficheiro MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Não é possível abrir o ficheiro %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="+18" />
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+268" />
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location line="-266" />
        <location line="+9" />
        <location line="+9" />
        <source>Prompt for Instance…</source>
        <translation>Pedir instância…</translation>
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
        <translation>Definir…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Multiple Varbinds…</source>
        <translation>Vários varbinds…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>Adicionar às observações</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fixar a instância deste objeto na lista de observação (um escalar é lido num único GET)</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>Editar ficheiro MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>Mostrar ficheiro MIB</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista de árvore reconstruída em %1 ms (%2 módulos compilados em %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>O endereço do agente está vazio. Introduza um endereço IP (por exemplo, 192.0.2.10) ou um nome DNS (por exemplo, switch-01.example.net).</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>"%1" é um nome DNS válido, mas esta máquina não o consegue resolver. Verifique a ortografia ou introduza o endereço numérico (por exemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>O endereço do agente contém um espaço. Um endereço IP ou um nome DNS não pode conter espaços.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>O endereço do agente contém "/". A porta tem o seu próprio campo; remova a "/" e o número a seguir.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>"%1" não é um endereço IPv4 válido: cada uma das quatro partes tem de ser um número entre 0 e 255.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>"%1" não é um endereço IP nem um nome DNS. Um nome DNS é composto por letras, dígitos, hifens e sublinhados, separados por pontos (por exemplo, switch-01.example.net).</translation>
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
        <translation>Copiar o identificador de objeto numérico para a área de transferência</translation>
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
        <translation>Também definido por</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintaxe</translation>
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
        <translation>Acesso</translation>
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
        <translation>Descrição</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>Selecione um objeto na árvore MIB.</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>(nó sem nome)</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — selecione um nó da árvore ou uma linha de resultados, ou introduza um OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>OID sobre o qual operar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>GET à instância no campo OID (Enter)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>Seguinte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>GETNEXT ao OID no campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>GETBULK ao OID no campo</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>Walk a todas as instâncias no OID ou abaixo dele</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>SET…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores com reconhecimento de tipo e enviar um SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostrar a tabela MIB a que pertence este OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>Parar o walk em execução (Esc)</translation>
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
        <translation>&amp;Novo…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>Criar uma nova sondagem</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;Editar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>Editar a sondagem selecionada</translation>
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
        <translation>Executar ou pausar a sondagem selecionada</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Eliminar a sondagem selecionada (Delete)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;Exportar…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Escrever as amostras da sondagem selecionada num ficheiro CSV</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>Nome</translation>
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
        <translation>Séries</translation>
    </message>
    <message>
        <location line="-11" />
        <source>Polls</source>
        <translation>Sondagens</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>Mín.</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>Média</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>Máx.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>Estatísticas da sondagem</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>Nenhuma sondagem definida. Crie uma com Novo.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 sondagens restauradas da sessão anterior.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>Para&amp;r</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>em execução</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>parada</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Ainda não existe nenhum perfil de agente. Crie um em Ferramentas → Perfis de Agente e, em seguida, crie a sondagem.</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Sondagem %1 criada com %2 séries.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e edite-a.</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>Sondagem %1 guardada.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>A sondagem %1 está em execução; o gráfico é preenchido a cada %2 s.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>A sondagem %1 está parada. As suas amostras mantêm-se até a aplicação fechar.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e remova-a.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>Sondagem %1 removida.</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de inicialização no separador Registo.</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>O agente respondeu com um valor que não é um número (%1). Apenas contadores, medidores, inteiros e TimeTicks podem ser representados em gráfico.</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>Total (todas as séries)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>Hora (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>Sondagem</translation>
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
        <translation>%1 ainda não tem amostras. Inicie a sondagem e exporte depois de estar concluída.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>Exportar amostras da sondagem</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Ficheiros CSV (*.csv);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>Não foi possível abrir %1: %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>Foram exportadas %1 amostras para %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>Preferências</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades do transporte&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Ativar Protocolo de Internet v4 (IPv4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Ativar Protocolo de Internet v6 (IPv6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>Carregamento automático de MIB no walk</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>Ativar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>Ativar e pedir confirmação para carregar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>Desativar</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades da árvore de MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>Restaurar predefinições</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>Caminhos de pesquisa de módulos MIB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades dos módulos&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>Adicionar</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriedades das traps&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Portas de escuta de traps</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>Número da porta IPv4</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>Número da porta IPv6</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>Visualização</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostrar nome do agente (resolução DNS)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>Expandir sempre as associações de conteúdo das traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>Árvore de MIB</translation>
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
        <translation>Reinício necessário</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>O protocolo de transporte do SnmpB foi alterado.
Reinicie o SnmpB para que as alterações tenham efeito.</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>Caminhos MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Estes diretórios MIB não são caminhos completos:

%1

Use Adicionar para escolher um diretório ou escreva o caminho completo (por exemplo /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>Adicionar diretório MIB</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Pelo menos um diretório MIB deve permanecer no caminho de pesquisa. Falha ao eliminar.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>A sua coleção MIB. As importações e as gravações do editor ficam aqui, e é sempre a primeira.</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>Aviso do SnmpB</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>É necessário ativar pelo menos um protocolo de transporte.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navegador de MIB SNMP, editor e recetor de traps</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>Ficheiro de módulo MIB para abrir no editor</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>não é possível ler o ficheiro: %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>não é um MIB: o ficheiro é demasiado curto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>não é um MIB: falta "DEFINITIONS ::= BEGIN"</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>falta "%1 DEFINITIONS ::= BEGIN": este não é um módulo MIB.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>O módulo não está terminado: falta "END" no fim do ficheiro.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Uma cadeia de caracteres entre aspas nunca é fechada. Tudo o que vem a seguir é analisado como texto.</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>"}" sem correspondência: não há aqui nenhuma chaveta aberta.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>")" sem correspondência: não há aqui nenhum parêntese aberto.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Este "{" nunca é fechado. A causa habitual é uma atribuição de OID em falta ou uma chaveta isolada numa DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>Este "(" nunca é fechado.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>A cláusula IMPORTS não termina com ";".</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Importações de "%1", que não está na biblioteca MIB. Importe-o ou o módulo não compila.</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" já está definido na linha %2.</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Por convenção, os nomes dos objetos começam com uma letra minúscula.</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Este ficheiro declara %1 cláusulas MODULE-IDENTITY; um módulo tem de ter exatamente uma.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" não está definido neste módulo nem foi importado. Adicione-o à cláusula IMPORTS; caso contrário, o OID não pode ser resolvido.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Este OID ({%1 %2}) já está atribuído na linha %3.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>O OBJECT-TYPE "%1" não tem cláusula SYNTAX.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>O OBJECT-TYPE "%1" não tem cláusula STATUS.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>O OBJECT-TYPE "%1" não tem cláusula de acesso (MAX-ACCESS em SMIv2, ACCESS em SMIv1).</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" não é um valor de acesso. Use um de not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" não é um valor de STATUS. Use current, deprecated ou obsolete.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>Vírgula à direita antes de "}".</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Texto depois de "END". Tudo aqui é ignorado pelo compilador.</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>a porta já está em uso por outro processo</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>a porta requer um privilégio que este utilizador não tem</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>o endereço não é um endereço deste anfitrião</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>a porta requer um privilégio que este utilizador não tem (portas abaixo de 1024)</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>erro de socket %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>Adicionar este OID aos favoritos</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>Nome do favorito</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>Identificador de objeto</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>Perfil do agente</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>Favorito</translation>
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
        <translation>Gerir favoritos</translation>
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
        <translation>Favoritos</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>&amp;Restaurar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Selecionar o agente e o objeto deste favorito na janela principal</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Remover o favorito selecionado da lista</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>Ainda não há favoritos</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>atual</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultados, ou introduza um OID e volte a adicioná-lo aos favoritos.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>O OID está vazio. Selecione um objeto ou introduza um OID e volte a adicioná-lo aos favoritos.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 já está adicionado aos favoritos como "%2" para este agente. Remova esse favorito ou escolha um agente diferente.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>Editar sondagem</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>Criar sondagem</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>Nome da sondagem</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>Intervalo da sondagem em segundos</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>Agentes a sondar</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>Variáveis a sondar</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>Identificador de objeto a adicionar</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>&amp;Adicionar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>Adicionar &amp;atual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Adicionar o OID que a barra de endereço mostra atualmente</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>Iniciar imediatamente</translation>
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
        <translation>&amp;Variáveis</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>O campo OID está vazio. Introduza um OID ou selecione primeiro um objeto na árvore MIB.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 já está na lista de variáveis.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>O nome da sondagem está vazio. Atribua à sondagem um nome que indique o que monitoriza.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Já existe uma sondagem com o nome "%1". Escolha outro nome.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>O intervalo deve estar entre 1 e 3600 segundos.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>A sondagem não tem nenhum agente. Adicione pelo menos um perfil de agente à sondagem.</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>A sondagem não tem nenhuma variável. Adicione pelo menos um OID à sondagem.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 em %2 aparece duas vezes na lista de variáveis. Remova o duplicado.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Não está disponível aqui nenhum armazenamento de credenciais do sistema operativo, pelo que as %1 permanecem no disco como texto simples, legível apenas pela sua conta de utilizador. Um computador com keyring ou keychain armazena-as encriptadas.</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>Não foi possível criar a sessão IPv4.
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Não foi possível criar as sessões IPv4 e IPv6.
%1
A abortar.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>Não foi possível criar a sessão IPv6.
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Não foi possível criar a sessão IPv4.
%1
A abortar.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Não foi possível criar a sessão IPv6.
%1
A abortar.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Nenhum protocolo de transporte está ativado. A abortar.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>O agente rejeitou o pedido</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>O agente rejeitou o pedido: %1</translation>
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
        <translation>Copiar o OID de instância numérico para a área de transferência</translation>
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
        <translation>Instância</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>Também definido por</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Acesso</translation>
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
        <translation>Referência</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Este OID não está definido por nenhum módulo MIB carregado. Carregue o módulo que o declara para ver a sua sintaxe, acesso e descrição.</translation>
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
        <translation>Mostrar bytes em bruto</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostrar os bytes enviados pelo agente como um dump hexadecimal em vez do texto formatado</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>O valor devolvido por este agente, na forma definida pela sua sintaxe</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>Tipo de codificação</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>&amp;Obter</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>Obter &amp;Seguinte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Percorrer subárvore</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>&amp;Vista de tabela</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>&amp;Definir…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>Ler novamente esta instância exata (GET)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Ler a instância seguinte na árvore (GETNEXT)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>Percorrer todas as instâncias neste objeto e nos seus descendentes</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Abrir a tabela MIB a que este objeto pertence</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores adequado ao tipo e enviar um SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>Copiar &amp;Valor</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>Copiar &amp;Linha</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>(sem nome de MIB)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>Objeto não resolvido</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 byte(s)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 caráter(es)</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>Este objeto não faz parte de uma tabela MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>Abrir a tabela a que este objeto pertence</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — Vinculação de variável</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>em bruto: </translation>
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
        <translation>não disponível</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>Instância de índice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>Filtrar resultados por OID, nome ou valor</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>Filtrar resultados</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>Ocultar erros</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Ocultar linhas cujo estado reporta uma exceção (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copiar as linhas selecionadas como texto separado por tabulações (Ctrl+C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>Copiar tudo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>Copiar todas as linhas visíveis, com uma linha de cabeçalho</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>Exportar CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Gravar as linhas visíveis num ficheiro CSV (RFC 4180)</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>Resultado da vista de tabela</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>Ainda não foi executada nenhuma consulta</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%1 de %2 linhas</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>Ficheiros CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>Exportadas %1 linhas para %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>Mostrar detalhes…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk Subtree</source>
        <translation>Percorrer subárvore</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Definir…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>Adicionar às observações</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>Copiar célula</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>Copiar linha</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>Copiar todas as linhas</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>Substituir texto</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>&amp;Substituir:</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;maiúsculas de minúsculas</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Pesquisar para &amp;trás</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>&amp;Substituir</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>Substituir &amp;tudo</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 está fora do intervalo permitido por este tipo (%2). Introduza um valor entre esses limites, ou um valor nomeado.%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> O tipo é %1.</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 é maior do que o TimeTicks pode representar. O contador contém centésimos de segundo, de 0 a 4294967295 -- cerca de 497 dias -- pelo que não é possível definir uma duração maior.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>O hexadecimal deve ter um número par de dígitos após 0x, por exemplo 0x00a1ff. Também é aceite texto simples, que é enviado como os respetivos bytes UTF-8.</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 e %2 designam valores diferentes. Introduza apenas a etiqueta, apenas o número, ou corrija o número entre parênteses.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2. Também é aceite um número simples.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 não é um número não negativo. Os contadores só aumentam: introduza um valor de 0 a 4294967295.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 não é um número inteiro. Introduza um número, ou um valor nomeado no formato "etiqueta (número)".</translation>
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
        <translation>%1 não é um valor de contador de 64 bits. Introduza um número de 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 não é uma duração. Introduza o formato apresentado por esta aplicação (por exemplo "14d 06:56:07.89" ou "7.89") ou o valor bruto em centésimos de segundo.</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 é demasiado elevado. Este formulário aceita números de bit até 1023, e nenhum MIB nomeia bits para além de algumas dezenas; um valor mais longo introduz-se em hexadecimal (por exemplo 0x00a1ff).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 não é um nome de bit deste tipo. Os bits nomeados são: %2. Também são aceites números de bit e hexadecimal 0x.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0); a coluna em bruto de uma linha de resultado tem exatamente este formato.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 não tem quatro bytes. Um endereço IPv4 tem quatro bytes: introduza-o pontuado (192.0.2.10) ou indique exatamente quatro bytes hexadecimais (0x0a171713).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 não é um endereço IPv4. Introduza-o pontuado (por exemplo 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>Esta sintaxe não pode ser definida.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>O OID está vazio. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0), com no máximo 128 arcos.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não é um número. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não cabe num subidentificador sem sinal.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: sob %2, o segundo arco é no máximo 39 (RFC 2578 secção 3.5).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o primeiro arco é no máximo 2 (RFC 2578 secção 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>Não foi possível abandonar os privilégios de root: %1</translation>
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
        <translation>O carregamento inicial de MIB terminou em %1 ms. O separador Registo indica onde cada carregamento gastou o seu tempo (compilação vs. construção da árvore).</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>Explorador de MIB</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>Observações</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>Consultas</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Recetor de traps</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>Descoberta</translation>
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
        <translation>Não é possível guardar as definições: não é possível escrever em %1.

Os perfis, os caminhos das MIB e a disposição da janela serão perdidos quando o SnmpB sair. Corrija as permissões dessa pasta ou aponte XDG_CONFIG_HOME para uma pasta de que seja proprietário.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>O agente do marcador "%1" já não existe; o agente atualmente selecionado continua a ser utilizado. Volte a adicionar o perfil ou edite o marcador.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>O OID marcado %1 não resolve para um objeto nos módulos MIB carregados. Carregue o respetivo módulo ou verifique o marcador.</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navegador de MIB SNMP, editor de MIB e recetor de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Direitos de autor&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autor original)&lt;br&gt;Página do projeto: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Projeto original: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Normas implementadas&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Privacidade USM — AES, RFC 3826&lt;br&gt;Autenticação USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;O VACM (RFC 3415) é um modelo de controlo de acesso do lado do agente e não é implementado por uma aplicação de gestão.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Compilado com&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — compilador de MIB&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licença&lt;/b&gt;&lt;br&gt;Este programa é software livre: pode redistribuí-lo e/ou modificá-lo nos termos da Licença Pública Geral GNU, tal como publicada pela Free Software Foundation, na versão 2 da Licença ou (à sua escolha) qualquer versão posterior.&lt;br&gt;Este programa é distribuído com a esperança de que seja útil, mas SEM QUALQUER GARANTIA; sem mesmo a garantia implícita de COMERCIALIZAÇÃO ou ADEQUAÇÃO A UM DETERMINADO FIM. Consulte a Licença Pública Geral GNU para obter mais detalhes: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Código-fonte&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>Acerca do SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>A alteração de idioma tem efeito depois de reiniciar a aplicação.</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Mudar o idioma da interface para %1? A aplicação será reiniciada.</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>Agente de teste do SnmpB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>Linhas da tabela</translation>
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
        <translation>Atraso mínimo antes de cada resposta</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>Atraso máximo antes de cada resposta</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Limite da resposta GETBULK (varbinds)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>Escutar em UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>Escutar em TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>Transportes</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>Comunidade</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>nunca</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>Descartar cada N-ésimo pedido</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>Enviar apenas metade de cada resposta</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>Falhas</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Fechar esta janela interrompe o agente e liberta as portas.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Não está à escuta: a comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Não está à escuta: a comunidade ocupa %1 bytes na rede, acima dos 255 da RFC 3584 (os caracteres não ASCII contam mais de um byte cada).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Não é possível escutar em udp:%1: %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Não é possível escutar em tcp:%1: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Pedidos: %1, respondidos: %2, descartados: %3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Pedido %1: datagrama não descodificável, descartado</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Pedido %1: PDU não descodificável, descartado</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>Pedido %1: recusado (%2, comunidade diferente), descartado</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Pedido %1: tipo de PDU %2 não suportado, descartado</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>Pedido %1: não foi possível codificar a resposta</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Pedido %1: %2 respondido (%3 varbinds), %4 resposta(s) até agora</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>Pedido %1: descartado de propósito</translation>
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
        <translation>Não é possível escutar em tls:%1: a porta está a ser utilizada pelo serviço de escuta TCP</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>Conjunto de CA do cliente</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>Conjunto de CA do cliente (PEM)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>Frase-passe da chave</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Escutar em TLS (SNMP sobre TLS)</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>A escutar em %1, comunidade &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Conjunto de CA em PEM utilizado para verificar certificados de cliente</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>Ficheiro de certificado PEM</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>Ficheiro de chave privada PEM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>Exigir um certificado de cliente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>Certificado do servidor</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>Certificado do servidor (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>Chave do servidor</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>Chave privada do servidor (PEM)</translation>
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
        <translation>Ligação TLS de %1:%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>TLS à escuta na porta %1</translation>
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
        <translation>é necessário um conjunto de CA do cliente para verificar certificados de cliente</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>não é possível ler o ficheiro de certificado</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>o certificado não é um certificado PEM válido</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>o ficheiro de CA do cliente não contém certificados PEM</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>não é possível ler o ficheiro de CA do cliente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>não é possível ler o ficheiro de chave</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>a chave não é uma chave PEM legível (frase-passe incorreta?)</translation>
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
        <translation>porta TLS %1: TCP e TLS baseiam-se ambos em TCP e não podem partilhar esta porta; atribua outra porta a um deles</translation>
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
        <translation>Gráfico de sondagem</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Ainda não há amostras. O gráfico preenche-se à medida que a sondagem decorre.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 não está definido.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 tem de ser um caminho absoluto: %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 não pode conter "..": %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 não existe: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 não é um diretório: %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 não é um ficheiro: %2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>não é possível ler o certificado: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>não é um certificado PEM: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>não é possível ler a chave privada: %1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>O nome de segurança TLS está vazio. O agente deriva-o do certificado do cliente e o controlo de acesso é verificado com base nele.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Versão mínima de TLS não suportada.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>A chave privada não corresponde ao certificado: %1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>O certificado do cliente ainda não é válido: %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>O certificado do cliente expirou: %1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>Não é possível alocar o armazém de certificados de confiança.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>O armazém de certificados de confiança não contém certificados de CA utilizáveis (para um diretório, execute c_rehash): %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>A impressão digital fixada tem de ser um resumo SHA-256 (64 dígitos hexadecimais).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Registo de traps (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>Exportar todas as traps…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>Exportar as traps selecionadas…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>Limpar registo</translation>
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
        <translation>Não há traps para exportar.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>Ficheiro CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>Ficheiro JSON (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>Não é possível escrever %1: %2</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Referência:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Descrição:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>Comunidade: %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>Ligações (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>Não é possível escutar em %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Perfis USM SNMPv3</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>Nenhum</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>Protocolo de privacidade</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>Palavra-passe de autenticação</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>Protocolo de autenticação</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>Palavra-passe de privacidade</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>Utilizador</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>Nome de utilizador de segurança</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>A frase-passe tem menos de 8 octetos (o mínimo da RFC 3414; é localizada a partir dos seus bytes UTF-8, e cada carácter não ASCII conta como mais de um byte).</translation>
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
        <translation>&amp;Novo perfil USM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Eliminar perfil USM</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>Utilizadores USM</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os utilizadores USM: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o chaveiro está bloqueado. Nada foi escrito; os utilizadores no disco permanecem inalterados.</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>Múltiplas ligações de variáveis</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>Operação de ligação</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>Operação SNMP</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>&amp;Novo</translation>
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
        <translation>Eliminar &amp;Tudo</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>Mover para &amp;Cima</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>Mover para &amp;Baixo</translation>
    </message>
    <message>
        <location line="+34" />
        <source>&amp;Get</source>
        <translation>&amp;Obter</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Next</source>
        <translation>Obter &amp;Seguinte</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Bulk</source>
        <translation>Obter em &amp;Massa</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Set</source>
        <translation>&amp;Definir</translation>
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
        <translation>Sintaxe</translation>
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
        <translation>Novo VarBind</translation>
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
        <translation>Selecione uma única associação de variável</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>alterado</translation>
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
        <translation>Alterado</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>Adicionar atual</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fixar o OID atualmente apresentado na barra de endereço</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>Adicionar observação</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Remover a observação selecionada (Delete)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>Remover observação</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Consultar todas as observações no agente atualmente selecionado</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>Atualizar observações</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>Observações</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Ainda não há observações fixadas. Adicione uma a partir da barra de endereço.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>%1 observações restauradas da sessão anterior.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultado, ou introduza um OID e volte a adicionar a observação.</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 já está fixado. Uma observação responde a uma pergunta uma vez, não duas.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>%1 fixado. Prima Atualizar para o consultar.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Nada para atualizar. Adicione primeiro uma monitorização.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de inicialização no separador Registo e volte a atualizar.</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 respondeu</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 falhou</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 mudou</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 não consultado: o pedido falhou e as restantes monitorizações vão para o mesmo agente.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>Atualizadas %1 monitorizações: %2.</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Nenhuma monitorização selecionada. Clique ou navegue com as setas até uma linha e remova-a.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>Removida a monitorização de %1.</translation>
    </message>
</context>
</TS>