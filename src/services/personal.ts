/**
 * Small helpers for the personal touches: the guest's name from the link,
 * the shareable invitation address, the countdown and "Add to Calendar".
 * Nothing here stores or sends anything.
 */

const MAX_GUEST_NAME = 60;

/**
 * The guest name from a personal link, e.g. `…/?to=Banerjee+Family`.
 * Cleaned of control characters and markup, trimmed, and kept short.
 * Returns null when the link has no name.
 */
export function readGuestName(search: string): string | null {
  let raw: string | null = null;
  try {
    const params = new URLSearchParams(search);
    raw = params.get('to') ?? params.get('guest');
  } catch {
    return null;
  }
  if (!raw) return null;
  const clean = raw
    .replace(/[\u0000-\u001f\u007f<>{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_GUEST_NAME)
    .trim();
  return clean || null;
}

/** Read once: the link doesn't change while the invitation is open. */
export const guestName: string | null = typeof window === 'undefined' ? null : readGuestName(window.location.search);

/** The invitation's own address without the personal `?to=` part — safe to share or put in a calendar. */
export function publicInvitationUrl(): string {
  if (typeof window === 'undefined') return '';
  const { origin, pathname } = window.location;
  return origin === 'null' ? window.location.href.split(/[?#]/)[0] : `${origin}${pathname}`;
}

const parseIso = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d };
};

/** Whole days from today (guest's own calendar day) until an ISO date. Negative once it has passed. */
export function daysUntil(iso: string, now: Date = new Date()): number {
  const { y, m, d } = parseIso(iso);
  const target = new Date(y, m - 1, d).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((target - today) / 86_400_000);
}

const compact = (iso: string) => iso.replace(/-/g, '');
const nextDay = (iso: string) => {
  const { y, m, d } = parseIso(iso);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
};

export interface CalendarEvent {
  title: string;
  details: string;
  location: string;
  /** ISO date (YYYY-MM-DD). Saved as an all-day event unless a time is given. */
  date: string;
  /** Optional local clock times ('18:24') with their UTC offset ('+05:30'). */
  clock?: { start: string; end: string; utcOffset: string } | null;
}

/** '2027-01-29' + '18:24' + '+05:30' → '20270129T125400Z' (UTC, as calendars expect). */
const utcStamp = (iso: string, hhmm: string, offset: string) =>
  new Date(`${iso}T${hhmm}:00${offset}`).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const timed = (e: CalendarEvent) =>
  e.clock ? { start: utcStamp(e.date, e.clock.start, e.clock.utcOffset), end: utcStamp(e.date, e.clock.end, e.clock.utcOffset) } : null;

export function googleCalendarUrl(e: CalendarEvent): string {
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: timed(e) ? `${timed(e)!.start}/${timed(e)!.end}` : `${compact(e.date)}/${compact(nextDay(e.date))}`,
    details: e.details,
    location: e.location,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

const icsEscape = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** A standard .ics file (as a data: link) that Apple Calendar, Outlook and others can open. */
export function icsDataUrl(e: CalendarEvent): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//A Beautiful Beginning//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${compact(e.date)}@a-beautiful-beginning`,
    `DTSTAMP:${stamp}`,
    ...(timed(e)
      ? [`DTSTART:${timed(e)!.start}`, `DTEND:${timed(e)!.end}`]
      : [`DTSTART;VALUE=DATE:${compact(e.date)}`, `DTEND;VALUE=DATE:${compact(nextDay(e.date))}`]),
    `SUMMARY:${icsEscape(e.title)}`,
    `LOCATION:${icsEscape(e.location)}`,
    `DESCRIPTION:${icsEscape(e.details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}
