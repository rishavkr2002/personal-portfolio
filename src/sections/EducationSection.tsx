import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, Expand, GraduationCap, School } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { CERTIFICATIONS, EDUCATION_ITEMS } from '../data/education';
import type { CertificationItem } from '../types/portfolio';

interface EducationSectionProps {
  onSelectCertificate: (certificate: CertificationItem) => void;
}

export function EducationSection({
  onSelectCertificate,
}: EducationSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const primaryDegrees = EDUCATION_ITEMS.filter((item) => item.isPrimary);
  const schooling = EDUCATION_ITEMS.filter((item) => !item.isPrimary);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="education-heading">
          <SectionHeading
            eyebrow="05 / Education & Certifications"
            title="Academic background and verified credentials."
            description="Postgraduate and undergraduate computer applications training paired with full-stack web development certification."
          />
        </div>

        {/* Prioritized Higher Education: MCA & BCA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {primaryDegrees.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.08}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2 }}
                className="surface-card surface-card-interactive relative h-full overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600"
                />

                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/25">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-3 py-1.5 text-xs font-mono text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-50">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400">
                  {edu.institution}
                </p>

                {edu.focusSummary ? (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {edu.focusSummary}
                  </p>
                ) : null}

                {edu.scoreLabel ? (
                  <div className="mt-5 inline-flex items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                    {edu.scoreLabel}
                  </div>
                ) : null}
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* Schooling: Class XII & Class X */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {schooling.map((edu, index) => (
            <Reveal key={edu.id} delay={0.12 + index * 0.06}>
              <article className="surface-card surface-card-interactive rounded-2xl p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70">
                    <School className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      {edu.institution}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                      {edu.period}
                    </p>
                  </div>
                </div>
                {edu.scoreLabel ? (
                  <span className="shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                    {edu.scoreLabel}
                  </span>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Verified Certification */}
        <div id="certifications" className="mt-14">
          <Reveal>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 mb-6 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Award className="w-4 h-4" aria-hidden="true" />
              </span>
              Certifications
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <Reveal key={cert.id}>
                <article className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25 px-3 py-1 text-xs font-medium mb-3">
                        Verified Credential
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                        {cert.title}
                      </h4>
                      <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 mt-1">
                        {cert.issuer}
                      </p>
                      <p className="mt-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                        Certificate ID: {cert.certificateId}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cert.skillsCovered.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {cert.imagePath ? (
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      >
                        <Expand className="w-4 h-4" aria-hidden="true" />
                        Inspect Certificate
                      </button>
                    ) : null}
                  </div>

                  {cert.imagePath ? (
                    <div className="md:col-span-5">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        aria-label={`Open full preview of ${cert.title}`}
                        className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-950 p-2 shadow-lg focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                      >
                        <div className="relative overflow-hidden rounded-xl">
                          <img
                            src={cert.imagePath}
                            alt={cert.imageAlt ?? cert.title}
                            loading="lazy"
                            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-3.5 py-1.5 text-xs font-medium text-white border border-white/15 backdrop-blur-md">
                              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                              View Full Certificate
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
