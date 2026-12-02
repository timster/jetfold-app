---
title: Dinge finden
weight: 7
description: Palette, Suche, Tags, Daten und Notizinfo
---

## Die Palette {{ "{#the-palette}" }}

Mit der Palette findest du alles in Jetfold. Für jede Art der Suche gibt es einen Kurzbefehl:

| Modus | Kurzbefehl | Was du durchsuchst |
|---|---|---|
| **Befehlspalette** | ⌘P | Alle Befehle der App |
| **Zur Notiz** | ⌘O | Namen von Notizen und Ordnern |
| **In Notizen suchen** | ⇧⌘F | Den Text in allen Notizen |
| **Zur Überschrift** | ⇧⌘O | Die Überschriften der aktuellen Notiz |

Die Suche ist großzügig. Buchstaben müssen nur in der richtigen Reihenfolge vorkommen, `dn` findet also „**D**aily **N**otes“. Wörter dürfen in beliebiger Reihenfolge stehen, `review 2025` findet also „2025 Annual Review“.

## Befehle (⌘P) {{ "{#commands-p}" }}

Die Befehlspalette listet alle Befehle der App, auch solche, die in keinem Menü stehen. Außerdem siehst du Befehle, die zu dem passen, was du gerade tust, etwa Formatierung in einer Notiz oder Commit in einem Git-Repository.

![Die Befehlspalette über einer Notiz mit Befehlen und ihren Kurzbefehlen](/assets/screenshots/23-command-palette.webp)

## Zur Notiz (⌘O) {{ "{#go-to-note-o}" }}

Springe nach Namen zu jeder Notiz oder jedem Ordner. Bevor du etwas tippst, listet „Zur Notiz“ deine **zuletzt bearbeiteten** Notizen. Mit ⌘O und Return öffnest du also wieder die Notiz, an der du gerade gearbeitet hast.

![„Zur Notiz“ ohne Eingabe mit den zuletzt bearbeiteten Notizen und ihren Ordnern](/assets/screenshots/24-go-to-note.webp)

## In Notizen suchen (⇧⌘F) {{ "{#search-in-notes-f}" }}

„In Notizen suchen“ durchsucht den gesamten Text deiner Notizen schnell, auch bei Tausenden von Notizen. Eine Notiz ist ein Treffer, wenn sie alle Wörter enthält, die du getippt hast.

![„In Notizen suchen“ mit Ergebnissen für „load test“ und hervorgehobenen Textausschnitten](/assets/screenshots/25-search.webp)

Die Suche findet auch Wörter in **Bildern und gescannten PDFs**. So findest du das Foto eines Whiteboards anhand dessen, was darauf steht. Siehe [Text in Bildern](images.md#text-in-images-and-pdfs).

## Zur Überschrift (⇧⌘O) {{ "{#go-to-heading-o}" }}

„Zur Überschrift“ listet die Überschriften der aktuellen Notiz.

![„Zur Überschrift“ mit den Überschriften in „Atlas Launch Plan“](/assets/screenshots/26-go-to-heading.webp)

## Tags {{ "{#tags}" }}

Um eine Notiz zu taggen, tippe irgendwo in der Notiz `#` und ein Wort: `#dinner`, `#project/atlas`. Tags werden als reiner Text in deinen Notizen gespeichert.

Deine Tags werden außerdem in der Seitenleiste aufgelistet; siehe [Tags in der Seitenleiste](views-and-tags.md#tags-in-the-sidebar).

## Daten und die Agenda {{ "{#dates-and-the-agenda}" }}

Um eine Zeile mit einem Datum zu versehen, tippe irgendwo in einer Notiz `@` und das Datum: `Standup with Sam @2026-10-10`.

![Eine Aufgabenliste mit @Daten als Chips, eine Aufgabe ist abgehakt](/assets/screenshots/28-dates.webp)

### Daten in Worten schreiben {{ "{#writing-dates-in-words}" }}

Du musst das Datum nicht ausschreiben. Tippe `@` und ein Wort, um passende Daten zu sehen:

![Die Eingabe von „@fr“ in einer Aufgabe schlägt in einer kleinen Liste „@friday“ mit dem Datum „Fri, Oct 16“ vor](/assets/screenshots/47-natural-dates.webp)

| Du tippst | Du erhältst (am Dienstag, 13. Oktober 2026) |
|---|---|
| `@today`, `@tomorrow`, `@yesterday` | `@2026-10-13`, `@2026-10-14`, `@2026-10-12` |
| `@friday` oder `@fri` (jeder Wochentag) | den nächsten: `@2026-10-16` |
| `@next week` | nächsten Montag: `@2026-10-19` |
| `@next month` | denselben Tag im nächsten Monat: `@2026-11-13` |
| `@in 3 days`, `@in 2 weeks` | `@2026-10-16`, `@2026-10-27` |

Jetfold schreibt das tatsächliche Datum in die Notiz, damit es sich später nicht ändert.

**Gehe zu → Agenda** (⌥⌘A) listet die Daten in deinen Notizen, überfällige zuerst (siehe [Aufgaben und Agenda](views-and-tags.md#tasks-and-agenda)). Klicke in einer Notiz auf ein Datum, um alles an diesem Tag zu sehen.

- **An einer Aufgabe** ist das Datum eine Frist: `- [ ] Send the invoice @2026-10-10` ist überfällig, sobald der Tag vorbei ist.
- **An jeder anderen Stelle** ist das Datum ein Termin, etwa eine Besprechung oder eine Reise.

## Aufgaben {{ "{#tasks}" }}

**Gehe zu → Aufgaben** (⌥⌘L) listet die offenen Aufgaben in allen deinen Notizen, überfällige zuerst und Aufgaben ohne Datum zuletzt (siehe [Aufgaben und Agenda](views-and-tags.md#tasks-and-agenda)).

## Zurück und vorwärts {{ "{#back-and-forward}" }}

**Gehe zu → Zurück** (⌘[) bringt dich zur vorherigen Notiz an die Stelle, an der du warst. **Gehe zu → Vorwärts** (⌘]) geht wieder vor.

## Notizinfo {{ "{#note-info}" }}

Klicke oben im Editor auf **ⓘ** oder drücke **⌥⌘O**, um Wortanzahl, Lesezeit, ein Inhaltsverzeichnis und [Rückverweise](links.md#backlinks) für die aktuelle Notiz zu sehen.

![Die Notizinfo mit dem Tab „Statistik“: Anzahl von Wörtern, Zeichen und Absätzen, Lesezeit sowie Erstellungs- und Änderungsdatum](/assets/screenshots/30-note-info-stats.webp)

![Die Notizinfo mit dem Tab „Inhaltsverzeichnis“, die aktuelle Überschrift ist hervorgehoben](/assets/screenshots/31-note-info-contents.webp)
