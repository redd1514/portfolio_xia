import { useEffect, type RefObject } from 'react';

/**
 * Keeps the sticky masthead out of the way while reading downward and
 * brings it back as soon as the visitor scrolls up. Also drives the
 * reading-progress hairline through the --scroll-progress custom property.
 */
export function useMasthead(header: RefObject<HTMLElement | null>, pinned: boolean) {
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      element.style.setProperty('--scroll-progress', String(max > 0 ? Math.min(1, y / max) : 0));
      element.classList.toggle('is-scrolled', y > 8);
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        const hide = delta > 0 && y > element.offsetHeight * 2 && !pinned
          && !element.querySelector(':focus-visible');
        element.classList.toggle('is-hidden', hide);
        lastY = y;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    if (pinned) element.classList.remove('is-hidden');
    update();
    window.addEventListener('scroll', schedule, options);
    window.addEventListener('resize', schedule, options);
    element.addEventListener('focusin', () => {
      if (element.querySelector(':focus-visible')) element.classList.remove('is-hidden');
    }, options);
    return () => { cancelAnimationFrame(frame); events.abort(); };
  }, [header, pinned]);
}
