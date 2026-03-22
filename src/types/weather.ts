export interface Location {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export interface CurrentWeather {
  temperature: number;
  minTemp: number;
  maxTemp: number;
  precipitation: number;
  humidity: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  windSpeed: number;
  precipitationProbability: number;
  weatherCode: number;
  weatherDescription: string;
}


export interface HourlyData {
  time: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  visibility: number;
  windSpeed: number;
  pm10: number;
  pm25: number;

  //  ADD THIS (fixes TypeScript chart error)
  [key: string]: string | number;
}

export interface AirQuality {
  aqi: number;
  pm10: number;
  pm25: number;
  co: number;
  co2: number;
  no2: number;
  so2: number;
}

export interface HistoricalData {
  date: string;
  meanTemp: number;
  maxTemp: number;
  minTemp: number;
  sunrise: string;
  sunset: string;
  precipitation: number;
  windSpeed: number;
  windDirection: number;
  pm10: number;
  pm25: number;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';