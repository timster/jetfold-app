---
title: Jetfold
description: Jetfold es una app nativa para Mac para notas guardadas como archivos Markdown en una carpeta que tú eliges.

headline: Notas en **archivos de texto plano**, con el formato *fuera de la vista*.
lede:
  - Jetfold es una **app nativa para Mac** para una carpeta de **archivos .md**.
  - Tus notas se quedan en tu Mac. Sin cuenta, sin rastreo.
guideButton: Leer la guía
screenshot: { src: screenshots/01-main-window.webp, alt: "La ventana principal con tres columnas: la barra lateral con vistas, carpetas y el calendario, las notas de la carpeta Projects y la nota Garden Redesign con una imagen, una lista de tareas y una etiqueta" }

rows:
  - title: De la idea al resultado
    band: dark
    text: "Convierte tus notas en un tablero Kanban. Arrastra una tarjeta cuando algo avance y la nota se pone al día."
    button: { text: Descubre los tableros Kanban, page: /kanban }
    shots:
      - { src: screenshots/69-kanban-board.webp, alt: "Un tablero Kanban de entradas de blog en cuatro columnas, Idea, Drafting, Editing y Published, con previsualizaciones, fechas límite y etiquetas en las tarjetas", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: Lienzos, text: "Coloca notas, tarjetas de texto e imágenes en un tablero infinito." }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: Desde tu iPhone, text: "Haz fotos, escanea documentos o dibuja directamente en una nota." }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: Texto en imágenes, text: Busca texto dentro de tus fotos y PDF escaneados. }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: Widget Hoy, text: Ve las tareas y eventos de hoy directamente en tu escritorio. }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: Filtros de Concentración, text: Cambia de espacio de trabajo o de vista automáticamente con Concentración de macOS. }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: Tu barra de herramientas, text: "Personaliza la barra de herramientas con las acciones que usas." }

  - title: Todo a una tecla de distancia
    text: Abre notas, busca y ejecuta comandos sin tocar el ratón.
    shots:
      - { src: screenshots/23-command-palette.webp, alt: "La paleta de comandos abierta sobre una nota, con los comandos y sus atajos" }

  - title: Conecta tus ideas
    text: Escribe `[[` para enlazar otra nota. Los enlaces se actualizan cuando cambias el nombre de una nota o la mueves.
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "El autocompletado de wikilinks después de escribir [[Or: Orbital Mechanics o una nota nueva llamada Or" }

  - title: Planifica tus días
    text: Las tareas y eventos con fecha aparecen en la Agenda.
    shots:
      - { src: screenshots/29-agenda.webp, alt: "La vista Agenda: tareas y eventos con fecha agrupados en Atrasadas, Hoy, Mañana y Próximos 7 días", width: 250 }

  - title: Sencillo cuando quieras
    text: Oculta todo salvo tus carpetas y el editor.
    shots:
      - { src: screenshots/61-minimal.webp, alt: "Jetfold con todo desactivado salvo las carpetas: la carpeta de notas y sus subcarpetas, una lista de títulos y la nota Garden Redesign" }

  - title: Git, sin la terminal
    text: "Funciona con cualquier carpeta de notas en git: ve las diferencias, recupera versiones anteriores y haz commit cuando quieras."
    shots:
      - { src: screenshots/37-history.webp, alt: "El historial de Atlas Launch Plan: la lista de versiones a la izquierda y, a la derecha, las líneas cambiadas desde la versión seleccionada en rojo y verde" }

  - title: Temas
    band: light
    text: Once temas integrados claros y oscuros que dan estilo a toda la ventana.
    button: { text: Pruébalos, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: "La ventana principal con el tema Catppuccin claro" }
      - { src: screenshots/42-theme-nord.webp, alt: "La ventana principal con el tema Nord oscuro" }

closing:
  heading: Consigue Jetfold para tu Mac
  text: |
    Jetfold necesita macOS 14 o posterior.

    Explora todas las [funciones](features.md) o lee la [guía](guide).
---
