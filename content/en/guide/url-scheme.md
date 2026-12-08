---
title: Opening Jetfold from Other Apps
weight: 14
description: Shortcuts, the Share menu, the Today widget, Focus filters, the Service, and `jetfold://` links
---

## Shortcuts, Siri, and Spotlight

Find Jetfold actions in the Shortcuts app under **Apps → Jetfold**:

| Action | Does |
|---|---|
| **Create Note** | Creates a note in the inbox or a chosen folder |
| **Add to Note** | Appends text to a note |
| **Add to Daily Note** | Appends text to a daily note |
| **Open Note** / **Open Today's Note** / **Open Daily Note** | Opens the specified note |
| **Get Note Text** | Returns a note's Markdown |
| **Find Notes** | Returns notes matching all given words |
| **Get Open Tasks** | Returns unticked tasks (all, overdue, today's, or upcoming) |

You can use some actions without building a shortcut. Ask Siri, or type one of these phrases into Spotlight:

- “Add to today's note in Jetfold”
- “New Jetfold note”
- “Open today's note in Jetfold”
- “Get my tasks from Jetfold”

## Today widget

Add the Jetfold **Today** widget to your desktop or Notification Center to see what's due in your notes.

![The medium Today widget on the desktop: the date beside an open task and an event due today](/assets/screenshots/66-today-widget.webp)

## Focus filters

Add a Jetfold filter in **System Settings → Focus** to switch workspaces automatically when a Focus is active, and optionally pick a specific view, tag, or folder to show.

![The Jetfold Focus filter in System Settings, with Workspace and Show set](/assets/screenshots/65-focus-filter.webp)

## Share menu

Share a page or text to Jetfold from any app's Share menu to save it to your inbox or append it to today's note.

## The Service

Select text in any app and choose **Services → New Jetfold Note with Selection** to save it as a note in your inbox.

## jetfold:// links

Use `jetfold://` links in scripts, bookmarks, calendar events, and other apps to open notes, views, and searches. To copy a link to the note you're in, choose **Note → Copy Link**. To copy a link to a view, right-click it in the sidebar and choose **Copy Link**.

| Link | Does |
|---|---|
| `open?note=Name` | Opens a note, resolved like a `[[wikilink]]` (by name, or by path when it contains `/`). `&heading=Tasks` puts the cursor on a heading. `&create=true[&text=…]` makes the note first if it's missing. `&at=N[&length=M]` puts the cursor N characters in, selecting M. |
| `new?note=…&text=…` | Makes a note. `Name` creates the note in the inbox folder, and `folder/Name` creates it in that folder. The note opens in a separate window. |
| `new?…&append=true` | If that exact note exists, adds `text` at the end; otherwise creates it. |
| `new?…&overwrite=true` | If that exact note exists, replaces the text, after a confirmation. Otherwise creates it. |
| `new?…&silent=true` | Doesn't open the note. |
| `daily?offset=N` | Opens today's note, or the daily note N days away (`-1` is yesterday). Jetfold creates the note if it's missing. |
| `daily?…&text=…` | Adds `text` at the end of that day's note. |
| `search?q=text` | Opens Search in Notes with `text` typed in. |
| `view?name=Tasks` | Opens a view: Tasks, Agenda, or one of your own, by name. |

`path` works in place of `note`. Encode spaces as `%20`, `#` as `%23`, `&` as `%26`, newlines as `%0A`.

```sh
open 'jetfold://open?note=Atlas%20Launch%20Plan&heading=Tasks'
open 'jetfold://new?note=Journal/Log&append=true&silent=true&text=Ran%205k'
open 'jetfold://search?q=load%20test'
open 'jetfold://view?name=Waiting%20On'
```
