import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Compass, GraduationCap, MapPin, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE_DATA } from '../data/profile';

const ABOUT_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Education',
    detail:
      'MCA candidate at MIT World Peace University, Pune (Expected 2027), following a BCA from BVDU IMED, Pune (8.8/10 CGPA).',
  },
  {
    icon: Compass,
    title: 'Development Interests',
    detail:
      'Building practical full-stack web applications, designing clean REST APIs, and integrating AI capabilities like Google Gemini.',
  },
  {
    icon: Code2,
    title: 'Technical Focus',
    detail:
      'React.js, JavaScript ES6+, Node.js, Express.js, Python, Django REST Framework, Java, and relational databases (MySQL & SQLite).',
  },
  {
    icon: Target,
    title: 'Career Objective',
    detail:
      'Contribute to reliable, well-engineered software products while growing continuously as a Full Stack / Software Developer.',
  },
] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeading
            eyebrow="01 / About Me"
            title="Engineering practical software with clarity and purpose."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="surface-card surface-card-interactive relative h-full overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600"
              />

              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                  Background &amp; Approach
                </p>
                {PROFILE_DATA.aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={`leading-relaxed ${
                      index === 0
                        ? 'text-base sm:text-[17px] font-medium text-slate-900 dark:text-slate-100'
                        : 'text-sm sm:text-base text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 text-slate-700 dark:text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                  {PROFILE_DATA.location}
                </span>
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 text-slate-700 dark:text-slate-200">
                  {PROFILE_DATA.roleTitle}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.06}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="surface-card surface-card-interactive h-full rounded-2xl p-5"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/25 mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
