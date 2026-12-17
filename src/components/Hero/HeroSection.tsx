import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEDDING_CONFIG } from '../../config/wedding';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LeheriyaBorderAccent, ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop, RoyalCornerFlourishes } from '../Ornaments/RoyalDecorations';

interface HeroSectionProps {
  onParchmentProgress: (progress: number) => void;
  onParchmentOpening: () => void;
  onInvitationTextReveal: () => void;
  onGrandCascade: () => void;
  onSettle: () => void;
  onSkipAnimation: () => void;
}

interface ParchmentRevealProps extends HeroSectionProps {
  reducedMotion: boolean;
  onRevealComplete: () => void;
}

/** One animated object: printed artwork shares the paper mask; rods follow its reveal edges. */
const ParchmentReveal: React.FC<ParchmentRevealProps> = ({
  onParchmentProgress,
  onParchmentOpening,
  onInvitationTextReveal,
  onGrandCascade,
  onSettle,
  onSkipAnimation,
  reducedMotion,
  onRevealComplete,
}) => {
  const objectRef = useRef<HTMLDivElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const topRollRef = useRef<HTMLDivElement | null>(null);
  const bottomRollRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const applyProgressRef = useRef<((progress: number) => void) | null>(null);
  const [isAnimating, setIsAnimating] = useState(!reducedMotion);
  const [isOpen, setIsOpen] = useState(reducedMotion);

  useLayoutEffect(() => {
    const object = objectRef.current;
    const paper = paperRef.current;
    const topRoll = topRollRef.current;
    const bottomRoll = bottomRollRef.current;

    if (!object || !paper || !topRoll || !bottomRoll) {
      setIsAnimating(false);
      setIsOpen(true);
      onRevealComplete();
      return;
    }

    // Size both physical rods from the parchment surface even when motion is
    // reduced. This keeps the no-animation state fully composed as well.
    gsap.set([topRoll, bottomRoll], {
      left: paper.offsetLeft,
      right: 'auto',
      width: paper.offsetWidth,
      y: 0,
    });
    if (reducedMotion) {
      paper.style.clipPath = 'inset(0% 0 0%)';
      setIsAnimating(false);
      setIsOpen(true);
      onRevealComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const edgeTravel = Math.max(0, paper.clientHeight / 2 - topRoll.offsetHeight / 2);
      const progress = { value: 0 };
      const setTopY = gsap.quickSetter(topRoll, 'y', 'px');
      const setBottomY = gsap.quickSetter(bottomRoll, 'y', 'px');
      // The rods are positioned against the measured paper box, rather than
      // relying on an independently sized absolute layer around the artwork.
      // This is the single reveal state. The paper mask and both physical scroll
      // edges are always derived from the same progress value.
      const applyProgress = (value: number) => {
        const p = gsap.utils.clamp(0, 1, value);
        onParchmentProgress(p);
        const inset = `${(1 - p) * 50}%`;
        paper.style.clipPath = `inset(${inset} 0 ${inset})`;
        setTopY(edgeTravel * (1 - p));
        setBottomY(-edgeTravel * (1 - p));
      };
      applyProgressRef.current = applyProgress;

      gsap.set(object, { autoAlpha: 0, y: 22, rotateX: -2, transformPerspective: 1200 });
      gsap.set('.invitation-reveal', { autoAlpha: 0, y: 12 });
      applyProgress(0);

      const timeline = gsap.timeline({
        onComplete: () => {
          setIsAnimating(false);
          setIsOpen(true);
          onRevealComplete();
        },
      });
      timelineRef.current = timeline;
      timeline.to(object, { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.75, ease: 'power2.out' }, 0);
      timeline.call(onParchmentOpening, [], 2.1);
      timeline.to(progress, {
        value: 1,
        duration: 3.05,
        ease: 'power3.inOut',
        onUpdate: () => applyProgress(progress.value),
      }, 2.1);
      timeline.call(onInvitationTextReveal, [], 4.2);
      timeline.to('.invitation-reveal', {
        autoAlpha: 1,
        y: 0,
        duration: 0.78,
        stagger: 0.14,
        ease: 'power2.out',
      }, 4.2);
      timeline.call(onGrandCascade, [], 5.15);
      timeline.to('.invitation-gold-sheen', { xPercent: 220, autoAlpha: 0.55, duration: 1.05, ease: 'power1.out' }, 6.05);
      timeline.call(onSettle, [], 7.1);
    }, object);

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      applyProgressRef.current = null;
      ctx.revert();
    };
  }, [onGrandCascade, onInvitationTextReveal, onParchmentOpening, onParchmentProgress, onRevealComplete, onSettle, reducedMotion]);

  const skipAnimation = () => {
    onSkipAnimation();
    timelineRef.current?.progress(1, true);
    applyProgressRef.current?.(1);
    setIsAnimating(false);
    setIsOpen(true);
    onRevealComplete();
  };

  return (
    <>
      <div ref={objectRef} className="parchment-scroll-shell relative mx-auto w-full px-1 sm:px-2">
        <div
          ref={paperRef}
          style={{ clipPath: reducedMotion ? 'inset(0% 0 0%)' : 'inset(50% 0 50%)' }}
          className="parchment-surface royal-engraved-frame relative isolate z-0 flex min-h-[min(620px,calc(100svh-32px))] min-w-0 flex-col items-center justify-center overflow-hidden px-4 py-7 text-center sm:min-h-[700px] sm:px-16 sm:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.2),transparent_58%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-8 z-0 h-px bg-gradient-to-r from-transparent via-gold-antique/60 to-transparent sm:inset-x-14 sm:top-10" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 bottom-8 z-0 h-px bg-gradient-to-r from-transparent via-gold-antique/60 to-transparent sm:inset-x-14 sm:bottom-10" />
          <RoyalCornerFlourishes className="z-[2]" />
          <RoyalBackdrop
            kind="botanical"
            className="absolute left-2 top-[26%] z-[2] h-8 w-6 opacity-40"
          />
          <RoyalBackdrop
            kind="botanical"
            className="absolute right-2 top-[26%] z-[2] h-8 w-6 -scale-x-100 opacity-40"
          />

          <div className="relative z-10 flex w-full min-w-0 max-w-full flex-col items-center px-1">
            <div className="invitation-reveal relative flex h-[100px] w-[114px] items-center justify-center drop-shadow-[0_8px_18px_rgba(90,67,35,0.2)] sm:h-[130px] sm:w-[144px]">
              <RoyalBackdrop kind="mandala" className="absolute left-1/2 top-1/2 z-0 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 opacity-[0.18] sm:h-[110px] sm:w-[110px] sm:opacity-[0.22]" />
              <img
                src="/images/couple/sr-monogram.png"
                alt="Suhas and Rithika's champagne-gold monogram"
                className="relative z-10 h-[72%] w-[72%] object-contain"
                draggable={false}
              />
            </div>

            <p className="invitation-reveal mt-3 font-display text-[11px] uppercase tracking-[0.42em] text-gold-burnished sm:mt-4 sm:text-xs">
              THE WEDDING OF
            </p>

            <h1 className="mt-4 flex w-full min-w-0 max-w-full flex-col items-center font-serif font-medium leading-[0.92] tracking-[0.015em] text-burgundy-900 sm:mt-6">
              <span className="invitation-reveal max-w-full break-words text-[clamp(1.9rem,9.5vw,2.8rem)] sm:text-[clamp(2.35rem,8.5vw,5.5rem)]">{WEDDING_CONFIG.couple.groomFullName}</span>
              <span className="invitation-reveal my-1 font-script text-[clamp(2rem,5vw,3.25rem)] leading-none text-gold-antique">&amp;</span>
              <span className="invitation-reveal max-w-full break-words text-[clamp(1.9rem,9.5vw,2.8rem)] sm:text-[clamp(2.35rem,8.5vw,5.5rem)]">{WEDDING_CONFIG.couple.brideFullName}</span>
            </h1>

            <div className="invitation-reveal my-4 w-full max-w-xs sm:my-3">
              <ToranDivider className="mx-auto w-full" />
            </div>

            <p className="invitation-reveal w-full min-w-0 max-w-xl break-words font-serif text-base leading-relaxed text-ink-secondary sm:text-xl">
              {WEDDING_CONFIG.invitation.blessingsIntro}
            </p>

            <div className="invitation-reveal mt-4 w-full min-w-0 max-w-full space-y-1.5 break-words font-display text-xs uppercase tracking-[0.16em] text-gold-burnished sm:mt-3 sm:tracking-[0.28em]">
              <p>Sunday</p>
              <p className="text-lg tracking-[0.1em] text-burgundy-800 sm:text-xl sm:tracking-[0.16em]">24 January 2027</p>
              <p className="mt-2 font-sans text-xs normal-case tracking-wide text-ink-secondary sm:text-sm">{WEDDING_CONFIG.venue.city}</p>
            </div>

            <div className="invitation-reveal mt-4 w-full max-w-44 opacity-70 sm:mt-7">
              <LeheriyaBorderAccent className="h-3 w-full" />
            </div>
          </div>
          <div aria-hidden="true" className="invitation-gold-sheen pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0" />
        </div>

        <div
          ref={topRollRef}
          aria-hidden="true"
          className="scroll-rod scroll-rod-top absolute left-0 top-0 z-20 h-7 sm:h-9"
        />
        <div
          ref={bottomRollRef}
          aria-hidden="true"
          className="scroll-rod scroll-rod-bottom absolute bottom-0 left-0 z-20 h-7 sm:h-9"
        />
      </div>


      {isAnimating && !isOpen && (
        <button
          type="button"
          onClick={skipAnimation}
          className="absolute right-2 top-full z-30 mt-3 rounded-full border border-gold-antique/35 bg-ivory-50/95 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.18em] text-ink-muted shadow-sm transition hover:border-gold-antique hover:text-burgundy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-antique sm:right-3"
        >
          Skip animation
        </button>
      )}
    </>
  );
};

/** The automatic, in-page parchment reveal and the invitation's permanent hero. */
export const HeroSection: React.FC<HeroSectionProps> = ({
  onParchmentProgress,
  onParchmentOpening,
  onInvitationTextReveal,
  onGrandCascade,
  onSettle,
  onSkipAnimation,
}) => {
  const reducedMotion = useReducedMotion();
  const [hasOpened, setHasOpened] = useState(reducedMotion);
  const [hasScrolled, setHasScrolled] = useState(false);
  const markOpened = useCallback(() => setHasOpened(true), []);

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <section
      id="invitation"
      aria-label="Wedding invitation"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-3 py-4 sm:px-6 sm:py-4"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(234,211,156,0.16),transparent_64%),linear-gradient(180deg,rgba(72,20,33,0.035),transparent_23%,transparent_78%,rgba(72,20,33,0.045))]" />
      <RoyalBackdrop kind="jaali" className="absolute inset-0 z-0 opacity-[0.08] sm:opacity-[0.12]" />
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <ParchmentReveal
          onParchmentProgress={onParchmentProgress}
          onParchmentOpening={onParchmentOpening}
          onInvitationTextReveal={onInvitationTextReveal}
          onGrandCascade={onGrandCascade}
          onSettle={onSettle}
          onSkipAnimation={onSkipAnimation}
          reducedMotion={reducedMotion}
          onRevealComplete={markOpened}
        />
      </div>
      {hasOpened && !hasScrolled && (
        <button
          type="button"
          onClick={() => document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="absolute bottom-[calc(100%-100svh+12px+env(safe-area-inset-bottom))] left-1/2 z-[60] inline-flex min-h-11 w-fit -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-gold-antique/50 bg-ivory-50/95 px-5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy-800 shadow-[0_4px_18px_rgba(54,16,26,0.18)] backdrop-blur-sm transition-colors hover:border-gold-antique focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-antique sm:text-xs"
          aria-label="Scroll down to our story"
        >
          <span>SCROLL DOWN</span>
          <span className="scroll-down-arrow" aria-hidden="true">&#8595;</span>
        </button>
      )}
    </section>
  );
};
