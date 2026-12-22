---
title: Ansichten und Tags
weight: 3
description: Aufgaben, Agenda, eigene Ansichten, Kanban-Boards und Tags
---

Ansichten und Tags sammeln Notizen, Aufgaben und Daten aus allen deinen Ordnern. Ziehe Bereiche der Seitenleiste, um ihre Reihenfolge zu ändern.

## Aufgaben und Agenda {#tasks-and-agenda}

**Aufgaben** oben in der Seitenleiste listet die offenen Aufgaben (`- [ ] …`) in deinen Notizen. **Agenda** listet Zeilen mit einem Datum. Beide Ansichten gruppieren die Einträge nach Fälligkeit.

![Die Ansicht „Aufgaben“ mit überfälligen, heutigen und anstehenden Aufgaben; die Notiz zur ausgewählten Aufgabe ist im Editor geöffnet](/assets/screenshots/53-tasks-view.webp)

Klicke auf eine Zeile, um die Notiz an dieser Stelle zu öffnen. Drücke die **Leertaste**, um eine Aufgabe abzuhaken.

Ein Datum an einer Aufgabe ist eine Frist. Ein Datum an jeder anderen Stelle ist ein Termin, der aus der Ansicht verschwindet, sobald der Tag vorbei ist. Siehe [Daten und die Agenda](finding#dates-and-the-agenda).

## Eigene Ansichten {#custom-views}

Wähle **Darstellung → Seitenleiste → Neue Ansicht …**, um eigene Listen für Aufgaben, Termine oder Notizen zu erstellen – gefiltert nach Tag, Ordner, Titel, Text oder [Front Matter](formatting#properties).

![Der Ansichtseditor mit Symbol, Name, der Wahl zwischen Aufgaben, Agenda und Notizen, Tag- und Ordner-Chips und einer Live-Vorschau der passenden Aufgaben](/assets/screenshots/60-view-editor.webp)

### views.json von Hand bearbeiten {#editing-viewsjson-by-hand}

Ansichten werden in **`.jetfold/views.json`** in deinem Notizordner gespeichert. Mit **⌘P → views.json bearbeiten** bearbeitest du die Datei direkt.

```json
{
  "views": [
    { "name": "Work",      "icon": "briefcase", "show": "tasks",  "tag": "#work" },
    { "name": "This Week", "icon": "calendar",  "show": "agenda", "within": "7 days" },
    { "name": "Reading",   "icon": "book",      "show": "notes",  "tag": ["#book", "#article"], "sort": "created" },
    { "name": "Active",    "icon": "bolt",      "show": "notes",  "folder": "Projects", "property": { "status": "active" } }
  ]
}
```

![Die Seitenleiste mit den Ansichten „Work“, „This Week“, „Reading“, „Active“ und „Blog“ unter „Aufgaben“ und „Agenda“, mit Symbolen und Anzahl](/assets/screenshots/57-custom-views.webp)

**`show`** ist `tasks`, `agenda`, `board` oder `notes` (Standard). Für ein Board gibt es außerdem **`groupBy`**, die Eigenschaft für die Spalten, und **`columns`**, ihre Reihenfolge, etwa `["Idea", "Drafting", "Published"]`. **`icon`** ist der Name eines beliebigen SF Symbol.

Filter schränken ein, was eine Ansicht listet. Eine Notiz oder Zeile muss alle Filter erfüllen. Ein Filter mit einer Liste von Werten passt zu jedem dieser Werte:

| Filter | Behält | Beispiel |
|---|---|---|
| `tag` | Zeilen oder Notizen mit dem Tag, einschließlich verschachtelter Tags | `"tag": "#work"` |
| `folder` | Notizen im Ordner und in Unterordnern | `"folder": ["Projects", "Areas"]` |
| `title` | Notizen mit den Wörtern im Namen | `"title": "self review"` |
| `text` | Zeilen oder Notizen mit den Wörtern | `"text": "invoice"` |
| `property` | Notizen, deren [Front Matter](formatting#properties) einen der Werte enthält | `"property": { "status": ["active", "waiting"] }` |
| `within` | Aufgaben, die innerhalb dieser Zeit ab jetzt fällig sind, oder Termine in diesem Zeitraum | `"within": "2 weeks"` |
| `allTags` | Notizen oder Zeilen mit jedem Tag aus `tag` statt nur einem | `"allTags": true` |
| `done` | Auch abgehakte Aufgaben | `"done": true` |
| `sort` | Notizen nach `title`, `edited` oder `created` | `"sort": "title"` |

Wenn Jetfold einen Teil der Datei nicht verwenden kann, erscheint in der Seitenleiste eine Zeile **views.json enthält Fehler** mit Details.

## Kanban-Boards {#kanban-boards}

Ein Board ist eine eigene Ansicht, die Notizen als Karten in Spalten zeigt. Die Spalten stammen aus einer [Eigenschaft](formatting#properties): Richten sie sich nach `status`, steht eine Notiz mit `status: drafting` in der Spalte „Drafting“.

Wähle **Darstellung → Seitenleiste → Neue Ansicht …** und dann **Board**. Du kannst ein Board wie jede andere Ansicht filtern. Ein Filter nach Ordner oder Tag hält andere Notizen heraus.

![Der Ansichtseditor mit der Auswahl „Board“, einem Ordnerfilter und den Namen von vier Spalten](/assets/screenshots/71-kanban-view-editor.webp)

Zieh eine Karte in eine andere Spalte, um die Eigenschaft in der Notiz zu ändern. Notizen ohne diese Eigenschaft stehen in einer eigenen Spalte.

![Eine Notiz, die neben dem Board im Editor geöffnet ist; die Karte ist in der Spalte Drafting hervorgehoben](/assets/screenshots/70-kanban-note.webp)

- **Doppelklicke auf eine Karte**, um die Notiz in einem neuen Fenster zu öffnen.
- **Leg eine Karte auf „Neue Spalte“ ab**, um mit ihr eine Spalte zu beginnen.
- **Zieh eine Spalte** am Namen, um sie zu verschieben, oder klicke auf den Namen, um sie einzuklappen.
- **Klicke mit der rechten Maustaste auf das Board**, um festzulegen, ob Karten Vorschauen, Tags und Eigenschaften zeigen.

Neue Notizen werden in dem Ordner gesichert, nach dem das Board gefiltert ist. Tag und Eigenschaften des Boards sind schon eingetragen.

## Ansichten in der Seitenleiste gruppieren {#grouping-a-view-in-the-sidebar}

Wähle im Ansichtseditor unter **Gruppieren nach** (bei einem Board unter **Seitenleiste**) eine Eigenschaft, um ihre Werte in der Seitenleiste unter der Ansicht aufzulisten, zum Beispiel eine Zeile pro Kunde. Zieh Notizen auf einen Wert, um ihnen diese Eigenschaft zu geben.

## Tags in der Seitenleiste {#tags-in-the-sidebar}

Deine [#Tags](finding#tags) werden in der Seitenleiste unter deinen Ordnern aufgelistet. Klicke auf einen Tag, um die Notizen aus allen Ordnern zu listen, die ihn verwenden.

![Die aufgeklappte Gruppe „Tags“ in der Seitenleiste mit Notizanzahl und einem verschachtelten Tag unter dem übergeordneten Tag](/assets/screenshots/06-tags.webp)

- **Ziehe Notizen auf einen Tag**, um sie damit zu taggen.
- **⌘N bei ausgewähltem Tag** erstellt eine Notiz mit diesem Tag.
- **Klicke mit der rechten Maustaste auf einen Tag**, um ihn in allen Notizen umzubenennen oder aus allen Notizen zu entfernen.
