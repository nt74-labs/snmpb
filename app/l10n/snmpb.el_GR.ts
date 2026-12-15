<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="el_GR">
<context>
    <name>Agent</name>
    <message>
        <location filename="../agent.cpp" line="162"/>
        <source>not listening</source>
        <translation>Δεν κάνει ακρόαση</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="163"/>
        <source>reception disabled: %1</source>
        <translation>Η λήψη απενεργοποιήθηκε: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="165"/>
        <source>listening on %1</source>
        <translation>Ακρόαση στο %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="190"/>
        <location filename="../agent.cpp" line="191"/>
        <source>Rejected</source>
        <translation>Απορρίφθηκε</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="192"/>
        <source>Unknown</source>
        <translation>Άγνωστο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="203"/>
        <source>Notification rejected: %1</source>
        <translation>Η ειδοποίηση απορρίφθηκε: %1</translation>
    </message>
    <message>
        <source>Trap reception on %1 stopped: the socket failed permanently.</source>
        <translation type="vanished">Η λήψη traps στο %1 σταμάτησε: το socket απέτυχε οριστικά.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="301"/>
        <source>The SNMPv3 engine boot counter could not be read from %1:
%2.

SNMPv3 requests still work; the counter starts from zero, so an agent that remembers this client may answer NotInTimeWindow until it is relearned.</source>
        <translation>Ο μετρητής εκκίνησης του SNMPv3 engine δεν ήταν δυνατό να διαβαστεί από το %1:
%2.

Οι αιτήσεις SNMPv3 λειτουργούν ακόμη· ο μετρητής ξεκινά από το μηδέν, οπότε ένας agent που θυμάται αυτόν τον client μπορεί να απαντήσει NotInTimeWindow μέχρι να τον μάθει ξανά.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="310"/>
        <location filename="../agent.cpp" line="328"/>
        <location filename="../agent.cpp" line="339"/>
        <location filename="../agent.cpp" line="696"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="320"/>
        <source>The SNMPv3 engine boot counter could not be written to %1:
%2.

Fix the permissions of that directory. Without the counter, an agent may reject this client&apos;s requests as replays after a restart.</source>
        <translation>Ο μετρητής εκκίνησης του SNMPv3 engine δεν ήταν δυνατό να εγγραφεί στο %1:
%2.

Διορθώστε τα δικαιώματα αυτού του καταλόγου. Χωρίς τον μετρητή, ένας agent μπορεί να απορρίψει τις αιτήσεις αυτού του client ως replay μετά από επανεκκίνηση.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="333"/>
        <source>The SNMPv3 message processing model could not be created: %1.

SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.</source>
        <translation>Το μοντέλο επεξεργασίας μηνυμάτων SNMPv3 δεν ήταν δυνατό να δημιουργηθεί: %1.

Τα SNMPv1 και v2c δεν επηρεάζονται· οι αιτήσεις SNMPv3 θα αποτυγχάνουν μέχρι να διορθωθεί αυτό.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="358"/>
        <location filename="../agent.cpp" line="372"/>
        <source>The USM user file %1 could not be loaded (%2). SNMPv3 requests will fail with Unknown SecurityName until the users are re-entered.</source>
        <translation>Το αρχείο χρηστών USM %1 δεν ήταν δυνατό να φορτωθεί (%2). Οι αιτήσεις SNMPv3 θα αποτυγχάνουν με Unknown SecurityName μέχρι να εισαχθούν ξανά οι χρήστες.</translation>
    </message>
    <message>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation type="vanished">Η συνεδρία SNMP δεν είναι έτοιμη. Ελέγξτε το μήνυμα εκκίνησης στην καρτέλα Log.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="712"/>
        <source>The OID of this request is not valid: %1</source>
        <translation>Το OID αυτής της αίτησης δεν είναι έγκυρο: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="721"/>
        <source>The TLS profile &quot;%1&quot; requires SNMPv3 (TSM). Select SNMPv3 for this agent.</source>
        <translation>Το προφίλ TLS &quot;%1&quot; απαιτεί SNMPv3 (TSM). Επιλέξτε SNMPv3 για αυτόν τον agent.</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation type="vanished">Μη έγκυρη διεύθυνση ή όνομα DNS: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="755"/>
        <source>The TLS settings of profile &quot;%1&quot; cannot be used: %2</source>
        <translation>Οι ρυθμίσεις TLS του προφίλ &quot;%1&quot; δεν μπορούν να χρησιμοποιηθούν: %2</translation>
    </message>
    <message>
        <source>Could not establish the TLS context of profile &quot;%1&quot;: %2</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία του πλαισίου TLS του προφίλ &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="871"/>
        <source>Could not send the %1 request: %2</source>
        <translation>Δεν ήταν δυνατή η αποστολή της αίτησης %1: %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1678"/>
        <location filename="../agent.cpp" line="1892"/>
        <source>Query started</source>
        <translation>Το ερώτημα ξεκίνησε</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1712"/>
        <source>Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.</source>
        <translation>Ολοκληρώθηκε: 1 αίτηση, 1 αντικείμενο — ένα μόνο αντικείμενο χωρίς τίποτα από κάτω, οπότε χρησιμοποιήθηκε GET.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1300"/>
        <source>The response contained no variable bindings</source>
        <translation>Η απόκριση δεν περιείχε δεσμεύσεις μεταβλητών</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1497"/>
        <source>OID not increasing: the walk stopped at %1</source>
        <translation>Το OID δεν αυξάνεται: η walk σταμάτησε στο %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1537"/>
        <source>Stopped after %1 request(s), %2 object(s)</source>
        <translation>Σταμάτησε μετά από %1 αίτηση/-εις, %2 αντικείμενο/-α</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1539"/>
        <source>Finished: %1 request(s), %2 object(s)</source>
        <translation>Ολοκληρώθηκε: %1 αίτηση/-εις, %2 αντικείμενο/-α</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο agent στο %1:%2 δεν απάντησε στην αίτηση engine-ID του RFC 5343:
%3

Είτε η σύνδεση TLS δεν εγκαθιδρύθηκε ποτέ, είτε εγκαθιδρύθηκε και ο agent δεν απαντά στο snmpEngineID.0. Ελέγξτε ότι ο agent εξυπηρετεί TLS σε αυτή τη θύρα και ότι εμπιστεύεται αυτό το πιστοποιητικό client· αν ισχύουν και τα δύο, εισαγάγετε το engine ID του agent στο πεδίο SNMPv3 context του προφίλ.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation type="vanished">Η σύνδεση TLS με %1:%2 απέτυχε πριν από την ανταλλαγή engine ID:
%3

Ελέγξτε ότι ο agent δέχεται TLS σε αυτή τη θύρα και ότι εμπιστεύεται αυτό το πιστοποιητικό client.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Η απάντηση engine ID του agent δεν περιείχε varbind.

Εισαγάγετε το engine ID του agent στο πεδίο SNMPv3 context του προφίλ.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο agent απάντησε στην αίτηση engine ID με %1.

Εισαγάγετε το engine ID του agent στο πεδίο SNMPv3 context του προφίλ.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο agent επέστρεψε κενό engine ID.

Εισαγάγετε το engine ID του agent στο πεδίο SNMPv3 context του προφίλ.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="623"/>
        <source>The request was not built: the current agent profile cannot be used (see the message just shown).</source>
        <translation>Η αίτηση δεν δημιουργήθηκε: το τρέχον προφίλ agent δεν μπορεί να χρησιμοποιηθεί (δείτε το μήνυμα που μόλις εμφανίστηκε).</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="645"/>
        <source>The agent profile &quot;%1&quot; no longer exists. Re-add it or remove this series from the poll.</source>
        <translation>Το προφίλ agent &quot;%1&quot; δεν υπάρχει πλέον. Προσθέστε το ξανά ή αφαιρέστε αυτή τη σειρά από το poll.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="784"/>
        <source>The agent did not answer: %1</source>
        <translation>Ο agent δεν απάντησε: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="798"/>
        <source>The agent refused the request: %1</source>
        <translation>Ο agent αρνήθηκε την αίτηση: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="821"/>
        <source>End of MIB View</source>
        <translation>End of MIB View</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1006"/>
        <source>INFORM not answered: %1</source>
        <translation>Δεν υπήρξε απάντηση στο INFORM: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1622"/>
        <source>%1: %2 %3, %4/s, %5 s</source>
        <translation>%1: %2 %3, %4/s, %5 s</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1629"/>
        <source> - large result, Esc stops it</source>
        <translation> - μεγάλο αποτέλεσμα, Esc για διακοπή</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2171"/>
        <source>Could not read the table: could not send %1</source>
        <translation>Δεν ήταν δυνατή η ανάγνωση του πίνακα: δεν ήταν δυνατή η αποστολή %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2432"/>
        <source>Collecting</source>
        <translation>Συλλογή</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2433"/>
        <source>rows</source>
        <translation>γραμμές</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2464"/>
        <source>Stopped after %1 request(s), %2 row(s)</source>
        <translation>Σταμάτησε μετά από %1 αίτηση/-εις, %2 γραμμή/-ές</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1107"/>
        <location filename="../agent.cpp" line="1119"/>
        <location filename="../agent.cpp" line="1142"/>
        <source>Loading %1…</source>
        <translation>Φόρτωση %1…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1255"/>
        <location filename="../agent.cpp" line="2140"/>
        <source>Transport error: %1</source>
        <translation>Σφάλμα μεταφοράς: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1430"/>
        <source>nothing at or below %1; the agent&apos;s next object is %2</source>
        <translation>τίποτα στο %1 ή κάτω από αυτό· το επόμενο αντικείμενο του πράκτορα είναι το %2</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1460"/>
        <source> — %1 is the node of a scalar; its instance is %1.0</source>
        <translation> — Το %1 είναι κόμβος ενός scalar· το στιγμιότυπό του είναι %1.0</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1464"/>
        <source> — %1 is a %2 node, not an instance; use Get Next, Bulk or Walk to reach the instances below it</source>
        <translation> — Το %1 είναι κόμβος %2, όχι στιγμιότυπο· χρησιμοποιήστε Get Next, Bulk ή Walk για να φτάσετε στα στιγμιότυπα κάτω από αυτό</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1469"/>
        <source>table</source>
        <translation>πίνακας</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1471"/>
        <source>table column</source>
        <translation>στήλη πίνακα</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1472"/>
        <source>group</source>
        <translation>ομάδα</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1507"/>
        <source>Walking</source>
        <translation>Περιήγηση</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1508"/>
        <source>objects</source>
        <translation>αντικείμενα</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1530"/>
        <source>Finished: 0 object(s): the agent returned nothing at or below %1.</source>
        <translation>Ολοκληρώθηκε: 0 αντικείμενα: ο πράκτορας δεν επέστρεψε τίποτα στο %1 ή κάτω από αυτό.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1532"/>
        <source>Finished: 0 object(s): %1.</source>
        <translation>Ολοκληρώθηκε: 0 αντικείμενα: %1.</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1546"/>
        <source>, %1 duplicate OID(s) collapsed</source>
        <translation>, αφαιρέθηκαν %1 διπλότυπα OID</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1366"/>
        <source>Set finished: %1 object(s)</source>
        <translation>Το Set ολοκληρώθηκε: %1 αντικείμενα</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1368"/>
        <source>Set failed: %1</source>
        <translation>Το Set απέτυχε: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2027"/>
        <source>Aborting: the selection is not a table or a row</source>
        <translation>Διακοπή: η επιλογή δεν είναι πίνακας ή γραμμή</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2038"/>
        <source>Aborting: the table has no row</source>
        <translation>Διακοπή: ο πίνακας δεν έχει γραμμή</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2062"/>
        <source>Instance</source>
        <translation>Στιγμιότυπο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2063"/>
        <source>Collecting table objects…</source>
        <translation>Συλλογή αντικειμένων πίνακα…</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2277"/>
        <source>OID not increasing: the agent returned %1 again</source>
        <translation>Το OID δεν αυξάνεται: ο πράκτορας επέστρεψε ξανά το %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2371"/>
        <location filename="../agent.cpp" line="2399"/>
        <source>not available</source>
        <translation>μη διαθέσιμο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2356"/>
        <source>Could not read the table: %1</source>
        <translation>Δεν ήταν δυνατή η ανάγνωση του πίνακα: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1240"/>
        <location filename="../agent.cpp" line="2131"/>
        <source>Timeout: no response from %1 after %2s x %3 retries</source>
        <translation>Χρονικό όριο: καμία απόκριση από %1 μετά από %2s x %3 επαναλήψεις</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="1259"/>
        <location filename="../agent.cpp" line="2142"/>
        <source>No response received: %1</source>
        <translation>Δεν ελήφθη απόκριση: %1</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2458"/>
        <source>Finished: %1 row(s)</source>
        <translation>Ολοκληρώθηκε: %1 γραμμές</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2525"/>
        <source>Select the table instance to query</source>
        <translation>Επιλέξτε το στιγμιότυπο πίνακα για υποβολή ερωτήματος</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2648"/>
        <source>Type the table instance to query</source>
        <translation>Πληκτρολογήστε το στιγμιότυπο πίνακα για υποβολή ερωτήματος</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2655"/>
        <source>Type an Instance</source>
        <translation>Πληκτρολογήστε ένα στιγμιότυπο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="815"/>
        <location filename="../agent.cpp" line="1355"/>
        <location filename="../agent.cpp" line="1442"/>
        <source>No Such Object</source>
        <translation>Δεν υπάρχει τέτοιο αντικείμενο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="818"/>
        <location filename="../agent.cpp" line="1357"/>
        <location filename="../agent.cpp" line="1444"/>
        <source>No Such Instance</source>
        <translation>Δεν υπάρχει τέτοιο στιγμιότυπο</translation>
    </message>
    <message>
        <location filename="../agent.cpp" line="2532"/>
        <source>Select Instance</source>
        <translation>Επιλογή στιγμιότυπου</translation>
    </message>
</context>
<context>
    <name>AgentProfile</name>
    <message>
        <location filename="../agentprofile.ui" line="94"/>
        <source>Profile</source>
        <translation>Προφίλ</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="115"/>
        <source>Name</source>
        <translation>Όνομα</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="136"/>
        <source>Target SNMP Agent</source>
        <translation>Πράκτορας SNMP προορισμού</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="157"/>
        <source>Address/hostname</source>
        <translation>Διεύθυνση/όνομα κεντρικού υπολογιστή</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="182"/>
        <source>Agent Port</source>
        <translation>Θύρα πράκτορα</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="231"/>
        <source>Timeout and Retries</source>
        <translation>Χρονικό όριο και επαναλήψεις</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="252"/>
        <source>Timeout (sec)</source>
        <translation>Χρονικό όριο (δευτ.)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="263"/>
        <source>Retries</source>
        <translation>Επαναλήψεις</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="303"/>
        <source>Select the SNMP version to use</source>
        <translation>Επιλέξτε την έκδοση SNMP που θα χρησιμοποιηθεί</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="306"/>
        <source>Supported SNMP Version</source>
        <translation>Υποστηριζόμενη έκδοση SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="424"/>
        <source>Community strings specific to SNMPv1/v2c can be entered here</source>
        <translation>Οι συμβολοσειρές κοινότητας ειδικά για SNMPv1/v2c μπορούν να εισαχθούν εδώ</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="427"/>
        <source>Communities</source>
        <extracomment>This has nothing to do with online/offline groups of people; rather, this is SNMP specific term, designating a piece of text used roughly as a password (or more like, a hidden directory name).</extracomment>
        <translation>Κοινότητες</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="458"/>
        <source>Read community</source>
        <translation>Κοινότητα ανάγνωσης</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="479"/>
        <source>Write community</source>
        <translation>Κοινότητα εγγραφής</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="22"/>
        <source>SNMP Agent Profiles</source>
        <translation>Προφίλ πρακτόρων SNMP</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="193"/>
        <source>Transport</source>
        <translation>Μεταφορά</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="196"/>
        <source>UDP is the SNMP default. TCP is RFC 3430, for agents that do not accept datagrams (or that a firewall only passes as a stream).</source>
        <translation>Το UDP είναι η προεπιλογή του SNMP. Το TCP είναι RFC 3430, για πράκτορες που δεν δέχονται datagrams (ή που ένα firewall τα περνά μόνο ως ροή).</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="206"/>
        <source>UDP (RFC 3417), TCP (RFC 3430) or TLS over TCP (RFC 6353). TLS requires SNMPv3 with the Transport Security Model (TSM); the USM user fields do not apply.</source>
        <translation>UDP (RFC 3417), TCP (RFC 3430) ή TLS over TCP (RFC 6353). Το TLS απαιτεί SNMPv3 με το Μοντέλο Ασφάλειας Μεταφοράς (TSM); τα πεδία χρήστη USM δεν ισχύουν.</translation>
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
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Γενικές ιδιότητες&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="493"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv1 / v2c Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες SNMPv1 / v2c&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="548"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;GETBULK Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες GETBULK&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="555"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="596"/>
        <source>Non repeaters</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Μη επαναληπτικά</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="603"/>
        <source>Max repetitions</source>
        <extracomment>this parameter is currently unused</extracomment>
        <translation>Μέγιστες επαναλήψεις</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="645"/>
        <source>SNMPv3 context</source>
        <translation>Πλαίσιο SNMPv3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="676"/>
        <source>Context Name</source>
        <translation>Όνομα πλαισίου</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="687"/>
        <source>Context Engine ID</source>
        <translation>Engine ID πλαισίου</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="704"/>
        <source>SNMPv3 user (USM)</source>
        <translation>Χρήστης SNMPv3 (USM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="725"/>
        <source>Security Level</source>
        <translation>Επίπεδο ασφάλειας</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="736"/>
        <source>Security Name</source>
        <translation>Όνομα ασφάλειας</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="748"/>
        <source>noAuthNoPriv</source>
        <extracomment>no authentication, no privacy</extracomment>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="753"/>
        <source>authNoPriv</source>
        <extracomment>authenticated plaintext (no privacy)</extracomment>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="758"/>
        <source>authPriv</source>
        <extracomment>both authentication and privacy protection (traffic encryption)</extracomment>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="772"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;SNMPv3 Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες SNMPv3&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="814"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;TLS Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες TLS&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="821"/>
        <source>TLS is SNMPv3 with the Transport Security Model (RFC 5591): the certificate proves the identity, so no USM user is used. The security name below must match what the agent derives from this client certificate (net-snmp: certSecName; SNMP4J: the certificate mapping). Paths must be absolute.</source>
        <translation>Το TLS είναι SNMPv3 με το Μοντέλο Ασφάλειας Μεταφοράς (RFC 5591): το πιστοποιητικό αποδεικνύει την ταυτότητα, οπότε δεν χρησιμοποιείται χρήστης USM. Το όνομα ασφάλειας παρακάτω πρέπει να αντιστοιχεί σε αυτό που εξάγει ο πράκτορας από αυτό το πιστοποιητικό πελάτη (net-snmp: certSecName; SNMP4J: η αντιστοίχιση πιστοποιητικού). Οι διαδρομές πρέπει να είναι απόλυτες.</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="831"/>
        <source>Client certificate</source>
        <translation>Πιστοποιητικό πελάτη</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="852"/>
        <source>Certificate (PEM)</source>
        <translation>Πιστοποιητικό (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="865"/>
        <location filename="../agentprofile.ui" line="885"/>
        <location filename="../agentprofile.ui" line="922"/>
        <source>…</source>
        <translation>…</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="872"/>
        <source>Private key (PEM)</source>
        <translation>Ιδιωτικό κλειδί (PEM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="892"/>
        <source>Key passphrase</source>
        <translation>Φράση πρόσβασης κλειδιού</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="909"/>
        <source>Trust store (CA)</source>
        <translation>Αποθήκη εμπιστοσύνης (CA)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="929"/>
        <source>Security name (TSM)</source>
        <translation>Όνομα ασφάλειας (TSM)</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="949"/>
        <source>Server verification</source>
        <translation>Επαλήθευση διακομιστή</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="970"/>
        <source>Expected server identity</source>
        <translation>Αναμενόμενη ταυτότητα διακομιστή</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="980"/>
        <source>profile address when empty</source>
        <translation>διεύθυνση προφίλ όταν είναι κενή</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="990"/>
        <source>Minimum TLS version</source>
        <translation>Ελάχιστη έκδοση TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1001"/>
        <source>TLS 1.2</source>
        <translation>TLS 1.2</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1006"/>
        <source>TLS 1.3</source>
        <translation>TLS 1.3</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1014"/>
        <source>Verify the server certificate identity</source>
        <translation>Επαλήθευση της ταυτότητας του πιστοποιητικού διακομιστή</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1024"/>
        <source>Pinned SHA-256 fingerprint</source>
        <translation>Καρφιτσωμένο δακτυλικό αποτύπωμα SHA-256</translation>
    </message>
    <message>
        <location filename="../agentprofile.ui" line="1034"/>
        <source>optional; AA:BB:… or 64 hex digits</source>
        <translation>προαιρετικό; AA:BB:… ή 64 δεκαεξαδικά ψηφία</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1066"/>
        <location filename="../agentprofile.cpp" line="1091"/>
        <location filename="../agentprofile.cpp" line="1124"/>
        <source>SnmpB error</source>
        <translation>Σφάλμα SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1067"/>
        <location filename="../agentprofile.cpp" line="1092"/>
        <location filename="../agentprofile.cpp" line="1125"/>
        <source>At least one protocol must be selected
</source>
        <translation>Πρέπει να επιλεγεί τουλάχιστον ένα πρωτόκολλο
</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1423"/>
        <source>The community must not be empty (RFC 3584 bounds it at 1..255 octets).</source>
        <translation>Το πεδίο community δεν πρέπει να είναι κενό (το RFC 3584 το περιορίζει σε 1..255 byte).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1426"/>
        <source>The community is longer than 255 bytes on the wire (RFC 3584&apos;s bound; non-ASCII characters count more than one byte each).</source>
        <translation>Το community είναι μεγαλύτερο από 255 byte στο δίκτυο (όριο του RFC 3584· οι μη ASCII χαρακτήρες μετρούν περισσότερα από ένα byte ο καθένας).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1431"/>
        <location filename="../agentprofile.cpp" line="1552"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1541"/>
        <source>The context engine ID must be an even number of hexadecimal digits (for example 80001f8880e9c1f96b132c0600000000).</source>
        <translation>Το context engine ID πρέπει να έχει άρτιο αριθμό δεκαεξαδικών ψηφίων (για παράδειγμα 80001f8880e9c1f96b132c0600000000).</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1546"/>
        <source>The context engine ID decodes to %1 octets but RFC 3411 bounds snmpEngineID at 5..32.</source>
        <translation>Το context engine ID αποκωδικοποιείται σε %1 byte, αλλά το RFC 3411 περιορίζει το snmpEngineID σε 5..32.</translation>
    </message>
</context>
<context>
    <name>AgentProfileManager</name>
    <message>
        <location filename="../agentprofile.cpp" line="184"/>
        <source>&amp;New agent profile</source>
        <translation>&amp;Νέο προφίλ πράκτορα</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="187"/>
        <source>&amp;Delete agent profile</source>
        <translation>&amp;Διαγραφή προφίλ πράκτορα</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="214"/>
        <source>IP address, IPv6 literal ([::1]), or DNS name (switch-01.example.net)</source>
        <translation>Διεύθυνση IP, IPv6 literal ([::1]) ή όνομα DNS (switch-01.example.net)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="421"/>
        <source>agent profiles</source>
        <translation>προφίλ πρακτόρων</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="431"/>
        <source>SnmpB could not save the agent profiles: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.</source>
        <translation>Το SnmpB δεν μπόρεσε να αποθηκεύσει τα προφίλ πρακτόρων: δεν ήταν δυνατή η πρόσβαση στο χώρο διαπιστευτηρίων του λειτουργικού συστήματος, για παράδειγμα επειδή το keyring είναι κλειδωμένο. Δεν γράφτηκε τίποτα· τα προφίλ στον δίσκο δεν άλλαξαν.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="494"/>
        <source>Agent profile</source>
        <translation>Προφίλ πράκτορα</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="504"/>
        <source>TLS profile</source>
        <translation>Προφίλ TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="505"/>
        <location filename="../agentprofile.cpp" line="995"/>
        <source>Profile &quot;%1&quot; cannot be used yet:

%2</source>
        <translation>Το προφίλ &quot;%1&quot; δεν μπορεί να χρησιμοποιηθεί ακόμη:

%2</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="729"/>
        <source>Select the TLS client certificate</source>
        <translation>Επιλογή πιστοποιητικού πελάτη TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="730"/>
        <source>PEM files (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Αρχεία PEM (*.pem *.crt *.cer);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="737"/>
        <source>Select the TLS client private key</source>
        <translation>Επιλογή ιδιωτικού κλειδιού πελάτη TLS</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="738"/>
        <source>PEM files (*.pem *.key);;All files (*)</source>
        <translation>Αρχεία PEM (*.pem *.key);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="745"/>
        <source>Select the TLS trust store (a CA file, or type a directory)</source>
        <translation>Επιλογή χώρου έμπιστων πιστοποιητικών TLS (αρχείο CA ή πληκτρολογήστε κατάλογο)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="746"/>
        <source>PEM files (*.pem *.crt);;All files (*)</source>
        <translation>Αρχεία PEM (*.pem *.crt);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="751"/>
        <source>Actions</source>
        <translation>Ενέργειες</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="983"/>
        <source>(unnamed profile)</source>
        <translation>(ανώνυμο προφίλ)</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="1002"/>
        <source>Profile &quot;%1&quot; has an invalid port &quot;%2&quot;.

A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.</source>
        <translation>Το προφίλ &quot;%1&quot; έχει μη έγκυρη θύρα &quot;%2&quot;.

Η θύρα είναι αριθμός από 1 έως 65535: το SNMP χρησιμοποιεί τη 161 για ερωτήματα και τη 162 για ειδοποιήσεις.</translation>
    </message>
</context>
<context>
    <name>AgentSimulatorDialog</name>
    <message>
        <location filename="../agentsimulator.cpp" line="99"/>
        <source>SnmpB Agent Simulator</source>
        <translation>Προσομοιωτής πράκτορα SnmpB</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="106"/>
        <source>Table rows</source>
        <translation>Γραμμές πίνακα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="113"/>
        <location filename="../agentsimulator.cpp" line="117"/>
        <location filename="../agentsimulator.cpp" line="364"/>
        <location filename="../agentsimulator.cpp" line="368"/>
        <source> ms</source>
        <translation> ms</translation>
    </message>
    <message>
        <source>Minimum delay before each answer</source>
        <translation type="vanished">Ελάχιστη καθυστέρηση πριν από κάθε απάντηση</translation>
    </message>
    <message>
        <source>Maximum delay before each answer</source>
        <translation type="vanished">Μέγιστη καθυστέρηση πριν από κάθε απάντηση</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="128"/>
        <source>GETBULK response cap (varbinds)</source>
        <translation>Όριο απόκρισης GETBULK (varbinds)</translation>
    </message>
    <message>
        <source>UDP port</source>
        <translation type="vanished">Θύρα UDP</translation>
    </message>
    <message>
        <source>TCP port</source>
        <translation type="vanished">Θύρα TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="152"/>
        <source>Listen on UDP</source>
        <translation>Ακρόαση σε UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="154"/>
        <source>Listen on TCP</source>
        <translation>Ακρόαση σε TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="156"/>
        <source>Listen on TLS (SNMP over TLS)</source>
        <translation>Ακρόαση σε TLS (SNMP μέσω TLS)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="168"/>
        <source>Transports</source>
        <translation>Μεταφορές</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="175"/>
        <source>TLS port</source>
        <translation>Θύρα TLS</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="185"/>
        <location filename="../agentsimulator.cpp" line="199"/>
        <location filename="../agentsimulator.cpp" line="214"/>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="186"/>
        <source>PEM certificate file</source>
        <translation>Αρχείο πιστοποιητικού PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="191"/>
        <source>Server certificate (PEM)</source>
        <translation>Πιστοποιητικό διακομιστή (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="196"/>
        <source>Server certificate</source>
        <translation>Πιστοποιητικό διακομιστή</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="200"/>
        <source>PEM private key file</source>
        <translation>Αρχείο ιδιωτικού κλειδιού PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="205"/>
        <source>Server private key (PEM)</source>
        <translation>Ιδιωτικό κλειδί διακομιστή (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="210"/>
        <source>Server key</source>
        <translation>Κλειδί διακομιστή</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="211"/>
        <source>Key passphrase</source>
        <translation>Φράση πρόσβασης κλειδιού</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="215"/>
        <source>PEM CA bundle used to verify client certificates</source>
        <translation>Δέσμη CA PEM που χρησιμοποιείται για επαλήθευση πιστοποιητικών πελάτη</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="221"/>
        <source>Client CA bundle (PEM)</source>
        <translation>Δέσμη CA πελάτη (PEM)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="226"/>
        <source>Client CA bundle</source>
        <translation>Δέσμη CA πελάτη</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="228"/>
        <source>Require a client certificate</source>
        <translation>Απαίτηση πιστοποιητικού πελάτη</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="232"/>
        <location filename="../agentsimulator.cpp" line="314"/>
        <source>Community</source>
        <translation>Κοινότητα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="261"/>
        <location filename="../agentsimulator.cpp" line="379"/>
        <source>never</source>
        <translation>ποτέ</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="262"/>
        <source>Drop every Nth request</source>
        <translation>Απόρριψη κάθε N-ης αίτησης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="263"/>
        <source>Send only half of each answer</source>
        <translation>Αποστολή μόνο του μισού κάθε απάντησης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="264"/>
        <source>Faults</source>
        <translation>Σφάλματα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="278"/>
        <source>Close</source>
        <translation>Κλείσιμο</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="285"/>
        <source>Closing this window stops the agent and releases the ports.</source>
        <translation>Το κλείσιμο αυτού του παραθύρου σταματά τον πράκτορα και απελευθερώνει τις θύρες.</translation>
    </message>
    <message>
        <source>Destination host</source>
        <translation type="vanished">Κεντρικός υπολογιστής προορισμού</translation>
    </message>
    <message>
        <source>Destination port</source>
        <translation type="vanished">Θύρα προορισμού</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="311"/>
        <source>Version</source>
        <translation>Έκδοση</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="316"/>
        <source>USM user</source>
        <translation>Χρήστης USM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="318"/>
        <source>noAuthNoPriv</source>
        <translation>noAuthNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="319"/>
        <source>authNoPriv</source>
        <translation>authNoPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="320"/>
        <source>authPriv</source>
        <translation>authPriv</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="321"/>
        <source>Security level</source>
        <translation>Επίπεδο ασφάλειας</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="323"/>
        <source>coldStart</source>
        <translation>coldStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="324"/>
        <source>warmStart</source>
        <translation>warmStart</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="325"/>
        <source>linkDown</source>
        <translation>linkDown</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="326"/>
        <source>linkUp</source>
        <translation>linkUp</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="327"/>
        <source>authenticationFailure</source>
        <translation>authenticationFailure</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="328"/>
        <source>egpNeighborLoss</source>
        <translation>egpNeighborLoss</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="329"/>
        <source>Custom</source>
        <translation>Προσαρμοσμένο</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="330"/>
        <source>Notification</source>
        <translation>Ειδοποίηση</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="332"/>
        <source>Numeric dotted OID, or a name from the loaded MIBs.</source>
        <translation>Αριθμητικό OID με τελείες ή όνομα από τα φορτωμένα MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="334"/>
        <source>Trap OID</source>
        <translation>OID παγίδας</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="337"/>
        <source>Specific code (v1 custom)</source>
        <translation>Ειδικός κωδικός (προσαρμοσμένο v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="339"/>
        <source>empty: the library&apos;s default enterprise</source>
        <translation>κενό: το προεπιλεγμένο enterprise της βιβλιοθήκης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="341"/>
        <source>Enterprise OID (v1)</source>
        <translation>Enterprise OID (v1)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="342"/>
        <source>Request acknowledgement (inform)</source>
        <translation>Επιβεβαίωση αιτήματος (inform)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="349"/>
        <source>One varbind per line, OID=type:value. Types: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. The OID is numeric or a name from the loaded MIBs.</source>
        <translation>Ένα varbind ανά γραμμή, OID=type:value. Τύποι: i integer, u unsigned, s string, x hex, d decimal hex, o object id, t timeticks, a address, b bits, U counter64. Το OID είναι αριθμητικό ή όνομα από τα φορτωμένα MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="354"/>
        <source>Payload varbinds</source>
        <translation>Varbinds του ωφέλιμου φορτίου</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="358"/>
        <source>Count</source>
        <translation>Πλήθος</translation>
    </message>
    <message>
        <source>Minimum delay between notifications</source>
        <translation type="vanished">Ελάχιστη καθυστέρηση μεταξύ ειδοποιήσεων</translation>
    </message>
    <message>
        <source>Maximum delay between notifications</source>
        <translation type="vanished">Μέγιστη καθυστέρηση μεταξύ ειδοποιήσεων</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="122"/>
        <location filename="../agentsimulator.cpp" line="373"/>
        <source>to</source>
        <translation>έως</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="124"/>
        <source>Answer delay range</source>
        <translation>Εύρος καθυστέρησης απάντησης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="145"/>
        <source>UDP</source>
        <translation>UDP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="148"/>
        <source>TCP</source>
        <translation>TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="150"/>
        <source>Ports</source>
        <translation>Θύρες</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="166"/>
        <source>IPv6</source>
        <translation>IPv6</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="192"/>
        <source>Certificates (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Πιστοποιητικά (*.pem *.crt *.cer);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="206"/>
        <source>Private keys (*.pem *.key);;All files (*)</source>
        <translation>Ιδιωτικά κλειδιά (*.pem *.key);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="222"/>
        <source>Certificate bundles (*.pem *.crt *.cer);;All files (*)</source>
        <translation>Δέσμες πιστοποιητικών (*.pem *.crt *.cer);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="300"/>
        <source>:</source>
        <translation>:</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="305"/>
        <source>Destination</source>
        <translation>Προορισμός</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="375"/>
        <source>Notification delay range</source>
        <translation>Εύρος καθυστέρησης ειδοποίησης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="380"/>
        <source>Drop every Nth notification</source>
        <translation>Απόρριψη κάθε N-οστής ειδοποίησης</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="381"/>
        <location filename="../agentsimulator.cpp" line="1155"/>
        <location filename="../agentsimulator.cpp" line="1241"/>
        <source>Send</source>
        <translation>Αποστολή</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="386"/>
        <source>Sends traps</source>
        <translation>Αποστέλλει traps</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="444"/>
        <source>Answers queries</source>
        <translation>Απαντά σε ερωτήματα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="518"/>
        <source>Not listening: the community must not be empty (RFC 3584 bounds it at 1..255).</source>
        <translation>Δεν γίνεται ακρόαση: η κοινότητα δεν πρέπει να είναι κενή (το RFC 3584 την περιορίζει στο εύρος 1..255).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="525"/>
        <source>Not listening: the community is %1 bytes on the wire, over RFC 3584&apos;s 255 (non-ASCII characters count more than one byte each).</source>
        <translation>Δεν γίνεται ακρόαση: η κοινότητα είναι %1 bytes στη μετάδοση, πάνω από το 255 του RFC 3584 (οι μη ASCII χαρακτήρες μετράνε περισσότερο από ένα byte ο καθένας).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="585"/>
        <source>udp port %1</source>
        <translation>θύρα udp %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="586"/>
        <source>udp port %1: %2</source>
        <translation>θύρα udp %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="590"/>
        <source>tcp port %1</source>
        <translation>θύρα tcp %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="591"/>
        <source>tcp port %1: %2</source>
        <translation>θύρα tcp %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="596"/>
        <source>tls port %1: TCP and TLS are both TCP-based and cannot share this port; give one of them another port</source>
        <translation>θύρα tls %1: Το TCP και το TLS βασίζονται και τα δύο στο TCP και δεν μπορούν να μοιράζονται αυτή τη θύρα· δώστε σε ένα από αυτά άλλη θύρα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="601"/>
        <source>tls port %1</source>
        <translation>θύρα tls %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="602"/>
        <source>tls port %1: %2</source>
        <translation>θύρα tls %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="607"/>
        <source>udp6 port %1</source>
        <translation>θύρα udp6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="608"/>
        <source>udp6 port %1: %2</source>
        <translation>θύρα udp6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="612"/>
        <source>tcp6 port %1</source>
        <translation>θύρα tcp6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="613"/>
        <source>tcp6 port %1: %2</source>
        <translation>θύρα tcp6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="621"/>
        <source>tls6 port %1</source>
        <translation>θύρα tls6 %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="622"/>
        <source>tls6 port %1: %2</source>
        <translation>θύρα tls6%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="630"/>
        <source>Not listening: no transport is enabled.</source>
        <translation>Δεν γίνεται ακρόαση: δεν είναι ενεργοποιημένο κανένα μεταφορικό πρωτόκολλο.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="643"/>
        <source>Listening on %1, community &quot;%2&quot;</source>
        <translation>Ακρόαση στο %1, κοινότητα &quot;%2&quot;</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="648"/>
        <source>Listening on %1</source>
        <translation>Ακρόαση στο %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="650"/>
        <source>Cannot listen on udp:%1: %2</source>
        <translation>Αδυναμία ακρόασης στο udp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="653"/>
        <source>Cannot listen on tcp:%1: %2</source>
        <translation>Αδυναμία ακρόασης στο tcp:%1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="656"/>
        <source>Cannot listen on tls:%1: the port is in use by the TCP listener</source>
        <translation>Αδυναμία ακρόασης στο tls:%1: η θύρα χρησιμοποιείται από τον ακροατή TCP</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="682"/>
        <source>Not listening: the dialog is closed; the ports are released.</source>
        <translation>Δεν γίνεται ακρόαση: ο διάλογος είναι κλειστός· οι θύρες έχουν ελευθερωθεί.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="702"/>
        <source>certificate file not readable</source>
        <translation>μη αναγνώσιμο αρχείο πιστοποιητικού</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="705"/>
        <source>certificate is not a valid PEM certificate</source>
        <translation>το πιστοποιητικό δεν είναι έγκυρο πιστοποιητικό PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="709"/>
        <source>key file not readable</source>
        <translation>μη αναγνώσιμο αρχείο κλειδιού</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="721"/>
        <source>key is not a readable PEM key (wrong passphrase?)</source>
        <translation>το κλειδί δεν είναι αναγνώσιμο κλειδί PEM (λάθος φράση πρόσβασης;)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="731"/>
        <source>client CA file not readable</source>
        <translation>μη αναγνώσιμο αρχείο CA πελάτη</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="734"/>
        <source>client CA file holds no PEM certificates</source>
        <translation>το αρχείο CA πελάτη δεν περιέχει πιστοποιητικά PEM</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="744"/>
        <source>a client CA bundle is needed to verify client certificates</source>
        <translation>απαιτείται δέσμη CA πελάτη για την επαλήθευση πιστοποιητικών πελάτη</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="752"/>
        <source>TLS listening on port %1</source>
        <translation>Ακρόαση TLS στη θύρα %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="768"/>
        <source>TLS connection from %1:%2</source>
        <translation>Σύνδεση TLS από %1:%2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="778"/>
        <source>TLS %1:%2: %3</source>
        <translation>TLS %1:%2: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="811"/>
        <source>Requests: %1, answered: %2, dropped: %3</source>
        <translation>Αιτήματα: %1, απαντήθηκαν: %2, απορρίφθηκαν: %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="870"/>
        <source>tcp: malformed BER header, connection closed</source>
        <translation>tcp: μη έγκυρη κεφαλίδα BER, η σύνδεση έκλεισε</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="872"/>
        <source>tcp: not an SNMP message (tag %1, length %2), connection closed</source>
        <translation>tcp: δεν είναι μήνυμα SNMP (ετικέτα %1, μήκος %2), η σύνδεση έκλεισε</translation>
    </message>
    <message>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation type="vanished">Αίτημα %1: μη αποκωδικοποιήσιμο datagram, απορρίφθηκε</translation>
    </message>
    <message>
        <source>Request %1: undecodable PDU, dropped</source>
        <translation type="vanished">Αίτημα %1: μη αποκωδικοποιήσιμη PDU, απορρίφθηκε</translation>
    </message>
    <message>
        <source>Request %1: refused (%2), dropped</source>
        <translation type="vanished">Αίτημα %1: απορρίφθηκε (%2), παραλείφθηκε</translation>
    </message>
    <message>
        <source>v3 is not served</source>
        <translation type="vanished">Η v3 δεν υποστηρίζεται</translation>
    </message>
    <message>
        <source>wrong community</source>
        <translation type="vanished">Λανθασμένο community</translation>
    </message>
    <message>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation type="vanished">Αίτημα %1: μη υποστηριζόμενος τύπος PDU %2, απορρίφθηκε</translation>
    </message>
    <message>
        <source>Request %1: could not encode the answer</source>
        <translation type="vanished">Αίτημα %1: δεν ήταν δυνατή η κωδικοποίηση της απάντησης</translation>
    </message>
    <message>
        <source>Request %1: %2 answered (%3 varbinds), %4 answer(s) so far</source>
        <translation type="vanished">Αίτημα %1: %2 απάντησε (%3 varbinds), %4 απάντηση(-εις) μέχρι στιγμής</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1001"/>
        <source>The trap OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Το OID παγίδας %1 δεν είναι ούτε αριθμητική μορφή με τελείες ούτε όνομα στα φορτωμένα MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1011"/>
        <source>The enterprise OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Το OID enterprise %1 δεν είναι ούτε αριθμητική μορφή με τελείες ούτε όνομα στα φορτωμένα MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1034"/>
        <source>The USM user %1 is not in the application&apos;s user table (USM Profiles).</source>
        <translation>Ο χρήστης USM %1 δεν βρίσκεται στον πίνακα χρηστών της εφαρμογής (Προφίλ USM).</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1070"/>
        <source>The payload line %1 is not OID=type:value.</source>
        <translation>Η γραμμή δεδομένων %1 δεν είναι OID=type:value.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1080"/>
        <source>The payload OID %1 is neither numeric dotted form nor a name in the loaded MIBs.</source>
        <translation>Το OID δεδομένων %1 δεν είναι ούτε αριθμητική μορφή με τελείες ούτε όνομα στα φορτωμένα MIB.</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1135"/>
        <source>Inform request %1 acknowledged</source>
        <translation>Το αίτημα Inform %1 επιβεβαιώθηκε</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1138"/>
        <source>Inform request %1 timed out</source>
        <translation>Το αίτημα Inform %1 έληξε (timeout)</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1141"/>
        <source>Inform request %1 could not be sent</source>
        <translation>Το αίτημα Inform %1 δεν μπόρεσε να σταλεί</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1164"/>
        <source>Cannot send: %1</source>
        <translation>Αδυναμία αποστολής: %1</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1172"/>
        <source>Stop</source>
        <translation>Διακοπή</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1182"/>
        <source>Burst finished: %1 sent, %2 dropped of %3</source>
        <translation>Η ριπή ολοκληρώθηκε: %1 στάλθηκαν, %2 απορρίφθηκαν από %3</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1193"/>
        <source>Notification %1: dropped on purpose</source>
        <translation>Ειδοποίηση %1: απορρίφθηκε σκόπιμα</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1206"/>
        <source>Notification %1: could not be built: %2</source>
        <translation>Ειδοποίηση %1: δεν ήταν δυνατή η δημιουργία: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1208"/>
        <source>Burst aborted after %1 sent, %2 dropped</source>
        <translation>Η ριπή διακόπηκε μετά την αποστολή %1, με %2 απορρίψεις</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1215"/>
        <source>Notification %1: send failed: %2</source>
        <translation>Ειδοποίηση %1: αποτυχία αποστολής: %2</translation>
    </message>
    <message>
        <location filename="../agentsimulator.cpp" line="1221"/>
        <source>Notification %1 of %2: %3 sent to %4:%5</source>
        <translation>Ειδοποίηση %1 από %2: %3 στάλθηκε στο %4:%5</translation>
    </message>
    <message>
        <source>Request %1: dropped on purpose</source>
        <translation type="vanished">Αίτημα %1: απορρίφθηκε σκόπιμα</translation>
    </message>
</context>
<context>
    <name>BasicMibView</name>
    <message>
        <location filename="../mibview.cpp" line="105"/>
        <source>Expand</source>
        <translation>Ανάπτυξη</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="108"/>
        <source>Collapse</source>
        <translation>Σύμπτυξη</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="111"/>
        <source>Find</source>
        <translation>Εύρεση</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="420"/>
        <source>Operations</source>
        <translation>Λειτουργίες</translation>
    </message>
</context>
<context>
    <name>Discovery</name>
    <message>
        <location filename="../discovery.cpp" line="279"/>
        <source>&amp;Add agent(s) to profile list</source>
        <translation>&amp;Προσθήκη πράκτορα(-ων) στη λίστα προφίλ</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="678"/>
        <source>Actions</source>
        <translation>Ενέργειες</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="757"/>
        <source>Agent profile</source>
        <translation>Προφίλ πράκτορα</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="758"/>
        <source>Select a valid agent profile before starting a discovery</source>
        <translation>Επιλέξτε ένα έγκυρο προφίλ πράκτορα πριν ξεκινήσετε μια ανίχνευση</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="806"/>
        <source>&quot;From&quot; address</source>
        <translation>Διεύθυνση «Από»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="807"/>
        <location filename="../discovery.cpp" line="820"/>
        <source>Invalid Address: %1</source>
        <translation>Μη έγκυρη διεύθυνση: %1</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="819"/>
        <source>&quot;To&quot; address</source>
        <translation>Διεύθυνση «Προς»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="834"/>
        <source>IP version mismatch</source>
        <translation>Ασυμφωνία έκδοσης IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="835"/>
        <source>IP address version mismatch: %1 -&gt; %2</source>
        <translation>Ασυμφωνία έκδοσης διεύθυνσης IP: %1 -&gt; %2</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="848"/>
        <location filename="../discovery.cpp" line="874"/>
        <source>IP transport</source>
        <translation>Μεταφορά IP</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="849"/>
        <source>IPv4 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Έχει καθοριστεί διεύθυνση IPv4, αλλά η μεταφορά δεν είναι διαθέσιμη (βλ. μενού Επιλογές-&gt;Προτιμήσεις-&gt;Μεταφορά)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="863"/>
        <location filename="../discovery.cpp" line="901"/>
        <source>Invalid address range</source>
        <translation>Μη έγκυρο εύρος διευθύνσεων</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="864"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos;</source>
        <translation>Η διεύθυνση «Προς» πρέπει να είναι μεγαλύτερη από τη διεύθυνση «Από»</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="875"/>
        <source>IPv6 address specified but transport is unavailable (see Options menu-&gt;Preferences-&gt;Transport)</source>
        <translation>Έχει καθοριστεί διεύθυνση IPv6, αλλά η μεταφορά δεν είναι διαθέσιμη (δείτε μενού Επιλογές-&gt;Προτιμήσεις-&gt;Μεταφορά)</translation>
    </message>
    <message>
        <location filename="../discovery.cpp" line="902"/>
        <source>&apos;To address&apos; must be greater than &apos;From address&apos; with a range no larger than 2^64 addresses</source>
        <translation>Η &apos;Προς διεύθυνση&apos; πρέπει να είναι μεγαλύτερη από την &apos;Από διεύθυνση&apos; με εύρος που δεν υπερβαίνει τις 2^64 διευθύνσεις</translation>
    </message>
    <message>
        <source>Transport</source>
        <translation type="vanished">Μεταφορά</translation>
    </message>
    <message>
        <source>Unsupported transport type</source>
        <translation type="vanished">Μη υποστηριζόμενος τύπος μεταφοράς</translation>
    </message>
</context>
<context>
    <name>FindDialog</name>
    <message>
        <location filename="../find.ui" line="16"/>
        <source>Find Text</source>
        <translation>Εύρεση κειμένου</translation>
    </message>
    <message>
        <location filename="../find.ui" line="54"/>
        <source>F&amp;ind:</source>
        <translation>Εύρ&amp;εση:</translation>
    </message>
    <message>
        <location filename="../find.ui" line="85"/>
        <source>Options</source>
        <translation>Επιλογές</translation>
    </message>
    <message>
        <location filename="../find.ui" line="106"/>
        <source>&amp;Whole words only</source>
        <translation>&amp;Μόνο ολόκληρες λέξεις</translation>
    </message>
    <message>
        <location filename="../find.ui" line="113"/>
        <source>Case &amp;sensitive</source>
        <translation>Διάκριση &amp;πεζών/κεφαλαίων</translation>
    </message>
    <message>
        <location filename="../find.ui" line="120"/>
        <source>Search &amp;backward</source>
        <translation>Αναζήτηση &amp;προς τα πίσω</translation>
    </message>
    <message>
        <location filename="../find.ui" line="174"/>
        <source>&amp;Find Next</source>
        <translation>&amp;Εύρεση επόμενου</translation>
    </message>
    <message>
        <location filename="../find.ui" line="164"/>
        <source>&amp;Close</source>
        <translation>&amp;Κλείσιμο</translation>
    </message>
</context>
<context>
    <name>GotoLineDialog</name>
    <message>
        <location filename="../gotoline.ui" line="16"/>
        <source>Go to Line</source>
        <translation>Μετάβαση σε γραμμή</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="37"/>
        <source>&amp;Line:</source>
        <translation>&amp;Γραμμή:</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="112"/>
        <source>&amp;Go to</source>
        <translation>&amp;Μετάβαση</translation>
    </message>
    <message>
        <location filename="../gotoline.ui" line="100"/>
        <source>&amp;Cancel</source>
        <translation>&amp;Ακύρωση</translation>
    </message>
</context>
<context>
    <name>HelpTopics</name>
    <message>
        <location filename="../manualhelp.cpp" line="35"/>
        <source>Getting started</source>
        <translation>Ξεκινώντας</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="36"/>
        <location filename="../manualhelp.cpp" line="37"/>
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
        <source>How to</source>
        <translation>Οδηγίες</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="49"/>
        <location filename="../manualhelp.cpp" line="50"/>
        <location filename="../manualhelp.cpp" line="51"/>
        <location filename="../manualhelp.cpp" line="52"/>
        <source>Reference</source>
        <translation>Αναφορά</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="53"/>
        <source>Troubleshooting</source>
        <translation>Αντιμετώπιση προβλημάτων</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="54"/>
        <source>Terminology</source>
        <translation>Ορολογία</translation>
    </message>
</context>
<context>
    <name>HexView</name>
    <message>
        <location filename="../hexview.cpp" line="45"/>
        <source>Raw bytes</source>
        <translation>Ακατέργαστα byte</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="47"/>
        <source>The bytes the agent sent, as a hexadecimal grid</source>
        <translation>Τα byte που έστειλε ο πράκτορας, ως δεκαεξαδικό πλέγμα</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="322"/>
        <source>ASCII</source>
        <translation>ASCII</translation>
    </message>
    <message>
        <location filename="../hexview.cpp" line="450"/>
        <source>(no octets)</source>
        <translation>(χωρίς οκτέτα)</translation>
    </message>
</context>
<context>
    <name>MainW</name>
    <message>
        <location filename="../mainw.ui" line="114"/>
        <source>Remote SNMP Agent</source>
        <translation>Απομακρυσμένος πράκτορας SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="295"/>
        <source>Query Results</source>
        <translation>Αποτελέσματα ερωτήματος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="442"/>
        <source>Verification log</source>
        <translation>Αρχείο καταγραφής επαλήθευσης</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="471"/>
        <source>Discovery</source>
        <extracomment>Scan, probing, IP range search</extracomment>
        <translation>Ανακάλυψη</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="492"/>
        <source>Options</source>
        <translation>Επιλογές</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="513"/>
        <source>secs.</source>
        <extracomment>abbreviated &quot;seconds&quot;</extracomment>
        <translation>δευτ.</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="544"/>
        <source>Use probe packet for SNMPv3</source>
        <translation>Χρήση πακέτου διερεύνησης για SNMPv3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="563"/>
        <source>Use settings from SNMP Agent profile</source>
        <translation>Χρήση ρυθμίσεων από προφίλ πράκτορα SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="661"/>
        <source>Scan range</source>
        <translation>Εύρος σάρωσης</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="736"/>
        <source>To address</source>
        <translation>Προς διεύθυνση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="747"/>
        <source>From address</source>
        <translation>Από διεύθυνση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="783"/>
        <source>Local subnet(s)</source>
        <translation>Τοπικά υποδίκτυα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="800"/>
        <source>IP networks</source>
        <translation>Δίκτυα IP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="823"/>
        <source>Name</source>
        <translation>Όνομα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="828"/>
        <source>Address/Port</source>
        <translation>Διεύθυνση/Θύρα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="833"/>
        <source>Protocol</source>
        <translation>Πρωτόκολλο</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="843"/>
        <source>Contact Person</source>
        <translation>Υπεύθυνος επικοινωνίας</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="848"/>
        <source>System Location</source>
        <translation>Τοποθεσία συστήματος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="853"/>
        <source>System Description</source>
        <translation>Περιγραφή συστήματος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="870"/>
        <source>Abort</source>
        <translation>Ματαίωση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="887"/>
        <source>Scan</source>
        <translation>Σάρωση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="35"/>
        <source>SnmpB — SNMP MIB Browser</source>
        <translation>SnmpB — Περιηγητής MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="28"/>
        <source>SnmpB - SNMP MIB Browser</source>
        <translation>SnmpB - Περιηγητής MIB SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="67"/>
        <location filename="../mainw.ui" line="218"/>
        <source>MIB tree</source>
        <translation>Δέντρο MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="185"/>
        <location filename="../mainw.ui" line="188"/>
        <source>SNMP agent settings</source>
        <translation>Ρυθμίσεις πράκτορα SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="261"/>
        <source>Object details</source>
        <translation>Λεπτομέρειες αντικειμένου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="315"/>
        <source>MIB Editor</source>
        <translation>Επεξεργαστής MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="358"/>
        <source>Loaded MIB module</source>
        <translation>Φορτωμένη ενότητα MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="533"/>
        <source>Timeout per protocol version</source>
        <translation>Χρονικό όριο ανά έκδοση πρωτοκόλλου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="628"/>
        <location filename="../mainw.ui" line="631"/>
        <source>Discovery agent settings</source>
        <translation>Ρυθμίσεις πράκτορα εντοπισμού</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="838"/>
        <source>Uptime</source>
        <translation>Χρόνος λειτουργίας</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="912"/>
        <source>Trap Receiver</source>
        <translation>Δέκτης παγίδων</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="955"/>
        <source>Trap log</source>
        <translation>Καταγραφή παγίδων</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="976"/>
        <source>#</source>
        <translation>#</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="981"/>
        <source>Date</source>
        <translation>Ημερομηνία</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="986"/>
        <source>Time</source>
        <translation>Ώρα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="991"/>
        <source>Timestamp</source>
        <translation>Χρονική σήμανση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="996"/>
        <source>Notification Type</source>
        <translation>Τύπος ειδοποίησης</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1001"/>
        <source>Message Type</source>
        <translation>Τύπος μηνύματος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1006"/>
        <source>Version</source>
        <translation>Έκδοση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1011"/>
        <source>Agent Address</source>
        <translation>Διεύθυνση πράκτορα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1016"/>
        <source>Agent Port</source>
        <translation>Θύρα πράκτορα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1346"/>
        <source>&amp;Settings</source>
        <translation>&amp;Ρυθμίσεις</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1353"/>
        <source>&amp;Language</source>
        <translation>&amp;Γλώσσα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1358"/>
        <source>&amp;Bookmarks</source>
        <translation>&amp;Σελιδοδείκτες</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1365"/>
        <source>Po&amp;lls</source>
        <translation>Ερω&amp;τήσεις</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1396"/>
        <source>&amp;New MIB Module…</source>
        <translation>&amp;Νέα ενότητα MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1411"/>
        <source>&amp;Open MIB Module…</source>
        <translation>&amp;Άνοιγμα ενότητας MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1426"/>
        <source>&amp;Save</source>
        <translation>&amp;Αποθήκευση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1441"/>
        <source>Save &amp;As…</source>
        <translation>Αποθήκευση &amp;ως…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1456"/>
        <source>Export &amp;Traps…</source>
        <translation>Εξαγωγή &amp;παγίδων…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1501"/>
        <source>&amp;About SnmpB</source>
        <translation>&amp;Σχετικά με το SnmpB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1512"/>
        <source>&amp;Reload MIB Index</source>
        <translation>&amp;Επαναφόρτωση ευρετηρίου MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1515"/>
        <source>F5</source>
        <translation>F5</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1518"/>
        <source>Re-read the MIB search paths and rebuild the MIB tree</source>
        <translation>Επανάγνωση των διαδρομών αναζήτησης MIB και αναδόμηση του δέντρου MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1523"/>
        <source>&amp;Import MIBs…</source>
        <translation>&amp;Εισαγωγή MIB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1526"/>
        <source>Ctrl+I</source>
        <translation>Ctrl+I</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1529"/>
        <source>Copy vendor MIB files into the library and load them</source>
        <translation>Αντιγράψτε τα αρχεία MIB του προμηθευτή στη βιβλιοθήκη και φορτώστε τα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1534"/>
        <source>MIB &amp;Library</source>
        <translation>&amp;Βιβλιοθήκη MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1537"/>
        <source>List every indexed MIB module</source>
        <translation>Καταγράψτε κάθε ευρετηριασμένη ενότητα MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1542"/>
        <source>&amp;Check Syntax</source>
        <translation>&amp;Έλεγχος σύνταξης</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1545"/>
        <source>Run the structural checks and list every finding</source>
        <translation>Εκτελέστε τους δομικούς ελέγχους και καταγράψτε κάθε εύρημα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1550"/>
        <source>&amp;Format Document</source>
        <translation>&amp;Μορφοποίηση εγγράφου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1553"/>
        <source>Re-indent the module the way the RFCs lay it out</source>
        <translation>Επαναστοιχίστε την ενότητα όπως ορίζουν τα RFC</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1562"/>
        <source>&amp;Verify MIB Syntax</source>
        <translation>&amp;Επαλήθευση σύνταξης MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1565"/>
        <source>Ctrl+Shift+V</source>
        <translation>Ctrl+Shift+V</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1570"/>
        <source>&amp;Extract MIB Module from RFC…</source>
        <translation>&amp;Εξαγωγή ενότητας MIB από RFC…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1575"/>
        <source>&amp;Agent Profiles…</source>
        <translation>&amp;Προφίλ πράκτορα…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1580"/>
        <source>&amp;MIB Tree</source>
        <translation>&amp;Δέντρο MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1585"/>
        <source>MIB M&amp;odules</source>
        <translation>Ενότητες &amp;MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1590"/>
        <source>MIB &amp;Editor</source>
        <translation>&amp;Επεξεργαστής MIB</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1595"/>
        <source>&amp;Discovery</source>
        <translation>&amp;Ανακάλυψη</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1600"/>
        <source>Trap &amp;Receiver</source>
        <translation>&amp;Δέκτης Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1605"/>
        <source>&amp;Log</source>
        <translation>&amp;Καταγραφή</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1625"/>
        <source>&amp;Polls</source>
        <translation>&amp;Δειγματοληψίες</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1640"/>
        <source>E&amp;xpand All</source>
        <translation>Ανάπτυξη &amp;όλων</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1645"/>
        <source>&amp;Collapse All</source>
        <translation>&amp;Σύμπτυξη όλων</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1650"/>
        <source>&amp;Keyboard Shortcuts</source>
        <translation>&amp;Συντομεύσεις πληκτρολογίου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1660"/>
        <source>About &amp;Qt</source>
        <translation>Σχετικά με το &amp;Qt</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1665"/>
        <source>SNMPv3 &amp;USM Profiles…</source>
        <extracomment>&quot;USM Profiles&quot; are just accounts, username-password pairs</extracomment>
        <translation>Προφίλ &amp;USM SNMPv3…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1683"/>
        <source>&amp;Preferences…</source>
        <translation>&amp;Προτιμήσεις…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1688"/>
        <source>&amp;Go to Line…</source>
        <translation>&amp;Μετάβαση στη γραμμή…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1703"/>
        <source>Find in Results</source>
        <translation>Εύρεση στα αποτελέσματα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1706"/>
        <source>Ctrl+Shift+F</source>
        <translation>Ctrl+Shift+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1715"/>
        <source>&amp;Find…</source>
        <translation>&amp;Εύρεση…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1727"/>
        <source>&amp;Replace…</source>
        <translation>&amp;Αντικατάσταση…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1735"/>
        <source>Find &amp;Next</source>
        <translation>Εύρεση &amp;επόμενου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1738"/>
        <source>Find Next</source>
        <translation>Εύρεση επόμενου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1749"/>
        <source>&amp;Multiple Variable Bindings…</source>
        <translation>&amp;Πολλαπλές δεσμεύσεις μεταβλητών…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1757"/>
        <source>&amp;Stop Walk</source>
        <translation>&amp;Διακοπή περιήγησης</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1047"/>
        <source>Trap content</source>
        <translation>Περιεχόμενο Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1093"/>
        <source>Trap info</source>
        <translation>Πληροφορίες Trap</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1129"/>
        <source>Log</source>
        <translation>Καταγραφή</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1167"/>
        <source>Enable SNMP stack logging</source>
        <translation>Ενεργοποίηση καταγραφής στοίβας SNMP</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1180"/>
        <source>Logging levels</source>
        <translation>Επίπεδα καταγραφής</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1201"/>
        <source>Error</source>
        <translation>Σφάλμα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1214"/>
        <source>Warning</source>
        <translation>Προειδοποίηση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1227"/>
        <source>Event</source>
        <translation>Συμβάν</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1240"/>
        <source>Info</source>
        <translation>Πληροφορία</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1253"/>
        <source>Debug</source>
        <translation>Αποσφαλμάτωση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1303"/>
        <source>&amp;Edit</source>
        <translation>&amp;Επεξεργασία</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1315"/>
        <source>&amp;View</source>
        <translation>&amp;Προβολή</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1329"/>
        <source>&amp;Operations</source>
        <translation>&amp;Λειτουργίες</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1372"/>
        <source>&amp;Help</source>
        <translation>&amp;Βοήθεια</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1334"/>
        <source>&amp;Tools</source>
        <translation>&amp;Εργαλεία</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1292"/>
        <source>&amp;File</source>
        <translation>&amp;Αρχείο</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1399"/>
        <source>New</source>
        <translation>Νέο</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1402"/>
        <source>Ctrl+N</source>
        <translation>Ctrl+N</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1414"/>
        <source>Open</source>
        <translation>Άνοιγμα</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1417"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1429"/>
        <source>Save</source>
        <translation>Αποθήκευση</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1432"/>
        <source>Ctrl+S</source>
        <translation>Ctrl+S</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1444"/>
        <source>Save As</source>
        <translation>Αποθήκευση ως</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1459"/>
        <source>Export Traps</source>
        <translation>Εξαγωγή παγίδων</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1471"/>
        <source>Export &amp;Query Results…</source>
        <translation>Εξαγωγή &amp;αποτελεσμάτων ερωτήματος…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1474"/>
        <source>Export Query Results</source>
        <translation>Εξαγωγή αποτελεσμάτων ερωτήματος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1486"/>
        <source>E&amp;xit</source>
        <translation>Έ&amp;ξοδος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1489"/>
        <source>Exit</source>
        <translation>Έξοδος</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1504"/>
        <source>About</source>
        <translation>Σχετικά</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1610"/>
        <source>&amp;Watches</source>
        <translation>&amp;Παρακολουθήσεις</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1615"/>
        <source>&amp;Bookmark This OID…</source>
        <translation>&amp;Σελιδοδείκτης για αυτό το OID…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1620"/>
        <source>&amp;Manage Bookmarks…</source>
        <translation>&amp;Διαχείριση σελιδοδεικτών…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1630"/>
        <source>&amp;Create Poll…</source>
        <translation>&amp;Δημιουργία περιοδικού ερωτήματος…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1635"/>
        <source>&amp;Manage Polls…</source>
        <translation>&amp;Διαχείριση περιοδικών ερωτημάτων…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1655"/>
        <source>&amp;Manual</source>
        <translation>&amp;Εγχειρίδιο</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1670"/>
        <source>SnmpB Agent &amp;Simulator…</source>
        <translation>&amp;Προσομοιωτής πράκτορα SnmpB…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1678"/>
        <source>Listen for &amp;Traps</source>
        <translation>Ακρόαση για &amp;παγίδες</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1700"/>
        <source>Find in Res&amp;ults…</source>
        <translation>Εύρεση στα αποτελέσ&amp;ματα…</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1730"/>
        <source>Ctrl+R</source>
        <translation>Ctrl+R</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1691"/>
        <source>Ctrl+G</source>
        <translation>Ctrl+G</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1718"/>
        <source>Ctrl+F</source>
        <translation>Ctrl+F</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1741"/>
        <source>Find next</source>
        <translation>Εύρεση επόμενου</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1744"/>
        <source>F3</source>
        <translation>F3</translation>
    </message>
    <message>
        <location filename="../mainw.ui" line="1760"/>
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
</context>
<context>
    <name>ManualBrowser</name>
    <message>
        <location filename="../manualhelp.cpp" line="213"/>
        <source>SnmpB Manual</source>
        <translation>Εγχειρίδιο SnmpB</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="230"/>
        <source>Back</source>
        <translation>Πίσω</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="237"/>
        <source>Go back one page</source>
        <translation>Μετάβαση μία σελίδα πίσω</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="243"/>
        <source>Forward</source>
        <translation>Εμπρός</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="247"/>
        <source>Go forward one page</source>
        <translation>Μετάβαση μία σελίδα μπροστά</translation>
    </message>
    <message>
        <location filename="../manualhelp.cpp" line="307"/>
        <source>Contents</source>
        <translation>Περιεχόμενα</translation>
    </message>
</context>
<context>
    <name>MibDescribe</name>
    <message>
        <location filename="../mibdescribe.cpp" line="16"/>
        <source>Node</source>
        <translation>Κόμβος</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="17"/>
        <source>Scalar</source>
        <translation>Κλιμακωτό</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="18"/>
        <source>Table</source>
        <translation>Πίνακας</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="19"/>
        <source>Row</source>
        <translation>Γραμμή</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="20"/>
        <source>Column</source>
        <translation>Στήλη</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="21"/>
        <source>Notification</source>
        <translation>Ειδοποίηση</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="22"/>
        <source>Group</source>
        <translation>Ομάδα</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="23"/>
        <source>Notification group</source>
        <translation>Ομάδα ειδοποιήσεων</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="24"/>
        <source>Compliance</source>
        <translation>Συμμόρφωση</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="25"/>
        <source>Capabilities</source>
        <translation>Δυνατότητες</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="26"/>
        <source>Module identity</source>
        <translation>Ταυτότητα ενότητας</translation>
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
        <translation>current</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="97"/>
        <source>deprecated</source>
        <translation>deprecated</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="98"/>
        <source>mandatory</source>
        <translation>mandatory</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="99"/>
        <source>optional</source>
        <translation>optional</translation>
    </message>
    <message>
        <location filename="../mibdescribe.cpp" line="100"/>
        <source>obsolete</source>
        <translation>obsolete</translation>
    </message>
</context>
<context>
    <name>MibEditor</name>
    <message>
        <location filename="../mibeditor.cpp" line="414"/>
        <source>%1 *</source>
        <translation>%1 *</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="416"/>
        <source>%1</source>
        <translation>%1</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="667"/>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Άνοιγμα αρχείου MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="668"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Δεν είναι δυνατό το άνοιγμα του αρχείου %1: %2.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="688"/>
        <source>Open File</source>
        <translation>Άνοιγμα αρχείου</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="748"/>
        <location filename="../mibeditor.cpp" line="758"/>
        <location filename="../mibeditor.cpp" line="778"/>
        <source>SnmpB: Save MIB File</source>
        <translation>SnmpB: Αποθήκευση αρχείου MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="799"/>
        <source>Error </source>
        <translation>Σφάλμα </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="805"/>
        <source>Warning </source>
        <translation>Προειδοποίηση </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="813"/>
        <source>Info </source>
        <translation>Πληροφορίες </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="827"/>
        <source>(level %1), line %2: [%3] %4</source>
        <translation>(επίπεδο %1), γραμμή %2: [%3] %4</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="32"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)</source>
        <translation>Αρχεία MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="134"/>
        <location filename="../mibeditor.cpp" line="366"/>
        <source>MIB Editor</source>
        <translation>Επεξεργαστής MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="180"/>
        <source>&amp;File</source>
        <translation>&amp;Αρχείο</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="191"/>
        <source>&amp;Close</source>
        <translation>&amp;Κλείσιμο</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="196"/>
        <source>&amp;Edit</source>
        <translation>&amp;Επεξεργασία</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="201"/>
        <source>&amp;Undo</source>
        <translation>&amp;Αναίρεση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="205"/>
        <source>&amp;Redo</source>
        <translation>&amp;Επανάληψη</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="211"/>
        <source>Cu&amp;t</source>
        <translation>Απο&amp;κοπή</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="215"/>
        <source>&amp;Copy</source>
        <translation>&amp;Αντιγραφή</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="219"/>
        <source>&amp;Paste</source>
        <translation>&amp;Επικόλληση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="241"/>
        <source>Toggle &amp;Comment</source>
        <translation>Εναλλαγή &amp;σχολίου</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="243"/>
        <source>&amp;Duplicate Line</source>
        <translation>&amp;Διπλασιασμός γραμμής</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="245"/>
        <source>De&amp;lete Line</source>
        <translation>Δια&amp;γραφή γραμμής</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="247"/>
        <source>Move Line &amp;Up</source>
        <translation>Μετακίνηση γραμμής &amp;πάνω</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="249"/>
        <source>Move Line Do&amp;wn</source>
        <translation>Μετακίνηση γραμμής &amp;κάτω</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="251"/>
        <source>&amp;Indent</source>
        <translation>&amp;Εσοχή</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="253"/>
        <source>Unin&amp;dent</source>
        <translation>Μείωση &amp;εσοχής</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="267"/>
        <source>&amp;Complete Symbol</source>
        <translation>&amp;Συμπλήρωση συμβόλου</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="272"/>
        <source>&amp;View</source>
        <translation>&amp;Προβολή</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="275"/>
        <source>Zoom &amp;In</source>
        <translation>&amp;Μεγέθυνση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="276"/>
        <source>Zoom &amp;Out</source>
        <translation>&amp;Σμίκρυνση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="277"/>
        <source>&amp;Reset Zoom</source>
        <translation>&amp;Επαναφορά ζουμ</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="278"/>
        <source>&amp;Word Wrap</source>
        <translation>&amp;Αναδίπλωση γραμμών</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="288"/>
        <source>&amp;MIB</source>
        <translation>&amp;MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="342"/>
        <location filename="../mibeditor.cpp" line="362"/>
        <source>Untitled</source>
        <translation>Χωρίς τίτλο</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="349"/>
        <source> [read-only]</source>
        <translation> [μόνο για ανάγνωση]</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="354"/>
        <source>%1 — MIB Editor</source>
        <translation>%1 — Επεξεργαστής MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="367"/>
        <source>%1 has unsaved changes.

Save them before closing?</source>
        <translation>%1 έχει μη αποθηκευμένες αλλαγές.

Να αποθηκευτούν πριν από το κλείσιμο;</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="590"/>
        <source>Replace All</source>
        <translation>Αντικατάσταση όλων</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="591"/>
        <source>Replace All cannot run backward when the replacement contains the search text: it would keep finding the text it just inserted. Search forward instead, or use a replacement that does not contain the search text.</source>
        <translation>Η Αντικατάσταση όλων δεν μπορεί να εκτελεστεί προς τα πίσω όταν το κείμενο αντικατάστασης περιέχει το κείμενο αναζήτησης: θα βρίσκει συνεχώς το κείμενο που μόλις εισήχθη. Αναζητήστε προς τα εμπρός ή χρησιμοποιήστε αντικατάσταση που δεν περιέχει το κείμενο αναζήτησης.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="749"/>
        <source>%1 is read-only.

Save a copy into your MIB collection instead.</source>
        <translation>%1 είναι μόνο για ανάγνωση.

Αντί γι&apos; αυτό, αποθηκεύστε ένα αντίγραφο στη συλλογή MIB σας.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="759"/>
        <location filename="../mibeditor.cpp" line="779"/>
        <source>Cannot save file %1: %2</source>
        <translation>Δεν είναι δυνατή η αποθήκευση του αρχείου %1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="770"/>
        <source>Save As…</source>
        <translation>Αποθήκευση ως…</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="823"/>
        <source>(level %1), line %2: %3</source>
        <translation>(επίπεδο %1), γραμμή %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="841"/>
        <source>Save the module first: verification reads the file from disk.</source>
        <translation>Αποθηκεύστε πρώτα την ενότητα MIB: η επαλήθευση διαβάζει το αρχείο από τον δίσκο.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="851"/>
        <source>Starting MIB verification…</source>
        <translation>Έναρξη επαλήθευσης MIB…</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="44"/>
        <source>The MIB verifier could not complete its check.</source>
        <translation>Ο επαληθευτής MIB δεν μπόρεσε να ολοκληρώσει τον έλεγχό του.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="53"/>
        <source>The MIB verifier returned an unreadable result.</source>
        <translation>Ο επαληθευτής MIB επέστρεψε μη αναγνώσιμο αποτέλεσμα.</translation>
    </message>
    <message>
        <location filename="../mibverify.cpp" line="67"/>
        <source>The MIB compiler produced no module from this file.</source>
        <translation>Ο μεταγλωττιστής MIB δεν παρήγαγε καμία ενότητα από αυτό το αρχείο.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="861"/>
        <source>Verification complete. %1, %2, %3</source>
        <extracomment>%1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos</extracomment>
        <translation>Η επαλήθευση ολοκληρώθηκε. %1, %2, %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="862"/>
        <source>%n errors</source>
        <translation>
            <numerusform>%n σφάλμα</numerusform>
            <numerusform>%n σφάλματα</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="863"/>
        <source>%n warnings</source>
        <translation>
            <numerusform>%n προειδοποίηση</numerusform>
            <numerusform>%n προειδοποιήσεις</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="864"/>
        <source>%n infos</source>
        <translation>
            <numerusform>%n πληροφορία</numerusform>
            <numerusform>%n πληροφορίες</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="973"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1015"/>
        <source>Lint: no problems</source>
        <translation>Lint: κανένα πρόβλημα</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1016"/>
        <source>Structural checks: braces, strings, IMPORTS, OID parents, keyword values. &quot;Verify MIB&quot; runs the real compiler on the saved file.</source>
        <translation>Δομικοί έλεγχοι: άγκιστρα, συμβολοσειρές, IMPORTS, γονείς OID, τιμές λέξεων-κλειδιών. Το «Verify MIB» εκτελεί τον πραγματικό μεταγλωττιστή στο αποθηκευμένο αρχείο.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1022"/>
        <source>%n note(s) -- press F7 to list them.</source>
        <translation>
            <numerusform>%n σημείωση -- πατήστε F7 για να τη δείτε.</numerusform>
            <numerusform>%n σημειώσεις -- πατήστε F7 για να τις δείτε.</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1027"/>
        <source>Lint: %n problem(s)</source>
        <translation>
            <numerusform>Lint: %n πρόβλημα</numerusform>
            <numerusform>Lint: %n προβλήματα</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1037"/>
        <source>First: line %1 — %2</source>
        <translation>Πρώτο: γραμμή %1 — %2</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1050"/>
        <source>Syntax check: no problems found.</source>
        <translation>Έλεγχος σύνταξης: δεν βρέθηκαν προβλήματα.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1052"/>
        <source>Structural checks only. &quot;Verify MIB&quot; compiles the saved file with net-snmp for the authoritative answer.</source>
        <translation>Μόνο δομικοί έλεγχοι. Το «Verify MIB» μεταγλωττίζει το αποθηκευμένο αρχείο με το net-snmp για την έγκυρη απάντηση.</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1067"/>
        <source>Error</source>
        <translation>Σφάλμα</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1072"/>
        <source>Warning</source>
        <translation>Προειδοποίηση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1076"/>
        <source>Info</source>
        <translation>Πληροφορία</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1081"/>
        <source>%1, line %2: %3</source>
        <translation>%1, γραμμή %2: %3</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1091"/>
        <source>%1 errors, %2 warnings, %3 infos</source>
        <translation>%1 σφάλματα, %2 προειδοποιήσεις, %3 πληροφορίες</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1136"/>
        <source>Open RFC file</source>
        <translation>Άνοιγμα αρχείου RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1137"/>
        <source>RFC files (*.txt);;All Files (*.*)</source>
        <translation>Αρχεία RFC (*.txt);;Όλα τα αρχεία (*.*)</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1144"/>
        <location filename="../mibeditor.cpp" line="1160"/>
        <location filename="../mibeditor.cpp" line="1168"/>
        <location filename="../mibeditor.cpp" line="1202"/>
        <location filename="../mibeditor.cpp" line="1218"/>
        <location filename="../mibeditor.cpp" line="1246"/>
        <location filename="../mibeditor.cpp" line="1373"/>
        <source>SnmpB: Extract MIB from RFC</source>
        <translation>SnmpB: Εξαγωγή MIB από RFC</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1145"/>
        <source>Cannot read file %1: %2
</source>
        <translation>Δεν είναι δυνατή η ανάγνωση του αρχείου %1: %2
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1156"/>
        <source>Select a destination folder for MIB modules</source>
        <translation>Επιλέξτε φάκελο προορισμού για τις ενότητες MIB</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1161"/>
        <source>No directory selected. Aborting.
</source>
        <translation>Δεν επιλέχθηκε φάκελος. Ματαίωση.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1169"/>
        <source>Directory not writable by this user. Aborting.
</source>
        <translation>Ο φάκελος δεν είναι εγγράψιμος από αυτόν τον χρήστη. Ματαίωση.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1203"/>
        <source>Cannot create file %1: %2. Abort.
</source>
        <translation>Δεν είναι δυνατή η δημιουργία του αρχείου %1: %2. Ματαίωση.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1219"/>
        <source>The file %1 already exists.
</source>
        <translation>Το αρχείο %1 υπάρχει ήδη.
</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1221"/>
        <source>Overwrite</source>
        <translation>Αντικατάσταση</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1223"/>
        <source>Skip</source>
        <translation>Παράλειψη</translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1247"/>
        <source>Cannot create file %1: %2. Skipping.
</source>
        <translation>Δεν είναι δυνατή η δημιουργία του αρχείου %1: %2. Παράλειψη.
</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibeditor.cpp" line="1375"/>
        <source>%n MIB module(s) have been extracted. The following MIB modules were created: %1</source>
        <extracomment>%n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.</extracomment>
        <translation>
            <numerusform>Εξήχθησαν %n ενότητες MIB. Δημιουργήθηκαν οι εξής ενότητες MIB: %1</numerusform>
            <numerusform>Εξήχθησαν %n ενότητες MIB. Δημιουργήθηκαν οι ακόλουθες ενότητες MIB: %1</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibeditor.cpp" line="1393"/>
        <source>Line: %1, Col: %2</source>
        <translation>Γραμμή: %1, Στήλη: %2</translation>
    </message>
</context>
<context>
    <name>MibImportDialog</name>
    <message>
        <location filename="../mibimport.cpp" line="46"/>
        <source>MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)</source>
        <translation>Αρχεία MIB (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="56"/>
        <source>Import MIB Files</source>
        <translation>Εισαγωγή αρχείων MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="63"/>
        <source>Select the MIB files a vendor shipped. Each file is read for its declared module name, copied into your MIB collection (or used where it is), indexed and compiled. Missing imports are reported before anything is loaded.</source>
        <translation>Επιλέξτε τα αρχεία MIB που παρείχε ο προμηθευτής. Κάθε αρχείο διαβάζεται για το δηλωμένο όνομα ενότητας, αντιγράφεται στη συλλογή MIB σας (ή χρησιμοποιείται από τη θέση του), ευρετηριάζεται και μεταγλωττίζεται. Οι ελλείπουσες εισαγωγές αναφέρονται πριν φορτωθεί οτιδήποτε.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="75"/>
        <source>Add Files…</source>
        <translation>Προσθήκη αρχείων…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="77"/>
        <source>Add Folder…</source>
        <translation>Προσθήκη φακέλου…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="79"/>
        <source>Remove</source>
        <translation>Αφαίρεση</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="87"/>
        <source>Where the files go:</source>
        <translation>Πού θα πάνε τα αρχεία:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="94"/>
        <source>&amp;Copy into my MIB collection: %1</source>
        <translation>&amp;Αντιγραφή στη συλλογή MIB μου: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="98"/>
        <source>&amp;Use the files where they are (adds their folder to the MIB search path)</source>
        <translation>&amp;Χρήση των αρχείων από τη θέση τους (προσθέτει τον φάκελό τους στη διαδρομή αναζήτησης MIB)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="111"/>
        <source>Cancel</source>
        <translation>Άκυρο</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="113"/>
        <source>Import</source>
        <translation>Εισαγωγή</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="133"/>
        <source>Add MIB Files</source>
        <translation>Προσθήκη αρχείων MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="141"/>
        <source>Add MIB Folder</source>
        <translation>Προσθήκη φακέλου MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="183"/>
        <source>Not a MIB file: %1</source>
        <translation>Δεν είναι αρχείο MIB: %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="187"/>
        <source>%1  —  %2</source>
        <translation>%1  —  %2</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="214"/>
        <source>%n file(s) selected</source>
        <translation>
            <numerusform>%n αρχείο επιλέχθηκε</numerusform>
            <numerusform>%n αρχεία επιλέχθηκαν</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="219"/>
        <source>%n file(s) will be skipped (not a MIB)</source>
        <translation>
            <numerusform>%n αρχείο θα παραλειφθεί (δεν είναι MIB)</numerusform>
            <numerusform>%n αρχεία θα παραλειφθούν (δεν είναι MIB)</numerusform>
        </translation>
    </message>
    <message numerus="yes">
        <location filename="../mibimport.cpp" line="221"/>
        <source>%n module(s) to import</source>
        <translation>
            <numerusform>%n ενότητα προς εισαγωγή</numerusform>
            <numerusform>%n ενότητες προς εισαγωγή</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="234"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="235"/>
        <source>skipped — %1</source>
        <translation>παραλείφθηκε — %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="250"/>
        <source>%1 already exists in your MIB collection.

Replace it?</source>
        <translation>Το %1 υπάρχει ήδη στη συλλογή MIB σας.

Αντικατάσταση;</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="254"/>
        <source>Import MIB</source>
        <translation>Εισαγωγή MIB</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="266"/>
        <source>kept the copy already in the collection (%1)</source>
        <translation>διατηρήθηκε το αντίγραφο που υπάρχει ήδη στη συλλογή (%1)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="286"/>
        <source>%1 — cannot copy to %2</source>
        <translation>%1 — αδυναμία αντιγραφής στο %2</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="287"/>
        <source>failed — cannot copy to %1</source>
        <translation>απέτυχε — αδυναμία αντιγραφής στο %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="305"/>
        <source>imported as %1</source>
        <translation>εισήχθη ως %1</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="363"/>
        <source>%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed</source>
        <translation>Διαβάστηκαν %1 αρχεία, εισήχθησαν %2 ενότητες, απέτυχαν %3, επισκιάστηκαν %4</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="373"/>
        <source>%1  (%2 file(s))</source>
        <translation>%1  (%2 αρχεία)</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="380"/>
        <source>Shadowed by a copy earlier on the MIB search path:</source>
        <translation>Επισκιάζεται από αντίγραφο νωρίτερα στη διαδρομή αναζήτησης MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="399"/>
        <source>Import MIB — Result</source>
        <translation>Εισαγωγή MIB — Αποτέλεσμα</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="453"/>
        <source>Missing Imports</source>
        <translation>Ελλείπουσες εισαγωγές</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="413"/>
        <source>Copy</source>
        <translation>Αντιγραφή</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="414"/>
        <source>Close</source>
        <translation>Κλείσιμο</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="455"/>
        <source>These modules are imported but not in the MIB library:</source>
        <translation>Αυτές οι ενότητες εισάγονται αλλά δεν υπάρχουν στη βιβλιοθήκη MIB:</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="457"/>
        <source>A module that imports a missing module cannot be compiled. Locate the vendor file that defines it, or ignore this and load the module later.</source>
        <translation>Μια ενότητα που εισάγει μια ελλείπουσα ενότητα δεν μπορεί να μεταγλωττιστεί. Εντοπίστε το αρχείο του προμηθευτή που την ορίζει ή αγνοήστε το και φορτώστε την ενότητα αργότερα.</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="461"/>
        <source>Locate…</source>
        <translation>Εντοπισμός…</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="462"/>
        <source>Ignore</source>
        <translation>Παράβλεψη</translation>
    </message>
    <message>
        <location filename="../mibimport.cpp" line="470"/>
        <source>Locate Missing MIB Modules</source>
        <translation>Εντοπισμός ενοτήτων MIB που λείπουν</translation>
    </message>
</context>
<context>
    <name>MibLibrary</name>
    <message>
        <location filename="../miblibrary.cpp" line="65"/>
        <source>Filter by module, file or path…</source>
        <translation>Φιλτράρισμα κατά ενότητα, αρχείο ή διαδρομή…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="68"/>
        <source>Loaded only</source>
        <translation>Μόνο φορτωμένες</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Module</source>
        <translation>Ενότητα</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>State</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Language</source>
        <translation>Γλώσσα</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="86"/>
        <source>Revision</source>
        <translation>Αναθεώρηση</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="87"/>
        <source>File</source>
        <translation>Αρχείο</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="112"/>
        <source>New…</source>
        <translation>Νέο…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="113"/>
        <source>Create a new MIB module in the MIB editor</source>
        <translation>Δημιουργία νέας ενότητας MIB στον επεξεργαστή MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="114"/>
        <source>Import…</source>
        <translation>Εισαγωγή…</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="115"/>
        <source>Add MIB files to the library</source>
        <translation>Προσθήκη αρχείων MIB στη βιβλιοθήκη</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="116"/>
        <source>Load</source>
        <translation>Φόρτωση</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="117"/>
        <source>Compile the module and load it again at every start</source>
        <translation>Μεταγλώττιση της ενότητας και επαναφόρτωσή της σε κάθε εκκίνηση</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="118"/>
        <source>Unload</source>
        <translation>Εκφόρτωση</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="119"/>
        <source>Remove the module from the loaded set</source>
        <translation>Αφαίρεση της ενότητας από το σύνολο φορτωμένων</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="120"/>
        <source>Edit</source>
        <translation>Επεξεργασία</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="121"/>
        <source>Open the module&apos;s file in the MIB editor</source>
        <translation>Άνοιγμα του αρχείου της ενότητας στον επεξεργαστή MIB</translation>
    </message>
    <message>
        <source>Reveal</source>
        <translation type="vanished">Εμφάνιση</translation>
    </message>
    <message>
        <source>Show the file in the system file manager</source>
        <translation type="vanished">Εμφάνιση του αρχείου στον διαχειριστή αρχείων του συστήματος</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="125"/>
        <source>Show in Folder</source>
        <translation>Εμφάνιση στον φάκελο</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="126"/>
        <source>Open the folder that contains the file in the system file manager</source>
        <translation>Άνοιγμα του φακέλου που περιέχει το αρχείο στον διαχειριστή αρχείων του συστήματος</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="128"/>
        <source>Delete</source>
        <translation>Διαγραφή</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="129"/>
        <source>Move the file to the trash and unload the module</source>
        <translation>Μετακίνηση του αρχείου στον κάδο και εκφόρτωση της ενότητας</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="198"/>
        <source>Error</source>
        <translation>Σφάλμα</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="207"/>
        <source>Shadowed</source>
        <translation>Επισκιασμένη</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="212"/>
        <source>Not loaded</source>
        <translation>Μη φορτωμένη</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="217"/>
        <source>Loaded</source>
        <translation>Φορτωμένη</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="222"/>
        <source>Loaded (dependency)</source>
        <translation>Φορτωμένη (εξάρτηση)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="227"/>
        <source>Pending</source>
        <translation>Σε εκκρεμότητα</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="231"/>
        <source>Not a MIB</source>
        <translation>Δεν είναι MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="235"/>
        <source>Available</source>
        <translation>Διαθέσιμη</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="274"/>
        <source>Not in use: the module is already defined by %1, which comes earlier on the MIB search path.</source>
        <translation>Δεν χρησιμοποιείται: η ενότητα ορίζεται ήδη από %1, που προηγείται στη διαδρομή αναζήτησης MIB.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="308"/>
        <source>%1 modules indexed, %2 loaded, %3 with errors</source>
        <translation>Ευρετηριασμένες ενότητες: %1, φορτωμένες: %2, με σφάλματα: %3</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="313"/>
        <source> · %1 shadowed</source>
        <translation> · %1 επισκιασμένες</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="315"/>
        <source> · %1 MIB paths</source>
        <translation> · %1 διαδρομές MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="317"/>
        <source> · collection: %1</source>
        <translation> · συλλογή: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="320"/>
        <source>MIB collection: %1</source>
        <translation>Συλλογή MIB: %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="323"/>
        <source>%1 MIB search paths:</source>
        <translation>%1 διαδρομές αναζήτησης MIB:</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="406"/>
        <source>&lt;b&gt;Language:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Γλώσσα:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="408"/>
        <source>&lt;b&gt;Last revision:&lt;/b&gt; %1</source>
        <translation>&lt;b&gt;Τελευταία αναθεώρηση:&lt;/b&gt; %1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="409"/>
        <source>&lt;b&gt;Size:&lt;/b&gt; %1 bytes</source>
        <translation>&lt;b&gt;Μέγεθος:&lt;/b&gt; %1 bytes</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="411"/>
        <source>&lt;b&gt;Shadowed by:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(not in use)&lt;/span&gt;</source>
        <translation>&lt;b&gt;Επισκιάζεται από:&lt;/b&gt; %1 &lt;span style=&apos;color:%2;&apos;&gt;(δεν χρησιμοποιείται)&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="414"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Error:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Σφάλμα:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="416"/>
        <source>&lt;b style=&apos;color:%1;&apos;&gt;Not loaded:&lt;/b&gt; %2</source>
        <translation>&lt;b style=&apos;color:%1;&apos;&gt;Δεν φορτώθηκε:&lt;/b&gt; %2</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="436"/>
        <source>Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.</source>
        <translation>Λείπουν εισαγωγές: %1. Η ενότητα δεν μπορεί να μεταγλωττιστεί έως ότου βρεθούν στη βιβλιοθήκη· χρησιμοποιήστε την Εισαγωγή για να τις προσθέσετε.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="457"/>
        <source>Load the module to read its DESCRIPTION.</source>
        <translation>Φορτώστε την ενότητα για να διαβάσετε το DESCRIPTION της.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="496"/>
        <source>Edit MIB</source>
        <translation>Επεξεργασία MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="497"/>
        <source>The file does not exist any more:
%1</source>
        <translation>Το αρχείο δεν υπάρχει πλέον:
%1</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="530"/>
        <source>%n module(s) are already loaded at every start.</source>
        <translation>
            <numerusform>Έχει ήδη φορτωθεί %n ενότητα σε κάθε εκκίνηση.</numerusform>
            <numerusform>Έχουν ήδη φορτωθεί %n ενότητες σε κάθε εκκίνηση.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="562"/>
        <source>%1 (required by %2)</source>
        <translation>%1 (απαιτείται από %2)</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="568"/>
        <source>Unload MIB</source>
        <translation>Εκφόρτωση MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="569"/>
        <source>%1

Unload the modules that import it first.</source>
        <translation>%1

Εκφορτώστε πρώτα τις ενότητες που την εισάγουν.</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="618"/>
        <location filename="../miblibrary.cpp" line="647"/>
        <location filename="../miblibrary.cpp" line="669"/>
        <source>Delete MIB</source>
        <translation>Διαγραφή MIB</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="619"/>
        <source>These modules are not in your MIB collection, so their files are left alone:

%1

Use Unload to stop compiling a module, or Import a copy -- a file in your collection shadows the bundled one with the same module name.</source>
        <translation>Αυτές οι ενότητες δεν βρίσκονται στη συλλογή MIB σας, επομένως τα αρχεία τους παραμένουν ως έχουν:

%1

Χρησιμοποιήστε την Εκφόρτωση για να σταματήσετε τη μεταγλώττιση μιας ενότητας ή την Εισαγωγή για να προσθέσετε ένα αντίγραφο -- ένα αρχείο στη συλλογή σας επισκιάζει το ενσωματωμένο με το ίδιο όνομα ενότητας.</translation>
    </message>
    <message numerus="yes">
        <location filename="../miblibrary.cpp" line="637"/>
        <source>Move %n module file(s) to the trash?</source>
        <translation>
            <numerusform>Μετακίνηση %n αρχείου ενότητας στον κάδο απορριμμάτων;</numerusform>
            <numerusform>Μετακίνηση %n αρχείων ενότητας στον κάδο απορριμμάτων;</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="643"/>
        <source>These modules import what you are deleting:
%1</source>
        <translation>Αυτές οι ενότητες εισάγουν ό,τι διαγράφετε:
%1</translation>
    </message>
    <message>
        <location filename="../miblibrary.cpp" line="670"/>
        <source>These files could not be moved to the trash:
%1</source>
        <translation>Αυτά τα αρχεία δεν μπόρεσαν να μετακινηθούν στον κάδο απορριμμάτων:
%1</translation>
    </message>
</context>
<context>
    <name>MibModule</name>
    <message>
        <location filename="../mibmodule.cpp" line="60"/>
        <source>line %1: %2</source>
        <translation>γραμμή %1: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="64"/>
        <source>ERROR(%1) loading %2: %3</source>
        <translation>ΣΦΑΛΜΑ(%1) κατά τη φόρτωση του %2: %3</translation>
    </message>
    <message numerus="yes">
        <location filename="../mibmodule.cpp" line="478"/>
        <source>Retrying %n module(s) before the rest: the compiler only reads them on a fresh tree.</source>
        <translation>
            <numerusform>Νέα προσπάθεια για %n ενότητα πριν από τις υπόλοιπες: ο μεταγλωττιστής τη διαβάζει μόνο σε καθαρό δέντρο.</numerusform>
            <numerusform>Νέα προσπάθεια για %n ενότητες πριν από τις υπόλοιπες: ο μεταγλωττιστής τις διαβάζει μόνο σε καθαρό δέντρο.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="554"/>
        <source>No file on the MIB search paths declares %1.</source>
        <translation>Κανένα αρχείο στις διαδρομές αναζήτησης MIB δεν δηλώνει %1.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="556"/>
        <source>The MIB compiler read %1 but produced no module for it. This MIB may need a different net-snmp version.</source>
        <translation>Ο μεταγλωττιστής MIB διάβασε %1 αλλά δεν παρήγαγε ενότητα για αυτό. Αυτό το MIB μπορεί να απαιτεί διαφορετική έκδοση του net-snmp.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="560"/>
        <source>%1 is no longer on disk. Remove the module, or import the file again.</source>
        <translation>Το %1 δεν βρίσκεται πλέον στον δίσκο. Αφαιρέστε την ενότητα ή εισαγάγετε ξανά το αρχείο.</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="564"/>
        <source>Error: `%1` cannot be loaded: %2</source>
        <translation>Σφάλμα: το `%1` δεν μπορεί να φορτωθεί: %2</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="703"/>
        <source>Unknown OID %1
Attempt to load MIB module %2 where this OID is defined?</source>
        <translation>Άγνωστο OID %1
Να γίνει προσπάθεια φόρτωσης της ενότητας MIB %2 όπου ορίζεται αυτό το OID;</translation>
    </message>
    <message>
        <location filename="../mibmodule.cpp" line="702"/>
        <source>SnmpB automatic MIB loading</source>
        <translation>Αυτόματη φόρτωση MIB του SnmpB</translation>
    </message>
</context>
<context>
    <name>MibSelection</name>
    <message>
        <location filename="../mibselection.cpp" line="32"/>
        <source>&lt;b&gt;OID:&lt;/b&gt;</source>
        <translation>&lt;b&gt;OID:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="44"/>
        <source>&lt;b&gt;Syntax:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Σύνταξη:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="76"/>
        <source>&lt;b&gt;Value:&lt;/b&gt;</source>
        <translation>&lt;b&gt;Τιμή:&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="226"/>
        <location filename="../mibselection.cpp" line="259"/>
        <source>MIB Operation</source>
        <translation>Λειτουργία MIB</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="227"/>
        <source>Select an object in the MIB tree or a result row first</source>
        <translation>Επιλέξτε πρώτα ένα αντικείμενο στο δέντρο MIB ή μια γραμμή αποτελέσματος</translation>
    </message>
    <message>
        <source>%1 does not fit an OBJECT IDENTIFIER subidentifier.</source>
        <translation type="vanished">Το %1 δεν χωράει σε υποαναγνωριστικό OBJECT IDENTIFIER.</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="410"/>
        <source>&lt;br&gt;&lt;b&gt;Range:&lt;/b&gt; </source>
        <translation>&lt;br&gt;&lt;b&gt;Εύρος:&lt;/b&gt; </translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="413"/>
        <source>%1 .. %2</source>
        <translation>%1 .. %2</translation>
    </message>
    <message>
        <location filename="../mibselection.cpp" line="423"/>
        <source>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;WARNING: object is not writable!&lt;/font&gt;&lt;/b&gt;</source>
        <translation>&lt;br&gt;&lt;b&gt;&lt;font color=red&gt;ΠΡΟΕΙΔΟΠΟΙΗΣΗ: το αντικείμενο δεν είναι εγγράψιμο!&lt;/font&gt;&lt;/b&gt;</translation>
    </message>
</context>
<context>
    <name>MibTextEdit</name>
    <message>
        <location filename="../mibtextedit.cpp" line="117"/>
        <source>SnmpB: Open MIB File</source>
        <translation>SnmpB: Άνοιγμα αρχείου MIB</translation>
    </message>
    <message>
        <location filename="../mibtextedit.cpp" line="118"/>
        <source>Cannot open file %1: %2.
</source>
        <translation>Δεν είναι δυνατό το άνοιγμα του αρχείου %1: %2.
</translation>
    </message>
</context>
<context>
    <name>MibView</name>
    <message>
        <location filename="../mibview.cpp" line="438"/>
        <source>Walk</source>
        <translation>Περιήγηση</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="443"/>
        <location filename="../mibview.cpp" line="711"/>
        <source>Get</source>
        <translation>Λήψη</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="445"/>
        <location filename="../mibview.cpp" line="454"/>
        <location filename="../mibview.cpp" line="463"/>
        <source>Prompt for Instance…</source>
        <translation>Εισαγωγή παρουσίας…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="461"/>
        <location filename="../mibview.cpp" line="720"/>
        <source>GETBULK</source>
        <translation>GETBULK</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="470"/>
        <source>Set…</source>
        <translation>Ορισμός…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="477"/>
        <source>Multiple Varbinds…</source>
        <translation>Πολλαπλά varbinds…</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="479"/>
        <source>Add to Watches</source>
        <translation>Προσθήκη στις παρακολουθήσεις</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="484"/>
        <source>Pin this object&apos;s instance in the watch list (a scalar is read in one GET)</source>
        <translation>Καρφίτσωμα της παρουσίας αυτού του αντικειμένου στη λίστα παρακολούθησης (ένα βαθμωτό διαβάζεται με ένα GET)</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="752"/>
        <source>Edit MIB File</source>
        <translation>Επεξεργασία αρχείου MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="753"/>
        <source>Show MIB File in Folder</source>
        <translation>Εμφάνιση του αρχείου MIB στον φάκελο</translation>
    </message>
    <message>
        <source>Reveal MIB File</source>
        <translation type="vanished">Εμφάνιση αρχείου MIB</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="448"/>
        <location filename="../mibview.cpp" line="457"/>
        <location filename="../mibview.cpp" line="466"/>
        <source>Select Instance</source>
        <translation>Επιλογή παρουσίας</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="452"/>
        <location filename="../mibview.cpp" line="715"/>
        <source>Get Next</source>
        <translation>Επόμενο</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="472"/>
        <source>Stop</source>
        <translation>Διακοπή</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="474"/>
        <source>Table View</source>
        <translation>Προβολή πίνακα</translation>
    </message>
    <message>
        <location filename="../mibview.cpp" line="697"/>
        <source>Operations</source>
        <translation>Λειτουργίες</translation>
    </message>
</context>
<context>
    <name>MibViewLoader</name>
    <message>
        <location filename="../mibview.cpp" line="843"/>
        <source>Tree view rebuilt in %1 ms (%2 modules compiled in %3 ms).</source>
        <translation>Η προβολή δέντρου ανακατασκευάστηκε σε %1 ms (%2 ενότητες μεταγλωττίστηκαν σε %3 ms).</translation>
    </message>
</context>
<context>
    <name>NetAddress</name>
    <message>
        <location filename="../netaddress.cpp" line="216"/>
        <source>The agent address is empty. Enter an IP address (for example 192.0.2.10) or a DNS name (for example switch-01.example.net).</source>
        <translation>Η διεύθυνση πράκτορα είναι κενή. Εισαγάγετε διεύθυνση IP (για παράδειγμα 192.0.2.10) ή όνομα DNS (για παράδειγμα switch-01.example.net).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="231"/>
        <source>&quot;%1&quot; is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).</source>
        <translation>Το &quot;%1&quot; είναι έγκυρο όνομα DNS, αλλά αυτό το μηχάνημα δεν μπορεί να το επιλύσει. Ελέγξτε την ορθογραφία ή εισαγάγετε την αριθμητική διεύθυνση (για παράδειγμα 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="242"/>
        <source>The agent address contains a space. An IP address or a DNS name cannot contain spaces.</source>
        <translation>Η διεύθυνση πράκτορα περιέχει κενό. Μια διεύθυνση IP ή ένα όνομα DNS δεν μπορεί να περιέχει κενά.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="248"/>
        <source>The agent address contains &quot;/&quot;. The port has its own field; remove the &quot;/&quot; and the number after it.</source>
        <translation>Η διεύθυνση πράκτορα περιέχει &quot;/&quot;. Η θύρα έχει δικό της πεδίο· αφαιρέστε το &quot;/&quot; και τον αριθμό μετά από αυτό.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="259"/>
        <source>&quot;%1&quot; is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.</source>
        <translation>Το &quot;%1&quot; δεν είναι έγκυρη διεύθυνση IPv4: κάθε ένα από τα τέσσερα μέρη πρέπει να είναι αριθμός από 0 έως 255.</translation>
    </message>
    <message>
        <location filename="../netaddress.cpp" line="264"/>
        <source>&quot;%1&quot; is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).</source>
        <translation>Το &quot;%1&quot; δεν είναι ούτε διεύθυνση IP ούτε όνομα DNS. Ένα όνομα DNS αποτελείται από γράμματα, ψηφία, παύλες και υπογραμμίσεις, που χωρίζονται με τελείες (για παράδειγμα switch-01.example.net).</translation>
    </message>
</context>
<context>
    <name>ObjectDetails</name>
    <message>
        <location filename="../objectdetails.cpp" line="41"/>
        <location filename="../objectdetails.cpp" line="55"/>
        <source>Copy OID</source>
        <translation>Αντιγραφή OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="42"/>
        <source>Copy the numeric object identifier to the clipboard</source>
        <translation>Αντιγραφή του αριθμητικού αναγνωριστικού αντικειμένου στο πρόχειρο</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="52"/>
        <source>Copied</source>
        <translation>Αντιγράφηκε</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="114"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="115"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="116"/>
        <source>Also defined by</source>
        <translation>Ορίζεται επίσης από</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="117"/>
        <source>Syntax</source>
        <translation>Σύνταξη</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="118"/>
        <source>Base type</source>
        <translation>Βασικός τύπος</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="119"/>
        <source>Units</source>
        <translation>Μονάδες</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="120"/>
        <source>Access</source>
        <translation>Πρόσβαση</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="121"/>
        <source>Status</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="122"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="123"/>
        <source>Indexes</source>
        <translation>Ευρετήρια</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="124"/>
        <source>Values</source>
        <translation>Τιμές</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="129"/>
        <source>Description</source>
        <translation>Περιγραφή</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="140"/>
        <source>Reference</source>
        <translation>Αναφορά</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="156"/>
        <source>Select an object in the MIB tree.</source>
        <translation>Επιλέξτε ένα αντικείμενο στο δέντρο MIB.</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="259"/>
        <source>(unnamed node)</source>
        <translation>(ανώνυμος κόμβος)</translation>
    </message>
    <message>
        <location filename="../objectdetails.cpp" line="311"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Προκύπτει από τη ρήτρα INDEX της γραμμής στην οποία ανήκει αυτή η στήλη.</translation>
    </message>
</context>
<context>
    <name>OperationBar</name>
    <message>
        <location filename="../operationbar.cpp" line="16"/>
        <source>1.3.6.1.2.1.1.5.0 — select a tree node or a result row, or type an OID</source>
        <translation>1.3.6.1.2.1.1.5.0 — επιλέξτε κόμβο δέντρου ή γραμμή αποτελέσματος ή πληκτρολογήστε ένα OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="25"/>
        <source>OID to operate on</source>
        <translation>OID στο οποίο θα γίνει η ενέργεια</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="27"/>
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="28"/>
        <source>GET the instance in the OID field (Enter)</source>
        <translation>GET της παρουσίας στο πεδίο OID (Enter)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="30"/>
        <source>Next</source>
        <translation>Next</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="31"/>
        <source>GETNEXT the OID in the field</source>
        <translation>GETNEXT το OID στο πεδίο</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="33"/>
        <source>Bulk</source>
        <translation>Bulk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="34"/>
        <source>GETBULK the OID in the field</source>
        <translation>GETBULK το OID στο πεδίο</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="36"/>
        <source>Walk</source>
        <translation>Walk</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="37"/>
        <source>Walk every instance at or below the OID</source>
        <translation>Walk κάθε παρουσία στο OID ή κάτω από αυτό</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="39"/>
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="40"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Ανοίγει τον επεξεργαστή τιμών ανάλογα με τον τύπο και στέλνει SET</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="42"/>
        <source>Table</source>
        <translation>Πίνακας</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="43"/>
        <source>Show the MIB table that owns this OID</source>
        <translation>Εμφάνιση του πίνακα MIB στον οποίο ανήκει αυτό το OID</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="45"/>
        <source>Stop</source>
        <translation>Διακοπή</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="46"/>
        <source>Stop the running walk (Esc)</source>
        <translation>Διακοπή της τρέχουσας walk (Esc)</translation>
    </message>
    <message>
        <location filename="../operationbar.cpp" line="49"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
</context>
<context>
    <name>PollPanel</name>
    <message>
        <location filename="../pollpanel.cpp" line="299"/>
        <source>&amp;New…</source>
        <translation>&amp;Νέα…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="300"/>
        <source>Create a new poll</source>
        <translation>Δημιουργία νέας δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="301"/>
        <source>&amp;Edit…</source>
        <translation>&amp;Επεξεργασία…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="302"/>
        <source>Edit the selected poll</source>
        <translation>Επεξεργασία της επιλεγμένης δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="303"/>
        <location filename="../pollpanel.cpp" line="487"/>
        <location filename="../pollpanel.cpp" line="491"/>
        <source>&amp;Start</source>
        <translation>&amp;Έναρξη</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="304"/>
        <source>Run or pause the selected poll</source>
        <translation>Εκτέλεση ή παύση της επιλεγμένης δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="305"/>
        <source>&amp;Remove</source>
        <translation>&amp;Αφαίρεση</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="306"/>
        <source>Delete the selected poll (Delete)</source>
        <translation>Διαγραφή της επιλεγμένης δειγματοληψίας (Delete)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="307"/>
        <source>&amp;Export…</source>
        <translation>&amp;Εξαγωγή…</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="308"/>
        <source>Write the selected poll&apos;s samples to a CSV file</source>
        <translation>Εγγραφή των δειγμάτων της επιλεγμένης δειγματοληψίας σε αρχείο CSV</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Name</source>
        <translation>Όνομα</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Status</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="313"/>
        <source>Interval</source>
        <translation>Διάστημα</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="314"/>
        <location filename="../pollpanel.cpp" line="331"/>
        <source>Series</source>
        <translation>Σειρά</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="320"/>
        <source>Polls</source>
        <translation>Δειγματοληψίες</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="331"/>
        <source>Current</source>
        <translation>Τρέχουσα</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Min</source>
        <translation>Ελάχιστο</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Average</source>
        <translation>Μέσος όρος</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="332"/>
        <source>Max</source>
        <translation>Μέγιστο</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="345"/>
        <source>Poll statistics</source>
        <translation>Στατιστικά δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="422"/>
        <source>No polls defined. Create one with New.</source>
        <translation>Δεν έχουν οριστεί δειγματοληψίες. Δημιουργήστε μία με «Νέα».</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="444"/>
        <source>%1 polls restored from the previous session.</source>
        <translation>Επαναφέρθηκαν %1 δειγματοληψίες από την προηγούμενη συνεδρία.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="487"/>
        <source>Sto&amp;p</source>
        <translation>Διακο&amp;πή</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505"/>
        <source>running</source>
        <translation>Σε εκτέλεση</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="505"/>
        <source>stopped</source>
        <translation>Σταματημένο</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="506"/>
        <source>%1 s</source>
        <translation>%1 δευτ.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="530"/>
        <source>There is no agent profile yet. Create one under Tools → Agent Profiles, then create the poll.</source>
        <translation>Δεν υπάρχει ακόμη προφίλ πράκτορα. Δημιουργήστε ένα στο Εργαλεία → Προφίλ πρακτόρων και μετά δημιουργήστε τη δειγματοληψία.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="563"/>
        <source>Created poll %1 with %2 series.</source>
        <translation>Η δειγματοληψία %1 δημιουργήθηκε με %2 σειρές.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="573"/>
        <source>No poll selected. Select a poll, then edit it.</source>
        <translation>Δεν έχει επιλεγεί δειγματοληψία. Επιλέξτε μια δειγματοληψία και μετά επεξεργαστείτε την.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="608"/>
        <source>Saved poll %1.</source>
        <translation>Η δειγματοληψία %1 αποθηκεύτηκε.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="624"/>
        <source>Poll %1 is running; the chart fills every %2 s.</source>
        <translation>Η δειγματοληψία %1 εκτελείται και το γράφημα συμπληρώνεται κάθε %2 δευτ.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="630"/>
        <source>Poll %1 is stopped. Its samples stay until the application closes.</source>
        <translation>Η δειγματοληψία %1 είναι σταματημένη. Τα δείγματά της παραμένουν μέχρι να κλείσει η εφαρμογή.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="644"/>
        <source>No poll selected. Select a poll, then remove it.</source>
        <translation>Δεν έχει επιλεγεί δειγματοληψία. Επιλέξτε μια δειγματοληψία και μετά αφαιρέστε την.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="655"/>
        <source>Removed poll %1.</source>
        <translation>Η δειγματοληψία %1 αφαιρέθηκε.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="699"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab.</source>
        <translation>Η συνεδρία SNMP δεν είναι έτοιμη. Ελέγξτε το μήνυμα εκκίνησης στην καρτέλα Log.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="728"/>
        <source>The agent answered with a value that is not a number (%1). Only counters, gauges, integers and time ticks can be charted.</source>
        <translation>Ο πράκτορας απάντησε με τιμή που δεν είναι αριθμός (%1). Μόνο counters, gauges, integers και time ticks μπορούν να απεικονιστούν σε γράφημα.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="830"/>
        <source>Total (all series)</source>
        <translation>Σύνολο (όλες οι σειρές)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="849"/>
        <source>%1: %2</source>
        <translation>%1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Time (UTC)</source>
        <translation>Ώρα (UTC)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Poll</source>
        <translation>Δειγματοληψία</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>Agent</source>
        <translation>Πράκτορας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="870"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="871"/>
        <source>Value</source>
        <translation>Τιμή</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="891"/>
        <source>%1 has no samples yet. Start the poll and export after it has run.</source>
        <translation>Δεν υπάρχουν ακόμη δείγματα για %1. Ξεκινήστε τη δειγματοληψία και εξαγάγετε αφού εκτελεστεί.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="902"/>
        <source>Export poll samples</source>
        <translation>Εξαγωγή δειγμάτων δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="903"/>
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Αρχεία CSV (*.csv);;Όλα τα αρχεία (*)</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="910"/>
        <source>Could not open %1: %2</source>
        <translation>Δεν ήταν δυνατό να ανοίξει το %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="918"/>
        <source>Could not write %1: %2</source>
        <translation>Δεν ήταν δυνατή η εγγραφή στο %1: %2</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="923"/>
        <source>Exported %1 samples to %2.</source>
        <translation>Εξήχθησαν %1 δείγματα στο %2.</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../preferences.ui" line="22"/>
        <source>Preferences</source>
        <translation>Προτιμήσεις</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="69"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Transport Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες μεταφοράς&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="92"/>
        <source>Protocol</source>
        <translation>Πρωτόκολλο</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="113"/>
        <source>Enable Internet Protocol v4 (IPv4)</source>
        <translation>Ενεργοποίηση Internet Protocol v4 (IPv4)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="120"/>
        <source>Enable Internet Protocol v6 (IPv6)</source>
        <translation>Ενεργοποίηση Internet Protocol v6 (IPv6)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="165"/>
        <source>Automatic MIB loading on walk</source>
        <translation>Αυτόματη φόρτωση MIB κατά το walk</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="186"/>
        <source>Enable</source>
        <translation>Ενεργοποίηση</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="193"/>
        <source>Enable and prompt for loading</source>
        <translation>Ενεργοποίηση και προτροπή για φόρτωση</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="200"/>
        <source>Disable</source>
        <translation>Απενεργοποίηση</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="223"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;MIB Tree Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες δέντρου MIB&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="275"/>
        <source>Reset to defaults</source>
        <translation>Επαναφορά προεπιλογών</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="286"/>
        <source>MIB Module Search Paths</source>
        <translation>Διαδρομές αναζήτησης ενοτήτων MIB</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="297"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Modules Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες ενοτήτων&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="304"/>
        <source>Delete</source>
        <translation>Διαγραφή</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="315"/>
        <source>Add</source>
        <translation>Προσθήκη</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="330"/>
        <source>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Traps Properties&lt;/span&gt;</source>
        <translation>&lt;span style=&quot;font-size:11pt; font-weight:600;&quot;&gt;Ιδιότητες παγίδων&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="353"/>
        <source>Trap listening ports</source>
        <translation>Θύρες ακρόασης παγίδων</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="387"/>
        <source>IPv4 port number</source>
        <translation>Αριθμός θύρας IPv4</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="411"/>
        <source>IPv6 port number</source>
        <translation>Αριθμός θύρας IPv6</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="425"/>
        <source>Display</source>
        <translation>Εμφάνιση</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="446"/>
        <source>Show agent hostname (DNS resolve)</source>
        <translation>Εμφάνιση hostname του agent (επίλυση DNS)</translation>
    </message>
    <message>
        <location filename="../preferences.ui" line="453"/>
        <source>Always expand trap content bindings</source>
        <translation>Να αναπτύσσονται πάντα οι δεσμεύσεις περιεχομένου παγίδας</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="88"/>
        <source>Transport</source>
        <translation>Μεταφορά</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="90"/>
        <source>MIB Tree</source>
        <translation>Δέντρο MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="92"/>
        <source>Modules</source>
        <translation>Ενότητες</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="94"/>
        <source>Traps</source>
        <translation>Παγίδες</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="210"/>
        <source>Restart needed</source>
        <translation>Απαιτείται επανεκκίνηση</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="211"/>
        <source>SnmpB transport protocol has changed.
Please restart SnmpB for the changes to take effect.</source>
        <translation>Το πρωτόκολλο μεταφοράς του SnmpB άλλαξε.
Επανεκκινήστε το SnmpB για να εφαρμοστούν οι αλλαγές.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="258"/>
        <source>MIB Paths</source>
        <translation>Διαδρομές MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="259"/>
        <source>These MIB directories are not full paths:

%1

Use Add to choose a directory, or write the complete path (for example /usr/share/snmp/mibs).</source>
        <translation>Αυτοί οι κατάλογοι MIB δεν είναι πλήρεις διαδρομές:

%1

Χρησιμοποιήστε την Προσθήκη για να επιλέξετε κατάλογο ή γράψτε την πλήρη διαδρομή (για παράδειγμα /usr/share/snmp/mibs).</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="376"/>
        <source>Add MIB Directory</source>
        <translation>Προσθήκη καταλόγου MIB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="409"/>
        <source>At least one MIB directory must remain on the search path. Delete failed.</source>
        <translation>Τουλάχιστον ένας κατάλογος MIB πρέπει να παραμένει στη διαδρομή αναζήτησης. Η διαγραφή απέτυχε.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="443"/>
        <source>Your MIB collection. Imports and editor saves go here, and it always comes first.</source>
        <translation>Η συλλογή MIB σας. Εδώ καταλήγουν οι εισαγωγές και οι αποθηκεύσεις από τον επεξεργαστή, και έρχεται πάντα πρώτη.</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="408"/>
        <source>SnmpB warning</source>
        <translation>Προειδοποίηση SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="518"/>
        <location filename="../preferences.cpp" line="532"/>
        <source>SnmpB error</source>
        <translation>Σφάλμα SnmpB</translation>
    </message>
    <message>
        <location filename="../preferences.cpp" line="519"/>
        <location filename="../preferences.cpp" line="533"/>
        <source>Must enable at least one transport protocol.</source>
        <translation>Πρέπει να ενεργοποιήσετε τουλάχιστον ένα πρωτόκολλο μεταφοράς.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../main.cpp" line="129"/>
        <source>SNMP MIB browser, editor and trap receiver</source>
        <translation>Πρόγραμμα περιήγησης SNMP MIB, επεξεργαστής και δέκτης παγίδων</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="133"/>
        <source>MIB module file to open in the editor</source>
        <translation>Αρχείο ενότητας MIB για άνοιγμα στον επεξεργαστή</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="109"/>
        <source>cannot read file: %1</source>
        <translation>δεν είναι δυνατή η ανάγνωση του αρχείου: %1</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="124"/>
        <source>not a MIB: file is too short</source>
        <translation>δεν είναι MIB: το αρχείο είναι πολύ μικρό</translation>
    </message>
    <message>
        <location filename="../mibindex.cpp" line="125"/>
        <source>not a MIB: no &quot;DEFINITIONS ::= BEGIN&quot;</source>
        <translation>δεν είναι MIB: δεν υπάρχει &quot;DEFINITIONS ::= BEGIN&quot;</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="344"/>
        <source>&quot;%1 DEFINITIONS ::= BEGIN&quot; is missing: this is not a MIB module.</source>
        <translation>Λείπει το &quot;%1 DEFINITIONS ::= BEGIN&quot;: αυτό δεν είναι ενότητα MIB.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="346"/>
        <source>MODULE-NAME</source>
        <translation>MODULE-NAME</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="352"/>
        <source>The module is not terminated: &quot;END&quot; is missing at the end of the file.</source>
        <translation>Η ενότητα δεν τερματίζεται: λείπει το &quot;END&quot; στο τέλος του αρχείου.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="359"/>
        <source>A quoted string is never closed. Everything after it is parsed as text.</source>
        <translation>Μια συμβολοσειρά σε εισαγωγικά δεν κλείνει ποτέ. Ό,τι ακολουθεί αναλύεται ως κείμενο.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="391"/>
        <source>Unmatched &quot;}&quot;: no brace is open here.</source>
        <translation>Μη αντιστοιχισμένη &quot;}&quot;: δεν υπάρχει ανοιχτή αγκύλη εδώ.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="402"/>
        <source>Unmatched &quot;)&quot;: no parenthesis is open here.</source>
        <translation>Μη αντιστοιχισμένη &quot;)&quot;: δεν υπάρχει ανοιχτή παρένθεση εδώ.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="414"/>
        <source>This &quot;{&quot; is never closed. The usual cause is a missing OID assignment or a stray brace in a DESCRIPTION.</source>
        <translation>Αυτό το &quot;{&quot; δεν κλείνει ποτέ. Συνήθης αιτία είναι μια απούσα ανάθεση OID ή μια περιττή αγκύλη σε DESCRIPTION.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="422"/>
        <source>This &quot;(&quot; is never closed.</source>
        <translation>Αυτό το &quot;(&quot; δεν κλείνει ποτέ.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="431"/>
        <source>The IMPORTS clause has no terminating &quot;;&quot;.</source>
        <translation>Η ρήτρα IMPORTS δεν έχει τελικό &quot;;&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="442"/>
        <source>Imports from &quot;%1&quot;, which is not in the MIB library. Import it, or the module cannot compile.</source>
        <translation>Γίνεται εισαγωγή από το &quot;%1&quot;, το οποίο δεν υπάρχει στη βιβλιοθήκη MIB. Εισαγάγετέ το, αλλιώς η ενότητα δεν μπορεί να μεταγλωττιστεί.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="474"/>
        <location filename="../miblint.cpp" line="510"/>
        <source>&quot;%1&quot; is already defined on line %2.</source>
        <translation>Το &quot;%1&quot; έχει ήδη οριστεί στη γραμμή %2.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="490"/>
        <source>Object names start with a lowercase letter by convention.</source>
        <translation>Τα ονόματα αντικειμένων αρχίζουν από πεζό γράμμα κατά σύμβαση.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="530"/>
        <source>This file declares %1 MODULE-IDENTITY clauses; a module must have exactly one.</source>
        <translation>Αυτό το αρχείο δηλώνει %1 ρήτρες MODULE-IDENTITY· μια ενότητα πρέπει να έχει ακριβώς μία.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="553"/>
        <source>&quot;%1&quot; is not defined in this module and not imported. Add it to the IMPORTS clause, or the OID cannot be resolved.</source>
        <translation>Το &quot;%1&quot; δεν ορίζεται σε αυτή την ενότητα και δεν έχει εισαχθεί. Προσθέστε το στη ρήτρα IMPORTS, αλλιώς το OID δεν μπορεί να επιλυθεί.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="564"/>
        <source>This OID ({%1 %2}) is already assigned on line %3.</source>
        <translation>Αυτό το OID ({%1 %2}) έχει ήδη εκχωρηθεί στη γραμμή %3.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="607"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no SYNTAX clause.</source>
        <translation>Το OBJECT-TYPE &quot;%1&quot; δεν έχει ρήτρα SYNTAX.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="614"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no STATUS clause.</source>
        <translation>Το OBJECT-TYPE &quot;%1&quot; δεν έχει ρήτρα STATUS.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="621"/>
        <source>OBJECT-TYPE &quot;%1&quot; has no access clause (MAX-ACCESS in SMIv2, ACCESS in SMIv1).</source>
        <translation>Το OBJECT-TYPE &quot;%1&quot; δεν έχει ρήτρα πρόσβασης (MAX-ACCESS σε SMIv2, ACCESS σε SMIv1).</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="659"/>
        <source>&quot;%1&quot; is not an access value. Use one of not-accessible, accessible-for-notify, read-only, read-write, read-create.</source>
        <translation>Το &quot;%1&quot; δεν είναι τιμή πρόσβασης. Χρησιμοποιήστε μία από τις not-accessible, accessible-for-notify, read-only, read-write, read-create.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="670"/>
        <source>&quot;%1&quot; is not a STATUS value. Use current, deprecated or obsolete.</source>
        <translation>Το &quot;%1&quot; δεν είναι τιμή STATUS. Χρησιμοποιήστε current, deprecated ή obsolete.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="684"/>
        <source>Trailing comma before &quot;}&quot;.</source>
        <translation>Κόμμα στο τέλος πριν από το &quot;}&quot;.</translation>
    </message>
    <message>
        <location filename="../miblint.cpp" line="701"/>
        <source>Text after &quot;END&quot;. Everything here is ignored by the compiler.</source>
        <translation>Κείμενο μετά το &quot;END&quot;. Όλα όσα βρίσκονται εδώ αγνοούνται από τον μεταγλωττιστή.</translation>
    </message>
    <message>
        <source>the port is already in use by another process</source>
        <translation type="vanished">η θύρα χρησιμοποιείται ήδη από άλλη διεργασία</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have</source>
        <translation type="vanished">η θύρα απαιτεί προνόμιο που δεν διαθέτει αυτός ο χρήστης</translation>
    </message>
    <message>
        <source>the address is not an address of this host</source>
        <translation type="vanished">η διεύθυνση δεν είναι διεύθυνση αυτού του host</translation>
    </message>
    <message>
        <source>the port needs a privilege this user does not have (ports below 1024)</source>
        <translation type="vanished">η θύρα απαιτεί προνόμιο που δεν διαθέτει αυτός ο χρήστης (θύρες κάτω από 1024)</translation>
    </message>
    <message>
        <source>socket error %1</source>
        <translation type="vanished">σφάλμα socket %1</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="49"/>
        <location filename="../bookmarks.cpp" line="335"/>
        <location filename="../bookmarks.cpp" line="359"/>
        <source>Bookmark This OID</source>
        <translation>Προσθήκη σελιδοδείκτη σε αυτό το OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="53"/>
        <source>Bookmark name</source>
        <translation>Όνομα σελιδοδείκτη</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="63"/>
        <source>Object identifier</source>
        <translation>Αναγνωριστικό αντικειμένου</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="71"/>
        <source>Agent profile</source>
        <translation>Προφίλ πράκτορα</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="83"/>
        <source>Bookmark</source>
        <translation>Σελιδοδείκτης</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="88"/>
        <location filename="../pollpanel.cpp" line="171"/>
        <source>&amp;Name</source>
        <translation>&amp;Όνομα</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="89"/>
        <source>&amp;OID</source>
        <translation>&amp;OID</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="90"/>
        <source>A&amp;gent</source>
        <translation>Πρά&amp;κτορας</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="127"/>
        <source>Manage Bookmarks</source>
        <translation>Διαχείριση σελιδοδεικτών</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="131"/>
        <source>Name</source>
        <translation>Όνομα</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="133"/>
        <source>Agent</source>
        <translation>Πράκτορας</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="141"/>
        <source>Bookmarks</source>
        <translation>Σελιδοδείκτες</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="169"/>
        <source>&amp;Restore</source>
        <translation>&amp;Επαναφορά</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="170"/>
        <source>Select this bookmark&apos;s agent and object in the main window</source>
        <translation>Επιλέξτε τον πράκτορα και το αντικείμενο αυτού του σελιδοδείκτη στο κύριο παράθυρο</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="173"/>
        <location filename="../pollpanel.cpp" line="147"/>
        <source>&amp;Remove</source>
        <translation>&amp;Αφαίρεση</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="174"/>
        <source>Remove the selected bookmark from the list</source>
        <translation>Αφαίρεση του επιλεγμένου σελιδοδείκτη από τη λίστα</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="305"/>
        <source>No bookmarks yet</source>
        <translation>Δεν υπάρχουν ακόμη σελιδοδείκτες</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="317"/>
        <source>%1 — agent %2</source>
        <translation>%1 — πράκτορας %2</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="320"/>
        <source>current</source>
        <translation>τρέχον</translation>
    </message>
    <message>
        <location filename="../bookmarks.cpp" line="336"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then bookmark it again.</source>
        <translation>Το πεδίο OID είναι κενό. Επιλέξτε ένα αντικείμενο στο δέντρο MIB ή μια γραμμή αποτελέσματος ή πληκτρολογήστε ένα OID και, στη συνέχεια, προσθέστε το ξανά σε σελιδοδείκτες.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="12"/>
        <source>The OID is empty. Select an object or type an OID, then bookmark it again.</source>
        <translation>Το OID είναι κενό. Επιλέξτε ένα αντικείμενο ή πληκτρολογήστε ένα OID και, στη συνέχεια, προσθέστε το ξανά σε σελιδοδείκτες.</translation>
    </message>
    <message>
        <location filename="../bookmarkstore.cpp" line="19"/>
        <source>%1 is already bookmarked as &quot;%2&quot; for this agent. Remove that bookmark or choose a different agent.</source>
        <translation>Το %1 έχει ήδη προστεθεί σε σελιδοδείκτες ως &quot;%2&quot; για αυτόν τον πράκτορα. Αφαιρέστε αυτόν τον σελιδοδείκτη ή επιλέξτε διαφορετικό πράκτορα.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="88"/>
        <source>Edit Poll</source>
        <translation>Επεξεργασία δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="89"/>
        <source>Create Poll</source>
        <translation>Δημιουργία δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="93"/>
        <source>Poll name</source>
        <translation>Όνομα δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="99"/>
        <source>Poll interval in seconds</source>
        <translation>Διάστημα δειγματοληψίας σε δευτερόλεπτα</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="103"/>
        <source>Agents to poll</source>
        <translation>Πράκτορες προς δειγματοληψία</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="124"/>
        <source>Variables to poll</source>
        <translation>Μεταβλητές προς δειγματοληψία</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="133"/>
        <source>1.3.6.1.2.1.1.3.0</source>
        <translation>1.3.6.1.2.1.1.3.0</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="134"/>
        <source>Object identifier to add</source>
        <translation>Αναγνωριστικό αντικειμένου για προσθήκη</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="142"/>
        <source>&amp;Add</source>
        <translation>&amp;Προσθήκη</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="143"/>
        <source>Add &amp;Current</source>
        <translation>Προσθήκη &amp;τρέχοντος</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="144"/>
        <source>Add the OID the address bar currently shows</source>
        <translation>Προσθήκη του OID που εμφανίζει αυτή τη στιγμή η γραμμή διευθύνσεων</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="150"/>
        <source>Start immediately</source>
        <translation>Έναρξη αμέσως</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="160"/>
        <source>Save</source>
        <translation>Αποθήκευση</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="172"/>
        <source>Inter&amp;val</source>
        <translation>Διάστη&amp;μα</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="173"/>
        <source>&amp;Agents</source>
        <translation>&amp;Πράκτορες</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="174"/>
        <source>&amp;Variables</source>
        <translation>&amp;Μεταβλητές</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="258"/>
        <source>The OID field is empty. Type an OID or select an object in the MIB tree first.</source>
        <translation>Το πεδίο OID είναι κενό. Πληκτρολογήστε ένα OID ή επιλέξτε πρώτα ένα αντικείμενο στο δέντρο MIB.</translation>
    </message>
    <message>
        <location filename="../pollpanel.cpp" line="266"/>
        <source>%1 is already in the variable list.</source>
        <translation>Το %1 υπάρχει ήδη στη λίστα μεταβλητών.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="54"/>
        <source>The poll name is empty. Give the poll a name that says what it watches.</source>
        <translation>Το όνομα δειγματοληψίας είναι κενό. Δώστε στη δειγματοληψία ένα όνομα που δηλώνει τι παρακολουθεί.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="61"/>
        <source>A poll named &quot;%1&quot; already exists. Choose a different name.</source>
        <translation>Υπάρχει ήδη δειγματοληψία με όνομα &quot;%1&quot;. Επιλέξτε διαφορετικό όνομα.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="68"/>
        <source>The interval must be between 1 and 3600 seconds.</source>
        <translation>Το διάστημα πρέπει να είναι μεταξύ 1 και 3600 δευτερολέπτων.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="83"/>
        <source>The poll has no agent. Add at least one agent profile to poll.</source>
        <translation>Η δειγματοληψία δεν έχει πράκτορα. Προσθέστε τουλάχιστον ένα προφίλ πράκτορα προς δειγματοληψία.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="86"/>
        <source>The poll has no variable. Add at least one OID to poll.</source>
        <translation>Η δειγματοληψία δεν έχει μεταβλητή. Προσθέστε τουλάχιστον ένα OID προς δειγματοληψία.</translation>
    </message>
    <message>
        <location filename="../pollstore.cpp" line="97"/>
        <source>%1 on %2 appears twice in the variable list. Remove the duplicate.</source>
        <translation>Το %1 στο %2 εμφανίζεται δύο φορές στη λίστα μεταβλητών. Αφαιρέστε το διπλότυπο.</translation>
    </message>
    <message>
        <location filename="../agentprofile.cpp" line="40"/>
        <location filename="../usmprofile.cpp" line="100"/>
        <source>No operating-system credential store is available here, so the %1 stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.</source>
        <translation>Δεν υπάρχει διαθέσιμη αποθήκη διαπιστευτηρίων του λειτουργικού συστήματος εδώ, οπότε τα %1 παραμένουν στον δίσκο ως απλό κείμενο και μπορεί να τα διαβάσει μόνο ο λογαριασμός χρήστη σας. Ένας υπολογιστής με keyring ή keychain τα αποθηκεύει κρυπτογραφημένα.</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία συνεδρίας IPv4.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 and IPv6 sessions.
%1
Aborting.</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία συνεδριών IPv4 και IPv6.
%1
Διακοπή.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία συνεδρίας IPv6.
%1</translation>
    </message>
    <message>
        <source>Could not create IPv4 session.
%1
Aborting.</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία συνεδρίας IPv4.
%1
Διακοπή.</translation>
    </message>
    <message>
        <source>Could not create IPv6 session.
%1
Aborting.</source>
        <translation type="vanished">Δεν ήταν δυνατή η δημιουργία συνεδρίας IPv6.
%1
Διακοπή.</translation>
    </message>
    <message>
        <source>No transport protocol enabled. Aborting.</source>
        <translation type="vanished">Δεν είναι ενεργοποιημένο κανένα πρωτόκολλο μεταφοράς. Διακοπή.</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="189"/>
        <source>The agent rejected the request</source>
        <translation>Ο πράκτορας απέρριψε το αίτημα</translation>
    </message>
    <message>
        <location filename="../vbview.cpp" line="221"/>
        <location filename="../vbview.cpp" line="225"/>
        <source>The agent rejected the request: %1</source>
        <translation>Ο πράκτορας απέρριψε το αίτημα: %1</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="271"/>
        <source>SNMPv1 has no confirmed notifications; an inform needs v2c or v3.</source>
        <translation>Το SNMPv1 δεν έχει επιβεβαιωμένες ειδοποιήσεις· ένα inform απαιτεί v2c ή v3.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="296"/>
        <source>The enterprise OID %1 is not numeric dotted form.</source>
        <translation>Το enterprise OID %1 δεν είναι σε αριθμητική μορφή με τελείες.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="320"/>
        <source>The notification&apos;s mandatory varbinds could not be encoded.</source>
        <translation>Δεν ήταν δυνατή η κωδικοποίηση των υποχρεωτικών varbinds της ειδοποίησης.</translation>
    </message>
    <message>
        <location filename="../agentsimsender.cpp" line="339"/>
        <source>The varbind %1 = %2 cannot be encoded.</source>
        <translation>Το varbind %1 = %2 δεν μπορεί να κωδικοποιηθεί.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="76"/>
        <source>The USM user %1 could not be seeded into the engine&apos;s user table.</source>
        <translation>Δεν ήταν δυνατή η αρχική καταχώριση του χρήστη USM %1 στον πίνακα χρηστών της μηχανής.</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="90"/>
        <source>The sender session to %1 could not be opened: %2</source>
        <translation>Δεν ήταν δυνατό το άνοιγμα της συνεδρίας αποστολέα προς %1: %2</translation>
    </message>
    <message>
        <location filename="../agentsimsendwire.cpp" line="114"/>
        <source>the library refused the message: %1</source>
        <translation>η βιβλιοθήκη απέρριψε το μήνυμα: %1</translation>
    </message>
    <message>
        <source>Invalid address or DNS name: %1</source>
        <translation type="vanished">Μη έγκυρη διεύθυνση ή όνομα DNS: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="161"/>
        <source>The TLS transport requires SNMPv3</source>
        <translation>Η μεταφορά TLS απαιτεί SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="171"/>
        <source>The TLS certificate material does not exist (cert: %1, trust: %2)</source>
        <translation>Το υλικό πιστοποιητικών TLS δεν υπάρχει (πιστοποιητικό: %1, εμπιστοσύνη: %2)</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="181"/>
        <source>The TLS transport needs a security name</source>
        <translation>Η μεταφορά TLS απαιτεί όνομα ασφαλείας</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="190"/>
        <source>The TLS transport configuration could not be prepared</source>
        <translation>Δεν ήταν δυνατή η προετοιμασία της διαμόρφωσης μεταφοράς TLS</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="268"/>
        <source>No v3 user named %1 is seeded</source>
        <translation>Δεν έχει καταχωριστεί χρήστης v3 με όνομα %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="274"/>
        <source>The v3 profile for %1 cannot be honored by this engine</source>
        <translation>Το προφίλ v3 για %1 δεν μπορεί να ικανοποιηθεί από αυτή τη μηχανή</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="333"/>
        <source>The session to %1 could not be opened: %2</source>
        <translation>Δεν ήταν δυνατό το άνοιγμα της συνεδρίας προς %1: %2</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="366"/>
        <location filename="../snmpengine_netsnmp.cpp" line="510"/>
        <source>The engine is not bound to a target</source>
        <translation>Η μηχανή δεν είναι δεσμευμένη σε στόχο</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="373"/>
        <location filename="../snmpengine_netsnmp.cpp" line="517"/>
        <source>The request is not a command the engine can send</source>
        <translation>Το αίτημα δεν είναι εντολή που μπορεί να στείλει η μηχανή</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="432"/>
        <source>the agent reported: %1</source>
        <translation>ο πράκτορας ανέφερε: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="441"/>
        <source>Timeout: No Response from %1</source>
        <translation>Λήξη χρόνου: Καμία απάντηση από %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="652"/>
        <source>the boot counter entry is not a number</source>
        <translation>η καταχώριση του μετρητή εκκίνησης δεν είναι αριθμός</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="717"/>
        <source>the user file could not be opened</source>
        <translation>δεν ήταν δυνατό το άνοιγμα του αρχείου χρηστών</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="764"/>
        <source>%1 user record(s) could not be seeded</source>
        <translation>Δεν ήταν δυνατή η καταχώριση %1 εγγραφών χρήστη</translation>
    </message>
    <message>
        <source>The agent at %1:%2 did not answer the RFC 5343 engine-ID request:
%3

Either the TLS connection never came up, or it did and the agent does not answer snmpEngineID.0. Check that the agent serves TLS on that port, and that it trusts this client certificate; if both hold, enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο πράκτορας στο %1:%2 δεν απάντησε στο αίτημα engine-ID του RFC 5343:
%3

Είτε η σύνδεση TLS δεν πραγματοποιήθηκε ποτέ, είτε πραγματοποιήθηκε και ο πράκτορας δεν απαντά στο snmpEngineID.0. Ελέγξτε ότι ο πράκτορας εξυπηρετεί TLS σε αυτή τη θύρα και ότι εμπιστεύεται αυτό το πιστοποιητικό πελάτη· αν ισχύουν και τα δύο, εισαγάγετε το engine ID του πράκτορα στο πεδίο context SNMPv3 του προφίλ.</translation>
    </message>
    <message>
        <source>The TLS connection to %1:%2 failed before the engine ID exchange:
%3

Check that the agent accepts TLS on that port, and that it trusts this client certificate.</source>
        <translation type="vanished">Η σύνδεση TLS με %1:%2 απέτυχε πριν από την ανταλλαγή engine ID:
%3

Βεβαιωθείτε ότι ο agent δέχεται TLS σε αυτή τη θύρα και ότι εμπιστεύεται αυτό το πιστοποιητικό πελάτη.</translation>
    </message>
    <message>
        <source>The agent&apos;s engine ID reply contained no varbind.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Η απάντηση engine ID του agent δεν περιείχε varbind.

Εισαγάγετε το engine ID του agent στο πεδίο context SNMPv3 του προφίλ.</translation>
    </message>
    <message>
        <source>The agent answered the engine ID request with %1.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο agent απάντησε στο αίτημα engine ID με %1.

Εισαγάγετε το engine ID του agent στο πεδίο context SNMPv3 του προφίλ.</translation>
    </message>
    <message>
        <source>The agent returned an empty engine ID.

Enter the agent&apos;s engine ID in the profile&apos;s SNMPv3 context field.</source>
        <translation type="vanished">Ο agent επέστρεψε κενό engine ID.

Εισαγάγετε το engine ID του agent στο πεδίο context SNMPv3 του προφίλ.</translation>
    </message>
    <message>
        <source>This operation is not routed through the engine yet</source>
        <translation type="vanished">Αυτή η λειτουργία δεν δρομολογείται ακόμη μέσω του engine</translation>
    </message>
    <message>
        <source>Invalid trap listener specification: %1</source>
        <translation type="vanished">Μη έγκυρος ορισμός του ακροατή trap: %1</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="597"/>
        <source>The trap receiver is not running</source>
        <translation>Ο δέκτης trap δεν εκτελείται</translation>
    </message>
    <message>
        <source>No notification arrived from %1</source>
        <translation type="vanished">Δεν έφτασε ειδοποίηση από %1</translation>
    </message>
    <message>
        <source>the file has no entry for this installation</source>
        <translation type="vanished">το αρχείο δεν έχει καταχώριση για αυτήν την εγκατάσταση</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp.cpp" line="667"/>
        <source>the file could not be opened</source>
        <translation>δεν ήταν δυνατό το άνοιγμα του αρχείου</translation>
    </message>
    <message>
        <source>the stored engine ID is too long</source>
        <translation type="vanished">το αποθηκευμένο engine ID είναι πολύ μεγάλο</translation>
    </message>
    <message>
        <source>the file is damaged</source>
        <translation type="vanished">το αρχείο είναι κατεστραμμένο</translation>
    </message>
    <message>
        <source>the file could not be created (is the directory writable?)</source>
        <translation type="vanished">δεν ήταν δυνατή η δημιουργία του αρχείου (είναι ο κατάλογος εγγράψιμος;)</translation>
    </message>
    <message>
        <source>the new file could not be moved into place</source>
        <translation type="vanished">δεν ήταν δυνατή η μετακίνηση του νέου αρχείου στη θέση του</translation>
    </message>
    <message>
        <source>status %1</source>
        <translation type="vanished">κατάσταση %1</translation>
    </message>
    <message>
        <source>The engine has no SNMPv3 user model</source>
        <translation type="vanished">Ο engine δεν έχει μοντέλο χρήστη SNMPv3</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="166"/>
        <source>The varbind OID %1 is not numeric dotted form.</source>
        <translation>Το varbind OID %1 δεν είναι σε αριθμητική μορφή με τελείες.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="210"/>
        <source>The IP address varbind %1 does not carry four octets.</source>
        <translation>Το varbind %1 της διεύθυνσης IP δεν περιέχει τέσσερις οκτάδες.</translation>
    </message>
    <message>
        <location filename="../snmpengine_netsnmp_conv.cpp" line="231"/>
        <source>The varbind %1 cannot be encoded.</source>
        <translation>Το varbind %1 δεν μπορεί να κωδικοποιηθεί.</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="47"/>
        <source>Request %1: could not encode the v3 answer</source>
        <translation>Αίτημα %1: δεν ήταν δυνατή η κωδικοποίηση της απάντησης v3</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="155"/>
        <source>Request %1: undecodable datagram, dropped</source>
        <translation>Αίτημα %1: μη αποκωδικοποιήσιμο datagram, απορρίφθηκε</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="170"/>
        <source>Request %1: refused (v3 is not served), dropped</source>
        <translation>Αίτημα %1: δεν έγινε δεκτό (η v3 δεν εξυπηρετείται), απορρίφθηκε</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="181"/>
        <source>Request %1: refused (wrong community), dropped</source>
        <translation>Αίτημα %1: δεν έγινε δεκτό (λάθος κοινότητα), απορρίφθηκε</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="218"/>
        <source>Request %1: unsupported PDU type %2, dropped</source>
        <translation>Αίτημα %1: μη υποστηριζόμενος τύπος PDU %2, απορρίφθηκε</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="339"/>
        <source>Request %1: could not encode the answer</source>
        <translation>Αίτημα %1: δεν ήταν δυνατή η κωδικοποίηση της απάντησης</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="356"/>
        <source>Request %1: dropped on purpose</source>
        <translation>Αίτημα %1: απορρίφθηκε σκόπιμα</translation>
    </message>
    <message>
        <location filename="../agentsimresponderwire.cpp" line="365"/>
        <source>Request %1: %2 answered (%3 varbinds)</source>
        <translation>Αίτημα %1: %2 απάντησε (%3 varbinds)</translation>
    </message>
    <message>
        <source>The trap listener %1 could not be bound: %2</source>
        <translation type="vanished">Ο ακροατής trap %1 δεν μπόρεσε να δεσμευτεί: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="126"/>
        <source>; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162</source>
        <translation>; οι θύρες κάτω από 1024 απαιτούν δικαιώματα διαχειριστή σε Linux και macOS -- ορίστε άλλη θύρα trap στις Προτιμήσεις, για παράδειγμα 10162</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="130"/>
        <source>The trap listener %1 could not be bound: %2%3</source>
        <translation>Ο ακροατής trap %1 δεν μπόρεσε να δεσμευτεί: %2%3</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="153"/>
        <source>The trap listener %1 could not be opened: %2</source>
        <translation>Ο ακροατής trap %1 δεν μπόρεσε να ανοίξει: %2</translation>
    </message>
    <message>
        <location filename="../netsnmptrapreceive.cpp" line="232"/>
        <source>No acknowledged-pending notification from %1 to answer.</source>
        <translation>Δεν υπάρχει ειδοποίηση σε αναμονή επιβεβαίωσης από %1 για να απαντηθεί.</translation>
    </message>
</context>
<context>
    <name>QueryDetailDialog</name>
    <message>
        <location filename="../querydetail.cpp" line="70"/>
        <location filename="../querydetail.cpp" line="81"/>
        <source>Copy OID</source>
        <translation>Αντιγραφή OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="71"/>
        <source>Copy the numeric instance OID to the clipboard</source>
        <translation>Αντιγραφή του αριθμητικού OID του στιγμιότυπου στο πρόχειρο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="79"/>
        <source>Copied</source>
        <translation>Αντιγράφηκε</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="142"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="143"/>
        <source>Instance</source>
        <translation>Στιγμιότυπο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="144"/>
        <source>MIB</source>
        <translation>MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="145"/>
        <source>Also defined by</source>
        <translation>Ορίζεται επίσης από</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="146"/>
        <source>Syntax</source>
        <translation>Σύνταξη</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="147"/>
        <source>Base type</source>
        <translation>Βασικός τύπος</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="148"/>
        <source>Access</source>
        <translation>Πρόσβαση</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="149"/>
        <source>Status</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="150"/>
        <source>DefVal</source>
        <translation>DefVal</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="151"/>
        <source>Indexes</source>
        <translation>Ευρετήρια</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="152"/>
        <source>Units</source>
        <translation>Μονάδες</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="153"/>
        <source>Values</source>
        <translation>Τιμές</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="154"/>
        <source>Reference</source>
        <translation>Αναφορά</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="160"/>
        <source>This OID is not defined by any loaded MIB module. Load the module that declares it to see its syntax, access and description.</source>
        <translation>Αυτό το OID δεν ορίζεται από κανένα φορτωμένο άρθρωμα MIB. Φορτώστε το άρθρωμα που το δηλώνει για να δείτε τη σύνταξη, την πρόσβαση και την περιγραφή του.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="170"/>
        <location filename="../querydetail.cpp" line="203"/>
        <source>Value</source>
        <translation>Τιμή</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="179"/>
        <source>Show hex</source>
        <translation>Εμφάνιση hex</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="180"/>
        <source>Show the bytes the agent sent as a hex dump instead of the rendered text</source>
        <translation>Εμφάνιση των byte που έστειλε ο agent ως hex dump αντί για το εμφανιζόμενο κείμενο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="205"/>
        <source>The value this agent returned, in the form its syntax defines</source>
        <translation>Η τιμή που επέστρεψε αυτός ο agent, στη μορφή που ορίζει η σύνταξή της</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="224"/>
        <source>Wire type</source>
        <translation>Τύπος wire</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="228"/>
        <source>Description</source>
        <translation>Περιγραφή</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="247"/>
        <source>&amp;Get</source>
        <translation>&amp;Get</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="248"/>
        <source>Get &amp;Next</source>
        <translation>Λήψη &amp;Επόμενου</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="249"/>
        <source>&amp;Walk Subtree</source>
        <translation>&amp;Περιήγηση Υποδέντρου</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="250"/>
        <source>&amp;Table View</source>
        <translation>&amp;Προβολή Πίνακα</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="251"/>
        <source>S&amp;et…</source>
        <translation>Ο&amp;ρισμός…</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="253"/>
        <source>Read this exact instance again (GET)</source>
        <translation>Διαβάστε ξανά αυτήν ακριβώς την παρουσία (GET)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="254"/>
        <source>Read the next instance in the tree (GETNEXT)</source>
        <translation>Διαβάστε την επόμενη παρουσία στο δέντρο (GETNEXT)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="255"/>
        <source>Walk every instance at or below this object</source>
        <translation>Περιηγηθείτε σε κάθε παρουσία σε αυτό το αντικείμενο ή κάτω από αυτό</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="256"/>
        <source>Open the MIB table this object belongs to</source>
        <translation>Ανοίξτε τον πίνακα MIB στον οποίο ανήκει αυτό το αντικείμενο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="257"/>
        <source>Open the type-aware value editor and send a SET</source>
        <translation>Ανοίξτε τον επεξεργαστή τιμών που γνωρίζει τον τύπο και στείλτε ένα SET</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="259"/>
        <source>Copy &amp;Value</source>
        <translation>Αντιγραφή &amp;Τιμής</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="260"/>
        <source>Copy &amp;Row</source>
        <translation>Αντιγραφή &amp;Γραμμής</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="261"/>
        <source>&amp;Close</source>
        <translation>&amp;Κλείσιμο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="417"/>
        <source>(no MIB name)</source>
        <translation>(χωρίς όνομα MIB)</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="431"/>
        <source>Unresolved object</source>
        <translation>Μη επιλυμένο αντικείμενο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="472"/>
        <source>Derived from the INDEX clause of the row this column belongs to.</source>
        <translation>Προέρχεται από τη ρήτρα INDEX της γραμμής στην οποία ανήκει αυτή η στήλη.</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="487"/>
        <source>%1 byte(s)</source>
        <translation>%1 μπάιτ</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="490"/>
        <source>%1 character(s)</source>
        <translation>%1 χαρακτήρας/ες</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="533"/>
        <source>This object is not part of a MIB table</source>
        <translation>Αυτό το αντικείμενο δεν είναι μέρος πίνακα MIB</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="534"/>
        <source>Open the table this object belongs to</source>
        <translation>Ανοίξτε τον πίνακα στον οποίο ανήκει αυτό το αντικείμενο</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="536"/>
        <source>%1 — Variable Binding</source>
        <translation>%1 — Δέσμευση Μεταβλητής</translation>
    </message>
    <message>
        <location filename="../querydetail.cpp" line="581"/>
        <source>%1 byte(s) selected from 0x%2</source>
        <translation>%1 byte επιλεγμένα από 0x%2</translation>
    </message>
</context>
<context>
    <name>QueryResultModel</name>
    <message>
        <location filename="../querymodels.cpp" line="91"/>
        <source>raw: </source>
        <translation>ακατέργαστο: </translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="166"/>
        <source>Object</source>
        <translation>Αντικείμενο</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="168"/>
        <source>Type</source>
        <translation>Τύπος</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="169"/>
        <source>Status</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="170"/>
        <source>Value</source>
        <translation>Τιμή</translation>
    </message>
</context>
<context>
    <name>QueryTableModel</name>
    <message>
        <location filename="../querymodels.cpp" line="264"/>
        <source>not available</source>
        <translation>μη διαθέσιμο</translation>
    </message>
    <message>
        <location filename="../querymodels.cpp" line="285"/>
        <source>Index instance %1</source>
        <translation>Στιγμιότυπο ευρετηρίου %1</translation>
    </message>
</context>
<context>
    <name>QueryView</name>
    <message>
        <location filename="../queryview.cpp" line="126"/>
        <source>Filter results by OID, name or value</source>
        <translation>Φιλτράρισμα αποτελεσμάτων κατά OID, όνομα ή τιμή</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="128"/>
        <source>Filter results</source>
        <translation>Φιλτράρισμα αποτελεσμάτων</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="130"/>
        <source>Hide errors</source>
        <translation>Απόκρυψη σφαλμάτων</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="131"/>
        <source>Hide rows whose status reports an exception (No Such Object, No Such Instance)</source>
        <translation>Απόκρυψη γραμμών των οποίων η κατάσταση αναφέρει εξαίρεση (No Such Object, No Such Instance)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="134"/>
        <source>Copy</source>
        <translation>Αντιγραφή</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="135"/>
        <source>Copy the selected rows as tab-separated text (Ctrl+C)</source>
        <translation>Αντιγραφή των επιλεγμένων γραμμών ως κείμενο διαχωρισμένο με tab (Ctrl+C)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="137"/>
        <source>Copy all</source>
        <translation>Αντιγραφή όλων</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="138"/>
        <source>Copy every visible row, with a header line</source>
        <translation>Αντιγραφή κάθε ορατής γραμμής, με γραμμή κεφαλίδας</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="140"/>
        <source>Export CSV</source>
        <translation>Εξαγωγή CSV</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="141"/>
        <source>Write the visible rows to a CSV file (RFC 4180)</source>
        <translation>Εγγραφή των ορατών γραμμών σε αρχείο CSV (RFC 4180)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="274"/>
        <source>Query results</source>
        <translation>Αποτελέσματα ερωτήματος</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="275"/>
        <source>Table view result</source>
        <translation>Αποτέλεσμα προβολής πίνακα</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="277"/>
        <source>No query has been run yet</source>
        <translation>Δεν έχει εκτελεστεί ακόμη ερώτημα</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="487"/>
        <source>%1 of %2 rows</source>
        <translation>%1 από %2 γραμμές</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671"/>
        <source>Export Query Results</source>
        <translation>Εξαγωγή αποτελεσμάτων ερωτήματος</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="671"/>
        <source>CSV files (*.csv)</source>
        <translation>Αρχεία CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="679"/>
        <location filename="../queryview.cpp" line="687"/>
        <source>Could not write %1: %2</source>
        <translation>Δεν ήταν δυνατή η εγγραφή στο %1: %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="692"/>
        <source>Exported %1 rows to %2</source>
        <translation>Έγινε εξαγωγή %1 γραμμών στο %2</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="738"/>
        <source>Show Details…</source>
        <translation>Εμφάνιση λεπτομερειών…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="740"/>
        <source>Get</source>
        <translation>Get</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="741"/>
        <source>Get Next</source>
        <translation>Get Next</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="742"/>
        <source>Walk Subtree</source>
        <translation>Περιήγηση υποδέντρου</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="743"/>
        <source>Table View</source>
        <translation>Προβολή πίνακα</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="745"/>
        <source>Set…</source>
        <translation>Set…</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="746"/>
        <source>Add to Watches</source>
        <translation>Προσθήκη στις παρακολουθήσεις</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="750"/>
        <source>Copy Cell</source>
        <translation>Αντιγραφή κελιού</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="751"/>
        <source>Copy Row</source>
        <translation>Αντιγραφή γραμμής</translation>
    </message>
    <message>
        <location filename="../queryview.cpp" line="753"/>
        <source>Copy All Rows</source>
        <translation>Αντιγραφή όλων των γραμμών</translation>
    </message>
</context>
<context>
    <name>ReplaceDialog</name>
    <message>
        <location filename="../replace.ui" line="16"/>
        <source>Replace Text</source>
        <translation>Αντικατάσταση κειμένου</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="39"/>
        <source>R&amp;eplace:</source>
        <translation>Αντ&amp;ικατάσταση:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="52"/>
        <source>&amp;Find:</source>
        <translation>&amp;Εύρεση:</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="99"/>
        <source>Options</source>
        <translation>Επιλογές</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="120"/>
        <source>&amp;Whole words only</source>
        <translation>&amp;Μόνο ολόκληρες λέξεις</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="127"/>
        <source>Case &amp;sensitive</source>
        <translation>Διάκριση &amp;πεζών/κεφαλαίων</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="134"/>
        <source>Search &amp;backward</source>
        <translation>Αναζήτηση &amp;προς τα πίσω</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="175"/>
        <source>&amp;Replace</source>
        <translation>&amp;Αντικατάσταση</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="165"/>
        <source>Find &amp;Next</source>
        <translation>Εύρεση &amp;επόμενου</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="196"/>
        <source>Replace &amp;All</source>
        <translation>Αντικατάσταση &amp;όλων</translation>
    </message>
    <message>
        <location filename="../replace.ui" line="186"/>
        <source>&amp;Close</source>
        <translation>&amp;Κλείσιμο</translation>
    </message>
</context>
<context>
    <name>SnmpBValueParser</name>
    <message>
        <location filename="../valueparser.cpp" line="99"/>
        <source>%1 is outside the range this type allows (%2). Type a value between them, or a named value.%3</source>
        <translation>Το %1 είναι εκτός του εύρους που επιτρέπει αυτός ο τύπος (%2). Πληκτρολογήστε μια τιμή μεταξύ τους ή μια τιμή με όνομα.%3</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="104"/>
        <source> The type is %1.</source>
        <translation> Ο τύπος είναι %1.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="130"/>
        <source>%1 is longer than TimeTicks can carry. The counter holds hundredths of a second, 0 to 4294967295 -- about 497 days -- so a longer duration cannot be set.</source>
        <translation>Το %1 υπερβαίνει τη χωρητικότητα του TimeTicks. Ο μετρητής μετρά εκατοστά του δευτερολέπτου, από 0 έως 4294967295 -- περίπου 497 ημέρες -- επομένως δεν μπορεί να οριστεί μεγαλύτερη διάρκεια.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="139"/>
        <source>Hex must be even-length digits after 0x, for example 0x00a1ff. Plain text is also accepted and is sent as its UTF-8 bytes.</source>
        <translation>Το δεκαεξαδικό πρέπει να έχει ζυγό πλήθος ψηφίων μετά το 0x, για παράδειγμα 0x00a1ff. Γίνεται επίσης δεκτό απλό κείμενο και αποστέλλεται ως τα bytes UTF-8 του.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="243"/>
        <source>%1 is not a named value of this type. The named values are: %2.</source>
        <translation>Το %1 δεν είναι τιμή με όνομα αυτού του τύπου. Οι τιμές με όνομα είναι: %2.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="250"/>
        <source>%1 and %2 name different values. Type the label alone, the number alone, or fix the number in brackets.</source>
        <translation>Το %1 και το %2 αντιστοιχούν σε διαφορετικές τιμές. Πληκτρολογήστε μόνο την ετικέτα, μόνο τον αριθμό ή διορθώστε τον αριθμό μέσα στις αγκύλες.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="284"/>
        <source>%1 is not a named value of this type. The named values are: %2. A plain number is also accepted.</source>
        <translation>Το %1 δεν είναι τιμή με όνομα αυτού του τύπου. Οι τιμές με όνομα είναι: %2. Γίνεται επίσης δεκτός ένας απλός αριθμός.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="298"/>
        <source>%1 is not a non-negative number. Counters count up: type a value from 0 to 4294967295.</source>
        <translation>Το %1 δεν είναι μη αρνητικός αριθμός. Οι μετρητές μετρούν προς τα πάνω: πληκτρολογήστε τιμή από 0 έως 4294967295.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="312"/>
        <source>%1 is not a whole number. Type a number, or a named value in the form &quot;label (number)&quot;.</source>
        <translation>Το %1 δεν είναι ακέραιος αριθμός. Πληκτρολογήστε έναν αριθμό ή μια τιμή με όνομα στη μορφή &quot;ετικέτα (αριθμός)&quot;.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="375"/>
        <source>Integer32</source>
        <translation>Integer32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="378"/>
        <source>Counter32</source>
        <translation>Counter32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="381"/>
        <source>Gauge32</source>
        <translation>Gauge32</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="389"/>
        <source>%1 is not a 64-bit counter value. Type a number from 0 to 18446744073709551615.</source>
        <translation>Το %1 δεν είναι τιμή μετρητή 64 bit. Πληκτρολογήστε αριθμό από 0 έως 18446744073709551615.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="430"/>
        <source>%1 is not a duration. Type the form this application shows (for example &quot;14d 06:56:07.89&quot; or &quot;7.89&quot;) or the raw hundredths of a second.</source>
        <translation>Το %1 δεν είναι διάρκεια. Πληκτρολογήστε τη μορφή που εμφανίζει αυτή η εφαρμογή (για παράδειγμα &quot;14d 06:56:07.89&quot; ή &quot;7.89&quot;) ή τα ακατέργαστα εκατοστά του δευτερολέπτου.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="537"/>
        <source>%1 is too high. This form accepts bit numbers up to 1023, and no MIB names bits beyond a few dozen; a longer value goes in as hex (for example 0x00a1ff).</source>
        <translation>Το %1 είναι πολύ μεγάλο. Αυτή η φόρμα δέχεται αριθμούς bit έως 1023 και κανένα MIB δεν ονομάζει bit πέρα από μερικές δεκάδες· μια μεγαλύτερη τιμή εισάγεται ως hex (για παράδειγμα 0x00a1ff).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="550"/>
        <source>%1 is not a bit name of this type. The named bits are: %2. Bit numbers and 0x hex are also accepted.</source>
        <translation>Το %1 δεν είναι όνομα bit αυτού του τύπου. Τα ονομασμένα bit είναι: %2. Γίνονται επίσης δεκτοί αριθμοί bit και δεκαεξαδικές τιμές 0x.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="589"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0); the raw column of a result row is exactly this form.</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER. Πληκτρολογήστε το με τελείες και αριθμητικά (για παράδειγμα 1.3.6.1.2.1.1.5.0)· η στήλη raw μιας γραμμής αποτελέσματος έχει ακριβώς αυτή τη μορφή.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="626"/>
        <source>%1 does not have four bytes. An IPv4 address is four bytes: type it dotted (192.0.2.10), or give exactly four hex bytes (0x0a171713).</source>
        <translation>Το %1 δεν έχει τέσσερα byte. Μια διεύθυνση IPv4 είναι τέσσερα byte: πληκτρολογήστε τη με τελείες (192.0.2.10) ή δώστε ακριβώς τέσσερα δεκαεξαδικά byte (0x0a171713).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="639"/>
        <source>%1 is not an IPv4 address. Type it dotted (for example 192.0.2.10).</source>
        <translation>Το %1 δεν είναι διεύθυνση IPv4. Πληκτρολογήστε τη με τελείες (για παράδειγμα 192.0.2.10).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="646"/>
        <source>This syntax cannot be set.</source>
        <translation>Αυτή η σύνταξη δεν μπορεί να οριστεί.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="658"/>
        <source>The OID is empty. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>Το OID είναι κενό. Πληκτρολογήστε το με τελείες και αριθμητικά (για παράδειγμα 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="663"/>
        <source>%1 is not an OBJECT IDENTIFIER value. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0), with at most 128 arcs.</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER. Πληκτρολογήστε το με τελείες και αριθμητικά (για παράδειγμα 1.3.6.1.2.1.1.5.0), με το πολύ 128 τόξα.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="673"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 is not a number. Type it dotted and numeric (for example 1.3.6.1.2.1.1.5.0).</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER: το τόξο %2 δεν είναι αριθμός. Πληκτρολογήστε το με τελείες και αριθμητικά (για παράδειγμα 1.3.6.1.2.1.1.5.0).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="682"/>
        <source>%1 is not an OBJECT IDENTIFIER value: arc %2 does not fit an unsigned subidentifier.</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER: το τόξο %2 δεν χωράει σε υποαναγνωριστικό χωρίς πρόσημο.</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="690"/>
        <source>%1 is not an OBJECT IDENTIFIER value: under %2 the second arc is at most 39 (RFC 2578 section 3.5).</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER: όταν το πρώτο τόξο είναι %2, το δεύτερο τόξο είναι το πολύ 39 (RFC 2578 ενότητα 3.5).</translation>
    </message>
    <message>
        <location filename="../valueparser.cpp" line="696"/>
        <source>%1 is not an OBJECT IDENTIFIER value: the first arc is at most 2 (RFC 2578 section 3.5).</source>
        <translation>Το %1 δεν είναι τιμή OBJECT IDENTIFIER: το πρώτο τόξο είναι το πολύ 2 (RFC 2578 ενότητα 3.5).</translation>
    </message>
</context>
<context>
    <name>Snmpb</name>
    <message>
        <location filename="../snmpb.cpp" line="96"/>
        <location filename="../snmpb.cpp" line="106"/>
        <source>Unable to drop root privileges: %1</source>
        <translation>Αδυναμία παραίτησης από τα προνόμια root: %1</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="119"/>
        <location filename="../snmpb.cpp" line="139"/>
        <location filename="../snmpb.cpp" line="650"/>
        <location filename="../snmpb.cpp" line="713"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="451"/>
        <source>Startup MIB load finished in %1 ms. The Log tab reports where each load spent its time (compilation vs tree build).</source>
        <translation>Η φόρτωση MIB κατά την εκκίνηση ολοκληρώθηκε σε %1 ms. Η καρτέλα Καταγραφή αναφέρει πού δαπάνησε χρόνο κάθε φόρτωση (μεταγλώττιση έναντι κατασκευής δέντρου).</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="485"/>
        <source>MIB Explorer</source>
        <translation>Εξερεύνηση MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="532"/>
        <source>Query Results</source>
        <translation>Αποτελέσματα ερωτημάτων</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="533"/>
        <source>Watches</source>
        <translation>Παρακολουθήσεις</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="534"/>
        <source>Polls</source>
        <translation>Δειγματοληψίες</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="535"/>
        <source>Trap Receiver</source>
        <translation>Δέκτης trap</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="536"/>
        <source>Log</source>
        <translation>Καταγραφή</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="537"/>
        <source>Discovery</source>
        <translation>Ανακάλυψη</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="538"/>
        <source>MIB Library</source>
        <translation>Βιβλιοθήκη MIB</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="644"/>
        <source>Settings cannot be saved: %1 is not writable.

Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.</source>
        <translation>Οι ρυθμίσεις δεν μπορούν να αποθηκευτούν: το %1 δεν είναι εγγράψιμο.

Τα προφίλ, οι διαδρομές MIB και η διάταξη του παραθύρου θα χαθούν όταν τερματιστεί το SnmpB. Διορθώστε τα δικαιώματα αυτού του καταλόγου ή ορίστε το XDG_CONFIG_HOME σε έναν κατάλογο που σας ανήκει.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="714"/>
        <source>Switch the interface language to %1? The application will restart.</source>
        <translation>Να αλλάξει η γλώσσα της διεπαφής σε %1; Η εφαρμογή θα επανεκκινήσει.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="768"/>
        <source>The bookmark&apos;s agent &quot;%1&quot; no longer exists; the currently selected agent stays in use. Re-add the profile or edit the bookmark.</source>
        <translation>Ο πράκτορας &quot;%1&quot; του σελιδοδείκτη δεν υπάρχει πλέον· ο πράκτορας που είναι τώρα επιλεγμένος παραμένει σε χρήση. Προσθέστε ξανά το προφίλ ή επεξεργαστείτε τον σελιδοδείκτη.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="784"/>
        <source>The bookmarked OID %1 does not resolve to an object in the loaded MIB modules. Load its module, or check the bookmark.</source>
        <translation>Το OID %1 του σελιδοδείκτη δεν αντιστοιχίζεται σε αντικείμενο στις φορτωμένες ενότητες MIB. Φορτώστε την ενότητα του ή ελέγξτε τον σελιδοδείκτη.</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1028"/>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 (SNMP engine and MIB compiler) &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Περιηγητής MIB SNMP, επεξεργαστής MIB και δέκτης trap.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Πνευματικά δικαιώματα&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (αρχικός συγγραφέας)&lt;br&gt;Αρχική σελίδα έργου: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Αρχικό έργο: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Υλοποιημένα πρότυπα&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Ιδιωτικότητα USM — AES, RFC 3826&lt;br&gt;Πιστοποίηση USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP — RFC 3430&lt;br&gt;SNMP over TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Ανακάλυψη engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;Το VACM (RFC 3415) είναι μοντέλο ελέγχου πρόσβασης στην πλευρά του πράκτορα και δεν υλοποιείται από εφαρμογή διαχείρισης.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Δημιουργήθηκε με&lt;/b&gt;&lt;br&gt;net-snmp %2 (μηχανή SNMP και μεταγλωττιστής MIB) — &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;Qt %4 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Άδεια&lt;/b&gt;&lt;br&gt;Αυτό το πρόγραμμα είναι ελεύθερο λογισμικό: μπορείτε να το αναδιανέμετε ή/και να το τροποποιείτε υπό τους όρους της GNU General Public License όπως δημοσιεύεται από το Free Software Foundation, είτε την έκδοση 2 της Άδειας, είτε (κατ&apos; επιλογή σας) οποιαδήποτε μεταγενέστερη έκδοση.&lt;br&gt;Αυτό το πρόγραμμα διανέμεται με την ελπίδα ότι θα είναι χρήσιμο, αλλά ΧΩΡΙΣ ΚΑΜΙΑ ΕΓΓΥΗΣΗ· χωρίς ακόμη και την υπονοούμενη εγγύηση ΕΜΠΟΡΕΥΣΙΜΟΤΗΤΑΣ ή ΚΑΤΑΛΛΗΛΟΤΗΤΑΣ ΓΙΑ ΣΥΓΚΕΚΡΙΜΕΝΟ ΣΚΟΠΟ. Δείτε τη GNU General Public License για περισσότερες λεπτομέρειες: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Πηγαίος κώδικας&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <source>&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;SNMP MIB browser, MIB editor and trap receiver.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Copyright&lt;/b&gt;&lt;br&gt;&amp;copy; 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;&amp;copy; 2004&amp;ndash;2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (original author)&lt;br&gt;Project home: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Original project: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004&amp;ndash;2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Standards implemented&lt;/b&gt;&lt;br&gt;SNMPv1 &amp;mdash; RFC 1157&lt;br&gt;SNMPv2c &amp;mdash; RFC 1901, RFC 3416&lt;br&gt;SNMPv3 &amp;mdash; RFC 3411&amp;ndash;3414, RFC 3416&amp;ndash;3418&lt;br&gt;USM privacy &amp;mdash; AES, RFC 3826&lt;br&gt;USM authentication &amp;mdash; HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP over TCP &amp;mdash; RFC 3430&lt;br&gt;SNMP over TLS &amp;mdash; RFC 6353 (TSM, RFC 5591)&lt;br&gt;Engine ID discovery &amp;mdash; RFC 5343&lt;br&gt;SMIv1 &amp;mdash; RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 &amp;mdash; RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;VACM (RFC 3415) is an agent-side access-control model and is not implemented by a management application.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Built with&lt;/b&gt;&lt;br&gt;net-snmp %2 &amp;mdash; &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 &amp;mdash; &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 &amp;mdash; MIB compiler&lt;br&gt;Qt %6 &amp;mdash; &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Licence&lt;/b&gt;&lt;br&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the Licence, or (at your option) any later version.&lt;br&gt;This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Source&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</source>
        <translation type="vanished">&lt;h2&gt;SnmpB %1&lt;/h2&gt;&lt;p&gt;Περιηγητής MIB SNMP, επεξεργαστής MIB και δέκτης trap.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Πνευματικά δικαιώματα&lt;/b&gt;&lt;br&gt;© 2026 Nikos Toutountzoglou &amp;lt;&lt;a href=&quot;mailto:nikos.toutou@protonmail.com&quot;&gt;nikos.toutou@protonmail.com&lt;/a&gt;&amp;gt;&lt;br&gt;© 2004–2017 Martin Jolicoeur &amp;lt;&lt;a href=&quot;mailto:snmpb1@gmail.com&quot;&gt;snmpb1@gmail.com&lt;/a&gt;&amp;gt; (αρχικός συγγραφέας)&lt;br&gt;Αρχική σελίδα έργου: &lt;a href=&quot;https://github.com/nt74-labs/snmpb&quot;&gt;github.com/nt74-labs/snmpb&lt;/a&gt;. Αρχικό έργο: &lt;a href=&quot;https://sourceforge.net/projects/snmpb/&quot;&gt;SourceForge&lt;/a&gt;, 2004–2017.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Υλοποιημένα πρότυπα&lt;/b&gt;&lt;br&gt;SNMPv1 — RFC 1157&lt;br&gt;SNMPv2c — RFC 1901, RFC 3416&lt;br&gt;SNMPv3 — RFC 3411–3414, RFC 3416–3418&lt;br&gt;Απόρρητο USM — AES, RFC 3826&lt;br&gt;Πιστοποίηση USM — HMAC-SHA-2, RFC 7860&lt;br&gt;SNMP μέσω TCP — RFC 3430&lt;br&gt;SNMP μέσω TLS — RFC 6353 (TSM, RFC 5591)&lt;br&gt;Ανακάλυψη engine ID — RFC 5343&lt;br&gt;SMIv1 — RFC 1155, RFC 1212, RFC 1215&lt;br&gt;SMIv2 — RFC 2578, RFC 2579, RFC 2580&lt;br&gt;&lt;small&gt;Το VACM (RFC 3415) είναι μοντέλο ελέγχου πρόσβασης στην πλευρά του agent και δεν υλοποιείται από εφαρμογή διαχείρισης.&lt;/small&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Κατασκευάστηκε με&lt;/b&gt;&lt;br&gt;net-snmp %2 — &lt;a href=&quot;https://www.net-snmp.org&quot;&gt;net-snmp.org&lt;/a&gt;&lt;br&gt;OpenSSL %3 — &lt;a href=&quot;https://www.openssl.org&quot;&gt;openssl.org&lt;/a&gt;&lt;br&gt;%4 %5 — Μεταγλωττιστής MIB&lt;br&gt;Qt %6 — &lt;a href=&quot;https://www.qt.io&quot;&gt;qt.io&lt;/a&gt;&lt;/p&gt;&lt;p&gt;&lt;b&gt;Άδεια&lt;/b&gt;&lt;br&gt;Αυτό το πρόγραμμα είναι ελεύθερο λογισμικό: μπορείτε να το αναδιανέμετε ή/και να το τροποποιείτε υπό τους όρους της Γενικής Άδειας Δημόσιας Χρήσης GNU όπως αυτή δημοσιεύεται από το Ίδρυμα Ελεύθερου Λογισμικού, είτε στην έκδοση 2 της Άδειας είτε (κατ&apos; επιλογή σας) σε οποιαδήποτε μεταγενέστερη έκδοση.&lt;br&gt;Αυτό το πρόγραμμα διανέμεται με την ελπίδα ότι θα είναι χρήσιμο, αλλά ΧΩΡΙΣ ΚΑΜΙΑ ΕΓΓΥΗΣΗ· χωρίς μάλιστα την υπονοούμενη εγγύηση ΕΜΠΟΡΕΥΣΙΜΟΤΗΤΑΣ ή ΚΑΤΑΛΛΗΛΟΤΗΤΑΣ ΓΙΑ ΣΥΓΚΕΚΡΙΜΕΝΟ ΣΚΟΠΟ. Δείτε τη Γενική Άδεια Δημόσιας Χρήσης GNU για περισσότερες λεπτομέρειες: &lt;a href=&quot;https://www.gnu.org/licenses/old-licenses/gpl-2.0.html&quot;&gt;gnu.org/licenses/gpl-2.0&lt;/a&gt;.&lt;/p&gt;&lt;p&gt;&lt;b&gt;Πηγαίος κώδικας&lt;/b&gt;&lt;br&gt;github.com/nt74-labs/snmpb&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../snmpb.cpp" line="1086"/>
        <source>About SnmpB</source>
        <translation>Σχετικά με το SnmpB</translation>
    </message>
</context>
<context>
    <name>TimeSeriesChart</name>
    <message>
        <location filename="../timeserieschart.cpp" line="38"/>
        <source>Poll graph</source>
        <translation>Γράφημα δειγματοληψίας</translation>
    </message>
    <message>
        <location filename="../timeserieschart.cpp" line="39"/>
        <source>No samples yet. The chart fills as the poll runs.</source>
        <translation>Δεν υπάρχουν ακόμη δείγματα. Το γράφημα συμπληρώνεται καθώς εκτελείται η δειγματοληψία.</translation>
    </message>
</context>
<context>
    <name>TlsSupport</name>
    <message>
        <location filename="../tlssupport.cpp" line="62"/>
        <source>%1 is not set.</source>
        <translation>Το %1 δεν έχει οριστεί.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="67"/>
        <source>%1 must be an absolute path: %2</source>
        <translation>Το %1 πρέπει να είναι απόλυτη διαδρομή: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="74"/>
        <source>%1 must not contain &quot;..&quot;: %2</source>
        <translation>Το %1 δεν πρέπει να περιέχει &quot;..&quot;: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="82"/>
        <source>%1 does not exist: %2</source>
        <translation>Το %1 δεν υπάρχει: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="87"/>
        <source>%1 is not a directory: %2</source>
        <translation>Το %1 δεν είναι κατάλογος: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="92"/>
        <source>%1 is not a file: %2</source>
        <translation>Το %1 δεν είναι αρχείο: %2</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="114"/>
        <source>cannot read the certificate: %1</source>
        <translation>Αδυναμία ανάγνωσης του πιστοποιητικού: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="121"/>
        <source>not a PEM certificate: %1</source>
        <translation>Δεν είναι πιστοποιητικό PEM: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="133"/>
        <source>cannot read the private key: %1</source>
        <translation>Δεν είναι δυνατή η ανάγνωση του ιδιωτικού κλειδιού: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="238"/>
        <source>The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.</source>
        <translation>Το όνομα ασφαλείας TLS είναι κενό. Ο πράκτορας το παραγάγει από το πιστοποιητικό πελάτη και ο έλεγχος πρόσβασης γίνεται βάσει αυτού.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="245"/>
        <source>Unsupported minimum TLS version.</source>
        <translation>Μη υποστηριζόμενη ελάχιστη έκδοση TLS.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="282"/>
        <source>The private key does not belong to the certificate: %1</source>
        <translation>Το ιδιωτικό κλειδί δεν ανήκει στο πιστοποιητικό: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="290"/>
        <source>The client certificate is not valid yet: %1</source>
        <translation>Το πιστοποιητικό πελάτη δεν είναι ακόμη έγκυρο: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="297"/>
        <source>The client certificate has expired: %1</source>
        <translation>Το πιστοποιητικό πελάτη έχει λήξει: %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="310"/>
        <source>Cannot allocate the trust store.</source>
        <translation>Δεν είναι δυνατή η δέσμευση της αποθήκης έμπιστων πιστοποιητικών.</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="321"/>
        <source>The trust store does not contain usable CA certificates (for a directory, run c_rehash): %1</source>
        <translation>Η αποθήκη έμπιστων πιστοποιητικών δεν περιέχει χρησιμοποιήσιμα πιστοποιητικά CA (για κατάλογο, εκτελέστε c_rehash): %1</translation>
    </message>
    <message>
        <location filename="../tlssupport.cpp" line="336"/>
        <source>The pinned fingerprint must be a SHA-256 digest (64 hexadecimal digits).</source>
        <translation>Το σταθεροποιημένο αποτύπωμα πρέπει να είναι σύνοψη SHA-256 (64 δεκαεξαδικά ψηφία).</translation>
    </message>
</context>
<context>
    <name>Trap</name>
    <message>
        <location filename="../trap.cpp" line="262"/>
        <source>Trap log (%1)</source>
        <translation>Καταγραφή παγίδων (%1)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="529"/>
        <source>Export All Traps…</source>
        <translation>Εξαγωγή όλων των παγίδων…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="530"/>
        <source>Export Selected Traps…</source>
        <translation>Εξαγωγή επιλεγμένων παγίδων…</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="533"/>
        <source>Clear Log</source>
        <translation>Εκκαθάριση καταγραφής</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="559"/>
        <location filename="../trap.cpp" line="572"/>
        <location filename="../trap.cpp" line="592"/>
        <location filename="../trap.cpp" line="641"/>
        <source>Export traps</source>
        <translation>Εξαγωγή παγίδων</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="560"/>
        <source>There is no trap to export.</source>
        <translation>Δεν υπάρχει παγίδα για εξαγωγή.</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="564"/>
        <source>CSV file (*.csv)</source>
        <translation>Αρχείο CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="565"/>
        <source>JSON file (*.json)</source>
        <translation>Αρχείο JSON (*.json)</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="593"/>
        <location filename="../trap.cpp" line="642"/>
        <source>Cannot write %1: %2</source>
        <translation>Δεν είναι δυνατή η εγγραφή στο %1: %2</translation>
    </message>
</context>
<context>
    <name>TrapItem</name>
    <message>
        <location filename="../trap.cpp" line="92"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Name:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Όνομα:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font color=#009000&gt;&lt;b&gt;%1&lt;/b&gt;&lt;/font&gt;&lt;/td&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="96"/>
        <location filename="../trap.cpp" line="126"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Oid:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;OID:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="101"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Units:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Μονάδες:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="106"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Module:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Ενότητα:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="112"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Reference:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Αναφορά:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="114"/>
        <location filename="../trap.cpp" line="120"/>
        <source>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;/font&gt;&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="118"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Description:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Περιγραφή:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;&lt;font face=fixed color=blue&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="134"/>
        <source>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Enterprise:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</source>
        <translation>&lt;tr&gt;&lt;td&gt;&lt;b&gt;Επιχείρηση:&lt;/b&gt;&lt;/td&gt;&lt;td&gt;%1&lt;/td&gt;&lt;/tr&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="136"/>
        <source>&lt;/table&gt;</source>
        <translation>&lt;/table&gt;</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="143"/>
        <source>Community: %1</source>
        <translation>Κοινότητα: %1</translation>
    </message>
    <message>
        <location filename="../trap.cpp" line="155"/>
        <source>Bindings (%1)</source>
        <translation>Δεσμεύσεις (%1)</translation>
    </message>
</context>
<context>
    <name>TrapReceiver</name>
    <message>
        <source>Cannot listen on %1: %2</source>
        <translation type="vanished">Δεν είναι δυνατή η ακρόαση στο %1: %2</translation>
    </message>
</context>
<context>
    <name>USMProfile</name>
    <message>
        <location filename="../usmprofile.ui" line="22"/>
        <source>SNMPv3 USM Profiles</source>
        <translation>Προφίλ USM SNMPv3</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="72"/>
        <source>Security</source>
        <translation>Ασφάλεια</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="101"/>
        <location filename="../usmprofile.ui" line="147"/>
        <source>None</source>
        <translation>Κανένα</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="185"/>
        <source>Privacy Protocol</source>
        <translation>Πρωτόκολλο απορρήτου</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="196"/>
        <source>Authentication Password</source>
        <translation>Κωδικός ελέγχου ταυτότητας</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="207"/>
        <source>Authentication Protocol</source>
        <translation>Πρωτόκολλο ελέγχου ταυτότητας</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="218"/>
        <source>Privacy Password</source>
        <translation>Κωδικός απορρήτου</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="232"/>
        <source>User</source>
        <translation>Χρήστης</translation>
    </message>
    <message>
        <location filename="../usmprofile.ui" line="260"/>
        <source>Security User Name</source>
        <translation>Όνομα χρήστη ασφαλείας</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="606"/>
        <source>The passphrase is shorter than 8 octets (RFC 3414&apos;s minimum; it is localized from its UTF-8 bytes, and non-ASCII characters count more than one byte each).</source>
        <translation>Η φράση πρόσβασης είναι μικρότερη από 8 οκτάδες (το ελάχιστο του RFC 3414· η μέτρηση γίνεται στα bytes UTF-8 της και οι μη ASCII χαρακτήρες μετρούν περισσότερο από ένα byte ο καθένας).</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="612"/>
        <source>SnmpB</source>
        <translation>SnmpB</translation>
    </message>
</context>
<context>
    <name>USMProfileManager</name>
    <message>
        <location filename="../usmprofile.cpp" line="138"/>
        <source>&amp;New USM profile</source>
        <translation>&amp;Νέο προφίλ USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="140"/>
        <source>&amp;Delete USM profile</source>
        <translation>&amp;Διαγραφή προφίλ USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="268"/>
        <source>USM users</source>
        <translation>Χρήστες USM</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="277"/>
        <source>SnmpB could not save the USM users: the operating system&apos;s credential store could not be reached, for example because the keyring is locked. Nothing was written; the users on disk are unchanged.</source>
        <translation>Το SnmpB δεν μπόρεσε να αποθηκεύσει τους χρήστες USM: δεν ήταν δυνατή η πρόσβαση στην αποθήκη διαπιστευτηρίων του λειτουργικού συστήματος, για παράδειγμα επειδή το keyring είναι κλειδωμένο. Δεν γράφτηκε τίποτα· οι χρήστες στον δίσκο παραμένουν αμετάβλητοι.</translation>
    </message>
    <message>
        <location filename="../usmprofile.cpp" line="423"/>
        <source>Actions</source>
        <translation>Ενέργειες</translation>
    </message>
</context>
<context>
    <name>Varbinds</name>
    <message>
        <location filename="../varbinds.ui" line="16"/>
        <source>Multiple Variable Bindings</source>
        <translation>Πολλαπλές δεσμεύσεις μεταβλητών</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="22"/>
        <source>Binding Operation</source>
        <translation>Λειτουργία δέσμευσης</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="106"/>
        <source>&amp;Close</source>
        <translation>&amp;Κλείσιμο</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="123"/>
        <source>SNMP Operation</source>
        <translation>Λειτουργία SNMP</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="28"/>
        <source>&amp;New</source>
        <translation>&amp;Νέο</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="42"/>
        <source>&amp;Edit</source>
        <translation>&amp;Επεξεργασία</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="56"/>
        <source>&amp;Delete</source>
        <translation>&amp;Διαγραφή</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="67"/>
        <source>Delete A&amp;ll</source>
        <translation>Διαγραφή &amp;όλων</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="81"/>
        <source>Move &amp;Up</source>
        <translation>Μετακίνηση &amp;πάνω</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="95"/>
        <source>Move Do&amp;wn</source>
        <translation>Μετακίνηση &amp;κάτω</translation>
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
        <translation>Όνομα</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="194"/>
        <source>OID</source>
        <translation>OID</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="199"/>
        <source>Syntax</source>
        <translation>Σύνταξη</translation>
    </message>
    <message>
        <location filename="../varbinds.ui" line="204"/>
        <source>Value</source>
        <translation>Τιμή</translation>
    </message>
</context>
<context>
    <name>VarbindsDialog</name>
    <message>
        <location filename="../varbindsdialog.cpp" line="74"/>
        <location filename="../varbindsdialog.cpp" line="118"/>
        <source>New VarBind</source>
        <translation>Νέο VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="152"/>
        <location filename="../varbindsdialog.cpp" line="158"/>
        <source>Edit VarBind</source>
        <translation>Επεξεργασία VarBind</translation>
    </message>
    <message>
        <location filename="../varbindsdialog.cpp" line="153"/>
        <source>Select a single variable binding</source>
        <translation>Επιλέξτε μία μόνο δέσμευση μεταβλητής</translation>
    </message>
</context>
<context>
    <name>WatchModel</name>
    <message>
        <location filename="../watchmodel.cpp" line="49"/>
        <source>changed</source>
        <translation>άλλαξε</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="82"/>
        <source>previous: %1</source>
        <translation>προηγούμενο: %1</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="116"/>
        <source>Object</source>
        <translation>Αντικείμενο</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="118"/>
        <source>Value</source>
        <translation>Τιμή</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="119"/>
        <source>Status</source>
        <translation>Κατάσταση</translation>
    </message>
    <message>
        <location filename="../watchmodel.cpp" line="120"/>
        <source>Changed</source>
        <translation>Άλλαξε</translation>
    </message>
</context>
<context>
    <name>WatchPanel</name>
    <message>
        <location filename="../watchpanel.cpp" line="28"/>
        <source>Add Current</source>
        <translation>Προσθήκη τρέχοντος</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="29"/>
        <source>Pin the OID currently shown in the address bar</source>
        <translation>Καρφιτσώστε το OID που εμφανίζεται αυτή τη στιγμή στη γραμμή διευθύνσεων</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="30"/>
        <source>Add watch</source>
        <translation>Προσθήκη παρακολούθησης</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="32"/>
        <source>Remove</source>
        <translation>Αφαίρεση</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="33"/>
        <source>Remove the selected watch (Delete)</source>
        <translation>Αφαίρεση της επιλεγμένης παρακολούθησης (Delete)</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="34"/>
        <source>Remove watch</source>
        <translation>Αφαίρεση παρακολούθησης</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="36"/>
        <source>Refresh</source>
        <translation>Ανανέωση</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="38"/>
        <source>Query every watch against the currently selected agent</source>
        <translation>Υποβάλετε ερώτημα για κάθε παρακολούθηση στον τρέχοντα επιλεγμένο πράκτορα.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="39"/>
        <source>Refresh watches</source>
        <translation>Ανανέωση παρακολουθήσεων</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="62"/>
        <source>Watches</source>
        <translation>Παρακολουθήσεις</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="154"/>
        <source>No watches pinned yet. Add one from the address bar.</source>
        <translation>Δεν έχουν καρφιτσωθεί παρακολουθήσεις ακόμη. Προσθέστε μία από τη γραμμή διευθύνσεων.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="176"/>
        <source>%1 watches restored from the previous session.</source>
        <translation>Επαναφέρθηκαν %1 παρακολουθήσεις από την προηγούμενη συνεδρία.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="185"/>
        <source>The OID field is empty. Select an object in the MIB tree or a result row, or type an OID, then add the watch again.</source>
        <translation>Το πεδίο OID είναι κενό. Επιλέξτε ένα αντικείμενο στο δέντρο MIB ή μια γραμμή αποτελέσματος, ή πληκτρολογήστε ένα OID και στη συνέχεια προσθέστε ξανά την παρακολούθηση.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="198"/>
        <source>%1 is already pinned. A watch answers a question once, not twice.</source>
        <translation>Το %1 είναι ήδη καρφιτσωμένο. Μια παρακολούθηση απαντά σε μια ερώτηση μία φορά, όχι δύο.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="204"/>
        <source>Pinned %1. Press Refresh to query it.</source>
        <translation>Καρφιτσώθηκε το %1. Πατήστε Ανανέωση για υποβολή ερωτήματος.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="214"/>
        <source>Nothing to refresh. Add a watch first.</source>
        <translation>Δεν υπάρχει τίποτα για ανανέωση. Προσθέστε πρώτα μια παρακολούθηση.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="221"/>
        <source>The SNMP session is not ready. Check the startup message in the Log tab, then refresh again.</source>
        <translation>Η συνεδρία SNMP δεν είναι έτοιμη. Ελέγξτε το μήνυμα εκκίνησης στην καρτέλα Log και στη συνέχεια ανανεώστε ξανά.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="275"/>
        <source>%1 answered</source>
        <translation>%1 απάντησε</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="276"/>
        <source>%1 failed</source>
        <translation>%1 απέτυχε</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="277"/>
        <source>%1 changed</source>
        <translation>%1 άλλαξε</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="279"/>
        <source>%1 not queried: the request failed and the remaining watches go to the same agent.</source>
        <translation>Δεν υποβλήθηκε ερώτημα για το %1: το αίτημα απέτυχε και οι υπόλοιπες παρακολουθήσεις απευθύνονται στον ίδιο πράκτορα.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="281"/>
        <source>Refreshed %1 watches: %2.</source>
        <translation>Ανανεώθηκαν %1 παρακολουθήσεις: %2.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="282"/>
        <source>, </source>
        <translation>, </translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="301"/>
        <source>No watch selected. Click or arrow onto a row, then remove it.</source>
        <translation>Δεν έχει επιλεγεί παρακολούθηση. Κάντε κλικ ή μεταβείτε με τα βέλη σε μια γραμμή και έπειτα αφαιρέστε την.</translation>
    </message>
    <message>
        <location filename="../watchpanel.cpp" line="310"/>
        <source>Removed the watch for %1.</source>
        <translation>Αφαιρέθηκε η παρακολούθηση για το %1.</translation>
    </message>
</context>
</TS>
