export interface WeatherData {
  hourly: {
    time: string[];
    temperature_2m: number[];
    relativehumidity_2m: number[];
    precipitation_probability: number[];
    windspeed_10m: number[];
    weathercode: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
  };
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
    time: string;
  };
}

export interface GeoLocation {
  lat: number;
  lon: number;
}

export interface GeoNameResult {
  name: string;
  country: string;
  adminName1: string;
  lat: string;
  lng: string;
}

export interface Coordinates {
  lat: number;
  lon: number;
}
