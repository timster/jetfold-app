---
title: Encontrar cosas
weight: 7
description: La paleta, la búsqueda, las etiquetas, las fechas y la información de la nota
---

## La paleta {{ "{#the-palette}" }}

Usa la paleta para encontrar cualquier cosa en Jetfold. Cada tipo de búsqueda tiene un atajo:

| Modo | Atajo | Qué buscas |
|---|---|---|
| **Paleta de comandos** | ⌘P | Todos los comandos de la app |
| **Ir a la nota** | ⌘O | Nombres de notas y carpetas |
| **Buscar en las notas** | ⇧⌘F | El texto de todas las notas |
| **Ir al encabezado** | ⇧⌘O | Los encabezados de la nota actual |

La búsqueda es flexible. Basta con que las letras aparezcan en orden, así que `dn` encuentra «**D**aily **N**otes». Las palabras pueden ir en cualquier orden, así que `review 2025` encuentra «2025 Annual Review».

## Comandos (⌘P) {{ "{#commands-p}" }}

La paleta de comandos muestra todos los comandos de la app, incluidos los que no están en ningún menú. También ves comandos que encajan con lo que estás haciendo, como los de formato cuando estás en una nota, o el de commit en un repositorio git.

![La paleta de comandos abierta sobre una nota, con los comandos y sus atajos](/assets/screenshots/23-command-palette.webp)

## Ir a la nota (⌘O) {{ "{#go-to-note-o}" }}

Salta a cualquier nota o carpeta por su nombre. Antes de que escribas nada, Ir a la nota muestra las notas **editadas más recientemente**, así que con ⌘O y Retorno vuelves a abrir la nota en la que estabas trabajando.

![Ir a la nota sin nada escrito, con las notas editadas más recientemente y sus carpetas](/assets/screenshots/24-go-to-note.webp)

## Buscar en las notas (⇧⌘F) {{ "{#search-in-notes-f}" }}

Buscar en las notas busca en el texto completo de tus notas con rapidez, incluso si tienes miles. Una nota coincide cuando contiene todas las palabras que escribiste.

![Buscar en las notas con resultados para «load test» y fragmentos resaltados](/assets/screenshots/25-search.webp)

La búsqueda también encuentra palabras en **imágenes y PDF escaneados**, así que puedes encontrar la foto de una pizarra por lo que hay escrito en ella. Consulta [Texto en imágenes](images.md#text-in-images-and-pdfs).

## Ir al encabezado (⇧⌘O) {{ "{#go-to-heading-o}" }}

Ir al encabezado muestra los encabezados de la nota actual.

![Ir al encabezado con los encabezados de Atlas Launch Plan](/assets/screenshots/26-go-to-heading.webp)

## Etiquetas {{ "{#tags}" }}

Para etiquetar una nota, escribe `#` seguido de una palabra en cualquier parte de la nota: `#dinner`, `#project/atlas`. Las etiquetas se guardan como texto normal en tus notas.

Tus etiquetas también aparecen en la barra lateral; consulta [Etiquetas en la barra lateral](views-and-tags.md#tags-in-the-sidebar).

## Fechas y la agenda {{ "{#dates-and-the-agenda}" }}

Para ponerle fecha a una línea, escribe `@` y la fecha en cualquier parte de una nota: `Standup with Sam @2026-10-10`.

![Una lista de tareas con @fechas mostradas como fichas y una tarea marcada como hecha](/assets/screenshots/28-dates.webp)

### Escribir fechas con palabras {{ "{#writing-dates-in-words}" }}

No hace falta escribir la fecha completa. Escribe `@` y una palabra para ver las fechas que coinciden:

![Al escribir «@fr» en una tarea, una pequeña lista sugiere «@friday» con la fecha «Fri, Oct 16»](/assets/screenshots/47-natural-dates.webp)

| Escribes | Obtienes (el martes 13 de octubre de 2026) |
|---|---|
| `@today`, `@tomorrow`, `@yesterday` | `@2026-10-13`, `@2026-10-14`, `@2026-10-12` |
| `@friday` o `@fri` (cualquier día de la semana) | el próximo: `@2026-10-16` |
| `@next week` | el lunes siguiente: `@2026-10-19` |
| `@next month` | el mismo día del mes siguiente: `@2026-11-13` |
| `@in 3 days`, `@in 2 weeks` | `@2026-10-16`, `@2026-10-27` |

Jetfold escribe la fecha real en la nota, así que la fecha no cambia más adelante.

**Ir → Agenda** (⌥⌘A) muestra las fechas de tus notas, con las atrasadas primero (consulta [Tareas y Agenda](views-and-tags.md#tasks-and-agenda)). Haz clic en una fecha de una nota para ver todo lo de ese día.

- **En una tarea**, la fecha es una fecha límite: `- [ ] Send the invoice @2026-10-10` pasa a estar atrasada cuando ha pasado ese día.
- **En cualquier otro lugar**, la fecha es un evento, como una reunión o un viaje.

## Tareas {{ "{#tasks}" }}

**Ir → Tareas** (⌥⌘L) muestra las tareas abiertas de todas tus notas, con las atrasadas primero y las que no tienen fecha al final (consulta [Tareas y Agenda](views-and-tags.md#tasks-and-agenda)).

## Atrás y adelante {{ "{#back-and-forward}" }}

**Ir → Atrás** (⌘[) te devuelve a la nota anterior, en el punto donde la dejaste. **Ir → Adelante** (⌘]) vuelve a avanzar.

## Información de la nota {{ "{#note-info}" }}

Haz clic en **ⓘ** en la parte superior del editor, o pulsa **⌥⌘O**, para ver el número de palabras, el tiempo de lectura, un índice y los [enlaces entrantes](links.md#backlinks) de la nota actual.

![Información de la nota en la pestaña Estadísticas, con el número de palabras, caracteres y párrafos, el tiempo de lectura y las fechas de creación y modificación](/assets/screenshots/30-note-info-stats.webp)

![Información de la nota en la pestaña Índice, con el encabezado actual resaltado](/assets/screenshots/31-note-info-contents.webp)
