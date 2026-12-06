---
title: "NFCタグ容量計算ツール：どのNFCタグが必要？"
slug: "tools/nfc-tag-size-calculator"
description: "無料のNFCタグ容量計算ツールです。リンク、テキスト、連絡先、Wi-Fiネットワークを入力すると、NDEFの正確なバイト数と、NTAG213、NTAG215、NTAG216などのチップに入るかどうかがわかります。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFCタグ容量計算ツール

そのリンクはNTAG213に入りますか？それともNTAG215が必要ですか？タグに書き込みたい内容を入力してください。スマホが実際に書き込むバイト数を封筒まで含めて正確に数え、それが入るタグをすべてお見せします。

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">タグに書き込む内容</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">リンク</option>
<option value="text">テキスト</option>
<option value="contact">連絡先カード（vCard）</option>
<option value="wifi">Wi-Fiネットワーク</option>
<option value="phone">電話番号</option>
<option value="email">メール</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="リンク"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="ここにテキストを入力" aria-label="テキスト"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="氏名" aria-label="連絡先の名前"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="電話番号（任意）" aria-label="電話番号（任意）"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="メール（任意）" aria-label="メール（任意）"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="会社名（任意）" aria-label="会社名（任意）"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Webサイト（任意）" aria-label="Webサイト（任意）"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="ネットワーク名（SSID）" aria-label="Wi-Fiネットワーク名"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="パスワード" aria-label="Wi-Fiのパスワード"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fiのセキュリティ">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">オープン（パスワードなし）</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="電話番号" aria-label="電話番号"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="メールアドレス" aria-label="メールアドレス"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="件名（任意）" aria-label="メールの件名（任意）"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>バイト</small></p>
<p class="tool-result-note" data-ts-summary>このリンクのNDEFメッセージは20バイトです。下の表のすべてのタグに入ります。</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>書き込むバイト（Type 2 TLV、16進数）</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/ja/tools/ndef-decoder/" hidden>このバイトをNDEFデコーダーで開く</a></details>
</div>
</div>

</section>

<section class="page-section">

## 各NFCタグに入る容量

計算ツールが使っている数値で、`https://`で始まるリンク1本の場合です。NDEF領域はチップのケーパビリティコンテナが提供する容量で、メッセージを包む封筒（TLVヘッダーと終端マーカー、Type 4チップでは2バイトの長さ）もここから差し引かれます。

<div class="table-scroll">

| タグ | NDEF領域 | https://以降のリンク文字数 | iPhoneで使える |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48バイト | 40 | はい |
| NTAG212 | 128バイト | 115 | はい |
| Ultralight EV1 128 B | 128バイト | 120 | はい |
| ICODE SLIX | 108バイト | 100 | はい |
| NTAG213 | 144バイト | 131 | はい |
| NTAG 424 DNA | 256バイトのNDEFファイル | 249 | はい |
| ICODE SLIX2 | 312バイト | 299 | はい |
| NTAG215 | 496バイト | 483 | はい |
| NTAG216 | 872バイト | 859 | はい |
| DESFire EV3 2K | 最大2048バイト | 最大2038 | はい |

</div>

ほとんどのショップで見かけるのは、NTAG213、NTAG215、NTAG216の3種類です。私の結論を手短に言うと、リンクならNTAG213、連絡先カードならNTAG215、NTAG216は大きなvCardや長いテキストをタグそのものに保存したいときだけです。私が買っているタグは[おすすめのNFCタグ](/ja/affiliate-links/)のページにまとめています。さらに詳しく知りたい方のために、[NFCタグ大全](/ja/blog/ultimate-nfc-tag-guide/)ですべてのチップを解説しています。

</section>

<section class="page-section">

## バイト数の数え方

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>レコード</h3>
<p>入力した内容はNDEFレコードになります。フラグバイト、タイプ長、ペイロード長、タイプが並び、そのあとにペイロードが続きます。リンクはこの過程で短縮され、<code>https://</code>は1バイトのプレフィックスになります。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>封筒</h3>
<p>NTAG、Ultralight、ICODEのタグでは、メッセージはTLVの中に入ります。タイプに1バイト、長さに1バイト（255バイト以上では3バイト）、そして終端マーカーです。出荷時のNTAG213とNTAG212には、5バイトのLock Control TLVも残っています。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>判定</h3>
<p>メッセージと封筒の合計がチップのNDEF領域に収まれば、入ります。私のNFC.coolアプリがタグに書き込むときと同じルールなので、実際のタグでの結果と数字が一致します。</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## タグに書き込む

最適なタグは見つかりましたか？無料のNFC.coolアプリなら、リンクや連絡先からWi-Fiネットワークまで、<a href="/ja/features/nfc-reader-writer/">25種類以上のデータを書き込めます</a>。iPhoneでもAndroidでも使え、スマホにかざしたタグの正確なチップ名と空き容量も表示します。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFCタグ容量のよくある質問</h2>

<details class="faq-item">
<summary>NTAG213には何文字入りますか？</summary>
<p>出荷時のNTAG213なら、https://以降のリンクで131文字です。チップのユーザーメモリは144バイトで、出荷時のLock Control TLV、NDEFの封筒、レコードヘッダー、プレフィックスバイトがそのうち13バイトを使います。プレーンテキストはもう少し少なくなります。テキストレコードには言語コードも保存されるためです。</p>
</details>

<details class="faq-item">
<summary>vCardはNTAG213に入りますか？</summary>
<p>たいていは入りません。名前、電話番号、メール、Webサイトを入れた連絡先はvCardで約130バイトになり、レコードヘッダーと封筒を加えるとNTAG213には約9バイト足りないため、NTAG215かNTAG216が必要です。それに、入ったとしても、vCardをそのまま書き込むやり方はできることがかなり限られます。iPhoneはタグのvCardデータを単独では開けず、読み取れるアプリが必要です（<a href="/ja/blog/vcard-nfc-iphone-not-working/">理由はこちらで説明しています</a>）。写真やロゴを入れる余裕もなく、肩書きや番号が変わるたびにタグを書き直すことになります。だから私は<a href="/ja/business-card/">NFC.cool Business Card</a>を作りました。NTAG213を含むどのタグにも、あなたのカードへの短いリンクを書き込みます。カードはiPhoneでもAndroidでもアプリなしで開き、情報はタグに触れずにいつでも変更でき、出会った相手は自分の連絡先を送り返せます。</p>
</details>

<details class="faq-item">
<summary>アプリに表示されるメモリが、チップのデータシートより少ないのはなぜですか？</summary>
<p>データシートに載っているのは総メモリで、シリアル番号、ロックビット、設定ページも含まれます。実際に使えるのはNDEF領域で、NTAG215とNTAG216では、NXP自身のケーパビリティコンテナが496バイトと872バイトを宣言しています。ユーザーメモリより少し少ない値です。小さいほうの数字を表示するアプリが正しいのです。</p>
</details>

<details class="faq-item">
<summary>リンクは短いほうがいいですか？</summary>
<p>はい。短いリンクなら最も小さく安いタグに入り、読み取りも速くなります。リンクが長い場合は、短縮URLか自分のドメインのページを使えば、NTAG213に収まります。</p>
</details>

<details class="faq-item">
<summary>この計算ツールは無料ですか？</summary>
<p>完全に無料で、登録も不要です。ブラウザで動くので、入力した内容がお使いの端末の外に出ることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "バイト", "fits": "入ります（空き{n}バイト）", "fitsExact": "ぴったり入ります", "tooBig": "{n}バイト超過", "smallest": "{chip}がおすすめです。定番のタグの中で、これが入る最小のタグです。", "smallestRare": "定番のNTAG213、215、216には大きすぎます。これが入る最小のチップは{chip}です。", "noneFits": "ここにあるどのタグにも大きすぎます。内容をWebページに置いて、そのリンクを書き込んでください。", "empty": "内容を入力すると、そのサイズが表示されます。", "common": "定番"}</script>
<script type="module" src="/tools/tools.mjs"></script>
