import { afterEach, describe, expect, it, vi } from 'vitest';
import { getIstCountdown } from '../countdown';
import { isRsvpEndpointConfigured, submitRsvp, validateRsvpInput } from '../rsvp';

describe('IST Countdown Utility', () => {
  const target = '2027-01-24T11:20:00+05:30';

  it('computes exact days, hours, minutes, and seconds before Muhurtham', () => {
    const targetMs = Date.parse(target);
    const deltaMs = ((2 * 24 + 3) * 3600 + 15 * 60 + 40) * 1000;
    const result = getIstCountdown(target, targetMs - deltaMs);

    expect(result.isStarted).toBe(false);
    expect(result.days).toBe(2);
    expect(result.hours).toBe(3);
    expect(result.minutes).toBe(15);
    expect(result.seconds).toBe(40);
  });

  it('marks celebration as started once target IST time is reached', () => {
    const targetMs = Date.parse(target);
    const result = getIstCountdown(target, targetMs);
    expect(result.isStarted).toBe(true);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });
});

describe('RSVP Validation & Submission', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('detects unconfigured endpoints accurately', () => {
    expect(isRsvpEndpointConfigured('')).toBe(false);
    expect(isRsvpEndpointConfigured('PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE')).toBe(false);
    expect(isRsvpEndpointConfigured('https://script.google.com/macros/s/abc123/exec')).toBe(true);
  });

  it('validates guest name and guest count', () => {
    const invalid = validateRsvpInput({
      guestName: 'A',
      attendance: 'Joyfully accepting',
      guestCount: 0,
      message: '',
    });
    expect(invalid.guestName).toBeDefined();
    expect(invalid.guestCount).toBeDefined();

    const validDecline = validateRsvpInput({
      guestName: 'Ananya Rao',
      attendance: 'Regretfully declining',
      guestCount: 1,
      message: 'Warm wishes!',
    });
    expect(validDecline).toEqual({});
  });

  it('refuses to fake success when endpoint is unconfigured', async () => {
    const result = await submitRsvp(
      {
        guestName: 'Ananya Rao',
        attendance: 'Joyfully accepting',
        guestCount: 2,
        message: 'Excited!',
      },
      { endpoint: '' }
    );
    expect(result.ok).toBe(false);
    expect(result.unconfigured).toBe(true);
  });

  it('returns success only when backend responds with ok: true', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true }),
      })
    );

    const result = await submitRsvp(
      {
        guestName: 'Vikram Kulkarni',
        attendance: 'Joyfully accepting',
        guestCount: 3,
        message: 'See you in Mysore!',
      },
      { endpoint: 'https://script.google.com/macros/s/test-deploy/exec', key: 'attempt-1' }
    );
    expect(result.ok).toBe(true);
    const [, request] = vi.mocked(fetch).mock.calls[0];
    expect(request?.method).toBe('POST');
    expect(request?.headers).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' });
    expect(JSON.parse(String(request?.body))).toEqual({
      name: 'Vikram Kulkarni',
      attendance: 'Joyfully accepting',
      guests: 3,
      message: 'See you in Mysore!',
      website: '',
      key: 'attempt-1',
    });
  });

  it('reports error when backend returns ok: false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        type: 'cors',
        json: async () => ({ ok: false, error: 'server_error' }),
      })
    );

    const result = await submitRsvp(
      {
        guestName: 'Vikram Kulkarni',
        attendance: 'Joyfully accepting',
        guestCount: 2,
        message: '',
      },
      { endpoint: 'https://script.google.com/macros/s/test-deploy/exec' }
    );
    expect(result.ok).toBe(false);
    expect(result.error).toContain('could not save');
  });

  it('accepts a duplicate response as already recorded', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        type: 'cors',
        json: async () => ({ ok: true, duplicate: true }),
      })
    );

    const result = await submitRsvp(
      {
        guestName: 'Ananya Rao',
        attendance: 'Regretfully declining',
        guestCount: 1,
        message: '',
      },
      { endpoint: 'https://script.google.com/macros/s/test-deploy/exec', key: 'same-key' }
    );
    expect(result).toMatchObject({
      ok: true,
      duplicate: true,
      message: 'We have already received this RSVP.',
    });
    const [, request] = vi.mocked(fetch).mock.calls[0];
    expect(JSON.parse(String(request?.body))).toMatchObject({
      attendance: 'Regretfully declining',
      guests: 1,
      key: 'same-key',
    });
  });

  it('accepts 5 guests and rejects 6 guests and messages over 400 characters', () => {
    const accepted = validateRsvpInput({
      guestName: 'Guest Name',
      attendance: 'Joyfully accepting',
      guestCount: 5,
      message: '',
    });
    expect(accepted.guestCount).toBeUndefined();

    const errors = validateRsvpInput({
      guestName: 'Guest Name',
      attendance: 'Joyfully accepting',
      guestCount: 6,
      message: 'x'.repeat(401),
    });
    expect(errors.guestCount).toContain('1 and 5');
    expect(errors.message).toContain('400');
  });

  it('does not treat a failed network request as success', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('CORS')));
    const result = await submitRsvp(
      {
        guestName: 'Vikram Kulkarni',
        attendance: 'Joyfully accepting',
        guestCount: 2,
        message: '',
      },
      { endpoint: 'https://script.google.com/macros/s/test-deploy/exec', key: 'retry-key' }
    );
    expect(result.ok).toBe(false);
    expect(result.error).toContain('could not confirm');
  });
});
