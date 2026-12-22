---
title: Funktionen
description: "Alles, was Jetfold kann: ein Markdown-Editor mit Live-Vorschau, Links zwischen Notizen, Aufgaben und eine Agenda, Kanban-Boards, Leinwände, Git-Verlauf, Exporte und mehr."
heading: Alles dabei
intro: |
  Schnell, nativ und rund um reine Markdown-Dateien auf deinem Mac gebaut.
closing: Probier es selbst aus

sections:
  - id: writing
    title: Schreiben
    text: Du siehst die Formatierung beim Schreiben, während die Datei darunter reines Markdown bleibt.
    items:
      - Direkt bearbeitbare Tabellen
      - Hinweisboxen, Fußnoten und Formeln
      - Codeblöcke mit Syntaxhervorhebung
      - Mermaid-Diagramme
      - Schrägstrich-Menü zum Einfügen von Blöcken
      - Mehrere Cursor und Suche mit regulären Ausdrücken
      - Eingebauter Rechner
      - Bilder per Ziehen skalieren
      - Vim-Modus und Zeilennummern
      - Fokusmodus
    guide: { text: Schreiben in der Anleitung, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: Ein Rezept mit einer Zutatentabelle und nummerierten Schritten, caption: Tabellen direkt bearbeiten }
      - { src: screenshots/45-callouts.webp, alt: "Hinweisboxen für Notiz, Tipp, Warnung und Vorsicht", caption: Hinweisboxen }
      - { src: screenshots/48-slash-menu.webp, alt: "Das Schrägstrich-Menü, gruppiert in Text, Listen, Hinweisboxen, Blöcke, Einfügen und Vorlagen", caption: Schrägstrich-Menü }
      - { src: screenshots/55-diagram.webp, alt: "Ein Flussdiagramm aus einem Mermaid-Block, neben dem Block, der gerade bearbeitet wird", caption: Mermaid-Diagramm }

  - id: linking
    title: Verlinken
    text: Verlinke Notizen und Überschriften. Links werden automatisch aktualisiert, wenn du eine Notiz umbenennst oder verschiebst.
    items:
      - Links zu Notizen und Überschriften
      - Link-Vorschau beim Drüberfahren
      - Rückverweise
      - Eingebettete Inhalte aus anderen Notizen
      - Auswahl in neue Notiz auslagern
      - Automatische Titel für eingefügte URLs
    guide: { text: Links und Wikilinks in der Anleitung, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "Der Zeiger auf einem Wikilink, daneben die verlinkte Notiz", caption: Link-Vorschau }
      - { src: screenshots/22-backlinks.webp, alt: "„Notizinfo“ mit zwei Notizen, die hierher verlinken", caption: Rückverweise, width: 220 }
      - { src: screenshots/51-embed.webp, alt: Eine Besprechungsnotiz, die den Abschnitt Budget einer anderen Notiz einbettet, caption: Eingebettete Notizen }

  - id: finding
    title: Finden
    text: Durchsuche alle deine Notizen, auch Text in Bildern und PDFs.
    items:
      - Sofortige Volltextsuche
      - Texterkennung in Bildern und PDFs
      - Verschachtelte Tags
      - Agenda für datierte Aufgaben und Termine
      - Eigene Ansichten
      - Vor- und Zurück-Navigation
      - Wortzahlen und Gliederung
    guide: { text: Dinge finden in der Anleitung, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "Die Ansicht „Aufgaben“: überfällige, heutige und anstehende Aufgaben, daneben die Notiz der ausgewählten Aufgabe", caption: Aufgabenansicht }
      - { src: screenshots/25-search.webp, alt: "„In Notizen suchen“ mit Ergebnissen für load test und hervorgehobenen Ausschnitten", caption: In Notizen suchen }
      - { src: screenshots/60-view-editor.webp, alt: "Der Ansichten-Editor mit Symbol, Name, Filtern und Live-Vorschau", caption: Editor für eigene Ansichten, width: 300 }

  - id: organizing
    title: Ordnen
    text: Änderungen aus dem Finder oder anderen Apps erscheinen sofort in Jetfold.
    items:
      - Eine, zwei oder drei Spalten
      - Ziehen und Ablegen für Notizen, Ordner und Dateien
      - Angeheftete und schreibgeschützte Notizen
      - Mehrere Notizen gleichzeitig bearbeiten
      - Notizen in eigenen Fenstern
      - Eine anpassbare Seitenleiste mit eigenen Ansichten
    guide: { text: Ordner und Notizen in der Anleitung, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: Drei Tagesnotizen in der Liste ausgewählt und im Editor untereinander angezeigt, caption: Mehrere Notizen gleichzeitig bearbeiten }
      - { src: screenshots/05-sidebar.webp, alt: "Die Seitenleiste mit Ordnern, Notizzahlen und der Gruppe „Tags“", caption: Seitenleiste, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "Die Seitenleiste mit den Ansichten Work, This Week, Reading, Active und Blog", caption: Eigene Ansichten, width: 170 }

  - id: boards
    title: "Kanban-Boards"
    text: "Sieh deine Notizen als Karten und zieh sie weiter, wenn die Arbeit vorangeht."
    items:
      - "Notizen öffnen sich neben dem Board"
      - "Vorschauen, Tags und Eigenschaften auf den Karten"
      - "Spalten aus jeder Eigenschaft, etwa Status oder Priorität"
      - "Boards für einen Ordner, einen Tag oder alles"
      - "Spalten durch Ziehen umordnen"
    guide: { text: "Mehr über Kanban-Boards", page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "Ein Kanban-Board mit Blogbeiträgen in den vier Spalten Idea, Drafting, Editing und Published, mit Vorschauen, Fälligkeiten und Tags auf den Karten", caption: "Kanban-Board" }

  - id: canvases
    title: Leinwände
    text: Ordne Notizen, Textkarten und Bilder auf einer endlosen Fläche an.
    items:
      - Notizen als Karten auf der Leinwand
      - Bilder, Dateien und Weblinks
      - Beschriftungen, Gruppen und Farben
      - In Suche und Rückverweisen enthalten
      - Export als PDF, PNG, HTML oder Markdown
      - JSON-Canvas-Format
    guide: { text: Leinwände in der Anleitung, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "Eine Leinwand zur Planung eines Starts: Textkarten, zwei Notizkarten, ein Bild und eine Gruppe, verbunden durch beschriftete Pfeile", caption: Leinwand zur Startplanung }

  - id: capture
    title: Tagesnotizen und Erfassen
    text: Erfasse Text aus jeder App und stöbere im Kalender nach Datum durch deine Notizen.
    items:
      - Kurzbefehl für die heutige Notiz
      - Kalender mit Tagesnotizen und Fälligkeiten
      - Kalenderereignisse deines Mac mit Meeting-Notizen
      - Vorlagen mit Datums-Platzhaltern
      - Text aus jeder App erfassen
      - "`jetfold://`-Links für andere Apps"
    guide: { text: Tagesnotizen in der Anleitung, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: Der Kalender in der Seitenleiste mit Punkten unter Tagen mit Notizen und Aufgaben, caption: Kalender in der Seitenleiste }
      - { src: screenshots/54-templates.webp, alt: "„Neue Notiz aus Vorlage“ mit Meeting, Book Review und Weekly Plan", caption: Vorlagen }

  - id: mac
    title: Teil deines Mac
    text: Für macOS gebaut – mit Integrationskamera, Widgets, Fokus, Kurzbefehlen und Spotlight.
    items:
      - Fotos, Scans und Skizzen vom iPhone
      - Text aus Bildern kopieren
      - Heute-Widget
      - Fokusfilter
      - Kurzbefehle, Siri, Spotlight und Teilen
      - Anpassbare Symbolleiste
    guide: { text: Jetfold aus anderen Apps öffnen in der Anleitung, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "Das Kontextmenü einer Notiz mit „Foto aufnehmen“, „Dokumente scannen“ und „Skizze hinzufügen“ unter dem Namen des iPhone", caption: Vom iPhone einfügen }
      - { src: screenshots/66-today-widget.webp, alt: "Das mittelgroße Heute-Widget auf dem Schreibtisch: das Datum neben einer offenen Aufgabe und einem Termin für heute", caption: Heute-Widget, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "Der Fokusfilter von Jetfold in den Systemeinstellungen mit Workspace und Show", caption: Fokusfilter, width: 260 }

  - id: git
    title: Git
    text: Sieh Unterschiede, durchstöbere den Notizverlauf und committe direkt in jedem Git-Ordner.
    items:
      - Statusmarkierungen für geänderte Notizen
      - Markierungen für geänderte Zeilen am Rand
      - Commit-Verlauf pro Notiz
      - Frühere Versionen mit einem Klick wiederherstellen
      - Integrierter Commit-Dialog
    guide: { text: Git-Integration in der Anleitung, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: Der Verlauf einer Notiz mit den seit der ausgewählten Version geänderten Zeilen, caption: Notizverlauf }
      - { src: screenshots/36-changed-lines.webp, alt: Markierungen für geänderte Zeilen am Rand, caption: Randmarkierungen für Änderungen }
      - { src: screenshots/38-commit.webp, alt: "„Änderungen committen“ mit einem Feld für die Nachricht und der Liste der geänderten Notizen", caption: Änderungen committen }

  - id: sharing
    title: Teilen
    text: Exportiere formatierte Dokumente inklusive Bildern oder präsentiere jede Notiz als Folien.
    items:
      - PDF und HTML mit eingebetteten Bildern
      - Word und PowerPoint
      - EPUB
      - Mehrere Notizen, ein Ordner oder ein Tag in einem Dokument
      - TextBundle und reiner Text
      - Vollbild-Folienpräsentationen
    guide: { text: Exportieren in der Anleitung, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: Eine als PDF exportierte Notiz, caption: PDF-Export }
      - { src: screenshots/44-epub.webp, alt: Eine als EPUB exportierte Notiz in einem E-Book-Reader, caption: EPUB-Export }

  - id: calm
    title: Sorgenfrei
    text: Notizen werden beim Tippen gesichert, und externe Änderungen überschreiben deine Arbeit nie stillschweigend.
    items:
      - Sofortige Updates aus anderen Apps und Sync-Diensten
      - Konfliktleiste bei Änderungen auf dem Datenträger
      - Suche nach ungenutzten Anhängen
      - Kompatibel mit iCloud Drive
      - "Kein Konto, keine Analysen, [keine Datenerfassung](privacy.md)"
    guide: { text: Sichern in der Anleitung, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "Die Leiste „Diese Notiz wurde auf der Festplatte geändert“ mit „Meine behalten“ und „Version von der Festplatte verwenden“", caption: Konfliktlösungsleiste }
      - { src: screenshots/59-unused-attachments.webp, alt: "Das Fenster „Ungenutzte Anhänge“ mit Bildern und einem PDF", caption: Ungenutzte Anhänge }
---
