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
} from 'lucide-react';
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
  const ccExpCount = ccData?.experiments?.length || 0;

  return (
    <div className="space-y-10 animate-view">
      {/* Clean Executive Hero */}
      <section className="clean-card p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 dark:bg-accent-900/40 px-3 py-1 text-[11px] font-medium text-accent-800 dark:text-accent-200">
            <span>{PROFILE.university}</span>
            <span className="opacity-40">•</span>
            <span>{PROFILE.department}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] gradient-title">
            Poojitha&rsquo;s Digital Library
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
              onClick={() => onNavigate('compiler')}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-200/80 dark:border-cyan-400/35 bg-white/70 dark:bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-indigo-700 dark:text-cyan-200 hover:border-cyan-400 transition-colors"
            >
              Python Compiler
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
                  Clean workspace ready for your Cloud Computing modules, lab experiments, tools, and projects.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="font-mono text-ink-muted dark:text-ink-darkSecondary">
                {ccModCount} Modules • {ccExpCount} Experiments
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-accent-700 dark:text-accent-300 group-hover:gap-2 transition-all">
                Open Subject <ArrowRight className="h-3.5 w-3.5" />
              </span>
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
            { label: 'Careers', count: 'Internships & Roles', icon: Briefcase, route: 'careers' },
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
