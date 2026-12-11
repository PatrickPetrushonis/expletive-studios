import { useEffect, useRef, useState } from 'react';

// Mirrors $small-screen in styles/utilities/_variables.scss.
const MOBILE_BREAKPOINT = 768;

export type HeaderPlacement = {
  position: 'absolute' | 'fixed';
  top: number;
};

const FIXED: HeaderPlacement = { position: 'fixed', top: 0 };

// Below 768px the header scrolls away with the page when the page scrolls down. When the
// page scrolls up it follows the scroll position upward, one header height above the
// viewport top, and becomes fixed at the top once the scroll position reaches it. A scroll
// down also closes the menu. The returned placement is null until the first change; the
// stylesheet's own position applies until then. From 768px up the header is fixed.
export const useHeaderReveal = (closeNav: () => void) => {
  const ref = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<HeaderPlacement | null>(null);
  // The header's position and top as they apply now: the stylesheet's absolute at 0.
  const current = useRef<HeaderPlacement>({ position: 'absolute', top: 0 });
  const firstScrollUp = useRef(true);
  const lastScrollTop = useRef(0);

  useEffect(() => {
    const place = (next: HeaderPlacement) => {
      if (current.current.position === next.position && current.current.top === next.top) return;

      current.current = next;
      setPlacement(next);
    };

    const onScroll = () => {
      if (document.documentElement.clientWidth >= MOBILE_BREAKPOINT) return;

      const header = ref.current;

      if (!header) return;

      const scrollTop = window.scrollY;

      if (scrollTop > lastScrollTop.current) {
        if (firstScrollUp.current && current.current.position === 'fixed') {
          place({ position: 'absolute', top: Math.max(scrollTop, 0) });
        }

        firstScrollUp.current = false;
        closeNav();
      } else {
        const headerTop = current.current.top;

        if (
          !firstScrollUp.current &&
          scrollTop > 0 &&
          headerTop < scrollTop - header.offsetHeight
        ) {
          place({ position: current.current.position, top: scrollTop - header.offsetHeight });
        }

        if (headerTop > scrollTop) place(FIXED);

        firstScrollUp.current = true;
      }

      lastScrollTop.current = scrollTop;
    };

    const onResize = () => {
      if (document.documentElement.clientWidth >= MOBILE_BREAKPOINT) place(FIXED);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [closeNav]);

  return [ref, placement] as const;
};
