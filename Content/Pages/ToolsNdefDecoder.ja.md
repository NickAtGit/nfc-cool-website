---
title: "NDEFデコーダー：NFCタグのバイトをオンラインでデコード"
slug: "tools/ndef-decoder"
description: "無料のオンラインNDEFデコーダー・パーサーです。NFCタグ、メモリダンプ、TLVブロックの16進数を貼り付けると、リンク、テキスト、vCard、Wi-Fi、スマートポスター、フラグ、プレフィックスまで、すべてのレコードを表示します。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEFデコーダー

NFCタグの生バイトを貼り付けてください。NDEFメッセージを分解して、すべてのレコードのタイプ、フラグ、中身をお見せします。単独のメッセージ、TLVブロック、ページ0から始まるNTAGのメモリダンプ、ICODEのダンプ、Type 4のNDEFファイルに対応しています。

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">タグのバイト（16進数）</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">例を試す</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## デコーダーが読み取れるもの

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>あらゆるレコードタイプ</h3>
<p>URIプレフィックスを展開したリンク、言語付きのテキスト、vCardの連絡先、Wi-Fiの認証情報、内側のレコードを含むスマートポスター、Androidアプリレコード、MIMEタイプ、外部タイプに対応しています。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>コピーした形のままで</h3>
<p>スペース、コロン、カンマ、改行、<code>0x</code>プレフィックスが入っていてもかまいません。メッセージの位置は自動で見つけます。先頭、TLVの中、12バイト目にあるNTAGのケーパビリティコンテナのあと、Type 4ファイルの長さのあと、のどこにあっても大丈夫です。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>ヘッダーのビット</h3>
<p>各レコードについて、MB、ME、CF、SR、ILを展開したフラグバイト、タイプ名フォーマット、ペイロード長、生バイトを表示します。エンコーダーの出力を1バイトずつ確認できます。</p>
</article>

<article class="page-card nfc-feature-card">
<h3>必要なタグ</h3>
<p>デコードのあと、そのメッセージが入る定番チップの中で最小のものをお伝えします。<a href="/ja/tools/nfc-tag-size-calculator/">タグ容量計算ツール</a>はその逆で、内容からバイトを組み立てます。</p>
</article>

</div>

</section>

<section class="page-section">

## NDEFレコードを手で読み解く

NXP自身のデータシートにある例、`D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`を見てみましょう。

<div class="table-scroll">

| バイト | フィールド | 意味 |
| --- | --- | --- |
| D1 | フラグ | 1101 0001：メッセージの先頭、メッセージの末尾、ショートレコード、タイプ名フォーマット1（well-known） |
| 01 | タイプ長 | タイプは1バイト |
| 0C | ペイロード長 | タイプのあとに12バイトのペイロードが続く |
| 55 | タイプ | 「U」、URIレコード |
| 01 | URIプレフィックス | コード01はhttp://www.を表す |
| 6E 78 70 ... 66 63 | URIの残り | nxp.com/nfc |

</div>

つなげると、このタグは`http://www.nxp.com/nfc`を開きます。プレフィックスコードの一覧とほかのレコードタイプは、[NFCタグ大全](/ja/blog/ultimate-nfc-tag-guide/)にまとめています。

</section>

<section class="page-hero nfc-reader-cta">

## タグからバイトを取り出す

無料の<a href="/ja/features/nfc-reader-writer/">NFC.coolアプリ</a>は、あらゆるタグを読み取ってレコードを表示します。iPhoneでもAndroidでもチップの生メモリをダンプできるので、それをここに貼り付けてください。Androidなら、私の<a href="/ja/online-nfc-reader/">オンラインNFCリーダー</a>でタグのレコードをブラウザに表示できます。

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-ja&mt=8" class="landing-store-button is-apple" aria-label="App Storeでダウンロード" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App StoreでNFC.coolをダウンロード" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-ja" class="landing-store-button is-google" aria-label="Google Playで入手" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google PlayでNFC.coolを入手" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NDEFデコーダーのよくある質問</h2>

<details class="faq-item">
<summary>NDEFとは何ですか？</summary>
<p>NDEF（NFC Data Exchange Format）は、スマホが<a href="/ja/blog/nfc-tags-beginners-guide/">NFCタグ</a>にデータを保存するときに使う封筒です。1つのメッセージには1つ以上のレコードが入り、各レコードにはタイプ（リンク、テキスト、連絡先など）とペイロードがあります。</p>
</details>

<details class="faq-item">
<summary>メモリダンプ全体を貼り付けられますか？</summary>
<p>はい。NTAGとUltralightのタグなら、ページ0からのダンプを貼り付けてください。12バイト目のケーパビリティコンテナを見つけ、そのあとのTLVを読み取ります。ケーパビリティコンテナから始まるICODEのダンプにも対応しています。</p>
</details>

<details class="faq-item">
<summary>「NDEFメッセージが見つかりませんでした」と表示されるのはなぜですか？</summary>
<p>そのバイトは、NDEF用にフォーマットされていないタグのもの、キーを含むMIFARE Classicのセクターのもの、あるいはメッセージの途中から切り出したものかもしれません。ユーザーメモリの最初のバイトから、またはダンプのページ0から貼り付けてみてください。</p>
</details>

<details class="faq-item">
<summary>貼り付けたバイトはアップロードされますか？</summary>
<p>いいえ。デコーダーはブラウザの中で動きます。貼り付けた内容がお使いの端末の外に出ることはありません。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "バイト", "common": "定番", "decode.source.message": "単独のNDEFメッセージとして読み取りました。", "decode.source.tlv": "TLVブロック（03 ...）の中にNDEFメッセージが見つかりました。", "decode.source.type2Dump": "ページ0から始まるType 2のメモリダンプ（NTAG、Ultralight）として読み取りました。", "decode.source.type5Dump": "ケーパビリティコンテナから始まるType 5のメモリダンプ（ICODE、ST25DV）として読み取りました。", "decode.source.type4File": "2バイトの長さが付いたType 4のNDEFファイルとして読み取りました。", "decode.err.empty": "タグのバイトを16進数で貼り付けてください。", "decode.err.notHex": "16進数ではありません。0から9とAからFだけを使ってください。スペース、コロン、0xは入っていてもかまいません。", "decode.err.odd": "1桁足りません。16進数は2桁ずつです。", "decode.err.noNdef": "このバイトの中にNDEFメッセージが見つかりませんでした。", "decode.err.truncated": "メッセージが途中で終わっています。ヘッダーが示すバイト数より、貼り付けたバイトが少なくなっています。", "decode.err.invalid": "このバイトは有効なNDEFメッセージになっていません。", "decode.empty": "タグはNDEF用にフォーマットされていますが、レコードはありません。", "decode.records": "{n}件のレコード、合計{b}バイトです。", "decode.record1": "1件のレコード、合計{b}バイトです。", "decode.fit": "このメッセージは{chip}に入ります。定番のタグの中で、これが入る最小のタグです。", "decode.fitRare": "このメッセージは定番のタグには大きすぎます。これが入る最小のチップは{chip}です。", "decode.record": "レコード{n}", "kind.uri": "リンク", "kind.phone": "電話番号", "kind.email": "メール", "kind.sms": "SMS", "kind.location": "位置情報", "kind.text": "テキスト", "kind.vcard": "連絡先カード", "kind.wifi": "Wi-Fiネットワーク", "kind.smartPoster": "スマートポスター", "kind.androidApp": "Androidアプリ", "kind.mime": "MIMEデータ", "kind.external": "外部タイプ", "kind.empty": "空のレコード", "kind.chunk": "分割されたレコード", "kind.unknown": "不明なレコード", "field.tnf": "タイプ名フォーマット", "field.type": "タイプ", "field.id": "レコードID", "field.payload": "ペイロード", "field.flags": "フラグ", "field.lang": "言語", "field.encoding": "エンコーディング", "field.prefix": "URIプレフィックス", "field.ssid": "ネットワーク", "field.auth": "セキュリティ", "field.key": "パスワード", "field.name": "名前", "field.raw": "生バイト", "field.offset": "オフセット", "value.binary": "（バイナリデータ。生バイトを参照してください）", "value.none": "（なし）"}</script>
<script type="module" src="/tools/tools.mjs"></script>
