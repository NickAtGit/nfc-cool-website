---
title: "NFC 礼物制作工具：把 3D 礼物写进 NFC 标签"
slug: "tools/nfc-gift-maker"
description: "写一段留言，从 18 款包装中挑选，免费得到一个会以 3D 礼物形式打开的链接。把它写入 NFC 标签，谁轻触标签，谁就能拆开你的礼物。无需注册。"
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# NFC 礼物制作工具

写一段留言，选一款包装，就能得到一个以 3D 礼物形式打开的链接。把它写入 NFC 标签，轻触标签的人就能拉开蝴蝶结，拆开你的礼物。免费，而且保护隐私。

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">包装</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>任何场合</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>生日</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>婚礼</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>新生儿</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>毕业</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>感谢</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>圣诞节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>光明节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>农历新年</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>情人节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>斋月</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>开斋节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>复活节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>母亲节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>宰牲节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>父亲节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>圣纪节</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>排灯节</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">送给(可选)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">来自(可选)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">你的留言</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="生日快乐！晚餐我请客。"></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">链接(可选)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">礼券、歌曲、视频或相册。可通过留言下方的按钮打开。</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">写一段留言即可得到链接。</p>
<div data-gift-ready hidden>
<div class="tool-label">你的礼物链接</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="复制礼物链接">复制</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>预览</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## 现在把它写入标签

下载免费的 NFC.cool App，粘贴链接并写入 NFC 标签，不到一分钟就能完成。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>正在使用电脑？用手机扫描此二维码，就能在手机上继续制作同一份礼物。</p>
</div>
-->

</section>

<section class="page-section">

## 如何把礼物写入 NFC 标签

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>获取 NFC.cool App</h3>
<p>下载到你用来写入标签的手机上。iPhone 和 Android 均可免费使用。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>以网站链接的形式粘贴</h3>
<p>在 App 中轻点<strong>写入 NFC</strong>，选择<strong>网站链接</strong>，然后粘贴你的礼物链接。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>将手机靠近标签</h3>
<p>开始写入，然后用手机触碰标签：iPhone 用顶部边缘，大多数 Android 手机用背面中间。写好后自己先轻触一次，拆开看看。</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC 礼物常见问题</h2>

<details class="faq-item">
<summary>对方需要安装 App 吗？</summary>
<p>不需要。对方把手机靠近标签，礼物就会在浏览器中打开。iPhone XS 和 XR 及之后的机型可以直接读取标签，开启了 NFC 的 Android 手机也可以。</p>
</details>

<details class="faq-item">
<summary>我该买哪种 NFC 标签？</summary>
<p>任何空白的 NTAG213、NTAG215 或 NTAG216 贴纸或卡片都可以。简短的留言放得进小容量的 NTAG213。留言或链接较长时，请选 NTAG215 或 NTAG216。本工具会显示你的礼物适合哪些标签。</p>
</details>

<details class="faq-item">
<summary>谁能看到我的礼物？</summary>
<p>任何轻触标签或拿到链接的人。整份礼物都在链接里，不在服务器上，你在这里输入的内容也不会发送给我。请不要写入密码或其他私密信息。</p>
</details>

<details class="faq-item">
<summary>礼物会过期吗？</summary>
<p>不会。礼物保存在标签里，想打开多少次都行。要修改时，制作一个新链接并写入同一个标签即可，前提是标签没有锁定。</p>
</details>

<details class="faq-item">
<summary>没有标签也能送礼物吗？</summary>
<p>可以。把链接发给对方，打开的是同一份 3D 礼物。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "写一段留言即可得到链接。", "gift.fits": "可写入 {tags}。", "gift.tooLong": "内容过长，标签放不下。请缩短留言或链接。", "gift.insecure": "礼物只能打开安全链接。请使用以 https 开头的地址。", "gift.invalid": "此链接似乎不正确。请检查地址。", "gift.copyFailed": "浏览器阻止了复制。请选中链接后手动复制。", "gift.qr": "在手机上打开此礼物的二维码"}</script>
<script type="module" src="/tools/tools.mjs"></script>
