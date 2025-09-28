import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import Forecast from "./components/Forecast";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import useWeather from "./hooks/useWeather";
import { getBackground } from "./utils/background";

function App() {
  const [city, setCity] = useState("");
  const { data, forecast, loading, error, getWeather } = useWeather();

  function handleSearch() {
    if (city.trim() !== "") {
      getWeather(city);
    }
  }

  // dynamic background
  const bgClass = data
    ? getBackground(data.weather[0].main)
    : "from-blue-400 to-indigo-600";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-r ${bgClass} text-white p-4 transition-all duration-700`}
    >
      <h1 className="text-3xl font-bold mb-6">Weather App</h1>

      <div className="w-full max-w-md">
        <SearchBar value={city} onChange={setCity} onSearch={handleSearch} />

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {data && <WeatherDisplay weather={data} />}
        {forecast && <Forecast forecast={forecast} />}
      </div>
    </div>
  );
}

export default App;
