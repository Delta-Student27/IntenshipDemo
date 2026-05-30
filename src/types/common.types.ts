export interface Option {
  label: string;
  value: string;
}

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface BaseEntity {
  id: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}