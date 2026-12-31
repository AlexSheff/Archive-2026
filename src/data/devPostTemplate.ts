import { ARCHIVE_ENTRIES, AUTHOR, UUCP_COMPARISON } from './archiveData';

export interface DevPostOptions {
  demoUrl: string;
  repoUrl: string;
  includePrizeNote: boolean;
}

export function getArchiveCounts() {
  return {
    total: ARCHIVE_ENTRIES.length,
    shipped: ARCHIVE_ENTRIES.filter((e) => e.stage === 'shipped').length,
    active: ARCHIVE_ENTRIES.filter((e) => e.stage === 'active').length,
    research: ARCHIVE_ENTRIES.filter((e) => e.stage === 'research').length,
    paused: ARCHIVE_ENTRIES.filter((e) => e.stage === 'paused').length,
    closed: ARCHIVE_ENTRIES.filter((e) => e.stage === 'closed').length,
  };
}

export function buildDevPostMarkdown(options: DevPostOptions): string {
  const counts = getArchiveCounts();
  const demoLine = options.demoUrl.trim()
    ? `Live archive: [${options.demoUrl.trim()}](${options.demoUrl.trim()})`
    : 'Live archive: _[Add your deployed URL here before publishing]_';
  const repoLine = options.repoUrl.trim()
    ? `Repository: [${options.repoUrl.trim()}](${options.repoUrl.trim()})`
    : `GitHub profile: [${AUTHOR.githubUrl}](${AUTHOR.githubUrl}) — _[Add the public archive repo link before publishing]_`;

  const prizeSection = options.includePrizeNote
    ? `\n## Prize Categories\n\nI am not submitting to a specific partner prize category (Snowflake, Solana, or Google AI). This project is intentionally static-first with zero backend, zero API keys, and zero external runtime dependencies.\n`
    : '';

  return `*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](${AUTHOR.challengeUrl})*

## What I Built

**Archive 2026** is a personal, static-first monograph covering my year across systems architecture, open-source AI research, media production, independent cinema, essays, and civic work in Dumaguete City, Philippines.

Most year-in-review sites read like highlight reels. When I reviewed my 2026 notes, what actually stood out was the tension between **the number of systems I designed** and **the number of finished products I shipped**. So I built the archive around honesty instead of hype.

Every one of the **${counts.total} cataloged records** carries an explicit maturity status:

- **${counts.shipped} Shipped & Deployed** — including the \`icw-kv-quant\` PyPI package, the 1,149-room WebXR gallery [Neuromicon ArtMaze](https://alexsheff.github.io/Neuromicon-ArtMaze/), the [dumarescue](https://alexsheff.github.io/dumarescue/) emergency contacts PWA, UUCP Film Fest Season 2 (${UUCP_COMPARISON.season2.films} films, ${UUCP_COMPARISON.season2.runtimeDisplay}), 12+ released albums (2025–2026), 9 named Medium essays, the TGBI-TO 42nd International Summit, and local \`izi.TRAVEL\` audio guides.
- **${counts.active} Active & Ongoing** — including \`EvoFusion\`, \`Neuromicon-Studio\`, my local autonomous AI stack (Hermes Agent + WSL2 + Docker + GGUF), UUCP Film Fest Season 3 (${UUCP_COMPARISON.season3.films} films from 38 countries), Rotary service, and ESP32 LoRa mesh experiments.
- **${counts.research} Research & Architecture** — hypotheses and specs not yet validated or deployed, such as the Obsidian Local LLM Pipeline, \`WIE-2\` (Gabor wave packets), \`ProjectOS\`, \`MIDDLE\`, \`Protocol 1149\`, \`Silicon Printer\`, and three 2026 whitepapers.
- **${counts.paused} Paused / Merged / Background** — initiatives explicitly deferred or folded into \`Neuromicon\` (\`TrustNet\`, \`World United\`, \`Re-quest\`, \`Data-wallet & 4Boon\`, plus early named concepts).
- **${counts.closed} Closed & Archived** — \`UMKA / Waste2Energy\` (archived March 2026) and \`Good Project\`.

The archive also includes a **2027 Time Capsule** with four concrete priorities for next year and a local browser scratchpad (\`localStorage\`) so I can leave dated notes to revisit next December.

## Demo

${demoLine}

Key views inside the archive:
- **Overview** — editorial essay, verified facts strip, maturity audit chart, UUCP Film Fest Season 2 → 3 comparison, discography/essays/whitepapers index, and 2027 commitments.
- **Catalog** — full searchable and filterable ledger across all 6 tracks and 5 maturity stages with an accession detail drawer.
- **Timeline** — Jan–Dec 2026 matrix showing only explicitly dated entries, separating ongoing/undated items honestly rather than inventing months.
- **GitHub** — live client-side fetch against \`api.github.com/users/AlexSheff\` with a clean fallback snapshot when offline or rate-limited.
- **DEV Post** — built-in export studio for this write-up and a generated 1000×420 cover image (SVG/PNG).

_[Attach 2–3 screenshots or a short screen recording here before publishing.]_

## Code

${repoLine}

Selected open-source repositories referenced in this archive:
- \`Neuromicon-ArtMaze\` — 1,149-room WebXR / desktop virtual gallery
- \`dumarescue\` — Dumaguete Emergency Contacts PWA
- \`EvoFusion\` / \`EvoActiv\` / \`EvoLoss\` — evolutionary activation & loss discovery
- \`icw-kv-quant\` — INT8 KV-cache quantization utility for Hugging Face transformers
- \`NeurOS\` (Rust) & \`MirrorNet\` (Python)
- \`Neuromicon-Studio\` — local-first browser audio-visual editor
- \`1149\` — ethical verification & systems ideas hub

## How I Built It

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, and \`lucide-react\`.
- **Zero-CDN typography:** Bundled \`Fraunces\`, \`Public Sans\`, and \`IBM Plex Mono\` locally via \`@fontsource\` so the site loads with no external font requests.
- **Zero fabricated data:** Every count in the UI and charts is derived directly from the typed archive array (\`src/data/archiveData.ts\`) transcribed from my December 25, 2026 Year-in-Review document.
- **Honest GitHub integration:** The GitHub tab calls the public REST endpoints directly from the visitor's browser without API keys or a backend. When the browser is offline or rate-limited, it says so plainly and displays only verified static repository descriptions — no fake star counts or mock commit heatmaps.
- **Design & accessibility:** Built as an editorial archival monograph with light paper and obsidian dark themes, tabular numerals, reduced-motion support (respecting \`prefers-reduced-motion\` plus a manual toggle), keyboard-accessible drawers (\`ESC\` to close), and zero pill clutter or decorative telemetry.
- **No backend, no trackers:** Everything runs statically in the browser. Personal 2027 notes and theme preferences stay strictly in \`localStorage\`.

What I'm taking into 2027 from building this: architecture and concepts matter, but they never replace a shipped product, a reproducible experiment, or sustainable income. Putting the unshipped items right next to the shipped ones made that lesson impossible to ignore.
${prizeSection}
---

*Compiled by Alexander Chukashev (AlexSheff / Alexander Tokarev / Neuromicon) · Dumaguete City, Philippines.*
`;
}
