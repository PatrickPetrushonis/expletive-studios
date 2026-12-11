import type { MouseEvent } from 'react';

// Click handler for a link to an element of the same page ('#id'): scrolls to it, or jumps when the
// visitor prefers reduced motion. The target's scroll-margin-top (_content.scss) keeps the fixed header
// clear of it.
export const scrollToAnchor = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();

  const href = event.currentTarget.getAttribute('href');

  if (!href) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector(href)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
};
