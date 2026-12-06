---
title: "名片成本计算器：团队用纸质名片还是电子名片"
slug: "tools/business-card-cost-calculator"
description: "纸质名片每年要花掉你的团队多少钱？换成电子名片又要多少？输入团队人数和印刷价格，得到一份实事求是的并排对比，重印费用也算在内。"
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 名片成本计算器

纸质名片一年要花掉你的团队多少钱（重印也算在内），换成电子名片又要多少？填入你自己的数字。我会给你实事求是的结果，即使纸质名片更便宜也照实显示。

</section>

<section class="page-section tool-stage">

<div id="tool-card-cost" class="partner-calc tool-cost">
<div class="partner-calc-inputs">
<div class="partner-slider"><label for="cc-people"><span>团队人数</span><output for="cc-people" data-out="people" aria-live="polite">10</output></label><input id="cc-people" type="range" min="2" max="200" step="1" data-k="people" value="10"/></div>
<div class="partner-slider"><label for="cc-boxes"><span>每人每年用几盒</span><output for="cc-boxes" data-out="boxes" aria-live="polite">1</output></label><input id="cc-boxes" type="range" min="0" max="10" step="0.5" data-k="boxes" value="1"/></div>
<div class="partner-slider"><label for="cc-reprints"><span>每年扔掉几盒</span><output for="cc-reprints" data-out="reprints" aria-live="polite">2</output></label><input id="cc-reprints" type="range" min="0" max="50" step="1" data-k="reprints" value="2"/><p class="partner-fine">职位、号码或徽标一变，旧名片就只能扔进垃圾桶。</p></div>
<div class="partner-slider"><label for="cc-box-price"><span>每盒价格（含运费）</span><output for="cc-box-price" data-out="boxPrice" aria-live="polite">$80</output></label>
<div class="choice-chips" role="group" aria-label="名片质量">
<button type="button" class="choice-chip" data-quality="basic" data-note="普通纸张，单面印刷。" aria-pressed="false">基础</button>
<button type="button" class="choice-chip" data-quality="mid" data-note="较厚的哑光纸，双面印刷。" aria-pressed="false">中档</button>
<button type="button" class="choice-chip" data-quality="high" data-note="超厚高级卡纸。" aria-pressed="true">高品质</button>
</div>
<input id="cc-box-price" type="range" min="5" max="200" step="5" data-k="boxPrice" value="80"/><p class="partner-fine" data-out="quality">超厚高级卡纸。</p></div>
<div class="segmented" role="group" aria-label="团队的付费方式">
<button type="button" data-interval="year" aria-pressed="true">按年付费</button>
<button type="button" data-interval="month" aria-pressed="false">按月付费</button>
</div>
</div>
<div class="partner-calc-results">
<div class="partner-result" aria-live="polite" aria-atomic="true"><p>纸质名片</p><p class="partner-big">每年 <span data-out="paper">$960</span></p><p class="partner-fine" data-out="paper-how">12 盒，每盒 $80</p></div>
<div class="partner-result is-highlight" aria-live="polite" aria-atomic="true"><p>NFC.cool Business Card for Teams</p><p class="partner-big">每年 <span data-out="digital">$500</span></p><p class="partner-fine" data-out="digital-how">10 人，每人每年 $50</p></div>
<div class="partner-result partner-breakdown" aria-live="polite" aria-atomic="true"><p>三年合计</p><dl><div><dt>纸质名片</dt><dd data-out="paper3">$2,880</dd></div><div><dt>电子名片</dt><dd data-out="digital3">$1,500</dd></div><div class="is-total is-saving" data-out="total"><dt data-out="verdict">电子名片可省</dt><dd data-out="saving3">$1,380</dd></div></dl><p class="partner-fine" data-out="breakeven">一个席位的费用相当于每人每年 0.6 盒纸质名片。</p></div>
<p class="partner-fine">团队价格不含增值税或销售税，和大多数企业采购一样，所以也请拿它和不含税的纸质名片价格比较。一盒是 200 到 250 张名片；各质量档位的价格是网上印刷商的常见价格。</p>
</div>
</div>

</section>

<section class="page-section">

## 价格标签没说的事

钱是最容易比较的部分。下面这些不会出现在印刷发票上，无论对哪一方都是如此。

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg></span>
<h3>会过时的名片</h3>
<p>印好的名片只在信息不变时才是对的。<a href="/zh/business-card/">电子名片</a>只需修改一次，任何人已经收到的每张 NFC 名片、每个二维码和每条链接都会显示最新信息。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span>
<h3>知道你见了谁</h3>
<p>纸质名片在握手之后就结束了。<a href="/zh/business-card/teams/">有了团队方案</a>，你遇到的人可以把他们的联系方式发回给你，线索会进入同一个共享收件箱、HubSpot，或者通过 webhook 送到任何地方。</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h8M6 14h5"/></svg></span>
<h3>纸质名片仍占优势的地方</h3>
<p>如果你的团队发出的名片不多，也很少换工作或号码，纸质名片可能是更便宜的选择，计算器也会如实告诉你。还有些人就是喜欢手里拿着一张名片。不过在热闹的展会上，<a href="/zh/blog/replace-paper-business-cards-conference/">一盒名片很快就会发完</a>。</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## 和你的团队一起试试电子名片

NFC.cool Business Card for Teams 两人起即可使用，并可免费试用 14 天。所有人共用一套锁定的品牌形象，共享一个线索收件箱，人员信息一变，名片也跟着变。

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">名片成本常见问题</h2>

<details class="faq-item">
<summary>纸质名片要多少钱？</summary>
<p>这取决于印刷商、纸张和工艺。一盒 250 张的普通名片花不了多少钱，但厚卡纸、特殊工艺、设计费和运费很快就会累加起来。输入你的团队实际支付的全部费用，剩下的交给计算器。</p>
</details>

<details class="faq-item">
<summary>团队使用电子名片要多少钱？</summary>
<p>NFC.cool Business Card for Teams 每人每年 {{PRICE:seat:year}}，或每月 {{PRICE:seat:month}}，不含增值税或销售税，两人起。个人可以先从<a href="/zh/business-card/">App 里的免费名片</a>开始。</p>
</details>

<details class="faq-item">
<summary>电子名片比纸质名片便宜吗？</summary>
<p>不一定。如果你的员工经常发名片，或者他们的信息经常变动，电子名片会更便宜，因为纸质名片每改一次就要印一盒新的。如果不是这样，纸质名片可能花得更少，而你为电子名片多付的钱，换来的是线索、数据分析和永不过时的名片。</p>
</details>

<details class="faq-item">
<summary>有了电子名片，我们还需要实体名片吗？</summary>
<p>不需要。大家可以通过二维码、链接、Apple Wallet 或 Google Wallet <a href="/zh/blog/share-digital-business-card-without-app-download/">分享自己的名片</a>，接收的一方不需要任何 App。NFC 名片或标签是可选的，<a href="/zh/affiliate-links/">任何 NFC 标签</a>都能配合 App 使用。至于邮件，<a href="/zh/tools/email-signature-generator/">签名生成器</a>会把名片链接放在每封邮件的末尾。</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{ "cost.paperHow": "{n} 盒，每盒 {p}", "cost.paperHow1": "1 盒，每盒 {p}", "cost.digitalYear": "{n} 人，每人每年 {p}", "cost.digitalMonth": "{n} 人，每人每月 {p}", "cost.digitalSaves": "电子名片可省", "cost.paperSaves": "纸质名片可省", "cost.same": "差额", "cost.ownPrice": "你自己的价格。", "cost.breakeven": "一个席位的费用相当于每人每年 {n} 盒纸质名片。" }</script>
<script type="module" src="/tools/tools.mjs"></script>
