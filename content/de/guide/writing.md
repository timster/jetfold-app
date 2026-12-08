---
title: Schreiben
weight: 4
description: Der Editor mit Live-Vorschau, Auswahl und Suchen
---

Jetfold hat einen Markdown-Editor mit **Live-Vorschau**. Markdown-Syntax wird beim Tippen ausgeblendet und erscheint wieder, sobald dein Cursor darin steht.

![Der Cursor in fettem Text: die **-Zeichen sind abgeblendet zu sehen, der Rest der Zeile bleibt formatiert](/assets/screenshots/11-reveal.webp)

Die vollständige Syntaxreferenz findest du unter [Formatierung](formatting).

## Das Menü „Format“ {#the-format-menu}

![Das geöffnete Menü „Format“ mit Symbolen neben den Befehlen und den Untermenüs „Überschriften“ und „Tabelle“](/assets/screenshots/12-format-menu.webp)

## Das Slash-Menü {#the-slash-menu}

Tippe `/` am Anfang einer Zeile, um Blöcke, Daten oder [Vorlagen](daily-notes-and-inbox#templates) einzufügen.

![Das Slash-Menü unter „/“, mit den Gruppen Text, Listen und Hinweise](/assets/screenshots/48-slash-menu.webp)

## Emoji {#emoji}

Tippe `:tada:`, um 🎉 anzuzeigen (in der Datei bleibt `:tada:` stehen). Tippe `:` und ein paar Buchstaben für die Autovervollständigung.

![Nach „:ta“ am Satzende erscheinen passende Emoji, tada 🎉 ist ausgewählt](/assets/screenshots/68-emoji-completion.webp)

## Abschnitte und Listen einklappen {#folding-sections-and-lists}

Drücke **⌘'**, um den Abschnitt oder Listeneintrag am Cursor einzuklappen. **Darstellung → Alle einklappen** klappt alle Abschnitte ein.

![„Atlas Launch Plan“ mit dem Abschnitt „Milestones“, eingeklappt zu einer •••-Pille, und dem Einklapppfeil neben der Überschrift](/assets/screenshots/13-fold.webp)

## Rechner {#calculator}

Tippe eine Rechnung gefolgt von `=`, und Jetfold schlägt das Ergebnis vor.

```markdown
254,652+10348=265,000
```

Variablen funktionieren auch. Nach einer Zeile wie `x=265,000` tippst du `x+43534=`, und Jetfold schlägt `308,534` vor.

## Aus anderen Apps einsetzen {#pasting-from-other-apps}

Eingesetzter formatierter Text wird in Markdown umgewandelt. Für reinen Text wähle **Bearbeiten → Einsetzen und Stil anpassen** (⇧⌥⌘V).

## Auswählen {#selecting}

Mit **Auswahl erweitern** (⌃⇧⌘→) wählst du ein größeres Stück Text um den Cursor aus: erst das Wort, dann den Satz, den Absatz, den Abschnitt und schließlich die ganze Notiz. Mit **Auswahl verkleinern** (⌃⇧⌘←) gehst du schrittweise zurück.

![Das Menü „Auswahl“: Auswahl erweitern und verkleinern, Auswahl auf Zeile erweitern, die Befehle für Vorkommen und die Befehle für mehrere Cursor](/assets/screenshots/18-selection-menu.webp)

### Mehrere Cursor {#multiple-cursors}

Tippen, Löschen und Formatieren wirken an allen Cursorn. Die Kurzbefehle findest du unter [Auswahl und Bearbeiten](shortcuts#selection-and-editing).

## Suchen und ersetzen {#find-and-replace}

Drücke in der Suchleiste **⌥Return**, um an jeden Treffer einen Cursor zu setzen.

![Die Leiste zum Suchen und Ersetzen über einem Python-Codeblock mit „2 von 5“ für „row“ und den Optionen Aa, W und .*](/assets/screenshots/19-find-replace.webp)

Um in *allen* Notizen zu suchen, verwende **In Notizen suchen** (⇧⌘F); siehe [Dinge finden](finding).

## Fokusmodus {#focus-mode}

**Darstellung → Fokusmodus** (⇧⌘J) blendet alles außer dem aktuellen Absatz ab und hält die aktive Zeile zentriert.

## Markdown-Quelltext {#markdown-source}

**Darstellung → Markdown-Quelltext anzeigen** (⌃⌘U) schaltet den Editor in allen Arbeitsbereichen auf reines Markdown in Monospace-Schrift um.

## Zeilennummern {#line-numbers}

**Darstellung → Zeilennummern** zeigt in allen Arbeitsbereichen Zeilennummern am Rand an. Umbrochene Absätze zählen als eine Zeile.

## Vim-Modus {#vim-mode}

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
