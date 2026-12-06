import { describe, expect, it } from 'vitest';
import { buildWeddingIcs, WEDDING_ICS_FILENAME } from '../calendarIcs';

describe('Wedding ICS event', () => {
  it('includes the requested event details and IST timezone', () => {
    const ics = buildWeddingIcs(new Date('2026-12-05T00:00:00.000Z'));
    const unfolded = ics.replace(/\r\n[ \t]/g, '');

    expect(WEDDING_ICS_FILENAME).toBe('Suhas-Rithika-Wedding.ics');
    expect(unfolded).toContain('BEGIN:VCALENDAR\r\n');
    expect(unfolded).toContain('BEGIN:VEVENT\r\n');
    expect(unfolded).toContain('UID:wedding-suhas-rithika-20270124@sr-wedding-invitation\r\n');
    expect(unfolded).toContain('DTSTAMP:20261205T000000Z\r\n');
    expect(unfolded).toContain('TZID:Asia/Kolkata\r\n');
    expect(unfolded).toContain('DTSTART;TZID=Asia/Kolkata:20270124T112000\r\n');
    expect(unfolded).toContain('DTEND;TZID=Asia/Kolkata:20270124T150000\r\n');
    expect(unfolded).toContain('SUMMARY:Wedding of Suhas & Rithika\r\n');
    expect(unfolded).toContain(
      'DESCRIPTION:Join us to celebrate the wedding of Suhas and Rithika. Muhurtham at 11:20 AM\\, followed by the reception from 12:00 PM onwards.\\n\\nGoogle Maps: https://www.google.com/maps/place/The+Serenity+Grove\\,+295\\,+Maharanapratap+Road\\,+Nazarbad\\,+Mysuru\\,+Karnataka+570010/data=!4m2!3m1!1s0x3baf6f005f346d39:0x2fb727da39fa65e5!18m1!1e1\r\n'
    );
    expect(unfolded).toContain(
      'LOCATION:Serenity Grove\\, Mysore\\, near the base of Chamundi Hill\\, Karnataka\\, India.\r\n'
    );
    expect(unfolded).toContain('TZOFFSETFROM:+0530\r\n');
    expect(unfolded).toContain('TZOFFSETTO:+0530\r\n');
    expect(unfolded).toContain('END:VCALENDAR\r\n');
  });

  it('folds every content line within the 75-octet limit', () => {
    const ics = buildWeddingIcs(new Date('2026-12-05T00:00:00.000Z'));
    const contentLines = ics.split('\r\n').filter(Boolean);

    for (const line of contentLines) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });
});
