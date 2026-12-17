# DexLoop Project Website

Public project website and interactive 3D workbench for **DexLoop: A Scalable, Generalizable, Asynchronous Learning System for Real-World Robot Post-Training**.

- Live page: `https://dexmal.github.io/dexloop/`
- [Technical report on arXiv](https://arxiv.org/pdf/2612.29272)

## Repository Structure

- `site/` — Self-contained static website published directly to GitHub Pages (zero external CDN or runtime backend dependencies)
  - `site/index.html` — Scroll through the overview, system architecture and animated learning loop, then explore six experiments and the interactive 3D workbench.
  - `site/assets/` — Stylesheets, scripts, layered figure assets, real-robot rollout videos, technical report PDF, and downloadable benchmark CSVs / BibTeX (`site/assets/data/`)
  - `site/playground/` — Interactive 3D dual-arm workbench powered by Three.js with recorded real-world rollout playback (supports `?mode=video` fallback)
- `scripts/` — Local preview server (`serve.py`) and static site integrity checker (`check-site.mjs`)
- `docs/source-snapshot.json` — Verified metrics snapshot tied to the published PDF SHA-256

## Local Preview & Verification

Serve locally with Python 3:

```bash
python3 scripts/serve.py --host 0.0.0.0 --port 8793 --base /dexloop/
```

Run static consistency checks (Node 20+):

```bash
npm run check
```

## Public Data & Citation

Tables 3–7 aggregate results and BibTeX citation are provided in `site/assets/data/` (see [site/assets/data/README.md](site/assets/data/README.md)).
