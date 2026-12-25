import React from 'react';
import {
  Cloud,
  Database,
  ArrowRight,
  Award,
  FolderGit2,
  Trophy,
  Sparkles,
  Briefcase,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { FACULTY_PROFILE } from '../data/facultyData';
import {
  PROFILE,
  MODULES,
  EXPERIMENTS,
  TOOLS,
  CERTIFICATIONS,
  PROJECTS,
  HACKATHONS,
  SKILLS,
} from '../data/libraryData';

export default function HomeView({ onNavigate, ccData }) {
  const ccModCount = ccData?.modules?.length || 0;
  const ccExps = ccData?.experiments || [];
  const ccExpTotal = Math.max(10, ccExps.length);
  const ccExpDone = ccExps.filter((e) => e.completed ?? Boolean(e.pdfUrl || e.hasLocalPdf)).length;
  const ccExpPct = Math.round((ccExpDone / ccExpTotal) * 100);

  return (
    <div className="space-y-10 animate-view">
      {/* Clean Executive Hero */}
      <section className="clean-card p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-3 py-1 text-[11px] font-semibold text-accent-700 dark:text-accent-300">
            <span>{PROFILE.university}</span>
            <span className="opacity-40">•</span>
            <span>{PROFILE.department}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.14] text-slate-900 dark:text-white">
            Poojitha&rsquo;s{' '}
            <span className="text-accent-700 dark:text-accent-400">Digital Library</span>
          </h1>

          <p className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary max-w-xl">
            Centralized academic library organizing Cloud Computing and Data Science coursework, laboratory experiments, verified certifications, and engineering portfolio.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onNavigate('subjects')}
              className="btn-aurora inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              Browse Subjects
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('certifications')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-4 py-2.5 text-sm font-medium text-ink dark:text-ink-dark hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Certifications ({CERTIFICATIONS.length})
            </button>
          </div>
        </div>

        {/* Clean Identity Card */}
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:w-64 lg:border-l lg:border-slate-200/80 lg:dark:border-slate-800 lg:pl-8 shrink-0">
          <img
            src={PROFILE.photo}
            alt={PROFILE.displayName}
            className="h-14 w-14 lg:h-16 lg:w-16 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
          />
          <div className="space-y-1">
            <div className="font-display text-sm font-bold text-ink dark:text-ink-dark">
              {PROFILE.name}
            </div>
            <div className="font-mono text-xs text-accent-700 dark:text-accent-300">
              {PROFILE.roll}
            </div>
            <div className="text-xs text-ink-muted dark:text-ink-darkSecondary">
              {PROFILE.section} • Prof. {PROFILE.professor}
            </div>
            <div className="flex items-center gap-3 pt-1.5 text-xs font-medium">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-accent-700 dark:text-ink-darkSecondary dark:hover:text-accent-300 inline-flex items-center gap-1"
              >
                GitHub <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-accent-700 dark:text-ink-darkSecondary dark:hover:text-accent-300 inline-flex items-center gap-1"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two Core Subjects */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
              Subjects
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
              Select a subject workspace to explore modules, experiments, and resources.
            </p>
          </div>
          <button
            onClick={() => onNavigate('subjects')}
            className="text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline"
          >
            View all →
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Cloud Computing */}
          <button
            onClick={() => onNavigate('subjects/cc')}
            className="clean-card clean-card-hover p-6 sm:p-7 text-left flex flex-col justify-between gap-6 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-300">
                  <Cloud className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] font-medium text-ink-muted dark:text-ink-darkSecondary">
                  Subject 01
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300 transition-colors">
                  Cloud Computing
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary leading-relaxed">
                  5 CHO-aligned module PDFs with 3D Flipbooks, Experiment 1 preloaded (add your own experiments anytime), AWS/GCP tools, and Viva prep.
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Lab Progress: {ccExpDone}/{ccExpTotal} Experiments
                </span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {ccExpPct}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-600 to-emerald-500 transition-all duration-500"
                  style={{ width: `${ccExpPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-slate-600 dark:text-slate-400">
                  {ccModCount} Modules • {ccExpDone}/{ccExpTotal} Labs Done
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-accent-700 dark:text-accent-400 group-hover:gap-2 transition-all">
                  Open Subject <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </button>

          {/* Data Science */}
          <button
            onClick={() => onNavigate('subjects/ds')}
            className="clean-card clean-card-hover p-6 sm:p-7 text-left flex flex-col justify-between gap-6 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-ink dark:text-ink-dark">
                  <Database className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] font-medium text-ink-muted dark:text-ink-darkSecondary">
                  Subject 02
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300 transition-colors">
                  Data Science
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary leading-relaxed">
                  Complete syllabus modules with PDFs and flipbooks, 10 runnable Python lab experiments, tools, datasets, and SQL studio.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="font-mono text-ink-muted dark:text-ink-darkSecondary">
                {MODULES.length} Modules • {EXPERIMENTS.length} Experiments • {TOOLS.length} Tools
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-accent-700 dark:text-accent-300 group-hover:gap-2 transition-all">
                Open Subject <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Faculty Spotlight */}
      <section className="clean-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={FACULTY_PROFILE.photo}
            alt={FACULTY_PROFILE.name}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0 bg-slate-100"
          />
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
              <GraduationCap className="h-3.5 w-3.5" />
              Course Faculty · MBU
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
              {FACULTY_PROFILE.name}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
              {FACULTY_PROFILE.role} · IPv16 Innovator · 50+ Research Papers
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('faculty')}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-accent-400 hover:text-accent-700 dark:hover:text-accent-300 transition-colors shrink-0"
        >
          View Faculty Profile
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Portfolio Quick Access */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
          Portfolio &amp; Credentials
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {[
            { label: 'Certifications', count: CERTIFICATIONS.length, icon: Award, route: 'certifications' },
            { label: 'Projects', count: PROJECTS.length, icon: FolderGit2, route: 'projects' },
            { label: 'Hackathons', count: HACKATHONS.length, icon: Trophy, route: 'hackathons' },
            { label: 'Skills', count: SKILLS.length, icon: Sparkles, route: 'skills' },
            { label: 'Internships & Roles', count: 'Roadmaps & Prep', icon: Briefcase, route: 'careers' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.route)}
                className="clean-card clean-card-hover p-4 text-left group"
              >
                <Icon className="h-4 w-4 text-accent-700 dark:text-accent-300 mb-3" />
                <div className="font-display text-sm font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300">
                  {item.label}
                </div>
                <div className="text-[11px] font-mono text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                  {typeof item.count === 'number' ? `${item.count} items` : item.count}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
