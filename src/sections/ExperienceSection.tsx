import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { EXPERIENCES } from '../data/experience';

export function ExperienceSection() {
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

        <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-[9px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500/60 before:to-transparent">
          {EXPERIENCES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-10 top-6 flex h-5 w-5 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-blue-500 bg-white dark:bg-[#060913] text-blue-600 dark:text-blue-400 shadow-sm"
              >
                <Briefcase className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
              </span>

              <article className="surface-card rounded-2xl p-6 sm:p-7 hover:border-blue-500/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                      {item.role}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.period}
                    </span>
                    {item.location ? (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    ) : null}
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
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
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-2.5 py-1 text-xs font-mono text-slate-600 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
