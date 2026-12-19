import React from 'react';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Wrench,
  Award,
  Trophy,
  FolderGit2,
  Sparkles,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Terminal,
  GraduationCap,
} from 'lucide-react';
import {
  PROFILE,
  MODULES,
  EXPERIMENTS,
  TOOLS,
  PROJECTS,
  HACKATHONS,
  SKILLS,
  CERTIFICATIONS,
  INTERNSHIPS,
  JOB_ROLES,
  TOTAL_SUB_EXPERIMENTS,
} from '../data/libraryData';

export default function OverviewView({ completedParts, onNavigate }) {
  const completedCount = completedParts.length;
  const progressPct = Math.round((completedCount / TOTAL_SUB_EXPERIMENTS) * 100);

  const featuredExperiments = [EXPERIMENTS[0], EXPERIMENTS[4], EXPERIMENTS[7], EXPERIMENTS[8]];

  return (
    <div className="space-y-8 animate-view">
      {/* Editorial Hero */}
      <section className="editorial-card relative overflow-hidden p-6 sm:p-8 lg:p-10 subtle-grid">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 dark:bg-accent-900/40 border border-accent-200/70 dark:border-accent-800/60 px-3 py-1 text-accent-800 dark:text-accent-200 font-semibold">
                <GraduationCap className="h-3.5 w-3.5" />
                {PROFILE.university}
              </span>
              <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-ink-secondary dark:text-ink-darkSecondary">
                {PROFILE.department}
              </span>
              <span className="rounded-full bg-amberwarm-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 px-3 py-1 text-amberwarm-700 dark:text-amber-300">
                Batch {PROFILE.batch}
              </span>
            </div>

            <div>
              <h1 className="font-serif text-4xl sm:text-5xl text-ink dark:text-ink-dark leading-[1.08] tracking-tight">
                Data Science &amp; Cloud{' '}
                <span className="italic text-accent-700 dark:text-accent-200">
                  Digital Library
                </span>
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary max-w-xl">
                A curated academic workspace bringing together five syllabus modules, ten interactive Python laboratory experiments, an in-browser SQL studio, verified credentials, and project engineering work by {PROFILE.displayName}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate('experiments')}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-800 transition-colors shadow-sm"
              >
                <Terminal className="h-4 w-4" />
                Open Lab Workbench
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('modules')}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-4 py-2.5 text-sm font-medium text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <BookOpen className="h-4 w-4 text-accent-700 dark:text-accent-200" />
                Browse Modules
              </button>
              <a
                href={PROFILE.dslabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium text-ink-muted hover:text-accent-700 dark:text-ink-darkSecondary dark:hover:text-accent-200 transition-colors"
              >
                Source: dslab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Refined Student Card */}
          <div className="w-full lg:w-80 shrink-0 rounded-xl border border-gray-200/90 dark:border-gray-800 bg-white/95 dark:bg-surface-dark/95 p-5 shadow-card">
            <div className="flex items-center gap-3.5">
              <img
                src={PROFILE.photo}
                alt={PROFILE.displayName}
                className="h-14 w-14 rounded-xl object-cover ring-1 ring-gray-200 dark:ring-gray-700"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-ink dark:text-ink-dark truncate">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-xs text-accent-700 dark:text-accent-200 mt-0.5">
                  {PROFILE.roll}
                </div>
                <div className="text-[11px] text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                  {PROFILE.section} • Prof. {PROFILE.professor}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted dark:text-ink-darkSecondary">Lab Completion</span>
                <span className="font-mono font-semibold text-ink dark:text-ink-dark">
                  {completedCount} / {TOTAL_SUB_EXPERIMENTS} parts ({progressPct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink-secondary hover:text-accent-700 dark:text-ink-darkSecondary dark:hover:text-accent-200"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink-secondary hover:text-accent-700 dark:text-ink-darkSecondary dark:hover:text-accent-200"
                  >
                    LinkedIn ↗
                  </a>
                </div>
                <button
                  onClick={() => onNavigate('profile')}
                  className="text-xs font-semibold text-accent-700 dark:text-accent-200 hover:underline"
                >
                  View CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Curriculum Modules', value: MODULES.length, sub: 'PDFs & 3D Flipbooks', icon: BookOpen, route: 'modules' },
          { label: 'Lab Experiments', value: EXPERIMENTS.length, sub: `${TOTAL_SUB_EXPERIMENTS} runnable sub-labs`, icon: FlaskConical, route: 'experiments' },
          { label: 'Toolchain & SQL', value: TOOLS.length, sub: 'Python stack + SQLite3', icon: Wrench, route: 'tools' },
          { label: 'Verified Credentials', value: CERTIFICATIONS.length, sub: 'Industry & cloud certs', icon: Award, route: 'certifications' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              onClick={() => onNavigate(stat.route)}
              className="editorial-card editorial-card-hover p-5 text-left group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-muted dark:text-ink-darkSecondary">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-accent-700 dark:text-accent-200 opacity-80 group-hover:opacity-100" />
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-ink dark:text-ink-dark">
                {String(stat.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                {stat.sub}
              </div>
            </button>
          );
        })}
      </section>

      {/* 3 Core Library Pathways */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
              Core Pathways
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink dark:text-ink-dark">
              Structured Learning &amp; Practice
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'Curriculum Modules',
              desc: 'Unit-wise syllabus breakdown with inline PDF lecture viewers, 3D Flipbooks, copyable syllabus notes, and direct links to matching lab practicals.',
              action: 'Explore 5 Modules',
              route: 'modules',
              icon: BookOpen,
            },
            {
              num: '02',
              title: 'Interactive Lab Workbench',
              desc: 'Execute all 46 Python practical programs right in your browser via Pyodide—complete with Pandas tables, Matplotlib charts, datasets, and progress tracking.',
              action: 'Launch Experiments',
              route: 'experiments',
              icon: FlaskConical,
            },
            {
              num: '03',
              title: 'Tools & SQL Studio',
              desc: 'Browse the Python data stack, inspect bundled CSV/HTML datasets, and run real SQLite3 analytical queries with instant tabular output.',
              action: 'Open Studio',
              route: 'tools',
              icon: Wrench,
            },
          ].map((path) => {
            const Icon = path.icon;
            return (
              <div
                key={path.num}
                className="editorial-card editorial-card-hover p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-accent-700 dark:text-accent-200 bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 rounded">
                      {path.num}
                    </span>
                    <Icon className="h-5 w-5 text-ink-muted dark:text-ink-darkSecondary" />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {path.desc}
                  </p>
                </div>
                <button
                  onClick={() => onNavigate(path.route)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 dark:text-accent-200 hover:gap-2.5 transition-all"
                >
                  {path.action}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Experiments */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
              Hands-On Practicals
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink dark:text-ink-dark">
              Featured Laboratory Experiments
            </h2>
          </div>
          <button
            onClick={() => onNavigate('experiments')}
            className="text-xs font-semibold text-accent-700 dark:text-accent-200 hover:underline shrink-0"
          >
            View all 10 →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {featuredExperiments.map((exp) => {
            const done = exp.subExperiments.filter((s) => completedParts.includes(s.id)).length;
            return (
              <button
                key={exp.id}
                onClick={() => onNavigate(`experiment/${exp.id}`)}
                className="editorial-card editorial-card-hover p-5 text-left flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[11px] font-semibold text-accent-700 dark:text-accent-200">
                      {exp.code}
                    </span>
                    <span className="text-[11px] text-ink-muted dark:text-ink-darkSecondary flex items-center gap-1">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          done === exp.subExperiments.length && done > 0
                            ? 'text-emerald-600'
                            : 'text-gray-300 dark:text-gray-700'
                        }`}
                      />
                      {done}/{exp.subExperiments.length} parts
                    </span>
                  </div>
                  <h3 className="font-display text-[15px] font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-200 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary line-clamp-2">
                    {exp.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {exp.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Portfolio Highlights Grid */}
      <section className="space-y-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
            Academic Portfolio
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-ink dark:text-ink-dark">
            Beyond the Laboratory
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Projects',
              count: `${PROJECTS.length} Builds`,
              desc: 'Civic portals, IoT analytics & cloud-native lab apps.',
              icon: FolderGit2,
              route: 'projects',
            },
            {
              label: 'Hackathons',
              count: `${HACKATHONS.length} Events`,
              desc: 'Smart India Hackathon, Civic Tech & campus sprints.',
              icon: Trophy,
              route: 'hackathons',
            },
            {
              label: 'Skills Matrix',
              count: `${SKILLS.length} Domains`,
              desc: 'Python, Java, C++, SQL, DSA, Cloud & Git workflows.',
              icon: Sparkles,
              route: 'skills',
            },
            {
              label: 'Careers',
              count: `${INTERNSHIPS.length} Intern • ${JOB_ROLES.length} Roles`,
              desc: 'Completed DS internship & cloud/data role roadmaps.',
              icon: Briefcase,
              route: 'careers',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.route)}
                className="editorial-card editorial-card-hover p-5 text-left group"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted dark:bg-surface-darkMuted text-accent-700 dark:text-accent-200 mb-3">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-200">
                    {item.label}
                  </h3>
                  <span className="font-mono text-[10px] text-ink-muted dark:text-ink-darkSecondary shrink-0">
                    {item.count}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ink-secondary dark:text-ink-darkSecondary leading-relaxed">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
