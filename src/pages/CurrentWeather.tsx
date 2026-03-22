import { useState, useEffect } from 'react';
import {
  Thermometer,
  Droplets,
  Sun,
  Wind,
  Calendar,
  CloudRain
} from 'lucide-react';

import MetricCard from '../components/MetricCard';
import AirQualityCard from '../components/AirQualityCard';
import HourlyChart from '../components/charts/HourlyChart';

import {
  CurrentWeather,
  HourlyData,
  AirQuality,
  TemperatureUnit
} from '../types/weather';

import {
  getLocation,
  getCurrentWeatherData,
  getAirQuality
} from '../services/weatherService';

import {
  formatTemperature,
  formatTime,
  getWeatherIcon,
  convertTemperature
} from '../utils/helpers';

export default function CurrentWeatherPage() {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(null);
  const [hourlyData, setHourlyData] = useState<HourlyData[]>([]);
  const [airQuality, setAirQuality] = useState<AirQuality | null>(null);
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>('celsius');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWeatherData();
  }, []);

  const loadWeatherData = async () => {
    setLoading(true);

    try {
      console.log("📍 Fetching location...");

      const location = await getLocation();

      console.log("✅ Location:", location);

      const [weatherData, air] = await Promise.all([
        getCurrentWeatherData(location.latitude, location.longitude),
        getAirQuality(location.latitude, location.longitude),
      ]);

      console.log("🌤 Weather Data:", weatherData);
      console.log("🌫 Air Quality:", air);

      setCurrentWeather(weatherData.current);
      setHourlyData(weatherData.hourly);
      setAirQuality(air);

    } catch (error) {
      console.error('❌ Error loading weather data:', error);
      alert("Location permission denied or API failed ⚠️");
    } finally {
      setLoading(false);
    }
  };

  const toggleTemperatureUnit = () => {
    setTemperatureUnit(prev =>
      prev === 'celsius' ? 'fahrenheit' : 'celsius'
    );
  };

  //  Ensure chart-safe structure
  const safeHourlyData = hourlyData.map(item => ({
    time: item.time,
    temperature: item.temperature,
    humidity: item.humidity,
    precipitation: item.precipitation,
    visibility: item.visibility,
    windSpeed: item.windSpeed,
    pm10: item.pm10,
    pm25: item.pm25,
  }));

  const chartData = safeHourlyData.map(item => ({
    ...item,
    temperature: convertTemperature(item.temperature, temperatureUnit),
  }));

  if (loading || !currentWeather || !airQuality) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* HEADER */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Current Weather
          </h1>
          <p className="text-gray-600">
            Real-time weather conditions
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={toggleTemperatureUnit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            {temperatureUnit === 'celsius' ? '°C' : '°F'}
          </button>

          {/*  Reload button */}
          <button
            onClick={loadWeatherData}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-8 text-white mb-8">
        <div className="flex items-center gap-4">
          <span className="text-6xl">
            {getWeatherIcon(currentWeather.weatherCode)}
          </span>
          <div>
            <h2 className="text-5xl font-bold">
              {formatTemperature(currentWeather.temperature, temperatureUnit)}
            </h2>
            <p>{currentWeather.weatherDescription}</p>
          </div>
        </div>

        <div className="mt-4 text-sm flex gap-6">
          <span>H: {formatTemperature(currentWeather.maxTemp, temperatureUnit)}</span>
          <span>L: {formatTemperature(currentWeather.minTemp, temperatureUnit)}</span>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">

        <MetricCard
          icon={Thermometer}
          label="Temperature Range"
          value={`${formatTemperature(currentWeather.minTemp, temperatureUnit)} - ${formatTemperature(currentWeather.maxTemp, temperatureUnit)}`}
        />

        <MetricCard
          icon={Droplets}
          label="Humidity"
          value={currentWeather.humidity.toFixed(0)}
          unit="%"
        />

        <MetricCard
          icon={CloudRain}
          label="Precipitation"
          value={currentWeather.precipitation.toFixed(1)}
          unit="mm"
        />

        <MetricCard
          icon={Sun}
          label="UV Index"
          value={currentWeather.uvIndex}
        />

        <MetricCard
          icon={Wind}
          label="Wind Speed"
          value={currentWeather.windSpeed.toFixed(1)}
          unit="km/h"
        />

        <MetricCard
          icon={Calendar}
          label="Precip. Probability"
          value={currentWeather.precipitationProbability.toFixed(0)}
          unit="%"
        />
      </div>

      {/* SUN + AQI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        <div className="bg-white rounded-lg p-6 shadow">
          <h3 className="font-semibold mb-4 flex items-center">
            <Sun className="w-5 h-5 mr-2" />
            Sun Cycle
          </h3>

          <div className="flex justify-between">
            <span>Sunrise</span>
            <span>{formatTime(currentWeather.sunrise)}</span>
          </div>

          <div className="flex justify-between mt-2">
            <span>Sunset</span>
            <span>{formatTime(currentWeather.sunset)}</span>
          </div>
        </div>

        <AirQualityCard airQuality={airQuality} />
      </div>

      {/* CHARTS */}
      <div className="space-y-6">

        <HourlyChart
          data={chartData}
          dataKeys={[{
            key: 'temperature',
            name: `Temperature (${temperatureUnit === 'celsius' ? '°C' : '°F'})`,
            color: '#ef4444'
          }]}
          title="Hourly Temperature"
          yAxisLabel="Temperature"
        />

        <HourlyChart
          data={safeHourlyData}
          dataKeys={[{ key: 'humidity', name: 'Humidity', color: '#3b82f6' }]}
          title="Humidity"
          yAxisLabel="%"
        />

        <HourlyChart
          data={safeHourlyData}
          dataKeys={[{ key: 'windSpeed', name: 'Wind', color: '#10b981' }]}
          title="Wind Speed"
          yAxisLabel="km/h"
        />

      </div>
    </div>
  );
}