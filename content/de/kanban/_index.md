---
title: Kanban-Boards
description: "Mach aus deinen Markdown-Notizen Kanban-Boards auf dem Mac. Jede Karte ist eine echte Notiz. Zieh Karten von Spalte zu Spalte, um ihren Status zu ändern."
type: features # the features page's layout: sections of text beside screenshots
heading: "Kanban-Boards aus deinen Notizen"
intro: "Schluss mit Projekten, die sich auf ein Aufgabenboard und eine Notiz-App verteilen. In Jetfold ist jede Karte eine echte Markdown-Notiz. Zieh Karten von Spalte zu Spalte, um ihren Status zu ändern. Öffne eine neben dem Board, um mehr zu sehen."
closing: "Bring deine Notizen aufs Board"
screenshot: { src: screenshots/69-kanban-board.webp, alt: "Ein Kanban-Board mit Blogbeiträgen in den vier Spalten Idea, Drafting, Editing und Published, mit Vorschauen, Fälligkeiten und Tags auf den Karten" }
sections:
  - id: notes
    title: "Jede Karte ist eine echte Notiz"
    text: "Vergiss das enge Beschreibungsfeld. Klicke auf eine Karte, um die ganze Notiz neben dem Board zu öffnen. Dein Entwurf, deine Checklisten, Links und Bilder sind schon da."
    items:
      - "Bearbeite Notizen neben dem Board, oder doppelklicke auf eine Karte für ein eigenes Fenster"
      - "Erstelle in jeder Spalte neue Notizen, bei denen Ordner, Tags und Status schon stimmen"
      - "Zeig Vorschauen, Tags, Fälligkeiten und Eigenschaften auf den Karten"
      - "Hefte wichtige Notizen oben in einer Spalte an"
    shots:
      - { src: screenshots/70-kanban-note.webp, alt: "Eine Notiz, die neben dem Board im Editor geöffnet ist; die Karte ist in der Spalte Drafting hervorgehoben", caption: "Schreiben neben dem Board" }

  - id: columns
    title: "Boards für jeden Arbeitsablauf"
    text: "Behalte einen Blog, einen Produktstart, eine Jobsuche oder eine Leseliste im Blick. Deine Ordner bleiben, wie sie sind. Filtere nach Ordner oder Tag, wähle eine Eigenschaft für die Spalten und benenne deine Phasen."
    items:
      - "Bilde Spalten aus jeder Eigenschaft, etwa `status` oder `priority`"
      - "Beschränke ein Board auf einen Ordner oder Tag, oder nimm alle Notizen"
      - "Ordne Spalten durch Ziehen um, oder leg eine Karte auf „Neue Spalte“ ab, um eine weitere anzulegen"
      - "Klapp fertige Spalten wie Done oder Published ein"
    guide: { text: "Kanban-Boards in der Anleitung", page: "guide/views-and-tags.md#kanban-boards" }
    shots:
      - { src: screenshots/71-kanban-view-editor.webp, alt: "Der Ansichtseditor mit der Auswahl „Board“, einem Ordnerfilter und den Namen von vier Spalten", caption: "Ein Board einrichten" }

  - id: files
    title: "Immer noch reiner Text"
    text: "Hinter dem Board steckt keine Datenbank. Die Spalte einer Karte ist nur eine Zeile am Anfang der Markdown-Datei. Zieh eine Karte, und Jetfold aktualisiert die Datei. Bearbeite die Datei in einer anderen App, und das Board zieht nach."
    items:
      - "Der Status steht im Front Matter der jeweiligen Markdown-Notiz"
      - "Funktioniert mit Git, iCloud, Dropbox oder jeder anderen Ordnersynchronisierung"
      - "Aktualisiert sich sofort, wenn ein anderer Editor oder ein Skript eine Notiz ändert"
      - "Board-Layouts werden als einfache JSON-Datei in `.jetfold/views.json` gesichert"
    shots:
      - { src: screenshots/50-front-matter.webp, alt: "Front Matter als Eigenschaftenbereich: Status, Tags als Chips, Aliasse und ein Fälligkeitsdatum", caption: "Die Eigenschaft hinter den Spalten" }
---
