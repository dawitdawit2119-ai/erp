export interface Region {
  code: string;
  name: string;
  amharic: string;
}

export interface Zone {
  code: string;
  name: string;
  amharic: string;
  regionCode: string;
}

export interface Woreda {
  code: string;
  name: string;
  amharic: string;
  zoneCode: string;
}

export interface Kebele {
  code: string;
  name: string;
  amharic: string;
  woredaCode: string;
}

export interface Address {
  regionCode: string;
  zoneCode: string;
  woredaCode: string;
  kebeleCode?: string;
  houseNumber?: string;
  latitude?: number;
  longitude?: number;
}
