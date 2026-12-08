---
title: Formatting
weight: 5
description: Headings, lists, tables, math, and more
---

Type Markdown by hand, or use the [Format menu](writing#the-format-menu) and the [slash menu](writing#the-slash-menu).

## Headings

Start a line with one to six `#` characters and a space:

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## Emphasis

| You type | You see |
|---|---|
| `**bold**` or `__bold__` | **bold** |
| `*italic*` or `_italic_` | *italic* |
| `***bold italic***` | ***bold italic*** |
| `~~strikethrough~~` | ~~strikethrough~~ |
| `==highlight==` | highlighted text in your theme color |
| `` `inline code` `` | `inline code` in monospace |

## Lists

Start a line with `- ` for a bullet, or `1. ` for a numbered list. Press **Tab** or **⇧Tab** to change the indent.

Press **⌥↑** or **⌥↓** to move a list item, along with any sub-items, up or down.

## Tasks

Start a line with `- [ ] ` for a task, or `- [x] ` for a completed one. Press **⌘.** to tick it off.

Tasks from all your notes appear in the [Tasks view](views-and-tags#tasks-and-agenda). To give a task a deadline, add an [@date](finding#dates-and-the-agenda).

## Quotes

Start a line with `> `.

```markdown
> The best way to have a good idea
> is to have lots of ideas.
```

## Callouts

A callout is a quote that starts with a type in square brackets. Jetfold displays it as a tinted box with an icon:

```markdown
> [!warning] Mind the gap
> The platform is narrow here.
```

![Note, tip, warning, and caution callouts one after another](/assets/screenshots/45-callouts.webp)

The main types are `note`, `tip`, `important`, `warning`, and `caution`.

## Horizontal rules

A line containing only `---` is displayed as a horizontal divider.

## Links

**⌘-click** a link (`[text](https://example.com)`) to open it.

- **Paste a web address** to insert a link that shows the page title.
- **Paste a URL over selected text** to link that text to the URL.

For links between notes, [wikilinks](links) are usually more convenient.

## Code

Wrap text in backticks for inline code: `` `npm install` ``. For a code block, put code between two lines of three backticks, with a language name for syntax highlighting:

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

![Git Cheatsheet: code blocks with syntax colors and small language labels](/assets/screenshots/14-code-blocks.webp)

## Tables

Jetfold renders Markdown tables as a grid you edit in place:

```markdown
| Fruit  | Color  | Price |
|--------|--------|------:|
| Apple  | Red    | 1.20  |
| Banana | Yellow | 0.50  |
```

Hover over the edge of a row or column for a grip that sorts, aligns, deletes, or moves it.

![The Sourdough recipe with a rendered ingredients table, right-aligned numbers, and a numbered method below](/assets/screenshots/15-table.webp)

## Math

Write LaTeX math between dollar signs: `$E = mc^2$` for a formula in the line, or `$$` lines for a block:

```markdown
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

Dollar amounts like "$5 and $10" stay plain text.

![Statistics Basics with inline math in a sentence and a display formula below it](/assets/screenshots/16-math.webp)

## Diagrams

Jetfold renders `mermaid` code blocks as diagrams.

````markdown
```mermaid
flowchart LR
  Idea --> Draft --> Review{Good?}
  Review -- yes --> Publish
  Review -- no --> Draft
```
````

![A flowchart drawn from a mermaid block, beside the same block being edited with a preview underneath](/assets/screenshots/55-diagram.webp)

For all diagram types, see the [Mermaid documentation](https://mermaid.js.org/intro/).

### Icons in diagrams

Flowcharts and state diagrams can show icons from [Font Awesome Free](https://fontawesome.com/search?ic=free-collection). Type `fa:fa-` and the icon's name in a label to put the icon beside the text. In a flowchart, you can also use an icon as the whole node: give the node a label, then set an `icon` on the next line.

````markdown
```mermaid
flowchart LR
  db[fa:fa-database Orders] --> team
  team["Support"]
  team@{ icon: "fa:address-book" }
```
````

Leave `fa-` off the name when the icon is the node. Start with `far:` instead of `fa:` for an outlined icon, or `fab:` for a brand logo such as `fab:fa-github`. Icons don't appear in sequence diagrams.

## Images

Use `![description](path/to/image.png)` for inline images, or drag and paste directly; see [Images](images).

## Footnotes

Put `[^1]` in the text and define it on a line starting with `[^1]:`. Hover over a footnote number to read it.

```markdown
Mars has two moons[^1].

[^1]: Phobos and Deimos.
```

## Comments

Text inside `<!-- like this -->` stays in the file but is hidden in exports. Press **⌘/** to comment out the selection or current line.

## Properties

YAML front matter between two `---` lines at the top of a note displays as a properties panel.

```markdown
---
status: draft
tags: [work, q3]
due: 2026-10-20
---
```

![Front matter displayed as a properties panel: status, tags as chips, aliases, and a due date](/assets/screenshots/50-front-matter.webp)

## A formatting cheat sheet

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ~~strike~~  ==highlight==  `code`

- bullet
    - nested bullet
1. numbered
- [ ] task @2026-10-10
- [x] done task

> quote

> [!tip] Callout title
> callout text

[link](https://example.com)   [[Wikilink]]   #tag   ![image](</.assets/photo.png>)

| A | B |
|---|---|
| 1 | 2 |

footnote[^1]

[^1]: the footnote

$inline math$

$$
display math
$$

---
```
