<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="pt_PT">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="255"/>
        <location filename="../agent.cpp" line="256"/>
        <source>not listening</source>
        <translation>não está à escuta</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="257"/>
        <source>reception disabled: %1</source>
        <translation>receção desativada: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="259"/>
        <source>listening on %1</source>
        <translation>à escuta em %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="280"/>
        <location filename="../agent.cpp" line="281"/>
        <source>Rejected</source>
        <translation>Rejeitado</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="282"/>
        <source>Unknown</source>
        <translation>Desconhecido</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="293"/>
        <source>Notification rejected: %1</source>
        <translation>Notificação rejeitada: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="392"/>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Não foi possível ler o contador de arranque do engine SNMPv3 de %1:
%2.

Os pedidos SNMPv3 continuam a funcionar; o contador começa em zero, pelo que um agente que se lembre deste cliente pode responder NotInTimeWindow até que o agente o volte a aprender.</translation>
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
        <translation>Não foi possível escrever o contador de arranque do engine SNMPv3 em %1:
%2.

Corrija as permissões desse diretório. Sem o contador, um agente pode rejeitar os pedidos deste cliente como replays após um reinício.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="424"/>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Não foi possível criar o modelo de processamento de mensagens SNMPv3: %1.

O SNMPv1 e o v2c não são afetados; os pedidos SNMPv3 falharão até isto ser corrigido.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="449"/>
        <location filename="../agent.cpp" line="463"/>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Não foi possível carregar o ficheiro de utilizadores USM %1 (%2). Os pedidos SNMPv3 falharão com Unknown SecurityName até os utilizadores serem introduzidos novamente.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="807"/>
        <location filename="../agent.cpp" line="2084"/>
        <location filename="../agent.cpp" line="2319"/>
        <source>The OID of this request is not valid: %1</source>
        <translation>O OID deste pedido não é válido: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="817"/>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>O perfil TLS &quot;%1&quot; requer SNMPv3 (TSM). Selecione SNMPv3 para este agente.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="852"/>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>As definições TLS do perfil &quot;%1&quot; não podem ser utilizadas: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="969"/>
        <source>Could not send the %1 request: %2</source>
        <translation>Não foi possível enviar o pedido %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1856"/>
        <location filename="../agent.cpp" line="2113"/>
        <source>Query started</source>
        <translation>Consulta iniciada</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1894"/>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Concluído: 1 pedido(s), 1 objeto(s) — um único objeto sem nada abaixo dele, pelo que foi usado GET.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1453"/>
        <source>The response contained no variable bindings</source>
        <translation>A resposta não continha vinculações de variáveis</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1666"/>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID não crescente: o walk parou em %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1708"/>
        <location filename="../agent.cpp" line="2512"/>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Parado após %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1710"/>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Concluído: %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="714"/>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>O pedido não foi construído: o perfil de agente atual não pode ser utilizado (consulte a mensagem que acaba de ser apresentada).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="736"/>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>O perfil de agente &quot;%1&quot; já não existe. Volte a adicioná-lo ou remova esta série da sondagem.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="882"/>
        <source>The agent did not answer: %1</source>
        <translation>O agente não respondeu: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="896"/>
        <source>The agent refused the request: %1</source>
        <translation>O agente recusou o pedido: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="919"/>
        <source>End of MIB View</source>
        <translation>Fim da vista MIB</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1104"/>
        <source>INFORM not answered: %1</source>
        <translation>INFORM sem resposta: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1797"/>
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/s, %5 s</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1804"/>
        <source> - large result, Esc stops it</source>
        <translation> - resultado extenso, Esc para interrompere</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2526"/>
        <location filename="../agent.cpp" line="3140"/>
        <source>Could not open %1: %2</source>
        <translation>Não foi possível abrir %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2775"/>
        <source>Could not read the table: could not send %1</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3057"/>
        <source>Collecting</source>
        <translation>A recolher</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3058"/>
        <source>rows</source>
        <translation>linhas</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3092"/>
        <location filename="../agent.cpp" line="3128"/>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Parado após %1 pedido(s), %2 linha(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1299"/>
        <location filename="../agent.cpp" line="1311"/>
        <location filename="../agent.cpp" line="1334"/>
        <source>Loading %1…</source>
        <translation>A carregar %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1408"/>
        <location filename="../agent.cpp" line="2744"/>
        <source>Transport error: %1</source>
        <translation>Erro de transporte: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1587"/>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>nada em %1 ou abaixo deste; o próximo objeto do agente é %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1617"/>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 é o nó de um escalar; a respetiva instância é %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1621"/>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 é um nó do tipo %2, não uma instância; utilize Get Next, Bulk ou Walk para atingir as instâncias abaixo dele</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1626"/>
        <source>table</source>
        <translation>tabela</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1628"/>
        <source>table column</source>
        <translation>coluna da tabela</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1629"/>
        <source>group</source>
        <translation>grupo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1676"/>
        <source>Walking</source>
        <translation>A percorrer</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1677"/>
        <source>objects</source>
        <translation>objetos</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1699"/>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Concluído: 0 objeto(s): o agente não devolveu nada em %1 ou abaixo deste.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1701"/>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Concluído: 0 objeto(s): %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1717"/>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID(s) duplicado(s) consolidado(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1521"/>
        <source>Set finished: %1 object(s)</source>
        <translation>Set concluído: %1 objeto(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1523"/>
        <source>Set failed: %1</source>
        <translation>Set falhou: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2592"/>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>A abortar: a seleção não é uma tabela nem uma linha</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2607"/>
        <source>Aborting: the table has no row</source>
        <translation>A abortar: a tabela não tem nenhuma linha</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2649"/>
        <source>Instance</source>
        <translation>Instância</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2658"/>
        <source>Collecting table objects…</source>
        <translation>A recolher objetos da tabela…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2884"/>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID não está a aumentar: o agente devolveu %1 novamente</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2978"/>
        <location filename="../agent.cpp" line="3014"/>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2963"/>
        <source>Could not read the table: %1</source>
        <translation>Não foi possível ler a tabela: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1393"/>
        <location filename="../agent.cpp" line="2735"/>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Tempo limite: sem resposta de %1 após %2s x %3 tentativas</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1412"/>
        <location filename="../agent.cpp" line="2746"/>
        <source>No response received: %1</source>
        <translation>Nenhuma resposta recebida: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3086"/>
        <source>Finished: %1 row(s)</source>
        <translation>Concluído: %1 linha(s)</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3171"/>
        <source>Could not send the group locator request</source>
        <translation>Não foi possível enviar o pedido de localização de grupo</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3227"/>
        <source>Select the table instance to query</source>
        <translation>Selecione a instância da tabela a consultar</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3350"/>
        <source>Type the table instance to query</source>
        <translation>Introduza a instância da tabela a consultar</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3357"/>
        <source>Type an Instance</source>
        <translation>Introduza uma instância</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="913"/>
        <location filename="../agent.cpp" line="1508"/>
        <location filename="../agent.cpp" line="1599"/>
        <source>No Such Object</source>
        <translation>Objeto inexistente</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="916"/>
        <location filename="../agent.cpp" line="1510"/>
        <location filename="../agent.cpp" line="1601"/>
        <source>No Such Instance</source>
        <translation>Instância inexistente</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3234"/>
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2294"/>
        <source>Another operation is already running.</source>
        <translation>Já existe outra operação em curso.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2360"/>
        <location filename="../agent.cpp" line="2400"/>
        <source>Snapshot stopped.</source>
        <translation>Instantâneo interrompido.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2407"/>
        <source>Snapshot failed.</source>
        <translation>Falha ao criar instantâneo.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2559"/>
        <source>Could not send to %1: %2</source>
        <translation>Não foi possível enviar para %1: %2</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94"/>
        <source>Profile</source>
        <translation>Perfil</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115"/>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136"/>
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP de destino</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157"/>
        <source>Address/hostname</source>
        <translation>Endereço/nome do anfitrião</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182"/>
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231"/>
        <source>Timeout and Retries</source>
        <translation>Tempo limite e tentativas</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252"/>
        <location filename="../agentsimulator.cpp" line="429"/>
        <source>Timeout (sec)</source>
        <translation>Tempo limite (s)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263"/>
        <location filename="../agentsimulator.cpp" line="435"/>
        <source>Retries</source>
        <translation>Tentativas</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303"/>
        <source>Select the SNMP version to use</source>
        <translation>Selecione a versão SNMP a utilizar</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306"/>
        <source>Supported SNMP Version</source>
        <translation>Versão SNMP suportada</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424"/>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>As strings de comunidade específicas para SNMPv1/v2c podem ser introduzidas aqui</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427"/>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Comunidades</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="461"/>
        <source>Read community</source>
        <translation>Comunidade de leitura</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="485"/>
        <source>Write community</source>
        <translation>Comunidade de escrita</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22"/>
        <source>SNMP Agent Profiles</source>
        <translation>Perfis de agente SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193"/>
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196"/>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>O UDP é a predefinição do SNMP. O TCP é o RFC 3430, para agentes que não aceitam datagramas (ou que uma firewall só deixa passar como fluxo).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206"/>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) ou TLS sobre TCP (RFC 6353). O TLS exige SNMPv3 com o Transport Security Model (TSM); os campos de utilizador USM não se aplicam.</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades gerais&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="448"/>
        <source>The community string for GET, GETNEXT, GETBULK and WALK requests. Most agents ship with &quot;public&quot; as their read community.</source>
        <translation>A cadeia de community para pedidos GET, GETNEXT, GETBULK e WALK. A maioria dos agentes vem com &quot;public&quot; como community de leitura.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="472"/>
        <source>The community string for SET requests. Devices commonly separate it from the read community; the usual default is &quot;private&quot;. A SET sent with the read community is silently dropped by most agents and shows up as a timeout.</source>
        <translation>A cadeia de community para pedidos SET. Os dispositivos costumam separá-la da community de leitura; o valor habitual é &quot;private&quot;. Um SET com a community de leitura é descartado silenciosamente pela maioria dos agentes e manifesta-se como um timeout.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="499"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades de SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="554"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do GETBULK&lt;/span&gt;</translation>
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
        <translation>Não repetidos</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="612"/>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Máximo de repetições</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="657"/>
        <source>SNMPv3 context</source>
        <translation>Contexto SNMPv3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="688"/>
        <source>Context Name</source>
        <translation>Nome do contexto</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="699"/>
        <source>Context Engine ID</source>
        <translation>Engine ID do contexto</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="716"/>
        <source>SNMPv3 user (USM)</source>
        <translation>Utilizador SNMPv3 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="737"/>
        <source>Security Level</source>
        <translation>Nível de segurança</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="748"/>
        <source>Security Name</source>
        <translation>Nome de segurança</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades de SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="826"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades de TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="833"/>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>O TLS é SNMPv3 com o Transport Security Model (RFC 5591): o certificado prova a identidade, pelo que não é utilizado qualquer utilizador USM. O nome de segurança abaixo tem de corresponder ao que o agente obtém deste certificado de cliente (net-snmp: certSecName; SNMP4J: o mapeamento do certificado). Os caminhos têm de ser absolutos.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="843"/>
        <source>Client certificate</source>
        <translation>Certificado do cliente</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="864"/>
        <source>Certificate (PEM)</source>
        <translation>Certificado (PEM)</translation>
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
        <translation>Escolher o ficheiro de certificado TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="890"/>
        <source>Private key (PEM)</source>
        <translation>Chave privada (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="906"/>
        <location filename="../agentprofile.ui" line="909"/>
        <source>Choose the TLS private key file</source>
        <translation>Escolher o ficheiro da chave privada TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="916"/>
        <source>Key passphrase</source>
        <translation>Palavra-passe da chave</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="933"/>
        <source>Trust store (CA)</source>
        <translation>Armazenamento de confiança (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="949"/>
        <location filename="../agentprofile.ui" line="952"/>
        <source>Choose the TLS trust store (CA) file</source>
        <translation>Escolher o ficheiro do armazenamento de confiança (CA) TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="959"/>
        <source>Security name (TSM)</source>
        <translation>Nome de segurança (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="979"/>
        <source>Server verification</source>
        <translation>Verificação do servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1000"/>
        <source>Expected server identity</source>
        <translation>Identidade esperada do servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1010"/>
        <source>profile address when empty</source>
        <translation>endereço do perfil quando vazio</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1020"/>
        <source>Minimum TLS version</source>
        <translation>Versão mínima de TLS</translation>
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
        <translation>Verificar a identidade do certificado do servidor</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1054"/>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Impressão digital SHA-256 fixada</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1064"/>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opcional; AA:BB:… ou 64 dígitos hexadecimais</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1112"/>
        <location filename="../agentprofile.cpp" line="1137"/>
        <location filename="../agentprofile.cpp" line="1170"/>
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1113"/>
        <location filename="../agentprofile.cpp" line="1138"/>
        <location filename="../agentprofile.cpp" line="1171"/>
        <source>At least one protocol must be selected
</source>
        <translation>É necessário selecionar pelo menos um protocolo
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1492"/>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>A comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255 octetos).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1495"/>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>A comunidade excede 255 bytes na transmissão (limite da RFC 3584; os caracteres não ASCII contam mais de um byte cada).</translation>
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
        <translation>O engine ID de contexto deve ter um número par de dígitos hexadecimais (por exemplo 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1615"/>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>O engine ID de contexto descodifica para %1 octetos, mas a RFC 3411 limita o snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="226"/>
        <source>&amp;New agent profile</source>
        <translation>&amp;Novo perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="229"/>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Eliminar perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="256"/>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net); separate multiple addresses with commas for an address group</source>
        <translation>Endereço IP, literal IPv6 ([::1]) ou nome DNS (switch-01.example.net); separe vários endereços com vírgulas para um grupo de endereços</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="464"/>
        <source>agent profiles</source>
        <translation>perfis de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="474"/>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os perfis de agente: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o porta-chaves está bloqueado. Nada foi escrito; os perfis no disco permanecem inalterados.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="537"/>
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="547"/>
        <source>TLS profile</source>
        <translation>Perfil TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="548"/>
        <location filename="../agentprofile.cpp" line="1040"/>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>O perfil &quot;%1&quot; ainda não pode ser utilizado:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="772"/>
        <source>Select the TLS client certificate</source>
        <translation>Selecionar o certificado de cliente TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="773"/>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt *.cer);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="780"/>
        <source>Select the TLS client private key</source>
        <translation>Selecionar a chave privada do cliente TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="781"/>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.key);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="788"/>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Selecionar o armazenamento de confiança TLS (um ficheiro de CA ou introduza um diretório)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="789"/>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="794"/>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1025"/>
        <source>(unnamed profile)</source>
        <translation>(perfil sem nome)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1048"/>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>O perfil &quot;%1&quot; tem uma porta inválida &quot;%2&quot;.

Uma porta é um número entre 1 e 65535: o SNMP usa 161 para consultas e 162 para notificações.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="113"/>
        <source>SnmpB Agent Simulator</source>
        <translation>Simulador de agente SnmpB</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="121"/>
        <source>Table rows</source>
        <translation>Linhas da tabela</translation>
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
        <translation>Limite de resposta GETBULK (varbinds)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="167"/>
        <source>Listen on UDP</source>
        <translation>Escutar em UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="169"/>
        <source>Listen on TCP</source>
        <translation>Escutar em TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="171"/>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Escutar em TLS (SNMP sobre TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="183"/>
        <source>Transports</source>
        <translation>Transportes</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="190"/>
        <source>TLS port</source>
        <translation>Porta TLS</translation>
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
        <translation>Ficheiro de certificado PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206"/>
        <source>Server certificate (PEM)</source>
        <translation>Certificado do servidor (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211"/>
        <source>Server certificate</source>
        <translation>Certificado do servidor</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215"/>
        <source>PEM private key file</source>
        <translation>Ficheiro de chave privada PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="220"/>
        <source>Server private key (PEM)</source>
        <translation>Chave privada do servidor (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="225"/>
        <source>Server key</source>
        <translation>Chave do servidor</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226"/>
        <source>Key passphrase</source>
        <translation>Frase-passe da chave</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="230"/>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Pacote de CA PEM utilizado para verificar certificados de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="236"/>
        <source>Client CA bundle (PEM)</source>
        <translation>Pacote de CA do cliente (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="241"/>
        <source>Client CA bundle</source>
        <translation>Pacote de CA do cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="243"/>
        <source>Require a client certificate</source>
        <translation>Exigir certificado de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="247"/>
        <location filename="../agentsimulator.cpp" line="395"/>
        <source>Community</source>
        <translation>Comunidade</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="276"/>
        <location filename="../agentsimulator.cpp" line="472"/>
        <source>never</source>
        <translation>nunca</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="277"/>
        <source>Drop every Nth request</source>
        <translation>Descartar cada enésimo pedido</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278"/>
        <source>Send only half of each answer</source>
        <translation>Enviar apenas metade de cada resposta</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="287"/>
        <source>Trap hooks</source>
        <translation>Ganchos de trap</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="280"/>
        <source>Trap on GET</source>
        <translation>Trap em GET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="281"/>
        <source>Trap on SET</source>
        <translation>Trap em SET</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1134"/>
        <source>Hook: trap on %1 sent</source>
        <translation>Gancho: trap em %1 enviado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1109"/>
        <location filename="../agentsimulator.cpp" line="1118"/>
        <location filename="../agentsimulator.cpp" line="1125"/>
        <location filename="../agentsimulator.cpp" line="1131"/>
        <source>Hook: trap on %1 failed: %2</source>
        <translation>Gancho: trap em %1 falhou: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="279"/>
        <source>Faults</source>
        <translation>Falhas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="302"/>
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="309"/>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Fechar esta janela interrompe o agente e liberta as portas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="370"/>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="397"/>
        <source>USM user</source>
        <translation>Utilizador USM</translation>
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
        <translation>Nível de segurança</translation>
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
        <translation>Personalizado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="411"/>
        <source>Notification</source>
        <translation>Notificação</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="413"/>
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>OID numérico pontuado, ou um nome das MIBs carregadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="415"/>
        <source>Trap OID</source>
        <translation>OID de trap</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="418"/>
        <source>Specific code (v1 custom)</source>
        <translation>Código específico (personalizado v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="420"/>
        <source>empty: the library&apos;s default enterprise</source>
        <translation>vazio: a empresa predefinida da biblioteca</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="422"/>
        <source>Enterprise OID (v1)</source>
        <translation>OID da empresa (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="423"/>
        <source>Request acknowledgement (inform)</source>
        <translation>Confirmação de pedido (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="442"/>
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>Um varbind por linha, OID=tipo:valor. Tipos: i inteiro, u sem sinal, s cadeia, x hex, d hex decimal, o identificador de objeto, t timeticks, a endereço, b bits, U counter64. O OID é numérico ou um nome das MIBs carregadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="447"/>
        <source>Payload varbinds</source>
        <translation>Varbinds de payload</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="451"/>
        <source>Count</source>
        <translation>Contagem</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="137"/>
        <location filename="../agentsimulator.cpp" line="466"/>
        <source>to</source>
        <translation>a</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="139"/>
        <source>Answer delay range</source>
        <translation>Intervalo de atraso das respostas</translation>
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
        <translation>Portas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="181"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="207"/>
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Certificados (*.pem *.crt *.cer);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221"/>
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Chaves privadas (*.pem *.key);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="237"/>
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Pacotes de certificados (*.pem *.crt *.cer);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="359"/>
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="364"/>
        <source>Destination</source>
        <translation>Destino</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="468"/>
        <source>Notification delay range</source>
        <translation>Intervalo de atraso das notificações</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="473"/>
        <source>Drop every Nth notification</source>
        <translation>Descartar uma em cada N notificações</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="474"/>
        <location filename="../agentsimulator.cpp" line="1374"/>
        <location filename="../agentsimulator.cpp" line="1460"/>
        <source>Send</source>
        <translation>Enviar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="479"/>
        <source>Sends traps</source>
        <translation>Envia traps</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="537"/>
        <source>Answers queries</source>
        <translation>Responde a consultas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="626"/>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Não está a escutar: a comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="634"/>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Não está a escutar: a comunidade ocupa %1 bytes na rede, acima dos 255 da RFC 3584 (os caracteres não ASCII contam mais de um byte cada).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="696"/>
        <source>udp port %1</source>
        <translation>porta udp %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="697"/>
        <source>udp port %1: %2</source>
        <translation>porta udp %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="701"/>
        <source>tcp port %1</source>
        <translation>porta tcp %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702"/>
        <source>tcp port %1: %2</source>
        <translation>porta tcp %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="707"/>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>porta tls %1: o TCP e o TLS baseiam-se ambos em TCP e não podem partilhar esta porta; atribua outra porta a um deles</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="712"/>
        <source>tls port %1</source>
        <translation>porta tls %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="713"/>
        <source>tls port %1: %2</source>
        <translation>porta tls %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="718"/>
        <source>udp6 port %1</source>
        <translation>porta udp6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="719"/>
        <source>udp6 port %1: %2</source>
        <translation>porta udp6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="723"/>
        <source>tcp6 port %1</source>
        <translation>porta tcp6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="724"/>
        <source>tcp6 port %1: %2</source>
        <translation>porta tcp6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="732"/>
        <source>tls6 port %1</source>
        <translation>porta tls6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="733"/>
        <source>tls6 port %1: %2</source>
        <translation>porta tls6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="742"/>
        <source>Not listening: no transport is enabled.</source>
        <translation>Não está a escutar: não está ativado nenhum transporte.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="756"/>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>A escutar em %1, comunidade &quot;%2&quot;</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="761"/>
        <source>Listening on %1</source>
        <translation>A escutar em %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="763"/>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Não é possível escutar em udp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="766"/>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Não é possível escutar em tcp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="769"/>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Não é possível escutar em tls:%1: a porta está a ser utilizada pelo serviço de escuta TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="804"/>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Não está a escutar: a caixa de diálogo está fechada; as portas foram libertadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="825"/>
        <source>certificate file not readable</source>
        <translation>ficheiro de certificado ilegível</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="828"/>
        <source>certificate is not a valid PEM certificate</source>
        <translation>o certificado não é um certificado PEM válido</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="832"/>
        <source>key file not readable</source>
        <translation>ficheiro de chave ilegível</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="844"/>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>a chave não é uma chave PEM legível (palavra-passe errada?)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="854"/>
        <source>client CA file not readable</source>
        <translation>ficheiro da CA de cliente ilegível</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="857"/>
        <source>client CA file holds no PEM certificates</source>
        <translation>o ficheiro da CA de cliente não contém certificados PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="867"/>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>é necessário um conjunto de CA de cliente para verificar os certificados de cliente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="875"/>
        <source>TLS listening on port %1</source>
        <translation>TLS a escutar na porta %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="896"/>
        <source>TLS connection from %1:%2</source>
        <translation>Ligação TLS de %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="906"/>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="939"/>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Pedidos: %1, respondidos: %2, descartados: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1007"/>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: cabeçalho BER malformado, ligação fechada</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1009"/>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: não é uma mensagem SNMP (etiqueta %1, comprimento %2), ligação fechada</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1213"/>
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>O OID do trap %1 não está no formato numérico pontuado nem é um nome nas MIBs carregadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1223"/>
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>O OID da empresa %1 não está no formato numérico pontuado nem é um nome nas MIBs carregadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1246"/>
        <source>The USM user %1 is not in the application&apos;s user table (USM Profiles).</source>
        <translation>O utilizador USM %1 não está na tabela de utilizadores da aplicação (Perfis USM).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1287"/>
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>A linha de payload %1 não é OID=tipo:valor.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1297"/>
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>O OID de payload %1 não está no formato numérico pontuado nem é um nome nas MIBs carregadas.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1354"/>
        <source>Inform request %1 acknowledged</source>
        <translation>Pedido Inform %1 confirmado</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1357"/>
        <source>Inform request %1 timed out</source>
        <translation>Pedido Inform %1 expirou</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1360"/>
        <source>Inform request %1 could not be sent</source>
        <translation>Não foi possível enviar o pedido Inform %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1383"/>
        <source>Cannot send: %1</source>
        <translation>Não é possível enviar: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1391"/>
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1401"/>
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Rajada concluída: %1 enviados, %2 descartados de %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1412"/>
        <source>Notification %1: dropped on purpose</source>
        <translation>Notificação %1: descartada intencionalmente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1425"/>
        <source>Notification %1: could not be built: %2</source>
        <translation>Notificação %1: não foi possível criar: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1427"/>
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Rajada abortada após %1 enviados, %2 descartados</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1434"/>
        <source>Notification %1: send failed: %2</source>
        <translation>Notificação %1: falha no envio: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1440"/>
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Notificação %1 de %2: %3 enviada para %4:%5</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="112"/>
        <source>SNMP Trap Sender</source>
        <translation>Emissor de traps SNMP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386"/>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Saved presets</source>
        <translation>Predefinições guardadas</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="372"/>
        <source>Saved presets do not store the community or passphrases.</source>
        <translation>As predefinições guardadas não guardam a community nem as frases-passe.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Preset name</source>
        <translation>Nome da predefinição</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="313"/>
        <source>Run Scenario…</source>
        <translation>Executar cenário…</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316"/>
        <source>Run a deterministic simulator scenario JSON</source>
        <translation>Executar um cenário JSON determinístico do simulador</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319"/>
        <source>Select Simulator Scenario</source>
        <translation>Selecionar cenário do simulador</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320"/>
        <source>Scenario JSON (*.json)</source>
        <translation>Cenário JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323"/>
        <source>Running scenario %1</source>
        <translation>A executar cenário %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="331"/>
        <source>Could not start scenario: %1</source>
        <translation>Não foi possível iniciar o cenário: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339"/>
        <source>Scenario timed out.</source>
        <translation>O cenário excedeu o tempo limite.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="345"/>
        <source>Scenario finished with status %1</source>
        <translation>Cenário concluído com estado %1</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="107"/>
        <source>Expand</source>
        <translation>Expandir</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="110"/>
        <source>Collapse</source>
        <translation>Recolher</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="113"/>
        <source>Find</source>
        <translation>Localizar</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="469"/>
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="503"/>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Adicionar agente(s) à lista de perfis</translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1325"/>
        <source>Aborted: %n device(s) found</source>
        <translation>
            <numerusform>Abortado: %n dispositivo encontrado</numerusform>
            <numerusform>Abortado: %n dispositivos encontrados</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1326"/>
        <source>Finished: %n device(s) found</source>
        <translation>
            <numerusform>Concluído: %n dispositivo encontrado</numerusform>
            <numerusform>Concluído: %n dispositivos encontrados</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1328"/>
        <source>; %1 of %2 passes not sent (see Log)</source>
        <translation>; %1 de %2 passagens não enviadas (ver Registo)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1342"/>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1423"/>
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1424"/>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Selecione um perfil de agente válido antes de iniciar uma descoberta</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1473"/>
        <source>&quot;From&quot; address</source>
        <translation>Endereço &quot;De&quot;</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1474"/>
        <location filename="../discovery.cpp" line="1487"/>
        <source>Invalid Address: %1</source>
        <translation>Endereço inválido: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1486"/>
        <source>&quot;To&quot; address</source>
        <translation>Endereço &quot;Para&quot;</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1501"/>
        <source>IP version mismatch</source>
        <translation>Versão de IP incompatível</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1502"/>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Versão do endereço IP incompatível: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1515"/>
        <location filename="../discovery.cpp" line="1541"/>
        <source>IP transport</source>
        <translation>Transporte IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1516"/>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Endereço IPv4 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1530"/>
        <location filename="../discovery.cpp" line="1568"/>
        <source>Invalid address range</source>
        <translation>Intervalo de endereços inválido</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1531"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>O &apos;endereço Para&apos; deve ser superior ao &apos;endereço De&apos;</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1542"/>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Endereço IPv6 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1569"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>&apos;Endereço final&apos; tem de ser superior a &apos;Endereço inicial&apos;, com um intervalo não superior a 2^64 endereços</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1584"/>
        <source>Discovery range too large</source>
        <translation>O intervalo de descoberta é demasiado grande</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1585"/>
        <source>The selected range covers %1 addresses; the limit is %2. Narrow the range and try again.</source>
        <translation>O intervalo selecionado abrange %1 endereços; o limite é %2. Reduza o intervalo e tente novamente.</translation>
    </message>
</context>
<context>
    <name>DiscoveryThread</name>
    <message>
        <location filename="../discovery.cpp" line="645"/>
        <source>Discovery: no network socket could be opened (%1).</source>
        <translation>Descoberta: não foi possível abrir nenhum socket de rede (%1).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="648"/>
        <source>Discovery could not start: no network socket could be opened.</source>
        <translation>A descoberta não pôde ser iniciada: não foi possível abrir nenhum socket de rede.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="660"/>
        <source>Discovery: pass not sent: %1</source>
        <translation>Descoberta: passagem não enviada: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="662"/>
        <source>Discovery: %1 of %2 requests could not be sent.</source>
        <translation>Descoberta: não foi possível enviar %1 de %2 pedidos.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="667"/>
        <source>Discovery: %1 requests went to addresses at which no device answered the address request.</source>
        <translation>Descoberta: %1 pedidos foram dirigidos a endereços nos quais nenhum dispositivo respondeu ao pedido de endereço.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="672"/>
        <source>Discovery aborted: %1 of %2 passes completed.</source>
        <translation>Descoberta abortada: %1 de %2 passagens concluídas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="676"/>
        <source>Discovery finished: %1 addresses per pass; %2 of %3 passes sent.</source>
        <translation>Descoberta concluída: %1 endereços por passagem; %2 de %3 passagens enviadas.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="741"/>
        <source>the SNMPv3 engine identity is not known</source>
        <translation>a identidade do motor SNMPv3 não é conhecida</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="764"/>
        <source>the request could not be built</source>
        <translation>não foi possível construir o pedido</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="775"/>
        <source>unsupported address</source>
        <translation>endereço não suportado</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="959"/>
        <source>no device answered the address request</source>
        <translation>nenhum dispositivo respondeu ao pedido de endereço</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="960"/>
        <source>nothing to send</source>
        <translation>nada para enviar</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="967"/>
        <source>Discovery: %1: %2 of %3 requests could not be sent (%4).</source>
        <translation>Descoberta: %1: não foi possível enviar %2 de %3 pedidos (%4).</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1004"/>
        <source>Discovery: no %1 socket could be opened; that address family is skipped.</source>
        <translation>Descoberta: não foi possível abrir nenhum socket %1; essa família de endereços é ignorada.</translation>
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
        <translation>Descoberta: as sub-redes IPv4 locais contêm mais de %1 endereços de anfitrião; em vez disso, é usado o endereço de broadcast local.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1034"/>
        <source>Discovery: no eligible local IPv4 subnet was found; the local broadcast address is used instead.</source>
        <translation>Descoberta: não foi encontrada nenhuma sub-rede IPv4 local elegível; em vez disso, é usado o endereço de broadcast local.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1039"/>
        <source>Discovery: no eligible IPv6 interface was found; IPv6 is skipped.</source>
        <translation>Descoberta: não foi encontrada nenhuma interface IPv6 elegível; o IPv6 é ignorado.</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1212"/>
        <source>Discovery: %1: no SNMPv3 agent answered the discovery probe.</source>
        <translation>Descoberta: %1: nenhum agente SNMPv3 respondeu à sonda de descoberta.</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16"/>
        <source>Find Text</source>
        <translation>Localizar texto</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54"/>
        <source>F&amp;ind:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85"/>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106"/>
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113"/>
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;maiúsculas de minúsculas</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120"/>
        <source>Search &amp;backward</source>
        <translation>Procurar para &amp;trás</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174"/>
        <source>&amp;Find Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164"/>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16"/>
        <source>Go to Line</source>
        <translation>Ir para a linha</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37"/>
        <source>&amp;Line:</source>
        <translation>&amp;Linha:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112"/>
        <source>&amp;Go to</source>
        <translation>&amp;Ir para</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100"/>
        <source>&amp;Cancel</source>
        <translation>&amp;Cancelar</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="37"/>
        <source>Getting started</source>
        <translation>Introdução</translation>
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
        <translation>Como fazer</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="53"/>
        <location filename="../manualhelp.cpp" line="54"/>
        <location filename="../manualhelp.cpp" line="55"/>
        <location filename="../manualhelp.cpp" line="56"/>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="57"/>
        <source>Troubleshooting</source>
        <translation>Resolução de problemas</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="58"/>
        <source>Terminology</source>
        <translation>Terminologia</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45"/>
        <source>Raw bytes</source>
        <translation>Bytes em bruto</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47"/>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Os bytes enviados pelo agente, numa grelha hexadecimal</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322"/>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450"/>
        <source>(no octets)</source>
        <translation>(sem octetos)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114"/>
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295"/>
        <source>Query Results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442"/>
        <source>Verification log</source>
        <translation>Registo de verificação</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471"/>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Descoberta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492"/>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513"/>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>seg.</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544"/>
        <source>Use probe packet for SNMPv3</source>
        <translation>Utilizar pacote de sondagem para SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563"/>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Utilizar definições do perfil do agente SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661"/>
        <source>Scan range</source>
        <translation>Intervalo de varrimento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736"/>
        <source>To address</source>
        <translation>Endereço final</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747"/>
        <source>From address</source>
        <translation>Endereço inicial</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783"/>
        <source>Local subnet(s)</source>
        <translation>Sub-rede(s) local(ais)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="803"/>
        <source>IP networks</source>
        <translation>Redes IP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="826"/>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="831"/>
        <source>Address/Port</source>
        <translation>Endereço/Porta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="836"/>
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="846"/>
        <source>Contact Person</source>
        <translation>Pessoa de contacto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="851"/>
        <source>System Location</source>
        <translation>Localização do sistema</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="856"/>
        <source>System Description</source>
        <translation>Descrição do sistema</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="873"/>
        <source>Abort</source>
        <translation>Abortar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="890"/>
        <source>Scan</source>
        <translation>Procurar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35"/>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28"/>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Navegador de MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67"/>
        <location filename="../mainw.ui" line="218"/>
        <source>MIB tree</source>
        <translation>Árvore MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185"/>
        <location filename="../mainw.ui" line="188"/>
        <source>SNMP agent settings</source>
        <translation>Definições do agente SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261"/>
        <source>Object details</source>
        <translation>Detalhes do objeto</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315"/>
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358"/>
        <source>Loaded MIB module</source>
        <translation>Módulo MIB carregado</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533"/>
        <source>Timeout per protocol version</source>
        <translation>Timeout por versão de protocolo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628"/>
        <location filename="../mainw.ui" line="631"/>
        <source>Discovery agent settings</source>
        <translation>Definições do agente de descoberta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="793"/>
        <source>-&gt; own IPv4 subnets / FF02::1</source>
        <translation>-&gt; sub-redes IPv4 próprias / FF02::1</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="841"/>
        <source>Uptime</source>
        <translation>Tempo de atividade</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="915"/>
        <source>Trap Receiver</source>
        <translation>Recetor de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="958"/>
        <source>Trap log</source>
        <translation>Registo de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="989"/>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="994"/>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="999"/>
        <source>Time</source>
        <translation>Hora</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1004"/>
        <source>Timestamp</source>
        <translation>Marca temporal</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1009"/>
        <source>Notification Type</source>
        <translation>Tipo de notificação</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1014"/>
        <source>Message Type</source>
        <translation>Tipo de mensagem</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1019"/>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1024"/>
        <source>Agent Address</source>
        <translation>Endereço do agente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1029"/>
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1376"/>
        <source>&amp;Settings</source>
        <translation>&amp;Definições</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1383"/>
        <source>&amp;Language</source>
        <translation>&amp;Idioma</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1388"/>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Marcadores</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1395"/>
        <source>Po&amp;lls</source>
        <translation>Son&amp;dagens</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1426"/>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Novo módulo MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1441"/>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Abrir módulo MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1456"/>
        <source>&amp;Save</source>
        <translation>&amp;Guardar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1471"/>
        <source>Save &amp;As…</source>
        <translation>Guardar &amp;como…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1486"/>
        <source>Export &amp;Traps…</source>
        <translation>Exportar &amp;traps…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1531"/>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Acerca do SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1542"/>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recarregar índice MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1545"/>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1548"/>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Reler os caminhos de pesquisa de MIB e reconstruir a árvore MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1553"/>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importar MIBs…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1556"/>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1559"/>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copiar ficheiros MIB do fornecedor para a biblioteca e carregá-los</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1564"/>
        <source>MIB &amp;Library</source>
        <translation>&amp;Biblioteca de MIBs</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1567"/>
        <source>List every indexed MIB module</source>
        <translation>Listar todos os módulos MIB indexados</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1572"/>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Verificar sintaxe</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1575"/>
        <source>Run the structural checks and list every finding</source>
        <translation>Executar as verificações estruturais e listar todos os problemas encontrados</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1580"/>
        <source>&amp;Format Document</source>
        <translation>&amp;Formatar documento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1583"/>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Reindentar o módulo conforme a disposição dos RFCs</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1592"/>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verificar sintaxe da MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1595"/>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1600"/>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extrair módulo MIB do RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1605"/>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Perfis de agente…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1610"/>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Árvore MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1615"/>
        <source>MIB M&amp;odules</source>
        <translation>M&amp;ódulos MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1620"/>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1625"/>
        <source>&amp;Discovery</source>
        <translation>&amp;Descoberta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1630"/>
        <source>Trap &amp;Receiver</source>
        <translation>Recep&amp;tor de traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1635"/>
        <source>&amp;Log</source>
        <translation>&amp;Registo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1655"/>
        <source>&amp;Polls</source>
        <translation>&amp;Sondagens</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1670"/>
        <source>E&amp;xpand All</source>
        <translation>&amp;Expandir tudo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1675"/>
        <source>&amp;Collapse All</source>
        <translation>Recol&amp;her tudo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1680"/>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Atalhos de teclado</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1690"/>
        <source>About &amp;Qt</source>
        <translation>Acerca do &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1695"/>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Perfis &amp;USM do SNMPv3…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1728"/>
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferências…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1733"/>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Ir para a linha…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1748"/>
        <source>Find in Results</source>
        <translation>Localizar nos resultados</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1751"/>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1760"/>
        <source>&amp;Find…</source>
        <translation>&amp;Localizar…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1772"/>
        <source>&amp;Replace…</source>
        <translation>Su&amp;bstituir…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1780"/>
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1783"/>
        <source>Find Next</source>
        <translation>Localizar seguinte</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1799"/>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Múltiplas associações de variáveis…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1807"/>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Parar walk</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1070"/>
        <source>Trap content</source>
        <translation>Conteúdo do trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1116"/>
        <source>Trap info</source>
        <translation>Informação do trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1152"/>
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1190"/>
        <source>Enable SNMP stack logging</source>
        <translation>Ativar registo da pilha SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1203"/>
        <source>Logging levels</source>
        <translation>Níveis de registo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1224"/>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1237"/>
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1250"/>
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1263"/>
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1276"/>
        <source>Debug</source>
        <translation>Depuração</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1329"/>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1341"/>
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1356"/>
        <source>&amp;Operations</source>
        <translation>&amp;Operações</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1402"/>
        <source>&amp;Help</source>
        <translation>&amp;Ajuda</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1361"/>
        <source>&amp;Tools</source>
        <translation>&amp;Ferramentas</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1318"/>
        <source>&amp;File</source>
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1429"/>
        <source>New</source>
        <translation>Novo</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1432"/>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1444"/>
        <source>Open</source>
        <translation>Abrir</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1447"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1459"/>
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1462"/>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1474"/>
        <source>Save As</source>
        <translation>Guardar como</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1489"/>
        <source>Export Traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1501"/>
        <source>Export &amp;Query Results…</source>
        <translation>Exportar resultados da &amp;consulta…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1504"/>
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1516"/>
        <source>E&amp;xit</source>
        <translation>Sai&amp;r</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1519"/>
        <source>Exit</source>
        <translation>Sair</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1534"/>
        <source>About</source>
        <translation>Acerca de</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1640"/>
        <source>&amp;Watches</source>
        <translation>&amp;Vigilâncias</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1645"/>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Marcar este OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1650"/>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gerir marcadores…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1660"/>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Criar sondagem…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1665"/>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gerir sondagens…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1685"/>
        <source>&amp;Manual</source>
        <translation>&amp;Manual</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1700"/>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Simulador de agente SnmpB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1723"/>
        <source>Listen for &amp;Traps</source>
        <translation>Escutar &amp;traps</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1745"/>
        <source>Find in Res&amp;ults…</source>
        <translation>Localizar nos res&amp;ultados…</translation>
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
        <translation>Localizar seguinte</translation>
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
        <translation>Ir para &amp;OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1705"/>
        <source>Trap Sende&amp;r…</source>
        <translation>&amp;Emissor de traps…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1034"/>
        <source>Severity</source>
        <translation>Gravidade</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1039"/>
        <source>Acknowledged</source>
        <translation>Confirmado</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="969"/>
        <source>Filter traps by text, address, OID or varbind</source>
        <translation>Filtrar traps por texto, endereço, OID ou varbind</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1710"/>
        <source>Take Device S&amp;napshot…</source>
        <translation>Criar &amp;instantâneo do dispositivo…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1715"/>
        <source>&amp;Compare Snapshots…</source>
        <translation>&amp;Comparar instantâneos…</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="230"/>
        <source>SnmpB Manual</source>
        <translation>Manual do SnmpB</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="249"/>
        <source>Back</source>
        <translation>Retroceder</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="256"/>
        <source>Go back one page</source>
        <translation>Retroceder uma página</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="262"/>
        <source>Forward</source>
        <translation>Avançar</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="266"/>
        <source>Go forward one page</source>
        <translation>Avançar uma página</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="326"/>
        <source>Contents</source>
        <translation>Conteúdo</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16"/>
        <source>Node</source>
        <translation>Nó</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17"/>
        <source>Scalar</source>
        <translation>Escalar</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18"/>
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19"/>
        <source>Row</source>
        <translation>Linha</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20"/>
        <source>Column</source>
        <translation>Coluna</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21"/>
        <source>Notification</source>
        <translation>Notificação</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22"/>
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23"/>
        <source>Notification group</source>
        <translation>Grupo de notificações</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24"/>
        <source>Compliance</source>
        <translation>Conformidade</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25"/>
        <source>Capabilities</source>
        <translation>Capacidades</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26"/>
        <source>Module identity</source>
        <translation>Identidade do módulo</translation>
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
        <translation>atual</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97"/>
        <source>deprecated</source>
        <translation>descontinuado</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98"/>
        <source>mandatory</source>
        <translation>obrigatório</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99"/>
        <source>optional</source>
        <translation>opcional</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100"/>
        <source>obsolete</source>
        <translation>obsoleto</translation>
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
        <translation>SnmpB: Abrir ficheiro MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="681"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Não é possível abrir o ficheiro %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="701"/>
        <source>Open File</source>
        <translation>Abrir ficheiro</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="775"/>
        <location filename="../mibeditor.cpp" line="785"/>
        <location filename="../mibeditor.cpp" line="805"/>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Guardar ficheiro MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="826"/>
        <source>Error </source>
        <translation>Erro </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="832"/>
        <source>Warning </source>
        <translation>Aviso </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="840"/>
        <source>Info </source>
        <translation>Informação </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="854"/>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nível %1), linha %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="43"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="145"/>
        <location filename="../mibeditor.cpp" line="377"/>
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="191"/>
        <source>&amp;File</source>
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="202"/>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="207"/>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="212"/>
        <source>&amp;Undo</source>
        <translation>&amp;Anular</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="216"/>
        <source>&amp;Redo</source>
        <translation>&amp;Refazer</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="222"/>
        <source>Cu&amp;t</source>
        <translation>Cor&amp;tar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="226"/>
        <source>&amp;Copy</source>
        <translation>&amp;Copiar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="230"/>
        <source>&amp;Paste</source>
        <translation>Co&amp;lar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="252"/>
        <source>Toggle &amp;Comment</source>
        <translation>Alternar &amp;comentário</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="254"/>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicar linha</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="256"/>
        <source>De&amp;lete Line</source>
        <translation>Eliminar &amp;linha</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="258"/>
        <source>Move Line &amp;Up</source>
        <translation>Mover linha para &amp;cima</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="260"/>
        <source>Move Line Do&amp;wn</source>
        <translation>Mover linha para &amp;baixo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="262"/>
        <source>&amp;Indent</source>
        <translation>&amp;Indentar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="264"/>
        <source>Unin&amp;dent</source>
        <translation>Desin&amp;dentar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278"/>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Completar símbolo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="283"/>
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="286"/>
        <source>Zoom &amp;In</source>
        <translation>Aumentar &amp;zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="287"/>
        <source>Zoom &amp;Out</source>
        <translation>Reduzir &amp;zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="288"/>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Repor zoom</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="289"/>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Quebra automática de linha</translation>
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
        <translation>Sem título</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="360"/>
        <source> [read-only]</source>
        <translation> [só de leitura]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="365"/>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Editor de MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="378"/>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 tem alterações não guardadas.

Guardar as alterações antes de fechar?</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="420"/>
        <source>UNTITLED-MIB</source>
        <translation>UNTITLED-MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="601"/>
        <source>Replace All</source>
        <translation>Substituir tudo</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="602"/>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Substituir tudo não pode ser executado no sentido inverso quando a substituição contém o texto a procurar: iria encontrar repetidamente o texto que acabou de inserir. Procure no sentido direto ou utilize uma substituição que não contenha o texto a procurar.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="728"/>
        <source>The MIB text could not be written.</source>
        <translation>Não foi possível escrever o texto da MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="776"/>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 é só de leitura.

Em vez disso, guarde uma cópia na sua coleção de MIB.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="786"/>
        <location filename="../mibeditor.cpp" line="806"/>
        <source>Cannot save file %1: %2</source>
        <translation>Não é possível guardar o ficheiro %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="797"/>
        <source>Save As…</source>
        <translation>Guardar como…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="850"/>
        <source>(level %1), line %2: %3</source>
        <translation>(nível %1), linha %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="868"/>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Guarde primeiro o módulo: a verificação lê o ficheiro do disco.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="878"/>
        <source>Starting MIB verification…</source>
        <translation>A iniciar a verificação da MIB…</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1049"/>
        <source>%n note(s) -- press Ctrl+Shift+V to list them.</source>
        <translation>
<numerusform>%n nota -- prima Ctrl+Shift+V para a listar.</numerusform><numerusform>%n notas -- prima Ctrl+Shift+V para as listar.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="50"/>
        <source>The MIB verifier could not complete its check.</source>
        <translation>O verificador de MIB não conseguiu concluir a verificação.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="59"/>
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>O verificador de MIB devolveu um resultado ilegível.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="73"/>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>O compilador de MIB não produziu nenhum módulo a partir deste ficheiro.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="888"/>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verificação concluída. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="889"/>
        <source>%n errors</source>
        <translation>
            <numerusform>%n erro</numerusform>
            <numerusform>%n erros</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="890"/>
        <source>%n warnings</source>
        <translation>
            <numerusform>%n aviso</numerusform>
            <numerusform>%n avisos</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="891"/>
        <source>%n infos</source>
        <translation>
            <numerusform>%n informação</numerusform>
            <numerusform>%n informações</numerusform>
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
        <translation>Lint: sem problemas</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1043"/>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Verificações estruturais: chavetas, cadeias, IMPORTS, pais OID, valores de palavras-chave. &quot;Verificar MIB&quot; executa o compilador real no ficheiro guardado.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1054"/>
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n problema</numerusform>
            <numerusform>Lint: %n problemas</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1064"/>
        <source>First: line %1 — %2</source>
        <translation>Primeiro: linha %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1077"/>
        <source>Syntax check: no problems found.</source>
        <translation>Verificação de sintaxe: não foram encontrados problemas.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1079"/>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Apenas verificações estruturais. &quot;Verificar MIB&quot; compila o ficheiro guardado com net-snmp para obter a resposta autoritativa.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1094"/>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1099"/>
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1103"/>
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1108"/>
        <source>%1, line %2: %3</source>
        <translation>%1, linha %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1119"/>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 erros, %2 avisos, %3 informações</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1164"/>
        <source>Open RFC file</source>
        <translation>Abrir ficheiro RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1165"/>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Ficheiros RFC (*.txt);;Todos os ficheiros (*.*)</translation>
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
        <translation>SnmpB: Extrair MIB do RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1173"/>
        <source>Cannot read file %1: %2
</source>
        <translation>Não é possível ler o ficheiro %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1184"/>
        <source>Select a destination folder for MIB modules</source>
        <translation>Selecione uma pasta de destino para os módulos MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1189"/>
        <source>No directory selected. Aborting.
</source>
        <translation>Nenhuma pasta selecionada. A abortar.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1197"/>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>O utilizador não tem permissões de escrita na pasta. A abortar.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1231"/>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A abortar.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1250"/>
        <source>The file %1 already exists.
</source>
        <translation>O ficheiro %1 já existe.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1252"/>
        <source>Overwrite</source>
        <translation>Substituir</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1254"/>
        <source>Skip</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1278"/>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A ignorar.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1406"/>
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>%n módulo(s) MIB extraído(s). Foram criados os seguintes módulos MIB: %1</numerusform>
            <numerusform>Foram extraídos %n módulo(s) MIB. Foram criados os seguintes módulos MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1424"/>
        <source>Line: %1, Col: %2</source>
        <translation>Linha: %1, Col.: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="131"/>
        <source>Group name:</source>
        <translation>Nome do grupo:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="49"/>
        <location filename="../miblibrary.cpp" line="611"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="81"/>
        <source>Import MIB Files</source>
        <translation>Importar ficheiros MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="88"/>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Selecione os ficheiros MIB fornecidos pelo fabricante. Cada ficheiro é lido para obter o nome do módulo declarado, copiado para a sua coleção de MIBs (ou utilizado onde se encontra), indexado e compilado. As importações em falta são indicadas antes de qualquer carregamento.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="101"/>
        <source>Add Files…</source>
        <translation>Adicionar ficheiros…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="103"/>
        <source>Add Folder…</source>
        <translation>Adicionar pasta…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="105"/>
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113"/>
        <source>Where the files go:</source>
        <translation>Para onde vão os ficheiros:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="120"/>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copiar para a minha coleção de MIBs: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="124"/>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Utilizar os ficheiros onde estão (adiciona a respetiva pasta ao caminho de pesquisa de MIBs)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="151"/>
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="153"/>
        <source>Import</source>
        <translation>Importar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="176"/>
        <source>Add MIB Files</source>
        <translation>Adicionar ficheiros MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187"/>
        <source>Add MIB Folder</source>
        <translation>Adicionar pasta MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="238"/>
        <source>Not a MIB file: %1</source>
        <translation>Não é um ficheiro MIB: %1</translation>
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
            <numerusform>%n ficheiro selecionado</numerusform>
            <numerusform>%n ficheiros selecionados</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="274"/>
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n ficheiro será ignorado (não é MIB)</numerusform>
            <numerusform>%n ficheiros serão ignorados (não são MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="276"/>
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n módulo a importar</numerusform>
            <numerusform>%n módulos a importar</numerusform>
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
        <translation>ignorado — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="309"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 já existe na sua coleção de MIBs.

Substituir?</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="313"/>
        <source>Import MIB</source>
        <translation>Importar MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="325"/>
        <source>kept the copy already in the collection (%1)</source>
        <translation>mantida a cópia já existente na coleção (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="345"/>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — não é possível copiar para %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="346"/>
        <source>failed — cannot copy to %1</source>
        <translation>falhou — não é possível copiar para %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="364"/>
        <source>imported as %1</source>
        <translation>importado como %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="423"/>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 ficheiro(s) lido(s), %2 módulo(s) importado(s), %3 com falha, %4 sombreado(s)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="433"/>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 ficheiro(s))</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="440"/>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Sombreado por uma cópia anterior no caminho de pesquisa de MIBs:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="479"/>
        <source>Import MIB — Result</source>
        <translation>Importar MIB — Resultado</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="535"/>
        <source>Missing Imports</source>
        <translation>Importações em falta</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="494"/>
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="495"/>
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="537"/>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Estes módulos são importados mas não existem na biblioteca de MIBs:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="539"/>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Um módulo que importa um módulo em falta não pode ser compilado. Localize o ficheiro do fabricante que o define ou ignore esta situação e carregue o módulo mais tarde.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="543"/>
        <source>Locate…</source>
        <translation>Localizar…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="544"/>
        <source>Ignore</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="552"/>
        <source>Locate Missing MIB Modules</source>
        <translation>Localizar módulos MIB em falta</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="460"/>
        <source>Imported but failed to compile:</source>
        <translation>Importados mas falharam a compilação:</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="111"/>
        <source>Filter by module, file or path…</source>
        <translation>Filtrar por módulo, ficheiro ou caminho…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="114"/>
        <source>Loaded only</source>
        <translation>Apenas carregados</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="49"/>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="50"/>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <source>Language</source>
        <translation>Idioma</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="51"/>
        <source>Revision</source>
        <translation>Revisão</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="134"/>
        <location filename="../mibsummary.cpp" line="52"/>
        <source>File</source>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="162"/>
        <source>New…</source>
        <translation>Novo…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="163"/>
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Criar um novo módulo MIB no editor de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="164"/>
        <source>Import…</source>
        <translation>Importar…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="165"/>
        <source>Add MIB files to the library</source>
        <translation>Adicionar ficheiros MIB à biblioteca</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="171"/>
        <source>Load</source>
        <translation>Carregar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="172"/>
        <source>Compile the module and load it again at every start</source>
        <translation>Compilar o módulo e carregá-lo novamente em cada arranque</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="173"/>
        <source>Unload</source>
        <translation>Descarregar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="174"/>
        <source>Remove the module from the loaded set</source>
        <translation>Remover o módulo do conjunto de carregados</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="175"/>
        <source>Edit</source>
        <translation>Editar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="176"/>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Abrir o ficheiro do módulo no editor de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="183"/>
        <source>Show in Folder</source>
        <translation>Mostrar na pasta</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="184"/>
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Abrir a pasta que contém o ficheiro no gestor de ficheiros do sistema</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381"/>
        <location filename="../miblibrary.cpp" line="186"/>
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="187"/>
        <source>Move the file to the trash and unload the module</source>
        <translation>Mover o ficheiro para o lixo e descarregar o módulo</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="272"/>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="281"/>
        <source>Shadowed</source>
        <translation>Sombreado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="286"/>
        <source>Not loaded</source>
        <translation>Não carregado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="291"/>
        <source>Loaded</source>
        <translation>Carregado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="296"/>
        <source>Loaded (dependency)</source>
        <translation>Carregado (dependência)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="301"/>
        <source>Pending</source>
        <translation>Pendente</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="305"/>
        <source>Not a MIB</source>
        <translation>Não é um MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="309"/>
        <source>Available</source>
        <translation>Disponível</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="373"/>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Não está em uso: o módulo já está definido por %1, que surge antes no caminho de pesquisa de MIB.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="410"/>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 módulos indexados, %2 carregados, %3 com erros</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="415"/>
        <source> · %1 shadowed</source>
        <translation> · %1 sombreado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="417"/>
        <source> · %1 MIB paths</source>
        <translation> · %1 caminhos de MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="419"/>
        <source> · collection: %1</source>
        <translation> · coleção: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="424"/>
        <source>MIB collection: %1</source>
        <translation>Coleção de MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="427"/>
        <source>%1 MIB search paths:</source>
        <translation>%1 caminhos de pesquisa de MIB:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="523"/>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Idioma:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="525"/>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Última revisão:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="526"/>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Tamanho:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="528"/>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Ocultado por:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(não utilizado)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="531"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Erro:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="533"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Não carregado:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="556"/>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Importações em falta: %1. O módulo não pode ser compilado enquanto estas não estiverem na biblioteca; use Importar para as adicionar.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="571"/>
        <source>Description:</source>
        <translation>Descrição:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="579"/>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Carregue o módulo para ler a sua DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="700"/>
        <source>Edit MIB</source>
        <translation>Editar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="701"/>
        <location filename="../miblibrary.cpp" line="716"/>
        <source>The file does not exist any more:
%1</source>
        <translation>O ficheiro já não existe:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="842"/>
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>%n módulo já é carregado em cada arranque.</numerusform>
            <numerusform>%n módulos já são carregados em cada arranque.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="893"/>
        <source>%1 (required by %2)</source>
        <translation>%1 (necessário para %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="899"/>
        <source>Unload MIB</source>
        <translation>Descarregar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="900"/>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Descarregue primeiro os módulos que o importam.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="954"/>
        <location filename="../miblibrary.cpp" line="983"/>
        <location filename="../miblibrary.cpp" line="1005"/>
        <source>Delete MIB</source>
        <translation>Eliminar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="955"/>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Estes módulos não fazem parte da sua coleção de MIB, por isso os respetivos ficheiros não são alterados:

%1

Use Descarregar para parar de compilar um módulo, ou Importar uma cópia -- um ficheiro da sua coleção oculta o ficheiro incluído com o mesmo nome de módulo.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="973"/>
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Mover %n ficheiro de módulo para a lixeira?</numerusform>
            <numerusform>Mover %n ficheiros de módulo para a lixeira?</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="979"/>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Estes módulos importam o que está a eliminar:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="1006"/>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Não foi possível mover estes ficheiros para a lixeira:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="421"/>
        <source> · including subfolders</source>
        <translation> · a incluir subpastas</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="177"/>
        <source>Repair…</source>
        <translation>Reparar…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="178"/>
        <source>Repair underscores, odd comment dashes and nested comment openers in a copy of the selected MIB</source>
        <translation>Reparar sublinhados, sequências ímpares de hífenes e aberturas de comentários aninhados numa cópia do MIB selecionado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="316"/>
        <source>Loaded (repaired)</source>
        <translation>Carregado (reparado)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="319"/>
        <source>Repaired</source>
        <translation>Reparado</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="734"/>
        <source>No repair was needed for %1.</source>
        <translation>Não foi necessária qualquer reparação para %1.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="715"/>
        <location filename="../miblibrary.cpp" line="723"/>
        <location filename="../miblibrary.cpp" line="739"/>
        <location filename="../miblibrary.cpp" line="769"/>
        <location filename="../miblibrary.cpp" line="781"/>
        <location filename="../miblibrary.cpp" line="813"/>
        <source>Repair MIB</source>
        <translation>Reparar MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="724"/>
        <source>Could not read %1: %2</source>
        <translation>Não foi possível ler %1: %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="740"/>
        <source>Apply the following repairs to a copy of %1? The original file is left untouched.

%2</source>
        <translation>Aplicar as seguintes reparações a uma cópia de %1? O ficheiro original não é alterado.

%2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="770"/>
        <source>Could not back up %1 to %2</source>
        <translation>Não foi possível copiar %1 para %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="782"/>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="808"/>
        <source>%1 repaired and saved as %2.</source>
        <translation>%1 reparado e guardado como %2.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="811"/>
        <source>Original backup: %1</source>
        <translation>Cópia de segurança original: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="169"/>
        <source>Summary…</source>
        <translation>Resumo…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="170"/>
        <source>Show the MIB Modules summary</source>
        <translation>Mostrar o resumo dos módulos MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="166"/>
        <source>Load MIBs…</source>
        <translation>Carregar MIB…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="167"/>
        <source>Open MIB files and load them; files outside the collection are copied into it first</source>
        <translation>Abrir ficheiros MIB e carregá-los; os ficheiros fora da coleção são primeiro copiados para ela</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="615"/>
        <location filename="../miblibrary.cpp" line="648"/>
        <location filename="../miblibrary.cpp" line="685"/>
        <source>Load MIB Files</source>
        <translation>Carregar ficheiros MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="649"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 já existe na sua coleção MIB.

Substituir?</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="665"/>
        <source>Could not copy %1</source>
        <translation>Não foi possível copiar %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="688"/>
        <source>Loaded %1 module(s).</source>
        <translation>%1 módulo(s) carregado(s).</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="60"/>
        <source>line %1: %2</source>
        <translation>linha %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="64"/>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERRO(%1) ao carregar %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="495"/>
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Nova tentativa com %n módulo antes dos restantes: o compilador só o lê numa árvore nova.</numerusform>
            <numerusform>Nova tentativa com %n módulos antes dos restantes: o compilador só os lê numa árvore nova.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="571"/>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Nenhum ficheiro nos caminhos de pesquisa de MIB declara %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="573"/>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>O compilador de MIB leu %1 mas não produziu nenhum módulo para ele. Este MIB pode necessitar de uma versão diferente do net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="577"/>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 já não está no disco. Remova o módulo ou importe novamente o ficheiro.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="581"/>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Erro: não é possível carregar `%1`: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="725"/>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID %1 desconhecido
Tentar carregar o módulo MIB %2 onde este OID está definido?</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="724"/>
        <source>SnmpB automatic MIB loading</source>
        <translation>Carregamento automático de MIB do SnmpB</translation>
    </message>
</context>
<context>
    <name>MibRepair</name>
    <message>
        <location filename="../mibreparer.cpp" line="118"/>
        <source>Line %1: underscores in identifiers replaced with hyphens</source>
        <translation>Linha %1: sublinhados em identificadores substituídos por hífenes</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="128"/>
        <source>Line %1: odd comment dash run made even</source>
        <translation>Linha %1: sequência ímpar de hífenes em comentário tornada par</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="123"/>
        <source>Line %1: nested comment opener flattened</source>
        <translation>Linha %1: abertura de comentário aninhado simplificada</translation>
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
        <translation>&lt;b&gt;Sintaxe:&lt;/b&gt;</translation>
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
        <translation>IP address</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="73"/>
        <source>Opaque</source>
        <translation>Opaque</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="90"/>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valor:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="240"/>
        <location filename="../mibselection.cpp" line="273"/>
        <source>MIB Operation</source>
        <translation>Operação MIB</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="241"/>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Selecione primeiro um objeto na árvore MIB ou uma linha de resultados</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="424"/>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Intervalo:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="427"/>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="438"/>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;AVISO: o objeto não permite escrita!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibSummaryDialog</name>
    <message>
        <location filename="../mibsummary.cpp" line="26"/>
        <source>MIB Modules Summary</source>
        <translation>Resumo dos módulos MIB</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="106"/>
        <source>%1 loaded, %2 preloaded, %3 errors, %4 repaired</source>
        <translation>%1 carregados, %2 pré-carregados, %3 erros, %4 reparados</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="89"/>
        <location filename="../mibsummary.cpp" line="91"/>
        <source>Loaded (repaired)</source>
        <translation>Carregado (reparado)</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="487"/>
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="492"/>
        <location filename="../mibview.cpp" line="775"/>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="494"/>
        <location filename="../mibview.cpp" line="503"/>
        <location filename="../mibview.cpp" line="512"/>
        <source>Prompt for Instance…</source>
        <translation>Pedir instância…</translation>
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
        <translation>Definir…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="526"/>
        <source>Multiple Varbinds…</source>
        <translation>Vários varbinds…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="528"/>
        <source>Add to Watches</source>
        <translation>Adicionar às monitorizações</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="533"/>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fixar a instância deste objeto na lista de monitorização (um escalar é lido num único GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="818"/>
        <source>Edit MIB File</source>
        <translation>Editar ficheiro MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="820"/>
        <source>Unload MIB</source>
        <translation>Descarregar MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="819"/>
        <source>Show MIB File in Folder</source>
        <translation>Mostrar o ficheiro MIB na pasta</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="497"/>
        <location filename="../mibview.cpp" line="506"/>
        <location filename="../mibview.cpp" line="515"/>
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="501"/>
        <location filename="../mibview.cpp" line="779"/>
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="521"/>
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="523"/>
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="761"/>
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="537"/>
        <source>Send Trap…</source>
        <translation>Enviar trap…</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="913"/>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista de árvore reconstruída em %1 ms (%2 módulos compilados em %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216"/>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>O endereço do agente está vazio. Introduza um endereço IP (por exemplo, 192.0.2.10) ou um nome DNS (por exemplo, switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231"/>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>&quot;%1&quot; é um nome DNS válido, mas esta máquina não o consegue resolver. Verifique a ortografia ou introduza o endereço numérico (por exemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242"/>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>O endereço do agente contém um espaço. Um endereço IP ou um nome DNS não pode conter espaços.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248"/>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>O endereço do agente contém &quot;/&quot;. A porta tem um campo próprio; remova o &quot;/&quot; e o número que se segue.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259"/>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>&quot;%1&quot; não é um endereço IPv4 válido: cada uma das quatro partes tem de ser um número entre 0 e 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264"/>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>&quot;%1&quot; não é um endereço IP nem um nome DNS. Um nome DNS é composto por letras, algarismos, hífenes e sublinhados, separados por pontos (por exemplo, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="42"/>
        <location filename="../objectdetails.cpp" line="56"/>
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="43"/>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copiar o identificador numérico do objeto para a área de transferência</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="53"/>
        <source>Copied</source>
        <translation>Copiado</translation>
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
        <translation>Também definido por</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118"/>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119"/>
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120"/>
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121"/>
        <source>Access</source>
        <translation>Acesso</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122"/>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124"/>
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="125"/>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="130"/>
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="141"/>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="157"/>
        <source>Select an object in the MIB tree.</source>
        <translation>Selecione um objeto na árvore MIB.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="260"/>
        <source>(unnamed node)</source>
        <translation>(nó sem nome)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="312"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="17"/>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — selecione um nó da árvore ou uma linha de resultados, ou introduza um OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="26"/>
        <source>OID to operate on</source>
        <translation>OID sobre o qual operar</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28"/>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="29"/>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>GET à instância no campo OID (Enter)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31"/>
        <source>Next</source>
        <translation>Seguinte</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="32"/>
        <source>GETNEXT the OID in the field</source>
        <translation>GETNEXT ao OID no campo</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34"/>
        <source>Bulk</source>
        <translation>Em massa</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="35"/>
        <source>GETBULK the OID in the field</source>
        <translation>GETBULK ao OID no campo</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37"/>
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="38"/>
        <source>Walk every instance at or below the OID</source>
        <translation>Percorrer todas as instâncias no OID ou abaixo dele</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40"/>
        <source>Set…</source>
        <translation>Definir…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="41"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores com reconhecimento de tipo e enviar um SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43"/>
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="44"/>
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostrar a tabela MIB a que este OID pertence</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46"/>
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="47"/>
        <source>Stop the running walk (Esc)</source>
        <translation>Parar o percurso em curso (Esc)</translation>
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
        <translation>&amp;Novo…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="365"/>
        <source>Create a new poll</source>
        <translation>Criar uma nova sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="366"/>
        <source>&amp;Edit…</source>
        <translation>&amp;Editar…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="367"/>
        <source>Edit the selected poll</source>
        <translation>Editar a sondagem selecionada</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="368"/>
        <location filename="../pollpanel.cpp" line="567"/>
        <location filename="../pollpanel.cpp" line="571"/>
        <source>&amp;Start</source>
        <translation>&amp;Iniciar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="369"/>
        <source>Run or pause the selected poll</source>
        <translation>Executar ou colocar em pausa a sondagem selecionada</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="370"/>
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="371"/>
        <source>Delete the selected poll (Delete)</source>
        <translation>Eliminar a sondagem selecionada (Delete)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="372"/>
        <source>&amp;Export…</source>
        <translation>&amp;Exportar…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="373"/>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Escrever as amostras da sondagem selecionada num ficheiro CSV</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Interval</source>
        <translation>Intervalo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="388"/>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Series</source>
        <translation>Série</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="394"/>
        <source>Polls</source>
        <translation>Sondagens</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Min</source>
        <translation>Mín.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Average</source>
        <translation>Média</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Max</source>
        <translation>Máx.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="419"/>
        <source>Poll statistics</source>
        <translation>Estatísticas das sondagens</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="501"/>
        <source>No polls defined. Create one with New.</source>
        <translation>Nenhuma sondagem definida. Crie uma com Novo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="523"/>
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 sondagens restauradas da sessão anterior.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="567"/>
        <source>Sto&amp;p</source>
        <translation>Par&amp;ar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>running</source>
        <translation>Em execução</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>stopped</source>
        <translation>Parada</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="586"/>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="610"/>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Ainda não existe nenhum perfil de agente. Crie um em Ferramentas → Perfis de Agente e, em seguida, crie a sondagem.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="643"/>
        <source>Created poll %1 with %2 series.</source>
        <translation>Sondagem %1 criada com %2 séries.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="653"/>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e edite-a.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="688"/>
        <source>Saved poll %1.</source>
        <translation>Sondagem %1 guardada.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="704"/>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>A sondagem %1 está em execução; o gráfico é preenchido a cada %2 s.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="710"/>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>A sondagem %1 está parada. As suas amostras permanecem até a aplicação ser fechada.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="724"/>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e remova-a.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="735"/>
        <source>Removed poll %1.</source>
        <translation>Sondagem %1 removida.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="779"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de arranque no separador Registo.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="813"/>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>O agente respondeu com um valor que não é um número (%1). Só é possível representar em gráfico contadores, medidores, inteiros e TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="922"/>
        <source>Total (all series)</source>
        <translation>Total (todas as séries)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="941"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Time (UTC)</source>
        <translation>Hora (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Poll</source>
        <translation>Sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="963"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="983"/>
        <location filename="../pollpanel.cpp" line="1036"/>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 ainda não tem amostras. Inicie a sondagem e exporte após a sua execução.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="994"/>
        <source>Export poll samples</source>
        <translation>Exportar amostras da sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="995"/>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Ficheiros CSV (*.csv);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1002"/>
        <source>Could not open %1: %2</source>
        <translation>Não foi possível abrir %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1010"/>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1015"/>
        <source>Exported %1 samples to %2.</source>
        <translation>Exportadas %1 amostras para %2.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="375"/>
        <source>Export PNG…</source>
        <translation>Exportar PNG…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="376"/>
        <source>Write the selected poll&apos;s graph to a PNG image</source>
        <translation>Guardar o gráfico da sondagem selecionada como imagem PNG</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1047"/>
        <source>Export poll graph</source>
        <translation>Exportar gráfico da sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1048"/>
        <source>PNG images (*.png);;All files (*)</source>
        <translation>Imagens PNG (*.png);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1059"/>
        <source>Could not write %1.</source>
        <translation>Não foi possível escrever %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1062"/>
        <source>Exported graph to %1.</source>
        <translation>Gráfico exportado para %1.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="379"/>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="380"/>
        <source>Delta</source>
        <translation>Delta</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="381"/>
        <source>Rate / s</source>
        <translation>Taxa / s</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="382"/>
        <source>How the chart converts samples</source>
        <translation>Como o gráfico converte as amostras</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="383"/>
        <source>Graph mode</source>
        <translation>Modo do gráfico</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22"/>
        <source>Preferences</source>
        <translation>Preferências</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do Transporte&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92"/>
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113"/>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Ativar Protocolo de Internet v4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120"/>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Ativar Protocolo de Internet v6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="172"/>
        <source>Automatic MIB loading on walk</source>
        <translation>Carregamento automático de MIB durante o walk</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193"/>
        <source>Enable</source>
        <translation>Ativar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200"/>
        <source>Enable and prompt for loading</source>
        <translation>Ativar e solicitar o carregamento</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="207"/>
        <source>Disable</source>
        <translation>Desativar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="230"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades da Árvore MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="282"/>
        <source>Reset to defaults</source>
        <translation>Repor predefinições</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="293"/>
        <source>MIB Module Search Paths</source>
        <translation>Caminhos de pesquisa de módulos MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades dos Módulos&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="311"/>
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="322"/>
        <source>Add</source>
        <translation>Adicionar</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="344"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades das Traps&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="367"/>
        <source>Trap listening ports</source>
        <translation>Portas de escuta de traps</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="401"/>
        <source>IPv4 port number</source>
        <translation>Número de porta IPv4</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425"/>
        <source>IPv6 port number</source>
        <translation>Número de porta IPv6</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="436"/>
        <source>Listen address</source>
        <translation>Endereço de escuta</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="104"/>
        <source>All interfaces</source>
        <translation>Todas as interfaces</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="452"/>
        <source>Display</source>
        <translation>Visualização</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="473"/>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostrar nome do anfitrião do agente (resolução DNS)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="480"/>
        <source>Always expand trap content bindings</source>
        <translation>Expandir sempre as associações do conteúdo das traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="127"/>
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="129"/>
        <source>MIB Tree</source>
        <translation>Árvore MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="131"/>
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="133"/>
        <source>Traps</source>
        <translation>Traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="272"/>
        <source>Restart needed</source>
        <translation>Reinício necessário</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="273"/>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>O protocolo de transporte do SnmpB foi alterado.
Reinicie o SnmpB para que as alterações tenham efeito.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="320"/>
        <source>MIB Paths</source>
        <translation>Caminhos MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="321"/>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Estes diretórios MIB não são caminhos completos:

%1

Utilize Adicionar para escolher um diretório ou escreva o caminho completo (por exemplo, /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="463"/>
        <source>Add MIB Directory</source>
        <translation>Adicionar diretório MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="496"/>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Pelo menos um diretório MIB tem de permanecer no caminho de pesquisa. Falha ao eliminar.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="530"/>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>A sua coleção MIB. As importações e as gravações do editor são colocadas aqui, e esta vem sempre em primeiro lugar.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="495"/>
        <source>SnmpB warning</source>
        <translation>Aviso do SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="605"/>
        <location filename="../preferences.cpp" line="619"/>
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="606"/>
        <location filename="../preferences.cpp" line="620"/>
        <source>Must enable at least one transport protocol.</source>
        <translation>É necessário ativar pelo menos um protocolo de transporte.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="334"/>
        <source>Enable a command to run on notifications or clear the checkbox.</source>
        <translation>Ative a execução de um comando nas notificações ou desmarque a caixa de verificação.</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="518"/>
        <source>For example: /path/to/notify.sh</source>
        <translation>Por exemplo: /path/to/notify.sh</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="333"/>
        <source>Include subfolders in each search path</source>
        <translation>Incluir subpastas em cada caminho de pesquisa</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="490"/>
        <location filename="../preferences.cpp" line="333"/>
        <source>Notification command</source>
        <translation>Comando de notificação</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="511"/>
        <source>Run a command when a notification arrives</source>
        <translation>Executar um comando ao receber uma notificação</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165"/>
        <source>Show OID arc number beside each node name</source>
        <translation>Mostrar o número do arco OID ao lado de cada nome de nó</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="525"/>
        <source>The command is executed directly, not through a shell. The notification is written as JSON to standard input.</source>
        <translation>O comando é executado diretamente, não através de uma shell. A notificação é escrita como JSON na entrada padrão.</translation>
    </message>
</context>
<context>
    <name>PrivilegedPorts</name>
    <message>
        <location filename="../privilegedports.cpp" line="298"/>
        <source>The privileged-port helper did not run as root.</source>
        <translation>O auxiliar de porta privilegiada não foi executado como root.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="319"/>
        <source>The privileged-port helper closed the connection without an answer.</source>
        <translation>O auxiliar de porta privilegiada fechou a ligação sem uma resposta.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="348"/>
        <source>The privileged trap port could not be opened.</source>
        <translation>Não foi possível abrir a porta de trap privilegiada.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="377"/>
        <source>The privileged-port helper is missing from this installation; set another trap port in Preferences, for example 10162.</source>
        <translation>O auxiliar de porta privilegiada não existe nesta instalação; defina outra porta de trap nas Preferências, por exemplo 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="395"/>
        <source>The runtime directory path is too long for the privileged-port helper; set another trap port in Preferences, for example 10162.</source>
        <translation>O caminho do diretório de runtime é demasiado longo para o auxiliar de porta privilegiada; defina outra porta de trap nas Preferências, por exemplo 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="406"/>
        <location filename="../privilegedports.cpp" line="421"/>
        <source>The privileged-port helper socket could not be created: %1</source>
        <translation>Não foi possível criar o socket do auxiliar de porta privilegiada: %1</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="462"/>
        <location filename="../privilegedports.cpp" line="508"/>
        <source>Authentication was cancelled; the notification receiver was not started on the privileged port.</source>
        <translation>A autenticação foi cancelada; o recetor de notificações não foi iniciado na porta privilegiada.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="479"/>
        <source>No password prompt is available: pkexec has no authentication agent and sudo was not found; set another trap port in Preferences, for example 10162.</source>
        <translation>Não há pedido de palavra-passe disponível: o pkexec não tem agente de autenticação e o sudo não foi encontrado; defina outra porta de trap nas Preferências, por exemplo 10162.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="500"/>
        <source>Enter your administrator password to let SnmpB listen on the privileged trap port.</source>
        <translation>Introduza a palavra-passe de administrador para permitir que o SnmpB escute na porta de trap privilegiada.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="530"/>
        <source>The administrator password could not be obtained; the notification receiver was not started on the privileged port.</source>
        <translation>Não foi possível obter a palavra-passe de administrador; o recetor de notificações não foi iniciado na porta privilegiada.</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="534"/>
        <source>The administrator password could not be obtained: %1</source>
        <translation>Não foi possível obter a palavra-passe de administrador: %1</translation>
    </message>
</context>
<context>
    <name>QCommandLineParser</name>
    <message>
        <location filename="../main.cpp" line="150"/>
        <source>Displays version information.</source>
        <translation>Mostra informações de versão.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="144"/>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navegador de MIB SNMP, editor e recetor de traps</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="153"/>
        <source>MIB module file to open in the editor</source>
        <translation>Ficheiro de módulo MIB a abrir no editor</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="113"/>
        <source>cannot read file: %1</source>
        <translation>não é possível ler o ficheiro: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="129"/>
        <source>not a MIB: file is too short</source>
        <translation>não é uma MIB: o ficheiro é demasiado curto</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="130"/>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>não é uma MIB: falta &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344"/>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>Falta &quot;%1 DEFINITIONS ::= BEGIN&quot;: este não é um módulo MIB.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346"/>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352"/>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>O módulo não está terminado: falta &quot;END&quot; no fim do ficheiro.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359"/>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Uma cadeia entre aspas nunca é fechada. Tudo o que vem depois é interpretado como texto.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391"/>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Chaveta &quot;}&quot; não emparelhada: não há nenhuma chaveta aberta aqui.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402"/>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Parêntese &quot;)&quot; não emparelhado: não há nenhum parêntese aberto aqui.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414"/>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Esta &quot;{&quot; nunca é fechada. A causa habitual é uma atribuição de OID em falta ou uma chaveta perdida numa DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422"/>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Este &quot;(&quot; nunca é fechado.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431"/>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>A cláusula IMPORTS não tem o &quot;;&quot; final.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442"/>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Importa de &quot;%1&quot;, que não está na biblioteca MIB. Importe-o, ou o módulo não pode ser compilado.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474"/>
        <location filename="../miblint.cpp" line="510"/>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; já está definido na linha %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490"/>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Por convenção, os nomes de objetos começam por uma letra minúscula.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530"/>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Este ficheiro declara %1 cláusulas MODULE-IDENTITY; um módulo deve ter exatamente uma.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553"/>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; não está definido neste módulo nem foi importado. Adicione-o à cláusula IMPORTS, caso contrário o OID não pode ser resolvido.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564"/>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Este OID ({%1 %2}) já está atribuído na linha %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula SYNTAX.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula STATUS.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula de acesso (MAX-ACCESS em SMIv2, ACCESS em SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659"/>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; não é um valor de acesso. Utilize um de not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670"/>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; não é um valor de STATUS. Utilize current, deprecated ou obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684"/>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Vírgula a mais antes de &quot;}&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701"/>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Texto após &quot;END&quot;. Tudo o que aqui estiver é ignorado pelo compilador.</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="52"/>
        <location filename="../bookmarks.cpp" line="341"/>
        <location filename="../bookmarks.cpp" line="365"/>
        <source>Bookmark This OID</source>
        <translation>Marcar este OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="56"/>
        <source>Bookmark name</source>
        <translation>Nome do marcador</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="66"/>
        <source>Object identifier</source>
        <translation>Identificador de objeto</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="74"/>
        <source>Agent profile</source>
        <translation>Perfil do agente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="86"/>
        <source>Bookmark</source>
        <translation>Marcador</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="91"/>
        <location filename="../pollpanel.cpp" line="210"/>
        <source>&amp;Name</source>
        <translation>&amp;Nome</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="92"/>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="93"/>
        <source>A&amp;gent</source>
        <translation>A&amp;gente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133"/>
        <source>Manage Bookmarks</source>
        <translation>Gerir marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="137"/>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="139"/>
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="147"/>
        <source>Bookmarks</source>
        <translation>Marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="175"/>
        <source>&amp;Restore</source>
        <translation>&amp;Restaurar</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="176"/>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Selecionar o agente e o objeto deste marcador na janela principal</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="179"/>
        <location filename="../pollpanel.cpp" line="186"/>
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="180"/>
        <source>Remove the selected bookmark from the list</source>
        <translation>Remover o marcador selecionado da lista</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="311"/>
        <source>No bookmarks yet</source>
        <translation>Ainda não existem marcadores</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="323"/>
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="326"/>
        <source>current</source>
        <translation>atual</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="342"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultados, ou escreva um OID e volte a adicioná-lo aos marcadores.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12"/>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>O OID está vazio. Selecione um objeto ou escreva um OID e volte a adicioná-lo aos marcadores.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19"/>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 já está marcado como &quot;%2&quot; para este agente. Remova esse marcador ou escolha outro agente.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="127"/>
        <source>Edit Poll</source>
        <translation>Editar sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="128"/>
        <source>Create Poll</source>
        <translation>Criar sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="132"/>
        <source>Poll name</source>
        <translation>Nome da sondagem</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="138"/>
        <source>Poll interval in seconds</source>
        <translation>Intervalo de sondagem em segundos</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142"/>
        <source>Agents to poll</source>
        <translation>Agentes a consultar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="163"/>
        <source>Variables to poll</source>
        <translation>Variáveis a consultar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172"/>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173"/>
        <source>Object identifier to add</source>
        <translation>Identificador de objeto a adicionar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="181"/>
        <source>&amp;Add</source>
        <translation>&amp;Adicionar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="182"/>
        <source>Add &amp;Current</source>
        <translation>Adicionar &amp;Atual</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="183"/>
        <source>Add the OID the address bar currently shows</source>
        <translation>Adicionar o OID que a barra de endereço mostra atualmente</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="189"/>
        <source>Start immediately</source>
        <translation>Iniciar imediatamente</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="379"/>
        <location filename="../pollpanel.cpp" line="199"/>
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="211"/>
        <source>Inter&amp;val</source>
        <translation>Inter&amp;valo</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="212"/>
        <source>&amp;Agents</source>
        <translation>&amp;Agentes</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="213"/>
        <source>&amp;Variables</source>
        <translation>&amp;Variáveis</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320"/>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>O campo OID está vazio. Introduza um OID ou selecione primeiro um objeto na árvore MIB.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303"/>
        <source>%1 is not numeric (%2). Polls can chart counters, gauges, integers and time ticks.</source>
        <translation>%1 não é numérico (%2). Só é possível representar em gráfico contadores, medidores, inteiros e TimeTicks.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="328"/>
        <source>%1 is already in the variable list.</source>
        <translation>%1 já está na lista de variáveis.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54"/>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>O nome da sondagem está vazio. Dê à sondagem um nome que diga o que ela monitoriza.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61"/>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Já existe uma sondagem com o nome &quot;%1&quot;. Escolha outro nome.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68"/>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>O intervalo tem de estar entre 1 e 3600 segundos.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83"/>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>A sondagem não tem agente. Adicione pelo menos um perfil de agente a consultar.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86"/>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>A sondagem não tem variáveis. Adicione pelo menos um OID a consultar.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97"/>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 em %2 aparece duas vezes na lista de variáveis. Remova a duplicação.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="69"/>
        <location filename="../usmprofile.cpp" line="146"/>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Não há aqui nenhum armazenamento de credenciais do sistema operativo, pelo que %1 ficam no disco como texto simples, legível apenas pela sua conta de utilizador. Uma máquina com keyring ou keychain armazena-as encriptadas.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="193"/>
        <source>The agent rejected the request</source>
        <translation>O agente rejeitou o pedido</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="225"/>
        <location filename="../vbview.cpp" line="229"/>
        <source>The agent rejected the request: %1</source>
        <translation>O agente rejeitou o pedido: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271"/>
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>O SNMPv1 não tem notificações confirmadas; um inform requer v2c ou v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296"/>
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>O OID empresarial %1 não está no formato numérico separado por pontos.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320"/>
        <source>The notification&apos;s mandatory varbinds could not be encoded.</source>
        <translation>Não foi possível codificar os varbinds obrigatórios da notificação.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339"/>
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>O varbind %1 = %2 não pode ser codificado.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="92"/>
        <source>The USM user %1 could not be seeded into the engine&apos;s user table.</source>
        <translation>Não foi possível inserir o utilizador USM %1 na tabela de utilizadores do motor.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="107"/>
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>Não foi possível abrir a sessão de envio para %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="133"/>
        <source>the library refused the message: %1</source>
        <translation>a biblioteca recusou a mensagem: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="305"/>
        <source>The TLS transport requires SNMPv3</source>
        <translation>O transporte TLS requer SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="315"/>
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>O material de certificados TLS não existe (cert: %1, confiança: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="325"/>
        <source>The TLS transport needs a security name</source>
        <translation>O transporte TLS precisa de um nome de segurança</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="345"/>
        <source>The TLS transport configuration could not be prepared</source>
        <translation>Não foi possível preparar a configuração do transporte TLS</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="417"/>
        <source>No v3 user named %1 is seeded</source>
        <translation>Não foi criado nenhum utilizador v3 com o nome %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="423"/>
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>O perfil v3 de %1 não pode ser satisfeito por este motor</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="486"/>
        <source>The session to %1 could not be opened: %2</source>
        <translation>Não foi possível abrir a sessão para %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="504"/>
        <source>The TLS session was not established.</source>
        <translation>A sessão TLS não foi estabelecida.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="556"/>
        <location filename="../snmpengine_netsnmp.cpp" line="683"/>
        <source>The engine is not bound to a target</source>
        <translation>O motor não está associado a um destino</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="563"/>
        <location filename="../snmpengine_netsnmp.cpp" line="690"/>
        <source>The request is not a command the engine can send</source>
        <translation>O pedido não é um comando que o motor possa enviar</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="606"/>
        <source>Timeout: No Response from %1</source>
        <translation>Timeout: sem resposta de %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="829"/>
        <source>the boot counter entry is not a number</source>
        <translation>a entrada do contador de arranque não é um número</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="894"/>
        <source>the user file could not be opened</source>
        <translation>não foi possível abrir o ficheiro de utilizadores</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="972"/>
        <source>%1 user record(s) could not be seeded</source>
        <translation>não foi possível criar %1 registo(s) de utilizador</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="773"/>
        <source>The trap receiver is not running</source>
        <translation>O recetor de traps não está em execução</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="844"/>
        <source>the file could not be opened</source>
        <translation>não foi possível abrir o ficheiro</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="167"/>
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>O OID do varbind %1 não está na forma numérica pontuada.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="230"/>
        <source>The varbind %1 does not carry a numeric OID value.</source>
        <translation>O varbind %1 não contém um valor OID numérico.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="247"/>
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>O varbind de endereço IP %1 não tem quatro octetos.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="268"/>
        <source>The varbind %1 cannot be encoded.</source>
        <translation>O varbind %1 não pode ser codificado.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="51"/>
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Pedido %1: não foi possível codificar a resposta v3</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="161"/>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Pedido %1: datagrama indecifrável, descartado</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="176"/>
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Pedido %1: recusado (v3 não é servido), descartado</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="187"/>
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Pedido %1: recusado (nome de comunidade errado), descartado</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="224"/>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Pedido %1: tipo de PDU %2 não suportado, descartado</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="349"/>
        <source>Request %1: could not encode the answer</source>
        <translation>Pedido %1: não foi possível codificar a resposta</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="363"/>
        <source>Request %1: dropped on purpose</source>
        <translation>Pedido %1: descartado de propósito</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="372"/>
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Pedido %1: %2 respondido (%3 varbinds)</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="211"/>
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; as portas abaixo de 1024 exigem privilégios de administrador no Linux e no macOS -- defina outra porta de traps nas Preferências, por exemplo, 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="215"/>
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>Não foi possível associar o serviço de escuta de traps %1: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="246"/>
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>Não foi possível abrir o serviço de escuta de traps %1: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="326"/>
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>Não existe qualquer notificação pendente de confirmação de %1 para responder.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="84"/>
        <location filename="../querydetail.cpp" line="95"/>
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="85"/>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copiar o OID da instância numérica para a área de transferência</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="93"/>
        <source>Copied</source>
        <translation>Copiado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="156"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="157"/>
        <source>Instance</source>
        <translation>Instância</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="158"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="159"/>
        <source>Also defined by</source>
        <translation>Também definido por</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="160"/>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="161"/>
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="162"/>
        <source>Access</source>
        <translation>Acesso</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="163"/>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="164"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="165"/>
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="166"/>
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="167"/>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="168"/>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="174"/>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Este OID não está definido por nenhum módulo MIB carregado. Carregue o módulo que o declara para ver a sintaxe, o acesso e a descrição.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="184"/>
        <location filename="../querydetail.cpp" line="217"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="193"/>
        <source>Show hex</source>
        <translation>Mostrar hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="194"/>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostrar os bytes enviados pelo agente como um dump hexadecimal em vez do texto apresentado</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="219"/>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>O valor devolvido por este agente, na forma definida pela sua sintaxe</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="238"/>
        <source>Wire type</source>
        <translation>Tipo de codificação</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="242"/>
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261"/>
        <source>&amp;Get</source>
        <translation>&amp;Obter</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="262"/>
        <source>Get &amp;Next</source>
        <translation>Obter &amp;seguinte</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="263"/>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Percorrer subárvore</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="264"/>
        <source>&amp;Table View</source>
        <translation>&amp;Vista de tabela</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="265"/>
        <source>S&amp;et…</source>
        <translation>Defin&amp;ir…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="268"/>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Ler a instância seguinte na árvore (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="269"/>
        <source>Walk every instance at or below this object</source>
        <translation>Percorrer todas as instâncias neste objeto ou abaixo dele</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="270"/>
        <source>Open the MIB table this object belongs to</source>
        <translation>Abrir a tabela MIB a que este objeto pertence</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="271"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores com conhecimento do tipo e enviar um SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="273"/>
        <source>Copy &amp;Value</source>
        <translation>Copiar &amp;valor</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="274"/>
        <source>Copy &amp;Row</source>
        <translation>Copiar &amp;linha</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="275"/>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="444"/>
        <source>(no MIB name)</source>
        <translation>(sem nome de MIB)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="458"/>
        <source>Unresolved object</source>
        <translation>Objeto não resolvido</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="499"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="514"/>
        <source>%1 byte(s)</source>
        <translation>%1 byte(s)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="517"/>
        <source>%1 character(s)</source>
        <translation>%1 caractere(s)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="560"/>
        <source>This object is not part of a MIB table</source>
        <translation>Este objeto não faz parte de uma tabela MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="561"/>
        <source>Open the table this object belongs to</source>
        <translation>Abrir a tabela a que este objeto pertence</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="563"/>
        <source>%1 — Variable Binding</source>
        <translation>%1 — Vinculação de variável</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="695"/>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 byte(s) selecionado(s) de 0x%2</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="616"/>
        <source>Add to Watches</source>
        <translation>Adicionar a monitorizações</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="267"/>
        <source>Read this exact instance again, refreshing its row without leaving the results</source>
        <translation>Leia novamente esta instância exata, atualizando a respetiva linha sem sair dos resultados</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="617"/>
        <source>Find in MIB tree</source>
        <translation>Localizar na árvore MIB</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="94"/>
        <source>raw: </source>
        <translation>bruto: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169"/>
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="171"/>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="172"/>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="173"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="174"/>
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="283"/>
        <location filename="../querymodels.cpp" line="314"/>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="292"/>
        <source>Column %1</source>
        <translation>Coluna %1</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="335"/>
        <source>Index instance %1</source>
        <translation>Instância de índice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="150"/>
        <source>Filter results by OID, name or value</source>
        <translation>Filtrar resultados por OID, nome ou valor</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="152"/>
        <source>Filter results</source>
        <translation>Filtrar resultados</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="154"/>
        <source>Hide errors</source>
        <translation>Ocultar erros</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="155"/>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Ocultar linhas cujo estado indica uma exceção (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="158"/>
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="159"/>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copiar as linhas selecionadas como texto separado por tabulações (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="161"/>
        <source>Copy all</source>
        <translation>Copiar tudo</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="162"/>
        <source>Copy every visible row, with a header line</source>
        <translation>Copiar todas as linhas visíveis, com uma linha de cabeçalho</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="164"/>
        <source>Export CSV</source>
        <translation>Exportar CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="165"/>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Escrever as linhas visíveis num ficheiro CSV (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="402"/>
        <source>Query results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="403"/>
        <source>Table view result</source>
        <translation>Resultado da vista de tabela</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="405"/>
        <source>No query has been run yet</source>
        <translation>Ainda não foi executada nenhuma consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="774"/>
        <source>%1 of %2 rows</source>
        <translation>%1 de %2 linhas</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>CSV files (*.csv)</source>
        <translation>Ficheiros CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="956"/>
        <location filename="../queryview.cpp" line="964"/>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="969"/>
        <source>Exported %1 rows to %2</source>
        <translation>Exportadas %1 linhas para %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1042"/>
        <location filename="../queryview.cpp" line="1056"/>
        <source>Show Details…</source>
        <translation>Mostrar detalhes…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1044"/>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1045"/>
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1046"/>
        <source>Walk Subtree</source>
        <translation>Percorrer subárvore</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1047"/>
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1049"/>
        <location filename="../queryview.cpp" line="1057"/>
        <source>Set…</source>
        <translation>Definir…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1050"/>
        <location filename="../queryview.cpp" line="1058"/>
        <source>Add to Watches</source>
        <translation>Adicionar a monitorizações</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1070"/>
        <source>Copy Cell</source>
        <translation>Copiar célula</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1071"/>
        <source>Copy Row</source>
        <translation>Copiar linha</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1073"/>
        <source>Copy All Rows</source>
        <translation>Copiar todas as linhas</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="167"/>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="171"/>
        <source>Rotate</source>
        <translation>Rodar</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="168"/>
        <source>Refresh the current table</source>
        <translation>Atualizar a tabela atual</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="172"/>
        <source>Rotate the table by 90 degrees</source>
        <translation>Rodar a tabela 90 graus</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1064"/>
        <source>Create Row…</source>
        <translation>Criar linha…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1065"/>
        <source>Delete Row…</source>
        <translation>Eliminar linha…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1124"/>
        <location filename="../queryview.cpp" line="1132"/>
        <location filename="../queryview.cpp" line="1138"/>
        <source>Create Row</source>
        <translation>Criar linha</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1149"/>
        <source>Delete Row</source>
        <translation>Eliminar linha</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1125"/>
        <source>Row index instance (dotted numeric):</source>
        <translation>Instância de índice de linha (numérica com pontos):</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1133"/>
        <source>Invalid row index instance. Use dotted numeric arcs such as 7 or 1.2.</source>
        <translation>Instância de índice de linha inválida. Use arcos numéricos com pontos, por exemplo 7 ou 1.2.</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1139"/>
        <source>Set %1 to createAndGo(4) for instance %2?</source>
        <translation>Definir %1 como createAndGo(4) para a instância %2?</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1150"/>
        <source>Set %1 to destroy(6) for instance %2?</source>
        <translation>Definir %1 como destroy(6) para a instância %2?</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="175"/>
        <source>Auto-refresh</source>
        <translation>Atualização automática</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="176"/>
        <source>Refresh the table automatically while the Table View is open</source>
        <translation>Atualizar a tabela automaticamente enquanto a vista de tabela está aberta</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="184"/>
        <source>Refresh interval</source>
        <translation>Intervalo de atualização</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="185"/>
        <source>Seconds between automatic table refreshes</source>
        <translation>Segundos entre atualizações automáticas da tabela</translation>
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
        <translation>Localizar na árvore MIB</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16"/>
        <source>Replace Text</source>
        <translation>Substituir texto</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39"/>
        <source>R&amp;eplace:</source>
        <translation>Substitu&amp;ir:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52"/>
        <source>&amp;Find:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99"/>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120"/>
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127"/>
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;maiúsculas de minúsculas</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134"/>
        <source>Search &amp;backward</source>
        <translation>Procurar para &amp;trás</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175"/>
        <source>&amp;Replace</source>
        <translation>&amp;Substituir</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165"/>
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196"/>
        <source>Replace &amp;All</source>
        <translation>Substituir &amp;tudo</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186"/>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>SnapshotCompareDialog</name>
    <message>
        <location filename="../snapshotdialog.cpp" line="72"/>
        <source>Device Snapshot Compare</source>
        <translation>Comparar instantâneos de dispositivos</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Change</source>
        <translation>Alteração</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="83"/>
        <source>Open two snapshot files to compare.</source>
        <translation>Abra dois ficheiros de instantâneo para comparar.</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="85"/>
        <source>Open…</source>
        <translation>Abrir…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="86"/>
        <source>Export CSV…</source>
        <translation>Exportar CSV…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="87"/>
        <source>Export HTML…</source>
        <translation>Exportar HTML…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="88"/>
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="116"/>
        <source>Select Before Snapshot</source>
        <translation>Selecionar instantâneo anterior</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="121"/>
        <source>Select After Snapshot</source>
        <translation>Selecionar instantâneo posterior</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="117"/>
        <location filename="../snapshotdialog.cpp" line="122"/>
        <source>Snapshot JSON (*.json)</source>
        <translation>Instantâneo JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="195"/>
        <source>%1 added, %2 removed, %3 changed, %4 unchanged</source>
        <translation>%1 adicionados, %2 removidos, %3 alterados, %4 inalterados</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>Save Comparison CSV</source>
        <translation>Guardar comparação CSV</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>CSV files (*.csv)</source>
        <translation>Ficheiros CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>Save Comparison HTML</source>
        <translation>Guardar comparação HTML</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>HTML files (*.html)</source>
        <translation>Ficheiros HTML (*.html)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="212"/>
        <location filename="../snapshotdialog.cpp" line="230"/>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
</context>
<context>
    <name>SnmpB::NetSnmpEngine</name>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="542"/>
        <source>The session was closed before the request completed</source>
        <translation>A sessão foi fechada antes de o pedido ser concluído</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="164"/>
        <source>%1 is the display text of this type&apos;s DISPLAY-HINT (%2), not the octets to send. Type the value as hex with a 0x prefix (for example 0x00a1ff).</source>
        <translation>%1 é o texto apresentado do DISPLAY-HINT deste tipo (%2), não os octetos a enviar. Introduza o valor em hexadecimal com o prefixo 0x (por exemplo 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="99"/>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 está fora do intervalo permitido por este tipo (%2). Escreva um valor entre eles, ou um valor nomeado.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104"/>
        <source> The type is %1.</source>
        <translation> O tipo é %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130"/>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 é superior ao que TimeTicks pode representar. O contador armazena centésimos de segundo, de 0 a 4294967295 -- cerca de 497 dias -- pelo que não é possível definir uma duração superior.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139"/>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>O hexadecimal deve ter um número par de dígitos após 0x, por exemplo 0x00a1ff. Também é aceite texto simples, que é enviado como os respetivos bytes UTF-8.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="270"/>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="277"/>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 e %2 identificam valores diferentes. Escreva apenas a etiqueta, apenas o número, ou corrija o número entre parênteses.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="311"/>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2. Também é aceite um número simples.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="325"/>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 não é um número não negativo. Os contadores contam para cima: escreva um valor de 0 a 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="339"/>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 não é um número inteiro. Escreva um número ou um valor nomeado no formato &quot;etiqueta (número)&quot;.</translation>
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
        <translation>%1 não é um valor de contador de 64 bits. Escreva um número de 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="457"/>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 não é uma duração. Introduza o formato apresentado por esta aplicação (por exemplo, &quot;14d 06:56:07.89&quot; ou &quot;7.89&quot;) ou os centésimos de segundo não formatados.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="576"/>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 é demasiado elevado. Este formulário aceita números de bit até 1023, e nenhum MIB atribui nomes a bits para além de algumas dezenas; um valor mais longo deve ser introduzido em hexadecimal (por exemplo, 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589"/>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 não é um nome de bit deste tipo. Os bits com nome são: %2. Também são aceites números de bit e hexadecimal 0x.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="634"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o com pontos e numérico (por exemplo, 1.3.6.1.2.1.1.5.0); a coluna não formatada de uma linha de resultado tem exatamente este formato.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="671"/>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 não tem quatro bytes. Um endereço IPv4 tem quatro bytes: introduza-o com pontos (192.0.2.10) ou indique exatamente quatro bytes em hexadecimal (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="684"/>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 não é um endereço IPv4. Introduza-o com pontos (por exemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="691"/>
        <source>This syntax cannot be set.</source>
        <translation>Esta sintaxe não pode ser definida.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="703"/>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>O OID está vazio. Introduza-o com pontos e numérico (por exemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="708"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o com pontos e numérico (por exemplo, 1.3.6.1.2.1.1.5.0), com no máximo 128 arcos.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="718"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não é um número. Introduza-o com pontos e numérico (por exemplo, 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="727"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não cabe num subidentificador sem sinal.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="735"/>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: em %2, o segundo arco é no máximo 39 (RFC 2578, secção 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="741"/>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o primeiro arco é no máximo 2 (RFC 2578, secção 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="114"/>
        <location filename="../snmpb.cpp" line="128"/>
        <source>Unable to drop root privileges: %1</source>
        <translation>Não foi possível abandonar os privilégios de root: %1</translation>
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
        <translation>O carregamento inicial de MIB terminou em %1 ms. O separador Registo indica onde cada carregamento gastou o seu tempo (compilação vs. construção da árvore).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="589"/>
        <source>MIB Explorer</source>
        <translation>Explorador de MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="622"/>
        <source>Query Results</source>
        <translation>Resultados das consultas</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="623"/>
        <source>Watches</source>
        <translation>Monitorizações</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="624"/>
        <source>Polls</source>
        <translation>Sondagens</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="625"/>
        <source>Trap Receiver</source>
        <translation>Receptor de traps</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="626"/>
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="627"/>
        <source>Discovery</source>
        <translation>Descoberta</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="628"/>
        <source>MIB Library</source>
        <translation>Biblioteca de MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="734"/>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Não é possível guardar as definições: %1 não tem permissão de escrita.

Os perfis, os caminhos de MIB e a disposição da janela serão perdidos quando o SnmpB terminar. Corrija as permissões desse diretório ou aponte XDG_CONFIG_HOME para um diretório que lhe pertence.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="804"/>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Mudar o idioma da interface para %1? A aplicação será reiniciada.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="865"/>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>O agente &quot;%1&quot; do marcador já não existe; o agente atualmente selecionado continua em uso. Volte a adicionar o perfil ou edite o marcador.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="881"/>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>O OID marcado %1 não corresponde a um objeto nos módulos MIB carregados. Carregue o respetivo módulo ou verifique o marcador.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1179"/>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navegador de MIB SNMP, editor de MIB e recetor de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Direitos de autor&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autor original)&lt;br&gt;Página do projeto: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Projeto original: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Normas implementadas&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Privacidade USM — AES, RFC 3826&lt;br&gt;Autenticação USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP sobre TCP — RFC 3430&lt;br&gt;SNMP sobre TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Descoberta de engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) é um modelo de controlo de acesso do lado do agente e não é implementado por uma aplicação de gestão.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Compilado com&lt;/b&gt;&lt;br&gt;net-snmp %2 (motor SNMP e compilador de MIB) — &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licença&lt;/b&gt;&lt;br&gt;Este programa é software livre: pode redistribuí-lo e/ou modificá-lo nos termos da GNU General Public License, tal como publicada pela Free Software Foundation, na versão 2 da Licença, ou (à sua escolha) em qualquer versão posterior.&lt;br&gt;Este programa é distribuído na esperança de que seja útil, mas SEM QUALQUER GARANTIA; sem sequer a garantia implícita de COMERCIALIZAÇÃO ou ADEQUAÇÃO A UM DETERMINADO FIM. Consulte a GNU General Public License para mais detalhes: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Código-fonte&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1245"/>
        <source>Build %1</source>
        <translation>Compilação %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1247"/>
        <source>About SnmpB</source>
        <translation>Acerca do SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="479"/>
        <location filename="../snmpb.cpp" line="939"/>
        <location filename="../snmpb.cpp" line="949"/>
        <location filename="../snmpb.cpp" line="958"/>
        <source>Go to OID</source>
        <translation>Ir para OID</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="480"/>
        <location filename="../snmpb.cpp" line="959"/>
        <source>No loaded MIB node matches OID %1. Load the module that defines it in Tools -&gt; MIB Library.</source>
        <translation>Nenhum nó MIB carregado corresponde ao OID %1. Carregue o módulo que o define em Ferramentas -&gt; Biblioteca MIB.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="940"/>
        <source>OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):</source>
        <translation>OID (numérico separado por pontos, por exemplo 1.3.6.1.2.1.1.5.0):</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="164"/>
        <source>build %1</source>
        <translation>compilação %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="303"/>
        <location filename="../snmpb.cpp" line="320"/>
        <source>Device Snapshot</source>
        <translation>Instantâneo do dispositivo</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="311"/>
        <source>Save Device Snapshot</source>
        <translation>Guardar instantâneo do dispositivo</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="312"/>
        <source>JSON files (*.json)</source>
        <translation>Ficheiros JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="321"/>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="325"/>
        <source>Snapshot saved to %1</source>
        <translation>Instantâneo guardado em %1</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="55"/>
        <source>Poll graph</source>
        <translation>Gráfico de sondagem</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="56"/>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Ainda não há amostras. O gráfico vai sendo preenchido à medida que a sondagem decorre.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62"/>
        <source>%1 is not set.</source>
        <translation>%1 não está definido.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67"/>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 tem de ser um caminho absoluto: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74"/>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 não pode conter &quot;..&quot;: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82"/>
        <source>%1 does not exist: %2</source>
        <translation>%1 não existe: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87"/>
        <source>%1 is not a directory: %2</source>
        <translation>%1 não é um diretório: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92"/>
        <source>%1 is not a file: %2</source>
        <translation>%1 não é um ficheiro: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114"/>
        <source>cannot read the certificate: %1</source>
        <translation>não é possível ler o certificado: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121"/>
        <source>not a PEM certificate: %1</source>
        <translation>não é um certificado PEM: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133"/>
        <source>cannot read the private key: %1</source>
        <translation>não é possível ler a chave privada: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="215"/>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>O nome de segurança TLS está vazio. O agente deriva-o do certificado do cliente e o controlo de acesso é verificado com base nele.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="222"/>
        <source>Unsupported minimum TLS version.</source>
        <translation>Versão mínima de TLS não suportada.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="259"/>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>A chave privada não pertence ao certificado: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="267"/>
        <source>The client certificate is not valid yet: %1</source>
        <translation>O certificado do cliente ainda não é válido: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="274"/>
        <source>The client certificate has expired: %1</source>
        <translation>O certificado do cliente expirou: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="287"/>
        <source>Cannot allocate the trust store.</source>
        <translation>Não é possível alocar o armazenamento de confiança.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="298"/>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>O armazenamento de confiança não contém certificados de CA utilizáveis (para um diretório, execute c_rehash): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="313"/>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>A impressão digital fixada tem de ser um resumo SHA-256 (64 dígitos hexadecimais).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="346"/>
        <source>Trap log (%1)</source>
        <translation>Registo de traps (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="795"/>
        <source>Export All Traps…</source>
        <translation>Exportar todas as traps…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="796"/>
        <source>Export Selected Traps…</source>
        <translation>Exportar traps selecionadas…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="841"/>
        <source>Clear Log</source>
        <translation>Limpar registo</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1070"/>
        <location filename="../trap.cpp" line="1083"/>
        <location filename="../trap.cpp" line="1103"/>
        <location filename="../trap.cpp" line="1152"/>
        <source>Export traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1071"/>
        <source>There is no trap to export.</source>
        <translation>Não há traps para exportar.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1075"/>
        <source>CSV file (*.csv)</source>
        <translation>Ficheiro CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1076"/>
        <source>JSON file (*.json)</source>
        <translation>Ficheiro JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1104"/>
        <location filename="../trap.cpp" line="1153"/>
        <source>Cannot write %1: %2</source>
        <translation>Não é possível escrever %1: %2</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="803"/>
        <source>Acknowledge Selected</source>
        <translation>Confirmar selecionados</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="804"/>
        <source>Unacknowledge Selected</source>
        <translation>Cancelar confirmação dos selecionados</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="817"/>
        <source>Suppress This Notification Type</source>
        <translation>Suprimir este tipo de notificação</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="818"/>
        <source>Suppress This Source</source>
        <translation>Suprimir esta origem</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="824"/>
        <source>Clear Suppression Rules</source>
        <translation>Limpar regras de supressão</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="826"/>
        <source>Delay Hook for This Notification…</source>
        <translation>Atrasar ação para esta notificação…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="830"/>
        <source>Cancel Delayed Hooks for This Notification Type</source>
        <translation>Cancelar ações atrasadas para este tipo de notificação</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="834"/>
        <source>Cancel Delayed Hooks for This Source</source>
        <translation>Cancelar ações atrasadas para esta origem</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="838"/>
        <source>Clear Delay and Cancellation Rules</source>
        <translation>Limpar regras de atraso e cancelamento</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="888"/>
        <source>Delay notification command</source>
        <translation>Atrasar comando de notificação</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="889"/>
        <source>Delay in milliseconds:</source>
        <translation>Atraso em milissegundos:</translation>
    </message>
</context>
<context>
    <name>TrapHook</name>
    <message>
        <location filename="../traphook.cpp" line="216"/>
        <source>Could not start notification command: %1</source>
        <translation>Não foi possível iniciar o comando de notificação: %1</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="199"/>
        <source>Notification command crashed.</source>
        <translation>O comando de notificação terminou inesperadamente.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="202"/>
        <source>Notification command exited with status %1.</source>
        <translation>O comando de notificação terminou com o estado %1.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="141"/>
        <source>Notification command is empty or invalid.</source>
        <translation>O comando de notificação está vazio ou é inválido.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="78"/>
        <source>Notification command queue is full; further notifications are dropped.</source>
        <translation>A fila de comandos de notificação está cheia; as notificações seguintes são descartadas.</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="173"/>
        <source>Notification command timed out after %1 ms.</source>
        <translation>O comando de notificação excedeu o tempo limite após %1 ms.</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unidades:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="147"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Módulo:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Empresa:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="181"/>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="188"/>
        <source>Community: %1</source>
        <translation>Comunidade: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="209"/>
        <source>Bindings (%1)</source>
        <translation>Ligações (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="81"/>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="85"/>
        <source>Major</source>
        <translation>Grave</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="87"/>
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="88"/>
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="93"/>
        <source>Yes</source>
        <translation>Sim</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="132"/>
        <source>Name:</source>
        <translation>Nome:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="154"/>
        <source>Reference:</source>
        <translation>Referência:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="162"/>
        <source>Description:</source>
        <translation>Descrição:</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="204"/>
        <source>Notification command suppressed by rule: %1</source>
        <translation>Comando de notificação suprimido pela regra: %1</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22"/>
        <source>SNMPv3 USM Profiles</source>
        <translation>Perfis USM SNMPv3</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72"/>
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101"/>
        <location filename="../usmprofile.ui" line="137"/>
        <source>None</source>
        <translation>Nenhum</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="175"/>
        <source>Privacy Protocol</source>
        <translation>Protocolo de privacidade</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="186"/>
        <source>Authentication Password</source>
        <translation>Palavra-passe de autenticação</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="197"/>
        <source>Authentication Protocol</source>
        <translation>Protocolo de autenticação</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="208"/>
        <source>Privacy Password</source>
        <translation>Palavra-passe de privacidade</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="222"/>
        <source>User</source>
        <translation>Utilizador</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="250"/>
        <source>Security User Name</source>
        <translation>Nome de utilizador de segurança</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="663"/>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>A frase-passe tem menos de 8 octetos (o mínimo da RFC 3414; é localizada a partir dos seus bytes UTF-8 e os caracteres não ASCII contam mais do que um byte cada).</translation>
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
        <translation>&amp;Novo perfil USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="186"/>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Eliminar perfil USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="324"/>
        <source>USM users</source>
        <translation>Utilizadores USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="333"/>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os utilizadores USM: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o porta-chaves está bloqueado. Nada foi escrito; os utilizadores no disco não foram alterados.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="480"/>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16"/>
        <source>Multiple Variable Bindings</source>
        <translation>Múltiplas ligações de variáveis</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22"/>
        <source>Binding Operation</source>
        <translation>Operação de ligação</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106"/>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123"/>
        <source>SNMP Operation</source>
        <translation>Operação SNMP</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28"/>
        <source>&amp;New</source>
        <translation>&amp;Novo</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42"/>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56"/>
        <source>&amp;Delete</source>
        <translation>&amp;Eliminar</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67"/>
        <source>Delete A&amp;ll</source>
        <translation>Eliminar &amp;Tudo</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81"/>
        <source>Move &amp;Up</source>
        <translation>Mover para &amp;Cima</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95"/>
        <source>Move Do&amp;wn</source>
        <translation>Mover para &amp;Baixo</translation>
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
        <translation>Nome</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199"/>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="73"/>
        <location filename="../varbindsdialog.cpp" line="117"/>
        <source>New VarBind</source>
        <translation>Nova VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="151"/>
        <location filename="../varbindsdialog.cpp" line="157"/>
        <source>Edit VarBind</source>
        <translation>Editar VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152"/>
        <source>Select a single variable binding</source>
        <translation>Selecione uma única ligação de variável</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49"/>
        <source>changed</source>
        <translation>alterado</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="83"/>
        <source>previous: %1</source>
        <translation>anterior: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="119"/>
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="121"/>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="122"/>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="123"/>
        <source>Changed</source>
        <translation>Alterado</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="31"/>
        <source>Add Current</source>
        <translation>Adicionar atual</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32"/>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Afixar o OID apresentado atualmente na barra de endereço</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33"/>
        <source>Add watch</source>
        <translation>Adicionar monitorização</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="35"/>
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36"/>
        <source>Remove the selected watch (Delete)</source>
        <translation>Remover a monitorização selecionada (Delete)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="37"/>
        <source>Remove watch</source>
        <translation>Remover monitorização</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39"/>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="41"/>
        <source>Query every watch against the currently selected agent</source>
        <translation>Consultar todas as monitorizações no agente atualmente selecionado</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="42"/>
        <source>Refresh watches</source>
        <translation>Atualizar monitorizações</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="65"/>
        <source>Watches</source>
        <translation>Monitorizações</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="156"/>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Ainda não há monitorizações afixadas. Adicione uma a partir da barra de endereço.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="178"/>
        <source>%1 watches restored from the previous session.</source>
        <translation>Foram restauradas %1 monitorizações da sessão anterior.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="187"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultados, ou introduza um OID, e adicione novamente a monitorização.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="200"/>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 já está afixado. Uma monitorização responde a uma pergunta uma vez, não duas.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="206"/>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Afixou %1. Prima Atualizar para o consultar.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="216"/>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Nada para atualizar. Adicione primeiro uma monitorização.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="223"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de arranque no separador Registo e volte a atualizar.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="231"/>
        <source>Another SNMP operation is in progress; the watch refresh was skipped.</source>
        <translation>Está em curso outra operação SNMP; a atualização da monitorização foi ignorada.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="285"/>
        <source>%1 answered</source>
        <translation>%1 respondeu</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="286"/>
        <source>%1 failed</source>
        <translation>%1 falhou</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="287"/>
        <source>%1 changed</source>
        <translation>%1 mudou</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="289"/>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 não consultado: o pedido falhou e as monitorizações restantes vão para o mesmo agente.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="291"/>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Atualizadas %1 monitorizações: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="292"/>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="311"/>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Nenhuma monitorização selecionada. Clique ou mova-se com as setas até uma linha e remova-a.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="320"/>
        <source>Removed the watch for %1.</source>
        <translation>Removeu a monitorização de %1.</translation>
    </message>
</context>
</TS>
