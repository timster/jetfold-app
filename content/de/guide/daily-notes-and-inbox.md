---
title: Tagesnotizen, Vorlagen und der Eingang
weight: 8
description: Der Kalender, Vorlagen und schnelles Erfassen
---

## Tagesnotizen {#daily-notes}

Drücke **⌘T**, um die heutige Notiz zu öffnen, oder nutze das Menü **Gehe zu** für gestern und morgen.

Jetfold erstellt eine Tagesnotiz, wenn du sie zum ersten Mal öffnest, und verwendet dabei deine [Vorlage für Tagesnotizen](#a-template-for-daily-notes), falls du eine hast.

### Der Kalender {#the-calendar}

Unten in der Seitenleiste wird ein kleiner Kalender angezeigt. Ein Punkt unter einem Tag bedeutet, dass es für diesen Tag eine Tagesnotiz gibt. Ein Punkt in der Akzentfarbe bedeutet, dass Aufgaben oder Termine fällig sind. Klicke auf einen Tag, um alles an diesem Tag zu sehen, oder doppelklicke darauf, um die Tagesnotiz zu öffnen.

![Der Kalender in der Seitenleiste für Oktober mit Punkten unter Tagen mit Tagesnotizen oder datierten Aufgaben; in der mittleren Spalte die Notiz, Aufgaben und Termine des ausgewählten Tages](/assets/screenshots/56-calendar.webp)

### Wo Tagesnotizen gesichert werden {#where-daily-notes-are-saved}

Standardmäßig werden Tagesnotizen nach dem Datum benannt und im Ordner `Daily` gesichert: `Daily/2026-10-06.md`. Das kannst du unter **Einstellungen → Kalender → Pfad der Tagesnotiz** ändern. Text in geschweiften Klammern (`{curly braces}`) ist dort ein Datumsformat:

| Vorlage | Heutige Notiz |
|---|---|
| `Daily/{YYYY-MM-DD}` | `Daily/2026-10-06.md` |
| `Daily/{YYYY}/{YYYY-MM-DD}` | `Daily/2026/2026-10-06.md` |
| `Journal/{YYYY}/{MM} {MMMM}/{D}` | `Journal/2026/10 October/6.md` |
| `{dddd, MMMM D, YYYY}` | `Tuesday, October 6, 2026.md` |

![„Einstellungen → Kalender“ mit dem Feld „Pfad der Tagesnotiz“ und dem daraus entstehenden Pfad für heute](/assets/screenshots/32-settings-notes.webp)

### Codes für Datumsformate {#date-format-codes}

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

## Kalenderereignisse und Meeting-Notizen {#calendar-events-and-meeting-notes}

Schalte **Einstellungen → Kalender → Kalenderereignisse anzeigen** ein, um Ereignisse aus dem Kalender deines Mac in der Agenda und im Kalender der Seitenleiste zu sehen. Jetfold liest deinen Kalender nur und ändert ihn nie.

Klicke auf ein Ereignis, um eine Notiz für das Meeting zu öffnen, in der Uhrzeit, Ort und Teilnehmer schon eingetragen sind. Meeting-Notizen werden im Ordner `Meetings` gesichert. In denselben Einstellungen kannst du den Pfad ändern, die angezeigten Kalender auswählen und eine eigene Vorlage verwenden.

## Vorlagen {#templates}

Lege Vorlagen-Notizen in einem Ordner **Templates** auf der obersten Ebene deines Notizordners ab, wähle dann **Ablage → Neue Notiz aus Vorlage …** (⌥⌘N) oder tippe in einer beliebigen Notiz `/` und den Namen der Vorlage.

![„Neue Notiz aus Vorlage“ mit Meeting, Book Review und Weekly Plan aus dem Ordner „Templates“](/assets/screenshots/54-templates.webp)

Vorlagen können Platzhalter enthalten, die Jetfold ausfüllt, wenn du die Vorlage verwendest:

| Platzhalter | Wird zu |
|---|---|
| `{{date}}` | Das heutige Datum: `2026-10-13` |
| `{{time}}` | Die Uhrzeit: `14:05` |
| `{{date:dddd, MMMM D}}` | Das Datum in einem beliebigen [Format](#date-format-codes): `Tuesday, October 13` |
| `{{time:HH.mm}}` | Die Uhrzeit in einem beliebigen Format: `14.05` |
| `{{cursor}}` | Wo der Cursor steht, nachdem du die Notiz benannt hast |

Zum Beispiel:

```markdown
## {{date:dddd, MMMM D}}

**Attendees:** {{cursor}}

### Notes

### Action items
- [ ]
```

### Eine Vorlage für Tagesnotizen {#a-template-for-daily-notes}

Wähle eine Vorlage für Tagesnotizen unter **Einstellungen → Kalender → Tagesnotizen → Vorlage**. Platzhalter verwenden das Datum der jeweiligen Tagesnotiz.

## Der Eingang {#the-inbox}

Wähle in einer beliebigen App Text aus, klicke mit der rechten Maustaste darauf und wähle **Dienste → Neue Jetfold-Notiz mit Auswahl**. Jetfold sichert den Text als neue Notiz in deinem **Eingangsordner**.

Wie du aus Skripten und Kurzbefehlen Notizen erfasst, liest du unter [Jetfold aus anderen Apps öffnen](url-scheme).
