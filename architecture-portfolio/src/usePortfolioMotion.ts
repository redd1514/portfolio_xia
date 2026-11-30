import { useRef, type RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const motionAllowed = '(prefers-reduced-motion: no-preference)';
/** Seconds the scrubbed animations take to catch up with the scrollbar — the source of the "glide". */
const SMOOTH = 0.9;
const SMOOTH_SOFT = 1.3;

// Ignore the mobile address-bar resize so scrubbed animations don't jump.
ScrollTrigger.config({ ignoreMobileResize: true });

export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>, category: string) {
  const introFinished = useRef(false);
  const previousCategory = useRef(category);

  useGSAP(() => {
    const media = gsap.matchMedia();
    if (!window.matchMedia(motionAllowed).matches) introFinished.current = true;
    media.add(motionAllowed, () => {
      const page = root.current!;
      const mobile = () => window.matchMedia('(max-width: 759px)').matches;

      if (!introFinished.current) {
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => { introFinished.current = true; } });
        intro.from('.masthead .header-row > *', { y: -14, opacity: 0, duration: .9, stagger: .08, clearProps: 'transform,opacity' }, 0)
          .from('.name-line', {
            yPercent: 70, rotate: 2.5, opacity: 0, duration: 1.25, stagger: .13,
            transformOrigin: '0% 100%', clearProps: 'transform,opacity',
          }, .1)
          .fromTo('.hero-window', { clipPath: 'inset(8% 38% 8% 38% round 2px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.35, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
          .from('.hero-window .gallery-frames', { scale: 1.22, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, .15)
          .from('.hero-label > span', { scaleX: 0, transformOrigin: 'left', duration: .9 }, .2)
          .from(['.hero-label', '.intro', '.hero-copy .primary-button', '.hero-figure figcaption'], {
            y: 18, opacity: 0, stagger: .08, duration: 1, clearProps: 'transform,opacity',
          }, .45);
      }

      page.querySelectorAll<HTMLElement>('[data-parallax]').forEach(frame => {
        const distance = () => window.matchMedia('(min-width: 760px)').matches ? 6 : 2.5;
        gsap.fromTo(frame.querySelector('.image-layer'), { yPercent: () => -distance() }, {
          yPercent: distance, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: SMOOTH_SOFT, invalidateOnRefresh: true },
        });
      });

      const list = page.querySelector('.experience-list');
      gsap.fromTo('.experience-progress', { scaleY: 0 }, {
        scaleY: 1, transformOrigin: 'top', ease: 'none',
        scrollTrigger: { trigger: list, start: 'clamp(top 80%)', end: 'clamp(bottom 68%)', scrub: SMOOTH },
      });

      // Section headings rise and sharpen, finishing before they reach the reading area.
      for (const heading of page.querySelectorAll('.work-heading h2, .about-copy h2, .experience-layout h2, #contact-title')) {
        gsap.fromTo(heading, { y: () => mobile() ? 18 : 46, opacity: 0, clipPath: 'inset(-20% -10% 40% -10%)' }, {
          y: 0, opacity: 1, clipPath: 'inset(-20% -10% -25% -10%)', ease: 'power2.out',
          scrollTrigger: { trigger: heading, start: 'clamp(top 98%)', end: 'clamp(top 66%)', scrub: SMOOTH, invalidateOnRefresh: true },
        });
      }

      // Supporting copy fades up line by line with a short, smoothed scrub.
      const copy = '.about-copy > p, .skill-set > *, .experience-list article, .work-heading .filters, .project-index-heading, .project-index li, .footer-channel, .footer-directory > *';
      for (const block of page.querySelectorAll<HTMLElement>(copy)) {
        gsap.fromTo(block, { y: () => mobile() ? 14 : 28, opacity: 0 }, {
          y: 0, opacity: 1, ease: 'power2.out',
          scrollTrigger: { trigger: block, start: 'clamp(top 96%)', end: 'clamp(top 76%)', scrub: SMOOTH, invalidateOnRefresh: true },
        });
      }

      const portrait = page.querySelector('.about-image');
      gsap.fromTo(portrait, { clipPath: 'inset(6% 10% 12% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.out',
        scrollTrigger: { trigger: portrait, start: 'top 98%', end: 'top 50%', scrub: SMOOTH },
      });
      gsap.fromTo('.about-image img', { scale: 1.14 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: portrait, start: 'top bottom', end: 'center center', scrub: SMOOTH_SOFT },
      });

      for (const rule of page.querySelectorAll('.section-rule, .footer-rule, .footer-kicker > span')) {
        gsap.from(rule, {
          scaleX: 0, transformOrigin: 'left', ease: 'power2.out',
          scrollTrigger: { trigger: rule, start: 'clamp(top 99%)', end: 'clamp(top 72%)', scrub: SMOOTH },
        });
      }
      gsap.from('.footer-photo', {
        clipPath: 'inset(8% 6% 8% 6%)', ease: 'power1.out',
        scrollTrigger: { trigger: '.footer-study', start: 'clamp(top 99%)', end: 'clamp(top 55%)', scrub: SMOOTH },
      });
    }, root);
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => { mounted = false; media.revert(); };
  }, { scope: root });

  useGSAP(() => {
    const grid = root.current!.querySelector<HTMLElement>('.study-grid')!;
    const media = gsap.matchMedia();
    const changed = previousCategory.current !== category;
    previousCategory.current = category;
    media.add(motionAllowed, () => {
      const cards = grid.querySelectorAll<HTMLElement>('.study-card');
      // A filter change deals the new set of cards in, one after another.
      if (changed) gsap.from(cards, { y: 24, opacity: 0, duration: .7, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity' });
      cards.forEach((card, index) => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: card,
            start: () => {
              const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
              const column = window.innerWidth < 760 ? 0 : index % columns;
              return 'top ' + (104 - column * 3) + '%';
            },
            end: 'top 54%', scrub: SMOOTH, invalidateOnRefresh: true,
          },
        });
        timeline.fromTo(card.querySelector('.card-image'), { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: .82, ease: 'power2.out' })
          .fromTo(card.querySelector('.card-image .image-layer'), { scale: 1.25, yPercent: 6 },
            { scale: 1, yPercent: 0, duration: 1, ease: 'power2.out' }, 0)
          .fromTo(card.querySelector('.card-caption'), {
            y: () => window.innerWidth < 760 ? 8 : 16, opacity: 0,
          }, { y: 0, opacity: 1, duration: .4 }, .6);
      });
    }, grid);
    ScrollTrigger.refresh();
    return () => media.revert();
  }, { dependencies: [category], scope: root, revertOnUpdate: true });
}
