const API_KEY = "ebea77901bd21f83305033515771f759"; // 🔑 Replace with your OpenWeather key
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function fetchCurrentWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) {
    throw new Error("City not found");
  }
  return res.json();
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) {
    throw new Error("Forecast not available");
  }
  return res.json();
}
