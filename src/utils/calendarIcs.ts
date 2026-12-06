import { WEDDING_CONFIG } from '../config/wedding';

export const WEDDING_ICS_FILENAME = 'Suhas-Rithika-Wedding.ics';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function foldIcsLine(line: string): string {
  const folded: string[] = [];
  let current = '';
  let byteLength = 0;

  for (const character of line) {
    const characterBytes = new TextEncoder().encode(character).length;
    if (byteLength + characterBytes > 75) {
      folded.push(current);
      current = ` ${character}`;
      byteLength = 1 + characterBytes;
    } else {
      current += character;
      byteLength += characterBytes;
    }
  }

  folded.push(current);
  return folded.join('\r\n');
}

function toIcsLocalDateTime(isoDateTime: string): string {
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid calendar event date: ${isoDateTime}`);
  }

  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: WEDDING_CONFIG.calendar.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? '';

  return `${part('year')}${part('month')}${part('day')}T${part('hour')}${part('minute')}${part('second')}`;
}

function toIcsUtcTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildWeddingIcs(now: Date = new Date()): string {
  const { calendar, venue } = WEDDING_CONFIG;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Suhas and Rithika//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-TIMEZONE:${calendar.timezone}`,
    'BEGIN:VTIMEZONE',
    `TZID:${calendar.timezone}`,
    `X-LIC-LOCATION:${calendar.timezone}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'UID:wedding-suhas-rithika-20270124@sr-wedding-invitation',
    `DTSTAMP:${toIcsUtcTimestamp(now)}`,
    `DTSTART;TZID=${calendar.timezone}:${toIcsLocalDateTime(calendar.startIsoIst)}`,
    `DTEND;TZID=${calendar.timezone}:${toIcsLocalDateTime(calendar.endIsoIst)}`,
    `SUMMARY:${escapeIcsText(calendar.eventTitle)}`,
    `DESCRIPTION:${escapeIcsText(`${calendar.description}\n\nGoogle Maps: ${venue.mapsUrl}`)}`,
    `LOCATION:${escapeIcsText(calendar.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.map(foldIcsLine).join('\r\n')}\r\n`;
}

export async function addWeddingToCalendar(): Promise<void> {
  const icsContent = buildWeddingIcs();
  const file = new File([icsContent], WEDDING_ICS_FILENAME, {
    type: 'text/calendar;charset=utf-8',
  });

  if (navigator.canShare?.({ files: [file] }) && navigator.share) {
    try {
      await navigator.share({
        files: [file],
        title: WEDDING_CONFIG.calendar.eventTitle,
        text: 'Review and import this wedding event in your calendar app.',
      });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  }

  const objectUrl = URL.createObjectURL(
    new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  );
  const downloadLink = document.createElement('a');
  downloadLink.href = objectUrl;
  downloadLink.download = WEDDING_ICS_FILENAME;
  downloadLink.style.display = 'none';
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
