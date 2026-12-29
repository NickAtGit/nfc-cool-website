---
id: nfc-blog-022
title: "タップ、スキャン、その先へ：QRコードがURL以外に運べるもの"
date: 2024-02-17
tags: ["qr-codes", "business-cards"]
summary: "QRコードはURL専用ではありません。Wi-Fi認証情報、カレンダーイベント、位置情報、vCard、プレーンテキスト - エンコードできるものなら何でも運べます。NFC.coolのQRジェネレーターとスキャナーで何ができるか、フルメニューを解説します。"
metaTitle: "QRコードが運べるもの：URL以外の選択肢"
metaDescription: "QRコードが運べるのはURLだけではありません。Wi-Fi認証情報、連絡先、カレンダーの予定、位置情報、プレーンテキストまで、エンコードできる内容をペイロードの種類ごとに紹介し、それぞれの実用的な使いどころを解説します。"
ogTitle: "タップ、スキャン、その先へ：QRコードがURL以外に運べるもの"
ogDescription: "QRコードはWi-Fi、連絡先、カレンダー、位置情報をエンコード可能 - URLだけではない。"
image: "/assets/images/Blog/covers/tap-scan-thrive.webp"
imageAlt: "カップの並ぶ棚があるカフェで、卓上のQRコードをスキャンしているiPhone"
---
QRコードは単なるバイトの入れ物です。URLが圧倒的に最も一般的なペイロードですが、仕様はそれを気にしません - Wi-Fi認証情報、カレンダーイベント、地図のピン、連絡先カード、プレーンテキスト、アプリが解読可能な任意のカスタムペイロードをエンコードできます。

NFC.coolのQRジェネレーターはそれらすべてをカバーします。スキャンされた時に各形式が実際に何をするのか、見ていきましょう。

---

## URL

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/types-440w.webp" alt="NFC.cool ToolsのCreate QR Code。Web Link、Google Review Link、Text、Business Card、Telephone Number、Email、SMS、Location、FaceTime、Event"><p><strong>ひとつのリストに、すべての中身。</strong>リンク、Wi-Fi、連絡先、場所、予定は、どれもここから始まります。</p></li>
</ol>
</figure>

基本ケース。`https://example.com`をエンコードし、どのカメラでもスキャンすると、デバイスが開くことを提案します。過去10年のあらゆるスマホで動きます。

便利なバリエーション：短縮リンク。分析タグ満載のURLがあるなら、短縮版でQRを生成しましょう。QRコードが物理的に小さくなり（モジュール数が減る = 密度が下がる）、遠くからもスキャンしやすくなります。

---

## Wi-Fi認証情報

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/1-wifi-form-440w.webp" alt="NFC.cool ToolsのWi-Fi QRフォーム。ネットワーク名、パスワード、認証方式WPA/WPA2、非公開ネットワーク"><p><strong>ネットワークを入力。</strong>名前、パスワード、セキュリティの種類。</p></li>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/2-wifi-code-440w.webp" alt="完成したWi-Fi QRコード。タイトルはGuest WiFiで、デザイン用のQR Code Studio付き"><p><strong>コードを共有。</strong>ゲストはスキャンするだけで接続。入力は不要です。</p></li>
</ol>
</figure>

SSID、パスワード、セキュリティタイプ（WPA2、WPA3、オープン）を標準形式`WIFI:T:WPA;S:...;P:...;;`でエンコード。iOS、Android、最新のWindowsが形式を認識し、接続を提案します。

これをゲストルームの小さなカードに印刷。ルーターの裏に貼る。カフェの壁にテープで貼る。ゲストはスキャンして接続、完了 - 24文字のパスワードを入力する必要なし。

---

## カレンダーイベント

イベントを`BEGIN:VEVENT`ブロック（iCalendar形式）としてエンコード。スキャンするとデバイスのカレンダーアプリへの追加が提案され、開始時刻、終了時刻、場所、説明が揃います。

イベントポスター、カンファレンスのサイネージ、「Save the Date」カードに便利。受信者はウェブサイトでイベントを探す必要がありません - ワンタップでカレンダーに入ります。

---

## 位置情報

緯度経度を持つ`geo:`URIをエンコード。スキャンするとデフォルトの地図アプリがそのピンで開きます - iOSではApple Maps、ほとんどのAndroidではGoogle Maps。

レストラン、会場、待ち合わせ場所：チラシや招待状に小さなQRを貼れば、受信者はワンタップで道案内を得られます。

---

## vCard（連絡先）

URLの最も一般的な代替手段。完全なvCard（名前、電話、メール、組織、住所、URL、写真）をエンコードすると、デバイスは連絡先として保存することを提案します。

QR名刺はそのまま動作するのがこれです。vCard QRが特別なアプリなしであらゆるスマホで動く理由でもあります - vCardは30年の歴史を持つ標準で、OSがすでに知っています。

NFC.cool Business Cardのフローとのトレードオフ：vCard QRは更新できません。一度印刷すれば連絡先データは凍結します。後で編集できる「唯一の真実のソース」が欲しいなら、代わりにライブの名刺ページへのURLをエンコードしましょう。それが[NFC.cool Business Card](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-tap-scan-thrive-ja&mt=8)の動作で、本格的なネットワーキングには生のvCard QRよりこちらを推奨する理由です。[NFC.coolのデジタル名刺アプリでできること](/ja/business-card/)もあわせてご覧ください。

---

## プレーンテキスト

スキャン時に単に文字列を表示したい場合 - メッセージ、クーポンコード、なぞなぞ - プレーンテキストをエンコードできます。ほとんどのスキャナーアプリはそれを表示し、コピーや共有を提案します。

---

## カスタムペイロード

一部のアプリはカスタムURLスキーム（`myapp://...`）を登録し、それでエンコードされたQRコードを認識します。NFC.coolのスキャナーはそれらを尊重します - ペイロードを読み、登録されたアプリに引き渡します。iOSやAndroidがUniversal Linksで行うのと同じ方法で。

---

## スキャン側

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/scanner-440w.webp" alt="NFC.cool ToolsのQRスキャナー。印刷されたカードのコードを検出し、Finishボタンを表示"><p><strong>スキャン。</strong>カメラを向ければ、アプリが中身を読み取り、合ったアクションを提案します。</p></li>
</ol>
</figure>

NFC.coolのスキャナーは上記の任意の形式を読み、適切なアクションにルーティングします：URLはブラウザで開き、vCardは保存を提案し、Wi-Fiは接続を促し、位置情報はマップで開きます。各スキャンのローカル履歴も保持します - カンファレンスで30枚のメニューをスキャンして1つを見直したい時に便利です。

QRスタック全体 - ジェネレーターとスキャナー - は[NFC.cool Tools for iPhone](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-tap-scan-thrive-ja&mt=8)と[Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-tap-scan-thrive-ja)で利用可能です。
