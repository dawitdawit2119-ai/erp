import { describe, it, expect } from 'vitest';
import {
  toEthiopian,
  toGregorian,
  isValidEtDate,
  getDaysInMonth,
  isEthiopianLeapYear,
} from '../converter.js';

describe('toEthiopian', () => {
  it('converts Ethiopian New Year (Sept 11, 2024 = Meskerem 1, 2017)', () => {
    const et = toEthiopian(2024, 9, 11);
    expect(et).toEqual({ year: 2017, month: 1, day: 1 });
  });

  it('converts Christmas (Jan 7, 2024 GC = Tahsas 28, 2016 ET)', () => {
    const et = toEthiopian(2024, 1, 7);
    expect(et).toEqual({ year: 2016, month: 4, day: 28 });
  });

  it('converts a Pagume date (Sept 6, 2024 = Pagume 1, 2016)', () => {
    const et = toEthiopian(2024, 9, 6);
    expect(et).toEqual({ year: 2016, month: 13, day: 1 });
  });

  it('converts leap year Pagume 6 (Sept 11, 2023 = Pagume 6, 2015)', () => {
    const et = toEthiopian(2023, 9, 11);
    expect(et).toEqual({ year: 2015, month: 13, day: 6 });
  });
});

describe('toGregorian', () => {
  it('converts Meskerem 1, 2017 back to Sept 11, 2024', () => {
    const gc = toGregorian(2017, 1, 1);
    expect(gc).toEqual({ year: 2024, month: 9, day: 11 });
  });

  it('converts Tahsas 28, 2016 back to Jan 7, 2024', () => {
    const gc = toGregorian(2016, 4, 28);
    expect(gc).toEqual({ year: 2024, month: 1, day: 7 });
  });

  it('round-trips correctly', () => {
    const gc = { year: 2025, month: 5, day: 27 };
    const et = toEthiopian(gc.year, gc.month, gc.day);
    const back = toGregorian(et.year, et.month, et.day);
    expect(back).toEqual(gc);
  });
});

describe('isValidEtDate', () => {
  it('accepts valid regular month dates', () => {
    expect(isValidEtDate(2017, 1, 1)).toBe(true);
    expect(isValidEtDate(2017, 6, 30)).toBe(true);
  });

  it('rejects day 31 in regular months', () => {
    expect(isValidEtDate(2017, 1, 31)).toBe(false);
  });

  it('accepts Pagume 5 in non-leap year', () => {
    expect(isValidEtDate(2017, 13, 5)).toBe(true);
  });

  it('rejects Pagume 6 in non-leap year', () => {
    expect(isValidEtDate(2017, 13, 6)).toBe(false);
  });

  it('accepts Pagume 6 in leap year', () => {
    expect(isValidEtDate(2015, 13, 6)).toBe(true);
  });

  it('rejects month 14', () => {
    expect(isValidEtDate(2017, 14, 1)).toBe(false);
  });
});

describe('getDaysInMonth', () => {
  it('returns 30 for months 1-12', () => {
    for (let m = 1; m <= 12; m++) {
      expect(getDaysInMonth(2017, m)).toBe(30);
    }
  });

  it('returns 5 for Pagume in non-leap year', () => {
    expect(getDaysInMonth(2017, 13)).toBe(5);
  });

  it('returns 6 for Pagume in leap year', () => {
    expect(getDaysInMonth(2015, 13)).toBe(6);
  });
});

describe('isEthiopianLeapYear', () => {
  it('2015 is a leap year (2015 % 4 === 3)', () => {
    expect(isEthiopianLeapYear(2015)).toBe(true);
  });

  it('2016 is not a leap year', () => {
    expect(isEthiopianLeapYear(2016)).toBe(false);
  });

  it('2017 is not a leap year', () => {
    expect(isEthiopianLeapYear(2017)).toBe(false);
  });

  it('2019 is a leap year', () => {
    expect(isEthiopianLeapYear(2019)).toBe(true);
  });
});
