import { RSVP_ENDPOINT } from '../config/wedding';

export type AttendanceStatus = 'Joyfully accepting' | 'Regretfully declining';

export interface RsvpFormInput {
  guestName: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
}

export interface RsvpValidationErrors {
  guestName?: string;
  guestCount?: string;
  message?: string;
}

export interface RsvpSubmissionResult {
  ok: boolean;
  duplicate?: boolean;
  message?: string;
  error?: string;
  unconfigured?: boolean;
}

export interface RsvpSubmissionOptions {
  endpoint?: string;
  key?: string;
}

export function createRsvpSubmissionKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function isRsvpEndpointConfigured(endpoint: string = RSVP_ENDPOINT): boolean {
  try {
    const parsed = new URL(endpoint.trim());
    return parsed.protocol === 'https:' && parsed.hostname === 'script.google.com';
  } catch {
    return false;
  }
}

export function validateRsvpInput(input: RsvpFormInput): RsvpValidationErrors {
  const errors: RsvpValidationErrors = {};
  const trimmedName = input.guestName.trim();

  if (trimmedName.length < 2) {
    errors.guestName = 'Please enter your full name (at least 2 characters).';
  }

  if (
    !Number.isInteger(input.guestCount) ||
    input.guestCount < 1 ||
    input.guestCount > 5
  ) {
    errors.guestCount = 'Please choose between 1 and 5 guests.';
  }

  if (input.message.length > 400) {
    errors.message = 'Message must be 400 characters or fewer.';
  }

  return errors;
}

export async function submitRsvp(
  input: RsvpFormInput,
  options: RsvpSubmissionOptions = {}
): Promise<RsvpSubmissionResult> {
  const endpoint = options.endpoint ?? RSVP_ENDPOINT;
  if (!isRsvpEndpointConfigured(endpoint)) {
    return {
      ok: false,
      unconfigured: true,
      error: 'The RSVP service is not available right now. Please try again later.',
    };
  }

  const errors = validateRsvpInput(input);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      error: errors.guestName || errors.guestCount || errors.message || 'Invalid RSVP details.',
    };
  }

  const payload = {
    name: input.guestName.trim(),
    attendance: input.attendance,
    guests: input.guestCount,
    message: input.message.trim(),
    website: '',
    key: options.key ?? createRsvpSubmissionKey(),
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      // Apps Script consumes the JSON body from e.postData.contents. Keeping
      // this as a simple request avoids a CORS preflight; fetch follows its
      // ContentService redirect and still requires a readable JSON response.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || response.type === 'opaque') {
      return {
        ok: false,
        error: 'We could not confirm your RSVP. Your details are still here; please try again.',
      };
    }

    let data: { ok?: boolean; duplicate?: boolean; error?: string };
    try {
      data = await response.json();
    } catch {
      return {
        ok: false,
        error:
          'We received an unexpected response and could not confirm your RSVP. Your details are still here; please try again.',
      };
    }

    if (data.ok !== true) {
      const errorMessage =
        data.error === 'invalid'
          ? 'Please check your RSVP details and try again.'
          : data.error === 'server_error'
            ? 'The RSVP service could not save your response just now. Your details are still here; please try again shortly.'
            : 'We could not confirm your RSVP. Your details are still here; please try again.';
      return { ok: false, error: errorMessage };
    }

    return {
      ok: true,
      duplicate: data.duplicate === true,
      message:
        data.duplicate === true
          ? 'We have already received this RSVP.'
          : 'Your response has been recorded by our families.',
    };
  } catch {
    return {
      ok: false,
      error:
        'We could not confirm your RSVP. Your details are still here; please try again. The service may be temporarily unavailable or blocking browser access.',
    };
  }
}
