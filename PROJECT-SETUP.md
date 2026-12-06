# Projektassistent – Version 1
Nur die Dateien aus diesem Update ins bestehende Repository übernehmen. index.html und script.js ersetzen; neue Dateien und Ordner ergänzen. Vorher Backup/Branch anlegen. Lokal über einen HTTP-Server testen. Der Versand ist standardmäßig deaktiviert.

Cloudflare Pages (nicht nur DNS) muss das Repository deployen und Pages Functions unterstützen. Für Resend ein Konto einrichten und eine eigene Absenderdomain verifizieren. In Cloudflare Pages die serverseitigen Variablen RESEND_API_KEY (Secret), PROJECT_FROM (verifizierte Absenderadresse) setzen. PROJECT_ENABLED erst nach Datenschutzprüfung und Einrichtung eines serverseitigen Spamschutzes (z.B. Turnstile und Rate Limiting) auf true setzen. Der Honeypot allein ist kein ausreichender Schutz. Neu deployen. Keine Schlüssel in GitHub speichern. Testanfrage senden und Eingang prüfen. Empfänger ist bynick.life@gmail.com. Eine automatische Kundenbestätigung ist noch nicht implementiert.

Vor Veröffentlichung vollständige Datenschutzerklärung mit Verantwortlichem, Rechtsgrundlage, Empfängern, Speicherdauer, Betroffenenrechten und ggf. Drittlandtransfer ergänzen und im Formular verlinken; Maildienst/AV-Vertrag prüfen. Die bestehende Website wurde nicht rechtlich geprüft. Die Formularseite enthält nur einen vorläufigen Datenschutzhinweis. Keine sensiblen Daten erfassen.

Die Budgetstufen sind Vorschläge. Der Assistent ist DE/EN, speichert keine Formulardaten dauerhaft im Browser und sendet nur nach Bestätigung. Bei Fehler bleibt die Eingabe im aktuellen Tab erhalten. Kein Live-Deployment durchgeführt.
