import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Download, Eye, FileText } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { PROFILE_DATA } from '../data/profile';
import { downloadResumePdf, resolvePublicAssetUrl } from '../utils/resume';

interface ResumeSectionProps {
  onOpenResumeModal: () => void;
}

export function ResumeSection({ onOpenResumeModal }: ResumeSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const resumeUrl = resolvePublicAssetUrl(PROFILE_DATA.resumePath);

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
      await downloadResumePdf(
        PROFILE_DATA.resumePath,
        PROFILE_DATA.resumeDownloadFilename,
      );
    } catch {
      setDownloadError(
        'Could not download the resume automatically. Try opening the preview or reloading the page.',
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-16 sm:py-20 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-gradient-to-br from-[#060b19] via-[#0c1631] to-[#171232] p-8 sm:p-11 text-white shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 text-xs font-mono text-blue-200 mb-4">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Curriculum Vitae · PDF</span>
                </div>
                <h2
                  id="resume-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                >
                  Need a concise summary for hiring review?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Preview or download my latest resume covering my MCA &amp; BCA
                  academic record, web development internships, technical stack,
                  and full-stack projects.
                </p>
                {downloadError ? (
                  <p
                    role="alert"
                    className="mt-3 inline-flex items-center gap-2 text-xs sm:text-sm text-rose-300"
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{downloadError}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <motion.a
                  href={resumeUrl}
                  download={PROFILE_DATA.resumeDownloadFilename}
                  onClick={handleDownload}
                  aria-busy={isDownloading}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/30 hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  {isDownloading ? 'Preparing PDF...' : 'Download Resume'}
                </motion.a>

                <motion.button
                  type="button"
                  onClick={onOpenResumeModal}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/70 px-5 py-3 text-sm sm:text-base font-semibold text-slate-100 hover:border-blue-400/70 hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  View Resume
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
