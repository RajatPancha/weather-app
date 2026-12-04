
import getWeatherCondition from '../utils/weatherCodes'

export default function WeatherCard({ city, weather, unit }) {
  // Convert Celsius to Fahrenheit when needed
  const temperature = unit === 'C'
    ? weather.temperature
    : (weather.temperature * 9 / 5) + 32

  return (
    <div className="weather-card">
      <h2>{city.name}, {city.country}</h2>

      <p className="temperature">
        {Math.round(temperature)}°{unit}
      </p>

      <h3>{getWeatherCondition(weather.weatherCode)}</h3>

      <div className="weather-details">
        <div>
          <p>Humidity</p>
          <strong>{weather.humidity}%</strong>
        </div>

        <div>
          <p>Last Updated</p>
          <strong>{weather.time.replace('T', ' ')}</strong>
        </div>
      </div>
    </div>
  )
}
