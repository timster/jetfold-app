---
title: Features
description: "Everything Jetfold does: a live-preview Markdown editor, links between notes, tasks and an agenda, Kanban boards, canvases, git history, exports, and more."
heading: Everything in the box
intro: |
  Fast, native, and built around plain Markdown files on your Mac.
closing: See it for yourself

# Each section of the page: `items` may use Markdown; `guide` is the guide page it links to; each
# screenshot is in assets/, shown at its full column width unless it has a `width` in pixels.
sections:
  - id: writing
    title: Writing
    text: See formatting as you write while the file underneath stays plain Markdown.
    items:
      - Tables edited in place
      - Callouts, footnotes, and math
      - Syntax-highlighted code blocks
      - Mermaid diagrams
      - Slash menu for inserting blocks
      - Multiple cursors and regex find
      - Built-in calculator
      - Drag-to-resize images
      - Vim mode and line numbers
      - Focus mode
    guide: { text: Writing in the guide, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: A recipe with a rendered ingredients table and a numbered method, caption: In-place table editing }
      - { src: screenshots/45-callouts.webp, alt: "Note, tip, warning, and caution callouts", caption: Callouts }
      - { src: screenshots/48-slash-menu.webp, alt: "The slash menu, grouped into Text, Lists, Callouts, Blocks, Insert, and Templates", caption: Slash menu }
      - { src: screenshots/55-diagram.webp, alt: "A flowchart drawn from a mermaid block, beside the block being edited", caption: Mermaid diagram }

  - id: linking
    title: Linking
    text: Link notes and headings. Links update automatically when you rename or move a note.
    items:
      - Links to notes and headings
      - Hover previews for links
      - Backlinks
      - Embeds from other notes
      - Extract selection to a new note
      - Automatic titles for pasted URLs
    guide: { text: Links in the guide, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "The pointer resting on a wikilink, with the linked note shown rendered beside it", caption: Link preview }
      - { src: screenshots/22-backlinks.webp, alt: Note Info listing two notes that link here, caption: Backlinks, width: 220 }
      - { src: screenshots/51-embed.webp, alt: A meeting note embedding the Budget section of another note, caption: Note embeds }

  - id: finding
    title: Finding
    text: Search across all your notes, including text inside images and PDFs.
    items:
      - Instant full-text search
      - Text recognition in images and PDFs
      - Nested tags
      - Agenda for dated tasks and events
      - Custom views
      - Back and forward navigation
      - Word counts and outline
    guide: { text: Finding things in the guide, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "The Tasks view: overdue, today's, and upcoming tasks, with the selected task's note open beside it", caption: Tasks view }
      - { src: screenshots/25-search.webp, alt: "Search in Notes with results for load test, with highlighted snippets", caption: Search in Notes }
      - { src: screenshots/60-view-editor.webp, alt: "The view editor with an icon, a name, filters, and a live preview", caption: Custom view editor, width: 300 }

  - id: organizing
    title: Organizing
    text: Changes made in Finder or other apps appear in Jetfold right away.
    items:
      - One, two, or three columns
      - Drag and drop for notes, folders, and files
      - Pinned and read-only notes
      - Multi-note editing
      - Notes in separate windows
      - Customizable sidebar with custom views
    guide: { text: Folders and notes in the guide, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: Three daily notes selected in the list and shown one after another in the editor, caption: Multi-note editing }
      - { src: screenshots/05-sidebar.webp, alt: "The sidebar with folders, note counts, and the Tags group", caption: Sidebar, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "The sidebar with Work, This Week, Reading, Active, and Blog views", caption: Custom views, width: 170 }

  - id: boards
    title: "Kanban boards"
    text: "See your notes as cards, and drag them along as the work moves."
    items:
      - "Notes open beside the board"
      - "Previews, tags, and properties on cards"
      - "Columns from any property, like status or priority"
      - "Boards for a folder, a tag, or everything"
      - "Drag to reorder columns"
    guide: { text: "More about Kanban boards", page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "A Kanban board of blog posts in four columns, Idea, Drafting, Editing, and Published, with previews, due dates, and tags on the cards", caption: "Kanban board" }

  - id: canvases
    title: Canvases
    text: Arrange notes, text cards, and images on an endless board.
    items:
      - Notes as cards on the board
      - Images, files, and web links
      - Labels, groups, and colors
      - Included in search and backlinks
      - Export to PDF, PNG, HTML, or Markdown
      - JSON Canvas format
    guide: { text: Canvases in the guide, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "A canvas planning a launch: text cards, two note cards, an image, and a group, joined by labelled arrows", caption: Launch planning canvas }

  - id: capture
    title: Daily notes and capture
    text: Capture text from any app and browse notes by date in the calendar.
    items:
      - Shortcut for today's note
      - Calendar of daily notes and due dates
      - Your Mac's calendar events, with meeting notes
      - Templates with date placeholders
      - Capture text from any app
      - "`jetfold://` links for other apps"
    guide: { text: Daily notes in the guide, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: The sidebar calendar with dots under days that have notes and tasks, caption: Sidebar calendar }
      - { src: screenshots/54-templates.webp, alt: "New Note from Template, listing Meeting, Book Review, and Weekly Plan", caption: Templates }

  - id: mac
    title: Part of your Mac
    text: Built for macOS with Continuity Camera, widgets, Focus, Shortcuts, and Spotlight.
    items:
      - Photos, scans, and sketches from iPhone
      - Copy text from images
      - Today widget
      - Focus filters
      - Shortcuts, Siri, Spotlight, and Share
      - Customizable toolbar
    guide: { text: Jetfold and other apps in the guide, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "The right-click menu in a note, with Take Photo, Scan Documents, and Add Sketch under the iPhone's name", caption: Insert from iPhone }
      - { src: screenshots/66-today-widget.webp, alt: "The medium Today widget on the desktop: the date beside an open task and an event due today", caption: Today widget, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "Jetfold's Focus filter in System Settings, with Workspace and Show", caption: Focus filter, width: 260 }

  - id: git
    title: Git
    text: View diffs, browse note history, and commit directly in any git-backed folder.
    items:
      - Changed-notes status badges
      - Changed-line markers in the margin
      - Per-note commit history
      - One-click restore of earlier versions
      - Built-in commit sheet
    guide: { text: Git in the guide, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: The history of a note with the lines changed since the selected version, caption: Note history }
      - { src: screenshots/36-changed-lines.webp, alt: Changed-line marks in the margin, caption: Changed-line margin markers }
      - { src: screenshots/38-commit.webp, alt: Commit Changes with a message field and the list of changed notes, caption: Commit Changes }

  - id: sharing
    title: Sharing
    text: Export formatted documents with images included, or present any note as slides.
    items:
      - PDF and HTML, with embedded images
      - Word and PowerPoint
      - EPUB
      - Several notes, a folder, or a tag in one document
      - TextBundle and plain text
      - Full-screen slide presentations
    guide: { text: Exporting in the guide, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: A note exported as a PDF, caption: PDF export }
      - { src: screenshots/44-epub.webp, alt: A note exported as EPUB in a book reader, caption: EPUB export }

  - id: calm
    title: Peace of mind
    text: Notes save as you type, and outside edits never silently overwrite your work.
    items:
      - Live updates from other apps and sync services
      - Conflict bar when a note changes on disk
      - Unused attachments finder
      - iCloud Drive compatible
      - "No account, no analytics, [no data collected](privacy.md)"
    guide: { text: Saving in the guide, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "The This note changed on disk bar, with Keep Mine and Use Disk Version", caption: Conflict resolution bar }
      - { src: screenshots/59-unused-attachments.webp, alt: The Unused Attachments sheet listing images and a PDF, caption: Unused attachments }
---
