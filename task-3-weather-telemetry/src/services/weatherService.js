const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Selects the dashboard theme using the actual weather condition.
function resolveTheme(weatherMain, iconCode) {
  const condition = weatherMain?.toLowerCase() || '';
  const isNight = iconCode?.endsWith('n');

  if (condition.includes('thunderstorm')) {
    return 'theme-storm';
  }

  if (condition.includes('snow')) {
    return 'theme-snow';
  }

  const isRainy =
    condition.includes('rain') ||
    condition.includes('drizzle');

  if (isNight) {
    if (isRainy) return 'theme-night-rainy';

    if (condition.includes('clear')) {
      return 'theme-night-clear';
    }

    return 'theme-night-cloudy';
  }

  if (isRainy) {
    return 'theme-rainy';
  }

  if (condition.includes('clear')) {
    return 'theme-sunny';
  }

  return 'theme-overcast';
}

// Formats the forecast date for display.
function formatForecastDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    'en-US',
    {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }
  );
}

// Formats a 3-hour forecast timestamp into a readable time label.
function formatSlotTime(entry) {
  const dateObj = entry.dt
    ? new Date(entry.dt * 1000)
    : new Date(entry.dt_txt.replace(' ', 'T'));

  return dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Extracts 3-hour forecast slots across the day (defaults to the next 24 hours / 8 slots).
function summarizeAllDayForecast(forecastList, limit = 8) {
  const safeList = Array.isArray(forecastList) ? forecastList : [];

  return safeList
    .filter((entry) => entry?.weather?.[0] && entry?.main)
    .slice(0, limit)
    .map((entry) => {
      const weather = entry.weather[0];
      const [dateKey] = (entry.dt_txt || '').split(' ');

      return {
        date: dateKey,
        timeLabel: formatSlotTime(entry),
        temp: Math.round(entry.main.temp),
        feelsLike: Math.round(entry.main.feels_like),
        condition: weather.main,
        description: weather.description,
        icon: weather.icon,
        pop: Math.round((entry.pop ?? 0) * 100),
      };
    });
}

// Groups forecast readings by date and calculates daily temperatures.
function summarizeFiveDayForecast(forecastList) {
  const dailyMap = new Map();

  for (const entry of forecastList) {
    const dateKey = entry.dt_txt.split(' ')[0];
    const hour = entry.dt_txt.split(' ')[1];
    const weather = entry.weather?.[0];

    if (!weather || !entry.main) {
      continue;
    }

    // Create a daily record when a new date is encountered.
    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, {
        date: dateKey,
        minTemp: entry.main.temp_min,
        maxTemp: entry.main.temp_max,
        condition: weather.main,
        description: weather.description,
        icon: weather.icon,
        isMiddaySet: hour === '12:00:00',
      });
    } else {
      const existing = dailyMap.get(dateKey);

      // Update the daily minimum and maximum temperatures.
      existing.minTemp = Math.min(
        existing.minTemp,
        entry.main.temp_min
      );

      existing.maxTemp = Math.max(
        existing.maxTemp,
        entry.main.temp_max
      );

      // Prefer the midday reading for the daily weather condition.
      if (hour === '12:00:00' && !existing.isMiddaySet) {
        existing.condition = weather.main;
        existing.description = weather.description;
        existing.icon = weather.icon;
        existing.isMiddaySet = true;
      }
    }
  }

  // Return five forecast days with formatted dates.
  return Array.from(dailyMap.values())
    .slice(0, 5)
    .map((day) => ({
      ...day,
      dayLabel: formatForecastDate(day.date),
      minTemp: Math.round(day.minTemp),
      maxTemp: Math.round(day.maxTemp),
    }));
}

// Converts API errors into understandable messages.
function getWeatherErrorMessage(response, city, requestType) {
  if (response.status === 404) {
    return `City "${city}" was not found. Please check the spelling.`;
  }

  if (response.status === 401) {
    return 'Invalid or inactive API key. Please verify your OpenWeatherMap API key.';
  }

  if (response.status === 429) {
    return 'Weather service request limit reached. Please try again later.';
  }

  if (requestType === 'forecast') {
    return 'Unable to load the 5-day forecast right now.';
  }

  return `Weather service error (${response.status}). Please try again.`;
}

// Retrieves current weather information, all-day intervals, and the five-day forecast.
export async function fetchCityTelemetry(city) {
  const trimmedCity = city.trim();
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  // Validate the city input.
  if (!trimmedCity) {
    throw new Error('Please enter a city name.');
  }

  // Check that the API key is available.
  if (!apiKey) {
    throw new Error(
      'Missing API key. Check your .env file for VITE_OPENWEATHER_API_KEY.'
    );
  }

  const query = encodeURIComponent(trimmedCity);

  const currentUrl =
    `${BASE_URL}/weather?q=${query}&units=metric&appid=${apiKey}`;

  const forecastUrl =
    `${BASE_URL}/forecast?q=${query}&units=metric&appid=${apiKey}`;

  // Fetch current weather and forecast data simultaneously.
  let currentRes;
  let forecastRes;

  try {
    [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl),
    ]);
  } catch {
    throw new Error(
      'Unable to connect to the weather service. Check your internet connection.'
    );
  }

  // Check the current weather response.
  if (!currentRes.ok) {
    throw new Error(
      getWeatherErrorMessage(currentRes, trimmedCity, 'current')
    );
  }

  // Check the forecast response.
  if (!forecastRes.ok) {
    throw new Error(
      getWeatherErrorMessage(forecastRes, trimmedCity, 'forecast')
    );
  }

  // Convert both responses into JavaScript objects.
  let currentData;
  let forecastData;

  try {
    [currentData, forecastData] = await Promise.all([
      currentRes.json(),
      forecastRes.json(),
    ]);
  } catch {
    throw new Error(
      'The weather service returned invalid data. Please try again.'
    );
  }

  // Extract the current weather information.
  const weatherInfo = currentData.weather?.[0];

  if (!weatherInfo || !currentData.main || !forecastData.list) {
    throw new Error(
      'Weather information is incomplete. Please try another city.'
    );
  }

  // Select the background theme for the current weather.
  const theme = resolveTheme(
    weatherInfo.main,
    weatherInfo.icon
  );

  // Return the information required by the dashboard.
  return {
    city: currentData.name,
    country: currentData.sys.country,

    temp: Math.round(currentData.main.temp),
    feelsLike: Math.round(currentData.main.feels_like),

    condition: weatherInfo.main,
    description: weatherInfo.description,
    icon: weatherInfo.icon,

    humidity: currentData.main.humidity,
    windSpeed: currentData.wind.speed,
    pressure: currentData.main.pressure,

    // Automatically changes the dashboard background.
    theme,

    // Includes 3-hour slots for the day plus the five-day summary.
    allDayForecast: summarizeAllDayForecast(forecastData.list),
    forecast: summarizeFiveDayForecast(forecastData.list),
  };
}