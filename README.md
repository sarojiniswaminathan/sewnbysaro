# Sewn by Saro — website

Static site, no build step: `index.html` (about + story), `shop.html`, `custom.html`.

## Host on GitHub Pages
1. Upload everything in this folder to a repo (keep `assets/` next to the html files).
2. Settings → Pages → Deploy from branch → `main` / root.

## Things to edit
- `assets/js/common.js`, block marked EDIT ME: prices (placeholder ₹1,299), bra bands and cups, photos per colour, marigold fabric/care.
- `index.html`: the "hi, i'm saro" story text (marked EDIT ME) is placeholder copy.
- Custom form: by default it copies the brief and opens an Instagram DM. To receive briefs + inspo photos by email, create a free Formspree form and paste its URL into `formEndpoint` in `common.js`.

## Stitching videos (home page)
Add `stitch-1.mp4`, `stitch-2.mp4`, `stitch-3.mp4` to `assets/video/` (see the note in that folder).

## If something looks missing after you upload
Upload EVERY file from the zip (not just a few), then hard-refresh (Ctrl/Cmd + Shift + R). The site shows a red banner if some files are out of date.
