---
title: "免费条形码生成器：90 种码制，从 EAN-13 到 Data Matrix"
slug: "tools/barcode-generator"
description: "免费在线条形码生成器，支持 90 种码制：EAN-13、UPC-A、Code 128、Code 39、ITF-14、GS1-128、ISBN、Data Matrix、PDF417、Aztec、邮政条码等。可下载为 SVG 或 PNG，无需注册，不上传任何内容。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 条形码生成器

从 90 种条形码中选一种，输入号码或文字，就能下载一个扫得出来的条形码：商品条码、物流标签、库存标签、二维条码和邮政条码都有。商品编号的校验位会自动帮你加上。免费，无需账号，你输入的内容也不会离开你的浏览器。

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">条形码类型</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="零售商品">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="运输与物流">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="标签、库存和工业">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="医疗">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="二维条码">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="邮政">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">号码或文字</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> 在条码下方显示文字</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>请输入条形码的号码或文字，例如 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>下载 SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>下载 PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 我需要哪种条形码？

<div class="table-scroll">

| 类型 | 内容 | 用途 |
| --- | --- | --- |
| EAN-13 | 12 位数字加 1 位校验位 | 在全球各地商店销售的商品 |
| UPC-A | 11 位数字加 1 位校验位 | 在美国和加拿大商店销售的商品 |
| EAN-8、UPC-E | 7 位或 6 位数字加 1 位校验位 | 放不下标准尺寸条码的小包装 |
| ISBN、ISSN、ISMN | 图书、期刊或乐谱的编号 | 图书、期刊和印刷乐谱 |
| GS1-128、ITF-14、SSCC-18 | 商品编号、批号、日期、货运编号 | 纸箱、托盘和物流标签 |
| Code 128 | 字母、数字和符号 | 库存和货架标签、序列号，以及任何内部用途 |
| Code 39 | 大写字母、数字和少数符号 | 旧系统、工牌、资产标签 |
| QR Code、Data Matrix | 最多几千个字符 | 链接、票券，以及零件和包装上的小码 |
| PDF417、Aztec | 最多约一千个字符 | 登机牌、身份证件、火车票 |

</div>

菜单里还有用于生鲜食品的 GS1 DataBar、图书馆和血库使用的 Codabar、药品条码（Pharmacode、PZN、Code 32）、医疗器械用的 HIBC 条码，以及邮政机构印在信件上的条码，比如 USPS Intelligent Mail、Royal Mail 和 Japan Post。选中一种类型后，会显示它可以输入的内容示例。

要在商店销售商品，商品的 EAN 或 UPC 编号必须来自 GS1（负责分配商品编号的组织），并基于注册在你名下的厂商识别代码。自己编的号码可能属于别人的商品，而零售商会核查。如果只是用于你自己的库存、货架、资产和活动，Code 128 里放任何号码或文字都可以：只要它在你自己的系统里有意义就行。

</section>

<section class="page-section">

## 印出来要能扫

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>留出白边</h3>
<p>条码周围的空白也是条码的一部分。扫码器要靠它找到条码从哪里开始，所以千万不要裁掉它，也不要把文字印得紧贴条码。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>等比缩放，不要拉伸</h3>
<p>缩放条形码时要保持比例。只拉宽会改变细条和粗条之间的比例，条码就读不出来了。EAN-13 的标准尺寸宽 37 毫米。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>批量印刷前先测试</h3>
<p>在订一千张之前，先印一张，用手机扫一下。白底黑条最稳妥；很多激光扫描枪根本看不到红色的条。</p>
</article>

</div>

</section>

<section class="page-section">

## 用手机扫描条形码

免费的 NFC.cool App 有一个[条形码扫描器](/zh/features/barcode-scanner/)，能读取 EAN、UPC、Code 128、Code 39、ITF、Codabar、PDF417、Aztec、Data Matrix 等，盘点时可以用批量模式一个接一个地扫，还能帮你查询商品编号。需要一个存放链接的码？请用[二维码生成器](/zh/tools/qr-code-generator/)：它就是为此而做的，还能自选颜色。

</section>

<section class="page-hero nfc-reader-cta">

## 扫描每一种条形码

在免费的 NFC.cool App 里扫描条形码和二维码，一次一个，或者一口气扫完一整排货架。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">条形码生成器常见问题</h2>

<details class="faq-item">
<summary>我能生成哪些类型的条形码？</summary>
<p>一共 90 种：零售条码（EAN、UPC、ISBN、GS1 DataBar）、物流条码（GS1-128、ITF-14、SSCC-18）、通用条码（Code 128、Code 39、Code 93、Codabar、2 of 5 等）、医疗条码、二维条码（QR Code、Data Matrix、PDF417、Aztec、MaxiCode、DotCode、汉信码）以及美国、英国、荷兰、日本和澳大利亚的邮政条码。</p>
</details>

<details class="faq-item">
<summary>什么是校验位？</summary>
<p>EAN、UPC 或 ITF-14 编号的最后一位数字。它是根据其他数字算出来的，扫码器借此就能发现自己是否读错了某一位。输入不带校验位的号码，工具会帮你加上；输入带校验位的号码，工具会帮你核对。</p>
</details>

<details class="faq-item">
<summary>我能把这些条形码用在我出售的商品上吗？</summary>
<p>条形码图片你可以用在任何地方。真正重要的是号码：商店和电商平台要求使用在 GS1 注册到你公司名下的 EAN 或 UPC 编号。有了这个编号，这个工具就能为它画出条形码。</p>
</details>

<details class="faq-item">
<summary>GS1 数据该怎么写？</summary>
<p>把每个应用标识符放在括号里，后面跟上它的值：(01) 表示商品编号，(10) 表示批号，(17) 表示有效期，例如 (01)09521234543213(10)ABC123。各个 GS1 类型都会以这种格式显示示例。</p>
</details>

<details class="faq-item">
<summary>该用 Code 128 还是 Code 39？</summary>
<p>新的用途都用 Code 128：它能存放小写字母和符号，而且更紧凑。只有在旧系统或旧扫描枪要求时才选 Code 39。</p>
</details>

<details class="faq-item">
<summary>它免费吗？我的数据会被发送到别处吗？</summary>
<p>免费，无需账号，没有限制。条形码在你的浏览器里绘制，你输入的任何内容都不会被上传或存储。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "bc.empty": "请输入条形码的号码或文字，例如 {example}", "bc.ok": "批量印刷前，先用手机扫一次。", "bc.err.check": "校验位不对。去掉最后一位，正确的校验位会自动帮你加上。", "bc.err.tooLong": "对 {format} 来说太长了。请缩短，或者换一种能容纳更多内容的类型。", "bc.err.gs1": "{format} 需要 GS1 数据，每个应用标识符都放在括号里，例如 {example}", "bc.err.format": "{format} 不支持这个内容。它的格式是这样的：{example}", "bc.label": "{format}：{value}" }</script>
<script type="module" src="/tools/tools.mjs"></script>
