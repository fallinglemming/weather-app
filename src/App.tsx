import React, { useState, useCallback } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SettingsBar } from './components/SettingsBar';
import { CoordBar } from './components/CoordBar';
import { CurrentWeather } from './components/CurrentWeather';
import { WeatherChart } from './components/WeatherChart';
import { WeekStrip } from './components/WeekStrip';
import { Loader } from './components/Loader';
import { ErrorMsg } from './components/ErrorMsg';
import { fetchWeather } from './utils/api';
import { TRANSLATIONS } from './utils/weather';
import type { WeatherData, GeoNameResult } from './types';
import './styles/main.scss';

const WeatherApp: React.FC = () => {
  const { language, timezone } = useApp();
  const t = TRANSLATIONS[language];

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);

  const loadWeather = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(lat, lon, timezone);
      setWeather(data);
      setCoords({ lat, lon });
      setSelectedDay(0);
    } catch (e: unknown) {
      if (e instanceof Error) {
        if (e.message === 'timeout') setError(t.errorTimeout);
        else setError(t.errorFetch);
      } else {
        setError(t.errorFetch);
      }
    } finally {
      setLoading(false);
    }
  }, [timezone, t]);

  const handleSearch = (lat: number, lon: number) => loadWeather(lat, lon);

  const handleLocationSelect = (lat: number, lon: number, _info: GeoNameResult | null) => {
    loadWeather(lat, lon);
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setError(t.errorGeo);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      pos => loadWeather(pos.coords.latitude, pos.coords.longitude),
      () => {
        setLoading(false);
        setError(t.errorGeo);
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="app">
      <div className="app-card">
        <SettingsBar onLocationSelect={handleLocationSelect} />
        <CoordBar onSearch={handleSearch} onGeolocate={handleGeolocate} />

        {error && <ErrorMsg message={error} onClose={() => setError(null)} />}

        {loading && <Loader />}

        {!loading && !weather && (
          <div className="empty-state">
            <div className="empty-icon">🌍</div>
            <div className="empty-text">{t.enterCoords}</div>
          </div>
        )}

        {!loading && weather && coords && (
          <div className="weather-content">
            <CurrentWeather data={weather} lat={coords.lat} lon={coords.lon} />
            <WeekStrip data={weather} selectedDay={selectedDay} onSelectDay={setSelectedDay} />
            <WeatherChart data={weather} selectedDay={selectedDay} />
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <WeatherApp />
  </AppProvider>
);

export default App;
