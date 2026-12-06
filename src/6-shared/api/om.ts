export interface City {
  id: number,
  name: string,
  latitude: number,
  longitude: number,
  country: string,
}

export const getCities = async (searchQuery: string): Promise<City[]> => { 
  try {
    const response = await fetch((`https://geocoding-api.open-meteo.com/v1/search?name=${searchQuery}&count=5&language=en`))

    if (!response.ok) {
      throw new Error('Error loading cities')
    }

    const data = await response.json()

    return data.results || []
  } catch (error) {
    throw error
  }
}

export interface Info {
  time: string,
  apparent_temperature: number,
  temperature_2m: number,
  relative_humidity_2m: number,
  wind_speed_10m: number,
  weather_code: number,
}

export const getInfo = async (lat: number, lon: number): Promise<Info | null> => {
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=apparent_temperature,temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`)

    if (!response.ok) {
      throw new Error('Error loading city information')
    }

    const data = await response.json()

    return data.current || null
  } catch (error) {
    throw error
  }
}
