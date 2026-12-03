---
title: Jetfold
description: Jetfold ist eine native Mac-App für Notizen, die als Markdown-Dateien in einem Ordner deiner Wahl liegen.

headline: Notizen als **reine Textdateien**, mit der Formatierung *außer Sicht*.
lede:
  - Jetfold ist eine **native Mac-App** für einen Ordner mit **reinen .md-Dateien**.
  - Deine Notizen bleiben auf deinem Mac. Du brauchst kein Konto, und nichts wird erfasst.
guideButton: Anleitung lesen
screenshot: { src: screenshots/01-main-window.webp, alt: "Das Hauptfenster mit drei Spalten: die Seitenleiste mit Ansichten, Ordnern und dem Kalender, die Notizen im Ordner Projects und die Notiz Garden Redesign mit einem Bild, einer Aufgabenliste und einem Tag" }

rows:
  - title: Mehr Raum zum Denken
    band: dark
    text: Ordne Ideen an, die nicht auf eine Seite passen, und füge Fotos und Skizzen von deinem iPhone hinzu.
    button: { text: Alle Funktionen ansehen, page: features.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "Eine Leinwand zur Planung eines Starts: eine Textkarte, zwei Notizkarten und eine Gruppe mit einem Whiteboard-Foto und einer Checkliste, verbunden durch beschriftete Pfeile", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: Leinwände, text: "Ordne Notizen, Textkarten und Bilder auf einer endlosen Fläche an." }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: Von deinem iPhone, text: "Füge Fotos, Scans oder Skizzen direkt von deinem iPhone hinzu." }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: Text in Bildern, text: Suche nach Wörtern in deinen Fotos und Scans. }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: Heute-Widget, text: Du kannst das Heute-Widget auf den Schreibtisch deines Mac legen. }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: Fokusfilter, text: Funktioniert mit den Fokusfiltern deines Mac. }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: Deine Symbolleiste, text: "Eine vollständig anpassbare Symbolleiste, wie sie eine native Mac-App haben sollte." }

  - title: Alles nur einen Tastendruck entfernt
    text: Öffne Notizen, suche und führe Befehle aus, ohne zur Maus zu greifen.
    shots:
      - { src: screenshots/23-command-palette.webp, alt: "Die Befehlspalette über einer Notiz mit Befehlen und ihren Kurzbefehlen" }

  - title: Verbinde deine Ideen
    text: Tippe `[[`, um eine andere Notiz zu verlinken. Links werden aktualisiert, wenn du eine Notiz umbenennst oder verschiebst.
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "Die Wikilink-Vervollständigung nach der Eingabe von [[Or: Orbital Mechanics oder eine neue Notiz namens Or" }

  - title: Plane deine Tage
    text: Aufgaben mit Datum und andere Daten in deinen Notizen erscheinen in der Agenda.
    shots:
      - { src: screenshots/29-agenda.webp, alt: "Die Ansicht „Agenda“: Aufgaben und Termine mit Datum, gruppiert nach Überfällig, Heute, Morgen und Nächste 7 Tage", width: 250 }

  - title: Einfach, wenn du es willst
    text: Wenn du nur einen Notizordner und einen Editor möchtest, blende den Rest im Menü „Darstellung“ aus.
    shots:
      - { src: screenshots/61-minimal.webp, alt: "Jetfold mit allem außer den Ordnern ausgeschaltet: der Notizordner mit Unterordnern, eine Liste schlichter Titel und die Notiz Garden Redesign" }

  - title: Git, ohne Terminal
    text: Wenn dein Notizordner ein Git-Repository ist, siehst du, was sich geändert hat, und kannst frühere Versionen einer Notiz wiederherstellen. Du entscheidest, wann committet wird.
    shots:
      - { src: screenshots/37-history.webp, alt: "Der Verlauf von Atlas Launch Plan: links die Liste der Versionen, rechts die seit der ausgewählten Version geänderten Zeilen in Rot und Grün" }

  - title: Themen
    band: light
    text: Themen legen die Farben des ganzen Fensters fest.
    button: { text: Ausprobieren, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: "Das Hauptfenster im Thema Catppuccin, hell" }
      - { src: screenshots/42-theme-nord.webp, alt: "Das Hauptfenster im Thema Nord, dunkel" }

closing:
  heading: Hol dir Jetfold für deinen Mac
  text: |
    Jetfold erfordert macOS 14 oder neuer.

    Lies mehr über alle Funktionen auf der [Funktionsseite](features.md) und in der [Anleitung](guide).
---
