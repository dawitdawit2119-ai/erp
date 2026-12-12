/**
 * Ethiopian time has a 6-hour offset from Western time.
 * Sunrise (~6:00 AM) is considered hour 0 (12:00 Ethiopian).
 * So 7:00 AM Western = 1:00 Ethiopian, 6:00 PM Western = 12:00 Ethiopian night.
 */

export interface EthiopianTime {
  hours: number;
  minutes: number;
  period: 'ቀን' | 'ሌሊት'; // day | night
}

export interface WesternTime {
  hours: number;
  minutes: number;
}

export function toEthiopianTime(westernHours: number, westernMinutes: number = 0): EthiopianTime {
  if (westernHours < 0 || westernHours > 23) throw new RangeError(`Invalid hours: ${westernHours}`);
  if (westernMinutes < 0 || westernMinutes > 59) throw new RangeError(`Invalid minutes: ${westernMinutes}`);

  let etHours = (westernHours - 6 + 24) % 24;
  const period = etHours < 12 ? 'ቀን' : 'ሌሊት';
  etHours = etHours % 12 || 12;

  return { hours: etHours, minutes: westernMinutes, period };
}

export function toWesternTime(etHours: number, etMinutes: number = 0, period: 'ቀን' | 'ሌሊት'): WesternTime {
  if (etHours < 1 || etHours > 12) throw new RangeError(`Invalid Ethiopian hours: ${etHours}`);
  if (etMinutes < 0 || etMinutes > 59) throw new RangeError(`Invalid minutes: ${etMinutes}`);

  let westernHours = etHours % 12;
  if (period === 'ሌሊት') westernHours += 12;
  westernHours = (westernHours + 6) % 24;

  return { hours: westernHours, minutes: etMinutes };
}

export function formatEthiopianTime(time: EthiopianTime): string {
  const h = time.hours.toString();
  const m = time.minutes.toString().padStart(2, '0');
  return `${h}:${m} ${time.period}`;
}

export function nowEthiopian(): EthiopianTime {
  const now = new Date();
  return toEthiopianTime(now.getHours(), now.getMinutes());
}
