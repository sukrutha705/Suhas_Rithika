import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop, RoyalMedallion } from '../Ornaments/RoyalDecorations';

type EventCardData = (typeof WEDDING_CONFIG.events)['muhurtham' | 'reception'];

interface EventCardProps {
  event: EventCardData;
  number: 'I' | 'II';
}

const EventCard: React.FC<EventCardProps> = ({ event, number }) => (
  <article className="event-panel royal-event-card relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-sm text-center">
    <div className="relative z-10 flex flex-1 flex-col items-center px-6 py-7 text-center sm:px-8 sm:py-8 lg:px-9 lg:py-9">
      <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-tl" />
      <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-br" />
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="editorial-kicker !text-champagne-200">{event.traditionTag}</p>
        <RoyalMedallion className="h-12 w-12 text-[11px] font-serif font-semibold sm:h-14 sm:w-14 sm:text-xs">
          {number}
        </RoyalMedallion>
      </div>
      <h3 className="mt-1 text-center font-serif text-3xl font-medium leading-tight text-ivory-50 sm:text-4xl">
        {event.title}
      </h3>
      <p className="mx-auto mt-4 inline-flex w-fit max-w-full items-center justify-center border-y border-champagne-200/50 bg-burgundy-900/55 px-4 py-2 text-center font-display text-sm uppercase tracking-[0.14em] text-champagne-200 sm:text-base">
        {event.time}
      </p>
      <p className="mt-4 max-w-[38ch] text-center font-serif text-lg leading-relaxed text-ivory-50/80 sm:text-xl">
        {event.description}
      </p>
      <div className="mt-auto flex flex-col items-center justify-center gap-2 border-t border-champagne-200/25 pt-5 text-center font-sans text-xs leading-relaxed tracking-wide text-ivory-50/65 sm:mt-6">
        <MapPin className="h-4 w-4 shrink-0 text-champagne-200" aria-hidden="true" />
        <span>{WEDDING_CONFIG.venue.fullName}</span>
      </div>
    </div>
  </article>
);

export const EventDetailsSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const context = gsap.context(() => {
      gsap.from('.event-panel', {
        y: 30,
        scale: 0.985,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="celebrations"
      className="royal-event-stage relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-72 bg-[radial-gradient(ellipse_at_50%_0%,rgba(182,154,91,0.22),transparent_70%)]"
      />
      <RoyalBackdrop kind="jaali" className="absolute inset-0 z-0 opacity-[0.18] sm:opacity-[0.24]" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="editorial-kicker !text-champagne-200">THE CELEBRATION</p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[0.98] tracking-[-0.025em] text-ivory-50 sm:text-5xl lg:text-6xl">
            {WEDDING_CONFIG.events.heading}
          </h2>
          <p className="mt-4 font-display text-[11px] uppercase tracking-[0.24em] text-ivory-50/70 sm:text-xs">
            {WEDDING_CONFIG.events.dateLabel}
          </p>
          <div className="mx-auto mt-6 max-w-[240px]">
            <ToranDivider className="w-full text-champagne-200" />
          </div>
        </header>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-stretch gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2 lg:gap-10">
          <EventCard event={WEDDING_CONFIG.events.muhurtham} number="I" />
          <EventCard event={WEDDING_CONFIG.events.reception} number="II" />
        </div>
      </div>
    </section>
  );
};
