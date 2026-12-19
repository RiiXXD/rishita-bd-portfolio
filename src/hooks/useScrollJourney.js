import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from '../config/portfolio';
import { MOTION } from '../config/motion';

gsap.registerPlugin(ScrollTrigger);

export function useScrollJourney() {
  const root = useRef(null);
  const hero = useRef(null);
  const journey = useRef(null);
  const track = useRef(null);
  const trigger = useRef(null);
  const [index, setIndex] = useState(-1);
  const [progress, setProgress] = useState(0);
  const [play, setPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  function goTo(i) {
    if (i < 0) {
      window.scrollTo({ top: 0, behavior: play ? 'smooth' : 'auto' });
      return;
    }
    if (play && trigger.current) {
      const st = trigger.current;
      const target = st.start + ((st.end - st.start) * i) / (CHAPTERS.length - 1);
      window.scrollTo({ top: target + 1, behavior: 'smooth' });
    } else {
      document.getElementById('chapter-' + i)?.scrollIntoView({ behavior: 'auto' });
    }
  }

  useLayoutEffect(() => {
    if (!play) {
      trigger.current = null;
      return;
    }

    // gsap.context cleans up animations and pin spacers when motion is disabled
    // or the component unmounts, including during development hot reload.
    const ctx = gsap.context(() => {
      // Entrance sequence.
      gsap.from('.hero-title span', {
        yPercent: 115,
        stagger: 0.12,
        duration: 0.95,
        ease: 'power4.out',
      });
      gsap.from('.hero-sub,.hero-actions', {
        y: 20,
        opacity: 0,
        delay: 0.35,
        duration: 0.75,
        stagger: 0.13,
      });
      gsap.from('.hero-computer', {
        x: 100,
        rotation: 15,
        opacity: 0,
        delay: 0.15,
        duration: 1.2,
        ease: 'back.out(1.2)',
      });
      gsap.from('.hero-art .sticker', {
        scale: 0,
        rotation: 20,
        delay: 0.65,
        stagger: 0.08,
        duration: 0.65,
        ease: 'back.out(1.6)',
      });

      // Vertical hero parallax.
      const heroScroll = { trigger: hero.current, start: 'top top', end: 'bottom top' };
      gsap.to('.hero-computer', {
        y: MOTION.heroArtTravel,
        rotation: -7,
        scale: 0.93,
        scrollTrigger: { ...heroScroll, scrub: 1 },
      });
      gsap.to('.hero-shape.back', {
        x: -190,
        y: 60,
        rotation: -8,
        scrollTrigger: { ...heroScroll, scrub: 1.4 },
      });
      gsap.to('.hero-shape.fore', {
        x: 130,
        y: -95,
        rotation: 12,
        scrollTrigger: { ...heroScroll, scrub: 0.65 },
      });
      gsap.to('.hero-copy', {
        y: MOTION.heroTitleTravel,
        scrollTrigger: { ...heroScroll, scrub: 1 },
      });

      // Vertical scrolling drives a pinned, horizontal track.
      const distance = () => track.current.scrollWidth - journey.current.clientWidth;
      const move = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        onUpdate: function () {
          const p = this.progress();
          setProgress(p);
          if (window.scrollY >= hero.current.offsetHeight - 3) {
            setIndex(Math.round(p * (CHAPTERS.length - 1)));
          }
        },
        scrollTrigger: {
          trigger: journey.current,
          pin: true,
          start: 'top top',
          end: () => '+=' + distance(),
          scrub: MOTION.horizontalScrub,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onEnter: () => setIndex(0),
          onLeaveBack: () => setIndex(-1),
          onLeave: () => setIndex(CHAPTERS.length - 1),
        },
      });

      trigger.current = move.scrollTrigger;

      // Each scene's background, illustration and foreground have independent motion.
      gsap.utils.toArray('.scene').forEach((scene) => {
        const background = scene.querySelector('.parallax-back');
        const illustration = scene.querySelector('.parallax-art');
        const foreground = scene.querySelector('.parallax-fore');
        const scroll = {
          trigger: scene,
          containerAnimation: move,
          start: 'left right',
          end: 'right left',
          scrub: true,
        };

        if (background)
          gsap.fromTo(
            background,
            { x: -MOTION.backgroundOffset },
            { x: MOTION.backgroundOffset, ease: 'none', scrollTrigger: scroll },
          );
        if (illustration)
          gsap.fromTo(
            illustration,
            { x: MOTION.illustrationOffset, rotation: -MOTION.illustrationRotation },
            {
              x: -MOTION.illustrationOffset,
              rotation: MOTION.illustrationRotation,
              ease: 'none',
              scrollTrigger: scroll,
            },
          );
        if (foreground)
          gsap.fromTo(
            foreground,
            { x: MOTION.foregroundOffset },
            { x: -MOTION.foregroundOffset, ease: 'none', scrollTrigger: scroll },
          );
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const frame = requestAnimationFrame(refresh);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', refresh);
      ctx.revert();
      trigger.current = null;
    };
  }, [play]);

  // Reduced-motion mode uses regular vertical sections, not the pinned track.
  useEffect(() => {
    if (play) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = Number(entry.target.dataset.index);
            setIndex(i);
            setProgress(Math.max(0, i / (CHAPTERS.length - 1)));
          }
        });
      },
      { threshold: 0.45 },
    );

    [hero.current, ...root.current.querySelectorAll('.scene')].forEach((el) =>
      observer.observe(el),
    );
    return () => observer.disconnect();
  }, [play]);

  function pointer(event) {
    if (!play) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--px',
      ((event.clientX - bounds.left) / bounds.width - 0.5) * MOTION.heroPointerX + 'px',
    );
    event.currentTarget.style.setProperty(
      '--py',
      ((event.clientY - bounds.top) / bounds.height - 0.5) * MOTION.heroPointerY + 'px',
    );
  }
  function resetPointer(event) {
    event.currentTarget.style.setProperty('--px', '0px');
    event.currentTarget.style.setProperty('--py', '0px');
  }

  return {
    root,
    hero,
    journey,
    track,
    index,
    progress,
    play,
    toggleMotion: () => setPlay((value) => !value),
    goTo,
    pointer,
    resetPointer,
  };
}
