import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { startField } from './field';
import { startStatus } from './status';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Restrained, progressive motion. Without JavaScript, or with reduced motion
 * turned on, every element is already in its final state.
 */
export function initMotion() {
  const root = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const anim = !reduce;

  startStatus(root);

  // Smooth scrolling for mouse and trackpad only; touch keeps native scrolling.
  if (anim && fine) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -96 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Home page only: the bearing field behind the hero.
  const field = startField(root, anim, fine);

  if (!anim) {
    field?.settle(true);
    gsap.set('[data-vane]', { rotation: 0 });
    return;
  }

  // Page title rises out of a mask, supporting lines follow.
  const intro = gsap.timeline({ delay: 0.1 });
  const title = root.querySelector<HTMLElement>('[data-hero-title]');
  if (title) {
    const split = SplitText.create(title, { type: 'lines', mask: 'lines' });
    intro.from(split.lines, { yPercent: 110, duration: 1.05, ease: 'expo.out', stagger: 0.08 });
  }
  const heroFades = root.querySelectorAll('[data-hero-fade]');
  if (heroFades.length) {
    intro.from(heroFades, { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07 }, title ? '-=0.75' : 0);
  }
  intro.add(() => field?.settle(false), 0.2);

  // Section headings rise out of masks as they enter.
  root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
    gsap.from(split.lines, {
      yPercent: 105,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Everything else fades up in small batches.
  gsap.set('[data-fade]', { opacity: 0, y: 24 });
  ScrollTrigger.batch('[data-fade]', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, overwrite: true }),
  });

  // Process line fills as the steps scroll through.
  root.querySelectorAll<HTMLElement>('[data-steps-line]').forEach((line) => {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: line.closest('.steps-wrap'), start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } },
    );
  });

  // Each step's triangle turns to north as its step comes into view.
  root.querySelectorAll<HTMLElement>('[data-vane]').forEach((v) => {
    const from = parseFloat(v.dataset.vane ?? '0');
    gsap.fromTo(v, { rotation: from }, { rotation: 0, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: v, start: 'top 82%', once: true } });
  });

  // Recalculate positions once images and fonts settle.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
