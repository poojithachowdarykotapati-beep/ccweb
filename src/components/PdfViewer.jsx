import React, { useState } from 'react';
import { Download, ExternalLink, BookOpenCheck, Maximize2, Minimize2 } from 'lucide-react';

export default function PdfViewer({ url, fileName, title, flipbookUrl, initialHeight = 460 }) {
  const [tall, setTall] = useState(false);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-surface-muted/40 dark:bg-surface-darkMuted/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-surface-dark px-3.5 py-2.5">
        <div className="min-w-0">
          <div className="font-mono text-xs font-medium text-ink dark:text-ink-dark truncate">
            {fileName}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {flipbookUrl && (
            <a
              href={flipbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-800 transition-colors"
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              3D Flipbook
            </a>
          )}
          <button
            onClick={() => setTall((t) => !t)}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {tall ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {tall ? 'Standard' : 'Tall'}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            New Tab
          </a>
          <a
            href={url}
            download={fileName}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
        </div>
      </div>

      <iframe
        title={title || fileName}
        src={`${url}#toolbar=1&navpanes=0&view=FitH`}
        style={{ height: tall ? 760 : initialHeight }}
        className="w-full bg-gray-100 dark:bg-gray-900 border-0 transition-all duration-200"
      />
    </div>
  );
}
