---
title: Jetfold
description: Jetfold es una app nativa para Mac para notas guardadas como archivos Markdown en una carpeta que tú eliges.

headline: Notas en **archivos de texto plano**, con el formato *fuera de la vista*.
lede:
  - Jetfold es una **app nativa para Mac** para una carpeta de **archivos .md**.
  - Tus notas siguen en tu Mac. No necesitas cuenta y no se rastrea nada.
guideButton: Leer la guía
screenshot: { src: screenshots/01-main-window.webp, alt: "La ventana principal con tres columnas: la barra lateral con vistas, carpetas y el calendario, las notas de la carpeta Projects y la nota Garden Redesign con una imagen, una lista de tareas y una etiqueta" }

rows:
  - title: Más espacio para pensar
    band: dark
    text: Organiza ideas que no caben en una página y añade fotos y bocetos desde tu iPhone.
    button: { text: Ver todas las funciones, page: features.md }
    shots:
      - { src: screenshots/67-canvas.webp, alt: "Un lienzo para planificar un lanzamiento: una tarjeta de texto, dos tarjetas de notas y un grupo con una foto de una pizarra y una lista, unidos por flechas con etiquetas", card: true }
    tiles:
      - { icon: rectangle-group, page: guide/canvas.md, title: Lienzos, text: "Coloca notas, tarjetas de texto e imágenes en un tablero infinito." }
      - { icon: device-phone-mobile, page: "guide/images.md#from-your-iphone-or-ipad", title: Desde tu iPhone, text: "Añade fotos, escaneos o bocetos directamente desde tu iPhone." }
      - { icon: document-magnifying-glass, page: "guide/images.md#text-in-images-and-pdfs", title: Texto en imágenes, text: Busca palabras en tus fotos y escaneos. }
      - { icon: calendar-days, page: "guide/url-scheme.md#today-widget", title: Widget Hoy, text: Puedes añadir el widget Hoy al escritorio de tu Mac. }
      - { icon: moon, page: "guide/url-scheme.md#focus-filters", title: Filtros de Concentración, text: Funciona con los filtros de Concentración de tu Mac. }
      - { icon: adjustments-horizontal, page: "guide/getting-started.md#the-main-window", title: Tu barra de herramientas, text: "Una barra de herramientas totalmente personalizable, como debe tener una app nativa para Mac." }

  - title: Todo a una tecla de distancia
    text: Abre notas, busca y ejecuta comandos sin tocar el ratón.
    shots:
      - { src: screenshots/23-command-palette.webp, alt: "La paleta de comandos abierta sobre una nota, con los comandos y sus atajos" }

  - title: Conecta tus ideas
    text: Escribe `[[` para enlazar otra nota. Los enlaces se actualizan cuando cambias el nombre de una nota o la mueves.
    shots:
      - { src: screenshots/21-wikilink-autocomplete.webp, alt: "El autocompletado de wikilinks después de escribir [[Or: Orbital Mechanics o una nota nueva llamada Or" }

  - title: Planifica tus días
    text: Las tareas con fecha y las demás fechas de tus notas aparecen en la Agenda.
    shots:
      - { src: screenshots/29-agenda.webp, alt: "La vista Agenda: tareas y eventos con fecha agrupados en Atrasadas, Hoy, Mañana y Próximos 7 días", width: 250 }

  - title: Sencillo cuando quieras
    text: Si solo quieres una carpeta de notas y un editor, oculta lo demás en el menú Visualización.
    shots:
      - { src: screenshots/61-minimal.webp, alt: "Jetfold con todo desactivado salvo las carpetas: la carpeta de notas y sus subcarpetas, una lista de títulos y la nota Garden Redesign" }

  - title: Git, sin la terminal
    text: Si tu carpeta de notas es un repositorio git, puedes ver qué ha cambiado y recuperar versiones anteriores de una nota. Tú decides cuándo hacer commit.
    shots:
      - { src: screenshots/37-history.webp, alt: "El historial de Atlas Launch Plan: la lista de versiones a la izquierda y, a la derecha, las líneas cambiadas desde la versión seleccionada en rojo y verde" }

  - title: Temas
    band: light
    text: Los temas definen los colores de toda la ventana.
    button: { text: Pruébalos, page: themes.md }
    shots:
      - { src: screenshots/41-theme-catppuccin.webp, alt: "La ventana principal con el tema Catppuccin claro" }
      - { src: screenshots/42-theme-nord.webp, alt: "La ventana principal con el tema Nord oscuro" }

closing:
  heading: Consigue Jetfold para tu Mac
  text: |
    Jetfold necesita macOS 14 o posterior.

    Lee sobre todas las funciones en la [página de funciones](features.md) y en la [guía](guide).
---
