import type { ReactNode } from 'react';
import type { ThemeMode } from '../hooks/useTheme';
import type { NavItem, SectionId } from '../types/portfolio';
import { BackToTop } from '../components/BackToTop';
import { Navbar } from '../components/Navbar';

interface MainLayoutProps {
  children: ReactNode;
  navItems: readonly NavItem[];
  activeSection: SectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (id: SectionId) => void;
}

export function MainLayout({
  children,
  navItems,
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col relative bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        items={navItems}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onNavigate={onNavigate}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <BackToTop />
    </div>
  );
}
