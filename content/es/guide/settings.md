---
title: Ajustes y temas
weight: 15
description: Temas, tipos de letra y dónde se guarda cada cosa
---

Los ajustes se guardan en la carpeta de notas del [espacio de trabajo](getting-started.md#choosing-your-notes-folder) abierto, así que se aplican dondequiera que abras esa carpeta.

## Apariencia {{ "{#appearance}" }}

![Ajustes → Apariencia: el selector de apariencia y las previsualizaciones de los temas, con Jetfold seleccionado](/assets/screenshots/40-settings-general.webp)

### Apariencia y tema {{ "{#appearance-and-theme}" }}

Jetfold incluye once temas, todos con versión clara y oscura ([verlos todos](/themes/)). El tema Jetfold también usa el color de acento que configures en **Ajustes del Sistema → Apariencia**.

![La ventana principal con el tema Catppuccin claro: la barra lateral, la lista de notas y el editor en suaves grises lavanda, con las selecciones en malva](/assets/screenshots/41-theme-catppuccin.webp)

![La misma ventana con el tema Nord oscuro](/assets/screenshots/42-theme-nord.webp)

### Tu propio tema {{ "{#your-own-theme}" }}

Para darle a un espacio de trabajo un tema personalizado, añade un archivo llamado `theme.json` a la carpeta `.jetfold` dentro de la carpeta de notas. El archivo indica un tema integrado como punto de partida y solo los colores que quieres cambiar, así que puede ser tan breve como un solo color:

```json
{
  "name": "Forest",
  "base": "nord",
  "light": {
    "accent": "#2f7d4f",
    "selection": "#2f7d4f",
    "surface": "#f7f5ef",
    "sidebar": "#f7f5ef"
  },
  "dark": {
    "accent": "#7fd1a0",
    "selection": "#3f8f5f",
    "on-selection": "#ffffff"
  }
}
```

**`base`** es el tema integrado del que partes: `jetfold`, `ayu`, `catppuccin`, `dracula`, `gruvbox`, `high-contrast`, `kanagawa`, `nord`, `rose-pine`, `solarized` o `tokyo-night`. Los colores pueden ser cualquier color CSS. Tu tema aparece como **Espacio de trabajo**, y la previsualización se actualiza mientras editas el archivo. Cualquier persona que abra la carpeta de notas puede usar el tema.

#### Los colores

| Clave | Se usa para |
|---|---|
| `surface` | La nota, la lista de notas y la ventana que hay detrás |
| `sidebar` | El fondo de la barra lateral (transparente en el tema Jetfold, para que se vea la barra lateral del sistema) |
| `bg` | Los campos de texto de la barra de búsqueda |
| `text`, `muted` | El texto, y el texto más discreto (previsualizaciones, fechas, recuentos, símbolos de Markdown) |
| `border` | Separadores de columnas, líneas de tablas, barras de citas, líneas horizontales |
| `hover` | Los botones de la barra de búsqueda cuando el puntero está encima |
| `accent`, `accent-text`, `on-accent` | El color de acento; los enlaces y el texto en color de acento; el texto sobre el color de acento |
| `accent-soft` | Fondos de acento suaves: `#tags`, `@dates`, celdas de tabla seleccionadas |
| `selection`, `on-selection` | Una fila seleccionada (barra lateral, lista de notas, paleta) y su texto |
| `selection-blur` | Una fila seleccionada mientras escribes en otra parte de la ventana, y el texto seleccionado |
| `highlight-bg` | `==highlights==` |
| `code-bg` | El código, los bloques de código y los encabezados de las tablas |
| `find-match`, `find-current` | Los resultados de búsqueda en la nota, y el resultado actual |
| `danger` | Errores, eliminaciones |
| `warn`, `warn-soft` | Advertencias, y la barra de «ha cambiado en el disco» |
| `git-added`, `git-modified`, `git-removed` | Las letras de git, los puntos de las carpetas y las marcas de líneas modificadas |
| `syn-keyword`, `syn-string`, `syn-comment`, `syn-number`, `syn-function`, `syn-type`, `syn-property` | El resaltado de código |

## Notas {{ "{#notes}" }}

En los ajustes de **Notas**, puedes configurar la [ruta de la nota diaria](daily-notes-and-inbox.md#where-daily-notes-are-saved) y la [plantilla diaria](daily-notes-and-inbox.md#a-template-for-daily-notes), la [carpeta de plantillas](daily-notes-and-inbox.md#templates), la [carpeta de entrada](daily-notes-and-inbox.md#the-inbox) y la [ruta de las imágenes](images.md#where-images-are-saved).

### Buscar texto en imágenes y PDF {{ "{#find-text-in-images-and-pdfs}" }}

Activado de forma predeterminada. El texto se reconoce en tu Mac. Consulta [Texto en imágenes y PDF](images.md#text-in-images-and-pdfs).

### Notas eliminadas {{ "{#deleted-notes}" }}

**Carpeta de papelera** guarda las notas eliminadas en una carpeta `.trash` dentro de tu carpeta de notas, donde tu servicio de sincronización las sincroniza.
