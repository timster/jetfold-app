---
title: Jetfold
description: Jetfoldは、選んだフォルダにMarkdownファイルとして保存するノートのための、ネイティブのMacアプリです。

headline: ノートは**プレーンテキストのファイル**に、書式は*見えないところ*に。
lede:
  - Jetfoldは、**プレーンな.mdファイル**のフォルダを扱う**ネイティブのMacアプリ**です。
  - ノートはあなたのMacに残ります。アカウント不要、トラッキングなし。
guideButton: ガイドを読む
screenshot: { src: screenshots/01-main-window.webp, alt: "3列レイアウトのメインウインドウ：ビュー、フォルダ、カレンダーがあるサイドバー、Projectsフォルダのノート、画像とタスクリストとタグがあるGarden Redesignノート" }

rows:
  - title: アイデアから完成まで
    band: dark
    text: "ノートをカンバンボードに。進んだらカードをドラッグするだけで、ノートにも反映されます。"
    button: { text: カンバンボードを見る, page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "ブログ記事のカンバンボード。Idea、Drafting、Editing、Publishedの4つの列に、プレビュー、期限、タグの付いたカードが並んでいる", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: キャンバス, text: ノート、テキストカード、画像を果てしないボードに並べられます。 }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: iPhoneから, text: 写真撮影、書類スキャン、スケッチをそのままノートに追加できます。 }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: 画像の中のテキスト, text: 写真やスキャンしたPDFの中のテキストを検索できます。 }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: 今日のウィジェット, text: 今日のタスクと予定をデスクトップでそのまま確認できます。 }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: 集中モードフィルタ, text: macOSの集中モードに合わせてワークスペースやビューを自動で切り替えられます。 }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: 自分だけのツールバー, text: よく使う操作でツールバーをカスタマイズできます。 }

  - title: すべてがキー操作ひとつで
    text: マウスに手を伸ばさずに、ノートを開き、検索し、コマンドを実行できます。
    shots:
      - { src: screenshots/23-command-palette.webp, alt: ノートの上に開いたコマンドパレット。コマンドとショートカットが並んでいる }

  - title: アイデアをつなぐ
    text: "`[[`と入力すると、別のノートにリンクできます。ノートの名前を変えたり移動したりすると、リンクも更新されます。"
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "[[Orと入力したあとのWikiリンクの自動補完。Orbital MechanicsまたはOrという名前の新規ノートを提案している" }

  - title: 毎日を計画する
    text: 日付付きのタスクと予定がアジェンダに表示されます。
    shots:
      - { src: screenshots/29-agenda.webp, alt: "アジェンダビュー：期限切れ、今日、明日、今後7日間に分けられた日付付きのタスクと予定", width: 250 }

  - title: シンプルにも使える
    text: フォルダとエディタ以外をすべて隠せます。
    shots:
      - { src: screenshots/61-minimal.webp, alt: フォルダ以外をすべてオフにしたJetfold。ノートフォルダとサブフォルダ、シンプルなノートタイトルの一覧、Garden Redesignノート }

  - title: ターミナルなしでGit
    text: Gitで管理されたノートフォルダにそのまま対応。変更点を確認し、過去のバージョンを復元し、好きなタイミングでコミットできます。
    shots:
      - { src: screenshots/37-history.webp, alt: "Atlas Launch Planの履歴：左にバージョンの一覧、右に選択したバージョン以降に変更された行が赤と緑で表示されている" }

  - title: テーマ
    band: light
    text: ウインドウ全体を彩る11種類のライト＆ダークテーマを内蔵。
    button: { text: 試してみる, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: Catppuccinテーマ（ライト）のメインウインドウ }
      - { src: screenshots/42-theme-nord.webp, alt: Nordテーマ（ダーク）のメインウインドウ }

closing:
  heading: Mac用のJetfoldを手に入れる
  text: |
    JetfoldにはmacOS 14以降が必要です。

    すべての[機能](features.md)を見るか、[ガイド](guide)をお読みください。
---
