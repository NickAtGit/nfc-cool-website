---
title: "免费名片二维码生成器（vCard 二维码）"
slug: "tools/business-card-qr-code-generator"
description: "为你的名片免费生成 vCard 二维码。任何人扫一下，点一次就能把你的姓名、电话、邮箱和公司存进通讯录。可下载为 SVG 或 PNG，无需注册。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 名片二维码生成器

输入你的信息，就能得到一个把你存为联系人的二维码：对方扫码后点一下，你的姓名、号码和邮箱就进了他的手机。它是免费的，无需注册，你的信息也永远不会离开你的浏览器。

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="名字" aria-label="名字" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="姓氏" aria-label="姓氏" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="职位" aria-label="职位" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="公司" aria-label="公司" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="手机" aria-label="手机" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="工作电话" aria-label="工作电话"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="电子邮件" aria-label="电子邮件" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="网站" aria-label="网站" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">地址（可选）</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="街道" aria-label="街道" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="邮政编码" aria-label="邮政编码" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="城市" aria-label="城市" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="国家或地区" aria-label="国家或地区" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>请至少填写名字或姓氏。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>下载 SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>下载 PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 把它印到你的名片上

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>印刷用 SVG</h3>
<p>SVG 是矢量图，放到多大都清晰。把它发给印刷厂，或者拖进 Canva、Illustrator 或 InDesign。宽 1200 像素的 PNG 则适合幻灯片、邮件和网页。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>印得足够大</h3>
<p>宽度至少保持 2 厘米（0.8 英寸），填写的字段多时要 3 厘米，因为每多一个字段，码就更密。保留它周围的白边：扫码器需要这块静区。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>印之前先扫一下</h3>
<p>用手机相机对准屏幕，确认它会提示添加一个信息正确的联系人。测试只要一秒钟；重印一盒名片可要贵得多。</p>
</article>

</div>

</section>

<section class="page-section">

## vCard 二维码的局限

vCard 二维码里装的是你的信息本身，所以它永远无法更改。新的电话号码、新的工作、新的邮箱：每一张印好的名片都会过时，唯一的办法就是重印。<a href="/zh/tools/business-card-cost-calculator/">名片成本计算器</a>可以告诉你，这些重印对一个团队来说加起来要花多少钱。

正因如此，我做了另一种名片。在我的 **NFC.cool Business Card** App 里，你的二维码和 NFC 名片指向的是你的电子名片，而不是带着它的一份副本。信息有变化时，你只需改一次名片，你分发出去的每个二维码和标签都会显示最新信息。对方仍然可以一点就把你存进通讯录，Free 版就包含这项功能。

<div class="tap-cta-buttons">
<a href="/zh/business-card/" class="landing-cta-button">了解名片 App</a>
<a href="/zh/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC 还是二维码？</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## 永不过时的二维码

在 iPhone 或 Android 上免费制作你的电子名片。通过二维码、NFC 轻触或链接分享，想改就改。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool Business Card" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool Business Card" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">名片二维码常见问题</h2>

<details class="faq-item">
<summary>别人扫描二维码后会发生什么？</summary>
<p>iPhone 和 Android 上的相机 App 会识别出联系人名片，并提示添加。点一下，你的姓名、电话号码、邮箱、公司和网站就存进了对方的通讯录。不需要任何 App，也不需要联网。</p>
</details>

<details class="faq-item">
<summary>二维码会过期吗？</summary>
<p>不会。你的信息就在码里，所以它永远有效，背后没有账户，也没有服务器。反过来说，它无法更新：如果你的信息变了，就得重新生成一个。</p>
</details>

<details class="faq-item">
<summary>我应该下载哪种格式？</summary>
<p>凡是要印刷的都用 SVG，因为它是矢量图，放到多大都清晰。演示文稿、邮件和网站用 PNG。</p>
</details>

<details class="faq-item">
<summary>我能把徽标放进二维码里吗？</summary>
<p>这个生成器不行：它让码保持简洁，好让小小的名片也能扫得出来。<a href="/zh/business-card/">电子名片</a>在别人打开时会显示你的徽标和配色，而且它的二维码只装一条链接，所以能保持小巧。</p>
</details>

<details class="faq-item">
<summary>真的免费吗？</summary>
<p>是的，无需注册，没有水印，也没有使用次数限制。二维码在你的浏览器里生成，你的信息绝不会被上传。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "qr.empty": "请至少填写名字或姓氏。", "qr.size": "{b} 字节数据，{m} x {m} 的二维码。", "qr.dense": "这个码很密。请至少印 3 厘米（1.2 英寸）宽，或者去掉地址和备注。", "qr.label": "把 {name} 存为联系人的二维码", "qr.tooLong": "内容太多，一个二维码放不下。请缩短它，或者把内容放到网页上，再为网页链接生成二维码。" }</script>
<script type="module" src="/tools/tools.mjs"></script>
