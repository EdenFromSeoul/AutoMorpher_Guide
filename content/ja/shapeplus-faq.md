---
title: "ShapePlus Q&A"
slug: "shapeplus-faq"
category: "機能説明"
description: "ShapePlus の導入や補正の確認、対象 Mesh のエラー、補正の保存先についてのよくある質問です。"
order: 63
version: "3.7.5"
parent: "shapeplus"
headerNote: "EDEN - ShapePlus 1.1.0 対応"
---

## ShapePlus が付いた衣装を使うには、きせったも必要ですか？

ShapePlus を使うのに きせった (Kisetter) は必要ありません。無料の **EDEN - ShapePlus** をインストールすれば使用できます。導入手順と準備物は [ShapePlus の使い方](../shapeplus-usage/)をご覧ください。

衣装パッケージに同梱されていない場合は、[BOOTH のきせった商品ページ](https://booth.pm/ja/items/7721082)の商品オプション一覧の一番下から入手できます。

## 適用されたかどうかは、どうやって確認しますか？

衣装を配置して、体の形が合っているか確認します。

対象範囲を確認するには、Scene ビューの **Gizmos** をオンにし、ShapePlus が付いた衣装オブジェクトかその親を選択します。補正範囲が**緑色のワイヤーフレーム**で表示されます。

[ShapePlus の適用を確認する →](../shapeplus-usage/#shapeplus-の適用を確認する)

## 対象 Mesh が見つかりません。

保存時から体のオブジェクトの位置や名前が変わり、自動接続が切れている場合があります。

Hierarchy で衣装と同じアバターの下にある元の体のメッシュを探し、Inspector の **対象 Mesh** 欄にドラッグしてください。

## 頂点数が一致しません。

誤ったメッシュを接続している場合や、BlendShape の作成に使ったメッシュと現在のアバターのメッシュが一致しない場合に表示されます。アバターのバージョンが違う場合や体のメッシュを編集した場合にも発生します。この場合は、**衣装に ShapePlus を追加した制作者にお問い合わせください。**

## 保存済みの BlendShape はありません。

現在の ShapePlus コンポーネントには補正が保存されていません。

データが破損しているか、正しく保存されなかった可能性があります。

この場合は、衣装に ShapePlus を追加した制作者にお問い合わせください。

## BlendShape を保存できるのは SMR だけですか？

ShapePlus Studio では衣装のルートに保存できます。また、衣装ルートに GameObject を指定し、そこに ShapePlus を追加できます。

[ShapePlus Studio での保存方法 →](../shapeplus-studio/)

## Shrink と Delete を同時に使えますか？

使えます。

**Shrink** を適用する範囲と **Delete** を適用する範囲をそれぞれ ShapePlus に保存すると、ある部分の面を非表示にしながら、別の部分に BlendShape を適用できます。

## ShapePlus はどのような Unity 環境で使えますか？

ShapePlus は **Modular Avatar 1.16.1 以上**がインストールされた Unity プロジェクトで使用できます。

## ShapePlus はどう使いますか？

普段と同じように、Unity の **Hierarchy** で ShapePlus が付いた衣装をアバターの下に配置すると、対象メッシュが自動で見つかり、補正が適用されます。

- NDMF を通じて処理されるため、元のメッシュを変更せずに BlendShape が追加されます。
- Unity の編集モードでは、メッシュを変更せずに Scene ビューに補正結果が表示されます。
- Play Mode で実行するか、VRChat へのアップロード用にアバターをビルドすると、対象メッシュに補正が適用されます。

各機能の説明は [ShapePlus の使い方](../shapeplus-usage/)をご覧ください。

## ShapePlus に BlendShape を追加するには？

きせった (Kisetter) の **ShapePlus Studio** で衣装に ShapePlus を作成し、作成した BlendShape を保存できます。詳しくは下のガイドをご覧ください。

[ShapePlus Studio で補正を作成する →](../shapeplus-studio/)

## 作成した ShapePlus を共有するには？

制作者の皆さまを応援するため、**EDEN - ShapePlus** は無料で配布しています。EDEN - ShapePlus を衣装パッケージに同梱して配布できます。同梱ファイルは衣装と一緒に Unity プロジェクトへインポートしてください。

別途インストールする場合は、[BOOTH のきせった商品ページ](https://booth.pm/ja/items/7721082)の商品オプション一覧の一番下から **EDEN Shape Plus** を無料でダウンロードできます。
