---
title: "無料のQRコード作成ツール：登録不要、期限切れなし"
slug: "tools/qr-code-generator"
description: "リンクやテキストから無料でQRコードを作成できるQRコードジェネレーターです。色を選んで、SVGまたはPNGでダウンロードできます。登録もトラッキングもなく、コードはリンクを直接指すので期限切れになりません。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QRコード作成ツール

リンクを貼り付けるかテキストを入力すると、すぐに印刷や共有に使えるQRコードができます。無料で、アカウントも不要です。コードにはリンクそのものが入っていて、他社のサーバーを経由する転送ではないので、ずっと使えます。

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">リンクまたはテキスト</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">誤り訂正レベル</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">低：いちばん小さいコード、画面表示向け</option>
<option value="M" selected>中：ほとんどの印刷物に最適</option>
<option value="Q">高：凹凸のある面や屋外向け</option>
<option value="H">最高：傷や汚れにも強い</option>
</select>
<p class="tool-fieldset-title">コードの色</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="コードの色"/></div>
<p class="tool-fieldset-title">背景の色</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="背景の色"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>リンクかテキストを入力してください。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVGをダウンロード</button>
<button type="button" class="landing-cta-button" data-qr-png>PNGをダウンロード</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 確実に読み取れるコードを作るには

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>リンクは短く</h3>
<p>文字が増えるほど、ドットも増えます。リンクが短ければモジュールの大きなコードになり、スマホは離れた場所からでも、暗い場所でも読み取れます。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>明るい背景に濃い色のコード</h3>
<p>コードが背景よりはっきり濃ければ、どんな色でも使えます。暗い背景に明るいコードは多くのスキャナーが読み取れないので、ツールが警告します。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>十分な大きさで印刷する</h3>
<p>手に持った距離から読み取るコードなら、約2 cm（0.8インチ）が最小サイズです。読み取る距離が10 cm離れるごとに、1 cmずつ大きくしてください。SVGならどのサイズでもくっきりしています。</p>
</article>

</div>

</section>

<section class="page-section">

## このコードが期限切れにならない理由

多くのQRコードサイトが作るのは「動的」なコードです。コードにはそのサイトの短縮リンクが入っていて、そこからあなたのリンクへ転送されます。そうすればスキャン数を数えられますが、試用期間が終わったりサブスクリプションが切れたりしたときに、コードを止めることもできてしまいます。実際に、印刷したメニューやチラシ、パッケージがそうやって使えなくなっています。

ここで作るコードは静的なコードです。リンクやテキストそのものが入っているので、このWebサイトがなくても、アカウントがなくても、私がいなくても使えます。その代わり、リンク先を変えたいときは新しいコードを作ることになります。印刷したコードのリンク先をあとで変えたいなら、自分で管理しているページをコードの宛先にして、そのページの方を変えてください。

ブランドカラーで、中央にロゴの入ったコードにしたいですか？無料のNFC.coolアプリの[QRコードスタジオ](/ja/features/qr-scanner/)ならそれができます。アプリはあらゆる種類のQRコードと[バーコード](/ja/tools/barcode-generator/)も読み取れます。Wi-Fiと連絡先には専用のツールがあります。[Wi-Fi QRコード作成ツール](/ja/tools/wifi-qr-code-generator/)と[名刺用QRコード作成ツール](/ja/tools/business-card-qr-code-generator/)です。カメラを使わない方法もあります。[NFCタグ](/ja/blog/nfc-tags-beginners-guide/)なら、タッチするだけで同じリンクが開きます。

</section>

<section class="page-hero nfc-reader-cta">

## QRコードをスキャンして、デザインする

無料のNFC.coolアプリで、あらゆるQRコードやバーコードをスキャンし、ロゴと色を入れたコードをデザインできます。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">QRコード作成ツールのよくある質問</h2>

<details class="faq-item">
<summary>このQRコード作成ツールは本当に無料ですか？</summary>
<p>はい。アカウントも、透かしも、作れるコードの数の上限も、有料プランもありません。作ったコードは、販売する商品も含めてどこでも自由に使えます。</p>
</details>

<details class="faq-item">
<summary>QRコードに有効期限はありますか？</summary>
<p>いいえ。コードにはリンクやテキストが直接入っていて、間に転送をはさまないので、リンク先が存在するかぎり使い続けられます。</p>
</details>

<details class="faq-item">
<summary>コードを印刷したあとでリンクを変えられますか？</summary>
<p>コードそのものは変えられません。静的なコードには、作ったときのリンクが入っています。リンク先が変わりそうなら、自分のWebサイトのページに向けたコードを作り、必要なときにそのページを更新してください。</p>
</details>

<details class="faq-item">
<summary>誤り訂正レベルはどれを選べばいいですか？</summary>
<p>ほとんどの印刷物には「中」が合っています。凹凸のある面や屋外に置くコード、中央にロゴを重ねて印刷するコードには「高」か「最高」を選んでください。その分、コードの密度は高くなります。「低」はいちばん小さいコードになり、画面で表示するなら十分です。</p>
</details>

<details class="faq-item">
<summary>SVGとPNGのどちらがいいですか？</summary>
<p>印刷やデザインツールにはSVGを使ってください。どのサイズでもくっきりしています。文書、スライド、メッセージなど、画像が必要な場面にはPNGを。幅は1200ピクセルです。</p>
</details>

<details class="faq-item">
<summary>コードに入れた内容は見られますか？</summary>
<p>いいえ。コードはブラウザの中で作られ、入力した内容がアップロードされたり、保存されたり、カウントされたりすることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "リンクかテキストを入力してください。", "qrgen.link": "スキャンすると{url}が開きます。", "qrgen.text": "スキャンするとこのテキストが表示されます。", "qrgen.dense": "このコードは密度が高めです。幅3 cm（1.2インチ）以上で印刷するか、短いリンクを使ってください。", "qrgen.low": "2つの色が近すぎるため、読み取れないカメラがあります。コードを濃くするか、背景を明るくしてください。", "qrgen.inverted": "暗い背景に明るいコードは、多くのスマホで読み取れません。2つの色を入れ替えてください。", "qrgen.label": "QRコード：{text}", "qr.size": "データは{b}バイト、{m} x {m}のQRコードです。", "qr.tooLong": "1つのQRコードには入りきりません。短くするか、内容をWebページに載せて、そのリンクでコードを作ってください。"}</script>
<script type="module" src="/tools/tools.mjs"></script>
