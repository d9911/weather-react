import type { Locale, MessageKey } from '@/shared/i18n';

// API times are local wall-clock strings ("2026-12-17T14:00"). Reading them as UTC and formatting
// in UTC prints exactly that wall-clock time, whatever the viewer's own time zone is.
const asWallClock = (time: string) => new Date(`${time.length === 10 ? `${time}T00:00` : time}Z`);

export const formatHour = (time: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric', timeZone: 'UTC' }).format(asWallClock(time));

export const formatClock = (time: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(asWallClock(time));

export const formatWeekday = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(asWallClock(date));

export const formatLongDate = (time: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    asWallClock(time),
  );

/** WHO UV index bands. */
export function uvLevel(uv: number): MessageKey {
  if (uv < 3) return 'uv.low';
  if (uv < 6) return 'uv.moderate';
  if (uv < 8) return 'uv.high';
  if (uv < 11) return 'uv.veryHigh';
  return 'uv.extreme';
}
