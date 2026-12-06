import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { addWeddingToCalendar } from '../../utils/calendarIcs';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalCornerFlourishes, RoyalMedallion } from '../Ornaments/RoyalDecorations';

export const SaveTheDateSection: React.FC = () => (
  <section
    id="save-the-day"
    className="royal-section-wash relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
  >
    <div className="parchment-surface royal-engraved-frame relative isolate mx-auto max-w-4xl rounded-sm px-6 py-12 text-center shadow-[0_28px_78px_-45px_rgba(54,16,26,0.46)] sm:px-12 sm:py-16">
      <RoyalCornerFlourishes className="z-0" />
      <div className="relative z-10">
        <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-burnished">
          Calendar Invitation
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-burgundy-900 sm:text-5xl">
          Keep Our Celebration Close
        </h2>
        <div className="my-5">
          <ToranDivider className="mx-auto max-w-[180px]" />
        </div>
        <p className="mx-auto max-w-lg font-serif text-lg text-ink-secondary">
          Open the event in your calendar app to review and import it for{' '}
          <span className="font-medium text-burgundy-900">
            Sunday, 24 January 2027 (11:20 AM â€“ 3:00 PM IST)
          </span>{' '}
          at {WEDDING_CONFIG.venue.fullName}.
        </p>

        <div className="mt-7 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => void addWeddingToCalendar()}
            className="foil-shimmer-track relative inline-flex items-center justify-center gap-2.5 rounded-sm border border-gold-antique/80 bg-burgundy-800 px-6 py-4 font-display text-xs uppercase tracking-[0.2em] text-ivory-50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 sm:px-8 sm:tracking-[0.24em]"
          >
            <RoyalMedallion className="h-8 w-8">
              <CalendarPlus className="h-4 w-4" />
            </RoyalMedallion>
            <span>ADD TO MY CALENDAR</span>
          </button>
        </div>
      </div>
    </div>
  </section>
);
