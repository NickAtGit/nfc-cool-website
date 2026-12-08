---
title: "NFC.cool Business Cardのセキュリティ：データを守る仕組み"
slug: "business-card/security"
description: "NFC.cool Business Cardが名刺、連絡先、チームのリードをどう守っているかをまとめました。暗号化、アクセス管理、保管するデータとその期間、問題の報告方法について説明しています。"
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# NFC.cool Business Cardのセキュリティ

あなたの名刺、集めた連絡先、チームのリードは、あなたのものです。通信中も、保存先でも、チームの中でもしっかり守り、保管するのは必要なものを必要な期間だけ。どれも販売することはありません。このページでは、その方法をご説明し、各項目から当社が約束している文書へリンクしています。

<p class="landing-hero-trust">最終確認日：2026年12月8日</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="スマートフォンのプロフィール設定画面と、その横で開いてまた閉まる南京錠" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## 通信中の保護

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>すべての通信をHTTPSで</h3><p>アプリ、カードのページ、Webダッシュボードは、HTTPSでのみ当社のサーバーと通信します。ブラウザにも、HTTPS以外は使わないよう指示しています。 <a href="/privacy/business-card/#security">プライバシーポリシー</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>暗号化されたデータベース接続</h3><p>当社のサーバーがデータベースに接続するときも、暗号化された接続だけを使います。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>署名付きのWebhook</h3><p>チームに送るWebhookには、それぞれ署名とタイムスタンプが付いています。受信側のシステムは、当社から届いたものであること、再送されたものではないことを確認できます。 <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">データ処理契約 付属書2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>自社ドメインの証明書</h3><p>チームが自社ドメインでカードを運用する場合は、そのドメインの証明書を当社が取得・更新します。そのリンクも暗号化されます。</p></article>
</div>

</section>

<section class="page-section">

## 保存先での保護

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>保存データの暗号化</h3><p>当社のデータベースはDigitalOceanのマネージドデータベースサービスで運用しており、保存されたデータはこのサービスによって暗号化されています。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>パスワードとPIN</h3><p>パスワードはソルト付きのハッシュとして保存し、そのままの文字列では保存しません。非公開カードのPINは暗号化して保存します。 <a href="/privacy/business-card/#security">プライバシーポリシー</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>トークン</h3><p>チームAPIとAIアシスタント用のアクセストークンは、ハッシュだけを保管します。HubSpotとSalesforceのトークンは暗号化して保存します。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>非公開のファイルは非公開のまま</h3><p>連絡先と一緒に残された自撮り写真と、あなたのデータのエクスポートは、非公開で保存されます。開けるのは署名付きリンクからだけで、その有効期限は自撮り写真なら1時間、エクスポートなら60秒です。</p></article>
</div>

</section>

<section class="page-section">

## アクセスできる人

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>チームの役割</h3><p>オーナー、管理者、マネージャー、請求担当、メンバーの役割があります。メンバーが見られるのは自分のカードと連絡先だけです。請求担当は連絡先を一切見られません。 <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">データ処理契約 付属書2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>すべての端末からログアウト</h3><p>アプリのログインには、有効期間15分のアクセストークンを使います。「すべての端末からログアウト」、パスワードの変更、パスワードのリセットのいずれかを行うと、ほかのセッションはすべてその場で終了します。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>AIアシスタント用のトークン</h3><p>トークンがアクセスできるのは1つのチームだけで、変更を許可しない限り読み取り専用です。別の期間を選ばない限り90日で失効し、持ち主がチームを離れると無効になります。その呼び出しはすべて管理者が確認できます。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>推測を防ぐ回数制限</h3><p>ログイン、PINの入力、連絡先フォームには回数制限があります。そのカウンターを保持するのは最長1日です。</p></article>
</div>

</section>

<section class="page-section">

## 当社の取り組み

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>定期的な社内セキュリティレビュー</h3><p>サービスにセキュリティ上の問題がないかを定期的に見直し、見つかった問題は修正しています。リリースの前には毎回すべてのテストを実行し、1つでも失敗すればリリースしません。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>サーバーでの最小権限</h3><p>サービスは管理者権限なしで動作し、当社自身の管理者アクセスには2要素認証が必要です。Webサイトからカードを作るときなど、あなたのためにWebサイトを読み込む場合も、アクセスするのは公開されたアドレスだけで、当社の内部ネットワークには決してアクセスしません。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>記録する内容を減らしたログ</h3><p>リクエストログからはPINとログイン用のトークンを取り除き、ログは当社のサーバーにだけ保存して、14日後に削除します。Sentryに届くエラーレポートには、IPアドレス、連絡先情報、メールアドレス、PIN、トークンは含まれません。 <a href="/privacy/business-card/#technical-data-errors-and-security">プライバシーポリシー</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>期限のあるバックアップ</h3><p>削除したデータは、データベースのバックアップが上書きされるまで、最長7日間そこに残ります。 <a href="/privacy/business-card/#how-long-we-keep-data">データの保存期間</a></p></article>
</div>

</section>

<section class="page-section">

## データの扱いはあなたが決める

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>すべてをエクスポート</h3><p>Webダッシュボードやアプリから、いつでもすべてのデータをZIPファイルでダウンロードできます。 <a href="/privacy/business-card/#download-your-data">データのダウンロード</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>アカウントの削除</h3><p>アプリ、Webダッシュボード、またはメールで行えます。アカウント、カード、カードで集めた連絡先が削除されます。 <a href="/privacy/business-card/#delete-your-account">アカウントの削除</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>販売は一切しません</h3><p>あなたのデータや集めた連絡先を販売することはなく、あなたのリードを当社自身の目的に使うこともありません。 <a href="/privacy/business-card/">プライバシーポリシー</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>GDPRに基づくあなたの権利</h3><p>アクセス、訂正、削除、処理の制限、データポータビリティ、異議申し立ての権利があります。1か月以内にお答えします。 <a href="/privacy/business-card/#your-rights">あなたの権利</a></p></article>
</div>

</section>

<section class="page-section">

## チーム向け

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>すべてのチームにデータ処理契約</h3><p>GDPR第28条に基づく当社の契約は利用規約の一部で、署名の手続きなしにすべてのチームに適用されます。 <a href="/terms/business-card/dpa/">データ処理契約</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>再委託先をすべて明記</h3><p>チームのデータを扱うサービスを、所在地とそれぞれの保護措置とともに一覧にしています。再委託先を追加または変更する場合は、30日前にオーナーにお知らせします。 <a href="/terms/business-card/dpa/#annex-3-subprocessors">再委託先</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>48時間以内にお知らせ</h3><p>チームのデータに影響する侵害が起きた場合は、チームのオーナーに不当な遅滞なくメールでお知らせします。可能な場合は48時間以内にご連絡します。 <a href="/terms/business-card/dpa/#11-personal-data-breaches">個人データの侵害</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>リードはチームに残る</h3><p>メンバーが抜けても、カードと連絡先はチームに残ります。チームを削除するときは、それらをどうするかを選べます。 <a href="/terms/business-card/dpa/#13-return-and-deletion">返却と削除</a></p></article>
</div>

当社のサーバー、データベース、ファイルは、DigitalOceanが米国ニューヨーク周辺に置くデータセンターでホストされています。EU域外へのそれぞれの移転をどう保護しているかは、[プライバシーポリシー](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu)に記載しています。セキュリティに関する質問票も歓迎します。[こちらからお送りください](mailto:business@nfc.cool?subject=Security%20questionnaire)。

</section>

<section class="page-section" id="report">

## セキュリティ上の問題を見つけたら

まずは[メールでご連絡ください](mailto:info@nfc.cool?subject=Security)。見つけた内容と再現手順を添えていただけると助かります。すぐにお返事して修正し、修正が済んだらお知らせします。調べる際は、他人のデータにアクセスしたり、サービスを妨げたりしないようお願いします。

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">チームで使い始めませんか？</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
