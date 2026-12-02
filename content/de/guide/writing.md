---
title: Schreiben
weight: 4
description: Der Editor mit Live-Vorschau, Auswahl und Suchen
---

Jetfold hat einen Markdown-Editor mit **Live-Vorschau**. Du schreibst ganz normales Markdown, und Jetfold formatiert es, während du tippst. Markdown-Zeichen bleiben verborgen, bis du den Cursor hineinbewegst. So liest sich eine Notiz wie formatierter Text und lässt sich trotzdem leicht bearbeiten.

![Der Cursor in fettem Text: die **-Zeichen sind abgeblendet zu sehen, der Rest der Zeile bleibt formatiert](/assets/screenshots/11-reveal.webp)

Jetfold sichert genau die Zeichen, die du getippt hast. Deine Dateien kannst du also bedenkenlos mit anderen Editoren, Git oder jedem Sync-Dienst verwenden.

Die Markdown-Syntax für jedes Format findest du unter [Formatierung](formatting.md).

## Das Menü „Format“ {{ "{#the-format-menu}" }}

Formatbefehle sind **Schalter**: Führe einen Befehl noch einmal aus, um die Formatierung zu entfernen.

![Das geöffnete Menü „Format“ mit Symbolen neben den Befehlen und den Untermenüs „Überschriften“ und „Tabelle“](/assets/screenshots/12-format-menu.webp)

## Das Slash-Menü {{ "{#the-slash-menu}" }}

Tippe `/` am Anfang einer Zeile, um eine Überschrift, Liste, einen Hinweis, eine Tabelle, ein Diagramm, ein Datum oder eine deiner [Vorlagen](daily-notes-and-inbox.md#templates) einzufügen, ohne dir das Markdown merken zu müssen.

![Das Slash-Menü unter „/“, gruppiert in Text, Listen, Hinweise, Blöcke, Einfügen und Vorlagen](/assets/screenshots/48-slash-menu.webp)

## Emoji {{ "{#emoji}" }}

Tippe den Namen eines Emoji zwischen Doppelpunkten, etwa `:tada:`, um 🎉 anzuzeigen. In der Notiz bleibt der Text `:tada:` stehen, den auch GitHub als Emoji anzeigt. Tippe `:ta`, um aus passenden Emoji zu wählen.

## Abschnitte und Listen einklappen {{ "{#folding-sections-and-lists}" }}

Drücke **⌘'**, um den Abschnitt oder Listeneintrag am Cursor einzuklappen. **Darstellung → Alle einklappen** klappt alle Abschnitte ein.

![„Atlas Launch Plan“ mit dem Abschnitt „Milestones“, eingeklappt zu einer •••-Pille, und dem Einklapppfeil neben der Überschrift](/assets/screenshots/13-fold.webp)

## Rechner {{ "{#calculator}" }}

Tippe eine Rechnung gefolgt von `=`, und Jetfold schlägt das Ergebnis vor.

```markdown
254,652+10348=265,000
```

Variablen funktionieren auch. Nach einer Zeile wie `x=265,000` tippst du `x+43534=`, und Jetfold schlägt `308,534` vor.

## Aus anderen Apps einsetzen {{ "{#pasting-from-other-apps}" }}

Wenn du Text aus einer Webseite, einer E-Mail oder einer Textverarbeitung einsetzt, wandelt Jetfold ihn mitsamt Formatierung in Markdown um. Um nur den Text einzusetzen, wähle **Bearbeiten → Einsetzen und Stil anpassen** (⇧⌥⌘V).

## Auswählen {{ "{#selecting}" }}

Mit **Auswahl erweitern** (⌃⇧⌘→) wählst du ein größeres Stück Text um den Cursor aus: erst das Wort, dann den Satz, den Absatz, den Abschnitt und schließlich die ganze Notiz. Mit **Auswahl verkleinern** (⌃⇧⌘←) gehst du schrittweise zurück.

![Das Menü „Auswahl“: Auswahl erweitern und verkleinern, Auswahl auf Zeile erweitern, die Befehle für Vorkommen und die Befehle für mehrere Cursor](/assets/screenshots/18-selection-menu.webp)

### Mehrere Cursor {{ "{#multiple-cursors}" }}

Tippen, Löschen und Formatieren wirken an allen Cursorn. Die Kurzbefehle findest du unter [Auswahl und Bearbeiten](shortcuts.md#selection-and-editing).

## Suchen und ersetzen {{ "{#find-and-replace}" }}

Drücke in der Suchleiste **⌥Return**, um an jeden Treffer einen Cursor zu setzen.

![Die Leiste zum Suchen und Ersetzen über einem Python-Codeblock mit „2 von 5“ für „row“ und den Optionen Aa, W und .*](/assets/screenshots/19-find-replace.webp)

Um in *allen* Notizen zu suchen, verwende **In Notizen suchen** (⇧⌘F); siehe [Dinge finden](finding.md).

## Fokusmodus {{ "{#focus-mode}" }}

Schalte **Darstellung → Fokusmodus** (⇧⌘J) ein, um alles außer dem Absatz abzublenden, an dem du schreibst. Die aktuelle Zeile bleibt dabei in der Fenstermitte, wie Papier in einer Schreibmaschine.

## Markdown-Quelltext {{ "{#markdown-source}" }}

Schalte **Darstellung → Markdown-Quelltext anzeigen** (⌃⌘U) ein, um das reine Markdown aller Notizen in der Monospace-Schrift zu sehen. Links, Bilder und Formatierung erscheinen so, wie du sie getippt hast. Die Einstellung gilt für alle Arbeitsbereiche.

## Zeilennummern {{ "{#line-numbers}" }}

Schalte **Darstellung → Zeilennummern** ein, um die Zeilen in allen Arbeitsbereichen zu nummerieren. Ein umbrochener Absatz zählt als eine Zeile.

## Vim-Modus {{ "{#vim-mode}" }}

Schalte **Darstellung → Vim-Modus** ein, um Notizen in allen Arbeitsbereichen mit Vim-Tastenbelegung zu bearbeiten. Notizen öffnen sich im Normal-Modus. Bewegungen, Textobjekte, Makros und `:s` funktionieren wie in Vim.

Jetfold ergänzt diese Befehle:

| Befehl | Wirkung |
|---|---|
| `:w` | Sichert die Notiz |
| `:q`, `:wq`, `:x`, `ZZ` | Schließt ein Notizfenster |
| `:e` | Öffnet „Zur Notiz“ |
| `:e name` | Öffnet die Notiz mit diesem Namen oder listet die passenden Notizen |
| `:sp`, `:vs` | Öffnet die Notiz in einem eigenen Fenster |
| `gf`, `Ctrl-]` | Folgt dem Link unter dem Cursor |
| `:bn`, `:bp` | Springt zur nächsten oder vorherigen Notiz in der Liste oder in einem Stapel von Notizen |
| `:grep words` | Durchsucht alle deine Notizen |
| `:f name` | Benennt die Notiz um |
| `:history` | Zeigt den Verlauf der Notiz |
| `:commit` | Committet deine Änderungen |
| `:set nu`, `:set rnu` | Zeigt Zeilennummern an, absolut oder relativ zum Cursor |
| `:help` | Öffnet diese Seite |

Vielleicht gibt es noch ein paar andere Befehle ;)
