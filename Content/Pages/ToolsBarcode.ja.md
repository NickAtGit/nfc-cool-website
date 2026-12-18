---
title: "無料のバーコード作成ツール：EAN-13からData Matrixまで90種類"
slug: "tools/barcode-generator"
description: "90種類のバーコードを無料で作成できます。EAN-13（JAN）、UPC-A、Code 128、Code 39、ITF-14、GS1-128、ISBN、Data Matrix、PDF417、Aztec、郵便バーコードなどに対応。SVGまたはPNGでダウンロードでき、登録は不要、データのアップロードもありません。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# バーコード作成ツール

90種類のバーコードから1つを選び、番号やテキストを入力すると、読み取れるバーコードをダウンロードできます。商品コード、配送ラベル、在庫ラベル、2次元コード、郵便バーコードに対応しています。商品番号のチェックデジットは自動で付きます。無料でアカウントも不要、入力した内容がブラウザの外に出ることはありません。

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">バーコードの種類</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="小売商品">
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
<optgroup label="配送・物流">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="ラベル、在庫、産業用">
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
<optgroup label="医療">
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
<optgroup label="2次元コード">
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
<optgroup label="郵便">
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
<label class="tool-label tool-label-spaced" for="bg-value">番号またはテキスト</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/>バーの下に文字を表示する</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>バーコードにする番号かテキストを入力してください。例：400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>SVGをダウンロード</button>
<button type="button" class="landing-cta-button" data-bc-png>PNGをダウンロード</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## どのバーコードを使えばいい？

<div class="table-scroll">

| 種類 | 入れられるもの | 用途 |
| --- | --- | --- |
| EAN-13 | 12桁の数字とチェックデジット | 世界中の店舗で販売される商品（日本ではJANコード） |
| UPC-A | 11桁の数字とチェックデジット | アメリカとカナダの店舗で販売される商品 |
| EAN-8、UPC-E | 7桁または6桁の数字とチェックデジット | 標準サイズのコードを載せる余白がない小さなパッケージ |
| ISBN、ISSN、ISMN | 書籍、雑誌、楽譜の番号 | 書籍、雑誌、楽譜 |
| GS1-128、ITF-14、SSCC-18 | 商品番号、ロット、日付、出荷番号 | 段ボール箱、パレット、配送ラベル |
| Code 128 | 英字、数字、記号 | 在庫ラベル、棚ラベル、シリアル番号など社内で使うものすべて |
| Code 39 | 英大文字、数字、一部の記号 | 古いシステム、社員証、資産管理タグ |
| QR Code、Data Matrix | 最大で数千文字程度 | リンク、チケット、部品やパッケージの小さなコード |
| PDF417、Aztec | 最大で約1000文字 | 搭乗券、身分証、鉄道のきっぷ |

</div>

メニューにはほかにも、生鮮食品向けのGS1 DataBar、図書館や血液銀行で使われるCodabar、医薬品のコード（Pharmacode、PZN、Code 32）、医療機器向けのHIBCコード、そしてUSPS Intelligent Mail、Royal Mail、Japan Post（日本郵便のカスタマバーコード）のように郵便事業者が郵便物に印刷するコードがあります。種類を選ぶと、それぞれに入力できる内容の例が表示されます。

商品を店舗で販売するには、EANやUPCの番号をGS1（商品番号を発行する団体）から取得する必要があります。自社に登録された事業者コードをもとに付ける番号です。自分で考えた番号は他社の商品のものと重なることがあり、小売店はそれを確認します。自社の在庫、棚、資産、イベントに使うなら、Code 128でどんな番号やテキストを使っても問題ありません。自社のシステムの中で意味が通じれば十分です。

</section>

<section class="page-section">

## 読み取れるように印刷する

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>白い余白を残す</h3>
<p>コードの周りの余白もコードの一部です。スキャナーは余白を手がかりにコードの始まりを見つけるので、切り取ったり、バーのすぐそばまで文字を印刷したりしないでください。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>縦横の比率を変えずに拡大縮小する</h3>
<p>バーコードは縦横同じ比率でサイズを変えてください。幅だけを伸ばすと細いバーと太いバーの比率が変わり、読み取れなくなります。EAN-13の標準サイズは幅37 mmです。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>本番の印刷の前にテストする</h3>
<p>1000枚注文する前に、1枚だけ印刷してスマホでスキャンしてみてください。白地に黒がいちばん確実です。赤いバーは、多くのレーザースキャナーには見えません。</p>
</article>

</div>

</section>

<section class="page-section">

## スマホでバーコードをスキャンする

無料のNFC.coolアプリには[バーコードスキャナー](/ja/features/barcode-scanner/)があり、EAN、UPC、Code 128、Code 39、ITF、Codabar、PDF417、Aztec、Data Matrixなどを読み取れます。棚卸しにはバッチモードで次々に読み取れ、商品番号の検索もできます。リンクを入れたコードが必要なら、[QRコード作成ツール](/ja/tools/qr-code-generator/)を使ってください。そのための専用ツールで、色も選べます。

</section>

<section class="page-hero nfc-reader-cta">

## あらゆるバーコードをスキャン

無料のNFC.coolアプリで、バーコードやQRコードを1つずつ、または棚1段分をまとめてスキャンできます。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">バーコード作成ツールのよくある質問</h2>

<details class="faq-item">
<summary>どんな種類のバーコードを作れますか？</summary>
<p>90種類です。小売向けのコード（EAN、UPC、ISBN、GS1 DataBar）、物流向けのコード（GS1-128、ITF-14、SSCC-18）、汎用のコード（Code 128、Code 39、Code 93、Codabar、2 of 5など）、医療向けのコード、2次元コード（QR Code、Data Matrix、PDF417、Aztec、MaxiCode、DotCode、Han Xin）、そしてアメリカ、イギリス、オランダ、日本、オーストラリアの郵便バーコードに対応しています。</p>
</details>

<details class="faq-item">
<summary>チェックデジットとは何ですか？</summary>
<p>EAN、UPC、ITF-14の番号の最後の1桁です。ほかの桁から計算されるので、スキャナーは読み間違いに気づけます。チェックデジットなしで番号を入力するとツールが付け加え、付けて入力するとツールがそれを確認します。</p>
</details>

<details class="faq-item">
<summary>販売する商品にこのバーコードを使えますか？</summary>
<p>バーコードの画像はどこでも自由に使えます。大切なのは番号の方です。店舗やマーケットプレイスは、GS1で自社に登録されたEANやUPCの番号を求めます。その番号があれば、このツールでバーコードを作れます。</p>
</details>

<details class="faq-item">
<summary>GS1のデータはどう書けばいいですか？</summary>
<p>アプリケーション識別子をそれぞれ括弧で囲み、そのあとに値を続けます。商品番号は(01)、ロットは(10)、有効期限は(17)です。例：(01)09521234543213(10)ABC123。GS1の種類では、この形式が例として表示されます。</p>
</details>

<details class="faq-item">
<summary>Code 128とCode 39のどちらを使うべきですか？</summary>
<p>新しく作るものにはCode 128を使ってください。英小文字や記号も入り、よりコンパクトです。Code 39は、古いシステムやスキャナーが必要とする場合にだけ選んでください。</p>
</details>

<details class="faq-item">
<summary>無料ですか？データはどこかに送信されますか？</summary>
<p>無料で、アカウントも上限もありません。バーコードはブラウザの中で描かれ、入力した内容がアップロードされたり保存されたりすることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "バーコードにする番号かテキストを入力してください。例：{example}", "bc.ok": "まとめて印刷する前に、一度スマホでスキャンしてみてください。", "bc.err.check": "チェックデジットが一致しません。最後の1桁を省いて入力すると、正しい数字が自動で付きます。", "bc.err.tooLong": "{format}には長すぎます。短くするか、もっと多く入る種類を選んでください。", "bc.err.gs1": "{format}には、アプリケーション識別子をそれぞれ括弧で囲んだGS1データを入力します。例：{example}", "bc.err.format": "{format}にはこの内容を入力できません。入力例：{example}", "bc.label": "{format}：{value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
