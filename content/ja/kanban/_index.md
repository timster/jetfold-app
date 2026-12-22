---
title: カンバンボード
description: "MarkdownノートをMacでカンバンボードに。カードは1枚1枚が本物のノートです。列の間でカードをドラッグすると、ステータスが変わります。"
type: features # the features page's layout: sections of text beside screenshots
heading: "ノートから作るカンバンボード"
intro: "プロジェクトをタスクボードとノートアプリに分けるのは、もう終わりにしましょう。Jetfoldでは、カードは1枚1枚が本物のMarkdownノートです。列の間でドラッグすればステータスが変わり、ボードの横に開けば詳しい内容を確認できます。"
closing: "ノートをボードに並べよう"
screenshot: { src: screenshots/69-kanban-board.webp, alt: "ブログ記事のカンバンボード。Idea、Drafting、Editing、Publishedの4つの列に、プレビュー、期限、タグの付いたカードが並んでいる" }
sections:
  - id: notes
    title: "カードはすべて本物のノート"
    text: "狭い説明欄はもう要りません。カードをクリックすると、ボードの横にノート全体が開きます。下書きも、チェックリストも、リンクも、画像も、すべてそこにあります。"
    items:
      - "ボードの横でノートを編集。ダブルクリックすれば別のウインドウで開けます"
      - "どの列でも新しいノートを作成でき、フォルダ、タグ、ステータスは最初から入力済み"
      - "カードにプレビュー、タグ、期限、プロパティを表示"
      - "大事なノートは列の一番上にピンで固定"
    shots:
      - { src: screenshots/70-kanban-note.webp, alt: "ボードの横のエディタで開いたノート。Drafting列でそのカードが強調表示されている", caption: "ボードの横で書く" }

  - id: columns
    title: "どんな進め方にも合うボード"
    text: "ブログ、製品の公開、就職活動、読書リストなどを管理できます。フォルダはそのままで構いません。フォルダやタグで絞り込み、列に使うプロパティを選び、段階に名前を付けるだけです。"
    items:
      - "`status`や`priority`など、どのプロパティからでも列を作成"
      - "ボードの対象は、フォルダ、タグ、またはすべてのノート"
      - "列はドラッグで並べ替え。カードを「新規列」にドロップすれば列を追加"
      - "DoneやPublishedなど、終わった列は折りたためます"
    guide: { text: "ガイドのカンバンボード", page: "guide/views-and-tags.md#kanban-boards" }
    shots:
      - { src: screenshots/71-kanban-view-editor.webp, alt: "ボードを選択したビューエディタ。フォルダのフィルタと4つの列の名前が入力されている", caption: "ボードの設定" }

  - id: files
    title: "中身はプレーンテキストのまま"
    text: "ボードの裏にデータベースはありません。カードの列は、Markdownファイルの先頭にあるたった1行です。カードをドラッグすると、Jetfoldがファイルを更新します。ほかのアプリでファイルを編集すると、ボードにも反映されます。"
    items:
      - "ステータスは各ノートのMarkdownフロントマターに保存"
      - "Git、iCloud、Dropboxなど、あらゆるフォルダ同期で使える"
      - "ほかのエディタやスクリプトがノートを変更すると、すぐに反映"
      - "ボードの構成は、シンプルなJSONファイル`.jetfold/views.json`に保存"
    shots:
      - { src: screenshots/50-front-matter.webp, alt: "プロパティパネルとして表示されたフロントマター。ステータス、チップ表示のタグ、エイリアス、期限", caption: "列のもとになるプロパティ" }
---
