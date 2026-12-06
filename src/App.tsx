import React, { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SaveTheDateSection } from './components/Calendar/SaveTheDateButton';
import { CountdownSection } from './components/Countdown/CountdownSection';
import { EventDetailsSection } from './components/EventDetails/EventDetailsSection';
import { ClosingSection } from './components/Footer/ClosingSection';
import { HeroSection } from './components/Hero/HeroSection';
import { LoveStorySection } from './components/LoveStory/LoveStorySection';
import { MusicToggle } from './components/MusicToggle/MusicToggle';
import {
  PetalEffect,
  type FloralPhase,
} from './components/PetalEffect/PetalEffect';
import { RsvpSection } from './components/RSVP/RsvpSection';
import { VenueSection } from './components/Venue/VenueSection';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [floralPhase, setFloralPhase] = useState<FloralPhase>('closed');
  const parchmentProgress = useRef(0);

  const onParchmentProgress = useCallback((progress: number) => {
    parchmentProgress.current = progress;
  }, []);

  const onParchmentOpening = useCallback(() => setFloralPhase('cascade'), []);
  const onInvitationTextReveal = useCallback(() => setFloralPhase('reveal'), []);
  const onGrandCascade = useCallback(() => setFloralPhase('grand'), []);
  const onSettle = useCallback(() => setFloralPhase('settle'), []);

  const onSkipAnimation = useCallback(() => setFloralPhase('settle'), []);

  return (
    <div className="relative min-h-screen bg-ivory-50 text-ink-primary">
      {/* Subtle warm ambient palatial background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 10%, rgba(234, 211, 156, 0.16) 0%, rgba(251, 248, 241, 0) 58%), radial-gradient(ellipse at 85% 85%, rgba(232, 206, 202, 0.14) 0%, transparent 50%)',
        }}
      />

      {/* The floral sequence begins at entry and follows the parchment timeline. */}
      <PetalEffect phase={floralPhase} openingProgress={parchmentProgress} />

      <main>
        <HeroSection
          onParchmentProgress={onParchmentProgress}
          onParchmentOpening={onParchmentOpening}
          onInvitationTextReveal={onInvitationTextReveal}
          onGrandCascade={onGrandCascade}
          onSettle={onSettle}
          onSkipAnimation={onSkipAnimation}
        />
        <LoveStorySection />
        <EventDetailsSection />
        <CountdownSection />
        <VenueSection />
        <RsvpSection />
        <SaveTheDateSection />
      </main>

      <ClosingSection />

      {/* Persistent unobtrusive music control */}
      <MusicToggle />
    </div>
  );
};

export default App;
