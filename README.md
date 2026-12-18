# LaDrive project page

Static project page for **LaDrive: End-to-End Driving Can Be Simpler Than You Think with World-Action Models**.
Plain HTML/CSS/JS (no build step), served by GitHub Pages from `index.html`.

```
index.html               page
static/css/style.css     styles
static/js/main.js        demo players, charts, lightbox (demo lists are at the top of this file)
static/images/           figures, posters, favicon, social preview
static/videos/hero/      background clips (camera-only crops)
static/videos/demo/      closed-loop demos per benchmark
static/videos/hugsim/    HUGSIM side-by-side clips (LaDrive vs WA-JEPA)
```

Placeholders to fill before release (search for `TODO` in `index.html`): arXiv link, code repository, Hugging Face model links, BibTeX arXiv id.

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
