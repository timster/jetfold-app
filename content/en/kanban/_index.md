---
title: Kanban Boards
description: "Turn your Markdown notes into Kanban boards on Mac. Every card is a real note. Drag cards across columns to update their status."
type: features # the features page's layout: sections of text beside screenshots
heading: "Kanban boards built from your notes"
intro: "Stop splitting projects between a task board and a notes app. In Jetfold, every card is a real Markdown note. Drag cards across columns to update their status. Open one next to your board to see more detail."
closing: "Put your notes on the board"
screenshot: { src: screenshots/69-kanban-board.webp, alt: "A Kanban board of blog posts in four columns, Idea, Drafting, Editing, and Published, with previews, due dates, and tags on the cards" }
sections:
  - id: notes
    title: "Every card is a real note"
    text: "Skip the cramped description box. Click a card to open the full note next to your board. Your draft, checklists, links, and images are already right there."
    items:
      - "Edit notes beside the board, or double-click a card for its own window"
      - "Create new notes in any column with the folder, tags, and status already filled in"
      - "Show previews, tags, due dates, and properties on cards"
      - "Pin important notes to the top of a column"
    shots:
      - { src: screenshots/70-kanban-note.webp, alt: "A note open in the editor beside the board, with the card highlighted in the Drafting column", caption: "Writing beside the board" }

  - id: columns
    title: "Boards for any workflow"
    text: "Track a blog, a launch, a job search, or a reading list. Your folders stay put. Filter by folder or tag, pick a property for your columns, and name your stages."
    items:
      - "Build columns from any property, like `status` or `priority`"
      - "Scope a board to a folder, a tag, or all your notes"
      - "Drag columns to reorder them, or drop a card on New Column to make a new one"
      - "Fold away finished columns like Done or Published"
    guide: { text: "Kanban boards in the guide", page: "guide/views-and-tags.md#kanban-boards" }
    shots:
      - { src: screenshots/71-kanban-view-editor.webp, alt: "The view editor with Board chosen, a folder filter, and the names of four columns", caption: "Setting up a board" }

  - id: files
    title: "Still just plain text"
    text: "There is no database behind the board. A card's column is just one line at the top of the Markdown file. Drag a card and Jetfold updates the file. Edit the file in another app and the board updates right back."
    items:
      - "Column status lives in each note's Markdown front matter"
      - "Works with git, iCloud, Dropbox, or any folder sync"
      - "Updates live when another editor or script changes a note"
      - "Board layouts save to a plain JSON file in `.jetfold/views.json`"
    shots:
      - { src: screenshots/50-front-matter.webp, alt: "Front matter displayed as a properties panel: status, tags as chips, aliases, and a due date", caption: "The property behind the columns" }
---
