---
title: Formato
weight: 5
description: Encabezados, listas, tablas, fórmulas matemáticas y más
---

Escribe Markdown a mano o usa el [menú Formato](writing#the-format-menu) y el [menú de barra](writing#the-slash-menu).

## Encabezados {#headings}

Empieza una línea con entre uno y seis caracteres `#` y un espacio:

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## Énfasis {#emphasis}

| Escribes | Ves |
|---|---|
| `**bold**` o `__bold__` | **negrita** |
| `*italic*` o `_italic_` | *cursiva* |
| `***bold italic***` | ***negrita y cursiva*** |
| `~~strikethrough~~` | ~~tachado~~ |
| `==highlight==` | texto resaltado con el color de tu tema |
| `` `inline code` `` | `inline code` en tipo de letra monoespaciado |

## Listas {#lists}

Empieza una línea con `- ` para una viñeta, o con `1. ` para una lista numerada. Pulsa **Tab** o **⇧Tab** para cambiar la sangría.

Pulsa **⌥↑** o **⌥↓** para subir o bajar un elemento de lista junto con sus subelementos.

## Tareas {#tasks}

Empieza una línea con `- [ ] ` para una tarea, o con `- [x] ` para una tarea completada. Pulsa **⌘.** para marcarla como hecha.

Las tareas de todas tus notas aparecen en la [vista Tareas](views-and-tags#tasks-and-agenda). Para ponerle una fecha límite a una tarea, añade una [@fecha](finding#dates-and-the-agenda).

## Citas {#quotes}

Empieza una línea con `> `.

```markdown
> The best way to have a good idea
> is to have lots of ideas.
```

## Avisos {#callouts}

Un aviso es una cita que empieza con un tipo entre corchetes. Jetfold lo muestra como un recuadro de color con un icono:

```markdown
> [!warning] Mind the gap
> The platform is narrow here.
```

![Avisos de nota, consejo, advertencia y precaución, uno tras otro](/assets/screenshots/45-callouts.webp)

Los tipos principales son `note`, `tip`, `important`, `warning` y `caution`.

## Líneas horizontales {#horizontal-rules}

Una línea que solo contiene `---` se muestra como un separador horizontal.

## Enlaces {#links}

Haz **⌘-clic** en un enlace (`[text](https://example.com)`) para abrirlo.

- **Pega una dirección web** para insertar un enlace que muestra el título de la página.
- **Pega una URL sobre un texto seleccionado** para enlazar ese texto a la URL.

Para enlazar notas entre sí, los [wikilinks](links) suelen ser más cómodos.

## Código {#code}

Rodea el texto con comillas invertidas para el código en línea: `` `npm install` ``. Para un bloque de código, pon el código entre dos líneas de tres comillas invertidas, con el nombre de un lenguaje para resaltar la sintaxis:

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

![Git Cheatsheet: bloques de código con colores de sintaxis y pequeñas etiquetas de lenguaje](/assets/screenshots/14-code-blocks.webp)

## Tablas {#tables}

Jetfold muestra las tablas de Markdown como una cuadrícula que puedes editar directamente:

```markdown
| Fruit  | Color  | Price |
|--------|--------|------:|
| Apple  | Red    | 1.20  |
| Banana | Yellow | 0.50  |
```

Coloca el puntero sobre el borde de una fila o columna para ver un tirador con el que ordenarla, alinearla, eliminarla o moverla.

![La receta Sourdough con una tabla de ingredientes, números alineados a la derecha y un método numerado debajo](/assets/screenshots/15-table.webp)

## Matemáticas {#math}

Escribe fórmulas en LaTeX entre signos de dólar: `$E = mc^2$` para una fórmula dentro de la línea, o líneas con `$$` para un bloque:

```markdown
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

Las cantidades como «$5 and $10» se quedan como texto plano.

![Statistics Basics con una fórmula dentro de una frase y una fórmula destacada debajo](/assets/screenshots/16-math.webp)

## Diagramas {#diagrams}

Jetfold muestra los bloques de código `mermaid` como diagramas.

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

### Iconos en los diagramas {#icons-in-diagrams}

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

## Imágenes {#images}

Usa `![description](path/to/image.png)` para imágenes en línea, o arrastra y pega directamente; consulta [Imágenes](images).

## Notas al pie {#footnotes}

Pon `[^1]` en el texto y defínelo en una línea que empiece por `[^1]:`. Coloca el puntero sobre el número de una nota al pie para leerla.

```markdown
Mars has two moons[^1].

[^1]: Phobos and Deimos.
```

## Comentarios {#comments}

El texto entre `<!-- like this -->` se queda en el archivo, pero se oculta en las exportaciones. Pulsa **⌘/** para comentar la selección o la línea actual.

## Propiedades {#properties}

El front matter en YAML entre dos líneas `---` al principio de una nota se muestra como un panel de propiedades.

```markdown
---
status: draft
tags: [work, q3]
due: 2026-10-20
---
```

![Las propiedades mostradas en un panel: status, las etiquetas como fichas, aliases y una fecha de vencimiento](/assets/screenshots/50-front-matter.webp)

## Chuleta de formato {#a-formatting-cheat-sheet}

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
