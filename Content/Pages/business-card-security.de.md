---
title: "Sicherheit bei NFC.cool Business Card: So schützen wir deine Daten"
slug: "business-card/security"
description: "Wie NFC.cool Business Card deine Karten, deine Kontakte und die Leads deines Teams schützt: Verschlüsselung, Zugriff, was wir speichern und wie lange, und wie du ein Problem meldest."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Sicherheit bei NFC.cool Business Card

Deine Karte, die Kontakte, die du sammelst, und die Leads deines Teams gehören dir. Wir schützen sie bei der Übertragung, dort, wo sie gespeichert sind, und innerhalb deines Teams, behalten nur, was wir brauchen, so lange wir es brauchen, und verkaufen nichts davon. Hier steht, wie wir das machen, und jeder Punkt verweist auf die Stelle, an der wir uns dazu verpflichten.

<p class="landing-hero-trust">Zuletzt geprüft am 8. Dezember 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="Der Bildschirm mit den Profileinstellungen auf einem Smartphone neben einem Vorhängeschloss, das sich öffnet und wieder schließt" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Bei der Übertragung

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS bei jeder Verbindung</h3><p>Die Apps, die Kartenseiten und das Web-Dashboard sprechen mit unseren Servern nur über HTTPS, und Browser werden angewiesen, nichts anderes zu verwenden. <a href="/privacy/business-card/#security">Datenschutzerklärung</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Verschlüsselte Verbindung zur Datenbank</h3><p>Auch unser Server erreicht seine Datenbank nur über eine verschlüsselte Verbindung.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Signierte Webhooks</h3><p>Jeder Webhook, den wir an ein Team schicken, trägt eine Signatur und einen Zeitstempel. So kann das empfangende System prüfen, dass er von uns kommt und nicht erneut abgespielt wurde. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Auftragsverarbeitungsvertrag, Anlage 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Zertifikate für deine eigene Domain</h3><p>Wenn ein Team seine Karten über eine eigene Domain laufen lässt, besorgen und erneuern wir das Zertifikat dafür, damit auch diese Links verschlüsselt sind.</p></article>
</div>

</section>

<section class="page-section">

## Wo die Daten liegen

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Verschlüsselt gespeichert</h3><p>Unsere Datenbank läuft auf dem verwalteten Datenbankdienst von DigitalOcean, der die gespeicherten Daten verschlüsselt.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Passwörter und PINs</h3><p>Passwörter speichern wir als gesalzene Hashes, nie im Klartext. Die PIN einer privaten Karte wird verschlüsselt gespeichert. <a href="/privacy/business-card/#security">Datenschutzerklärung</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Tokens</h3><p>Von jedem Zugriffstoken für die Team-API und KI-Assistenten behalten wir nur einen Hash. Tokens von HubSpot und Salesforce werden verschlüsselt gespeichert.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Private Dateien bleiben privat</h3><p>Ein Selfie, das jemand mit seinen Kontaktdaten hinterlässt, und deine Datenexporte werden privat gespeichert. Sie öffnen sich nur über einen signierten Link, der bei einem Selfie nach einer Stunde und bei einem Export nach 60 Sekunden abläuft.</p></article>
</div>

</section>

<section class="page-section">

## Wer Zugriff hat

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Rollen im Team</h3><p>Inhaber, Admin, Manager, Abrechnung oder Mitglied. Mitglieder sehen nur ihre eigenen Karten und Kontakte. Die Rolle Abrechnung sieht überhaupt keine Kontakte. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Auftragsverarbeitungsvertrag, Anlage 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Überall abmelden</h3><p>Die Apps melden sich mit Zugriffstokens an, die 15 Minuten gelten. „Überall abmelden“, eine Passwortänderung oder ein Zurücksetzen des Passworts beendet sofort alle anderen Sitzungen.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Tokens für KI-Assistenten</h3><p>Ein Token gilt für genau ein Team, kann nur lesen, solange du keine Änderungen erlaubst, läuft nach 90 Tagen ab, wenn du nichts anderes wählst, und endet, wenn die Person, der es gehört, das Team verlässt. Admins sehen jeden seiner Aufrufe.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Schutz vor dem Erraten</h3><p>Anmeldung, PIN-Eingabe und Kontaktformulare erlauben nur eine begrenzte Zahl von Versuchen. Die Zähler speichern wir höchstens einen Tag lang.</p></article>
</div>

</section>

<section class="page-section">

## So arbeiten wir

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Regelmäßige interne Sicherheitsprüfungen</h3><p>Wir prüfen den Dienst regelmäßig auf Sicherheitsprobleme und beheben, was wir finden. Vor jedem Release laufen alle Tests, und schlägt einer fehl, wird nichts ausgeliefert.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Minimale Rechte auf dem Server</h3><p>Der Dienst läuft ohne Administratorrechte, und unser eigener Admin-Zugang erfordert Zwei-Faktor-Authentifizierung. Wenn er für dich eine Website liest, zum Beispiel um aus deiner Website eine Karte zu erstellen, erreicht er nur öffentliche Adressen, nie unser internes Netzwerk.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Sparsame Logs</h3><p>Aus unseren Request-Logs sind PINs und Anmelde-Tokens entfernt. Sie bleiben auf unserem Server und werden nach 14 Tagen gelöscht. Fehlerberichte erreichen Sentry ohne IP-Adressen, Kontaktdaten, E-Mail-Adressen, PINs oder Tokens. <a href="/privacy/business-card/#technical-data-errors-and-security">Datenschutzerklärung</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Backups, die ablaufen</h3><p>Gelöschte Daten bleiben bis zu 7 Tage in unseren Datenbank-Backups, bis diese überschrieben werden. <a href="/privacy/business-card/#how-long-we-keep-data">Wie lange wir Daten aufbewahren</a></p></article>
</div>

</section>

<section class="page-section">

## Deine Daten, deine Entscheidung

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Alles exportieren</h3><p>Lade alle deine Daten jederzeit als ZIP-Datei herunter, im Web-Dashboard oder in der App. <a href="/privacy/business-card/#download-your-data">Deine Daten herunterladen</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Konto löschen</h3><p>In der App, im Web-Dashboard oder per E-Mail. Dein Konto, deine Karten und ihre Kontakte werden gelöscht. <a href="/privacy/business-card/#delete-your-account">Dein Konto löschen</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Niemals verkauft</h3><p>Wir verkaufen weder deine Daten noch die Kontakte, die du sammelst, und nutzen deine Leads für keinen eigenen Zweck. <a href="/privacy/business-card/">Datenschutzerklärung</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Deine Rechte nach der DSGVO</h3><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Wir antworten innerhalb eines Monats. <a href="/privacy/business-card/#your-rights">Deine Rechte</a></p></article>
</div>

</section>

<section class="page-section">

## Für Teams

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Ein Auftragsverarbeitungsvertrag für jedes Team</h3><p>Unser Vertrag nach Art. 28 DSGVO ist Teil unserer Bedingungen und gilt für jedes Team, ohne dass jemand etwas unterschreiben muss. <a href="/terms/business-card/dpa/">Auftragsverarbeitungsvertrag</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Alle Unterauftragsverarbeiter genannt</h3><p>Die Dienste, die die Daten deines Teams verarbeiten, sind mit ihrem Standort und der jeweiligen Schutzmaßnahme aufgeführt. Wir informieren die Inhaber 30 Tage, bevor wir einen hinzufügen oder ersetzen. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Unterauftragsverarbeiter</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Informiert innerhalb von 48 Stunden</h3><p>Betrifft eine Datenpanne die Daten deines Teams, schreiben wir den Inhabern des Teams unverzüglich eine E-Mail, wo möglich innerhalb von 48 Stunden. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Verletzungen des Schutzes personenbezogener Daten</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Die Leads bleiben im Team</h3><p>Wenn jemand geht, bleiben die Karten und Kontakte in deinem Team. Wenn du das Team löschst, entscheidest du, was mit ihnen passiert. <a href="/terms/business-card/dpa/#13-return-and-deletion">Rückgabe und Löschung</a></p></article>
</div>

Unser Server, unsere Datenbank und unsere Dateien liegen bei DigitalOcean in dessen Rechenzentren im Großraum New York, USA. Wie jede Übermittlung außerhalb der EU geschützt ist, steht in der [Datenschutzerklärung](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). Sicherheitsfragebögen sind willkommen: [Schick uns deinen](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Ein Sicherheitsproblem gefunden?

Bitte [schreib uns](mailto:info@nfc.cool?subject=Security) zuerst, was du gefunden hast und wie es sich nachstellen lässt. Wir antworten schnell, beheben das Problem und sagen dir Bescheid, sobald es behoben ist. Bitte greif bei deiner Suche nicht auf Daten anderer Personen zu und stör den Dienst nicht.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Bereit, dein Team einzurichten?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
