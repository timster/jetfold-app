---
title: Settings and Themes
weight: 15
description: Themes, fonts, and where things go
---

Settings are saved in the notes folder of the open [workspace](getting-started.md#choosing-your-notes-folder), so they apply wherever you open that folder.

## Appearance

![Settings → Appearance: the Appearance switch and theme previews, with Jetfold selected](/assets/screenshots/40-settings-general.webp)

### Appearance and theme

Jetfold has eleven built-in themes, each with light and dark versions ([see them all](/themes/)). The Jetfold theme also uses the accent color you set in **System Settings → Appearance**.

![The main window in the Catppuccin theme, light: sidebar, note list, and editor in matching soft lavender greys with mauve selections](/assets/screenshots/41-theme-catppuccin.webp)

![The same window in the Nord theme, dark](/assets/screenshots/42-theme-nord.webp)

### Your own theme

To give a workspace a custom theme, add a file called `theme.json` to the `.jetfold` folder inside the notes folder. The file names a built-in theme to start from and lists only the colors to change, so it can be as short as one color:

```json
{
  "name": "Forest",
  "base": "nord",
  "light": {
    "accent": "#2f7d4f",
    "selection": "#2f7d4f",
    "surface": "#f7f5ef",
    "sidebar": "#f7f5ef"
  },
  "dark": {
    "accent": "#7fd1a0",
    "selection": "#3f8f5f",
    "on-selection": "#ffffff"
  }
}
```

**`base`** is the built-in theme to start from: `jetfold`, `ayu`, `catppuccin`, `dracula`, `gruvbox`, `high-contrast`, `kanagawa`, `nord`, `rose-pine`, `solarized`, or `tokyo-night`. Colors can be any CSS color. Your theme appears as **Workspace**, and the preview updates as you edit the file. Anyone who opens the notes folder can use the theme.

#### The colors

| Key | Used for |
|---|---|
| `surface` | The note, the note list, and the window behind them |
| `sidebar` | The sidebar background (transparent in the Jetfold theme, so the system sidebar shows through) |
| `bg` | Text fields in the find bar |
| `text`, `muted` | Text, and quieter text (previews, dates, counts, Markdown symbols) |
| `border` | Column dividers, table lines, quote bars, rules |
| `hover` | Buttons in the find bar when the pointer is over them |
| `accent`, `accent-text`, `on-accent` | The accent color; links and accent-colored text; text on the accent |
| `accent-soft` | Light accent backgrounds: `#tags`, `@dates`, selected table cells |
| `selection`, `on-selection` | A selected row (sidebar, note list, palette) and the text on it |
| `selection-blur` | A selected row while you're typing in another part of the window, and selected text |
| `highlight-bg` | `==highlights==` |
| `code-bg` | Code, code blocks, and table headers |
| `find-match`, `find-current` | Find results in the note, and the current one |
| `danger` | Errors, deletions |
| `warn`, `warn-soft` | Warnings, and the "changed on disk" bar |
| `git-added`, `git-modified`, `git-removed` | Git letters, folder dots, and changed-line marks |
| `syn-keyword`, `syn-string`, `syn-comment`, `syn-number`, `syn-function`, `syn-type`, `syn-property` | Code highlighting |

## Notes

In the **Notes** settings, you can set the [daily note path](daily-notes-and-inbox.md#where-daily-notes-are-saved) and [daily template](daily-notes-and-inbox.md#a-template-for-daily-notes), the [templates folder](daily-notes-and-inbox.md#templates), the [inbox folder](daily-notes-and-inbox.md#the-inbox), and the [image path](images.md#where-images-are-saved).

### Find text in images and PDFs

On by default. Text is recognized on your Mac. See [Text in images and PDFs](images.md#text-in-images-and-pdfs).

### Deleted notes

**Trash folder** keeps deleted notes in a `.trash` folder in your notes folder, where your sync service syncs them.
