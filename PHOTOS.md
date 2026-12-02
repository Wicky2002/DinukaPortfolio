# Photos

Every photo slot on the site, where to save the file, and what it should show.
Use real photos or real screenshots only — no stock or AI-generated images.

## How slots work

- **Format:** save as `.webp` (quality around 80). If you have a JPG or PNG, convert it, for example
  with [Squoosh](https://squoosh.app) or `cwebp -q 80 input.jpg -o output.webp`.
- **Optional slots are hidden until you switch them on.** After saving the file, open `index.html`,
  find the `<figure ... data-slot="NAME" ... hidden>` line for that slot and delete the word `hidden`.
  This keeps the page from requesting files that don't exist (no 404s, no console errors).
- **Update the alt text** on the `<img>` inside the figure so it describes what your photo actually shows.
- **Preview every slot:** open the site with `?slots` on the end of the URL
  (for example `http://localhost:8000/?slots`). Each empty slot appears as a grey box with its label.
- If a photo has a different aspect ratio than listed, update the `width` and `height` attributes on
  its `<img>` to the photo's real pixel size so the layout does not shift while it loads.

## Slots

| Slot (`data-slot`) | Save as | What it should show | Aspect ratio · minimum size | Required? |
|---|---|---|---|---|
| `headshot` | `assets/images/headshot.webp` | Professional head-and-shoulders portrait, plain or softly blurred background, facing the camera. **Currently filled with your old site's photo (501×621, below the recommended size) — replace with a larger one.** If you change the size, update `width`/`height` on the hero `<img>` and `aspect-ratio` on `.hero-photo img` in `styles.css`. | 4:5 · 800×1000 | **Required** (shows a grey placeholder if the file is missing) |
| `choreo-labs` | `assets/images/choreo-labs.webp` | Internship at Choreo Labs (WSO2): you with the Integration Team, at the office, or a screenshot of the asyncapi-tools GA release / webhook packages on the WSO2 Integrator store. | 3:2 · 1600×1067 | Optional |
| `vidocx` | `assets/images/vidocx.webp` | ViDocX in use at the Ceylon School for the Deaf and Blind (with permission from the school and students), or a clear screenshot of the system. | 3:2 · 1600×1067 | Optional |
| `denguesentinel` | `assets/images/denguesentinel.webp` | DengueSentinel dashboard screenshot (forecast or allocation view). | 16:10 · 1600×1000 | Optional |
| `atlas` | `assets/images/atlas.webp` | ATLAS screenshot — ideally the human approval step. | 16:10 · 1600×1000 | Optional |
| `safepassage` | `assets/images/safepassage.webp` | SafePassage LK screenshot showing a checked job post and its red flags. | 16:10 · 1600×1000 | Optional |
| `veracity` | `assets/images/veracity.webp` | Veracity screenshot (agent loop or outreach results). | 16:10 · 1600×1000 | Optional |
| `research` | `assets/images/research.webp` | You presenting a paper (ICCUBEA 2026, ICDS 2025, YSCMR or KDU IRC). | 3:2 · 1600×1067 | Optional |
| `award-tensorforge` | `assets/images/award-tensorforge.webp` | TensorForge 2026 — team receiving the championship. | 3:2 · 1600×1067 | Optional |
| `award-ai-challenge` | `assets/images/award-ai-challenge.webp` | AI Challenge Sri Lanka 2026 — Impact Excellence Award (DengueSentinel). | 3:2 · 1600×1067 | Optional |
| `award-codesplash` | `assets/images/award-codesplash.webp` | CodeSplash Agentic AI Hackathon 2026 — championship. | 3:2 · 1600×1067 | Optional |
| `award-genai` | `assets/images/award-genai.webp` | Gen AI Hackathon 2026 — runner-up (Veracity). | 3:2 · 1600×1067 | Optional |
| `ieee-cs` | `assets/images/ieee-cs.webp` | IEEE Computer Society Student Branch Chapter, KDU — an event you led as Chairperson. | 3:2 · 1600×1067 | Optional |
| `debating` | `assets/images/debating.webp` | Debating — coaching the D. S. Senanayake College team, or a tournament photo. | 3:2 · 1600×1067 | Optional |

The award photos and the IEEE/debating photos sit in small two-column galleries. A gallery only
appears once at least one of its photos is switched on, so the layout looks finished with none,
one, or all of them filled.

## Already done

| File | What it is |
|---|---|
| `assets/og-image.png` | 1200×630 share image (text only, set in the site's typefaces). Used for Open Graph and Twitter cards. |
| `assets/favicon.svg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png` | "DW" monogram icons. |
