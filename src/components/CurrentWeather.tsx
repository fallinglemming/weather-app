import React from 'react';
import type { WeatherData } from '../types';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, getWeatherDesc, getWeatherIcon, formatTemp } from '../utils/weather';

interface CurrentWeatherProps {
  data: WeatherData;
  lat: number;
  lon: number;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data, lat, lon }) => {
  const { language, tempUnit } = useApp();
  const t = TRANSLATIONS[language];
  const cw = data.current_weather;

  // Find matching hourly index for current time
  const cwTime = cw.time;
  const hourlyIdx = data.hourly.time.findIndex(t => t === cwTime || t.startsWith(cwTime.substring(0, 13)));
  const humidity = hourlyIdx >= 0 ? data.hourly.relativehumidity_2m[hourlyIdx] : null;
  const precip = hourlyIdx >= 0 ? data.hourly.precipitation_probability[hourlyIdx] : null;

  const dateObj = new Date(cwTime);
  const days = t.days;
  const dayName = days[dateObj.getDay()];
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');

  const icon = getWeatherIcon(cw.weathercode);
  const desc = getWeatherDesc(cw.weathercode, language);

  return (
    <div className="current-weather">
      <div className="cw-left">
        <div className="cw-icon">{icon}</div>
        <div className="cw-temp">{formatTemp(cw.temperature, tempUnit)}</div>
      </div>
      <div className="cw-stats">
        {humidity !== null && <div>{t.humidity}: <strong>{humidity}%</strong></div>}
        {precip !== null && <div>{t.precip}: <strong>{precip}%</strong></div>}
        <div>{t.wind}: <strong>{cw.windspeed} {t.ms}</strong></div>
        <div>{t.lat}: <strong>{lat.toFixed(3)}°</strong></div>
        <div>{t.lon}: <strong>{lon.toFixed(3)}°</strong></div>
      </div>
      <div className="cw-right">
        <div className="cw-day">{dayName}</div>
        <div className="cw-time">{hours}:{minutes}</div>
        <div className="cw-desc">{desc}</div>
      </div>
    </div>
  );
};
