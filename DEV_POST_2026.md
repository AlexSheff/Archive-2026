*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)*

## What I Built

**Archive 2026** is a personal, static-first monograph covering **only verified 2026 work** across systems architecture, open-source AI research, media production, independent cinema, essays, and civic work in Dumaguete City, Philippines.

Most year-in-review sites read like highlight reels. When I reviewed my 2026 notes, what actually stood out was the tension between **the number of systems I designed** and **the number of finished products I shipped**. So I built the archive around honesty instead of hype.

Every one of the **34 cataloged 2026 records** carries an explicit maturity status:

- **8 Shipped & Deployed** — including the 25-room WebXR gallery [Neuromicon ArtMaze](https://alexsheff.github.io/Neuromicon-ArtMaze/), the [dumarescue](https://alexsheff.github.io/dumarescue/) emergency contacts PWA, UUCP Film Fest Season 2 (114 films, 17h 10m), 2026 Neuromicon music releases, the 2026 Medium essay series (`@alex42ff`), the TGBI-TO 42nd International Summit, and Unity Point Dumaguete local work.
- **7 Active & Ongoing** — including [`Neuromicon-Studio`](https://github.com/AlexSheff/Neuromicon-Studio), my local autonomous AI stack (Hermes Agent + WSL2 + Docker + GGUF), UUCP Film Fest Season 3 (175 films from 38 countries), Rotary service, and ESP32 LoRa mesh experiments.
- **13 Research & Architecture** — hypotheses and specs not yet validated or deployed, such as [`Obsidian-Local-LLM-Pipeline`](https://github.com/AlexSheff/Obsidian-Local-LLM-Pipeline), `WIE-2` (Gabor wave packets), `ProjectOS`, `MIDDLE`, [`1149`](https://github.com/AlexSheff/1149), `Silicon Printer`, and three 2026 whitepapers.
- **5 Paused / Merged / Background** — initiatives explicitly deferred or folded into `Neuromicon` (`TrustNet`, `World United`, `Re-quest`, `Data-wallet & 4Boon`, plus early named concepts).
- **1 Closed & Archived** — `Good Project`.

The archive also includes a **2027 Time Capsule** with four concrete priorities for next year and a local browser scratchpad (`localStorage`) so I can leave dated notes to revisit next December.

All pre-2026 totals and unrelated earlier initiatives have been excluded.

## Demo

Live archive (GitHub Pages): [https://alexsheff.github.io/Archive-2026/](https://alexsheff.github.io/Archive-2026/)

Key views inside the archive:
- **Overview** — 2026 editorial essay, verified facts strip, maturity audit chart, UUCP Film Fest Season 2 → 3 comparison, cataloged 2026 works & whitepapers index, and 2027 commitments.
- **Catalog** — full searchable and filterable ledger across all 6 tracks and 5 maturity stages with an accession detail drawer.
- **Timeline** — Jan–Dec 2026 matrix showing only explicitly dated entries, separating ongoing/undated items honestly rather than inventing months.
- **GitHub** — live client-side fetch against `api.github.com/users/AlexSheff` (filtered to **2026 activity by default**) with a clean fallback snapshot when offline or rate-limited.
- **DEV Post** — built-in export studio for this write-up and a generated 1000×420 cover image (SVG/PNG).

_[Attach 2–3 screenshots or a short screen recording here before publishing.]_

## Code

Archive repository: [https://github.com/AlexSheff/Archive-2026](https://github.com/AlexSheff/Archive-2026) · Profile: [https://github.com/AlexSheff](https://github.com/AlexSheff)

### Verified Public 2026 Repositories & Live Sites

- **Archive 2026** — [GitHub](https://github.com/AlexSheff/Archive-2026) · [Live site](https://alexsheff.github.io/Archive-2026/)
- **Neuromicon ArtMaze** — [GitHub](https://github.com/AlexSheff/Neuromicon-ArtMaze) · [Live site](https://alexsheff.github.io/Neuromicon-ArtMaze/)
- **DumaRescue** — [GitHub](https://github.com/AlexSheff/dumarescue) · [Live site](https://alexsheff.github.io/dumarescue/)
- **Neuromicon Studio** — [GitHub](https://github.com/AlexSheff/Neuromicon-Studio)
- **Obsidian Local LLM Pipeline** — [GitHub](https://github.com/AlexSheff/Obsidian-Local-LLM-Pipeline)
- **1149** — [GitHub](https://github.com/AlexSheff/1149)
- **EvoFusion** — [GitHub](https://github.com/AlexSheff/EvoFusion)

### Neuromicon ArtMaze

Neuromicon ArtMaze explores a different approach to digital art presentation: a navigable virtual environment rather than a conventional website or gallery grid. The project ships **25 built rooms** in WebXR and desktop while developing a broader gallery concept organized around **1,149 interconnected rooms** and artistic spaces.

### DumaRescue

DumaRescue addresses a practical local problem: making emergency contacts and useful assistance information accessible to people in Dumaguete using lightweight web technology.

### Neuromicon OPUS

Neuromicon OPUS is an ongoing book and digital publication project exploring systems thinking, human perception, technology, and the changing relationship between people and the world around them, in English and Russian. The manuscript remains a work in progress.

### Engineering and AI Research (2026)

- **[Neuromicon Studio](https://github.com/AlexSheff/Neuromicon-Studio)** — a browser-based audio-visual editor exploring local-first media production and real-time visual processing.
- **[Obsidian Local LLM Pipeline](https://github.com/AlexSheff/Obsidian-Local-LLM-Pipeline)** — an offline, privacy-first approach to local AI-assisted knowledge management and semantic organization.
- **[1149](https://github.com/AlexSheff/1149)** — a developing ideas and research hub for ethical verification and systems-oriented concepts.
- **ProjectOS** — an offline-capable project management architecture connecting tasks, resources, finances, and contacts.
- **Easy_transcribe** — a local audio and video transcription application with speaker diarization and Markdown export.

I also configured a local autonomous AI environment using **Hermes Agent**, **WSL2**, **Docker**, and **GGUF** models to explore practical local inference and agent workflows without depending on external services.

These projects have different maturity levels. Some have working implementations; others are still evolving. I consider that distinction important.

### Research Beyond Conventional Software

- **Wave Geometry Lab (WIE-2)** — explores whether wave superposition and Gabor wave packets can provide an alternative mathematical representation of three-dimensional geometry.
- **MIDDLE** — a universal matchmaking and transaction platform concept connecting supply and demand through verification, matching criteria, negotiation, and commission mechanisms across participant models from P2P to B2B.
- **Silicon Printer** — a theoretical approach to material fabrication. It remains a concept, not a physical prototype.
- **Whitepapers & Architecture** — Living Reservoirs Network, Restore Project, and the PROVION protocol.

I do not present these as deployed systems. They are research directions and architectural work whose value still needs to be tested.

### Technology and Community Are Not Separate Worlds

My work in 2026 was not limited to software repositories. I continued working with the **UUCP Film Fest** in Dumaguete: Season 2 took place from February 23 to March 1, featuring **114 films** and **17 hours 10 minutes** of screenings. Preparation for Season 3 continued during the year, with **175 films from 38 countries** and almost **30 hours of cinema** represented in the submissions.

## How I Built It

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, and `lucide-react`.
- **Zero-CDN typography:** Bundled `Fraunces`, `Public Sans`, and `IBM Plex Mono` locally via `@fontsource` so the site loads with no external font requests.
- **Strict 2026 scope & zero fabricated data:** Every count in the UI and charts is derived directly from the typed archive array (`src/data/archiveData.ts`) transcribed from my December 25, 2026 Year-in-Review document.
- **Honest GitHub integration:** The GitHub tab calls the public REST endpoints directly from the visitor's browser without API keys or a backend, defaulting to repositories pushed in **2026**. When the browser is offline or rate-limited, it says so plainly and displays only verified static repository descriptions — no fake star counts or mock commit heatmaps.
- **Design & accessibility:** Built as an editorial archival monograph with light paper and obsidian dark themes, tabular numerals, reduced-motion support (respecting `prefers-reduced-motion` plus a manual toggle), keyboard-accessible drawers (`ESC` to close), and zero pill clutter or decorative telemetry.
- **No backend, no trackers:** Everything runs statically on GitHub Pages with relative asset paths (`base: './'`). Personal 2027 notes and theme preferences stay strictly in `localStorage`.

What I'm taking into 2027 from building this: architecture and concepts matter, but they never replace a shipped product, a reproducible experiment, or sustainable income. Putting the unshipped items right next to the shipped ones made that lesson impossible to ignore.

---

## Prize Categories

No specific Snowflake, Solana, or Google AI prize category is claimed in this submission.
