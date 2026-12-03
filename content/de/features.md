---
title: Funktionen
layout: features
description: "Alles, was Jetfold kann: ein Markdown-Editor mit Live-Vorschau, Links zwischen Notizen, Aufgaben und eine Agenda, Leinwände, Git-Verlauf, Exporte und mehr."
heading: Alles dabei
intro: |
  Jetfold hat Werkzeuge zum Schreiben, Verlinken, Finden und Planen.  
  Deine Notizen bleiben reiner Text auf deinem Mac.
closing: Probier es selbst aus

sections:
  - id: writing
    title: Schreiben
    text: Du siehst die Formatierung beim Schreiben, und die Datei darunter bleibt reines Markdown.
    items:
      - Tabellen, die du direkt bearbeitest
      - Hinweisboxen, Fußnoten und Formeln
      - Syntaxhervorhebung für Code
      - Diagramme aus Text
      - Ein Schrägstrich-Menü zum Einfügen von Blöcken
      - Mehrere Cursor und Suche mit regulären Ausdrücken
      - Ein eingebauter Rechner
      - Bilder, deren Größe du durch Ziehen änderst
      - Vim-Modus und Zeilennummern
      - Fokusmodus
    guide: { text: Schreiben in der Anleitung, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: Ein Rezept mit einer Zutatentabelle und nummerierten Schritten, caption: Eine Tabelle direkt bearbeiten. }
      - { src: screenshots/45-callouts.webp, alt: "Hinweisboxen für Notiz, Tipp, Warnung und Vorsicht", caption: Hinweisboxen }
      - { src: screenshots/48-slash-menu.webp, alt: "Das Schrägstrich-Menü, gruppiert in Text, Listen, Hinweisboxen, Blöcke, Einfügen und Vorlagen", caption: Das Schrägstrich-Menü }
      - { src: screenshots/55-diagram.webp, alt: "Ein Flussdiagramm aus einem Mermaid-Block, neben dem Block, der gerade bearbeitet wird", caption: Ein Flussdiagramm aus ein paar Zeilen Text }

  - id: linking
    title: Verlinken
    text: Verlinke Notizen miteinander. Links werden aktualisiert, wenn du eine Notiz umbenennst oder verschiebst.
    items:
      - Links zu Notizen und Überschriften
      - Vorschauen, wenn du auf einen Link zeigst
      - Rückverweise
      - Eingebettete Inhalte aus anderen Notizen
      - Eine Auswahl in eine neue Notiz verwandeln
      - Titel für eingefügte Weblinks werden ausgefüllt
    guide: { text: Links und Wikilinks in der Anleitung, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "Der Zeiger auf einem Wikilink, daneben die verlinkte Notiz", caption: Zeig auf einen Link, um die Notiz zu sehen. }
      - { src: screenshots/22-backlinks.webp, alt: "„Notizinfo“ mit zwei Notizen, die hierher verlinken", caption: Rückverweise, width: 220 }
      - { src: screenshots/51-embed.webp, alt: Eine Besprechungsnotiz, die den Abschnitt Budget einer anderen Notiz einbettet, caption: Eingebettete Inhalte }

  - id: finding
    title: Finden
    text: Durchsuche alle deine Notizen, auch den Text in Fotos und Scans.
    items:
      - Sofortige Volltextsuche
      - Text in Fotos und Scans
      - Verschachtelte Tags
      - Eine Agenda mit Aufgaben und Terminen mit Datum
      - Eigene Ansichten
      - Zurück und vorwärts zwischen Notizen
      - Wortzahlen und eine Gliederung
    guide: { text: Dinge finden in der Anleitung, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "Die Ansicht „Aufgaben“: überfällige, heutige und anstehende Aufgaben, daneben die Notiz der ausgewählten Aufgabe", caption: Offene Aufgaben aus allen Notizen }
      - { src: screenshots/25-search.webp, alt: "„In Notizen suchen“ mit Ergebnissen für load test und hervorgehobenen Ausschnitten", caption: In Notizen suchen }
      - { src: screenshots/60-view-editor.webp, alt: "Der Ansichten-Editor mit Symbol, Name, Filtern und Live-Vorschau", caption: Der Ansichten-Editor, width: 300 }

  - id: organizing
    title: Ordnen
    text: Notizen sind einfach Markdown-Dateien. Wenn du sie in anderen Apps änderst, siehst du die Änderungen in Jetfold.
    items:
      - Eine, zwei oder drei Spalten
      - Ziehen und Ablegen für Notizen, Ordner und Dateien
      - Angeheftete und schreibgeschützte Notizen
      - Mehrere Notizen gleichzeitig bearbeiten
      - Notizen in eigenen Fenstern
      - Eine anpassbare Seitenleiste mit eigenen Ansichten
    guide: { text: Ordner und Notizen in der Anleitung, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: Drei Tagesnotizen in der Liste ausgewählt und im Editor untereinander angezeigt, caption: Drei Tagesnotizen zusammen }
      - { src: screenshots/05-sidebar.webp, alt: "Die Seitenleiste mit Ordnern, Notizzahlen und der Gruppe „Tags“", caption: Die Seitenleiste, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "Die Seitenleiste mit den Ansichten Work, This Week, Reading und Active", caption: Ansichten in der Seitenleiste, width: 170 }

  - id: canvases
    title: Leinwände
    text: Ordne Notizen, Textkarten und Bilder auf einer endlosen Leinwand an.
    items:
      - Notizen als Karten auf der Leinwand
      - Bilder, Dateien und Weblinks
      - Beschriftungen, Gruppen und Farben
      - In Suche und Rückverweisen enthalten
      - Export als PDF, PNG, HTML oder Markdown
      - Volle Unterstützung für JSON Canvas
    guide: { text: Leinwände in der Anleitung, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "Eine Leinwand zur Planung eines Starts: Textkarten, zwei Notizkarten, ein Bild und eine Gruppe, verbunden durch beschriftete Pfeile", caption: Eine Leinwand zur Planung eines Starts }

  - id: capture
    title: Tagesnotizen und Erfassen
    text: Halte einen Gedanken aus jeder App fest und finde Notizen nach Datum im Kalender.
    items:
      - Ein Kurzbefehl, der die heutige Notiz öffnet
      - Ein Kalender mit Tagesnotizen und Fälligkeiten
      - Vorlagen
      - Text aus jeder App senden
      - Links, die eine Notiz aus anderen Apps öffnen
    guide: { text: Tagesnotizen in der Anleitung, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: Der Kalender in der Seitenleiste mit Punkten unter Tagen mit Notizen und Aufgaben, caption: Der Kalender }
      - { src: screenshots/54-templates.webp, alt: "„Neue Notiz aus Vorlage“ mit Meeting, Book Review und Weekly Plan", caption: Vorlagen }

  - id: mac
    title: Teil deines Mac
    text: Jetfold arbeitet mit der Integrationskamera, Widgets, Fokus, Kurzbefehlen und Spotlight.
    items:
      - Fotos, Scans und Skizzen von deinem iPhone
      - Text aus Bildern kopieren
      - Ein Heute-Widget
      - Fokusfilter
      - Kurzbefehle, Siri, Spotlight und Teilen
      - Eine anpassbare Symbolleiste
    guide: { text: Jetfold aus anderen Apps öffnen in der Anleitung, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "Das Kontextmenü einer Notiz mit „Foto aufnehmen“, „Dokumente scannen“ und „Skizze hinzufügen“ unter dem Namen des iPhone", caption: "Fotos, Scans und Skizzen von deinem iPhone." }
      - { src: screenshots/66-today-widget.webp, alt: "Das mittelgroße Heute-Widget auf dem Schreibtisch: das Datum neben einer offenen Aufgabe und einem Termin für heute", caption: Das Heute-Widget, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "Der Fokusfilter von Jetfold in den Systemeinstellungen mit Workspace und Show", caption: Fokusfilter, width: 260 }

  - id: git
    title: Git
    text: Wenn dein Notizordner ein Git-Repository ist, kannst du frühere Versionen einer Notiz wiederherstellen, ohne das Terminal zu öffnen.
    items:
      - Eine Liste der geänderten Notizen
      - Geänderte Zeilen werden im Editor markiert
      - Der vollständige Verlauf einer Notiz
      - Eine frühere Version wiederherstellen
      - Committen, ohne Jetfold zu verlassen
    guide: { text: Git-Integration in der Anleitung, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: Der Verlauf einer Notiz mit den seit der ausgewählten Version geänderten Zeilen, caption: Frühere Versionen einer Notiz }
      - { src: screenshots/36-changed-lines.webp, alt: Markierungen für geänderte Zeilen am Rand, caption: Geänderte Zeilen am Rand }
      - { src: screenshots/38-commit.webp, alt: "„Änderungen committen“ mit einem Feld für die Nachricht und der Liste der geänderten Notizen", caption: Änderungen committen }

  - id: sharing
    title: Teilen
    text: Exportiere eine Notiz als formatiertes Dokument mit Bildern oder präsentiere sie als Folien.
    items:
      - PDF und HTML, mit Bildern
      - EPUB für E-Reader
      - TextBundle und reiner Text
      - Vollbild-Folien aus jeder Notiz
    guide: { text: Exportieren in der Anleitung, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: Eine als PDF exportierte Notiz, caption: PDF }
      - { src: screenshots/44-epub.webp, alt: Eine als EPUB exportierte Notiz in einem E-Book-Reader, caption: EPUB }

  - id: calm
    title: Sorgenfrei
    text: Notizen werden beim Tippen gesichert. Wenn eine andere App eine Notiz ändert, die du gerade bearbeitest, entscheidest du, welche Version bleibt.
    items:
      - Beim Tippen gesichert
      - Änderungen aus anderen Apps sofort sichtbar
      - Nichts wird stillschweigend überschrieben
      - Eine Liste ungenutzter Anhänge
      - Funktioniert mit iCloud Drive
      - "Kein Konto, keine Analysen und [keine Datenerfassung](privacy.md)"
    guide: { text: Sichern in der Anleitung, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "Die Leiste „Diese Notiz wurde auf der Festplatte geändert“ mit „Meine behalten“ und „Version von der Festplatte verwenden“", caption: Entscheide, welche Version bleibt. }
      - { src: screenshots/59-unused-attachments.webp, alt: "Das Fenster „Ungenutzte Anhänge“ mit Bildern und einem PDF", caption: Ungenutzte Anhänge }
---
