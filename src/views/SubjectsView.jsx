import React from 'react';
import { Cloud, Database, ArrowRight, BookOpen, FlaskConical, Wrench, Plus } from 'lucide-react';
import { MODULES, EXPERIMENTS, TOOLS } from '../data/libraryData';
import SubjectVisual from '../components/SubjectVisual';

export default function SubjectsView({ onNavigate, ccData }) {
  const ccMods = ccData?.modules?.length || 0;
  const ccExpsList = ccData?.experiments || [];
  const ccExpsTotal = Math.max(10, ccExpsList.length);
  const ccExpsDone = ccExpsList.filter((e) => e.completed ?? Boolean(e.pdfUrl || e.hasLocalPdf)).length;
  const ccExpPct = Math.round((ccExpsDone / ccExpsTotal) * 100);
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
        <article className="clean-card clean-card-hover overflow-hidden flex flex-col justify-between group">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('subjects/cc')}
              className="w-full h-40 block overflow-hidden border-b border-slate-200 dark:border-slate-800 text-left"
              aria-label="Open Cloud Computing"
            >
              <SubjectVisual subject="cc" className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
            </button>
            <div className="p-6 sm:p-7 space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark">
                  Cloud Computing
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                  Complete 22IT102003 Cloud Computing library with 5 visual CHO module PDFs, 3D Flipbooks, Experiment 1 preloaded (add your own anytime), tools, and Viva Q&amp;A.
                </p>
              </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {[
                { label: 'Modules', value: ccMods },
                { label: 'Labs Done', value: `${ccExpsDone}/${ccExpsTotal}` },
                { label: 'Tools', value: ccTools },
                { label: 'Projects', value: ccProjects },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 px-3 py-2.5"
                >
                  <div className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    {s.value}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-accent-50/70 dark:bg-accent-950/40 border border-accent-200/80 dark:border-accent-800/60 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  Experiment Completion
                </span>
                <span className="font-mono font-bold text-accent-700 dark:text-accent-300">
                  {ccExpPct}% ({ccExpsDone}/{ccExpsTotal})
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white dark:bg-slate-800 overflow-hidden border border-accent-200/60 dark:border-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-700 via-accent-500 to-foundation-500 transition-all duration-500"
                  style={{ width: `${ccExpPct}%` }}
                />
              </div>
            </div>
            </div>
          </div>

          <div className="px-6 sm:px-7 pb-6 sm:pb-7">
            <button
              onClick={() => onNavigate('subjects/cc')}
              className="btn-aurora inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
            >
              {ccMods + ccExpsDone === 0 ? <Plus className="h-4 w-4" /> : null}
              Open Cloud Computing
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* Data Science Card */}
        <article className="clean-card clean-card-hover overflow-hidden flex flex-col justify-between group">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('subjects/ds')}
              className="w-full h-40 block overflow-hidden border-b border-slate-200 dark:border-slate-800 text-left"
              aria-label="Open Data Science"
            >
              <SubjectVisual subject="ds" className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
            </button>
            <div className="p-6 sm:p-7 space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark">
                  Data Science
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                  Full Data Science library with 5 animated visual modules, 3D Flipbooks, 10 runnable Python labs, datasets, and SQL Studio.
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
          </div>

          <div className="px-6 sm:px-7 pb-6 sm:pb-7">
            <button
              onClick={() => onNavigate('subjects/ds')}
              className="btn-aurora inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
            >
              Open Data Science
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
