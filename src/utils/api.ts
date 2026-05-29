import type { WeatherData, GeoNameResult } from '../types';

const OPEN_METEO = 'https://api.open-meteo.com/v1/forecast';
const GEONAMES = 'https://secure.geonames.org/searchJSON';

export async function fetchWeather(
  lat: number,
  lon: number,
  timezone: string
): Promise<WeatherData> {
  const tz = timezone === 'auto' ? 'auto' : timezone;
  const url = new URL(OPEN_METEO);
  url.searchParams.set('latitude', String(lat));
  url.searchParams.set('longitude', String(lon));
  url.searchParams.set('hourly', 'temperature_2m,relativehumidity_2m,precipitation_probability,windspeed_10m,weathercode');
  url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,weathercode');
  url.searchParams.set('current_weather', 'true');
  url.searchParams.set('timezone', tz);
  url.searchParams.set('forecast_days', '7');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('fetch_error');
    return await res.json();
  } catch (e: unknown) {
    clearTimeout(timeout);
    if (e instanceof Error && e.name === 'AbortError') throw new Error('timeout');
    throw e;
  }
}

export async function searchGeoNames(query: string): Promise<GeoNameResult[]> {
  if (!query.trim()) return [];
  const url = new URL(GEONAMES);
  url.searchParams.set('q', query);
  url.searchParams.set('maxRows', '8');
  url.searchParams.set('username', 'demo');
  url.searchParams.set('featureClass', 'P');
  url.searchParams.set('orderby', 'population');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.geonames ?? []).map((g: Record<string, string>) => ({
      name: g.name,
      country: g.countryName,
      adminName1: g.adminName1,
      lat: g.lat,
      lng: g.lng,
    }));
  } catch {
    clearTimeout(timeout);
    return [];
  }
}
