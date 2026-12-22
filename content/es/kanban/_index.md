---
title: Tableros Kanban
description: "Convierte tus notas en Markdown en tableros Kanban en el Mac. Cada tarjeta es una nota de verdad. Arrastra las tarjetas entre columnas para actualizar su estado."
type: features # the features page's layout: sections of text beside screenshots
heading: "Tableros Kanban creados con tus notas"
intro: "Deja de repartir tus proyectos entre un tablero de tareas y una app de notas. En Jetfold, cada tarjeta es una nota Markdown de verdad. Arrastra las tarjetas entre columnas para actualizar su estado. Abre una junto al tablero para ver más detalles."
closing: "Lleva tus notas al tablero"
screenshot: { src: screenshots/69-kanban-board.webp, alt: "Un tablero Kanban de entradas de blog en cuatro columnas, Idea, Drafting, Editing y Published, con previsualizaciones, fechas límite y etiquetas en las tarjetas" }
sections:
  - id: notes
    title: "Cada tarjeta es una nota de verdad"
    text: "Olvídate del cuadro de descripción diminuto. Haz clic en una tarjeta para abrir la nota completa junto al tablero. Tu borrador, tus listas, tus enlaces y tus imágenes ya están ahí."
    items:
      - "Edita notas junto al tablero, o haz doble clic en una tarjeta para abrirla en su propia ventana"
      - "Crea notas nuevas en cualquier columna, con la carpeta, las etiquetas y el estado ya puestos"
      - "Muestra previsualizaciones, etiquetas, fechas límite y propiedades en las tarjetas"
      - "Fija las notas importantes en la parte superior de una columna"
    shots:
      - { src: screenshots/70-kanban-note.webp, alt: "Una nota abierta en el editor junto al tablero, con la tarjeta resaltada en la columna Drafting", caption: "Escribir junto al tablero" }

  - id: columns
    title: "Tableros para cualquier forma de trabajar"
    text: "Lleva un blog, un lanzamiento, una búsqueda de empleo o una lista de lecturas. Tus carpetas se quedan como están. Filtra por carpeta o etiqueta, elige una propiedad para las columnas y pon nombre a tus etapas."
    items:
      - "Crea columnas a partir de cualquier propiedad, como `status` o `priority`"
      - "Limita un tablero a una carpeta o una etiqueta, o usa todas tus notas"
      - "Arrastra las columnas para reordenarlas, o suelta una tarjeta en Nueva columna para crear otra"
      - "Contrae las columnas terminadas, como Done o Published"
    guide: { text: "Tableros Kanban en la guía", page: "guide/views-and-tags.md#kanban-boards" }
    shots:
      - { src: screenshots/71-kanban-view-editor.webp, alt: "El editor de vistas con Tablero seleccionado, un filtro de carpeta y los nombres de cuatro columnas", caption: "Preparar un tablero" }

  - id: files
    title: "Sigue siendo texto sin formato"
    text: "No hay ninguna base de datos detrás del tablero. La columna de una tarjeta es solo una línea al principio del archivo Markdown. Arrastra una tarjeta y Jetfold actualiza el archivo. Edita el archivo en otra app y el tablero también se actualiza."
    items:
      - "El estado se guarda en los metadatos de cada nota Markdown"
      - "Funciona con git, iCloud, Dropbox o cualquier sincronización de carpetas"
      - "Se actualiza al momento cuando otro editor o un script cambia una nota"
      - "El diseño de los tableros se guarda en un archivo JSON sencillo, `.jetfold/views.json`"
    shots:
      - { src: screenshots/50-front-matter.webp, alt: "Los metadatos mostrados como un panel de propiedades: estado, etiquetas como fichas, alias y una fecha límite", caption: "La propiedad detrás de las columnas" }
---
