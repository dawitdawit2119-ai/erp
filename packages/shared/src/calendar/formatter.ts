import { ET_MONTHS, ET_DAYS_OF_WEEK } from './constants.js';
import { getDayOfWeek } from './converter.js';
import type { EtDate, EtDateFormatted } from './types.js';

export function formatEtDate(date: EtDate): EtDateFormatted {
  const month = ET_MONTHS[date.month - 1];
  if (!month) throw new RangeError(`Invalid month: ${date.month}`);

  const dow = getDayOfWeek(date.year, date.month, date.day);
  const dayOfWeek = ET_DAYS_OF_WEEK[dow];
  if (!dayOfWeek) throw new RangeError(`Invalid day of week: ${dow}`);

  return {
    ...date,
    monthName: month.name,
    monthAmharic: month.amharic,
    dayOfWeek: dayOfWeek.name,
    dayOfWeekAmharic: dayOfWeek.amharic,
  };
}

export function etDateToString(date: EtDate, locale: 'en' | 'am' = 'en'): string {
  const formatted = formatEtDate(date);
  if (locale === 'am') {
    return `${formatted.monthAmharic} ${date.day}፣ ${date.year}`;
  }
  return `${formatted.monthName} ${date.day}, ${date.year}`;
}
