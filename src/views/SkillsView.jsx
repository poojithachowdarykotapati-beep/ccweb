import React, { useState } from 'react';
import { Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SKILLS } from '../data/libraryData';
import Modal from '../components/Modal';

export default function SkillsView() {
  const [track, setTrack] = useState('All');
  const [selected, setSelected] = useState(null);

  const tracks = ['All', ...Array.from(new Set(SKILLS.map((s) => s.track)))];
  const filtered = track === 'All' ? SKILLS : SKILLS.filter((s) => s.track === track);

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Core Competencies
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Technical Skills Matrix
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Nine core technical domains spanning programming languages, algorithms, relational databases, data science, cloud infrastructure, and version control.
        </p>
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

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sk) => (
          <button
            key={sk.id}
            onClick={() => setSelected(sk)}
            className="editorial-card editorial-card-hover p-5 text-left flex flex-col justify-between gap-4 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                  {sk.track}
                </span>
                <span className="font-mono text-[10px] font-medium text-ink-muted dark:text-ink-darkSecondary">
                  {sk.level}
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-200 transition-colors">
                {sk.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {sk.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800 text-xs">
              <span className="text-ink-muted dark:text-ink-darkSecondary inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                {sk.topics.length} topics • {sk.tools.length} tools
              </span>
              <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-accent-700 dark:text-gray-700 dark:group-hover:text-accent-200" />
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        subtitle={selected ? `${selected.track} • ${selected.level}` : ''}
      >
        {selected && (
          <div className="space-y-5 text-[13px]">
            <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {selected.fullDescription}
            </p>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Core Topics
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {selected.topics.map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 rounded-lg bg-surface-muted/60 dark:bg-surface-darkMuted px-3 py-2 text-xs text-ink dark:text-ink-dark"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Tools &amp; Ecosystem
              </h4>
              <div className="space-y-2">
                {selected.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-gray-200 dark:border-gray-800 px-3.5 py-2.5"
                  >
                    <div className="font-mono text-xs font-bold text-ink dark:text-ink-dark">
                      {tool.name}
                    </div>
                    <div className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                      {tool.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Applied In
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.appliedIn.map((a) => (
                  <span
                    key={a}
                    className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1 text-xs font-medium text-accent-800 dark:text-accent-200"
                  >
                    {a}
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
