---
title: Views and Tags
weight: 3
description: Tasks, Agenda, your own views, and tags
---

Views and tags list notes from all your folders. Use them to see open tasks and upcoming dates, or to find the notes about a project.

## Tasks and Agenda

**Tasks**, at the top of the sidebar, lists the open tasks (`- [ ] …`) in your notes. **Agenda** lists lines with a date. Both views group items by when they're due.

![The Tasks view with overdue, today's, and upcoming tasks, and the note for the selected task open in the editor](/assets/screenshots/53-tasks-view.webp)

Click a row to open the note at that line. Press **Space** to tick off a task.

A date on a task is a deadline. A date anywhere else is an event, which disappears from the view once the day is over. See [Dates and the agenda](finding.md#dates-and-the-agenda).

### Arranging the sidebar

Drag sidebar sections to reorder them.

## Your own views

You can make custom views, such as work tasks, the dates coming up this week, or the notes with `status: active` in their front matter. Choose **View → Sidebar → New View…** to list tasks, dates, or notes, filtered by tag, folder, title, text, or [front matter](formatting.md#properties).

![The view editor with an icon, name, Tasks / Agenda / Notes choice, tag and folder chips, and a live preview of matching tasks](/assets/screenshots/60-view-editor.webp)

### Editing views.json by hand

Views are saved in **`.jetfold/views.json`** in your notes folder, so they sync and are tracked in git with your notes. **⌘P → Edit views.json** opens the file.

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

![The sidebar with Work, This Week, Reading, and Active views under Tasks and Agenda, with icons and counts](/assets/screenshots/57-custom-views.webp)

**`show`** is `tasks`, `agenda`, or `notes` (the default). **`icon`** is the name of any SF Symbol.

Filters limit what a view lists. A note or line has to match all the filters. A filter with a list of values matches any one of the values:

| Filter | Keeps | Example |
|---|---|---|
| `tag` | Lines or notes with the tag, including nested tags | `"tag": "#work"` |
| `folder` | Notes in the folder and subfolders | `"folder": ["Projects", "Areas"]` |
| `title` | Notes with the words in their name | `"title": "self review"` |
| `text` | Lines or notes with the words | `"text": "invoice"` |
| `property` | Notes whose [front matter](formatting.md#properties) has one of the values | `"property": { "status": ["active", "waiting"] }` |
| `within` | Tasks due, or dates, within that time from now | `"within": "2 weeks"` |
| `allTags` | Notes or lines that have every tag in `tag`, instead of just one | `"allTags": true` |
| `done` | Ticked tasks too | `"done": true` |
| `sort` | Notes by `title`, `edited`, or `created` | `"sort": "title"` |

If Jetfold can't use part of the file, a **views.json has problems** row appears in the sidebar with details.

## Tags in the sidebar

Your [#tags](finding.md#tags) are listed in the sidebar, under your folders. Click a tag to list the notes that use it, from all folders.

![The expanded Tags group in the sidebar, with note counts and a nested tag opened under the parent tag](/assets/screenshots/06-tags.webp)

- **Drag notes onto a tag** to tag them.
- **⌘N with a tag selected** creates a note with that tag.
- **Right-click a tag** to rename it in every note, or remove it from all notes.
