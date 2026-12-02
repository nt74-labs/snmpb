<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="zh_CN">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>未监听</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>接收已禁用：%1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>正在监听 %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>已拒绝</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>未知</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>通知被拒绝：%1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>文件中没有此安装对应的条目</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>无法打开文件</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>存储的 engine ID 过长</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>文件已损坏</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>无法创建文件（该目录是否可写？）</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>无法将新文件移动到目标位置</translation>
    </message>
    <message>
        <location line="+2" />
        <source>status %1</source>
        <translation>状态 %1</translation>
    </message>
    <message>
        <location line="+82" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>无法从 %1 读取 SNMPv3 engine boot counter：
%2。

SNMPv3 请求仍可工作；计数器从零开始，因此仍记得此客户端的代理可能会应答 NotInTimeWindow，直至其重新获知该客户端为止。</translation>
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
        <translation>无法将 SNMPv3 engine boot counter 写入 %1：
%2。

请修复该目录的权限。没有该计数器时，代理可能在重启后将此客户端的请求当作重放而拒绝。</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>无法创建 SNMPv3 消息处理模型：%1。

SNMPv1 和 v2c 不受影响；在修复此问题之前，SNMPv3 请求将失败。</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>SNMP 会话尚未就绪。请检查“日志”选项卡中的启动消息。</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>此请求的 OID 无效：%1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>TLS 配置文件“%1”需要 SNMPv3 (TSM)。请为此代理选择 SNMPv3。</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>无效的地址或 DNS 名称：%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>无法使用配置文件“%1”的 TLS 设置：%2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>无法建立配置文件“%1”的 TLS 上下文：%2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>无法发送 %1 请求：%2</translation>
    </message>
    <message>
        <location line="+33" />
        <location line="+1410" />
        <location line="+178" />
        <source>Query started</source>
        <translation>查询已启动</translation>
    </message>
    <message>
        <location line="-1571" />
        <location line="+1411" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>完成：1 个请求，1 个对象 — 只有一个对象且其下没有任何内容，因此使用了 GET。</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>响应中不包含变量绑定</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID 未递增：遍历在 %1 处停止</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>在 %1 个请求、%2 个对象后停止</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>完成：%1 个请求，%2 个对象</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>%1:%2 处的代理未应答 RFC 5343 engine ID 请求：
%3

可能是 TLS 连接从未建立，或连接已建立但代理不应答 snmpEngineID.0。请检查该代理是否在该端口提供 TLS，以及是否信任此客户端证书；若两者均成立，请在配置文件的 SNMPv3 上下文字段中输入该代理的 engine ID。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>到 %1:%2 的 TLS 连接在 engine ID 交换前失败：
%3

请检查该代理是否在该端口接受 TLS，以及是否信任此客户端证书。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>代理的 engine ID 回复中不包含变量绑定。

请在配置文件的 SNMPv3 上下文字段中输入该代理的 engine ID。</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>代理以 %1 应答 engine ID 请求。

请在配置文件的 SNMPv3 上下文字段中输入该代理的 engine ID。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>代理返回了空 engine ID。

请在配置文件的 SNMPv3 上下文字段中输入该代理的 engine ID。</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>未构建请求：当前代理配置文件不可用（请参见刚才显示的消息）。</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>代理配置文件“%1”已不存在。请重新添加它，或从轮询中移除此序列。</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>代理未应答：%1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>代理拒绝了请求：%1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>MIB 视图结束</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM 未收到应答：%1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>在 %1 个请求、%2 行后停止</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>正在加载 %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>传输错误：%1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>在 %1 及其下没有任何对象；代理的下一个对象是 %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 是标量节点；其实例为 %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 是 %2 节点，不是实例；请使用 Get Next、Bulk 或 Walk 访问其下的实例</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>表</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>表列</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>组</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>完成：0 个对象：代理在 %1 及其下未返回任何内容。</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>完成：0 个对象：%1。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>，已合并 %1 个重复 OID</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set 完成：%1 个对象</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Set 失败：%1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Set 已开始</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>正在中止：所选内容不是表或行</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>正在中止：该表没有行</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>实例</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>正在收集表对象…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>无法读取表：无法发送首行请求</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID 未递增：代理再次返回了 %1</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>无法读取表：无法发送行请求</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>无法读取表：无法发送单元格请求</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>不可用</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>无法读取表：%1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>超时：%1 在 %2s x %3 次重试后无响应</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>未收到响应：%1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>无法读取表：无法发送下一行请求</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>完成：%1 行</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>选择要查询的表实例</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>输入要查询的表实例</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>输入实例</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>无此对象</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>无此实例</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>选择实例</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="+94" />
        <source>Profile</source>
        <translation>配置文件</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>目标 SNMP 代理</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>地址/主机名</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>代理端口</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>超时与重试</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>超时（秒）</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>重试次数</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>选择要使用的 SNMP 版本</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>支持的 SNMP 版本</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>可在此输入 SNMPv1/v2c 专用的 community 字符串</translation>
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
        <translation>读取 community</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>写入 community</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>SNMP 代理配置文件</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>传输</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP 是 SNMP 的默认传输。TCP 为 RFC 3430，适用于不接受数据报（或防火墙仅允许以流方式通过）的代理。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP（RFC 3417）、TCP（RFC 3430）或基于 TCP 的 TLS（RFC 6353）。TLS 要求使用带传输安全模型（TSM）的 SNMPv3；USM 用户字段不适用。</translation>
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
        <translation> 秒</translation>
    </message>
    <message>
        <location line="+85" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;常规属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK 属性&lt;/span&gt;</translation>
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
        <translation>非重复项</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>最大重复次数</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>SNMPv3 上下文</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>上下文名称</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>上下文引擎 ID</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>SNMPv3 用户（USM）</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>安全级别</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>安全名称</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv3 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS 是使用传输安全模型（RFC 5591）的 SNMPv3：证书用于证明身份，因此不使用 USM 用户。下方的安全名称必须与代理从此客户端证书推导出的名称一致（net-snmp：certSecName；SNMP4J：证书映射）。路径必须为绝对路径。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Client certificate</source>
        <translation>客户端证书</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Certificate (PEM)</source>
        <translation>证书（PEM）</translation>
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
        <translation>私钥（PEM）</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>密钥口令</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>信任存储 (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>安全名称 (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>服务器验证</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>预期的服务器身份</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>为空时使用配置文件地址</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>最低 TLS 版本</translation>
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
        <translation>验证服务器证书身份</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>固定的 SHA-256 指纹</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>可选；AA:BB:… 或 64 个十六进制数字</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>SnmpB 错误</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>必须至少选择一种协议
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>团体名不能为空（RFC 3584 将其限制为 1..255 个八位字节）。</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>团体名在网络传输中超过 255 字节（RFC 3584 的限制；每个非 ASCII 字符占用多于一个字节）。</translation>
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
        <translation>上下文引擎 ID 必须为偶数个十六进制数字（例如 80001f8880e9c1f96b132c0600000000）。</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>上下文引擎 ID 解码后为 %1 个八位字节，但 RFC 3411 将 snmpEngineID 限制在 5..32。</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>新建代理配置文件(&amp;N)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>删除代理配置文件(&amp;D)</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>IP 地址、IPv6 字面量（[::1]）或 DNS 名称（switch-01.example.net）</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB 无法保存代理配置文件：无法访问操作系统的凭据存储，例如因为密钥环已锁定。未写入任何内容；磁盘上的配置文件保持不变。</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Agent profile</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS profile</source>
        <translation>TLS 配置文件</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+490" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>配置文件“%1”尚不能使用：

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>选择 TLS 客户端证书</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.crt *.cer);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>选择 TLS 客户端私钥</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.key);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>选择 TLS 信任存储（CA 文件，或输入目录）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.crt);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>操作</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>（未命名配置文件）</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>配置文件“%1”的端口“%2”无效。

端口必须是 1 到 65535 之间的数字：SNMP 使用 161 进行查询，使用 162 进行通知。</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="+105" />
        <source>Expand</source>
        <translation>展开</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Collapse</source>
        <translation>折叠</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>查找</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>操作</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>添加代理到配置文件列表(&amp;A)</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>操作</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>启动发现前请选择有效的代理配置文件</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>“From”地址</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>无效地址：%1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>“To”地址</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>IP 版本不匹配</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>IP 地址版本不匹配：%1 -&gt; %2</translation>
    </message>
    <message>
        <location line="+15" />
        <location line="+29" />
        <source>IP transport</source>
        <translation>IP 传输</translation>
    </message>
    <message>
        <location line="-28" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>已指定 IPv4 地址，但传输不可用（请参见“选项”菜单-&gt;“首选项”-&gt;“传输”）</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>无效地址范围</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>“To 地址”必须大于“From 地址”</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>已指定 IPv6 地址，但传输不可用（请参见“选项”菜单-&gt;“首选项”-&gt;“传输”）</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>“To 地址”必须大于“From 地址”，且范围不能大于 2^64 个地址</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>传输</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>不支持的传输类型</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>查找文本</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>查找(&amp;I)：</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>仅整词(&amp;W)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>区分大小写(&amp;S)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>向后搜索(&amp;B)</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>查找下一个(&amp;F)</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>转到行</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>行(&amp;L):</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>转到(&amp;G)</translation>
    </message>
    <message>
        <location line="-12" />
        <source>&amp;Cancel</source>
        <translation>取消(&amp;C)</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="+34" />
        <source>Getting started</source>
        <translation>入门</translation>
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
        <translation>操作指南</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>参考</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>故障排除</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Terminology</source>
        <translation>术语</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="+1356"/>
        <source>&amp;Settings</source>
        <translation>设置(&amp;S)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>远程 SNMP 代理</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>验证日志</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>发现</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>秒</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>对 SNMPv3 使用探测包</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>使用 SNMP 代理配置文件中的设置</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>扫描范围</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>结束地址</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>起始地址</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>本地子网</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>IP 网络</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>地址/端口</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>协议</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>联系人</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>系统位置</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>系统描述</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>中止</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>扫描</translation>
    </message>
    <message>
        <location line="-852" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — SNMP MIB 浏览器</translation>
    </message>
    <message>
        <location line="-7" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - SNMP MIB 浏览器</translation>
    </message>
    <message>
        <location line="+39" />
        <location line="+151" />
        <source>MIB tree</source>
        <translation>MIB 树</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>SNMP 代理设置</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>对象详情</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>MIB 编辑器</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>已加载的 MIB 模块</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>各协议版本的超时</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>发现代理设置</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>运行时间</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Trap 接收器</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Trap 日志</translation>
    </message>
    <message>
        <location line="+21" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Date</source>
        <translation>日期</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>时间戳</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>通知类型</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>消息类型</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>代理地址</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>代理端口</translation>
    </message>
    <message>
        <location line="+330" />
        <source>&amp;Bookmarks</source>
        <translation>书签(&amp;B)</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+279" />
        <source>Po&amp;lls</source>
        <translation>轮询(&amp;L)</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>新建 MIB 模块(&amp;N)…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Open MIB Module…</source>
        <translation>打开 MIB 模块(&amp;O)…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Save</source>
        <translation>保存(&amp;S)</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Save &amp;As…</source>
        <translation>另存为(&amp;A)…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>关于 SnmpB(&amp;A)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>重新加载 MIB 索引(&amp;R)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>重新读取 MIB 搜索路径并重建 MIB 树</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>导入 MIB(&amp;I)…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>将厂商 MIB 文件复制到库中并加载它们</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>MIB 库(&amp;L)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>列出所有已索引的 MIB 模块</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>检查语法(&amp;C)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>运行结构检查并列出所有发现</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>格式化文档(&amp;F)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>按 RFC 规定的方式重新缩进模块</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>验证 MIB 语法(&amp;V)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>从 RFC 提取 MIB 模块(&amp;E)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>代理配置文件(&amp;A)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>MIB 树(&amp;M)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB M&amp;odules</source>
        <translation>MIB 模块(&amp;O)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Editor</source>
        <translation>MIB 编辑器(&amp;E)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Discovery</source>
        <translation>发现(&amp;D)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>Trap 接收器(&amp;R)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>日志(&amp;L)</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>全部展开(&amp;X)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>全部折叠(&amp;C)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>键盘快捷键(&amp;K)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>关于 Qt(&amp;Q)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>SNMPv3 USM 配置文件(&amp;U)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>SNMP 测试代理(&amp;T)…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>Trap 接收器(&amp;T)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>首选项(&amp;P)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>转到行(&amp;G)…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>在结果中查找(&amp;R)…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>在结果中查找</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>查找(&amp;F)…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>替换(&amp;R)…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>查找下一个(&amp;N)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>查找下一个</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;多个变量绑定…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;停止遍历</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Trap 内容</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Trap 信息</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>日志</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>启用 SNMP 栈日志记录</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>日志级别</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>事件</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>调试</translation>
    </message>
    <message>
        <location line="+48" />
        <source>&amp;Edit</source>
        <translation>&amp;编辑</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;View</source>
        <translation>&amp;视图</translation>
    </message>
    <message>
        <location line="+17" />
        <source>&amp;Operations</source>
        <translation>&amp;操作</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>&amp;帮助</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;工具</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;文件</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>新建</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save As</source>
        <translation>另存为</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xport Traps…</source>
        <translation>导出 Trap(&amp;X)…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>导出 Trap</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>导出查询结果(&amp;Q)…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>导出查询结果</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>退出(&amp;X)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>退出</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>关于</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>监视(&amp;W)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>将此 OID 加入书签(&amp;B)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>管理书签(&amp;M)…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>创建轮询(&amp;C)…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>管理轮询(&amp;M)…</translation>
    </message>
    <message>
        <location line="+20" />
        <source>&amp;Manual</source>
        <translation>手册(&amp;M)</translation>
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
        <translation>查找下一个</translation>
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
        <translation>语言(&amp;L)</translation>
    </message>
    <message>
        <source>English</source>
        <translation>英语</translation>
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
        <translation>侦听 &amp;Trap</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>SnmpB 手册</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>返回</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>后退一页</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>前进</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>前进一页</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>目录</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="+16" />
        <source>Node</source>
        <translation>节点</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Scalar</source>
        <translation>标量</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>表</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>行</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>通知</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>组</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>通知组</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>符合性</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>能力</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>模块标识</translation>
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
        <translation>当前</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>已弃用</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>必需</translation>
    </message>
    <message>
        <location line="+1" />
        <source>optional</source>
        <translation>可选</translation>
    </message>
    <message>
        <location line="+1" />
        <source>obsolete</source>
        <translation>已废弃</translation>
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
        <translation>SnmpB：打开 MIB 文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>无法打开文件 %1：%2。
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>打开文件</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB：保存 MIB 文件</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>错误 </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>警告 </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>信息 </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>（级别 %1），第 %2 行：[%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>MIB 文件 (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+102" />
        <location line="+232" />
        <source>MIB Editor</source>
        <translation>MIB 编辑器</translation>
    </message>
    <message>
        <location line="-186" />
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>编辑(&amp;E)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>撤销(&amp;U)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>重做(&amp;R)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Cu&amp;t</source>
        <translation>剪切(&amp;T)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Copy</source>
        <translation>复制(&amp;C)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Paste</source>
        <translation>粘贴(&amp;P)</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>切换注释(&amp;C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>重复行(&amp;D)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>删除行(&amp;L)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>上移行(&amp;U)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>下移行(&amp;W)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>缩进(&amp;I)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>减少缩进(&amp;D)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Complete Symbol</source>
        <translation>补全符号(&amp;C)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;View</source>
        <translation>视图(&amp;V)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Zoom &amp;In</source>
        <translation>放大(&amp;I)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>缩小(&amp;O)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>重置缩放(&amp;R)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>自动换行(&amp;W)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;MIB</source>
        <translation>MIB(&amp;M)</translation>
    </message>
    <message>
        <location line="+54" />
        <location line="+20" />
        <source>Untitled</source>
        <translation>未命名</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [只读]</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — MIB 编辑器</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 有未保存的更改。

关闭前是否保存？</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 是只读的。

请改为将副本保存到你的 MIB 集合中。</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>无法保存文件 %1：%2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>另存为…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(级别 %1)，第 %2 行：%3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>请先保存模块：验证会从磁盘读取该文件。</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>正在启动 MIB 验证…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>验证完成。%1，%2，%3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>%n 个错误</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>%n 个警告</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>%n 条信息</numerusform>
        </translation>
    </message>
    <message>
        <location line="+112" />
        <source>%1: %2</source>
        <translation>%1：%2</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Lint: no problems</source>
        <translation>Lint：无问题</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>结构检查：花括号、字符串、IMPORTS、OID 父节点、关键字值。“验证 MIB”会对已保存的文件运行真正的编译器。</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>%n 条备注 -- 按 F7 列出。</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>Lint: %n problem(s)</source>
        <translation><numerusform>Lint：%n 个问题</numerusform>
        </translation>
    </message>
    <message>
        <location line="+10" />
        <source>First: line %1 — %2</source>
        <translation>第一处：第 %1 行 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>语法检查：未发现问题。</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>仅做结构检查。“验证 MIB”会使用 net-snmp 编译已保存的文件，以获得权威答案。</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1，第 %2 行：%3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 个错误，%2 个警告，%3 条信息</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>打开 RFC 文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>RFC 文件 (*.txt);;所有文件 (*.*)</translation>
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
        <translation>SnmpB：从 RFC 提取 MIB</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>无法读取文件 %1：%2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>选择 MIB 模块的目标文件夹</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>未选择目录。中止。
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>当前用户无法写入该目录。中止。
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>无法创建文件 %1：%2。中止。
</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>文件 %1 已存在。
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>覆盖</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>跳过</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>无法创建文件 %1：%2。跳过。
</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>已提取 %n 个 MIB 模块。创建了以下 MIB 模块：%1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>行：%1，列：%2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>MIB 文件 (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>导入 MIB 文件</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>选择厂商提供的 MIB 文件。每个文件会按其声明的模块名读取，复制到你的 MIB 集合中（或在原位置使用），建立索引并编译。加载任何内容之前会报告缺失的导入。</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>添加文件…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>添加文件夹…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>文件存放位置：</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;复制到我的 MIB 集合：%1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;在原位置使用文件（将其所在文件夹添加到 MIB 搜索路径）</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Import</source>
        <translation>导入</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Add MIB Files</source>
        <translation>添加 MIB 文件</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>添加 MIB 文件夹</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>不是 MIB 文件：%1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>已选择 %n 个文件</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>将跳过 %n 个文件（不是 MIB）</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>待导入 %n 个模块</numerusform>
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
        <translation>已跳过 — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 已存在于你的 MIB 集合中。

是否替换？</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>导入 MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>保留了集合中已有的副本（%1）</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — 无法复制到 %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>失败 — 无法复制到 %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>已导入为 %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>已读取 %1 个文件，已导入 %2 个模块，%3 个失败，%4 个被遮蔽</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  （%2 个文件）</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>被 MIB 搜索路径中更早的副本遮蔽：</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>导入 MIB — 结果</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>缺失的导入</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>以下模块被导入，但不在 MIB 库中：</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>导入了缺失模块的模块无法编译。请定位定义该缺失模块的厂商文件，或忽略此问题，稍后加载该模块。</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Locate…</source>
        <translation>定位…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Ignore</source>
        <translation>忽略</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Locate Missing MIB Modules</source>
        <translation>定位缺失的 MIB 模块</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>按模块、文件或路径筛选…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>仅已加载</translation>
    </message>
    <message>
        <location line="+18" />
        <source>Module</source>
        <translation>模块</translation>
    </message>
    <message>
        <location line="+0" />
        <source>State</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Language</source>
        <translation>语言</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Revision</source>
        <translation>修订</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>文件</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>导入…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>将 MIB 文件添加到库中</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>加载</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>编译模块并在每次启动时重新加载</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>卸载</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>从已加载集合中移除模块</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>在 MIB 编辑器中打开模块的文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>显示</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>在系统文件管理器中显示该文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>将文件移入回收站并卸载模块</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>被遮蔽</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>未加载</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>已加载</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>已加载（依赖）</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>待处理</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>不是 MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>可用</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>未使用：该模块已由 MIB 搜索路径中更靠前的 %1 定义。</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>已索引 %1 个模块，已加载 %2 个，%3 个有错误</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · %1 个被遮蔽</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · %1 个 MIB 路径</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · 集合：%1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>MIB 集合：%1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>%1 个 MIB 搜索路径：</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;语言：&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;最后修订：&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;大小：&lt;/b&gt; %1 字节</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;被以下项遮蔽：&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;（未使用）&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;错误：&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;未加载：&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>缺少导入项：%1。这些项加入库之前，模块无法编译；请使用“导入”添加。</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>加载模块以读取其 DESCRIPTION。</translation>
    </message>
    <message>
        <location line="+39" />
        <source>Edit MIB</source>
        <translation>编辑 MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>The file does not exist any more:
%1</source>
        <translation>文件已不存在：
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>每次启动时已加载 %n 个模块。</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1（%2 需要）</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>卸载 MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

请先卸载导入它的模块。</translation>
    </message>
    <message>
        <location line="+49" />
        <location line="+29" />
        <location line="+22" />
        <source>Delete MIB</source>
        <translation>删除 MIB</translation>
    </message>
    <message>
        <location line="-50" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>这些模块不在你的 MIB 集合中，因此其文件保持原样：

%1

使用“卸载”停止编译模块，或“导入”副本——集合中的文件会遮蔽同名的捆绑文件。</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>将 %n 个模块文件移到回收站？</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>以下模块导入了你正在删除的内容：
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>以下文件无法移到回收站：
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>第 %1 行：%2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>加载 %2 时出错（%1）：%3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>先重试 %n 个模块，再继续其余模块：编译器只会在全新树中读取它们。</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>MIB 搜索路径中没有文件声明 %1。</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>MIB 编译器读取了 %1，但未为其生成模块。此 MIB 可能需要不同版本的 net-snmp。</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 已不在磁盘上。移除该模块，或重新导入文件。</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>错误：无法加载 `%1`：%2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>未知 OID %1
是否尝试加载定义此 OID 的 MIB 模块 %2？</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>SnmpB 自动加载 MIB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="+31" />
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID：&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;语法：&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+32" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;值：&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+150" />
        <location line="+33" />
        <location line="+71" />
        <source>MIB Operation</source>
        <translation>MIB 操作</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>请先在 MIB 树中选择一个对象，或选择一行结果</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 不适合作为 OBJECT IDENTIFIER 的子标识符。</translation>
    </message>
    <message>
        <location line="+101" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;范围：&lt;/b&gt; </translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;警告：对象不可写！&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB：打开 MIB 文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>无法打开文件 %1：%2。
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="+18" />
        <source>Walk</source>
        <translation>遍历</translation>
    </message>
    <message>
        <location line="+5" />
        <location line="+268" />
        <source>Get</source>
        <translation>获取</translation>
    </message>
    <message>
        <location line="-266" />
        <location line="+9" />
        <location line="+9" />
        <source>Prompt for Instance…</source>
        <translation>提示输入实例…</translation>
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
        <translation>设置…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Multiple Varbinds…</source>
        <translation>多个变量绑定…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>添加到监视列表</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>在监视列表中固定此对象的实例（标量通过一次 GET 读取）</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>编辑 MIB 文件</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>在文件管理器中显示 MIB 文件</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>选择实例</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>获取下一项</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>表格视图</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>操作</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>树视图重建用时 %1 ms（编译 %2 个模块用时 %3 ms）。</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>代理地址为空。请输入 IP 地址（例如 192.0.2.10）或 DNS 名称（例如 switch-01.example.net）。</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>“%1”是有效的 DNS 名称，但此计算机无法解析它。请检查拼写，或输入数字地址（例如 192.0.2.10）。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>代理地址包含空格。IP 地址或 DNS 名称不能包含空格。</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>代理地址包含“/”。端口有单独的字段；请删除“/”及其后面的数字。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>“%1”不是有效的 IPv4 地址：四个部分中的每一部分都必须是 0 到 255 之间的数字。</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>“%1”既不是 IP 地址也不是 DNS 名称。DNS 名称由字母、数字、连字符和下划线组成，并以点分隔（例如 switch-01.example.net）。</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="+41" />
        <location line="+14" />
        <source>Copy OID</source>
        <translation>复制 OID</translation>
    </message>
    <message>
        <location line="-13" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>将数字对象标识符复制到剪贴板</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Copied</source>
        <translation>已复制</translation>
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
        <translation>还定义于</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>基础类型</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>单位</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>访问</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>索引</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Description</source>
        <translation>描述</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>引用</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>在 MIB 树中选择一个对象。</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>（未命名节点）</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>派生自该列所属行的 INDEX 子句。</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — 选择树节点或结果行，或输入 OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>要操作的 OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>获取</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>对 OID 字段中的实例执行 GET（Enter）</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>下一个</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>对字段中的 OID 执行 GETNEXT</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>批量</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>对字段中的 OID 执行 GETBULK</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>遍历</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>遍历该 OID 及其下的所有实例</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>设置…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>打开类型感知的值编辑器并发送 SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>表</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>显示此 OID 所属的 MIB 表</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>停止正在运行的遍历（Esc）</translation>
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
        <translation>&amp;新建…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>创建新轮询</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;编辑…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>编辑选中的轮询</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+178" />
        <location line="+4" />
        <source>&amp;Start</source>
        <translation>&amp;开始</translation>
    </message>
    <message>
        <location line="-181" />
        <source>Run or pause the selected poll</source>
        <translation>运行或暂停选中的轮询</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;删除</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>删除选中的轮询（Delete）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;导出…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>将选中轮询的采样写入 CSV 文件</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Interval</source>
        <translation>间隔</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+17" />
        <source>Series</source>
        <translation>系列</translation>
    </message>
    <message>
        <location line="-11" />
        <source>Polls</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>当前</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>平均</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>轮询统计</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>未定义任何轮询。请使用“新建”创建。</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>已从上一会话恢复 %1 个轮询。</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>停止(&amp;P)</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>运行中</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>已停止</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 秒</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>尚无代理配置文件。请在“工具 → 代理配置文件”下创建一个，然后创建轮询。</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>已创建轮询 %1，包含 %2 个系列。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>未选择轮询。请选择一个轮询，然后编辑。</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>已保存轮询 %1。</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>轮询 %1 正在运行；图表每 %2 秒填充一次。</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>轮询 %1 已停止。其采样会保留到应用程序关闭。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>未选择轮询。请选择一个轮询，然后删除。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>已移除轮询 %1。</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>SNMP 会话尚未就绪。请检查日志选项卡中的启动消息。</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>代理返回的值不是数字（%1）。只有计数器、量规、整数和时间刻度才能绘制图表。</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>总计（所有系列）</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>时间 (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Agent</source>
        <translation>代理</translation>
    </message>
    <message>
        <location line="+0" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+20" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 尚无样本。请先启动轮询，待其运行后再导出。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>导出轮询样本</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>CSV 文件 (*.csv);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>无法打开 %1：%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>已将 %1 个样本导出到 %2。</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>首选项</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;传输属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>协议</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>启用 Internet 协议版本 4 (IPv4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>启用 Internet 协议 v6 (IPv6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>遍历时自动加载 MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>启用</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>启用并提示加载</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>禁用</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB 树属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>恢复默认值</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>MIB 模块搜索路径</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;模块属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Trap 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Trap 侦听端口</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>IPv4 端口号</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>IPv6 端口号</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>显示</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>显示代理主机名（DNS 解析）</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>始终展开 Trap 内容绑定</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>传输</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>MIB 树</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Modules</source>
        <translation>模块</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Traps</source>
        <translation>Trap</translation>
    </message>
    <message>
        <location line="+108" />
        <source>Restart needed</source>
        <translation>需要重启</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>SnmpB 传输协议已更改。
请重启 SnmpB 以使更改生效。</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>MIB 路径</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>这些 MIB 目录不是完整路径：

%1

使用“添加”选择目录，或输入完整路径（例如 /usr/share/snmp/mibs）。</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>添加 MIB 目录</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>搜索路径中必须至少保留一个 MIB 目录。删除失败。</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>您的 MIB 集合。导入内容与编辑器保存内容均存于此，且始终排在首位。</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>SnmpB 警告</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>SnmpB 错误</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>必须至少启用一种传输协议。</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>SNMP MIB 浏览器、编辑器和 Trap 接收器</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>要在编辑器中打开的 MIB 模块文件</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>无法读取文件：%1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>不是 MIB：文件太短</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>不是 MIB：没有“DEFINITIONS ::= BEGIN”</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>缺少“%1 DEFINITIONS ::= BEGIN”：这不是 MIB 模块。</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>模块未终止：文件末尾缺少“END”。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>引号字符串未闭合。其后的所有内容都会被解析为文本。</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>不匹配的“}”：此处没有打开的“{”。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>不匹配的“)”：此处没有打开的“(”。</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>这个“{”从未闭合。常见原因是缺少 OID 赋值，或 DESCRIPTION 中有多余的花括号。</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>这个“(”从未闭合。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>IMPORTS 子句缺少结尾的“;”。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>从“%1”导入，但它不在 MIB 库中。请导入它，否则模块无法编译。</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>“%1”已在第 %2 行定义。</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>按照约定，对象名以小写字母开头。</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>此文件声明了 %1 个 MODULE-IDENTITY 子句；一个模块必须恰好有一个。</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>“%1”未在此模块中定义，也未导入。请将其添加到 IMPORTS 子句，否则无法解析 OID。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>此 OID（{%1 %2}）已在第 %3 行分配。</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE“%1”没有 SYNTAX 子句。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>OBJECT-TYPE“%1”没有 STATUS 子句。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE“%1”没有访问子句（SMIv2 中为 MAX-ACCESS，SMIv1 中为 ACCESS）。</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>“%1”不是访问值。请使用 not-accessible、accessible-for-notify、read-only、read-write、read-create 之一。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>“%1”不是 STATUS 值。请使用 current、deprecated 或 obsolete。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>“}”前有尾随逗号。</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>“END”之后有文本。此处的所有内容都会被编译器忽略。</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>该端口已被另一个进程使用</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>该端口需要此用户不具备的权限</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>该地址不是此主机的地址</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>该端口需要此用户不具备的权限（低于 1024 的端口）</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>套接字错误 %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>为此 OID 添加书签</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>书签名称</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>对象标识符</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>代理配置</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>书签</translation>
    </message>
    <message>
        <location line="+5" />
        <location filename="../pollpanel.cpp" line="-746" />
        <source>&amp;Name</source>
        <translation>名称(&amp;N)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>A&amp;gent</source>
        <translation>代理(&amp;G)</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Manage Bookmarks</source>
        <translation>管理书签</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Agent</source>
        <translation>代理</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Bookmarks</source>
        <translation>书签</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>恢复(&amp;R)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>在主窗口中选择此书签的代理和对象</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>移除(&amp;R)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>从列表中移除所选书签</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>尚无书签</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — 代理 %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>当前</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>OID 字段为空。请在 MIB 树中选择一个对象或一行结果，或输入 OID，然后再次添加书签。</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID 为空。请选择一个对象或输入 OID，然后再次添加书签。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 已在此代理下被添加为书签“%2”。请移除该书签或选择其他代理。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>编辑轮询</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>创建轮询</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>轮询名称</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>轮询间隔（秒）</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>要轮询的代理</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>要轮询的变量</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>要添加的对象标识符</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>添加(&amp;A)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>添加当前(&amp;C)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>添加地址栏当前显示的 OID</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>立即开始</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Inter&amp;val</source>
        <translation>间隔(&amp;V)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Agents</source>
        <translation>代理(&amp;A)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Variables</source>
        <translation>变量(&amp;V)</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>OID 字段为空。请先输入 OID 或在 MIB 树中选择一个对象。</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 已在变量列表中。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>轮询名称为空。请为轮询取一个能说明其监视对象的名称。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>名为“%1”的轮询已存在。请选择其他名称。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>间隔必须介于 1 到 3600 秒之间。</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>该轮询没有代理。请至少添加一个代理配置文件进行轮询。</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>该轮询没有变量。请至少添加一个 OID 进行轮询。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%2 上的 %1 在变量列表中出现了两次。请删除重复项。</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>此处没有可用的操作系统凭据存储，因此 %1 将以纯文本形式保存在磁盘上，仅您的用户账户可读取。装有密钥环或钥匙串的计算机将以加密方式存储它们。</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>无法创建 IPv4 会话。
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>无法创建 IPv4 和 IPv6 会话。
%1
正在中止。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>无法创建 IPv6 会话。
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>无法创建 IPv4 会话。
%1
正在中止。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>无法创建 IPv6 会话。
%1
正在中止。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>未启用任何传输协议。正在中止。</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>代理拒绝了该请求</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>代理拒绝了该请求：%1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="+112" />
        <location line="+11" />
        <source>Copy OID</source>
        <translation>复制 OID</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>将数字形式的实例 OID 复制到剪贴板</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Copied</source>
        <translation>已复制</translation>
    </message>
    <message>
        <location line="+63" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Instance</source>
        <translation>实例</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>同时由以下模块定义</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>基本类型</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>访问权限</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>默认值</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>索引</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>单位</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reference</source>
        <translation>参考</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>此 OID 未由任何已加载的 MIB 模块定义。请加载声明它的模块，以查看其语法、访问权限和描述。</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+26" />
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="-17" />
        <source>Show raw bytes</source>
        <translation>显示原始字节</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>以十六进制转储形式显示代理发送的字节，而不是呈现后的文本</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>该代理返回的值，采用其语法所定义的形式</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>线上类型</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>描述</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>获取(&amp;G)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>获取下一项(&amp;N)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>遍历子树(&amp;W)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>表视图(&amp;T)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>设置(&amp;E)…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>再次读取该确切实例（GET）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>读取树中的下一个实例（GETNEXT）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>遍历此对象及其下的所有实例</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>打开此对象所属的 MIB 表</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>打开类型感知的值编辑器并发送 SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>复制值(&amp;V)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>复制行(&amp;R)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>（无 MIB 名称）</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>未解析对象</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>派生自该列所属行的 INDEX 子句。</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 字节</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 字符</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>此对象不属于 MIB 表</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>打开此对象所属的表</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — 变量绑定</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>原始: </translation>
    </message>
    <message>
        <location line="+75" />
        <source>Object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Type</source>
        <translation>类型</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>值</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location line="+94" />
        <source>not available</source>
        <translation>不可用</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>索引实例 %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>按 OID、名称或值筛选结果</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>筛选结果</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>隐藏错误</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>隐藏状态报告异常的行（No Such Object、No Such Instance）</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>将选中的行复制为制表符分隔文本（Ctrl+C）</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>全部复制</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>复制所有可见行，并包含标题行</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>导出 CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>将可见行写入 CSV 文件（RFC 4180）</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>表格视图结果</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>尚未执行查询</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%2 行中的 %1 行</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>导出查询结果</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>已将 %1 行导出到 %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>显示详细信息…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>获取</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get Next</source>
        <translation>获取下一个</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk Subtree</source>
        <translation>遍历子树</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>表格视图</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>设置…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>添加到监视</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>复制单元格</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>复制行</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>复制所有行</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>替换文本</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>替换(&amp;E)：</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>查找(&amp;F)：</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>全字匹配(&amp;W)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>区分大小写(&amp;S)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>向后搜索(&amp;B)</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>替换(&amp;R)</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>查找下一个(&amp;N)</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>全部替换(&amp;A)</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 超出此类型允许的范围（%2）。请输入该范围内的值，或输入命名值。%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> 类型为 %1。</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 超过了 TimeTicks 所能表示的时长。该计数器以百分之一秒为单位，范围为 0 到 4294967295——约 497 天——因此无法设置更长的持续时间。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>十六进制值在 0x 后必须为偶数位数字，例如 0x00a1ff。也可以接受纯文本，并会按其 UTF-8 字节发送。</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 不是此类型的命名值。命名值为：%2。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 和 %2 指向不同的值。请仅输入标签、仅输入数字，或更正括号中的数字。</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 不是此类型的命名值。命名值为：%2。也可以直接输入数字。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 不是非负数。计数器递增：请输入 0 到 4294967295 之间的值。</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 不是整数。请输入数字，或输入格式为“标签（数字）”的命名值。</translation>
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
        <translation>%1 不是 64 位计数器值。请输入 0 到 18446744073709551615 之间的数字。</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 不是时长。请按此应用显示的格式输入（例如“14d 06:56:07.89”或“7.89”），或输入以百分之一秒为单位的原始值。</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 过高。此表单接受的位编号最大为 1023，而 MIB 不会命名超过几十位的位；更长的值请以十六进制输入（例如 0x00a1ff）。</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 不是此类型的位名称。已命名的位为：%2。也接受位编号和 0x 十六进制。</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）；结果行的 raw 列正是这种形式。</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 不是四个字节。IPv4 地址为四个字节：请以点分形式输入（192.0.2.10），或给出恰好四个十六进制字节（0x0a171713）。</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 不是 IPv4 地址。请以点分形式输入（例如 192.0.2.10）。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>此语法不可设置。</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID 为空。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）。</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0），最多包含 128 个弧段。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：弧段 %2 不是数字。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：弧段 %2 超出了无符号子标识符的范围。</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：在 %2 下，第二个弧段最大为 39（RFC 2578 第 3.5 节）。</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：第一个弧段最大为 2（RFC 2578 第 3.5 节）。</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>无法放弃 root 权限：%1</translation>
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
        <translation>启动 MIB 加载已完成，用时 %1 ms。日志标签页会报告每次加载的时间花在哪里（编译还是树构建）。</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>MIB 浏览器</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>监视</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Trap 接收器</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>日志</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>发现</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB Library</source>
        <translation>MIB 库</translation>
    </message>
    <message>
        <location line="+106" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>无法保存设置：%1 不可写。

SnmpB 退出时，配置档案、MIB 路径和窗口布局将丢失。请修复该目录的权限，或将 XDG_CONFIG_HOME 指向你拥有的目录。</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>书签的代理“%1”已不存在；当前选中的代理仍会继续使用。请重新添加配置档案或编辑书签。</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>书签中的 OID %1 无法解析为已加载 MIB 模块中的对象。请加载其模块，或检查书签。</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB 浏览器、MIB 编辑器和 Trap 接收器。&lt;/p&gt;&lt;p&gt;&lt;b&gt;版权&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt;（原作者）&lt;br&gt;项目主页：&lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;。原项目：&lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;，2004–2017。&lt;/p&gt;&lt;p&gt;&lt;b&gt;已实现标准&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;USM 隐私 — AES, RFC 3826&lt;br&gt;USM 认证 — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM（RFC 3415）是代理侧的访问控制模型，管理应用程序不实现该模型。&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;构建所用组件&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — MIB 编译器&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;许可证&lt;/b&gt;&lt;br&gt;本程序是自由软件：你可以根据自由软件基金会发布的 GNU 通用公共许可证（GPL）第 2 版或（由你选择）任何更新版本的条款，重新分发和/或修改本程序。&lt;br&gt;本程序的发布是希望它有用，但不提供任何担保；甚至不提供适销性或特定用途适用性的默示担保。详情请参阅 GNU 通用公共许可证：&lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;。&lt;/p&gt;&lt;p&gt;&lt;b&gt;源代码&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>关于 SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>语言更改将在应用程序重新启动后生效。</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>将界面语言切换为 %1？应用程序将重新启动。</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>SnmpB 测试代理</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>表格行</translation>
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
        <translation>每次应答前的最小延迟</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>每次应答前的最大延迟</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>GETBULK 响应上限（变量绑定）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>监听 UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>监听 TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>传输</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>团体名</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>从不</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>每 N 个请求丢弃一个</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>每个应答只发送一半</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>故障</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>关闭此窗口将停止代理并释放端口。</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>未监听：团体名不能为空（RFC 3584 限定为 1..255）。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>未监听：团体名在网络上为 %1 字节，超过 RFC 3584 规定的 255（非 ASCII 字符每个按多于一个字节计）。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>无法监听 udp:%1：%2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>无法监听 tcp:%1：%2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>请求：%1，已应答：%2，已丢弃：%3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>请求 %1：无法解码的数据报，已丢弃</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>请求 %1：无法解码的 PDU，已丢弃</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>请求 %1：已拒绝（%2，团体名不同），已丢弃</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>请求 %1：不支持的 PDU 类型 %2，已丢弃</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>请求 %1：无法编码应答</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>请求 %1：%2 已应答（%3 个 varbind），目前已有 %4 个应答</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>请求 %1：已故意丢弃</translation>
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
        <translation>无法在 tls:%1 上监听：该端口已被 TCP 监听器占用</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>客户端 CA 证书包</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>客户端 CA 证书包（PEM）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>密钥口令</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>监听 TLS（基于 TLS 的 SNMP）</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>正在监听 %1，团体名 &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>用于验证客户端证书的 PEM CA 证书包</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>PEM 证书文件</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>PEM 私钥文件</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>要求提供客户端证书</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>服务器证书</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>服务器证书（PEM）</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>服务器密钥</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>服务器私钥（PEM）</translation>
    </message>
    <message>
        <location line="+4" />
        <source>TCP port</source>
        <translation>TCP 端口</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2：%3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>TLS connection from %1:%2</source>
        <translation>来自 %1:%2 的 TLS 连接</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>TLS 正在监听端口 %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>TLS port</source>
        <translation>TLS 端口</translation>
    </message>
    <message>
        <location line="+7" />
        <source>UDP port</source>
        <translation>UDP 端口</translation>
    </message>
    <message>
        <location line="+10" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>验证客户端证书需要客户端 CA 证书包</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>证书文件不可读</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>证书不是有效的 PEM 证书</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>客户端 CA 文件中不包含 PEM 证书</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>客户端 CA 文件不可读</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>密钥文件不可读</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>密钥不是可读取的 PEM 密钥（口令错误？）</translation>
    </message>
    <message>
        <location line="+4" />
        <source>tcp port %1</source>
        <translation>TCP 端口 %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tcp port %1: %2</source>
        <translation>TCP 端口 %1：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1</source>
        <translation>TLS 端口 %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tls port %1: %2</source>
        <translation>TLS 端口 %1：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>TLS 端口 %1：TCP 和 TLS 均基于 TCP，不能共用此端口；请为其中之一指定其他端口</translation>
    </message>
    <message>
        <location line="+38" />
        <source>udp port %1</source>
        <translation>UDP 端口 %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>udp port %1: %2</source>
        <translation>UDP 端口 %1：%2</translation>
    </message></context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="+38" />
        <source>Poll graph</source>
        <translation>轮询图表</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>尚无样本。轮询运行过程中图表会逐步填充。</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 未设置。</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 必须是绝对路径：%2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 不得包含“..”：%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 不存在：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 不是目录：%2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 不是文件：%2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>无法读取证书：%1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>不是 PEM 证书：%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>无法读取私钥：%1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>TLS 安全名为空。代理会根据客户端证书推导出该名称，并据此进行访问控制检查。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>最低 TLS 版本不受支持。</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>私钥不属于该证书：%1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>客户端证书尚未生效：%1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>客户端证书已过期：%1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>无法分配信任库。</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>信任库中不包含可用的 CA 证书（对于目录，请运行 c_rehash）：%1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>固定指纹必须是 SHA-256 摘要（64 个十六进制数字）。</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Trap 日志 (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>导出所有 Trap…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>导出选中的 Trap…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>清空日志</translation>
    </message>
    <message>
        <location line="+26" />
        <location line="+13" />
        <location line="+16" />
        <source>Export traps</source>
        <translation>导出 Trap</translation>
    </message>
    <message>
        <location line="-28" />
        <source>There is no trap to export.</source>
        <translation>没有可导出的 Trap。</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>JSON 文件 (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location line="-516" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;名称：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location line="+4" />
        <location line="+30" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="-25" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;单位：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;模块：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+6" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;参考：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;描述：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+16" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;企业：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Community: %1</source>
        <translation>团体名：%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>绑定 (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>无法在 %1 上监听：%2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>SNMPv3 USM 配置文件</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>安全</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>隐私协议</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>认证密码</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>认证协议</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>隐私密码</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>用户</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>安全用户名</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>口令短于 8 个八位组（RFC 3414 的最低要求；口令由其 UTF-8 字节进行本地化，非 ASCII 字符每个占多个字节）。</translation>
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
        <translation>&amp;新建 USM 配置文件</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;删除 USM 配置文件</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>USM 用户</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB 无法保存 USM 用户：无法访问操作系统的凭据存储，例如因为密钥环已锁定。未写入任何内容；磁盘上的用户保持不变。</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>操作</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>多个变量绑定</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>绑定操作</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>SNMP 操作</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>新建(&amp;N)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Edit</source>
        <translation>编辑(&amp;E)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Delete</source>
        <translation>删除(&amp;D)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Delete A&amp;ll</source>
        <translation>全部删除(&amp;L)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>上移(&amp;U)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>下移(&amp;W)</translation>
    </message>
    <message>
        <location line="+34" />
        <source>&amp;Get</source>
        <translation>获取(&amp;G)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Next</source>
        <translation>获取下一个(&amp;N)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Get &amp;Bulk</source>
        <translation>批量获取(&amp;B)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Set</source>
        <translation>设置(&amp;S)</translation>
    </message>
    <message>
        <location line="+27" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+5" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Value</source>
        <translation>值</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="+74" />
        <location line="+44" />
        <source>New VarBind</source>
        <translation>新建变量绑定</translation>
    </message>
    <message>
        <location line="+34" />
        <location line="+6" />
        <source>Edit VarBind</source>
        <translation>编辑变量绑定</translation>
    </message>
    <message>
        <location line="-5" />
        <source>Select a single variable binding</source>
        <translation>选择单个变量绑定</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>已更改</translation>
    </message>
    <message>
        <location line="+33" />
        <source>previous: %1</source>
        <translation>上一个：%1</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Changed</source>
        <translation>已更改</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>添加当前项</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>固定地址栏中当前显示的 OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>添加监视项</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>移除选中的监视项（Delete）</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>移除监视项</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>使用当前选中的代理查询所有监视项</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>刷新监视项</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>监视项</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>尚未固定任何监视项。请从地址栏添加一个。</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>已从上次会话恢复 %1 个监视项。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>OID 字段为空。请在 MIB 树或结果行中选择一个对象，或输入 OID，然后重新添加监视项。</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 已固定。监视项对同一问题只回答一次，不会回答两次。</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>已固定 %1。按刷新进行查询。</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>无可刷新的内容。请先添加监视项。</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>SNMP 会话尚未就绪。请查看“日志”选项卡中的启动消息，然后再次刷新。</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 已响应</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 失败</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 已变化</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>未查询 %1：请求失败，其余监视项将发往同一代理。</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>已刷新 %1 个监视项：%2。</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>，</translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>未选择监视项。请单击某一行或用方向键移到该行，然后将其移除。</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>已移除 %1 的监视项。</translation>
    </message>
</context>
</TS>