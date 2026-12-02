# Photos

Where photos go on the site and how to add them.
Use real photos or real screenshots only — no stock or AI-generated images.

**Easiest way:** drop originals into `photos-inbox/<album>/` (git-ignored) with a file name or a
`notes.txt` saying what each one shows, and ask Claude to add them. The steps below are for doing it by hand.

## 1. Photo albums (Photos section)

Four albums, each a centred gallery: the current photo sits in the middle and slowly pans out,
while its neighbours peek in at the sides, smaller and dimmed (click one to bring it to the
centre). Photos have no visible captions, only alt text. An album with no photos is hidden; the
whole Photos section and its nav link stay hidden until at least one album has a photo. With two
or more photos an album gets previous/next buttons, a counter, and a slow slideshow (6 s per
photo) that pauses on hover, focus or interaction. Motion is turned off for visitors who prefer
reduced motion.

| Album (`data-album`) | Folder for files | Suggested count | What to include |
|---|---|---|---|
| `competitions` | `assets/images/competitions/` | 4–8 | Award moments: TensorForge 2026, AI Challenge Sri Lanka 2026, CodeSplash 2026, Gen AI Hackathon 2026, Tourism Startup 2026, Code With WIE, Innov8x, Rootcode, Codefest |
| `research` | `assets/images/research/` | 2–4 | Presenting at ICCUBEA 2026, ICDS 2025, YSCMR 2026 or KDU IRC; poster or certificate |
| `leadership` | `assets/images/leadership/` | 3–5 | IEEE Computer Society KDU events you led as Chairperson; IEEE SB and BCS events |
| `work` | `assets/images/work/` | 2–4 | Choreo Labs (WSO2) team or office, release screenshots, ClapTac |

**Size:** landscape 3:2 works best, at least 1600 px wide, saved as `.webp` (quality ~80).
Landscape photos are cropped to 3:2 to keep the gallery steady. Portrait photos and screenshots
take `class="contain"` so they are shown whole on a neutral background instead of cropped.

**To add a photo,** save the file, then paste this into the album's `<ul class="album-track">` in
`index.html` (photos show in the order listed):

```html
<li><div class="frame"><img src="assets/images/competitions/new-photo.webp" alt="What the photo shows" width="1600" height="1067" loading="lazy" decoding="async"></div></li>
```

Set `width` and `height` to the file's real pixel size. Write `alt` text describing what is in the photo.

**Current photos:** most album photos are 900 px wide (the size they arrived at), so they look a
little soft on high-density screens. Replacing them with larger originals under the same file
names improves this; update `width`/`height` to match.

## 2. Fixed photo slots

| Slot (`data-slot`) | Save as | What it should show | Aspect ratio · minimum size | Required? |
|---|---|---|---|---|
| `headshot` | `assets/images/headshot.webp` | Formal portrait on a white background (filled, 385×481). A larger version (800×1000) would look sharper on high-density screens; update `width`/`height` on the hero `<img>` if you replace it. | 4:5 · 800×1000 | **Required** (grey placeholder if missing) |
| — | `assets/images/portrait-blazer.webp` | Portrait in blazer and tie, beside Leadership & debating (filled). | 4:5 | Filled |
| — | `assets/images/portrait-casual.webp` | Relaxed portrait at a café, beside Contact (filled). | 4:5 | Filled |
| `vidocx` | `assets/images/vidocx.webp` | ViDocX in use at a school (filled). | 4:3 | Filled |
| `denguesentinel` | `assets/images/denguesentinel.webp` | Public portal national overview, from the repo README demo (filled). | 16:10 | Filled |
| `atlas` | `assets/images/atlas.webp` | Human approval screen, from the repo README demo (filled). | 16:10 | Filled |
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
