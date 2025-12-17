export type Weather = "sunny" | "rainy" | "cloudy" | "windy" | "stormy";
export type Visibility = "great" | "good" | "ok" | "poor";
export enum Gender {
  Male = "male",
  Female = "female",
  Other = "other",
}

export interface DiaryEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment: string;
}

export interface DagnoseEntry {
  code: string;
  name: string;
  latin?: string;
}

export interface Entry {}
export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: Gender;
  occupation: string;
  ssn: string;
  entries: Entry[];
}
export type NewPatient = Omit<Patient, "id" | "entries"> & {
  entries?: Entry[];
};
export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;
