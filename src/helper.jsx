import AcUnitIcon from '@mui/icons-material/AcUnit'; // cold
import SunnyIcon from '@mui/icons-material/Sunny'; //hot
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'; // windy
import CloudySnowingIcon from '@mui/icons-material/CloudySnowing'; // rain
import WbSunnyIcon from '@mui/icons-material/WbSunny'; //autumn



const HOT_URL =
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const COLD_URL =
    "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdpbnRlcnxlbnwwfHwwfHx8MA%3D%3D";
  const RAIN_URL =
    "https://plus.unsplash.com/premium_photo-1664303017917-71ebeb42343d?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const AUTUMN_URL =
    "https://images.unsplash.com/photo-1580193769210-b8d1c049a7d9?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const WINDY_URL =
    "https://media.istockphoto.com/id/1322717990/photo/thick-dark-black-heavy-storm-clouds-covered-summer-sunset-sky-horizon-gale-speed-wind-blowing.webp?a=1&b=1&s=612x612&w=0&k=20&c=W2-dXNrzqf1Lgo-xL5UYWsvM3q9EzqqpOCWhgC_cklk=";


export function selectIcon(weatherInfo) {
  return weatherInfo.humidity > 80
    ? <CloudySnowingIcon/>
    : (weatherInfo.windSpeed * 3.6).toFixed(1) > 40
    ? <ThunderstormIcon/>
    : weatherInfo.temp >= 30
    ? <SunnyIcon/>
    : weatherInfo.temp <= 15
    ? <AcUnitIcon/>
    : <WbSunnyIcon/>
}

export function checkWeather(weatherInfo) {
  return weatherInfo.humidity > 80
    ? RAIN_URL
    : (weatherInfo.windSpeed * 3.6).toFixed(1) > 40
    ? WINDY_URL
    : weatherInfo.temp >= 30
    ? HOT_URL
    : weatherInfo.temp <= 15
    ? COLD_URL
    : AUTUMN_URL;
}


// # Weather App by Adib

// A simple and interactive React-based Weather App that fetches and displays real-time weather data for any city. Users can search for a city and get detailed weather information along with a dynamic image and icon representing the current weather conditions.

// ## Features

// - Search weather by city name
// - Displays temperature, humidity, min/max temperature, and feels like temperature
// - Shows descriptive weather text (e.g., "overcast clouds")
// - Dynamic background images based on weather conditions (hot, cold, rainy, windy, autumn)
// - Weather icons corresponding to conditions (hot, cold, rain, windy, autumn)
// - Expanding card view for "More Details" including:
//   - Country
//   - Date and time zone
//   - Sunrise and sunset times
//   - Visibility
//   - Wind speed and gusts
// - Smooth UI animations for expanding/collapsing details
// - Responsive design using Material-UI components

// ## Screenshots

// ![Weather App Screenshot](./screenshot.png)

// ## Installation

// 1. Clone the repository:

//    ```bash
//    git clone https://github.com/yourusername/weather-app.git
//    cd weather-app









// Usage
// Enter the city name in the search box.

// Click "Search" to fetch weather data.

// Click "More" to see additional weather details.

// Click "Less" to collapse the details panel.

// Technologies Used
// React.js

// Material-UI

// OpenWeatherMap API

// Unsplash API (for background images)

// React Icons (Material Icons)

// Folder Structure
// /src - React source code

// /src/components - React components (e.g., InfoBox)

// /src/helpers - Helper functions for weather condition logic and image/icon selection

// /public - Static assets and index.html
