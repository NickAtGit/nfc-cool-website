---
title: "名刺コスト計算ツール：チームで比べる紙とデジタル"
slug: "tools/business-card-cost-calculator"
description: "チームが紙の名刺に毎年いくら使っていて、デジタル名刺ならいくらになるのか。チームの人数と印刷料金を入力すれば、刷り直しも含めて正直に並べて比べられます。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 名刺コスト計算ツール

チームが紙の名刺に1年で使う費用は、刷り直しも含めていくらでしょうか。デジタル名刺ならいくらになるでしょうか。ご自身の数字を入れてみてください。紙のほうが安くなる場合でも、正直な結果をお見せします。

</section>

<section class="page-section tool-stage">

<div id="tool-card-cost" class="partner-calc tool-cost">
<div class="partner-calc-inputs">
<div class="partner-slider"><label for="cc-people"><span>チームの人数</span><output for="cc-people" data-out="people" aria-live="polite">10</output></label><input id="cc-people" type="range" min="2" max="200" step="1" data-k="people" value="10"/></div>
<div class="partner-slider"><label for="cc-boxes"><span>1人あたりの年間の箱数</span><output for="cc-boxes" data-out="boxes" aria-live="polite">1</output></label><input id="cc-boxes" type="range" min="0" max="10" step="0.5" data-k="boxes" value="1"/></div>
<div class="partner-slider"><label for="cc-reprints"><span>年間に捨てる箱数</span><output for="cc-reprints" data-out="reprints" aria-live="polite">2</output></label><input id="cc-reprints" type="range" min="0" max="50" step="1" data-k="reprints" value="2"/><p class="partner-fine">役職、番号、ロゴが変わると、古い名刺はゴミ箱行きです。</p></div>
<div class="partner-slider"><label for="cc-box-price"><span>1箱の価格（送料込み）</span><output for="cc-box-price" data-out="boxPrice" aria-live="polite">$80</output></label>
<div class="choice-chips" role="group" aria-label="名刺の品質">
<button type="button" class="choice-chip" data-quality="basic" data-note="標準的な用紙、片面印刷。" aria-pressed="false">ベーシック</button>
<button type="button" class="choice-chip" data-quality="mid" data-note="厚めのマット紙、両面印刷。" aria-pressed="false">ミドル</button>
<button type="button" class="choice-chip" data-quality="high" data-note="極厚のプレミアム用紙。" aria-pressed="true">高品質</button>
</div>
<input id="cc-box-price" type="range" min="5" max="200" step="5" data-k="boxPrice" value="80"/><p class="partner-fine" data-out="quality">極厚のプレミアム用紙。</p></div>
<div class="segmented" role="group" aria-label="チームの支払い方法">
<button type="button" data-interval="year" aria-pressed="true">年払い</button>
<button type="button" data-interval="month" aria-pressed="false">月払い</button>
</div>
</div>
<div class="partner-calc-results">
<div class="partner-result" aria-live="polite" aria-atomic="true"><p>紙の名刺</p><p class="partner-big">年間<span data-out="paper">$960</span></p><p class="partner-fine" data-out="paper-how">$80 × 12箱</p></div>
<div class="partner-result is-highlight" aria-live="polite" aria-atomic="true"><p>NFC.cool Business Card for Teams</p><p class="partner-big">年間<span data-out="digital">$500</span></p><p class="partner-fine" data-out="digital-how">年$50 × 10人</p></div>
<div class="partner-result partner-breakdown" aria-live="polite" aria-atomic="true"><p>3年間の合計</p><dl><div><dt>紙の名刺</dt><dd data-out="paper3">$2,880</dd></div><div><dt>デジタル名刺</dt><dd data-out="digital3">$1,500</dd></div><div class="is-total is-saving" data-out="total"><dt data-out="verdict">デジタルで節約できる額</dt><dd data-out="saving3">$1,380</dd></div></dl><p class="partner-fine" data-out="breakeven">1シートの料金は、1人あたり年0.6箱分の紙の名刺と同じです。</p></div>
<p class="partner-fine">チームの料金は、ほとんどの法人向けの購入と同じく、VATや売上税を含まない税抜き価格です。紙の名刺の価格も税抜きで比べてください。1箱は200枚から250枚で、品質のプリセットはオンライン印刷サービスの一般的な価格です。</p>
</div>
</div>

</section>

<section class="page-section">

## 値札に表れないもの

お金は比べやすい部分です。ここでは、印刷の請求書には表れない部分を、どちらにとって有利なものも含めて挙げます。

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg></span>
<h3>古くなる名刺</h3>
<p>印刷した名刺が正しいのは、何かが変わるまでです。<a href="/ja/business-card/">デジタル名刺</a>なら一度編集するだけで、これまでに渡したすべてのNFCカード、QRコード、リンクに新しい情報が表示されます。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span>
<h3>誰に会ったかがわかる</h3>
<p>紙の名刺は、握手をしたらそこで終わりです。<a href="/ja/business-card/teams/">チームプランなら</a>、出会った相手が自分の連絡先を送り返せて、そのリードは1つの共有受信箱、HubSpot、またはWebhookで指定したどこにでも届きます。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h8M6 14h5"/></svg></span>
<h3>それでも紙が有利な場合</h3>
<p>チームが名刺をあまり配らず、異動や番号の変更もめったにないなら、紙のほうが安いこともあり、計算ツールはそのとおりに表示します。手に取れる名刺が好きという人もいます。ただ、にぎやかな展示会では、<a href="/ja/blog/replace-paper-business-cards-conference/">名刺1箱はすぐになくなります</a>。</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## デジタル名刺をチームで試す

NFC.cool Business Card for Teamsは2人から始められ、14日間の無料トライアルが付いています。全員でロックされた1つのブランド、リードの共有受信箱、そしてメンバーの変化に合わせて変わる名刺が手に入ります。

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">名刺コストのよくある質問</h2>

<details class="faq-item">
<summary>紙の名刺はいくらかかりますか？</summary>
<p>印刷会社、用紙、加工によって変わります。標準的な名刺250枚の1箱は安価ですが、厚い用紙、特殊加工、デザイン料、送料はすぐにかさみます。チームが実際に払っている総額を入力すれば、あとは計算ツールが計算します。</p>
</details>

<details class="faq-item">
<summary>チームのデジタル名刺はいくらかかりますか？</summary>
<p>NFC.cool Business Card for Teamsは、1人あたり年{{PRICE:seat:year}}、または月{{PRICE:seat:month}}です（VATや売上税は別）。2人から利用できます。おひとりなら、<a href="/ja/business-card/">アプリの無料カード</a>から始められます。</p>
</details>

<details class="faq-item">
<summary>デジタル名刺は紙より安いですか？</summary>
<p>いつもそうとは限りません。メンバーが名刺をたくさん配る場合や、情報がよく変わる場合は、デジタルのほうが安くなります。紙では変更のたびに新しい箱が必要になるからです。そうでなければ紙のほうが安いこともあり、デジタルに追加で払う分で、リード、アナリティクス、古くならない名刺が手に入ります。</p>
</details>

<details class="faq-item">
<summary>デジタル名刺があっても、物理的なカードは必要ですか？</summary>
<p>いいえ。QRコード、リンク、Apple Wallet、Google Walletで<a href="/ja/blog/share-digital-business-card-without-app-download/">名刺を共有</a>でき、受け取る側にアプリは必要ありません。NFCカードやタグは任意で、アプリでは<a href="/ja/affiliate-links/">どのNFCタグ</a>でも使えます。メールでは、<a href="/ja/tools/email-signature-generator/">メール署名作成ツール</a>を使えば、すべてのメッセージの下に名刺のリンクが入ります。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"cost.paperHow": "{p} × {n}箱", "cost.paperHow1": "{p} × 1箱", "cost.digitalYear": "年{p} × {n}人", "cost.digitalMonth": "月{p} × {n}人", "cost.digitalSaves": "デジタルで節約できる額", "cost.paperSaves": "紙で節約できる額", "cost.same": "差額", "cost.ownPrice": "ご自身で入力した価格です。", "cost.breakeven": "1シートの料金は、1人あたり年{n}箱分の紙の名刺と同じです。"}</script>
<script type="module" src="/tools/tools.mjs"></script>
