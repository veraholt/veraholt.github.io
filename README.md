# Vera Holt

Source of [veraholt.github.io](https://veraholt.github.io), built with Jekyll on GitHub Pages.

## Books

One file per book in `_books/`, named after the title, for example `_books/book-title.md`. The address is `/bookshelf/book-title/`.

```yaml
---
title: Book Title
author: Author Name
translator: Translator Name
year_published: 1900
category: Fiction
favorite: false
---
The note on the book goes here, in Markdown.
```

`translator` is left out when the book was written in English.

## Journal

One file per entry in `_posts/`, named `YYYY-MM-DD-title.md`. The address is `/journal/title/`.

```yaml
---
title: Entry title
category: Literature
description: One sentence shown in the lists and in search results.
---
```

Categories: Literature, Music, Film, Fashion. A new category goes in `journal_categories` in `_config.yml`.

An image goes in `assets/images/` and into the text with its credit:

```liquid
{% include figure.html src="/assets/images/name.jpg" alt="What the image shows" caption="Caption" credit="Source and license" %}
```

## Fonts

Bodoni Moda and Tenor Sans, both under the SIL Open Font License 1.1. The license files are in `assets/fonts/`.
