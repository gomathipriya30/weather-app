const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeatherInfo(city) {
  try {
    const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${KEY}&units=metric`);
    if (res.status === 404) throw new Error("City not found");
    if (!res.ok) throw new Error("API error: " + res.status);
    const d = await res.json();
    return {
      city: d.name,
      country: d.sys.country,
      temp: d.main.temp,
      tempMin: d.main.temp_min,
      tempMax: d.main.temp_max,
      humidity: d.main.humidity,
      windSpeed: d.wind.speed,
      condition: d.weather[0].main,
      description: d.weather[0].description,
    };
  } catch (err) {
    console.log("Weather fetch failed:", err.message);
    throw err;
  }
}