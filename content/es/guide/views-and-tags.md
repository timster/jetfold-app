---
title: Vistas y etiquetas
weight: 3
description: Tareas, Agenda, vistas personalizadas, tableros Kanban y etiquetas
---

Las vistas y las etiquetas reúnen notas, tareas y fechas de todas tus carpetas. Arrastra las secciones de la barra lateral para cambiar su orden.

## Tareas y Agenda {#tasks-and-agenda}

**Tareas**, en la parte superior de la barra lateral, muestra las tareas abiertas (`- [ ] …`) de tus notas. **Agenda** muestra las líneas que tienen una fecha. Las dos vistas agrupan los elementos según cuándo vencen.

![La vista Tareas con tareas atrasadas, para hoy y próximas, y la nota de la tarea seleccionada abierta en el editor](/assets/screenshots/53-tasks-view.webp)

Haz clic en una fila para abrir la nota en esa línea. Pulsa **Espacio** para marcar una tarea como hecha.

Una fecha en una tarea es una fecha límite. Una fecha en cualquier otro lugar es un evento, que desaparece de la vista cuando termina el día. Consulta [Fechas y la agenda](finding#dates-and-the-agenda).

## Vistas personalizadas {#custom-views}

Elige **Visualización → Barra lateral → Nueva vista…** para crear listas personalizadas de tareas, fechas o notas filtradas por etiqueta, carpeta, título, texto o [propiedades](formatting#properties).

![El editor de vistas con un icono, un nombre, la opción Tareas / Agenda / Notas, fichas de etiqueta y carpeta, y una previsualización en directo de las tareas que coinciden](/assets/screenshots/60-view-editor.webp)

### Editar views.json a mano {#editing-viewsjson-by-hand}

Las vistas se guardan en **`.jetfold/views.json`**, dentro de tu carpeta de notas. Ejecuta **⌘P → Editar views.json** para editarlo directamente.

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

![La barra lateral con las vistas Work, This Week, Reading, Active y Blog bajo Tareas y Agenda, con iconos y recuentos](/assets/screenshots/57-custom-views.webp)

**`show`** puede ser `tasks`, `agenda`, `board` o `notes` (el valor predeterminado). Un tablero admite además **`groupBy`**, la propiedad de las columnas, y **`columns`**, su orden, como `["Idea", "Drafting", "Published"]`. **`icon`** es el nombre de cualquier SF Symbol.

Los filtros limitan lo que muestra una vista. Una nota o línea tiene que cumplir todos los filtros. Un filtro con una lista de valores coincide con cualquiera de ellos:

| Filtro | Conserva | Ejemplo |
|---|---|---|
| `tag` | Líneas o notas con la etiqueta, incluidas las etiquetas anidadas | `"tag": "#work"` |
| `folder` | Notas de la carpeta y sus subcarpetas | `"folder": ["Projects", "Areas"]` |
| `title` | Notas con esas palabras en el nombre | `"title": "self review"` |
| `text` | Líneas o notas con esas palabras | `"text": "invoice"` |
| `property` | Notas cuyas [propiedades](formatting#properties) tienen uno de los valores | `"property": { "status": ["active", "waiting"] }` |
| `within` | Tareas que vencen, o fechas, dentro de ese plazo a partir de ahora | `"within": "2 weeks"` |
| `allTags` | Notas o líneas que tienen todas las etiquetas de `tag`, en lugar de solo una | `"allTags": true` |
| `done` | También las tareas marcadas como hechas | `"done": true` |
| `sort` | Notas por `title`, `edited` o `created` | `"sort": "title"` |

Si Jetfold no puede usar parte del archivo, aparece una fila **views.json tiene problemas** en la barra lateral con los detalles.

## Tableros Kanban {#kanban-boards}

Un tablero es una vista personalizada que muestra las notas como tarjetas en columnas. Las columnas salen de una [propiedad](formatting#properties): si se basan en `status`, una nota con `status: drafting` está en la columna Drafting.

Elige **Visualización → Barra lateral → Nueva vista…** y luego **Tablero**. Puedes filtrar un tablero como cualquier otra vista. Filtrar por una carpeta o una etiqueta deja fuera las demás notas.

![El editor de vistas con Tablero seleccionado, un filtro de carpeta y los nombres de cuatro columnas](/assets/screenshots/71-kanban-view-editor.webp)

Arrastra una tarjeta a otra columna para cambiar la propiedad en la nota. Las notas sin esa propiedad están en una columna aparte.

![Una nota abierta en el editor junto al tablero, con la tarjeta resaltada en la columna Drafting](/assets/screenshots/70-kanban-note.webp)

- **Haz doble clic en una tarjeta** para abrir la nota en una ventana nueva.
- **Suelta una tarjeta en Nueva columna** para empezar una columna con ella.
- **Arrastra una columna** por el nombre para cambiarla de sitio, o haz clic en el nombre para contraerla.
- **Haz clic derecho en el tablero** para elegir si las tarjetas muestran previsualizaciones, etiquetas y propiedades.

Las notas nuevas se guardan en la carpeta por la que se filtra el tablero, con la etiqueta y las propiedades del tablero ya puestas.

## Agrupar una vista en la barra lateral {#grouping-a-view-in-the-sidebar}

Elige una propiedad en **Agrupar por** en el editor de vistas (**Barra lateral** en un tablero) para mostrar los valores bajo la vista en la barra lateral, como una fila por cliente. Arrastra notas a un valor para asignarles esa propiedad.

## Etiquetas en la barra lateral {#tags-in-the-sidebar}

Tus [#etiquetas](finding#tags) aparecen en la barra lateral, debajo de tus carpetas. Haz clic en una etiqueta para ver las notas que la usan, de todas las carpetas.

![El grupo Etiquetas desplegado en la barra lateral, con el número de notas y una etiqueta anidada abierta bajo la etiqueta principal](/assets/screenshots/06-tags.webp)

- **Arrastra notas sobre una etiqueta** para etiquetarlas.
- **⌘N con una etiqueta seleccionada** crea una nota con esa etiqueta.
- **Haz clic derecho en una etiqueta** para renombrarla en todas las notas o quitarla de todas ellas.
