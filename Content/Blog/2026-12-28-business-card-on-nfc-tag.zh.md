---
id: "business-card-on-nfc-tag-2026-12"
title: "如何把名片写入 NFC 标签"
date: "2026-12-28"
tags: ["business-cards", "nfc-tags", "guides"]
summary: "几分钟就能把数字名片放进 NFC 标签：需要准备什么、怎么写入标签，以及为什么在 iPhone 上链接比联系人文件更好用。"
image: "/assets/images/Blog/covers/business-card-on-nfc-tag.webp"
imageAlt: "一部显示数字名片的 iPhone，旁边是一枚白色圆形 NFC 标签"
author: "Nicolo Stanciu"
metaTitle: "如何把名片写入 NFC 标签"
metaDescription: "几分钟就能把数字名片放进 NFC 标签：需要准备什么、怎么写入标签，以及为什么在 iPhone 上链接比联系人文件更好用。"
ogTitle: "如何把名片写入 NFC 标签"
ogDescription: "几分钟就能把数字名片放进 NFC 标签：需要准备什么、怎么写入标签，以及为什么在 iPhone 上链接比联系人文件更好用。"
---

**简单来说**：写进标签的应该是指向数字名片的链接，而不是联系方式本身。在 NFC.cool Business Card 里创建名片，选择**写入 NFC 标签**，再把手机靠近标签。任何可写的 NFC 标签都可以用，写入是免费的。

我在开发 NFC.cool Business Card，大家问的总是同一个问题：我的名片怎么放进那张贴纸里？整个过程只要几分钟，标签可以是贴纸、钱包里的卡片，也可以是钥匙扣。

---

## 需要准备什么

- **一张数字名片。** [NFC.cool Business Card](/zh/business-card/) 在 iPhone 和 Android 上都能免费创建一张。
- **一枚可写的 NFC 标签。** 里面只放一个短链接，所以 NTAG213 就够了。买哪种可以看我的 [NFC 标签页面](/zh/affiliate-links/)。
- **一部带 NFC 的手机。** 不确定的话，可以[在这里检查](/zh/tools/does-my-phone-have-nfc/)。

---

## 把名片写入标签

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/business-card-service/write-to-tag-440w.webp" alt="NFC.cool Business Card 的名片菜单，Write to NFC Tag 与 Preview、Show QR Code、Add to Apple Wallet 并列"><p><strong>写入 NFC 标签。</strong>就在名片菜单里。把手机贴到标签上，短链接就写好了。</p></li>
</ol>
</figure>

1. 创建名片，填好姓名、照片、联系方式和链接。
2. 打开名片的操作，选择**写入 NFC 标签**。
3. 把手机靠在标签上，直到 App 提示完成。iPhone 的 NFC 天线在顶部边缘。
4. 用另一部手机试一下标签，最好 iPhone 和 Android 都试试。

如果标签要贴在金属上，请买专门的抗金属标签。普通标签贴在金属上读不出来。

---

## 为什么用链接，而不是联系人文件

你也可以把联系方式以 vCard 的形式直接写进标签。Android 能打开它，但 iPhone 靠近标签时毫无反应，[原因在这里](/zh/blog/vcard-nfc-iphone-not-working/)。链接在两种手机上都能打开。对方不需要安装 App：你的名片在 iPhone 上通过 App Clip（轻 App）打开，在 Android 上通过浏览器打开。

---

## 常见问题

### 信息变了，需要重新写入标签吗？

不需要。标签里只有一个链接，你的修改会立刻生效。

### 别人能覆盖我的标签吗？

没有保护的话可以。用 [NFC.cool Tools](/zh/features/nfc-reader-writer/) 可以给 NTAG 标签设置密码。所有人仍然可以读取，但只有你能修改。

### 还需要二维码吗？

我会两个都用。二维码是给没有 NFC 的手机准备的，打开的是同一张名片。这里有[两者的对比](/zh/blog/nfc-business-card-vs-qr-code/)。
