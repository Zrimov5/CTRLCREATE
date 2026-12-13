// Ustvari .ics datoteko, ki jo odpre vsak koledar (Google, Apple, Outlook).

interface IcsEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location: string;
  description: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** "2026-12-11T20:00" (lokalni čas v Ljubljani) -> "20261211T200000" s TZID. */
const toIcsLocal = (iso: string) => iso.replace(/[-:]/g, '').slice(0, 13) + '00';

const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** Pregib vrstic na največ 75 oktetov (RFC 5545), brez rezanja UTF-8 znakov. */
function foldLine(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let cur = '';
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const chBytes = enc.encode(ch).length;
    if (bytes + chBytes > limit && cur) {
      parts.push(cur);
      cur = ` ${ch}`;
      bytes = 1 + chBytes;
      limit = 75;
    } else {
      cur += ch;
      bytes += chBytes;
    }
  }
  if (cur) parts.push(cur);
  return parts.join('\r\n');
}

export function buildIcs(e: IcsEvent): string {
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KMS//Dogodki//SL',
    'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE',
    'TZID:Europe/Ljubljana',
    'BEGIN:STANDARD',
    'DTSTART:19701025T030000',
    'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
    'TZOFFSETFROM:+0200',
    'TZOFFSETTO:+0100',
    'END:STANDARD',
    'BEGIN:DAYLIGHT',
    'DTSTART:19700329T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
    'TZOFFSETFROM:+0100',
    'TZOFFSETTO:+0200',
    'END:DAYLIGHT',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${e.id}@klub-kms.si`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/Ljubljana:${toIcsLocal(e.start)}`,
    `DTEND;TZID=Europe/Ljubljana:${toIcsLocal(e.end)}`,
    `SUMMARY:${escape(e.title)}`,
    `LOCATION:${escape(e.location)}`,
    `DESCRIPTION:${escape(e.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .map(foldLine)
    .join('\r\n');
}

export function downloadIcs(e: IcsEvent) {
  const blob = new Blob([buildIcs(e)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${e.id}.ics`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Ustvari povezavo za dodajanje dogodka v Google Koledar z enim klikom. */
export function buildGoogleCalendarUrl(e: IcsEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${toIcsLocal(e.start)}/${toIcsLocal(e.end)}`,
    ctz: 'Europe/Ljubljana',
    location: e.location,
    details: e.description,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
