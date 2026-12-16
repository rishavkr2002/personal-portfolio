import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SkillIcon } from '../components/SkillIcon';
import { SKILL_CATEGORIES } from '../data/skills';
import type { SkillCategoryId } from '../types/portfolio';

const FILTER_TABS: readonly { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="skills-heading">
          <SectionHeading
            eyebrow="02 / Technical Skills"
            title="Tools and technologies I build with."
            description="Organized across languages, frontend interfaces, backend frameworks, relational databases, and developer tooling."
          />
        </div>

        <Reveal className="mb-8">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/70 p-1.5 shadow-sm backdrop-blur-md"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-skill-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-sm -z-10"
                    />
                  ) : null}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className={visibleCategories.length === 1 ? 'md:col-span-2' : ''}
              >
                <div className="surface-card surface-card-interactive h-full rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-2.5 py-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                      {category.items.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.items.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="group flex items-center gap-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-slate-50/80 dark:bg-slate-900/75 p-3.5 hover:border-blue-500/45 hover:bg-white dark:hover:bg-slate-900 transition-colors"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 group-hover:border-blue-500/40 group-hover:scale-105 transition-transform">
                          <SkillIcon iconKey={skill.iconKey} className="w-[18px] h-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                            {skill.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                            {skill.context}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
