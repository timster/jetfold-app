---
title: Vistas y etiquetas
weight: 3
description: Tareas, Agenda, tus propias vistas y las etiquetas
---

Las vistas y las etiquetas reúnen notas de todas tus carpetas. Úsalas para ver las tareas abiertas y las próximas fechas, o para encontrar las notas sobre un proyecto.

## Tareas y Agenda {{ "{#tasks-and-agenda}" }}

**Tareas**, en la parte superior de la barra lateral, muestra las tareas abiertas (`- [ ] …`) de tus notas. **Agenda** muestra las líneas que tienen una fecha. Las dos vistas agrupan los elementos según cuándo vencen.

![La vista Tareas con tareas atrasadas, para hoy y próximas, y la nota de la tarea seleccionada abierta en el editor](/assets/screenshots/53-tasks-view.webp)

Haz clic en una fila para abrir la nota en esa línea. Pulsa **Espacio** para marcar una tarea como hecha.

Una fecha en una tarea es una fecha límite. Una fecha en cualquier otro lugar es un evento, que desaparece de la vista cuando termina el día. Consulta [Fechas y la agenda](finding.md#dates-and-the-agenda).

### Organizar la barra lateral {{ "{#arranging-the-sidebar}" }}

Arrastra las secciones de la barra lateral para cambiar su orden.

## Tus propias vistas {{ "{#your-own-views}" }}

Puedes crear vistas personalizadas, como las tareas del trabajo, las fechas de esta semana o las notas con `status: active` en sus propiedades. Elige **Visualización → Barra lateral → Nueva vista…** para mostrar tareas, fechas o notas, filtradas por etiqueta, carpeta, título, texto o [propiedades](formatting.md#properties).

![El editor de vistas con un icono, un nombre, la opción Tareas / Agenda / Notas, fichas de etiqueta y carpeta, y una previsualización en directo de las tareas que coinciden](/assets/screenshots/60-view-editor.webp)

### Editar views.json a mano {{ "{#editing-viewsjson-by-hand}" }}

Las vistas se guardan en **`.jetfold/views.json`**, dentro de tu carpeta de notas, así que se sincronizan y se registran en git junto con tus notas. **⌘P → Editar views.json** abre el archivo.

```json
{
  "views": [
    { "name": "Work",      "icon": "briefcase", "show": "tasks",  "tag": "#work" },
    { "name": "This Week", "icon": "calendar",  "show": "agenda", "within": "7 days" },
    { "name": "Reading",   "icon": "book",      "show": "notes",  "tag": ["#book", "#article"], "sort": "created" },
    { "name": "Active",    "icon": "bolt",      "show": "notes",  "folder": "Projects", "property": { "status": "active" } }
  ]
}
```

![La barra lateral con las vistas Work, This Week, Reading y Active bajo Tareas y Agenda, con iconos y recuentos](/assets/screenshots/57-custom-views.webp)

**`show`** puede ser `tasks`, `agenda` o `notes` (el valor predeterminado). **`icon`** es el nombre de cualquier SF Symbol.

Los filtros limitan lo que muestra una vista. Una nota o línea tiene que cumplir todos los filtros. Un filtro con una lista de valores coincide con cualquiera de ellos:

| Filtro | Conserva | Ejemplo |
|---|---|---|
| `tag` | Líneas o notas con la etiqueta, incluidas las etiquetas anidadas | `"tag": "#work"` |
| `folder` | Notas de la carpeta y sus subcarpetas | `"folder": ["Projects", "Areas"]` |
| `title` | Notas con esas palabras en el nombre | `"title": "self review"` |
| `text` | Líneas o notas con esas palabras | `"text": "invoice"` |
| `property` | Notas cuyas [propiedades](formatting.md#properties) tienen uno de los valores | `"property": { "status": ["active", "waiting"] }` |
| `within` | Tareas que vencen, o fechas, dentro de ese plazo a partir de ahora | `"within": "2 weeks"` |
| `allTags` | Notas o líneas que tienen todas las etiquetas de `tag`, en lugar de solo una | `"allTags": true` |
| `done` | También las tareas marcadas como hechas | `"done": true` |
| `sort` | Notas por `title`, `edited` o `created` | `"sort": "title"` |

Si Jetfold no puede usar parte del archivo, aparece una fila **views.json tiene problemas** en la barra lateral con los detalles.

## Etiquetas en la barra lateral {{ "{#tags-in-the-sidebar}" }}

Tus [#etiquetas](finding.md#tags) aparecen en la barra lateral, debajo de tus carpetas. Haz clic en una etiqueta para ver las notas que la usan, de todas las carpetas.

![El grupo Etiquetas desplegado en la barra lateral, con el número de notas y una etiqueta anidada abierta bajo la etiqueta principal](/assets/screenshots/06-tags.webp)

- **Arrastra notas sobre una etiqueta** para etiquetarlas.
- **⌘N con una etiqueta seleccionada** crea una nota con esa etiqueta.
- **Haz clic derecho en una etiqueta** para renombrarla en todas las notas o quitarla de todas ellas.
