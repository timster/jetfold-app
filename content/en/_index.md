---
title: Jetfold
description: Jetfold is a native Mac app for notes kept as plain Markdown files in a folder you choose.

# The headline's **bold** and *italic* words show their Markdown markers when the cursor reaches
# them or you point at them, like the editor (assets/js/home.js).
headline: Notes in **plain text files**, with the formatting *out of sight*.
# The lede, one line each on wider screens.
lede:
  - Jetfold is a **native Mac app** for a folder of **plain .md files**.
  - Your notes stay on your Mac. No account, no tracking.
guideButton: Read the guide
screenshot: { src: screenshots/01-main-window.webp, alt: "The main window in three-column layout: the sidebar with views, folders, and the calendar, the notes in the Projects folder, and the Garden Redesign note with a picture, a task list, and a tag" }

# Rows of text beside screenshots, alternating sides. `band` (dark or light) sets a row on a band of color; `button` links to a page; `tiles` are shown
# under the row, each with a Heroicons icon from layouts/_partials/icon.html and linking to its `page` in the guide.
rows:
  - title: From idea to done
    band: dark
    text: "Turn your notes into a Kanban board. Drag a card when things move along, and the note keeps up."
    button: { text: Explore Kanban boards, page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "A Kanban board of blog posts in four columns, Idea, Drafting, Editing, and Published, with previews, due dates, and tags on the cards", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: Canvases, text: "Arrange notes, text cards, and images on an endless board." }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: From your iPhone, text: "Take photos, scan documents, or sketch straight into a note." }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: Text in images, text: Search text inside your photos and scanned PDFs. }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: Today widget, text: See today's tasks and events right on your desktop. }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: Focus filters, text: Switch workspaces or views automatically with macOS Focus. }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: Your toolbar, text: "Customize the toolbar with the actions you use." }

  - title: Everything is a keystroke away
    text: Open notes, search, and run commands without reaching for the mouse.
    shots:
      - { src: screenshots/23-command-palette.webp, alt: "The command palette open over a note, listing commands with their shortcuts" }

  - title: Connect your ideas
    text: Type `[[` to link to another note. Links update when you rename or move a note.
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "Wikilink autocomplete after typing [[Or: Orbital Mechanics, or a new note called Or" }

  - title: Plan your days
    text: Dated tasks and events appear in the Agenda.
    shots:
      - { src: screenshots/29-agenda.webp, alt: "The Agenda view: dated tasks and events grouped under Overdue, Today, Tomorrow, and Next 7 days", width: 250 }

  - title: Simple when you want it
    text: Hide everything except your folders and the editor.
    shots:
      - { src: screenshots/61-minimal.webp, alt: "Jetfold with everything turned off but the folders: the notes folder and subfolders, a list of plain note titles, and the Garden Redesign note" }

  - title: Git, without the terminal
    text: Works with any git-backed notes folder—see diffs, restore earlier versions, and commit when you're ready.
    shots:
      - { src: screenshots/37-history.webp, alt: "The history of Atlas Launch Plan: the list of versions on the left and, on the right, the lines changed since the selected version in red and green" }

  - title: Themes
    band: light
    text: Eleven built-in light and dark themes that style the entire window.
    button: { text: Try them on, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: "The main window in the Catppuccin theme, light" }
      - { src: screenshots/42-theme-nord.webp, alt: "The main window in the Nord theme, dark" }

closing:
  heading: Get Jetfold for your Mac
  text: |
    Jetfold requires macOS 14 or later.

    Explore all [features](features.md) or read the [guide](guide).
---
