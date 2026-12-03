---
title: Features
layout: features
description: "Everything Jetfold does: a live-preview Markdown editor, links between notes, tasks and an agenda, canvases, git history, exports, and more."
heading: Everything in the box
intro: |
  Jetfold has tools for writing, linking, finding, and planning.  
  Your notes remain plain text on your Mac.
closing: See it for yourself

# Each section of the page: `items` may use Markdown; `guide` is the guide page it links to; each
# screenshot is in assets/, shown at its full column width unless it has a `width` in pixels.
sections:
  - id: writing
    title: Writing
    text: You see formatting as you write, and the file underneath remains plain Markdown.
    items:
      - Tables you edit in place
      - Callouts, footnotes, and math
      - Syntax highlighting for code
      - Diagrams drawn from text
      - A slash menu for inserting blocks
      - Multiple cursors and regex find
      - A built-in calculator
      - Images you resize by dragging
      - Vim mode and line numbers
      - Focus mode
    guide: { text: Writing in the guide, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: A recipe with a rendered ingredients table and a numbered method, caption: Edit a table in place. }
      - { src: screenshots/45-callouts.webp, alt: "Note, tip, warning, and caution callouts", caption: Callouts }
      - { src: screenshots/48-slash-menu.webp, alt: "The slash menu, grouped into Text, Lists, Callouts, Blocks, Insert, and Templates", caption: The slash menu }
      - { src: screenshots/55-diagram.webp, alt: "A flowchart drawn from a mermaid block, beside the block being edited", caption: A flowchart drawn from a few lines of text }

  - id: linking
    title: Linking
    text: Link notes to each other. Links update when you rename or move a note.
    items:
      - Links to notes and headings
      - Previews when you point at a link
      - Backlinks
      - Embeds from other notes
      - Turn a selection into a new note
      - Titles filled in for pasted web links
    guide: { text: Links in the guide, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "The pointer resting on a wikilink, with the linked note shown rendered beside it", caption: Point at a link to preview the note. }
      - { src: screenshots/22-backlinks.webp, alt: Note Info listing two notes that link here, caption: Backlinks, width: 220 }
      - { src: screenshots/51-embed.webp, alt: A meeting note embedding the Budget section of another note, caption: Embeds }

  - id: finding
    title: Finding
    text: Search all your notes, including text in photos and scans.
    items:
      - Instant full-text search
      - Text in photos and scans
      - Nested tags
      - An agenda of dated tasks and events
      - Custom views
      - Back and forward between notes
      - Word counts and an outline
    guide: { text: Finding things in the guide, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "The Tasks view: overdue, today's, and upcoming tasks, with the selected task's note open beside it", caption: Open tasks from all your notes }
      - { src: screenshots/25-search.webp, alt: "Search in Notes with results for load test, with highlighted snippets", caption: Search in Notes }
      - { src: screenshots/60-view-editor.webp, alt: "The view editor with an icon, a name, filters, and a live preview", caption: The view editor, width: 300 }

  - id: organizing
    title: Organizing
    text: Notes are just Markdown files. If you change them in other apps, your changes are reflected in Jetfold.
    items:
      - One, two, or three columns
      - Drag and drop for notes, folders, and files
      - Pinned and read-only notes
      - Multi-note editing
      - Notes in separate windows
      - Customizable sidebar with custom views
    guide: { text: Folders and notes in the guide, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: Three daily notes selected in the list and shown one after another in the editor, caption: Three daily notes shown together }
      - { src: screenshots/05-sidebar.webp, alt: "The sidebar with folders, note counts, and the Tags group", caption: The sidebar, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "The sidebar with Work, This Week, Reading, and Active views", caption: Views in the sidebar, width: 170 }

  - id: canvases
    title: Canvases
    text: Arrange notes, text cards, and images on an endless canvas.
    items:
      - Notes as cards on the board
      - Images, files, and web links
      - Labels, groups, and colors
      - Included in search and backlinks
      - Export to PDF, PNG, HTML, or Markdown
      - Fully supports JSON Canvas
    guide: { text: Canvases in the guide, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "A canvas planning a launch: text cards, two note cards, an image, and a group, joined by labelled arrows", caption: A canvas for planning a launch }

  - id: capture
    title: Daily notes and capture
    text: Write down a thought from any app, and find notes by date in the calendar.
    items:
      - A shortcut that opens today's note
      - A calendar of daily notes and due dates
      - Templates
      - Send text from any app
      - Links that open a note from other apps
    guide: { text: Daily notes in the guide, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: The sidebar calendar with dots under days that have notes and tasks, caption: The calendar }
      - { src: screenshots/54-templates.webp, alt: "New Note from Template, listing Meeting, Book Review, and Weekly Plan", caption: Templates }

  - id: mac
    title: Part of your Mac
    text: Jetfold works with Continuity Camera, widgets, Focus, Shortcuts, and Spotlight.
    items:
      - Photos, scans, and sketches from your iPhone
      - Copy text from pictures
      - A Today widget
      - Focus filters
      - Shortcuts, Siri, Spotlight, and Share
      - A toolbar you can customize
    guide: { text: Jetfold and other apps in the guide, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "The right-click menu in a note, with Take Photo, Scan Documents, and Add Sketch under the iPhone's name", caption: "Photos, scans, and sketches from your iPhone." }
      - { src: screenshots/66-today-widget.webp, alt: "The medium Today widget on the desktop: the date beside an open task and an event due today", caption: The Today widget, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "Jetfold's Focus filter in System Settings, with Workspace and Show", caption: Focus filters, width: 260 }

  - id: git
    title: Git
    text: If your notes folder is a git repository, you can restore earlier versions of a note without opening Terminal.
    items:
      - A list of changed notes
      - Changed lines are marked in the editor
      - The full history of a note
      - Restore an earlier version
      - Commit without leaving Jetfold
    guide: { text: Git in the guide, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: The history of a note with the lines changed since the selected version, caption: Earlier versions of a note }
      - { src: screenshots/36-changed-lines.webp, alt: Changed-line marks in the margin, caption: Changed lines in the margin }
      - { src: screenshots/38-commit.webp, alt: Commit Changes with a message field and the list of changed notes, caption: Commit Changes }

  - id: sharing
    title: Sharing
    text: Export a note as a formatted document, images included, or present it as slides.
    items:
      - PDF and HTML, with images
      - EPUB for e-readers
      - TextBundle and plain text
      - Full-screen slides from any note
    guide: { text: Exporting in the guide, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: A note exported as a PDF, caption: PDF }
      - { src: screenshots/44-epub.webp, alt: A note exported as EPUB in a book reader, caption: EPUB }

  - id: calm
    title: Peace of mind
    text: Notes are saved as you type. If another app changes a note you're editing, you choose which version to keep.
    items:
      - Saved as you type
      - Live updates from other apps
      - No silent overwrites
      - A list of unused attachments
      - Works with iCloud Drive
      - "No account or analytics, and [no data collected](privacy.md)"
    guide: { text: Saving in the guide, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "The This note changed on disk bar, with Keep Mine and Use Disk Version", caption: Choose which version to keep. }
      - { src: screenshots/59-unused-attachments.webp, alt: The Unused Attachments sheet listing images and a PDF, caption: Unused attachments }
---
