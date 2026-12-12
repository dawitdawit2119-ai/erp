export interface EtDate {
  year: number;
  month: number;
  day: number;
}

export interface GcDate {
  year: number;
  month: number;
  day: number;
}

export interface EtDateFormatted extends EtDate {
  monthName: string;
  monthAmharic: string;
  dayOfWeek: string;
  dayOfWeekAmharic: string;
}
