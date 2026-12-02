---
title: Guía de Jetfold
description: Instrucciones para usar Jetfold.

cards:
  - title: Primeros pasos
    text: Elige una carpeta y escribe tu primera nota
    url: /guide/getting-started/
  - title: Carpetas y notas
    text: Carpetas, la lista de notas y las ventanas de notas
    url: /guide/organizing-notes/
  - title: Vistas y etiquetas
    text: Tareas, Agenda, tus propias vistas y etiquetas
    url: /guide/views-and-tags/
  - title: Escritura
    text: El editor de vista previa en vivo, la selección y la búsqueda
    url: /guide/writing/
  - title: Formato
    text: Encabezados, listas, tablas, matemáticas y más
    url: /guide/formatting/
  - title: Enlaces y wikilinks
    text: Enlaces entre notas, embeds y backlinks
    url: /guide/links/
  - title: Encontrar cosas
    text: Paleta, búsqueda, etiquetas, fechas e Información de la nota
    url: /guide/finding/
  - title: Notas diarias, plantillas y la bandeja de entrada
    text: El calendario, las plantillas y la captura
    url: /guide/daily-notes-and-inbox/
  - title: Imágenes y archivos adjuntos
    text: Añadir imágenes y archivos, y organizarlos
    url: /guide/images/
  - title: Lienzos
    text: Extiende tus ideas en un tablero
    url: /guide/canvas/
  - title: Integración con Git
    text: Estado, líneas modificadas, historial y commits
    url: /guide/git/
  - title: Exportar
    text: HTML, PDF, EPUB, TextBundle y texto plano
    url: /guide/exporting/
  - title: Presentar
    text: Una nota como diapositivas a pantalla completa
    url: /guide/presenting/
  - title: Abrir Jetfold desde otras apps
    text: Atajos, el menú Compartir, el widget de Hoy, filtros de Concentración, el Servicio y enlaces jetfold://
    url: /guide/url-scheme/
  - title: Ajustes y temas
    text: Temas, tipografías y dónde se guarda todo
    url: /guide/settings/
  - title: Atajos de teclado
    text: Todos los atajos de teclado de Jetfold
    url: /guide/shortcuts/
---

Jetfold es una app de notas rápida y nativa para macOS que trabaja con una carpeta de archivos Markdown sin formato.

Tus notas no quedan encerradas en una base de datos ni en un servicio en la nube. Son archivos `.md` o `.txt` normales que puedes abrir en cualquier otro editor, sincronizar con cualquier servicio o guardar en un repositorio git.

![La ventana principal con tres columnas: la barra lateral con las vistas, las carpetas y el calendario, las notas de la carpeta Projects y la nota Garden Redesign con una imagen, una lista de tareas y una etiqueta](/assets/screenshots/01-main-window.webp)

## Contenido {{ "{#contents}" }}

{{< cards cols=2 >}}

## Las ideas detrás de Jetfold {{ "{#the-ideas-behind-jetfold}" }}

- **Tus archivos te pertenecen.** Jetfold lee y escribe los archivos Markdown de tu carpeta tal como los escribiste. Nunca reescribe tu formato, añade metadatos ocultos ni cambia el formato de archivo.
- **Lo que ves es lo que escribiste.** El editor oculta los símbolos de Markdown mientras lees y los vuelve a mostrar en cuanto colocas el cursor dentro de ellos, así que una nota parece terminada y sigue siendo fácil de editar.
- **Desactiva lo que no uses.** Oculta las tareas, la agenda, las etiquetas, el calendario y tus vistas. Con todo desactivado, solo ves tus carpetas, tus notas y el editor.
- **Todo está a una pulsación de distancia.** Casi todas las acciones están en los menús con un atajo, y puedes ejecutar cualquiera de ellas desde la paleta de comandos (⌘P).
