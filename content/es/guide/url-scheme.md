---
title: Abrir Jetfold desde otras apps
weight: 14
description: Atajos, el menú Compartir, el widget Hoy, los filtros de concentración, el servicio y los enlaces `jetfold://`
---

## Atajos, Siri y Spotlight {{ "{#shortcuts-siri-and-spotlight}" }}

Usa las acciones de Jetfold en la app Atajos, en Apps → Jetfold, para crear atajos para tus notas.

| Acción | Qué hace |
|---|---|
| **Crear nota** | Crea una nota con un título y un texto, en la carpeta de entrada o en la carpeta que elijas |
| **Añadir a la nota** | Añade texto al final de una nota |
| **Añadir a la nota diaria** | Añade texto al final de una nota diaria |
| **Abrir nota** / **Abrir la nota de hoy** / **Abrir nota diaria** | Abre una nota, o una nota diaria |
| **Obtener texto de la nota** | Devuelve el Markdown de una nota |
| **Buscar notas** | Devuelve las notas que contienen todas las palabras indicadas, como Buscar en las notas |
| **Obtener tareas abiertas** | Devuelve las tareas sin marcar: todas, o solo las atrasadas, las de hoy o las próximas |

Puedes usar algunas acciones sin crear un atajo. Pídeselo a Siri o escribe una de estas frases en Spotlight:

- “Add to today's note in Jetfold”
- “New Jetfold note”
- “Open today's note in Jetfold”
- “Get my tasks from Jetfold”

## Widget Hoy {{ "{#today-widget}" }}

Añade el widget **Hoy** de Jetfold a tu escritorio o al centro de notificaciones para ver lo que vence en tus notas.

![El widget Hoy mediano en el escritorio: la fecha junto a una tarea abierta y un evento para hoy](/assets/screenshots/66-today-widget.webp)

## Filtros de concentración {{ "{#focus-filters}" }}

Configura un modo de concentración para que Jetfold cambie a otro espacio de trabajo mientras está activo; por ejemplo, para ver tus notas del trabajo solo durante el modo de concentración Trabajo. Añade un filtro de Jetfold a un modo de concentración en **Ajustes del Sistema → Concentración** y, si quieres, elige una vista, una etiqueta o una carpeta para mostrar.

![El filtro de concentración de Jetfold en Ajustes del Sistema, con Espacio de trabajo y Mostrar configurados](/assets/screenshots/65-focus-filter.webp)

## Menú Compartir {{ "{#share-menu}" }}

Comparte una página o un texto con Jetfold desde el menú Compartir de Safari y de otras apps, y guárdalo como una nota nueva en la carpeta de entrada o añádelo a la nota de hoy.

## El servicio {{ "{#the-service}" }}

Selecciona texto en cualquier app y elige **Servicios → Nueva nota de Jetfold con la selección** para guardarlo como nota en tu carpeta de entrada.

## Enlaces jetfold:// {{ "{#jetfold-links}" }}

Usa enlaces `jetfold://` en scripts, marcadores, eventos de calendario y otras apps para abrir notas, vistas y búsquedas. Para copiar un enlace a la nota en la que estás, elige **Nota → Copiar enlace**. Para copiar un enlace a una vista, haz clic derecho en ella en la barra lateral y elige **Copiar enlace**.

| Enlace | Qué hace |
|---|---|
| `open?note=Name` | Abre una nota, que se busca igual que un `[[wikilink]]` (por nombre, o por ruta si contiene `/`). `&heading=Tasks` coloca el cursor en un encabezado. `&create=true[&text=…]` crea antes la nota si no existe. `&at=N[&length=M]` coloca el cursor N caracteres después del inicio y selecciona M. |
| `new?note=…&text=…` | Crea una nota. `Name` crea la nota en la carpeta de entrada, y `folder/Name` la crea en esa carpeta. La nota se abre en una ventana aparte. |
| `new?…&append=true` | Si existe exactamente esa nota, añade `text` al final; si no, la crea. |
| `new?…&overwrite=true` | Si existe exactamente esa nota, reemplaza el texto tras pedir confirmación. Si no, la crea. |
| `new?…&silent=true` | No abre la nota. |
| `daily?offset=N` | Abre la nota de hoy, o la nota diaria de N días antes o después (`-1` es ayer). Jetfold crea la nota si no existe. |
| `daily?…&text=…` | Añade `text` al final de la nota de ese día. |
| `search?q=text` | Abre Buscar en las notas con `text` ya escrito. |
| `view?name=Tasks` | Abre una vista por su nombre: Tasks, Agenda o una de las tuyas. |

`path` sirve en lugar de `note`. Codifica los espacios como `%20`, `#` como `%23`, `&` como `%26` y los saltos de línea como `%0A`.

```sh
open 'jetfold://open?note=Atlas%20Launch%20Plan&heading=Tasks'
open 'jetfold://new?note=Journal/Log&append=true&silent=true&text=Ran%205k'
open 'jetfold://search?q=load%20test'
open 'jetfold://view?name=Waiting%20On'
```
