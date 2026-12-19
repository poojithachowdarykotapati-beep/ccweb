import React, { useState } from 'react';
import { Sun, Moon, RotateCcw, Download, Code2, Check } from 'lucide-react';
import { TOTAL_SUB_EXPERIMENTS } from '../data/libraryData';

const SAMPLE_CODE = `import pandas as pd

df = pd.read_csv("students.csv")
print("Dataset shape:", df.shape)
print(df.head(3))`;

export default function SettingsView({
  settings,
  onUpdateSettings,
  completedParts,
  onResetProgress,
  onExportBackup,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    onExportBackup();
    setExported(true);
    setTimeout(() => setExported(false), 1800);
  };

  return (
    <div className="space-y-6 animate-view max-w-4xl">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Preferences &amp; Workspace Data
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Settings
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary">
          Customize your reading theme, code editor typography, and manage local progress saved in your browser.
        </p>
      </div>

      {/* Appearance */}
      <section className="editorial-card p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
          Appearance Theme
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { id: 'light', label: 'Editorial Light', desc: 'Warm ivory canvas with deep indigo accents.', icon: Sun },
            { id: 'dark', label: 'Obsidian Dark', desc: 'Calm charcoal surface for low-light study.', icon: Moon },
          ].map((opt) => {
            const Icon = opt.icon;
            const active = settings.theme === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onUpdateSettings({ theme: opt.id })}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-accent-500 bg-accent-50/70 dark:bg-accent-950/40'
                    : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                }`}
              >
                <div className="rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 p-2">
                  <Icon className="h-4 w-4 text-accent-700 dark:text-accent-200" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink dark:text-ink-dark">{opt.label}</div>
                  <div className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">{opt.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Editor Typography */}
      <section className="editorial-card p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-accent-700 dark:text-accent-200" />
          <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
            Code Lab Editor Preferences
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <label className="space-y-2 block">
            <div className="flex justify-between text-xs font-medium text-ink dark:text-ink-dark">
              <span>Font Size</span>
              <span className="font-mono text-accent-700 dark:text-accent-200">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min={12}
              max={18}
              value={settings.fontSize}
              onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
              className="w-full accent-accent-700"
            />
          </label>

          <div className="space-y-2">
            <div className="text-xs font-medium text-ink dark:text-ink-dark">Tab Width</div>
            <div className="flex gap-2">
              {[2, 4].map((size) => (
                <button
                  key={size}
                  onClick={() => onUpdateSettings({ tabSize: size })}
                  className={`rounded-lg border px-4 py-1.5 font-mono text-xs font-semibold ${
                    settings.tabSize === size
                      ? 'border-accent-700 bg-accent-700 text-white'
                      : 'border-gray-200 dark:border-gray-700 text-ink-secondary dark:text-ink-darkSecondary'
                  }`}
                >
                  {size} spaces
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-1">
          <label className="inline-flex items-center gap-2.5 text-xs font-medium text-ink dark:text-ink-dark cursor-pointer">
            <input
              type="checkbox"
              checked={settings.lineNumbers}
              onChange={(e) => onUpdateSettings({ lineNumbers: e.target.checked })}
              className="rounded accent-accent-700 h-4 w-4"
            />
            Show line numbers
          </label>
          <label className="inline-flex items-center gap-2.5 text-xs font-medium text-ink dark:text-ink-dark cursor-pointer">
            <input
              type="checkbox"
              checked={settings.wordWrap}
              onChange={(e) => onUpdateSettings({ wordWrap: e.target.checked })}
              className="rounded accent-accent-700 h-4 w-4"
            />
            Soft word wrap
          </label>
        </div>

        {/* Live Preview */}
        <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0F1219]">
          <div className="px-3.5 py-2 border-b border-gray-800 text-[10px] font-mono uppercase tracking-wider text-gray-400">
            Live Editor Preview
          </div>
          <div className="flex text-gray-100 p-4 font-mono leading-[1.6]" style={{ fontSize: settings.fontSize }}>
            {settings.lineNumbers && (
              <div className="pr-4 mr-4 border-r border-gray-800 text-gray-500 text-right select-none">
                {SAMPLE_CODE.split('\n').map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
            )}
            <pre className={settings.wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre overflow-x-auto'}>
              {SAMPLE_CODE}
            </pre>
          </div>
        </div>
      </section>

      {/* Local Storage & Progress */}
      <section className="editorial-card p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
          Local Workspace Data
        </h2>
        <p className="text-xs text-ink-secondary dark:text-ink-darkSecondary">
          You have completed{' '}
          <span className="font-mono font-bold text-ink dark:text-ink-dark">
            {completedParts.length} / {TOTAL_SUB_EXPERIMENTS}
          </span>{' '}
          sub-experiments. Progress and code drafts are stored privately in your browser&rsquo;s localStorage.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 px-3.5 py-2 text-xs font-semibold text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {exported ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Download className="h-3.5 w-3.5" />}
            {exported ? 'Exported JSON' : 'Export Progress Backup'}
          </button>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 dark:border-rose-900 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress &amp; Drafts
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-xs text-ink-muted"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
