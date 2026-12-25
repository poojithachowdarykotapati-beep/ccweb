import React, { useState } from 'react';
import { Printer, Mail, MapPin, GraduationCap, ExternalLink, Award, CheckCircle2, Code2, Globe } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  CERTIFICATIONS,
  SKILLS,
  HACKATHONS,
  INTERNSHIPS,
  EXPERIMENTS,
} from '../data/libraryData';

export default function ProfileView() {
  const [mode, setMode] = useState('portfolio');
  const completedInternship = INTERNSHIPS.find((i) => i.status === 'Completed');

  return (
    <div className="space-y-6 animate-view">
      {/* Header Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
            Academic Identity &amp; Resume
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
            Profile &amp; CV
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-0.5">
            <button
              onClick={() => setMode('portfolio')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'portfolio'
                  ? 'bg-white dark:bg-slate-700 text-ink dark:text-white shadow-sm'
                  : 'text-ink-muted dark:text-slate-400'
              }`}
            >
              Editorial Profile
            </button>
            <button
              onClick={() => setMode('ats')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'ats'
                  ? 'bg-white dark:bg-slate-700 text-ink dark:text-white shadow-sm'
                  : 'text-ink-muted dark:text-slate-400'
              }`}
            >
              ATS Resume View
            </button>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {mode === 'portfolio' ? (
        <div className="space-y-5">
          {/* Bio Card */}
          <section className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <img
              src={PROFILE.photo}
              alt={PROFILE.displayName}
              className="h-24 w-24 rounded-2xl object-cover ring-2 ring-gray-200 dark:ring-gray-700 shrink-0"
            />
            <div className="flex-1 space-y-2.5">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark">
                  {PROFILE.name}
                </h2>
                <p className="text-sm font-medium text-accent-700 dark:text-accent-200">
                  B.Tech {PROFILE.department} • Roll No: {PROFILE.roll} ({PROFILE.section})
                </p>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
                {PROFILE.bio}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted dark:text-ink-darkSecondary pt-1">
                <a
                  href={PROFILE.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent-700 dark:text-emerald-300 hover:underline"
                >
                  <GraduationCap className="h-3.5 w-3.5" /> {PROFILE.university}
                  <ExternalLink className="h-3 w-3 opacity-75" />
                </a>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
                </span>
                <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:text-accent-700 dark:hover:text-emerald-300">
                  <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-ink dark:text-ink-dark hover:border-accent-500 hover:text-accent-700 dark:hover:text-emerald-300 transition-colors"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-ink dark:text-ink-dark hover:border-accent-500 hover:text-accent-700 dark:hover:text-emerald-300 transition-colors"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-foundation-300 dark:border-foundation-600/60 bg-foundation-100 dark:bg-foundation-700/20 px-3 py-1.5 text-xs font-semibold text-foundation-700 dark:text-foundation-200 hover:border-accent-500 transition-colors"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  LeetCode <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-accent-200 dark:border-accent-800 bg-accent-50 dark:bg-accent-950/60 px-3 py-1.5 text-xs font-semibold text-accent-800 dark:text-emerald-300 hover:bg-accent-100 dark:hover:bg-accent-900/50 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  MBU Website <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </section>

          <div className="grid lg:grid-cols-2 gap-5">
            {/* Academic & Mentorship */}
            <section className="editorial-card p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                Education &amp; Academic Details
              </h3>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                <div>
                  <dt className="text-ink-muted">Institution</dt>
                  <dd className="font-semibold text-ink dark:text-ink-dark mt-0.5">
                    <a
                      href={PROFILE.universityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-700 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
                    >
                      {PROFILE.university} <ExternalLink className="h-3 w-3" />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Department</dt>
                  <dd className="font-semibold text-ink dark:text-ink-dark mt-0.5">{PROFILE.department}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Section / Batch</dt>
                  <dd className="font-semibold text-ink dark:text-ink-dark mt-0.5">{PROFILE.section} • {PROFILE.batch}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Course Faculty</dt>
                  <dd className="font-semibold text-ink dark:text-ink-dark mt-0.5">Prof. {PROFILE.professor}</dd>
                </div>
              </dl>

              {/* Academic History Timeline */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Academic Qualifications
                </div>
                <ol className="space-y-2.5 border-l-2 border-accent-200 dark:border-accent-800 pl-3.5">
                  {(PROFILE.education || []).map((ed) => (
                    <li key={ed.level} className="relative text-xs">
                      <span className="absolute -left-[20px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-600 ring-4 ring-[#FFFCF7] dark:ring-[#13231B]" />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-ink dark:text-ink-dark">{ed.level}</span>
                        <span className="rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800 px-2 py-0.5 font-mono text-[10px] font-bold text-accent-800 dark:text-emerald-300">
                          {ed.score}
                        </span>
                      </div>
                      <div className="text-ink-secondary dark:text-ink-darkSecondary mt-0.5">
                        {ed.url ? (
                          <a href={ed.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-700 dark:hover:text-emerald-300 underline decoration-dotted">
                            {ed.institution}
                          </a>
                        ) : (
                          ed.institution
                        )}
                        {ed.program ? ` • ${ed.program}` : ''}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {completedInternship && (
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Completed Internship
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-ink dark:text-ink-dark">
                    {completedInternship.role}
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                    {completedInternship.desc}
                  </p>
                </div>
              )}
            </section>

            {/* Skills Snapshot */}
            <section className="editorial-card p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                Technical Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-muted/60 dark:bg-surface-darkMuted px-3 py-1.5 text-xs font-medium text-ink dark:text-ink-dark"
                  >
                    {s.name}
                    <span className="ml-1.5 font-mono text-[10px] text-ink-muted">{s.level}</span>
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Certs Summary */}
          <section className="editorial-card p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark flex items-center gap-2">
              <Award className="h-4 w-4 text-accent-700 dark:text-accent-200" />
              Verified Certifications ({CERTIFICATIONS.length})
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-gray-200/80 dark:border-gray-800 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink dark:text-ink-dark truncate">{c.title}</div>
                    <div className="text-[11px] text-ink-muted truncate">{c.provider}</div>
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted shrink-0">{c.issueDate}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* Clean ATS Document View */
        <article className="editorial-card max-w-4xl mx-auto p-8 sm:p-12 bg-white text-gray-900 dark:bg-white dark:text-gray-900 space-y-6">
          <header className="border-b-2 border-gray-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900">
                {PROFILE.name}
              </h2>
              <p className="text-sm text-gray-700 mt-0.5">
                B.Tech Computer Science &amp; Engineering (Data Science) • {PROFILE.university}
              </p>
            </div>
            <div className="text-[11px] text-gray-600 sm:text-right space-y-0.5 font-mono shrink-0 whitespace-nowrap">
              <div>{PROFILE.email}</div>
              <div>Roll: {PROFILE.roll} | {PROFILE.location}</div>
              <div>github.com/poojithachowdarykotapati-beep</div>
              <div>leetcode.com/u/kotapatipoojitha</div>
              <div>linkedin.com/in/poojitha-kotapati-b25880322</div>
            </div>
          </header>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Summary
            </h3>
            <p className="text-xs leading-relaxed text-gray-700">{PROFILE.bio}</p>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Education
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <div>
                  <span className="font-bold">{PROFILE.university}</span> (mbu.asia) — B.Tech in {PROFILE.department}
                </div>
                <span className="font-mono text-gray-600">{PROFILE.batch}</span>
              </div>
              <p className="text-[11px] text-gray-600">
                Completed {EXPERIMENTS.length} structured Data Science laboratory practicals (Pandas, NumPy, Visualization, Time Series, Scraping, K-Means, NLP).
              </p>
              <div className="flex justify-between text-xs">
                <div>
                  <span className="font-bold">Vardhan Reddy Junior College, Nellore</span> — Intermediate
                </div>
                <span className="font-mono font-semibold text-gray-700">97.7 percentile</span>
              </div>
              <div className="flex justify-between text-xs">
                <div>
                  <span className="font-bold">DNR Girls School</span> — SSC (10th)
                </div>
                <span className="font-mono font-semibold text-gray-700">88 percentile</span>
              </div>
            </div>
          </section>

          {completedInternship && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
                Experience
              </h3>
              <div className="flex justify-between text-xs font-bold">
                <span>{completedInternship.role} — Skill Nexis</span>
                <span className="font-mono font-normal text-gray-600">Dec 2026</span>
              </div>
              <p className="text-xs text-gray-700 mt-1">{completedInternship.desc}</p>
            </section>
          )}

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Technical Skills
            </h3>
            <p className="text-xs text-gray-700">
              {SKILLS.map((s) => s.name).join(' • ')}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Selected Projects
            </h3>
            <div className="space-y-2">
              {PROJECTS.map((p) => (
                <div key={p.id} className="text-xs">
                  <span className="font-bold">{p.name}</span> ({p.track}) — {p.desc}{' '}
                  <span className="font-mono text-[10px] text-gray-600">
                    [{(p.technologies || []).join(', ')}]
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Hackathons
            </h3>
            <ul className="space-y-1 text-xs text-gray-700 list-disc pl-4">
              {HACKATHONS.map((h) => (
                <li key={h.id}>
                  <span className="font-semibold">{h.title}</span> ({h.status}) — {h.theme}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2 text-gray-900">
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-700">
              {CERTIFICATIONS.map((c) => (
                <div key={c.id} className="flex justify-between gap-2">
                  <span className="truncate">{c.title} — {c.provider}</span>
                  <span className="font-mono text-[10px] text-gray-500 shrink-0">{c.issueDate}</span>
                </div>
              ))}
            </div>
          </section>
        </article>
      )}
    </div>
  );
}
