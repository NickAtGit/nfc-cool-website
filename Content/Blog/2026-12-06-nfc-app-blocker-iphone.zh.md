---
id: "nfc-app-blocker-2026-12"
title: "我把社交媒体 App 锁了起来，钥匙是车库里的一张 NFC 标签"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "NFC.cool Tools 里的 NFC 应用拦截器，会用 Apple 的屏幕使用时间屏蔽画面锁住你挑选的 App，只有扫描你的 NFC 标签才能解锁。我的标签放在车库里。这篇讲讲它是怎么运作的，以及怎样在 iPhone 上设置。"
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "一台 iPhone 显示着某个已锁定的社交媒体 App 的屏蔽画面，旁边是车库置物架上的一张 NFC 标签"
author: "Nicolo Stanciu"
metaTitle: "iPhone 上的 NFC 应用拦截器：用任意 NFC 标签锁住 App"
metaDescription: "在 iPhone 上锁住社交媒体等让你分心的 App，直到你扫描一张 NFC 标签。任何标签都能用，一分钟就能设置好，NFC.cool 也永远看不到你锁了哪些 App。"
ogTitle: "我刷社交媒体的唯一钥匙，放在车库里"
ogDescription: "NFC 应用拦截器会锁住让你分心的 App，直到你扫描一张 NFC 标签。把标签放在非得走一趟才拿得到的地方。"
---
我的社交媒体 App 这会儿正锁着。点开其中任何一个，iPhone 显示的都不是信息流，而是一个屏蔽画面。能解除它的只有一样东西：楼下车库里的一张 NFC 标签。

于是，每当我的拇指又不自觉地挪到那几个图标上，我都得做个选择：要么下楼走到车库去扫一下标签，要么把手机放下。大多数时候，我选择放下手机。这正是它存在的意义。

我不止一次看到有人用 NFC 做这类 App 拦截器，这个点子就一直在我脑子里转。把一张只值几毛钱的标签变成现实生活里真正有用的东西，是我做 NFC.cool 最享受的事，所以我也做了一个自己的版本。它叫 **NFC 应用拦截器**，已经加入新版的 iPhone 版 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-zh&mt=8)。

---

## 为什么标签比计时器管用

iPhone 本身就有屏幕使用时间的限额。我设过，你多半也设过。问题在于，这个限额自带一个无视它的办法，就摆在屏幕上。只要轻点一下就能越过限额，那它恰恰会在你最需要它的时候失守。

标签改变的是解锁的代价。解锁不再是轻点一下，而是得走上一趟。而在这一路上，你往往会发现，自己其实压根没那么想刷。

这和把饼干放到柜子最高一层是一个道理。你还是够得着，只是得真的想吃才行。

有些 App 拦截器要你专门买它们自家的 NFC 感应块。NFC 应用拦截器不需要任何特殊硬件：任何 NFC 标签都行，不管是[贴纸、钥匙扣还是卡片](/zh/blog/ultimate-nfc-tag-guide/#外形与读取距离)。App 靠[芯片 ID](/zh/blog/ultimate-nfc-tag-guide/#uid) 识别标签，所以不需要往里面写入任何东西。如果你手头还没有标签，可以看看我的 [NFC 标签新手指南](/zh/blog/nfc-tags-beginners-guide/)，里面讲了该买哪种。

---

## 一分钟就能设置好

打开 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-zh&mt=8)，进入 NFC 页面，就能在 **NFC 应用程序** 里找到 **NFC 应用拦截器**，它就在 [NFC 闹钟](/zh/blog/nfc-alarm-clock/) 旁边。

1. **允许访问屏幕使用时间**。NFC 应用拦截器是基于 [Apple 的屏幕使用时间 API](https://developer.apple.com/documentation/familycontrols) 打造的，所以 iOS 会询问你一次，你确认即可。
2. **新建一个方案**。给它起个名字（我的叫“社交媒体”），然后在 Apple 自己的选择器里挑选要锁定的内容：单个 App、整个类别，或者网站。
3. **配对标签**。把 iPhone 靠近标签，再给它起个名字。我的那张叫“车库”。一个方案最多可以配对四张标签，其中任意一张都能解锁，除非你打开了“需要所有标签才能解锁”。
4. **锁定**。扫描标签，这些 App 就锁上了。

还有一个可选的小功能：App 可以把一条解锁链接写入标签。iPhone XS 及更新的机型能[在后台读取标签](/zh/blog/nfc-on-iphones-insider-look/)，所以标签里有了这条链接，把手机靠上去就会直接打开解锁界面，不用先打开 App。

<figure class="phone-figure" data-layout="stage">
<figcaption>一个方案，一张标签</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC.cool Tools 里的 NFC App Blocker，显示 Social media 方案、Garage 标签和 Off，下方是 Add profile 一行，以及还没有忍住记录的 This week"><p><strong>新建方案。</strong>想锁定的每一组 App，各建一个方案。</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Apple 的屏幕使用时间选择器，正在为 Social media 方案挑选 App，Social 类别里已选好 4 个 App"><p><strong>挑选 App。</strong>它们由 Apple 的选择器显示，NFC.cool 永远不知道你选了哪些。</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="新方案的钥匙标签：Garage 标签已按芯片 ID 配对，下方是 Locks itself 选项，Strict mode 已开启"><p><strong>配对标签。</strong>任何 NFC 标签都行，靠芯片 ID 识别。</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media 已锁定：扫描你的 Garage 标签即可解锁，下方列出它锁住的 App：Threads、Instagram、Facebook 和 TikTok，以及 Scan tag 按钮"><p><strong>锁好了。</strong>从这一刻起，只有“车库”标签能让这些 App 重新打开。</p></li>
</ol>
</figure>

---

## 点开被锁住的 App 时会发生什么

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="盖在 Instagram 上的屏蔽画面：Instagram 已锁定，属于 Social media，你的 Garage 标签可以解锁，下方有 Scan tag 和 More options，灵动岛里显示锁定计时"><p><strong>屏蔽画面。</strong>上面写明了方案和标签，你知道该往哪儿走。</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="屏蔽画面上的 More options 菜单：5 minute break、Emergency unlock、Not now 和 Cancel"><p><strong>更多选项。</strong>没开严格模式的方案，可以选择休息或紧急解锁。</p></li>
</ol>
</figure>

真正的考验从这里开始。点开一个被锁住的 App，iOS 显示的会是屏蔽画面：上面写着 App 的名字、它所属的方案，以及能解锁它的标签。画面上有三个按钮。

- **扫描标签**：带你进入 NFC.cool，准备好扫描。接下来，你就得走到标签那儿去。
- **以后再说**：关掉这个 App。
- **更多选项**：可以短暂休息一下，或者紧急解锁，除非这个方案开着严格模式。下文会细说。

每次你点开一个被锁住的 App，最后又让它继续锁着，App 就会记下一次“**忍住**”。这个数字比我预想的更让我喜欢。在我的手机上，只有它会在我用手机用得*更少*的时候往上涨。

---

## 不用扫描也能自动上锁

扫描标签是锁定方案最直接的办法，但你不一定每次都记得扫。所以方案也可以自己锁上：

- **按日程**。选好日期和时间段，比如工作日 9:00 到 17:00。时间段一结束，锁定也随之结束。
- **跟随专注模式**。在 iOS 的“设置”里，把 NFC.cool 添加为专注模式过滤条件，并选好方案。只要这个专注模式开着，方案就一直锁着。
- **整夜锁定，直到 NFC 闹钟被关闭**。方案会在你设定的晚间时间锁上，第二天早上你扫完 NFC 闹钟的最后一张标签时才解锁。起床这件事，本身就成了钥匙。
- **从 iPhone 的其他地方**。控制中心、操作按钮、小组件、Siri 或“快捷指令”App 都能锁定方案，Siri 还能告诉你它是否已锁定、锁了多久。

这一切都遵循同一条规则：想提前结束锁定，永远得靠标签。按日程的锁定会在时间段结束时解除，跟随专注模式的锁定会在专注模式关闭时解除；但如果你想在那之前解锁，就得走一趟。方案锁定期间，锁定屏幕上的实时活动会显示它已经锁了多久。

---

## 严格模式，以及给自己留的退路

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock 画面：I am unlocking Social media without my tag 这句话输入了一半，下方是 Unlock Social media 按钮"><p><strong>紧急解锁。</strong>输入这句话，不用标签也能解锁，每天一次。</p></li>
</ol>
</figure>

新建的方案默认开启**严格模式**，因为真正管用的就是这个版本。严格模式的方案锁定期间，不能休息，不能紧急解锁，手机上的任何 App 都删不掉，连 NFC.cool 也不例外。标签是唯一的钥匙。

如果你想要一个宽松一点的方案，可以关掉严格模式，这样就多了两条退路：

- **休息**：5、10 或 15 分钟，每天有固定的次数。你可以直接从屏蔽画面开始休息，休息结束后，锁定会自动恢复。
- **紧急解锁**：留给标签丢了，或者事情真的等不及的时候。你得一字一字地输入这样一句话：“我在没有标签的情况下解锁社交媒体。”之后要等 24 小时，才能再用下一次紧急解锁。

这和 NFC 闹钟里紧急停止的思路一样：走这条退路花的力气，应该和走一趟差不多。

不过，一把怎么都打不开的锁可不是什么好主意。所以 App 会把话说清楚，我也在这里说清楚：在 iOS 的“设置”里，随时都可以关闭 NFC.cool 的屏幕使用时间访问权限，这会结束所有锁定。这是 Apple 定的规矩，我也觉得它定得对。严格模式让这把锁足够结实，扛得住一时的偷懒，但它不会凌驾于你自己的手机之上。

---

## NFC.cool 永远看不到什么

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="NFC App Blocker 里的 This week：你忍住了 2 次，一张忍住与解锁次数的图表，以及被锁 App 的屏幕使用时间数据"><p><strong>本周。</strong>忍住的次数，旁边是 iOS 只留给自己看的屏幕使用时间数据。</p></li>
</ol>
</figure>

一个知道你在哪些 App 上管不住自己的 App，对你的了解可就太多了。所以我让它知道得越少越好。你在 Apple 的选择器里挑选 App，显示它们名字的是 iOS。NFC.cool 永远不知道你选了哪些 App。

每周报告也是同样的做法。在“**本周**”里，你能看到在被锁住的 App 上花了多少时间、打开了它们多少次；但这些数据是 iOS 在 App 内部私密绘制的，永远不会传到 NFC.cool。旁边是 NFC 应用拦截器自己的统计：锁定、用标签解锁、休息、紧急解锁和忍住的次数。

---

## 标签该放在哪儿

这把锁有多牢，说到底只取决于你离标签有多远。放在手边的桌上，它顶多让你迟疑一秒；放在车库里，你就得认真掂量一下值不值得。挑一个去起来有点麻烦的地方，但别麻烦到让你最后干脆把标签撕下来，揣在兜里随身带着。

NFC 应用拦截器就在 [App Store 上的 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-zh&mt=8) 里。我的标签在车库。你的会放在哪儿？
