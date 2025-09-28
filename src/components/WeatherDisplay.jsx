import React from "react";

function WeatherDisplay({ weather }) {
  const iconCode = weather.weather[0].icon;
  const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div className="bg-white text-black rounded-lg shadow-md p-4 mt-4 flex flex-col items-center">
      <h2 className="text-xl font-semibold">{weather.name}</h2>
      <img src={iconUrl} alt={weather.weather[0].main} />
      <p className="text-2xl font-bold">{weather.main.temp} °C</p>
      <p>{weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherDisplay;
