import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { WeatherData } from '../types';
import { useApp } from '../context/AppContext';
import { toF } from '../utils/weather';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

interface WeatherChartProps {
  data: WeatherData;
  selectedDay: number; // 0-6
}

export const WeatherChart: React.FC<WeatherChartProps> = ({ data, selectedDay }) => {
  const { tempUnit } = useApp();

  const { labels, temps, currentIdx } = useMemo(() => {
    const dayDate = data.daily.time[selectedDay];
    const indices: number[] = [];

    data.hourly.time.forEach((t, i) => {
      if (t.startsWith(dayDate)) indices.push(i);
    });

    const labels = indices.map(i => {
      const d = new Date(data.hourly.time[i]);
      return `${d.getHours().toString().padStart(2, '0')}:00`;
    });

    const temps = indices.map(i => {
      const c = data.hourly.temperature_2m[i];
      return tempUnit === 'F' ? toF(c) : Math.round(c);
    });

    // Find current hour index within selected day
    const now = data.current_weather.time;
    const nowHour = now.substring(0, 13);
    const currentIdx = indices.findIndex(i => data.hourly.time[i].startsWith(nowHour));

    return { labels, temps, currentIdx };
  }, [data, selectedDay, tempUnit]);

  const pointColors = temps.map((_, i) =>
    i === currentIdx ? '#f59e0b' : 'rgba(251, 191, 36, 0.85)'
  );
  const pointRadius = temps.map((_, i) => (i === currentIdx ? 8 : 4));

  const chartData = {
    labels,
    datasets: [
      {
        data: temps,
        borderColor: '#fbbf24',
        backgroundColor: 'rgba(30, 58, 92, 0.65)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: pointColors,
        pointBorderColor: pointColors,
        pointRadius,
        pointHoverRadius: 8,
        borderWidth: 2.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: { parsed: { y: number } }) =>
            `${ctx.parsed.y}°${tempUnit}`,
        },
        backgroundColor: 'rgba(10,20,50,0.9)',
        titleColor: '#fbbf24',
        bodyColor: '#e2e8f0',
        borderColor: '#fbbf24',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.05)' },
        border: { display: false },
      },
      y: {
        ticks: { color: '#94a3b8', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.06)' },
        border: { display: false },
      },
    },
  };

  return (
    <div className="chart-wrap">
      <Line data={chartData} options={options as Parameters<typeof Line>[0]['options']} />
    </div>
  );
};
