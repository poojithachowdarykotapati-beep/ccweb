import React from 'react';
import {
  Mail,
  Phone,
  Globe,
  ExternalLink,
  GraduationCap,
  Briefcase,
  BookOpen,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { FACULTY_PROFILE } from '../data/facultyData';

export default function FacultyView({ onNavigate }) {
  const f = FACULTY_PROFILE;

  return (
    <div className="space-y-6 animate-view">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-300">
          MBU · CSE (Data Science) &amp; Cloud Computing
        </div>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Faculty Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Course instructor profile, academic background, research publications, and intellectual property.
        </p>
      </div>

      {/* Hero Profile Card */}
      <section className="clean-card overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-accent-800 via-accent-600 to-[#C5A57E]" />
        <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
          <img
            src={f.photo}
            alt={`${f.name} portrait`}
            className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover ring-4 ring-accent-50 dark:ring-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm shrink-0 bg-slate-100"
          />

          <div className="flex-1 min-w-0 space-y-2.5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {f.name}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-accent-700 dark:text-accent-400">
                {f.role} · {f.institution}
              </p>
              <p className="mt-1 text-xs sm:text-sm italic text-slate-600 dark:text-slate-300">
                {f.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${f.email}`}
                className="btn-aurora inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Faculty
              </a>
              <a
                href={f.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <Globe className="h-3.5 w-3.5 text-accent-700 dark:text-accent-400" />
                bosubabu.com
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={f.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
              >
                <img src={f.youtubeLogo} alt="" aria-hidden="true" className="h-3.5 w-4" />
                YouTube Channel
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-end shrink-0 pl-4 border-l border-slate-200 dark:border-slate-800">
            <img
              src={f.universityLogo}
              alt="Mohan Babu University logo"
              className="h-14 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200"
            />
            <span className="mt-2 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400">
              {f.tenure}
            </span>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          {f.highlights.map((h, idx) => (
            <div
              key={h.label}
              className={`px-5 py-3.5 ${idx !== 0 ? 'sm:border-l border-slate-200 dark:border-slate-800' : ''}`}
            >
              <div className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                {h.value}
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {h.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{h.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction & Current Institution */}
      <div className="grid lg:grid-cols-3 gap-5">
        <section className="clean-card p-6 lg:col-span-2 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-700 dark:text-accent-400" />
            Introduction &amp; Expertise
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {f.summary}
          </p>

          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            <a
              href={`mailto:${f.email}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-xs hover:border-accent-400 transition-colors"
            >
              <Mail className="h-4 w-4 text-accent-700 dark:text-accent-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</div>
                <div className="font-mono font-semibold text-slate-900 dark:text-white truncate">{f.email}</div>
              </div>
            </a>
            <a
              href={`tel:${f.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-xs hover:border-accent-400 transition-colors"
            >
              <Phone className="h-4 w-4 text-accent-700 dark:text-accent-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Mobile</div>
                <div className="font-mono font-semibold text-slate-900 dark:text-white">{f.phoneDisplay}</div>
              </div>
            </a>
          </div>

          <div className="pt-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Skills &amp; Research Domains
            </div>
            <div className="flex flex-wrap gap-2">
              {f.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-3 py-1 text-xs font-semibold text-accent-800 dark:text-accent-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="clean-card p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Current Institution
            </h2>
            <img
              src={f.universityLogo}
              alt="Mohan Babu University"
              className="h-14 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 lg:hidden"
            />
            <div>
              <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                Mohan Babu University
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Computer Science and Engineering (Data Science)
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 text-xs">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Current Position
              </div>
              <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Assistant Professor
              </div>
              <div className="text-slate-600 dark:text-slate-300 mt-0.5">{f.tenure}</div>
            </div>
          </div>

          {onNavigate && (
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => onNavigate('subjects/cc')}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-accent-400 transition-colors"
              >
                <span>Open Cloud Computing</span>
                <ArrowRight className="h-3.5 w-3.5 text-accent-700 dark:text-accent-400" />
              </button>
              <button
                onClick={() => onNavigate('subjects/ds')}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-accent-400 transition-colors"
              >
                <span>Open Data Science</span>
                <ArrowRight className="h-3.5 w-3.5 text-accent-700 dark:text-accent-400" />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Education & Experience */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="clean-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-accent-700 dark:text-accent-400" />
            Education
          </h2>
          <ol className="space-y-3.5 border-l-2 border-accent-200 dark:border-accent-900 pl-4">
            {f.education.map((edu) => (
              <li key={edu.degree} className="relative">
                <span className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full bg-accent-600 ring-4 ring-white dark:ring-[#111827]" />
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </div>
                <div className="text-xs font-medium text-accent-700 dark:text-accent-400 mt-0.5">
                  {edu.institution} · {edu.period}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {edu.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="clean-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-accent-700 dark:text-accent-400" />
            Experience
          </h2>
          <ol className="space-y-3.5 border-l-2 border-slate-200 dark:border-slate-700 pl-4">
            {f.experience.map((exp) => (
              <li key={`${exp.title}-${exp.org}`} className="relative">
                <span className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full bg-slate-400 dark:bg-slate-500 ring-4 ring-white dark:ring-[#111827]" />
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {exp.title}
                </div>
                <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-0.5">
                  {exp.org} · <span className="text-accent-700 dark:text-accent-400">{exp.period}</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {exp.location}
                </div>
                {exp.links && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {exp.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10.5px] font-semibold text-accent-700 dark:text-accent-300 hover:bg-accent-50 dark:hover:bg-accent-950/60"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Research & Intellectual Property */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="clean-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-accent-700 dark:text-accent-400" />
            Research &amp; Academic Contributions
          </h2>
          <div className="space-y-2.5">
            {f.researchContributions.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                  <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  {item.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="clean-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-accent-700 dark:text-accent-400" />
            Innovation &amp; Intellectual Property
          </h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            IPv16 is proposed as a next-generation internet architecture highlighting scalable connectivity, IoT, and deep-space communications.
          </p>
          <div className="space-y-2.5">
            {f.intellectualProperty.map((ip) => (
              <div
                key={ip.title}
                className="rounded-xl bg-accent-50/60 dark:bg-accent-950/40 border border-accent-200/80 dark:border-accent-800/60 p-3.5"
              >
                <div className="text-xs font-bold text-accent-900 dark:text-accent-200">
                  {ip.title}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  {ip.desc}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Academic and career details sourced from the MBU Data Science Digital Library reference portal and should be verified with official university records.
      </p>
    </div>
  );
}
