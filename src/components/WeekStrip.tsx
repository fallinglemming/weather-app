import React from 'react';
import type { WeatherData } from '../types';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, getWeatherIcon, formatTemp } from '../utils/weather';

interface WeekStripProps {
  data: WeatherData;
  selectedDay: number;
  onSelectDay: (i: number) => void;
}

export const WeekStrip: React.FC<WeekStripProps> = ({ data, selectedDay, onSelectDay }) => {
  const { language, tempUnit } = useApp();
  const t = TRANSLATIONS[language];

  return (
    <div className="week-strip">
      {data.daily.time.map((dateStr, i) => {
        const d = new Date(dateStr);
        const dayName = t.days[d.getDay()];
        const month = t.months[d.getMonth()];
        const day = d.getDate();
        const icon = getWeatherIcon(data.daily.weathercode[i]);
        const max = formatTemp(data.daily.temperature_2m_max[i], tempUnit);
        const min = formatTemp(data.daily.temperature_2m_min[i], tempUnit);

        return (
          <button
            key={i}
            className={`day-card ${i === selectedDay ? 'active' : ''}`}
            onClick={() => onSelectDay(i)}
          >
            <div className="day-card-name">{dayName}</div>
            <div className="day-card-date">{day} {month}</div>
            <div className="day-card-icon">{icon}</div>
            <div className="day-card-max">{max}</div>
            <div className="day-card-min">{min}</div>
          </button>
        );
      })}
    </div>
  );
};
