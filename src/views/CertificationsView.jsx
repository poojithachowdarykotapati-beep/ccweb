import React, { useState } from 'react';
import { Award, ExternalLink, Download, Eye, Calendar, FileText, Image as ImageIcon } from 'lucide-react';
import { CERTIFICATIONS } from '../data/libraryData';
import Modal from '../components/Modal';

export default function CertificationsView() {
  const [track, setTrack] = useState('All');
  const [preview, setPreview] = useState(null);

  const tracks = ['All', ...Array.from(new Set(CERTIFICATIONS.map((c) => c.track)))];
  const filtered = track === 'All' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.track === track);

  const isImage = (cert) => cert?.fileType?.startsWith('image/');

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Verified Learning Credentials
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Certifications ({CERTIFICATIONS.length})
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Official completion certificates, job simulations, and internship credentials with inline PDF/image previews and direct verification links.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tracks.map((t) => (
          <button
            key={t}
            onClick={() => setTrack(t)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              track === t
                ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cert) => (
          <article
            key={cert.id}
            className="editorial-card editorial-card-hover overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Clean credential header strip */}
              <div className="h-28 bg-gradient-to-br from-accent-50 via-white to-slate-100 dark:from-accent-950/50 dark:via-surface-dark dark:to-surface-darkMuted border-b border-gray-100 dark:border-gray-800 p-4 flex flex-col justify-between relative overflow-hidden">
                {isImage(cert) && cert.fileUrl ? (
                  <img
                    src={cert.fileUrl}
                    alt={cert.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-surface-dark shadow-sm border border-gray-200/70 dark:border-gray-700 text-accent-700 dark:text-accent-200">
                        <Award className="h-4 w-4" />
                      </span>
                      <span className="rounded-md bg-white/90 dark:bg-surface-dark/90 border border-gray-200/70 dark:border-gray-700 px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary flex items-center gap-1">
                        {isImage(cert) ? <ImageIcon className="h-3 w-3" /> : <FileText className="h-3 w-3" />}
                        {isImage(cert) ? 'JPG' : 'PDF'}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-accent-800 dark:text-accent-200 truncate">
                      {cert.provider}
                    </div>
                  </>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted dark:text-ink-darkSecondary mb-2">
                  <span className="font-mono text-[10px] font-semibold text-accent-700 dark:text-accent-200">
                    {cert.track}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {cert.issueDate}
                  </span>
                </div>

                <h2 className="font-display text-sm font-bold text-ink dark:text-ink-dark leading-snug">
                  {cert.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-ink-muted dark:text-ink-darkSecondary">
                  {cert.provider}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary line-clamp-2">
                  {cert.desc}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {(cert.skills || []).slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="rounded bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2">
              <button
                onClick={() => setPreview(cert)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-800 transition-colors"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>

              <div className="flex items-center gap-2">
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <a
                  href={cert.fileUrl}
                  download={cert.fileName}
                  title="Download certificate"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 p-1.5 text-ink-muted hover:text-ink dark:hover:text-ink-dark"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Preview Modal */}
      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title={preview?.title || ''}
        subtitle={preview ? `${preview.provider} • Issued ${preview.issueDate}` : ''}
        maxWidth="max-w-4xl"
        footer={
          preview && (
            <>
              {preview.verifyUrl && (
                <a
                  href={preview.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                >
                  Verify Credential <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={preview.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 px-3.5 py-2 text-xs font-medium text-ink dark:text-ink-dark"
              >
                Open in New Tab <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={preview.fileUrl}
                download={preview.fileName}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-800"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </>
          )
        }
      >
        {preview && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {preview.desc}
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-100 dark:bg-gray-900">
              {isImage(preview) ? (
                <img
                  src={preview.fileUrl}
                  alt={preview.title}
                  className="w-full h-auto max-h-[65vh] object-contain mx-auto"
                />
              ) : (
                <iframe
                  title={preview.title}
                  src={`${preview.fileUrl}#toolbar=1&navpanes=0&view=FitH`}
                  className="w-full h-[60vh] border-0"
                />
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
