---
title: 書式
weight: 5
description: 見出し、リスト、表、数式など
---

このページでは、ノートに書けるMarkdownと、Jetfoldでの表示を紹介します。どれも手で入力できるほか、[フォーマットメニュー](writing.md#the-format-menu)や[スラッシュメニュー](writing.md#the-slash-menu)からも使えます。

## 見出し {{ "{#headings}" }}

行頭に1〜6個の`#`とスペースを入力します。

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## 強調 {{ "{#emphasis}" }}

| 入力 | 表示 |
|---|---|
| `**bold**` または `__bold__` | **bold** |
| `*italic*` または `_italic_` | *italic* |
| `***bold italic***` | ***bold italic*** |
| `~~strikethrough~~` | ~~strikethrough~~ |
| `==highlight==` | テーマの色でハイライトされたテキスト |
| `` `inline code` `` | 等幅フォントの`inline code` |

## リスト {{ "{#lists}" }}

箇条書きは行頭に`- `、番号付きリストは`1. `を入力します。**Tab** または **⇧Tab** でインデントを変更できます。

**⌥↑** または **⌥↓** を押すと、リスト項目をサブ項目ごと上下に移動できます。

## タスク {{ "{#tasks}" }}

タスクは行頭に`- [ ] `、完了したタスクは`- [x] `を入力します。**⌘.** を押すと完了にできます。

すべてのノートのタスクは[タスクビュー](views-and-tags.md#tasks-and-agenda)に表示されます。タスクに期限を付けるには、[@日付](finding.md#dates-and-the-agenda)を追加します。

## 引用 {{ "{#quotes}" }}

行頭に`> `を入力します。

```markdown
> The best way to have a good idea
> is to have lots of ideas.
```

## コールアウト {{ "{#callouts}" }}

コールアウトは、角かっこで囲んだ種類で始まる引用です。Jetfoldでは、アイコン付きの色の付いたボックスとして表示されます。

```markdown
> [!warning] Mind the gap
> The platform is narrow here.
```

![note、tip、warning、cautionのコールアウトを順に並べたもの](/assets/screenshots/45-callouts.webp)

主な種類は`note`、`tip`、`important`、`warning`、`caution`です。コールアウトはプレーンなMarkdownなので、ほかのアプリでは普通の引用として表示されます。

## 水平線 {{ "{#horizontal-rules}" }}

`---`だけの行は、水平の区切り線として表示されます。

## リンク {{ "{#links}" }}

`[text](https://example.com)`は「text」というラベルのリンクとして表示されます。リンクを **⌘クリック** すると開きます。

- **Webアドレスをペースト**すると、ページのタイトルを表示するリンクが挿入されます。
- **選択したテキストの上にURLをペースト**すると、そのテキストがURLへのリンクになります。

ノート間のリンクには、たいてい[Wikiリンク](links.md)のほうが便利です。

## コード {{ "{#code}" }}

インラインコードはテキストをバッククォートで囲みます：`` `npm install` ``。コードブロックは、バッククォート3つの行2つでコードを挟みます。言語名を付けると構文が色分けされます。

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

![「Git Cheatsheet」。構文が色分けされ、小さな言語ラベルが付いたコードブロック](/assets/screenshots/14-code-blocks.webp)

## 表 {{ "{#tables}" }}

JetfoldはMarkdownの表を、その場で編集できるグリッドとして表示します。

```markdown
| Fruit  | Color  | Price |
|--------|--------|------:|
| Apple  | Red    | 1.20  |
| Banana | Yellow | 0.50  |
```

行や列の端にポインタを置くとグリップが表示され、並べ替え、配置、削除、移動ができます。ファイルには普通のMarkdownの表が保存されます。

![「Sourdough」のレシピ。材料の表が表示され、数値は右揃えで、その下に番号付きの手順があります](/assets/screenshots/15-table.webp)

## 数式 {{ "{#math}" }}

LaTeXの数式をドル記号で囲みます。行内の数式には`$E = mc^2$`、ブロックには`$$`の行を使います。

```markdown
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

「$5 and $10」のような普通の金額はプレーンテキストのままです。

![「Statistics Basics」。文中のインライン数式と、その下の独立した数式](/assets/screenshots/16-math.webp)

## ダイアグラム {{ "{#diagrams}" }}

Jetfoldは`mermaid`言語のコードブロックをダイアグラムとして描画します。フローチャート、シーケンス図、タイムライン、円グラフなどをテキストで書けます。

````markdown
```mermaid
flowchart LR
  Idea --> Draft --> Review{Good?}
  Review -- yes --> Publish
  Review -- no --> Draft
```
````

![mermaidブロックから描画したフローチャートと、その横で編集中の同じブロックと下のプレビュー](/assets/screenshots/55-diagram.webp)

すべてのダイアグラムの種類は、[Mermaidのドキュメント](https://mermaid.js.org/intro/)を参照してください。

### ダイアグラムのアイコン {{ "{#icons-in-diagrams}" }}

フローチャートと状態遷移図では、[Font Awesome Free](https://fontawesome.com/search?ic=free-collection)のアイコンを表示できます。ラベルに`fa:fa-`とアイコン名を入力すると、テキストの横にアイコンが表示されます。フローチャートでは、アイコンをノード全体として使うこともできます。ノードにラベルを付け、次の行で`icon`を設定します。

````markdown
```mermaid
flowchart LR
  db[fa:fa-database Orders] --> team
  team["Support"]
  team@{ icon: "fa:address-book" }
```
````

アイコンをノードにする場合は、名前から`fa-`を省きます。アウトラインのアイコンには`fa:`の代わりに`far:`を、`fab:fa-github`のようなブランドロゴには`fab:`を使います。シーケンス図にはアイコンは表示されません。

## 画像 {{ "{#images}" }}

Jetfoldは`![description](path/to/image.png)`をノート内の画像として表示します。画像を追加するには、ドロップするかペーストします。[画像](images.md)を参照してください。

## 脚注 {{ "{#footnotes}" }}

脚注を入れたい場所に`[^1]`を置き、`[^1]:`で始まる行に脚注を書きます。通常はノートの末尾に書きます。脚注番号にポインタを置くと内容を読めます。

```markdown
Plain text lasts[^1] and reads well everywhere.

[^1]: Text files from the 1970s still open today.
```

## コメント {{ "{#comments}" }}

`<!-- like this -->`の中のテキストはファイルには残りますが、書き出しでは非表示になります。**⌘/** を押すと、選択範囲または現在の行をコメントアウトできます。

## プロパティ {{ "{#properties}" }}

ノートの先頭には、2つの`---`行で挟んだYAMLでプロパティを書けます。多くのMarkdownツールで使われている形式です。Jetfoldはプロパティをノート上部のパネルとして表示します。

```markdown
---
status: draft
tags: [work, q3]
due: 2026-10-20
---
```

![プロパティパネルとして表示されたフロントマター。status、チップ表示のtags、aliases、期日](/assets/screenshots/50-front-matter.webp)

## 書式のチートシート {{ "{#a-formatting-cheat-sheet}" }}

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ~~strike~~  ==highlight==  `code`

- bullet
    - nested bullet
1. numbered
- [ ] task @2026-10-10
- [x] done task

> quote

> [!tip] Callout title
> callout text

[link](https://example.com)   [[Wikilink]]   #tag   ![image](</.assets/photo.png>)

| A | B |
|---|---|
| 1 | 2 |

footnote[^1]

[^1]: the footnote

$inline math$

$$
display math
$$

---
```
