import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { downloadResumePdf, resolvePublicAssetUrl } from '../utils/resume';

interface ResumeModalProps {
  isOpen: boolean;
  resumePath: string;
  downloadFilename: string;
  onClose: () => void;
}

export function ResumeModal({
  isOpen,
  resumePath,
  downloadFilename,
  onClose,
}: ResumeModalProps) {
  useModalBehavior(isOpen, onClose);

  const resumeUrl = resolvePublicAssetUrl(resumePath);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownload = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    if (isDownloading) {
      return;
    }
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadResumePdf(resumePath, downloadFilename);
    } catch {
      setDownloadError(
        'Could not download the PDF automatically. Try using "Open Tab" to save the file.',
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] overflow-hidden shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-50"
                  >
                    Rishav Kumar — Resume
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {downloadFilename}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  download={downloadFilename}
                  onClick={handleDownload}
                  aria-busy={isDownloading}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  {isDownloading ? 'Preparing...' : 'Download'}
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors"
                >
                  Open Tab
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {downloadError ? (
              <div
                role="alert"
                className="mx-4 mt-3 flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{downloadError}</span>
              </div>
            ) : null}

            <div className="flex-1 bg-slate-100 dark:bg-slate-950 p-2 sm:p-4 overflow-hidden">
              <iframe
                src={resumeUrl}
                title="Rishav Kumar Resume PDF Preview"
                className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
