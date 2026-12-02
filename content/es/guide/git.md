---
title: Integración con git
weight: 11
description: Estado, líneas modificadas, historial y commits
---

Si tu carpeta de notas es un **repositorio git**, puedes ver qué ha cambiado desde el último commit, consultar y restaurar versiones anteriores de cualquier nota y hacer commits desde Jetfold. Si no lo es, las funciones de git permanecen ocultas.

> Git viene integrado en Jetfold, así que no necesitas tener git instalado. Para compartir tus notas con otro Mac, haz push y pull con git en Terminal o en una app de git. Los cambios que recibes con pull aparecen automáticamente en Jetfold.

## Indicadores de estado {{ "{#status-badges}" }}

En la lista de notas, las notas que han cambiado desde el último commit llevan una letra. En la barra lateral, las carpetas con cambios llevan un punto.

| Indicador | Significado |
|---|---|
| **M** | Modificada |
| **A** | Nueva y añadida a git (preparada) |
| **R** | Renombrada (preparada) |
| **U** | Nueva y sin seguimiento en git |

![Las letras de git M, A y U junto a las notas de la lista, y puntos en las carpetas con cambios en la barra lateral](/assets/screenshots/35-git-status.webp)

## Líneas modificadas en el editor {{ "{#changed-lines-in-the-editor}" }}

Mientras editas, el margen marca dónde difiere la nota del último commit. Las líneas añadidas llevan una barra verde, las líneas modificadas una barra naranja, y un triángulo rojo indica dónde se eliminaron líneas.

![Marcas de líneas modificadas en el margen: una barra naranja junto a una línea modificada, una barra verde junto a una añadida y un triángulo rojo donde se eliminaron líneas](/assets/screenshots/36-changed-lines.webp)

## Historial de la nota {{ "{#note-history}" }}

Elige **Nota → Mostrar historial…** (⇧⌘H) para ver todas las versiones de la nota actual, incluidas las anteriores a un cambio de nombre o de ubicación.

![El historial de Atlas Launch Plan: la lista de versiones a la izquierda y, a la derecha, las líneas modificadas desde la versión seleccionada en rojo y verde](/assets/screenshots/37-history.webp)

## Hacer commits {{ "{#committing}" }}

Elige **Archivo → Hacer commit de los cambios…** (⇧⌘K) para ver las notas que has cambiado. Si dejas el mensaje vacío, Jetfold usa la fecha y la hora.

![Hacer commit de los cambios: el campo del mensaje sobre la lista de notas modificadas, con iconos según el tipo de cambio](/assets/screenshots/38-commit.webp)
