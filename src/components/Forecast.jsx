import React from "react";

function Forecast({ forecast }) {
  const dailyData = forecast.list.filter((item, index) => index % 8 === 0);

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">5-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {dailyData.map((day, idx) => {
          const iconCode = day.weather[0].icon;
          const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;

          return (
            <div
              key={idx}
              className="bg-white/90 text-black p-3 rounded-xl shadow hover:scale-105 transition-transform duration-200 flex flex-col items-center"
            >
              <p className="font-medium text-sm">
                {new Date(day.dt_txt).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </p>
              <img src={iconUrl} alt={day.weather[0].main} className="w-12 h-12" />
              <p className="font-bold">{Math.round(day.main.temp)}°C</p>
              <p className="text-xs text-gray-600">{day.weather[0].main}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;
