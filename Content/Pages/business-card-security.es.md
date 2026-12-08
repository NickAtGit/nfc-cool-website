---
title: "Seguridad en NFC.cool Business Card: cómo protegemos tus datos"
slug: "business-card/security"
description: "Cómo protege NFC.cool Business Card tus tarjetas, tus contactos y los leads de tu equipo: cifrado, accesos, qué guardamos y durante cuánto tiempo, y cómo informar de un problema."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Seguridad en NFC.cool Business Card

Tu tarjeta, los contactos que recoges y los leads de tu equipo son tuyos. Los protegemos en tránsito, allí donde se guardan y dentro de tu equipo, guardamos solo lo que necesitamos durante el tiempo que lo necesitamos y nunca vendemos nada de ello. Esta página explica cómo, y enlaza cada punto con el lugar donde nos comprometemos a ello.

<p class="landing-hero-trust">Última revisión: 8 de diciembre de 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="La pantalla de ajustes del perfil en un móvil junto a un candado que se abre y se vuelve a cerrar" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## En tránsito

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS en cada conexión</h3><p>Las apps, las páginas de las tarjetas y el panel web se comunican con nuestros servidores solo por HTTPS, y los navegadores tienen la instrucción de no usar nada más. <a href="/privacy/business-card/#security">Política de privacidad</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Una conexión cifrada con la base de datos</h3><p>Nuestro servidor también accede a su base de datos solo a través de una conexión cifrada.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Webhooks firmados</h3><p>Cada webhook que enviamos a un equipo lleva una firma y una marca de tiempo, para que el sistema que lo recibe pueda comprobar que viene de nosotros y que no se ha reenviado. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Acuerdo de tratamiento de datos, anexo 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Certificados para tu propio dominio</h3><p>Cuando un equipo usa su propio dominio para sus tarjetas, obtenemos y renovamos el certificado de ese dominio, así que esos enlaces también van cifrados.</p></article>
</div>

</section>

<section class="page-section">

## Dónde se guardan

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Cifrado en reposo</h3><p>Nuestra base de datos funciona en el servicio de bases de datos gestionadas de DigitalOcean, que cifra los datos en reposo.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Contraseñas y PIN</h3><p>Las contraseñas se guardan como hashes con sal, nunca como texto. El PIN de una tarjeta privada se guarda cifrado. <a href="/privacy/business-card/#security">Política de privacidad</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Tokens</h3><p>De cada token de acceso a la API del equipo y para los asistentes de IA solo guardamos un hash. Los tokens de HubSpot y Salesforce se guardan cifrados.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Los archivos privados siguen siendo privados</h3><p>Un selfi que alguien deja junto con sus datos de contacto y tus exportaciones de datos se guardan de forma privada. Solo se abren mediante un enlace firmado que caduca al cabo de una hora en el caso de un selfi y de 60 segundos en el de una exportación.</p></article>
</div>

</section>

<section class="page-section">

## Quién tiene acceso

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Roles en un equipo</h3><p>Propietario, administrador, responsable, facturación o miembro. Los miembros solo ven sus propias tarjetas y contactos. El rol de facturación no ve ningún contacto. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Acuerdo de tratamiento de datos, anexo 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Cerrar sesión en todas partes</h3><p>Las apps inician sesión con tokens de acceso que duran 15 minutos. "Cerrar sesión en todas partes", un cambio de contraseña o un restablecimiento cierran al instante todas las demás sesiones.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Tokens para asistentes de IA</h3><p>Un token solo tiene acceso a un equipo, solo lee salvo que permitas hacer cambios, caduca a los 90 días salvo que elijas otra cosa y deja de funcionar cuando su titular sale del equipo. Los administradores ven cada llamada que hace.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Límites contra los intentos al azar</h3><p>El inicio de sesión, la introducción del PIN y los formularios de contacto tienen un límite de intentos. Los contadores se guardan un día como máximo.</p></article>
</div>

</section>

<section class="page-section">

## Cómo trabajamos

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Revisiones de seguridad internas periódicas</h3><p>Revisamos el servicio con regularidad en busca de problemas de seguridad y corregimos lo que encontramos. Todas las pruebas se ejecutan antes de cada versión, y si alguna falla, no se publica nada.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Privilegios mínimos en el servidor</h3><p>El servicio funciona sin derechos de administrador, y nuestro propio acceso de administración exige autenticación en dos pasos. Cuando lee un sitio web por ti, por ejemplo para crear una tarjeta a partir de tu web, solo accede a direcciones públicas, nunca a nuestra red interna.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Registros con menos datos</h3><p>Nuestros registros de solicitudes se guardan sin PIN ni tokens de inicio de sesión, se quedan en nuestro servidor y se borran a los 14 días. Los informes de errores llegan a Sentry sin direcciones IP, datos de contacto, direcciones de correo, PIN ni tokens. <a href="/privacy/business-card/#technical-data-errors-and-security">Política de privacidad</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Copias de seguridad que caducan</h3><p>Los datos borrados permanecen hasta 7 días en las copias de seguridad de nuestra base de datos, hasta que se sobrescriben. <a href="/privacy/business-card/#how-long-we-keep-data">Cuánto tiempo guardamos los datos</a></p></article>
</div>

</section>

<section class="page-section">

## Tus datos, tu decisión

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Exporta todo</h3><p>Descarga todos tus datos en un archivo ZIP cuando quieras, desde el panel web o desde la app. <a href="/privacy/business-card/#download-your-data">Descargar tus datos</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Borra tu cuenta</h3><p>En la app, en el panel web o por correo. Se borran tu cuenta, tus tarjetas y sus contactos. <a href="/privacy/business-card/#delete-your-account">Borrar tu cuenta</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Nunca se venden</h3><p>No vendemos tus datos ni los contactos que recoges, y no usamos tus leads para ningún fin propio. <a href="/privacy/business-card/">Política de privacidad</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Tus derechos según el RGPD</h3><p>Acceso, rectificación, supresión, limitación, portabilidad y oposición. Respondemos en el plazo de un mes. <a href="/privacy/business-card/#your-rights">Tus derechos</a></p></article>
</div>

</section>

<section class="page-section">

## Para equipos

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Un acuerdo de tratamiento de datos para cada equipo</h3><p>Nuestro acuerdo conforme al art. 28 del RGPD forma parte de nuestras condiciones y se aplica a todos los equipos, sin nada que firmar. <a href="/terms/business-card/dpa/">Acuerdo de tratamiento de datos</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Todos los subencargados, con nombre</h3><p>Los servicios que tratan los datos de tu equipo aparecen en una lista, con su ubicación y la garantía que se aplica a cada uno. Avisamos a los propietarios 30 días antes de añadir o sustituir alguno. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Subencargados del tratamiento</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Aviso en 48 horas</h3><p>Si una brecha afecta a los datos de tu equipo, escribimos a los propietarios del equipo sin dilación indebida y, cuando podemos, en un plazo de 48 horas. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Violaciones de datos personales</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Los leads se quedan en el equipo</h3><p>Cuando alguien se va, las tarjetas y los contactos se quedan en tu equipo. Cuando borras el equipo, tú eliges qué pasa con ellos. <a href="/terms/business-card/dpa/#13-return-and-deletion">Devolución y supresión</a></p></article>
</div>

Nuestro servidor, nuestra base de datos y nuestros archivos están alojados en DigitalOcean, en sus centros de datos de la zona de Nueva York (EE. UU.). La [política de privacidad](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu) explica cómo se protege cada transferencia fuera de la UE. Los cuestionarios de seguridad son bienvenidos: [envíanos el tuyo](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## ¿Has encontrado un problema de seguridad?

Por favor, [escríbenos](mailto:info@nfc.cool?subject=Security) antes que nada, contándonos qué has encontrado y cómo reproducirlo. Respondemos rápido, lo corregimos y te avisamos cuando esté corregido. Mientras investigas, no accedas a datos de otras personas ni interrumpas el servicio.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">¿Todo listo para crear tu equipo?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
