---
title: "NFCギフト作成ツール：NFCタグに3Dプレゼントを"
slug: "tools/nfc-gift-maker"
description: "メッセージを書き、18種類のラッピングから選ぶだけで、3Dプレゼントとして開く無料のリンクができます。NFCタグに書き込めば、タグにかざした人がギフトを開けます。登録は不要です。"
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# NFCギフト作成ツール

メッセージを書いてラッピングを選ぶと、3Dプレゼントとして開くリンクができます。NFCタグに書き込めば、タグにかざした人がリボンを引いてギフトを開けます。無料で、プライバシーも守られます。

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">ラッピング</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>どんな機会にも</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>誕生日</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>結婚式</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>出産祝い</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>卒業</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>ありがとう</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>クリスマス</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>ハヌカ</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>旧正月</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>バレンタインデー</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>ラマダン</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>イード・アル＝フィトル</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>イースター</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>母の日</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>イード・アル＝アドハー</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>父の日</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>マウリド</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>ディワリ</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">宛名(任意)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">差出人(任意)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">メッセージ</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="お誕生日おめでとう！夕食はごちそうするね。"></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">リンク(任意)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">ギフト券、曲、動画、写真アルバムなど。メッセージの下のボタンで開きます。</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">メッセージを書くとリンクができます。</p>
<div data-gift-ready hidden>
<div class="tool-label">ギフトのリンク</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="ギフトのリンクをコピー">コピー</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>プレビュー</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## 次はタグに書き込みましょう

無料のNFC.coolアプリをダウンロードし、リンクを貼り付けてNFCタグに書き込みます。1分もかかりません。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>パソコンをお使いですか？スマートフォンでスキャンすると、同じギフトの続きができます。</p>
</div>
-->

</section>

<section class="page-section">

## ギフトをNFCタグに書き込む方法

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>NFC.coolアプリを入手</h3>
<p>タグの書き込みに使うスマートフォンにダウンロードします。iPhoneでもAndroidでも無料です。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>ウェブリンクとして貼り付け</h3>
<p>アプリで<strong>NFCを書き込む</strong>をタップし、<strong>ウェブリンク</strong>を選んで、ギフトのリンクを貼り付けます。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>スマートフォンをタグにかざす</h3>
<p>書き込みを始めて、スマートフォンをタグに当てます。iPhoneは上端、多くのAndroidは背面の中央です。書き込めたら一度かざして、自分でも開けてみましょう。</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFCギフトのよくある質問</h2>

<details class="faq-item">
<summary>受け取る人にもアプリは必要ですか？</summary>
<p>いいえ。スマートフォンをタグにかざすと、ブラウザでプレゼントが開きます。iPhone XS・XR以降はそのままタグを読み取れます。NFCがオンのAndroidも同じです。</p>
</details>

<details class="faq-item">
<summary>どのNFCタグを買えばいいですか？</summary>
<p>何も書き込まれていないNTAG213、NTAG215、NTAG216のシールかカードなら、どれでも使えます。短いメッセージなら小容量のNTAG213に収まります。長いメッセージや長いリンクには、NTAG215かNTAG216を選んでください。どのタグに収まるかはこのツールに表示されます。</p>
</details>

<details class="faq-item">
<summary>ギフトは誰が読めますか？</summary>
<p>タグにかざした人と、リンクを知っている人なら誰でも読めます。ギフトの内容はすべてリンクの中にあり、サーバーには保存されません。ここで入力した内容が送信されることもありません。パスワードなどの秘密は書かないでください。</p>
</details>

<details class="faq-item">
<summary>ギフトに有効期限はありますか？</summary>
<p>ありません。ギフトはタグに保存され、何度でも開けます。変更したいときは新しいリンクを作り、同じタグに書き込んでください。タグがロックされていなければ書き換えられます。</p>
</details>

<details class="faq-item">
<summary>タグなしでもギフトを送れますか？</summary>
<p>はい。リンクをメッセージで送れば、同じ3Dプレゼントが開きます。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "メッセージを書くとリンクができます。", "gift.fits": "{tags}に収まります。", "gift.tooLong": "タグには長すぎます。メッセージかリンクを短くしてください。", "gift.insecure": "ギフトで開けるのは安全なリンクだけです。httpsで始まるアドレスを使ってください。", "gift.invalid": "リンクが正しくないようです。アドレスを確認してください。", "gift.copyFailed": "ブラウザがコピーをブロックしました。リンクを選択して手動でコピーしてください。", "gift.qr": "このギフトをスマートフォンで開くQRコード"}</script>
<script type="module" src="/tools/tools.mjs"></script>
