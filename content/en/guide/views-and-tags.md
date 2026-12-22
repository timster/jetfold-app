---
title: Views and Tags
weight: 3
description: Tasks, Agenda, custom views, Kanban boards, and tags
---

Views and tags gather notes, tasks, and dates across all your folders. Drag sidebar sections to reorder them.

## Tasks and Agenda

**Tasks**, at the top of the sidebar, lists the open tasks (`- [ ] …`) in your notes. **Agenda** lists lines with a date. Both views group items by when they're due.

![The Tasks view with overdue, today's, and upcoming tasks, and the note for the selected task open in the editor](/assets/screenshots/53-tasks-view.webp)

Click a row to open the note at that line. Press **Space** to tick off a task.

A date on a task is a deadline. A date anywhere else is an event, which drops off the view once the day is over. See [Dates and the agenda](finding#dates-and-the-agenda).

## Custom views

Choose **View → Sidebar → New View…** to build custom lists of tasks, dates, or notes filtered by tag, folder, title, text, or [front matter](formatting#properties).

![The view editor with an icon, name, Tasks / Agenda / Notes choice, tag and folder chips, and a live preview of matching tasks](/assets/screenshots/60-view-editor.webp)

### Editing views.json by hand

Views are stored in **`.jetfold/views.json`** in your notes folder. Run **⌘P → Edit views.json** to edit it directly.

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

![The sidebar with Work, This Week, Reading, Active, and Blog views under Tasks and Agenda, with icons and counts](/assets/screenshots/57-custom-views.webp)

**`show`** is `tasks`, `agenda`, `board`, or `notes` (the default). A board also takes **`groupBy`**, the property for the columns, and **`columns`**, their order, like `["Idea", "Drafting", "Published"]`. **`icon`** is the name of any SF Symbol.

Filters limit what a view lists. A note or line has to match all the filters. A filter with a list of values matches any one of the values:

| Filter | Keeps | Example |
|---|---|---|
| `tag` | Lines or notes with the tag, including nested tags | `"tag": "#work"` |
| `folder` | Notes in the folder and subfolders | `"folder": ["Projects", "Areas"]` |
| `title` | Notes with the words in their name | `"title": "self review"` |
| `text` | Lines or notes with the words | `"text": "invoice"` |
| `property` | Notes whose [front matter](formatting#properties) has one of the values | `"property": { "status": ["active", "waiting"] }` |
| `within` | Tasks due, or dates, within that time from now | `"within": "2 weeks"` |
| `allTags` | Notes or lines that have every tag in `tag`, instead of just one | `"allTags": true` |
| `done` | Ticked tasks too | `"done": true` |
| `sort` | Notes by `title`, `edited`, or `created` | `"sort": "title"` |

If Jetfold can't use part of the file, a **views.json has problems** row appears in the sidebar with details.

## Kanban boards

A board is a custom view that shows notes as cards in columns. The columns come from a [property](formatting#properties): with columns based on `status`, a note with `status: drafting` is in the Drafting column.

Choose **View → Sidebar → New View…**, then **Board**. You can filter a board like any other view. Filtering by a folder or tag keeps unrelated notes out.

![The view editor with Board chosen, a folder filter, and the names of four columns](/assets/screenshots/71-kanban-view-editor.webp)

Drag a card to another column to change the property in the note. Notes without the property are in a column of their own.

![A note open in the editor beside the board, with the card highlighted in the Drafting column](/assets/screenshots/70-kanban-note.webp)

- **Double-click a card** to open the note in a new window.
- **Drop a card on New Column** to start a column with it.
- **Drag a column** by the name to reorder it, or click the name to fold it.
- **Right-click the board** to choose whether cards show previews, tags, and properties.

New notes are saved in the folder the board is filtered by, with the board's tag and properties filled in.

## Grouping a view in the sidebar

Choose a property for **Group by** in the view editor (**Sidebar** for a board) to list the values under the view in the sidebar, like a row for each client. Drag notes onto a value to give them that property.

## Tags in the sidebar

Your [#tags](finding#tags) are listed in the sidebar, under your folders. Click a tag to list the notes that use it, from all folders.

![The expanded Tags group in the sidebar, with note counts and a nested tag opened under the parent tag](/assets/screenshots/06-tags.webp)

- **Drag notes onto a tag** to tag them.
- **⌘N with a tag selected** creates a note with that tag.
- **Right-click a tag** to rename it in every note, or remove it from all notes.
