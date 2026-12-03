---
title: Writing
weight: 4
description: The live-preview editor, selection, and find
---

Jetfold has a **live preview** Markdown editor. You write ordinary Markdown, and Jetfold formats it as you type. Markdown symbols are hidden until you move the cursor into them, so a note reads as formatted text and remains easy to edit.

![The cursor inside bold text, with the ** markers shown dimmed while the rest of the line remains formatted](/assets/screenshots/11-reveal.webp)

Jetfold saves exactly the characters you typed, so your files are safe to use with other editors, git, or any sync service.

For the Markdown syntax of each format, see [Formatting](formatting).

## The Format menu

Format commands are **toggles**: run one again to remove the formatting.

![The Format menu open, with icons beside the commands and the Headings and Table submenus](/assets/screenshots/12-format-menu.webp)

## The slash menu

Type `/` at the start of a line to insert a heading, list, callout, table, diagram, date, or one of your [templates](daily-notes-and-inbox#templates) without remembering the Markdown.

![The slash menu open under "/", with the Text, Lists, and Callouts groups showing](/assets/screenshots/48-slash-menu.webp)

## Emoji

Type an emoji's name between colons, like `:tada:`, to show 🎉. The note keeps the text `:tada:`, which GitHub also shows as an emoji. Type `:ta` to pick from matching emoji.

![Typing ":ta" at the end of a sentence lists matching emoji, with tada 🎉 highlighted](/assets/screenshots/68-emoji-completion.webp)

## Folding sections and lists

Press **⌘'** to fold the section or list item at the cursor. **View → Fold All** folds every section.

![Atlas Launch Plan with the Milestones section folded into a ••• pill and the fold chevron beside the heading](/assets/screenshots/13-fold.webp)

## Calculator

Type a sum followed by `=`, and Jetfold suggests the answer.

```markdown
254,652+10348=265,000
```

Variables work too. After a line like `x=265,000`, type `x+43534=` and Jetfold suggests `308,534`.

## Pasting from other apps

When you paste text copied from a web page, an email, or a word processor, Jetfold converts it to Markdown with the formatting intact. To paste only the text, choose **Edit → Paste and Match Style** (⇧⌥⌘V).

## Selecting

Use **Expand Selection** (⌃⇧⌘→) to select a larger piece of text around the cursor: first the word, then the sentence, the paragraph, the section, and finally the whole note. Use **Shrink Selection** (⌃⇧⌘←) to step back down.

![The Selection menu: Expand and Shrink Selection, Expand Selection to Line, the occurrence commands, and the multiple-cursor commands](/assets/screenshots/18-selection-menu.webp)

### Multiple cursors

Typing, deleting, and formatting apply at every cursor. See [Selection and editing](shortcuts#selection-and-editing) for the shortcuts.

## Find and replace

In the find bar, press **⌥Return** to put a cursor on every match.

![The find and replace bar over a Python code block, showing "2 of 5" for "row" and the Aa, W, and .* options](/assets/screenshots/19-find-replace.webp)

To search across *all* notes, use **Search in Notes** (⇧⌘F); see [Finding Things](finding).

## Focus mode

Turn on **View → Focus Mode** (⇧⌘J) to fade everything except the paragraph you're writing and keep the current line in the middle of the window, like paper in a typewriter.

## Markdown source

Turn on **View → Show Markdown Source** (⌃⌘U) to see the plain Markdown of every note in the monospace font, with links, images, and formatting shown as you typed them. The setting applies to all workspaces.

## Line numbers

Turn on **View → Line Numbers** to number the lines in all workspaces. A wrapped paragraph counts as one line.

## Vim mode

Turn on **View → Vim Mode** to edit notes with Vim key bindings in all workspaces. Notes open in Normal mode. Motions, text objects, macros, and `:s` work as they do in Vim.

Jetfold adds these commands:

| Command | Does |
|---|---|
| `:w` | Saves the note |
| `:q`, `:wq`, `:x`, `ZZ` | Closes a note window |
| `:e` | Opens Go to Note |
| `:e name` | Opens the note with that name, or lists the notes that match |
| `:sp`, `:vs` | Opens the note in a separate window |
| `gf`, `Ctrl-]` | Follows the link under the cursor |
| `:bn`, `:bp` | Moves to the next or previous note in the list, or in a stack of notes |
| `:grep words` | Searches all your notes |
| `:f name` | Renames the note |
| `:history` | Shows the note's history |
| `:commit` | Commits your changes |
| `:set nu`, `:set rnu` | Shows line numbers, or numbers relative to the cursor |
| `:help` | Opens this page |

There might be a few other commands ;)
