import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  ArchiveEntry,
  STAGES,
  TRACKS,
} from '../data/archiveData';

interface AccessionModalProps {
  entry: ArchiveEntry | null;
  onClose: () => void;
}

export function AccessionModal({ entry, onClose }: AccessionModalProps) {
  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const track = TRACKS.find((t) => t.id === entry.track);
  const stage = STAGES.find((s) => s.id === entry.stage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accession-modal-title"
      onClick={onClose}
    >
      <div
        className="surface-card relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 hairline-b">
          <div>
            <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {entry.accession} · {track?.shortLabel ?? entry.track} ·{' '}
              <span style={{ color: stage?.cssVar }}>
                {stage?.label ?? entry.stage}
              </span>
            </p>
            <h2
              id="accession-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-semibold leading-tight text-[var(--text-primary)]"
            >
              {entry.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close record"
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-primary)]">
          {entry.summary}
        </p>

        <dl className="mt-6 divide-y divide-[var(--border-hairline)] hairline-t hairline-b text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="text-[var(--text-muted)]">Accession</dt>
            <dd className="sm:col-span-2 font-mono tabular-nums text-[var(--text-primary)]">
              {entry.accession}
            </dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="text-[var(--text-muted)]">Track</dt>
            <dd className="sm:col-span-2 text-[var(--text-primary)]">
              {track?.index}. {track?.label}
            </dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="text-[var(--text-muted)]">Status</dt>
            <dd
              className="sm:col-span-2 font-medium"
              style={{ color: stage?.cssVar }}
            >
              {stage?.label}
            </dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="text-[var(--text-muted)]">Recorded period</dt>
            <dd className="sm:col-span-2 font-mono tabular-nums text-[var(--text-primary)]">
              {entry.period}
            </dd>
          </div>
          {entry.repoName && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
              <dt className="text-[var(--text-muted)]">Repository</dt>
              <dd className="sm:col-span-2 font-mono text-[var(--text-primary)]">
                AlexSheff/{entry.repoName}
              </dd>
            </div>
          )}
        </dl>

        {entry.details.length > 0 && (
          <div className="mt-6">
            <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)]">
              Recorded notes
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {entry.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 bg-[var(--text-muted)]"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {entry.honestNote && (
          <div className="mt-6 bg-[var(--bg-subtle)] p-4 hairline-all">
            <p className="font-sans text-xs font-medium text-[var(--text-secondary)]">
              Scope & honesty note
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
              {entry.honestNote}
            </p>
          </div>
        )}

        {entry.links && entry.links.length > 0 && (
          <div className="mt-6 pt-4 hairline-t flex flex-wrap items-center gap-3">
            {entry.links.map((link) => (
              <a
                key={link.url + link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
