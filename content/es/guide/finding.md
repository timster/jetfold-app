---
title: Encontrar cosas
weight: 7
description: La paleta, la búsqueda, las etiquetas, las fechas y la información de la nota
---

## La paleta {#the-palette}

Usa la paleta para encontrar cualquier cosa en Jetfold. Cada tipo de búsqueda tiene un atajo:

| Modo | Atajo | Qué buscas |
|---|---|---|
| **Paleta de comandos** | ⌘P | Todos los comandos de la app |
| **Ir a la nota** | ⌘O | Nombres de notas y carpetas |
| **Buscar en las notas** | ⇧⌘F | El texto de todas las notas |
| **Ir al encabezado** | ⇧⌘O | Los encabezados de la nota actual |

La búsqueda es flexible. Basta con que las letras aparezcan en orden, así que `dn` encuentra «**D**aily **N**otes». Las palabras pueden ir en cualquier orden, así que `review 2025` encuentra «2025 Annual Review».

## Comandos (⌘P) {#commands-p}

Muestra todos los comandos de la app, incluidos los que no están en ningún menú, priorizando las acciones relevantes para lo que estás haciendo.

![La paleta de comandos abierta sobre una nota, con los comandos y sus atajos](/assets/screenshots/23-command-palette.webp)

## Ir a la nota (⌘O) {#go-to-note-o}

Antes de escribir nada, Ir a la nota muestra tus notas **editadas más recientemente**: pulsa **⌘O** y luego **Retorno** para volver a la nota anterior.

![Ir a la nota sin nada escrito, con las notas editadas más recientemente y sus carpetas](/assets/screenshots/24-go-to-note.webp)

## Buscar en las notas (⇧⌘F) {#search-in-notes-f}

Búsqueda de texto completo en todo tu espacio de trabajo; una nota coincide cuando contiene todas las palabras que escribiste.

![Buscar en las notas con resultados para «load test» y fragmentos resaltados](/assets/screenshots/25-search.webp)

La búsqueda también indexa el texto en **imágenes y PDF escaneados**; consulta [Texto en imágenes y PDF](images#text-in-images-and-pdfs).

## Etiquetas {#tags}

Escribe `#` seguido de una palabra en cualquier parte de una nota (`#dinner`, `#project/atlas`). Las etiquetas también aparecen en la barra lateral; consulta [Etiquetas en la barra lateral](views-and-tags#tags-in-the-sidebar).

## Fechas y la agenda {#dates-and-the-agenda}

Para ponerle fecha a una línea, escribe `@` y la fecha en cualquier parte de una nota: `Standup with Sam @2026-10-10`.

![Una lista de tareas con @fechas mostradas como fichas y una tarea marcada como hecha](/assets/screenshots/28-dates.webp)

### Escribir fechas con palabras {#writing-dates-in-words}

Escribe `@` y una palabra para insertar una fecha:

![Al escribir «@fr» en una tarea, una pequeña lista sugiere «@friday» con la fecha «Fri, Oct 16»](/assets/screenshots/47-natural-dates.webp)

| Escribes | Obtienes (el martes 13 de octubre de 2026) |
|---|---|
| `@today`, `@tomorrow`, `@yesterday` | `@2026-10-13`, `@2026-10-14`, `@2026-10-12` |
| `@friday` o `@fri` (cualquier día de la semana) | el próximo: `@2026-10-16` |
| `@next week` | el lunes siguiente: `@2026-10-19` |
| `@next month` | el mismo día del mes siguiente: `@2026-11-13` |
| `@in 3 days`, `@in 2 weeks` | `@2026-10-16`, `@2026-10-27` |

Jetfold escribe la fecha resuelta `YYYY-MM-DD` en la nota.

**Ir → Agenda** (⌥⌘A) muestra las líneas con fecha de todas tus notas, con las atrasadas primero (consulta [Tareas y Agenda](views-and-tags#tasks-and-agenda)). Haz clic en una fecha de una nota para ver todo lo de ese día.

- **En una tarea**, la fecha es una fecha límite: `- [ ] Send the invoice @2026-10-10` pasa a estar atrasada cuando pasa ese día.
- **En cualquier otro lugar**, la fecha es un evento.

## Tareas {#tasks}

**Ir → Tareas** (⌥⌘L) muestra las tareas abiertas en tus notas, con las atrasadas primero y las que no tienen fecha al final (consulta [Tareas y Agenda](views-and-tags#tasks-and-agenda)).

## Información de la nota {#note-info}

Haz clic en **ⓘ** en la parte superior del editor, o pulsa **⌥⌘O**, para ver el número de palabras, el tiempo de lectura, un índice y los [enlaces entrantes](links#backlinks) de la nota actual.

![Información de la nota en la pestaña Estadísticas, con el número de palabras, caracteres y párrafos, el tiempo de lectura y las fechas de creación y modificación](/assets/screenshots/30-note-info-stats.webp)

![Información de la nota en la pestaña Índice, con el encabezado actual resaltado](/assets/screenshots/31-note-info-contents.webp)
