---
title: Ansichten und Tags
weight: 3
description: Aufgaben, Agenda, eigene Ansichten und Tags
---

Ansichten und Tags listen Notizen aus allen deinen Ordnern. Damit siehst du offene Aufgaben und anstehende Termine oder findest die Notizen zu einem Projekt.

## Aufgaben und Agenda {{ "{#tasks-and-agenda}" }}

**Aufgaben** oben in der Seitenleiste listet die offenen Aufgaben (`- [ ] …`) in deinen Notizen. **Agenda** listet Zeilen mit einem Datum. Beide Ansichten gruppieren die Einträge nach Fälligkeit.

![Die Ansicht „Aufgaben“ mit überfälligen, heutigen und anstehenden Aufgaben; die Notiz zur ausgewählten Aufgabe ist im Editor geöffnet](/assets/screenshots/53-tasks-view.webp)

Klicke auf eine Zeile, um die Notiz an dieser Stelle zu öffnen. Drücke die **Leertaste**, um eine Aufgabe abzuhaken.

Ein Datum an einer Aufgabe ist eine Frist. Ein Datum an jeder anderen Stelle ist ein Termin, der aus der Ansicht verschwindet, sobald der Tag vorbei ist. Siehe [Daten und die Agenda](finding.md#dates-and-the-agenda).

### Die Seitenleiste anordnen {{ "{#arranging-the-sidebar}" }}

Ziehe Bereiche der Seitenleiste, um ihre Reihenfolge zu ändern.

## Eigene Ansichten {{ "{#your-own-views}" }}

Du kannst eigene Ansichten anlegen, etwa für Arbeitsaufgaben, die Termine dieser Woche oder die Notizen mit `status: active` im Front Matter. Wähle **Darstellung → Seitenleiste → Neue Ansicht …**, um Aufgaben, Termine oder Notizen zu listen, gefiltert nach Tag, Ordner, Titel, Text oder [Front Matter](formatting.md#properties).

![Der Ansichtseditor mit Symbol, Name, der Wahl zwischen Aufgaben, Agenda und Notizen, Tag- und Ordner-Chips und einer Live-Vorschau der passenden Aufgaben](/assets/screenshots/60-view-editor.webp)

### views.json von Hand bearbeiten {{ "{#editing-viewsjson-by-hand}" }}

Ansichten werden in **`.jetfold/views.json`** in deinem Notizordner gespeichert. So werden sie zusammen mit deinen Notizen synchronisiert und in Git versioniert. **⌘P → views.json bearbeiten** öffnet die Datei.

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

![Die Seitenleiste mit den Ansichten „Work“, „This Week“, „Reading“ und „Active“ unter „Aufgaben“ und „Agenda“, mit Symbolen und Anzahl](/assets/screenshots/57-custom-views.webp)

**`show`** ist `tasks`, `agenda` oder `notes` (Standard). **`icon`** ist der Name eines beliebigen SF Symbol.

Filter schränken ein, was eine Ansicht listet. Eine Notiz oder Zeile muss alle Filter erfüllen. Ein Filter mit einer Liste von Werten passt zu jedem dieser Werte:

| Filter | Behält | Beispiel |
|---|---|---|
| `tag` | Zeilen oder Notizen mit dem Tag, einschließlich verschachtelter Tags | `"tag": "#work"` |
| `folder` | Notizen im Ordner und in Unterordnern | `"folder": ["Projects", "Areas"]` |
| `title` | Notizen mit den Wörtern im Namen | `"title": "self review"` |
| `text` | Zeilen oder Notizen mit den Wörtern | `"text": "invoice"` |
| `property` | Notizen, deren [Front Matter](formatting.md#properties) einen der Werte enthält | `"property": { "status": ["active", "waiting"] }` |
| `within` | Aufgaben, die innerhalb dieser Zeit ab jetzt fällig sind, oder Termine in diesem Zeitraum | `"within": "2 weeks"` |
| `allTags` | Notizen oder Zeilen mit jedem Tag aus `tag` statt nur einem | `"allTags": true` |
| `done` | Auch abgehakte Aufgaben | `"done": true` |
| `sort` | Notizen nach `title`, `edited` oder `created` | `"sort": "title"` |

Wenn Jetfold einen Teil der Datei nicht verwenden kann, erscheint in der Seitenleiste eine Zeile **views.json enthält Fehler** mit Details.

## Tags in der Seitenleiste {{ "{#tags-in-the-sidebar}" }}

Deine [#Tags](finding.md#tags) werden in der Seitenleiste unter deinen Ordnern aufgelistet. Klicke auf einen Tag, um die Notizen aus allen Ordnern zu listen, die ihn verwenden.

![Die aufgeklappte Gruppe „Tags“ in der Seitenleiste mit Notizanzahl und einem verschachtelten Tag unter dem übergeordneten Tag](/assets/screenshots/06-tags.webp)

- **Ziehe Notizen auf einen Tag**, um sie damit zu taggen.
- **⌘N bei ausgewähltem Tag** erstellt eine Notiz mit diesem Tag.
- **Klicke mit der rechten Maustaste auf einen Tag**, um ihn in allen Notizen umzubenennen oder aus allen Notizen zu entfernen.
