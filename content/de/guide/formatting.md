---
title: Formatierung
weight: 5
description: Überschriften, Listen, Tabellen, Formeln und mehr
---

Tippe Markdown von Hand oder verwende das [Menü „Format“](writing#the-format-menu) und das [Slash-Menü](writing#the-slash-menu).

## Überschriften {#headings}

Beginne eine Zeile mit einem bis sechs `#`-Zeichen und einem Leerzeichen:

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## Hervorhebung {#emphasis}

| Du tippst | Du siehst |
|---|---|
| `**bold**` oder `__bold__` | **fett** |
| `*italic*` oder `_italic_` | *kursiv* |
| `***bold italic***` | ***fett und kursiv*** |
| `~~strikethrough~~` | ~~durchgestrichen~~ |
| `==highlight==` | hervorgehobener Text in der Farbe deines Themas |
| `` `inline code` `` | `inline code` in Monospace-Schrift |

## Listen {#lists}

Beginne eine Zeile mit `- ` für eine Aufzählung oder mit `1. ` für eine nummerierte Liste. Drücke **Tab** oder **⇧Tab**, um den Einzug zu ändern.

Drücke **⌥↑** oder **⌥↓**, um einen Listeneintrag samt Untereinträgen nach oben oder unten zu bewegen.

## Aufgaben {#tasks}

Beginne eine Zeile mit `- [ ] ` für eine Aufgabe oder mit `- [x] ` für eine erledigte. Drücke **⌘.**, um sie abzuhaken.

Aufgaben aus allen deinen Notizen erscheinen in der [Ansicht „Aufgaben“](views-and-tags#tasks-and-agenda). Um einer Aufgabe eine Frist zu geben, füge ein [@Datum](finding#dates-and-the-agenda) hinzu.

## Zitate {#quotes}

Beginne eine Zeile mit `> `.

```markdown
> The best way to have a good idea
> is to have lots of ideas.
```

## Hinweise {#callouts}

Ein Hinweis ist ein Zitat, das mit einem Typ in eckigen Klammern beginnt. Jetfold zeigt ihn als farbig hinterlegten Kasten mit Symbol an:

```markdown
> [!warning] Mind the gap
> The platform is narrow here.
```

![Hinweise vom Typ note, tip, warning und caution untereinander](/assets/screenshots/45-callouts.webp)

Die wichtigsten Typen sind `note`, `tip`, `important`, `warning` und `caution`.

## Trennlinien {#horizontal-rules}

Eine Zeile, die nur `---` enthält, wird als waagerechte Trennlinie angezeigt.

## Links {#links}

**⌘-Klicke** auf einen Link (`[text](https://example.com)`), um ihn zu öffnen.

- **Setze eine Webadresse ein**, um einen Link mit dem Seitentitel einzufügen.
- **Setze eine URL über ausgewähltem Text ein**, um diesen Text mit der URL zu verlinken.

Für Links zwischen Notizen sind [Wikilinks](links) meist bequemer.

## Code {#code}

Setze Text für Inline-Code in Backticks: `` `npm install` ``. Für einen Codeblock schreibst du den Code zwischen zwei Zeilen mit drei Backticks, mit einem Sprachnamen für die Syntaxhervorhebung:

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

![„Git Cheatsheet“: Codeblöcke mit Syntaxfarben und kleinen Sprachbeschriftungen](/assets/screenshots/14-code-blocks.webp)

## Tabellen {#tables}

Jetfold stellt Markdown-Tabellen als Raster dar, das du direkt bearbeitest:

```markdown
| Fruit  | Color  | Price |
|--------|--------|------:|
| Apple  | Red    | 1.20  |
| Banana | Yellow | 0.50  |
```

Bewege den Zeiger über den Rand einer Zeile oder Spalte, um einen Griff zu sehen, mit dem du sie sortierst, ausrichtest, löschst oder verschiebst.

![Das Rezept „Sourdough“ mit einer dargestellten Zutatentabelle, rechtsbündigen Zahlen und einer nummerierten Anleitung darunter](/assets/screenshots/15-table.webp)

## Formeln {#math}

Schreibe LaTeX-Formeln zwischen Dollarzeichen: `$E = mc^2$` für eine Formel in der Zeile oder `$$`-Zeilen für einen Block:

```markdown
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

Geldbeträge wie „$5 and $10“ bleiben reiner Text.

![„Statistics Basics“ mit einer Formel im Satz und einer abgesetzten Formel darunter](/assets/screenshots/16-math.webp)

## Diagramme {#diagrams}

Jetfold stellt `mermaid`-Codeblöcke als Diagramme dar.

````markdown
```mermaid
flowchart LR
  Idea --> Draft --> Review{Good?}
  Review -- yes --> Publish
  Review -- no --> Draft
```
````

![Ein aus einem mermaid-Block gezeichnetes Flussdiagramm neben demselben Block in Bearbeitung mit einer Vorschau darunter](/assets/screenshots/55-diagram.webp)

Alle Diagrammtypen findest du in der [Mermaid-Dokumentation](https://mermaid.js.org/intro/).

### Symbole in Diagrammen {#icons-in-diagrams}

Flussdiagramme und Zustandsdiagramme können Symbole aus [Font Awesome Free](https://fontawesome.com/search?ic=free-collection) zeigen. Tippe `fa:fa-` und den Namen des Symbols in eine Beschriftung, um das Symbol neben den Text zu setzen. In einem Flussdiagramm kannst du ein Symbol auch als ganzen Knoten verwenden: Gib dem Knoten eine Beschriftung und setze in der nächsten Zeile ein `icon`.

````markdown
```mermaid
flowchart LR
  db[fa:fa-database Orders] --> team
  team["Support"]
  team@{ icon: "fa:address-book" }
```
````

Lass `fa-` im Namen weg, wenn das Symbol der Knoten ist. Beginne mit `far:` statt `fa:` für ein Umrisssymbol oder mit `fab:` für ein Markenlogo wie `fab:fa-github`. In Sequenzdiagrammen erscheinen keine Symbole.

## Bilder {#images}

Verwende `![description](path/to/image.png)` für Bilder im Text oder ziehe und setze sie direkt ein; siehe [Bilder](images).

## Fußnoten {#footnotes}

Setze `[^1]` in den Text und definiere die Fußnote in einer Zeile, die mit `[^1]:` beginnt. Bewege den Zeiger über eine Fußnotennummer, um sie zu lesen.

```markdown
Mars has two moons[^1].

[^1]: Phobos and Deimos.
```

## Kommentare {#comments}

Text in `<!-- like this -->` bleibt in der Datei, wird in Exporten aber ausgeblendet. Drücke **⌘/**, um die Auswahl oder aktuelle Zeile auszukommentieren.

## Eigenschaften {#properties}

YAML-Front-Matter zwischen zwei `---`-Zeilen am Anfang einer Notiz wird als Eigenschaftenbereich angezeigt.

```markdown
---
status: draft
tags: [work, q3]
due: 2026-10-20
---
```

![Front Matter als Eigenschaftenbereich: status, Tags als Chips, Aliase und ein Fälligkeitsdatum](/assets/screenshots/50-front-matter.webp)

## Ein Spickzettel zur Formatierung {#a-formatting-cheat-sheet}

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ~~strike~~  ==highlight==  `code`

- bullet
    - nested bullet
1. numbered
- [ ] task @2026-10-10
- [x] done task

> quote

> [!tip] Callout title
> callout text

[link](https://example.com)   [[Wikilink]]   #tag   ![image](</.assets/photo.png>)

| A | B |
|---|---|
| 1 | 2 |

footnote[^1]

[^1]: the footnote

$inline math$

$$
display math
$$

---
```
