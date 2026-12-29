---
id: "nfc-cool-comes-to-mac-2026-05"
title: "NFC.cool 登陆 Mac：你的整个扫描库，出现在每一块屏幕上"
date: 2026-05-02
tags: ["announcements", "iphone", "qr-codes"]
summary: "NFC.cool 的 iOS 和 iPadOS App 现已兼容 Mac。浏览你扫描过的 NFC 标签、二维码、条形码、文档、3D 模型和房间扫描，全部通过 iCloud 同步。另外：把你的 Mac 摄像头当作二维码和条形码扫描器来用。"
image: "/assets/images/Blog/covers/nfc-cool-comes-to-mac.webp"
imageAlt: "一台打开 NFC.cool 并连接 USB NFC 读卡器的 MacBook，旁边的 iPhone 显示着相同的 NFC 消息"
metaTitle: "NFC.cool 现已在 Mac 上运行：你的 NFC 库覆盖每一台设备"
metaDescription: "NFC.cool App 现已兼容 Mac。浏览你扫描过的 NFC 标签、二维码、条形码、文档、3D 模型和房间扫描，全部通过 iCloud 同步。另外：把你的 Mac 摄像头当作二维码和条形码扫描器来用。"
ogTitle: "NFC.cool 登陆 Mac"
ogDescription: "你整个的 NFC、二维码、条形码、文档和 3D 扫描库，现已登陆 Mac。通过 iCloud 同步。另外还有一个用你 Mac 摄像头的内置二维码和条形码扫描器。"
---
你的 iPhone 是扫描器，你的 Mac 是浏览器。

从今天起，NFC.cool 的 iOS 和 iPadOS App 兼容 Mac 了：这意味着你可以直接在你的 Mac 上从 App Store 安装它，就和其他任何为 iPhone 和 iPad 设计的 App 一样。

没有单独的 Mac App。无需升级订阅。同一个 App，多了一块屏幕。

---

## 侧边栏：为更大的屏幕而生

NFC.cool 一直是一款移动优先的 App。你握着手机，扫描一个标签，看到结果。这在 iPhone 上很好用。

但在 iPad 和 Mac 上，单列的手机布局会浪费很多空间。于是我加了一个**侧边栏导航**，专门为更大的屏幕设计。

侧边栏让你快速访问所有的内容分类：

- 你扫描过的 **NFC 标签**
- 你采集过的**二维码和条形码**
- 你扫描过的**文档**
- 你扫描过的 **3D 模型和房间**

一切都只在一次轻触（或点击）之外。侧边栏同样适配 iPad：无论你是握在手里还是把它放在桌上，体验相同，效率相同。

<div style="text-align: center;">

![侧边栏中的「我的 NFC 消息」](/assets/images/Blog/mac-nfc-list.webp)

</div>

---

## iCloud 同步：你在 iPhone 上扫的，在 Mac 上就能看到

这就是它真正有用的地方。

你在 iPhone 上做过的每一次扫描（NFC 标签、二维码、条形码、文档、3D 模型、房间扫描）都会通过 **iCloud** 自动同步到你的 Mac。

在你的 Mac 上打开 App，你整个的库就已经在那里了。无需导出，无需手动传输，没有「发送到 Mac」的按钮。它就这么出现了。

这意味着你可以：

- 用你的 iPhone**随时随地扫描**
- 在大屏幕的 Mac 上**查看和整理**
- 在 Mac 上工作时**查阅某个标签或文档**，而无需去拿手机

你的数据会跟着你跨设备走，因为它存在你的 iCloud 账户里。隐私的做法一如既往：你的扫描内容只留在你的设备上和你的 iCloud 里。我永远看不到它们。

<div style="text-align: center;">

![通过 iCloud 同步的已保存 3D 模型](/assets/images/Blog/mac-3d-model-list.webp)

</div>

---

## 附赠：你的 Mac 摄像头就是一个二维码和条形码扫描器

来个有意思的：你 Mac 的内置摄像头可以当作一个**二维码和条形码扫描器**来用。

把一个二维码举到你 Mac 的摄像头前，NFC.cool 就能读取它。条形码也一样。这些都不需要 iPhone。

这在你工作时快速查一个产品条形码，或者扫描屏幕上的一个二维码而不必掏出手机时，很有用。

<div style="text-align: center;">

![用 Mac 摄像头扫描二维码](/assets/images/Blog/mac-qr-scan.webp)

</div>

---

## 在 Mac 上不能用什么（以及为什么）

我相信应该坦诚地说明局限，而不是把它们藏起来。

**NFC 扫描**在 Mac 上没有*内置*支持，因为没有哪台 Mac 配备 NFC 射频。过去这就是故事的结尾了，但现在不再是这样：借助一个外置 USB 读卡器，你现在可以直接从 Mac 或 iPad 读写 NFC 标签。我在[在 iPad 和 Mac 上读取 NFC 标签](/zh/blog/nfc-reading-ipad-mac/)一文中写了它是如何运作的。

**文档扫描**也不行：Mac 摄像头没有那套让文档扫描在 iPhone 和 iPad 上运作起来的自动对焦和边缘检测流水线。

**3D 扫描和房间扫描**需要 LiDAR 传感器（iPhone Pro / iPad Pro），没有哪台 Mac 配备它。

后面这两项不是我能修复的软件局限，而是硬件上的限制：Mac 根本就没有那套摄像头流水线，也没有 LiDAR 传感器。

但事情是这样的：你在 Mac 上多半也用不到它们。你用 iPhone 扫描，是因为它就在你手上。你在 Mac 上查看和查阅，是因为它有大屏幕和键盘。Mac App 就是为这套工作流而打造的。

<div style="text-align: center;">

![Mac 上的已保存 3D 模型详情视图](/assets/images/Blog/mac-3d-detail.webp)

</div>

---

## 同一个 App，更多屏幕

Mac App 不是一个单独的产品。它就是你早已熟悉的那个 NFC.cool App，现在多兼容了一台设备。

如果你的 iPhone 或 iPad 上已经有了 NFC.cool，那它就在 Mac App Store 里等着你：同一个订阅，同一个账户，同一个库。

[为 iPhone、iPad 和 Mac 下载 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-cool-comes-to-mac-zh&mt=8)

是 Android 用户？[NFC.cool for Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-nfc-cool-comes-to-mac-zh) 同样为你准备好了。