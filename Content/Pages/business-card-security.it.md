---
title: "Sicurezza di NFC.cool Business Card: come proteggiamo i tuoi dati"
slug: "business-card/security"
description: "Come NFC.cool Business Card protegge i tuoi biglietti, i tuoi contatti e i lead del tuo team: crittografia, accessi, cosa conserviamo e per quanto tempo, e come segnalare un problema."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# La sicurezza di NFC.cool Business Card

Il tuo biglietto, i contatti che raccogli e i lead del tuo team sono tuoi. Li proteggiamo mentre viaggiano, dove sono conservati e all'interno del tuo team, teniamo solo ciò che ci serve e solo per il tempo necessario, e non ne vendiamo nulla. Questa pagina spiega come, e collega ogni punto al documento in cui ce ne assumiamo l'impegno.

<p class="landing-hero-trust">Ultima revisione: 8 dicembre 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="La schermata delle impostazioni del profilo su uno smartphone, accanto a un lucchetto che si apre e si richiude" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## In transito

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS su ogni connessione</h3><p>Le app, le pagine dei biglietti e la dashboard web comunicano con i nostri server solo tramite HTTPS, e ai browser indichiamo di non usare nient'altro. <a href="/privacy/business-card/#security">Informativa sulla privacy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Un collegamento cifrato al database</h3><p>Anche il nostro server raggiunge il suo database solo tramite una connessione cifrata.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Webhook firmati</h3><p>Ogni webhook che inviamo a un team porta una firma e una marca temporale, così il sistema che lo riceve può verificare che arrivi da noi e che non sia un vecchio messaggio rispedito. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Accordo sul trattamento dei dati, Allegato 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Certificati per il tuo dominio</h3><p>Quando un team usa un proprio dominio per i biglietti, otteniamo e rinnoviamo noi il certificato, così anche quei link sono cifrati.</p></article>
</div>

</section>

<section class="page-section">

## Dove sono conservati

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Cifrati anche a riposo</h3><p>Il nostro database gira sul servizio di database gestito di DigitalOcean, che cifra i dati archiviati.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Password e PIN</h3><p>Le password sono conservate come hash con salt, mai in chiaro. Il PIN di un biglietto privato è conservato cifrato. <a href="/privacy/business-card/#security">Informativa sulla privacy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Token</h3><p>Dei token di accesso per l'API del team e per gli assistenti IA conserviamo solo un hash. I token di HubSpot e Salesforce sono conservati cifrati.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>I file privati restano privati</h3><p>Il selfie lasciato insieme a un contatto e le esportazioni dei tuoi dati sono conservati in privato. Si aprono solo tramite un link firmato, che scade dopo un'ora per un selfie e dopo 60 secondi per un'esportazione.</p></article>
</div>

</section>

<section class="page-section">

## Chi può accedere

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>I ruoli nel team</h3><p>Proprietario, amministratore, manager, fatturazione o membro. I membri vedono solo i propri biglietti e contatti. Il ruolo fatturazione non vede nessun contatto. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Accordo sul trattamento dei dati, Allegato 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Esci da tutti i dispositivi</h3><p>Le app accedono con token di accesso che durano 15 minuti. "Esci da tutti i dispositivi", un cambio della password o un suo reset chiude subito tutte le altre sessioni.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Token per gli assistenti IA</h3><p>Un token vale per un solo team, può solo leggere a meno che tu non consenta le modifiche, scade dopo 90 giorni se non scegli diversamente e smette di funzionare quando chi lo possiede lascia il team. Gli amministratori vedono tutte le chiamate che fa.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Limiti contro i tentativi a caso</h3><p>L'accesso, l'inserimento del PIN e i moduli di contatto accettano un numero limitato di tentativi. I contatori vengono conservati al massimo per un giorno.</p></article>
</div>

</section>

<section class="page-section">

## Come lavoriamo

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Revisioni di sicurezza interne regolari</h3><p>Controlliamo regolarmente il servizio alla ricerca di problemi di sicurezza e correggiamo ciò che troviamo. Prima di ogni rilascio girano tutti i test, e se qualcuno fallisce non pubblichiamo nulla.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Privilegi minimi sul server</h3><p>Il servizio gira senza diritti di amministratore, e il nostro accesso di amministrazione richiede l'autenticazione a due fattori. Quando legge un sito web per te, per esempio per creare un biglietto dal tuo sito, raggiunge solo indirizzi pubblici, mai la nostra rete interna.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Log con meno dati</h3><p>Dai log delle richieste togliamo PIN e token di accesso; i log restano sul nostro server e vengono eliminati dopo 14 giorni. Le segnalazioni di errore arrivano a Sentry senza indirizzi IP, dati di contatto, indirizzi email, PIN o token. <a href="/privacy/business-card/#technical-data-errors-and-security">Informativa sulla privacy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Backup che scadono</h3><p>I dati eliminati restano nei backup del nostro database per un massimo di 7 giorni, finché non vengono sovrascritti. <a href="/privacy/business-card/#how-long-we-keep-data">Per quanto tempo conserviamo i dati</a></p></article>
</div>

</section>

<section class="page-section">

## I tuoi dati, decidi tu

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Esporta tutto</h3><p>Scarica tutti i tuoi dati in un file ZIP quando vuoi, dalla dashboard web o dall'app. <a href="/privacy/business-card/#download-your-data">Scarica i tuoi dati</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Elimina il tuo account</h3><p>Dall'app, dalla dashboard web o per email. Vengono eliminati il tuo account, i tuoi biglietti e i loro contatti. <a href="/privacy/business-card/#delete-your-account">Elimina il tuo account</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Mai venduti</h3><p>Non vendiamo i tuoi dati né i contatti che raccogli, e non usiamo i tuoi lead per nessuno scopo nostro. <a href="/privacy/business-card/">Informativa sulla privacy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>I tuoi diritti secondo il GDPR</h3><p>Accesso, rettifica, cancellazione, limitazione, portabilità e opposizione. Rispondiamo entro un mese. <a href="/privacy/business-card/#your-rights">I tuoi diritti</a></p></article>
</div>

</section>

<section class="page-section">

## Per i team

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Un accordo sul trattamento dei dati per ogni team</h3><p>Il nostro accordo ai sensi dell'art. 28 del GDPR fa parte dei nostri termini e vale per ogni team, senza nulla da firmare. <a href="/terms/business-card/dpa/">Accordo sul trattamento dei dati</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Ogni sub-responsabile indicato per nome</h3><p>I servizi che trattano i dati del tuo team sono elencati con la loro sede e la garanzia prevista per ciascuno. Avvisiamo i proprietari 30 giorni prima di aggiungerne o sostituirne uno. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Sub-responsabili</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Avvisati entro 48 ore</h3><p>Se una violazione riguarda i dati del tuo team, scriviamo ai proprietari del team senza ingiustificato ritardo e, quando possibile, entro 48 ore. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Violazioni dei dati personali</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>I lead restano al team</h3><p>Quando qualcuno se ne va, i biglietti e i contatti restano al tuo team. Quando elimini il team, scegli tu che cosa farne. <a href="/terms/business-card/dpa/#13-return-and-deletion">Restituzione e cancellazione</a></p></article>
</div>

Il nostro server, il database e i file sono ospitati da DigitalOcean nei suoi data center nell'area di New York, negli Stati Uniti. Come è protetto ogni trasferimento fuori dall'UE lo spiega l'[informativa sulla privacy](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). I questionari di sicurezza sono benvenuti: [inviaci il tuo](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Hai trovato un problema di sicurezza?

Per prima cosa [scrivici](mailto:info@nfc.cool?subject=Security), dicendoci che cosa hai trovato e come riprodurlo. Rispondiamo in fretta, lo correggiamo e ti avvisiamo quando è risolto. Mentre cerchi, non accedere ai dati di altre persone e non disturbare il servizio.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Pronto a creare il tuo team?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
