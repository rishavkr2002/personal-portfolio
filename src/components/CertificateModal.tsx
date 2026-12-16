import { AnimatePresence, motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { CertificationItem } from '../types/portfolio';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useModalBehavior(Boolean(certificate), onClose);

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090f1f] p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/25">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50"
                  >
                    {certificate.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {certificate.issuer} · Certificate ID:{' '}
                    <span className="font-mono text-slate-700 dark:text-slate-300">
                      {certificate.certificateId}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {certificate.imagePath ? (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
                <img
                  src={certificate.imagePath}
                  alt={certificate.imageAlt ?? certificate.title}
                  className="w-full h-auto object-contain max-h-[68vh] mx-auto rounded-lg"
                />
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
