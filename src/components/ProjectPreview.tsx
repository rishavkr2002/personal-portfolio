import { CheckCircle2, Clock, Cpu, GitBranch, Layers, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectPreviewProps {
  kind: ProjectItem['previewKind'];
  title: string;
}

export function ProjectPreview({ kind, title }: ProjectPreviewProps) {
  if (kind === 'interview-ace') {
    return (
      <div
        className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-slate-950 via-[#0c1428] to-[#13112c] p-5 text-slate-100 select-none"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-4">
          <span className="inline-flex items-center gap-1.5 text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            POST /api/evaluate
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/90 px-2.5 py-0.5 text-slate-300 border border-slate-700/70">
            <Clock className="w-3 h-3 text-violet-400" />
            Timer Active
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/85 p-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
              <span>Technical &amp; HR Interview Session</span>
              <span className="font-mono text-blue-400">LocalStorage Synced</span>
            </div>
            <div className="h-2 w-4/5 rounded bg-slate-700/70 mb-1.5" />
            <div className="h-2 w-3/5 rounded bg-slate-800" />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-1 rounded-xl border border-blue-500/30 bg-blue-500/10 p-2.5 flex flex-col justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300">
                AI Score
              </span>
              <span className="text-lg font-bold text-white">0–10</span>
            </div>
            <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-900/85 p-2.5 flex flex-col justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Strengths &amp; Feedback
              </span>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded bg-slate-700/70" />
                <div className="h-1.5 w-4/6 rounded bg-slate-800" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'waitless') {
    return (
      <div
        className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-slate-950 via-[#0a1626] to-[#11192e] p-5 text-slate-100 select-none"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-4">
          <span className="inline-flex items-center gap-1.5 text-sky-300">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            Django REST + SQLite
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-300 border border-amber-500/30">
            UI: Active Dev
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/85 p-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
              <span className="font-mono">UUID Token Lifecycle</span>
              <span className="text-emerald-400 font-mono">transaction.atomic</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <span className="rounded-md bg-blue-500/20 border border-blue-500/30 px-2 py-1 text-blue-300">
                WAITING
              </span>
              <span className="text-slate-600">-&gt;</span>
              <span className="rounded-md bg-violet-500/20 border border-violet-500/30 px-2 py-1 text-violet-300">
                CALLED
              </span>
              <span className="text-slate-600">-&gt;</span>
              <span className="rounded-md bg-emerald-500/20 border border-emerald-500/30 px-2 py-1 text-emerald-300">
                SERVING
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-slate-800 bg-slate-900/85 p-2.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-sky-300">
                <Cpu className="w-3 h-3" />
                Backend APIs
              </span>
              <p className="mt-1 text-xs font-semibold text-slate-100">
                16 APITestCase Tests
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/85 p-2.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-violet-300">
                <GitBranch className="w-3 h-3" />
                Queue Endpoints
              </span>
              <p className="mt-1 text-xs font-semibold text-slate-100">
                Join · Call · Cancel
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-52 w-full rounded-t-2xl border-b border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-slate-900 to-slate-950 p-5 flex items-end"
      aria-hidden="true"
    >
      <p className="font-mono text-xs text-slate-400">{title}</p>
    </div>
  );
}
