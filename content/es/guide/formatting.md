---
title: Formato
weight: 5
description: Encabezados, listas, tablas, fórmulas matemáticas y más
---

Esta página recoge el Markdown que puedes escribir en una nota y cómo lo muestra Jetfold. Escríbelo a mano o usa el [menú Formato](writing.md#the-format-menu) y el [menú de barra](writing.md#the-slash-menu).

## Encabezados {{ "{#headings}" }}

Empieza una línea con entre uno y seis caracteres `#` y un espacio:

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## Énfasis {{ "{#emphasis}" }}

| Escribes | Ves |
|---|---|
| `**bold**` o `__bold__` | **negrita** |
| `*italic*` o `_italic_` | *cursiva* |
| `***bold italic***` | ***negrita y cursiva*** |
| `~~strikethrough~~` | ~~tachado~~ |
| `==highlight==` | texto resaltado con el color de tu tema |
| `` `inline code` `` | `inline code` en tipo de letra monoespaciado |

## Listas {{ "{#lists}" }}

Empieza una línea con `- ` para una viñeta, o con `1. ` para una lista numerada. Pulsa **Tab** o **⇧Tab** para cambiar la sangría.

Pulsa **⌥↑** o **⌥↓** para subir o bajar un elemento de lista junto con sus subelementos.

## Tareas {{ "{#tasks}" }}

Empieza una línea con `- [ ] ` para una tarea, o con `- [x] ` para una tarea completada. Pulsa **⌘.** para marcarla como hecha.

Las tareas de todas tus notas aparecen en la [vista Tareas](views-and-tags.md#tasks-and-agenda). Para ponerle una fecha límite a una tarea, añade una [@fecha](finding.md#dates-and-the-agenda).

## Citas {{ "{#quotes}" }}

Empieza una línea con `> `.

```markdown
> The best way to have a good idea
> is to have lots of ideas.
```

## Avisos {{ "{#callouts}" }}

Un aviso es una cita que empieza con un tipo entre corchetes. Jetfold lo muestra como un recuadro de color con un icono:

```markdown
> [!warning] Mind the gap
> The platform is narrow here.
```

![Avisos de nota, consejo, advertencia y precaución, uno tras otro](/assets/screenshots/45-callouts.webp)

Los tipos principales son `note`, `tip`, `important`, `warning` y `caution`. Los avisos son Markdown normal, así que otras apps los muestran como citas corrientes.

## Líneas horizontales {{ "{#horizontal-rules}" }}

Una línea que solo contiene `---` se muestra como un separador horizontal.

## Enlaces {{ "{#links}" }}

`[text](https://example.com)` se muestra como un enlace con el texto «text». Haz **⌘-clic** en un enlace para abrirlo.

- **Pega una dirección web** para insertar un enlace que muestra el título de la página.
- **Pega una URL sobre un texto seleccionado** para enlazar ese texto a la URL.

Para enlazar notas entre sí, los [wikilinks](links.md) suelen ser más cómodos.

## Código {{ "{#code}" }}

Rodea el texto con comillas invertidas para el código en línea: `` `npm install` ``. Para un bloque de código, pon el código entre dos líneas de tres comillas invertidas, con el nombre de un lenguaje para resaltar la sintaxis:

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

![Git Cheatsheet: bloques de código con colores de sintaxis y pequeñas etiquetas de lenguaje](/assets/screenshots/14-code-blocks.webp)

## Tablas {{ "{#tables}" }}

Jetfold muestra las tablas de Markdown como una cuadrícula que puedes editar directamente:

```markdown
| Fruit  | Color  | Price |
|--------|--------|------:|
| Apple  | Red    | 1.20  |
| Banana | Yellow | 0.50  |
```

Coloca el puntero sobre el borde de una fila o columna para ver un tirador con el que ordenarla, alinearla, eliminarla o moverla. El archivo conserva una tabla de Markdown normal.

![La receta Sourdough con una tabla de ingredientes, números alineados a la derecha y un método numerado debajo](/assets/screenshots/15-table.webp)

## Matemáticas {{ "{#math}" }}

Escribe fórmulas en LaTeX entre signos de dólar: `$E = mc^2$` para una fórmula dentro de la línea, o líneas con `$$` para un bloque:

```markdown
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

Las cantidades de dinero normales, como «$5 and $10», se quedan como texto sin formato.

![Statistics Basics con una fórmula dentro de una frase y una fórmula destacada debajo](/assets/screenshots/16-math.webp)

## Diagramas {{ "{#diagrams}" }}

Jetfold dibuja como diagrama un bloque de código en el lenguaje `mermaid`. Escribe como texto diagramas de flujo, diagramas de secuencia, cronologías, gráficos circulares y otros diagramas.

````markdown
```mermaid
flowchart LR
  Idea --> Draft --> Review{Good?}
  Review -- yes --> Publish
  Review -- no --> Draft
```
````

![Un diagrama de flujo dibujado a partir de un bloque mermaid, junto al mismo bloque mientras se edita, con una previsualización debajo](/assets/screenshots/55-diagram.webp)

Para ver todos los tipos de diagrama, consulta la [documentación de Mermaid](https://mermaid.js.org/intro/).

### Iconos en los diagramas {{ "{#icons-in-diagrams}" }}

Los diagramas de flujo y de estados pueden mostrar iconos de [Font Awesome Free](https://fontawesome.com/search?ic=free-collection). Escribe `fa:fa-` y el nombre del icono en una etiqueta para poner el icono junto al texto. En un diagrama de flujo, también puedes usar un icono como nodo completo: ponle una etiqueta al nodo y define un `icon` en la línea siguiente.

````markdown
```mermaid
flowchart LR
  db[fa:fa-database Orders] --> team
  team["Support"]
  team@{ icon: "fa:address-book" }
```
````

Quita `fa-` del nombre cuando el icono sea el nodo. Empieza por `far:` en lugar de `fa:` para un icono con contorno, o por `fab:` para el logotipo de una marca, como `fab:fa-github`. Los iconos no aparecen en los diagramas de secuencia.

## Imágenes {{ "{#images}" }}

Jetfold muestra `![description](path/to/image.png)` como una imagen dentro de la nota. Para añadir una, suéltala o pégala; consulta [Imágenes](images.md).

## Notas al pie {{ "{#footnotes}" }}

Pon `[^1]` donde vaya la nota al pie y escríbela en una línea que empiece por `[^1]:`, normalmente al final de la nota. Coloca el puntero sobre el número de una nota al pie para leerla.

```markdown
Plain text lasts[^1] and reads well everywhere.

[^1]: Text files from the 1970s still open today.
```

## Comentarios {{ "{#comments}" }}

El texto entre `<!-- like this -->` permanece en el archivo, pero no aparece en las exportaciones. Pulsa **⌘/** para comentar la selección o la línea actual.

## Propiedades {{ "{#properties}" }}

Una nota puede empezar con propiedades en YAML entre dos líneas `---`, el formato que usan muchas herramientas de Markdown. Jetfold muestra las propiedades en un panel en la parte superior de la nota.

```markdown
---
status: draft
tags: [work, q3]
due: 2026-10-20
---
```

![Las propiedades mostradas en un panel: status, las etiquetas como fichas, aliases y una fecha de vencimiento](/assets/screenshots/50-front-matter.webp)

## Chuleta de formato {{ "{#a-formatting-cheat-sheet}" }}

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ~~strike~~  ==highlight==  `code`

- bullet
    - nested bullet
1. numbered
- [ ] task @2026-10-10
- [x] done task

> quote

> [!tip] Callout title
> callout text

[link](https://example.com)   [[Wikilink]]   #tag   ![image](</.assets/photo.png>)

| A | B |
|---|---|
| 1 | 2 |

footnote[^1]

[^1]: the footnote

$inline math$

$$
display math
$$

---
```
