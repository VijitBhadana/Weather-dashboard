import { useState, useEffect } from 'react';
import { Calendar, TrendingUp } from 'lucide-react';
import TrendChart from '../components/charts/TrendChart';
import { HistoricalData } from '../types/weather';

//  REAL SERVICE (IMPORTANT)
import { getHistoricalData, getLocation } from '../services/weatherService';

import { getWindDirection } from '../utils/helpers';

export default function HistoricalDataPage() {
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [startDate, setStartDate] = useState<Date>(() => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date;
  });
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistoricalData();
  }, [startDate, endDate]);

  
  const loadHistoricalData = async () => {
    setLoading(true);
    try {
      const location = await getLocation();

      const data = await getHistoricalData(
        location.latitude,
        location.longitude,
        startDate,
        endDate
      );

      setHistoricalData(data);

    } catch (error) {
      console.error('Error loading historical data:', error);
    } finally {
      setLoading(false);
    }
  };

 
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartDate = new Date(e.target.value);
    const maxEndDate = new Date(newStartDate);
    maxEndDate.setFullYear(maxEndDate.getFullYear() + 2);

    if (endDate > maxEndDate) {
      setEndDate(maxEndDate);
    }
    setStartDate(newStartDate);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEndDate = new Date(e.target.value);
    const maxAllowedDate = new Date(startDate);
    maxAllowedDate.setFullYear(maxAllowedDate.getFullYear() + 2);

    if (newEndDate > maxAllowedDate) {
      setEndDate(maxAllowedDate);
    } else {
      setEndDate(newEndDate);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading historical data...</p>
        </div>
      </div>
    );
  }

  
  const safeData = historicalData.map(item => ({
    date: item.date,
    meanTemp: item.meanTemp,
    maxTemp: item.maxTemp,
    minTemp: item.minTemp,
    precipitation: item.precipitation,
    windSpeed: item.windSpeed,
    pm10: item.pm10,
    pm25: item.pm25,
    sunrise: item.sunrise,
    sunset: item.sunset,
    windDirection: item.windDirection,
  }));


  const sunriseData = safeData.map(item => ({
    ...item,
    sunriseHour:
      new Date(item.sunrise).getHours() +
      new Date(item.sunrise).getMinutes() / 60,
    sunsetHour:
      new Date(item.sunset).getHours() +
      new Date(item.sunset).getMinutes() / 60,
  }));

  // WIND
  const windData = safeData.map(item => ({
    ...item,
    windDirectionLabel: getWindDirection(item.windDirection),
  }));

  
  const totalPrecipitation = safeData.reduce(
    (sum, item) => sum + item.precipitation,
    0
  );

  const avgWindSpeed =
    safeData.reduce((sum, item) => sum + item.windSpeed, 0) /
    (safeData.length || 1);

  const avgPM25 =
    safeData.reduce((sum, item) => sum + item.pm25, 0) /
    (safeData.length || 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* HEADER */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Historical Weather Data
            </h1>
            <p className="text-gray-600">
              Analyze weather trends over time
            </p>
          </div>
        </div>

        {/* DATE PICKER */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Calendar className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold">
              Select Date Range
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="date"
              value={startDate.toISOString().split('T')[0]}
              onChange={handleStartDateChange}
              max={endDate.toISOString().split('T')[0]}
              className="px-4 py-2 border rounded-lg"
            />

            <input
              type="date"
              value={endDate.toISOString().split('T')[0]}
              onChange={handleEndDateChange}
              min={startDate.toISOString().split('T')[0]}
              max={new Date().toISOString().split('T')[0]}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-blue-500 text-white p-4 rounded-lg">
            <p>Total Days</p>
            <p className="text-2xl font-bold">{safeData.length}</p>
          </div>

          <div className="bg-cyan-500 text-white p-4 rounded-lg">
            <p>Total Rain</p>
            <p className="text-2xl font-bold">
              {totalPrecipitation.toFixed(1)} mm
            </p>
          </div>

          <div className="bg-green-500 text-white p-4 rounded-lg">
            <p>Avg Wind</p>
            <p className="text-2xl font-bold">
              {avgWindSpeed.toFixed(1)} km/h
            </p>
          </div>

          <div className="bg-orange-500 text-white p-4 rounded-lg">
            <p>Avg PM2.5</p>
            <p className="text-2xl font-bold">
              {avgPM25.toFixed(1)}
            </p>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="space-y-6">

        <TrendChart
          data={safeData}
          dataKeys={[
            { key: 'meanTemp', name: 'Mean', color: '#3b82f6' },
            { key: 'maxTemp', name: 'Max', color: '#ef4444' },
            { key: 'minTemp', name: 'Min', color: '#06b6d4' },
          ]}
          title="Temperature Trends"
          yAxisLabel="°C"
        />

        <TrendChart
          data={sunriseData}
          dataKeys={[
            { key: 'sunriseHour', name: 'Sunrise', color: '#f59e0b' },
            { key: 'sunsetHour', name: 'Sunset', color: '#7c3aed' },
          ]}
          title="Sun Cycle"
          yAxisLabel="Hours"
        />

        <TrendChart
          data={safeData}
          dataKeys={[
            { key: 'precipitation', name: 'Rain', color: '#0ea5e9' }
          ]}
          title="Precipitation"
          yAxisLabel="mm"
          chartType="bar"
        />

        <TrendChart
          data={safeData}
          dataKeys={[
            { key: 'windSpeed', name: 'Wind', color: '#10b981' }
          ]}
          title="Wind Speed"
          yAxisLabel="km/h"
        />

        <TrendChart
          data={safeData}
          dataKeys={[
            { key: 'pm10', name: 'PM10', color: '#f59e0b' },
            { key: 'pm25', name: 'PM2.5', color: '#ef4444' },
          ]}
          title="Air Quality"
          yAxisLabel="μg/m³"
        />
      </div>
    </div>
  );
}