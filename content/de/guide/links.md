---
title: Links und Wikilinks
weight: 6
description: Links zwischen Notizen, eingebettete Notizen und Rückverweise
---

## Wikilinks {{ "{#wikilinks}" }}

Um auf eine Notiz zu verlinken, tippe den Namen der Notiz in doppelte eckige Klammern:

```markdown
See [[Project Plan]] for the details.
```

Die Klammern werden ausgeblendet, du siehst also „See Project Plan for the details.“ **⌘-Klicke** auf den Link, um die Notiz zu öffnen.

| Du tippst | Verlinkt auf | Du siehst |
|---|---|---|
| `[[Project Plan]]` | die Notiz „Project Plan“ | Project Plan |
| `[[Project Plan\|the plan]]` | die Notiz „Project Plan“ | the plan |
| `[[work/Project Plan]]` | `Project Plan` im Ordner `work` | work/Project Plan |
| `[[Project Plan#Budget]]` | die Überschrift „Budget“ in „Project Plan“ | Project Plan#Budget |
| `[[#Budget]]` | die Überschrift „Budget“ in **derselben** Notiz | #Budget |

### Autovervollständigung {{ "{#autocomplete}" }}

Tippe `[[`, um eine Notiz auszuwählen, und `#` nach ihrem Namen, um eine Überschrift auszuwählen.

![Autovervollständigung für Wikilinks nach Eingabe von \[\[Or mit den Vorschlägen „Orbital Mechanics“ oder eine neue Notiz namens „Or“](/assets/screenshots/21-wikilink-autocomplete.webp)

### Vorschau einer verlinkten Notiz {{ "{#previewing-a-linked-note}" }}

Lass den Zeiger auf einem Link ruhen, um die verlinkte Notiz in einer Vorschau zu sehen, ohne die Notiz zu verlassen, die du gerade bearbeitest.

![Eine Vorschau der verlinkten Notiz neben dem Wikilink unter dem Zeiger](/assets/screenshots/20-link-preview.webp)

### Eine Notiz einbetten {{ "{#embedding-a-note}" }}

Um eine andere Notiz in der aktuellen anzuzeigen, setze ein `!` vor einen Wikilink, der allein in einer Zeile steht. Enthält der Link eine Überschrift, wird nur dieser Abschnitt angezeigt.

```markdown
![[Q3 Plan]]
![[Q3 Plan#Budget]]
```

![Eine Besprechungsnotiz, die den Abschnitt „Budget“ aus „Q3 Plan“ in einem Kasten mit der Überschrift „Q3 Plan › Budget“ einbettet](/assets/screenshots/51-embed.webp)

### Links auf Notizen, die es noch nicht gibt {{ "{#links-to-notes-that-dont-exist-yet}" }}

Wenn du einem Link auf eine Notiz folgst, die es nicht gibt, erstellt Jetfold die Notiz.

### Links beim Umbenennen oder Bewegen aktualisieren {{ "{#updating-links-when-you-rename-or-move-notes}" }}

Wenn du eine Notiz oder einen Ordner in Jetfold umbenennst oder bewegst, werden alle Links darauf aktualisiert.

### Einen Teil einer Notiz auslagern {{ "{#extracting-part-of-a-note}" }}

Wird ein Abschnitt zu groß, wähle ihn aus und wähle **Notiz → Auswahl in neue Notiz verschieben**. Jetfold verschiebt den Text in eine neue Notiz und setzt an seine Stelle einen Link auf die neue Notiz.

## Rückverweise {{ "{#backlinks}" }}

Der Tab **Rückverweise** in der [Notizinfo](finding.md#note-info) (**ⓘ** oder ⌥⌘O) listet die Notizen, die auf die aktuelle Notiz verlinken, mit dem Text rund um den Link.

![Die Notizinfo mit dem Tab „Rückverweise“, der zwei verlinkende Notizen mit Textausschnitten listet](/assets/screenshots/22-backlinks.webp)

## Weblinks {{ "{#web-links}" }}

Normale Markdown-Links funktionieren auch, etwa `[Jetfold](https://example.com)`. Drücke **⌥⌘K** (Verlinken und Titel ergänzen), um aus einer URL einen Link mit eingetragenem Seitentitel zu machen.

## Links von außerhalb von Jetfold {{ "{#links-from-outside-jetfold}" }}

Wähle **Notiz → Link kopieren**, um einen `jetfold://`-Link zu kopieren, der die Notiz aus anderen Apps öffnet. Siehe [Jetfold aus anderen Apps öffnen](url-scheme.md).
