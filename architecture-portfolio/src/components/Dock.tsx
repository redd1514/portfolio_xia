import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { sections } from '../data/portfolio';

type Props = {
  open: boolean;
  follow: (event: MouseEvent<HTMLAnchorElement>) => void;
  onEscape: () => void;
};

const tracked = [...sections.map(section => section.id), 'contact'];
const desktopDock = '(min-width: 760px) and (hover: hover) and (prefers-reduced-motion: no-preference)';
/** Largest scale an item reaches under the pointer, and how far (px) the swell spreads. */
const MAGNIFY = 0.14;
const REACH = 130;

/**
 * Centered, macOS-dock style navigation: a glass pill whose items swell
 * toward the pointer, a highlight that glides between them, and a small
 * "running app" dot under the section currently in view.
 */
export function Dock({ open, follow, onEscape }: Props) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  // Mark the section in the middle of the viewport.
  useEffect(() => {
    const targets = tracked.map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(target => observer.observe(target));
    const atTop = () => { if (window.scrollY < 120) setCurrent(null); };
    window.addEventListener('scroll', atTop, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', atTop); };
  }, []);

  // Dock magnification and the gliding hover highlight.
  useEffect(() => {
    const element = nav.current!;
    const links = [...element.querySelectorAll<HTMLAnchorElement>('a')];
    const query = window.matchMedia(desktopDock);
    let frame = 0;
    let pointerX = 0;

    const magnify = () => {
      frame = 0;
      for (const link of links) {
        const box = link.getBoundingClientRect();
        const distance = Math.abs(pointerX - (box.left + box.width / 2));
        const swell = Math.max(0, 1 - distance / REACH);
        link.style.setProperty('--mag', String(1 + MAGNIFY * swell * swell));
      }
    };
    const move = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      if (!frame) frame = requestAnimationFrame(magnify);
    };
    const highlight = (event: PointerEvent) => {
      const link = (event.target as HTMLElement).closest('a');
      if (!link || link.classList.contains('contact-nav')) { element.classList.remove('is-hovering'); return; }
      element.style.setProperty('--hx', link.offsetLeft + 'px');
      element.style.setProperty('--hw', link.offsetWidth + 'px');
      element.classList.add('is-hovering');
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      element.classList.remove('is-hovering');
      links.forEach(link => link.style.setProperty('--mag', '1'));
    };

    const events = new AbortController();
    const options = { signal: events.signal };
    element.addEventListener('pointermove', move, options);
    element.addEventListener('pointerover', highlight, options);
    element.addEventListener('pointerleave', leave, options);
    query.addEventListener('change', leave, options);
    return () => { cancelAnimationFrame(frame); events.abort(); };
  }, []);

  return <nav id="primary-nav" ref={nav} className={open ? 'nav dock open' : 'nav dock'} aria-label="Main navigation"
    onKeyDown={event => { if (event.key === 'Escape') onEscape(); }}>
    <span className="dock-hover" aria-hidden="true" />
    {sections.map(section => <a key={section.id} href={'#' + section.id} onClick={follow}
      aria-current={current === section.id ? 'location' : undefined}>{section.name}</a>)}
    <a className="contact-nav" href="#contact" onClick={follow}
      aria-current={current === 'contact' ? 'location' : undefined}>Get in touch</a>
  </nav>;
}
