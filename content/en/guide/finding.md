---
title: Finding Things
weight: 7
description: Palette, search, tags, dates, and Note Info
---

## The palette

Use the palette to find anything in Jetfold. Each kind of search has a shortcut:

| Mode | Shortcut | What you search |
|---|---|---|
| **Command Palette** | ⌘P | Every command in the app |
| **Go to Note** | ⌘O | Note and folder names |
| **Search in Notes** | ⇧⌘F | The text inside every note |
| **Go to Heading** | ⇧⌘O | The headings in the current note |

Matching is forgiving. Letters only need to appear in order, so `dn` finds "**D**aily **N**otes". Words can come in any order, so `review 2025` finds "2025 Annual Review".

## Commands (⌘P)

Lists every command in the app, including ones not in any menu, prioritizing actions relevant to what you're doing.

![The command palette open over a note, listing commands with their shortcuts](/assets/screenshots/23-command-palette.webp)

## Go to Note (⌘O)

Before you type, Go to Note lists your **most recently edited** notes—press **⌘O** then **Return** to jump back to your previous note.

![Go to Note with nothing typed, listing the most recently edited notes and their folders](/assets/screenshots/24-go-to-note.webp)

## Search in Notes (⇧⌘F)

Full-text search across your workspace; a note matches when it contains every word you typed.

![Search in Notes showing results for "load test" with highlighted snippets](/assets/screenshots/25-search.webp)

Search also indexes text in **images and scanned PDFs**—see [Text in images and PDFs](images#text-in-images-and-pdfs).

## Tags

Type `#` followed by a word anywhere in a note (`#dinner`, `#project/atlas`). Tags also appear in the sidebar; see [Tags in the sidebar](views-and-tags#tags-in-the-sidebar).

## Dates and the agenda

To date a line, type `@` and the date anywhere in a note: `Standup with Sam @2026-10-10`.

![A task list with @dates shown as chips, with one task ticked off](/assets/screenshots/28-dates.webp)

### Writing dates in words

Type `@` and a word to insert a date:

![Typing "@fr" in a task suggests "@friday" with the date, "Fri, Oct 16", in a small list](/assets/screenshots/47-natural-dates.webp)

| You type | You get (on Tuesday 13 October 2026) |
|---|---|
| `@today`, `@tomorrow`, `@yesterday` | `@2026-10-13`, `@2026-10-14`, `@2026-10-12` |
| `@friday` or `@fri` (any weekday) | the coming one: `@2026-10-16` |
| `@next week` | next Monday: `@2026-10-19` |
| `@next month` | the same day next month: `@2026-11-13` |
| `@in 3 days`, `@in 2 weeks` | `@2026-10-16`, `@2026-10-27` |

Jetfold writes the resolved `YYYY-MM-DD` date into the note.

**Go → Agenda** (⌥⌘A) lists dated lines across your notes, with overdue dates first (see [Tasks and Agenda](views-and-tags#tasks-and-agenda)). Click a date in a note to see everything on that day.

- **On a task**, the date is a deadline: `- [ ] Send the invoice @2026-10-10` is overdue once the day passes.
- **Anywhere else**, the date is an event.

## Tasks

**Go → Tasks** (⌥⌘L) lists open tasks across your notes, with overdue tasks first and undated tasks last (see [Tasks and Agenda](views-and-tags#tasks-and-agenda)).

## Note Info

Click **ⓘ** at the top of the editor, or press **⌥⌘O**, to see word counts, reading time, a table of contents, and [backlinks](links#backlinks) for the current note.

![Note Info on the Statistics tab, with word, character, and paragraph counts, read time, and created and modified dates](/assets/screenshots/30-note-info-stats.webp)

![Note Info on the Table of Contents tab, with the current heading highlighted](/assets/screenshots/31-note-info-contents.webp)
