---
title: 機能
description: "Jetfoldでできること：ライブプレビュー付きのMarkdownエディタ、ノート間のリンク、タスクとアジェンダ、カンバンボード、キャンバス、Gitの履歴、書き出しなど。"
heading: すべてそろっています
intro: |
  高速でネイティブ。Mac上のプレーンなMarkdownファイルを中心に作られています。
closing: 実際に試してみてください

sections:
  - id: writing
    title: 書く
    text: 書きながら書式が見え、ファイルはプレーンなMarkdownのままです。
    items:
      - その場で編集できる表
      - コールアウト、脚注、数式
      - シンタックスハイライト付きコードブロック
      - Mermaidダイアグラム
      - ブロック挿入用のスラッシュメニュー
      - 複数カーソルと正規表現での検索
      - 内蔵計算機
      - ドラッグでリサイズできる画像
      - Vimモードと行番号
      - 集中モード
    guide: { text: ガイドの「書く」, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: 材料の表と番号付きの手順があるレシピ, caption: その場での表編集 }
      - { src: screenshots/45-callouts.webp, alt: "ノート、ヒント、警告、注意のコールアウト", caption: コールアウト }
      - { src: screenshots/48-slash-menu.webp, alt: "テキスト、リスト、コールアウト、ブロック、挿入、テンプレートに分かれたスラッシュメニュー", caption: スラッシュメニュー }
      - { src: screenshots/55-diagram.webp, alt: "mermaidブロックから描かれたフローチャートと、編集中のブロック", caption: Mermaidダイアグラム }

  - id: linking
    title: つなぐ
    text: ノートと見出しをリンク。ノートの名前変更や移動に合わせてリンクも自動更新されます。
    items:
      - ノートと見出しへのリンク
      - リンクのホバープレビュー
      - バックリンク
      - ほかのノートの埋め込み
      - 選択範囲を新規ノートに切り出し
      - 貼り付けたURLのタイトル自動取得
    guide: { text: ガイドの「リンクとWikiリンク」, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "Wikiリンクの上にポインタを置き、リンク先のノートが横に表示されている様子", caption: リンクのプレビュー }
      - { src: screenshots/22-backlinks.webp, alt: ここにリンクしている2つのノートを表示したノート情報, caption: バックリンク, width: 220 }
      - { src: screenshots/51-embed.webp, alt: ほかのノートのBudgetセクションを埋め込んだ会議ノート, caption: ノートの埋め込み }

  - id: finding
    title: 探す
    text: 画像やPDFの中のテキストも含め、すべてのノートを横断検索できます。
    items:
      - すばやい全文検索
      - 画像・PDF内のテキスト認識
      - 階層タグ
      - 日付付きタスクと予定のアジェンダ
      - カスタムビュー
      - 戻る・進むナビゲーション
      - 単語数とアウトライン
    guide: { text: ガイドの「探す」, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "タスクビュー：期限切れ、今日、今後のタスクと、選択したタスクのノート", caption: タスクビュー }
      - { src: screenshots/25-search.webp, alt: "load testの検索結果とハイライトされた抜粋を表示した「ノート内を検索」", caption: ノート内を検索 }
      - { src: screenshots/60-view-editor.webp, alt: "アイコン、名前、フィルタ、ライブプレビューがあるビューエディタ", caption: カスタムビューエディタ, width: 300 }

  - id: organizing
    title: 整理する
    text: Finderやほかのアプリでの変更がすぐにJetfoldへ反映されます。
    items:
      - 1列、2列、3列のレイアウト
      - ノート、フォルダ、ファイルのドラッグ＆ドロップ
      - ピン留めと読み取り専用のノート
      - 複数のノートをまとめて編集
      - 別ウインドウで開くノート
      - カスタムビューを置けるサイドバー
    guide: { text: ガイドの「フォルダとノート」, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: リストで3つのデイリーノートを選択し、エディタに続けて表示した様子, caption: 複数ノートの同時編集 }
      - { src: screenshots/05-sidebar.webp, alt: "フォルダ、ノート数、タググループがあるサイドバー", caption: サイドバー, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "Work、This Week、Reading、Active、Blogのビューがあるサイドバー", caption: カスタムビュー, width: 170 }

  - id: boards
    title: "カンバンボード"
    text: "ノートをカードとして並べ、進み具合に合わせてドラッグできます。"
    items:
      - "ボードの横でノートを開ける"
      - "カードにプレビュー、タグ、プロパティを表示"
      - "ステータスや優先度など、どのプロパティでも列に"
      - "フォルダ、タグ、またはすべてのノートのボード"
      - "ドラッグで列を並べ替え"
    guide: { text: "カンバンボードについて詳しく", page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "ブログ記事のカンバンボード。Idea、Drafting、Editing、Publishedの4つの列に、プレビュー、期限、タグの付いたカードが並んでいる", caption: "カンバンボード" }

  - id: canvases
    title: キャンバス
    text: ノート、テキストカード、画像を果てしないボードに並べられます。
    items:
      - ボード上のカードとしてのノート
      - 画像、ファイル、Webリンク
      - ラベル、グループ、色
      - 検索とバックリンクの対象
      - PDF、PNG、HTML、Markdownへの書き出し
      - JSON Canvas形式
    guide: { text: ガイドの「キャンバス」, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "公開を計画するキャンバス：テキストカード、2つのノートカード、画像、グループがラベル付きの矢印でつながっている", caption: 公開計画のキャンバス }

  - id: capture
    title: デイリーノートとすばやいメモ
    text: どのアプリからでもテキストを取り込み、カレンダーで日付からノートを探せます。
    items:
      - 今日のノートのショートカット
      - デイリーノートと期限のカレンダー
      - 日付プレースホルダ付きテンプレート
      - どのアプリからでもテキストを取り込み
      - "ほかのアプリから開ける`jetfold://`リンク"
    guide: { text: ガイドの「デイリーノート、テンプレート、受信フォルダ」, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: ノートやタスクがある日の下に点が付いたサイドバーのカレンダー, caption: サイドバーのカレンダー }
      - { src: screenshots/54-templates.webp, alt: "Meeting、Book Review、Weekly Planが並ぶ「テンプレートから新規ノート」", caption: テンプレート }

  - id: mac
    title: Macとひとつに
    text: 連係カメラ、ウィジェット、集中モード、ショートカット、Spotlightに対応したmacOS設計。
    items:
      - iPhoneからの写真・スキャン・スケッチ
      - 画像からテキストをコピー
      - 今日のウィジェット
      - 集中モードフィルタ
      - ショートカット、Siri、Spotlight、共有
      - カスタマイズ可能なツールバー
    guide: { text: ガイドの「ほかのアプリからJetfoldを開く」, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "ノートのコンテキストメニュー。iPhoneの名前の下に「写真を撮る」「書類をスキャン」「スケッチを追加」がある", caption: iPhoneから挿入 }
      - { src: screenshots/66-today-widget.webp, alt: "デスクトップ上の中サイズの今日のウィジェット：日付と、未完了のタスクと今日の予定", caption: 今日のウィジェット, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "システム設定にあるJetfoldの集中モードフィルタ。WorkspaceとShowがある", caption: 集中モードフィルタ, width: 260 }

  - id: git
    title: Git
    text: Gitで管理されたフォルダなら、差分の確認、履歴の閲覧、コミットまでアプリ内で完結。
    items:
      - 変更ノートのステータスバッジ
      - 余白の変更行マーカー
      - ノートごとのコミット履歴
      - 過去バージョンのワンクリック復元
      - 内蔵のコミットシート
    guide: { text: ガイドの「Gitとの連携」, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: 選択したバージョン以降に変更された行を表示したノートの履歴, caption: ノートの履歴 }
      - { src: screenshots/36-changed-lines.webp, alt: 余白に表示された変更行のマーク, caption: 余白の変更行マーカー }
      - { src: screenshots/38-commit.webp, alt: メッセージ欄と変更されたノートの一覧がある「変更をコミット」, caption: 変更をコミット }

  - id: sharing
    title: 共有する
    text: 画像を含めた書式付き文書として書き出したり、どのノートもスライドとして発表したりできます。
    items:
      - 画像埋め込みのPDFとHTML
      - WordとPowerPoint
      - EPUB
      - 複数のノート、フォルダ、タグを1つの書類に
      - TextBundleとプレーンテキスト
      - フルスクリーンのスライド発表
    guide: { text: ガイドの「書き出し」, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: PDFとして書き出したノート, caption: PDF書き出し }
      - { src: screenshots/44-epub.webp, alt: EPUBとして書き出し、ブックリーダーで開いたノート, caption: EPUB書き出し }

  - id: calm
    title: 安心して使える
    text: 入力と同時に保存され、外部の変更で作業が黙って上書きされることはありません。
    items:
      - ほかのアプリや同期サービスからの変更を即座に反映
      - ディスク上の変更を知らせる競合バー
      - 使われていない添付ファイルの検索
      - iCloud Drive対応
      - "アカウント不要、分析なし、[データ収集なし](privacy.md)"
    guide: { text: ガイドの「保存と外部での変更」, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "「このノートはディスク上で変更されました」バーと、「自分の変更を残す」「ディスクのバージョンを使う」ボタン", caption: 競合解決バー }
      - { src: screenshots/59-unused-attachments.webp, alt: 画像とPDFが並ぶ「使われていない添付ファイル」シート, caption: 使われていない添付ファイル }
---
      - Macのカレンダーのイベントとミーティングノート
