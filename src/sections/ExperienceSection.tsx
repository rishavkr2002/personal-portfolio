import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { EXPERIENCES } from '../data/experience';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeading
            eyebrow="03 / Experience"
            title="Hands-on web development internships."
            description="Practical experience building responsive, cross-browser user interfaces and collaborating with development teams."
          />
        </div>

        <div className="relative pl-7 sm:pl-12 space-y-8 before:absolute before:left-[11px] sm:before:left-[17px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-indigo-500/50 before:to-transparent">
          {EXPERIENCES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-7 sm:-left-12 top-6 flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-blue-500/60 bg-white dark:bg-[#040711] text-blue-600 dark:text-blue-400 shadow-sm shadow-blue-500/20"
              >
                <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
              </span>

              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.2 }}
                className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                      {item.role}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 mt-1">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-3 py-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                      {item.period}
                    </span>
                    {item.location ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-3 py-1.5">
                        <MapPin className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
                        {item.location}
                      </span>
                    ) : null}
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/80 px-2.5 py-1 text-xs font-mono text-slate-600 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
