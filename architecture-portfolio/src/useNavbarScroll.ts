import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

const reducedMotion = '(prefers-reduced-motion: reduce)';

export function useNavbarScroll(closeMenu: () => void) {
  const scrolling = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const events = new AbortController();
    const stop = () => scrolling.current?.kill();
    const preference = window.matchMedia(reducedMotion);
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'hashchange', 'pagehide']) {
      window.addEventListener(event, stop, { passive: true, signal: events.signal });
    }
    preference.addEventListener('change', () => {
      if (preference.matches) scrolling.current?.progress(1);
    }, { signal: events.signal });
    return () => { events.abort(); stop(); };
  }, []);

  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const { hash } = event.currentTarget;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    closeMenu();
    scrolling.current?.kill();
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);

    const finish = () => {
      scrolling.current = null;
      const heading = target.querySelector<HTMLElement>('h1, h2') ?? target;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    };
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    // The sticky masthead reappears while travelling upward, so leave room for it.
    const top = window.scrollY + target.getBoundingClientRect().top;
    const headerRoom = top < window.scrollY ? document.querySelector<HTMLElement>('.masthead')?.offsetHeight ?? 0 : 0;
    const destination = gsap.utils.clamp(0, Math.max(0, maxY), top - headerRoom);
    const distance = Math.abs(destination - window.scrollY);
    if (distance < 2 || window.matchMedia(reducedMotion).matches) {
      target.scrollIntoView({ behavior: 'instant' });
      finish();
      return;
    }
    scrolling.current = gsap.to(window, {
      scrollTo: { y: destination, autoKill: true },
      duration: Math.min(1.8, .9 + distance / 3000),
      ease: 'power3.inOut',
      onComplete: finish,
      onInterrupt: () => { scrolling.current = null; },
    });
  };
}
