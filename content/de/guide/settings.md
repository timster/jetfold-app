---
title: Einstellungen und Themen
weight: 15
description: Themen, Schriften und wo was gespeichert wird
---

Einstellungen werden im Notizordner des geöffneten [Arbeitsbereichs](getting-started.md#choosing-your-notes-folder) gesichert. Sie gelten also überall, wo du diesen Ordner öffnest.

## Erscheinungsbild {{ "{#appearance}" }}

![„Einstellungen → Erscheinungsbild“: der Schalter „Erscheinungsbild“ und Vorschauen der Themen, Jetfold ist ausgewählt](/assets/screenshots/40-settings-general.webp)

### Erscheinungsbild und Thema {{ "{#appearance-and-theme}" }}

Jetfold hat elf integrierte Themen, jeweils in einer hellen und einer dunklen Version ([alle ansehen](/themes/)). Das Thema Jetfold verwendet außerdem die Akzentfarbe, die du unter **Systemeinstellungen → Erscheinungsbild** festlegst.

![Das Hauptfenster im Thema Catppuccin, hell: Seitenleiste, Notizliste und Editor in passenden, sanften Lavendel-Grautönen mit malvenfarbener Auswahl](/assets/screenshots/41-theme-catppuccin.webp)

![Dasselbe Fenster im Thema Nord, dunkel](/assets/screenshots/42-theme-nord.webp)

### Ein eigenes Thema {{ "{#your-own-theme}" }}

Um einem Arbeitsbereich ein eigenes Thema zu geben, lege eine Datei namens `theme.json` im Ordner `.jetfold` in deinem Notizordner an. Die Datei nennt ein integriertes Thema als Ausgangspunkt und listet nur die Farben, die sich ändern sollen. Sie kann also aus einer einzigen Farbe bestehen:

```json
{
  "name": "Forest",
  "base": "nord",
  "light": {
    "accent": "#2f7d4f",
    "selection": "#2f7d4f",
    "surface": "#f7f5ef",
    "sidebar": "#f7f5ef"
  },
  "dark": {
    "accent": "#7fd1a0",
    "selection": "#3f8f5f",
    "on-selection": "#ffffff"
  }
}
```

**`base`** ist das integrierte Thema, von dem du ausgehst: `jetfold`, `ayu`, `catppuccin`, `dracula`, `gruvbox`, `high-contrast`, `kanagawa`, `nord`, `rose-pine`, `solarized` oder `tokyo-night`. Farben können beliebige CSS-Farben sein. Dein Thema erscheint als **Arbeitsbereich**, und die Vorschau aktualisiert sich, während du die Datei bearbeitest. Alle, die den Notizordner öffnen, können das Thema verwenden.

#### Die Farben

| Schlüssel | Verwendet für |
|---|---|
| `surface` | Die Notiz, die Notizliste und das Fenster dahinter |
| `sidebar` | Den Hintergrund der Seitenleiste (im Thema Jetfold transparent, damit die Seitenleiste des Systems durchscheint) |
| `bg` | Textfelder in der Suchleiste |
| `text`, `muted` | Text und dezenterer Text (Vorschauen, Daten, Anzahl, Markdown-Zeichen) |
| `border` | Spaltentrenner, Tabellenlinien, Zitatbalken, Trennlinien |
| `hover` | Tasten in der Suchleiste, wenn der Zeiger darüber ist |
| `accent`, `accent-text`, `on-accent` | Die Akzentfarbe; Links und Text in der Akzentfarbe; Text auf der Akzentfarbe |
| `accent-soft` | Helle Akzenthintergründe: `#tags`, `@dates`, ausgewählte Tabellenzellen |
| `selection`, `on-selection` | Eine ausgewählte Zeile (Seitenleiste, Notizliste, Palette) und der Text darauf |
| `selection-blur` | Eine ausgewählte Zeile, während du in einem anderen Teil des Fensters tippst, und ausgewählter Text |
| `highlight-bg` | `==highlights==` |
| `code-bg` | Code, Codeblöcke und Tabellenköpfe |
| `find-match`, `find-current` | Suchtreffer in der Notiz und der aktuelle Treffer |
| `danger` | Fehler, Löschungen |
| `warn`, `warn-soft` | Warnungen und der Balken „auf dem Datenträger geändert“ |
| `git-added`, `git-modified`, `git-removed` | Git-Buchstaben, Ordnerpunkte und Markierungen geänderter Zeilen |
| `syn-keyword`, `syn-string`, `syn-comment`, `syn-number`, `syn-function`, `syn-type`, `syn-property` | Syntaxhervorhebung |

## Notizen {{ "{#notes}" }}

In den Einstellungen unter **Notizen** legst du den [Pfad der Tagesnotiz](daily-notes-and-inbox.md#where-daily-notes-are-saved) und die [Vorlage für Tagesnotizen](daily-notes-and-inbox.md#a-template-for-daily-notes), den [Vorlagenordner](daily-notes-and-inbox.md#templates), den [Eingangsordner](daily-notes-and-inbox.md#the-inbox) und den [Bildpfad](images.md#where-images-are-saved) fest.

### Text in Bildern und PDFs finden {{ "{#find-text-in-images-and-pdfs}" }}

Standardmäßig eingeschaltet. Der Text wird auf deinem Mac erkannt. Siehe [Text in Bildern und PDFs](images.md#text-in-images-and-pdfs).

### Gelöschte Notizen {{ "{#deleted-notes}" }}

**Papierkorbordner** bewahrt gelöschte Notizen in einem Ordner `.trash` in deinem Notizordner auf, wo dein Sync-Dienst sie synchronisiert.
