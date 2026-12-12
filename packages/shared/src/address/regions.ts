import type { Region } from './types.js';

export const REGIONS: Region[] = [
  { code: 'AA', name: 'Addis Ababa', amharic: 'አዲስ አበባ' },
  { code: 'AF', name: 'Afar', amharic: 'አፋር' },
  { code: 'AM', name: 'Amhara', amharic: 'አማራ' },
  { code: 'BG', name: 'Benishangul-Gumuz', amharic: 'ቤንሻንጉል-ጉሙዝ' },
  { code: 'CS', name: 'Central Ethiopia', amharic: 'ማዕከላዊ ኢትዮጵያ' },
  { code: 'DD', name: 'Dire Dawa', amharic: 'ድሬ ዳዋ' },
  { code: 'GA', name: 'Gambela', amharic: 'ጋምቤላ' },
  { code: 'HR', name: 'Harari', amharic: 'ሐረሪ' },
  { code: 'OR', name: 'Oromia', amharic: 'ኦሮሚያ' },
  { code: 'SD', name: 'South Ethiopia', amharic: 'ደቡብ ኢትዮጵያ' },
  { code: 'SM', name: 'Somali', amharic: 'ሶማሌ' },
  { code: 'SW', name: 'South West Ethiopia', amharic: 'ደቡብ ምዕራብ ኢትዮጵያ' },
  { code: 'SD2', name: 'Sidama', amharic: 'ሲዳማ' },
  { code: 'TG', name: 'Tigray', amharic: 'ትግራይ' },
];

export function getRegion(code: string): Region | undefined {
  return REGIONS.find(r => r.code === code);
}
