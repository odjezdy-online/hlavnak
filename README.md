# odjezdy.online (Eleventy)

The odjezdy.online blog without Publii. Two looks taken from [odjezdy-system](https://github.com/odjezdy-online/odjezdy-system), chosen by each visitor with the "Vzhled" switch in the footer (remembered in the browser):

- **BUSE**: the amber LED board. Text is real HTML set in web fonts generated from odjezdy-system's BUSE bitmap font, so links, search and screen readers work. Photos are shown in amber dots; tapping one opens the colour original.
- **PID tablo**: the LCD stop display, with grey header rows and coloured category boxes.

## Commands

```
npm install
npm run dev      # http://localhost:8080 (use --port if 8080 is taken: npx @11ty/eleventy --serve --port 8137)
npm run build    # writes _site/
npm run fonts    # rebuild src/assets/fonts/*.woff2 and src/_data/pikto.json
npm run import   # re-import everything from Publii (overwrites src/posts, src/pages, media)
node scripts/read-buse-fonts.mjs <folder>   # read every face of gBUSE .fnt/.hex files into data/fonts/*.json
node scripts/font-specimen.mjs <font id> [faces] [--pict-only]   # draw a font's glyphs to data/fonts/specimen-*.png
```

## BUSE fonts and pictograms

`data/fonts/*.json` hold every face (0–15) and every code of the gBUSE panel files (font.fnt and the .hex memory images of real panels: Teplice, Brno 2005, Košice 2001, Ostrava, Děčín…). `scripts/build-led-fonts.mjs` turns the faces listed in its `FONTS` table into WOFF2 fonts; every glyph also sits at U+E000 + its BUSE code. In the text faces several ASCII codes are pictograms (`<` `>` arrows, `%` the ČD logo, `` ` `` "Praha,", `$`, `\`, `~`) or empty (`@`), so the build draws the real characters there; the originals stay at U+E000+code (`<logocd>`, `<pikto-small-36>` …). Every face of every gBUSE file becomes its own font (`pikto-<panel>-<face>`, e.g. `<pikto-kosice1-7-246>`), deduplicated across files; CSS and font URLs carry a content hash (`?v=`), and `_headers` lets browsers cache `/assets/` for a year.

In posts:

- `<logocd>` (ČD logo in the font of the surrounding text; `<logocd-male>` 10 dots, `<logocd-velke>` 19 dots), `<praha>`, `<bus>`, `<zastavka>`, `<metroa>`, `<idol>`, `<pozor>` … named pictograms (`NAMES` in the build script; all listed with pictures on `/pisma/`)
- `<pikto-FONT-CODE>` any glyph, e.g. `<pikto-vozy-246>`
- transport emoji (🚌 🚏 🚊 🚎 🚆 ✈️ ♿ …) become the panel pictogram in BUSE; PID keeps the emoji. Other emoji are hidden in BUSE.

`npm run import` (one-off; it refuses to run once `src/posts` has posts unless you add `-- --force`, because it would overwrite edits) reads `C:/Users/plain/Documents/Publii/sites/odjezdyonline-obnova/input` read-only; pass another path as an argument to import a different Publii site.

## Writing a post

Add `src/posts/<slug>.md`. The file name does not set the URL; `permalink` does.

```markdown
---
title: "Výluka linky 508"
date: 2026-12-01
categories: ["Uzavírky", "MHD"]   # first one is the main category shown in lists
lines: ["508", "503"]             # optional: affected lines, shown as line boxes
lead: "Short intro shown under the title."
image:
  src: /media/posts/508/foto.jpg
  alt: "What is in the photo"
  caption: "Caption"
  credits: "https://source.example"
permalink: /bilina-vyluka-linky-508-2/
---

Text in Markdown. A line number inline: {% linka "508" %}
```

Posts in the `Uzavírky` category get the warning triangle from the BUSE font. `hidden: true` keeps a post out of all lists; `homepage: false` keeps it off the homepage only.

Imported posts carry `templateEngineOverride: md`, so `{% linka %}` does not work in them; remove that line from a post to use it.

## Settings

`src/_data/site.json`: menu, footer links, ticker text, donations embed, and third-party code. Google Analytics and AdSense are off (empty) by default; put the IDs there to turn them on.

`src/_data/projects.json`: the /projekty/ page (donate links, crypto address, project groups with status live / beta / vývoj).

## Related

[app.odjezdy.online](https://app.odjezdy.online): the live map and departures. Its code is in [odjezdy-online/app.odjezdy.online](https://github.com/odjezdy-online/app.odjezdy.online).

## Licence

The code is under the [MIT licence](LICENSE). The licence does **not** cover:

- **articles and photos** (`src/posts/`, `src/pages/`, `src/media/`): all rights reserved. Photos with a credit belong to the author named there. Please link to the articles instead of copying them.
- **the name and logo** of odjezdy.online, including the "od" icon (`src/assets/icons/`). Please give your own version of the site another name and icon.
- **BUSE and the other panel fonts** (`data/buse-font.json`, `data/fonts/`, `src/assets/fonts/`): they come from gBUSE / [OMSI BUSE TOOL](http://adamzlipy.wz.cz/OMSI_BUSE_TOOL/) files and from the memory of real panels, and belong to their authors.
