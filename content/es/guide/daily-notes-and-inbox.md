---
title: Notas diarias, plantillas y bandeja de entrada
weight: 8
description: El calendario, las plantillas y la captura rápida
---

## Notas diarias {#daily-notes}

Pulsa **⌘T** para abrir la nota de hoy, o usa el menú **Ir** para las de ayer y mañana.

Jetfold crea una nota diaria la primera vez que la abres, a partir de tu [plantilla diaria](#a-template-for-daily-notes) si tienes una.

### El calendario {#the-calendar}

En la parte inferior de la barra lateral se muestra un pequeño calendario. Un punto bajo un día indica que ese día tiene una nota diaria, y un punto del color de acento indica que hay tareas o eventos para ese día. Haz clic en un día para ver todo lo de ese día, o haz doble clic para abrir su nota diaria.

![El calendario de la barra lateral en octubre, con puntos bajo los días con notas diarias o tareas con fecha, y la nota, las tareas y los eventos del día seleccionado en la columna central](/assets/screenshots/56-calendar.webp)

### Dónde se guardan las notas diarias {#where-daily-notes-are-saved}

De forma predeterminada, las notas diarias llevan como nombre la fecha y se guardan en una carpeta `Daily`: `Daily/2026-10-06.md`. Puedes cambiarlo en **Ajustes → Calendario → Ruta de la nota diaria**, donde el texto entre `{llaves}` es un formato de fecha:

| Plantilla | Nota de hoy |
|---|---|
| `Daily/{YYYY-MM-DD}` | `Daily/2026-10-06.md` |
| `Daily/{YYYY}/{YYYY-MM-DD}` | `Daily/2026/2026-10-06.md` |
| `Journal/{YYYY}/{MM} {MMMM}/{D}` | `Journal/2026/10 October/6.md` |
| `{dddd, MMMM D, YYYY}` | `Tuesday, October 6, 2026.md` |

![Ajustes → Calendario con el campo Ruta de la nota diaria y la ruta resultante para hoy](/assets/screenshots/32-settings-notes.webp)

### Códigos de formato de fecha {#date-format-codes}

| Código | Significado | Ejemplo |
|---|---|---|
| `YYYY` | Año con cuatro dígitos | 2026 |
| `YY` | Año con dos dígitos | 26 |
| `MMMM` | Nombre del mes | October |
| `MMM` | Nombre corto del mes | Oct |
| `MM` | Mes con dos dígitos | 10 |
| `M` | Mes | 10 |
| `DD` | Día con dos dígitos | 06 |
| `D` | Día | 6 |
| `dddd` | Día de la semana | Tuesday |
| `ddd` | Día de la semana abreviado | Tue |

## Eventos del calendario y notas de reunión {#calendar-events-and-meeting-notes}

Activa **Ajustes → Calendario → Mostrar eventos del calendario** para ver los eventos del calendario de tu Mac en la Agenda y en el calendario de la barra lateral. Jetfold solo lee tu calendario y nunca lo modifica.

Haz clic en un evento para abrir una nota de la reunión, con la hora, el lugar y los asistentes ya puestos. Las notas de reunión se guardan en una carpeta `Meetings`. En los mismos ajustes puedes cambiar la ruta, elegir qué calendarios se muestran y usar tu propia plantilla.

## Plantillas {#templates}

Guarda tus notas de plantilla en una carpeta **Templates** en el nivel superior de tu carpeta de notas y luego elige **Archivo → Nueva nota desde plantilla…** (⌥⌘N), o escribe `/` y el nombre de la plantilla dentro de cualquier nota.

![Nueva nota desde plantilla abierta, con Meeting, Book Review y Weekly Plan de la carpeta Templates](/assets/screenshots/54-templates.webp)

Las plantillas pueden incluir marcadores, que Jetfold rellena cuando usas la plantilla:

| Marcador | Se convierte en |
|---|---|
| `{{date}}` | La fecha de hoy: `2026-10-13` |
| `{{time}}` | La hora: `14:05` |
| `{{date:dddd, MMMM D}}` | La fecha en cualquier [formato](#date-format-codes): `Tuesday, October 13` |
| `{{time:HH.mm}}` | La hora en cualquier formato: `14.05` |
| `{{cursor}}` | Dónde se coloca el cursor después de ponerle nombre a la nota |

Por ejemplo:

```markdown
## {{date:dddd, MMMM D}}

**Attendees:** {{cursor}}

### Notes

### Action items
- [ ]
```

### Una plantilla para las notas diarias {#a-template-for-daily-notes}

Elige una plantilla diaria en **Ajustes → Calendario → Notas diarias → Plantilla**. Los marcadores toman la fecha de esa nota diaria.

## La bandeja de entrada {#the-inbox}

Selecciona texto en cualquier app, haz clic derecho y elige **Servicios → Nueva nota de Jetfold con la selección**. Jetfold guarda el texto como una nota nueva en tu **carpeta de entrada**.

Para capturar desde scripts y Atajos, consulta [Abrir Jetfold desde otras apps](url-scheme).
