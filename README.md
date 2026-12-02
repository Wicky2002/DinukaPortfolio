# Dinuka Wickramasinghe — personal site

Source for <https://wicky2002.github.io/DinukaPortfolio/>.

Plain HTML, CSS and a few lines of JavaScript. There is no build step: GitHub Pages serves the
repository root of `main` as-is.

## Files

```
index.html                          All content (single page)
styles.css                          Styles: type scale, colours, layout, dark mode
main.js                             Mobile menu, "Show all" toggles, photo-slot preview
assets/Dinuka-Wickramasinghe-CV.pdf The "Download CV" file
assets/images/                      Photos (see PHOTOS.md)
assets/og-image.png                 Share image for link previews
assets/favicon.*, apple-touch-icon  Icons
PHOTOS.md                           Every photo slot: file name, content, size
```

## Preview locally

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>. Add `?slots` to the URL to see every empty photo slot as a
labelled placeholder.

## Editing content

- All text is in `index.html`, one `<section>` per heading.
- Items still waiting on a fact are marked with `TODO(Dinuka):` comments; search for them.
- The CV PDF is the source of truth for facts. When the CV changes, replace
  `assets/Dinuka-Wickramasinghe-CV.pdf` (keep the file name) and update the matching text.
- Colours and fonts are CSS variables at the top of `styles.css`.
