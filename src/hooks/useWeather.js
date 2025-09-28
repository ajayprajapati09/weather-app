import { useState, useEffect } from "react";
import { fetchCurrentWeather, fetchForecast } from "../utils/api";

export default function useWeather() {
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function getWeather(city) {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await fetchCurrentWeather(city);
      setData(weatherData);

      const forecastData = await fetchForecast(city);
      setForecast(forecastData);

      // ✅ Save last searched city
      localStorage.setItem("lastCity", city);
    } catch (err) {
      setError(err.message);
      setData(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Load last city when app starts
  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
      getWeather(savedCity);
    }
  }, []);

  return { data, forecast, loading, error, getWeather };
}
