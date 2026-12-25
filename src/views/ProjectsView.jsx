import React, { useMemo, useState } from 'react';
import { FolderGit2, ExternalLink, Search, Layers } from 'lucide-react';
import { PROJECTS } from '../data/libraryData';
import Modal from '../components/Modal';

export default function ProjectsView() {
  const [track, setTrack] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const tracks = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.track)))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (track !== 'All' && p.track !== track) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [track, query]);

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Engineering &amp; Coursework
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Projects Portfolio
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Applied projects spanning cloud-native academic portals, full-stack civic platforms, and IoT-inspired sustainability analytics.
        </p>
      </div>

      {/* Filters */}
      <div className="editorial-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-muted/50 dark:bg-surface-darkMuted/50 pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-accent-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tracks.map((t) => (
            <button
              key={t}
              onClick={() => setTrack(t)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                track === t
                  ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                  : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(proj)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(proj);
              }
            }}
            className="editorial-card editorial-card-hover p-6 flex flex-col justify-between gap-5 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-accent-500"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                  {proj.track}
                </span>
                <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {proj.category}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
                {proj.name}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {proj.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(proj.technologies || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-gray-100 dark:border-gray-800">
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:border-accent-400 hover:text-accent-700 dark:hover:text-emerald-300 transition-colors"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                Repository
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        subtitle={selected ? `${selected.track} • ${selected.category}` : ''}
        footer={
          selected && (
            <a
              href={selected.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-800"
            >
              Open on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )
        }
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {selected.desc}
            </p>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {(selected.technologies || []).map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-muted/60 dark:bg-surface-darkMuted px-2.5 py-1 font-mono text-xs text-ink dark:text-ink-dark"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
