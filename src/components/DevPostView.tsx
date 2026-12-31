import { useMemo, useState } from 'react';
import { Check, Copy, Download, ArrowUpRight } from 'lucide-react';
import { AUTHOR, STAGES } from '../data/archiveData';
import { buildDevPostMarkdown, getArchiveCounts } from '../data/devPostTemplate';

function buildCoverSvg(): string {
  const counts = getArchiveCounts();
  const segments = [
    { label: 'Shipped', count: counts.shipped, color: '#5ec293' },
    { label: 'Active', count: counts.active, color: '#7ba3f0' },
    { label: 'Architecture', count: counts.research, color: '#e2a957' },
    { label: 'Paused', count: counts.paused, color: '#9b9ea6' },
    { label: 'Closed', count: counts.closed, color: '#de7f7f' },
  ];

  const barX = 72;
  const barY = 304;
  const barW = 856;
  const barH = 18;
  let cursor = barX;

  const rects = segments
    .map((seg) => {
      const w = Math.max(8, Math.round((seg.count / counts.total) * barW));
      const out = `<rect x="${cursor}" y="${barY}" width="${w - 2}" height="${barH}" fill="${seg.color}" />`;
      cursor += w;
      return out;
    })
    .join('\n    ');

  const legend = segments
    .map((seg, idx) => {
      const lx = barX + idx * 172;
      return `
    <rect x="${lx}" y="340" width="10" height="10" fill="${seg.color}" />
    <text x="${lx + 18}" y="349" fill="#b4b7be" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13">${seg.label}: ${seg.count}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="420" viewBox="0 0 1000 420">
  <rect width="1000" height="420" fill="#0d0e10" />
  <rect x="28" y="28" width="944" height="364" fill="none" stroke="#262a31" stroke-width="1" />
  <text x="72" y="84" fill="#8b8f98" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13">DEV NEW YEAR CHALLENGE · ARCHIVE 2026 · DUMAGUETE CITY</text>
  <line x1="72" y1="104" x2="928" y2="104" stroke="#262a31" stroke-width="1" />
  <text x="72" y="176" fill="#ededeb" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="600">From Exploring Possibilities</text>
  <text x="72" y="232" fill="#ededeb" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="600">to Building My Own Systems</text>
  <text x="72" y="274" fill="#b4b7be" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="20">Alexander Chukashev (AlexSheff) · ${counts.total} documented initiatives audited honestly</text>
  ${rects}
  ${legend}
</svg>`;
}

export function DevPostView() {
  const [demoUrl, setDemoUrl] = useState(AUTHOR.siteUrl);
  const [repoUrl, setRepoUrl] = useState(AUTHOR.repoUrl);
  const [includePrizeNote, setIncludePrizeNote] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState('');

  const markdown = useMemo(
    () => buildDevPostMarkdown({ demoUrl, repoUrl, includePrizeNote }),
    [demoUrl, repoUrl, includePrizeNote],
  );

  const counts = getArchiveCounts();
  const coverSvg = useMemo(() => buildCoverSvg(), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setDownloadMessage('Clipboard blocked — use Download Markdown instead.');
      window.setTimeout(() => setDownloadMessage(''), 3000);
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DEV_POST_2026.md';
    a.click();
    URL.revokeObjectURL(url);
    setDownloadMessage('Saved DEV_POST_2026.md');
    window.setTimeout(() => setDownloadMessage(''), 2500);
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([coverSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'archive-2026-dev-cover.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const img = new Image();
    const svgBlob = new Blob([coverSvg], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 420;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'archive-2026-dev-cover.png';
        a.click();
        setDownloadMessage('Saved archive-2026-dev-cover.png (1000×420)');
        window.setTimeout(() => setDownloadMessage(''), 2500);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="pt-8 sm:pt-12 pb-20 space-y-10">
      <div className="pb-6 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Submission Draft · DEV New Year Challenge
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            DEV.to Post & Cover Studio
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-[15px] text-[var(--text-secondary)]">
            Ready-to-publish markdown formatted directly to the DEV New Year
            Challenge template, populated with live counts from this archive
            and a crisp 1000×420 typographic cover image.
          </p>
        </div>

        <a
          href={AUTHOR.challengeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          <span>Challenge page</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Cover Image Preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            Cover image (1000 × 420)
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PNG</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium hairline-all bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download SVG</span>
            </button>
          </div>
        </div>

        <div className="surface-card p-3 sm:p-4 overflow-hidden">
          <div className="w-full bg-[#0d0e10] border border-[#262a31] p-6 sm:p-10 text-[#ededeb]">
            <p className="font-mono text-[11px] sm:text-xs text-[#8b8f98] pb-3 border-b border-[#262a31]">
              DEV New Year Challenge · Archive 2026 · Dumaguete City
            </p>
            <p className="mt-5 font-serif text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              From Exploring Possibilities to Building My Own Systems
            </p>
            <p className="mt-3 font-serif italic text-sm sm:text-lg text-[#b4b7be]">
              {AUTHOR.fullName} ({AUTHOR.githubUser}) · {counts.total} documented
              initiatives audited honestly
            </p>

            <div className="mt-6 flex h-4 w-full overflow-hidden gap-0.5">
              {STAGES.map((stage) => {
                const c = counts[stage.id === 'research' ? 'research' : stage.id];
                const darkMap: Record<string, string> = {
                  shipped: '#5ec293',
                  active: '#7ba3f0',
                  research: '#e2a957',
                  paused: '#9b9ea6',
                  closed: '#de7f7f',
                };
                return (
                  <div
                    key={stage.id}
                    style={{
                      width: `${(c / counts.total) * 100}%`,
                      backgroundColor: darkMap[stage.id],
                    }}
                  />
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-[#b4b7be] tabular-nums">
              <span>Shipped: {counts.shipped}</span>
              <span>Active: {counts.active}</span>
              <span>Architecture: {counts.research}</span>
              <span>Paused: {counts.paused}</span>
              <span>Closed: {counts.closed}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Link Customizer + Copy Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 surface-card p-6 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            Fill final links
          </h2>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="dev-demo-url"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
              >
                Deployed demo URL
              </label>
              <input
                id="dev-demo-url"
                type="url"
                value={demoUrl}
                onChange={(event) => setDemoUrl(event.target.value)}
                placeholder="https://alexsheff.github.io/archive-2026/"
                className="w-full h-10 bg-[var(--bg-canvas)] hairline-all px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label
                htmlFor="dev-repo-url"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
              >
                Public repository URL
              </label>
              <input
                id="dev-repo-url"
                type="url"
                value={repoUrl}
                onChange={(event) => setRepoUrl(event.target.value)}
                placeholder="https://github.com/AlexSheff/archive-2026"
                className="w-full h-10 bg-[var(--bg-canvas)] hairline-all px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={includePrizeNote}
                onChange={(event) => setIncludePrizeNote(event.target.checked)}
                className="mt-0.5 accent-[var(--accent-primary)]"
              />
              <span>
                Include explicit Prize Categories note clarifying this is a pure
                static-first submission without Snowflake, Solana, or Google AI.
              </span>
            </label>
          </div>

          <div className="pt-4 hairline-t flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied markdown</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy markdown</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium hairline-all bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .md</span>
            </button>
          </div>

          {downloadMessage && (
            <p className="text-xs text-[var(--stage-shipped)] font-medium">
              {downloadMessage}
            </p>
          )}
        </div>

        {/* Raw Markdown Editor/Preview */}
        <div className="lg:col-span-8 surface-card overflow-hidden">
          <div className="px-5 py-3 hairline-b bg-[var(--bg-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span className="font-mono">DEV_POST_2026.md</span>
            <span className="font-mono tabular-nums">
              {markdown.split(/\s+/).filter(Boolean).length} words
            </span>
          </div>
          <pre className="p-5 sm:p-6 text-xs sm:text-[13px] leading-relaxed font-mono text-[var(--text-primary)] overflow-x-auto whitespace-pre-wrap break-words max-h-[640px] overflow-y-auto">
            {markdown}
          </pre>
        </div>
      </section>
    </div>
  );
}
