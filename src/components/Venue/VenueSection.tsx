import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';

/** A single framed map-and-details layout with a direct Google Maps route. */
export const VenueSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const context = gsap.context(() => {
      gsap.from('.venue-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="venue"
      className="relative px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(182,154,91,0.18),transparent_58%),linear-gradient(180deg,rgba(72,20,33,0.06),transparent_24%,transparent_75%,rgba(72,20,33,0.06))]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-0 overflow-hidden border border-gold-antique/75 bg-gold-antique/75 p-[2px] shadow-[0_28px_70px_-44px_rgba(24,5,9,0.82)] md:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]">
        <div className="venue-reveal relative min-h-[300px] overflow-hidden bg-ivory-100 sm:min-h-[360px] md:min-h-[460px]">
          <iframe
            title="Google Maps location for Serenity Grove, Mysore"
            src={WEDDING_CONFIG.venue.embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="venue-reveal royal-panel-texture relative isolate min-h-[360px] min-w-0 px-6 py-7 text-ivory-50 sm:px-9 sm:py-9 md:min-h-[460px] lg:px-11 lg:py-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full text-champagne-200/45"
          >
            <rect x="2.5" y="2.5" width="95" height="95" stroke="currentColor" strokeWidth=".45" />
            <path
              d="M2.5 14V2.5H14M2.5 2.5C7 2.5 10 4.5 10 8M97.5 14V2.5H86M97.5 2.5C93 2.5 90 4.5 90 8M2.5 86V97.5H14M2.5 97.5C7 97.5 10 95.5 10 92M97.5 86V97.5H86M97.5 97.5C93 97.5 90 95.5 90 92"
              stroke="currentColor"
              strokeWidth=".55"
              strokeLinecap="round"
            />
          </svg>
          <div className="relative z-10 flex h-full min-w-0 flex-col items-center justify-center text-center">
            <p className="editorial-kicker !text-champagne-200">VENUE &amp; DIRECTIONS</p>
            <h2 className="mt-2 max-w-full text-balance font-serif text-[clamp(1.75rem,2.4vw,2.3rem)] font-medium leading-[1.08] text-ivory-50">
              Serenity Grove, Mysore
            </h2>
            <div className="mx-auto mt-4 mb-4 max-w-[210px]">
              <ToranDivider className="w-full" />
            </div>
            <div className="flex flex-col items-center gap-2 text-center text-ivory-50/85">
              <MapPin className="h-5 w-5 shrink-0 text-champagne-200" aria-hidden="true" />
              <p className="mx-auto min-w-0 max-w-[32ch] text-center font-serif text-base leading-relaxed sm:text-lg">
                {WEDDING_CONFIG.venue.locationDescription}
              </p>
            </div>
            <a
              href={WEDDING_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Google Maps directions to Serenity Grove, Mysore"
              className="relative mx-auto mt-5 inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-3 border border-champagne-100 bg-champagne-200 px-6 py-3.5 text-center font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy-900 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-ivory-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-200 focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy-900 sm:text-[11px]"
            >
              GET DIRECTIONS
              <ArrowUpRight className="h-4 w-4 shrink-0 text-burgundy-800" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
