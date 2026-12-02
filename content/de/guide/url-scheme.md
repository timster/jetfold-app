---
title: Jetfold aus anderen Apps öffnen
weight: 14
description: Kurzbefehle, das Teilen-Menü, das Widget „Heute“, Fokusfilter, der Dienst und `jetfold://`-Links
---

## Kurzbefehle, Siri und Spotlight {{ "{#shortcuts-siri-and-spotlight}" }}

Mit den Jetfold-Aktionen in der App „Kurzbefehle“ unter „Apps → Jetfold“ baust du Kurzbefehle für deine Notizen.

| Aktion | Wirkung |
|---|---|
| **Notiz erstellen** | Erstellt eine Notiz mit Titel und Text im Eingangsordner oder in einem Ordner deiner Wahl |
| **Zur Notiz hinzufügen** | Fügt Text am Ende einer Notiz hinzu |
| **Zur Tagesnotiz hinzufügen** | Fügt Text am Ende einer Tagesnotiz hinzu |
| **Notiz öffnen** / **Heutige Notiz öffnen** / **Tagesnotiz öffnen** | Öffnet eine Notiz oder eine Tagesnotiz |
| **Notiztext abrufen** | Liefert das Markdown einer Notiz |
| **Notizen suchen** | Liefert Notizen, die alle angegebenen Wörter enthalten, wie „In Notizen suchen“ |
| **Offene Aufgaben abrufen** | Liefert nicht abgehakte Aufgaben: alle oder nur überfällige, heutige oder anstehende |

Einige Aktionen kannst du verwenden, ohne einen Kurzbefehl zu bauen. Frag Siri, oder tippe eine dieser Formulierungen in Spotlight:

- “Add to today's note in Jetfold”
- “New Jetfold note”
- “Open today's note in Jetfold”
- “Get my tasks from Jetfold”

## Widget „Heute“ {{ "{#today-widget}" }}

Füge das Jetfold-Widget **Heute** deinem Schreibtisch oder der Mitteilungszentrale hinzu, um zu sehen, was in deinen Notizen fällig ist.

![Das mittelgroße Widget „Heute“ auf dem Schreibtisch: das Datum neben einer offenen Aufgabe und einem heute fälligen Termin](/assets/screenshots/66-today-widget.webp)

## Fokusfilter {{ "{#focus-filters}" }}

Lass Jetfold zu einem anderen Arbeitsbereich wechseln, solange ein Fokus aktiv ist, zum Beispiel um deine Arbeitsnotizen nur während des Fokus „Arbeit“ zu sehen. Füge einem Fokus unter **Systemeinstellungen → Fokus** einen Jetfold-Filter hinzu und wähle optional eine Ansicht, einen Tag oder einen Ordner, der angezeigt werden soll.

![Der Jetfold-Fokusfilter in den Systemeinstellungen mit festgelegtem „Arbeitsbereich“ und „Anzeigen“](/assets/screenshots/65-focus-filter.webp)

## Teilen-Menü {{ "{#share-menu}" }}

Teile eine Seite oder Text aus dem Teilen-Menü in Safari und anderen Apps mit Jetfold und sichere ihn als neue Notiz im Eingang oder füge ihn zur heutigen Notiz hinzu.

## Der Dienst {{ "{#the-service}" }}

Wähle in einer beliebigen App Text aus und wähle **Dienste → Neue Jetfold-Notiz mit Auswahl**, um ihn als Notiz in deinem Eingang zu sichern.

## jetfold://-Links {{ "{#jetfold-links}" }}

Verwende `jetfold://`-Links in Skripten, Lesezeichen, Kalenderterminen und anderen Apps, um Notizen, Ansichten und Suchen zu öffnen. Um einen Link auf die aktuelle Notiz zu kopieren, wähle **Notiz → Link kopieren**. Um einen Link auf eine Ansicht zu kopieren, klicke in der Seitenleiste mit der rechten Maustaste darauf und wähle **Link kopieren**.

| Link | Wirkung |
|---|---|
| `open?note=Name` | Öffnet eine Notiz, aufgelöst wie ein `[[wikilink]]` (nach Name oder nach Pfad, wenn er `/` enthält). `&heading=Tasks` setzt den Cursor auf eine Überschrift. `&create=true[&text=…]` erstellt die Notiz zuerst, falls sie fehlt. `&at=N[&length=M]` setzt den Cursor nach N Zeichen und wählt M Zeichen aus. |
| `new?note=…&text=…` | Erstellt eine Notiz. `Name` erstellt sie im Eingangsordner, `folder/Name` in diesem Ordner. Die Notiz öffnet sich in einem eigenen Fenster. |
| `new?…&append=true` | Gibt es genau diese Notiz, wird `text` am Ende hinzugefügt; sonst wird sie erstellt. |
| `new?…&overwrite=true` | Gibt es genau diese Notiz, wird ihr Text nach einer Bestätigung ersetzt. Sonst wird sie erstellt. |
| `new?…&silent=true` | Öffnet die Notiz nicht. |
| `daily?offset=N` | Öffnet die heutige Notiz oder die Tagesnotiz N Tage entfernt (`-1` ist gestern). Jetfold erstellt die Notiz, falls sie fehlt. |
| `daily?…&text=…` | Fügt `text` am Ende der Notiz dieses Tages hinzu. |
| `search?q=text` | Öffnet „In Notizen suchen“ mit `text` als Suchbegriff. |
| `view?name=Tasks` | Öffnet eine Ansicht: Tasks, Agenda oder eine eigene, nach Name. |

`path` funktioniert anstelle von `note`. Kodiere Leerzeichen als `%20`, `#` als `%23`, `&` als `%26` und Zeilenumbrüche als `%0A`.

```sh
open 'jetfold://open?note=Atlas%20Launch%20Plan&heading=Tasks'
open 'jetfold://new?note=Journal/Log&append=true&silent=true&text=Ran%205k'
open 'jetfold://search?q=load%20test'
open 'jetfold://view?name=Waiting%20On'
```
