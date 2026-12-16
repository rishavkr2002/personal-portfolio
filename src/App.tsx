import { MotionConfig } from 'framer-motion';
import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { NotFound } from './components/NotFound';
import { NAV_ITEMS, PROFILE_DATA } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { MainLayout } from './layouts/MainLayout';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { FooterSection } from './sections/FooterSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ResumeSection } from './sections/ResumeSection';
import { SkillsSection } from './sections/SkillsSection';
import type {
  CertificationItem,
  ProjectItem,
  SectionId,
} from './types/portfolio';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((mod) => ({
    default: mod.ProjectModal,
  })),
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((mod) => ({
    default: mod.ResumeModal,
  })),
);
const CertificateModal = lazy(() =>
  import('./components/CertificateModal').then((mod) => ({
    default: mod.CertificateModal,
  })),
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificationItem | null>(null);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const sectionIds = useMemo(
    () => NAV_ITEMS.map((item) => item.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds);

  const handleNavigate = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const isUnknownRoute = pathname !== '/' && pathname !== '/index.html';

  if (isUnknownRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFound
          onReturnHome={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
          }}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <MainLayout
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      >
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationSection onSelectCertificate={setSelectedCertificate} />
        <ResumeSection onOpenResumeModal={() => setIsResumeOpen(true)} />
        <ContactSection />
      </MainLayout>

      <FooterSection onNavigate={handleNavigate} />

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal
          isOpen={isResumeOpen}
          resumePath={PROFILE_DATA.resumePath}
          downloadFilename={PROFILE_DATA.resumeDownloadFilename}
          onClose={() => setIsResumeOpen(false)}
        />
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      </Suspense>
    </MotionConfig>
  );
}

export default App;
