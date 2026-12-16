import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE_DATA } from '../data/profile';
import type { SectionId } from '../types/portfolio';
import { downloadResumePdf, resolvePublicAssetUrl } from '../utils/resume';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const resumeUrl = resolvePublicAssetUrl(PROFILE_DATA.resumePath);

  const handleResumeDownload = async (event: MouseEvent<HTMLAnchorElement>) => {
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
        'Could not download the resume automatically. Please check that the server is running or use the View Resume preview.',
      );
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE_DATA.animatedRoles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const currentRole = PROFILE_DATA.animatedRoles[roleIndex];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle grid & restrained ambient backdrop */}
      <div
        className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-80"
        aria-hidden="true"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/15"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.25, 0.45, 0.25], scale: [1, 1.06, 1] }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-violet-500/12 blur-3xl dark:bg-violet-500/14"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 backdrop-blur-md mb-6">
              <MapPin
                className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <span>{PROFILE_DATA.location}</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-300">
              {PROFILE_DATA.greeting}
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Building Digital Experiences{' '}
              <span className="text-accent-gradient">Through Code.</span>
            </h1>

            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 min-h-[2rem]">
              <span className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-mono">
                &gt;_
              </span>
              <div
                className="relative h-7 flex items-center overflow-hidden"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -10 }
                    }
                    transition={{ duration: 0.28 }}
                    className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 font-mono"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {PROFILE_DATA.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('projects');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md shadow-blue-600/20 hover:opacity-95 transition-opacity"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={resumeUrl}
                download={PROFILE_DATA.resumeDownloadFilename}
                onClick={handleResumeDownload}
                aria-busy={isDownloading}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/75 px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {isDownloading ? 'Preparing PDF...' : 'Download Resume'}
              </a>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {downloadError ? (
              <p
                role="alert"
                className="mt-3 inline-flex items-center gap-2 text-xs sm:text-sm text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{downloadError}</span>
              </p>
            ) : null}

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">
              <a
                href={PROFILE_DATA.github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishav Kumar on GitHub"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/65 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishav Kumar on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/65 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600/40 via-indigo-500/30 to-violet-600/40 blur-md"
              />
              <div className="relative h-full w-full rounded-full p-1.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-violet-600 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900 border-4 border-white dark:border-[#060913]">
                  <img
                    src={PROFILE_DATA.portraitPath}
                    alt={PROFILE_DATA.portraitAlt}
                    width={640}
                    height={640}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-lg backdrop-blur-md">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2 align-middle" />
                Open to Full Stack &amp; Software Roles
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 sm:mt-20 flex justify-center">
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('about');
            }}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
