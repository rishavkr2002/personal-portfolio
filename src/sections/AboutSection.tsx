import { Code2, Compass, GraduationCap, Target } from 'lucide-react';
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
              {PROFILE_DATA.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>Based in {PROFILE_DATA.location}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE_DATA.roleTitle}</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.06}>
                  <div className="surface-card h-full rounded-2xl p-5 hover:border-blue-500/40 transition-colors">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-3.5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
