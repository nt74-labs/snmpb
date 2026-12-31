<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="255"/>
        <location filename="../agent.cpp" line="256"/>
        <source>not listening</source>
        <translation>未监听</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="257"/>
        <source>reception disabled: %1</source>
        <translation>接收已禁用：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="259"/>
        <source>listening on %1</source>
        <translation>正在 %1 上监听</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="280"/>
        <location filename="../agent.cpp" line="281"/>
        <source>Rejected</source>
        <translation>已拒绝</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="282"/>
        <source>Unknown</source>
        <translation>未知</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="293"/>
        <source>Notification rejected: %1</source>
        <translation>通知被拒绝：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="392"/>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>无法从 %1 读取 SNMPv3 引擎启动计数器：
%2。

SNMPv3 请求仍可正常工作；计数器从零开始，因此，记住此客户端的代理可能会返回 NotInTimeWindow，直到重新学习此客户端为止。</translation>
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
        <translation>无法将 SNMPv3 引擎启动计数器写入 %1：
%2。

请修复该目录的权限。没有该计数器，代理在重启后可能会将此客户端的请求当作重放而拒绝。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="424"/>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>无法创建 SNMPv3 消息处理模型：%1。

SNMPv1 和 v2c 不受影响；在修复此问题之前，SNMPv3 请求将失败。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="449"/>
        <location filename="../agent.cpp" line="463"/>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>无法加载 USM 用户文件 %1（%2）。在重新输入用户之前，SNMPv3 请求将因 Unknown SecurityName 而失败。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="807"/>
        <location filename="../agent.cpp" line="2084"/>
        <location filename="../agent.cpp" line="2319"/>
        <source>The OID of this request is not valid: %1</source>
        <translation>此请求的 OID 无效：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="817"/>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>TLS 配置文件“%1”要求使用 SNMPv3 (TSM)。请为此代理选择 SNMPv3。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="852"/>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>无法使用配置文件“%1”的 TLS 设置：%2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="969"/>
        <source>Could not send the %1 request: %2</source>
        <translation>无法发送 %1 请求：%2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1856"/>
        <location filename="../agent.cpp" line="2113"/>
        <source>Query started</source>
        <translation>查询已开始</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1894"/>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>完成：1 个请求，1 个对象 — 只有一个对象且其下无内容，因此使用了 GET。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1453"/>
        <source>The response contained no variable bindings</source>
        <translation>响应中没有任何变量绑定</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1666"/>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID 未递增：遍历在 %1 处停止</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1708"/>
        <location filename="../agent.cpp" line="2512"/>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>在 %1 个请求、%2 个对象后停止</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1710"/>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>完成：%1 个请求，%2 个对象</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="714"/>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>未构建请求：无法使用当前代理配置文件（请参见刚才显示的消息）。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="736"/>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>代理配置文件“%1”已不存在。请重新添加它，或从轮询中移除此序列。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="882"/>
        <source>The agent did not answer: %1</source>
        <translation>代理未响应：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="896"/>
        <source>The agent refused the request: %1</source>
        <translation>代理拒绝了请求：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="919"/>
        <source>End of MIB View</source>
        <translation>MIB 视图结束</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1104"/>
        <source>INFORM not answered: %1</source>
        <translation>INFORM 未得到应答：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1797"/>
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1：%2 %3，%4/秒，%5 秒</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1804"/>
        <source> - large result, Esc stops it</source>
        <translation> - 结果较多，按 Esc 可停止</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2526"/>
        <location filename="../agent.cpp" line="3140"/>
        <source>Could not open %1: %2</source>
        <translation>无法打开 %1：%2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2775"/>
        <source>Could not read the table: could not send %1</source>
        <translation>无法读取表：无法发送 %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3057"/>
        <source>Collecting</source>
        <translation>收集中</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3058"/>
        <source>rows</source>
        <translation>行</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3092"/>
        <location filename="../agent.cpp" line="3128"/>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>在 %1 个请求、%2 行后停止</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1299"/>
        <location filename="../agent.cpp" line="1311"/>
        <location filename="../agent.cpp" line="1334"/>
        <source>Loading %1…</source>
        <translation>正在加载 %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1408"/>
        <location filename="../agent.cpp" line="2744"/>
        <source>Transport error: %1</source>
        <translation>传输错误：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1587"/>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>在 %1 处及其下无任何对象；代理的下一个对象是 %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1617"/>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 是标量的节点；其实例为 %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1621"/>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 是 %2 节点，不是实例；请使用 Get Next、Bulk 或 Walk 到达其下的实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1626"/>
        <source>table</source>
        <translation>表</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1628"/>
        <source>table column</source>
        <translation>表列</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1629"/>
        <source>group</source>
        <translation>组</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1676"/>
        <source>Walking</source>
        <translation>遍历中</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1677"/>
        <source>objects</source>
        <translation>个对象</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1699"/>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>完成：0 个对象：代理在 %1 处及其下未返回任何内容。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1701"/>
        <source>Finished: 0 object(s): %1.</source>
        <translation>完成：0 个对象：%1。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1717"/>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>，已合并 %1 个重复 OID</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1521"/>
        <source>Set finished: %1 object(s)</source>
        <translation>设置完成：%1 个对象</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1523"/>
        <source>Set failed: %1</source>
        <translation>设置失败：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2592"/>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>正在中止：所选内容不是表或行</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2607"/>
        <source>Aborting: the table has no row</source>
        <translation>正在中止：该表没有行</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2649"/>
        <source>Instance</source>
        <translation>实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2658"/>
        <source>Collecting table objects…</source>
        <translation>正在收集表对象…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2884"/>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID 未递增：代理再次返回了 %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2978"/>
        <location filename="../agent.cpp" line="3014"/>
        <source>not available</source>
        <translation>不可用</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2963"/>
        <source>Could not read the table: %1</source>
        <translation>无法读取表：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1393"/>
        <location filename="../agent.cpp" line="2735"/>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>超时：%1 在 %2 秒 × %3 次重试后无响应</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1412"/>
        <location filename="../agent.cpp" line="2746"/>
        <source>No response received: %1</source>
        <translation>未收到响应：%1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3086"/>
        <source>Finished: %1 row(s)</source>
        <translation>完成：%1 行</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3171"/>
        <source>Could not send the group locator request</source>
        <translation>无法发送组定位请求</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3227"/>
        <source>Select the table instance to query</source>
        <translation>选择要查询的表实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3350"/>
        <source>Type the table instance to query</source>
        <translation>输入要查询的表实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3357"/>
        <source>Type an Instance</source>
        <translation>输入实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="913"/>
        <location filename="../agent.cpp" line="1508"/>
        <location filename="../agent.cpp" line="1599"/>
        <source>No Such Object</source>
        <translation>无此对象</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="916"/>
        <location filename="../agent.cpp" line="1510"/>
        <location filename="../agent.cpp" line="1601"/>
        <source>No Such Instance</source>
        <translation>无此实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="3234"/>
        <source>Select Instance</source>
        <translation>选择实例</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2294"/>
        <source>Another operation is already running.</source>
        <translation>已有另一个操作正在运行。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2360"/>
        <location filename="../agent.cpp" line="2400"/>
        <source>Snapshot stopped.</source>
        <translation>快照已停止。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2407"/>
        <source>Snapshot failed.</source>
        <translation>快照失败。</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2559"/>
        <source>Could not send to %1: %2</source>
        <translation>无法发送到 %1：%2</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94"/>
        <source>Profile</source>
        <translation>配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136"/>
        <source>Target SNMP Agent</source>
        <translation>目标 SNMP 代理</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157"/>
        <source>Address/hostname</source>
        <translation>地址/主机名</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182"/>
        <source>Agent Port</source>
        <translation>代理端口</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231"/>
        <source>Timeout and Retries</source>
        <translation>超时与重试</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252"/>
        <location filename="../agentsimulator.cpp" line="429"/>
        <source>Timeout (sec)</source>
        <translation>超时（秒）</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263"/>
        <location filename="../agentsimulator.cpp" line="435"/>
        <source>Retries</source>
        <translation>重试次数</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303"/>
        <source>Select the SNMP version to use</source>
        <translation>选择要使用的 SNMP 版本</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306"/>
        <source>Supported SNMP Version</source>
        <translation>支持的 SNMP 版本</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424"/>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>可在此输入 SNMPv1/v2c 专用的团体字符串</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427"/>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>团体名</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="461"/>
        <source>Read community</source>
        <translation>读团体名</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="485"/>
        <source>Write community</source>
        <translation>写入团体名</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22"/>
        <source>SNMP Agent Profiles</source>
        <translation>SNMP 代理配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193"/>
        <source>Transport</source>
        <translation>传输方式</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196"/>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP 是 SNMP 的默认传输方式。TCP 为 RFC 3430，适用于不接受数据报的代理（或防火墙仅允许以流方式放行的代理）。</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206"/>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417)、TCP (RFC 3430) 或基于 TCP 的 TLS (RFC 6353)。TLS 要求使用带传输安全模型 (TSM) 的 SNMPv3；USM 用户字段不适用。</translation>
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
        <translation> 秒</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="369"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;General Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;常规属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="448"/>
        <source>The community string for GET, GETNEXT, GETBULK and WALK requests. Most agents ship with &quot;public&quot; as their read community.</source>
        <translation>用于 GET、GETNEXT、GETBULK 和 WALK 请求的 community 字符串。大多数代理默认使用 &quot;public&quot; 作为读取 community。</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="472"/>
        <source>The community string for SET requests. Devices commonly separate it from the read community; the usual default is &quot;private&quot;. A SET sent with the read community is silently dropped by most agents and shows up as a timeout.</source>
        <translation>用于 SET 请求的 community 字符串。设备通常将其与读取 community 分开；常见的默认值是 &quot;private&quot;。使用读取 community 的 SET 会被大多数代理静默丢弃，表现为超时。</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="499"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="554"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK 属性&lt;/span&gt;</translation>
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
        <translation>非重复项数</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="612"/>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>最大重复数</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="657"/>
        <source>SNMPv3 context</source>
        <translation>SNMPv3 上下文</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="688"/>
        <source>Context Name</source>
        <translation>上下文名称</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="699"/>
        <source>Context Engine ID</source>
        <translation>上下文引擎 ID</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="716"/>
        <source>SNMPv3 user (USM)</source>
        <translation>SNMPv3 用户 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="737"/>
        <source>Security Level</source>
        <translation>安全级别</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="748"/>
        <source>Security Name</source>
        <translation>安全名称</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv3 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="826"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="833"/>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS 是使用传输安全模型 (RFC 5591) 的 SNMPv3：证书用于证明身份，因此不使用 USM 用户。下面的安全名称必须与代理根据此客户端证书派生出的名称一致（net-snmp：certSecName；SNMP4J：证书映射）。路径必须为绝对路径。</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="843"/>
        <source>Client certificate</source>
        <translation>客户端证书</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="864"/>
        <source>Certificate (PEM)</source>
        <translation>证书 (PEM)</translation>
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
        <translation>选择 TLS 证书文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="890"/>
        <source>Private key (PEM)</source>
        <translation>私钥 (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="906"/>
        <location filename="../agentprofile.ui" line="909"/>
        <source>Choose the TLS private key file</source>
        <translation>选择 TLS 私钥文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="916"/>
        <source>Key passphrase</source>
        <translation>密钥口令</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="933"/>
        <source>Trust store (CA)</source>
        <translation>信任库 (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="949"/>
        <location filename="../agentprofile.ui" line="952"/>
        <source>Choose the TLS trust store (CA) file</source>
        <translation>选择 TLS 信任库 (CA) 文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="959"/>
        <source>Security name (TSM)</source>
        <translation>安全名称 (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="979"/>
        <source>Server verification</source>
        <translation>服务器验证</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1000"/>
        <source>Expected server identity</source>
        <translation>预期的服务器身份</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1010"/>
        <source>profile address when empty</source>
        <translation>为空时使用配置文件地址</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1020"/>
        <source>Minimum TLS version</source>
        <translation>最低 TLS 版本</translation>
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
        <translation>验证服务器证书身份</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1054"/>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>固定的 SHA-256 指纹</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1064"/>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>可选；AA:BB:… 或 64 个十六进制数字</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1112"/>
        <location filename="../agentprofile.cpp" line="1137"/>
        <location filename="../agentprofile.cpp" line="1170"/>
        <source>SnmpB error</source>
        <translation>SnmpB 错误</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1113"/>
        <location filename="../agentprofile.cpp" line="1138"/>
        <location filename="../agentprofile.cpp" line="1171"/>
        <source>At least one protocol must be selected
</source>
        <translation>必须至少选择一个协议
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1492"/>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>团体名不能为空（RFC 3584 限定为 1..255 个八位组）。</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1495"/>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>团体名在线路上超过 255 字节（RFC 3584 的限制；非 ASCII 字符每个占用一个以上字节）。</translation>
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
        <translation>上下文 engine ID 必须是偶数个十六进制数字（例如 80001f8880e9c1f96b132c0600000000）。</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1615"/>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>上下文 engine ID 解码后为 %1 个八位组，但 RFC 3411 将 snmpEngineID 限定为 5..32。</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="226"/>
        <source>&amp;New agent profile</source>
        <translation>&amp;新建代理配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="229"/>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;删除代理配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="256"/>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net); separate multiple addresses with commas for an address group</source>
        <translation>IP 地址、IPv6 字面地址（[::1]）或 DNS 名称（switch-01.example.net）；用逗号分隔多个地址以组成地址组</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="464"/>
        <source>agent profiles</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="474"/>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB 无法保存代理配置文件：无法访问操作系统的凭据存储，例如因为密钥环已锁定。未写入任何内容；磁盘上的配置文件保持不变。</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="537"/>
        <source>Agent profile</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="547"/>
        <source>TLS profile</source>
        <translation>TLS 配置文件</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="548"/>
        <location filename="../agentprofile.cpp" line="1040"/>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>配置文件“%1”尚不能使用：

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="772"/>
        <source>Select the TLS client certificate</source>
        <translation>选择 TLS 客户端证书</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="773"/>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.crt *.cer);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="780"/>
        <source>Select the TLS client private key</source>
        <translation>选择 TLS 客户端私钥</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="781"/>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.key);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="788"/>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>选择 TLS 信任存储（CA 文件，或输入目录）</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="789"/>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>PEM 文件 (*.pem *.crt);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="794"/>
        <source>Actions</source>
        <translation>操作</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1025"/>
        <source>(unnamed profile)</source>
        <translation>（未命名配置文件）</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1048"/>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>配置文件“%1”的端口“%2”无效。

端口是 1 到 65535 之间的数字：SNMP 使用 161 进行查询，使用 162 发送通知。</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="113"/>
        <source>SnmpB Agent Simulator</source>
        <translation>SnmpB 代理模拟器</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="121"/>
        <source>Table rows</source>
        <translation>表格行数</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128"/>
        <location filename="../agentsimulator.cpp" line="132"/>
        <location filename="../agentsimulator.cpp" line="457"/>
        <location filename="../agentsimulator.cpp" line="461"/>
        <source> ms</source>
        <translation> 毫秒</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="143"/>
        <source>GETBULK response cap (varbinds)</source>
        <translation>GETBULK 响应上限（变量绑定数）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="167"/>
        <source>Listen on UDP</source>
        <translation>监听 UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="169"/>
        <source>Listen on TCP</source>
        <translation>监听 TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="171"/>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>监听 TLS（SNMP over TLS）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="183"/>
        <source>Transports</source>
        <translation>传输</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="190"/>
        <source>TLS port</source>
        <translation>TLS 端口</translation>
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
        <translation>PEM 证书文件</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206"/>
        <source>Server certificate (PEM)</source>
        <translation>服务器证书（PEM）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211"/>
        <source>Server certificate</source>
        <translation>服务器证书</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215"/>
        <source>PEM private key file</source>
        <translation>PEM 私钥文件</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="220"/>
        <source>Server private key (PEM)</source>
        <translation>服务器私钥（PEM）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="225"/>
        <source>Server key</source>
        <translation>服务器密钥</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226"/>
        <source>Key passphrase</source>
        <translation>密钥口令</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="230"/>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>用于验证客户端证书的 PEM CA 证书捆绑包</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="236"/>
        <source>Client CA bundle (PEM)</source>
        <translation>客户端 CA 证书捆绑包（PEM）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="241"/>
        <source>Client CA bundle</source>
        <translation>客户端 CA 证书捆绑包</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="243"/>
        <source>Require a client certificate</source>
        <translation>要求客户端证书</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="247"/>
        <location filename="../agentsimulator.cpp" line="395"/>
        <source>Community</source>
        <translation>团体名</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="276"/>
        <location filename="../agentsimulator.cpp" line="472"/>
        <source>never</source>
        <translation>从不</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="277"/>
        <source>Drop every Nth request</source>
        <translation>每隔 N 个请求丢弃一个</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278"/>
        <source>Send only half of each answer</source>
        <translation>每个应答仅发送一半</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="287"/>
        <source>Trap hooks</source>
        <translation>陷阱钩子</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="280"/>
        <source>Trap on GET</source>
        <translation>GET 时发送陷阱</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="281"/>
        <source>Trap on SET</source>
        <translation>SET 时发送陷阱</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1134"/>
        <source>Hook: trap on %1 sent</source>
        <translation>钩子: 已发送 %1 时的陷阱</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1109"/>
        <location filename="../agentsimulator.cpp" line="1118"/>
        <location filename="../agentsimulator.cpp" line="1125"/>
        <location filename="../agentsimulator.cpp" line="1131"/>
        <source>Hook: trap on %1 failed: %2</source>
        <translation>钩子: %1 时的陷阱失败: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="279"/>
        <source>Faults</source>
        <translation>故障</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="302"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="309"/>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>关闭此窗口将停止代理并释放端口。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="370"/>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="397"/>
        <source>USM user</source>
        <translation>USM 用户</translation>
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
        <translation>安全级别</translation>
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
        <translation>自定义</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="411"/>
        <source>Notification</source>
        <translation>通知</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="413"/>
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>数字点分 OID，或已加载 MIB 中的名称。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="415"/>
        <source>Trap OID</source>
        <translation>Trap OID</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="418"/>
        <source>Specific code (v1 custom)</source>
        <translation>特定代码（v1 自定义）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="420"/>
        <source>empty: the library&apos;s default enterprise</source>
        <translation>留空：使用库的默认企业 OID</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="422"/>
        <source>Enterprise OID (v1)</source>
        <translation>企业 OID（v1）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="423"/>
        <source>Request acknowledgement (inform)</source>
        <translation>请求确认（inform）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="442"/>
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>每行一个 varbind，OID=类型:值。类型：i 整数，u 无符号整数，s 字符串，x 十六进制，d 十进制十六进制，o 对象 ID，t 时间刻度，a 地址，b 位，U counter64。OID 可以是数字，也可以是已加载 MIB 中的名称。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="447"/>
        <source>Payload varbinds</source>
        <translation>负载变量绑定</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="451"/>
        <source>Count</source>
        <translation>数量</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="137"/>
        <location filename="../agentsimulator.cpp" line="466"/>
        <source>to</source>
        <translation>至</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="139"/>
        <source>Answer delay range</source>
        <translation>应答延迟范围</translation>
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
        <translation>端口</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="181"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="207"/>
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>证书 (*.pem *.crt *.cer);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221"/>
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>私钥 (*.pem *.key);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="237"/>
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>证书包 (*.pem *.crt *.cer);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="359"/>
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="364"/>
        <source>Destination</source>
        <translation>目标</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="468"/>
        <source>Notification delay range</source>
        <translation>通知延迟范围</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="473"/>
        <source>Drop every Nth notification</source>
        <translation>每 N 个通知丢弃一个</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="474"/>
        <location filename="../agentsimulator.cpp" line="1374"/>
        <location filename="../agentsimulator.cpp" line="1460"/>
        <source>Send</source>
        <translation>发送</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="479"/>
        <source>Sends traps</source>
        <translation>发送陷阱</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="537"/>
        <source>Answers queries</source>
        <translation>应答查询</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="626"/>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>未监听：团体名不能为空（RFC 3584 规定其长度为 1..255）。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="634"/>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>未监听：团体名在传输中为 %1 字节，超过 RFC 3584 规定的 255（非 ASCII 字符每个计为多个字节）。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="696"/>
        <source>udp port %1</source>
        <translation>UDP 端口 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="697"/>
        <source>udp port %1: %2</source>
        <translation>UDP 端口 %1：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="701"/>
        <source>tcp port %1</source>
        <translation>TCP 端口 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702"/>
        <source>tcp port %1: %2</source>
        <translation>TCP 端口 %1：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="707"/>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>TLS 端口 %1：TCP 和 TLS 都基于 TCP，不能共用此端口；请为其中一个分配其他端口</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="712"/>
        <source>tls port %1</source>
        <translation>TLS 端口 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="713"/>
        <source>tls port %1: %2</source>
        <translation>TLS 端口 %1：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="718"/>
        <source>udp6 port %1</source>
        <translation>端口 UDP6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="719"/>
        <source>udp6 port %1: %2</source>
        <translation>端口 UDP6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="723"/>
        <source>tcp6 port %1</source>
        <translation>端口 TCP6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="724"/>
        <source>tcp6 port %1: %2</source>
        <translation>端口 TCP6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="732"/>
        <source>tls6 port %1</source>
        <translation>端口 TLS6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="733"/>
        <source>tls6 port %1: %2</source>
        <translation>端口 TLS6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="742"/>
        <source>Not listening: no transport is enabled.</source>
        <translation>未监听：未启用任何传输。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="756"/>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>正在监听 %1，团体名 &quot;%2&quot;</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="761"/>
        <source>Listening on %1</source>
        <translation>正在监听 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="763"/>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>无法监听 udp:%1：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="766"/>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>无法监听 tcp:%1：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="769"/>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>无法监听 tls:%1：该端口已被 TCP 监听器占用</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="804"/>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>未监听：对话框已关闭；端口已释放。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="825"/>
        <source>certificate file not readable</source>
        <translation>证书文件不可读</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="828"/>
        <source>certificate is not a valid PEM certificate</source>
        <translation>证书不是有效的 PEM 证书</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="832"/>
        <source>key file not readable</source>
        <translation>密钥文件不可读</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="844"/>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>密钥不是可读的 PEM 密钥（密码短语错误？）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="854"/>
        <source>client CA file not readable</source>
        <translation>客户端 CA 文件不可读</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="857"/>
        <source>client CA file holds no PEM certificates</source>
        <translation>客户端 CA 文件中没有 PEM 证书</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="867"/>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>验证客户端证书需要客户端 CA 证书束</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="875"/>
        <source>TLS listening on port %1</source>
        <translation>TLS 正在监听端口 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="896"/>
        <source>TLS connection from %1:%2</source>
        <translation>来自 %1:%2 的 TLS 连接</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="906"/>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2：%3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="939"/>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>请求：%1，已应答：%2，已丢弃：%3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1007"/>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>TCP：BER 头格式错误，连接已关闭</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1009"/>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>TCP：不是 SNMP 消息（标签 %1，长度 %2），连接已关闭</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1213"/>
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Trap OID %1 既不是数字点分形式，也不是已加载 MIB 中的名称。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1223"/>
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>企业 OID %1 既不是数字点分形式，也不是已加载 MIB 中的名称。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1246"/>
        <source>The USM user %1 is not in the application&apos;s user table (USM Profiles).</source>
        <translation>USM 用户 %1 不在应用程序的用户表（USM 配置文件）中。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1287"/>
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>负载行 %1 不是 OID=type:value。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1297"/>
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>负载 OID %1 既不是数字点分形式，也不是已加载 MIB 中的名称。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1354"/>
        <source>Inform request %1 acknowledged</source>
        <translation>Inform 请求 %1 已确认</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1357"/>
        <source>Inform request %1 timed out</source>
        <translation>Inform 请求 %1 超时</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1360"/>
        <source>Inform request %1 could not be sent</source>
        <translation>无法发送 Inform 请求 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1383"/>
        <source>Cannot send: %1</source>
        <translation>无法发送：%1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1391"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1401"/>
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>突发完成：已发送 %1，丢弃 %2（共 %3）</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1412"/>
        <source>Notification %1: dropped on purpose</source>
        <translation>通知 %1：有意丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1425"/>
        <source>Notification %1: could not be built: %2</source>
        <translation>通知 %1：无法构建：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1427"/>
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>突发在发送 %1、丢弃 %2 后中止</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1434"/>
        <source>Notification %1: send failed: %2</source>
        <translation>通知 %1：发送失败：%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1440"/>
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>通知 %1（共 %2）：%3 已发送到 %4:%5</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="112"/>
        <source>SNMP Trap Sender</source>
        <translation>SNMP Trap 发送器</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386"/>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Saved presets</source>
        <translation>已保存的预设</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="372"/>
        <source>Saved presets do not store the community or passphrases.</source>
        <translation>已保存的预设不会保存 community 或密码短语。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1571"/>
        <source>Preset name</source>
        <translation>预设名称</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="313"/>
        <source>Run Scenario…</source>
        <translation>运行场景…</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316"/>
        <source>Run a deterministic simulator scenario JSON</source>
        <translation>运行确定性的模拟器 JSON 场景</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319"/>
        <source>Select Simulator Scenario</source>
        <translation>选择模拟器场景</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320"/>
        <source>Scenario JSON (*.json)</source>
        <translation>场景 JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323"/>
        <source>Running scenario %1</source>
        <translation>正在运行场景 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="331"/>
        <source>Could not start scenario: %1</source>
        <translation>无法启动场景：%1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339"/>
        <source>Scenario timed out.</source>
        <translation>场景超时。</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="345"/>
        <source>Scenario finished with status %1</source>
        <translation>场景已完成，状态为 %1</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="107"/>
        <source>Expand</source>
        <translation>展开</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="110"/>
        <source>Collapse</source>
        <translation>折叠</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="113"/>
        <source>Find</source>
        <translation>查找</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="469"/>
        <source>Operations</source>
        <translation>操作</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="503"/>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;将代理添加到配置文件列表</translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1325"/>
        <source>Aborted: %n device(s) found</source>
        <translation>
            <numerusform>已中止：找到 %n 台设备</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../discovery.cpp" line="1326"/>
        <source>Finished: %n device(s) found</source>
        <translation>
            <numerusform>已完成：找到 %n 台设备</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1328"/>
        <source>; %1 of %2 passes not sent (see Log)</source>
        <translation>；%1/%2 轮未发送（参见日志）</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1342"/>
        <source>Actions</source>
        <translation>动作</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1423"/>
        <source>Agent profile</source>
        <translation>代理配置文件</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1424"/>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>启动发现前请选择有效的代理配置文件</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1473"/>
        <source>&quot;From&quot; address</source>
        <translation>“From”地址</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1474"/>
        <location filename="../discovery.cpp" line="1487"/>
        <source>Invalid Address: %1</source>
        <translation>无效地址：%1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1486"/>
        <source>&quot;To&quot; address</source>
        <translation>“To”地址</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1501"/>
        <source>IP version mismatch</source>
        <translation>IP 版本不匹配</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1502"/>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>IP 地址版本不匹配：%1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1515"/>
        <location filename="../discovery.cpp" line="1541"/>
        <source>IP transport</source>
        <translation>IP 传输</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1516"/>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>已指定 IPv4 地址，但传输不可用（请参见“选项”菜单-&gt;“首选项”-&gt;“传输”）</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1530"/>
        <location filename="../discovery.cpp" line="1568"/>
        <source>Invalid address range</source>
        <translation>无效地址范围</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1531"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>“To”地址必须大于“From”地址</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1542"/>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>已指定 IPv6 地址，但传输不可用（参见“选项”菜单-&gt;“首选项”-&gt;“传输”）</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1569"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>“结束地址”必须大于“起始地址”，且范围不得超过 2^64 个地址</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1584"/>
        <source>Discovery range too large</source>
        <translation>发现范围过大</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1585"/>
        <source>The selected range covers %1 addresses; the limit is %2. Narrow the range and try again.</source>
        <translation>所选范围包含 %1 个地址；上限为 %2。请缩小范围后重试。</translation>
    </message>
</context>
<context>
    <name>DiscoveryThread</name>
    <message>
        <location filename="../discovery.cpp" line="645"/>
        <source>Discovery: no network socket could be opened (%1).</source>
        <translation>发现：无法打开网络套接字（%1）。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="648"/>
        <source>Discovery could not start: no network socket could be opened.</source>
        <translation>无法启动发现：无法打开网络套接字。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="660"/>
        <source>Discovery: pass not sent: %1</source>
        <translation>发现：未发送轮次：%1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="662"/>
        <source>Discovery: %1 of %2 requests could not be sent.</source>
        <translation>发现：%2 个请求中有 %1 个无法发送。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="667"/>
        <source>Discovery: %1 requests went to addresses at which no device answered the address request.</source>
        <translation>发现：%1 个请求发往的地址没有设备响应地址请求。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="672"/>
        <source>Discovery aborted: %1 of %2 passes completed.</source>
        <translation>发现已中止：已完成 %1/%2 轮。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="676"/>
        <source>Discovery finished: %1 addresses per pass; %2 of %3 passes sent.</source>
        <translation>发现完成：每轮 %1 个地址；已发送 %2/%3 轮。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="741"/>
        <source>the SNMPv3 engine identity is not known</source>
        <translation>SNMPv3 引擎标识未知</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="764"/>
        <source>the request could not be built</source>
        <translation>无法构建请求</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="775"/>
        <source>unsupported address</source>
        <translation>不支持的地址</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="959"/>
        <source>no device answered the address request</source>
        <translation>没有设备响应地址请求</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="960"/>
        <source>nothing to send</source>
        <translation>没有可发送的内容</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="967"/>
        <source>Discovery: %1: %2 of %3 requests could not be sent (%4).</source>
        <translation>发现：%1：%2/%3 个请求无法发送（%4）。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1004"/>
        <source>Discovery: no %1 socket could be opened; that address family is skipped.</source>
        <translation>发现：无法打开 %1 套接字；跳过该地址族。</translation>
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
        <translation>发现：本地 IPv4 子网包含的主机地址超过 %1 个；改用本地广播地址。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1034"/>
        <source>Discovery: no eligible local IPv4 subnet was found; the local broadcast address is used instead.</source>
        <translation>发现：未找到符合条件的本地 IPv4 子网；改用本地广播地址。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1039"/>
        <source>Discovery: no eligible IPv6 interface was found; IPv6 is skipped.</source>
        <translation>发现：未找到符合条件的 IPv6 接口；跳过 IPv6。</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="1212"/>
        <source>Discovery: %1: no SNMPv3 agent answered the discovery probe.</source>
        <translation>发现：%1：没有 SNMPv3 代理响应发现探测。</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16"/>
        <source>Find Text</source>
        <translation>查找文本</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54"/>
        <source>F&amp;ind:</source>
        <translation>查找(&amp;I):</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106"/>
        <source>&amp;Whole words only</source>
        <translation>仅整词匹配(&amp;W)</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113"/>
        <source>Case &amp;sensitive</source>
        <translation>区分大小写(&amp;S)</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120"/>
        <source>Search &amp;backward</source>
        <translation>向后搜索(&amp;B)</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174"/>
        <source>&amp;Find Next</source>
        <translation>查找下一个(&amp;F)</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164"/>
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16"/>
        <source>Go to Line</source>
        <translation>转到行</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37"/>
        <source>&amp;Line:</source>
        <translation>行(&amp;L):</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112"/>
        <source>&amp;Go to</source>
        <translation>转到(&amp;G)</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100"/>
        <source>&amp;Cancel</source>
        <translation>取消(&amp;C)</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="37"/>
        <source>Getting started</source>
        <translation>入门</translation>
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
        <translation>操作指南</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="53"/>
        <location filename="../manualhelp.cpp" line="54"/>
        <location filename="../manualhelp.cpp" line="55"/>
        <location filename="../manualhelp.cpp" line="56"/>
        <source>Reference</source>
        <translation>参考</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="57"/>
        <source>Troubleshooting</source>
        <translation>故障排除</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="58"/>
        <source>Terminology</source>
        <translation>术语</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45"/>
        <source>Raw bytes</source>
        <translation>原始字节</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47"/>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>代理发送的字节，以十六进制网格显示</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322"/>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450"/>
        <source>(no octets)</source>
        <translation>（无八位组）</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114"/>
        <source>Remote SNMP Agent</source>
        <translation>远程 SNMP 代理</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295"/>
        <source>Query Results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442"/>
        <source>Verification log</source>
        <translation>验证日志</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471"/>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>发现</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513"/>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>秒</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544"/>
        <source>Use probe packet for SNMPv3</source>
        <translation>对 SNMPv3 使用探测包</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563"/>
        <source>Use settings from SNMP Agent profile</source>
        <translation>使用 SNMP 代理配置文件中的设置</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661"/>
        <source>Scan range</source>
        <translation>扫描范围</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736"/>
        <source>To address</source>
        <translation>结束地址</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747"/>
        <source>From address</source>
        <translation>起始地址</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783"/>
        <source>Local subnet(s)</source>
        <translation>本地子网</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="803"/>
        <source>IP networks</source>
        <translation>IP 网络</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="826"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="831"/>
        <source>Address/Port</source>
        <translation>地址/端口</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="836"/>
        <source>Protocol</source>
        <translation>协议</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="846"/>
        <source>Contact Person</source>
        <translation>联系人</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="851"/>
        <source>System Location</source>
        <translation>系统位置</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="856"/>
        <source>System Description</source>
        <translation>系统描述</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="873"/>
        <source>Abort</source>
        <translation>中止</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="890"/>
        <source>Scan</source>
        <translation>扫描</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35"/>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — SNMP MIB 浏览器</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28"/>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - SNMP MIB 浏览器</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67"/>
        <location filename="../mainw.ui" line="218"/>
        <source>MIB tree</source>
        <translation>MIB 树</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185"/>
        <location filename="../mainw.ui" line="188"/>
        <source>SNMP agent settings</source>
        <translation>SNMP 代理设置</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261"/>
        <source>Object details</source>
        <translation>对象详细信息</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315"/>
        <source>MIB Editor</source>
        <translation>MIB 编辑器</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358"/>
        <source>Loaded MIB module</source>
        <translation>已加载的 MIB 模块</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533"/>
        <source>Timeout per protocol version</source>
        <translation>每个协议版本的超时时间</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628"/>
        <location filename="../mainw.ui" line="631"/>
        <source>Discovery agent settings</source>
        <translation>发现代理设置</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="793"/>
        <source>-&gt; own IPv4 subnets / FF02::1</source>
        <translation>-&gt; 本机 IPv4 子网 / FF02::1</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="841"/>
        <source>Uptime</source>
        <translation>运行时间</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="915"/>
        <source>Trap Receiver</source>
        <translation>Trap 接收器</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="958"/>
        <source>Trap log</source>
        <translation>Trap 日志</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="989"/>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="994"/>
        <source>Date</source>
        <translation>日期</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="999"/>
        <source>Time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1004"/>
        <source>Timestamp</source>
        <translation>时间戳</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1009"/>
        <source>Notification Type</source>
        <translation>通知类型</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1014"/>
        <source>Message Type</source>
        <translation>消息类型</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1019"/>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1024"/>
        <source>Agent Address</source>
        <translation>代理地址</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1029"/>
        <source>Agent Port</source>
        <translation>代理端口</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1376"/>
        <source>&amp;Settings</source>
        <translation>设置(&amp;S)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1383"/>
        <source>&amp;Language</source>
        <translation>语言(&amp;L)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1388"/>
        <source>&amp;Bookmarks</source>
        <translation>书签(&amp;B)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1395"/>
        <source>Po&amp;lls</source>
        <translation>轮询(&amp;L)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1426"/>
        <source>&amp;New MIB Module…</source>
        <translation>新建 MIB 模块(&amp;N)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1441"/>
        <source>&amp;Open MIB Module…</source>
        <translation>打开 MIB 模块(&amp;O)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1456"/>
        <source>&amp;Save</source>
        <translation>保存(&amp;S)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1471"/>
        <source>Save &amp;As…</source>
        <translation>另存为(&amp;A)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1486"/>
        <source>Export &amp;Traps…</source>
        <translation>导出 Trap(&amp;T)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1531"/>
        <source>&amp;About SnmpB</source>
        <translation>关于 SnmpB(&amp;A)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1542"/>
        <source>&amp;Reload MIB Index</source>
        <translation>重新加载 MIB 索引(&amp;R)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1545"/>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1548"/>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>重新读取 MIB 搜索路径并重建 MIB 树</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1553"/>
        <source>&amp;Import MIBs…</source>
        <translation>导入 MIB(&amp;I)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1556"/>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1559"/>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>将厂商 MIB 文件复制到库中并加载</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1564"/>
        <source>MIB &amp;Library</source>
        <translation>MIB 库(&amp;L)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1567"/>
        <source>List every indexed MIB module</source>
        <translation>列出每个已索引的 MIB 模块</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1572"/>
        <source>&amp;Check Syntax</source>
        <translation>检查语法(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1575"/>
        <source>Run the structural checks and list every finding</source>
        <translation>运行结构检查并列出所有发现项</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1580"/>
        <source>&amp;Format Document</source>
        <translation>格式化文档(&amp;F)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1583"/>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>按 RFC 的布局重新缩进模块</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1592"/>
        <source>&amp;Verify MIB Syntax</source>
        <translation>验证 MIB 语法(&amp;V)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1595"/>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1600"/>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>从 RFC 提取 MIB 模块(&amp;E)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1605"/>
        <source>&amp;Agent Profiles…</source>
        <translation>代理配置文件(&amp;A)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1610"/>
        <source>&amp;MIB Tree</source>
        <translation>MIB 树(&amp;M)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1615"/>
        <source>MIB M&amp;odules</source>
        <translation>MIB 模块(&amp;O)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1620"/>
        <source>MIB &amp;Editor</source>
        <translation>MIB 编辑器(&amp;E)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1625"/>
        <source>&amp;Discovery</source>
        <translation>发现(&amp;D)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1630"/>
        <source>Trap &amp;Receiver</source>
        <translation>Trap 接收器(&amp;R)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1635"/>
        <source>&amp;Log</source>
        <translation>日志(&amp;L)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1655"/>
        <source>&amp;Polls</source>
        <translation>轮询(&amp;P)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1670"/>
        <source>E&amp;xpand All</source>
        <translation>全部展开(&amp;X)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1675"/>
        <source>&amp;Collapse All</source>
        <translation>全部折叠(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1680"/>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>键盘快捷键(&amp;K)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1690"/>
        <source>About &amp;Qt</source>
        <translation>关于 Qt(&amp;Q)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1695"/>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>SNMPv3 USM 配置文件(&amp;U)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1728"/>
        <source>&amp;Preferences…</source>
        <translation>首选项(&amp;P)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1733"/>
        <source>&amp;Go to Line…</source>
        <translation>转到行(&amp;G)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1748"/>
        <source>Find in Results</source>
        <translation>在结果中查找</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1751"/>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1760"/>
        <source>&amp;Find…</source>
        <translation>查找(&amp;F)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1772"/>
        <source>&amp;Replace…</source>
        <translation>替换(&amp;R)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1780"/>
        <source>Find &amp;Next</source>
        <translation>查找下一个(&amp;N)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1783"/>
        <source>Find Next</source>
        <translation>查找下一个</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1799"/>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>多个变量绑定(&amp;M)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1807"/>
        <source>&amp;Stop Walk</source>
        <translation>停止遍历(&amp;S)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1070"/>
        <source>Trap content</source>
        <translation>Trap 内容</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1116"/>
        <source>Trap info</source>
        <translation>Trap 信息</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1152"/>
        <source>Log</source>
        <translation>日志</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1190"/>
        <source>Enable SNMP stack logging</source>
        <translation>启用 SNMP 协议栈日志记录</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1203"/>
        <source>Logging levels</source>
        <translation>日志级别</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1224"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1237"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1250"/>
        <source>Event</source>
        <translation>事件</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1263"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1276"/>
        <source>Debug</source>
        <translation>调试</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1329"/>
        <source>&amp;Edit</source>
        <translation>&amp;编辑</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1341"/>
        <source>&amp;View</source>
        <translation>&amp;查看</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1356"/>
        <source>&amp;Operations</source>
        <translation>&amp;操作</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1402"/>
        <source>&amp;Help</source>
        <translation>&amp;帮助</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1361"/>
        <source>&amp;Tools</source>
        <translation>&amp;工具</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1318"/>
        <source>&amp;File</source>
        <translation>&amp;文件</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1429"/>
        <source>New</source>
        <translation>新建</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1432"/>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1444"/>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1447"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1459"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1462"/>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1474"/>
        <source>Save As</source>
        <translation>另存为</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1489"/>
        <source>Export Traps</source>
        <translation>导出 Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1501"/>
        <source>Export &amp;Query Results…</source>
        <translation>导出查询结果(&amp;Q)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1504"/>
        <source>Export Query Results</source>
        <translation>导出查询结果</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1516"/>
        <source>E&amp;xit</source>
        <translation>退出(&amp;X)</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1519"/>
        <source>Exit</source>
        <translation>退出</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1534"/>
        <source>About</source>
        <translation>关于</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1640"/>
        <source>&amp;Watches</source>
        <translation>&amp;监视</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1645"/>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;收藏此 OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1650"/>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;管理书签…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1660"/>
        <source>&amp;Create Poll…</source>
        <translation>&amp;创建轮询…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1665"/>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;管理轮询…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1685"/>
        <source>&amp;Manual</source>
        <translation>&amp;手册</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1700"/>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>SnmpB 代理 &amp;模拟器…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1723"/>
        <source>Listen for &amp;Traps</source>
        <translation>监听 &amp;Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1745"/>
        <source>Find in Res&amp;ults…</source>
        <translation>在结果中查找(&amp;U)…</translation>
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
        <translation>查找下一个</translation>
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
        <translation>转到 &amp;OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1705"/>
        <source>Trap Sende&amp;r…</source>
        <translation>Trap &amp;发送器…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1034"/>
        <source>Severity</source>
        <translation>严重性</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1039"/>
        <source>Acknowledged</source>
        <translation>已确认</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="969"/>
        <source>Filter traps by text, address, OID or varbind</source>
        <translation>按文本、地址、OID 或 varbind 筛选 trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1710"/>
        <source>Take Device S&amp;napshot…</source>
        <translation>创建设备快照(&amp;P)…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1715"/>
        <source>&amp;Compare Snapshots…</source>
        <translation>&amp;比较快照…</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="230"/>
        <source>SnmpB Manual</source>
        <translation>SnmpB 手册</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="249"/>
        <source>Back</source>
        <translation>返回</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="256"/>
        <source>Go back one page</source>
        <translation>返回上一页</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="262"/>
        <source>Forward</source>
        <translation>前进</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="266"/>
        <source>Go forward one page</source>
        <translation>前进一页</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="326"/>
        <source>Contents</source>
        <translation>目录</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16"/>
        <source>Node</source>
        <translation>节点</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17"/>
        <source>Scalar</source>
        <translation>标量</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18"/>
        <source>Table</source>
        <translation>表</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19"/>
        <source>Row</source>
        <translation>行</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21"/>
        <source>Notification</source>
        <translation>通知</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22"/>
        <source>Group</source>
        <translation>组</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23"/>
        <source>Notification group</source>
        <translation>通知组</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24"/>
        <source>Compliance</source>
        <translation>符合性</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25"/>
        <source>Capabilities</source>
        <translation>能力</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26"/>
        <source>Module identity</source>
        <translation>模块标识</translation>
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
        <translation>当前</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97"/>
        <source>deprecated</source>
        <translation>已弃用</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98"/>
        <source>mandatory</source>
        <translation>必需</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99"/>
        <source>optional</source>
        <translation>可选</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100"/>
        <source>obsolete</source>
        <translation>已过时</translation>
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
        <translation>SnmpB：打开 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="681"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>无法打开文件 %1：%2。
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="701"/>
        <source>Open File</source>
        <translation>打开文件</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="775"/>
        <location filename="../mibeditor.cpp" line="785"/>
        <location filename="../mibeditor.cpp" line="805"/>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB：保存 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="826"/>
        <source>Error </source>
        <translation>错误 </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="832"/>
        <source>Warning </source>
        <translation>警告 </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="840"/>
        <source>Info </source>
        <translation>信息 </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="854"/>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>（级别 %1），第 %2 行：[%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="43"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>MIB 文件 (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="145"/>
        <location filename="../mibeditor.cpp" line="377"/>
        <source>MIB Editor</source>
        <translation>MIB 编辑器</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="191"/>
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="202"/>
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="207"/>
        <source>&amp;Edit</source>
        <translation>编辑(&amp;E)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="212"/>
        <source>&amp;Undo</source>
        <translation>撤销(&amp;U)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="216"/>
        <source>&amp;Redo</source>
        <translation>重做(&amp;R)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="222"/>
        <source>Cu&amp;t</source>
        <translation>剪切(&amp;T)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="226"/>
        <source>&amp;Copy</source>
        <translation>复制(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="230"/>
        <source>&amp;Paste</source>
        <translation>粘贴(&amp;P)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="252"/>
        <source>Toggle &amp;Comment</source>
        <translation>切换注释(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="254"/>
        <source>&amp;Duplicate Line</source>
        <translation>复制行(&amp;D)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="256"/>
        <source>De&amp;lete Line</source>
        <translation>删除行(&amp;L)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="258"/>
        <source>Move Line &amp;Up</source>
        <translation>上移行(&amp;U)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="260"/>
        <source>Move Line Do&amp;wn</source>
        <translation>下移行(&amp;W)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="262"/>
        <source>&amp;Indent</source>
        <translation>增加缩进(&amp;I)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="264"/>
        <source>Unin&amp;dent</source>
        <translation>减少缩进(&amp;D)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278"/>
        <source>&amp;Complete Symbol</source>
        <translation>补全符号(&amp;C)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="283"/>
        <source>&amp;View</source>
        <translation>视图(&amp;V)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="286"/>
        <source>Zoom &amp;In</source>
        <translation>放大(&amp;I)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="287"/>
        <source>Zoom &amp;Out</source>
        <translation>缩小(&amp;O)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="288"/>
        <source>&amp;Reset Zoom</source>
        <translation>重置缩放(&amp;R)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="289"/>
        <source>&amp;Word Wrap</source>
        <translation>自动换行(&amp;W)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="299"/>
        <source>&amp;MIB</source>
        <translation>MIB(&amp;M)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="353"/>
        <location filename="../mibeditor.cpp" line="373"/>
        <source>Untitled</source>
        <translation>未命名</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="360"/>
        <source> [read-only]</source>
        <translation> [只读]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="365"/>
        <source>%1 — MIB Editor</source>
        <translation>%1 — MIB 编辑器</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="378"/>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 有未保存的更改。

关闭前是否保存？</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="420"/>
        <source>UNTITLED-MIB</source>
        <translation>UNTITLED-MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="601"/>
        <source>Replace All</source>
        <translation>全部替换</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="602"/>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>当替换内容包含搜索文本时，“全部替换”无法反向执行：它会不断找到刚插入的文本。请改为向前搜索，或使用不包含搜索文本的替换内容。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="728"/>
        <source>The MIB text could not be written.</source>
        <translation>无法写入 MIB 文本。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="776"/>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 是只读的。

请将副本保存到你的 MIB 集合中。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="786"/>
        <location filename="../mibeditor.cpp" line="806"/>
        <source>Cannot save file %1: %2</source>
        <translation>无法保存文件 %1：%2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="797"/>
        <source>Save As…</source>
        <translation>另存为…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="850"/>
        <source>(level %1), line %2: %3</source>
        <translation>（级别 %1），第 %2 行：%3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="868"/>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>请先保存模块：验证会从磁盘读取文件。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="878"/>
        <source>Starting MIB verification…</source>
        <translation>正在启动 MIB 验证…</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1049"/>
        <source>%n note(s) -- press Ctrl+Shift+V to list them.</source>
        <translation>
<numerusform>%n 条注释 -- 按 Ctrl+Shift+V 查看。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="50"/>
        <source>The MIB verifier could not complete its check.</source>
        <translation>MIB 验证器无法完成检查。</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="59"/>
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>MIB 验证器返回了不可读的结果。</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="73"/>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>MIB 编译器未能从此文件生成任何模块。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="888"/>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>验证完成。%1，%2，%3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="889"/>
        <source>%n errors</source>
        <translation>
            <numerusform>%n 个错误</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="890"/>
        <source>%n warnings</source>
        <translation>
            <numerusform>%n 个警告</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="891"/>
        <source>%n infos</source>
        <translation>
            <numerusform>%n 条信息</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1000"/>
        <source>%1: %2</source>
        <translation>%1：%2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1042"/>
        <source>Lint: no problems</source>
        <translation>Lint：无问题</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1043"/>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>结构检查：花括号、字符串、IMPORTS、OID 父节点、关键字值。“验证 MIB”会对已保存的文件运行真实编译器。</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1054"/>
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint：%n 个问题</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1064"/>
        <source>First: line %1 — %2</source>
        <translation>第一处：第 %1 行 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1077"/>
        <source>Syntax check: no problems found.</source>
        <translation>语法检查：未发现问题。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1079"/>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>仅进行结构检查。“验证 MIB”会用 net-snmp 编译已保存的文件，以获得权威结果。</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1094"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1099"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1103"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1108"/>
        <source>%1, line %2: %3</source>
        <translation>%1，第 %2 行：%3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1119"/>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 个错误，%2 个警告，%3 条信息</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1164"/>
        <source>Open RFC file</source>
        <translation>打开 RFC 文件</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1165"/>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>RFC 文件 (*.txt);;所有文件 (*.*)</translation>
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
        <translation>SnmpB：从 RFC 提取 MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1173"/>
        <source>Cannot read file %1: %2
</source>
        <translation>无法读取文件 %1：%2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1184"/>
        <source>Select a destination folder for MIB modules</source>
        <translation>选择 MIB 模块的目标文件夹</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1189"/>
        <source>No directory selected. Aborting.
</source>
        <translation>未选择目录。正在中止。
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1197"/>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>此用户无法写入该目录。正在中止。
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1231"/>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>无法创建文件 %1：%2。中止。
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1250"/>
        <source>The file %1 already exists.
</source>
        <translation>文件 %1 已存在。
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1252"/>
        <source>Overwrite</source>
        <translation>覆盖</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1254"/>
        <source>Skip</source>
        <translation>跳过</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1278"/>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>无法创建文件 %1：%2。正在跳过。
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1406"/>
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>已提取 %n 个 MIB 模块。已创建以下 MIB 模块：%1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1424"/>
        <source>Line: %1, Col: %2</source>
        <translation>行：%1，列：%2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="131"/>
        <source>Group name:</source>
        <translation>组名称：</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="49"/>
        <location filename="../miblibrary.cpp" line="611"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>MIB 文件 (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="81"/>
        <source>Import MIB Files</source>
        <translation>导入 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="88"/>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>选择厂商提供的 MIB 文件。每个文件都会读取其声明的模块名，复制到你的 MIB 集合中（或在原位置使用），然后建立索引并编译。缺少的导入项会在加载任何内容之前报告。</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="101"/>
        <source>Add Files…</source>
        <translation>添加文件…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="103"/>
        <source>Add Folder…</source>
        <translation>添加文件夹…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="105"/>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113"/>
        <source>Where the files go:</source>
        <translation>文件存放位置：</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="120"/>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>复制到我的 MIB 集合(&amp;C)：%1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="124"/>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>使用文件所在位置(&amp;U)（将其文件夹添加到 MIB 搜索路径）</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="151"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="153"/>
        <source>Import</source>
        <translation>导入</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="176"/>
        <source>Add MIB Files</source>
        <translation>添加 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187"/>
        <source>Add MIB Folder</source>
        <translation>添加 MIB 文件夹</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="238"/>
        <source>Not a MIB file: %1</source>
        <translation>不是 MIB 文件：%1</translation>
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
            <numerusform>已选择 %n 个文件</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="274"/>
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>将跳过 %n 个文件（不是 MIB）</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="276"/>
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>要导入 %n 个模块</numerusform>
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
        <translation>已跳过 — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="309"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 已存在于你的 MIB 集合中。

要替换它吗？</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="313"/>
        <source>Import MIB</source>
        <translation>导入 MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="325"/>
        <source>kept the copy already in the collection (%1)</source>
        <translation>保留了集合中已有的副本（%1）</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="345"/>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — 无法复制到 %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="346"/>
        <source>failed — cannot copy to %1</source>
        <translation>失败 — 无法复制到 %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="364"/>
        <source>imported as %1</source>
        <translation>已导入为 %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="423"/>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>已读取 %1 个文件，已导入 %2 个模块，%3 个失败，%4 个被遮蔽</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="433"/>
        <source>%1  (%2 file(s))</source>
        <translation>%1（%2 个文件）</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="440"/>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>被 MIB 搜索路径中更靠前的副本遮蔽：</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="479"/>
        <source>Import MIB — Result</source>
        <translation>导入 MIB — 结果</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="535"/>
        <source>Missing Imports</source>
        <translation>缺失的导入</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="494"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="495"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="537"/>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>这些模块已导入，但不在 MIB 库中：</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="539"/>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>如果某模块导入了缺失的模块，则无法编译。请定位定义该缺失模块的厂商文件，或忽略此项并在稍后加载该模块。</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="543"/>
        <source>Locate…</source>
        <translation>定位…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="544"/>
        <source>Ignore</source>
        <translation>忽略</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="552"/>
        <source>Locate Missing MIB Modules</source>
        <translation>定位缺失的 MIB 模块</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="460"/>
        <source>Imported but failed to compile:</source>
        <translation>已导入但编译失败：</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="111"/>
        <source>Filter by module, file or path…</source>
        <translation>按模块、文件或路径筛选…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="114"/>
        <source>Loaded only</source>
        <translation>仅显示已加载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="49"/>
        <source>Module</source>
        <translation>模块</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="50"/>
        <source>State</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <source>Language</source>
        <translation>语言</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="133"/>
        <location filename="../mibsummary.cpp" line="51"/>
        <source>Revision</source>
        <translation>修订</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="134"/>
        <location filename="../mibsummary.cpp" line="52"/>
        <source>File</source>
        <translation>文件</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="162"/>
        <source>New…</source>
        <translation>新建…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="163"/>
        <source>Create a new MIB module in the MIB editor</source>
        <translation>在 MIB 编辑器中新建 MIB 模块</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="164"/>
        <source>Import…</source>
        <translation>导入…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="165"/>
        <source>Add MIB files to the library</source>
        <translation>将 MIB 文件添加到库</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="171"/>
        <source>Load</source>
        <translation>加载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="172"/>
        <source>Compile the module and load it again at every start</source>
        <translation>编译模块并在每次启动时重新加载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="173"/>
        <source>Unload</source>
        <translation>卸载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="174"/>
        <source>Remove the module from the loaded set</source>
        <translation>从已加载集合中移除模块</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="175"/>
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="176"/>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>在 MIB 编辑器中打开模块文件</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="183"/>
        <source>Show in Folder</source>
        <translation>在文件夹中显示</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="184"/>
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>在系统文件管理器中打开包含该文件的文件夹</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381"/>
        <location filename="../miblibrary.cpp" line="186"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="187"/>
        <source>Move the file to the trash and unload the module</source>
        <translation>将文件移到回收站并卸载模块</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="272"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="281"/>
        <source>Shadowed</source>
        <translation>被遮蔽</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="286"/>
        <source>Not loaded</source>
        <translation>未加载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="291"/>
        <source>Loaded</source>
        <translation>已加载</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="296"/>
        <source>Loaded (dependency)</source>
        <translation>已加载（依赖）</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="301"/>
        <source>Pending</source>
        <translation>待处理</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="305"/>
        <source>Not a MIB</source>
        <translation>非 MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="309"/>
        <source>Available</source>
        <translation>可用</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="373"/>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>未使用：该模块已由 MIB 搜索路径中更靠前的 %1 定义。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="410"/>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>已索引 %1 个模块，已加载 %2 个，%3 个有错误</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="415"/>
        <source> · %1 shadowed</source>
        <translation> · %1 个被遮蔽</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="417"/>
        <source> · %1 MIB paths</source>
        <translation> · %1 个 MIB 路径</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="419"/>
        <source> · collection: %1</source>
        <translation> · 集合：%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="424"/>
        <source>MIB collection: %1</source>
        <translation>MIB 集合：%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="427"/>
        <source>%1 MIB search paths:</source>
        <translation>%1 个 MIB 搜索路径：</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="523"/>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;语言：&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="525"/>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;最后修订：&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="526"/>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;大小：&lt;/b&gt; %1 字节</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="528"/>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;被以下项遮蔽：&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;（未使用）&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="531"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;错误：&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="533"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;未加载：&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="556"/>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>缺少导入：%1。在它们加入库之前，模块无法编译；请使用“导入”添加。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="571"/>
        <source>Description:</source>
        <translation>描述：</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="579"/>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>加载模块以读取其 DESCRIPTION。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="700"/>
        <source>Edit MIB</source>
        <translation>编辑 MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="701"/>
        <location filename="../miblibrary.cpp" line="716"/>
        <source>The file does not exist any more:
%1</source>
        <translation>文件已不存在：
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="842"/>
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>已有 %n 个模块设置为在每次启动时加载。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="893"/>
        <source>%1 (required by %2)</source>
        <translation>%1（%2 需要）</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="899"/>
        <source>Unload MIB</source>
        <translation>卸载 MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="900"/>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

请先卸载导入它的模块。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="954"/>
        <location filename="../miblibrary.cpp" line="983"/>
        <location filename="../miblibrary.cpp" line="1005"/>
        <source>Delete MIB</source>
        <translation>删除 MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="955"/>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>这些模块不在您的 MIB 集合中，因此其文件保持原样：

%1

使用“卸载”停止编译某个模块，或导入一个副本——集合中的同名文件会遮蔽随附文件。</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="973"/>
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>要将 %n 个模块文件移至回收站吗？</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="979"/>
        <source>These modules import what you are deleting:
%1</source>
        <translation>以下模块导入了您正在删除的内容：
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="1006"/>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>以下文件无法移至回收站：
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="421"/>
        <source> · including subfolders</source>
        <translation> · 包括子文件夹</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="177"/>
        <source>Repair…</source>
        <translation>修复…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="178"/>
        <source>Repair underscores, odd comment dashes and nested comment openers in a copy of the selected MIB</source>
        <translation>在所选 MIB 的副本中修复下划线、注释中的奇数连字符和嵌套注释开头</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="316"/>
        <source>Loaded (repaired)</source>
        <translation>已加载（已修复）</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="319"/>
        <source>Repaired</source>
        <translation>已修复</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="734"/>
        <source>No repair was needed for %1.</source>
        <translation>%1 无需修复。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="715"/>
        <location filename="../miblibrary.cpp" line="723"/>
        <location filename="../miblibrary.cpp" line="739"/>
        <location filename="../miblibrary.cpp" line="769"/>
        <location filename="../miblibrary.cpp" line="781"/>
        <location filename="../miblibrary.cpp" line="813"/>
        <source>Repair MIB</source>
        <translation>修复 MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="724"/>
        <source>Could not read %1: %2</source>
        <translation>无法读取 %1：%2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="740"/>
        <source>Apply the following repairs to a copy of %1? The original file is left untouched.

%2</source>
        <translation>是否对 %1 的副本应用以下修复？原始文件保持不变。

%2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="770"/>
        <source>Could not back up %1 to %2</source>
        <translation>无法将 %1 备份到 %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="782"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="808"/>
        <source>%1 repaired and saved as %2.</source>
        <translation>%1 已修复并保存为 %2。</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="811"/>
        <source>Original backup: %1</source>
        <translation>原始文件备份：%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="169"/>
        <source>Summary…</source>
        <translation>摘要…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="170"/>
        <source>Show the MIB Modules summary</source>
        <translation>显示 MIB 模块摘要</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="166"/>
        <source>Load MIBs…</source>
        <translation>加载 MIB…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="167"/>
        <source>Open MIB files and load them; files outside the collection are copied into it first</source>
        <translation>打开 MIB 文件并加载；集合外的文件会先复制到集合中</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="615"/>
        <location filename="../miblibrary.cpp" line="648"/>
        <location filename="../miblibrary.cpp" line="685"/>
        <source>Load MIB Files</source>
        <translation>加载 MIB 文件</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="649"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 已存在于 MIB 集合中。

是否替换？</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="665"/>
        <source>Could not copy %1</source>
        <translation>无法复制 %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="688"/>
        <source>Loaded %1 module(s).</source>
        <translation>已加载 %1 个模块。</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="60"/>
        <source>line %1: %2</source>
        <translation>第 %1 行：%2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="64"/>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>加载 %2 时出错(%1)：%3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="495"/>
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>先重试 %n 个模块，再处理其余模块：编译器只会在全新树中读取它们。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="571"/>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>MIB 搜索路径中没有任何文件声明 %1。</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="573"/>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>MIB 编译器读取了 %1，但未为其生成模块。此 MIB 可能需要不同的 net-snmp 版本。</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="577"/>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 已不在磁盘上。请移除该模块，或重新导入该文件。</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="581"/>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>错误：无法加载 `%1`：%2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="725"/>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>未知 OID %1
是否尝试加载定义此 OID 的 MIB 模块 %2？</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="724"/>
        <source>SnmpB automatic MIB loading</source>
        <translation>SnmpB 自动加载 MIB</translation>
    </message>
</context>
<context>
    <name>MibRepair</name>
    <message>
        <location filename="../mibreparer.cpp" line="118"/>
        <source>Line %1: underscores in identifiers replaced with hyphens</source>
        <translation>第 %1 行：标识符中的下划线已替换为连字符</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="128"/>
        <source>Line %1: odd comment dash run made even</source>
        <translation>第 %1 行：注释中奇数个连续连字符已补齐为偶数</translation>
    </message>
    <message>
        <location filename="../mibreparer.cpp" line="123"/>
        <source>Line %1: nested comment opener flattened</source>
        <translation>第 %1 行：嵌套注释开头已扁平化</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="46"/>
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID：&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="58"/>
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;语法：&lt;/b&gt;</translation>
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
        <translation>八位字节串</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="68"/>
        <source>Bits</source>
        <translation>位串</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="69"/>
        <source>Object Identifier</source>
        <translation>对象标识符</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="70"/>
        <source>Counter64</source>
        <translation>Counter64</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="71"/>
        <source>Timeticks</source>
        <translation>时间刻度</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="72"/>
        <source>IP address</source>
        <translation>IP 地址</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="73"/>
        <source>Opaque</source>
        <translation>不透明</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="90"/>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;值：&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="240"/>
        <location filename="../mibselection.cpp" line="273"/>
        <source>MIB Operation</source>
        <translation>MIB 操作</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="241"/>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>请先在 MIB 树或结果行中选择一个对象</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="424"/>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;范围：&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="427"/>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="438"/>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;警告：对象不可写！&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibSummaryDialog</name>
    <message>
        <location filename="../mibsummary.cpp" line="26"/>
        <source>MIB Modules Summary</source>
        <translation>MIB 模块摘要</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="106"/>
        <source>%1 loaded, %2 preloaded, %3 errors, %4 repaired</source>
        <translation>%1 个已加载，%2 个预加载，%3 个错误，%4 个已修复</translation>
    </message>
    <message>
        <location filename="../mibsummary.cpp" line="89"/>
        <location filename="../mibsummary.cpp" line="91"/>
        <source>Loaded (repaired)</source>
        <translation>已加载（已修复）</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="487"/>
        <source>Walk</source>
        <translation>遍历</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="492"/>
        <location filename="../mibview.cpp" line="775"/>
        <source>Get</source>
        <translation>获取</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="494"/>
        <location filename="../mibview.cpp" line="503"/>
        <location filename="../mibview.cpp" line="512"/>
        <source>Prompt for Instance…</source>
        <translation>提示输入实例…</translation>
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
        <translation>设置…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="526"/>
        <source>Multiple Varbinds…</source>
        <translation>多个变量绑定…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="528"/>
        <source>Add to Watches</source>
        <translation>添加到监视列表</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="533"/>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>将此对象的实例固定到监视列表（标量通过一次 GET 读取）</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="818"/>
        <source>Edit MIB File</source>
        <translation>编辑 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="820"/>
        <source>Unload MIB</source>
        <translation>卸载 MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="819"/>
        <source>Show MIB File in Folder</source>
        <translation>在文件夹中显示 MIB 文件</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="497"/>
        <location filename="../mibview.cpp" line="506"/>
        <location filename="../mibview.cpp" line="515"/>
        <source>Select Instance</source>
        <translation>选择实例</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="501"/>
        <location filename="../mibview.cpp" line="779"/>
        <source>Get Next</source>
        <translation>获取下一个</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="521"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="523"/>
        <source>Table View</source>
        <translation>表格视图</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="761"/>
        <source>Operations</source>
        <translation>操作</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="537"/>
        <source>Send Trap…</source>
        <translation>发送 Trap…</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="913"/>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>树视图已在 %1 ms 内重建（%2 个模块在 %3 ms 内编译完成）。</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216"/>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>代理地址为空。请输入 IP 地址（例如 192.0.2.10）或 DNS 名称（例如 switch-01.example.net）。</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231"/>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>“%1”是有效的 DNS 名称，但本机无法解析。请检查拼写，或输入数字地址（例如 192.0.2.10）。</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242"/>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>代理地址中包含空格。IP 地址或 DNS 名称不能包含空格。</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248"/>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>代理地址中包含“/”。端口有单独的字段；请删除“/”及其后面的数字。</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259"/>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>“%1”不是有效的 IPv4 地址：四段中的每一段都必须是 0 到 255 之间的数字。</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264"/>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>“%1”既不是 IP 地址也不是 DNS 名称。DNS 名称由字母、数字、连字符和下划线组成，并用点分隔（例如 switch-01.example.net）。</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="42"/>
        <location filename="../objectdetails.cpp" line="56"/>
        <source>Copy OID</source>
        <translation>复制 OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="43"/>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>将数字对象标识符复制到剪贴板</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="53"/>
        <source>Copied</source>
        <translation>已复制</translation>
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
        <translation>还由以下定义</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118"/>
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119"/>
        <source>Base type</source>
        <translation>基础类型</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120"/>
        <source>Units</source>
        <translation>单位</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121"/>
        <source>Access</source>
        <translation>访问</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124"/>
        <source>Indexes</source>
        <translation>索引</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="125"/>
        <source>Values</source>
        <translation>取值</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="130"/>
        <source>Description</source>
        <translation>描述</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="141"/>
        <source>Reference</source>
        <translation>参考</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="157"/>
        <source>Select an object in the MIB tree.</source>
        <translation>请在 MIB 树中选择一个对象。</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="260"/>
        <source>(unnamed node)</source>
        <translation>（未命名节点）</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="312"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>来源于该列所属行的 INDEX 子句。</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="17"/>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — 选择树节点或结果行，或输入 OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="26"/>
        <source>OID to operate on</source>
        <translation>要操作的 OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28"/>
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="29"/>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>对 OID 字段中的实例执行 GET（Enter）</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31"/>
        <source>Next</source>
        <translation>Next</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="32"/>
        <source>GETNEXT the OID in the field</source>
        <translation>对字段中的 OID 执行 GETNEXT</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34"/>
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="35"/>
        <source>GETBULK the OID in the field</source>
        <translation>对字段中的 OID 执行 GETBULK</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37"/>
        <source>Walk</source>
        <translation>Walk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="38"/>
        <source>Walk every instance at or below the OID</source>
        <translation>遍历该 OID 及其下的所有实例</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40"/>
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="41"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>打开类型感知的值编辑器并发送 SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43"/>
        <source>Table</source>
        <translation>表</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="44"/>
        <source>Show the MIB table that owns this OID</source>
        <translation>显示此 OID 所属的 MIB 表</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="47"/>
        <source>Stop the running walk (Esc)</source>
        <translation>停止正在运行的遍历（Esc）</translation>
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
        <translation>&amp;新建…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="365"/>
        <source>Create a new poll</source>
        <translation>创建新轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="366"/>
        <source>&amp;Edit…</source>
        <translation>&amp;编辑…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="367"/>
        <source>Edit the selected poll</source>
        <translation>编辑选中的轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="368"/>
        <location filename="../pollpanel.cpp" line="567"/>
        <location filename="../pollpanel.cpp" line="571"/>
        <source>&amp;Start</source>
        <translation>&amp;启动</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="369"/>
        <source>Run or pause the selected poll</source>
        <translation>运行或暂停选中的轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="370"/>
        <source>&amp;Remove</source>
        <translation>&amp;移除</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="371"/>
        <source>Delete the selected poll (Delete)</source>
        <translation>删除选中的轮询（Delete）</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="372"/>
        <source>&amp;Export…</source>
        <translation>&amp;导出…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="373"/>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>将选中轮询的样本写入 CSV 文件</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="387"/>
        <source>Interval</source>
        <translation>间隔</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="388"/>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Series</source>
        <translation>序列</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="394"/>
        <source>Polls</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="405"/>
        <source>Current</source>
        <translation>当前</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Average</source>
        <translation>平均</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="406"/>
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="419"/>
        <source>Poll statistics</source>
        <translation>轮询统计</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="501"/>
        <source>No polls defined. Create one with New.</source>
        <translation>尚未定义轮询。请使用“新建”创建一个。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="523"/>
        <source>%1 polls restored from the previous session.</source>
        <translation>已从上一会话恢复 %1 个轮询。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="567"/>
        <source>Sto&amp;p</source>
        <translation>停&amp;止</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>running</source>
        <translation>运行中</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="585"/>
        <source>stopped</source>
        <translation>已停止</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="586"/>
        <source>%1 s</source>
        <translation>%1 秒</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="610"/>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>尚无代理配置。请在“工具”→“代理配置”下创建一个，然后创建轮询。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="643"/>
        <source>Created poll %1 with %2 series.</source>
        <translation>已创建轮询 %1，包含 %2 个序列。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="653"/>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>未选中轮询。请选择一个轮询，然后编辑。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="688"/>
        <source>Saved poll %1.</source>
        <translation>已保存轮询 %1。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="704"/>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>轮询 %1 正在运行；图表每 %2 秒填充一次。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="710"/>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>轮询 %1 已停止。其样本会保留到应用程序关闭。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="724"/>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>未选中轮询。请选择一个轮询，然后移除。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="735"/>
        <source>Removed poll %1.</source>
        <translation>已移除轮询 %1。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="779"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>SNMP 会话尚未就绪。请查看“日志”选项卡中的启动消息。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="813"/>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>代理返回的值不是数字（%1）。只有计数器、计量器、整数和时间刻度可以绘制图表。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="922"/>
        <source>Total (all series)</source>
        <translation>总计（所有序列）</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="941"/>
        <source>%1: %2</source>
        <translation>%1：%2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Time (UTC)</source>
        <translation>时间（UTC）</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Poll</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>Agent</source>
        <translation>代理</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="962"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="963"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="983"/>
        <location filename="../pollpanel.cpp" line="1036"/>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 尚无样本。请启动轮询，待其运行后再导出。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="994"/>
        <source>Export poll samples</source>
        <translation>导出轮询样本</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="995"/>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>CSV 文件 (*.csv);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1002"/>
        <source>Could not open %1: %2</source>
        <translation>无法打开 %1：%2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1010"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1015"/>
        <source>Exported %1 samples to %2.</source>
        <translation>已将 %1 个样本导出到 %2。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="375"/>
        <source>Export PNG…</source>
        <translation>导出 PNG…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="376"/>
        <source>Write the selected poll&apos;s graph to a PNG image</source>
        <translation>将所选轮询的图表保存为 PNG 图像</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1047"/>
        <source>Export poll graph</source>
        <translation>导出轮询图表</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1048"/>
        <source>PNG images (*.png);;All files (*)</source>
        <translation>PNG 图像 (*.png);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1059"/>
        <source>Could not write %1.</source>
        <translation>无法写入 %1。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="1062"/>
        <source>Exported graph to %1.</source>
        <translation>图表已导出到 %1。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="379"/>
        <source>Values</source>
        <translation>数值</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="380"/>
        <source>Delta</source>
        <translation>差值</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="381"/>
        <source>Rate / s</source>
        <translation>速率 / 秒</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="382"/>
        <source>How the chart converts samples</source>
        <translation>图表如何转换采样值</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="383"/>
        <source>Graph mode</source>
        <translation>图表模式</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22"/>
        <source>Preferences</source>
        <translation>首选项</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;传输属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92"/>
        <source>Protocol</source>
        <translation>协议</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113"/>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>启用 Internet 协议版本 4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120"/>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>启用 Internet 协议版本 6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="172"/>
        <source>Automatic MIB loading on walk</source>
        <translation>遍历时自动加载 MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193"/>
        <source>Enable</source>
        <translation>启用</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200"/>
        <source>Enable and prompt for loading</source>
        <translation>启用并在加载时提示</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="207"/>
        <source>Disable</source>
        <translation>禁用</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="230"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB 树属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="282"/>
        <source>Reset to defaults</source>
        <translation>重置为默认值</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="293"/>
        <source>MIB Module Search Paths</source>
        <translation>MIB 模块搜索路径</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;模块属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="311"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="322"/>
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="344"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Trap 属性&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="367"/>
        <source>Trap listening ports</source>
        <translation>Trap 监听端口</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="401"/>
        <source>IPv4 port number</source>
        <translation>IPv4 端口号</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425"/>
        <source>IPv6 port number</source>
        <translation>IPv6 端口号</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="436"/>
        <source>Listen address</source>
        <translation>监听地址</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="104"/>
        <source>All interfaces</source>
        <translation>所有接口</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="452"/>
        <source>Display</source>
        <translation>显示</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="473"/>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>显示代理主机名（DNS 解析）</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="480"/>
        <source>Always expand trap content bindings</source>
        <translation>始终展开 Trap 内容绑定</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="127"/>
        <source>Transport</source>
        <translation>传输</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="129"/>
        <source>MIB Tree</source>
        <translation>MIB 树</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="131"/>
        <source>Modules</source>
        <translation>模块</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="133"/>
        <source>Traps</source>
        <translation>Trap</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="272"/>
        <source>Restart needed</source>
        <translation>需要重启</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="273"/>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>SnmpB 传输协议已更改。
请重启 SnmpB 以使更改生效。</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="320"/>
        <source>MIB Paths</source>
        <translation>MIB 路径</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="321"/>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>这些 MIB 目录不是完整路径：

%1

使用“添加”选择目录，或写入完整路径（例如 /usr/share/snmp/mibs）。</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="463"/>
        <source>Add MIB Directory</source>
        <translation>添加 MIB 目录</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="496"/>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>搜索路径中必须至少保留一个 MIB 目录。删除失败。</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="530"/>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>您的 MIB 集合。导入内容和编辑器保存的内容都放在这里，并且它始终排在最前。</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="495"/>
        <source>SnmpB warning</source>
        <translation>SnmpB 警告</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="605"/>
        <location filename="../preferences.cpp" line="619"/>
        <source>SnmpB error</source>
        <translation>SnmpB 错误</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="606"/>
        <location filename="../preferences.cpp" line="620"/>
        <source>Must enable at least one transport protocol.</source>
        <translation>必须启用至少一个传输协议。</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="334"/>
        <source>Enable a command to run on notifications or clear the checkbox.</source>
        <translation>启用通知时运行的命令，或清除该复选框。</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="518"/>
        <source>For example: /path/to/notify.sh</source>
        <translation>例如：/path/to/notify.sh</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="333"/>
        <source>Include subfolders in each search path</source>
        <translation>在每个搜索路径中包含子文件夹</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="490"/>
        <location filename="../preferences.cpp" line="333"/>
        <source>Notification command</source>
        <translation>通知命令</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="511"/>
        <source>Run a command when a notification arrives</source>
        <translation>收到通知时运行命令</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165"/>
        <source>Show OID arc number beside each node name</source>
        <translation>在每个节点名称旁显示 OID 弧编号</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="525"/>
        <source>The command is executed directly, not through a shell. The notification is written as JSON to standard input.</source>
        <translation>命令直接执行，不通过 shell。通知以 JSON 形式写入标准输入。</translation>
    </message>
</context>
<context>
    <name>PrivilegedPorts</name>
    <message>
        <location filename="../privilegedports.cpp" line="298"/>
        <source>The privileged-port helper did not run as root.</source>
        <translation>特权端口辅助程序未以 root 身份运行。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="319"/>
        <source>The privileged-port helper closed the connection without an answer.</source>
        <translation>特权端口辅助程序关闭了连接且未作应答。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="348"/>
        <source>The privileged trap port could not be opened.</source>
        <translation>无法打开特权陷阱端口。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="377"/>
        <source>The privileged-port helper is missing from this installation; set another trap port in Preferences, for example 10162.</source>
        <translation>此安装中缺少特权端口辅助程序；请在首选项中设置其他陷阱端口，例如 10162。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="395"/>
        <source>The runtime directory path is too long for the privileged-port helper; set another trap port in Preferences, for example 10162.</source>
        <translation>运行时目录路径对特权端口辅助程序来说过长；请在首选项中设置其他陷阱端口，例如 10162。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="406"/>
        <location filename="../privilegedports.cpp" line="421"/>
        <source>The privileged-port helper socket could not be created: %1</source>
        <translation>无法创建特权端口辅助程序套接字：%1</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="462"/>
        <location filename="../privilegedports.cpp" line="508"/>
        <source>Authentication was cancelled; the notification receiver was not started on the privileged port.</source>
        <translation>身份验证已取消；通知接收器未在特权端口上启动。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="479"/>
        <source>No password prompt is available: pkexec has no authentication agent and sudo was not found; set another trap port in Preferences, for example 10162.</source>
        <translation>没有可用的密码提示：pkexec 没有身份验证代理，且未找到 sudo；请在首选项中设置其他陷阱端口，例如 10162。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="500"/>
        <source>Enter your administrator password to let SnmpB listen on the privileged trap port.</source>
        <translation>输入管理员密码，以允许 SnmpB 监听特权陷阱端口。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="530"/>
        <source>The administrator password could not be obtained; the notification receiver was not started on the privileged port.</source>
        <translation>无法获取管理员密码；通知接收器未在特权端口上启动。</translation>
    </message>
    <message>
        <location filename="../privilegedports.cpp" line="534"/>
        <source>The administrator password could not be obtained: %1</source>
        <translation>无法获取管理员密码：%1</translation>
    </message>
</context>
<context>
    <name>QCommandLineParser</name>
    <message>
        <location filename="../main.cpp" line="150"/>
        <source>Displays version information.</source>
        <translation>显示版本信息。</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="144"/>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>SNMP MIB 浏览器、编辑器和 Trap 接收器</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="153"/>
        <source>MIB module file to open in the editor</source>
        <translation>要在编辑器中打开的 MIB 模块文件</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="113"/>
        <source>cannot read file: %1</source>
        <translation>无法读取文件：%1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="129"/>
        <source>not a MIB: file is too short</source>
        <translation>不是 MIB：文件太短</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="130"/>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>不是 MIB：没有“DEFINITIONS ::= BEGIN”</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344"/>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>缺少“%1 DEFINITIONS ::= BEGIN”：这不是 MIB 模块。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346"/>
        <source>MODULE-NAME</source>
        <translation>模块名</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352"/>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>模块未终止：文件末尾缺少“END”。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359"/>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>引号字符串未闭合。其后的所有内容都会被当作文本解析。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391"/>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>未匹配的“}”：此处没有打开的花括号。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402"/>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>未匹配的“)”：此处没有打开的圆括号。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414"/>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>此“{”未闭合。常见原因是缺少 OID 赋值，或 DESCRIPTION 中有一个多余的花括号。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422"/>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>此“(”未闭合。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431"/>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>IMPORTS 子句缺少结尾的“;”。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442"/>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>从“%1”导入，但该模块不在 MIB 库中。请先导入它，否则该模块无法编译。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474"/>
        <location filename="../miblint.cpp" line="510"/>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>“%1”已在第 %2 行定义。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490"/>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>按照约定，对象名以小写字母开头。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530"/>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>此文件声明了 %1 个 MODULE-IDENTITY 子句；一个模块必须恰好有一个。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553"/>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>“%1”未在此模块中定义，也未导入。请将其加入 IMPORTS 子句，否则无法解析该 OID。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564"/>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>此 OID（{%1 %2}）已在第 %3 行分配。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE“%1”没有 SYNTAX 子句。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>OBJECT-TYPE“%1”没有 STATUS 子句。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE“%1”没有访问子句（SMIv2 中为 MAX-ACCESS，SMIv1 中为 ACCESS）。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659"/>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>“%1”不是访问值。请使用以下之一：not-accessible、accessible-for-notify、read-only、read-write、read-create。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670"/>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>“%1”不是 STATUS 值。请使用 current、deprecated 或 obsolete。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684"/>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>“}”前有尾随逗号。</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701"/>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>“END”之后有文本。此处内容会被编译器忽略。</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="52"/>
        <location filename="../bookmarks.cpp" line="341"/>
        <location filename="../bookmarks.cpp" line="365"/>
        <source>Bookmark This OID</source>
        <translation>将此 OID 添加为书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="56"/>
        <source>Bookmark name</source>
        <translation>书签名称</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="66"/>
        <source>Object identifier</source>
        <translation>对象标识符</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="74"/>
        <source>Agent profile</source>
        <translation>代理配置</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="86"/>
        <source>Bookmark</source>
        <translation>书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="91"/>
        <location filename="../pollpanel.cpp" line="210"/>
        <source>&amp;Name</source>
        <translation>名称(&amp;N)</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="92"/>
        <source>&amp;OID</source>
        <translation>OID(&amp;O)</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="93"/>
        <source>A&amp;gent</source>
        <translation>代理(&amp;G)</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133"/>
        <source>Manage Bookmarks</source>
        <translation>管理书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="137"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="139"/>
        <source>Agent</source>
        <translation>代理</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="147"/>
        <source>Bookmarks</source>
        <translation>书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="175"/>
        <source>&amp;Restore</source>
        <translation>还原(&amp;R)</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="176"/>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>在主窗口中选择此书签的代理和对象</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="179"/>
        <location filename="../pollpanel.cpp" line="186"/>
        <source>&amp;Remove</source>
        <translation>移除(&amp;R)</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="180"/>
        <source>Remove the selected bookmark from the list</source>
        <translation>从列表中移除所选书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="311"/>
        <source>No bookmarks yet</source>
        <translation>尚无书签</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="323"/>
        <source>%1 — agent %2</source>
        <translation>%1 — 代理 %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="326"/>
        <source>current</source>
        <translation>当前</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="342"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>OID 字段为空。请在 MIB 树或结果行中选择对象，或输入 OID，然后再次为其添加书签。</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12"/>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>OID 为空。请选择对象或输入 OID，然后再次为其添加书签。</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19"/>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 已在此代理下作为“%2”添加为书签。请移除该书签或选择其他代理。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="127"/>
        <source>Edit Poll</source>
        <translation>编辑轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="128"/>
        <source>Create Poll</source>
        <translation>创建轮询</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="132"/>
        <source>Poll name</source>
        <translation>轮询名称</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="138"/>
        <source>Poll interval in seconds</source>
        <translation>轮询间隔（秒）</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142"/>
        <source>Agents to poll</source>
        <translation>要轮询的代理</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="163"/>
        <source>Variables to poll</source>
        <translation>要轮询的变量</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172"/>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173"/>
        <source>Object identifier to add</source>
        <translation>要添加的对象标识符</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="181"/>
        <source>&amp;Add</source>
        <translation>添加(&amp;A)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="182"/>
        <source>Add &amp;Current</source>
        <translation>添加当前(&amp;C)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="183"/>
        <source>Add the OID the address bar currently shows</source>
        <translation>添加地址栏当前显示的 OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="189"/>
        <source>Start immediately</source>
        <translation>立即启动</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="379"/>
        <location filename="../pollpanel.cpp" line="199"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="211"/>
        <source>Inter&amp;val</source>
        <translation>间隔(&amp;V)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="212"/>
        <source>&amp;Agents</source>
        <translation>代理(&amp;A)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="213"/>
        <source>&amp;Variables</source>
        <translation>变量(&amp;V)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320"/>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>OID 字段为空。请先输入 OID 或在 MIB 树中选择一个对象。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303"/>
        <source>%1 is not numeric (%2). Polls can chart counters, gauges, integers and time ticks.</source>
        <translation>%1 不是数字（%2）。只有计数器、计量器、整数和时间刻度可以绘制图表。</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="328"/>
        <source>%1 is already in the variable list.</source>
        <translation>%1 已在变量列表中。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54"/>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>轮询名称为空。请为该轮询指定一个能说明其监视内容的名称。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61"/>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>名为“%1”的轮询已存在。请选择其他名称。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68"/>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>间隔必须介于 1 到 3600 秒之间。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83"/>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>该轮询没有代理。请至少添加一个代理配置文件。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86"/>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>该轮询没有变量。请至少添加一个 OID。</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97"/>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>变量列表中 %1（位于 %2）出现了两次。请删除重复项。</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="69"/>
        <location filename="../usmprofile.cpp" line="146"/>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>此处没有可用的操作系统凭据存储，因此 %1 会以明文形式留在磁盘上，仅可由你的用户账户读取。带有密钥环或钥匙串的机器会对其进行加密存储。</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="193"/>
        <source>The agent rejected the request</source>
        <translation>代理拒绝了请求</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="225"/>
        <location filename="../vbview.cpp" line="229"/>
        <source>The agent rejected the request: %1</source>
        <translation>代理拒绝了请求：%1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271"/>
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>SNMPv1 没有确认型通知；Inform 需要 v2c 或 v3。</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296"/>
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>企业 OID %1 不是点分数字格式。</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320"/>
        <source>The notification&apos;s mandatory varbinds could not be encoded.</source>
        <translation>通知的必需 varbind 无法编码。</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339"/>
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>varbind %1 = %2 无法编码。</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="92"/>
        <source>The USM user %1 could not be seeded into the engine&apos;s user table.</source>
        <translation>无法将 USM 用户 %1 预置到引擎的用户表中。</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="107"/>
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>无法打开到 %1 的发送会话：%2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="133"/>
        <source>the library refused the message: %1</source>
        <translation>库拒绝了该消息：%1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="305"/>
        <source>The TLS transport requires SNMPv3</source>
        <translation>TLS 传输需要 SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="315"/>
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>TLS 证书材料不存在（证书：%1，信任：%2）</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="325"/>
        <source>The TLS transport needs a security name</source>
        <translation>TLS 传输需要安全名称</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="345"/>
        <source>The TLS transport configuration could not be prepared</source>
        <translation>无法准备 TLS 传输配置</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="417"/>
        <source>No v3 user named %1 is seeded</source>
        <translation>未预置名为 %1 的 v3 用户</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="423"/>
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>此引擎无法满足 %1 的 v3 配置文件</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="486"/>
        <source>The session to %1 could not be opened: %2</source>
        <translation>无法打开到 %1 的会话：%2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="504"/>
        <source>The TLS session was not established.</source>
        <translation>TLS 会话未建立。</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="556"/>
        <location filename="../snmpengine_netsnmp.cpp" line="683"/>
        <source>The engine is not bound to a target</source>
        <translation>引擎未绑定到目标</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="563"/>
        <location filename="../snmpengine_netsnmp.cpp" line="690"/>
        <source>The request is not a command the engine can send</source>
        <translation>该请求不是引擎可以发送的命令</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="606"/>
        <source>Timeout: No Response from %1</source>
        <translation>超时：%1 无响应</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="829"/>
        <source>the boot counter entry is not a number</source>
        <translation>启动计数器条目不是数字</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="894"/>
        <source>the user file could not be opened</source>
        <translation>无法打开用户文件</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="972"/>
        <source>%1 user record(s) could not be seeded</source>
        <translation>无法预置 %1 条用户记录</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="773"/>
        <source>The trap receiver is not running</source>
        <translation>trap 接收器未运行</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="844"/>
        <source>the file could not be opened</source>
        <translation>无法打开该文件</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="167"/>
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>变量绑定 OID %1 不是点分数字形式。</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="230"/>
        <source>The varbind %1 does not carry a numeric OID value.</source>
        <translation>变量绑定 %1 未携带数值 OID 值。</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="247"/>
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>IP 地址变量绑定 %1 未包含四个八位组。</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="268"/>
        <source>The varbind %1 cannot be encoded.</source>
        <translation>变量绑定 %1 无法编码。</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="51"/>
        <source>Request %1: could not encode the v3 answer</source>
        <translation>请求 %1：无法对 v3 应答进行编码</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="161"/>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>请求 %1：无法解码的数据报，已丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="176"/>
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>请求 %1：已拒绝（不提供 v3 服务），已丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="187"/>
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>请求 %1：已拒绝（团体名错误），已丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="224"/>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>请求 %1：不支持的 PDU 类型 %2，已丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="349"/>
        <source>Request %1: could not encode the answer</source>
        <translation>请求 %1：无法对应答进行编码</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="363"/>
        <source>Request %1: dropped on purpose</source>
        <translation>请求 %1：有意丢弃</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="372"/>
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>请求 %1：%2 已应答（%3 个变量绑定）</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="211"/>
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>；低于 1024 的端口在 Linux 和 macOS 上需要管理员权限 -- 请在首选项中设置其他 Trap 端口，例如 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="215"/>
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>无法绑定 Trap 监听器 %1：%2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="246"/>
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>无法打开 Trap 监听器 %1：%2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="326"/>
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>没有来自 %1 的待确认通知需要应答。</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="84"/>
        <location filename="../querydetail.cpp" line="95"/>
        <source>Copy OID</source>
        <translation>复制 OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="85"/>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>将数字实例 OID 复制到剪贴板</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="93"/>
        <source>Copied</source>
        <translation>已复制</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="156"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="157"/>
        <source>Instance</source>
        <translation>实例</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="158"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="159"/>
        <source>Also defined by</source>
        <translation>还定义于</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="160"/>
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="161"/>
        <source>Base type</source>
        <translation>基本类型</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="162"/>
        <source>Access</source>
        <translation>访问权限</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="163"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="164"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="165"/>
        <source>Indexes</source>
        <translation>索引</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="166"/>
        <source>Units</source>
        <translation>单位</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="167"/>
        <source>Values</source>
        <translation>取值</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="168"/>
        <source>Reference</source>
        <translation>引用</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="174"/>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>此 OID 未由任何已加载的 MIB 模块定义。加载声明它的模块以查看其语法、访问权限和描述。</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="184"/>
        <location filename="../querydetail.cpp" line="217"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="193"/>
        <source>Show hex</source>
        <translation>显示十六进制</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="194"/>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>将代理发送的字节以十六进制转储显示，而不是显示渲染后的文本</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="219"/>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>此代理返回的值，采用其语法定义的形式</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="238"/>
        <source>Wire type</source>
        <translation>传输类型</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="242"/>
        <source>Description</source>
        <translation>描述</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261"/>
        <source>&amp;Get</source>
        <translation>获取(&amp;G)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="262"/>
        <source>Get &amp;Next</source>
        <translation>获取下一个(&amp;N)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="263"/>
        <source>&amp;Walk Subtree</source>
        <translation>遍历子树(&amp;W)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="264"/>
        <source>&amp;Table View</source>
        <translation>表视图(&amp;T)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="265"/>
        <source>S&amp;et…</source>
        <translation>设置(&amp;E)…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="268"/>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>读取树中的下一个实例（GETNEXT）</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="269"/>
        <source>Walk every instance at or below this object</source>
        <translation>遍历此对象处及以下的每个实例</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="270"/>
        <source>Open the MIB table this object belongs to</source>
        <translation>打开此对象所属的 MIB 表</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="271"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>打开可识别类型的值编辑器并发送 SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="273"/>
        <source>Copy &amp;Value</source>
        <translation>复制值(&amp;V)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="274"/>
        <source>Copy &amp;Row</source>
        <translation>复制行(&amp;R)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="275"/>
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="444"/>
        <source>(no MIB name)</source>
        <translation>(无 MIB 名称)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="458"/>
        <source>Unresolved object</source>
        <translation>未解析对象</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="499"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>派生自该列所属行的 INDEX 子句。</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="514"/>
        <source>%1 byte(s)</source>
        <translation>%1 字节</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="517"/>
        <source>%1 character(s)</source>
        <translation>%1 个字符</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="560"/>
        <source>This object is not part of a MIB table</source>
        <translation>此对象不属于 MIB 表</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="561"/>
        <source>Open the table this object belongs to</source>
        <translation>打开此对象所属的表</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="563"/>
        <source>%1 — Variable Binding</source>
        <translation>%1 — 变量绑定</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="695"/>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>已从 0x%2 中选择 %1 字节</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="616"/>
        <source>Add to Watches</source>
        <translation>添加到监视列表</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="267"/>
        <source>Read this exact instance again, refreshing its row without leaving the results</source>
        <translation>重新读取此确切实例，刷新其所在行而不离开结果</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="617"/>
        <source>Find in MIB tree</source>
        <translation>在 MIB 树中查找</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="94"/>
        <source>raw: </source>
        <translation>原始: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169"/>
        <source>Object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="171"/>
        <source>Type</source>
        <translation>类型</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="172"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="173"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="174"/>
        <source>Agent</source>
        <translation>代理</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="283"/>
        <location filename="../querymodels.cpp" line="314"/>
        <source>not available</source>
        <translation>不可用</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="292"/>
        <source>Column %1</source>
        <translation>列 %1</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="335"/>
        <source>Index instance %1</source>
        <translation>索引实例 %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="150"/>
        <source>Filter results by OID, name or value</source>
        <translation>按 OID、名称或值筛选结果</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="152"/>
        <source>Filter results</source>
        <translation>筛选结果</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="154"/>
        <source>Hide errors</source>
        <translation>隐藏错误</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="155"/>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>隐藏状态报告异常的行（No Such Object、No Such Instance）</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="158"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="159"/>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>将选中行复制为制表符分隔的文本 (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="161"/>
        <source>Copy all</source>
        <translation>全部复制</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="162"/>
        <source>Copy every visible row, with a header line</source>
        <translation>复制所有可见行，并包含表头行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="164"/>
        <source>Export CSV</source>
        <translation>导出 CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="165"/>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>将可见行写入 CSV 文件 (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="402"/>
        <source>Query results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="403"/>
        <source>Table view result</source>
        <translation>表视图结果</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="405"/>
        <source>No query has been run yet</source>
        <translation>尚未运行查询</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="774"/>
        <source>%1 of %2 rows</source>
        <translation>%1 / %2 行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>Export Query Results</source>
        <translation>导出查询结果</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="948"/>
        <source>CSV files (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="956"/>
        <location filename="../queryview.cpp" line="964"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="969"/>
        <source>Exported %1 rows to %2</source>
        <translation>已将 %1 行导出到 %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1042"/>
        <location filename="../queryview.cpp" line="1056"/>
        <source>Show Details…</source>
        <translation>显示详细信息…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1044"/>
        <source>Get</source>
        <translation>获取</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1045"/>
        <source>Get Next</source>
        <translation>获取下一项</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1046"/>
        <source>Walk Subtree</source>
        <translation>遍历子树</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1047"/>
        <source>Table View</source>
        <translation>表视图</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1049"/>
        <location filename="../queryview.cpp" line="1057"/>
        <source>Set…</source>
        <translation>设置…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1050"/>
        <location filename="../queryview.cpp" line="1058"/>
        <source>Add to Watches</source>
        <translation>添加到监视列表</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1070"/>
        <source>Copy Cell</source>
        <translation>复制单元格</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1071"/>
        <source>Copy Row</source>
        <translation>复制行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1073"/>
        <source>Copy All Rows</source>
        <translation>复制所有行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="167"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="171"/>
        <source>Rotate</source>
        <translation>旋转</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="168"/>
        <source>Refresh the current table</source>
        <translation>刷新当前表格</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="172"/>
        <source>Rotate the table by 90 degrees</source>
        <translation>将表格旋转 90 度</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1064"/>
        <source>Create Row…</source>
        <translation>创建行…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1065"/>
        <source>Delete Row…</source>
        <translation>删除行…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1124"/>
        <location filename="../queryview.cpp" line="1132"/>
        <location filename="../queryview.cpp" line="1138"/>
        <source>Create Row</source>
        <translation>创建行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1149"/>
        <source>Delete Row</source>
        <translation>删除行</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1125"/>
        <source>Row index instance (dotted numeric):</source>
        <translation>行索引实例（点分数字）：</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1133"/>
        <source>Invalid row index instance. Use dotted numeric arcs such as 7 or 1.2.</source>
        <translation>无效的行索引实例。请使用点分数字弧段，例如 7 或 1.2。</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1139"/>
        <source>Set %1 to createAndGo(4) for instance %2?</source>
        <translation>将 %1 设置为 createAndGo(4) 用于实例 %2？</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1150"/>
        <source>Set %1 to destroy(6) for instance %2?</source>
        <translation>将 %1 设置为 destroy(6) 用于实例 %2？</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="175"/>
        <source>Auto-refresh</source>
        <translation>自动刷新</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="176"/>
        <source>Refresh the table automatically while the Table View is open</source>
        <translation>表格视图打开时自动刷新表格</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="184"/>
        <source>Refresh interval</source>
        <translation>刷新间隔</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="185"/>
        <source>Seconds between automatic table refreshes</source>
        <translation>自动刷新表格之间的秒数</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="183"/>
        <source> s</source>
        <translation> 秒</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="1051"/>
        <location filename="../queryview.cpp" line="1059"/>
        <source>Find in MIB tree</source>
        <translation>在 MIB 树中查找</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16"/>
        <source>Replace Text</source>
        <translation>替换文本</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39"/>
        <source>R&amp;eplace:</source>
        <translation>替换(&amp;E):</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52"/>
        <source>&amp;Find:</source>
        <translation>查找(&amp;F):</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120"/>
        <source>&amp;Whole words only</source>
        <translation>仅全字匹配(&amp;W)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127"/>
        <source>Case &amp;sensitive</source>
        <translation>区分大小写(&amp;S)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134"/>
        <source>Search &amp;backward</source>
        <translation>向后搜索(&amp;B)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175"/>
        <source>&amp;Replace</source>
        <translation>替换(&amp;R)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165"/>
        <source>Find &amp;Next</source>
        <translation>查找下一个(&amp;N)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196"/>
        <source>Replace &amp;All</source>
        <translation>全部替换(&amp;A)</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186"/>
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
</context>
<context>
    <name>SnapshotCompareDialog</name>
    <message>
        <location filename="../snapshotdialog.cpp" line="72"/>
        <source>Device Snapshot Compare</source>
        <translation>比较设备快照</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Change</source>
        <translation>变更</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="78"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="83"/>
        <source>Open two snapshot files to compare.</source>
        <translation>打开两个快照文件进行比较。</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="85"/>
        <source>Open…</source>
        <translation>打开…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="86"/>
        <source>Export CSV…</source>
        <translation>导出 CSV…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="87"/>
        <source>Export HTML…</source>
        <translation>导出 HTML…</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="88"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="116"/>
        <source>Select Before Snapshot</source>
        <translation>选择之前的快照</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="121"/>
        <source>Select After Snapshot</source>
        <translation>选择之后的快照</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="117"/>
        <location filename="../snapshotdialog.cpp" line="122"/>
        <source>Snapshot JSON (*.json)</source>
        <translation>快照 JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="195"/>
        <source>%1 added, %2 removed, %3 changed, %4 unchanged</source>
        <translation>新增 %1，删除 %2，变更 %3，未变 %4</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>Save Comparison CSV</source>
        <translation>保存比较 CSV</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="204"/>
        <source>CSV files (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>Save Comparison HTML</source>
        <translation>保存比较 HTML</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="222"/>
        <source>HTML files (*.html)</source>
        <translation>HTML 文件 (*.html)</translation>
    </message>
    <message>
        <location filename="../snapshotdialog.cpp" line="212"/>
        <location filename="../snapshotdialog.cpp" line="230"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
</context>
<context>
    <name>SnmpB::NetSnmpEngine</name>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="542"/>
        <source>The session was closed before the request completed</source>
        <translation>请求完成前会话已关闭</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="164"/>
        <source>%1 is the display text of this type&apos;s DISPLAY-HINT (%2), not the octets to send. Type the value as hex with a 0x prefix (for example 0x00a1ff).</source>
        <translation>%1 是该类型 DISPLAY-HINT 的显示文本（%2），而不是要发送的字节。请以 0x 为前缀输入十六进制值（例如 0x00a1ff）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="99"/>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 超出此类型允许的范围（%2）。请输入两者之间的值，或输入一个命名值。%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104"/>
        <source> The type is %1.</source>
        <translation> 类型为 %1。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130"/>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 超过 TimeTicks 可承载的时长。该计数器以百分之一秒为单位，范围为 0 到 4294967295——约 497 天——因此无法设置更长的持续时间。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139"/>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>十六进制必须是 0x 后跟偶数长度的数字，例如 0x00a1ff。也接受纯文本，将按其 UTF-8 字节发送。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="270"/>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 不是此类型的命名值。命名值包括：%2。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="277"/>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 和 %2 表示不同的值。请只输入标签、只输入数字，或修正括号中的数字。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="311"/>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 不是此类型的命名值。命名值为：%2。也接受纯数字。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="325"/>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 不是非负数。计数器只递增：请输入 0 到 4294967295 之间的值。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="339"/>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>%1 不是整数。请输入数字，或输入形式为“标签 (数字)”的命名值。</translation>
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
        <translation>%1 不是 64 位计数器值。请输入 0 到 18446744073709551615 之间的数字。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="457"/>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>%1 不是持续时间。请输入本应用显示的格式（例如“14d 06:56:07.89”或“7.89”），或输入以百分之一秒为单位的原始值。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="576"/>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 过大。此表单接受的位编号最大为 1023，而 MIB 命名的位不会超过几十个；更长的值请以十六进制输入（例如 0x00a1ff）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589"/>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 不是此类型的位名称。命名位为：%2。也接受位编号和 0x 十六进制。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="634"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）；结果行的原始列正是这种形式。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="671"/>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 不是四个字节。IPv4 地址为四个字节：请以点分形式输入（192.0.2.10），或给出恰好四个十六进制字节（0x0a171713）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="684"/>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 不是 IPv4 地址。请以点分形式输入（例如 192.0.2.10）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="691"/>
        <source>This syntax cannot be set.</source>
        <translation>无法设置此语法。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="703"/>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>OID 为空。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="708"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0），最多 128 个弧段。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="718"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：弧段 %2 不是数字。请以点分数字形式输入（例如 1.3.6.1.2.1.1.5.0）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="727"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：弧段 %2 超出无符号子标识符的范围。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="735"/>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：在 %2 下，第二个弧段最多为 39（RFC 2578 第 3.5 节）。</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="741"/>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 不是 OBJECT IDENTIFIER 值：首个弧至多为 2（RFC 2578 第 3.5 节）。</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="114"/>
        <location filename="../snmpb.cpp" line="128"/>
        <source>Unable to drop root privileges: %1</source>
        <translation>无法放弃 root 权限：%1</translation>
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
        <translation>MIB 启动加载已完成，用时 %1 ms。日志选项卡会报告每次加载的时间花在何处（编译还是树构建）。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="589"/>
        <source>MIB Explorer</source>
        <translation>MIB 浏览器</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="622"/>
        <source>Query Results</source>
        <translation>查询结果</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="623"/>
        <source>Watches</source>
        <translation>监视项</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="624"/>
        <source>Polls</source>
        <translation>轮询</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="625"/>
        <source>Trap Receiver</source>
        <translation>Trap 接收器</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="626"/>
        <source>Log</source>
        <translation>日志</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="627"/>
        <source>Discovery</source>
        <translation>发现</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="628"/>
        <source>MIB Library</source>
        <translation>MIB 库</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="734"/>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>无法保存设置：%1 不可写。

SnmpB 退出时，配置文件、MIB 路径和窗口布局将丢失。请修复该目录的权限，或将 XDG_CONFIG_HOME 指向你有权使用的目录。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="804"/>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>要将界面语言切换为 %1 吗？应用程序将重新启动。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="865"/>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>书签关联的代理 “%1” 已不存在；当前选定的代理仍会继续使用。请重新添加配置文件或编辑书签。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="881"/>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>书签中的 OID %1 无法解析为已加载 MIB 模块中的对象。请加载其模块，或检查书签。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1179"/>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB 浏览器、MIB 编辑器和 Trap 接收器。&lt;/p&gt;&lt;p&gt;&lt;b&gt;版权&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt;（原作者）&lt;br&gt;项目主页：&lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;。原项目：&lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;，2004–2017。&lt;/p&gt;&lt;p&gt;&lt;b&gt;实现的标准&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901、RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414、RFC 3416–3418&lt;br&gt;USM 隐私 — AES，RFC 3826&lt;br&gt;USM 认证 — HMAC-SHA-2，RFC 7860&lt;br&gt;基于 TCP 的 SNMP — RFC 3430&lt;br&gt;基于 TLS 的 SNMP — RFC 6353（TSM，RFC 5591）&lt;br&gt;Engine ID 发现 — RFC 5343&lt;br&gt;SMIv1 — RFC 1155、RFC 1212、RFC 1215&lt;br&gt;SMIv2 — RFC 2578、RFC 2579、RFC 2580&lt;br&gt;&lt;small&gt;VACM（RFC 3415）是代理端的访问控制模型，管理应用程序不实现该模型。&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;使用以下组件构建&lt;/b&gt;&lt;br&gt;net-snmp %2（SNMP 引擎和 MIB 编译器）— &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;许可证&lt;/b&gt;&lt;br&gt;本程序是自由软件：您可以依据自由软件基金会发布的 GNU 通用公共许可证（第 2 版或您选择的任何更高版本）的条款重新分发和/或修改本程序。&lt;br&gt;本程序的发布是希望它有用，但不提供任何担保；甚至不提供适销性或特定用途适用性的默示担保。有关更多详细信息，请参阅 GNU 通用公共许可证：&lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;。&lt;/p&gt;&lt;p&gt;&lt;b&gt;源代码&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1245"/>
        <source>Build %1</source>
        <translation>构建 %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1247"/>
        <source>About SnmpB</source>
        <translation>关于 SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="479"/>
        <location filename="../snmpb.cpp" line="939"/>
        <location filename="../snmpb.cpp" line="949"/>
        <location filename="../snmpb.cpp" line="958"/>
        <source>Go to OID</source>
        <translation>转到 OID</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="480"/>
        <location filename="../snmpb.cpp" line="959"/>
        <source>No loaded MIB node matches OID %1. Load the module that defines it in Tools -&gt; MIB Library.</source>
        <translation>没有已加载的 MIB 节点与 OID %1 匹配。请在“工具”-&gt;“MIB 库”中加载定义该节点的模块。</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="940"/>
        <source>OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):</source>
        <translation>OID（点分数字，例如 1.3.6.1.2.1.1.5.0）：</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="164"/>
        <source>build %1</source>
        <translation>构建 %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="303"/>
        <location filename="../snmpb.cpp" line="320"/>
        <source>Device Snapshot</source>
        <translation>设备快照</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="311"/>
        <source>Save Device Snapshot</source>
        <translation>保存设备快照</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="312"/>
        <source>JSON files (*.json)</source>
        <translation>JSON 文件 (*.json)</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="321"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="325"/>
        <source>Snapshot saved to %1</source>
        <translation>快照已保存到 %1</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="55"/>
        <source>Poll graph</source>
        <translation>轮询图表</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="56"/>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>尚无样本。轮询运行后，图表将逐步填充。</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62"/>
        <source>%1 is not set.</source>
        <translation>%1 未设置。</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67"/>
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 必须是绝对路径：%2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74"/>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>%1 不得包含 &quot;..&quot;：%2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82"/>
        <source>%1 does not exist: %2</source>
        <translation>%1 不存在：%2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87"/>
        <source>%1 is not a directory: %2</source>
        <translation>%1 不是目录：%2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92"/>
        <source>%1 is not a file: %2</source>
        <translation>%1 不是文件：%2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114"/>
        <source>cannot read the certificate: %1</source>
        <translation>无法读取证书：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121"/>
        <source>not a PEM certificate: %1</source>
        <translation>不是 PEM 证书：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133"/>
        <source>cannot read the private key: %1</source>
        <translation>无法读取私钥：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="215"/>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>TLS 安全名为空。代理会根据客户端证书推导该名称，并据此检查访问控制。</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="222"/>
        <source>Unsupported minimum TLS version.</source>
        <translation>最低 TLS 版本不受支持。</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="259"/>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>私钥不属于该证书：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="267"/>
        <source>The client certificate is not valid yet: %1</source>
        <translation>客户端证书尚未生效：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="274"/>
        <source>The client certificate has expired: %1</source>
        <translation>客户端证书已过期：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="287"/>
        <source>Cannot allocate the trust store.</source>
        <translation>无法分配信任存储。</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="298"/>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>信任存储中没有可用的 CA 证书（若为目录，请运行 c_rehash）：%1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="313"/>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>固定指纹必须是 SHA-256 摘要（64 个十六进制数字）。</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="346"/>
        <source>Trap log (%1)</source>
        <translation>Trap 日志（%1）</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="795"/>
        <source>Export All Traps…</source>
        <translation>导出所有 Trap…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="796"/>
        <source>Export Selected Traps…</source>
        <translation>导出选中的 Trap…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="841"/>
        <source>Clear Log</source>
        <translation>清除日志</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1070"/>
        <location filename="../trap.cpp" line="1083"/>
        <location filename="../trap.cpp" line="1103"/>
        <location filename="../trap.cpp" line="1152"/>
        <source>Export traps</source>
        <translation>导出陷阱</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1071"/>
        <source>There is no trap to export.</source>
        <translation>没有可导出的陷阱。</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1075"/>
        <source>CSV file (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1076"/>
        <source>JSON file (*.json)</source>
        <translation>JSON 文件 (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="1104"/>
        <location filename="../trap.cpp" line="1153"/>
        <source>Cannot write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="803"/>
        <source>Acknowledge Selected</source>
        <translation>确认所选</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="804"/>
        <source>Unacknowledge Selected</source>
        <translation>取消确认所选</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="817"/>
        <source>Suppress This Notification Type</source>
        <translation>抑制此通知类型</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="818"/>
        <source>Suppress This Source</source>
        <translation>抑制此来源</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="824"/>
        <source>Clear Suppression Rules</source>
        <translation>清除抑制规则</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="826"/>
        <source>Delay Hook for This Notification…</source>
        <translation>为此通知延迟操作…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="830"/>
        <source>Cancel Delayed Hooks for This Notification Type</source>
        <translation>取消此通知类型的延迟操作</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="834"/>
        <source>Cancel Delayed Hooks for This Source</source>
        <translation>取消此来源的延迟操作</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="838"/>
        <source>Clear Delay and Cancellation Rules</source>
        <translation>清除延迟和取消规则</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="888"/>
        <source>Delay notification command</source>
        <translation>延迟通知命令</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="889"/>
        <source>Delay in milliseconds:</source>
        <translation>延迟（毫秒）：</translation>
    </message>
</context>
<context>
    <name>TrapHook</name>
    <message>
        <location filename="../traphook.cpp" line="216"/>
        <source>Could not start notification command: %1</source>
        <translation>无法启动通知命令：%1</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="199"/>
        <source>Notification command crashed.</source>
        <translation>通知命令已崩溃。</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="202"/>
        <source>Notification command exited with status %1.</source>
        <translation>通知命令已退出，状态为 %1。</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="141"/>
        <source>Notification command is empty or invalid.</source>
        <translation>通知命令为空或无效。</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="78"/>
        <source>Notification command queue is full; further notifications are dropped.</source>
        <translation>通知命令队列已满；后续通知将被丢弃。</translation>
    </message>
    <message>
        <location filename="../traphook.cpp" line="173"/>
        <source>Notification command timed out after %1 ms.</source>
        <translation>通知命令在 %1 毫秒后超时。</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="137"/>
        <location filename="../trap.cpp" line="171"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="142"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;单位：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="147"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;模块：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;企业：&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="181"/>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="188"/>
        <source>Community: %1</source>
        <translation>团体名：%1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="209"/>
        <source>Bindings (%1)</source>
        <translation>绑定 (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="81"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="85"/>
        <source>Major</source>
        <translation>严重</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="87"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="88"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="93"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="132"/>
        <source>Name:</source>
        <translation>名称：</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="154"/>
        <source>Reference:</source>
        <translation>引用：</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="162"/>
        <source>Description:</source>
        <translation>描述：</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="204"/>
        <source>Notification command suppressed by rule: %1</source>
        <translation>通知命令已被规则抑制：%1</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22"/>
        <source>SNMPv3 USM Profiles</source>
        <translation>SNMPv3 USM 配置文件</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72"/>
        <source>Security</source>
        <translation>安全</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101"/>
        <location filename="../usmprofile.ui" line="137"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="175"/>
        <source>Privacy Protocol</source>
        <translation>加密协议</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="186"/>
        <source>Authentication Password</source>
        <translation>认证密码</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="197"/>
        <source>Authentication Protocol</source>
        <translation>认证协议</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="208"/>
        <source>Privacy Password</source>
        <translation>加密密码</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="222"/>
        <source>User</source>
        <translation>用户</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="250"/>
        <source>Security User Name</source>
        <translation>安全用户名</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="663"/>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>口令短语短于 8 个八位组（RFC 3414 规定的最小值；按其 UTF-8 字节计算，非 ASCII 字符每个会占用不止一个字节）。</translation>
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
        <translation>新建 USM 配置文件(&amp;N)</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="186"/>
        <source>&amp;Delete USM profile</source>
        <translation>删除 USM 配置文件(&amp;D)</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="324"/>
        <source>USM users</source>
        <translation>USM 用户</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="333"/>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB 无法保存 USM 用户：无法访问操作系统的凭据存储，例如因为密钥环已锁定。未写入任何内容；磁盘上的用户保持不变。</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="480"/>
        <source>Actions</source>
        <translation>操作</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16"/>
        <source>Multiple Variable Bindings</source>
        <translation>多个变量绑定</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22"/>
        <source>Binding Operation</source>
        <translation>绑定操作</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106"/>
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123"/>
        <source>SNMP Operation</source>
        <translation>SNMP 操作</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28"/>
        <source>&amp;New</source>
        <translation>新建(&amp;N)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42"/>
        <source>&amp;Edit</source>
        <translation>编辑(&amp;E)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56"/>
        <source>&amp;Delete</source>
        <translation>删除(&amp;D)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67"/>
        <source>Delete A&amp;ll</source>
        <translation>全部删除(&amp;L)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81"/>
        <source>Move &amp;Up</source>
        <translation>上移(&amp;U)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95"/>
        <source>Move Do&amp;wn</source>
        <translation>下移(&amp;W)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="129"/>
        <source>&amp;Get</source>
        <translation>Get(&amp;G)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="140"/>
        <source>Get &amp;Next</source>
        <translation>GetNext(&amp;N)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="151"/>
        <source>Get &amp;Bulk</source>
        <translation>GetBulk(&amp;B)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="162"/>
        <source>&amp;Set</source>
        <translation>Set(&amp;S)</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="189"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199"/>
        <source>Syntax</source>
        <translation>语法</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="73"/>
        <location filename="../varbindsdialog.cpp" line="117"/>
        <source>New VarBind</source>
        <translation>新建 VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="151"/>
        <location filename="../varbindsdialog.cpp" line="157"/>
        <source>Edit VarBind</source>
        <translation>编辑 VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152"/>
        <source>Select a single variable binding</source>
        <translation>选择单个变量绑定</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49"/>
        <source>changed</source>
        <translation>已更改</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="83"/>
        <source>previous: %1</source>
        <translation>先前：%1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="119"/>
        <source>Object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="121"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="122"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="123"/>
        <source>Changed</source>
        <translation>已更改</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="31"/>
        <source>Add Current</source>
        <translation>添加当前项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32"/>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>固定地址栏中当前显示的 OID</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33"/>
        <source>Add watch</source>
        <translation>添加监视项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="35"/>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36"/>
        <source>Remove the selected watch (Delete)</source>
        <translation>移除选中的监视项（Delete）</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="37"/>
        <source>Remove watch</source>
        <translation>移除监视项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="41"/>
        <source>Query every watch against the currently selected agent</source>
        <translation>对当前选中的代理查询所有监视项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="42"/>
        <source>Refresh watches</source>
        <translation>刷新监视项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="65"/>
        <source>Watches</source>
        <translation>监视项</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="156"/>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>尚未固定任何监视项。请从地址栏添加。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="178"/>
        <source>%1 watches restored from the previous session.</source>
        <translation>已从上一会话恢复 %1 个监视项。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="187"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>OID 字段为空。请在 MIB 树中选择一个对象或结果行，或输入 OID，然后重新添加监视项。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="200"/>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 已固定。监视项对同一问题只回答一次。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="206"/>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>已固定 %1。按“刷新”进行查询。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="216"/>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>没有可刷新的内容。请先添加监视项。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="223"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>SNMP 会话尚未就绪。请查看“日志”选项卡中的启动消息，然后再次刷新。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="231"/>
        <source>Another SNMP operation is in progress; the watch refresh was skipped.</source>
        <translation>另一个 SNMP 操作正在进行；已跳过监视刷新。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="285"/>
        <source>%1 answered</source>
        <translation>%1 已响应</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="286"/>
        <source>%1 failed</source>
        <translation>%1 失败</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="287"/>
        <source>%1 changed</source>
        <translation>%1 已更改</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="289"/>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 未查询：请求失败，其余监视项将发往同一代理。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="291"/>
        <source>Refreshed %1 watches: %2.</source>
        <translation>已刷新 %1 个监视项：%2。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="292"/>
        <source>, </source>
        <translation>，</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="311"/>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>未选择监视项。请单击或用方向键移到某行，然后将其移除。</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="320"/>
        <source>Removed the watch for %1.</source>
        <translation>已移除 %1 的监视项。</translation>
    </message>
</context>
</TS>
