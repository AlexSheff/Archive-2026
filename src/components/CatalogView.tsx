import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ARCHIVE_ENTRIES,
  ArchiveEntry,
  MaturityStage,
  STAGES,
  TRACKS,
  TrackId,
} from '../data/archiveData';

interface CatalogViewProps {
  initialStage?: MaturityStage | 'all';
  onSelectEntry: (entry: ArchiveEntry) => void;
}

export function CatalogView({
  initialStage = 'all',
  onSelectEntry,
}: CatalogViewProps) {
  const [query, setQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<TrackId | 'all'>('all');
  const [selectedStage, setSelectedStage] = useState<MaturityStage | 'all'>(
    initialStage,
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_ENTRIES.filter((entry) => {
      if (selectedTrack !== 'all' && entry.track !== selectedTrack) return false;
      if (selectedStage !== 'all' && entry.stage !== selectedStage) return false;
      if (!q) return true;
      const haystack = [
        entry.accession,
        entry.title,
        entry.summary,
        entry.period,
        entry.repoName ?? '',
        entry.honestNote ?? '',
        ...entry.details,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedTrack, selectedStage]);

  const hasFilters =
    query.trim() !== '' || selectedTrack !== 'all' || selectedStage !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedTrack('all');
    setSelectedStage('all');
  };

  return (
    <div className="pt-8 sm:pt-12 pb-20 space-y-8">
      <div className="pb-6 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Accession Ledger · {ARCHIVE_ENTRIES.length} total records
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            2026 Archive Catalog
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-[15px] text-[var(--text-secondary)]">
            Search and filter every documented initiative from the 2026 review —
            including shipped deployments, active builds, unvalidated
            hypotheses, paused concepts, and closed projects.
          </p>
        </div>

        <p className="font-mono text-xs tabular-nums text-[var(--text-secondary)] shrink-0">
          Showing {filtered.length} of {ARCHIVE_ENTRIES.length}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search catalog records
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, repo, accession, or note..."
              className="w-full h-10 bg-[var(--bg-surface)] hairline-all pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
            />
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hairline-all bg-[var(--bg-surface)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Maturity Stage Segmented Control */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--text-muted)] mr-1">Status:</span>
          <div className="flex flex-wrap gap-1 p-1 bg-[var(--bg-subtle)]">
            <button
              type="button"
              onClick={() => setSelectedStage('all')}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedStage === 'all'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              All ({ARCHIVE_ENTRIES.length})
            </button>
            {STAGES.map((stage) => {
              const count = ARCHIVE_ENTRIES.filter((e) => e.stage === stage.id).length;
              const active = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {stage.shortLabel}{' '}
                  <span className="font-mono tabular-nums text-[var(--text-muted)]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Track Segmented Control */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--text-muted)] mr-1">Track:</span>
          <div className="flex flex-wrap gap-1 p-1 bg-[var(--bg-subtle)]">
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
        </div>
      </div>

      {/* Archival Ledger Table */}
      {filtered.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-3">
          <p className="font-serif text-xl text-[var(--text-primary)]">
            No matching archive entries
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Try clearing the search query or selecting a broader maturity stage.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="hairline-t divide-y divide-[var(--border-hairline)]">
          {/* Desktop column header */}
          <div className="hidden lg:grid grid-cols-12 gap-4 py-3 text-xs font-medium text-[var(--text-muted)]">
            <span className="col-span-1">ID</span>
            <span className="col-span-5">Title & summary</span>
            <span className="col-span-2">Track</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-2 text-right">Period</span>
          </div>

          {filtered.map((entry) => {
            const track = TRACKS.find((t) => t.id === entry.track);
            const stage = STAGES.find((s) => s.id === entry.stage);
            return (
              <div
                key={entry.accession}
                className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 py-5 items-start hover:bg-[var(--bg-subtle)]/60 transition-colors px-2 -mx-2"
              >
                <div className="lg:col-span-1 font-mono text-xs tabular-nums text-[var(--text-muted)] pt-0.5">
                  {entry.accession}
                </div>

                <div className="lg:col-span-5 space-y-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onSelectEntry(entry)}
                    className="text-left font-serif text-lg font-semibold leading-snug text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    {entry.title}
                  </button>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.summary}
                  </p>
                  {entry.honestNote && (
                    <p className="text-xs text-[var(--text-muted)]">
                      Note: {entry.honestNote}
                    </p>
                  )}
                  {entry.links && entry.links.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-3 text-xs">
                      {entry.links.map((link) => (
                        <a
                          key={link.url + link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline underline-offset-4"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-2 text-xs text-[var(--text-secondary)] lg:pt-1">
                  {track?.shortLabel}
                </div>

                <div
                  className="lg:col-span-2 text-xs font-medium lg:pt-1"
                  style={{ color: stage?.cssVar }}
                >
                  {stage?.label}
                </div>

                <div className="lg:col-span-2 font-mono text-xs tabular-nums text-[var(--text-muted)] lg:text-right lg:pt-1">
                  {entry.period}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
