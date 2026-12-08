---
title: "Безопасность в NFC.cool Business Card: как мы защищаем твои данные"
slug: "business-card/security"
description: "Как NFC.cool Business Card защищает твои визитки, контакты и лиды команды: шифрование, доступ, что мы храним и как долго, и как сообщить о проблеме."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Безопасность в NFC.cool Business Card

Твоя визитка, собранные контакты и лиды команды принадлежат тебе. Мы защищаем их при передаче, при хранении и внутри команды, храним только то, что нужно, и только пока это нужно, и никогда ничего из этого не продаём. Здесь рассказано, как именно, а у каждого пункта есть ссылка на документ, где мы берём это на себя.

<p class="landing-hero-trust">Последняя проверка: 8 декабря 2026 года</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="Экран настроек профиля на телефоне рядом с замком, который открывается и снова закрывается" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## При передаче

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS для каждого соединения</h3><p>Приложения, страницы визиток и веб-панель связываются с нашими серверами только по HTTPS, а браузерам указано не использовать ничего другого. <a href="/privacy/business-card/#security">Политика конфиденциальности</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Зашифрованное соединение с базой данных</h3><p>Наш сервер тоже обращается к своей базе данных только по зашифрованному соединению.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Подписанные вебхуки</h3><p>Каждый вебхук, который мы отправляем команде, содержит подпись и метку времени, чтобы принимающая система могла проверить, что он пришёл от нас и не отправлен повторно. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Соглашение об обработке данных, приложение 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Сертификаты для собственного домена</h3><p>Когда команда размещает визитки на собственном домене, мы получаем и продлеваем для него сертификат, так что эти ссылки тоже зашифрованы.</p></article>
</div>

</section>

<section class="page-section">

## Где хранятся данные

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Шифрование при хранении</h3><p>Наша база данных работает в управляемом сервисе баз данных DigitalOcean, который шифрует хранящиеся в нём данные.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Пароли и PIN-коды</h3><p>Пароли хранятся в виде хешей с солью и никогда в виде текста. PIN-код приватной визитки хранится в зашифрованном виде. <a href="/privacy/business-card/#security">Политика конфиденциальности</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Токены</h3><p>От каждого токена доступа к API команды и для ИИ-ассистентов мы храним только хеш. Токены HubSpot и Salesforce хранятся в зашифрованном виде.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Личные файлы остаются личными</h3><p>Селфи, оставленное вместе с контактом, и выгрузки твоих данных хранятся закрыто. Открыть их можно только по подписанной ссылке, которая перестаёт действовать через час для селфи и через 60 секунд для выгрузки.</p></article>
</div>

</section>

<section class="page-section">

## Кто получает доступ

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Роли в команде</h3><p>Владелец, администратор, менеджер, ответственный за оплату или участник. Участники видят только свои визитки и контакты. Ответственный за оплату не видит контактов вообще. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Соглашение об обработке данных, приложение 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Выход на всех устройствах</h3><p>Приложения входят с токенами доступа, которые действуют 15 минут. «Выйти на всех устройствах», смена пароля или его сброс сразу завершают все остальные сеансы.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Токены для ИИ-ассистентов</h3><p>Токен работает с одной командой, только читает, пока ты не разрешишь изменения, перестаёт действовать через 90 дней, если ты не выберешь другой срок, и отключается, когда его владелец уходит из команды. Администраторы видят каждый его вызов.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Защита от подбора</h3><p>Число попыток входа, ввода PIN-кода и отправки контактных форм ограничено. Счётчики хранятся не дольше суток.</p></article>
</div>

</section>

<section class="page-section">

## Как мы работаем

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Регулярные внутренние проверки безопасности</h3><p>Мы регулярно проверяем сервис на проблемы безопасности и исправляем всё, что находим. Перед каждым выпуском запускается полный набор тестов, и если он не проходит, ничего не выпускается.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Минимум прав на сервере</h3><p>Сервис работает без прав администратора, а для нашего собственного административного доступа нужна двухфакторная аутентификация. Когда сервис читает сайт по твоей просьбе, например чтобы собрать визитку с твоего сайта, он обращается только к публичным адресам и никогда к нашей внутренней сети.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Журналы без лишнего</h3><p>Из наших журналов запросов удалены PIN-коды и токены входа, журналы остаются на нашем сервере и удаляются через 14 дней. Отчёты об ошибках попадают в Sentry без IP-адресов, контактных данных, адресов электронной почты, PIN-кодов и токенов. <a href="/privacy/business-card/#technical-data-errors-and-security">Политика конфиденциальности</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Резервные копии с ограниченным сроком</h3><p>Удалённые данные остаются в резервных копиях нашей базы данных до 7 дней, пока копии не будут перезаписаны. <a href="/privacy/business-card/#how-long-we-keep-data">Сколько мы храним данные</a></p></article>
</div>

</section>

<section class="page-section">

## Твои данные, твоё решение

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Выгрузи всё</h3><p>Скачай все свои данные архивом ZIP в любой момент из веб-панели или приложения. <a href="/privacy/business-card/#download-your-data">Скачать свои данные</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Удаление аккаунта</h3><p>В приложении, в веб-панели или по электронной почте. Твой аккаунт, твои визитки и их контакты удаляются. <a href="/privacy/business-card/#delete-your-account">Удаление аккаунта</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Никогда не продаём</h3><p>Мы не продаём твои данные и собранные тобой контакты и не используем твои лиды ни для каких своих целей. <a href="/privacy/business-card/">Политика конфиденциальности</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Твои права по GDPR</h3><p>Доступ, исправление, удаление, ограничение обработки, переносимость и возражение. Мы отвечаем в течение одного месяца. <a href="/privacy/business-card/#your-rights">Твои права</a></p></article>
</div>

</section>

<section class="page-section">

## Для команд

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Соглашение об обработке данных для каждой команды</h3><p>Наше соглашение по ст. 28 GDPR входит в наши условия и действует для каждой команды, подписывать ничего не нужно. <a href="/terms/business-card/dpa/">Соглашение об обработке данных</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Все субобработчики названы</h3><p>Сервисы, которые обрабатывают данные твоей команды, перечислены вместе с тем, где они находятся и какая защита действует для каждого. Мы сообщаем владельцам за 30 дней до того, как добавить или заменить один из них. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Субобработчики</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Сообщим в течение 48 часов</h3><p>Если утечка затронет данные твоей команды, мы без неоправданной задержки напишем владельцам команды на электронную почту, а где можем, в течение 48 часов. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Утечки персональных данных</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Лиды остаются в команде</h3><p>Когда кто-то уходит, визитки и контакты остаются в твоей команде. Когда ты удаляешь команду, решать тебе, что с ними будет. <a href="/terms/business-card/dpa/#13-return-and-deletion">Возврат и удаление</a></p></article>
</div>

Наш сервер, база данных и файлы размещены у DigitalOcean в её дата-центрах в районе Нью-Йорка, США. Как защищена каждая передача данных за пределы ЕС, описано в [политике конфиденциальности](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). Мы охотно отвечаем на анкеты по безопасности: [пришли нам свою](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Обнаружена проблема с безопасностью?

Пожалуйста, сначала [напиши нам](mailto:info@nfc.cool?subject=Security): опиши проблему и как её воспроизвести. Мы быстро ответим, исправим её и сообщим, когда всё будет исправлено. Пожалуйста, не открывай чужие данные и не нарушай работу сервиса, пока ищешь.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Пора настроить команду?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
