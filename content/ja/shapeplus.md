---
title: "ShapePlus とは？"
slug: "shapeplus"
category: "機能説明"
description: "衣装に合わせて補正し、アバターに新しい形状を追加できる EDEN - ShapePlus の機能を紹介します。"
order: 61
version: "3.7.5"
headerNote: "EDEN - ShapePlus 1.1.0 対応"
---

## ShapePlus は何をするツールですか？

**EDEN - ShapePlus** は、着用時に肌が衣装を突き抜けたり、衣装と体が重なったりする部分を補正するために、衣装に付けて使う Unity ツールです。

衣装に ShapePlus を追加すると、アバターになかった **BlendShape** を追加したり、指定した面を非表示にしたりできます。

## ShapePlus はなぜ必要ですか？

### 1. 衣装専用の BlendShape を作成できます。

衣装の制作時には、体が衣装を突き抜けないように、アバターにある BlendShape で不要な部分を隠します。

既存の BlendShape だけを使う場合、衣装に合う BlendShape がなければ、思いどおりの形に補正するのが難しくなります。

ShapePlus を使って衣装に BlendShape の情報を保存すると、衣装に合わせた BlendShape をアバターに追加して、体が衣装を突き抜けるのを防げます。

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>適用前</strong></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-before.png" alt="適用前" width="471" height="390" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>適用後</strong><span>アバターの右太ももだけに収縮を適用</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-after.png" alt="適用後 アバターの右太ももだけに収縮を適用" width="471" height="390" loading="lazy" />
</figure>
</div>

### 2. Modular Avatar と連携できます。

ShapePlus は **Modular Avatar と連携するため**、衣装のパーツごとに ShapePlus を付けて、各パーツのオン・オフに合わせて BlendShape を適用できます。

衣装をオフにすると、その衣装の下で隠れていた体の部分が再び表示されるようにできます。

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>衣装 ON</strong><span>衣装に合わせて腕を収縮</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-on.png" alt="衣装 ON 衣装に合わせて腕を収縮" width="471" height="231" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>衣装 OFF</strong><span>腕が再び表示される</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-off.png" alt="衣装 OFF 腕が再び表示される" width="471" height="231" loading="lazy" />
</figure>
</div>

### 3. BlendShape の追加に加えて、指定した部分を削除できます。

Shrink を適用してもその部分が衣装を突き抜ける場合は、ShapePlus を **Delete** モードに切り替え、該当する面を削除して非表示にできます。

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Delete 適用前</strong><span>元の状態</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-before.png" alt="Delete 適用前 元の状態" width="471" height="224" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>Delete 適用後</strong><span>指定した面を削除</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-after.png" alt="Delete 適用後 指定した面を削除" width="471" height="224" loading="lazy" />
</figure>
</div>

### 4. アバターになかった BlendShape を追加できます。

Shrink 用の BlendShape に加えて、新しい表情やヒールに合う足の形など、衣装の形やギミックに合わせた BlendShape も追加できます。

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>適用前</strong><span>元の足の形</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-before.png" alt="適用前 元の足の形" width="471" height="428" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>適用後</strong><span>ShapePlus で Heel BlendShape を追加</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-after.png" alt="適用後 ShapePlus で Heel BlendShape を追加" width="471" height="428" loading="lazy" />
</figure>
</div>

## ShapePlus はどのような Unity 環境で使えますか？

ShapePlus は **Modular Avatar 1.16.1 以上**がインストールされた Unity プロジェクトで使用できます。

## ShapePlus が付いた衣装を使うには、きせった (Kisetter) も必要ですか？

ShapePlus を使うのに きせった (Kisetter) は必要ありません。

## ShapePlus はどう使いますか？

普段と同じように、ShapePlus が付いた衣装をアバターの下に配置すると、自動で適用されます。

## ShapePlus に BlendShape を追加するには？

きせった (Kisetter) の **ShapePlus Studio** で衣装に ShapePlus を作成し、保存できます。

[ShapePlus Studio の使い方 →](../shapeplus-studio/)

## 作成した ShapePlus を共有するには？

制作者の皆さまを応援するため、**EDEN - ShapePlus** は無料で配布しています。

EDEN - ShapePlus を衣装パッケージに同梱して配布できます。また、[BOOTH のきせった商品ページ](https://booth.pm/ja/items/7721082)の商品オプション一覧の一番下から **EDEN Shape Plus** を無料でダウンロードできます。
