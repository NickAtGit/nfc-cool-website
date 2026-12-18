---
title: "無料の名刺用QRコード作成ツール（vCard QR）"
slug: "tools/business-card-qr-code-generator"
description: "名刺に載せるvCard QRコードを無料で作成できます。スキャンした人は、ワンタップであなたの名前、電話番号、メール、会社名を連絡先に保存できます。SVGまたはPNGでダウンロードでき、登録は不要です。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 名刺用QRコード作成ツール

情報を入力すると、あなたを連絡先として保存するQRコードができます。スキャンした人がワンタップするだけで、あなたの名前、電話番号、メールがその人のスマホに入ります。無料で登録も不要、入力した情報がブラウザの外に出ることはありません。

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="名" aria-label="名" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="姓" aria-label="姓" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="役職" aria-label="役職" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="会社名" aria-label="会社名" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="携帯電話" aria-label="携帯電話" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="会社の電話" aria-label="会社の電話"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="メール" aria-label="メール" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Webサイト" aria-label="Webサイト" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">住所（任意）</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="番地" aria-label="番地" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="郵便番号" aria-label="郵便番号" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="市区町村" aria-label="市区町村" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="国" aria-label="国" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>姓か名のどちらかを入力してください。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVGをダウンロード</button>
<button type="button" class="landing-cta-button" data-qr-png>PNGをダウンロード</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 名刺に印刷するとき

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>印刷にはSVGを</h3>
<p>SVGはベクター形式なので、どのサイズでもくっきり印刷できます。印刷会社に送るか、Canva、Illustrator、InDesignに読み込んでください。幅1200ピクセルのPNGは、スライド、メール、Web用です。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>十分な大きさで印刷する</h3>
<p>幅は2 cm（0.8インチ）以上、項目を多く入力した場合は3 cm以上にしてください。項目が増えるほどコードの密度が上がるためです。周囲の白い余白は残しておきましょう。スキャナーにはこのクワイエットゾーンが必要です。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>印刷前にスキャンする</h3>
<p>スマホのカメラを画面に向けて、正しい情報で連絡先の追加を提案してくるか確認してください。テストは1秒で済みますが、名刺1箱の刷り直しはずっと高くつきます。</p>
</article>

</div>

</section>

<section class="page-section">

## vCard QRコードの落とし穴

vCard QRコードには情報そのものが入っているので、あとから変えることはできません。電話番号が変わった、転職した、メールアドレスが変わった。そのたびに印刷済みの名刺はすべて古くなり、直すには刷り直すしかありません。チームで刷り直すといくらになるかは、<a href="/ja/tools/business-card-cost-calculator/">名刺コスト計算ツール</a>で確認できます。

だから私は、別の種類の名刺を作りました。私の**NFC.cool Business Card**アプリでは、QRコードとNFCカードに情報のコピーを入れるのではなく、あなたのデジタル名刺を指すようにしています。何かが変わったらカードを一度編集するだけで、これまでに渡したすべてのQRコードとタグに新しい情報が表示されます。相手がワンタップであなたを連絡先に保存できるのは変わらず、それは無料プランにも含まれています。

<div class="tap-cta-buttons">
<a href="/ja/business-card/" class="landing-cta-button">Business Cardアプリを見る</a>
<a href="/ja/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFCとQRコード、どちらがいい？</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## 古くならないQRコード

iPhoneでもAndroidでも、無料のデジタル名刺を作れます。QRコード、NFCタッチ、リンクで共有でき、いつでも好きなときに変更できます。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.cool Business Cardをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.cool Business Cardを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">名刺用QRコードのよくある質問</h2>

<details class="faq-item">
<summary>QRコードをスキャンするとどうなりますか？</summary>
<p>iPhoneとAndroidのカメラアプリが連絡先カードを認識し、追加を提案します。ワンタップで、あなたの名前、電話番号、メール、会社名、Webサイトが相手の連絡先に保存されます。アプリもインターネット接続も必要ありません。</p>
</details>

<details class="faq-item">
<summary>QRコードに有効期限はありますか？</summary>
<p>いいえ。情報はコード自体に入っているので、アカウントもサーバーもなしにずっと使えます。その反面、更新はできません。情報が変わったら、新しいコードを作ることになります。</p>
</details>

<details class="faq-item">
<summary>どちらの形式でダウンロードすればいいですか？</summary>
<p>印刷するものにはSVGを使ってください。ベクター形式なので、どのサイズでもくっきりしています。プレゼンテーション、メール、WebサイトにはPNGが向いています。</p>
</details>

<details class="faq-item">
<summary>QRコードにロゴを入れられますか？</summary>
<p>このツールではできません。小さな名刺からでもスキャンできるよう、コードをシンプルに保っているためです。<a href="/ja/business-card/">デジタル名刺</a>なら、開いたときにあなたのロゴと色が表示されます。QRコードにはリンクしか入らないので、コードも小さなままです。</p>
</details>

<details class="faq-item">
<summary>本当に無料ですか？</summary>
<p>はい。登録も透かしも回数制限もありません。コードはブラウザの中で作られ、あなたの情報がアップロードされることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty": "姓か名のどちらかを入力してください。", "qr.size": "データは{b}バイト、{m} x {m}のQRコードです。", "qr.dense": "このコードは密度が高めです。幅3 cm（1.2インチ）以上で印刷するか、住所とメモを省いてください。", "qr.label": "{name}を連絡先に保存するQRコード", "qr.tooLong": "1つのQRコードには入りきりません。短くするか、内容をWebページに載せて、そのリンクでコードを作ってください。"}</script>
<script type="module" src="/tools/tools.mjs"></script>
