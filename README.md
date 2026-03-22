# Weather Dashboard

A responsive weather dashboard built using React and TypeScript that provides real-time weather insights, air quality data, and historical trends using the Open-Meteo API.

---

## Table of Contents

* Overview
* Features
* Tech Stack
* Project Structure
* Getting Started
* Environment Setup
* API Integration
* Data Flow
* Limitations
* Future Enhancements

---

## Overview

This application fetches real-time weather data based on the user's current location and visualizes it using interactive UI components and charts.

It integrates:

* Browser Geolocation API
* Open-Meteo Weather APIs
* Reverse Geocoding (OpenStreetMap)

---

## Features

### Real-Time Weather

* Current temperature, humidity, wind speed
* Minimum and maximum daily temperature
* Sunrise and sunset timings
* Temperature unit toggle (Celsius / Fahrenheit)

### Hourly Forecast

* Temperature trends
* Humidity levels
* Wind speed variations
* Visualized using charts

### Air Quality Monitoring

* PM2.5 and PM10 values
* AQI approximation
* Visual status indicator

### Historical Data Analysis

* Temperature trends over time
* Precipitation analysis
* Wind speed tracking
* Date range selection

### Location Detection

* Auto-detects user location
* Displays city and country dynamically

---

## Tech Stack

| Category   | Technology                |
| ---------- | ------------------------- |
| Frontend   | React + TypeScript        |
| Build Tool | Vite                      |
| Styling    | Tailwind CSS              |
| Charts     | Recharts                  |
| Icons      | Lucide React              |
| APIs       | Open-Meteo, OpenStreetMap |

---

## Project Structure

```bash
src/
│
├── components/
│   ├── charts/
│   │   ├── HourlyChart.tsx
│   │   └── TrendChart.tsx
│   ├── AirQualityCard.tsx
│   ├── Layout.tsx
│   └── MetricCard.tsx
│
├── pages/
│   ├── CurrentWeather.tsx
│   └── HistoricalData.tsx
│
├── services/
│   └── weatherService.ts
│
├── types/
│   └── weather.ts
│
├── utils/
│   └── helpers.ts
│
├── App.tsx
├── main.tsx
```

---

## Getting Started

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd weather-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Application

```bash
npm run dev
```

---

## Environment Setup

No API key is required for Open-Meteo.

However, ensure:

* Browser location access is enabled
* Internet connection is active



```env
VITE_APP_NAME=Weather Dashboard
```

---

## API Integration

### Weather Forecast API

```
https://api.open-meteo.com/v1/forecast
```

### Air Quality API

```
https://air-quality-api.open-meteo.com/v1/air-quality
```

### Historical Data API

```
https://archive-api.open-meteo.com/v1/archive
```

### Reverse Geocoding

```
https://nominatim.openstreetmap.org/reverse
```

---

## Data Flow

1. User grants location permission
2. Latitude and longitude are fetched
3. APIs are called using coordinates
4. Data is processed inside `weatherService.ts`
5. UI components render dynamic values

---

## Limitations

* UV Index is not provided by Open-Meteo free API
* Precipitation probability is approximated
* AQI is calculated using PM2.5 (not official AQI formula)

---

## Future Enhancements

* City search functionality
* Real AQI calculation
* Auto-refresh every few minutes
* Dark mode support
* Weather alerts integration

---

## License

This project is created for learning and demonstration purposes.
