import {
  Location,
  CurrentWeather,
  HourlyData,
  AirQuality,
  HistoricalData
} from '../types/weather';


//  REAL LOCATION + CITY 
export const getLocation = (): Promise<Location> => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          //  Reverse Geocoding (CITY NAME)
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
          );

          const data = await res.json();

          resolve({
            latitude: lat,
            longitude: lon,
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.state ||
              'Your Location',
            country: data.address.country || '',
          });

        } catch (error) {
          console.error('Geocoding failed:', error);

          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            city: 'Your Location',
            country: '',
          });
        }
      },
      (error) => {
        console.error('Location permission error:', error);
        reject(error);
      }
    );
  });
};


//CURRENT + HOURLY WEATHER (OPEN-METEO)
export const getCurrentWeatherData = async (lat: number, lon: number) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relativehumidity_2m,precipitation,visibility,windspeed_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&current_weather=true&timezone=auto`
  );

  const data = await res.json();

  // MATCH CURRENT TIME INDEX
  const index = data.hourly.time.findIndex((t: string) =>
    t.startsWith(data.current_weather.time.slice(0, 13))
  );

  const safeIndex = index !== -1 ? index : 0;

  const current: CurrentWeather = {
    temperature: data.current_weather.temperature,
    minTemp: data.daily.temperature_2m_min[0],
    maxTemp: data.daily.temperature_2m_max[0],

    precipitation: data.hourly.precipitation[safeIndex],
    humidity: data.hourly.relativehumidity_2m[safeIndex],

    uvIndex: 5,
    sunrise: data.daily.sunrise[0],
    sunset: data.daily.sunset[0],
    windSpeed: data.current_weather.windspeed,
    precipitationProbability: 50,

    weatherCode: data.current_weather.weathercode,
    weatherDescription: 'Live Weather',
  };

  const hourly: HourlyData[] = data.hourly.time.map((time: string, i: number) => ({
    time,
    temperature: data.hourly.temperature_2m[i],
    humidity: data.hourly.relativehumidity_2m[i],
    precipitation: data.hourly.precipitation[i],
    visibility: data.hourly.visibility[i],
    windSpeed: data.hourly.windspeed_10m[i],
    pm10: 0,
    pm25: 0,
  }));

  return { current, hourly };
};


//  AIR QUALITY
export const getAirQuality = async (
  lat: number,
  lon: number
): Promise<AirQuality> => {
  const res = await fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide`
  );

  const data = await res.json();

  return {
    aqi: data.hourly.pm2_5[0] * 2,
    pm10: data.hourly.pm10[0],
    pm25: data.hourly.pm2_5[0],
    co: data.hourly.carbon_monoxide[0],
    co2: 400,
    no2: data.hourly.nitrogen_dioxide[0],
    so2: data.hourly.sulphur_dioxide[0],
  };
};


//HISTORICAL DATA
export const getHistoricalData = async (
  lat: number,
  lon: number,
  start: Date,
  end: Date
): Promise<HistoricalData[]> => {
  const res = await fetch(
    `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${start.toISOString().split('T')[0]}&end_date=${end.toISOString().split('T')[0]}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&timezone=auto`
  );

  const data = await res.json();

  return data.daily.time.map((date: string, i: number) => ({
    date,
    meanTemp:
      (data.daily.temperature_2m_max[i] +
        data.daily.temperature_2m_min[i]) / 2,

    maxTemp: data.daily.temperature_2m_max[i],
    minTemp: data.daily.temperature_2m_min[i],

    sunrise: new Date().toISOString(),
    sunset: new Date().toISOString(),

    precipitation: data.daily.precipitation_sum[i],
    windSpeed: data.daily.windspeed_10m_max[i],
    windDirection: 0,

    pm10: 0,
    pm25: 0,
  }));
};