---
title: ビューとタグ
weight: 3
description: タスク、予定、自分で作るビュー、タグ
---

ビューとタグには、すべてのフォルダからノートが表示されます。未完了のタスクや近づいている日付を確認したり、プロジェクトに関するノートを探したりするのに使います。

## タスクと予定 {{ "{#tasks-and-agenda}" }}

サイドバーの一番上にある **タスク** には、ノート内の未完了のタスク（`- [ ] …`）が表示されます。**予定** には日付の付いた行が表示されます。どちらのビューも、項目を期限ごとにまとめて表示します。

![期限切れ、今日、今後のタスクが表示されたタスクビューと、選択したタスクのノートを開いたエディタ](/assets/screenshots/53-tasks-view.webp)

行をクリックすると、その行の位置でノートが開きます。**スペース** を押すとタスクを完了にできます。

タスクに付けた日付は期限になります。それ以外の場所の日付は予定として扱われ、その日が過ぎるとビューから消えます。[日付と予定](finding.md#dates-and-the-agenda)を参照してください。

### サイドバーを並べ替える {{ "{#arranging-the-sidebar}" }}

サイドバーのセクションはドラッグして並べ替えられます。

## 自分で作るビュー {{ "{#your-own-views}" }}

仕事のタスク、今週の予定、フロントマターに`status: active`があるノートなど、カスタムビューを作成できます。**表示 → サイドバー → 新規ビュー…** を選ぶと、タスク、日付、ノートを、タグ、フォルダ、タイトル、本文、[フロントマター](formatting.md#properties)で絞り込んで表示できます。

![アイコン、名前、タスク / 予定 / ノートの選択、タグとフォルダのチップ、一致するタスクのライブプレビューがあるビューエディタ](/assets/screenshots/60-view-editor.webp)

### views.jsonを直接編集する {{ "{#editing-viewsjson-by-hand}" }}

ビューはノートフォルダ内の **`.jetfold/views.json`** に保存されるので、ノートと一緒に同期され、gitでも管理されます。**⌘P → views.jsonを編集** でファイルが開きます。

```json
{
  "views": [
    { "name": "Work",      "icon": "briefcase", "show": "tasks",  "tag": "#work" },
    { "name": "This Week", "icon": "calendar",  "show": "agenda", "within": "7 days" },
    { "name": "Reading",   "icon": "book",      "show": "notes",  "tag": ["#book", "#article"], "sort": "created" },
    { "name": "Active",    "icon": "bolt",      "show": "notes",  "folder": "Projects", "property": { "status": "active" } }
  ]
}
```

![タスクと予定の下に、アイコンと件数付きのWork、This Week、Reading、Activeビューが並ぶサイドバー](/assets/screenshots/57-custom-views.webp)

**`show`** には`tasks`、`agenda`、`notes`（デフォルト）のいずれかを指定します。**`icon`** には任意のSF Symbolの名前を指定します。

フィルタを使うと、ビューに表示する内容を絞り込めます。ノートや行は、すべてのフィルタに一致する必要があります。値のリストを指定したフィルタは、いずれか1つの値に一致すれば条件を満たします。

| フィルタ | 残るもの | 例 |
|---|---|---|
| `tag` | そのタグ（ネストしたタグを含む）がある行やノート | `"tag": "#work"` |
| `folder` | そのフォルダとサブフォルダ内のノート | `"folder": ["Projects", "Areas"]` |
| `title` | 名前にその語を含むノート | `"title": "self review"` |
| `text` | その語を含む行やノート | `"text": "invoice"` |
| `property` | [フロントマター](formatting.md#properties)にいずれかの値があるノート | `"property": { "status": ["active", "waiting"] }` |
| `within` | 今からその期間内に期限があるタスク、またはその期間内の日付 | `"within": "2 weeks"` |
| `allTags` | `tag`のどれか1つではなく、すべてのタグがあるノートや行 | `"allTags": true` |
| `done` | 完了済みのタスクも含める | `"done": true` |
| `sort` | ノートを`title`、`edited`、`created`で並べ替える | `"sort": "title"` |

ファイルの一部をJetfoldが使用できない場合は、サイドバーに **views.jsonに問題があります** という行が表示され、詳細を確認できます。

## サイドバーのタグ {{ "{#tags-in-the-sidebar}" }}

[#タグ](finding.md#tags)は、サイドバーのフォルダの下に表示されます。タグをクリックすると、すべてのフォルダからそのタグが付いたノートが表示されます。

![サイドバーで展開したタググループ。ノート数と、親タグの下に開いたネストしたタグ](/assets/screenshots/06-tags.webp)

- **ノートをタグにドラッグ**すると、そのタグが付きます。
- **タグを選択した状態で⌘N** を押すと、そのタグ付きのノートが作成されます。
- **タグを右クリック**すると、すべてのノートでタグの名前を変更したり、すべてのノートからタグを削除したりできます。
