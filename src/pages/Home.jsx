
import { useEffect, useState } from 'react'

import cities from '../data/cities'
import getWeather from '../services/weatherApi'
import WeatherCard from '../components/WeatherCard'

export default function Home() {
  const [selectedCity, setSelectedCity] = useState(cities[0])
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get the saved temperature preference
  const [unit, setUnit] = useState(
    () => localStorage.getItem('temperatureUnit') || 'C'
  )

  // Fetch weather whenever the selected city changes
  useEffect(() => {
    let isActive = true

    async function fetchWeather() {
      setLoading(true)
      setError('')

      try {
        const data = await getWeather(
          selectedCity.latitude,
          selectedCity.longitude
        )

        if (isActive) {
          setWeather(data)
        }
      } catch (err) {
        if (isActive) {
          setError(err.message)
          setWeather(null)
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchWeather()

    return () => {
      isActive = false
    }
  }, [selectedCity])

  // Save temperature preference in LocalStorage
  useEffect(() => {
    localStorage.setItem('temperatureUnit', unit)
  }, [unit])

  function handleCityChange(event) {
    const city = cities.find(
      (city) => city.name === event.target.value
    )

    if (city) {
      setSelectedCity(city)
    }
  }

  function handleUnitChange() {
    setUnit(unit === 'C' ? 'F' : 'C')
  }

  return (
    <div className="home-container">
      <section className="home-header">
        <h1>Weather Dashboard</h1>
        <p>Check the current weather around the world.</p>
      </section>

      <section className="weather-controls">
        <div>
          <label htmlFor="city">Select City</label>

          <select
            id="city"
            value={selectedCity.name}
            onChange={handleCityChange}
          >
            {cities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}, {city.country}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleUnitChange}>
          Switch to °{unit === 'C' ? 'F' : 'C'}
        </button>
      </section>

      {loading && <p className="status-message">Loading weather...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && weather && (
        <WeatherCard
          city={selectedCity}
          weather={weather}
          unit={unit}
        />
      )}
    </div>
  )
}
