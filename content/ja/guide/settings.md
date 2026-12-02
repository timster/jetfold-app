---
title: 設定とテーマ
weight: 15
description: テーマ、フォント、保存場所
---

設定は、開いている[ワークスペース](getting-started.md#choosing-your-notes-folder)のノートフォルダに保存されるので、そのフォルダをどこで開いても同じ設定が適用されます。

## 外観 {{ "{#appearance}" }}

![「設定 → 外観」。外観の切り替えとテーマのプレビューがあり、Jetfoldが選択されています](/assets/screenshots/40-settings-general.webp)

### 外観とテーマ {{ "{#appearance-and-theme}" }}

Jetfoldには11種類のテーマが内蔵されていて、どれにもライトとダークのバージョンがあります（[すべて見る](/themes/)）。Jetfoldテーマでは、**システム設定 → 外観** で設定したアクセントカラーも使われます。

![Catppuccinテーマ（ライト）のメインウインドウ。サイドバー、ノートリスト、エディタが柔らかなラベンダーグレーでそろい、選択部分はモーブ色です](/assets/screenshots/41-theme-catppuccin.webp)

![Nordテーマ（ダーク）の同じウインドウ](/assets/screenshots/42-theme-nord.webp)

### 自分のテーマ {{ "{#your-own-theme}" }}

ワークスペースにカスタムテーマを設定するには、ノートフォルダ内の`.jetfold`フォルダに`theme.json`というファイルを追加します。このファイルでは元にする内蔵テーマを指定し、変更する色だけを書くので、色1つだけの短いファイルでもかまいません。

```json
{
  "name": "Forest",
  "base": "nord",
  "light": {
    "accent": "#2f7d4f",
    "selection": "#2f7d4f",
    "surface": "#f7f5ef",
    "sidebar": "#f7f5ef"
  },
  "dark": {
    "accent": "#7fd1a0",
    "selection": "#3f8f5f",
    "on-selection": "#ffffff"
  }
}
```

**`base`** には元にする内蔵テーマを指定します：`jetfold`、`ayu`、`catppuccin`、`dracula`、`gruvbox`、`high-contrast`、`kanagawa`、`nord`、`rose-pine`、`solarized`、`tokyo-night`。色には任意のCSSカラーを使えます。作成したテーマは **ワークスペース** として表示され、ファイルを編集するとプレビューが更新されます。ノートフォルダを開いた人は誰でもこのテーマを使えます。

#### 色

| キー | 使われる場所 |
|---|---|
| `surface` | ノート、ノートリスト、その背後のウインドウ |
| `sidebar` | サイドバーの背景（Jetfoldテーマでは透明で、システムのサイドバーが透けて見えます） |
| `bg` | 検索バーのテキストフィールド |
| `text`, `muted` | テキストと、控えめなテキスト（プレビュー、日付、件数、Markdownの記号） |
| `border` | カラムの区切り線、表の罫線、引用のバー、水平線 |
| `hover` | ポインタを置いたときの検索バーのボタン |
| `accent`, `accent-text`, `on-accent` | アクセントカラー、リンクとアクセントカラーのテキスト、アクセントカラーの上のテキスト |
| `accent-soft` | 淡いアクセントカラーの背景：`#tags`、`@dates`、選択した表のセル |
| `selection`, `on-selection` | 選択した行（サイドバー、ノートリスト、パレット）と、その上のテキスト |
| `selection-blur` | ウインドウの別の場所で入力しているときの選択した行と、選択したテキスト |
| `highlight-bg` | `==highlights==` |
| `code-bg` | コード、コードブロック、表の見出し |
| `find-match`, `find-current` | ノート内の検索結果と、現在の検索結果 |
| `danger` | エラー、削除 |
| `warn`, `warn-soft` | 警告と、「ディスク上で変更されました」のバー |
| `git-added`, `git-modified`, `git-removed` | gitの文字、フォルダのドット、変更行の印 |
| `syn-keyword`, `syn-string`, `syn-comment`, `syn-number`, `syn-function`, `syn-type`, `syn-property` | コードの色分け |

## ノート {{ "{#notes}" }}

**ノート** の設定では、[デイリーノートのパス](daily-notes-and-inbox.md#where-daily-notes-are-saved)、[デイリーノートのテンプレート](daily-notes-and-inbox.md#a-template-for-daily-notes)、[テンプレートフォルダ](daily-notes-and-inbox.md#templates)、[受信フォルダ](daily-notes-and-inbox.md#the-inbox)、[画像のパス](images.md#where-images-are-saved)を設定できます。

### 画像やPDF内のテキストを検索 {{ "{#find-text-in-images-and-pdfs}" }}

デフォルトでオンになっています。文字の認識はMac上で行われます。[画像やPDF内のテキスト](images.md#text-in-images-and-pdfs)を参照してください。

### 削除したノート {{ "{#deleted-notes}" }}

**ゴミ箱フォルダ** を選ぶと、削除したノートはノートフォルダ内の`.trash`フォルダに保存され、同期サービスで同期されます。
