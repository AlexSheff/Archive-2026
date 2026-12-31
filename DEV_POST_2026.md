*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)*

## What I Built

**Archive 2026** is a personal, static-first monograph covering **only what I worked on in 2026** across systems architecture, open-source AI research, media production, independent cinema, essays, and civic work in Dumaguete City, Philippines.

Most year-in-review sites read like highlight reels. When I reviewed my 2026 notes, what actually stood out was the tension between **the number of systems I designed** and **the number of finished products I shipped**. So I built the archive around honesty instead of hype.

Every one of the **35 cataloged 2026 records** carries an explicit maturity status:

- **8 Shipped & Deployed** — including the `icw-kv-quant` PyPI package, the 1,149-room WebXR gallery [Neuromicon ArtMaze](https://alexsheff.github.io/Neuromicon-ArtMaze/), the [dumarescue](https://alexsheff.github.io/dumarescue/) emergency contacts PWA, UUCP Film Fest Season 2 (114 films, 17h 10m), 2026 Neuromicon music releases, the 2026 Medium essay series (`@alex42ff`), the TGBI-TO 42nd International Summit, and local `izi.TRAVEL` audio guides.
- **7 Active & Ongoing** — including `EvoFusion`, `Neuromicon-Studio`, my local autonomous AI stack (Hermes Agent + WSL2 + Docker + GGUF), UUCP Film Fest Season 3 (175 films from 38 countries), Rotary service, and ESP32 LoRa mesh experiments.
- **13 Research & Architecture** — hypotheses and specs not yet validated or deployed, such as the Obsidian Local LLM Pipeline, `WIE-2` (Gabor wave packets), `ProjectOS`, `MIDDLE`, `Protocol 1149`, `Silicon Printer`, and three 2026 whitepapers.
- **5 Paused / Merged / Background** — initiatives explicitly deferred or folded into `Neuromicon` (`TrustNet`, `World United`, `Re-quest`, `Data-wallet & 4Boon`, plus early named concepts).
- **2 Closed & Archived** — `UMKA / Waste2Energy` (archived March 2026) and `Good Project`.

The archive also includes a **2027 Time Capsule** with four concrete priorities for next year and a local browser scratchpad (`localStorage`) so I can leave dated notes to revisit next December.

Where my source review combined totals across 2025 and 2026 without per-item dates (for example, the combined 12+ Neuromicon album count or exact essay dates), I omitted the prior-year count rather than guessing a 2026-only figure.

## Demo

Live archive (GitHub Pages): [https://alexsheff.github.io/archive-2026/](https://alexsheff.github.io/archive-2026/)

Key views inside the archive:
- **Overview** — 2026 editorial essay, verified facts strip, maturity audit chart, UUCP Film Fest Season 2 → 3 comparison, cataloged 2026 works & whitepapers index, and 2027 commitments.
- **Catalog** — full searchable and filterable ledger across all 6 tracks and 5 maturity stages with an accession detail drawer.
- **Timeline** — Jan–Dec 2026 matrix showing only explicitly dated entries, separating ongoing/undated items honestly rather than inventing months.
- **GitHub** — live client-side fetch against `api.github.com/users/AlexSheff` (filtered to **2026 activity by default**) with a clean fallback snapshot when offline or rate-limited.
- **DEV Post** — built-in export studio for this write-up and a generated 1000×420 cover image (SVG/PNG).

_[Attach 2–3 screenshots or a short screen recording here before publishing.]_

## Code

Repository: [https://github.com/AlexSheff/archive-2026](https://github.com/AlexSheff/archive-2026) · Profile: [https://github.com/AlexSheff](https://github.com/AlexSheff)

Selected 2026 open-source repositories and live GitHub Pages deployments referenced in this archive:
- `Neuromicon-ArtMaze` — 1,149-room WebXR / desktop virtual gallery ([live on GitHub Pages](https://alexsheff.github.io/Neuromicon-ArtMaze/))
- `dumarescue` — Dumaguete Emergency Contacts PWA ([live on GitHub Pages](https://alexsheff.github.io/dumarescue/))
- `EvoFusion` / `EvoActiv` / `EvoLoss` — evolutionary activation & loss discovery
- `icw-kv-quant` — INT8 KV-cache quantization utility for Hugging Face transformers
- `NeurOS` (Rust) & `MirrorNet` (Python)
- `Neuromicon-Studio` — local-first browser audio-visual editor
- `1149` — ethical verification & systems ideas hub

## How I Built It

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, and `lucide-react`.
- **Zero-CDN typography:** Bundled `Fraunces`, `Public Sans`, and `IBM Plex Mono` locally via `@fontsource` so the site loads with no external font requests.
- **Strict 2026 scope & zero fabricated data:** Every count in the UI and charts is derived directly from the typed archive array (`src/data/archiveData.ts`) transcribed from my December 25, 2026 Year-in-Review document.
- **Honest GitHub integration:** The GitHub tab calls the public REST endpoints directly from the visitor's browser without API keys or a backend, defaulting to repositories pushed in **2026**. When the browser is offline or rate-limited, it says so plainly and displays only verified static repository descriptions — no fake star counts or mock commit heatmaps.
- **Design & accessibility:** Built as an editorial archival monograph with light paper and obsidian dark themes, tabular numerals, reduced-motion support (respecting `prefers-reduced-motion` plus a manual toggle), keyboard-accessible drawers (`ESC` to close), and zero pill clutter or decorative telemetry.
- **No backend, no trackers:** Everything runs statically on GitHub Pages with relative asset paths (`base: './'`). Personal 2027 notes and theme preferences stay strictly in `localStorage`.

What I'm taking into 2027 from building this: architecture and concepts matter, but they never replace a shipped product, a reproducible experiment, or sustainable income. Putting the unshipped items right next to the shipped ones made that lesson impossible to ignore.

---

*Compiled by Alexander Chukashev (AlexSheff / Alexander Tokarev / Neuromicon) · Dumaguete City, Philippines.*
