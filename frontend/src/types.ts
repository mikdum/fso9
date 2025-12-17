export enum Weather {
  sunny = "sunny",
  rainy = "rainy",
  cloudy = "cloudy",
  windy = "windy",
  stormy = "stormy",
}
export enum Visibility {
  great = "great",
  good = "good",
  ok = "ok",
  poor = "poor",
}

export interface DiaryEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment: string;
}
