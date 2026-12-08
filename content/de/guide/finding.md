---
title: Dinge finden
weight: 7
description: Palette, Suche, Tags, Daten und Notizinfo
---

## Die Palette {#the-palette}

Mit der Palette findest du alles in Jetfold. Für jede Art der Suche gibt es einen Kurzbefehl:

| Modus | Kurzbefehl | Was du durchsuchst |
|---|---|---|
| **Befehlspalette** | ⌘P | Alle Befehle der App |
| **Zur Notiz** | ⌘O | Namen von Notizen und Ordnern |
| **In Notizen suchen** | ⇧⌘F | Den Text in allen Notizen |
| **Zur Überschrift** | ⇧⌘O | Die Überschriften der aktuellen Notiz |

Die Suche ist großzügig. Buchstaben müssen nur in der richtigen Reihenfolge vorkommen, `dn` findet also „**D**aily **N**otes“. Wörter dürfen in beliebiger Reihenfolge stehen, `review 2025` findet also „2025 Annual Review“.

## Befehle (⌘P) {#commands-p}

Listet alle Befehle der App, auch solche ohne Menüeintrag, und priorisiert Aktionen passend zu dem, was du gerade tust.

![Die Befehlspalette über einer Notiz mit Befehlen und ihren Kurzbefehlen](/assets/screenshots/23-command-palette.webp)

## Zur Notiz (⌘O) {#go-to-note-o}

Bevor du etwas tippst, listet „Zur Notiz“ deine **zuletzt bearbeiteten** Notizen – drücke **⌘O** und dann **Return**, um zur vorherigen Notiz zurückzuspringen.

![„Zur Notiz“ ohne Eingabe mit den zuletzt bearbeiteten Notizen und ihren Ordnern](/assets/screenshots/24-go-to-note.webp)

## In Notizen suchen (⇧⌘F) {#search-in-notes-f}

Volltextsuche in deinem gesamten Arbeitsbereich; eine Notiz ist ein Treffer, wenn sie alle getippten Wörter enthält.

![„In Notizen suchen“ mit Ergebnissen für „load test“ und hervorgehobenen Textausschnitten](/assets/screenshots/25-search.webp)

Die Suche indexiert auch Text in **Bildern und gescannten PDFs** – siehe [Text in Bildern und PDFs](images#text-in-images-and-pdfs).

## Tags {#tags}

Tippe irgendwo in einer Notiz `#` und ein Wort (`#dinner`, `#project/atlas`). Tags erscheinen auch in der Seitenleiste; siehe [Tags in der Seitenleiste](views-and-tags#tags-in-the-sidebar).

## Daten und die Agenda {#dates-and-the-agenda}

Um eine Zeile mit einem Datum zu versehen, tippe irgendwo in einer Notiz `@` und das Datum: `Standup with Sam @2026-10-10`.

![Eine Aufgabenliste mit @Daten als Chips, eine Aufgabe ist abgehakt](/assets/screenshots/28-dates.webp)

### Daten in Worten schreiben {#writing-dates-in-words}

Tippe `@` und ein Wort, um ein Datum einzufügen:

![Die Eingabe von „@fr“ in einer Aufgabe schlägt in einer kleinen Liste „@friday“ mit dem Datum „Fri, Oct 16“ vor](/assets/screenshots/47-natural-dates.webp)

| Du tippst | Du erhältst (am Dienstag, 13. Oktober 2026) |
|---|---|
| `@today`, `@tomorrow`, `@yesterday` | `@2026-10-13`, `@2026-10-14`, `@2026-10-12` |
| `@friday` oder `@fri` (jeder Wochentag) | den nächsten: `@2026-10-16` |
| `@next week` | nächsten Montag: `@2026-10-19` |
| `@next month` | denselben Tag im nächsten Monat: `@2026-11-13` |
| `@in 3 days`, `@in 2 weeks` | `@2026-10-16`, `@2026-10-27` |

Jetfold schreibt das aufgelöste Datum im Format `YYYY-MM-DD` in die Notiz.

**Gehe zu → Agenda** (⌥⌘A) listet datierte Zeilen aus allen deinen Notizen, überfällige zuerst (siehe [Aufgaben und Agenda](views-and-tags#tasks-and-agenda)). Klicke in einer Notiz auf ein Datum, um alles an diesem Tag zu sehen.

- **An einer Aufgabe** ist das Datum eine Frist: `- [ ] Send the invoice @2026-10-10` ist überfällig, sobald der Tag vorbei ist.
- **An jeder anderen Stelle** ist das Datum ein Termin.

## Aufgaben {#tasks}

**Gehe zu → Aufgaben** (⌥⌘L) listet offene Aufgaben aus allen deinen Notizen, überfällige zuerst und Aufgaben ohne Datum zuletzt (siehe [Aufgaben und Agenda](views-and-tags#tasks-and-agenda)).

## Notizinfo {#note-info}

Klicke oben im Editor auf **ⓘ** oder drücke **⌥⌘O**, um Wortanzahl, Lesezeit, ein Inhaltsverzeichnis und [Rückverweise](links#backlinks) für die aktuelle Notiz zu sehen.

![Die Notizinfo mit dem Tab „Statistik“: Anzahl von Wörtern, Zeichen und Absätzen, Lesezeit sowie Erstellungs- und Änderungsdatum](/assets/screenshots/30-note-info-stats.webp)

![Die Notizinfo mit dem Tab „Inhaltsverzeichnis“, die aktuelle Überschrift ist hervorgehoben](/assets/screenshots/31-note-info-contents.webp)
