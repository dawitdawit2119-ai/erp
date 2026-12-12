export const ET_MONTHS = [
  { number: 1, name: 'Meskerem', amharic: 'መስከረም', days: 30 },
  { number: 2, name: 'Tikimt', amharic: 'ጥቅምት', days: 30 },
  { number: 3, name: 'Hidar', amharic: 'ኅዳር', days: 30 },
  { number: 4, name: 'Tahsas', amharic: 'ታኅሣሥ', days: 30 },
  { number: 5, name: 'Tir', amharic: 'ጥር', days: 30 },
  { number: 6, name: 'Yekatit', amharic: 'የካቲት', days: 30 },
  { number: 7, name: 'Megabit', amharic: 'መጋቢት', days: 30 },
  { number: 8, name: 'Miyazya', amharic: 'ሚያዝያ', days: 30 },
  { number: 9, name: 'Ginbot', amharic: 'ግንቦት', days: 30 },
  { number: 10, name: 'Sene', amharic: 'ሰኔ', days: 30 },
  { number: 11, name: 'Hamle', amharic: 'ሐምሌ', days: 30 },
  { number: 12, name: 'Nehase', amharic: 'ነሐሴ', days: 30 },
  { number: 13, name: 'Pagume', amharic: 'ጳጉሜ', days: 5 },
] as const;

export const ET_DAYS_OF_WEEK = [
  { name: 'Ehud', amharic: 'እሑድ', english: 'Sunday' },
  { name: 'Segno', amharic: 'ሰኞ', english: 'Monday' },
  { name: 'Maksegno', amharic: 'ማክሰኞ', english: 'Tuesday' },
  { name: 'Rob', amharic: 'ሮብ', english: 'Wednesday' },
  { name: 'Hamus', amharic: 'ሐሙስ', english: 'Thursday' },
  { name: 'Arb', amharic: 'ዓርብ', english: 'Friday' },
  { name: 'Kidame', amharic: 'ቅዳሜ', english: 'Saturday' },
] as const;

export const JD_EPOCH_OFFSET_ET = 1723856;
export const JD_EPOCH_OFFSET_GC = 1721426;
export const ET_GC_DIFF = 8;
