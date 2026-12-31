import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw, Search } from 'lucide-react';
import {
  AUTHOR,
  STAGES,
  STATIC_VERIFIED_REPOS,
} from '../data/archiveData';

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
  homepage: string | null;
}

type FetchState = 'idle' | 'loading' | 'live' | 'unavailable';

export function GitHubView() {
  const [fetchState, setFetchState] = useState<FetchState>('idle');
  const [errorReason, setErrorReason] = useState<string>('');
  const [fetchedAt, setFetchedAt] = useState<string>('');
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');
  const [hideForks, setHideForks] = useState(true);
  const [only2026, setOnly2026] = useState(true);

  const loadLiveGitHub = useCallback(async () => {
    setFetchState('loading');
    setErrorReason('');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${AUTHOR.githubUser}`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${AUTHOR.githubUser}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          },
        ),
      ]);

      window.clearTimeout(timeoutId);

      if (!profileRes.ok || !reposRes.ok) {
        const status = !profileRes.ok ? profileRes.status : reposRes.status;
        if (status === 403 || status === 429) {
          throw new Error(
            'GitHub public API rate limit reached from this network. Retry later or open the profile directly.',
          );
        }
        throw new Error(`GitHub API returned HTTP ${status}.`);
      }

      const profileData = (await profileRes.json()) as GitHubProfile;
      const reposData = (await reposRes.json()) as GitHubRepo[];

      setProfile(profileData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setFetchedAt(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
      setFetchState('live');
    } catch (err) {
      window.clearTimeout(timeoutId);
      const message =
        err instanceof Error && err.name === 'AbortError'
          ? 'Request timed out while contacting api.github.com.'
          : err instanceof Error
            ? err.message
            : 'Unable to reach api.github.com from this browser.';
      setErrorReason(message);
      setFetchState('unavailable');
    }
  }, []);

  useEffect(() => {
    void loadLiveGitHub();
  }, [loadLiveGitHub]);

  const filteredLiveRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((repo) => {
        if (hideForks && repo.fork) return false;
        if (only2026 && !repo.pushed_at.startsWith('2026')) return false;
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          (repo.description ?? '').toLowerCase().includes(q) ||
          (repo.language ?? '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
        );
      });
  }, [repos, query, sortBy, hideForks, only2026]);

  const filteredStaticRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_VERIFIED_REPOS;
    return STATIC_VERIFIED_REPOS.filter(
      (repo) =>
        repo.name.toLowerCase().includes(q) ||
        repo.summary.toLowerCase().includes(q) ||
        repo.languageHint.toLowerCase().includes(q),
    );
  }, [query]);

  const activeScopedRepos = useMemo(
    () =>
      repos.filter((repo) => {
        if (hideForks && repo.fork) return false;
        if (only2026 && !repo.pushed_at.startsWith('2026')) return false;
        return true;
      }),
    [repos, hideForks, only2026],
  );

  const languageBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of activeScopedRepos) {
      const lang = repo.language ?? 'Unspecified';
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 7);
  }, [activeScopedRepos]);

  const totalLiveStars = useMemo(
    () =>
      activeScopedRepos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    [activeScopedRepos],
  );

  const pushedIn2026 = useMemo(
    () =>
      (hideForks ? repos.filter((r) => !r.fork) : repos).filter((repo) =>
        repo.pushed_at.startsWith('2026'),
      ).length,
    [repos, hideForks],
  );

  const maxLangCount = languageBreakdown[0]?.count ?? 1;

  return (
    <div className="pt-8 sm:pt-12 pb-20 space-y-10">
      <div className="pb-6 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Public Source · github.com/{AUTHOR.githubUser}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            GitHub Repository Index
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-[15px] text-[var(--text-secondary)]">
            Queries the public GitHub REST API directly from your browser with
            no API keys or backend. When live requests are blocked or
            rate-limited, only verified static repository records are shown —
            never invented star or commit counts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => void loadLiveGitHub()}
            disabled={fetchState === 'loading'}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium hairline-all bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${
                fetchState === 'loading' ? 'animate-spin' : ''
              }`}
            />
            <span>
              {fetchState === 'loading' ? 'Refreshing...' : 'Refresh live data'}
            </span>
          </button>

          <a
            href={AUTHOR.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 whitespace-nowrap"
          >
            <span>Open GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Live / Unavailable Status Notice */}
      {fetchState === 'loading' && (
        <div className="surface-card p-5 text-sm text-[var(--text-secondary)]">
          Contacting <span className="font-mono">api.github.com/users/{AUTHOR.githubUser}</span> directly from your browser...
        </div>
      )}

      {fetchState === 'unavailable' && (
        <div className="surface-card p-5 space-y-2">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Live GitHub API data is unavailable right now
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {errorReason} Displaying the verified static repository list derived
            from the December 25, 2026 review and public GitHub search index.
            Star counts, follower totals, and exact push dates are omitted
            rather than estimated.
          </p>
        </div>
      )}

      {fetchState === 'live' && profile && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 hairline-t hairline-b">
            <div>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                {profile.public_repos}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Public repositories (live)
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                {pushedIn2026}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Repositories pushed in 2026
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                {totalLiveStars}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Combined stars ({hideForks ? 'sources only' : 'incl. forks'})
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                {profile.followers}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                GitHub followers (fetched {fetchedAt})
              </p>
            </div>
          </div>

          {languageBreakdown.length > 0 && (
            <div className="surface-card p-6">
              <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Primary languages across live repositories
              </h2>
              <div className="mt-4 space-y-2.5">
                {languageBreakdown.map((item) => (
                  <div
                    key={item.language}
                    className="grid grid-cols-[120px_1fr_3rem] gap-3 items-center text-xs"
                  >
                    <span className="truncate text-[var(--text-secondary)]">
                      {item.language}
                    </span>
                    <div className="h-3 bg-[var(--bg-subtle)]">
                      <div
                        className="h-full bg-[var(--accent-primary)]"
                        style={{
                          width: `${(item.count / maxLangCount) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="font-mono tabular-nums text-right text-[var(--text-primary)]">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="repo-search" className="sr-only">
            Filter repositories
          </label>
          <input
            id="repo-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter repositories by name or language..."
            className="w-full h-10 bg-[var(--bg-surface)] hairline-all pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
          />
        </div>

        {fetchState === 'live' && (
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={only2026}
                onChange={(event) => setOnly2026(event.target.checked)}
                className="accent-[var(--accent-primary)]"
              />
              <span>2026 only</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={hideForks}
                onChange={(event) => setHideForks(event.target.checked)}
                className="accent-[var(--accent-primary)]"
              />
              <span>Hide forks</span>
            </label>

            <div className="flex gap-1 p-1 bg-[var(--bg-subtle)]">
              {(['updated', 'stars', 'name'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSortBy(option)}
                  className={`px-3 py-1 text-xs font-medium capitalize whitespace-nowrap cursor-pointer ${
                    sortBy === option
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live Repository List */}
      {fetchState === 'live' ? (
        <div className="hairline-t divide-y divide-[var(--border-hairline)]">
          <div className="hidden md:grid grid-cols-12 gap-4 py-3 text-xs font-medium text-[var(--text-muted)]">
            <span className="col-span-5">Repository</span>
            <span className="col-span-2">Language</span>
            <span className="col-span-2 text-right">Stars / Forks</span>
            <span className="col-span-3 text-right">Last pushed</span>
          </div>

          {filteredLiveRepos.map((repo) => (
            <div
              key={repo.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 items-baseline"
            >
              <div className="md:col-span-5 min-w-0">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <span>{repo.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
                {repo.description && (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.description}
                  </p>
                )}
              </div>

              <div className="md:col-span-2 text-xs text-[var(--text-secondary)]">
                {repo.language ?? 'Unspecified'}
              </div>

              <div className="md:col-span-2 font-mono text-xs tabular-nums text-[var(--text-primary)] md:text-right">
                {repo.stargazers_count} / {repo.forks_count}
              </div>

              <div className="md:col-span-3 font-mono text-xs tabular-nums text-[var(--text-muted)] md:text-right">
                {new Date(repo.pushed_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
            </div>
          ))}

          {filteredLiveRepos.length === 0 && (
            <p className="py-8 text-sm text-[var(--text-muted)] text-center">
              No repositories match your filter.
            </p>
          )}
        </div>
      ) : (
        /* Verified Static Repository Snapshot */
        <div className="hairline-t divide-y divide-[var(--border-hairline)]">
          <div className="hidden md:grid grid-cols-12 gap-4 py-3 text-xs font-medium text-[var(--text-muted)]">
            <span className="col-span-5">Repository</span>
            <span className="col-span-3">Stack / Domain</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-2 text-right">Source</span>
          </div>

          {filteredStaticRepos.map((repo) => {
            const stage = STAGES.find((s) => s.id === repo.stage);
            return (
              <div
                key={repo.name}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 items-baseline"
              >
                <div className="md:col-span-5 min-w-0">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>AlexSheff/{repo.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.summary}
                  </p>
                </div>

                <div className="md:col-span-3 text-xs text-[var(--text-secondary)]">
                  {repo.languageHint}
                </div>

                <div
                  className="md:col-span-2 text-xs font-medium"
                  style={{ color: stage?.cssVar }}
                >
                  {stage?.shortLabel}
                </div>

                <div className="md:col-span-2 text-xs text-[var(--text-muted)] md:text-right">
                  {repo.source}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
