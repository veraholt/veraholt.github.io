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
genre: Novel
topics: [Memory, War]
language: English
favorite: false
---
The note on the book goes here, in Markdown.
```

`translator` is left out when the book was read in its original language. `language` is the language the book was read in: English, Russian or German. `topics` takes any number of topics. The Bookshelf puts each author on a shelf and regroups the books by genre, topic or language. When an author's surname is more than the last word of the name, `author_sort` sets it, for example `author_sort: Tomasi di Lampedusa`.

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
