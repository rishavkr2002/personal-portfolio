import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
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
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      {/* Engineering grid + restrained multi-point ambient lighting */}
      <div
        className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-85"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.28, 0.48, 0.28], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-[12%] h-96 w-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.2, 0.38, 0.2], scale: [1, 1.05, 1] }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="pointer-events-none absolute bottom-4 left-[8%] h-80 w-80 rounded-full bg-violet-500/14 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm backdrop-blur-md mb-6">
              <MapPin
                className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <span>{PROFILE_DATA.location}</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400">
              Hi, I&apos;m{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {PROFILE_DATA.name}
              </span>
            </p>

            <h1 className="mt-2.5 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
              <span className="block text-accent-gradient pb-1">
                {PROFILE_DATA.name}
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-slate-800 dark:text-slate-100 mt-1.5 tracking-tight">
                Building Digital Experiences Through Code.
              </span>
            </h1>

            <div className="mt-5 inline-flex items-center justify-center lg:justify-start gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 px-3.5 py-2 backdrop-blur-sm">
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono">
                &gt;_
              </span>
              <div
                className="relative h-6 min-w-[11.5rem] flex items-center overflow-hidden"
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
                    transition={{ duration: 0.26 }}
                    className="text-sm sm:text-base font-semibold text-blue-600 dark:text-blue-400 font-mono"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-[17px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
              {PROFILE_DATA.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <motion.a
                href="#projects"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('projects');
                }}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 transition-shadow"
              >
                Explore My Work
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={resumeUrl}
                download={PROFILE_DATA.resumeDownloadFilename}
                onClick={handleResumeDownload}
                aria-busy={isDownloading}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700/90 bg-white/90 dark:bg-slate-900/80 px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 shadow-sm hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {isDownloading ? 'Preparing PDF...' : 'Download Resume'}
              </motion.a>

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

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href={PROFILE_DATA.github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishav Kumar on GitHub"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 group-hover:bg-blue-500/15 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <GitHubIcon className="w-3.5 h-3.5" />
                </span>
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE_DATA.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishav Kumar on LinkedIn"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  <LinkedInIcon className="w-3.5 h-3.5" />
                </span>
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Editorial Framed Portrait Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[20.5rem] sm:max-w-[22.5rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-violet-600/25 blur-2xl"
              />

              <div className="relative surface-card rounded-[1.75rem] p-3 border border-slate-200/90 dark:border-slate-700/60">
                <div className="relative overflow-hidden rounded-[1.25rem] bg-slate-100 dark:bg-slate-900 aspect-square">
                  <img
                    src={PROFILE_DATA.portraitPath}
                    alt={PROFILE_DATA.portraitAlt}
                    width={640}
                    height={640}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-slate-50/90 dark:bg-slate-900/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                      Open to Full Stack &amp; Software Roles
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                    &lt;/&gt;
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 sm:mt-16 flex justify-center">
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('about');
            }}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/50 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
