import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import {
  LeheriyaBorderAccent,
  RoyalMonogramCrest,
  ToranDivider,
} from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop, RoyalCornerFlourishes } from '../Ornaments/RoyalDecorations';

/**
 * Graceful closing section honoring both families and cultural traditions.
 */
export const ClosingSection: React.FC = () => {
  return (
    <footer className="royal-panel-texture relative isolate overflow-hidden border-t border-gold-antique/55 px-4 pb-16 pt-14 text-center text-ivory-50 sm:px-6 sm:pb-24 sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-[10px] border border-champagne-200/15 sm:inset-5" />
      <RoyalCornerFlourishes className="z-0 opacity-90" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <ToranDivider className="mx-auto max-w-sm text-champagne-200" />

        <div className="relative mx-auto mt-8 flex h-56 w-56 items-center justify-center drop-shadow-[0_14px_28px_rgba(0,0,0,0.4)] sm:mt-10 sm:h-64 sm:w-64">
          <RoyalBackdrop kind="mandala" className="absolute inset-0 opacity-[0.15] sm:opacity-[0.22]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-[13%] rounded-full border border-champagne-200/30" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-[18%] rounded-full border border-champagne-200/15" />
          <RoyalMonogramCrest
            className="relative z-10 h-40 w-40 sm:h-48 sm:w-48"
          />
        </div>

        <p className="mt-6 font-serif text-3xl font-medium text-ivory-50 sm:text-4xl">
          {WEDDING_CONFIG.couple.groomFullName}{' '}
          <span className="font-script text-champagne-200">&amp;</span>{' '}
          {WEDDING_CONFIG.couple.brideFullName}
        </p>

        <p className="mt-3 font-serif text-base italic text-ivory-50/75 sm:text-lg">
          {WEDDING_CONFIG.footer.blessing}
        </p>

        <p className="mt-2 font-display text-[10px] uppercase tracking-[0.28em] text-champagne-200 sm:text-xs">
          {WEDDING_CONFIG.footer.closingNote}
        </p>

        <div className="mx-auto mt-8 max-w-sm opacity-75">
          <LeheriyaBorderAccent className="h-3 w-full" />
        </div>

        <p className="mt-6 font-sans text-[11px] tracking-wide text-ivory-50/55">
          {WEDDING_CONFIG.events.dateLabel} · {WEDDING_CONFIG.venue.fullName}
        </p>
      </div>
    </footer>
  );
};
