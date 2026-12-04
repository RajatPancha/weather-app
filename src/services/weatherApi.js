
export default async function getWeather(latitude, longitude) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')

  url.search = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current: 'temperature_2m,relative_humidity_2m,weather_code',
    timezone: 'auto'
  })

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to fetch weather data')
  }

  const data = await response.json()

  if (!data.current) {
    throw new Error('Weather data is unavailable')
  }

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
    time: data.current.time
  }
}
