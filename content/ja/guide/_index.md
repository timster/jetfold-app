---
title: Jetfoldガイド
description: Jetfoldの使い方。

cards:
  - title: はじめに
    text: フォルダを選んで最初のノートを書く
    url: /guide/getting-started/
  - title: フォルダとノート
    text: フォルダ、ノートリスト、ノートウィンドウ
    url: /guide/organizing-notes/
  - title: ビューとタグ
    text: タスク、アジェンダ、独自のビュー、タグ
    url: /guide/views-and-tags/
  - title: 書く
    text: ライブプレビューエディタ、選択、検索
    url: /guide/writing/
  - title: 書式設定
    text: 見出し、リスト、表、数式など
    url: /guide/formatting/
  - title: リンクとウィキリンク
    text: ノート間のリンク、埋め込み、バックリンク
    url: /guide/links/
  - title: 探す
    text: パレット、検索、タグ、日付、ノート情報
    url: /guide/finding/
  - title: デイリーノート、テンプレート、インボックス
    text: カレンダー、テンプレート、キャプチャ
    url: /guide/daily-notes-and-inbox/
  - title: 画像と添付ファイル
    text: 画像やファイルの追加と整理
    url: /guide/images/
  - title: キャンバス
    text: アイデアをボード上に広げる
    url: /guide/canvas/
  - title: Git連携
    text: ステータス、変更行、履歴、コミット
    url: /guide/git/
  - title: エクスポート
    text: HTML、PDF、EPUB、TextBundle、プレーンテキスト
    url: /guide/exporting/
  - title: プレゼンテーション
    text: ノートをフルスクリーンのスライドとして表示
    url: /guide/presenting/
  - title: 他のアプリからJetfoldを開く
    text: ショートカット、共有メニュー、今日のウィジェット、集中モードフィルタ、サービス、jetfold://リンク
    url: /guide/url-scheme/
  - title: 設定とテーマ
    text: テーマ、フォント、保存場所
    url: /guide/settings/
  - title: キーボードショートカット
    text: Jetfoldのすべてのキーボードショートカット
    url: /guide/shortcuts/
---

Jetfoldは、プレーンなMarkdownファイルのフォルダをそのまま扱う、高速なmacOSネイティブのノートアプリです。

ノートがデータベースやクラウドサービスに閉じ込められることはありません。ノートは普通の`.md`や`.txt`ファイルなので、ほかのエディタで開いたり、好きなサービスで同期したり、gitリポジトリで管理したりできます。

![3カラムレイアウトのメインウインドウ。ビュー、フォルダ、カレンダーのあるサイドバー、Projectsフォルダのノート、画像とタスクリストとタグを含む「Garden Redesign」ノート](/assets/screenshots/01-main-window.webp)

## 目次 {{ "{#contents}" }}

{{< cards cols=2 >}}

## Jetfoldの考え方 {{ "{#the-ideas-behind-jetfold}" }}

- **ファイルはあなたのものです。** Jetfoldはフォルダ内のMarkdownファイルを、入力したとおりに読み書きします。書式を書き換えたり、隠しメタデータを加えたり、ファイル形式を変えたりすることはありません。
- **見たままが書いたままです。** エディタは読んでいるあいだMarkdownの記号を隠し、カーソルが入るとすぐにまた表示します。ノートは仕上がった見た目のまま、簡単に編集できます。
- **使わないものはオフにできます。** タスク、予定、タグ、カレンダー、ビューは非表示にできます。すべてオフにすると、フォルダ、ノート、エディタだけが表示されます。
- **どの操作もキー1つで。** ほとんどの操作はショートカット付きでメニューにあり、どれもコマンドパレット（⌘P）から実行できます。
