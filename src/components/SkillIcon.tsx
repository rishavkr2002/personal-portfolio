import {
  Atom,
  Box,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  Palette,
  Plug,
  Route,
  Send,
  Server,
  Terminal,
  Webhook,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

const ICON_MAP: Record<string, LucideIcon> = {
  coffee: Coffee,
  terminal: Terminal,
  cpu: Cpu,
  database: Database,
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  zap: Zap,
  server: Server,
  route: Route,
  layers: Layers,
  webhook: Webhook,
  box: Box,
  filecode: FileCode2,
  plug: Plug,
  harddrive: HardDrive,
  gitbranch: GitBranch,
  github: GitBranch,
  codex: Code2,
  send: Send,
  flame: Flame,
};

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = 'w-4 h-4' }: SkillIconProps) {
  if (iconKey === 'github') {
    return <GitHubIcon className={className} />;
  }
  const Icon = ICON_MAP[iconKey] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
