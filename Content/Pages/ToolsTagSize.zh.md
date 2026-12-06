---
title: "NFC 标签容量计算器：我需要哪种 NFC 标签？"
slug: "tools/nfc-tag-size-calculator"
description: "免费的 NFC 标签内存计算器。输入链接、文本、联系人或 Wi-Fi 网络，即可看到它确切的 NDEF 字节数，以及它能否放进 NTAG213、NTAG215、NTAG216 或其他芯片。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFC 标签容量计算器

你的链接放得进 NTAG213 吗，还是需要 NTAG215？输入你想写到标签上的内容，我会算出手机实际写入的确切字节数，连外层封装一起算上，然后列出所有放得下它的标签。

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">标签上要放什么</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">链接</option>
<option value="text">文本</option>
<option value="contact">联系人名片（vCard）</option>
<option value="wifi">Wi-Fi 网络</option>
<option value="phone">电话号码</option>
<option value="email">电子邮件</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="链接"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="在此输入你的文本" aria-label="文本"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="姓名" aria-label="联系人姓名"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="电话（可选）" aria-label="电话，可选"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="电子邮件（可选）" aria-label="电子邮件，可选"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="公司（可选）" aria-label="公司，可选"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="网站（可选）" aria-label="网站，可选"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="网络名称（SSID）" aria-label="Wi-Fi 网络名称"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="密码" aria-label="Wi-Fi 密码"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fi 安全类型">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">开放（无密码）</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="电话号码" aria-label="电话号码"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="电子邮件地址" aria-label="电子邮件地址"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="主题（可选）" aria-label="邮件主题，可选"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>字节</small></p>
<p class="tool-result-note" data-ts-summary>这条链接的 NDEF 消息为 20 字节，下表中的每种标签都放得下。</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>要写入的字节（Type 2 TLV，十六进制）</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/zh/tools/ndef-decoder/" hidden>在 NDEF 解码器中打开这些字节</a></details>
</div>
</div>

</section>

<section class="page-section">

## 每种 NFC 标签能放多少内容

下面是计算器所用的数字，针对一条以 `https://` 开头的链接。NDEF 区域是芯片的能力容器（capability container）所提供的空间；包在你的消息外面的那层封装（TLV 头及其结束标记，或 Type 4 芯片上的两字节长度）也要从中扣除。

<div class="table-scroll">

| 标签 | NDEF 区域 | https:// 之后的链接字符数 | 支持 iPhone |
| --- | --- | --- | --- |
| NTAG210、Ultralight EV1 48 B | 48 字节 | 40 | 是 |
| NTAG212 | 128 字节 | 115 | 是 |
| Ultralight EV1 128 B | 128 字节 | 120 | 是 |
| ICODE SLIX | 108 字节 | 100 | 是 |
| NTAG213 | 144 字节 | 131 | 是 |
| NTAG 424 DNA | 256 字节的 NDEF 文件 | 249 | 是 |
| ICODE SLIX2 | 312 字节 | 299 | 是 |
| NTAG215 | 496 字节 | 483 | 是 |
| NTAG216 | 872 字节 | 859 | 是 |
| DESFire EV3 2K | 最多 2048 字节 | 最多 2038 | 是 |

</div>

几乎每家店都能买到的三种是 NTAG213、NTAG215 和 NTAG216。我的简短建议：链接用 NTAG213，联系人名片用 NTAG215，只有当一张很大的 vCard 或一段很长的文本必须存在标签本身上时，才用 NTAG216。我自己买的标签都列在我的[推荐 NFC 标签](/zh/affiliate-links/)页面上；想深入了解的话，每一款芯片都在我的[NFC 标签终极指南](/zh/blog/ultimate-nfc-tag-guide/)里有详细讲解。

</section>

<section class="page-section">

## 我是怎么计算字节的

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>记录</h3>
<p>你的内容会变成一条 NDEF 记录：一个标志字节、类型长度、载荷长度和类型，然后是载荷。链接在这一步会被缩短：<code>https://</code> 变成一个前缀字节。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>封装</h3>
<p>在 NTAG、Ultralight 和 ICODE 标签上，消息放在一个 TLV 里：一个字节表示类型，一个长度字节（从 255 字节起变为三个），再加一个结束标记。出厂状态的 NTAG213 或 NTAG212 还保留着一个 5 字节的 Lock Control TLV。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>结论</h3>
<p>如果消息加上封装能放进芯片的 NDEF 区域，那就放得下。这些规则和我的 NFC.cool App 写入标签时用的完全相同，所以这里的数字和真实标签上的情况一致。</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## 把它写到标签上

找到合适的标签了？免费的 NFC.cool App <a href="/zh/features/nfc-reader-writer/">能写入 25 多种数据</a>，从链接、联系人到 Wi-Fi 网络都行，在 iPhone 和 Android 上都能用；把任何标签贴近手机，它都会告诉你确切的芯片型号和剩余内存。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC 标签容量常见问题</h2>

<details class="faq-item">
<summary>NTAG213 能放多少个字符？</summary>
<p>在出厂状态的 NTAG213 上，https:// 之后的链接可以放 131 个字符。芯片有 144 字节的用户内存，出厂的 Lock Control TLV、NDEF 封装、记录头和前缀字节占去其中 13 字节。纯文本会再少一点，因为文本记录还要存储它的语言代码。</p>
</details>

<details class="faq-item">
<summary>vCard 放得进 NTAG213 吗？</summary>
<p>通常放不进。一个包含姓名、电话、邮箱和网站的联系人，vCard 大约 130 字节，加上记录头和封装，比 NTAG213 的容量多出约 9 字节，所以你需要 NTAG215 或 NTAG216。即便放得下，原始 vCard 的局限也很大：iPhone 不会自己打开标签里的 vCard 数据，必须有一个准备好读取它的 App（<a href="/zh/blog/vcard-nfc-iphone-not-working/">我在这里解释了原因</a>）；它没有空间放照片或徽标；每换一次职位或号码，都得重写标签。这正是我做 <a href="/zh/business-card/">NFC.cool Business Card</a> 的原因：它在任何标签上放的都是一条指向你名片的短链接，NTAG213 也不例外。它在 iPhone 和 Android 上无需 App 就能打开，你随时都能修改信息而不用碰标签，你遇到的人还能把他们的联系方式发回给你。</p>
</details>

<details class="faq-item">
<summary>为什么我的 App 显示的内存比芯片数据手册上的少？</summary>
<p>数据手册给出的是总内存，其中包括序列号、锁定位和配置页。真正能用的是 NDEF 区域，而在 NTAG215 和 NTAG216 上，NXP 自己的能力容器声明的分别是 496 和 872 字节，比它们的用户内存略少。报告较小数字的 App 是对的。</p>
</details>

<details class="faq-item">
<summary>链接越短越好吗？</summary>
<p>是的。短链接能放进最小、最便宜的标签，读取也更快。如果你的链接很长，用一个短链接服务或你自己域名下的页面，就能让它继续放在 NTAG213 上。</p>
</details>

<details class="faq-item">
<summary>这个计算器免费吗？</summary>
<p>完全免费，无需注册。它在你的浏览器里运行，你输入的内容永远不会离开你的设备。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "bytes": "字节", "fits": "放得下，剩余 {n} 字节", "fitsExact": "刚好放下", "tooBig": "超出 {n} 字节", "smallest": "选 {chip}：常见标签中能放下它的最小一款。", "smallestRare": "超出了常见的 NTAG213、215 和 216 的容量。能放下它的最小芯片是 {chip}。", "noneFits": "这里的每种标签都放不下。把内容放到一个网页上，再把网页链接写进标签。", "empty": "输入内容即可查看它的大小。", "common": "常见" }</script>
<script type="module" src="/tools/tools.mjs"></script>
