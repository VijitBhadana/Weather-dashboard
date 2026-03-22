import { TemperatureUnit } from '../types/weather';

export const convertTemperature = (
  celsius: number,
  unit: TemperatureUnit
): number => {
  if (unit === 'fahrenheit') {
    return (celsius * 9) / 5 + 32;
  }
  return celsius;
};



export const formatTemperature = (
  temp: number,
  unit: TemperatureUnit
): string => {
  if (temp === undefined || temp === null || isNaN(temp)) {
    return '--';
  }

  const value = convertTemperature(temp, unit);
  const symbol = unit === 'celsius' ? '°C' : '°F';

  
  return `${value.toFixed(1)}${symbol}`;
};



export const getWindDirection = (degrees: number): string => {
  if (degrees === undefined || isNaN(degrees)) return '--';

  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW'
  ];

  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};


//  AQI Level
export const getAQILevel = (
  aqi: number
): { level: string; color: string } => {
  if (aqi <= 50) return { level: 'Good', color: '#10b981' };
  if (aqi <= 100) return { level: 'Moderate', color: '#f59e0b' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#ef4444' };
  if (aqi <= 200) return { level: 'Unhealthy', color: '#dc2626' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: '#991b1b' };
  return { level: 'Hazardous', color: '#7f1d1d' };
};


//  Format Time
export const formatTime = (timeString: string): string => {
  if (!timeString) return '--';

  const date = new Date(timeString);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};



export const formatDate = (dateString: string): string => {
  if (!dateString) return '--';

  const date = new Date(dateString);

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};


//  Weather Icons
export const getWeatherIcon = (code: number): string => {
  const icons: Record<number, string> = {
    0: '☀️',
    1: '🌤️',
    2: '⛅',
    3: '☁️',
    45: '🌫️',
    48: '🌫️',
    51: '🌦️',
    53: '🌦️',
    55: '🌧️',
    61: '🌧️',
    63: '🌧️',
    65: '🌧️',
    71: '🌨️',
    73: '🌨️',
    75: '🌨️',
    77: '🌨️',
    80: '🌦️',
    81: '🌧️',
    82: '⛈️',
    85: '🌨️',
    86: '🌨️',
    95: '⛈️',
    96: '⛈️',
    99: '⛈️',
  };

  return icons[code] || '🌡️';
};