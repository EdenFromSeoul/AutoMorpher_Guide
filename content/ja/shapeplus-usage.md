---
title: "ShapePlus の使い方"
slug: "shapeplus-usage"
category: "機能説明"
description: "ShapePlus が付いた衣装を導入し、Scene ビューで補正の結果と範囲を確認する方法を紹介します。"
order: 62
version: "3.7.5"
parent: "shapeplus"
headerNote: "EDEN - ShapePlus 1.1.0 対応"
---

## 使用前の準備

<span id="unity-環境の準備" class="doc-anchor-alias" data-anchor-target="1-unity-環境の準備" aria-hidden="true"></span>

### 1. Unity 環境の準備

ShapePlus は **Modular Avatar 1.16.1 以上**を導入した **Unity 2022** プロジェクトで使用できます。

<span id="shapeplus-のインストール" class="doc-anchor-alias" data-anchor-target="2-shapeplus-のインストール" aria-hidden="true"></span>

### 2. ShapePlus のインストール

別途インストールする場合は、[BOOTH のきせった商品ページ](https://booth.pm/ja/items/7721082)の商品オプション一覧の一番下から **EDEN Shape Plus** を無料でダウンロードできます。

- インストール先：<code>Asset/EDEN_LABS/EDEN_ShapePlus</code>

## ShapePlus を適用する

普段と同じように、Unity の **Hierarchy** で ShapePlus が付いた衣装をアバターの下に配置すると、対象メッシュが自動で見つかり、補正が適用されます。

- NDMF を通じて処理されるため、元のメッシュを変更せずに BlendShape が追加されます。
- Unity の編集モードでは、メッシュを変更せずに Scene ビューに補正結果が表示されます。
- Play Mode で実行するか、VRChat へのアップロード用にアバターをビルドすると、対象メッシュに補正が適用されます。

## ShapePlus の適用を確認する

<div class="doc-media-grid">
<figure>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/application-check.png" alt="Gizmos、Hierarchy で選んだ衣装、緑色のワイヤーフレームで示された補正範囲に番号を付けた Unity の画面" width="986" height="493" loading="lazy" />
  <figcaption class="doc-figure-legend">
    <span><strong>1</strong> Gizmos をオンにする</span>
    <span><strong>2</strong> Hierarchy で衣装を選択する</span>
    <span><strong>3</strong> 緑色のワイヤーフレームで補正範囲を確認する</span>
  </figcaption>
</figure>
</div>

1. **ShapePlus の補正範囲を確認します。**

   Scene ビューで **Gizmos** をオンにし、ShapePlus が付いた衣装オブジェクトか、その親を選択します。補正範囲が緑色のワイヤーフレームで表示されます。

2. **衣装のオン／オフを確認します。**

   特定のパーツにだけ ShapePlus を適用している場合は、衣装の Active を切り替え、ShapePlus の補正も一緒に切り替わるか確認します。

## コンポーネントの項目

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/component-inspector.png" alt="言語から対象 Mesh まで、1〜7 の番号を付けた ShapePlus の Inspector" width="773" height="350" style="max-width: 100%;" loading="lazy" />
</figure>

| 項目 | できること |
| --- | --- |
| <strong>1. 言語</strong> | UI の表示言語を選びます。 |
| <strong>2. 有効</strong> | ShapePlus の補正を適用するかどうかを設定します。 |
| <strong>3. プレビュー</strong> | 編集モードで ShapePlus の補正結果を表示するかどうかを設定します。 |
| <strong>4. BlendShapes</strong> | ShapePlus に追加された BlendShape の一覧を表示します。 |
| <strong>5. Shrink / Delete</strong> | BlendShape ごとに補正の適用方法を設定します。<ul><li><strong>Shrink:</strong> BlendShape を追加し、メッシュを指定した形に変形します。</li><li><strong>Delete:</strong> BlendShape の指定範囲にあるメッシュの面を削除します。</li></ul> |
| <strong>6. [ − ]</strong> | 該当する BlendShape を削除します。 |
| <strong>7. 対象 Mesh</strong> | BlendShape を適用するメッシュです。<br />対象の移動や名前の変更で接続が切れた場合は、同じメッシュを指定し直してください。 |

### Shrink と Delete の比較

<div class="doc-media-grid doc-mode-comparison">
<figure class="doc-mode-shrink">
  <figcaption>Shrink</figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/mode-shrink.png" alt="Shrink" width="794" height="227" loading="lazy" />
</figure>
<figure>
  <figcaption>Delete</figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/mode-delete.png" alt="Delete" width="794" height="227" loading="lazy" />
</figure>
</div>

## ShapePlus を適用する対象 Mesh を指定し直す

ShapePlus の **BlendShapes** で、BlendShape を適用するメッシュを指定し直せます。

Hierarchy から接続先のメッシュオブジェクトを **対象 Mesh** 欄にドラッグします。

- ShapePlus が対象 Mesh を自動で見つけられない場合も、Hierarchy のメッシュオブジェクトを対象 Mesh 欄に直接ドラッグして接続できます。
- 新しい対象を指定すると、ShapePlus に保存されたメッシュ名とパスが自動で更新されます。
- 新しい対象の頂点数が補正の作成に使ったメッシュと異なる場合、BlendShape は適用できません。
