import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Clock, Target } from 'lucide-react';
import { INTERNSHIPS, JOB_ROLES } from '../data/libraryData';

export default function CareersView() {
  const [section, setSection] = useState('all');

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Career Pathways
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Internships &amp; Target Job Roles
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Practical internship experience paired with curated target roles across Data Science, Machine Learning, Cloud Architecture, and DevOps.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All Careers (${INTERNSHIPS.length + JOB_ROLES.length})` },
          { id: 'internships', label: `Internships (${INTERNSHIPS.length})` },
          { id: 'roles', label: `Job Roles (${JOB_ROLES.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSection(t.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              section === t.id
                ? 'bg-accent-700 text-white'
                : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(section === 'all' || section === 'internships') && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-accent-700 dark:text-accent-200" />
            Internship Experience &amp; Tracks
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {INTERNSHIPS.map((item) => {
              const completed = item.status === 'Completed';
              return (
                <article
                  key={item.id}
                  className={`editorial-card p-5 space-y-3 ${
                    completed ? 'border-emerald-300/80 dark:border-emerald-800/70' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-accent-700 dark:text-accent-200 font-semibold">
                        {item.domain}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold text-ink dark:text-ink-dark">
                        {item.role}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold shrink-0 ${
                        completed
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-surface-muted text-ink-muted dark:bg-surface-darkMuted dark:text-ink-darkSecondary'
                      }`}
                    >
                      {completed ? <CheckCircle2 className="h-3 w-3" /> : <Target className="h-3 w-3" />}
                      {item.status}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                    <Clock className="h-3 w-3" /> {item.duration}
                  </div>

                  <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {item.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {(section === 'all' || section === 'roles') && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
            <Target className="h-4 w-4 text-accent-700 dark:text-accent-200" />
            Target Job Roles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {JOB_ROLES.map((role) => (
              <article key={role.id} className="editorial-card editorial-card-hover p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] font-semibold text-accent-700 dark:text-accent-200">
                      {role.domain}
                    </span>
                    <span className="rounded bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 text-[10px] text-ink-muted">
                      {role.level}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {role.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-800">
                  {role.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
