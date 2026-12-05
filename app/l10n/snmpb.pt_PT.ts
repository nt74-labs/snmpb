<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="pt_PT">
<context>
    <name>Agent</name>
    <message>
        <source>not listening</source>
        <translation>não está à escuta</translation>
    </message>
    <message>
        <source>reception disabled: %1</source>
        <translation>receção desativada: %1</translation>
    </message>
    <message>
        <source>listening on %1</source>
        <translation>à escuta em %1</translation>
    </message>
    <message>
        <source>Rejected</source>
        <translation>Rejeitado</translation>
    </message>
    <message>
        <source>Unknown</source>
        <translation>Desconhecido</translation>
    </message>
    <message>
        <source>Notification rejected: %1</source>
        <translation>Notificação rejeitada: %1</translation>
    </message>
    <message>
        <source>the file has no entry for this installation</source>
        <translation>o ficheiro não tem entrada para esta instalação</translation>
    </message>
    <message>
        <source>the file could not be opened</source>
        <translation>não foi possível abrir o ficheiro</translation>
    </message>
    <message>
        <source>the stored engine ID is too long</source>
        <translation>o engine ID armazenado é demasiado longo</translation>
    </message>
    <message>
        <source>the file is damaged</source>
        <translation>o ficheiro está danificado</translation>
    </message>
    <message>
        <source>the file could not be created (is the directory writable?)</source>
        <translation>não foi possível criar o ficheiro (é possível escrever no diretório?)</translation>
    </message>
    <message>
        <source>the new file could not be moved into place</source>
        <translation>não foi possível mover o novo ficheiro para o local</translation>
    </message>
    <message>
        <source>status %1</source>
        <translation>estado %1</translation>
    </message>
    <message>
        <source>Trap reception on %1 stopped: the socket failed permanently.</source>
        <translation>Receção de traps em %1 parou: o socket falhou permanentemente.</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Não foi possível ler o contador de arranque do engine SNMPv3 a partir de %1:
%2.

Os pedidos SNMPv3 continuam a funcionar; o contador começa em zero, pelo que um agente que se lembre deste cliente pode responder NotInTimeWindow até que volte a ser reconhecido.</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>Não foi possível escrever o contador de arranque do engine SNMPv3 em %1:
%2.

Corrija as permissões desse diretório. Sem o contador, um agente pode rejeitar os pedidos deste cliente como repetições após um reinício.</translation>
    </message>
    <message>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Não foi possível criar o modelo de processamento de mensagens SNMPv3: %1.

O SNMPv1 e o v2c não são afetados; os pedidos SNMPv3 falharão até isto ser corrigido.</translation>
    </message>
    <message>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Não foi possível carregar o ficheiro de utilizadores USM %1 (%2). Os pedidos SNMPv3 falharão com Unknown SecurityName até os utilizadores serem reintroduzidos.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de arranque no separador Registo.</translation>
    </message>
    <message>
        <source>The OID of this request is not valid: %1</source>
        <translation>O OID deste pedido não é válido: %1</translation>
    </message>
    <message>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>O perfil TLS &quot;%1&quot; requer SNMPv3 (TSM). Selecione SNMPv3 para este agente.</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation>Endereço ou nome DNS inválido: %1</translation>
    </message>
    <message>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>As definições TLS do perfil &quot;%1&quot; não podem ser usadas: %2</translation>
    </message>
    <message>
        <source>Could not establish the TLS context of profile &quot;%1&quot;: %2</source>
        <translation>Não foi possível estabelecer o contexto TLS do perfil &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>Could not send the %1 request: %2</source>
        <translation>Não foi possível enviar o pedido %1: %2</translation>
    </message>
    <message>
        <source>Query started</source>
        <translation>Consulta iniciada</translation>
    </message>
    <message>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Concluído: 1 pedido(s), 1 objeto(s) — um único objeto sem nada abaixo dele, pelo que foi usado GET.</translation>
    </message>
    <message>
        <source>The response contained no variable bindings</source>
        <translation>A resposta não continha nenhum varbind.</translation>
    </message>
    <message>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID não está a aumentar: a travessia parou em %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Parou após %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Concluído: %1 pedido(s), %2 objeto(s)</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>O agente em %1:%2 não respondeu ao pedido de engine-ID da RFC 5343:
%3

Ou a ligação TLS nunca foi estabelecida, ou foi estabelecida e o agente não responde a snmpEngineID.0. Verifique se o agente serve TLS nessa porta e se confia neste certificado de cliente; se ambas as condições se verificarem, introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>A ligação TLS a %1:%2 falhou antes da troca de engine ID:
%3

Verifique se o agente aceita TLS nessa porta e se confia neste certificado de cliente.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>A resposta de engine ID do agente não continha nenhum varbind.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>O agente respondeu ao pedido de engine ID com %1.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation>O agente devolveu um engine ID vazio.

Introduza o engine ID do agente no campo de contexto SNMPv3 do perfil.</translation>
    </message>
    <message>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>O pedido não foi construído: o perfil de agente atual não pode ser usado (ver a mensagem acabada de mostrar).</translation>
    </message>
    <message>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>O perfil de agente &quot;%1&quot; já não existe. Adicione-o novamente ou remova esta série da sondagem.</translation>
    </message>
    <message>
        <source>The agent did not answer: %1</source>
        <translation>O agente não respondeu: %1</translation>
    </message>
    <message>
        <source>The agent refused the request: %1</source>
        <translation>O agente recusou o pedido: %1</translation>
    </message>
    <message>
        <source>End of MIB View</source>
        <translation>Fim da vista MIB</translation>
    </message>
    <message>
        <source>INFORM not answered: %1</source>
        <translation>INFORM sem resposta: %1</translation>
    </message>
    <message>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Parou após %1 pedido(s), %2 linha(s)</translation>
    </message>
    <message>
        <source>Loading %1…</source>
        <translation>A carregar %1…</translation>
    </message>
    <message>
        <source>Transport error: %1</source>
        <translation>Erro de transporte: %1</translation>
    </message>
    <message>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>nada em %1 ou abaixo; o próximo objeto do agente é %2</translation>
    </message>
    <message>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 é o nó de um escalar; a sua instância é %1.0</translation>
    </message>
    <message>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 é um nó do tipo %2, não uma instância; utilize Get Next, Bulk ou Walk para alcançar as instâncias abaixo dele</translation>
    </message>
    <message>
        <source>table</source>
        <translation>tabela</translation>
    </message>
    <message>
        <source>table column</source>
        <translation>coluna da tabela</translation>
    </message>
    <message>
        <source>group</source>
        <translation>grupo</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Concluído: 0 objeto(s): o agente não devolveu nada em %1 ou abaixo.</translation>
    </message>
    <message>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Concluído: 0 objeto(s): %1.</translation>
    </message>
    <message>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID(s) duplicado(s) consolidado(s)</translation>
    </message>
    <message>
        <source>Set finished: %1 object(s)</source>
        <translation>Set concluído: %1 objeto(s)</translation>
    </message>
    <message>
        <source>Set failed: %1</source>
        <translation>Set falhou: %1</translation>
    </message>
    <message>
        <source>Set started</source>
        <translation>Set iniciado</translation>
    </message>
    <message>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>A abortar: a seleção não é uma tabela nem uma linha</translation>
    </message>
    <message>
        <source>Aborting: the table has no row</source>
        <translation>A abortar: a tabela não tem nenhuma linha</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Instância</translation>
    </message>
    <message>
        <source>Collecting table objects…</source>
        <translation>A recolher objetos da tabela…</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the first row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar o primeiro pedido de linha</translation>
    </message>
    <message>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID não está a aumentar: o agente devolveu %1 novamente</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar um pedido de linha</translation>
    </message>
    <message>
        <source>Could not read the table: could not send a cell request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar um pedido de célula</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <source>Could not read the table: %1</source>
        <translation>Não foi possível ler a tabela: %1</translation>
    </message>
    <message>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Tempo limite: sem resposta de %1 após %2s x %3 tentativas</translation>
    </message>
    <message>
        <source>No response received: %1</source>
        <translation>Nenhuma resposta recebida: %1</translation>
    </message>
    <message>
        <source>Could not read the table: could not send the next row request</source>
        <translation>Não foi possível ler a tabela: não foi possível enviar o pedido da linha seguinte</translation>
    </message>
    <message>
        <source>Finished: %1 row(s)</source>
        <translation>Concluído: %1 linha(s)</translation>
    </message>
    <message>
        <source>Select the table instance to query</source>
        <translation>Selecione a instância da tabela a consultar</translation>
    </message>
    <message>
        <source>Type the table instance to query</source>
        <translation>Introduza a instância da tabela a consultar</translation>
    </message>
    <message>
        <source>Type an Instance</source>
        <translation>Introduza uma instância</translation>
    </message>
    <message>
        <source>No Such Object</source>
        <translation>Objeto inexistente</translation>
    </message>
    <message>
        <source>No Such Instance</source>
        <translation>Instância inexistente</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <source>Profile</source>
        <translation>Perfil</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Target SNMP Agent</source>
        <translation>Agente SNMP de destino</translation>
    </message>
    <message>
        <source>Address/hostname</source>
        <translation>Endereço/nome do anfitrião</translation>
    </message>
    <message>
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
    </message>
    <message>
        <source>Timeout and Retries</source>
        <translation>Timeout e tentativas</translation>
    </message>
    <message>
        <source>Timeout (sec)</source>
        <translation>Timeout (s)</translation>
    </message>
    <message>
        <source>Retries</source>
        <translation>Tentativas</translation>
    </message>
    <message>
        <source>Select the SNMP version to use</source>
        <translation>Selecione a versão SNMP a utilizar</translation>
    </message>
    <message>
        <source>Supported SNMP Version</source>
        <translation>Versão SNMP suportada</translation>
    </message>
    <message>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>As community strings específicas do SNMPv1/v2c podem ser introduzidas aqui</translation>
    </message>
    <message>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Comunidades</translation>
    </message>
    <message>
        <source>Read community</source>
        <translation>Comunidade de leitura</translation>
    </message>
    <message>
        <source>Write community</source>
        <translation>Comunidade de escrita</translation>
    </message>
    <message>
        <source>SNMP Agent Profiles</source>
        <translation>Perfis de agente SNMP</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP é a predefinição do SNMP. O TCP é a RFC 3430, para agentes que não aceitam datagramas (ou que uma firewall só deixa passar como fluxo).</translation>
    </message>
    <message>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) ou TLS sobre TCP (RFC 6353). O TLS exige SNMPv3 com o Transport Security Model (TSM); os campos de utilizador USM não se aplicam.</translation>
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
        <translation> s</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades gerais&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Não repetidores</translation>
    </message>
    <message>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Máximo de repetições</translation>
    </message>
    <message>
        <source>SNMPv3 context</source>
        <translation>Contexto SNMPv3</translation>
    </message>
    <message>
        <source>Context Name</source>
        <translation>Nome do contexto</translation>
    </message>
    <message>
        <source>Context Engine ID</source>
        <translation>Engine ID do contexto</translation>
    </message>
    <message>
        <source>SNMPv3 user (USM)</source>
        <translation>Utilizador SNMPv3 (USM)</translation>
    </message>
    <message>
        <source>Security Level</source>
        <translation>Nível de segurança</translation>
    </message>
    <message>
        <source>Security Name</source>
        <translation>Nome de segurança</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>O TLS é SNMPv3 com o Transport Security Model (RFC 5591): o certificado prova a identidade, pelo que não é utilizado qualquer utilizador USM. O nome de segurança abaixo tem de corresponder ao que o agente obtém a partir deste certificado de cliente (net-snmp: certSecName; SNMP4J: o mapeamento do certificado). Os caminhos têm de ser absolutos.</translation>
    </message>
    <message>
        <source>Client certificate</source>
        <translation>Certificado de cliente</translation>
    </message>
    <message>
        <source>Certificate (PEM)</source>
        <translation>Certificado (PEM)</translation>
    </message>
    <message>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <source>Private key (PEM)</source>
        <translation>Chave privada (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Palavra-passe da chave</translation>
    </message>
    <message>
        <source>Trust store (CA)</source>
        <translation>Arquivo de confiança (CA)</translation>
    </message>
    <message>
        <source>Security name (TSM)</source>
        <translation>Nome de segurança (TSM)</translation>
    </message>
    <message>
        <source>Server verification</source>
        <translation>Verificação do servidor</translation>
    </message>
    <message>
        <source>Expected server identity</source>
        <translation>Identidade esperada do servidor</translation>
    </message>
    <message>
        <source>profile address when empty</source>
        <translation>endereço do perfil quando vazio</translation>
    </message>
    <message>
        <source>Minimum TLS version</source>
        <translation>Versão mínima de TLS</translation>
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
        <translation>Verificar a identidade do certificado do servidor</translation>
    </message>
    <message>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Impressão digital SHA-256 fixada</translation>
    </message>
    <message>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>opcional; AA:BB:… ou 64 dígitos hexadecimais</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <source>At least one protocol must be selected
</source>
        <translation>É necessário selecionar pelo menos um protocolo
</translation>
    </message>
    <message>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>A comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255 octetos).</translation>
    </message>
    <message>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>A comunidade ocupa mais de 255 bytes na rede (limite da RFC 3584; os caracteres não ASCII ocupam mais de um byte cada).</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>O context engine ID tem de ter um número par de dígitos hexadecimais (por exemplo 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>O context engine ID descodifica para %1 octetos, mas a RFC 3411 limita o snmpEngineID a 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <source>&amp;New agent profile</source>
        <translation>&amp;Novo perfil de agente</translation>
    </message>
    <message>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Eliminar perfil de agente</translation>
    </message>
    <message>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Endereço IP, literal IPv6 ([::1]) ou nome DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <source>agent profiles</source>
        <translation>perfis de agente</translation>
    </message>
    <message>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os perfis de agente: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o porta-chaves está bloqueado. Nada foi escrito; os perfis no disco estão inalterados.</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <source>TLS profile</source>
        <translation>Perfil TLS</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>O perfil &quot;%1&quot; ainda não pode ser utilizado:

%2</translation>
    </message>
    <message>
        <source>Select the TLS client certificate</source>
        <translation>Selecionar o certificado de cliente TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt *.cer);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Select the TLS client private key</source>
        <translation>Selecionar a chave privada de cliente TLS</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.key);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Selecionar o armazenamento de confiança TLS (um ficheiro de CA ou escreva um diretório)</translation>
    </message>
    <message>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Ficheiros PEM (*.pem *.crt);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <source>(unnamed profile)</source>
        <translation>(perfil sem nome)</translation>
    </message>
    <message>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>O perfil &quot;%1&quot; tem uma porta inválida &quot;%2&quot;.

A porta é um número entre 1 e 65535: o SNMP utiliza a 161 para consultas e a 162 para notificações.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <source>Expand</source>
        <translation>Expandir</translation>
    </message>
    <message>
        <source>Collapse</source>
        <translation>Reduzir</translation>
    </message>
    <message>
        <source>Find</source>
        <translation>Localizar</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Adicionar agente(s) à lista de perfis</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Perfil de agente</translation>
    </message>
    <message>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Selecione um perfil de agente válido antes de iniciar uma descoberta</translation>
    </message>
    <message>
        <source>&quot;From&quot; address</source>
        <translation>Endereço &quot;De&quot;</translation>
    </message>
    <message>
        <source>Invalid Address: %1</source>
        <translation>Endereço inválido: %1</translation>
    </message>
    <message>
        <source>&quot;To&quot; address</source>
        <translation>Endereço &quot;Para&quot;</translation>
    </message>
    <message>
        <source>IP version mismatch</source>
        <translation>Versão de IP incompatível</translation>
    </message>
    <message>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Versão do endereço IP incompatível: %1 -&gt; %2</translation>
    </message>
    <message>
        <source>IP transport</source>
        <translation>Transporte IP</translation>
    </message>
    <message>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Endereço IPv4 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <source>Invalid address range</source>
        <translation>Intervalo de endereços inválido</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>O endereço &quot;Para&quot; tem de ser superior ao endereço &quot;De&quot;</translation>
    </message>
    <message>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Endereço IPv6 especificado, mas o transporte não está disponível (ver menu Opções-&gt;Preferências-&gt;Transporte)</translation>
    </message>
    <message>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>O endereço &quot;Para&quot; tem de ser superior ao endereço &quot;De&quot;, com um intervalo não superior a 2^64 endereços</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <source>Unsupported transport type</source>
        <translation>Tipo de transporte não suportado</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <source>Find Text</source>
        <translation>Localizar texto</translation>
    </message>
    <message>
        <source>F&amp;ind:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>&amp;Distinguir maiúsculas de minúsculas</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Procurar para &amp;trás</translation>
    </message>
    <message>
        <source>&amp;Find Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <source>Go to Line</source>
        <translation>Ir para a linha</translation>
    </message>
    <message>
        <source>&amp;Line:</source>
        <translation>&amp;Linha:</translation>
    </message>
    <message>
        <source>&amp;Go to</source>
        <translation>&amp;Ir para</translation>
    </message>
    <message>
        <source>&amp;Cancel</source>
        <translation>&amp;Cancelar</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <source>Getting started</source>
        <translation>Introdução</translation>
    </message>
    <message>
        <source>How to</source>
        <translation>Como fazer</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <source>Troubleshooting</source>
        <translation>Resolução de problemas</translation>
    </message>
    <message>
        <source>Terminology</source>
        <translation>Terminologia</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <source>Raw bytes</source>
        <translation>Bytes em bruto</translation>
    </message>
    <message>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Os bytes enviados pelo agente, como grelha hexadecimal</translation>
    </message>
    <message>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <source>(no octets)</source>
        <translation>(sem octetos)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <source>&amp;Settings</source>
        <translation>&amp;Configurações</translation>
    </message>
    <message>
        <source>Remote SNMP Agent</source>
        <translation>Agente SNMP remoto</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <source>Verification log</source>
        <translation>Registo de verificação</translation>
    </message>
    <message>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Descoberta</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>seg.</translation>
    </message>
    <message>
        <source>Use probe packet for SNMPv3</source>
        <translation>Utilizar pacote de sonda para SNMPv3</translation>
    </message>
    <message>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Utilizar definições do perfil de agente SNMP</translation>
    </message>
    <message>
        <source>Scan range</source>
        <translation>Intervalo de varrimento</translation>
    </message>
    <message>
        <source>To address</source>
        <translation>Endereço de destino</translation>
    </message>
    <message>
        <source>From address</source>
        <translation>Endereço de origem</translation>
    </message>
    <message>
        <source>Local subnet(s)</source>
        <translation>Sub-rede(s) local(ais)</translation>
    </message>
    <message>
        <source>IP networks</source>
        <translation>Redes IP</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Address/Port</source>
        <translation>Endereço/Porta</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <source>Contact Person</source>
        <translation>Pessoa de contacto</translation>
    </message>
    <message>
        <source>System Location</source>
        <translation>Localização do sistema</translation>
    </message>
    <message>
        <source>System Description</source>
        <translation>Descrição do sistema</translation>
    </message>
    <message>
        <source>Abort</source>
        <translation>Abortar</translation>
    </message>
    <message>
        <source>Scan</source>
        <translation>Varrer</translation>
    </message>
    <message>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Navegador de MIB SNMP</translation>
    </message>
    <message>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Navegador de MIB SNMP</translation>
    </message>
    <message>
        <source>MIB tree</source>
        <translation>Árvore MIB</translation>
    </message>
    <message>
        <source>SNMP agent settings</source>
        <translation>Definições do agente SNMP</translation>
    </message>
    <message>
        <source>Object details</source>
        <translation>Detalhes do objeto</translation>
    </message>
    <message>
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <source>Loaded MIB module</source>
        <translation>Módulo MIB carregado</translation>
    </message>
    <message>
        <source>Timeout per protocol version</source>
        <translation>Tempo limite por versão de protocolo</translation>
    </message>
    <message>
        <source>Discovery agent settings</source>
        <translation>Definições do agente de descoberta</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Tempo de atividade</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Recetor de traps</translation>
    </message>
    <message>
        <source>Trap log</source>
        <translation>Registo de traps</translation>
    </message>
    <message>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Hora</translation>
    </message>
    <message>
        <source>Timestamp</source>
        <translation>Data/hora</translation>
    </message>
    <message>
        <source>Notification Type</source>
        <translation>Tipo de notificação</translation>
    </message>
    <message>
        <source>Message Type</source>
        <translation>Tipo de mensagem</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <source>Agent Address</source>
        <translation>Endereço do agente</translation>
    </message>
    <message>
        <source>Agent Port</source>
        <translation>Porta do agente</translation>
    </message>
    <message>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Marcadores</translation>
    </message>
    <message>
        <source>Po&amp;lls</source>
        <translation>So&amp;ndagens</translation>
    </message>
    <message>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Novo módulo MIB…</translation>
    </message>
    <message>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Abrir módulo MIB…</translation>
    </message>
    <message>
        <source>&amp;Save</source>
        <translation>&amp;Guardar</translation>
    </message>
    <message>
        <source>Save &amp;As…</source>
        <translation>Guardar &amp;Como…</translation>
    </message>
    <message>
        <source>Export &amp;Traps…</source>
        <translation>Exportar &amp;Armadilhas…</translation>
    </message>
    <message>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Acerca do SnmpB</translation>
    </message>
    <message>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recarregar Índice MIB</translation>
    </message>
    <message>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Voltar a ler os caminhos de pesquisa de MIB e reconstruir a árvore MIB</translation>
    </message>
    <message>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importar MIBs…</translation>
    </message>
    <message>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copiar ficheiros MIB do fornecedor para a biblioteca e carregá-los</translation>
    </message>
    <message>
        <source>MIB &amp;Library</source>
        <translation>&amp;Biblioteca de MIB</translation>
    </message>
    <message>
        <source>List every indexed MIB module</source>
        <translation>Listar todos os módulos MIB indexados</translation>
    </message>
    <message>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Verificar Sintaxe</translation>
    </message>
    <message>
        <source>Run the structural checks and list every finding</source>
        <translation>Executar as verificações estruturais e listar todas as ocorrências</translation>
    </message>
    <message>
        <source>&amp;Format Document</source>
        <translation>&amp;Formatar Documento</translation>
    </message>
    <message>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Voltar a indentar o módulo conforme a disposição dos RFC</translation>
    </message>
    <message>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Verificar Sintaxe MIB</translation>
    </message>
    <message>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extrair Módulo MIB do RFC…</translation>
    </message>
    <message>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Perfis de Agente…</translation>
    </message>
    <message>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Árvore MIB</translation>
    </message>
    <message>
        <source>MIB M&amp;odules</source>
        <translation>M&amp;ódulos MIB</translation>
    </message>
    <message>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Editor de MIB</translation>
    </message>
    <message>
        <source>&amp;Discovery</source>
        <translation>&amp;Descoberta</translation>
    </message>
    <message>
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Recetor de Traps</translation>
    </message>
    <message>
        <source>&amp;Log</source>
        <translation>&amp;Registo</translation>
    </message>
    <message>
        <source>&amp;Polls</source>
        <translation>&amp;Sondagens</translation>
    </message>
    <message>
        <source>E&amp;xpand All</source>
        <translation>E&amp;xpandir Tudo</translation>
    </message>
    <message>
        <source>&amp;Collapse All</source>
        <translation>&amp;Recolher Tudo</translation>
    </message>
    <message>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Atalhos de Teclado</translation>
    </message>
    <message>
        <source>About &amp;Qt</source>
        <translation>Acerca do &amp;Qt</translation>
    </message>
    <message>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Perfis &amp;USM de SNMPv3…</translation>
    </message>
    <message>
        <source>&amp;Preferences…</source>
        <translation>&amp;Preferências…</translation>
    </message>
    <message>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Ir para a Linha…</translation>
    </message>
    <message>
        <source>Find in Results</source>
        <translation>Localizar nos Resultados</translation>
    </message>
    <message>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <source>&amp;Find…</source>
        <translation>&amp;Localizar…</translation>
    </message>
    <message>
        <source>&amp;Replace…</source>
        <translation>&amp;Substituir…</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;Seguinte</translation>
    </message>
    <message>
        <source>Find Next</source>
        <translation>Localizar seguinte</translation>
    </message>
    <message>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Múltiplas ligações de variáveis…</translation>
    </message>
    <message>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Parar walk</translation>
    </message>
    <message>
        <source>Trap content</source>
        <translation>Conteúdo do trap</translation>
    </message>
    <message>
        <source>Trap info</source>
        <translation>Informação do trap</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <source>Enable SNMP stack logging</source>
        <translation>Ativar registo da pilha SNMP</translation>
    </message>
    <message>
        <source>Logging levels</source>
        <translation>Níveis de registo</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <source>Event</source>
        <translation>Evento</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <source>Debug</source>
        <translation>Depuração</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <source>&amp;Operations</source>
        <translation>&amp;Operações</translation>
    </message>
    <message>
        <source>&amp;Help</source>
        <translation>&amp;Ajuda</translation>
    </message>
    <message>
        <source>&amp;Tools</source>
        <translation>&amp;Ferramentas</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Novo</translation>
    </message>
    <message>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <source>Open</source>
        <translation>Abrir</translation>
    </message>
    <message>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <source>Save As</source>
        <translation>Guardar como</translation>
    </message>
    <message>
        <source>Export Traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <source>Export &amp;Query Results…</source>
        <translation>Exportar &amp;resultados da consulta…</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <source>E&amp;xit</source>
        <translation>S&amp;air</translation>
    </message>
    <message>
        <source>Exit</source>
        <translation>Sair</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Sobre</translation>
    </message>
    <message>
        <source>&amp;Watches</source>
        <translation>&amp;Monitorizações</translation>
    </message>
    <message>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Marcar este OID…</translation>
    </message>
    <message>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gerir marcadores…</translation>
    </message>
    <message>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Criar sondagem…</translation>
    </message>
    <message>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gerir sondagens…</translation>
    </message>
    <message>
        <source>&amp;Manual</source>
        <translation>&amp;Manual</translation>
    </message>
    <message>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Agente de teste SNMP…</translation>
    </message>
    <message>
        <source>Find in Res&amp;ults…</source>
        <translation>Localizar nos Res&amp;ultados…</translation>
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
        <translation>Localizar seguinte</translation>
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
        <translation>&amp;Idioma</translation>
    </message>
    <message>
        <source>Listen for &amp;Traps</source>
        <translation>Escutar &amp;traps</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <source>SnmpB Manual</source>
        <translation>Manual do SnmpB</translation>
    </message>
    <message>
        <source>Back</source>
        <translation>Retroceder</translation>
    </message>
    <message>
        <source>Go back one page</source>
        <translation>Retroceder uma página</translation>
    </message>
    <message>
        <source>Forward</source>
        <translation>Avançar</translation>
    </message>
    <message>
        <source>Go forward one page</source>
        <translation>Avançar uma página</translation>
    </message>
    <message>
        <source>Contents</source>
        <translation>Índice</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <source>Node</source>
        <translation>Nó</translation>
    </message>
    <message>
        <source>Scalar</source>
        <translation>Escalar</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <source>Row</source>
        <translation>Linha</translation>
    </message>
    <message>
        <source>Column</source>
        <translation>Coluna</translation>
    </message>
    <message>
        <source>Notification</source>
        <translation>Notificação</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <source>Notification group</source>
        <translation>Grupo de notificações</translation>
    </message>
    <message>
        <source>Compliance</source>
        <translation>Conformidade</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capacidades</translation>
    </message>
    <message>
        <source>Module identity</source>
        <translation>Identidade do módulo</translation>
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
        <translation>atual</translation>
    </message>
    <message>
        <source>deprecated</source>
        <translation>obsoleto</translation>
    </message>
    <message>
        <source>mandatory</source>
        <translation>obrigatório</translation>
    </message>
    <message>
        <source>optional</source>
        <translation>opcional</translation>
    </message>
    <message>
        <source>obsolete</source>
        <translation>obsoleto</translation>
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
        <translation>SnmpB: Abrir ficheiro MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Não é possível abrir o ficheiro %1: %2.
</translation>
    </message>
    <message>
        <source>Open File</source>
        <translation>Abrir ficheiro</translation>
    </message>
    <message>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Guardar ficheiro MIB</translation>
    </message>
    <message>
        <source>Error </source>
        <translation>Erro </translation>
    </message>
    <message>
        <source>Warning </source>
        <translation>Aviso </translation>
    </message>
    <message>
        <source>Info </source>
        <translation>Informação </translation>
    </message>
    <message>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(nível %1), linha %2: [%3] %4</translation>
    </message>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>MIB Editor</source>
        <translation>Editor de MIB</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Ficheiro</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <source>&amp;Undo</source>
        <translation>&amp;Desfazer</translation>
    </message>
    <message>
        <source>&amp;Redo</source>
        <translation>&amp;Refazer</translation>
    </message>
    <message>
        <source>Cu&amp;t</source>
        <translation>Cor&amp;tar</translation>
    </message>
    <message>
        <source>&amp;Copy</source>
        <translation>&amp;Copiar</translation>
    </message>
    <message>
        <source>&amp;Paste</source>
        <translation>C&amp;olar</translation>
    </message>
    <message>
        <source>Toggle &amp;Comment</source>
        <translation>Alternar &amp;comentário</translation>
    </message>
    <message>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Duplicar linha</translation>
    </message>
    <message>
        <source>De&amp;lete Line</source>
        <translation>E&amp;liminar linha</translation>
    </message>
    <message>
        <source>Move Line &amp;Up</source>
        <translation>Mover linha para &amp;cima</translation>
    </message>
    <message>
        <source>Move Line Do&amp;wn</source>
        <translation>Mover linha para &amp;baixo</translation>
    </message>
    <message>
        <source>&amp;Indent</source>
        <translation>&amp;Indentar</translation>
    </message>
    <message>
        <source>Unin&amp;dent</source>
        <translation>Desin&amp;dentar</translation>
    </message>
    <message>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Completar símbolo</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Ver</translation>
    </message>
    <message>
        <source>Zoom &amp;In</source>
        <translation>Aumentar &amp;zoom</translation>
    </message>
    <message>
        <source>Zoom &amp;Out</source>
        <translation>Reduzir &amp;zoom</translation>
    </message>
    <message>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Repor zoom</translation>
    </message>
    <message>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Quebra automática de linha</translation>
    </message>
    <message>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <source>Untitled</source>
        <translation>Sem título</translation>
    </message>
    <message>
        <source> [read-only]</source>
        <translation> [só de leitura]</translation>
    </message>
    <message>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Editor de MIB</translation>
    </message>
    <message>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 tem alterações não guardadas.

Guardar antes de fechar?</translation>
    </message>
    <message>
        <source>Replace All</source>
        <translation>Substituir tudo</translation>
    </message>
    <message>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Substituir tudo não pode ser executado no sentido inverso quando o texto de substituição contém o texto de pesquisa: continuaria a encontrar o texto que acabou de inserir. Pesquise para a frente ou utilize uma substituição que não contenha o texto de pesquisa.</translation>
    </message>
    <message>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 é só de leitura.

Guarde, em vez disso, uma cópia na sua coleção de MIB.</translation>
    </message>
    <message>
        <source>Cannot save file %1: %2</source>
        <translation>Não é possível guardar o ficheiro %1: %2</translation>
    </message>
    <message>
        <source>Save As…</source>
        <translation>Guardar como…</translation>
    </message>
    <message>
        <source>(level %1), line %2: %3</source>
        <translation>(nível %1), linha %2: %3</translation>
    </message>
    <message>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Guarde primeiro o módulo: a verificação lê o ficheiro do disco.</translation>
    </message>
    <message>
        <source>Starting MIB verification…</source>
        <translation>A iniciar a verificação do MIB…</translation>
    </message>
    <message>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>O compilador MIB não produziu nenhum módulo a partir deste ficheiro.</translation>
    </message>
    <message>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Verificação concluída. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <source>%n errors</source>
        <translation>
            <numerusform>%n erros</numerusform>
            <numerusform>[&apos;%n erro&apos;, &apos;%n erros&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n warnings</source>
        <translation>
            <numerusform>%n avisos</numerusform>
            <numerusform>[&apos;%n aviso&apos;, &apos;%n avisos&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n infos</source>
        <translation>
            <numerusform>%n informações</numerusform>
            <numerusform>[&apos;%n informação&apos;, &apos;%n informações&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Lint: no problems</source>
        <translation>Lint: sem problemas</translation>
    </message>
    <message>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Verificações estruturais: chavetas, cadeias de caracteres, IMPORTS, OIDs pai, valores das palavras-chave. &quot;Verificar MIB&quot; executa o compilador real no ficheiro guardado.</translation>
    </message>
    <message numerus="yes">
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n nota(s) -- prima F7 para as listar.</numerusform>
            <numerusform>[&apos;%n nota -- pressione F7 para listá-la.&apos;, &apos;%n notas -- pressione F7 para listá-las.&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n problema(s)</numerusform>
            <numerusform>[&apos;Lint: %n problema&apos;, &apos;Lint: %n problemas&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>First: line %1 — %2</source>
        <translation>Primeiro: linha %1 — %2</translation>
    </message>
    <message>
        <source>Syntax check: no problems found.</source>
        <translation>Verificação de sintaxe: não foram encontrados problemas.</translation>
    </message>
    <message>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Apenas verificações estruturais. &quot;Verificar MIB&quot; compila o ficheiro guardado com net-snmp para obter a resposta definitiva.</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Aviso</translation>
    </message>
    <message>
        <source>Info</source>
        <translation>Informação</translation>
    </message>
    <message>
        <source>%1, line %2: %3</source>
        <translation>%1, linha %2: %3</translation>
    </message>
    <message>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 erros, %2 avisos, %3 informações</translation>
    </message>
    <message>
        <source>Open RFC file</source>
        <translation>Abrir ficheiro RFC</translation>
    </message>
    <message>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Ficheiros RFC (*.txt);;Todos os ficheiros (*.*)</translation>
    </message>
    <message>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: Extrair MIB do RFC</translation>
    </message>
    <message>
        <source>Cannot read file %1: %2
</source>
        <translation>Não é possível ler o ficheiro %1: %2
</translation>
    </message>
    <message>
        <source>Select a destination folder for MIB modules</source>
        <translation>Selecione uma pasta de destino para os módulos MIB</translation>
    </message>
    <message>
        <source>No directory selected. Aborting.
</source>
        <translation>Nenhuma pasta selecionada. A cancelar.
</translation>
    </message>
    <message>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>A pasta não permite escrita a este utilizador. A cancelar.
</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A cancelar.
</translation>
    </message>
    <message>
        <source>The file %1 already exists.
</source>
        <translation>O ficheiro %1 já existe.
</translation>
    </message>
    <message>
        <source>Overwrite</source>
        <translation>Substituir</translation>
    </message>
    <message>
        <source>Skip</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Não é possível criar o ficheiro %1: %2. A ignorar.
</translation>
    </message>
    <message numerus="yes">
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Foram extraídos %n módulo(s) MIB. Foram criados os seguintes módulos MIB: %1</numerusform>
            <numerusform>[&apos;%n módulo MIB foi extraído. Os seguintes módulos MIB foram criados: %1&apos;, &apos;%n módulos MIB foram extraídos. Os seguintes módulos MIB foram criados: %1&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>Line: %1, Col: %2</source>
        <translation>Linha: %1, Coluna: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Ficheiros MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Import MIB Files</source>
        <translation>Importar ficheiros MIB</translation>
    </message>
    <message>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Selecione os ficheiros MIB fornecidos por um fabricante. Cada ficheiro é lido para obter o nome do módulo declarado, copiado para a sua coleção de MIBs (ou utilizado no local onde está), indexado e compilado. As importações em falta são comunicadas antes de qualquer carregamento.</translation>
    </message>
    <message>
        <source>Add Files…</source>
        <translation>Adicionar ficheiros…</translation>
    </message>
    <message>
        <source>Add Folder…</source>
        <translation>Adicionar pasta…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <source>Where the files go:</source>
        <translation>Onde colocar os ficheiros:</translation>
    </message>
    <message>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copiar para a minha coleção de MIBs: %1</translation>
    </message>
    <message>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Utilizar os ficheiros no local (adiciona a respetiva pasta ao caminho de pesquisa de MIBs)</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <source>Import</source>
        <translation>Importar</translation>
    </message>
    <message>
        <source>Add MIB Files</source>
        <translation>Adicionar ficheiros MIB</translation>
    </message>
    <message>
        <source>Add MIB Folder</source>
        <translation>Adicionar pasta de MIBs</translation>
    </message>
    <message>
        <source>Not a MIB file: %1</source>
        <translation>Não é um ficheiro MIB: %1</translation>
    </message>
    <message>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>%n ficheiro(s) selecionado(s)</numerusform>
            <numerusform>[&apos;%n arquivo selecionado&apos;, &apos;%n arquivos selecionados&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n ficheiro(s) serão ignorados (não são MIBs)</numerusform>
            <numerusform>[&apos;%n arquivo será ignorado (não é um MIB)&apos;, &apos;%n arquivos serão ignorados (não são MIBs)&apos;]</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n módulo(s) a importar</numerusform>
            <numerusform>[&apos;%n módulo para importar&apos;, &apos;%n módulos para importar&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <source>skipped — %1</source>
        <translation>ignorado — %1</translation>
    </message>
    <message>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 já existe na sua coleção de MIBs.

Substituir?</translation>
    </message>
    <message>
        <source>Import MIB</source>
        <translation>Importar MIB</translation>
    </message>
    <message>
        <source>kept the copy already in the collection (%1)</source>
        <translation>mantida a cópia já existente na coleção (%1)</translation>
    </message>
    <message>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — não é possível copiar para %2</translation>
    </message>
    <message>
        <source>failed — cannot copy to %1</source>
        <translation>falhou — não é possível copiar para %1</translation>
    </message>
    <message>
        <source>imported as %1</source>
        <translation>importado como %1</translation>
    </message>
    <message>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 ficheiro(s) lido(s), %2 módulo(s) importado(s), %3 falha(s), %4 encoberto(s)</translation>
    </message>
    <message>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 ficheiro(s))</translation>
    </message>
    <message>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Encoberto por uma cópia anterior no caminho de pesquisa de MIBs:</translation>
    </message>
    <message>
        <source>Import MIB — Result</source>
        <translation>Importar MIB — Resultado</translation>
    </message>
    <message>
        <source>Missing Imports</source>
        <translation>Importações em falta</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Estes módulos são importados mas não estão na biblioteca de MIBs:</translation>
    </message>
    <message>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Um módulo que importa um módulo em falta não pode ser compilado. Localize o ficheiro do fornecedor que o define ou ignore isto e carregue o módulo mais tarde.</translation>
    </message>
    <message>
        <source>Locate…</source>
        <translation>Localizar…</translation>
    </message>
    <message>
        <source>Ignore</source>
        <translation>Ignorar</translation>
    </message>
    <message>
        <source>Locate Missing MIB Modules</source>
        <translation>Localizar módulos MIB em falta</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <source>Filter by module, file or path…</source>
        <translation>Filtrar por módulo, ficheiro ou caminho…</translation>
    </message>
    <message>
        <source>Loaded only</source>
        <translation>Apenas carregados</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Idioma</translation>
    </message>
    <message>
        <source>Revision</source>
        <translation>Revisão</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>Import…</source>
        <translation>Importar…</translation>
    </message>
    <message>
        <source>Add MIB files to the library</source>
        <translation>Adicionar ficheiros MIB à biblioteca</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Carregar</translation>
    </message>
    <message>
        <source>Compile the module and load it again at every start</source>
        <translation>Compilar o módulo e carregá-lo novamente a cada arranque</translation>
    </message>
    <message>
        <source>Unload</source>
        <translation>Descarregar</translation>
    </message>
    <message>
        <source>Remove the module from the loaded set</source>
        <translation>Remover o módulo do conjunto carregado</translation>
    </message>
    <message>
        <source>Edit</source>
        <translation>Editar</translation>
    </message>
    <message>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Abrir o ficheiro do módulo no editor de MIB</translation>
    </message>
    <message>
        <source>Reveal</source>
        <translation>Mostrar</translation>
    </message>
    <message>
        <source>Show the file in the system file manager</source>
        <translation>Mostrar o ficheiro no gestor de ficheiros do sistema</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <source>Move the file to the trash and unload the module</source>
        <translation>Mover o ficheiro para o lixo e descarregar o módulo</translation>
    </message>
    <message>
        <source>Error</source>
        <translation>Erro</translation>
    </message>
    <message>
        <source>Shadowed</source>
        <translation>Sombreado</translation>
    </message>
    <message>
        <source>Not loaded</source>
        <translation>Não carregado</translation>
    </message>
    <message>
        <source>Loaded</source>
        <translation>Carregado</translation>
    </message>
    <message>
        <source>Loaded (dependency)</source>
        <translation>Carregado (dependência)</translation>
    </message>
    <message>
        <source>Pending</source>
        <translation>Pendente</translation>
    </message>
    <message>
        <source>Not a MIB</source>
        <translation>Não é um MIB</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Disponível</translation>
    </message>
    <message>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Não está em utilização: o módulo já está definido por %1, que surge antes no caminho de pesquisa de MIB.</translation>
    </message>
    <message>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 módulos indexados, %2 carregados, %3 com erros</translation>
    </message>
    <message>
        <source> · %1 shadowed</source>
        <translation> · %1 sombreados</translation>
    </message>
    <message>
        <source> · %1 MIB paths</source>
        <translation> · %1 caminhos de MIB</translation>
    </message>
    <message>
        <source> · collection: %1</source>
        <translation> · coleção: %1</translation>
    </message>
    <message>
        <source>MIB collection: %1</source>
        <translation>Coleção MIB: %1</translation>
    </message>
    <message>
        <source>%1 MIB search paths:</source>
        <translation>%1 caminhos de pesquisa de MIB:</translation>
    </message>
    <message>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Idioma:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Última revisão:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Tamanho:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Sombreado por:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(não está em utilização)&lt;/span&gt;</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Erro:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Não carregado:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Importações em falta: %1. O módulo não pode ser compilado até que estejam na biblioteca; utilize Importar para as adicionar.</translation>
    </message>
    <message>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Carregue o módulo para ler a sua DESCRIPTION.</translation>
    </message>
    <message>
        <source>Edit MIB</source>
        <translation>Editar MIB</translation>
    </message>
    <message>
        <source>The file does not exist any more:
%1</source>
        <translation>O ficheiro já não existe:
%1</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>%n módulo(s) já estão carregados em cada arranque.</numerusform>
            <numerusform>[&apos;%n módulo já é carregado em cada inicialização.&apos;, &apos;%n módulos já são carregados em cada inicialização.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 (required by %2)</source>
        <translation>%1 (necessário para %2)</translation>
    </message>
    <message>
        <source>Unload MIB</source>
        <translation>Descarregar MIB</translation>
    </message>
    <message>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Descarregue primeiro os módulos que o importam.</translation>
    </message>
    <message>
        <source>Delete MIB</source>
        <translation>Eliminar MIB</translation>
    </message>
    <message>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Estes módulos não estão na sua coleção de MIB, por isso os respetivos ficheiros são deixados como estão:

%1

Use Descarregar para parar de compilar um módulo, ou Importar uma cópia -- um ficheiro na sua coleção tem precedência sobre o incluído com o mesmo nome de módulo.</translation>
    </message>
    <message numerus="yes">
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Mover %n ficheiro(s) de módulo para o lixo?</numerusform>
            <numerusform>[&apos;Mover %n arquivo de módulo para a lixeira?&apos;, &apos;Mover %n arquivos de módulo para a lixeira?&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Estes módulos importam o que está a eliminar:
%1</translation>
    </message>
    <message>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Não foi possível mover estes ficheiros para o lixo:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <source>line %1: %2</source>
        <translation>linha %1: %2</translation>
    </message>
    <message>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERRO(%1) ao carregar %2: %3</translation>
    </message>
    <message numerus="yes">
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>A tentar novamente %n módulo(s) antes dos restantes: o compilador só os lê numa árvore nova.</numerusform>
            <numerusform>[&apos;Tentando novamente %n módulo antes dos demais: o compilador só o lê em uma árvore nova.&apos;, &apos;Tentando novamente %n módulos antes dos demais: o compilador só os lê em uma árvore nova.&apos;]</numerusform>
        </translation>
    </message>
    <message>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Nenhum ficheiro nos caminhos de pesquisa de MIB declara %1.</translation>
    </message>
    <message>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>O compilador de MIB leu %1 mas não produziu nenhum módulo para ele. Esta MIB pode precisar de uma versão diferente do net-snmp.</translation>
    </message>
    <message>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 já não está no disco. Remova o módulo ou importe novamente o ficheiro.</translation>
    </message>
    <message>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Erro: `%1` não pode ser carregado: %2</translation>
    </message>
    <message>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID desconhecido %1
Tentar carregar o módulo MIB %2 onde este OID está definido?</translation>
    </message>
    <message>
        <source>SnmpB automatic MIB loading</source>
        <translation>Carregamento automático de MIB do SnmpB</translation>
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
        <translation>&lt;b&gt;Sintaxe:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valor:&lt;/b&gt;</translation>
    </message>
    <message>
        <source>MIB Operation</source>
        <translation>Operação MIB</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Selecione primeiro um objeto na árvore MIB ou uma linha de resultados</translation>
    </message>
    <message>
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 não cabe num subidentificador de OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Intervalo:&lt;/b&gt; </translation>
    </message>
    <message>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;AVISO: o objeto não permite escrita!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Abrir ficheiro MIB</translation>
    </message>
    <message>
        <source>Cannot open file %1: %2.
</source>
        <translation>Não é possível abrir o ficheiro %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <source>Prompt for Instance…</source>
        <translation>Pedir instância…</translation>
    </message>
    <message>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Definir…</translation>
    </message>
    <message>
        <source>Multiple Varbinds…</source>
        <translation>Vários varbinds…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Adicionar às observações</translation>
    </message>
    <message>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Fixar a instância deste objeto na lista de observação (um escalar é lido num único GET)</translation>
    </message>
    <message>
        <source>Edit MIB File</source>
        <translation>Editar ficheiro MIB</translation>
    </message>
    <message>
        <source>Reveal MIB File</source>
        <translation>Mostrar ficheiro MIB</translation>
    </message>
    <message>
        <source>Select Instance</source>
        <translation>Selecionar instância</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Vista de árvore reconstruída em %1 ms (%2 módulos compilados em %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>O endereço do agente está vazio. Introduza um endereço IP (por exemplo, 192.0.2.10) ou um nome DNS (por exemplo, switch-01.example.net).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>&quot;%1&quot; é um nome DNS válido, mas esta máquina não o consegue resolver. Verifique a ortografia ou introduza o endereço numérico (por exemplo, 192.0.2.10).</translation>
    </message>
    <message>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>O endereço do agente contém um espaço. Um endereço IP ou um nome DNS não pode conter espaços.</translation>
    </message>
    <message>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>O endereço do agente contém &quot;/&quot;. A porta tem o seu próprio campo; remova a &quot;/&quot; e o número a seguir.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>&quot;%1&quot; não é um endereço IPv4 válido: cada uma das quatro partes tem de ser um número entre 0 e 255.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>&quot;%1&quot; não é um endereço IP nem um nome DNS. Um nome DNS é composto por letras, dígitos, hifens e sublinhados, separados por pontos (por exemplo, switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copiar o identificador de objeto numérico para a área de transferência</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Copiado</translation>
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
        <translation>Também definido por</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <source>Access</source>
        <translation>Acesso</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <source>Select an object in the MIB tree.</source>
        <translation>Selecione um objeto na árvore MIB.</translation>
    </message>
    <message>
        <source>(unnamed node)</source>
        <translation>(nó sem nome)</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — selecione um nó da árvore ou uma linha de resultados, ou introduza um OID</translation>
    </message>
    <message>
        <source>OID to operate on</source>
        <translation>OID sobre o qual operar</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>GET à instância no campo OID (Enter)</translation>
    </message>
    <message>
        <source>Next</source>
        <translation>Seguinte</translation>
    </message>
    <message>
        <source>GETNEXT the OID in the field</source>
        <translation>GETNEXT ao OID no campo</translation>
    </message>
    <message>
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <source>GETBULK the OID in the field</source>
        <translation>GETBULK ao OID no campo</translation>
    </message>
    <message>
        <source>Walk</source>
        <translation>Percorrer</translation>
    </message>
    <message>
        <source>Walk every instance at or below the OID</source>
        <translation>Walk a todas as instâncias no OID ou abaixo dele</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>SET…</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores com reconhecimento de tipo e enviar um SET</translation>
    </message>
    <message>
        <source>Table</source>
        <translation>Tabela</translation>
    </message>
    <message>
        <source>Show the MIB table that owns this OID</source>
        <translation>Mostrar a tabela MIB a que pertence este OID</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Parar</translation>
    </message>
    <message>
        <source>Stop the running walk (Esc)</source>
        <translation>Parar o walk em execução (Esc)</translation>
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
        <translation>&amp;Novo…</translation>
    </message>
    <message>
        <source>Create a new poll</source>
        <translation>Criar uma nova sondagem</translation>
    </message>
    <message>
        <source>&amp;Edit…</source>
        <translation>&amp;Editar…</translation>
    </message>
    <message>
        <source>Edit the selected poll</source>
        <translation>Editar a sondagem selecionada</translation>
    </message>
    <message>
        <source>&amp;Start</source>
        <translation>&amp;Iniciar</translation>
    </message>
    <message>
        <source>Run or pause the selected poll</source>
        <translation>Executar ou pausar a sondagem selecionada</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <source>Delete the selected poll (Delete)</source>
        <translation>Eliminar a sondagem selecionada (Delete)</translation>
    </message>
    <message>
        <source>&amp;Export…</source>
        <translation>&amp;Exportar…</translation>
    </message>
    <message>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Escrever as amostras da sondagem selecionada num ficheiro CSV</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Interval</source>
        <translation>Intervalo</translation>
    </message>
    <message>
        <source>Series</source>
        <translation>Séries</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Sondagens</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <source>Min</source>
        <translation>Mín.</translation>
    </message>
    <message>
        <source>Average</source>
        <translation>Média</translation>
    </message>
    <message>
        <source>Max</source>
        <translation>Máx.</translation>
    </message>
    <message>
        <source>Poll statistics</source>
        <translation>Estatísticas da sondagem</translation>
    </message>
    <message>
        <source>No polls defined. Create one with New.</source>
        <translation>Nenhuma sondagem definida. Crie uma com Novo.</translation>
    </message>
    <message>
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 sondagens restauradas da sessão anterior.</translation>
    </message>
    <message>
        <source>Sto&amp;p</source>
        <translation>Para&amp;r</translation>
    </message>
    <message>
        <source>running</source>
        <translation>em execução</translation>
    </message>
    <message>
        <source>stopped</source>
        <translation>parada</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Ainda não existe nenhum perfil de agente. Crie um em Ferramentas → Perfis de Agente e, em seguida, crie a sondagem.</translation>
    </message>
    <message>
        <source>Created poll %1 with %2 series.</source>
        <translation>Sondagem %1 criada com %2 séries.</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e edite-a.</translation>
    </message>
    <message>
        <source>Saved poll %1.</source>
        <translation>Sondagem %1 guardada.</translation>
    </message>
    <message>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>A sondagem %1 está em execução; o gráfico é preenchido a cada %2 s.</translation>
    </message>
    <message>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>A sondagem %1 está parada. As suas amostras mantêm-se até a aplicação fechar.</translation>
    </message>
    <message>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Nenhuma sondagem selecionada. Selecione uma sondagem e remova-a.</translation>
    </message>
    <message>
        <source>Removed poll %1.</source>
        <translation>Sondagem %1 removida.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de inicialização no separador Registo.</translation>
    </message>
    <message>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>O agente respondeu com um valor que não é um número (%1). Apenas contadores, medidores, inteiros e TimeTicks podem ser representados em gráfico.</translation>
    </message>
    <message>
        <source>Total (all series)</source>
        <translation>Total (todas as séries)</translation>
    </message>
    <message>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <source>Time (UTC)</source>
        <translation>Hora (UTC)</translation>
    </message>
    <message>
        <source>Poll</source>
        <translation>Sondagem</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Agente</translation>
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
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 ainda não tem amostras. Inicie a sondagem e exporte depois de estar concluída.</translation>
    </message>
    <message>
        <source>Export poll samples</source>
        <translation>Exportar amostras da sondagem</translation>
    </message>
    <message>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Ficheiros CSV (*.csv);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Could not open %1: %2</source>
        <translation>Não foi possível abrir %1: %2</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 samples to %2.</source>
        <translation>Foram exportadas %1 amostras para %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <source>Preferences</source>
        <translation>Preferências</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades do transporte&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Protocol</source>
        <translation>Protocolo</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Ativar Protocolo de Internet v4 (IPv4)</translation>
    </message>
    <message>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Ativar Protocolo de Internet v6 (IPv6)</translation>
    </message>
    <message>
        <source>Automatic MIB loading on walk</source>
        <translation>Carregamento automático de MIB no walk</translation>
    </message>
    <message>
        <source>Enable</source>
        <translation>Ativar</translation>
    </message>
    <message>
        <source>Enable and prompt for loading</source>
        <translation>Ativar e pedir confirmação para carregar</translation>
    </message>
    <message>
        <source>Disable</source>
        <translation>Desativar</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades da árvore de MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Reset to defaults</source>
        <translation>Restaurar predefinições</translation>
    </message>
    <message>
        <source>MIB Module Search Paths</source>
        <translation>Caminhos de pesquisa de módulos MIB</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades dos módulos&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <source>Add</source>
        <translation>Adicionar</translation>
    </message>
    <message>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Propriedades das traps&lt;/span&gt;</translation>
    </message>
    <message>
        <source>Trap listening ports</source>
        <translation>Portas de escuta de traps</translation>
    </message>
    <message>
        <source>IPv4 port number</source>
        <translation>Número da porta IPv4</translation>
    </message>
    <message>
        <source>IPv6 port number</source>
        <translation>Número da porta IPv6</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Visualização</translation>
    </message>
    <message>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Mostrar nome do agente (resolução DNS)</translation>
    </message>
    <message>
        <source>Always expand trap content bindings</source>
        <translation>Expandir sempre as associações de conteúdo das traps</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation>Transporte</translation>
    </message>
    <message>
        <source>MIB Tree</source>
        <translation>Árvore de MIB</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <source>Traps</source>
        <translation>Traps</translation>
    </message>
    <message>
        <source>Restart needed</source>
        <translation>Reinício necessário</translation>
    </message>
    <message>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>O protocolo de transporte do SnmpB foi alterado.
Reinicie o SnmpB para que as alterações tenham efeito.</translation>
    </message>
    <message>
        <source>MIB Paths</source>
        <translation>Caminhos MIB</translation>
    </message>
    <message>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Estes diretórios MIB não são caminhos completos:

%1

Use Adicionar para escolher um diretório ou escreva o caminho completo (por exemplo /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <source>Add MIB Directory</source>
        <translation>Adicionar diretório MIB</translation>
    </message>
    <message>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Pelo menos um diretório MIB deve permanecer no caminho de pesquisa. Falha ao eliminar.</translation>
    </message>
    <message>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>A sua coleção MIB. As importações e as gravações do editor ficam aqui, e é sempre a primeira.</translation>
    </message>
    <message>
        <source>SnmpB warning</source>
        <translation>Aviso do SnmpB</translation>
    </message>
    <message>
        <source>SnmpB error</source>
        <translation>Erro do SnmpB</translation>
    </message>
    <message>
        <source>Must enable at least one transport protocol.</source>
        <translation>É necessário ativar pelo menos um protocolo de transporte.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navegador de MIB SNMP, editor e recetor de traps</translation>
    </message>
    <message>
        <source>MIB module file to open in the editor</source>
        <translation>Ficheiro de módulo MIB para abrir no editor</translation>
    </message>
    <message>
        <source>cannot read file: %1</source>
        <translation>não é possível ler o ficheiro: %1</translation>
    </message>
    <message>
        <source>not a MIB: file is too short</source>
        <translation>não é um MIB: o ficheiro é demasiado curto</translation>
    </message>
    <message>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>não é um MIB: falta &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>falta &quot;%1 DEFINITIONS ::= BEGIN&quot;: este não é um módulo MIB.</translation>
    </message>
    <message>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>O módulo não está terminado: falta &quot;END&quot; no fim do ficheiro.</translation>
    </message>
    <message>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Uma cadeia de caracteres entre aspas nunca é fechada. Tudo o que vem a seguir é analisado como texto.</translation>
    </message>
    <message>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>&quot;}&quot; sem correspondência: não há aqui nenhuma chaveta aberta.</translation>
    </message>
    <message>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>&quot;)&quot; sem correspondência: não há aqui nenhum parêntese aberto.</translation>
    </message>
    <message>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Este &quot;{&quot; nunca é fechado. A causa habitual é uma atribuição de OID em falta ou uma chaveta isolada numa DESCRIPTION.</translation>
    </message>
    <message>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Este &quot;(&quot; nunca é fechado.</translation>
    </message>
    <message>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>A cláusula IMPORTS não termina com &quot;;&quot;.</translation>
    </message>
    <message>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Importações de &quot;%1&quot;, que não está na biblioteca MIB. Importe-o ou o módulo não compila.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>&quot;%1&quot; já está definido na linha %2.</translation>
    </message>
    <message>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Por convenção, os nomes dos objetos começam com uma letra minúscula.</translation>
    </message>
    <message>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Este ficheiro declara %1 cláusulas MODULE-IDENTITY; um módulo tem de ter exatamente uma.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>&quot;%1&quot; não está definido neste módulo nem foi importado. Adicione-o à cláusula IMPORTS; caso contrário, o OID não pode ser resolvido.</translation>
    </message>
    <message>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Este OID ({%1 %2}) já está atribuído na linha %3.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula SYNTAX.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula STATUS.</translation>
    </message>
    <message>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>O OBJECT-TYPE &quot;%1&quot; não tem cláusula de acesso (MAX-ACCESS em SMIv2, ACCESS em SMIv1).</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>&quot;%1&quot; não é um valor de acesso. Use um de not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>&quot;%1&quot; não é um valor de STATUS. Use current, deprecated ou obsolete.</translation>
    </message>
    <message>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Vírgula à direita antes de &quot;}&quot;.</translation>
    </message>
    <message>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Texto depois de &quot;END&quot;. Tudo aqui é ignorado pelo compilador.</translation>
    </message>
    <message>
        <source>the port is already in use by another process</source>
        <translation>a porta já está em uso por outro processo</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have</source>
        <translation>a porta requer um privilégio que este utilizador não tem</translation>
    </message>
    <message>
        <source>the address is not an address of this host</source>
        <translation>o endereço não é um endereço deste anfitrião</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>a porta requer um privilégio que este utilizador não tem (portas abaixo de 1024)</translation>
    </message>
    <message>
        <source>socket error %1</source>
        <translation>erro de socket %1</translation>
    </message>
    <message>
        <source>Bookmark This OID</source>
        <translation>Adicionar este OID aos favoritos</translation>
    </message>
    <message>
        <source>Bookmark name</source>
        <translation>Nome do favorito</translation>
    </message>
    <message>
        <source>Object identifier</source>
        <translation>Identificador de objeto</translation>
    </message>
    <message>
        <source>Agent profile</source>
        <translation>Perfil do agente</translation>
    </message>
    <message>
        <source>Bookmark</source>
        <translation>Favorito</translation>
    </message>
    <message>
        <source>&amp;Name</source>
        <translation>&amp;Nome</translation>
    </message>
    <message>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <source>A&amp;gent</source>
        <translation>A&amp;gente</translation>
    </message>
    <message>
        <source>Manage Bookmarks</source>
        <translation>Gerir favoritos</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Agent</source>
        <translation>Agente</translation>
    </message>
    <message>
        <source>Bookmarks</source>
        <translation>Favoritos</translation>
    </message>
    <message>
        <source>&amp;Restore</source>
        <translation>&amp;Restaurar</translation>
    </message>
    <message>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Selecionar o agente e o objeto deste favorito na janela principal</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>&amp;Remover</translation>
    </message>
    <message>
        <source>Remove the selected bookmark from the list</source>
        <translation>Remover o favorito selecionado da lista</translation>
    </message>
    <message>
        <source>No bookmarks yet</source>
        <translation>Ainda não há favoritos</translation>
    </message>
    <message>
        <source>%1 — agent %2</source>
        <translation>%1 — agente %2</translation>
    </message>
    <message>
        <source>current</source>
        <translation>atual</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultados, ou introduza um OID e volte a adicioná-lo aos favoritos.</translation>
    </message>
    <message>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>O OID está vazio. Selecione um objeto ou introduza um OID e volte a adicioná-lo aos favoritos.</translation>
    </message>
    <message>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 já está adicionado aos favoritos como &quot;%2&quot; para este agente. Remova esse favorito ou escolha um agente diferente.</translation>
    </message>
    <message>
        <source>Edit Poll</source>
        <translation>Editar sondagem</translation>
    </message>
    <message>
        <source>Create Poll</source>
        <translation>Criar sondagem</translation>
    </message>
    <message>
        <source>Poll name</source>
        <translation>Nome da sondagem</translation>
    </message>
    <message>
        <source>Poll interval in seconds</source>
        <translation>Intervalo da sondagem em segundos</translation>
    </message>
    <message>
        <source>Agents to poll</source>
        <translation>Agentes a sondar</translation>
    </message>
    <message>
        <source>Variables to poll</source>
        <translation>Variáveis a sondar</translation>
    </message>
    <message>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <source>Object identifier to add</source>
        <translation>Identificador de objeto a adicionar</translation>
    </message>
    <message>
        <source>&amp;Add</source>
        <translation>&amp;Adicionar</translation>
    </message>
    <message>
        <source>Add &amp;Current</source>
        <translation>Adicionar &amp;atual</translation>
    </message>
    <message>
        <source>Add the OID the address bar currently shows</source>
        <translation>Adicionar o OID que a barra de endereço mostra atualmente</translation>
    </message>
    <message>
        <source>Start immediately</source>
        <translation>Iniciar imediatamente</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Guardar</translation>
    </message>
    <message>
        <source>Inter&amp;val</source>
        <translation>Inter&amp;valo</translation>
    </message>
    <message>
        <source>&amp;Agents</source>
        <translation>&amp;Agentes</translation>
    </message>
    <message>
        <source>&amp;Variables</source>
        <translation>&amp;Variáveis</translation>
    </message>
    <message>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>O campo OID está vazio. Introduza um OID ou selecione primeiro um objeto na árvore MIB.</translation>
    </message>
    <message>
        <source>%1 is already in the variable list.</source>
        <translation>%1 já está na lista de variáveis.</translation>
    </message>
    <message>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>O nome da sondagem está vazio. Atribua à sondagem um nome que indique o que monitoriza.</translation>
    </message>
    <message>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Já existe uma sondagem com o nome &quot;%1&quot;. Escolha outro nome.</translation>
    </message>
    <message>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>O intervalo deve estar entre 1 e 3600 segundos.</translation>
    </message>
    <message>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>A sondagem não tem nenhum agente. Adicione pelo menos um perfil de agente à sondagem.</translation>
    </message>
    <message>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>A sondagem não tem nenhuma variável. Adicione pelo menos um OID à sondagem.</translation>
    </message>
    <message>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 em %2 aparece duas vezes na lista de variáveis. Remova o duplicado.</translation>
    </message>
    <message>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Não está disponível aqui nenhum armazenamento de credenciais do sistema operativo, pelo que as %1 permanecem no disco como texto simples, legível apenas pela sua conta de utilizador. Um computador com keyring ou keychain armazena-as encriptadas.</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1</source>
        <translation>Não foi possível criar a sessão IPv4.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Não foi possível criar as sessões IPv4 e IPv6.
%1
A abortar.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1</source>
        <translation>Não foi possível criar a sessão IPv6.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Não foi possível criar a sessão IPv4.
%1
A abortar.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Não foi possível criar a sessão IPv6.
%1
A abortar.</translation>
    </message>
    <message>
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Nenhum protocolo de transporte está ativado. A abortar.</translation>
    </message>
    <message>
        <source>The agent rejected the request</source>
        <translation>O agente rejeitou o pedido</translation>
    </message>
    <message>
        <source>The agent rejected the request: %1</source>
        <translation>O agente rejeitou o pedido: %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <source>Copy OID</source>
        <translation>Copiar OID</translation>
    </message>
    <message>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copiar o OID de instância numérico para a área de transferência</translation>
    </message>
    <message>
        <source>Copied</source>
        <translation>Copiado</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Instance</source>
        <translation>Instância</translation>
    </message>
    <message>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <source>Also defined by</source>
        <translation>Também definido por</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <source>Base type</source>
        <translation>Tipo base</translation>
    </message>
    <message>
        <source>Access</source>
        <translation>Acesso</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <source>Indexes</source>
        <translation>Índices</translation>
    </message>
    <message>
        <source>Units</source>
        <translation>Unidades</translation>
    </message>
    <message>
        <source>Values</source>
        <translation>Valores</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Este OID não está definido por nenhum módulo MIB carregado. Carregue o módulo que o declara para ver a sua sintaxe, acesso e descrição.</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Show hex</source>
        <translation>Mostrar hexadecimal</translation>
    </message>
    <message>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Mostrar os bytes enviados pelo agente como um dump hexadecimal em vez do texto formatado</translation>
    </message>
    <message>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>O valor devolvido por este agente, na forma definida pela sua sintaxe</translation>
    </message>
    <message>
        <source>Wire type</source>
        <translation>Tipo de codificação</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;Obter</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>Obter &amp;Seguinte</translation>
    </message>
    <message>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Percorrer subárvore</translation>
    </message>
    <message>
        <source>&amp;Table View</source>
        <translation>&amp;Vista de tabela</translation>
    </message>
    <message>
        <source>S&amp;et…</source>
        <translation>&amp;Definir…</translation>
    </message>
    <message>
        <source>Read this exact instance again (GET)</source>
        <translation>Ler novamente esta instância exata (GET)</translation>
    </message>
    <message>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Ler a instância seguinte na árvore (GETNEXT)</translation>
    </message>
    <message>
        <source>Walk every instance at or below this object</source>
        <translation>Percorrer todas as instâncias neste objeto e nos seus descendentes</translation>
    </message>
    <message>
        <source>Open the MIB table this object belongs to</source>
        <translation>Abrir a tabela MIB a que este objeto pertence</translation>
    </message>
    <message>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Abrir o editor de valores adequado ao tipo e enviar um SET</translation>
    </message>
    <message>
        <source>Copy &amp;Value</source>
        <translation>Copiar &amp;Valor</translation>
    </message>
    <message>
        <source>Copy &amp;Row</source>
        <translation>Copiar &amp;Linha</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <source>(no MIB name)</source>
        <translation>(sem nome de MIB)</translation>
    </message>
    <message>
        <source>Unresolved object</source>
        <translation>Objeto não resolvido</translation>
    </message>
    <message>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Derivado da cláusula INDEX da linha a que esta coluna pertence.</translation>
    </message>
    <message>
        <source>%1 byte(s)</source>
        <translation>%1 byte(s)</translation>
    </message>
    <message>
        <source>%1 character(s)</source>
        <translation>%1 caráter(es)</translation>
    </message>
    <message>
        <source>This object is not part of a MIB table</source>
        <translation>Este objeto não faz parte de uma tabela MIB</translation>
    </message>
    <message>
        <source>Open the table this object belongs to</source>
        <translation>Abrir a tabela a que este objeto pertence</translation>
    </message>
    <message>
        <source>%1 — Variable Binding</source>
        <translation>%1 — Vinculação de variável</translation>
    </message>
    <message>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 byte(s) selecionados a partir de 0x%2</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <source>raw: </source>
        <translation>em bruto: </translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <source>Index instance %1</source>
        <translation>Instância de índice %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <source>Filter results by OID, name or value</source>
        <translation>Filtrar resultados por OID, nome ou valor</translation>
    </message>
    <message>
        <source>Filter results</source>
        <translation>Filtrar resultados</translation>
    </message>
    <message>
        <source>Hide errors</source>
        <translation>Ocultar erros</translation>
    </message>
    <message>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Ocultar linhas cujo estado reporta uma exceção (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Copiar</translation>
    </message>
    <message>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copiar as linhas selecionadas como texto separado por tabulações (Ctrl+C)</translation>
    </message>
    <message>
        <source>Copy all</source>
        <translation>Copiar tudo</translation>
    </message>
    <message>
        <source>Copy every visible row, with a header line</source>
        <translation>Copiar todas as linhas visíveis, com uma linha de cabeçalho</translation>
    </message>
    <message>
        <source>Export CSV</source>
        <translation>Exportar CSV</translation>
    </message>
    <message>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Gravar as linhas visíveis num ficheiro CSV (RFC 4180)</translation>
    </message>
    <message>
        <source>Query results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <source>Table view result</source>
        <translation>Resultado da vista de tabela</translation>
    </message>
    <message>
        <source>No query has been run yet</source>
        <translation>Ainda não foi executada nenhuma consulta</translation>
    </message>
    <message>
        <source>%1 of %2 rows</source>
        <translation>%1 de %2 linhas</translation>
    </message>
    <message>
        <source>Export Query Results</source>
        <translation>Exportar resultados da consulta</translation>
    </message>
    <message>
        <source>CSV files (*.csv)</source>
        <translation>Ficheiros CSV (*.csv)</translation>
    </message>
    <message>
        <source>Could not write %1: %2</source>
        <translation>Não foi possível escrever %1: %2</translation>
    </message>
    <message>
        <source>Exported %1 rows to %2</source>
        <translation>Exportadas %1 linhas para %2</translation>
    </message>
    <message>
        <source>Show Details…</source>
        <translation>Mostrar detalhes…</translation>
    </message>
    <message>
        <source>Get</source>
        <translation>Obter</translation>
    </message>
    <message>
        <source>Get Next</source>
        <translation>Obter seguinte</translation>
    </message>
    <message>
        <source>Walk Subtree</source>
        <translation>Percorrer subárvore</translation>
    </message>
    <message>
        <source>Table View</source>
        <translation>Vista de tabela</translation>
    </message>
    <message>
        <source>Set…</source>
        <translation>Definir…</translation>
    </message>
    <message>
        <source>Add to Watches</source>
        <translation>Adicionar às observações</translation>
    </message>
    <message>
        <source>Copy Cell</source>
        <translation>Copiar célula</translation>
    </message>
    <message>
        <source>Copy Row</source>
        <translation>Copiar linha</translation>
    </message>
    <message>
        <source>Copy All Rows</source>
        <translation>Copiar todas as linhas</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <source>Replace Text</source>
        <translation>Substituir texto</translation>
    </message>
    <message>
        <source>R&amp;eplace:</source>
        <translation>&amp;Substituir:</translation>
    </message>
    <message>
        <source>&amp;Find:</source>
        <translation>&amp;Localizar:</translation>
    </message>
    <message>
        <source>Options</source>
        <translation>Opções</translation>
    </message>
    <message>
        <source>&amp;Whole words only</source>
        <translation>Apenas &amp;palavras inteiras</translation>
    </message>
    <message>
        <source>Case &amp;sensitive</source>
        <translation>Distinguir &amp;maiúsculas de minúsculas</translation>
    </message>
    <message>
        <source>Search &amp;backward</source>
        <translation>Pesquisar para &amp;trás</translation>
    </message>
    <message>
        <source>&amp;Replace</source>
        <translation>&amp;Substituir</translation>
    </message>
    <message>
        <source>Find &amp;Next</source>
        <translation>Localizar &amp;seguinte</translation>
    </message>
    <message>
        <source>Replace &amp;All</source>
        <translation>Substituir &amp;tudo</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 está fora do intervalo permitido por este tipo (%2). Introduza um valor entre esses limites, ou um valor nomeado.%3</translation>
    </message>
    <message>
        <source> The type is %1.</source>
        <translation> O tipo é %1.</translation>
    </message>
    <message>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 é maior do que o TimeTicks pode representar. O contador contém centésimos de segundo, de 0 a 4294967295 -- cerca de 497 dias -- pelo que não é possível definir uma duração maior.</translation>
    </message>
    <message>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>O hexadecimal deve ter um número par de dígitos após 0x, por exemplo 0x00a1ff. Também é aceite texto simples, que é enviado como os respetivos bytes UTF-8.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2.</translation>
    </message>
    <message>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 e %2 designam valores diferentes. Introduza apenas a etiqueta, apenas o número, ou corrija o número entre parênteses.</translation>
    </message>
    <message>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 não é um valor nomeado deste tipo. Os valores nomeados são: %2. Também é aceite um número simples.</translation>
    </message>
    <message>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 não é um número não negativo. Os contadores só aumentam: introduza um valor de 0 a 4294967295.</translation>
    </message>
    <message>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 não é um número inteiro. Introduza um número, ou um valor nomeado no formato &quot;etiqueta (número)&quot;.</translation>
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
        <translation>%1 não é um valor de contador de 64 bits. Introduza um número de 0 a 18446744073709551615.</translation>
    </message>
    <message>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 não é uma duração. Introduza o formato apresentado por esta aplicação (por exemplo &quot;14d 06:56:07.89&quot; ou &quot;7.89&quot;) ou o valor bruto em centésimos de segundo.</translation>
    </message>
    <message>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 é demasiado elevado. Este formulário aceita números de bit até 1023, e nenhum MIB nomeia bits para além de algumas dezenas; um valor mais longo introduz-se em hexadecimal (por exemplo 0x00a1ff).</translation>
    </message>
    <message>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 não é um nome de bit deste tipo. Os bits nomeados são: %2. Também são aceites números de bit e hexadecimal 0x.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0); a coluna em bruto de uma linha de resultado tem exatamente este formato.</translation>
    </message>
    <message>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 não tem quatro bytes. Um endereço IPv4 tem quatro bytes: introduza-o pontuado (192.0.2.10) ou indique exatamente quatro bytes hexadecimais (0x0a171713).</translation>
    </message>
    <message>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 não é um endereço IPv4. Introduza-o pontuado (por exemplo 192.0.2.10).</translation>
    </message>
    <message>
        <source>This syntax cannot be set.</source>
        <translation>Esta sintaxe não pode ser definida.</translation>
    </message>
    <message>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>O OID está vazio. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0), com no máximo 128 arcos.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não é um número. Introduza-o pontuado e numérico (por exemplo 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o arco %2 não cabe num subidentificador sem sinal.</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: sob %2, o segundo arco é no máximo 39 (RFC 2578 secção 3.5).</translation>
    </message>
    <message>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 não é um valor OBJECT IDENTIFIER: o primeiro arco é no máximo 2 (RFC 2578 secção 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <source>Unable to drop root privileges: %1</source>
        <translation>Não foi possível abandonar os privilégios de root: %1</translation>
    </message>
    <message>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>O carregamento inicial de MIB terminou em %1 ms. O separador Registo indica onde cada carregamento gastou o seu tempo (compilação vs. construção da árvore).</translation>
    </message>
    <message>
        <source>MIB Explorer</source>
        <translation>Explorador de MIB</translation>
    </message>
    <message>
        <source>Query Results</source>
        <translation>Resultados da consulta</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Observações</translation>
    </message>
    <message>
        <source>Polls</source>
        <translation>Consultas</translation>
    </message>
    <message>
        <source>Trap Receiver</source>
        <translation>Recetor de traps</translation>
    </message>
    <message>
        <source>Log</source>
        <translation>Registo</translation>
    </message>
    <message>
        <source>Discovery</source>
        <translation>Descoberta</translation>
    </message>
    <message>
        <source>MIB Library</source>
        <translation>Biblioteca de MIB</translation>
    </message>
    <message>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Não é possível guardar as definições: não é possível escrever em %1.

Os perfis, os caminhos das MIB e a disposição da janela serão perdidos quando o SnmpB sair. Corrija as permissões dessa pasta ou aponte XDG_CONFIG_HOME para uma pasta de que seja proprietário.</translation>
    </message>
    <message>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>O agente do marcador &quot;%1&quot; já não existe; o agente atualmente selecionado continua a ser utilizado. Volte a adicionar o perfil ou edite o marcador.</translation>
    </message>
    <message>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>O OID marcado %1 não resolve para um objeto nos módulos MIB carregados. Carregue o respetivo módulo ou verifique o marcador.</translation>
    </message>
    <message>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navegador de MIB SNMP, editor de MIB e recetor de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Direitos de autor&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (autor original)&lt;br&gt;Página do projeto: &lt;a href=&quot;https://github.com/nt74/snmpb&quot;&gt;github.com/nt74/snmpb&lt;/a&gt;. Projeto original: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Normas implementadas&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Privacidade USM — AES, RFC 3826&lt;br&gt;Autenticação USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;O VACM (RFC 3415) é um modelo de controlo de acesso do lado do agente e não é implementado por uma aplicação de gestão.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Compilado com&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href=&quot;https://www.agentpp.com&quot;&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — compilador de MIB&lt;br&gt;Qt %6 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licença&lt;/b&gt;&lt;br&gt;Este programa é software livre: pode redistribuí-lo e/ou modificá-lo nos termos da Licença Pública Geral GNU, tal como publicada pela Free Software Foundation, na versão 2 da Licença ou (à sua escolha) qualquer versão posterior.&lt;br&gt;Este programa é distribuído com a esperança de que seja útil, mas SEM QUALQUER GARANTIA; sem mesmo a garantia implícita de COMERCIALIZAÇÃO ou ADEQUAÇÃO A UM DETERMINADO FIM. Consulte a Licença Pública Geral GNU para obter mais detalhes: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Código-fonte&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <source>About SnmpB</source>
        <translation>Acerca do SnmpB</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Mudar o idioma da interface para %1? A aplicação será reiniciada.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <source>SnmpB Agent Simulator</source>
        <translation>Simulador de agente do SnmpB</translation>
    </message>
    <message>
        <source>Table rows</source>
        <translation>Linhas da tabela</translation>
    </message>
    <message>
        <source> ms</source>
        <translation> ms</translation>
    </message>
    <message>
        <source>Minimum delay before each answer</source>
        <translation>Atraso mínimo antes de cada resposta</translation>
    </message>
    <message>
        <source>Maximum delay before each answer</source>
        <translation>Atraso máximo antes de cada resposta</translation>
    </message>
    <message>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Limite da resposta GETBULK (varbinds)</translation>
    </message>
    <message>
        <source>Listen on UDP</source>
        <translation>Escutar em UDP</translation>
    </message>
    <message>
        <source>Listen on TCP</source>
        <translation>Escutar em TCP</translation>
    </message>
    <message>
        <source>Transports</source>
        <translation>Transportes</translation>
    </message>
    <message>
        <source>Community</source>
        <translation>Comunidade</translation>
    </message>
    <message>
        <source>never</source>
        <translation>nunca</translation>
    </message>
    <message>
        <source>Drop every Nth request</source>
        <translation>Descartar cada N-ésimo pedido</translation>
    </message>
    <message>
        <source>Send only half of each answer</source>
        <translation>Enviar apenas metade de cada resposta</translation>
    </message>
    <message>
        <source>Faults</source>
        <translation>Falhas</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Fechar</translation>
    </message>
    <message>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Fechar esta janela interrompe o agente e liberta as portas.</translation>
    </message>
    <message>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Não está à escuta: a comunidade não pode estar vazia (a RFC 3584 limita-a a 1..255).</translation>
    </message>
    <message>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Não está à escuta: a comunidade ocupa %1 bytes na rede, acima dos 255 da RFC 3584 (os caracteres não ASCII contam mais de um byte cada).</translation>
    </message>
    <message>
        <source>Not listening: no transport is enabled.</source>
        <translation>Não está à escuta: não há nenhum transporte ativado.</translation>
    </message>
    <message>
        <source>Listening on %1</source>
        <translation>À escuta em %1</translation>
    </message>
    <message>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Não é possível escutar em udp:%1: %2</translation>
    </message>
    <message>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Não é possível escutar em tcp:%1: %2</translation>
    </message>
    <message>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Sem escuta: a janela está fechada; as portas ficam libertas.</translation>
    </message>
    <message>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Pedidos: %1, respondidos: %2, descartados: %3</translation>
    </message>
    <message>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: cabeçalho BER malformado, ligação fechada</translation>
    </message>
    <message>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: não é uma mensagem SNMP (etiqueta %1, comprimento %2), ligação fechada</translation>
    </message>
    <message>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Pedido %1: datagrama não descodificável, descartado</translation>
    </message>
    <message>
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Pedido %1: PDU não descodificável, descartado</translation>
    </message>
    <message>
        <source>Request %1: refused (%2), dropped</source>
        <translation>Pedido %1: recusado (%2), descartado</translation>
    </message>
    <message>
        <source>v3 is not served</source>
        <translation>v3 não é servido</translation>
    </message>
    <message>
        <source>wrong community</source>
        <translation>comunidade incorreta</translation>
    </message>
    <message>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Pedido %1: tipo de PDU %2 não suportado, descartado</translation>
    </message>
    <message>
        <source>Request %1: could not encode the answer</source>
        <translation>Pedido %1: não foi possível codificar a resposta</translation>
    </message>
    <message>
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Pedido %1: %2 respondido (%3 varbinds), %4 resposta(s) até agora</translation>
    </message>
    <message>
        <source>Request %1: dropped on purpose</source>
        <translation>Pedido %1: descartado de propósito</translation>
    </message>
    <message>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Não é possível escutar em tls:%1: a porta está a ser utilizada pelo serviço de escuta TCP</translation>
    </message>
    <message>
        <source>Client CA bundle</source>
        <translation>Conjunto de CA do cliente</translation>
    </message>
    <message>
        <source>Client CA bundle (PEM)</source>
        <translation>Conjunto de CA do cliente (PEM)</translation>
    </message>
    <message>
        <source>Key passphrase</source>
        <translation>Frase-passe da chave</translation>
    </message>
    <message>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Escutar em TLS (SNMP sobre TLS)</translation>
    </message>
    <message>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>A escutar em %1, comunidade &quot;%2&quot;</translation>
    </message>
    <message>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Conjunto de CA em PEM utilizado para verificar certificados de cliente</translation>
    </message>
    <message>
        <source>PEM certificate file</source>
        <translation>Ficheiro de certificado PEM</translation>
    </message>
    <message>
        <source>PEM private key file</source>
        <translation>Ficheiro de chave privada PEM</translation>
    </message>
    <message>
        <source>Require a client certificate</source>
        <translation>Exigir um certificado de cliente</translation>
    </message>
    <message>
        <source>Server certificate</source>
        <translation>Certificado do servidor</translation>
    </message>
    <message>
        <source>Server certificate (PEM)</source>
        <translation>Certificado do servidor (PEM)</translation>
    </message>
    <message>
        <source>Server key</source>
        <translation>Chave do servidor</translation>
    </message>
    <message>
        <source>Server private key (PEM)</source>
        <translation>Chave privada do servidor (PEM)</translation>
    </message>
    <message>
        <source>TCP port</source>
        <translation>Porta TCP</translation>
    </message>
    <message>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <source>TLS connection from %1:%2</source>
        <translation>Ligação TLS de %1:%2</translation>
    </message>
    <message>
        <source>TLS listening on port %1</source>
        <translation>TLS à escuta na porta %1</translation>
    </message>
    <message>
        <source>TLS port</source>
        <translation>Porta TLS</translation>
    </message>
    <message>
        <source>UDP port</source>
        <translation>Porta UDP</translation>
    </message>
    <message>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>é necessário um conjunto de CA do cliente para verificar certificados de cliente</translation>
    </message>
    <message>
        <source>certificate file not readable</source>
        <translation>não é possível ler o ficheiro de certificado</translation>
    </message>
    <message>
        <source>certificate is not a valid PEM certificate</source>
        <translation>o certificado não é um certificado PEM válido</translation>
    </message>
    <message>
        <source>client CA file holds no PEM certificates</source>
        <translation>o ficheiro de CA do cliente não contém certificados PEM</translation>
    </message>
    <message>
        <source>client CA file not readable</source>
        <translation>não é possível ler o ficheiro de CA do cliente</translation>
    </message>
    <message>
        <source>key file not readable</source>
        <translation>não é possível ler o ficheiro de chave</translation>
    </message>
    <message>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>a chave não é uma chave PEM legível (frase-passe incorreta?)</translation>
    </message>
    <message>
        <source>tcp port %1</source>
        <translation>porta TCP %1</translation>
    </message>
    <message>
        <source>tcp port %1: %2</source>
        <translation>porta TCP %1: %2</translation>
    </message>
    <message>
        <source>tls port %1</source>
        <translation>porta TLS %1</translation>
    </message>
    <message>
        <source>tls port %1: %2</source>
        <translation>porta TLS %1: %2</translation>
    </message>
    <message>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>porta TLS %1: TCP e TLS baseiam-se ambos em TCP e não podem partilhar esta porta; atribua outra porta a um deles</translation>
    </message>
    <message>
        <source>udp port %1</source>
        <translation>porta UDP %1</translation>
    </message>
    <message>
        <source>udp port %1: %2</source>
        <translation>porta UDP %1: %2</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <source>Poll graph</source>
        <translation>Gráfico de sondagem</translation>
    </message>
    <message>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Ainda não há amostras. O gráfico preenche-se à medida que a sondagem decorre.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <source>%1 is not set.</source>
        <translation>%1 não está definido.</translation>
    </message>
    <message>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 tem de ser um caminho absoluto: %2</translation>
    </message>
    <message>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 não pode conter &quot;..&quot;: %2</translation>
    </message>
    <message>
        <source>%1 does not exist: %2</source>
        <translation>%1 não existe: %2</translation>
    </message>
    <message>
        <source>%1 is not a directory: %2</source>
        <translation>%1 não é um diretório: %2</translation>
    </message>
    <message>
        <source>%1 is not a file: %2</source>
        <translation>%1 não é um ficheiro: %2</translation>
    </message>
    <message>
        <source>cannot read the certificate: %1</source>
        <translation>não é possível ler o certificado: %1</translation>
    </message>
    <message>
        <source>not a PEM certificate: %1</source>
        <translation>não é um certificado PEM: %1</translation>
    </message>
    <message>
        <source>cannot read the private key: %1</source>
        <translation>não é possível ler a chave privada: %1</translation>
    </message>
    <message>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>O nome de segurança TLS está vazio. O agente deriva-o do certificado do cliente e o controlo de acesso é verificado com base nele.</translation>
    </message>
    <message>
        <source>Unsupported minimum TLS version.</source>
        <translation>Versão mínima de TLS não suportada.</translation>
    </message>
    <message>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>A chave privada não corresponde ao certificado: %1</translation>
    </message>
    <message>
        <source>The client certificate is not valid yet: %1</source>
        <translation>O certificado do cliente ainda não é válido: %1</translation>
    </message>
    <message>
        <source>The client certificate has expired: %1</source>
        <translation>O certificado do cliente expirou: %1</translation>
    </message>
    <message>
        <source>Cannot allocate the trust store.</source>
        <translation>Não é possível alocar o armazém de certificados de confiança.</translation>
    </message>
    <message>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>O armazém de certificados de confiança não contém certificados de CA utilizáveis (para um diretório, execute c_rehash): %1</translation>
    </message>
    <message>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>A impressão digital fixada tem de ser um resumo SHA-256 (64 dígitos hexadecimais).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <source>Trap log (%1)</source>
        <translation>Registo de traps (%1)</translation>
    </message>
    <message>
        <source>Export All Traps…</source>
        <translation>Exportar todas as traps…</translation>
    </message>
    <message>
        <source>Export Selected Traps…</source>
        <translation>Exportar as traps selecionadas…</translation>
    </message>
    <message>
        <source>Clear Log</source>
        <translation>Limpar registo</translation>
    </message>
    <message>
        <source>Export traps</source>
        <translation>Exportar traps</translation>
    </message>
    <message>
        <source>There is no trap to export.</source>
        <translation>Não há traps para exportar.</translation>
    </message>
    <message>
        <source>CSV file (*.csv)</source>
        <translation>Ficheiro CSV (*.csv)</translation>
    </message>
    <message>
        <source>JSON file (*.json)</source>
        <translation>Ficheiro JSON (*.json)</translation>
    </message>
    <message>
        <source>Cannot write %1: %2</source>
        <translation>Não é possível escrever %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Nome:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unidades:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Módulo:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Referência:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Descrição:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Empresa:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <source>Community: %1</source>
        <translation>Comunidade: %1</translation>
    </message>
    <message>
        <source>Bindings (%1)</source>
        <translation>Ligações (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <source>Cannot listen on %1: %2</source>
        <translation>Não é possível escutar em %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <source>SNMPv3 USM Profiles</source>
        <translation>Perfis USM SNMPv3</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <source>None</source>
        <translation>Nenhum</translation>
    </message>
    <message>
        <source>Privacy Protocol</source>
        <translation>Protocolo de privacidade</translation>
    </message>
    <message>
        <source>Authentication Password</source>
        <translation>Palavra-passe de autenticação</translation>
    </message>
    <message>
        <source>Authentication Protocol</source>
        <translation>Protocolo de autenticação</translation>
    </message>
    <message>
        <source>Privacy Password</source>
        <translation>Palavra-passe de privacidade</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilizador</translation>
    </message>
    <message>
        <source>Security User Name</source>
        <translation>Nome de utilizador de segurança</translation>
    </message>
    <message>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>A frase-passe tem menos de 8 octetos (o mínimo da RFC 3414; é localizada a partir dos seus bytes UTF-8, e cada carácter não ASCII conta como mais de um byte).</translation>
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
        <translation>&amp;Novo perfil USM</translation>
    </message>
    <message>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Eliminar perfil USM</translation>
    </message>
    <message>
        <source>USM users</source>
        <translation>Utilizadores USM</translation>
    </message>
    <message>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>O SnmpB não conseguiu guardar os utilizadores USM: não foi possível aceder ao armazenamento de credenciais do sistema operativo, por exemplo porque o chaveiro está bloqueado. Nada foi escrito; os utilizadores no disco permanecem inalterados.</translation>
    </message>
    <message>
        <source>Actions</source>
        <translation>Ações</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <source>Multiple Variable Bindings</source>
        <translation>Múltiplas ligações de variáveis</translation>
    </message>
    <message>
        <source>Binding Operation</source>
        <translation>Operação de ligação</translation>
    </message>
    <message>
        <source>&amp;Close</source>
        <translation>&amp;Fechar</translation>
    </message>
    <message>
        <source>SNMP Operation</source>
        <translation>Operação SNMP</translation>
    </message>
    <message>
        <source>&amp;New</source>
        <translation>&amp;Novo</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>&amp;Editar</translation>
    </message>
    <message>
        <source>&amp;Delete</source>
        <translation>&amp;Eliminar</translation>
    </message>
    <message>
        <source>Delete A&amp;ll</source>
        <translation>Eliminar &amp;Tudo</translation>
    </message>
    <message>
        <source>Move &amp;Up</source>
        <translation>Mover para &amp;Cima</translation>
    </message>
    <message>
        <source>Move Do&amp;wn</source>
        <translation>Mover para &amp;Baixo</translation>
    </message>
    <message>
        <source>&amp;Get</source>
        <translation>&amp;Obter</translation>
    </message>
    <message>
        <source>Get &amp;Next</source>
        <translation>Obter &amp;Seguinte</translation>
    </message>
    <message>
        <source>Get &amp;Bulk</source>
        <translation>Obter em &amp;Massa</translation>
    </message>
    <message>
        <source>&amp;Set</source>
        <translation>&amp;Definir</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <source>Syntax</source>
        <translation>Sintaxe</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <source>New VarBind</source>
        <translation>Novo VarBind</translation>
    </message>
    <message>
        <source>Edit VarBind</source>
        <translation>Editar VarBind</translation>
    </message>
    <message>
        <source>Select a single variable binding</source>
        <translation>Selecione uma única associação de variável</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <source>changed</source>
        <translation>alterado</translation>
    </message>
    <message>
        <source>previous: %1</source>
        <translation>anterior: %1</translation>
    </message>
    <message>
        <source>Object</source>
        <translation>Objeto</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Changed</source>
        <translation>Alterado</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <source>Add Current</source>
        <translation>Adicionar atual</translation>
    </message>
    <message>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Fixar o OID atualmente apresentado na barra de endereço</translation>
    </message>
    <message>
        <source>Add watch</source>
        <translation>Adicionar observação</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <source>Remove the selected watch (Delete)</source>
        <translation>Remover a observação selecionada (Delete)</translation>
    </message>
    <message>
        <source>Remove watch</source>
        <translation>Remover observação</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <source>Query every watch against the currently selected agent</source>
        <translation>Consultar todas as observações no agente atualmente selecionado</translation>
    </message>
    <message>
        <source>Refresh watches</source>
        <translation>Atualizar observações</translation>
    </message>
    <message>
        <source>Watches</source>
        <translation>Observações</translation>
    </message>
    <message>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Ainda não há observações fixadas. Adicione uma a partir da barra de endereço.</translation>
    </message>
    <message>
        <source>%1 watches restored from the previous session.</source>
        <translation>%1 observações restauradas da sessão anterior.</translation>
    </message>
    <message>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>O campo OID está vazio. Selecione um objeto na árvore MIB ou uma linha de resultado, ou introduza um OID e volte a adicionar a observação.</translation>
    </message>
    <message>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 já está fixado. Uma observação responde a uma pergunta uma vez, não duas.</translation>
    </message>
    <message>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>%1 fixado. Prima Atualizar para o consultar.</translation>
    </message>
    <message>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Nada para atualizar. Adicione primeiro uma monitorização.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>A sessão SNMP não está pronta. Verifique a mensagem de inicialização no separador Registo e volte a atualizar.</translation>
    </message>
    <message>
        <source>%1 answered</source>
        <translation>%1 respondeu</translation>
    </message>
    <message>
        <source>%1 failed</source>
        <translation>%1 falhou</translation>
    </message>
    <message>
        <source>%1 changed</source>
        <translation>%1 mudou</translation>
    </message>
    <message>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 não consultado: o pedido falhou e as restantes monitorizações vão para o mesmo agente.</translation>
    </message>
    <message>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Atualizadas %1 monitorizações: %2.</translation>
    </message>
    <message>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Nenhuma monitorização selecionada. Clique ou navegue com as setas até uma linha e remova-a.</translation>
    </message>
    <message>
        <source>Removed the watch for %1.</source>
        <translation>Removida a monitorização de %1.</translation>
    </message>
</context>
</TS>
