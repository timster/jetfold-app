---
title: Imágenes y archivos adjuntos
weight: 9
description: Añadir imágenes y archivos, y poner orden
---

Jetfold muestra las imágenes en línea y otros archivos como tarjetas en las que puedes hacer clic.

![La nota Garden Redesign con una imagen del plano del jardín bajo un encabezado](/assets/screenshots/34-garden-image.webp)

## Añadir imágenes {#adding-images}

Cuando arrastras o pegas una imagen en una nota, Jetfold la copia en tu carpeta de imágenes (más abajo) y enlaza con la copia. Si la imagen ya está dentro de tu carpeta de notas, Jetfold la enlaza en su ubicación actual.

### Desde tu iPhone o iPad {#from-your-iphone-or-ipad}

Haz clic derecho en una nota o lienzo y elige **Hacer foto**, **Escanear documentos** o **Añadir dibujo** bajo tu iPhone o iPad.

![El menú contextual de una nota, con Hacer foto, Escanear documentos y Añadir dibujo bajo el nombre del iPhone](/assets/screenshots/62-insert-from-iphone.webp)

Tu iPhone o iPad tiene que estar cerca y tener la sesión iniciada con la misma cuenta de Apple que tu Mac.

### A mano {#by-hand}

También puedes escribir a mano un enlace de imagen de Markdown estándar. Una ruta que empieza por `/` es relativa a la raíz de tu carpeta de notas. Pon entre `< >` las rutas que contienen espacios:

```markdown
![A description](</.assets/My Screenshot.png>)
```

## Dónde se guardan las imágenes {#where-images-are-saved}

De forma predeterminada, Jetfold guarda las imágenes con su nombre de archivo original en una carpeta oculta `.assets` en la raíz de tu carpeta de notas. Para cambiar la ubicación, configura **Ajustes → Notas → Ruta de las imágenes**, una plantilla en la que Jetfold rellena los marcadores escritos entre `{llaves}`:

| Marcador | Se convierte en |
|---|---|
| `{original}` o `{name}` | El nombre de archivo original de la imagen |
| `{note}` | El título de la nota en la que soltaste la imagen |
| `{uuid}` | Un identificador único aleatorio |
| cualquier código de fecha, p. ej. `{YYYY-MM-DD}` | La fecha actual. También funcionan los códigos de hora `HH`, `mm` y `ss` |

Por ejemplo, `.assets/{note}/{original}` guarda las imágenes en una carpeta distinta para cada nota, y `media/{YYYY}/{uuid}` las guarda en una carpeta por año.

## Otros archivos {#other-files}

Cuando sueltas cualquier otro archivo en una nota, Jetfold lo añade como una tarjeta con una previsualización. Haz **⌘-clic** en una tarjeta para mostrar el archivo en el Finder.

![Tres tarjetas de archivos adjuntos en una nota: una página HTML, un script de Python y un PDF, con el tipo, el tamaño y una miniatura](/assets/screenshots/58-attachments.webp)

En el archivo Markdown, una tarjeta es un enlace simple en su propia línea:

```markdown
[Report.pdf](</.assets/Report.pdf>)
```

## Texto en imágenes y PDF {#text-in-images-and-pdfs}

Jetfold reconoce el texto de imágenes y PDF en tu Mac para que aparezcan en [Buscar en las notas](finding#search-in-notes-f).

![Buscar en las notas con un resultado encontrado en una imagen](/assets/screenshots/63-search-image-text.webp)

Haz clic derecho en una imagen o un PDF y elige **Copiar texto de la imagen** para extraer su texto.

![El menú contextual de una imagen en una nota, con Copiar texto de la imagen arriba](/assets/screenshots/64-copy-text-from-image.webp)

## Archivos adjuntos sin usar {#unused-attachments}

Eliminar una nota no elimina sus archivos adjuntos. Usa **Archivo → Buscar archivos adjuntos sin usar…** para revisar y eliminar los archivos sin referencias.

![La hoja Archivos adjuntos sin usar con tres imágenes y un PDF, sus miniaturas, tamaños y fechas, y dos de ellos marcados](/assets/screenshots/59-unused-attachments.webp)
