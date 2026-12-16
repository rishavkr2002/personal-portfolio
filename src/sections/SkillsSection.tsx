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
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 p-1.5"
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, catIndex) => (
            <Reveal
              key={category.id}
              delay={catIndex * 0.05}
              className={
                visibleCategories.length === 1 ? 'md:col-span-2' : ''
              }
            >
              <div className="surface-card h-full rounded-2xl p-6">
                <div className="mb-5">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-slate-50/70 dark:bg-slate-900/75 p-3.5 hover:border-blue-500/45 hover:bg-white dark:hover:bg-slate-900 transition-all"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                        <SkillIcon iconKey={skill.iconKey} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                          {skill.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {skill.context}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
