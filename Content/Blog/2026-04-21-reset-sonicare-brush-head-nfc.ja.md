---
id: nfc-blog-015
title: "Philips SonicareブラシヘッドのカウンターをNFCで確認・リセットする方法"
date: 2026-04-21
tags: ["nfc-tags", "guides", "automation"]
summary: "Sonicareの電動歯ブラシは、すべてのブラシヘッドの中にNFCチップを内蔵し、交換購入を促すまでカウントダウンしています。実際に何を記録しているのか、そしてNFC.cool Toolsで使用状況を確認してカウンターをリセットする方法を解説します。"
image: "/assets/images/Blog/covers/reset-sonicare-brush-head-nfc.webp"
imageAlt: "電動歯ブラシと替えブラシ、その消耗度とリセットボタンを表示したiPhone"
metaTitle: "Philips Sonicareブラシヘッドのカウンター確認・NFCリセット方法（2026年）"
metaDescription: "SonicareブラシヘッドのNFCチップは、あなたが歯磨きをした時間を記録し、交換時期までカウントダウンしています。実際に何が記録されているのか、残りの寿命の確認方法、NFC.cool Toolsでカウンターをリセットする方法を紹介します。"
ogTitle: "Sonicareブラシヘッドのカウンターを確認・リセットする方法"
ogDescription: "すべてのSonicareブラシヘッドにはNFCチップが入っており、交換時期までカウントダウンしています。使用状況を見て、必要ならタイマーをリセットしましょう。"
---

あなたの電動歯ブラシは、あなたを監視しています。

不気味なサーベイランスの話ではありません。「あなたを買い替えに駆り立てるために、ブラシヘッドに小さなNFCチップを仕込んだ」という話です。Philips Sonicareの交換用ヘッドにはすべて、プラスチックの中にNTAG213が埋め込まれており、あなたが歯磨きをした時間を記録し、3か月経ったとハンドル側が判断すると警告ランプを点滅させるよう指示します。

ようこそ、Internet of Shitへ。

実のところ、3か月というのは推奨であって医学的な事実ではありません。毛先の摩耗は、磨く強さ、使う歯磨き粉、頻度によって変わります。チップは毛先の状態を測っていません。ただ秒数を数えているだけです。優しく磨き、マイルドな歯磨き粉を使う人なら、3か月経っても毛先は十分きれいかもしれません。タイマーはそれを知りませんし、気にもしません。

NFC.cool Toolsは今、そのチップを読み取り、あなたのブラシヘッドがどれだけの寿命を使ったかを正確に表示し、毛先がまだ大丈夫だと判断したらタイマーをリセットできます。仕組みはこうです。

---

## チップに実際に記録されているもの

これらは私自身がリバースエンジニアリングしたものではありません。Cyrill Künzi氏が[プロトコルを解析](https://kuenzi.dev/toothbrush/)し、mbirth氏が[全バイトをマッピング](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html)し、二人で以下のすべてを突き止めました。あなたのブラシヘッドのNTAG213が保持している情報は次の通り：

- **ブラシヘッドのタイプとカラー** --ページ`0x1F`の1バイトで、モデル（Premium All-in-One、Gum Care、DiamondCleanなど）とカラーを識別する（[mbirth氏のメモリマップ](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html)には22の既知タイプが掲載されている）
- **目標寿命** --`0x21`に、通常は`0x5460` = 21,600秒。これは2分間の磨きセッション180回分、つまり1日2回使用で3か月分
- **製造コード** --`0x21-0x23`に、製造日とラインがASCIIで記録される。例：`241206 31K`（2024年12月6日、ライン31Kで製造）。柄にも印字されている
- **累積磨き時間** --ページ`0x24`の最初の2バイトに、ヘッドが使われた合計秒数が16ビット値として保存される。`0xFFFF`（65,535秒、約18時間連続磨き）に達するとカウンターは停止する。新品のヘッドは`00:00:02:00`から始まる --最初の2バイトはゼロ（未使用）で、後の2バイトの意味は現在不明
- **最後の強度とモード** --同じく`0x24`に：Low/Med/HighとClean/White+/Gum Health/Deep Clean+
- **URL** --`philips.com/nfcbrushheadtap`を指しており、汎用NFCリーダーでヘッドをタップすると開く

累積時間が目標（21,600秒）を超えると、ハンドルの黄色いLEDが点滅します。それは毛先ではなく、チップが喋っているのです。

---

## リセットしたくなる理由

3か月の交換間隔はPhilipsの推奨であって、毛先の摩耗の科学的測定ではありません。チップは秒を数えるのであって、毛先のほつれを数えるわけではありません。カウントダウンタイマーに従うのではなく、自分の毛先を見て自分で判断したい--そう思うなら、カウンターのリセットがそれを可能にします。

複数のヘッド（旅行用と自宅用など）をローテーションして自分で管理したい場合にもリセットは役立ちます。

---

## パスワードの仕組み

NTAG213はパスワード保護されています。すべてのブラシヘッドにはユニークな4バイトのパスワードがあります。歯ブラシのハンドルは、タグに書き込むたびにそのパスワードで認証します。

パスワードは2つの入力から計算されます：タグの7バイトUIDと、タグに保存されている（そして柄に印字されている）製造コードです。[Aaron Christophel氏](https://gist.github.com/atc1441/41af75048e4c22af1f5f0d4c1d94bb56)が、Cyrill Künzi氏が当初ソフトウェア無線でパスワード送信をスニッフィングした後に、Sonicareのファームウェアからアルゴリズムをリバースエンジニアリングしました。

**重要：** NTAG213は**パスワード認証に3回失敗すると永久にロックされます**。チップは永続的に読み取り専用になり--歯ブラシ自身でさえ書き込めなくなります。推測で試さないでください。

---

## NFC.cool Toolsで確認・リセットする方法

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/1-read-440w.webp" alt="NFC.cool ToolsのSonicare Reset画面。ブラシヘッドをiPhoneに当てるよう案内している"><p><strong>ヘッドを読み取る。</strong>Read NFCをタップし、ブラシヘッドをiPhoneに当てます。</p></li>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/2-stats-440w.webp" alt="使用率80%のSonicareブラシヘッド。使用済み4時間50分、残り1時間10分"><p><strong>統計を見る。</strong>ヘッドが寿命のどれだけを使ったかがわかります。</p></li>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/3-reset-440w.webp" alt="リセット後の同じブラシヘッド。使用率は0%に戻っている"><p><strong>リセットする。</strong>毛先がまだ大丈夫なら、ゼロに戻します。</p></li>
</ol>
</figure>

NFC.cool Toolsはプロセス全体を担います：タグの読み取り、パスワードの計算、統計の表示。16進コマンドも、Web計算機も、SDRも不要です。

1. iPhoneで**NFC.cool Tools**を開く
2. **Toothbrush Head Reset**を選択
3. **Read NFC**をタップし、ブラシヘッドをスマホに当てる
4. アプリが**パーセンテージゲージ**でヘッドの使用済み寿命を表示し、その下に使用済み時間と残り時間を表示
5. **Reset Timer**をタップして使用カウンターをゼロに戻すか、別のヘッドをスキャン

[iPhone](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-reset-sonicare-brush-head-nfc-ja&mt=8)と[Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-reset-sonicare-brush-head-nfc-ja)で今すぐ利用可能。

---

## リセットが実際にやっていること

リセットすると、ページ`0x24`に`00:00:02:00`を書き込んでいます--新品のブラシヘッドが出荷時に持っているのと同じ値です。最初の2バイト（使用カウンター）だけがゼロに戻されます。後の2バイトの意味は不明なので、アプリはそのまま保持します。

歯ブラシはまたゼロから数え始め、黄色いランプはさらに3か月後に戻ってきます。そのときに毛先を見て、自分で判断すればいいのです。

---

## より大きな視点：日常品の中のNFC

次の購入までカウントダウンするNFCチップ入りの歯ブラシヘッドは、まさにInternet of Shitの極致です。私はNFCが本当に役立つものだと考えて自分の仕事をその周りに築いてきましたが、使い捨てプラスチックの中に、買い替えを促すためだけに埋め込むのは……一つの選択ではあります。

同じNTAG213チップは、消費者にとって本当に役立つことにも使われています：商品認証、アクセス制御、そしてまもなくEU Digital Product Passport。これは消費者製品にNFCタグを義務付け、購入するものとその出所を確認できるようにするものです。これはNFCがあなたの*ために*使われている例で、あなたに対して使われているのではありません。

NFC.cool Toolsはこれらすべてを読み書きできます。Sonicare機能はその一例で、身の回りのタグに何が入っているかを理解し、その情報をどう扱うかを自分で決めるためのものです。

---

## さらに読む

- [Cyrill Künzi氏のオリジナルのリバースエンジニアリング解説](https://kuenzi.dev/toothbrush/) --SDRスニッフィング、パスワード抽出、Sonicare NFCプロトコルの最初の詳細分析
- [Aaron Christophel氏のパスワードジェネレーター](https://gist.github.com/atc1441/41af75048e4c22af1f5f0d4c1d94bb56) --Sonicareファームウェアから抽出されたアルゴリズム
- [mbirth氏のNTAG213メモリマップ](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html) --チップ上の各バイトの詳細なドキュメント

*Sonicareのブラシヘッドを確認したい方は？ [iPhone版NFC.cool Toolsをダウンロード](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-reset-sonicare-brush-head-nfc-ja&mt=8)、または[Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-reset-sonicare-brush-head-nfc-ja)して、あなたの歯ブラシが何を記録していたのか確認してみてください。*
