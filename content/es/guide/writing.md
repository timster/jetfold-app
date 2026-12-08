---
title: Escribir
weight: 4
description: El editor con previsualización en directo, la selección y la búsqueda
---

Jetfold tiene un editor de Markdown con **previsualización en directo**. La sintaxis de Markdown se oculta mientras escribes y vuelve a aparecer cuando el cursor entra en ella.

![El cursor dentro de un texto en negrita, con los marcadores ** atenuados mientras el resto de la línea conserva el formato](/assets/screenshots/11-reveal.webp)

Para consultar toda la sintaxis, ve a [Formato](formatting).

## El menú Formato {#the-format-menu}

![El menú Formato abierto, con iconos junto a los comandos y los submenús Encabezados y Tabla](/assets/screenshots/12-format-menu.webp)

## El menú de barra {#the-slash-menu}

Escribe `/` al principio de una línea para insertar bloques, fechas o [plantillas](daily-notes-and-inbox#templates).

![El menú de barra abierto bajo «/», con los grupos Texto, Listas y Avisos a la vista](/assets/screenshots/48-slash-menu.webp)

## Emoji {#emoji}

Escribe `:tada:` para mostrar 🎉 (se guarda como `:tada:` en el archivo). Escribe `:` y unas letras para autocompletar.

![Al escribir «:ta» al final de una frase aparecen los emoji que coinciden, con tada 🎉 resaltado](/assets/screenshots/68-emoji-completion.webp)

## Plegar secciones y listas {#folding-sections-and-lists}

Pulsa **⌘'** para plegar la sección o el elemento de lista donde está el cursor. **Visualización → Plegar todo** pliega todas las secciones.

![Atlas Launch Plan con la sección Milestones plegada en una píldora ••• y la flecha de plegado junto al encabezado](/assets/screenshots/13-fold.webp)

## Calculadora {#calculator}

Escribe una suma seguida de `=` y Jetfold te sugiere el resultado.

```markdown
254,652+10348=265,000
```

También funcionan las variables. Después de una línea como `x=265,000`, escribe `x+43534=` y Jetfold te sugiere `308,534`.

## Pegar desde otras apps {#pasting-from-other-apps}

Al pegar texto con formato se convierte a Markdown. Usa **Edición → Pegar y adaptar estilo** (⇧⌥⌘V) para pegar texto sin formato.

## Seleccionar {#selecting}

Usa **Ampliar selección** (⌃⇧⌘→) para seleccionar un fragmento de texto cada vez mayor alrededor del cursor: primero la palabra, luego la frase, el párrafo, la sección y, por último, la nota entera. Usa **Reducir selección** (⌃⇧⌘←) para volver atrás paso a paso.

![El menú Selección: Ampliar selección y Reducir selección, Ampliar selección a la línea, los comandos de coincidencias y los comandos de cursores múltiples](/assets/screenshots/18-selection-menu.webp)

### Cursores múltiples {#multiple-cursors}

Lo que escribes, borras o formateas se aplica en todos los cursores. Consulta [Selección y edición](shortcuts#selection-and-editing) para ver los atajos.

## Buscar y reemplazar {#find-and-replace}

En la barra de búsqueda, pulsa **⌥Retorno** para poner un cursor en cada coincidencia.

![La barra de buscar y reemplazar sobre un bloque de código Python, que muestra «2 of 5» para «row» y las opciones Aa, W y .*](/assets/screenshots/19-find-replace.webp)

Para buscar en *todas* las notas, usa **Buscar en las notas** (⇧⌘F); consulta [Encontrar cosas](finding).

## Modo concentración {#focus-mode}

**Visualización → Modo concentración** (⇧⌘J) atenúa todo salvo el párrafo actual y mantiene centrada la línea activa.

## Código Markdown {#markdown-source}

**Visualización → Mostrar código Markdown** (⌃⌘U) cambia el editor a Markdown plano en tipografía monoespaciada en todos los espacios de trabajo.

## Números de línea {#line-numbers}

**Visualización → Números de línea** muestra los números de línea en el margen en todos los espacios de trabajo. Los párrafos ajustados en varias líneas cuentan como una sola.

## Modo Vim {#vim-mode}

Activa **Visualización → Modo Vim** para editar las notas con las combinaciones de teclas de Vim en todos los espacios de trabajo. Las notas se abren en modo Normal. Los movimientos, los objetos de texto, las macros y `:s` funcionan como en Vim.

Jetfold añade estos comandos:

| Comando | Qué hace |
|---|---|
| `:w` | Guarda la nota |
| `:q`, `:wq`, `:x`, `ZZ` | Cierra una ventana de nota |
| `:e` | Abre Ir a la nota |
| `:e name` | Abre la nota con ese nombre, o muestra las notas que coinciden |
| `:sp`, `:vs` | Abre la nota en una ventana aparte |
| `gf`, `Ctrl-]` | Sigue el enlace que está bajo el cursor |
| `:bn`, `:bp` | Pasa a la nota siguiente o anterior de la lista, o de un grupo de notas apiladas |
| `:grep words` | Busca en todas tus notas |
| `:f name` | Renombra la nota |
| `:history` | Muestra el historial de la nota |
| `:commit` | Hace commit de tus cambios |
| `:set nu`, `:set rnu` | Muestra los números de línea, o números relativos al cursor |
| `:help` | Abre esta página |

Puede que haya algún que otro comando más ;)
