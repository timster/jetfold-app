---
title: リンクとWikiリンク
weight: 6
description: ノート間のリンク、埋め込み、バックリンク
---

## Wikiリンク {{ "{#wikilinks}" }}

ノートにリンクするには、ノートの名前を二重の角かっこで囲みます。

```markdown
See [[Project Plan]] for the details.
```

角かっこは非表示になるので、「See Project Plan for the details.」と表示されます。リンクを **⌘クリック** するとノートが開きます。

| 入力 | リンク先 | 表示 |
|---|---|---|
| `[[Project Plan]]` | 「Project Plan」という名前のノート | Project Plan |
| `[[Project Plan\|the plan]]` | 「Project Plan」という名前のノート | the plan |
| `[[work/Project Plan]]` | `work`フォルダ内の`Project Plan` | work/Project Plan |
| `[[Project Plan#Budget]]` | Project Planの「Budget」見出し | Project Plan#Budget |
| `[[#Budget]]` | **同じ**ノート内の「Budget」見出し | #Budget |

### 自動補完 {{ "{#autocomplete}" }}

`[[`と入力するとノートを選べます。ノート名のあとに`#`と入力すると見出しを選べます。

![\[\[Orと入力したあとのWikiリンクの自動補完。Orbital MechanicsまたはOrという名前の新規ノートを提案しています](/assets/screenshots/21-wikilink-autocomplete.webp)

### リンク先のノートをプレビューする {{ "{#previewing-a-linked-note}" }}

リンクにポインタを置くと、編集中のノートから離れずにリンク先のノートをプレビューできます。

![ポインタを置いたWikiリンクの横に表示された、リンク先のノートのプレビュー](/assets/screenshots/20-link-preview.webp)

### ノートを埋め込む {{ "{#embedding-a-note}" }}

別のノートを現在のノートの中に表示するには、Wikiリンクの前に`!`を付けて単独の行に置きます。リンクに見出しが含まれている場合は、そのセクションだけが表示されます。

```markdown
![[Q3 Plan]]
![[Q3 Plan#Budget]]
```

![ミーティングノートに、「Q3 Plan › Budget」という見出しのボックスでQ3 PlanのBudgetセクションを埋め込んだ状態](/assets/screenshots/51-embed.webp)

### まだ存在しないノートへのリンク {{ "{#links-to-notes-that-dont-exist-yet}" }}

存在しないノートへのリンクを開くと、Jetfoldがそのノートを作成します。

### ノートの名前変更や移動に合わせてリンクを更新する {{ "{#updating-links-when-you-rename-or-move-notes}" }}

Jetfoldでノートやフォルダの名前を変更したり移動したりすると、それを指すリンクがすべて更新されます。

### ノートの一部を切り出す {{ "{#extracting-part-of-a-note}" }}

セクションが大きくなりすぎたら、選択して **ノート → 選択範囲を新規ノートに切り出す** を選びます。Jetfoldはテキストを新しいノートに移動し、元の場所に新しいノートへのリンクを置きます。

## バックリンク {{ "{#backlinks}" }}

[ノート情報](finding.md#note-info)（**ⓘ**、または⌥⌘O）の **バックリンク** タブには、現在のノートにリンクしているノートが、リンクの前後のテキストとともに表示されます。

![バックリンクタブを開いたノート情報。リンクしている2つのノートが抜粋とともに表示されています](/assets/screenshots/22-backlinks.webp)

## Webリンク {{ "{#web-links}" }}

`[Jetfold](https://example.com)`のような標準のMarkdownリンクも使えます。**⌥⌘K**（リンクしてタイトルを入力）を押すと、URLからページのタイトルを入れたリンクを作成できます。

## Jetfoldの外からのリンク {{ "{#links-from-outside-jetfold}" }}

**ノート → リンクをコピー** を選ぶと、ほかのアプリからノートを開ける`jetfold://`リンクがコピーされます。[ほかのアプリからJetfoldを開く](url-scheme.md)を参照してください。
