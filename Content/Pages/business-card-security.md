---
title: "Security at NFC.cool Business Card: How We Protect Your Data"
slug: "business-card/security"
description: "How NFC.cool Business Card protects your cards, your contacts and your team's leads: encryption, access, what we keep and for how long, and how to report a problem."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Security at NFC.cool Business Card

Your card, the contacts you collect and your team's leads are yours. We protect them on the way, where they are stored and inside your team, keep only what we need for as long as we need it, and never sell any of it. This page says how, and links each point to the place where we commit to it.

<p class="landing-hero-trust">Last reviewed on 8 December 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="The profile settings screen on a phone beside a padlock that opens and locks again" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## On the Way

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS on every connection</h3><p>The apps, the card pages and the web console talk to our servers only over HTTPS, and browsers are told to use nothing else. <a href="/privacy/business-card/#security">Privacy policy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>An encrypted database link</h3><p>Our server reaches its database only over an encrypted connection, too.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Signed webhooks</h3><p>Each webhook we send a team carries a signature and a timestamp, so the receiving system can check it came from us and was not replayed. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Data processing agreement, Annex 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Certificates for your own domain</h3><p>When a team runs its cards on its own domain, we get and renew the certificate for it, so those links are encrypted too.</p></article>
</div>

</section>

<section class="page-section">

## Where It Is Stored

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Encrypted at rest</h3><p>Our database runs on DigitalOcean's managed database service, which encrypts its data at rest.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Passwords and PINs</h3><p>Passwords are stored as salted hashes, never as text. The PIN of a private card is stored encrypted. <a href="/privacy/business-card/#security">Privacy policy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Tokens</h3><p>We keep only a hash of each access token for the team API and AI assistants. Tokens from HubSpot and Salesforce are stored encrypted.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Private files stay private</h3><p>A selfie left with a contact and your data exports are stored privately. They open only through a signed link that expires after an hour for a selfie and after 60 seconds for an export.</p></article>
</div>

</section>

<section class="page-section">

## Who Can Get In

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Roles in a team</h3><p>Owner, admin, manager, billing or member. Members see only their own cards and contacts. The billing role sees no contacts at all. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Data processing agreement, Annex 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Sign out everywhere</h3><p>The apps sign in with access tokens that last 15 minutes. "Sign out everywhere", a password change or a reset ends every other session at once.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Tokens for AI assistants</h3><p>A token reaches one team, reads only unless you allow changes, expires after 90 days unless you choose otherwise, and ends when its holder leaves the team. Admins see every call it makes.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Limits against guessing</h3><p>Sign-in, PIN entry and contact forms are rate limited. The counters are kept for a day at most.</p></article>
</div>

</section>

<section class="page-section">

## How We Work

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Regular internal security reviews</h3><p>We review the service for security problems regularly and fix what we find. The full test suite runs before every release, and nothing ships when it fails.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Least privilege on the server</h3><p>The service runs without administrator rights, and our own admin access needs two-factor authentication. When it reads a website for you, for example to build a card from your site, it reaches only public addresses, never our internal network.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Logs with less in them</h3><p>Our request logs have PINs and sign-in tokens removed, stay on our server and are deleted after 14 days. Error reports reach Sentry without IP addresses, contact details, email addresses, PINs or tokens. <a href="/privacy/business-card/#technical-data-errors-and-security">Privacy policy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Backups that expire</h3><p>Deleted data stays in our database backups for up to 7 days, until they are overwritten. <a href="/privacy/business-card/#how-long-we-keep-data">How long we keep data</a></p></article>
</div>

</section>

<section class="page-section">

## Your Data, Your Call

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Export everything</h3><p>Download all your data as a ZIP file at any time from the web console or the app. <a href="/privacy/business-card/#download-your-data">Download your data</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Delete your account</h3><p>In the app, in the web console or by email. Your account, your cards and their contacts are deleted. <a href="/privacy/business-card/#delete-your-account">Delete your account</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Never sold</h3><p>We don't sell your data or the contacts you collect, and we use your leads for no purpose of our own. <a href="/privacy/business-card/">Privacy policy</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Your rights under the GDPR</h3><p>Access, correction, deletion, restriction, portability and objection. We answer within one month. <a href="/privacy/business-card/#your-rights">Your rights</a></p></article>
</div>

</section>

<section class="page-section">

## For Teams

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>A data processing agreement for every team</h3><p>Our agreement under Art. 28 GDPR is part of our terms and applies to every team, with nothing to sign. <a href="/terms/business-card/dpa/">Data processing agreement</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Every subprocessor named</h3><p>The services that handle your team's data are listed with where they are and the safeguard for each. We tell owners 30 days before we add or replace one. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Subprocessors</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Told within 48 hours</h3><p>If a breach affects your team's data, we email the team's owners without undue delay, and where we can within 48 hours. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Personal data breaches</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Leads stay with the team</h3><p>When someone leaves, the cards and contacts stay with your team. When you delete the team, you choose what happens to them. <a href="/terms/business-card/dpa/#13-return-and-deletion">Return and deletion</a></p></article>
</div>

Our server, database and files are hosted by DigitalOcean in its data centres in the New York area, USA. How each transfer outside the EU is protected is in the [privacy policy](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). Security questionnaires are welcome: [send us yours](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Found a Security Problem?

Please [email us](mailto:info@nfc.cool?subject=Security) first, with what you found and how to reproduce it. We answer quickly, fix it, and tell you when it's fixed. Please don't access other people's data or disrupt the service while you look.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Ready to set up your team?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
