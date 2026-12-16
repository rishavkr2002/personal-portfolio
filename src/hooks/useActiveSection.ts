import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

export function useActiveSection(
  sectionIds: readonly SectionId[],
): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current: SectionId = sectionIds[0] ?? 'home';

      for (const el of elements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id as SectionId;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0, 0.2, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActiveFromScroll);
    };
  }, [sectionIds]);

  return activeId;
}
