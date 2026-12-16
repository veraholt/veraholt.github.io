# Vera Holt

Source of [theveraholt.com](https://theveraholt.com), built with Jekyll on GitHub Pages.

The site is a house of six rooms, listed in `_data/rooms.yml`. The home page is the entrance hall: a floor plan showing the newest piece in each room. Each room ends with doors to the entrance hall and the rooms on either side.

| Room | Address | Folder |
| --- | --- | --- |
| I Library | `/bookshelf/` | `_books/` |
| II Study | `/study/` | `_essays/` |
| III Desk | `/journal/` | `_posts/` |
| IV Kitchen | `/kitchen/` | `_recipes/` |
| V Dressing Room | `/dressing-room/` | `_makers/` and `_data/materials.yml` |
| VI Salon | `/salon/` | `_salon/` |

## Library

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
added: 2026-12-20
---
The note on the book goes here, in Markdown.
```

`translator` is left out when the book was read in its original language. `language` is the language the book was read in: English, Russian or German. `topics` takes any number of topics. `added` is the day the book went on the shelf; the book with the latest `added` date is the one on the reading table and in the entrance hall. When an author's surname is more than the last word of the name, `author_sort` sets it, for example `author_sort: Tomasi di Lampedusa`.

Each book gets its own spine, sized and colored from its title and author. A favorite carries a camel band. "Elsewhere in the house" lists every piece that links to the book or that the book links to.

## Study and Desk

Essays go in `_essays/`, one file each, named after the title; the address is `/study/title/`. Journal entries go in `_posts/`, named `YYYY-MM-DD-title.md`; the address is `/journal/title/`.

```yaml
---
title: Title
date: 2026-12-20
category: Literature
description: One sentence shown in the lists and in search results.
---
```

`date` is only needed in essays; entries take it from the file name. `category` is the field. The order of the field filters comes from `fields` in `_config.yml`; a filter appears once two fields are in use.

## Kitchen

One file per recipe or note in `_recipes/`; the address is `/kitchen/title/`.

```yaml
---
title: Recipe title
date: 2026-12-20
kind: Recipe
serves: 2
time: 40 minutes
ingredients:
  - 200 g buckwheat
  - 1 onion
description: One sentence.
---
The method goes here.
```

`kind` is Recipe for a recipe and Note for writing on diet and food.

## Dressing Room

`_data/materials.yml` holds each material and where it comes from. One file per maker in `_makers/`; the address is `/dressing-room/maker-name/`.

```yaml
---
title: Maker Name
material: Wool
origin: Donegal, Ireland
makes: Scarves and throws
website: https://maker.example
---
How and where the maker's pieces are bought.
```

A maker appears in the ledger under its material. Links go to the maker's own site, with no prices or commissions.

## Salon

One file per playlist, film or work of art in `_salon/`; the address is `/salon/title/`.

```yaml
---
title: Playlist title
kind: Playlist
date: 2026-12-20
by: Artist or director
year: 1960
links:
  - label: Spotify
    url: https://open.spotify.com/playlist/...
  - label: Apple Music
    url: https://music.apple.com/...
---
```

`kind` is Playlist, Film or Art. The newest playlist shows in the entrance hall under Playing now.

## Images

An image goes in `assets/images/` and into the text with its credit:

```liquid
{% include figure.html src="/assets/images/name.jpg" alt="What the image shows" caption="Caption" credit="Source and license" %}
```

## Fonts

Bodoni Moda and Tenor Sans, both under the SIL Open Font License 1.1. The license files are in `assets/fonts/`.
