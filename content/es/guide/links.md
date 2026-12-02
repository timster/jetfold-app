---
title: Enlaces y wikilinks
weight: 6
description: Enlaces entre notas, notas incrustadas y enlaces entrantes
---

## Wikilinks {{ "{#wikilinks}" }}

Para enlazar una nota, escribe su nombre entre dobles corchetes:

```markdown
See [[Project Plan]] for the details.
```

Los corchetes quedan ocultos, así que ves «See Project Plan for the details.». Haz **⌘-clic** en el enlace para abrir la nota.

| Escribes | Enlaza con | Ves |
|---|---|---|
| `[[Project Plan]]` | la nota llamada «Project Plan» | Project Plan |
| `[[Project Plan\|the plan]]` | la nota llamada «Project Plan» | the plan |
| `[[work/Project Plan]]` | `Project Plan` en la carpeta `work` | work/Project Plan |
| `[[Project Plan#Budget]]` | el encabezado «Budget» de Project Plan | Project Plan#Budget |
| `[[#Budget]]` | el encabezado «Budget» de la **misma** nota | #Budget |

### Autocompletado {{ "{#autocomplete}" }}

Escribe `[[` para elegir una nota, y `#` después del nombre para elegir un encabezado.

![El autocompletado de wikilinks tras escribir \[\[Or, que sugiere Orbital Mechanics o una nota nueva llamada Or](/assets/screenshots/21-wikilink-autocomplete.webp)

### Previsualizar una nota enlazada {{ "{#previewing-a-linked-note}" }}

Deja el puntero sobre un enlace para previsualizar la nota enlazada sin salir de la nota que estás editando.

![Una previsualización de una nota enlazada junto al wikilink que está bajo el puntero](/assets/screenshots/20-link-preview.webp)

### Incrustar una nota {{ "{#embedding-a-note}" }}

Para mostrar otra nota dentro de la actual, pon un `!` delante de un wikilink en una línea aparte. Si el enlace incluye un encabezado, solo se muestra esa sección.

```markdown
![[Q3 Plan]]
![[Q3 Plan#Budget]]
```

![Una nota de reunión que incrusta la sección Budget de Q3 Plan en un recuadro con el título «Q3 Plan › Budget»](/assets/screenshots/51-embed.webp)

### Enlaces a notas que todavía no existen {{ "{#links-to-notes-that-dont-exist-yet}" }}

Cuando sigues un enlace a una nota que no existe, Jetfold crea la nota.

### Actualizar los enlaces al renombrar o mover notas {{ "{#updating-links-when-you-rename-or-move-notes}" }}

Cuando renombras o mueves una nota o carpeta en Jetfold, los enlaces a ella se actualizan en todas partes.

### Extraer parte de una nota {{ "{#extracting-part-of-a-note}" }}

Cuando una sección crece demasiado, selecciónala y elige **Nota → Extraer selección a una nota nueva**. Jetfold mueve el texto a una nota nueva y pone un enlace a ella donde estaba el texto.

## Enlaces entrantes {{ "{#backlinks}" }}

La pestaña **Enlaces entrantes** de [Información de la nota](finding.md#note-info) (**ⓘ**, o ⌥⌘O) muestra las notas que enlazan con la nota actual, con el texto que rodea cada enlace.

![Información de la nota en la pestaña Enlaces entrantes, con dos notas que enlazan y sus fragmentos de texto](/assets/screenshots/22-backlinks.webp)

## Enlaces web {{ "{#web-links}" }}

Los enlaces de Markdown estándar también funcionan, como `[Jetfold](https://example.com)`. Pulsa **⌥⌘K** (Enlazar y completar título) para crear un enlace a partir de una URL con el título de la página ya escrito.

## Enlaces desde fuera de Jetfold {{ "{#links-from-outside-jetfold}" }}

Elige **Nota → Copiar enlace** para copiar un enlace `jetfold://` que abre la nota desde otras apps. Consulta [Abrir Jetfold desde otras apps](url-scheme.md).
