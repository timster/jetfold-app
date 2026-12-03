---
title: 機能
layout: features
description: "Jetfoldでできること：ライブプレビュー付きのMarkdownエディタ、ノート間のリンク、タスクとアジェンダ、キャンバス、Gitの履歴、書き出しなど。"
heading: すべてそろっています
intro: |
  Jetfoldには、書く、つなぐ、探す、計画するための道具がそろっています。  
  ノートはMac上のプレーンテキストのままです。
closing: 実際に試してみてください

sections:
  - id: writing
    title: 書く
    text: 書きながら書式が見え、その下のファイルはプレーンなMarkdownのままです。
    items:
      - その場で編集できる表
      - コールアウト、脚注、数式
      - コードのシンタックスハイライト
      - テキストから描く図
      - ブロックを挿入するスラッシュメニュー
      - 複数カーソルと正規表現での検索
      - 内蔵の計算機
      - ドラッグでサイズを変えられる画像
      - Vimモードと行番号
      - 集中モード
    guide: { text: ガイドの「書く」, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: 材料の表と番号付きの手順があるレシピ, caption: 表をその場で編集できます。 }
      - { src: screenshots/45-callouts.webp, alt: "ノート、ヒント、警告、注意のコールアウト", caption: コールアウト }
      - { src: screenshots/48-slash-menu.webp, alt: "テキスト、リスト、コールアウト、ブロック、挿入、テンプレートに分かれたスラッシュメニュー", caption: スラッシュメニュー }
      - { src: screenshots/55-diagram.webp, alt: "mermaidブロックから描かれたフローチャートと、編集中のブロック", caption: 数行のテキストから描いたフローチャート }

  - id: linking
    title: つなぐ
    text: ノート同士をリンクできます。ノートの名前を変えたり移動したりすると、リンクも更新されます。
    items:
      - ノートと見出しへのリンク
      - リンクを指したときのプレビュー
      - バックリンク
      - ほかのノートの埋め込み
      - 選択した部分を新しいノートに
      - 貼り付けたWebリンクのタイトルを自動で入力
    guide: { text: ガイドの「リンクとWikiリンク」, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "Wikiリンクの上にポインタを置き、リンク先のノートが横に表示されている様子", caption: リンクを指すとノートをプレビューできます。 }
      - { src: screenshots/22-backlinks.webp, alt: ここにリンクしている2つのノートを表示したノート情報, caption: バックリンク, width: 220 }
      - { src: screenshots/51-embed.webp, alt: ほかのノートのBudgetセクションを埋め込んだ会議ノート, caption: 埋め込み }

  - id: finding
    title: 探す
    text: 写真やスキャンの中のテキストも含めて、すべてのノートを検索できます。
    items:
      - すばやい全文検索
      - 写真やスキャンの中のテキスト
      - 階層タグ
      - 日付付きのタスクと予定のアジェンダ
      - カスタムビュー
      - ノート間の戻ると進む
      - 単語数とアウトライン
    guide: { text: ガイドの「探す」, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "タスクビュー：期限切れ、今日、今後のタスクと、選択したタスクのノート", caption: すべてのノートの未完了タスク }
      - { src: screenshots/25-search.webp, alt: "load testの検索結果とハイライトされた抜粋を表示した「ノート内を検索」", caption: ノート内を検索 }
      - { src: screenshots/60-view-editor.webp, alt: "アイコン、名前、フィルタ、ライブプレビューがあるビューエディタ", caption: ビューエディタ, width: 300 }

  - id: organizing
    title: 整理する
    text: ノートはただのMarkdownファイルです。ほかのアプリで変更すると、その変更がJetfoldに反映されます。
    items:
      - 1列、2列、3列のレイアウト
      - ノート、フォルダ、ファイルのドラッグ＆ドロップ
      - ピン留めと読み取り専用のノート
      - 複数のノートをまとめて編集
      - 別ウインドウで開くノート
      - カスタムビューを置けるサイドバー
    guide: { text: ガイドの「フォルダとノート」, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: リストで3つのデイリーノートを選択し、エディタに続けて表示した様子, caption: 3つのデイリーノートをまとめて表示 }
      - { src: screenshots/05-sidebar.webp, alt: "フォルダ、ノート数、タググループがあるサイドバー", caption: サイドバー, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "Work、This Week、Reading、Activeのビューがあるサイドバー", caption: サイドバーのビュー, width: 170 }

  - id: canvases
    title: キャンバス
    text: ノート、テキストカード、画像を果てしないキャンバスに並べられます。
    items:
      - ボード上のカードとしてのノート
      - 画像、ファイル、Webリンク
      - ラベル、グループ、色
      - 検索とバックリンクの対象
      - PDF、PNG、HTML、Markdownへの書き出し
      - JSON Canvasに完全対応
    guide: { text: ガイドの「キャンバス」, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "公開を計画するキャンバス：テキストカード、2つのノートカード、画像、グループがラベル付きの矢印でつながっている", caption: 公開を計画するキャンバス }

  - id: capture
    title: デイリーノートとすばやいメモ
    text: どのアプリからでも思いついたことを書き留め、カレンダーで日付からノートを探せます。
    items:
      - 今日のノートを開くショートカット
      - デイリーノートと期限を表示するカレンダー
      - テンプレート
      - どのアプリからでもテキストを送信
      - ほかのアプリからノートを開くリンク
    guide: { text: ガイドの「デイリーノート、テンプレート、受信フォルダ」, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: ノートやタスクがある日の下に点が付いたサイドバーのカレンダー, caption: カレンダー }
      - { src: screenshots/54-templates.webp, alt: "Meeting、Book Review、Weekly Planが並ぶ「テンプレートから新規ノート」", caption: テンプレート }

  - id: mac
    title: Macとひとつに
    text: Jetfoldは、連係カメラ、ウィジェット、集中モード、ショートカット、Spotlightと連携します。
    items:
      - iPhoneからの写真、スキャン、スケッチ
      - 画像からテキストをコピー
      - 今日のウィジェット
      - 集中モードフィルタ
      - ショートカット、Siri、Spotlight、共有
      - カスタマイズできるツールバー
    guide: { text: ガイドの「ほかのアプリからJetfoldを開く」, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "ノートのコンテキストメニュー。iPhoneの名前の下に「写真を撮る」「書類をスキャン」「スケッチを追加」がある", caption: iPhoneからの写真、スキャン、スケッチ。 }
      - { src: screenshots/66-today-widget.webp, alt: "デスクトップ上の中サイズの今日のウィジェット：日付と、未完了のタスクと今日の予定", caption: 今日のウィジェット, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "システム設定にあるJetfoldの集中モードフィルタ。WorkspaceとShowがある", caption: 集中モードフィルタ, width: 260 }

  - id: git
    title: Git
    text: ノートフォルダがGitリポジトリなら、ターミナルを開かずにノートの以前のバージョンを復元できます。
    items:
      - 変更されたノートの一覧
      - エディタで変更行をマーク
      - ノートのすべての履歴
      - 以前のバージョンの復元
      - Jetfoldの中でコミット
    guide: { text: ガイドの「Gitとの連携」, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: 選択したバージョン以降に変更された行を表示したノートの履歴, caption: ノートの以前のバージョン }
      - { src: screenshots/36-changed-lines.webp, alt: 余白に表示された変更行のマーク, caption: 余白に表示される変更行 }
      - { src: screenshots/38-commit.webp, alt: メッセージ欄と変更されたノートの一覧がある「変更をコミット」, caption: 変更をコミット }

  - id: sharing
    title: 共有する
    text: ノートを画像付きの書式付き文書として書き出したり、スライドとして発表したりできます。
    items:
      - 画像付きのPDFとHTML
      - 電子書籍リーダー用のEPUB
      - TextBundleとプレーンテキスト
      - どのノートからでもフルスクリーンのスライド
    guide: { text: ガイドの「書き出し」, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: PDFとして書き出したノート, caption: PDF }
      - { src: screenshots/44-epub.webp, alt: EPUBとして書き出し、ブックリーダーで開いたノート, caption: EPUB }

  - id: calm
    title: 安心して使える
    text: ノートは入力したそばから保存されます。編集中のノートをほかのアプリが変更したときは、どちらのバージョンを残すかを選べます。
    items:
      - 入力したそばから保存
      - ほかのアプリでの変更をすぐに反映
      - 黙って上書きしない
      - 使われていない添付ファイルの一覧
      - iCloud Driveに対応
      - "アカウントも分析もなく、[データを収集しません](privacy.md)"
    guide: { text: ガイドの「保存と外部での変更」, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "「このノートはディスク上で変更されました」バーと、「自分の変更を残す」「ディスクのバージョンを使う」ボタン", caption: 残すバージョンを選べます。 }
      - { src: screenshots/59-unused-attachments.webp, alt: 画像とPDFが並ぶ「使われていない添付ファイル」シート, caption: 使われていない添付ファイル }
---
