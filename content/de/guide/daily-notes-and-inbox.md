---
title: Tagesnotizen, Vorlagen und der Eingang
weight: 8
description: Der Kalender, Vorlagen und schnelles Erfassen
---

## Tagesnotizen {{ "{#daily-notes}" }}

Verwende Tagesnotizen als Tagebuch, Arbeitsprotokoll oder Notizzettel. Drücke **⌘T**, um die heutige Notiz zu öffnen. Über das Menü **Gehe zu** öffnest du auch die Notizen von gestern und morgen.

Jetfold erstellt eine Tagesnotiz, wenn du sie zum ersten Mal öffnest, und verwendet dabei deine [Vorlage für Tagesnotizen](#a-template-for-daily-notes), falls du eine hast.

### Der Kalender {{ "{#the-calendar}" }}

Unten in der Seitenleiste wird ein kleiner Kalender angezeigt. Ein Punkt unter einem Tag bedeutet, dass es für diesen Tag eine Tagesnotiz gibt. Ein Punkt in der Akzentfarbe bedeutet, dass Aufgaben oder Termine fällig sind. Klicke auf einen Tag, um alles an diesem Tag zu sehen, oder doppelklicke darauf, um die Tagesnotiz zu öffnen.

![Der Kalender in der Seitenleiste für Oktober mit Punkten unter Tagen mit Tagesnotizen oder datierten Aufgaben; in der mittleren Spalte die Notiz, Aufgaben und Termine des ausgewählten Tages](/assets/screenshots/56-calendar.webp)

### Wo Tagesnotizen gesichert werden {{ "{#where-daily-notes-are-saved}" }}

Standardmäßig werden Tagesnotizen nach dem Datum benannt und im Ordner `Daily` gesichert: `Daily/2026-10-06.md`. Das kannst du unter **Einstellungen → Notizen → Pfad der Tagesnotiz** ändern. Text in geschweiften Klammern (`{curly braces}`) ist dort ein Datumsformat:

| Vorlage | Heutige Notiz |
|---|---|
| `Daily/{YYYY-MM-DD}` | `Daily/2026-10-06.md` |
| `Daily/{YYYY}/{YYYY-MM-DD}` | `Daily/2026/2026-10-06.md` |
| `Journal/{YYYY}/{MM} {MMMM}/{D}` | `Journal/2026/10 October/6.md` |
| `{dddd, MMMM D, YYYY}` | `Tuesday, October 6, 2026.md` |

![„Einstellungen → Notizen“ mit dem Feld „Pfad der Tagesnotiz“ und dem daraus entstehenden Pfad für heute](/assets/screenshots/32-settings-notes.webp)

### Codes für Datumsformate {{ "{#date-format-codes}" }}

| Code | Bedeutung | Beispiel |
|---|---|---|
| `YYYY` | Vierstellige Jahreszahl | 2026 |
| `YY` | Zweistellige Jahreszahl | 26 |
| `MMMM` | Monatsname | October |
| `MMM` | Kurzer Monatsname | Oct |
| `MM` | Monat, zweistellig | 10 |
| `M` | Monat | 10 |
| `DD` | Tag, zweistellig | 06 |
| `D` | Tag | 6 |
| `dddd` | Wochentag | Tuesday |
| `ddd` | Kurzer Wochentag | Tue |

## Vorlagen {{ "{#templates}" }}

Eine Vorlage ist eine normale Notiz, mit der du neue Notizen beginnst, etwa eine Besprechungsagenda, eine Buchbesprechung oder einen Wochenplan. Lege Vorlagen in einem Ordner **Templates** auf der obersten Ebene deines Notizordners ab und wähle dann **Ablage → Neue Notiz aus Vorlage …** (⌥⌘N). Um eine Vorlage in die Notiz einzufügen, die du gerade bearbeitest, tippe `/` und den Namen der Vorlage.

![„Neue Notiz aus Vorlage“ mit Meeting, Book Review und Weekly Plan aus dem Ordner „Templates“](/assets/screenshots/54-templates.webp)

Vorlagen können Platzhalter enthalten, die Jetfold ausfüllt, wenn du die Vorlage verwendest:

| Platzhalter | Wird zu |
|---|---|
| `{{ "{{date}}" }}` | Das heutige Datum: `2026-10-13` |
| `{{ "{{time}}" }}` | Die Uhrzeit: `14:05` |
| `{{ "{{date:dddd, MMMM D}}" }}` | Das Datum in einem beliebigen [Format](#date-format-codes): `Tuesday, October 13` |
| `{{ "{{time:HH.mm}}" }}` | Die Uhrzeit in einem beliebigen Format: `14.05` |
| `{{ "{{cursor}}" }}` | Wo der Cursor steht, nachdem du die Notiz benannt hast |

Zum Beispiel:

```markdown
## {{ "{{date:dddd, MMMM D}}" }}

**Attendees:** {{cursor}}

### Notes

### Action items
- [ ]
```

### Eine Vorlage für Tagesnotizen {{ "{#a-template-for-daily-notes}" }}

Um Tagesnotizen mit einer Vorlage zu beginnen, wähle sie unter **Einstellungen → Notizen → Tagesnotizen → Vorlage**. Platzhalter verwenden das Datum der Tagesnotiz, die Notiz von morgen zeigt also das Datum von morgen.

## Der Eingang {{ "{#the-inbox}" }}

Wähle in einer beliebigen App Text aus, klicke mit der rechten Maustaste darauf und wähle **Dienste → Neue Jetfold-Notiz mit Auswahl**. Jetfold sichert den Text als neue Notiz in deinem **Eingangsordner**.

Wie du aus Skripten und Kurzbefehlen Notizen erfasst, liest du unter [Jetfold aus anderen Apps öffnen](url-scheme.md).
