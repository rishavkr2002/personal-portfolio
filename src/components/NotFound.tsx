import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundProps {
  onReturnHome: () => void;
}

export function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center">
        <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-2">
          Error 404
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          The page you requested does not exist on this portfolio. Return to the
          main overview to explore projects, skills, and experience.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Portfolio
        </button>
      </div>
    </main>
  );
}
