import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';
import {
  submitRsvp,
  validateRsvpInput,
  createRsvpSubmissionKey,
  type AttendanceStatus,
  type RsvpValidationErrors,
  type RsvpSubmissionResult,
} from '../../utils/rsvp';
import { ToranDivider } from '../Ornaments/CulturalOrnaments';
import { RoyalBackdrop, RoyalCornerFlourishes } from '../Ornaments/RoyalDecorations';

/**
 * Sophisticated RSVP form backed by Google Apps Script + Google Sheets.
 * Displays confirmation only after receiving a valid backend confirmation.
 */
export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('Joyfully accepting');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<RsvpValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedName, setConfirmedName] = useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState('');
  const pendingAttemptRef = useRef<{ fingerprint: string; key: string } | null>(null);

  const isAttending = attendance === 'Joyfully accepting';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      guestName,
      attendance,
      // The endpoint requires a guest count from 1–20 for both responses.
      guestCount: isAttending ? guestCount : 1,
      message,
    };

    const validation = validateRsvpInput(payload);
    setFieldErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const fingerprint = JSON.stringify(payload);
    const key =
      pendingAttemptRef.current?.fingerprint === fingerprint
        ? pendingAttemptRef.current.key
        : createRsvpSubmissionKey();
    pendingAttemptRef.current = { fingerprint, key };

    setSubmitting(true);
    let result: RsvpSubmissionResult;
    try {
      result = await submitRsvp(payload, { key });
    } catch {
      result = {
        ok: false,
        error:
          'We could not confirm your RSVP. Your details are still here; please try again.',
      };
    } finally {
      setSubmitting(false);
    }

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit RSVP. Please try again.');
      return;
    }

    setConfirmedName(guestName.trim());
    setConfirmationMessage(result.message || 'Your RSVP has been recorded.');
    pendingAttemptRef.current = null;
    setGuestName('');
    setMessage('');
    setGuestCount(1);
    setFieldErrors({});
  };

  return (
    <section
      id="rsvp"
      className="royal-section-wash relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <RoyalBackdrop kind="botanical" className="absolute -bottom-8 -left-8 h-72 w-52 opacity-[0.11] sm:bottom-0 sm:left-0 sm:h-96 sm:w-64 sm:opacity-[0.16]" />
      <RoyalBackdrop kind="paisley" className="absolute -right-16 top-4 h-72 w-52 opacity-[0.1] sm:right-0 sm:top-12 sm:h-96 sm:w-64 sm:opacity-[0.16]" />
      <div className="parchment-surface royal-engraved-frame royal-rsvp-card relative isolate z-10 mx-auto max-w-3xl rounded-sm px-6 py-12 shadow-[0_30px_85px_-45px_rgba(54,16,26,0.44)] sm:px-12 sm:py-16">
        <RoyalCornerFlourishes className="z-0" />
        <div className="text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-burnished">
            {WEDDING_CONFIG.rsvp.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-burgundy-900 sm:text-5xl">
            {WEDDING_CONFIG.rsvp.heading}
          </h2>
          <div className="my-5">
            <ToranDivider className="mx-auto max-w-[180px]" />
          </div>
          <p className="mx-auto max-w-md font-serif text-lg italic text-ink-secondary">
            {WEDDING_CONFIG.rsvp.subtitle}
          </p>
        </div>

        {confirmedName ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 rounded-sm border border-sage-500/40 bg-ivory-50/90 p-7 text-center"
          >
            <CheckCircle2
              className="mx-auto h-10 w-10 text-sage-700"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-serif text-2xl font-medium text-burgundy-900">
              Thank You, {confirmedName}
            </h3>
            <p className="mt-2 font-serif text-base text-ink-secondary">
              {confirmationMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmedName(null);
                setConfirmationMessage('');
              }}
              className="mt-6 font-display text-[11px] uppercase tracking-[0.22em] text-burgundy-800 underline underline-offset-4 hover:text-burgundy-900"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6 border-t border-gold-antique/25 pt-8 sm:mt-12 sm:space-y-7 sm:pt-10">
            <input
              type="text"
              name="website"
              value=""
              autoComplete="off"
              tabIndex={-1}
              aria-hidden="true"
              className="hidden"
              readOnly
            />
            {/* Guest Name */}
            <div>
              <label
                htmlFor="rsvp-guest-name"
                className="block text-center font-display text-[11px] uppercase tracking-[0.22em] text-ink-secondary"
              >
                Guest Name
              </label>
              <input
                id="rsvp-guest-name"
                name="guestName"
                type="text"
                required
                autoComplete="name"
                placeholder="Enter your full name"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (fieldErrors.guestName) {
                    setFieldErrors((prev) => ({ ...prev, guestName: undefined }));
                  }
                }}
                className="mt-2 w-full rounded-sm border border-gold-antique/45 bg-ivory-50/90 px-4 py-3 font-sans text-sm text-ink-primary placeholder:text-ink-muted/65 focus:border-burgundy-700 focus:outline-none focus:ring-1 focus:ring-burgundy-700"
              />
              {fieldErrors.guestName && (
                <p className="mt-1.5 font-sans text-xs text-burgundy-700">
                  {fieldErrors.guestName}
                </p>
              )}
            </div>

            {/* Attendance Status */}
            <fieldset>
              <legend className="block text-center font-display text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
                Attendance
              </legend>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    'Joyfully accepting',
                    'Regretfully declining',
                  ] as const
                ).map((option) => {
                  const selected = attendance === option;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center justify-center rounded-sm border px-4 py-3 text-center font-serif text-base transition-all ${
                        selected
                          ? 'border-gold-antique bg-[linear-gradient(145deg,#5D1B28,#36101A)] text-ivory-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_rgba(54,16,26,0.16)]'
                          : 'border-gold-antique/50 bg-gradient-to-b from-ivory-50 to-champagne-100 text-ink-primary shadow-sm hover:border-gold-antique hover:shadow-md'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value={option}
                        checked={selected}
                        onChange={() => setAttendance(option)}
                        className="sr-only"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Number of Guests */}
            {isAttending && (
              <div>
                <label
                  htmlFor="rsvp-guest-count"
                  className="block text-center font-display text-[11px] uppercase tracking-[0.22em] text-ink-secondary"
                >
                  Number of Guests
                </label>
                <select
                  id="rsvp-guest-count"
                  name="guestCount"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="mt-2 w-full rounded-sm border border-gold-antique/45 bg-ivory-50/90 px-4 py-3 font-sans text-sm text-ink-primary focus:border-burgundy-700 focus:outline-none focus:ring-1 focus:ring-burgundy-700"
                >
                  {Array.from(
                    { length: WEDDING_CONFIG.rsvp.maxGuests },
                    (_, i) => i + 1
                  ).map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
                {fieldErrors.guestCount && (
                  <p className="mt-1.5 font-sans text-xs text-burgundy-700">
                    {fieldErrors.guestCount}
                  </p>
                )}
              </div>
            )}

            {/* Optional Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-center font-display text-[11px] uppercase tracking-[0.22em] text-ink-secondary"
              >
                Blessings or Note{' '}
                <span className="font-sans normal-case tracking-normal text-ink-muted">
                  (Optional)
                </span>
              </label>
              <textarea
                id="rsvp-message"
                name="message"
                rows={3}
                maxLength={400}
                placeholder="Share a warm note or dietary preference for the families"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full resize-y rounded-sm border border-gold-antique/45 bg-ivory-50/90 px-4 py-3 font-sans text-sm text-ink-primary placeholder:text-ink-muted/65 focus:border-burgundy-700 focus:outline-none focus:ring-1 focus:ring-burgundy-700"
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-center font-sans text-xs text-burgundy-700">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {submitError && (
              <div
                role="alert"
                className="flex flex-col items-center justify-center gap-2.5 rounded-sm border border-burgundy-700/35 bg-blush-100/70 px-4 py-3 text-center font-sans text-xs leading-relaxed text-burgundy-900"
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-burgundy-700"
                  aria-hidden="true"
                />
                <span>{submitError}</span>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="foil-shimmer-track relative inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-gold-antique/80 bg-burgundy-800 px-8 py-4 font-display text-xs uppercase tracking-[0.24em] text-ivory-50 shadow-sm transition-all duration-300 hover:bg-burgundy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 disabled:opacity-70 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Response...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Confirm RSVP</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
