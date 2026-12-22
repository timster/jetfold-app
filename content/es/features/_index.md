---
title: Funciones
description: "Todo lo que hace Jetfold: un editor de Markdown con vista previa en vivo, enlaces entre notas, tareas y agenda, tableros Kanban, lienzos, historial de git, exportación y mucho más."
heading: Todo incluido
intro: |
  Rápida, nativa y diseñada en torno a archivos Markdown planos en tu Mac.
closing: Pruébalo tú mismo

sections:
  - id: writing
    title: Escribir
    text: Ve el formato al escribir mientras el archivo sigue siendo Markdown plano.
    items:
      - Tablas editables en el sitio
      - Avisos, notas al pie y fórmulas
      - Bloques de código con resaltado de sintaxis
      - Diagramas de Mermaid
      - Menú de barra para insertar bloques
      - Varios cursores y búsqueda con expresiones regulares
      - Calculadora integrada
      - Imágenes redimensionables arrastrando
      - Modo Vim y números de línea
      - Modo concentración
    guide: { text: Escribir en la guía, page: guide/writing.md }
    shots:
      - { src: screenshots/15-table.webp, alt: Una receta con una tabla de ingredientes y los pasos numerados, caption: Edición de tablas en el sitio }
      - { src: screenshots/45-callouts.webp, alt: "Avisos de nota, consejo, advertencia y precaución", caption: Avisos }
      - { src: screenshots/48-slash-menu.webp, alt: "El menú de barra, agrupado en Texto, Listas, Avisos, Bloques, Insertar y Plantillas", caption: Menú de barra }
      - { src: screenshots/55-diagram.webp, alt: "Un diagrama de flujo creado a partir de un bloque mermaid, junto al bloque que se está editando", caption: Diagrama de Mermaid }

  - id: linking
    title: Enlazar
    text: Enlaza notas y encabezados. Los enlaces se actualizan automáticamente al renombrar o mover una nota.
    items:
      - Enlaces a notas y encabezados
      - Vistas previas al pasar el cursor por un enlace
      - Enlaces entrantes
      - Contenido incrustado de otras notas
      - Extraer una selección a una nota nueva
      - Títulos automáticos para URL pegadas
    guide: { text: Enlaces y wikilinks en la guía, page: guide/links.md }
    shots:
      - { src: screenshots/20-link-preview.webp, alt: "El puntero sobre un wikilink, con la nota enlazada mostrada al lado", caption: Vista previa de enlace }
      - { src: screenshots/22-backlinks.webp, alt: Información de la nota con dos notas que enlazan aquí, caption: Enlaces entrantes, width: 220 }
      - { src: screenshots/51-embed.webp, alt: Una nota de reunión que incrusta la sección Budget de otra nota, caption: Notas incrustadas }

  - id: finding
    title: Encontrar
    text: Busca en todas tus notas, incluido el texto dentro de imágenes y PDF.
    items:
      - Búsqueda instantánea en todo el texto
      - Reconocimiento de texto en imágenes y PDF
      - Etiquetas anidadas
      - Agenda para tareas y eventos con fecha
      - Vistas personalizadas
      - Navegación atrás y adelante
      - Recuento de palabras e índice
    guide: { text: Encontrar cosas en la guía, page: guide/finding.md }
    shots:
      - { src: screenshots/53-tasks-view.webp, alt: "La vista Tareas: tareas atrasadas, de hoy y próximas, con la nota de la tarea seleccionada abierta al lado", caption: Vista Tareas }
      - { src: screenshots/25-search.webp, alt: "Buscar en las notas con resultados para load test y fragmentos resaltados", caption: Buscar en las notas }
      - { src: screenshots/60-view-editor.webp, alt: "El editor de vistas con un icono, un nombre, filtros y una vista previa en vivo", caption: Editor de vistas personalizadas, width: 300 }

  - id: organizing
    title: Organizar
    text: Los cambios realizados en el Finder o en otras apps aparecen al instante en Jetfold.
    items:
      - Una, dos o tres columnas
      - Arrastrar y soltar notas, carpetas y archivos
      - Notas fijadas y de solo lectura
      - Edición de varias notas a la vez
      - Notas en ventanas separadas
      - Una barra lateral personalizable con vistas propias
    guide: { text: Carpetas y notas en la guía, page: guide/organizing-notes.md }
    shots:
      - { src: screenshots/08-stacked.webp, alt: Tres notas diarias seleccionadas en la lista y mostradas una tras otra en el editor, caption: Edición de varias notas }
      - { src: screenshots/05-sidebar.webp, alt: "La barra lateral con carpetas, recuentos de notas y el grupo Etiquetas", caption: Barra lateral, width: 170 }
      - { src: screenshots/57-custom-views.webp, alt: "La barra lateral con las vistas Work, This Week, Reading, Active y Blog", caption: Vistas personalizadas, width: 170 }

  - id: boards
    title: "Tableros Kanban"
    text: "Ve tus notas como tarjetas y arrástralas a medida que avanza el trabajo."
    items:
      - "Las notas se abren junto al tablero"
      - "Previsualizaciones, etiquetas y propiedades en las tarjetas"
      - "Columnas de cualquier propiedad, como estado o prioridad"
      - "Tableros para una carpeta, una etiqueta o todo"
      - "Arrastra para reordenar las columnas"
    guide: { text: "Más sobre los tableros Kanban", page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "Un tablero Kanban de entradas de blog en cuatro columnas, Idea, Drafting, Editing y Published, con previsualizaciones, fechas límite y etiquetas en las tarjetas", caption: "Tablero Kanban" }

  - id: canvases
    title: Lienzos
    text: Coloca notas, tarjetas de texto e imágenes en un tablero infinito.
    items:
      - Notas como tarjetas en el tablero
      - Imágenes, archivos y enlaces web
      - Etiquetas, grupos y colores
      - Incluidos en la búsqueda y los enlaces entrantes
      - Exportación a PDF, PNG, HTML o Markdown
      - Formato JSON Canvas
    guide: { text: Lienzos en la guía, page: guide/canvas.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "Un lienzo para planificar un lanzamiento: tarjetas de texto, dos tarjetas de notas, una imagen y un grupo, unidos por flechas con etiquetas", caption: Lienzo de planificación de lanzamiento }

  - id: capture
    title: Notas diarias y captura
    text: Captura texto desde cualquier app y explora tus notas por fecha en el calendario.
    items:
      - Atajo para la nota de hoy
      - Calendario de notas diarias y fechas de vencimiento
      - Los eventos del calendario de tu Mac, con notas de reunión
      - Plantillas con marcadores de fecha
      - Captura texto desde cualquier app
      - "Enlaces `jetfold://` para otras apps"
    guide: { text: Notas diarias en la guía, page: guide/daily-notes-and-inbox.md }
    shots:
      - { src: screenshots/56-calendar.webp, alt: El calendario de la barra lateral con puntos bajo los días que tienen notas y tareas, caption: Calendario en la barra lateral }
      - { src: screenshots/54-templates.webp, alt: "Nueva nota a partir de plantilla, con Meeting, Book Review y Weekly Plan", caption: Plantillas }

  - id: mac
    title: Parte de tu Mac
    text: Diseñada para macOS con Cámara de Continuidad, widgets, Concentración, Atajos y Spotlight.
    items:
      - Fotos, escaneos y bocetos desde iPhone
      - Copiar texto de imágenes
      - Widget Hoy
      - Filtros de Concentración
      - Atajos, Siri, Spotlight y Compartir
      - Barra de herramientas personalizable
    guide: { text: Abrir Jetfold desde otras apps en la guía, page: guide/url-scheme.md }
    shots:
      - { src: screenshots/62-insert-from-iphone.webp, alt: "El menú contextual de una nota, con Hacer foto, Escanear documentos y Añadir boceto bajo el nombre del iPhone", caption: Insertar desde iPhone }
      - { src: screenshots/66-today-widget.webp, alt: "El widget Hoy mediano en el escritorio: la fecha junto a una tarea abierta y un evento para hoy", caption: Widget Hoy, width: 300 }
      - { src: screenshots/65-focus-filter.webp, alt: "El filtro de Concentración de Jetfold en Ajustes del Sistema, con Workspace y Show", caption: Filtro de Concentración, width: 260 }

  - id: git
    title: Git
    text: Ve diferencias, consulta el historial de notas y haz commit directamente en cualquier carpeta con git.
    items:
      - Indicadores de estado para notas modificadas
      - Marcadores de líneas modificadas en el margen
      - Historial de commits por nota
      - Restauración en un clic de versiones anteriores
      - Panel de commit integrado
    guide: { text: Integración con git en la guía, page: guide/git.md }
    shots:
      - { src: screenshots/37-history.webp, alt: El historial de una nota con las líneas que han cambiado desde la versión seleccionada, caption: Historial de la nota }
      - { src: screenshots/36-changed-lines.webp, alt: Marcas de líneas modificadas en el margen, caption: Marcadores de líneas modificadas en el margen }
      - { src: screenshots/38-commit.webp, alt: Hacer commit de los cambios con un campo para el mensaje y la lista de notas modificadas, caption: Hacer commit de los cambios }

  - id: sharing
    title: Compartir
    text: Exporta documentos con formato e imágenes incluidas, o presenta cualquier nota como diapositivas.
    items:
      - PDF y HTML con imágenes incrustadas
      - Word y PowerPoint
      - EPUB
      - Varias notas, una carpeta o una etiqueta en un solo documento
      - TextBundle y texto plano
      - Presentaciones de diapositivas a pantalla completa
    guide: { text: Exportar en la guía, page: guide/exporting.md }
    shots:
      - { src: screenshots/39-pdf-export.webp, alt: Una nota exportada como PDF, caption: Exportación a PDF }
      - { src: screenshots/44-epub.webp, alt: Una nota exportada como EPUB en un lector de libros, caption: Exportación a EPUB }

  - id: calm
    title: Tranquilidad
    text: Las notas se guardan mientras escribes, y los cambios externos nunca sobrescriben tu trabajo sin avisar.
    items:
      - Actualizaciones en vivo desde otras apps y servicios de sincronización
      - Barra de conflictos cuando una nota cambia en el disco
      - Buscador de archivos adjuntos sin usar
      - Compatible con iCloud Drive
      - "Sin cuenta, sin análisis, [sin recopilar datos](privacy.md)"
    guide: { text: Guardado en la guía, page: "guide/getting-started.md#saving-and-outside-changes" }
    shots:
      - { src: screenshots/04-conflict.webp, alt: "La barra Esta nota ha cambiado en el disco, con Conservar la mía y Usar la versión del disco", caption: Barra de resolución de conflictos }
      - { src: screenshots/59-unused-attachments.webp, alt: La hoja de archivos adjuntos sin usar con imágenes y un PDF, caption: Archivos adjuntos sin usar }
---
