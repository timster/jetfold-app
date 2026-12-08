---
title: Images and Attachments
weight: 9
description: Adding images and files, and tidying up
---

Jetfold displays images inline and shows other files as clickable cards.

![The Garden Redesign note with a garden layout picture shown inline under a heading](/assets/screenshots/34-garden-image.webp)

## Adding images

When you drag or paste an image into a note, Jetfold copies it into your images folder (see below) and links to the copy. If the image is already inside your notes folder, Jetfold links to it in place.

### From your iPhone or iPad

Right-click in a note or canvas and choose **Take Photo**, **Scan Documents**, or **Add Sketch** under your iPhone or iPad.

![The right-click menu in a note, with Take Photo, Scan Documents, and Add Sketch under the iPhone's name](/assets/screenshots/62-insert-from-iphone.webp)

Your iPhone or iPad needs to be nearby and signed in to the same Apple Account as your Mac.

### By hand

You can also write a standard Markdown image link by hand. A path that starts with `/` is relative to the top of your notes folder. Put paths that contain spaces inside `< >`:

```markdown
![A description](</.assets/My Screenshot.png>)
```

## Where images are saved

By default, Jetfold saves images with their original file names in a hidden `.assets` folder at the top of your notes folder. To change the location, set **Settings → Notes → Image path**, a template in which Jetfold fills in placeholders written in `{curly braces}`:

| Placeholder | Becomes |
|---|---|
| `{original}` or `{name}` | The original file name of the image |
| `{note}` | The title of the note you dropped the image on |
| `{uuid}` | A random unique ID |
| any date code, e.g. `{YYYY-MM-DD}` | The current date. The time codes `HH`, `mm`, and `ss` also work |

For example, `.assets/{note}/{original}` saves images in a separate folder for each note, and `media/{YYYY}/{uuid}` saves them in a folder for each year.

## Other files

When you drop any other file on a note, Jetfold adds it as a card with a preview. **⌘-click** a card to show the file in Finder.

![Three attachment cards in a note: an HTML page, a Python script, and a PDF, showing kind, size, and a thumbnail](/assets/screenshots/58-attachments.webp)

In the Markdown file, a card is a plain link on its own line:

```markdown
[Report.pdf](</.assets/Report.pdf>)
```

## Text in images and PDFs

Jetfold recognizes text in images and PDFs on your Mac so they show up in [Search in Notes](finding#search-in-notes-f).

![Search in Notes with a result found in a picture](/assets/screenshots/63-search-image-text.webp)

Right-click an image or PDF and choose **Copy Text from Image** to extract its text.

![The right-click menu on a picture in a note, with Copy Text from Image at the top](/assets/screenshots/64-copy-text-from-image.webp)

## Unused attachments

Deleting a note doesn't delete its attachments. Use **File → Find Unused Attachments…** to review and remove unreferenced files.

![The Unused Attachments sheet listing three images and a PDF with thumbnails, sizes, and dates, two of them ticked](/assets/screenshots/59-unused-attachments.webp)
