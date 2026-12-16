import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl mb-12 ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-3.5`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
