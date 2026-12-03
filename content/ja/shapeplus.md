---
title: "EDEN - ShapePlus ガイド"
slug: "shapeplus"
category: "機能説明"
description: "衣装に合わせた補正を保存し、アバターの体の Mesh に適用する方法を紹介します。"
order: 61
version: "3.7.5"
---

EDEN - ShapePlus 1.1.0 対応

## ShapePlus は何をするツールですか？

**EDEN - ShapePlus** は、衣装に付ける Unity コンポーネントです。

衣装を着たときに肌がはみ出したり、体と衣装が重なったりする部分を補正できます。

**Shrink** は体の Mesh に衣装専用の BlendShape を追加し、**Delete** は指定した面を非表示にします。

補正を作るときは、きせった (Kisetter) の ShapePlus Studio を使います。補正が保存されている衣装は、アバターの下に配置して ShapePlus コンポーネントで確認できます。

[ShapePlus Studio で補正を作る →](../shapeplus-studio/)

## ShapePlus はなぜ必要ですか？

**MA Shape Changer** は、アバターの体の Mesh に入っている BlendShape を使います。体型調整用の BlendShape があっても、特定の衣装の袖や襟元に合う補正が用意されていないことがあります。

例えば、腕を前に伸ばしたときにジャケットの袖から肌がはみ出すなら、袖のすぐ内側にある肌だけを内側に移動させる補正が必要です。その補正を ShapePlus に保存してジャケットに付けておくと、適用時に対象の体の Mesh に**ジャケット専用の BlendShape** が追加されます。

コートの内側のように、着用中は常に隠れる部位が衣装からはみ出す場合は、ShapePlus でその部分の Mesh の面を削除して見えなくすることもできます。

ShapePlus は **Modular Avatar と連携するため**、ジャケットを着ているときに補正で隠した腕の部分を、ジャケットを脱いだときに再び表示できます。

## ShapePlus はどう使いますか？

<div class="guide-intro">
  <p>このガイドの手順で VRChat アバターに補正付きの衣装を着せるには、<strong>VRChat SDK</strong> と <strong>Modular Avatar</strong> も必要です。</p>
</div>

普段と同じように、Unity の **Hierarchy** で ShapePlus が付いた衣装をアバターの下に配置します。ShapePlus が対象の体の Mesh を自動で見つけ、保存されている BlendShape を追加します。Scene ビューには補正が適用されたアバターが表示されます。

補正される部位を確認するには、**Scene ビューの Gizmos** をオンにして衣装を選択します。ShapePlus が補正する体の Mesh の範囲に**緑色の輪郭線**が表示されます。

### アバターに BlendShape が自動で追加されません

衣装を選択し、Inspector の **EDEN - ShapePlus → 対象 Mesh** を確認してください。<strong>対象 Mesh が見つかりません。</strong> と表示される場合は、保存時から体のオブジェクト名や位置が変わり、自動で接続できなくなっている可能性があります。Hierarchy で**衣装と同じアバターの下にある元の体の Mesh** を見つけ、**対象 Mesh** の欄にドラッグしてください。

**頂点数が一致しません。**

誤った Mesh を接続しているか、BlendShape の作成に使った Mesh と現在のアバターの Mesh が一致しない場合に表示されます。この場合は、衣装に ShapePlus を追加した制作者にお問い合わせください。

対象が接続されていても Scene ビューに補正が表示されない場合は、**有効**と**プレビュー**が両方とも **On** になっているか確認してください。

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/inspector.png" alt="ShapePlus の Inspector にある Enable、Preview、Shrink モード、対象の Body_base Mesh" width="414" height="232" loading="lazy" />
  <figcaption>補正が保存されている衣装パーツの英語版 Inspector です。<strong>Enable</strong> は「有効」、<strong>Preview</strong> は「プレビュー」、<strong>Target Meshes</strong> は「対象 Mesh」に対応します。</figcaption>
</figure>

## コンポーネントの説明

### ボタンと設定

| 項目 | できること |
| --- | --- |
| **言語** | コンポーネントの表示言語を韓国語・日本語・英語から選びます。 |
| **有効** | このコンポーネントの補正全体をオン・オフします。アバターのビルドにもこの設定が反映されます。 |
| **プレビュー** | 編集モードの Scene ビューで補正の表示を切り替えます。保存したデータを保持したまま、補正の見た目を比較できます。 |
| **BlendShapes** | 補正の名前ごとに、モードと接続されている**対象 Mesh** を確認できます。 |
| **Shrink / Delete** | 補正の適用方法を切り替えます。Shrink には保存済みの BlendShape の変形データが必要です。 |
| **対象 Mesh** | 対象の移動や名前変更で接続が外れたとき、同じアバターの下にある元の Mesh を指定し直します。 |
| **−** | その名前の補正を一覧から削除します。見た目を一時的に比較する場合は**プレビュー**をオフにしてください。 |

### Shrink と Delete の違い

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/correction-modes-ja.png" alt="Shrink は体の表面を内側に移動し、Delete は指定した範囲の面を非表示にします" width="940" height="442" loading="lazy" />
  <figcaption>肌が見える境界では Shrink から試します。衣装で隠れる範囲には Delete を使えます。</figcaption>
</figure>

| モード | どのように変わりますか？ | 使用例 |
| --- | --- | --- |
| **Shrink** | 保存した変形を BlendShape として適用し、体の Mesh の表面を内側に移動します。 | 半袖の袖口や脇のスリットなど、姿勢によって肌が見える部位 |
| **Delete** | 体の Mesh のうち、指定した面を非表示にします。着用時に肌が見えるはずの部分まで指定すると、穴のように見えることがあります。 | 動いても厚手のコートで隠れる胴体の部分 |

### 衣装の補正や対象 Mesh が見つからないとき

衣装に ShapePlus コンポーネントが見当たらない場合は、**衣装ルート**と個別の衣装パーツの Inspector を確認してください。**Mesh別に保存**を使った補正は、該当する衣装パーツに付いています。

<strong>対象 Mesh が見つかりません。</strong> と表示される場合は、衣装と体の Mesh が Hierarchy で同じアバターの下にあるか確認してください。体のオブジェクト名や位置が変わっている場合は、Inspector の**対象 Mesh** の欄に、補正を作ったときの元の体の Mesh を指定します。

<strong>頂点数が一致しません。</strong> と表示される場合は、補正の作成に使った Mesh を接続し直してください。体の Mesh を差し替えたり、**頂点の順番**が変わったりした場合は、ShapePlus Studio で新しい Mesh 用の補正を作ります。頂点数が同じでも、順番が異なると別の位置に補正がかかることがあります。

| 症状 | 確認すること |
| --- | --- |
| コンポーネントはあるのにプレビューをオンにできません。 | 互換性のある NDMF がインストールされていて、**有効**が **On** になっているか確認します。 |
| **保存済みの BlendShape はありません。** と表示されます。 | 補正が入っていないコンポーネントです。ShapePlus Studio の**衣装に保存**または**Mesh別に保存**で補正を追加します。Mask Filter として保存した場合は、衣装の MA コンポーネントで結果を確認します。 |
| Delete をオンにすると袖口の肌が穴のように見えます。 | ShapePlus Studio の**復元ブラシ**で該当する面を復元して保存するか、肌が見える境界を Shrink で補正し直します。 |

[ShapePlus Studio で補正を作成・編集する →](../shapeplus-studio/)

## EDEN - ShapePlus はどこで入手できますか？

衣装の制作者は、EDEN - ShapePlus を**衣装パッケージに含めて配布**できます。同梱されている場合は、衣装と一緒に Unity プロジェクトにインポートしてください。

別途インストールする場合は、[BOOTH のきせった商品ページ](https://booth.pm/ja/items/7721082)下部から EDEN - ShapePlus を**無料でダウンロード**できます。
