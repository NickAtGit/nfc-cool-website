---
id: nfc-blog-023
title: "NFC.cool 现已登陆 Play Store"
date: 2024-04-05
tags: ["announcements", "android", "nfc-tags"]
summary: "NFC.cool Tools 已在 Google Play 上线。NFC 扫描与标签写入如今都来到了 Android 上；对于共享 Android 兼容硬件的那些部分，功能与 iOS 版完全一致。"
metaTitle: "NFC.cool Tools：现已在 Google Play 上线"
metaDescription: "NFC.cool Tools 已登陆 Google Play。现在你可以在 Android 上读取和写入 NFC 标签，URL、vCard、Wi-Fi、纯文本和自定义 MIME 记录都支持，用法和在 iPhone 上一样。这篇也讲讲哪些功能仍仅限 iOS。"
ogTitle: "NFC.cool 现已登陆 Play Store"
ogDescription: "NFC.cool Tools 已在 Google Play 上线：Android 上的 NFC 扫描与标签写入。"
image: "/assets/images/Blog/covers/nfc-cool-on-play-store.webp"
imageAlt: "一部打开 NFC.cool App 的 Android 手机，旁边是蓝色 NFC.cool 卡片和两枚 NFC 标签"
---
> **2026 年 8 月更新：** [NFC.cool Business Card](/zh/business-card/) 现在在 Android 上也是一款独立 App - [在 Google Play 上获取](https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-nfc-cool-on-play-store-zh)。NFC.cool Tools 里已有的名片照常可用，新名片则在这款独立 App 中创建。此后二维码和条形码扫描器也来到了 Android，所以下文提到的功能中，仍仅限 iOS 的只剩 3D 扫描、房间扫描和文档扫描。

**NFC.cool Tools** 现已在 [Google Play Store](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-nfc-cool-on-play-store-zh) 上架。在 iOS 上耕耘多年之后，Android 版正式上线，而且内置了 NFC.cool Business Card。

---

## Android 版里有什么

Android 版聚焦于两个平台共享的核心 NFC 能力：

- **读取 NFC 标签。** 任何 NDEF 格式的标签、任何记录类型：URL、vCard、Wi-Fi、纯文本、自定义 MIME。
- **写入 NFC 标签。** 编写任意记录类型并写入空白标签。如果这枚标签要放到公共场合，写完后还可以锁定。
- **NFC.cool Business Card（内置）。** Android 版把电子名片流程作为 App 内的一项功能：创建一张名片，写入标签，轻触一下即可分享。iOS 上的接收者会看到一个 App Clip；Android 上的接收者则会打开 nfc.cool 域名下的一个网页。

---

## 哪些功能（暂时）仅限 iOS

NFC.cool Tools 中有几项功能依赖于 Android 没有对应物的 Apple 硬件：用于 3D 扫描和房间扫描的 LiDAR 传感器、用于文档扫描的 Vision 框架，以及藏在相机 App 背后的系统二维码扫描器。这些在发布时仅限 iOS。

不过，NFC 的读取与写入能力是完全一致的。凡是你能在 iPhone 上对标签做的事，在 Android 上也能做。

---

## 我们为什么憋了这么久

Android 早在 2012 年就支持 NFC 了，比 iPhone 还早。那为什么 Android 版拖了这么久？

说句实在话：我们希望在登陆 Android 之前，先让 NFC.cool Business Card 流程实现跨平台。这意味着要把 App Clip 加网页回退方案设计好，让一位 iOS 用户和一位 Android 用户能够交换名片，而双方都不必在意对方拿的是什么手机。等这一点做通了，Android 才成了一个可行的发布时机。

---

## 在哪里获取

- **Android：** [Google Play](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-nfc-cool-on-play-store-zh)
- **iOS：** [App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-cool-on-play-store-zh&mt=8)

同一个品牌。在共享硬件的部分提供同一套功能。接下来的计划，是让两个平台在任何与 NFC 相关的事情上同步推进。
