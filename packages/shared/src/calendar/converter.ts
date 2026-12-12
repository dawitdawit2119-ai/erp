import { JD_EPOCH_OFFSET_ET, JD_EPOCH_OFFSET_GC } from './constants.js';
import type { EtDate, GcDate } from './types.js';

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function isEthiopianLeapYear(year: number): boolean {
  return year % 4 === 3;
}

function gcToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function jdnToGc(jdn: number): GcDate {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor(146097 * b / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor(1461 * d / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

function etToJdn(year: number, month: number, day: number): number {
  return (
    JD_EPOCH_OFFSET_ET +
    365 * (year - 1) +
    Math.floor(year / 4) +
    30 * (month - 1) +
    day -
    1
  );
}

function jdnToEt(jdn: number): EtDate {
  const r = (jdn - JD_EPOCH_OFFSET_ET) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year = 4 * Math.floor((jdn - JD_EPOCH_OFFSET_ET) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  return { year, month, day };
}

export function toEthiopian(gcYear: number, gcMonth: number, gcDay: number): EtDate {
  const jdn = gcToJdn(gcYear, gcMonth, gcDay);
  return jdnToEt(jdn);
}

export function toGregorian(etYear: number, etMonth: number, etDay: number): GcDate {
  const jdn = etToJdn(etYear, etMonth, etDay);
  return jdnToGc(jdn);
}

export function today(): EtDate {
  const now = new Date();
  return toEthiopian(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function isValidEtDate(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 13) return false;
  if (day < 1) return false;
  if (month <= 12) return day <= 30;
  return day <= (isEthiopianLeapYear(year) ? 6 : 5);
}

export function getDaysInMonth(year: number, month: number): number {
  if (month >= 1 && month <= 12) return 30;
  if (month === 13) return isEthiopianLeapYear(year) ? 6 : 5;
  throw new RangeError(`Invalid Ethiopian month: ${month}`);
}

export function getDayOfWeek(etYear: number, etMonth: number, etDay: number): number {
  const jdn = etToJdn(etYear, etMonth, etDay);
  return jdn % 7;
}

export { isEthiopianLeapYear, isGregorianLeapYear };
