import type { Language, TempUnit } from '../context/AppContext';

export const WMO_CODES: Record<number, { en: string; ru: string; icon: string }> = {
  0: { en: 'Clear sky', ru: 'Ясно', icon: '☀️' },
  1: { en: 'Mainly clear', ru: 'Преимущественно ясно', icon: '🌤️' },
  2: { en: 'Partly cloudy', ru: 'Переменная облачность', icon: '⛅' },
  3: { en: 'Overcast', ru: 'Облачно', icon: '☁️' },
  45: { en: 'Foggy', ru: 'Туман', icon: '🌫️' },
  48: { en: 'Icy fog', ru: 'Ледяной туман', icon: '🌫️' },
  51: { en: 'Light drizzle', ru: 'Лёгкая морось', icon: '🌦️' },
  53: { en: 'Drizzle', ru: 'Морось', icon: '🌦️' },
  55: { en: 'Heavy drizzle', ru: 'Сильная морось', icon: '🌧️' },
  61: { en: 'Slight rain', ru: 'Небольшой дождь', icon: '🌧️' },
  63: { en: 'Rain', ru: 'Дождь', icon: '🌧️' },
  65: { en: 'Heavy rain', ru: 'Сильный дождь', icon: '🌧️' },
  71: { en: 'Slight snow', ru: 'Небольшой снег', icon: '🌨️' },
  73: { en: 'Snow', ru: 'Снег', icon: '❄️' },
  75: { en: 'Heavy snow', ru: 'Сильный снег', icon: '❄️' },
  80: { en: 'Showers', ru: 'Ливень', icon: '🌦️' },
  81: { en: 'Heavy showers', ru: 'Сильный ливень', icon: '⛈️' },
  95: { en: 'Thunderstorm', ru: 'Гроза', icon: '⛈️' },
  96: { en: 'Hail storm', ru: 'Гроза с градом', icon: '⛈️' },
  99: { en: 'Heavy hail', ru: 'Сильный град', icon: '⛈️' },
};

export function getWeatherDesc(code: number, lang: Language): string {
  const entry = WMO_CODES[code] ?? { en: 'Unknown', ru: 'Неизвестно', icon: '❓' };
  return lang === 'RU' ? entry.ru : entry.en;
}

export function getWeatherIcon(code: number): string {
  return WMO_CODES[code]?.icon ?? '❓';
}

export function toF(c: number): number {
  return Math.round((c * 9) / 5 + 32);
}

export function formatTemp(c: number, unit: TempUnit): string {
  if (unit === 'F') return `${toF(c)}°F`;
  return `${Math.round(c)}°C`;
}

export const TIMEZONES = [
  'auto',
  'UTC',
  'Europe/Moscow',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Paris',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Dubai',
  'Australia/Sydney',
];

export function tzLabel(tz: string): string {
  if (tz === 'auto') return 'Auto';
  return tz.replace('_', ' ');
}

export const TRANSLATIONS = {
  RU: {
    search: 'Поиск',
    myLocation: 'Моя геолокация',
    timezone: 'Часовой пояс:',
    settlement: 'Населённый пункт:',
    latitude: 'Широта [-90; 90]',
    longitude: 'Долгота [-180; 180]',
    humidity: 'влажность',
    precip: 'осадки',
    wind: 'ветер',
    lat: 'широта',
    lon: 'долгота',
    loading: 'Загрузка...',
    errorGeo: 'Не удалось определить геолокацию',
    errorFetch: 'Ошибка получения данных',
    errorTimeout: 'Превышено время запроса',
    noResults: 'Ничего не найдено',
    ms: 'м/с',
    days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    months: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
    enterCoords: 'Введите координаты или выберите населённый пункт',
  },
  EN: {
    search: 'Search',
    myLocation: 'My Location',
    timezone: 'Timezone:',
    settlement: 'Location:',
    latitude: 'Latitude [-90; 90]',
    longitude: 'Longitude [-180; 180]',
    humidity: 'humidity',
    precip: 'precip',
    wind: 'wind',
    lat: 'lat',
    lon: 'lon',
    loading: 'Loading...',
    errorGeo: 'Could not determine geolocation',
    errorFetch: 'Failed to fetch weather data',
    errorTimeout: 'Request timed out',
    noResults: 'No results found',
    ms: 'm/s',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    enterCoords: 'Enter coordinates or choose a location',
  },
};
