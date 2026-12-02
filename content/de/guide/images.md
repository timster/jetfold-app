---
title: Bilder und Anhänge
weight: 9
description: Bilder und Dateien hinzufügen und aufräumen
---

Jetfold zeigt Bilder direkt in deinen Notizen an. Andere Dateien wie PDFs und Tabellen erscheinen als Karten, die du zum Öffnen anklicken kannst.

![Die Notiz „Garden Redesign“ mit einem Gartenplan als Bild unter einer Überschrift](/assets/screenshots/34-garden-image.webp)

## Bilder hinzufügen {{ "{#adding-images}" }}

Wenn du ein Bild in eine Notiz ziehst oder einsetzt, kopiert Jetfold es in deinen Bilderordner (siehe unten) und verlinkt auf die Kopie. Das Original bleibt unverändert. Liegt ein Bild bereits in deinem Notizordner, verlinkt Jetfold es an seinem Ort.

### Von deinem iPhone oder iPad {{ "{#from-your-iphone-or-ipad}" }}

Klicke mit der rechten Maustaste in eine Notiz oder auf eine freie Stelle einer Leinwand und wähle unter dem Namen deines iPhone oder iPad **Foto aufnehmen**, **Dokumente scannen** oder **Skizze hinzufügen**. Das Foto, der Scan oder die Skizze wird dort eingefügt, wo du geklickt hast.

![Das Kontextmenü in einer Notiz mit „Foto aufnehmen“, „Dokumente scannen“ und „Skizze hinzufügen“ unter dem Namen des iPhone](/assets/screenshots/62-insert-from-iphone.webp)

Dein iPhone oder iPad muss in der Nähe und mit demselben Apple Account angemeldet sein wie dein Mac.

### Von Hand {{ "{#by-hand}" }}

Du kannst einen normalen Markdown-Bildlink auch von Hand schreiben. Ein Pfad, der mit `/` beginnt, bezieht sich auf die oberste Ebene deines Notizordners. Setze Pfade mit Leerzeichen in `< >`:

```markdown
![A description](</.assets/My Screenshot.png>)
```

## Wo Bilder gesichert werden {{ "{#where-images-are-saved}" }}

Standardmäßig sichert Jetfold Bilder mit ihrem ursprünglichen Dateinamen in einem versteckten Ordner `.assets` auf der obersten Ebene deines Notizordners. Um den Ort zu ändern, lege **Einstellungen → Notizen → Bildpfad** fest. Das ist eine Vorlage, in der Jetfold Platzhalter in geschweiften Klammern (`{curly braces}`) ausfüllt:

| Platzhalter | Wird zu |
|---|---|
| `{original}` oder `{name}` | Der ursprüngliche Dateiname des Bildes |
| `{note}` | Der Titel der Notiz, auf die du das Bild gezogen hast |
| `{uuid}` | Eine zufällige, eindeutige ID |
| ein beliebiger Datumscode, z. B. `{YYYY-MM-DD}` | Das aktuelle Datum. Die Zeitcodes `HH`, `mm` und `ss` funktionieren auch |

`.assets/{note}/{original}` sichert Bilder zum Beispiel in einem eigenen Ordner pro Notiz, und `media/{YYYY}/{uuid}` sichert sie in einem Ordner pro Jahr.

## Andere Dateien {{ "{#other-files}" }}

Wenn du eine andere Datei auf eine Notiz ziehst, fügt Jetfold sie als Karte mit Vorschau hinzu. **⌘-Klicke** auf eine Karte, um die Datei im Finder zu zeigen.

![Drei Anhangskarten in einer Notiz: eine HTML-Seite, ein Python-Skript und ein PDF, jeweils mit Art, Größe und Miniatur](/assets/screenshots/58-attachments.webp)

In der Markdown-Datei ist eine Karte ein normaler Link, der allein in einer Zeile steht. Andere Markdown-Apps zeigen ihn also als einfachen Link an:

```markdown
[Report.pdf](</.assets/Report.pdf>)
```

## Text in Bildern und PDFs {{ "{#text-in-images-and-pdfs}" }}

Jetfold erkennt Text in deinen Bildern und PDFs, etwa auf einem Whiteboard-Foto, einem Kassenbon oder einer mit dem iPhone gescannten Seite. So findest du diese Notizen mit [In Notizen suchen](finding.md#search-in-notes-f). Die Texterkennung läuft vollständig auf deinem Mac.

![„In Notizen suchen“ mit einem Treffer in einem Bild](/assets/screenshots/63-search-image-text.webp)

Klicke mit der rechten Maustaste auf ein Bild oder PDF und wähle **Text aus Bild kopieren**, um den Text in die Zwischenablage zu kopieren.

![Das Kontextmenü auf einem Bild in einer Notiz mit „Text aus Bild kopieren“ ganz oben](/assets/screenshots/64-copy-text-from-image.webp)

## Unbenutzte Anhänge {{ "{#unused-attachments}" }}

Wenn du eine Notiz löschst, löscht Jetfold die darin verwendeten Bilder und Dateien nicht. Wähle **Ablage → Unbenutzte Anhänge suchen …**, um Anhänge zu listen, die keine deiner Notizen verwendet, und sie aufzuräumen.

![Das Fenster „Unbenutzte Anhänge“ mit drei Bildern und einem PDF samt Miniaturen, Größen und Daten, zwei davon abgehakt](/assets/screenshots/59-unused-attachments.webp)
