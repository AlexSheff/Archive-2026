import { useState } from 'react';
import {
  ARCHIVE_ENTRIES,
  ArchiveEntry,
  MONTHS_2026,
  STAGES,
  TRACKS,
  TrackId,
} from '../data/archiveData';

interface TimelineViewProps {
  onSelectEntry: (entry: ArchiveEntry) => void;
}

export function TimelineView({ onSelectEntry }: TimelineViewProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId | 'all'>('all');

  const datedEntries = ARCHIVE_ENTRIES.filter(
    (entry) =>
      typeof entry.monthStart === 'number' &&
      (selectedTrack === 'all' || entry.track === selectedTrack),
  ).sort((a, b) => (a.monthStart ?? 0) - (b.monthStart ?? 0));

  const undatedEntries = ARCHIVE_ENTRIES.filter(
    (entry) =>
      typeof entry.monthStart !== 'number' &&
      (selectedTrack === 'all' || entry.track === selectedTrack),
  );

  return (
    <div className="pt-8 sm:pt-12 pb-20 space-y-12">
      <div className="pb-6 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Chronology · Jan – Dec 2026
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            2026 Timeline Matrix
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-[15px] text-[var(--text-secondary)]">
            Only events with explicit months stated in the December 25, 2026
            review are placed on the monthly grid. Continuous or undated items
            are listed honestly below instead of guessing dates.
          </p>
        </div>

        <p className="font-mono text-xs tabular-nums text-[var(--text-secondary)] shrink-0">
          {datedEntries.length} dated · {undatedEntries.length} undated
        </p>
      </div>

      {/* Track filter */}
      <div className="flex flex-wrap gap-1 p-1 bg-[var(--bg-subtle)] w-fit max-w-full">
        <button
          type="button"
          onClick={() => setSelectedTrack('all')}
          className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedTrack === 'all'
              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          All tracks
        </button>
        {TRACKS.map((track) => {
          const active = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedTrack(track.id)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {track.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
        {STAGES.map((stage) => (
          <span key={stage.id} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0"
              style={{ backgroundColor: stage.cssVar }}
            />
            <span>{stage.label}</span>
          </span>
        ))}
      </div>

      {/* Monthly Matrix */}
      <div className="surface-card overflow-x-auto">
        <div className="min-w-[780px] p-5 sm:p-6">
          {/* Month Header */}
          <div className="grid grid-cols-[240px_1fr] gap-4 pb-3 hairline-b">
            <div className="text-xs font-medium text-[var(--text-muted)]">
              Dated initiative
            </div>
            <div className="grid grid-cols-12 gap-1 text-center font-mono text-[11px] text-[var(--text-muted)]">
              {MONTHS_2026.map((m) => (
                <div key={m.num}>{m.label}</div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {datedEntries.length === 0 ? (
              <p className="py-8 text-sm text-[var(--text-muted)] text-center">
                No entries in this track carry explicit month dates in the source
                review.
              </p>
            ) : (
              datedEntries.map((entry) => {
                const start = entry.monthStart ?? 1;
                const end = entry.monthEnd ?? start;
                const stage = STAGES.find((s) => s.id === entry.stage);
                const leftPct = ((start - 1) / 12) * 100;
                const widthPct = ((end - start + 1) / 12) * 100;

                return (
                  <div
                    key={entry.accession}
                    className="grid grid-cols-[240px_1fr] gap-4 py-3.5 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectEntry(entry)}
                      className="text-left group cursor-pointer pr-2"
                    >
                      <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                        {entry.accession} · {entry.period}
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                        {entry.title}
                      </p>
                    </button>

                    <div className="relative h-7 bg-[var(--bg-subtle)]/70">
                      {/* Subtle monthly guide lines */}
                      <div
                        className="absolute inset-0 grid grid-cols-12 pointer-events-none"
                        aria-hidden="true"
                      >
                        {MONTHS_2026.map((m) => (
                          <div
                            key={m.num}
                            className="border-r border-[var(--border-hairline)]/60 last:border-r-0"
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectEntry(entry)}
                        title={`${entry.title} (${entry.period}) — ${stage?.label}`}
                        aria-label={`Inspect ${entry.title}, ${entry.period}`}
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.max(widthPct, 6)}%`,
                          backgroundColor: stage?.cssVar,
                        }}
                        className="absolute top-1.5 bottom-1.5 hover:opacity-85 transition-opacity cursor-pointer"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Transparent Undated / Ongoing 2026 Section */}
      <section className="space-y-4">
        <div className="hairline-b pb-3">
          <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
            Undated & Continuous 2026 Work
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Listed without artificial month bars because the source review
            records them as ongoing or spanning 2026 without a single start/end
            month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {undatedEntries.map((entry) => {
            const stage = STAGES.find((s) => s.id === entry.stage);
            const track = TRACKS.find((t) => t.id === entry.track);
            return (
              <button
                key={entry.accession}
                type="button"
                onClick={() => onSelectEntry(entry)}
                className="surface-card p-4 text-left hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {entry.accession} · {track?.shortLabel} ·{' '}
                  <span style={{ color: stage?.cssVar }}>
                    {stage?.shortLabel}
                  </span>
                </p>
                <h3 className="mt-1.5 font-serif text-base font-semibold text-[var(--text-primary)]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                  {entry.summary}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
