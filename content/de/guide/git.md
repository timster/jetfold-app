---
title: Git-Integration
weight: 11
description: Status, geänderte Zeilen, Verlauf und Commits
---

Ist dein Notizordner ein **Git-Repository**, siehst du, was sich seit deinem letzten Commit geändert hat, kannst ältere Versionen jeder Notiz durchsehen und wiederherstellen und direkt aus Jetfold committen. Andernfalls sind die Git-Funktionen ausgeblendet.

> Git ist in Jetfold eingebaut, du musst Git also nicht installieren. Um deine Notizen mit einem anderen Mac zu teilen, pushe und pulle sie mit Git im Terminal oder in einer Git-App. Änderungen, die du pullst, erscheinen automatisch in Jetfold.

## Statusmarkierungen {{ "{#status-badges}" }}

In der Notizliste sind Notizen, die sich seit dem letzten Commit geändert haben, mit einem Buchstaben markiert. In der Seitenleiste sind Ordner mit Änderungen mit einem Punkt markiert.

| Markierung | Bedeutung |
|---|---|
| **M** | Geändert |
| **A** | Neu und zu Git hinzugefügt (gestaged) |
| **R** | Umbenannt (gestaged) |
| **U** | Neu und noch nicht von Git verfolgt |

![Die Git-Buchstaben M, A und U neben Notizen in der Liste und Punkte an Ordnern mit Änderungen in der Seitenleiste](/assets/screenshots/35-git-status.webp)

## Geänderte Zeilen im Editor {{ "{#changed-lines-in-the-editor}" }}

Während du bearbeitest, ist der Rand dort markiert, wo die Notiz vom letzten Commit abweicht. Hinzugefügte Zeilen haben einen grünen Balken, geänderte Zeilen einen orangen Balken, und ein rotes Dreieck markiert, wo Zeilen gelöscht wurden.

![Markierungen für geänderte Zeilen am Rand: ein oranger Balken neben einer geänderten Zeile, ein grüner Balken neben einer hinzugefügten und ein rotes Dreieck, wo Zeilen gelöscht wurden](/assets/screenshots/36-changed-lines.webp)

## Verlauf einer Notiz {{ "{#note-history}" }}

Wähle **Notiz → Verlauf anzeigen …** (⇧⌘H), um alle Versionen der aktuellen Notiz zu sehen, auch die aus der Zeit vor einer Umbenennung oder Verschiebung.

![Der Verlauf von „Atlas Launch Plan“: links die Liste der Versionen, rechts die seit der ausgewählten Version geänderten Zeilen in Rot und Grün](/assets/screenshots/37-history.webp)

## Committen {{ "{#committing}" }}

Wähle **Ablage → Änderungen committen …** (⇧⌘K), um die Notizen zu sehen, die du geändert hast. Lässt du die Nachricht leer, verwendet Jetfold Datum und Uhrzeit.

![„Änderungen committen“: das Nachrichtenfeld über der Liste der geänderten Notizen mit Symbolen für die Art der Änderung](/assets/screenshots/38-commit.webp)
