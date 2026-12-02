# Photos

Where photos go on the site and how to add them.
Use real photos or real screenshots only — no stock or AI-generated images.

**Easiest way:** drop originals into `photos-inbox/<album>/` (git-ignored) with a file name or a
`notes.txt` saying what each one shows, and ask Claude to add them. The steps below are for doing it by hand.

## 1. Photo albums (Photos section)

Four albums, each a slideshow. An album with no photos is hidden; the whole Photos section and
its nav link stay hidden until at least one album has a photo. With one photo an album shows a
single image; with two or more it gets previous/next buttons, a counter, and a slow slideshow
(6 s per photo) that pauses on hover, focus or interaction, and is turned off for visitors who
prefer reduced motion.

| Album (`data-album`) | Folder for files | Suggested count | What to include |
|---|---|---|---|
| `competitions` | `assets/images/competitions/` | 4–8 | Award moments: TensorForge 2026, AI Challenge Sri Lanka 2026, CodeSplash 2026, Gen AI Hackathon 2026, Tourism Startup 2026, Code With WIE, Innov8x, Rootcode, Codefest |
| `research` | `assets/images/research/` | 2–4 | Presenting at ICCUBEA 2026, ICDS 2025, YSCMR 2026 or KDU IRC; poster or certificate |
| `leadership` | `assets/images/leadership/` | 3–5 | IEEE Computer Society KDU events you led as Chairperson; IEEE SB and BCS events |
| `work` | `assets/images/work/` | 2–4 | Choreo Labs (WSO2) team or office, release screenshots, ClapTac |

**Size:** landscape 3:2, at least 1600×1067, saved as `.webp` (quality ~80). Photos with other
shapes are cropped to 3:2 to keep the slideshow steady; for a portrait photo, add
`style="object-position: center 30%"` to its `<img>` to choose what stays in frame.

**To add a photo,** save the file, then paste this into the album's `<ul class="album-track">` in
`index.html` (photos show in the order listed — put the newest first):

```html
<li>
  <figure>
    <img src="assets/images/competitions/tensorforge-2026.webp"
         alt="Team receiving the TensorForge 2026 championship trophy on stage"
         width="1600" height="1067" loading="lazy" decoding="async">
    <figcaption>TensorForge 2026 — Champions</figcaption>
  </figure>
</li>
```

Set `width` and `height` to the file's real pixel size. Write `alt` text describing what is in the photo.

## 2. Fixed photo slots

| Slot (`data-slot`) | Save as | What it should show | Aspect ratio · minimum size | Required? |
|---|---|---|---|---|
| `headshot` | `assets/images/headshot.webp` (+ `headshot-360.webp`, 360 px wide) | Head-and-shoulders portrait, plain or softly blurred background, facing the camera. **Currently your old site's photo (501×621) — replace with a larger one.** If the size changes, update `width`/`height`/`srcset` on the hero `<img>` and `aspect-ratio` on `.hero-photo img` in `styles.css`. | 4:5 · 800×1000 | **Required** (grey placeholder if missing) |
| `vidocx` | `assets/images/vidocx.webp` | ViDocX in use at the Ceylon School for the Deaf and Blind (with permission), or a clear screenshot. | 3:2 · 1600×1067 | Optional |
| `denguesentinel` | `assets/images/denguesentinel.webp` | Dashboard screenshot (forecast or allocation view). | 16:10 · 1600×1000 | Optional |
| `atlas` | `assets/images/atlas.webp` | Screenshot, ideally the human approval step. | 16:10 · 1600×1000 | Optional |
| `safepassage` | `assets/images/safepassage.webp` | A checked job post with its red flags explained. | 16:10 · 1600×1000 | Optional |
| `veracity` | `assets/images/veracity.webp` | Agent loop or outreach results. | 16:10 · 1600×1000 | Optional |

Optional slots carry `hidden` until switched on, so the page never requests a missing file
(no 404s or console errors). After saving the file, delete `hidden` from that slot's
`<figure ... data-slot="NAME" ... hidden>` line and update its `alt` text.

## Previewing

Open the site with `?slots` on the URL (for example `http://localhost:8000/?slots`) to see every
empty slot as a grey labelled box and every empty album with three sample placeholders.

## Already done

| File | What it is |
|---|---|
| `assets/og-image.png` | 1200×630 share image (text only, set in the site's typefaces). |
| `assets/favicon.svg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png` | "DW" monogram icons. |
