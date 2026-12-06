import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { WEDDING_CONFIG } from '../../config/wedding';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop } from '../Ornaments/RoyalDecorations';

/** Editorial story copy paired with the couple's supplied photograph. */
export const LoveStorySection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="royal-gallery-stage relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <RoyalBackdrop kind="paisley" className="absolute -right-16 top-1/2 h-[30rem] w-56 -translate-y-1/2 opacity-[0.18] sm:right-2 sm:h-[36rem] sm:w-64 sm:opacity-[0.23]" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_2.5rem_minmax(0,0.92fr)] lg:gap-8">
        <div className="story-reveal relative z-10 mx-auto max-w-2xl text-center">
          <p className="editorial-kicker">Our Story</p>
          <h2 className="editorial-heading mt-5 text-4xl sm:text-5xl lg:text-[3.75rem]">
            {WEDDING_CONFIG.story.heading}
          </h2>
          <div className="mx-auto my-7 max-w-[230px]">
            <ToranDivider className="w-full" />
          </div>
          <p className="mx-auto max-w-xl font-serif text-xl leading-[1.65] text-ink-secondary sm:text-[1.45rem]">
            {WEDDING_CONFIG.story.body}
          </p>
        </div>

        <div aria-hidden="true" className="hidden h-full flex-col items-center justify-center gap-3 lg:flex">
          <span className="h-20 w-px bg-gradient-to-b from-transparent via-gold-antique/80 to-gold-antique/30" />
          <RoyalBackdrop kind="paisley" className="h-16 w-10 opacity-70" />
          <span className="h-20 w-px bg-gradient-to-t from-transparent via-gold-antique/80 to-gold-antique/30" />
        </div>

        <div className="story-reveal mx-auto w-full max-w-[470px] border border-champagne-300/80 bg-gradient-to-br from-[#a87838] via-[#f0dcae] to-[#b7894d] p-2 shadow-[0_34px_90px_-44px_rgba(54,16,26,0.65)] sm:p-2.5">
          <div className="border border-gold-antique/50 bg-ivory-50 p-1">
            <img
              src="/images/our-story-couple.jpeg"
              alt="Suhas K and Rithika together"
              className="block h-auto w-full border border-champagne-200/70 object-contain"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
