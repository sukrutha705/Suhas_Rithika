import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getIstCountdown, type CountdownBreakdown } from '../../utils/countdown';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop, RoyalCornerFlourishes } from '../Ornaments/RoyalDecorations';

interface CountdownUnitProps {
  value: number;
  label: string;
  reducedMotion: boolean;
}

const CountdownUnit: React.FC<CountdownUnitProps> = ({ value, label, reducedMotion }) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="relative px-2 py-2 sm:px-5 sm:py-4">
      <div className="relative flex h-[clamp(3.5rem,10vw,6rem)] items-center justify-center overflow-hidden">
        <span
          key={reducedMotion ? label : formatted}
          className={`font-display text-[clamp(3.25rem,10vw,6rem)] font-light leading-none tracking-[-0.05em] text-champagne-200 ${
            reducedMotion ? '' : 'animate-[fadeSlide_0.32s_ease-out]'
          }`}
        >
          {formatted}
        </span>
      </div>
      <span className="mt-3 block font-sans text-[9px] font-medium uppercase tracking-[0.3em] text-ivory-50/65 sm:text-[10px]">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownBreakdown>(() =>
    getIstCountdown(WEDDING_CONFIG.countdown.targetIsoIst)
  );

  useEffect(() => {
    const update = () => setCountdown(getIstCountdown(WEDDING_CONFIG.countdown.targetIsoIst));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className="royal-section-wash relative px-4 py-14 sm:px-8 sm:py-24 lg:px-12">
      <style>{`
        @keyframes fadeSlide {
          0% { opacity: 0.4; transform: translateY(7px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="royal-panel-texture royal-engraved-frame relative isolate mx-auto max-w-6xl overflow-hidden px-5 py-14 text-center shadow-[0_34px_90px_-42px_rgba(54,16,26,0.78)] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(182,154,91,0.24),transparent_58%),radial-gradient(ellipse_at_0%_100%,rgba(153,53,72,0.22),transparent_40%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-[10px] border border-champagne-200/20 sm:inset-4" />
        <RoyalBackdrop kind="mandala" className="absolute left-1/2 top-1/2 z-0 aspect-square w-[min(92vw,50rem)] -translate-x-1/2 -translate-y-1/2 opacity-[0.17] sm:opacity-[0.23]" />
        <RoyalCornerFlourishes className="z-0 text-champagne-200/60" />
        <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-tl" />
        <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-tr" />
        <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-bl" />
        <span aria-hidden="true" className="royal-corner-ornament royal-corner-ornament-br" />
        <div className="relative z-10">
          <p className="editorial-kicker !text-champagne-200">
            {WEDDING_CONFIG.countdown.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ivory-50 sm:text-5xl lg:text-6xl">
            {countdown.isStarted
              ? WEDDING_CONFIG.countdown.startedHeading
              : WEDDING_CONFIG.countdown.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-ivory-50/70 sm:text-xl">
            Every moment brings us closer to forever.
          </p>
          <ToranDivider className="mx-auto mt-6 max-w-[240px] text-champagne-200" />

          {countdown.isStarted ? (
            <p className="mx-auto mt-10 max-w-xl font-serif text-xl leading-relaxed text-champagne-100 sm:text-2xl">
              {WEDDING_CONFIG.countdown.startedMessage}
            </p>
          ) : (
            <>
              <div
                role="timer"
                aria-live="off"
                aria-label="Countdown to Wedding Muhurtham"
                className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-y-0"
              >
                <CountdownUnit value={countdown.days} label="Days" reducedMotion={reducedMotion} />
                <CountdownUnit value={countdown.hours} label="Hours" reducedMotion={reducedMotion} />
                <CountdownUnit value={countdown.minutes} label="Minutes" reducedMotion={reducedMotion} />
                <CountdownUnit value={countdown.seconds} label="Seconds" reducedMotion={reducedMotion} />
              </div>
              <p className="mt-8 font-sans text-[10px] uppercase tracking-[0.2em] text-ivory-50/55 sm:text-[11px]">
                24 January 2027 <span aria-hidden="true">·</span> 11:20 AM IST <span aria-hidden="true">·</span> Asia/Kolkata
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
