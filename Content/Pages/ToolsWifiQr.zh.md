---
title: "免费 Wi-Fi 二维码生成器：无需告诉密码就能分享 Wi-Fi"
slug: "tools/wifi-qr-code-generator"
description: "免费生成一个二维码，在 iPhone 和 Android 上扫一下就能连上你的 Wi-Fi 网络，不用输入密码。可下载为 SVG 或 PNG，打印出来放在家里、咖啡馆或办公室。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Wi-Fi 二维码生成器

输入你的网络名称和密码，就能得到一个二维码，客人用相机一扫就能连上，不用输入，也不用一个字一个字地念密码。它是免费的，密码也永远不会离开你的浏览器。

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">网络名称（SSID）</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">密码</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="密码" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">安全类型</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA、WPA2 或 WPA3（大多数网络）</option>
<option value="wep">WEP（旧路由器）</option>
<option value="open">无（开放网络）</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> 这是一个隐藏网络</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>请输入你的 Wi-Fi 网络名称。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>下载 SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>下载 PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 客人如何连接

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>对准相机</h3>
<p>在 iPhone 和 Android 上，系统自带的相机 App 都能识别 Wi-Fi 二维码，不需要额外的 App。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>轻触“加入”</h3>
<p>手机会显示网络名称和一个“加入”按钮。轻触一下就能上网，全程看不到也不用输入密码。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>印在大家会问的地方</h3>
<p>路由器旁边、冰箱上、咖啡馆的桌上，或者会议室里。印刷时用 SVG：放到多大都清晰。</p>
</article>

</div>

</section>

<section class="page-section">

## 更快的方式：Wi-Fi NFC 标签

二维码需要用相机。NFC 标签只需轻轻一触：Android 手机一碰到它，就会提示加入网络。在二维码旁边贴一张贴纸，每位客人都能选适合自己手机的方式。一个普通的家庭网络大约占 100 字节，所以小小的 NTAG213 就够用；你的网络需要多少，[标签容量计算器](/zh/tools/nfc-tag-size-calculator/)会告诉你。

免费的 NFC.cool App 在 iPhone 和 Android 上都能[把 Wi-Fi 网络写入 NFC 标签](/zh/features/nfc-reader-writer/)，它的[二维码工作室](/zh/features/qr-scanner/)还能把这个码变成带你的配色、中间放上你徽标的二维码。在 Android 上，你也可以用我的[在线 NFC 读取器](/zh/online-nfc-reader/)直接在 Chrome 里写入 Wi-Fi 标签。

</section>

<section class="page-hero nfc-reader-cta">

## 轻触或扫码，连上 Wi-Fi

在免费的 NFC.cool App 里，把 Wi-Fi 写入 NFC 标签，或者设计一个带你徽标和配色的二维码。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Wi-Fi 二维码常见问题</h2>

<details class="faq-item">
<summary>Wi-Fi 二维码在 iPhone 上能用吗？</summary>
<p>能。iPhone 相机从 iOS 11 起就能读取 Wi-Fi 二维码，Android 手机则可以用相机或 Google 智能镜头读取。客人只要对准相机，再轻触“加入”就行。</p>
</details>

<details class="faq-item">
<summary>把 Wi-Fi 密码放进二维码安全吗？</summary>
<p>码里的密码是明文，所以任何扫了它的人都能连上，就像任何看到便条上密码的人都能连上一样。把它放在你原本会放便条的地方；如果你的路由器支持访客网络，就让访客用访客网络。</p>
</details>

<details class="faq-item">
<summary>如果我改了 Wi-Fi 密码会怎样？</summary>
<p>旧的码会失效，因为密码就在码里。在这里重新生成一个码，再打印一次即可。而 <a href="/zh/blog/nfc-tags-beginners-guide/">NFC 标签</a>可以直接重写，不用重印。</p>
</details>

<details class="faq-item">
<summary>我的密码会被发送到任何地方吗？</summary>
<p>不会。二维码在你的浏览器里生成，你输入的任何内容都不会被上传或存储。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "wifi.empty": "请输入你的 Wi-Fi 网络名称。", "wifi.label": "加入 Wi-Fi 网络 {ssid} 的二维码", "qr.size": "{b} 字节数据，{m} x {m} 的二维码。", "qr.dense": "这个码很密。请至少印 3 厘米（1.2 英寸）宽。", "qr.tooLong": "内容太多，一个二维码放不下。请缩短它，或者把内容放到网页上，再为网页链接生成二维码。" }</script>
<script type="module" src="/tools/tools.mjs"></script>
