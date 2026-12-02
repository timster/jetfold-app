---
title: 画像と添付ファイル
weight: 9
description: 画像やファイルの追加と整理
---

Jetfoldはノートの中に画像を表示します。PDFやスプレッドシートなどのほかのファイルは、クリックして開けるカードとして表示されます。

![見出しの下に庭のレイアウト図が表示された「Garden Redesign」ノート](/assets/screenshots/34-garden-image.webp)

## 画像を追加する {#adding-images}

画像をノートにドラッグまたはペーストすると、Jetfoldは画像を画像フォルダ（下記を参照）にコピーしてそのコピーにリンクし、元のファイルは変更しません。画像がすでにノートフォルダ内にある場合は、その場所のままリンクします。

### iPhoneやiPadから {#from-your-iphone-or-ipad}

ノート内、またはキャンバスの何もない場所を右クリックし、iPhoneやiPadの名前の下にある **写真を撮る**、**書類をスキャン**、**スケッチを追加** のいずれかを選択します。写真、スキャン、スケッチはクリックした位置に挿入されます。

![ノート内の右クリックメニュー。iPhoneの名前の下に「写真を撮る」「書類をスキャン」「スケッチを追加」があります](/assets/screenshots/62-insert-from-iphone.webp)

iPhoneやiPadが近くにあり、Macと同じApple Accountでサインインしている必要があります。

### 手で書く {#by-hand}

標準のMarkdownの画像リンクを手で書くこともできます。`/`で始まるパスは、ノートフォルダの最上位からの相対パスです。スペースを含むパスは`< >`で囲みます。

```markdown
![A description](</.assets/My Screenshot.png>)
```

## 画像の保存場所 {#where-images-are-saved}

デフォルトでは、Jetfoldは画像を元のファイル名のまま、ノートフォルダの最上位にある非表示の`.assets`フォルダに保存します。保存場所を変更するには、**設定 → ノート → 画像のパス** を設定します。これはテンプレートになっていて、波かっこ（`{curly braces}`）で書いたプレースホルダをJetfoldが置き換えます。

| プレースホルダ | 置き換え後 |
|---|---|
| `{original}` または `{name}` | 画像の元のファイル名 |
| `{note}` | 画像をドロップしたノートのタイトル |
| `{uuid}` | ランダムな一意のID |
| 任意の日付コード（例：`{YYYY-MM-DD}`） | 現在の日付。時刻のコード`HH`、`mm`、`ss`も使えます |

たとえば`.assets/{note}/{original}`ではノートごとに別のフォルダに、`media/{YYYY}/{uuid}`では年ごとのフォルダに画像が保存されます。

## ほかのファイル {#other-files}

画像以外のファイルをノートにドロップすると、Jetfoldはプレビュー付きのカードとして追加します。カードを **⌘クリック** すると、Finderでファイルが表示されます。

![ノート内の3つの添付ファイルカード。HTMLページ、Pythonスクリプト、PDFで、種類、サイズ、サムネールが表示されています](/assets/screenshots/58-attachments.webp)

Markdownファイルの中では、カードは単独の行に置かれた普通のリンクなので、ほかのMarkdownアプリでは普通のリンクとして表示されます。

```markdown
[Report.pdf](</.assets/Report.pdf>)
```

## 画像やPDF内のテキスト {#text-in-images-and-pdfs}

Jetfoldは、ホワイトボードの写真、レシート、iPhoneでスキャンしたページなど、画像やPDFの中の文字を認識します。そのため、[ノート内を検索](finding.md#search-in-notes-f)でそれらのノートを見つけられます。文字認識はすべてMac上で行われます。

![画像の中から見つかった結果を表示した「ノート内を検索」](/assets/screenshots/63-search-image-text.webp)

画像やPDFを右クリックして **画像からテキストをコピー** を選ぶと、テキストがクリップボードにコピーされます。

![ノート内の画像の右クリックメニュー。一番上に「画像からテキストをコピー」があります](/assets/screenshots/64-copy-text-from-image.webp)

## 未使用の添付ファイル {#unused-attachments}

ノートを削除しても、Jetfoldはそのノートで使っていた画像やファイルを削除しません。**ファイル → 未使用の添付ファイルを検索…** を選択すると、どのノートでも使われていない添付ファイルが表示されるので、整理できます。

![未使用の添付ファイルのシート。3つの画像と1つのPDFがサムネール、サイズ、日付とともに表示され、2つにチェックが付いています](/assets/screenshots/59-unused-attachments.webp)
