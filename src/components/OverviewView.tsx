import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, Trash2 } from 'lucide-react';
import {
  ARCHIVE_ENTRIES,
  AUTHOR,
  ArchiveEntry,
  MaturityStage,
  NAMED_ALBUMS,
  NAMED_ESSAYS,
  PRIORITIES_2027,
  STAGES,
  TRACKS,
  UUCP_COMPARISON,
  WHITEPAPERS_2026,
} from '../data/archiveData';

interface CapsuleNote {
  id: string;
  date: string;
  text: string;
}

const CAPSULE_STORAGE_KEY = 'archive_2026_capsule_notes';

interface OverviewViewProps {
  onSelectEntry: (entry: ArchiveEntry) => void;
  onNavigate: (view: 'catalog' | 'timeline' | 'github' | 'devpost', stage?: MaturityStage | 'all') => void;
}

export function OverviewView({ onSelectEntry, onNavigate }: OverviewViewProps) {
  const [activeStage, setActiveStage] = useState<MaturityStage>('shipped');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState<CapsuleNote[]>(() => {
    try {
      const raw = localStorage.getItem(CAPSULE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      return Array.isArray(parsed) ? (parsed as CapsuleNote[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [notes]);

  const totalEntries = ARCHIVE_ENTRIES.length;
  const stageCounts = STAGES.map((stage) => ({
    ...stage,
    count: ARCHIVE_ENTRIES.filter((item) => item.stage === stage.id).length,
  }));

  const selectedStageMeta = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];
  const stageEntries = ARCHIVE_ENTRIES.filter((item) => item.stage === activeStage);

  const handleAddNote = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    const entry: CapsuleNote = {
      id: `${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      text: trimmed,
    };
    setNotes((prev) => [entry, ...prev]);
    setNoteInput('');
  };

  const handleRemoveNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Editorial Hero Split */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                Annual Monograph · {AUTHOR.compiledDate} · Dumaguete City
              </p>
              <h1 className="mt-5 font-serif font-optical text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]">
                From exploring possibilities to building my own systems.
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[var(--text-secondary)]">
                A personal, unvarnished 2026 archive by{' '}
                <span className="text-[var(--text-primary)] font-medium">
                  {AUTHOR.fullName}
                </span>{' '}
                ({AUTHOR.githubUser} / {AUTHOR.artistName}). Across AI research,
                open-source code, a 1,149-room WebXR gallery, independent cinema,
                music, and essays, one lesson defined the year: keeping unshipped
                ideas visible right beside what actually shipped.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('catalog', 'all')}
                className="inline-flex items-center gap-2 bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore catalog</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('timeline')}
                className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inspect 2026 timeline
              </button>
            </div>
          </div>

          {/* Right Archival Plate — 100% real maturity distribution */}
          <div className="lg:col-span-5 surface-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-3 hairline-b">
                <span className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Plate I. Portfolio Reality
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  n = {totalEntries}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Every named project, tool, event, paper, and archived initiative
                recorded in the December 25, 2026 review — grouped strictly by
                actual state.
              </p>

              {/* Stacked Horizontal Bar */}
              <div
                className="mt-6 flex h-7 w-full overflow-hidden bg-[var(--bg-subtle)]"
                role="img"
                aria-label="Distribution of the 35 cataloged 2026 initiatives by actual maturity stage"
              >
                {stageCounts.map((stage) => {
                  const pct = (stage.count / totalEntries) * 100;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      title={`${stage.label}: ${stage.count} (${Math.round(pct)}%)`}
                      aria-label={`${stage.label}: ${stage.count} records`}
                      style={{
                        width: `${pct}%`,
                        backgroundColor: stage.cssVar,
                      }}
                      className="h-full border-r border-[var(--bg-surface)] last:border-r-0 transition-opacity hover:opacity-80 cursor-pointer"
                    />
                  );
                })}
              </div>

              <dl className="mt-5 divide-y divide-[var(--border-hairline)] text-sm">
                {stageCounts.map((stage) => {
                  const pct = Math.round((stage.count / totalEntries) * 100);
                  const isActive = stage.id === activeStage;
                  return (
                    <div
                      key={stage.id}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <dt className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0"
                          style={{ backgroundColor: stage.cssVar }}
                        />
                        <button
                          type="button"
                          onClick={() => setActiveStage(stage.id)}
                          className={`text-left truncate cursor-pointer transition-colors ${
                            isActive
                              ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {stage.label}
                        </button>
                      </dt>
                      <dd className="font-mono text-xs tabular-nums text-[var(--text-primary)] shrink-0">
                        {stage.count} · {pct}%
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <p className="mt-5 pt-3 hairline-t font-mono text-[11px] text-[var(--text-muted)]">
              Select a stage to inspect records below · Source: 2026 Review doc
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Verified Facts Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 hairline-t hairline-b">
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
              {totalEntries}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Cataloged initiatives across 6 tracks
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
              1,149
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              WebXR rooms in Neuromicon ArtMaze
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
              114 → 175
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              UUCP Film Fest selections (S2 to S3)
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
              {stageCounts.find((s) => s.id === 'shipped')?.count ?? 0}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Shipped & deployed records in 2026
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetric Reading Letter (70/30) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-8 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            01. Opening Note
          </h2>
          <p className="drop-cap max-w-prose text-[16px] leading-[1.75] text-[var(--text-primary)]">
            2026 was a year of intensive research, architectural design, and
            systems assembly across parallel tracks: artificial intelligence,
            open-source engineering, a large-scale independent film festival,
            music production, philosophical essays, and international community
            coordination. Beneath all those projects, one thread slowly emerged:
            learning how to turn ideas, knowledge, connections, and resources
            into working systems that hold up in practice.
          </p>
          <p className="max-w-prose text-[16px] leading-[1.75] text-[var(--text-secondary)]">
            Just as clearly, the year exposed a recurring gap between the number
            of concepts designed and the number of finished products shipped.
            Some work crossed the finish line into public packages, deployed
            sites, issued certificates, and released records. Other work stayed
            honestly in architecture documents, early experiments, or paused
            folders.
          </p>

          <blockquote className="py-6 my-8 hairline-t hairline-b max-w-prose">
            <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[var(--text-primary)]">
              “{AUTHOR.coreLesson}”
            </p>
            <footer className="mt-3 font-mono text-xs text-[var(--text-muted)]">
              Core takeaway · {AUTHOR.compiledDate}
            </footer>
          </blockquote>

          {/* Six Parallel Tracks Compact Index */}
          <div className="pt-2">
            <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)] mb-4">
              Six parallel tracks archived in this edition
            </h3>
            <div className="divide-y divide-[var(--border-hairline)] hairline-t hairline-b">
              {TRACKS.map((track) => {
                const count = ARCHIVE_ENTRIES.filter((e) => e.track === track.id).length;
                return (
                  <div
                    key={track.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-3.5 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {track.index}
                    </span>
                    <span className="sm:col-span-5 font-medium text-sm text-[var(--text-primary)]">
                      {track.label}
                    </span>
                    <span className="sm:col-span-5 text-sm text-[var(--text-secondary)]">
                      {track.description}
                    </span>
                    <span className="sm:col-span-1 font-mono text-xs tabular-nums text-[var(--text-muted)] sm:text-right">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Margin Metadata Rail */}
        <aside className="lg:col-span-4 space-y-6 lg:pt-14 text-sm">
          <div className="surface-card p-5 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[var(--text-primary)]">
              Colophon & Verification
            </h3>
            <dl className="divide-y divide-[var(--border-hairline)] text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Subject</dt>
                <dd className="text-right text-[var(--text-primary)]">
                  {AUTHOR.fullName}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Aliases</dt>
                <dd className="text-right text-[var(--text-primary)]">
                  {AUTHOR.shortName} · {AUTHOR.pseudonym}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Artist name</dt>
                <dd className="text-right text-[var(--text-primary)]">
                  {AUTHOR.artistName}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Base</dt>
                <dd className="text-right text-[var(--text-primary)]">
                  Dumaguete City, PH
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Compiled</dt>
                <dd className="text-right font-mono tabular-nums text-[var(--text-primary)]">
                  {AUTHOR.compiledDate}
                </dd>
              </div>
            </dl>
            <div className="pt-2 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              <p>
                <strong className="text-[var(--text-primary)] font-medium">
                  Editorial rule:
                </strong>{' '}
                No fabricated metrics, invented commit graphs, or placeholder
                achievements. Unvalidated hypotheses and closed projects remain
                explicitly labeled.
              </p>
              <a
                href={AUTHOR.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                <span>github.com/{AUTHOR.githubUser}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-2 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
            <p className="font-medium text-[var(--text-secondary)]">
              Note on scope
            </p>
            <p>
              The source review was compiled on December 25, 2026 before the
              calendar year ended. This edition focuses strictly on 2026 work;
              where the review combined 2025–2026 counts without item-level
              dates, prior-year totals are omitted rather than estimated.
            </p>
          </div>
        </aside>
      </section>

      {/* Interactive Maturity Audit Explorer */}
      <section className="pt-8 hairline-t">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              02. Inspect by Maturity Stage
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Compare shipped outcomes directly alongside research hypotheses,
              paused initiatives, and archived work. Click any record to read
              its full accession sheet.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog', activeStage)}
            className="text-sm font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open in full catalog
          </button>
        </div>

        {/* Interactive Stage Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-1 p-1 bg-[var(--bg-subtle)] w-fit max-w-full"
          role="tablist"
          aria-label="Filter overview records by maturity stage"
        >
          {stageCounts.map((stage) => {
            const active = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStage(stage.id)}
                className={`px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {stage.shortLabel}{' '}
                <span className="font-mono tabular-nums text-[var(--text-muted)]">
                  ({stage.count})
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          {selectedStageMeta.description}
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stageEntries.map((entry) => {
            const track = TRACKS.find((t) => t.id === entry.track);
            return (
              <button
                key={entry.accession}
                type="button"
                onClick={() => onSelectEntry(entry)}
                className="surface-card group p-5 text-left flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <div>
                  <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {entry.accession} · {track?.shortLabel} · {entry.period}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.summary}
                  </p>
                </div>
                {entry.honestNote && (
                  <p className="mt-4 pt-3 hairline-t text-xs text-[var(--text-muted)]">
                    Note: {entry.honestNote}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* UUCP Film Fest Quantitative Comparison SVG */}
      <section className="pt-8 hairline-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              03. UUCP Film Fest Growth
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
              One of the most concrete real-world outputs of 2026 happened in
              Dumaguete City. Season 2 screened 114 independent films across
              seven thematic nights with all participant certificates issued in
              March 2026. Season 3 expanded to 175 films from 38 countries.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <a
                href="https://filmfreeway.com/UUCPFilmFest"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                FilmFreeway <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://web.facebook.com/UUCPFF"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                Facebook <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-[var(--text-muted)]">
                Instagram: @uucpfilmfest
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 surface-card p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs text-[var(--text-muted)] mb-2">
                <span>Selected Independent Films</span>
                <span className="font-mono tabular-nums">
                  +{UUCP_COMPARISON.season3.films - UUCP_COMPARISON.season2.films} films (+53.5%)
                </span>
              </div>
              <svg
                viewBox="0 0 580 92"
                className="w-full h-auto"
                role="img"
                aria-label="Bar chart comparing 114 films in Season 2 to 175 films in Season 3"
              >
                <text
                  x="0"
                  y="22"
                  className="fill-[var(--text-secondary)]"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                >
                  Season 2 (Feb–Mar 2026)
                </text>
                <rect
                  x="170"
                  y="8"
                  width="205"
                  height="20"
                  fill="var(--stage-shipped)"
                />
                <text
                  x="385"
                  y="22"
                  className="fill-[var(--text-primary)]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  114 films
                </text>

                <text
                  x="0"
                  y="66"
                  className="fill-[var(--text-secondary)]"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                >
                  Season 3 (Prep for 2027)
                </text>
                <rect
                  x="170"
                  y="52"
                  width="315"
                  height="20"
                  fill="var(--accent-primary)"
                />
                <text
                  x="495"
                  y="66"
                  className="fill-[var(--text-primary)]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  175 films
                </text>
              </svg>
            </div>

            <div className="hairline-t pt-5">
              <div className="flex items-baseline justify-between gap-2 text-xs text-[var(--text-muted)] mb-2">
                <span>Total Cinema Runtime</span>
                <span className="font-mono tabular-nums">
                  17h 10m → nearly 30h
                </span>
              </div>
              <svg
                viewBox="0 0 580 92"
                className="w-full h-auto"
                role="img"
                aria-label="Bar chart comparing 17 hours 10 minutes in Season 2 to nearly 30 hours in Season 3"
              >
                <text
                  x="0"
                  y="22"
                  className="fill-[var(--text-secondary)]"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                >
                  Season 2 Runtime
                </text>
                <rect
                  x="170"
                  y="8"
                  width="180"
                  height="20"
                  fill="var(--stage-shipped)"
                />
                <text
                  x="360"
                  y="22"
                  className="fill-[var(--text-primary)]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  17h 10m
                </text>

                <text
                  x="0"
                  y="66"
                  className="fill-[var(--text-secondary)]"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                >
                  Season 3 Runtime
                </text>
                <rect
                  x="170"
                  y="52"
                  width="315"
                  height="20"
                  fill="var(--accent-primary)"
                />
                <text
                  x="495"
                  y="66"
                  className="fill-[var(--text-primary)]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  ~30h
                </text>
              </svg>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Collaborating with Festival Director Calvin T. Yost and juror Dr.
              Raymond McKnight · 38 countries in Season 3.
            </p>
          </div>
        </div>
      </section>

      {/* Named Works: Essays, Albums & Whitepapers */}
      <section className="pt-8 hairline-t">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          04. Index of Published Works & Papers
        </h2>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Medium Essays */}
          <div className="lg:col-span-7">
            <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)] pb-3 hairline-b">
              Medium essays ({AUTHOR.mediumHandle} · 2026 series through July)
            </h3>
            <ol className="divide-y divide-[var(--border-hairline)]">
              {NAMED_ESSAYS.map((essay, idx) => (
                <li
                  key={essay.title}
                  className="py-3 grid grid-cols-[2rem_1fr] gap-3 items-baseline text-sm"
                >
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[var(--text-primary)] leading-snug">
                    {essay.title}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              Note: Per-essay dates were not itemized in the December 25 review;
              this archive counts only the 2026 series activity.
            </p>
          </div>

          {/* Albums + Whitepapers */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)] pb-3 hairline-b">
                Named Neuromicon albums (2026 review)
              </h3>
              <ul className="divide-y divide-[var(--border-hairline)] text-sm">
                {NAMED_ALBUMS.map((album) => (
                  <li key={album.title} className="py-3">
                    <p className="font-serif text-base font-semibold text-[var(--text-primary)]">
                      {album.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {album.artist} · {album.distribution}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                Styles span electronic, phonk, dark blues, R&B, ambient,
                shamanic throat-singing, and spoken word in Russian, English,
                and Visayan.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)] pb-3 hairline-b">
                2026 whitepapers & concept specs
              </h3>
              <ul className="divide-y divide-[var(--border-hairline)] text-sm">
                {WHITEPAPERS_2026.map((paper) => (
                  <li key={paper.title} className="py-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-[var(--text-primary)]">
                        {paper.title}
                      </p>
                      <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)] shrink-0">
                        {paper.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {paper.scope}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2027 Time Capsule */}
      <section className="pt-8 hairline-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              05. Time Capsule: Priorities for 2027
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              For every other project, a deliberate choice is required: continue,
              merge into larger systems, or defer — judged by concrete result,
              cost, and practical usability.
            </p>
            <div className="mt-6 divide-y divide-[var(--border-hairline)] hairline-t hairline-b">
              {PRIORITIES_2027.map((item) => (
                <div
                  key={item.number}
                  className="py-5 grid grid-cols-1 sm:grid-cols-[3rem_1fr] gap-2"
                >
                  <span className="font-mono text-sm tabular-nums text-[var(--accent-primary)]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                      Criterion: {item.criterion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Local Time Capsule Note (localStorage) */}
          <div className="lg:col-span-5 surface-card p-6 self-start">
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <Bookmark className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="font-serif text-lg font-semibold">
                Seal a Note for December 2027
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Saved privately in your browser&apos;s local storage — no server,
              no account, no external sync.
            </p>

            <form onSubmit={handleAddNote} className="mt-4 space-y-3">
              <label htmlFor="capsule-note-input" className="sr-only">
                Note to revisit in 2027
              </label>
              <textarea
                id="capsule-note-input"
                rows={3}
                value={noteInput}
                onChange={(event) => setNoteInput(event.target.value)}
                placeholder="Write a benchmark, reminder, or commitment to check next December..."
                className="w-full bg-[var(--bg-canvas)] hairline-all p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] resize-y"
              />
              <button
                type="submit"
                disabled={!noteInput.trim()}
                className="px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer disabled:cursor-not-allowed"
              >
                Save local note
              </button>
            </form>

            <div className="mt-6">
              {notes.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] pt-4 hairline-t">
                  No local notes saved yet.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--border-hairline)] hairline-t">
                  {notes.map((note) => (
                    <li
                      key={note.id}
                      className="py-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                          {note.date}
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-primary)] whitespace-pre-wrap break-words">
                          {note.text}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveNote(note.id)}
                        aria-label="Delete saved note"
                        className="shrink-0 p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
