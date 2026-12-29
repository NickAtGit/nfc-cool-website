---
id: nfc-blog-025
title: "iPhoneでの3Dスキャン：フォトグラメトリーとLiDARでポケットに収まる"
date: 2024-02-21
tags: ["guides", "iphone"]
summary: "NFC.cool ToolsはAppleのObject Capture APIを使ってiPhoneを3Dスキャナーに変えます。フォトグラメトリーとLiDARで、.stl、.obj、.usdzにエクスポート可能なモデルを生成 - 3Dプリント、AR、あらゆるモデリングパイプラインに対応。"
metaTitle: "NFC.cool ToolsでiPhone 3Dスキャン"
metaDescription: "NFC.cool Toolsの3Dスキャナーの仕組み - フォトグラメトリー、LiDAR、AppleのObject Capture API。3DプリントとAR向けに.stl、.obj、.ply、.usdzにエクスポート。"
ogTitle: "iPhoneでの3Dスキャン：フォトグラメトリーとLiDARでポケットに収まる"
ogDescription: "NFC.cool Toolsの3Dスキャナーの仕組み - フォトグラメトリー、LiDAR、.stl、.obj、.usdzへのエクスポート。"
image: "/assets/images/Blog/covers/3d-scan-feature.webp"
imageAlt: "丸い台に置かれたレトロなラジオと、その3Dスキャン結果を表示したiPhone"
---
数年前まで、3Dスキャンといえば電子レンジサイズの専用スキャナーと、ハードウェアより高価なソフトウェアが必要でした。今ではLiDARセンサー搭載のiPhoneとAppleのObject Capture APIで、わずかな写真から実用的な3Dモデルを生成できます。

NFC.cool Toolsの**3Dスキャン**機能は、そのパイプラインをポケットに収まるワークフローに包んでいます。

---

## 実際に起きていること

2つの技術が連携します：

- **フォトグラメトリー** - アプリが物体を様々な角度から数十枚の写真で撮影します。フォトグラメトリーエンジン（iOSではAppleのObject Capture API）が写真間で一致する特徴を見つけ、それらを3Dメッシュに三角測量します。
- **LiDAR** - LiDARセンサー搭載のiPhone（iPhone 12以降のProモデル）では、各フレームがセンサーからの深度測定で補強されます。これは2つの点でメッシュを大きく改善します：スケールが正確になる（モデルが実物大）、明確な視覚的特徴のない表面（白い壁、光沢のあるカーブ）でも使えるジオメトリが得られる - フォトグラメトリー単独では失敗するところでも。

どちらのステップも考える必要はありません - アプリが撮影を案内し、再構築はオンデバイスで実行されます。

---

## 良いスキャンを撮るコツ

実践的なルールをいくつか：

- **物体の周りをゆっくり移動する。** アプリは大まかに連続したカバレッジを期待します。一方の側から反対側へジャンプせず、周りを歩きましょう。
- **物体をフレーム内に保つ。** 物体の周りに一定のマージンがあれば問題ありませんが、端で切れるとデータが失われます。
- **均一な照明。** 強い影はフォトグラメトリー段階を混乱させます。拡散光（青空、ソフトボックス、室内の自然光）が最もクリーンなメッシュを生みます。
- **テクスチャのある物体は特徴のない物体よりよくスキャンされる。** 柄入りのマグカップはほぼ完璧にスキャンされます。磨かれた金属球は本当に難しい。LiDARは後者を助けますが、完全には救えません。
- **各角度で一瞬静止する。** モーションブラーがディテールを食います。

スキャン全体は20〜40秒の歩行、その後30〜60秒の処理。

<figure class="phone-figure" data-layout="stage">
<figcaption>物体を3Dでスキャンする</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/1-scan-object-440w.webp" alt="NFC.cool Toolsの3Dタブ。Scan ObjectとScan Room"><p><strong>Scan Object。</strong>3Dタブの、Scan Roomの隣にあります。</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/2-walk-around-440w.webp" alt="物体のキャプチャ画面。枠の中のポータブルラジオと、周りを歩く間は物体全体を枠に収めるようにという案内"><p><strong>周りを歩く。</strong>物体を枠に収めたまま、ゆっくり一周します。</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/3-building-440w.webp" alt="62%の進捗リング。Building your 3D model"><p><strong>生成を待つ。</strong>モデルはiPhone上で作られます。その間はアプリを開いたままに。</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/4-model-440w.webp" alt="完成したモデル。Vintage Radioとして保存されている"><p><strong>あなたのモデル。</strong>ほかのモデルと一緒に保存され、表示や書き出しができます。</p></li>
</ol>
</figure>

---

## エクスポート形式

NFC.cool Toolsは下流で実際に必要な形式にエクスポートします：

- **.stl** - 3Dプリンター。Bambu Studio、Cura、PrusaSlicerなどのスライサーはすべて受け付けます。
- **.obj** - 汎用3D形式。Blender、Cinema 4D、Unity、Unreal、ほぼあらゆるモデリングツールにインポート可能。
- **.ply** - 頂点カラーを保持するメッシュ形式 - UVマップされたマテリアルよりテクスチャが重要な場合に便利。
- **.usdz** - AppleのAR形式。Quick Look、AR Quick Lookにドロップ、またはRealityKitで使用。
- **.abc**（Alembic） - アニメーションパイプライン用。
- **.usd** - Universal Scene Description、最新のほとんどのDCCツールがサポート。

モデルは同じです。形式は単に、どの下流ツールが消費できるかを決めるだけです。

---

## 結果でできること

ユーザーから見た最も面白い応用例：

- **一点物のレプリカを3Dプリント。** 拾った物体をスキャンし、スライスし、プリント。
- **実世界アセットの記録。** 遺品整理の記録、博物館のカタログ作成、「おばあちゃんの花瓶って実際どんな形だっけ」。
- **ARで共有。** iPhoneユーザーに.usdzを送る - 相手がタップするとAR Quick Lookで物体がリビングに浮かんで見える。
- **ゲームエンジンへ。** Unityのシーンに実世界の小道具を、3Dアーティストなしで90秒でモデリング。

---

## 動作する場合と動作しない場合

フォトグラメトリーとLiDARが得意なもの：
- 固体で不透明な物体
- テクスチャや模様のある表面
- 静止した被写体（スキャン中に動かないもの）

苦戦するもの：
- 透明または屈折する物体（ガラス、水、レンズ）
- 高反射の金属
- 非常に細い特徴（ケーブル、ワイヤー、髪）
- 動くもの

得意分野では結果は本当に実用的です - おもちゃではありません。それ以外はBlenderでメッシュをクリーンアップするか、限界を受け入れるかになります。

3DスキャンはNFC.cool Tools for iPhoneの一部です：[App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-3d-scan-feature-ja&mt=8)。AppleのObject CaptureはLiDARセンサーを必要とするため、iPhone Proモデル（iPhone 12 Pro以降）とiPad Pro（2020年以降）で動作します。
