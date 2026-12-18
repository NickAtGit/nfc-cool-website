---
title: "免费二维码生成器：无需注册，永不过期"
slug: "tools/qr-code-generator"
description: "免费在线二维码生成器：把任何链接或文字生成二维码，自选颜色，下载为 SVG 或 PNG。无需注册，没有追踪，二维码直接指向你的链接，所以永不过期。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 二维码生成器

粘贴一个链接或输入一段文字，就能得到一个可以马上打印或分享的二维码。它是免费的，不需要账号，而且码永远有效：码里存的就是你的链接本身，而不是经过别人服务器的跳转。

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">链接或文字</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">容错级别</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">低：码最小，适合屏幕显示</option>
<option value="M" selected>中：适合大多数印刷品</option>
<option value="Q">高：适合粗糙表面和户外</option>
<option value="H">最高：刮花、弄脏也能扫</option>
</select>
<p class="tool-fieldset-title">二维码颜色</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="二维码颜色"/></div>
<p class="tool-fieldset-title">背景颜色</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="背景颜色"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>请输入一个链接或一段文字。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>下载 SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>下载 PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 做一个每次都能扫出来的二维码

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>链接越短越好</h3>
<p>每多一个字符，码里的点就更多。链接短，码的模块就大，手机离得更远、光线更暗也能读出来。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>浅底深码</h3>
<p>只要码明显比背景深，用什么颜色都行。深色背景上的浅色码会让很多扫码器认不出来，所以工具会提醒你。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>印得足够大</h3>
<p>在一臂距离内扫描的码，最小约 2 厘米（0.8 英寸）；扫描距离每增加 10 厘米，就再加大 1 厘米。SVG 放到多大都清晰。</p>
</article>

</div>

</section>

<section class="page-section">

## 为什么这个二维码永不过期

很多二维码网站生成的是“动态”码：码里存的是他们的短链接，再跳转到你的链接。这样他们就能统计扫码次数，但也能在试用结束或订阅到期时把你的码停掉。已经有印好的菜单、传单和包装因此失效了。

这里生成的是静态码。码里存的就是你的链接或文字本身，所以它不依赖这个网站、不依赖账号，也不依赖我。反过来说，想改变它指向的地方，就得重新生成一个码。如果你以后想改印好的码的目标地址，就让它指向一个你自己能管理的页面，然后修改那个页面。

想要带品牌配色、中间放上你徽标的二维码？免费的 NFC.cool App 里的[二维码工作室](/zh/features/qr-scanner/)就能做到，这个 App 还能扫描各种二维码和[条形码](/zh/tools/barcode-generator/)。Wi-Fi 和联系人信息有专门的工具：[Wi-Fi 二维码生成器](/zh/tools/wifi-qr-code-generator/)和[名片二维码生成器](/zh/tools/business-card-qr-code-generator/)。或者干脆不用相机：一个 [NFC 标签](/zh/blog/nfc-tags-beginners-guide/)轻轻一触就能打开同一个链接。

</section>

<section class="page-hero nfc-reader-cta">

## 扫描和设计二维码

在免费的 NFC.cool App 里扫描任何二维码或条形码，还能设计带你徽标和配色的二维码。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">二维码生成器常见问题</h2>

<details class="faq-item">
<summary>这个二维码生成器真的免费吗？</summary>
<p>是的。不需要账号，没有水印，生成数量没有上限，也没有付费版。生成的码归你使用，用在任何地方都可以，包括你出售的商品上。</p>
</details>

<details class="faq-item">
<summary>二维码会过期吗？</summary>
<p>不会。码里直接存的是你的链接或文字，中间没有任何跳转，所以只要它指向的链接还在，码就一直有效。</p>
</details>

<details class="faq-item">
<summary>印好二维码后还能改链接吗？</summary>
<p>码本身改不了：静态码里存的是生成时的链接。如果你预计目标地址会变，就为你自己网站上的一个页面生成码，需要时更新那个页面即可。</p>
</details>

<details class="faq-item">
<summary>应该选哪个容错级别？</summary>
<p>“中”适合大多数印刷品。印在粗糙表面上、放在户外，或者中间要叠印徽标的码，请选“高”或“最高”，代价是码会更密。“低”生成的码最小，在屏幕上显示完全够用。</p>
</details>

<details class="faq-item">
<summary>SVG 还是 PNG？</summary>
<p>印刷和设计软件用 SVG，因为它放到多大都清晰。文档、幻灯片、消息以及任何需要图片的地方用 PNG，宽度为 1200 像素。</p>
</details>

<details class="faq-item">
<summary>你能看到我放进码里的内容吗？</summary>
<p>看不到。二维码在你的浏览器里生成，你输入的任何内容都不会被上传、存储或统计。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "qrgen.empty": "请输入一个链接或一段文字。", "qrgen.link": "扫描后打开 {url}。", "qrgen.text": "扫描后显示这段文字。", "qrgen.dense": "这个码很密。请至少印 3 厘米（1.2 英寸）宽，或者换一个更短的链接。", "qrgen.low": "这两种颜色太接近了，有些相机会读不出这个码。请把码调深，或把背景调浅。", "qrgen.inverted": "深色背景上的浅色码在很多手机上扫不出来。请把两种颜色对调。", "qrgen.label": "二维码：{text}", "qr.size": "{b} 字节数据，{m} x {m} 的二维码。", "qr.tooLong": "内容太多，一个二维码放不下。请缩短它，或者把内容放到网页上，再为网页链接生成二维码。" }</script>
<script type="module" src="/tools/tools.mjs"></script>
