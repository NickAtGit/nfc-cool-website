---
title: "無料のWi-Fi QRコード作成ツール：パスワードを教えずにWi-Fiを共有"
slug: "tools/wifi-qr-code-generator"
description: "1回スキャンするだけでWi-Fiネットワークにつながる無料のQRコードを作成できます。iPhoneでもAndroidでも使え、パスワードの入力は不要です。SVGまたはPNGでダウンロードして、自宅、カフェ、オフィス用に印刷できます。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Wi-Fi QRコード作成ツール

ネットワーク名とパスワードを入力すると、ゲストがカメラでスキャンするだけで接続できるQRコードができます。入力も、パスワードを1文字ずつ伝える手間もありません。無料で、パスワードがブラウザの外に出ることはありません。

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">ネットワーク名（SSID）</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">パスワード</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="パスワード" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">セキュリティ</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA、WPA2、WPA3（ほとんどのネットワーク）</option>
<option value="wep">WEP（古いルーター）</option>
<option value="open">なし（オープンネットワーク）</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/>非公開（ステルス）ネットワーク</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Wi-Fiネットワークの名前を入力してください。</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVGをダウンロード</button>
<button type="button" class="landing-cta-button" data-qr-png>PNGをダウンロード</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## ゲストの接続方法

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>カメラを向ける</h3>
<p>iPhoneでもAndroidでも、標準のカメラアプリがWi-Fiのコードを認識します。ほかのアプリは必要ありません。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>「接続」をタップ</h3>
<p>スマホにネットワーク名と「接続」ボタンが表示されます。ワンタップでオンラインになり、パスワードを見ることも入力することもありません。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>よく聞かれる場所に貼る</h3>
<p>ルーターのそば、冷蔵庫、カフェのテーブル、会議室などに。印刷にはSVGを使ってください。どのサイズでもくっきりしています。</p>
</article>

</div>

</section>

<section class="page-section">

## もっと速く：Wi-Fi用のNFCタグ

QRコードにはカメラが必要です。NFCタグならタッチするだけ。Androidスマホは、タグに触れたとたんにネットワークへの接続を提案します。QRコードの隣にステッカーを貼っておけば、ゲストは自分のスマホに合った方法を選べます。一般的な家庭のネットワークは約100バイトなので、小さなNTAG213で十分です。あなたのネットワークの場合は[タグ容量計算ツール](/ja/tools/nfc-tag-size-calculator/)で確認できます。

無料のNFC.coolアプリは、iPhoneでもAndroidでも[Wi-FiネットワークをNFCタグに書き込めます](/ja/features/nfc-reader-writer/)。アプリの[QRコードスタジオ](/ja/features/qr-scanner/)を使えば、このコードを、中央にロゴの入ったあなたの色のコードに仕上げられます。Androidなら、私の[オンラインNFCリーダー](/ja/online-nfc-reader/)を使ってChromeから直接Wi-Fiタグを書き込むこともできます。

</section>

<section class="page-hero nfc-reader-cta">

## タッチでも、スキャンでもWi-Fiに

無料のNFC.coolアプリで、Wi-FiをNFCタグに書き込んだり、ロゴと色を入れたQRコードをデザインしたりできます。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Wi-Fi QRコードのよくある質問</h2>

<details class="faq-item">
<summary>Wi-FiのQRコードはiPhoneで使えますか？</summary>
<p>はい。iPhoneのカメラはiOS 11からWi-FiのQRコードを読み取れます。Androidスマホでは、カメラかGoogleレンズで読み取れます。ゲストはカメラを向けて「接続」をタップするだけです。</p>
</details>

<details class="faq-item">
<summary>Wi-FiのパスワードをQRコードに入れても安全ですか？</summary>
<p>コードにはパスワードがそのままの文字で入っているので、スキャンした人は誰でも接続できます。メモに書いたパスワードを読めば誰でも接続できるのと同じです。メモを置くような場所に貼り、ルーターにゲストネットワークがあれば、来客にはそちらを使ってください。</p>
</details>

<details class="faq-item">
<summary>Wi-Fiのパスワードを変えたらどうなりますか？</summary>
<p>古いコードは使えなくなります。パスワードがコードの中に入っているためです。ここで新しいコードを作って、印刷し直してください。<a href="/ja/blog/nfc-tags-beginners-guide/">NFCタグ</a>なら、印刷し直さずに書き換えるだけで済みます。</p>
</details>

<details class="faq-item">
<summary>パスワードはどこかに送信されますか？</summary>
<p>いいえ。コードはブラウザの中で作られ、入力した内容がアップロードされたり保存されたりすることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "Wi-Fiネットワークの名前を入力してください。", "wifi.label": "Wi-Fiネットワーク{ssid}に接続するQRコード", "qr.size": "データは{b}バイト、{m} x {m}のQRコードです。", "qr.dense": "このコードは密度が高めです。幅3 cm（1.2インチ）以上で印刷してください。", "qr.tooLong": "1つのQRコードには入りきりません。短くするか、内容をWebページに載せて、そのリンクでコードを作ってください。"}</script>
<script type="module" src="/tools/tools.mjs"></script>
