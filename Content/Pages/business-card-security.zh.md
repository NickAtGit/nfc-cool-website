---
title: "NFC.cool Business Card 的安全保障：我们如何保护你的数据"
slug: "business-card/security"
description: "NFC.cool Business Card 如何保护你的名片、联系人和团队线索：加密、访问权限、我们保留哪些数据、保留多久，以及如何报告问题。"
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# NFC.cool Business Card 的安全保障

你的名片、你收集的联系人和你们团队的线索都属于你。无论是在传输途中、在存储的地方，还是在团队内部，我们都会保护它们；只保留需要的数据，只保留必要的时间，也绝不出售其中任何内容。本页说明我们怎么做，并为每一点附上我们作出承诺的出处。

<p class="landing-hero-trust">最近审核：2026 年 12 月 8 日</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="手机上的资料设置页面，旁边是一把打开又重新锁上的挂锁" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## 传输途中

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>所有连接都使用 HTTPS</h3><p>App、名片页面和网页仪表盘只通过 HTTPS 与我们的服务器通信，浏览器也会被告知不得使用其他方式。 <a href="/privacy/business-card/#security">隐私政策</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>加密的数据库连接</h3><p>我们的服务器同样只通过加密连接访问数据库。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>带签名的 Webhook</h3><p>我们发给团队的每个 Webhook 都带有签名和时间戳，接收方系统可以据此确认它来自我们，而且不是被重放的请求。 <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">数据处理协议，附件 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>为你自己的域名提供证书</h3><p>团队在自己的域名上使用名片时，我们会为该域名申请并续期证书，让这些链接同样经过加密。</p></article>
</div>

</section>

<section class="page-section">

## 存储之处

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>静态加密</h3><p>我们的数据库运行在 DigitalOcean 的托管数据库服务上，该服务会对存储的数据进行加密。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>密码和 PIN 码</h3><p>密码以加盐哈希的形式存储，从不保存明文。私密名片的 PIN 码以加密形式存储。 <a href="/privacy/business-card/#security">隐私政策</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>令牌</h3><p>团队 API 和 AI 助手使用的访问令牌，我们只保存其哈希值。来自 HubSpot 和 Salesforce 的令牌以加密形式存储。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>私密文件始终私密</h3><p>联系人留下的自拍照和你的数据导出文件都以私密方式存储，只能通过带签名的链接打开：自拍照的链接一小时后失效，导出文件的链接 60 秒后失效。</p></article>
</div>

</section>

<section class="page-section">

## 谁能访问

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>团队中的角色</h3><p>所有者、管理员、经理、账单负责人或成员。成员只能看到自己的名片和联系人。账单负责人完全看不到任何联系人。 <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">数据处理协议，附件 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>在所有设备上退出登录</h3><p>App 使用有效期为 15 分钟的访问令牌登录。使用“在所有设备上退出登录”、修改密码或重置密码，都会立即结束其他所有会话。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>AI 助手的令牌</h3><p>令牌只能访问一个团队，默认只读，除非你允许修改；除非你另行选择，它会在 90 天后过期，持有人离开团队时也会失效。管理员可以看到它的每一次调用。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>防止猜测的频率限制</h3><p>登录、输入 PIN 码和联系表单都有频率限制，相关计数最多只保留一天。</p></article>
</div>

</section>

<section class="page-section">

## 我们的做法

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>定期进行内部安全审查</h3><p>我们定期审查服务中的安全问题，并修复发现的问题。每次发布前都会运行全部测试，只要有测试失败就不会发布。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>服务器上的最小权限</h3><p>服务在没有管理员权限的情况下运行，我们自己的管理员访问也需要双重验证。当服务替你读取网站时，例如根据你的网站生成名片，它只会访问公开地址，绝不会访问我们的内部网络。</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>日志里记录得更少</h3><p>我们的请求日志会去掉 PIN 码和登录令牌，只保存在我们自己的服务器上，14 天后删除。发送到 Sentry 的错误报告不包含 IP 地址、联系方式、电子邮件地址、PIN 码或令牌。 <a href="/privacy/business-card/#technical-data-errors-and-security">隐私政策</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>会过期的备份</h3><p>已删除的数据会在数据库备份中最多保留 7 天，直到备份被覆盖。 <a href="/privacy/business-card/#how-long-we-keep-data">我们保留数据多久</a></p></article>
</div>

</section>

<section class="page-section">

## 你的数据，由你决定

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>导出全部数据</h3><p>随时可以在网页仪表盘或 App 中，把你的全部数据下载为 ZIP 文件。 <a href="/privacy/business-card/#download-your-data">下载你的数据</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>删除账号</h3><p>可以在 App 或网页仪表盘中删除，也可以发邮件申请。你的账号、名片以及名片收集的联系人都会被删除。 <a href="/privacy/business-card/#delete-your-account">删除账号</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>绝不出售</h3><p>我们不会出售你的数据或你收集的联系人，也不会把你的线索用于我们自己的任何目的。 <a href="/privacy/business-card/">隐私政策</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>你在 GDPR 下的权利</h3><p>访问、更正、删除、限制处理、数据可携带和反对处理。我们会在一个月内答复。 <a href="/privacy/business-card/#your-rights">你的权利</a></p></article>
</div>

</section>

<section class="page-section">

## 面向团队

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>每个团队都有数据处理协议</h3><p>我们依据 GDPR 第 28 条订立的协议是服务条款的一部分，适用于每个团队，无需另行签署。 <a href="/terms/business-card/dpa/">数据处理协议</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>列明每一个子处理者</h3><p>我们列出处理你们团队数据的各项服务，注明它们所在的地点和各自的保障措施。新增或更换子处理者时，我们会提前 30 天通知所有者。 <a href="/terms/business-card/dpa/#annex-3-subprocessors">子处理者</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>48 小时内通知</h3><p>如果发生影响你们团队数据的泄露事件，我们会毫不延误地发邮件通知团队所有者，并尽可能在 48 小时内通知。 <a href="/terms/business-card/dpa/#11-personal-data-breaches">个人数据泄露</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>线索留在团队</h3><p>有人离开时，名片和联系人仍留在你的团队中。删除团队时，由你决定如何处理它们。 <a href="/terms/business-card/dpa/#13-return-and-deletion">返还与删除</a></p></article>
</div>

我们的服务器、数据库和文件托管在 DigitalOcean 位于美国纽约地区的数据中心。每一次向欧盟以外传输数据时如何受到保护，详见[隐私政策](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu)。欢迎发来安全问卷：[把你们的问卷发给我们](mailto:business@nfc.cool?subject=Security%20questionnaire)。

</section>

<section class="page-section" id="report">

## 发现了安全问题？

请先[发邮件告诉我们](mailto:info@nfc.cool?subject=Security)，说明你发现了什么，以及如何复现。我们会尽快回复并修复，修复后会告诉你。排查时请不要访问他人的数据，也不要干扰服务。

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">准备好组建你的团队了吗？</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
