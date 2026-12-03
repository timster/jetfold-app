---
title: Jetfold
description: Jetfold is a native Mac app for notes kept as plain Markdown files in a folder you choose.

# The headline's **bold** and *italic* words show their Markdown markers when the cursor reaches
# them or you point at them, like the editor (assets/js/home.js).
headline: Notes in **plain text files**, with the formatting *out of sight*.
# The lede, one line each on wider screens.
lede:
  - Jetfold is a **native Mac app** for a folder of **plain .md files**.
  - Your notes remain on your Mac. You don't need an account, and nothing is tracked.
guideButton: Read the guide
screenshot: { src: screenshots/01-main-window.webp, alt: "The main window in three-column layout: the sidebar with views, folders, and the calendar, the notes in the Projects folder, and the Garden Redesign note with a picture, a task list, and a tag" }

# Rows of text beside screenshots, alternating sides. `band` (dark or light) sets a row on a band of color; `button` links to a page; `tiles` are shown
# under the row, each with a Heroicons icon from layouts/_partials/icon.html and linking to its `page` in the guide.
rows:
  - title: More room to think
    band: dark
    text: Lay out ideas that don't fit on a page, and add photos and sketches from your iPhone.
    button: { text: See all the features, page: features.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "A canvas planning a launch: a text card, two note cards, and a group holding a whiteboard photo and a checklist, joined by labelled arrows", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: Canvases, text: "Arrange notes, text cards, and images on an endless board." }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: From your iPhone, text: "Add photos, scans, or sketches directly from your iPhone." }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: Text in pictures, text: Search for words in your photos and scans. }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: Today widget, text: The Today widget can be added to your Mac's desktop. }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: Focus filters, text: Works with Focus filters built into your Mac. }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: Your toolbar, text: "Fully customizable toolbar, like a native Mac app should have." }

  - title: Everything is a keystroke away
    text: Open notes, search, and run commands without reaching for the mouse.
    shots:
      - { src: screenshots/23-command-palette.webp, alt: "The command palette open over a note, listing commands with their shortcuts" }

  - title: Connect your ideas
    text: Type `[[` to link to another note. Links update when you rename or move a note.
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "Wikilink autocomplete after typing [[Or: Orbital Mechanics, or a new note called Or" }

  - title: Plan your days
    text: Tasks with dates and other dates in your notes appear in the Agenda.
    shots:
      - { src: screenshots/29-agenda.webp, alt: "The Agenda view: dated tasks and events grouped under Overdue, Today, Tomorrow, and Next 7 days", width: 250 }

  - title: Simple when you want it
    text: If you only want a folder of notes and an editor, hide the rest in the View menu.
    shots:
      - { src: screenshots/61-minimal.webp, alt: "Jetfold with everything turned off but the folders: the notes folder and subfolders, a list of plain note titles, and the Garden Redesign note" }

  - title: Git, without the terminal
    text: If your notes folder is a git repository, you can see what changed and restore earlier versions of a note. You choose when to commit.
    shots:
      - { src: screenshots/37-history.webp, alt: "The history of Atlas Launch Plan: the list of versions on the left and, on the right, the lines changed since the selected version in red and green" }

  - title: Themes
    band: light
    text: Themes set the colors for the whole window.
    button: { text: Try them on, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: "The main window in the Catppuccin theme, light" }
      - { src: screenshots/42-theme-nord.webp, alt: "The main window in the Nord theme, dark" }

closing:
  heading: Get Jetfold for your Mac
  text: |
    Jetfold requires macOS 14 or later.

    Read about all the features in the [feature tour](features.md) and the [guide](guide).
---
