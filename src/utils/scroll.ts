import type { MouseEvent } from 'react';

// Mirrors $small-screen in styles/utilities/_variables.scss.
const MOBILE_BREAKPOINT = 768;
const DURATION_MS = 500;

const animateScroll = (to: number) => {
  const from = window.scrollY;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, to);
    return;
  }

  const start = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - start) / DURATION_MS, 1);

    window.scrollTo(0, from + (to - from) * progress);

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

// Click handler for a link to an element of the same page: scrolls to it in a straight line
// over 500ms. The header is left out of the offset below 768px unless the page is already
// at or past the target, because there it scrolls away with the page.
export const scrollToAnchor = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();

  const target = document.querySelector<HTMLElement>(
    event.currentTarget.getAttribute('href') ?? '',
  );

  if (!target) return;

  const width = document.documentElement.clientWidth;
  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const header = document.querySelector<HTMLElement>('.header');
  const reservesHeader = width >= MOBILE_BREAKPOINT || window.scrollY >= targetTop;
  const offset = reservesHeader && header ? header.offsetHeight : 0;

  animateScroll(targetTop - offset);
};
