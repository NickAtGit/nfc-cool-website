---
title: "Безпека в NFC.cool Business Card: як ми захищаємо твої дані"
slug: "business-card/security"
description: "Як NFC.cool Business Card захищає твої візитівки, контакти й ліди команди: шифрування, доступ, що ми зберігаємо і як довго, і як повідомити про проблему."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Безпека в NFC.cool Business Card

Твоя візитівка, зібрані контакти й ліди команди належать тобі. Ми захищаємо їх під час передавання, там, де вони зберігаються, і всередині команди, зберігаємо лише те, що потрібно, і лише доки це потрібно, і ніколи нічого з цього не продаємо. Тут описано, як саме, а кожен пункт має посилання на документ, де ми беремо це на себе.

<p class="landing-hero-trust">Востаннє переглянуто 8 грудня 2026 року</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="Екран налаштувань профілю на телефоні поруч із замком, який відкривається й знову замикається" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Під час передавання

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS для кожного з'єднання</h3><p>Застосунки, сторінки візитівок і вебпанель зв'язуються з нашими серверами лише через HTTPS, а браузерам вказано не використовувати нічого іншого. <a href="/privacy/business-card/#security">Політика конфіденційності</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Зашифроване з'єднання з базою даних</h3><p>Наш сервер теж звертається до своєї бази даних лише через зашифроване з'єднання.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Підписані вебхуки</h3><p>Кожен вебхук, який ми надсилаємо команді, містить підпис і позначку часу, тож система, що його отримує, може перевірити, що він від нас і що це не повторне надсилання. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Угода про обробку даних, додаток 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Сертифікати для власного домену</h3><p>Коли команда розміщує візитівки на власному домені, ми отримуємо й поновлюємо для нього сертифікат, тож ці посилання теж зашифровані.</p></article>
</div>

</section>

<section class="page-section">

## Де зберігаються дані

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Шифрування під час зберігання</h3><p>Наша база даних працює в керованому сервісі баз даних DigitalOcean, який шифрує дані, що в ньому зберігаються.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Паролі та PIN-коди</h3><p>Паролі зберігаються як хеші із сіллю й ніколи як текст. PIN-код приватної візитівки зберігається в зашифрованому вигляді. <a href="/privacy/business-card/#security">Політика конфіденційності</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Токени</h3><p>Від кожного токена доступу до API команди та для ШІ-асистентів ми зберігаємо лише хеш. Токени HubSpot і Salesforce зберігаються в зашифрованому вигляді.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Особисті файли лишаються особистими</h3><p>Селфі, залишене разом із контактом, і вивантаження твоїх даних зберігаються закрито. Відкрити їх можна лише за підписаним посиланням, яке перестає діяти через годину для селфі й через 60 секунд для вивантаження.</p></article>
</div>

</section>

<section class="page-section">

## Хто має доступ

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Ролі в команді</h3><p>Власник, адміністратор, менеджер, білінг або учасник. Учасники бачать лише свої візитівки й контакти. Роль білінгу не бачить жодних контактів. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Угода про обробку даних, додаток 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Вихід на всіх пристроях</h3><p>Застосунки входять із токенами доступу, які діють 15 хвилин. «Вийти на всіх пристроях», зміна пароля або його скидання одразу завершують усі інші сеанси.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Токени для ШІ-асистентів</h3><p>Токен має доступ до однієї команди, лише читає, поки не дозволиш зміни, перестає діяти через 90 днів, якщо не вибереш інший строк, і вимикається, коли його власник іде з команди. Адміністратори бачать кожен його виклик.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Захист від підбору</h3><p>Кількість спроб входу, введення PIN-коду й надсилання контактних форм обмежена. Лічильники зберігаються щонайбільше добу.</p></article>
</div>

</section>

<section class="page-section">

## Як ми працюємо

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Регулярні внутрішні перевірки безпеки</h3><p>Ми регулярно перевіряємо сервіс на проблеми безпеки й виправляємо все, що знаходимо. Перед кожним випуском запускається повний набір тестів, і якщо він не проходить, нічого не виходить.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Мінімум прав на сервері</h3><p>Сервіс працює без прав адміністратора, а наш власний адміністративний доступ потребує двофакторної автентифікації. Коли сервіс читає сайт на твоє прохання, наприклад щоб створити візитівку з твого сайту, він звертається лише до публічних адрес і ніколи до нашої внутрішньої мережі.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Журнали без зайвого</h3><p>З наших журналів запитів вилучено PIN-коди й токени входу, журнали лишаються на нашому сервері й видаляються через 14 днів. Звіти про помилки надходять у Sentry без IP-адрес, контактних даних, адрес електронної пошти, PIN-кодів і токенів. <a href="/privacy/business-card/#technical-data-errors-and-security">Політика конфіденційності</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Резервні копії з обмеженим строком</h3><p>Видалені дані лишаються в резервних копіях нашої бази даних до 7 днів, доки копії не буде перезаписано. <a href="/privacy/business-card/#how-long-we-keep-data">Скільки ми зберігаємо дані</a></p></article>
</div>

</section>

<section class="page-section">

## Твої дані, твоє рішення

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Вивантаж усе</h3><p>Завантаж усі свої дані в ZIP будь-коли з вебпанелі або застосунку. <a href="/privacy/business-card/#download-your-data">Завантажити свої дані</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Видалення облікового запису</h3><p>У застосунку, у вебпанелі або електронною поштою. Твій обліковий запис, твої візитівки та їхні контакти буде видалено. <a href="/privacy/business-card/#delete-your-account">Видалення облікового запису</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Ніколи не продаємо</h3><p>Ми не продаємо твої дані чи зібрані тобою контакти й не використовуємо твої ліди для жодних власних цілей. <a href="/privacy/business-card/">Політика конфіденційності</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Твої права за GDPR</h3><p>Доступ, виправлення, видалення, обмеження обробки, перенесення даних і заперечення. Ми відповідаємо протягом одного місяця. <a href="/privacy/business-card/#your-rights">Твої права</a></p></article>
</div>

</section>

<section class="page-section">

## Для команд

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Угода про обробку даних для кожної команди</h3><p>Наша угода за ст. 28 GDPR є частиною наших умов і діє для кожної команди, нічого не треба підписувати. <a href="/terms/business-card/dpa/">Угода про обробку даних</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Усіх субобробників названо</h3><p>Сервіси, що обробляють дані твоєї команди, перелічено разом із тим, де вони розташовані й який захист діє для кожного. Ми повідомляємо власників за 30 днів до того, як додати чи замінити когось із них. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Субобробники</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Повідомимо протягом 48 годин</h3><p>Якщо витік зачепить дані твоєї команди, ми без невиправданої затримки напишемо власникам команди електронною поштою, а де можемо, протягом 48 годин. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Витоки персональних даних</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Ліди лишаються в команді</h3><p>Коли хтось іде, візитівки й контакти лишаються в твоїй команді. Коли ти видаляєш команду, вирішувати тобі, що з ними буде. <a href="/terms/business-card/dpa/#13-return-and-deletion">Повернення й видалення</a></p></article>
</div>

Наш сервер, база даних і файли розміщені в DigitalOcean, у її дата-центрах у районі Нью-Йорка, США. Як захищено кожну передачу даних за межі ЄС, описано в [Політиці конфіденційності](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). Ми охоче відповідаємо на анкети з безпеки: [надішли нам свою](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Знайдено проблему з безпекою?

Будь ласка, спершу [напиши нам](mailto:info@nfc.cool?subject=Security): опиши проблему і як її відтворити. Ми швидко відповімо, виправимо її й повідомимо, коли все буде виправлено. Будь ласка, не відкривай чужих даних і не порушуй роботу сервісу, поки шукаєш.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Час налаштувати команду?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
