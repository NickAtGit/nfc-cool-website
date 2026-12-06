---
title: "NDEF 解码器：在线解码 NFC 标签字节"
slug: "tools/ndef-decoder"
description: "免费的在线 NDEF 解码器和解析器。粘贴 NFC 标签、内存转储或 TLV 块中的十六进制数据，即可看到每一条记录：链接、文本、vCard、Wi-Fi、智能海报、标志位和前缀。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEF 解码器

粘贴 NFC 标签里的原始字节，我会帮你把 NDEF 消息拆开：每一条记录、它的类型、它的标志位，以及它的内容。它接受单独的消息、TLV 块、从第 0 页开始的 NTAG 内存转储、ICODE 转储，或 Type 4 NDEF 文件。

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">标签中的字节（十六进制）</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">试试示例</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## 解码器能看懂什么

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>每一种记录类型</h3>
<p>展开 URI 前缀的链接、带语言信息的文本、vCard 联系人、Wi-Fi 凭据、包含内部记录的智能海报、Android 应用记录、MIME 类型和外部类型。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>你复制的任何格式</h3>
<p>空格、冒号、逗号、换行和 <code>0x</code> 前缀都没问题。我会自己找到消息：在开头、在 TLV 里、在 NTAG 第 12 字节处的能力容器之后，或在 Type 4 文件长度之后。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>头部里的每一位</h3>
<p>每条记录都会显示它的标志字节，并逐一写明 MB、ME、CF、SR 和 IL，还有它的类型名称格式、载荷长度和原始字节，方便你逐字节检查编码器。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>需要哪种标签</h3>
<p>解码完成后，我会告诉你能放下这条消息的最小常见芯片。<a href="/zh/tools/nfc-tag-size-calculator/">标签容量计算器</a>则反过来：它会替你生成字节。</p>
</article>

</div>

</section>

<section class="page-section">

## 手动解读一条 NDEF 记录

以 NXP 在其数据手册中给出的示例为例，`D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`：

<div class="table-scroll">

| 字节 | 字段 | 含义 |
| --- | --- | --- |
| D1 | 标志 | 1101 0001：消息开始、消息结束、短记录、类型名称格式 1（well-known） |
| 01 | 类型长度 | 类型长 1 字节 |
| 0C | 载荷长度 | 类型之后跟着 12 字节的载荷 |
| 55 | 类型 | “U”，即 URI 记录 |
| 01 | URI 前缀 | 代码 01 代表 http://www. |
| 6E 78 70 ... 66 63 | URI 的其余部分 | nxp.com/nfc |

</div>

合在一起，这个标签会打开 `http://www.nxp.com/nfc`。前缀代码的完整列表以及其他记录类型，都在我的[NFC 标签终极指南](/zh/blog/ultimate-nfc-tag-guide/)里。

</section>

<section class="page-hero nfc-reader-cta">

## 从标签中取出字节

免费的 <a href="/zh/features/nfc-reader-writer/">NFC.cool App</a> 能读取任何标签并显示它的记录，在 iPhone 和 Android 上还能导出芯片的原始内存，供你粘贴到这里。在 Android 上，我的<a href="/zh/online-nfc-reader/">在线 NFC 读取器</a>可以在浏览器中显示标签的记录。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-zh&mt=8" class="landing-store-button is-apple" aria-label="在 App Store 下载" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="在 App Store 下载 NFC.cool" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-zh" class="landing-store-button is-google" aria-label="在 Google Play 获取" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="在 Google Play 获取 NFC.cool" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NDEF 解码器常见问题</h2>

<details class="faq-item">
<summary>什么是 NDEF？</summary>
<p>NDEF 即 NFC 数据交换格式（NFC Data Exchange Format），是手机在 <a href="/zh/blog/nfc-tags-beginners-guide/">NFC 标签</a>上存储数据时使用的封装格式。一条消息包含一条或多条记录，每条记录都有一个类型（链接、文本、联系人）和一段载荷。</p>
</details>

<details class="faq-item">
<summary>我可以粘贴完整的内存转储吗？</summary>
<p>可以。对于 NTAG 和 Ultralight 标签，请粘贴从第 0 页开始的转储：我会在第 12 字节处找到能力容器，并读取它之后的 TLV。以能力容器开头的 ICODE 转储也可以。</p>
</details>

<details class="faq-item">
<summary>为什么提示找不到 NDEF 消息？</summary>
<p>这些字节可能来自一个从未格式化为 NDEF 的标签、一个带密钥的 MIFARE Classic 扇区，或者一条消息的中间部分。试试从用户内存的第一个字节开始粘贴，或者从转储的第 0 页开始。</p>
</details>

<details class="faq-item">
<summary>我的字节会被上传吗？</summary>
<p>不会。解码器在你的浏览器里运行，你粘贴的内容永远不会离开你的设备。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "bytes": "字节", "common": "常见", "decode.source.message": "按单独的 NDEF 消息读取。", "decode.source.tlv": "在 TLV 块（03 ...）中找到了 NDEF 消息。", "decode.source.type2Dump": "按从第 0 页开始的 Type 2 内存转储（NTAG、Ultralight）读取。", "decode.source.type5Dump": "按从能力容器开始的 Type 5 内存转储（ICODE、ST25DV）读取。", "decode.source.type4File": "按带两字节长度的 Type 4 NDEF 文件读取。", "decode.err.empty": "请把标签中的字节以十六进制粘贴进来。", "decode.err.notHex": "这不是十六进制。只能使用 0-9 和 A-F；空格、冒号和 0x 都没问题。", "decode.err.odd": "少了一位数字：十六进制是成对出现的。", "decode.err.noNdef": "我在这些字节里找不到 NDEF 消息。", "decode.err.truncated": "消息提前结束了：它的头部声明的字节数比你粘贴的多。", "decode.err.invalid": "这些字节无法构成有效的 NDEF 消息。", "decode.empty": "这个标签已格式化为 NDEF，但里面没有任何记录。", "decode.records": "{n} 条记录，共 {b} 字节。", "decode.record1": "1 条记录，共 {b} 字节。", "decode.fit": "这条消息可以放进 {chip}，它是常见标签中能放下它的最小一款。", "decode.fitRare": "这条消息超出了常见标签的容量；能放下它的最小芯片是 {chip}。", "decode.record": "记录 {n}", "kind.uri": "链接", "kind.phone": "电话", "kind.email": "电子邮件", "kind.sms": "短信", "kind.location": "位置", "kind.text": "文本", "kind.vcard": "联系人名片", "kind.wifi": "Wi-Fi 网络", "kind.smartPoster": "智能海报", "kind.androidApp": "Android 应用", "kind.mime": "MIME 数据", "kind.external": "外部类型", "kind.empty": "空记录", "kind.chunk": "分块记录", "kind.unknown": "未知记录", "field.tnf": "类型名称格式", "field.type": "类型", "field.id": "记录 ID", "field.payload": "载荷", "field.flags": "标志", "field.lang": "语言", "field.encoding": "编码", "field.prefix": "URI 前缀", "field.ssid": "网络", "field.auth": "安全类型", "field.key": "密码", "field.name": "名称", "field.raw": "原始字节", "field.offset": "偏移量", "value.binary": "（二进制数据，请查看原始字节）", "value.none": "（无）" }</script>
<script type="module" src="/tools/tools.mjs"></script>
