/** Mirrors the API's normalized forecast. Times are the city's local wall-clock time, without offset. */
export type Forecast = {
  timezone: string;
  current: {
    time: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDirection: number;
    pressure: number;
    cloudCover: number;
    precipitation: number;
    code: number;
    isDay: boolean;
  };
  hourly: { time: string; temperature: number; code: number; precipitationProbability: number; isDay: boolean }[];
  daily: {
    date: string;
    code: number;
    max: number;
    min: number;
    sunrise: string;
    sunset: string;
    precipitationProbability: number;
    uvIndex: number;
  }[];
};
