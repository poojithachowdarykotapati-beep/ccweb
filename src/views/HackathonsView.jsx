import React, { useState } from 'react';
import { Trophy, ExternalLink, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { HACKATHONS } from '../data/libraryData';
import Modal from '../components/Modal';

export default function HackathonsView() {
  const [domain, setDomain] = useState('All');
  const [selected, setSelected] = useState(null);

  const domains = ['All', ...Array.from(new Set(HACKATHONS.map((h) => h.domain)))];
  const filtered = domain === 'All' ? HACKATHONS : HACKATHONS.filter((h) => h.domain === domain);

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Innovation &amp; Rapid Prototyping
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Hackathons Hub
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          National and university-level engineering sprints solving civic governance, smart campus sustainability, and full-stack public-service challenges.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {domains.map((d) => (
          <button
            key={d}
            onClick={() => setDomain(d)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              domain === d
                ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {filtered.map((h) => (
          <article
            key={h.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(h)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(h);
              }
            }}
            className="editorial-card editorial-card-hover p-6 flex flex-col justify-between gap-5 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-accent-500"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/50">
                  <Trophy className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-surface-muted dark:bg-surface-darkMuted px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary dark:text-ink-darkSecondary">
                  {h.status}
                </span>
              </div>

              <div className="text-[11px] font-medium text-accent-700 dark:text-accent-200">
                {h.domain}
              </div>
              <h2 className="mt-1 font-display text-lg font-bold text-ink dark:text-ink-dark">
                {h.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-ink-muted dark:text-ink-darkSecondary">
                {h.theme}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {h.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(h.technologies || []).slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-gray-100 dark:border-gray-800">
              <a
                href={h.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-accent-700 dark:hover:text-emerald-300 transition-colors"
              >
                Repo ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected ? `${selected.domain} • ${selected.status}` : ''}
        footer={
          selected && (
            <a
              href={selected.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-800"
            >
              View Repository <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )
        }
      >
        {selected && (
          <div className="space-y-5 text-[13px]">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                Problem Statement
              </h4>
              <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {selected.problemStatement}
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                Proposed Solution
              </h4>
              <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {selected.solution}
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Key Features
              </h4>
              <ul className="space-y-1.5">
                {(selected.features || []).map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-ink-secondary dark:text-ink-darkSecondary">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {(selected.technologies || []).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-gray-200 dark:border-gray-700 bg-surface-muted/60 dark:bg-surface-darkMuted px-2.5 py-1 font-mono text-[11px] text-ink dark:text-ink-dark"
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
