---
title: Writing
weight: 4
description: The live-preview editor, selection, and find
---

Jetfold has a **live preview** Markdown editor. Markdown syntax hides as you type and reappears when your cursor enters it.

![The cursor inside bold text, with the ** markers shown dimmed while the rest of the line remains formatted](/assets/screenshots/11-reveal.webp)

For the full syntax reference, see [Formatting](formatting).

## The Format menu

![The Format menu open, with icons beside the commands and the Headings and Table submenus](/assets/screenshots/12-format-menu.webp)

## The slash menu

Type `/` at the start of a line to insert blocks, dates, or [templates](daily-notes-and-inbox#templates).

![The slash menu open under "/", with the Text, Lists, and Callouts groups showing](/assets/screenshots/48-slash-menu.webp)

## Emoji

Type `:tada:` to display 🎉 (stored as `:tada:` in the file). Type `:` and a few letters to autocomplete.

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

Pasting rich text converts it to Markdown. Use **Edit → Paste and Match Style** (⇧⌥⌘V) for plain text.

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

**View → Focus Mode** (⇧⌘J) fades everything except the current paragraph and keeps the active line centered.

## Markdown source

**View → Show Markdown Source** (⌃⌘U) switches the editor to monospace plain Markdown across all workspaces.

## Line numbers

**View → Line Numbers** shows line numbers in the margin across all workspaces. Wrapped paragraphs count as one line.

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
