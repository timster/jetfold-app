---
title: Links and Wikilinks
weight: 6
description: Links between notes, embeds, and backlinks
---

## Wikilinks

To link to a note, type the name of the note in double square brackets:

```markdown
See [[Project Plan]] for the details.
```

**⌘-click** a wikilink to open the note.

| You type | Links to | You see |
|---|---|---|
| `[[Project Plan]]` | the note named "Project Plan" | Project Plan |
| `[[Project Plan\|the plan]]` | the note named "Project Plan" | the plan |
| `[[work/Project Plan]]` | `Project Plan` in the `work` folder | work/Project Plan |
| `[[Project Plan#Budget]]` | the "Budget" heading in Project Plan | Project Plan#Budget |
| `[[#Budget]]` | the "Budget" heading in the **same** note | #Budget |

### Autocomplete

Type `[[` to pick a note, and `#` after its name to pick a heading.

![Wikilink autocomplete after typing \[\[Or, suggesting Orbital Mechanics or a new note called Or](/assets/screenshots/21-wikilink-autocomplete.webp)

### Previewing a linked note

Hover over a link to preview it.

![A preview of a linked note beside the wikilink under the pointer](/assets/screenshots/20-link-preview.webp)

### Embedding a note

To show another note inside the current one, put a `!` in front of a wikilink on a line by itself. If the link includes a heading, only that section is shown.

```markdown
![[Q3 Plan]]
![[Q3 Plan#Budget]]
```

![A meeting note embedding the Budget section of Q3 Plan in a box headed "Q3 Plan › Budget"](/assets/screenshots/51-embed.webp)

### Links to notes that don't exist yet

Following a link to a missing note creates it.

### Renaming and moving

Renaming or moving a note or folder in Jetfold updates all links to it.

### Extracting part of a note

Select text and choose **Note → Extract Selection to New Note** to move it to a new note and leave a link in its place.

## Backlinks

The **Backlinks** tab in [Note Info](finding#note-info) (**ⓘ**, or ⌥⌘O) lists the notes that link to the current note, with the text around each link.

![Note Info on the Backlinks tab, listing two linking notes with snippets](/assets/screenshots/22-backlinks.webp)

## Web links

Standard Markdown links also work, like `[Jetfold](https://example.com)`. Press **⌥⌘K** (Link and Fill Title) to make a link from a URL with the page title filled in.

## Links from outside Jetfold

Choose **Note → Copy Link** to copy a `jetfold://` link that opens the note from other apps. See [Opening Jetfold from Other Apps](url-scheme).
