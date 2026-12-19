import React, { useRef, useState } from 'react';
import {
  Cloud,
  Plus,
  Trash2,
  Pencil,
  ExternalLink,
  Download,
  Upload,
  BookOpen,
  FlaskConical,
  Wrench,
  FolderGit2,
  ArrowLeftRight,
} from 'lucide-react';
import Modal from '../components/Modal';

const TABS = [
  { id: 'modules', label: 'Modules', icon: BookOpen },
  { id: 'experiments', label: 'Experiments', icon: FlaskConical },
  { id: 'tools', label: 'Tools', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
];

const EMPTY_FORM = {
  title: '',
  desc: '',
  category: '',
  link: '',
  code: '',
};

export default function CloudComputingView({ ccData, onUpdateCcData, onNavigate, initialTab }) {
  const [tab, setTab] = useState(initialTab || 'modules');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const importRef = useRef(null);

  const items = ccData?.[tab] || [];

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '',
      desc: item.desc || '',
      category: item.category || '',
      link: item.link || '',
      code: item.code || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const nextList = editingId
      ? items.map((it) => (it.id === editingId ? { ...it, ...form, title: form.title.trim() } : it))
      : [
          ...items,
          {
            id: `${tab}-${Date.now()}`,
            ...form,
            title: form.title.trim(),
            createdAt: new Date().toISOString().slice(0, 10),
          },
        ];
    onUpdateCcData({ ...ccData, [tab]: nextList });
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    onUpdateCcData({ ...ccData, [tab]: items.filter((it) => it.id !== id) });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(ccData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cloud-computing-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        onUpdateCcData({
          modules: Array.isArray(parsed.modules) ? parsed.modules : [],
          experiments: Array.isArray(parsed.experiments) ? parsed.experiments : [],
          tools: Array.isArray(parsed.tools) ? parsed.tools : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        });
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const singularLabel =
    tab === 'modules' ? 'Module' : tab === 'experiments' ? 'Experiment' : tab === 'tools' ? 'Tool' : 'Project';

  return (
    <div className="space-y-6 animate-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-300 mt-0.5">
            <Cloud className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
              Cloud Computing
            </h1>
            <p className="mt-1 text-sm text-ink-secondary dark:text-ink-darkSecondary">
              Your dedicated workspace — add and manage modules, experiments, tools, and projects anytime.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('subjects/ds')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Data Science
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Upload className="h-3.5 w-3.5" />
            Import
          </button>
          <input ref={importRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </button>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add {singularLabel}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          const count = (ccData?.[t.id] || []).length;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                active
                  ? 'border-accent-700 text-accent-800 dark:border-accent-300 dark:text-accent-200'
                  : 'border-transparent text-ink-muted hover:text-ink dark:hover:text-ink-dark'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              <span className="font-mono text-[10px] rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {items.length === 0 ? (
        <div className="clean-card py-16 px-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-300">
            <Cloud className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
              No {singularLabel.toLowerCase()}s added yet
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-darkSecondary max-w-sm mx-auto">
              Click below to add your first Cloud Computing {singularLabel.toLowerCase()}. Entries are saved in your browser and can be exported as JSON anytime.
            </p>
          </div>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-800"
          >
            <Plus className="h-4 w-4" />
            Add {singularLabel}
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((item) => (
            <article key={item.id} className="clean-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {item.category && (
                      <span className="inline-block mb-1 rounded bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                        {item.category}
                      </span>
                    )}
                    <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEdit(item)}
                      title="Edit"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-ink dark:hover:bg-slate-800"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      title="Delete"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {item.desc && (
                  <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {item.desc}
                  </p>
                )}
                {item.code && (
                  <pre className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-[11px] overflow-x-auto max-h-40">
                    {item.code}
                  </pre>
                )}
              </div>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline w-fit"
                >
                  Open Resource <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? `Edit ${singularLabel}` : `Add ${singularLabel}`}
        subtitle="Saved directly in your Cloud Computing workspace."
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-ink-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="cc-item-form"
              className="rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-800"
            >
              {editingId ? 'Save Changes' : `Add ${singularLabel}`}
            </button>
          </>
        }
      >
        <form id="cc-item-form" onSubmit={handleSave} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Title *</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={
                tab === 'modules'
                  ? 'e.g., Module 1: Cloud Foundations & IaaS'
                  : tab === 'experiments'
                  ? 'e.g., Experiment 1: Dockerize a Flask App'
                  : tab === 'tools'
                  ? 'e.g., Docker'
                  : 'e.g., Static Site on AWS S3'
              }
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Tag / Category</span>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g., AWS, Docker, Unit 1, Kubernetes"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Description</span>
            <textarea
              rows={3}
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              placeholder="Brief summary or notes..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">PDF / GitHub / Resource URL</span>
            <input
              type="url"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          {tab === 'experiments' && (
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink dark:text-ink-dark">Commands / Starter Code (Optional)</span>
              <textarea
                rows={4}
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="docker build -t app ."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none"
              />
            </label>
          )}
        </form>
      </Modal>
    </div>
  );
}
