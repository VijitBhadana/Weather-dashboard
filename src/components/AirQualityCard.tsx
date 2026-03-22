import { Wind } from 'lucide-react';
import { AirQuality } from '../types/weather';
import { getAQILevel } from '../utils/helpers';

interface AirQualityCardProps {
  airQuality: AirQuality;
}

export default function AirQualityCard({ airQuality }: AirQualityCardProps) {
  const { level, color } = getAQILevel(airQuality.aqi);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Air Quality</h3>
        <Wind className="w-6 h-6 text-gray-600" />
      </div>

      <div className="mb-6">
        <div className="flex items-baseline space-x-2 mb-2">
          <span className="text-4xl font-bold text-gray-900">{airQuality.aqi}</span>
          <span className="text-lg font-semibold" style={{ color }}>
            {level}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all"
            style={{ width: `${Math.min(airQuality.aqi / 3, 100)}%`, backgroundColor: color }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">PM10</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.pm10.toFixed(1)}</p>
          <p className="text-xs text-gray-500">μg/m³</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">PM2.5</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.pm25.toFixed(1)}</p>
          <p className="text-xs text-gray-500">μg/m³</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">CO</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.co.toFixed(0)}</p>
          <p className="text-xs text-gray-500">μg/m³</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">CO2</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.co2.toFixed(0)}</p>
          <p className="text-xs text-gray-500">ppm</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">NO2</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.no2.toFixed(1)}</p>
          <p className="text-xs text-gray-500">μg/m³</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">SO2</p>
          <p className="text-lg font-semibold text-gray-900">{airQuality.so2.toFixed(1)}</p>
          <p className="text-xs text-gray-500">μg/m³</p>
        </div>
      </div>
    </div>
  );
}
