# Archive 2026 — Alexander Chukashev (AlexSheff)

A personal, static-first archival monograph documenting **2026 only**: AI systems, open-source engineering, **Neuromicon**, **UUCP Film Fest**, published essays, whitepapers, R&D experiments, and civic work in Dumaguete City, Philippines.

Built for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30).

## Live Links

- **Archive 2026 (GitHub Pages):** https://alexsheff.github.io/Archive-2026/
- **Repository:** https://github.com/AlexSheff/Archive-2026
- **GitHub Profile:** https://github.com/AlexSheff
- **DEV.to Post Draft:** [`DEV_POST_2026.md`](./DEV_POST_2026.md)

### Verified 2026 Deployments on GitHub Pages

- **Neuromicon ArtMaze** (1,149-room WebXR / desktop gallery): https://alexsheff.github.io/Neuromicon-ArtMaze/
- **dumarescue** (Dumaguete Emergency Contacts PWA): https://alexsheff.github.io/dumarescue/

## What Is Inside

- **Overview** — 2026 editorial monograph, verified facts strip, maturity-stage portfolio chart (`35` cataloged 2026 records), UUCP Film Fest Season 2 → 3 comparison, cataloged 2026 works & whitepapers, and a local 2027 time-capsule note box (`localStorage`).
- **Catalog** — Searchable, filterable accession ledger across 6 tracks and 5 maturity stages (`Shipped`, `Active`, `Research & Architecture`, `Paused`, `Closed`) with an accessible detail drawer.
- **Timeline** — Jan–Dec 2026 matrix plotting only items with explicit 2026 months, while keeping ongoing/undated items in a separate ledger instead of guessing dates.
- **GitHub** — Live client-side fetch to `api.github.com/users/AlexSheff` filtered to **2026 activity by default** (no API keys, no backend), with an honest fallback snapshot when offline or rate-limited.
- **DEV Post** — Built-in submission studio for [`DEV_POST_2026.md`](./DEV_POST_2026.md) with live archive counts, editable demo/repo URLs, and a downloadable 1000×420 cover image (SVG / PNG).

## Data Integrity & 2026-Only Scope

- **Strict 2026 scope:** Prior-year (2025) counts are excluded. Where the source December 25, 2026 review grouped totals across 2025–2026 without per-item release dates (music albums, Medium essay series), that limitation is disclosed plainly instead of inventing 2026-only numbers.
- **No fabricated metrics:** No mock FPS, fake commit graphs, or invented star counts.
- **Static & privacy-first:** No backend, no API keys, no telemetry, and no external font CDNs (`Fraunces`, `Public Sans`, and `IBM Plex Mono` are bundled locally via `@fontsource`).

## Local Development & GitHub Pages Build

```bash
npm install
npm run build
```

Vite is configured with `base: './'` so the contents of `dist/` work cleanly on GitHub Pages subpaths (`/Archive-2026/`).

In GitHub repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The included `.github/workflows/deploy-pages.yml` builds and publishes `dist/` automatically on pushes to `main` (serving the repository root directly results in a blank page because browsers cannot run unbuilt `/src/main.tsx`).

## License

Content © 2026 Alexander Chukashev (AlexSheff / Alexander Tokarev / Neuromicon).
