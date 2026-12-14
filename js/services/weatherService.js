let cache = null;

export async function getUbWeather() {
  if (cache) return cache;

  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=47.92&longitude=106.92" +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,surface_pressure,weather_code";

  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to load weather");

  cache = (await response.json()).current;
  return cache;
}

export function weatherIcon(code) {
  if (code === 0) return "fa-sun";
  if (code <= 3) return "fa-cloud-sun";
  if (code <= 48) return "fa-smog";
  if (code <= 67) return "fa-cloud-rain";
  if (code <= 77) return "fa-snowflake";
  if (code <= 82) return "fa-cloud-showers-heavy";
  return "fa-bolt";
}