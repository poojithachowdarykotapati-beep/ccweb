import React from 'react';
import { Cloud, Database, ArrowRight, BookOpen, FlaskConical, Wrench, Plus } from 'lucide-react';
import { MODULES, EXPERIMENTS, TOOLS } from '../data/libraryData';

export default function SubjectsView({ onNavigate, ccData }) {
  const ccMods = ccData?.modules?.length || 0;
  const ccExps = ccData?.experiments?.length || 0;
  const ccTools = ccData?.tools?.length || 0;
  const ccProjects = ccData?.projects?.length || 0;

  return (
    <div className="space-y-8 animate-view">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Subjects
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary">
          Choose a subject to access syllabus modules, lab experiments, tools, and resources.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Cloud Computing Card */}
        <article className="clean-card clean-card-hover p-7 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-300">
                <Cloud className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 font-mono text-[11px] font-semibold text-ink-secondary dark:text-ink-darkSecondary">
                SUBJECT 01
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark">
                Cloud Computing
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                Complete 22IT102003 Cloud Computing library with 5 CHO module PDFs, 3D Flipbooks, Experiment 1 preloaded (add your own experiments anytime), tools, and Viva Q&amp;A.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {[
                { label: 'Modules', value: ccMods },
                { label: 'Experiments', value: ccExps },
                { label: 'Tools', value: ccTools },
                { label: 'Projects', value: ccProjects },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 px-3 py-2.5"
                >
                  <div className="font-mono text-lg font-bold text-ink dark:text-ink-dark">
                    {s.value}
                  </div>
                  <div className="text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('subjects/cc')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-700 px-4 py-3 text-sm font-semibold text-white hover:bg-accent-800 transition-colors"
          >
            {ccMods + ccExps === 0 ? <Plus className="h-4 w-4" /> : null}
            Open Cloud Computing
            <ArrowRight className="h-4 w-4" />
          </button>
        </article>

        {/* Data Science Card */}
        <article className="clean-card clean-card-hover p-7 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-ink dark:text-ink-dark">
                <Database className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-accent-50 dark:bg-accent-900/40 px-3 py-1 font-mono text-[11px] font-semibold text-accent-800 dark:text-accent-200">
                SUBJECT 02
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark">
                Data Science
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                Full Data Science library preloaded from your dslab repository — PDFs, 3D Flipbooks, runnable Python labs, datasets, and SQL Studio.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {[
                { label: 'Modules', value: MODULES.length, icon: BookOpen },
                { label: 'Experiments', value: EXPERIMENTS.length, icon: FlaskConical },
                { label: 'Tools', value: TOOLS.length, icon: Wrench },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 px-3 py-2.5"
                >
                  <div className="font-mono text-lg font-bold text-ink dark:text-ink-dark">
                    {s.value}
                  </div>
                  <div className="text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('subjects/ds')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink dark:bg-white px-4 py-3 text-sm font-semibold text-white dark:text-ink hover:opacity-90 transition-opacity"
          >
            Open Data Science
            <ArrowRight className="h-4 w-4" />
          </button>
        </article>
      </div>
    </div>
  );
}
