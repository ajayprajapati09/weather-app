export function getBackground(condition) {
    switch (condition.toLowerCase()) {
      case "clear":
        return "from-yellow-300 to-orange-500"; // sunny
      case "clouds":
        return "from-gray-400 to-gray-600"; // cloudy
      case "rain":
      case "drizzle":
        return "from-blue-400 to-blue-700"; // rainy
      case "snow":
        return "from-blue-200 to-white"; // snowy
      case "thunderstorm":
        return "from-purple-700 to-black"; // storm
      default:
        return "from-blue-400 to-indigo-600"; // default
    }
  }
  