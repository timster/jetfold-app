---
title: ほかのアプリからJetfoldを開く
weight: 14
description: ショートカット、共有メニュー、「今日」ウィジェット、集中モードフィルタ、サービス、`jetfold://`リンク
---

## ショートカット、Siri、Spotlight {#shortcuts-siri-and-spotlight}

「ショートカット」Appの **App → Jetfold** にJetfoldのアクションがあります。

| アクション | 動作 |
|---|---|
| **ノートを作成** | 受信フォルダまたは選んだフォルダにノートを作成します |
| **ノートに追加** | ノートにテキストを追記します |
| **デイリーノートに追加** | デイリーノートにテキストを追記します |
| **ノートを開く** / **今日のノートを開く** / **デイリーノートを開く** | 指定したノートを開きます |
| **ノートのテキストを取得** | ノートのMarkdownを返します |
| **ノートを検索** | 指定したすべての単語を含むノートを返します |
| **未完了のタスクを取得** | 未完了のタスクを返します（すべて、期限切れ、今日、今後） |

一部のアクションは、ショートカットを作成しなくても使えます。Siriに話しかけるか、Spotlightに次のフレーズを入力します。

- “Add to today's note in Jetfold”
- “New Jetfold note”
- “Open today's note in Jetfold”
- “Get my tasks from Jetfold”

## 「今日」ウィジェット {#today-widget}

Jetfoldの **今日** ウィジェットをデスクトップや通知センターに追加すると、ノート内の期限が近い項目を確認できます。

![デスクトップに置いた中サイズの「今日」ウィジェット。日付の横に、今日が期限の未完了のタスクと予定があります](/assets/screenshots/66-today-widget.webp)

## 集中モードフィルタ {#focus-filters}

**システム設定 → 集中モード** でJetfoldフィルタを追加すると、集中モードがオンのときにワークスペースを自動で切り替えられます。必要に応じて表示するビュー、タグ、フォルダも指定できます。

![システム設定のJetfoldの集中モードフィルタ。「ワークスペース」と「表示」が設定されています](/assets/screenshots/65-focus-filter.webp)

## 共有メニュー {#share-menu}

どのアプリの共有メニューからでもページやテキストをJetfoldに共有し、受信フォルダに保存したり、今日のノートに追記したりできます。

## サービス {#the-service}

任意のアプリでテキストを選択し、**サービス → 選択範囲から新規Jetfoldノート** を選ぶと、そのテキストが受信フォルダにノートとして保存されます。

## jetfold://リンク {#jetfold-links}

スクリプト、ブックマーク、カレンダーのイベント、ほかのアプリで`jetfold://`リンクを使うと、ノート、ビュー、検索を開けます。開いているノートへのリンクをコピーするには、**ノート → リンクをコピー** を選択します。ビューへのリンクをコピーするには、サイドバーでビューを右クリックして **リンクをコピー** を選択します。

| リンク | 動作 |
|---|---|
| `open?note=Name` | ノートを開きます。ノートは`[[wikilink]]`と同じように解決されます（名前で、`/`を含む場合はパスで）。`&heading=Tasks`を付けると見出しにカーソルを置きます。`&create=true[&text=…]`を付けると、ノートがない場合は先に作成します。`&at=N[&length=M]`を付けると、N文字目にカーソルを置き、M文字を選択します。 |
| `new?note=…&text=…` | ノートを作成します。`Name`では受信フォルダに、`folder/Name`ではそのフォルダにノートを作成します。ノートは別のウインドウで開きます。 |
| `new?…&append=true` | その名前のノートがあれば末尾に`text`を追加し、なければ作成します。 |
| `new?…&overwrite=true` | その名前のノートがあれば、確認のあとでテキストを置き換えます。なければ作成します。 |
| `new?…&silent=true` | ノートを開きません。 |
| `daily?offset=N` | 今日のノート、またはN日離れた日のデイリーノートを開きます（`-1`は昨日）。ノートがない場合はJetfoldが作成します。 |
| `daily?…&text=…` | その日のノートの末尾に`text`を追加します。 |
| `search?q=text` | `text`を入力した状態で「ノート内を検索」を開きます。 |
| `view?name=Tasks` | ビューを名前で開きます：Tasks、Agenda、または自分で作ったビュー。 |

`note`の代わりに`path`も使えます。スペースは`%20`、`#`は`%23`、`&`は`%26`、改行は`%0A`にエンコードします。

```sh
open 'jetfold://open?note=Atlas%20Launch%20Plan&heading=Tasks'
open 'jetfold://new?note=Journal/Log&append=true&silent=true&text=Ran%205k'
open 'jetfold://search?q=load%20test'
open 'jetfold://view?name=Waiting%20On'
```
