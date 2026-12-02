<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="fr_FR">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="+206" />
        <source>not listening</source>
        <translation>n'écoute pas</translation>
    </message>
    <message>
        <location line="+1" />
        <source>reception disabled: %1</source>
        <translation>réception désactivée : %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>listening on %1</source>
        <translation>écoute sur %1</translation>
    </message>
    <message>
        <location line="+35" />
        <location line="+1" />
        <source>Rejected</source>
        <translation>Rejeté</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unknown</source>
        <translation>Inconnu</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Notification rejected: %1</source>
        <translation>Notification rejetée : %1</translation>
    </message>
    <message>
        <location line="+32" />
        <source>the file has no entry for this installation</source>
        <translation>le fichier ne contient aucune entrée pour cette installation</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be opened</source>
        <translation>le fichier n'a pas pu être ouvert</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the stored engine ID is too long</source>
        <translation>l'engine ID stocké est trop long</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file is damaged</source>
        <translation>le fichier est endommagé</translation>
    </message>
    <message>
        <location line="+2" />
        <source>the file could not be created (is the directory writable?)</source>
        <translation>le fichier n'a pas pu être créé (le répertoire est-il accessible en écriture ?)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>the new file could not be moved into place</source>
        <translation>le nouveau fichier n'a pas pu être déplacé à sa place</translation>
    </message>
    <message>
        <location line="+2" />
        <source>status %1</source>
        <translation>état %1</translation>
    </message>
    <message>
        <location line="+82" />
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Le compteur de démarrage du moteur SNMPv3 n'a pas pu être lu depuis %1 :
%2.

Les requêtes SNMPv3 fonctionnent toujours ; le compteur repart de zéro, donc un agent qui se souvient de ce client peut répondre NotInTimeWindow jusqu'à ce qu'il soit réappris.</translation>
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
        <translation>Le compteur de démarrage du moteur SNMPv3 n'a pas pu être écrit dans %1 :
%2.

Corrigez les permissions de ce répertoire. Sans le compteur, un agent peut rejeter les requêtes de ce client comme des rejeux après un redémarrage.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Le modèle de traitement des messages SNMPv3 n'a pas pu être créé : %1.

SNMPv1 et v2c ne sont pas affectés ; les requêtes SNMPv3 échoueront jusqu'à ce que ce soit corrigé.</translation>
    </message>
    <message>
        <location line="+254" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La session SNMP n'est pas prête. Vérifiez le message de démarrage dans l'onglet Journal.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The OID of this request is not valid: %1</source>
        <translation>L'OID de cette requête n'est pas valide : %1</translation>
    </message>
    <message>
        <location line="+25" />
        <source>The TLS profile "%1" requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Le profil TLS « %1 » nécessite SNMPv3 (TSM). Sélectionnez SNMPv3 pour cet agent.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Invalid address or DNS name: %1</source>
        <translation>Adresse ou nom DNS non valide : %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The TLS settings of profile "%1" cannot be used: %2</source>
        <translation>Les paramètres TLS du profil « %1 » ne peuvent pas être utilisés : %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Could not establish the TLS context of profile "%1": %2</source>
        <translation>Impossible d'établir le contexte TLS du profil « %1 » : %2</translation>
    </message>
    <message>
        <location line="+65" />
        <source>Could not send the %1 request: %2</source>
        <translation>Impossible d'envoyer la requête %1 : %2</translation>
    </message>
    <message>
        <location line="+33" />
        <location line="+1410" />
        <location line="+178" />
        <source>Query started</source>
        <translation>Interrogation démarrée</translation>
    </message>
    <message>
        <location line="-1571" />
        <location line="+1411" />
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Terminé : 1 requête, 1 objet — un seul objet sans rien en dessous, donc GET a été utilisé.</translation>
    </message>
    <message>
        <location line="-1348" />
        <location line="+1023" />
        <source>The response contained no variable bindings</source>
        <translation>La réponse ne contenait aucune liaison de variables</translation>
    </message>
    <message>
        <location line="-975" />
        <location line="+1112" />
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>OID non croissant : le walk s'est arrêté à %1</translation>
    </message>
    <message>
        <location line="-1102" />
        <location line="+1149" />
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Arrêt après %1 requête(s), %2 objet(s)</translation>
    </message>
    <message>
        <location line="-1147" />
        <location line="+1149" />
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Terminé : %1 requête(s), %2 objet(s)</translation>
    </message>
    <message>
        <location line="-985" />
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agent à %1:%2 n'a pas répondu à la requête d'engine ID RFC 5343 :
%3

Soit la connexion TLS ne s'est jamais établie, soit elle s'est établie et l'agent ne répond pas à snmpEngineID.0. Vérifiez que l'agent prend en charge TLS sur ce port et qu'il fait confiance à ce certificat client ; si ces deux conditions sont remplies, saisissez l'engine ID de l'agent dans le champ de contexte SNMPv3 du profil.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation>La connexion TLS à %1:%2 a échoué avant l'échange d'engine ID :
%3

Vérifiez que l'agent accepte TLS sur ce port et qu'il fait confiance à ce certificat client.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>The agent's engine ID reply contained no varbind.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>La réponse de l'agent à la requête d'engine ID ne contenait aucun varbind.

Saisissez l'engine ID de l'agent dans le champ de contexte SNMPv3 du profil.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The agent answered the engine ID request with %1.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agent a répondu à la requête d'engine ID avec %1.

Saisissez l'engine ID de l'agent dans le champ de contexte SNMPv3 du profil.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent returned an empty engine ID.

Enter the agent's engine ID in the profile's SNMPv3 context field.</source>
        <translation>L'agent a renvoyé un engine ID vide.

Saisissez l'engine ID de l'agent dans le champ de contexte SNMPv3 du profil.</translation>
    </message>
    <message>
        <location line="+161" />
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>La requête n'a pas été construite : le profil d'agent actuel ne peut pas être utilisé (voir le message qui vient d'être affiché).</translation>
    </message>
    <message>
        <location line="+24" />
        <source>The agent profile "%1" no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Le profil d'agent « %1 » n'existe plus. Ajoutez-le de nouveau ou retirez cette série de l'interrogation.</translation>
    </message>
    <message>
        <location line="+49" />
        <source>The agent did not answer: %1</source>
        <translation>L'agent n'a pas répondu : %1</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent refused the request: %1</source>
        <translation>L'agent a refusé la requête : %1</translation>
    </message>
    <message>
        <location line="+14" />
        <source>End of MIB View</source>
        <translation>Fin de la vue MIB</translation>
    </message>
    <message>
        <location line="+208" />
        <source>INFORM not answered: %1</source>
        <translation>INFORM sans réponse : %1</translation>
    </message>
    <message>
        <location line="+1295" />
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Arrêt après %1 requête(s), %2 ligne(s)</translation>
    </message>
    <message>
        <location line="-1195" />
        <location line="+12" />
        <location line="+17" />
        <source>Loading %1…</source>
        <translation>Chargement de %1…</translation>
    </message>
    <message>
        <location line="+116" />
        <location line="+754" />
        <source>Transport error: %1</source>
        <translation>Erreur de transport : %1</translation>
    </message>
    <message>
        <location line="-645" />
        <source>nothing at or below %1; the agent's next object is %2</source>
        <translation>aucun objet à %1 ni en dessous ; l'objet suivant de l'agent est %2</translation>
    </message>
    <message>
        <location line="+32" />
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — %1 est le nœud d'un scalaire ; son instance est %1.0</translation>
    </message>
    <message>
        <location line="+4" />
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — %1 est un nœud %2, pas une instance ; utilisez Get Next, Bulk ou Walk pour atteindre les instances situées en dessous</translation>
    </message>
    <message>
        <location line="+5" />
        <source>table</source>
        <translation>Table</translation>
    </message>
    <message>
        <location line="+2" />
        <source>table column</source>
        <translation>colonne de table</translation>
    </message>
    <message>
        <location line="+1" />
        <source>group</source>
        <translation>groupe</translation>
    </message>
    <message>
        <location line="+69" />
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Terminé : 0 objet(s) : l'agent n'a renvoyé aucun objet à %1 ni en dessous.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Finished: 0 object(s): %1.</source>
        <translation>Terminé : 0 objet(s) : %1.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, %1 OID(s) en double fusionné(s)</translation>
    </message>
    <message>
        <location line="+85" />
        <source>Set finished: %1 object(s)</source>
        <translation>Set terminé : %1 objet(s)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set failed: %1</source>
        <translation>Échec du Set : %1</translation>
    </message>
    <message>
        <location line="+205" />
        <source>Set started</source>
        <translation>Set démarré</translation>
    </message>
    <message>
        <location line="+136" />
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Abandon : la sélection n'est pas une table ni une ligne</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Aborting: the table has no row</source>
        <translation>Abandon : la table ne contient aucune ligne</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Instance</source>
        <translation>Instance</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Collecting table objects…</source>
        <translation>Collecte des objets de table…</translation>
    </message>
    <message>
        <location line="+131" />
        <source>Could not read the table: could not send the first row request</source>
        <translation>Impossible de lire la table : impossible d'envoyer la première requête de ligne</translation>
    </message>
    <message>
        <location line="+36" />
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>OID non croissant : l'agent a de nouveau renvoyé %1</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Could not read the table: could not send a row request</source>
        <translation>Impossible de lire la table : impossible d'envoyer une requête de ligne</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+83" />
        <source>Could not read the table: could not send a cell request</source>
        <translation>Impossible de lire la table : impossible d'envoyer une requête de cellule</translation>
    </message>
    <message>
        <location line="-52" />
        <location line="+30" />
        <source>not available</source>
        <translation>non disponible</translation>
    </message>
    <message>
        <location line="-45" />
        <source>Could not read the table: %1</source>
        <translation>Impossible de lire la table : %1</translation>
    </message>
    <message>
        <location line="-962" />
        <location line="+760" />
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Délai d'attente dépassé : aucune réponse de %1 après %2s x %3 tentatives</translation>
    </message>
    <message>
        <location line="-740" />
        <location line="+751" />
        <source>No response received: %1</source>
        <translation>Aucune réponse reçue : %1</translation>
    </message>
    <message>
        <location line="+283" />
        <source>Could not read the table: could not send the next row request</source>
        <translation>Impossible de lire la table : impossible d'envoyer la requête de ligne suivante</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Finished: %1 row(s)</source>
        <translation>Terminé : %1 ligne(s)</translation>
    </message>
    <message>
        <location line="+67" />
        <source>Select the table instance to query</source>
        <translation>Sélectionnez l'instance de table à interroger</translation>
    </message>
    <message>
        <location line="+112" />
        <source>Type the table instance to query</source>
        <translation>Saisissez l'instance de table à interroger</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Type an Instance</source>
        <translation>Saisir une instance</translation>
    </message>
    <message>
        <location line="-1689" />
        <location line="+581" />
        <location line="+190" />
        <source>No Such Object</source>
        <translation>Objet inexistant</translation>
    </message>
    <message>
        <location line="-768" />
        <location line="+580" />
        <location line="+190" />
        <source>No Such Instance</source>
        <translation>Instance inexistante</translation>
    </message>
    <message>
        <location line="+804" />
        <source>Select Instance</source>
        <translation>Sélectionner une instance</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="+94" />
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Target SNMP Agent</source>
        <translation>Agent SNMP cible</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Address/hostname</source>
        <translation>Adresse/nom d'hôte</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Agent Port</source>
        <translation>Port de l'agent</translation>
    </message>
    <message>
        <location line="+49" />
        <source>Timeout and Retries</source>
        <translation>Délai d'attente et tentatives</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Timeout (sec)</source>
        <translation>Délai d'attente (s)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Retries</source>
        <translation>Tentatives</translation>
    </message>
    <message>
        <location line="+40" />
        <source>Select the SNMP version to use</source>
        <translation>Sélectionnez la version SNMP à utiliser</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Supported SNMP Version</source>
        <translation>Version SNMP prise en charge</translation>
    </message>
    <message>
        <location line="+118" />
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Les chaînes de communauté propres à SNMPv1/v2c peuvent être saisies ici</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Communautés</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Read community</source>
        <translation>Communauté de lecture</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Write community</source>
        <translation>Communauté d'écriture</translation>
    </message>
    <message>
        <location line="-457" />
        <source>SNMP Agent Profiles</source>
        <translation>Profils d'agent SNMP</translation>
    </message>
    <message>
        <location line="+171" />
        <source>Transport</source>
        <translation>Transport</translation>
    </message>
    <message>
        <location line="+3" />
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>UDP est la valeur par défaut de SNMP. TCP correspond à la RFC 3430, pour les agents qui n'acceptent pas les datagrammes (ou qu'un pare-feu ne laisse passer que sous forme de flux).</translation>
    </message>
    <message>
        <location line="+10" />
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) ou TLS sur TCP (RFC 6353). TLS nécessite SNMPv3 avec le Transport Security Model (TSM) ; les champs d'utilisateur USM ne s'appliquent pas.</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés générales&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+124" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+55" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés GETBULK&lt;/span&gt;</translation>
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
        <translation>Répétitions max</translation>
    </message>
    <message>
        <location line="+42" />
        <source>SNMPv3 context</source>
        <translation>Contexte SNMPv3</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Context Name</source>
        <translation>Nom du contexte</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Context Engine ID</source>
        <translation>Engine ID du contexte</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMPv3 user (USM)</source>
        <translation>Utilisateur SNMPv3 (USM)</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Security Level</source>
        <translation>Niveau de sécurité</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Security Name</source>
        <translation>Nom de sécurité</translation>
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
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+42" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>TLS est SNMPv3 avec le Transport Security Model (RFC 5591) : le certificat prouve l'identité, aucun utilisateur USM n'est donc utilisé. Le nom de sécurité ci-dessous doit correspondre à celui que l'agent dérive de ce certificat client (net-snmp : certSecName ; SNMP4J : le mappage du certificat). Les chemins doivent être absolus.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Client certificate</source>
        <translation>Certificat client</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Certificate (PEM)</source>
        <translation>Certificat (PEM)</translation>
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
        <translation>Clé privée (PEM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Key passphrase</source>
        <translation>Phrase secrète de la clé</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Trust store (CA)</source>
        <translation>Magasin de confiance (CA)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Security name (TSM)</source>
        <translation>Nom de sécurité (TSM)</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Server verification</source>
        <translation>Vérification du serveur</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Expected server identity</source>
        <translation>Identité attendue du serveur</translation>
    </message>
    <message>
        <location line="+10" />
        <source>profile address when empty</source>
        <translation>adresse du profil si vide</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Minimum TLS version</source>
        <translation>Version TLS minimale</translation>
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
        <translation>Vérifier l'identité du certificat du serveur</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Empreinte SHA-256 épinglée</translation>
    </message>
    <message>
        <location line="+10" />
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>facultatif ; AA:BB:… ou 64 chiffres hexadécimaux</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="+1066" />
        <location line="+25" />
        <location line="+33" />
        <source>SnmpB error</source>
        <translation>Erreur SnmpB</translation>
    </message>
    <message>
        <location line="-57" />
        <location line="+25" />
        <location line="+33" />
        <source>At least one protocol must be selected
</source>
        <translation>Au moins un protocole doit être sélectionné
</translation>
    </message>
    <message>
        <location line="+298" />
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>La communauté ne doit pas être vide (la RFC 3584 la limite à 1..255 octets).</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The community is longer than 255 bytes on the wire (RFC 3584's bound; non-ASCII characters count more than one byte each).</source>
        <translation>La communauté dépasse 255 octets sur le réseau (limite de la RFC 3584 ; les caractères non ASCII comptent pour plus d'un octet chacun).</translation>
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
        <translation>L'engine ID de contexte doit comporter un nombre pair de chiffres hexadécimaux (par exemple 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>L'engine ID de contexte se décode en %1 octets, mais la RFC 3411 limite snmpEngineID à 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location line="-1362" />
        <source>&amp;New agent profile</source>
        <translation>&amp;Nouveau profil d'agent</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Supprimer le profil d'agent</translation>
    </message>
    <message>
        <location line="+27" />
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Adresse IP, adresse IPv6 littérale ([::1]) ou nom DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <location line="+207" />
        <source>agent profiles</source>
        <translation>profils d'agent</translation>
    </message>
    <message>
        <location line="+10" />
        <source>SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>SnmpB n'a pas pu enregistrer les profils d'agent : le magasin d'identifiants du système d'exploitation est inaccessible, par exemple parce que le trousseau de clés est verrouillé. Rien n'a été écrit ; les profils sur le disque sont inchangés.</translation>
    </message>
    <message>
        <location line="+63" />
        <source>Agent profile</source>
        <translation>Profil d'agent</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS profile</source>
        <translation>Profil TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+490" />
        <source>Profile "%1" cannot be used yet:

%2</source>
        <translation>Le profil « %1 » n'est pas encore utilisable :

%2</translation>
    </message>
    <message>
        <location line="-266" />
        <source>Select the TLS client certificate</source>
        <translation>Sélectionner le certificat client TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Fichiers PEM (*.pem *.crt *.cer);;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS client private key</source>
        <translation>Sélectionner la clé privée client TLS</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Fichiers PEM (*.pem *.key);;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Sélectionner le magasin de confiance TLS (un fichier CA ou saisir un répertoire)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Fichiers PEM (*.pem *.crt);;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Actions</source>
        <translation>Actions</translation>
    </message>
    <message>
        <location line="+232" />
        <source>(unnamed profile)</source>
        <translation>(profil sans nom)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Profile "%1" has an invalid port "%2".

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Le profil « %1 » a un port non valide « %2 ».

Un port est un nombre compris entre 1 et 65535 : SNMP utilise 161 pour les requêtes et 162 pour les notifications.</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="+105" />
        <source>Expand</source>
        <translation>Développer</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Collapse</source>
        <translation>Réduire</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find</source>
        <translation>Rechercher</translation>
    </message>
    <message>
        <location line="+309" />
        <source>Operations</source>
        <translation>Opérations</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="+127" />
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Ajouter des agents à la liste des profils</translation>
    </message>
    <message>
        <location line="+480" />
        <source>Actions</source>
        <translation>Actions</translation>
    </message>
    <message>
        <location line="+79" />
        <source>Agent profile</source>
        <translation>Profil d'agent</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Sélectionnez un profil d'agent valide avant de lancer une découverte</translation>
    </message>
    <message>
        <location line="+31" />
        <source>"From" address</source>
        <translation>Adresse « de début »</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+11" />
        <source>Invalid Address: %1</source>
        <translation>Adresse non valide : %1</translation>
    </message>
    <message>
        <location line="-1" />
        <source>"To" address</source>
        <translation>Adresse « de fin »</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IP version mismatch</source>
        <translation>Incompatibilité de version IP</translation>
    </message>
    <message>
        <location line="+1" />
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Incompatibilité de version d'adresse IP : %1 -&gt; %2</translation>
    </message>
    <message>
        <location line="+15" />
        <location line="+29" />
        <source>IP transport</source>
        <translation>Transport IP</translation>
    </message>
    <message>
        <location line="-28" />
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Adresse IPv4 spécifiée, mais le transport est indisponible (voir menu Options-&gt;Préférences-&gt;Transport)</translation>
    </message>
    <message>
        <location line="+14" />
        <location line="+31" />
        <source>Invalid address range</source>
        <translation>Plage d'adresses non valide</translation>
    </message>
    <message>
        <location line="-30" />
        <source>'To address' must be greater than 'From address'</source>
        <translation>L'« adresse de fin » doit être supérieure à l'« adresse de début »</translation>
    </message>
    <message>
        <location line="+14" />
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Adresse IPv6 spécifiée, mais le transport est indisponible (voir menu Options-&gt;Préférences-&gt;Transport)</translation>
    </message>
    <message>
        <location line="+17" />
        <source>'To address' must be greater than 'From address' with a range no larger than 2^64 addresses</source>
        <translation>L'« adresse de fin » doit être supérieure à l'« adresse de début », avec une plage ne dépassant pas 2^64 adresses</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Transport</source>
        <translation>Transport</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unsupported transport type</source>
        <translation>Type de transport non pris en charge</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="+16" />
        <source>Find Text</source>
        <translation>Rechercher du texte</translation>
    </message>
    <message>
        <location line="+38" />
        <source>F&amp;ind:</source>
        <translation>&amp;Rechercher :</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Options</source>
        <translation>Options</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Mots entiers uniquement</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>Respecter la &amp;casse</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Rechercher en &amp;arrière</translation>
    </message>
    <message>
        <location line="+54" />
        <source>&amp;Find Next</source>
        <translation>&amp;Rechercher suivant</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Fermer</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="+16" />
        <source>Go to Line</source>
        <translation>Aller à la ligne</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Line:</source>
        <translation>&amp;Ligne :</translation>
    </message>
    <message>
        <location line="+75" />
        <source>&amp;Go to</source>
        <translation>&amp;Aller à</translation>
    </message>
    <message>
        <location line="-12" />
        <source>&amp;Cancel</source>
        <translation>&amp;Annuler</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="+34" />
        <source>Getting started</source>
        <translation>Premiers pas</translation>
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
        <translation>Comment faire</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <location line="+1" />
        <source>Reference</source>
        <translation>Référence</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Troubleshooting</source>
        <translation>Dépannage</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Terminology</source>
        <translation>Terminologie</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="+1356"/>
        <source>&amp;Settings</source>
        <translation>&amp;Paramètres</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="+114" />
        <source>Remote SNMP Agent</source>
        <translation>Agent SNMP distant</translation>
    </message>
    <message>
        <location line="+181" />
        <source>Query Results</source>
        <translation>Résultats de la requête</translation>
    </message>
    <message>
        <location line="+147" />
        <source>Verification log</source>
        <translation>Journal de vérification</translation>
    </message>
    <message>
        <location line="+29" />
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Découverte</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Options</source>
        <translation>Options</translation>
    </message>
    <message>
        <location line="+21" />
        <source>secs.</source>
        <extracomment>abbreviated "seconds"</extracomment>
        <translation>s.</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Use probe packet for SNMPv3</source>
        <translation>Utiliser le paquet de sonde pour SNMPv3</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Use settings from SNMP Agent profile</source>
        <translation>Utiliser les paramètres du profil d’agent SNMP</translation>
    </message>
    <message>
        <location line="+98" />
        <source>Scan range</source>
        <translation>Plage d’analyse</translation>
    </message>
    <message>
        <location line="+75" />
        <source>To address</source>
        <translation>Adresse de fin</translation>
    </message>
    <message>
        <location line="+11" />
        <source>From address</source>
        <translation>Adresse de début</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Local subnet(s)</source>
        <translation>Sous-réseaux locaux</translation>
    </message>
    <message>
        <location line="+17" />
        <source>IP networks</source>
        <translation>Réseaux IP</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Address/Port</source>
        <translation>Adresse/Port</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Protocol</source>
        <translation>Protocole</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Contact Person</source>
        <translation>Personne à contacter</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Location</source>
        <translation>Emplacement du système</translation>
    </message>
    <message>
        <location line="+5" />
        <source>System Description</source>
        <translation>Description du système</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Abort</source>
        <translation>Abandonner</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Scan</source>
        <translation>Analyser</translation>
    </message>
    <message>
        <location line="-852" />
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Navigateur MIB SNMP</translation>
    </message>
    <message>
        <location line="-7" />
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Navigateur MIB SNMP</translation>
    </message>
    <message>
        <location line="+39" />
        <location line="+151" />
        <source>MIB tree</source>
        <translation>Arborescence MIB</translation>
    </message>
    <message>
        <location line="-33" />
        <location line="+3" />
        <source>SNMP agent settings</source>
        <translation>Paramètres de l’agent SNMP</translation>
    </message>
    <message>
        <location line="+73" />
        <source>Object details</source>
        <translation>Détails de l’objet</translation>
    </message>
    <message>
        <location line="+54" />
        <source>MIB Editor</source>
        <translation>Éditeur MIB</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Loaded MIB module</source>
        <translation>Module MIB chargé</translation>
    </message>
    <message>
        <location line="+175" />
        <source>Timeout per protocol version</source>
        <translation>Délai d’attente par version du protocole</translation>
    </message>
    <message>
        <location line="+95" />
        <location line="+3" />
        <source>Discovery agent settings</source>
        <translation>Paramètres de l’agent de découverte</translation>
    </message>
    <message>
        <location line="+207" />
        <source>Uptime</source>
        <translation>Durée de fonctionnement</translation>
    </message>
    <message>
        <location line="+74" />
        <source>Trap Receiver</source>
        <translation>Récepteur de traps</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Trap log</source>
        <translation>Journal des traps</translation>
    </message>
    <message>
        <location line="+21" />
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Date</source>
        <translation>Date</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Time</source>
        <translation>Heure</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Timestamp</source>
        <translation>Horodatage</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Notification Type</source>
        <translation>Type de notification</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Message Type</source>
        <translation>Type de message</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Address</source>
        <translation>Adresse de l’agent</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Agent Port</source>
        <translation>Port de l’agent</translation>
    </message>
    <message>
        <location line="+330" />
        <source>&amp;Bookmarks</source>
        <translation>&amp;Signets</translation>
    </message>
    <message>
        <location line="+7" />
        <location line="+279" />
        <source>Po&amp;lls</source>
        <translation>Sonda&amp;ges</translation>
    </message>
    <message>
        <location line="-229" />
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Nouveau module MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Ouvrir un module MIB…</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&amp;Save</source>
        <translation>&amp;Enregistrer</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Save &amp;As…</source>
        <translation>Enregistrer &amp;sous…</translation>
    </message>
    <message>
        <location line="+60" />
        <source>&amp;About SnmpB</source>
        <translation>À &amp;propos de SnmpB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Recharger l’index MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Relire les chemins de recherche MIB et reconstruire l’arborescence MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Importer des MIB…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Copier les fichiers MIB du fournisseur dans la bibliothèque et les charger</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Library</source>
        <translation>&amp;Bibliothèque MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>List every indexed MIB module</source>
        <translation>Lister tous les modules MIB indexés</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Check Syntax</source>
        <translation>&amp;Vérifier la syntaxe</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Run the structural checks and list every finding</source>
        <translation>Exécuter les contrôles structurels et lister chaque anomalie</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Format Document</source>
        <translation>&amp;Formater le document</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Réindenter le module selon la présentation des RFC</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Vérifier la syntaxe MIB</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Extraire un module MIB d’un RFC…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Profils d’agent…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;MIB Tree</source>
        <translation>&amp;Arborescence MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB M&amp;odules</source>
        <translation>M&amp;odules MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>MIB &amp;Editor</source>
        <translation>&amp;Éditeur MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Discovery</source>
        <translation>&amp;Découverte</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Trap &amp;Receiver</source>
        <translation>Récepteur de &amp;traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Log</source>
        <translation>&amp;Journal</translation>
    </message>
    <message>
        <location line="+35" />
        <source>E&amp;xpand All</source>
        <translation>Tout &amp;développer</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Collapse All</source>
        <translation>Tout &amp;réduire</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Raccourcis clavier</translation>
    </message>
    <message>
        <location line="+10" />
        <source>About &amp;Qt</source>
        <translation>À &amp;propos de Qt</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>"USM Profiles" are just accounts, username-password pairs</extracomment>
        <translation>Profils &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>SNMP &amp;Test Agent…</source>
        <translation>Agent de &amp;test SNMP…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Trap Receiver</source>
        <translation>&amp;Récepteur de traps</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Preferences…</source>
        <translation>&amp;Préférences…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Go to Line…</source>
        <translation>&amp;Aller à la ligne…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Find in &amp;Results…</source>
        <translation>Rechercher dans les &amp;résultats…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find in Results</source>
        <translation>Rechercher dans les résultats</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location line="+9" />
        <source>&amp;Find…</source>
        <translation>&amp;Rechercher…</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;Replace…</source>
        <translation>&amp;Remplacer…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Find &amp;Next</source>
        <translation>Rechercher le &amp;suivant</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Find Next</source>
        <translation>Rechercher le suivant</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Liaisons de variables multiples…</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Stop Walk</source>
        <translation>&amp;Arrêter le parcours</translation>
    </message>
    <message>
        <location line="-717" />
        <source>Trap content</source>
        <translation>Contenu du trap</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Trap info</source>
        <translation>Informations sur le trap</translation>
    </message>
    <message>
        <location line="+36" />
        <source>Log</source>
        <translation>Journal</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Enable SNMP stack logging</source>
        <translation>Activer la journalisation de la pile SNMP</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Logging levels</source>
        <translation>Niveaux de journalisation</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error</source>
        <translation>Erreur</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Warning</source>
        <translation>Avertissement</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Event</source>
        <translation>Événement</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Debug</source>
        <translation>Débogage</translation>
    </message>
    <message>
        <location line="+48" />
        <source>&amp;Edit</source>
        <translation>&amp;Édition</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&amp;View</source>
        <translation>&amp;Affichage</translation>
    </message>
    <message>
        <location line="+17" />
        <source>&amp;Operations</source>
        <translation>&amp;Opérations</translation>
    </message>
    <message>
        <location line="+30" />
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Help</source>
        <translation>&amp;Aide</translation>
    </message>
    <message>
        <location line="-44" />
        <source>&amp;Tools</source>
        <translation>&amp;Outils</translation>
    </message>
    <message>
        <location line="-43" />
        <source>&amp;File</source>
        <translation>&amp;Fichier</translation>
    </message>
    <message>
        <location line="+114" />
        <source>New</source>
        <translation>Nouveau</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Open</source>
        <translation>Ouvrir</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save</source>
        <translation>Enregistrer</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Save As</source>
        <translation>Enregistrer sous</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xport Traps…</source>
        <translation>E&amp;xporter les traps…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Traps</source>
        <translation>Exporter les traps</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Export &amp;Query Results…</source>
        <translation>Exporter les &amp;résultats de requête…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Export Query Results</source>
        <translation>Exporter les résultats de requête</translation>
    </message>
    <message>
        <location line="+12" />
        <source>E&amp;xit</source>
        <translation>&amp;Quitter</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Exit</source>
        <translation>Quitter</translation>
    </message>
    <message>
        <location line="+15" />
        <source>About</source>
        <translation>À propos</translation>
    </message>
    <message>
        <location line="+106" />
        <source>&amp;Watches</source>
        <translation>&amp;Surveillance</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Ajouter cet OID aux favoris…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Gérer les favoris…</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&amp;Create Poll…</source>
        <translation>&amp;Créer une interrogation…</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Gérer les interrogations…</translation>
    </message>
    <message>
        <location line="+20" />
        <source>&amp;Manual</source>
        <translation>&amp;Manuel</translation>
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
        <translation>Rechercher le suivant</translation>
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
        <translation>&amp;Langue</translation>
    </message>
    <message>
        <source>English</source>
        <translation>Anglais</translation>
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
        <translation>Écouter les &amp;traps</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="+135" />
        <source>SnmpB Manual</source>
        <translation>Manuel de SnmpB</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Back</source>
        <translation>Retour</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Go back one page</source>
        <translation>Revenir en arrière d'une page</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Forward</source>
        <translation>Avancer</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Go forward one page</source>
        <translation>Avancer d'une page</translation>
    </message>
    <message>
        <location line="+60" />
        <source>Contents</source>
        <translation>Sommaire</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="+16" />
        <source>Node</source>
        <translation>Nœud</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Scalar</source>
        <translation>Scalaire</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table</source>
        <translation>Table</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Row</source>
        <translation>Ligne</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Column</source>
        <translation>Colonne</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification</source>
        <translation>Notification</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Group</source>
        <translation>Groupe</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Notification group</source>
        <translation>Groupe de notifications</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compliance</source>
        <translation>Conformité</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Capabilities</source>
        <translation>Capacités</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Module identity</source>
        <translation>Identité du module</translation>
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
        <translation>actuel</translation>
    </message>
    <message>
        <location line="+1" />
        <source>deprecated</source>
        <translation>obsolète</translation>
    </message>
    <message>
        <location line="+1" />
        <source>mandatory</source>
        <translation>obligatoire</translation>
    </message>
    <message>
        <location line="+1" />
        <source>optional</source>
        <translation>facultatif</translation>
    </message>
    <message>
        <location line="+1" />
        <source>obsolete</source>
        <translation>obsolète</translation>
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
        <translation>SnmpB : Ouvrir un fichier MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Impossible d'ouvrir le fichier %1 : %2.
</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Open File</source>
        <translation>Ouvrir un fichier</translation>
    </message>
    <message>
        <location line="+55" />
        <location line="+10" />
        <location line="+20" />
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB : Enregistrer le fichier MIB</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Error </source>
        <translation>Erreur </translation>
    </message>
    <message>
        <location line="+6" />
        <source>Warning </source>
        <translation>Avertissement </translation>
    </message>
    <message>
        <location line="+8" />
        <source>Info </source>
        <translation>Info </translation>
    </message>
    <message>
        <location line="+14" />
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(niveau %1), ligne %2 : [%3] %4</translation>
    </message>
    <message>
        <location line="-762" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Fichiers MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+102" />
        <location line="+232" />
        <source>MIB Editor</source>
        <translation>Éditeur MIB</translation>
    </message>
    <message>
        <location line="-186" />
        <source>&amp;File</source>
        <translation>&amp;Fichier</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&amp;Close</source>
        <translation>&amp;Fermer</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Edit</source>
        <translation>&amp;Édition</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;Undo</source>
        <translation>&amp;Annuler</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Redo</source>
        <translation>&amp;Rétablir</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Cu&amp;t</source>
        <translation>Cou&amp;per</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Copy</source>
        <translation>&amp;Copier</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Paste</source>
        <translation>&amp;Coller</translation>
    </message>
    <message>
        <location line="+22" />
        <source>Toggle &amp;Comment</source>
        <translation>Basculer le &amp;commentaire</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Dupliquer la ligne</translation>
    </message>
    <message>
        <location line="+2" />
        <source>De&amp;lete Line</source>
        <translation>Supprimer la &amp;ligne</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line &amp;Up</source>
        <translation>Déplacer la ligne vers le &amp;haut</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Move Line Do&amp;wn</source>
        <translation>Déplacer la ligne vers le &amp;bas</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Indent</source>
        <translation>&amp;Indenter</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Unin&amp;dent</source>
        <translation>Désin&amp;denter</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Compléter le symbole</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&amp;View</source>
        <translation>&amp;Affichage</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Zoom &amp;In</source>
        <translation>Zoom a&amp;vant</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Zoom &amp;Out</source>
        <translation>Zoom a&amp;rrière</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Réinitialiser le zoom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Word Wrap</source>
        <translation>&amp;Retour à la ligne</translation>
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
        <translation>Sans titre</translation>
    </message>
    <message>
        <location line="-13" />
        <source> [read-only]</source>
        <translation> [lecture seule]</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 — MIB Editor</source>
        <translation>%1 — Éditeur MIB</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 a des modifications non enregistrées.

Les enregistrer avant de fermer ?</translation>
    </message>
    <message>
        <location line="+349" />
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 est en lecture seule.

Enregistrez plutôt une copie dans votre collection de MIB.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+20" />
        <source>Cannot save file %1: %2</source>
        <translation>Impossible d'enregistrer le fichier %1 : %2</translation>
    </message>
    <message>
        <location line="-9" />
        <source>Save As…</source>
        <translation>Enregistrer sous…</translation>
    </message>
    <message>
        <location line="+53" />
        <source>(level %1), line %2: %3</source>
        <translation>(niveau %1), ligne %2 : %3</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Enregistrez d'abord le module : la vérification lit le fichier sur le disque.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Starting MIB verification…</source>
        <translation>Démarrage de la vérification de la MIB…</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Vérification terminée. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n errors</source>
        <translation><numerusform>%n erreurs</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n warnings</source>
        <translation><numerusform>%n avertissements</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+1" />
        <source>%n infos</source>
        <translation><numerusform>%n infos</numerusform>
        </translation>
    </message>
    <message>
        <location line="+112" />
        <source>%1: %2</source>
        <translation>%1 : %2</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Lint: no problems</source>
        <translation>Lint : aucun problème</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. "Verify MIB" runs the real compiler on the saved file.</source>
        <translation>Vérifications structurelles : accolades, chaînes, IMPORTS, OID parents, valeurs des mots-clés. « Vérifier la MIB » exécute le vrai compilateur sur le fichier enregistré.</translation>
    </message>
    <message numerus="yes">
        <location line="+6" />
        <source>%n note(s) -- press F7 to list them.</source>
        <translation><numerusform>%n note(s) -- appuyez sur F7 pour les afficher.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>Lint: %n problem(s)</source>
        <translation><numerusform>Lint : %n problème(s)</numerusform>
        </translation>
    </message>
    <message>
        <location line="+10" />
        <source>First: line %1 — %2</source>
        <translation>Premier : ligne %1 — %2</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Syntax check: no problems found.</source>
        <translation>Vérification syntaxique : aucun problème détecté.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Structural checks only. "Verify MIB" compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Vérifications structurelles uniquement. « Vérifier la MIB » compile le fichier enregistré avec net-snmp pour la réponse de référence.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Error</source>
        <translation>Erreur</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Warning</source>
        <translation>Avertissement</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Info</source>
        <translation>Info</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1, line %2: %3</source>
        <translation>%1, ligne %2 : %3</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 erreurs, %2 avertissements, %3 infos</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Open RFC file</source>
        <translation>Ouvrir un fichier RFC</translation>
    </message>
    <message>
        <location line="+1" />
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Fichiers RFC (*.txt) ;;Tous les fichiers (*.*)</translation>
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
        <translation>SnmpB : extraire la MIB d'un RFC</translation>
    </message>
    <message>
        <location line="-228" />
        <source>Cannot read file %1: %2
</source>
        <translation>Impossible de lire le fichier %1 : %2
</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Select a destination folder for MIB modules</source>
        <translation>Sélectionnez un dossier de destination pour les modules MIB</translation>
    </message>
    <message>
        <location line="+5" />
        <source>No directory selected. Aborting.
</source>
        <translation>Aucun dossier sélectionné. Abandon.
</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Dossier non accessible en écriture pour cet utilisateur. Abandon.
</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Impossible de créer le fichier %1 : %2. Abandon.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The file %1 already exists.
</source>
        <translation>Le fichier %1 existe déjà.
</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Overwrite</source>
        <translation>Écraser</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Skip</source>
        <translation>Ignorer</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Impossible de créer le fichier %1 : %2. Ignoré.</translation>
    </message>
    <message numerus="yes">
        <location line="+128" />
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation><numerusform>%n module(s) MIB extrait(s). Les modules MIB suivants ont été créés : %1</numerusform>
        </translation>
    </message>
    <message>
        <location line="+18" />
        <source>Line: %1, Col: %2</source>
        <translation>Ligne : %1, Col : %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="+45" />
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Fichiers MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib) ;;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Import MIB Files</source>
        <translation>Importer des fichiers MIB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Sélectionnez les fichiers MIB livrés par un fournisseur. Chaque fichier est lu pour déterminer son nom de module déclaré, copié dans votre collection de MIB (ou utilisé à son emplacement), indexé et compilé. Les imports manquants sont signalés avant tout chargement.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Add Files…</source>
        <translation>Ajouter des fichiers…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add Folder…</source>
        <translation>Ajouter un dossier…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Supprimer</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Where the files go:</source>
        <translation>Destination des fichiers :</translation>
    </message>
    <message>
        <location line="+7" />
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Copier dans ma collection de MIB : %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Utiliser les fichiers à leur emplacement (ajoute leur dossier au chemin de recherche des MIB)</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cancel</source>
        <translation>Annuler</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Import</source>
        <translation>Importer</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Add MIB Files</source>
        <translation>Ajouter des fichiers MIB</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Add MIB Folder</source>
        <translation>Ajouter un dossier MIB</translation>
    </message>
    <message>
        <location line="+42" />
        <source>Not a MIB file: %1</source>
        <translation>N'est pas un fichier MIB : %1</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location line="+27" />
        <source>%n file(s) selected</source>
        <translation><numerusform>%n fichier(s) sélectionné(s)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+5" />
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation><numerusform>%n fichier(s) seront ignorés (pas un fichier MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location line="+2" />
        <source>%n module(s) to import</source>
        <translation><numerusform>%n module(s) à importer</numerusform>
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
        <translation>ignoré — %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>%1 existe déjà dans votre collection de MIB.

Le remplacer ?</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Import MIB</source>
        <translation>Importer des MIB</translation>
    </message>
    <message>
        <location line="+12" />
        <source>kept the copy already in the collection (%1)</source>
        <translation>la copie déjà présente dans la collection a été conservée (%1)</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — impossible de copier vers %2</translation>
    </message>
    <message>
        <location line="+1" />
        <source>failed — cannot copy to %1</source>
        <translation>échec — impossible de copier vers %1</translation>
    </message>
    <message>
        <location line="+18" />
        <source>imported as %1</source>
        <translation>importé en tant que %1</translation>
    </message>
    <message>
        <location line="+58" />
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>%1 fichier(s) lu(s), %2 module(s) importé(s), %3 en échec, %4 masqué(s)</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 fichier(s))</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Masqué par une copie précédente dans le chemin de recherche des MIB :</translation>
    </message>
    <message>
        <location line="+19" />
        <source>Import MIB — Result</source>
        <translation>Importation de MIB — Résultat</translation>
    </message>
    <message>
        <location line="+54" />
        <source>Missing Imports</source>
        <translation>Imports manquants</translation>
    </message>
    <message>
        <location line="-40" />
        <source>Copy</source>
        <translation>Copier</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Close</source>
        <translation>Fermer</translation>
    </message>
    <message>
        <location line="+41" />
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Ces modules sont importés mais absents de la bibliothèque MIB :</translation>
    </message>
    <message>
        <location line="+2" />
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Un module qui importe un module manquant ne peut pas être compilé. Localisez le fichier du fournisseur qui le définit, ou ignorez ceci et chargez le module plus tard.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Locate…</source>
        <translation>Localiser…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Ignore</source>
        <translation>Ignorer</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Locate Missing MIB Modules</source>
        <translation>Localiser les modules MIB manquants</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="+63" />
        <source>Filter by module, file or path…</source>
        <translation>Filtrer par module, fichier ou chemin…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Loaded only</source>
        <translation>Chargés uniquement</translation>
    </message>
    <message>
        <location line="+18" />
        <source>Module</source>
        <translation>Module</translation>
    </message>
    <message>
        <location line="+0" />
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Language</source>
        <translation>Langue</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Revision</source>
        <translation>Révision</translation>
    </message>
    <message>
        <location line="+1" />
        <source>File</source>
        <translation>Fichier</translation>
    </message>
    <message>
        <location line="+25" />
        <source>Import…</source>
        <translation>Importer…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add MIB files to the library</source>
        <translation>Ajouter des fichiers MIB à la bibliothèque</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Load</source>
        <translation>Charger</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Compile the module and load it again at every start</source>
        <translation>Compiler le module et le recharger à chaque démarrage</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Unload</source>
        <translation>Décharger</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the module from the loaded set</source>
        <translation>Retirer le module de l'ensemble chargé</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit</source>
        <translation>Modifier</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the module's file in the MIB editor</source>
        <translation>Ouvrir le fichier du module dans l'éditeur MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal</source>
        <translation>Afficher l'emplacement</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the file in the system file manager</source>
        <translation>Afficher le fichier dans le gestionnaire de fichiers du système</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete</source>
        <translation>Supprimer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Move the file to the trash and unload the module</source>
        <translation>Mettre le fichier à la corbeille et décharger le module</translation>
    </message>
    <message>
        <location line="+66" />
        <source>Error</source>
        <translation>Erreur</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Shadowed</source>
        <translation>Masqué</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Not loaded</source>
        <translation>Non chargé</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded</source>
        <translation>Chargé</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Loaded (dependency)</source>
        <translation>Chargé (dépendance)</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pending</source>
        <translation>En attente</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Not a MIB</source>
        <translation>N'est pas un MIB</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Available</source>
        <translation>Disponible</translation>
    </message>
    <message>
        <location line="+30" />
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Non utilisé : le module est déjà défini par %1, qui le précède dans le chemin de recherche des MIB.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>%1 modules indexés, %2 chargés, %3 en erreur</translation>
    </message>
    <message>
        <location line="+5" />
        <source> · %1 shadowed</source>
        <translation> · %1 masqués</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · %1 MIB paths</source>
        <translation> · %1 chemins MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source> · collection: %1</source>
        <translation> · collection : %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>MIB collection: %1</source>
        <translation>Collection MIB : %1</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 MIB search paths:</source>
        <translation>%1 chemins de recherche MIB :</translation>
    </message>
    <message>
        <location line="+83" />
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Langue :&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Dernière révision :&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Taille :&lt;/b&gt; %1 octets</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Masqué par :&lt;/b&gt; %1 &lt;span style='color:%2;'&gt;(non utilisé)&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+3" />
        <source>&lt;b style='color:%1;'&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Erreur :&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;b style='color:%1;'&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style='color:%1;'&gt;Non chargé :&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location line="+20" />
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Imports manquants : %1. Le module ne peut pas être compilé tant qu'ils ne sont pas dans la bibliothèque ; utilisez Importer pour les ajouter.</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Chargez le module pour lire sa DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>Edit MIB</source>
        <translation>Modifier le MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>The file does not exist any more:
%1</source>
        <translation>Le fichier n'existe plus :
%1</translation>
    </message>
    <message numerus="yes">
        <location line="+33" />
        <source>%n module(s) are already loaded at every start.</source>
        <translation><numerusform>%n module(s) sont déjà chargés à chaque démarrage.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+32" />
        <source>%1 (required by %2)</source>
        <translation>%1 (requis par %2)</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Unload MIB</source>
        <translation>Décharger la MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Déchargez d'abord les modules qui l'importent.</translation>
    </message>
    <message>
        <location line="+49" />
        <location line="+29" />
        <location line="+22" />
        <source>Delete MIB</source>
        <translation>Supprimer la MIB</translation>
    </message>
    <message>
        <location line="-50" />
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Ces modules ne font pas partie de votre collection MIB ; leurs fichiers sont donc laissés intacts :

%1

Utilisez Décharger pour arrêter la compilation d'un module, ou Importez une copie -- un fichier de votre collection masque celui fourni portant le même nom de module.</translation>
    </message>
    <message numerus="yes">
        <location line="+18" />
        <source>Move %n module file(s) to the trash?</source>
        <translation><numerusform>Déplacer %n fichier(s) de module dans la corbeille ?</numerusform>
        </translation>
    </message>
    <message>
        <location line="+6" />
        <source>These modules import what you are deleting:
%1</source>
        <translation>Ces modules importent ce que vous supprimez :
%1</translation>
    </message>
    <message>
        <location line="+27" />
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Ces fichiers n'ont pas pu être déplacés dans la corbeille :
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="+59" />
        <source>line %1: %2</source>
        <translation>ligne %1 : %2</translation>
    </message>
    <message>
        <location line="+4" />
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ERREUR(%1) lors du chargement de %2 : %3</translation>
    </message>
    <message numerus="yes">
        <location line="+388" />
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation><numerusform>Nouvelle tentative pour %n module(s) avant les autres : le compilateur ne les lit que dans un arbre neuf.</numerusform>
        </translation>
    </message>
    <message>
        <location line="+76" />
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Aucun fichier des chemins de recherche MIB ne déclare %1.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Le compilateur MIB a lu %1 mais n'a produit aucun module pour celui-ci. Cette MIB peut nécessiter une autre version de net-snmp.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>%1 n'est plus sur le disque. Supprimez le module ou importez à nouveau le fichier.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Erreur : `%1` ne peut pas être chargé : %2</translation>
    </message>
    <message>
        <location line="+133" />
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>OID inconnu %1
Tenter de charger le module MIB %2 dans lequel cet OID est défini ?</translation>
    </message>
    <message>
        <location line="-1" />
        <source>SnmpB automatic MIB loading</source>
        <translation>Chargement automatique des MIB par SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="+31" />
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID :&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+12" />
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Syntaxe :&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+32" />
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Valeur :&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="+150" />
        <location line="+33" />
        <location line="+71" />
        <source>MIB Operation</source>
        <translation>Opération MIB</translation>
    </message>
    <message>
        <location line="-103" />
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Sélectionnez d'abord un objet dans l'arbre MIB ou une ligne de résultat</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation>%1 ne tient pas dans un sous-identifiant OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Plage :&lt;/b&gt; </translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location line="+10" />
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;AVERTISSEMENT : l'objet n'est pas accessible en écriture !&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="+117" />
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB : Ouvrir un fichier MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Cannot open file %1: %2.
</source>
        <translation>Impossible d'ouvrir le fichier %1 : %2.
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
        <translation>Saisir l'instance…</translation>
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
        <translation>Varbinds multiples…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Add to Watches</source>
        <translation>Ajouter aux surveillances</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Pin this object's instance in the watch list (a scalar is read in one GET)</source>
        <translation>Épingler l'instance de cet objet dans la liste de surveillance (un scalaire est lu en un seul GET)</translation>
    </message>
    <message>
        <location line="+268" />
        <source>Edit MIB File</source>
        <translation>Modifier le fichier MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reveal MIB File</source>
        <translation>Révéler le fichier MIB</translation>
    </message>
    <message>
        <location line="-305" />
        <location line="+9" />
        <location line="+9" />
        <source>Select Instance</source>
        <translation>Sélectionner l'instance</translation>
    </message>
    <message>
        <location line="-14" />
        <location line="+263" />
        <source>Get Next</source>
        <translation>Suivant</translation>
    </message>
    <message>
        <location line="-243" />
        <source>Stop</source>
        <translation>Arrêter</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table View</source>
        <translation>Vue en tableau</translation>
    </message>
    <message>
        <location line="+223" />
        <source>Operations</source>
        <translation>Opérations</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location line="+146" />
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Arborescence reconstruite en %1 ms (%2 modules compilés en %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="+204" />
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>L’adresse de l’agent est vide. Saisissez une adresse IP (par exemple 192.0.2.10) ou un nom DNS (par exemple switch-01.example.net).</translation>
    </message>
    <message>
        <location line="+15" />
        <source>"%1" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>« %1 » est un nom DNS valide, mais cette machine ne peut pas le résoudre. Vérifiez l’orthographe ou saisissez l’adresse numérique (par exemple 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>L’adresse de l’agent contient un espace. Une adresse IP ou un nom DNS ne peut pas contenir d’espaces.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The agent address contains "/". The port has its own field; remove the "/" and the number after it.</source>
        <translation>L’adresse de l’agent contient « / ». Le port a son propre champ ; supprimez le « / » et le nombre qui le suit.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>« %1 » n’est pas une adresse IPv4 valide : chacune des quatre parties doit être un nombre compris entre 0 et 255.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>"%1" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>« %1 » n’est ni une adresse IP ni un nom DNS. Un nom DNS est composé de lettres, de chiffres, de traits d’union et de traits de soulignement, séparés par des points (par exemple switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="+41" />
        <location line="+14" />
        <source>Copy OID</source>
        <translation>Copier l’OID</translation>
    </message>
    <message>
        <location line="-13" />
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Copier l’identificateur d’objet numérique dans le presse-papiers</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Copied</source>
        <translation>Copié</translation>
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
        <translation>Également défini par</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Syntaxe</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Type de base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unités</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Accès</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Statut</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Index</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valeurs</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Description</source>
        <translation>Description</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Reference</source>
        <translation>Référence</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Select an object in the MIB tree.</source>
        <translation>Sélectionnez un objet dans l’arborescence MIB.</translation>
    </message>
    <message>
        <location line="+103" />
        <source>(unnamed node)</source>
        <translation>(nœud sans nom)</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Dérivé de la clause INDEX de la ligne à laquelle appartient cette colonne.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="+16" />
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — sélectionnez un nœud de l’arborescence ou une ligne de résultat, ou saisissez un OID</translation>
    </message>
    <message>
        <location line="+9" />
        <source>OID to operate on</source>
        <translation>OID à traiter</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Get</source>
        <translation>GET</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GET the instance in the OID field (Enter)</source>
        <translation>Effectue un GET sur l’instance contenue dans le champ OID (Entrée)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Next</source>
        <translation>Suivant</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETNEXT the OID in the field</source>
        <translation>Effectue un GETNEXT sur l’OID contenu dans le champ</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location line="+1" />
        <source>GETBULK the OID in the field</source>
        <translation>Effectue un GETBULK sur l’OID contenu dans le champ</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Walk</source>
        <translation>Parcourir</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below the OID</source>
        <translation>Parcourir toutes les instances situées au niveau de l’OID ou en dessous</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Définir…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Ouvrir l’éditeur de valeur adapté au type et envoyer un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Table</source>
        <translation>Table</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the MIB table that owns this OID</source>
        <translation>Afficher la table MIB propriétaire de cet OID</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Stop</source>
        <translation>Arrêter</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Stop the running walk (Esc)</source>
        <translation>Arrêter le walk en cours (Échap)</translation>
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
        <translation>&amp;Nouveau…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create a new poll</source>
        <translation>Créer une nouvelle interrogation</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Edit…</source>
        <translation>&amp;Modifier…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Edit the selected poll</source>
        <translation>Modifier l’interrogation sélectionnée</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+178" />
        <location line="+4" />
        <source>&amp;Start</source>
        <translation>&amp;Démarrer</translation>
    </message>
    <message>
        <location line="-181" />
        <source>Run or pause the selected poll</source>
        <translation>Lancer ou mettre en pause l’interrogation sélectionnée</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Remove</source>
        <translation>&amp;Supprimer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Delete the selected poll (Delete)</source>
        <translation>Supprimer l’interrogation sélectionnée (Suppr)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Export…</source>
        <translation>&amp;Exporter…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the selected poll's samples to a CSV file</source>
        <translation>Écrire les échantillons de l’interrogation sélectionnée dans un fichier CSV</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Status</source>
        <translation>État</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Interval</source>
        <translation>Intervalle</translation>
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
        <translation>Interrogations</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Current</source>
        <translation>Actuel</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Min</source>
        <translation>Min</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Average</source>
        <translation>Moyenne</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Max</source>
        <translation>Max</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Poll statistics</source>
        <translation>Statistiques des interrogations</translation>
    </message>
    <message>
        <location line="+77" />
        <source>No polls defined. Create one with New.</source>
        <translation>Aucune interrogation définie. Créez-en une avec Nouveau.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 polls restored from the previous session.</source>
        <translation>%1 interrogations restaurées depuis la session précédente.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>Sto&amp;p</source>
        <translation>Arrê&amp;ter</translation>
    </message>
    <message>
        <location line="+18" />
        <source>running</source>
        <translation>en cours</translation>
    </message>
    <message>
        <location line="+0" />
        <source>stopped</source>
        <translation>arrêtée</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <location line="+24" />
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Aucun profil d’agent pour l’instant. Créez-en un sous Outils → Profils d’agent, puis créez l’interrogation.</translation>
    </message>
    <message>
        <location line="+33" />
        <source>Created poll %1 with %2 series.</source>
        <translation>Interrogation %1 créée avec %2 séries.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Aucune interrogation sélectionnée. Sélectionnez une interrogation, puis modifiez-la.</translation>
    </message>
    <message>
        <location line="+35" />
        <source>Saved poll %1.</source>
        <translation>Interrogation %1 enregistrée.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>L’interrogation %1 est en cours ; le graphique se remplit toutes les %2 s.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>L’interrogation %1 est arrêtée. Ses échantillons restent jusqu’à la fermeture de l’application.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Aucune interrogation sélectionnée. Sélectionnez une interrogation, puis supprimez-la.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Removed poll %1.</source>
        <translation>Interrogation %1 supprimée.</translation>
    </message>
    <message>
        <location line="+44" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>La session SNMP n’est pas prête. Vérifiez le message de démarrage dans l’onglet Journal.</translation>
    </message>
    <message>
        <location line="+29" />
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>L’agent a répondu avec une valeur qui n’est pas un nombre (%1). Seuls les compteurs, jauges, entiers et TimeTicks peuvent être représentés dans un graphique.</translation>
    </message>
    <message>
        <location line="+102" />
        <source>Total (all series)</source>
        <translation>Total (toutes les séries)</translation>
    </message>
    <message>
        <location line="+19" />
        <source>%1: %2</source>
        <translation>%1 : %2</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Time (UTC)</source>
        <translation>Heure (UTC)</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Poll</source>
        <translation>Interrogation</translation>
    </message>
    <message>
        <location line="+0" />
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
    <message>
        <location line="+0" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <location line="+20" />
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>%1 n’a pas encore d’échantillons. Lancez l’interrogation et exportez une fois qu’elle a été exécutée.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Export poll samples</source>
        <translation>Exporter les échantillons d’interrogation</translation>
    </message>
    <message>
        <location line="+1" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Fichiers CSV (*.csv);;Tous les fichiers (*)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not open %1: %2</source>
        <translation>Impossible d’ouvrir %1 : %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Impossible d’écrire %1 : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 samples to %2.</source>
        <translation>%1 échantillons exportés vers %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="+22" />
        <source>Preferences</source>
        <translation>Préférences</translation>
    </message>
    <message>
        <location line="+47" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés du transport&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Protocol</source>
        <translation>Protocole</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Activer le protocole Internet v4 (IPv4)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Activer le protocole Internet v6 (IPv6)</translation>
    </message>
    <message>
        <location line="+45" />
        <source>Automatic MIB loading on walk</source>
        <translation>Chargement automatique des MIB lors du parcours</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Enable</source>
        <translation>Activer</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Enable and prompt for loading</source>
        <translation>Activer et demander le chargement</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Disable</source>
        <translation>Désactiver</translation>
    </message>
    <message>
        <location line="+23" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés de l’arbre MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+52" />
        <source>Reset to defaults</source>
        <translation>Rétablir les valeurs par défaut</translation>
    </message>
    <message>
        <location line="+11" />
        <source>MIB Module Search Paths</source>
        <translation>Chemins de recherche des modules MIB</translation>
    </message>
    <message>
        <location line="+11" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés des modules&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Delete</source>
        <translation>Supprimer</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Add</source>
        <translation>Ajouter</translation>
    </message>
    <message>
        <location line="+15" />
        <source>&lt;span style="font-size:11pt; font-weight:600;"&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style="font-size:11pt; font-weight:600;"&gt;Propriétés des traps&lt;/span&gt;</translation>
    </message>
    <message>
        <location line="+23" />
        <source>Trap listening ports</source>
        <translation>Ports d’écoute des traps</translation>
    </message>
    <message>
        <location line="+34" />
        <source>IPv4 port number</source>
        <translation>Numéro de port IPv4</translation>
    </message>
    <message>
        <location line="+24" />
        <source>IPv6 port number</source>
        <translation>Numéro de port IPv6</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Display</source>
        <translation>Affichage</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Afficher le nom d’hôte de l’agent (résolution DNS)</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Always expand trap content bindings</source>
        <translation>Toujours développer les liaisons de contenu des traps</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="+88" />
        <source>Transport</source>
        <translation>Transport</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MIB Tree</source>
        <translation>Arbre MIB</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Modules</source>
        <translation>Modules</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Traps</source>
        <translation>Traps</translation>
    </message>
    <message>
        <location line="+108" />
        <source>Restart needed</source>
        <translation>Redémarrage nécessaire</translation>
    </message>
    <message>
        <location line="+1" />
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Le protocole de transport de SnmpB a changé.
Veuillez redémarrer SnmpB pour que les modifications prennent effet.</translation>
    </message>
    <message>
        <location line="+47" />
        <source>MIB Paths</source>
        <translation>Chemins des MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Ces répertoires MIB ne sont pas des chemins complets :

%1

Utilisez Ajouter pour choisir un répertoire, ou saisissez le chemin complet (par exemple /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location line="+117" />
        <source>Add MIB Directory</source>
        <translation>Ajouter un répertoire MIB</translation>
    </message>
    <message>
        <location line="+33" />
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Au moins un répertoire MIB doit rester dans le chemin de recherche. Échec de la suppression.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Votre collection de MIB. Les imports et les enregistrements de l'éditeur vont ici, et elle passe toujours en premier.</translation>
    </message>
    <message>
        <location line="-35" />
        <source>SnmpB warning</source>
        <translation>Avertissement de SnmpB</translation>
    </message>
    <message>
        <location line="+111" />
        <location line="+14" />
        <source>SnmpB error</source>
        <translation>Erreur de SnmpB</translation>
    </message>
    <message>
        <location line="-13" />
        <location line="+14" />
        <source>Must enable at least one transport protocol.</source>
        <translation>Au moins un protocole de transport doit être activé.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="+113" />
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Navigateur de MIB SNMP, éditeur et récepteur de traps</translation>
    </message>
    <message>
        <location line="+4" />
        <source>MIB module file to open in the editor</source>
        <translation>Fichier de module MIB à ouvrir dans l'éditeur</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="+109" />
        <source>cannot read file: %1</source>
        <translation>impossible de lire le fichier : %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>not a MIB: file is too short</source>
        <translation>n'est pas un MIB : le fichier est trop court</translation>
    </message>
    <message>
        <location line="+1" />
        <source>not a MIB: no "DEFINITIONS ::= BEGIN"</source>
        <translation>n'est pas un MIB : "DEFINITIONS ::= BEGIN" est introuvable</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="+344" />
        <source>"%1 DEFINITIONS ::= BEGIN" is missing: this is not a MIB module.</source>
        <translation>"%1 DEFINITIONS ::= BEGIN" est absent : ce n'est pas un module MIB.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location line="+6" />
        <source>The module is not terminated: "END" is missing at the end of the file.</source>
        <translation>Le module n'est pas terminé : "END" manque à la fin du fichier.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Une chaîne entre guillemets n'est jamais fermée. Tout ce qui suit est interprété comme du texte.</translation>
    </message>
    <message>
        <location line="+32" />
        <source>Unmatched "}": no brace is open here.</source>
        <translation>"}" sans correspondance : aucune accolade n'est ouverte ici.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Unmatched ")": no parenthesis is open here.</source>
        <translation>")" sans correspondance : aucune parenthèse n'est ouverte ici.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>This "{" is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Ce "{" n'est jamais fermé. La cause habituelle est une affectation d'OID manquante ou une accolade parasite dans une DESCRIPTION.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>This "(" is never closed.</source>
        <translation>Ce "(" n'est jamais fermé.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The IMPORTS clause has no terminating ";".</source>
        <translation>La clause IMPORTS n'a pas de ";" de terminaison.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Imports from "%1", which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Imports depuis "%1", qui n'est pas dans la bibliothèque MIB. Importez-le, sinon le module ne peut pas être compilé.</translation>
    </message>
    <message>
        <location line="+32" />
        <location line="+36" />
        <source>"%1" is already defined on line %2.</source>
        <translation>"%1" est déjà défini à la ligne %2.</translation>
    </message>
    <message>
        <location line="-20" />
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Par convention, les noms d'objets commencent par une lettre minuscule.</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Ce fichier déclare %1 clauses MODULE-IDENTITY ; un module doit en avoir exactement une.</translation>
    </message>
    <message>
        <location line="+23" />
        <source>"%1" is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>"%1" n'est pas défini dans ce module et n'est pas importé. Ajoutez-le à la clause IMPORTS, sinon l'OID ne peut pas être résolu.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Cet OID ({%1 %2}) est déjà affecté à la ligne %3.</translation>
    </message>
    <message>
        <location line="+43" />
        <source>OBJECT-TYPE "%1" has no SYNTAX clause.</source>
        <translation>OBJECT-TYPE "%1" n'a pas de clause SYNTAX.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no STATUS clause.</source>
        <translation>OBJECT-TYPE "%1" n'a pas de clause STATUS.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>OBJECT-TYPE "%1" has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>OBJECT-TYPE "%1" n'a pas de clause d'accès (MAX-ACCESS en SMIv2, ACCESS en SMIv1).</translation>
    </message>
    <message>
        <location line="+38" />
        <source>"%1" is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>"%1" n'est pas une valeur d'accès. Utilisez not-accessible, accessible-for-notify, read-only, read-write ou read-create.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>"%1" is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>"%1" n'est pas une valeur STATUS. Utilisez current, deprecated ou obsolete.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Trailing comma before "}".</source>
        <translation>Virgule superflue avant "}".</translation>
    </message>
    <message>
        <location line="+17" />
        <source>Text after "END". Everything here is ignored by the compiler.</source>
        <translation>Texte après "END". Tout ce qui suit est ignoré par le compilateur.</translation>
    </message>
    <message>
        <location filename="../trapreceiver.cpp" line="+72" />
        <location line="+7" />
        <source>the port is already in use by another process</source>
        <translation>le port est déjà utilisé par un autre processus</translation>
    </message>
    <message>
        <location line="-6" />
        <source>the port needs a privilege this user does not have</source>
        <translation>le port nécessite un privilège que cet utilisateur ne possède pas</translation>
    </message>
    <message>
        <location line="+1" />
        <location line="+8" />
        <source>the address is not an address of this host</source>
        <translation>l'adresse n'est pas une adresse de cet hôte</translation>
    </message>
    <message>
        <location line="-2" />
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation>le port nécessite un privilège que cet utilisateur ne possède pas (ports inférieurs à 1024)</translation>
    </message>
    <message>
        <location line="+8" />
        <source>socket error %1</source>
        <translation>erreur de socket %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="+49" />
        <location line="+286" />
        <location line="+24" />
        <source>Bookmark This OID</source>
        <translation>Ajouter cet OID aux signets</translation>
    </message>
    <message>
        <location line="-306" />
        <source>Bookmark name</source>
        <translation>Nom du signet</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Object identifier</source>
        <translation>Identifiant d'objet</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Agent profile</source>
        <translation>Profil d'agent</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bookmark</source>
        <translation>Signet</translation>
    </message>
    <message>
        <location line="+5" />
        <location filename="../pollpanel.cpp" line="-746" />
        <source>&amp;Name</source>
        <translation>&amp;Nom</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>A&amp;gent</source>
        <translation>A&amp;gent</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Manage Bookmarks</source>
        <translation>Gérer les signets</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Bookmarks</source>
        <translation>Signets</translation>
    </message>
    <message>
        <location line="+28" />
        <source>&amp;Restore</source>
        <translation>&amp;Restaurer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Select this bookmark's agent and object in the main window</source>
        <translation>Sélectionner l'agent et l'objet de ce signet dans la fenêtre principale</translation>
    </message>
    <message>
        <location line="+3" />
        <location filename="../pollpanel.cpp" line="-24" />
        <source>&amp;Remove</source>
        <translation>&amp;Supprimer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected bookmark from the list</source>
        <translation>Supprimer le signet sélectionné de la liste</translation>
    </message>
    <message>
        <location line="+131" />
        <source>No bookmarks yet</source>
        <translation>Aucun signet pour l'instant</translation>
    </message>
    <message>
        <location line="+12" />
        <source>%1 — agent %2</source>
        <translation>%1 — agent %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>current</source>
        <translation>actuel</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Le champ OID est vide. Sélectionnez un objet dans l'arborescence MIB ou une ligne de résultat, ou saisissez un OID, puis ajoutez-le à nouveau aux signets.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="+12" />
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>L'OID est vide. Sélectionnez un objet ou saisissez un OID, puis ajoutez-le à nouveau aux signets.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 is already bookmarked as "%2" for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>%1 est déjà dans les signets sous « %2 » pour cet agent. Supprimez ce signet ou choisissez un autre agent.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="-59" />
        <source>Edit Poll</source>
        <translation>Modifier l'interrogation</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Create Poll</source>
        <translation>Créer une interrogation</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Poll name</source>
        <translation>Nom de l'interrogation</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Poll interval in seconds</source>
        <translation>Intervalle d'interrogation en secondes</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Agents to poll</source>
        <translation>Agents à interroger</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Variables to poll</source>
        <translation>Variables à interroger</translation>
    </message>
    <message>
        <location line="+9" />
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Object identifier to add</source>
        <translation>Identifiant d'objet à ajouter</translation>
    </message>
    <message>
        <location line="+8" />
        <source>&amp;Add</source>
        <translation>&amp;Ajouter</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add &amp;Current</source>
        <translation>Ajouter l'actue&amp;l</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add the OID the address bar currently shows</source>
        <translation>Ajouter l'OID actuellement affiché dans la barre d'adresse</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Start immediately</source>
        <translation>Démarrer immédiatement</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Save</source>
        <translation>Enregistrer</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Inter&amp;val</source>
        <translation>Inter&amp;valle</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Agents</source>
        <translation>&amp;Agents</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Variables</source>
        <translation>&amp;Variables</translation>
    </message>
    <message>
        <location line="+84" />
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Le champ OID est vide. Saisissez un OID ou sélectionnez d'abord un objet dans l'arborescence MIB.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is already in the variable list.</source>
        <translation>%1 figure déjà dans la liste des variables.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="+54" />
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Le nom de l'interrogation est vide. Donnez-lui un nom qui indique ce qu'elle surveille.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>A poll named "%1" already exists. Choose a different name.</source>
        <translation>Une interrogation nommée « %1 » existe déjà. Choisissez un autre nom.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>L'intervalle doit être compris entre 1 et 3600 secondes.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>L'interrogation n'a aucun agent. Ajoutez au moins un profil d'agent à interroger.</translation>
    </message>
    <message>
        <location line="+3" />
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>L'interrogation n'a aucune variable. Ajoutez au moins un OID à interroger.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>%1 sur %2 apparaît deux fois dans la liste des variables. Supprimez le doublon.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="-962" />
        <location filename="../usmprofile.cpp" line="+28" />
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Aucun magasin d'identifiants du système d'exploitation n'est disponible ici ; les %1 restent donc sur le disque en texte brut, lisibles uniquement par votre compte utilisateur. Une machine disposant d'un trousseau de clés les stocke chiffrés.</translation>
    </message>
    <message>
        <location filename="../snmpsession.cpp" line="+34" />
        <source>Could not create IPv4 session.
%1</source>
        <translation>Impossible de créer la session IPv4.
%1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation>Impossible de créer les sessions IPv4 et IPv6.
%1
Abandon.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Could not create IPv6 session.
%1</source>
        <translation>Impossible de créer la session IPv6.
%1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation>Impossible de créer la session IPv4.
%1
Abandon.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation>Impossible de créer la session IPv6.
%1
Abandon.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>No transport protocol enabled. Aborting.</source>
        <translation>Aucun protocole de transport activé. Abandon.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="+165" />
        <source>The agent rejected the request</source>
        <translation>L'agent a rejeté la requête</translation>
    </message>
    <message>
        <location line="+4" />
        <source>The agent rejected the request: %1</source>
        <translation>L'agent a rejeté la requête : %1</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="+112" />
        <location line="+11" />
        <source>Copy OID</source>
        <translation>Copier l'OID</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Copier l'OID d'instance numérique dans le presse-papiers</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Copied</source>
        <translation>Copié</translation>
    </message>
    <message>
        <location line="+63" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Instance</source>
        <translation>Instance</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Also defined by</source>
        <translation>Également défini par</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Syntax</source>
        <translation>Syntaxe</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Base type</source>
        <translation>Type de base</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Access</source>
        <translation>Accès</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>État</translation>
    </message>
    <message>
        <location line="+1" />
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Indexes</source>
        <translation>Index</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Units</source>
        <translation>Unités</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Values</source>
        <translation>Valeurs</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Reference</source>
        <translation>Référence</translation>
    </message>
    <message>
        <location line="+6" />
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Cet OID n'est défini par aucun module MIB chargé. Chargez le module qui le déclare pour afficher sa syntaxe, son accès et sa description.</translation>
    </message>
    <message>
        <location line="+10" />
        <location line="+26" />
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <location line="-17" />
        <source>Show raw bytes</source>
        <translation>Afficher les octets bruts</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Afficher les octets envoyés par l'agent sous forme de vidage hexadécimal au lieu du texte mis en forme</translation>
    </message>
    <message>
        <location line="+18" />
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>La valeur renvoyée par cet agent, dans la forme définie par sa syntaxe</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Wire type</source>
        <translation>Type de transmission</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Description</source>
        <translation>Description</translation>
    </message>
    <message>
        <location line="+19" />
        <source>&amp;Get</source>
        <translation>&amp;Obtenir</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Get &amp;Next</source>
        <translation>Obtenir le &amp;suivant</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Parcourir le sous-arbre</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Table View</source>
        <translation>Vue &amp;tableau</translation>
    </message>
    <message>
        <location line="+1" />
        <source>S&amp;et…</source>
        <translation>&amp;Définir…</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Read this exact instance again (GET)</source>
        <translation>Lire à nouveau cette instance exacte (GET)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Lire l’instance suivante dans l’arbre (GETNEXT)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Walk every instance at or below this object</source>
        <translation>Parcourir toutes les instances au niveau ou sous cet objet</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the MIB table this object belongs to</source>
        <translation>Ouvrir la table MIB à laquelle appartient cet objet</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Ouvrir l’éditeur de valeur adapté au type et envoyer un SET</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy &amp;Value</source>
        <translation>Copier la &amp;valeur</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy &amp;Row</source>
        <translation>Copier la &amp;ligne</translation>
    </message>
    <message>
        <location line="+1" />
        <source>&amp;Close</source>
        <translation>&amp;Fermer</translation>
    </message>
    <message>
        <location line="+154" />
        <source>(no MIB name)</source>
        <translation>(aucun nom de MIB)</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Unresolved object</source>
        <translation>Objet non résolu</translation>
    </message>
    <message>
        <location line="+41" />
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Dérivé de la clause INDEX de la ligne à laquelle appartient cette colonne.</translation>
    </message>
    <message>
        <location line="+15" />
        <source>%1 byte(s)</source>
        <translation>%1 octet(s)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>%1 character(s)</source>
        <translation>%1 caractère(s)</translation>
    </message>
    <message>
        <location line="+40" />
        <source>This object is not part of a MIB table</source>
        <translation>Cet objet ne fait pas partie d’une table MIB</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Open the table this object belongs to</source>
        <translation>Ouvrir la table à laquelle appartient cet objet</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 — Variable Binding</source>
        <translation>%1 — Liaison de variable</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="+91" />
        <source>raw: </source>
        <translation>brut : </translation>
    </message>
    <message>
        <location line="+75" />
        <source>Object</source>
        <translation>Objet</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>État</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location line="+94" />
        <source>not available</source>
        <translation>non disponible</translation>
    </message>
    <message>
        <location line="+21" />
        <source>Index instance %1</source>
        <translation>Instance d’index %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="+125" />
        <source>Filter results by OID, name or value</source>
        <translation>Filtrer les résultats par OID, nom ou valeur</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Filter results</source>
        <translation>Filtrer les résultats</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Hide errors</source>
        <translation>Masquer les erreurs</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Masquer les lignes dont l’état signale une exception (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Copy</source>
        <translation>Copier</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Copier les lignes sélectionnées sous forme de texte séparé par des tabulations (Ctrl+C)</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy all</source>
        <translation>Tout copier</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy every visible row, with a header line</source>
        <translation>Copier toutes les lignes visibles, avec une ligne d’en-tête</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Export CSV</source>
        <translation>Exporter en CSV</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Écrire les lignes visibles dans un fichier CSV (RFC 4180)</translation>
    </message>
    <message>
        <location line="+110" />
        <source>Query results</source>
        <translation>Résultats de la requête</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table view result</source>
        <translation>Résultat de la vue tableau</translation>
    </message>
    <message>
        <location line="+2" />
        <source>No query has been run yet</source>
        <translation>Aucune requête n'a encore été exécutée</translation>
    </message>
    <message>
        <location line="+191" />
        <source>%1 of %2 rows</source>
        <translation>%1 lignes sur %2</translation>
    </message>
    <message>
        <location line="+184" />
        <source>Export Query Results</source>
        <translation>Exporter les résultats de la requête</translation>
    </message>
    <message>
        <location line="+0" />
        <source>CSV files (*.csv)</source>
        <translation>Fichiers CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+8" />
        <location line="+8" />
        <source>Could not write %1: %2</source>
        <translation>Impossible d'écrire %1 : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Exported %1 rows to %2</source>
        <translation>%1 lignes exportées vers %2</translation>
    </message>
    <message>
        <location line="+46" />
        <source>Show Details…</source>
        <translation>Afficher les détails…</translation>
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
        <translation>Parcourir le sous-arbre</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Table View</source>
        <translation>Vue tableau</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add to Watches</source>
        <translation>Ajouter à la surveillance</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Copy Cell</source>
        <translation>Copier la cellule</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Copy Row</source>
        <translation>Copier la ligne</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Copy All Rows</source>
        <translation>Copier toutes les lignes</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="+16" />
        <source>Replace Text</source>
        <translation>Remplacer le texte</translation>
    </message>
    <message>
        <location line="+23" />
        <source>R&amp;eplace:</source>
        <translation>R&amp;emplacer :</translation>
    </message>
    <message>
        <location line="+13" />
        <source>&amp;Find:</source>
        <translation>&amp;Rechercher :</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Options</source>
        <translation>Options</translation>
    </message>
    <message>
        <location line="+21" />
        <source>&amp;Whole words only</source>
        <translation>&amp;Mots entiers uniquement</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Case &amp;sensitive</source>
        <translation>Respecter la &amp;casse</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Search &amp;backward</source>
        <translation>Rechercher vers &amp;l'arrière</translation>
    </message>
    <message>
        <location line="+41" />
        <source>&amp;Replace</source>
        <translation>&amp;Remplacer</translation>
    </message>
    <message>
        <location line="-10" />
        <source>Find &amp;Next</source>
        <translation>Rechercher &amp;suivant</translation>
    </message>
    <message>
        <location line="+31" />
        <source>Replace &amp;All</source>
        <translation>Remplacer &amp;tout</translation>
    </message>
    <message>
        <location line="-10" />
        <source>&amp;Close</source>
        <translation>&amp;Fermer</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="+99" />
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>%1 est en dehors de la plage autorisée par ce type (%2). Saisissez une valeur entre ces bornes, ou une valeur nommée.%3</translation>
    </message>
    <message>
        <location line="+5" />
        <source> The type is %1.</source>
        <translation> Le type est %1.</translation>
    </message>
    <message>
        <location line="+26" />
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>%1 est plus long que ce que TimeTicks peut contenir. Le compteur contient des centièmes de seconde, de 0 à 4294967295, soit environ 497 jours ; une durée plus longue ne peut donc pas être définie.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>La valeur hexadécimale doit comporter un nombre pair de chiffres après 0x, par exemple 0x00a1ff. Le texte brut est également accepté et envoyé sous forme d'octets UTF-8.</translation>
    </message>
    <message>
        <location line="+104" />
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>%1 n'est pas une valeur nommée de ce type. Les valeurs nommées sont : %2.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>%1 et %2 désignent des valeurs différentes. Saisissez le libellé seul, le nombre seul, ou corrigez le nombre entre crochets.</translation>
    </message>
    <message>
        <location line="+34" />
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>%1 n'est pas une valeur nommée de ce type. Les valeurs nommées sont : %2. Un nombre simple est également accepté.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>%1 n'est pas un nombre non négatif. Les compteurs s'incrémentent : saisissez une valeur de 0 à 4294967295.</translation>
    </message>
    <message>
        <location line="+14" />
        <source>%1 is not a whole number. Type a number, or a named value in the form "label (number)".</source>
        <translation>%1 n'est pas un nombre entier. Saisissez un nombre, ou une valeur nommée sous la forme « libellé (nombre) ».</translation>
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
        <translation>%1 n'est pas une valeur de compteur 64 bits. Saisissez un nombre de 0 à 18446744073709551615.</translation>
    </message>
    <message>
        <location line="+41" />
        <source>%1 is not a duration. Type the form this application shows (for example "14d 06:56:07.89" or "7.89") or the raw hundredths of a second.</source>
        <translation>%1 n'est pas une durée. Saisissez la forme affichée par cette application (par exemple « 14d 06:56:07.89 » ou « 7.89 ») ou la valeur brute en centièmes de seconde.</translation>
    </message>
    <message>
        <location line="+107" />
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>%1 est trop grand. Ce formulaire accepte des numéros de bit jusqu'à 1023, et aucun module MIB ne nomme des bits au-delà de quelques dizaines ; une valeur plus longue doit être saisie en hexadécimal (par exemple 0x00a1ff).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>%1 n'est pas un nom de bit de ce type. Les bits nommés sont : %2. Les numéros de bit et l'hexadécimal 0x sont également acceptés.</translation>
    </message>
    <message>
        <location line="+39" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER. Saisissez-la en notation pointée et numérique (par exemple 1.3.6.1.2.1.1.5.0) ; la colonne brute d'une ligne de résultat est exactement de cette forme.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>%1 ne comporte pas quatre octets. Une adresse IPv4 est constituée de quatre octets : saisissez-la en notation pointée (192.0.2.10), ou donnez exactement quatre octets hexadécimaux (0x0a171713).</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>%1 n'est pas une adresse IPv4. Saisissez-la en notation pointée (par exemple 192.0.2.10).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>This syntax cannot be set.</source>
        <translation>Cette syntaxe ne peut pas être définie.</translation>
    </message>
    <message>
        <location line="+12" />
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>L'OID est vide. Saisissez-le en notation pointée et numérique (par exemple 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER. Saisissez-la en notation pointée et numérique (par exemple 1.3.6.1.2.1.1.5.0), avec au plus 128 arcs.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER : l'arc %2 n'est pas un nombre. Saisissez-la en notation pointée et numérique (par exemple 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER : l'arc %2 ne tient pas dans un sous-identifiant non signé.</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER : sous %2, le deuxième arc vaut au plus 39 (RFC 2578 section 3.5).</translation>
    </message>
    <message>
        <location line="+6" />
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>%1 n'est pas une valeur OBJECT IDENTIFIER : le premier arc vaut au plus 2 (RFC 2578 section 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="+97" />
        <location line="+10" />
        <source>Unable to drop root privileges: %1</source>
        <translation>Impossible d'abandonner les privilèges root : %1</translation>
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
        <translation>Chargement initial des MIB terminé en %1 ms. L'onglet Journal indique à quoi chaque chargement a consacré son temps (compilation ou construction de l'arbre).</translation>
    </message>
    <message>
        <location line="+34" />
        <source>MIB Explorer</source>
        <translation>Explorateur MIB</translation>
    </message>
    <message>
        <location line="+47" />
        <source>Query Results</source>
        <translation>Résultats des requêtes</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Watches</source>
        <translation>Surveillances</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Polls</source>
        <translation>Interrogations</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Trap Receiver</source>
        <translation>Récepteur de traps</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Log</source>
        <translation>Journal</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Discovery</source>
        <translation>Découverte</translation>
    </message>
    <message>
        <location line="+1" />
        <source>MIB Library</source>
        <translation>Bibliothèque MIB</translation>
    </message>
    <message>
        <location line="+106" />
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Impossible d'enregistrer les paramètres : %1 n'est pas accessible en écriture.

Les profils, les chemins de MIB et la disposition des fenêtres seront perdus à la fermeture de SnmpB. Corrigez les permissions de ce répertoire, ou faites pointer XDG_CONFIG_HOME vers un répertoire dont vous êtes propriétaire.</translation>
    </message>
    <message>
        <location line="+101" />
        <source>The bookmark's agent "%1" no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>L'agent du signet « %1 » n'existe plus ; l'agent actuellement sélectionné reste utilisé. Ajoutez à nouveau le profil ou modifiez le signet.</translation>
    </message>
    <message>
        <location line="+16" />
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>L'OID mis en signet %1 ne correspond à aucun objet dans les modules MIB chargés. Chargez son module ou vérifiez le signet.</translation>
    </message>
    <message>
        <location line="+207" />
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Original project: &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;snmp++ %2 &amp;mdash; &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Navigateur de MIB SNMP, éditeur de MIB et récepteur de traps.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Droits d'auteur&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href="mailto:nikos.toutou@protonmail.com"&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href="mailto:snmpb1@gmail.com"&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (auteur original)&lt;br&gt;Page du projet : &lt;a href="https://github.com/nt74/snmpb"&gt;github.com/nt74/snmpb&lt;/a&gt;. Projet d'origine : &lt;a href="https://sourceforge.net/projects/snmpb/"&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Normes implémentées&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Confidentialité USM — AES, RFC 3826&lt;br&gt;Authentification USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) est un modèle de contrôle d'accès côté agent et n'est pas implémenté par une application de gestion.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Construit avec&lt;/b&gt;&lt;br&gt;snmp++ %2 — &lt;a href="https://www.agentpp.com"&gt;agentpp.com&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href="https://www.openssl.org"&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — compilateur MIB&lt;br&gt;Qt %6 — &lt;a href="https://www.qt.io"&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le modifier selon les termes de la licence publique générale GNU telle que publiée par la Free Software Foundation, version 2 de la licence ou (à votre gré) toute version ultérieure.&lt;br&gt;Ce programme est distribué dans l'espoir qu'il sera utile, mais SANS AUCUNE GARANTIE ; sans même la garantie implicite de QUALITÉ MARCHANDE ou D'ADÉQUATION À UN USAGE PARTICULIER. Consultez la licence publique générale GNU pour plus de détails : &lt;a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html"&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location line="+58" />
        <source>About SnmpB</source>
        <translation>À propos de SnmpB</translation>
    </message>
    <message>
        <source>The language change takes effect after the application is restarted.</source>
        <translation>Le changement de langue prendra effet au redémarrage de l'application.</translation>
    </message>
    <message>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Passer la langue de l'interface en %1 ? L'application va redémarrer.</translation>
    </message>
</context>
<context>
    <name>TestAgentDialog</name>
    <message>
        <location filename="../testagent.cpp" line="+45" />
        <source>SnmpB Test Agent</source>
        <translation>Agent de test SnmpB</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Table rows</source>
        <translation>Lignes du tableau</translation>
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
        <translation>Délai minimal avant chaque réponse</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Maximum delay before each answer</source>
        <translation>Délai maximal avant chaque réponse</translation>
    </message>
    <message>
        <location line="+4" />
        <source>GETBULK response cap (varbinds)</source>
        <translation>Limite de réponse GETBULK (varbinds)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Listen on UDP</source>
        <translation>Écouter sur UDP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TCP</source>
        <translation>Écouter sur TCP</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Transports</source>
        <translation>Transports</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Community</source>
        <translation>Communauté</translation>
    </message>
    <message>
        <location line="+14" />
        <source>never</source>
        <translation>jamais</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Drop every Nth request</source>
        <translation>Abandonner une requête sur N</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Send only half of each answer</source>
        <translation>N'envoyer que la moitié de chaque réponse</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Faults</source>
        <translation>Défauts</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Close</source>
        <translation>Fermer</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>La fermeture de cette fenêtre arrête l'agent et libère les ports.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Aucune écoute : la communauté ne doit pas être vide (la RFC 3584 la limite à 1..255).</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584's 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Aucune écoute : la communauté occupe %1 octets sur le fil, au-delà des 255 de la RFC 3584 (les caractères non ASCII comptent pour plus d'un octet chacun).</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Impossible d'écouter sur UDP:%1 : %2</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Impossible d'écouter sur TCP:%1 : %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Requêtes : %1, réponses : %2, abandonnées : %3</translation>
    </message>
    <message>
        <location line="+92" />
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Requête %1 : datagramme indécodable, abandonné</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Request %1: undecodable PDU, dropped</source>
        <translation>Requête %1 : PDU indécodable, abandonnée</translation>
    </message>
    <message>
        <location line="+15" />
        <source>Request %1: refused (%2, community differs), dropped</source>
        <translation>Requête %1 : refusée (%2, communauté différente), abandonnée</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Requête %1 : type de PDU %2 non pris en charge, abandonnée</translation>
    </message>
    <message>
        <location line="+8" />
        <source>Request %1: could not encode the answer</source>
        <translation>Requête %1 : impossible d'encoder la réponse</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation>Requête %1 : %2 répondue(s) (%3 varbinds), %4 réponse(s) jusqu'ici</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Request %1: dropped on purpose</source>
        <translation>Requête %1 : abandonnée volontairement</translation>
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
        <translation>Impossible d’écouter sur tls:%1 : le port est utilisé par l’écouteur TCP</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Client CA bundle</source>
        <translation>Bundle de CA client</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Client CA bundle (PEM)</source>
        <translation>Bundle de CA client (PEM)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Key passphrase</source>
        <translation>Phrase secrète de la clé</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Écouter en TLS (SNMP sur TLS)</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Listening on %1, community "%2"</source>
        <translation>En écoute sur %1, communauté &quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Bundle de CA PEM utilisé pour vérifier les certificats client</translation>
    </message>
    <message>
        <location line="-26" />
        <source>PEM certificate file</source>
        <translation>Fichier de certificat PEM</translation>
    </message>
    <message>
        <location line="+4" />
        <source>PEM private key file</source>
        <translation>Fichier de clé privée PEM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Require a client certificate</source>
        <translation>Exiger un certificat client</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server certificate</source>
        <translation>Certificat du serveur</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server certificate (PEM)</source>
        <translation>Certificat du serveur (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>Server key</source>
        <translation>Clé du serveur</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Server private key (PEM)</source>
        <translation>Clé privée du serveur (PEM)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>TCP port</source>
        <translation>Port TCP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2 : %3</translation>
    </message>
    <message>
        <location line="+16" />
        <source>TLS connection from %1:%2</source>
        <translation>Connexion TLS depuis %1:%2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>TLS listening on port %1</source>
        <translation>Écoute TLS sur le port %1</translation>
    </message>
    <message>
        <location line="+9" />
        <source>TLS port</source>
        <translation>Port TLS</translation>
    </message>
    <message>
        <location line="+7" />
        <source>UDP port</source>
        <translation>Port UDP</translation>
    </message>
    <message>
        <location line="+10" />
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>un bundle de CA client est nécessaire pour vérifier les certificats client</translation>
    </message>
    <message>
        <location line="+12" />
        <source>certificate file not readable</source>
        <translation>fichier de certificat illisible</translation>
    </message>
    <message>
        <location line="+3" />
        <source>certificate is not a valid PEM certificate</source>
        <translation>le certificat n’est pas un certificat PEM valide</translation>
    </message>
    <message>
        <location line="+3" />
        <source>client CA file holds no PEM certificates</source>
        <translation>le fichier de CA client ne contient aucun certificat PEM</translation>
    </message>
    <message>
        <location line="+10" />
        <source>client CA file not readable</source>
        <translation>fichier de CA client illisible</translation>
    </message>
    <message>
        <location line="+4" />
        <source>key file not readable</source>
        <translation>fichier de clé illisible</translation>
    </message>
    <message>
        <location line="+12" />
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>la clé n’est pas une clé PEM lisible (phrase secrète incorrecte ?)</translation>
    </message>
    <message>
        <location line="+4" />
        <source>tcp port %1</source>
        <translation>port tcp %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tcp port %1: %2</source>
        <translation>port tcp %1 : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1</source>
        <translation>port tls %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>tls port %1: %2</source>
        <translation>port tls %1 : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>port tls %1 : TCP et TLS sont tous deux basés sur TCP et ne peuvent pas partager ce port ; attribuez un autre port à l’un des deux</translation>
    </message>
    <message>
        <location line="+38" />
        <source>udp port %1</source>
        <translation>port udp %1</translation>
    </message>
    <message>
        <location line="+1" />
        <source>udp port %1: %2</source>
        <translation>port udp %1 : %2</translation>
    </message></context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="+38" />
        <source>Poll graph</source>
        <translation>Graphique d'interrogation</translation>
    </message>
    <message>
        <location line="+1" />
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Aucun échantillon pour l'instant. Le graphique se remplit au fil de l'interrogation.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="+64" />
        <source>%1 is not set.</source>
        <translation>%1 n'est pas défini.</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 must be an absolute path: %2</source>
        <translation>%1 doit être un chemin absolu : %2</translation>
    </message>
    <message>
        <location line="+7" />
        <source>%1 must not contain "..": %2</source>
        <translation>%1 ne doit pas contenir ".." : %2</translation>
    </message>
    <message>
        <location line="+8" />
        <source>%1 does not exist: %2</source>
        <translation>%1 n'existe pas : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a directory: %2</source>
        <translation>%1 n'est pas un répertoire : %2</translation>
    </message>
    <message>
        <location line="+5" />
        <source>%1 is not a file: %2</source>
        <translation>%1 n'est pas un fichier : %2</translation>
    </message>
    <message>
        <location line="+22" />
        <source>cannot read the certificate: %1</source>
        <translation>impossible de lire le certificat : %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>not a PEM certificate: %1</source>
        <translation>pas un certificat PEM : %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>cannot read the private key: %1</source>
        <translation>impossible de lire la clé privée : %1</translation>
    </message>
    <message>
        <location line="+134" />
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Le nom de sécurité TLS est vide. L'agent le déduit du certificat client et le contrôle d'accès est vérifié par rapport à celui-ci.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Unsupported minimum TLS version.</source>
        <translation>Version TLS minimale non prise en charge.</translation>
    </message>
    <message>
        <location line="+37" />
        <source>The private key does not belong to the certificate: %1</source>
        <translation>La clé privée n'appartient pas au certificat : %1</translation>
    </message>
    <message>
        <location line="+8" />
        <source>The client certificate is not valid yet: %1</source>
        <translation>Le certificat client n'est pas encore valide : %1</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The client certificate has expired: %1</source>
        <translation>Le certificat client a expiré : %1</translation>
    </message>
    <message>
        <location line="+13" />
        <source>Cannot allocate the trust store.</source>
        <translation>Impossible d'allouer le magasin de confiance.</translation>
    </message>
    <message>
        <location line="+11" />
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Le magasin de confiance ne contient aucun certificat de CA utilisable (pour un répertoire, exécutez c_rehash) : %1</translation>
    </message>
    <message>
        <location line="+15" />
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>L'empreinte épinglée doit être un condensat SHA-256 (64 chiffres hexadécimaux).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="+255" />
        <source>Trap log (%1)</source>
        <translation>Journal des traps (%1)</translation>
    </message>
    <message>
        <location line="+290" />
        <source>Export All Traps…</source>
        <translation>Exporter tous les traps…</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Export Selected Traps…</source>
        <translation>Exporter les traps sélectionnés…</translation>
    </message>
    <message>
        <location line="+3" />
        <source>Clear Log</source>
        <translation>Effacer le journal</translation>
    </message>
    <message>
        <location line="+26" />
        <location line="+13" />
        <location line="+16" />
        <source>Export traps</source>
        <translation>Exporter les traps</translation>
    </message>
    <message>
        <location line="-28" />
        <source>There is no trap to export.</source>
        <translation>Aucun trap à exporter.</translation>
    </message>
    <message>
        <location line="+4" />
        <source>CSV file (*.csv)</source>
        <translation>Fichier CSV (*.csv)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>JSON file (*.json)</source>
        <translation>Fichier JSON (*.json)</translation>
    </message>
    <message>
        <location line="+24" />
        <source>Cannot write %1: %2</source>
        <translation>Impossible d'écrire %1 : %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location line="-516" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Nom :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location line="+4" />
        <location line="+30" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="-25" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Unités :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+5" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+6" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Référence :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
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
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location line="+16" />
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Entreprise :&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location line="+7" />
        <source>Community: %1</source>
        <translation>Communauté : %1</translation>
    </message>
    <message>
        <location line="+12" />
        <source>Bindings (%1)</source>
        <translation>Liaisons (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <location filename="../trapreceiver.cpp" line="+273" />
        <source>Cannot listen on %1: %2</source>
        <translation>Impossible d'écouter sur %1 : %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="+22" />
        <source>SNMPv3 USM Profiles</source>
        <translation>Profils USM SNMPv3</translation>
    </message>
    <message>
        <location line="+50" />
        <source>Security</source>
        <translation>Sécurité</translation>
    </message>
    <message>
        <location line="+29" />
        <location line="+46" />
        <source>None</source>
        <translation>Aucun</translation>
    </message>
    <message>
        <location line="+38" />
        <source>Privacy Protocol</source>
        <translation>Protocole de confidentialité</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Password</source>
        <translation>Mot de passe d'authentification</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Authentication Protocol</source>
        <translation>Protocole d'authentification</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Privacy Password</source>
        <translation>Mot de passe de confidentialité</translation>
    </message>
    <message>
        <location line="+14" />
        <source>User</source>
        <translation>Utilisateur</translation>
    </message>
    <message>
        <location line="+28" />
        <source>Security User Name</source>
        <translation>Nom d'utilisateur de sécurité</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="+547" />
        <source>The passphrase is shorter than 8 octets (RFC 3414's minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>La phrase de passe fait moins de 8 octets (minimum de la RFC 3414 ; elle est localisée à partir de ses octets UTF-8, et les caractères non ASCII comptent pour plus d'un octet chacun).</translation>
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
        <translation>&amp;Nouveau profil USM</translation>
    </message>
    <message>
        <location line="+2" />
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Supprimer le profil USM</translation>
    </message>
    <message>
        <location line="+132" />
        <source>USM users</source>
        <translation>Utilisateurs USM</translation>
    </message>
    <message>
        <location line="+9" />
        <source>SnmpB could not save the USM users: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>SnmpB n'a pas pu enregistrer les utilisateurs USM : le magasin d'identifiants du système d'exploitation est inaccessible, par exemple parce que le trousseau est verrouillé. Rien n'a été écrit ; les utilisateurs sur le disque sont inchangés.</translation>
    </message>
    <message>
        <location line="+115" />
        <source>Actions</source>
        <translation>Actions</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="+16" />
        <source>Multiple Variable Bindings</source>
        <translation>Liaisons de variables multiples</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Binding Operation</source>
        <translation>Opération de liaison</translation>
    </message>
    <message>
        <location line="+84" />
        <source>&amp;Close</source>
        <translation>&amp;Fermer</translation>
    </message>
    <message>
        <location line="+17" />
        <source>SNMP Operation</source>
        <translation>Opération SNMP</translation>
    </message>
    <message>
        <location line="-95" />
        <source>&amp;New</source>
        <translation>&amp;Nouveau</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Edit</source>
        <translation>&amp;Modifier</translation>
    </message>
    <message>
        <location line="+14" />
        <source>&amp;Delete</source>
        <translation>&amp;Supprimer</translation>
    </message>
    <message>
        <location line="+11" />
        <source>Delete A&amp;ll</source>
        <translation>Supprimer &amp;tout</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move &amp;Up</source>
        <translation>Déplacer vers le &amp;haut</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Move Do&amp;wn</source>
        <translation>Déplacer vers le &amp;bas</translation>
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
        <translation>Nom</translation>
    </message>
    <message>
        <location line="+5" />
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Syntax</source>
        <translation>Syntaxe</translation>
    </message>
    <message>
        <location line="+5" />
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="+74" />
        <location line="+44" />
        <source>New VarBind</source>
        <translation>Nouveau VarBind</translation>
    </message>
    <message>
        <location line="+34" />
        <location line="+6" />
        <source>Edit VarBind</source>
        <translation>Modifier VarBind</translation>
    </message>
    <message>
        <location line="-5" />
        <source>Select a single variable binding</source>
        <translation>Sélectionnez une seule liaison de variable</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="+49" />
        <source>changed</source>
        <translation>modifié</translation>
    </message>
    <message>
        <location line="+33" />
        <source>previous: %1</source>
        <translation>précédent : %1</translation>
    </message>
    <message>
        <location line="+34" />
        <source>Object</source>
        <translation>Objet</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Status</source>
        <translation>Statut</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Changed</source>
        <translation>Modifié</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="+28" />
        <source>Add Current</source>
        <translation>Ajouter l'actuel</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Épingler l'OID actuellement affiché dans la barre d'adresse</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Add watch</source>
        <translation>Ajouter une surveillance</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Remove</source>
        <translation>Retirer</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove the selected watch (Delete)</source>
        <translation>Retirer la surveillance sélectionnée (Suppr.)</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Remove watch</source>
        <translation>Retirer la surveillance</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refresh</source>
        <translation>Actualiser</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Query every watch against the currently selected agent</source>
        <translation>Interroger toutes les surveillances auprès de l'agent actuellement sélectionné</translation>
    </message>
    <message>
        <location line="+1" />
        <source>Refresh watches</source>
        <translation>Actualiser les surveillances</translation>
    </message>
    <message>
        <location line="+14" />
        <source>Watches</source>
        <translation>Surveillances</translation>
    </message>
    <message>
        <location line="+92" />
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Aucune surveillance épinglée pour l'instant. Ajoutez-en une depuis la barre d'adresse.</translation>
    </message>
    <message>
        <location line="+22" />
        <source>%1 watches restored from the previous session.</source>
        <translation>%1 surveillances restaurées depuis la session précédente.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Le champ OID est vide. Sélectionnez un objet dans l'arbre MIB ou une ligne de résultat, ou saisissez un OID, puis ajoutez à nouveau la surveillance.</translation>
    </message>
    <message>
        <location line="+13" />
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>%1 est déjà épinglé. Une surveillance répond une fois à une question, pas deux.</translation>
    </message>
    <message>
        <location line="+6" />
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>%1 épinglé. Appuyez sur Actualiser pour l'interroger.</translation>
    </message>
    <message>
        <location line="+10" />
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Rien à actualiser. Ajoutez d'abord une surveillance.</translation>
    </message>
    <message>
        <location line="+7" />
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>La session SNMP n'est pas prête. Vérifiez le message de démarrage dans l'onglet Journal, puis actualisez à nouveau.</translation>
    </message>
    <message>
        <location line="+54" />
        <source>%1 answered</source>
        <translation>%1 a répondu</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 failed</source>
        <translation>%1 a échoué</translation>
    </message>
    <message>
        <location line="+1" />
        <source>%1 changed</source>
        <translation>%1 a changé</translation>
    </message>
    <message>
        <location line="+2" />
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>%1 non interrogé : la requête a échoué et les surveillances restantes s'adressent au même agent.</translation>
    </message>
    <message>
        <location line="+2" />
        <source>Refreshed %1 watches: %2.</source>
        <translation>%1 surveillances actualisées : %2.</translation>
    </message>
    <message>
        <location line="+1" />
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location line="+19" />
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Aucune surveillance sélectionnée. Cliquez ou utilisez les flèches pour sélectionner une ligne, puis supprimez-la.</translation>
    </message>
    <message>
        <location line="+9" />
        <source>Removed the watch for %1.</source>
        <translation>Surveillance de %1 supprimée.</translation>
    </message>
</context>
</TS>