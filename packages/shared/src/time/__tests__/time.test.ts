import { describe, it, expect } from 'vitest';
import { toEthiopianTime, toWesternTime } from '../index.js';

describe('toEthiopianTime', () => {
  it('converts 6:00 AM Western to 12:00 ቀን (day)', () => {
    const et = toEthiopianTime(6, 0);
    expect(et).toEqual({ hours: 12, minutes: 0, period: 'ቀን' });
  });

  it('converts 7:00 AM Western to 1:00 ቀን', () => {
    const et = toEthiopianTime(7, 0);
    expect(et).toEqual({ hours: 1, minutes: 0, period: 'ቀን' });
  });

  it('converts 12:00 PM Western to 6:00 ቀን', () => {
    const et = toEthiopianTime(12, 0);
    expect(et).toEqual({ hours: 6, minutes: 0, period: 'ቀን' });
  });

  it('converts 6:00 PM Western to 12:00 ሌሊት (night)', () => {
    const et = toEthiopianTime(18, 0);
    expect(et).toEqual({ hours: 12, minutes: 0, period: 'ሌሊት' });
  });

  it('converts midnight (0:00) to 6:00 ሌሊት', () => {
    const et = toEthiopianTime(0, 0);
    expect(et).toEqual({ hours: 6, minutes: 0, period: 'ሌሊት' });
  });

  it('preserves minutes', () => {
    const et = toEthiopianTime(8, 30);
    expect(et).toEqual({ hours: 2, minutes: 30, period: 'ቀን' });
  });
});

describe('toWesternTime', () => {
  it('converts 1:00 ቀን to 7:00 AM', () => {
    const wt = toWesternTime(1, 0, 'ቀን');
    expect(wt).toEqual({ hours: 7, minutes: 0 });
  });

  it('converts 12:00 ቀን to 6:00 AM', () => {
    const wt = toWesternTime(12, 0, 'ቀን');
    expect(wt).toEqual({ hours: 6, minutes: 0 });
  });

  it('converts 6:00 ሌሊት to midnight', () => {
    const wt = toWesternTime(6, 0, 'ሌሊት');
    expect(wt).toEqual({ hours: 0, minutes: 0 });
  });

  it('round-trips correctly', () => {
    const et = toEthiopianTime(14, 45);
    const wt = toWesternTime(et.hours, et.minutes, et.period);
    expect(wt).toEqual({ hours: 14, minutes: 45 });
  });
});
