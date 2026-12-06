import { useState, useEffect, createContext, type ReactNode, useContext } from 'react'
import { icons } from '../../6-shared/weather-code'
import { getCities, getInfo, type City, type Info } from '../../6-shared/api/om'
import { getWeatherGroup } from '../../6-shared/weather-code'

type WeatherContextValue = {
  hasCitiesError: boolean,
  isCitiesLoading: boolean,
  isWeatherLoading: boolean,
  hasWeatherError: boolean,
  infoCity: City | null,
  infoCityWeather: Info | null,
  search: string,
  setSearch: (value: string) => void,
  cities: City[],
  getIcon: () => string | undefined
  handleRenderClick: (city: City) => Promise<void>
}

const WeatherContext = createContext<WeatherContextValue | null>(null)

export const WeatherProvider = ({ children }: { children: ReactNode }) => {

  const [isWeatherLoading, setIsWeatherLoading] = useState(false)

  const [hasWeatherError, setHasWeatherError] = useState(false)

  const [hasCitiesError, setHasCitiesError] = useState(false)

  const [isCitiesLoading, setIsCitiesLoading] = useState(false)

  const [infoCity, setInfoCity] = useState<City | null>(null)

  const [infoCityWeather, setInfoCityWeather] = useState<Info | null>(null)

  const [search, setSearch] = useState('')

  const [cities, setCities] = useState<City[]>([])


  useEffect(() => {

    const timer = setTimeout( async () => {
      setIsCitiesLoading(true)
      setHasCitiesError(false)

      try {
        if (!search.trim()) {
          setCities([])
          return 
        }

        const data = await getCities(search)
        setCities(data)
      } catch(error) {
        console.error(error)
        setHasCitiesError(true)
      } finally {
        setIsCitiesLoading(false)
      }
    }, 500)
    
    return () => clearTimeout(timer)
    
  }, [search])

  const handleRenderClick = async (city: City) => {


    setIsWeatherLoading(true)
    setHasWeatherError(false)
    setCities([])
    setSearch('')

    try {
      const data = await getInfo(city.latitude, city.longitude)
      setInfoCityWeather(data)
      setInfoCity(city)
    } catch(error) {
      console.error(error)
      setHasWeatherError(true)
    } finally {
      setIsWeatherLoading(false)
    }
  }

  const getIcon = () => {
    if (infoCityWeather) {
      const group = getWeatherGroup(infoCityWeather.weather_code, infoCityWeather.wind_speed_10m)
      return icons[group]
    }
  }

  return ( 
    <WeatherContext value={{
      hasCitiesError,
      isCitiesLoading,
      isWeatherLoading,
      hasWeatherError,
      infoCity,
      infoCityWeather,
      search,
      setSearch,
      cities,
      getIcon,
      handleRenderClick,
    }}>
      {children}
    </WeatherContext>
  )
}

export const useWeather = () => {
  const context = useContext(WeatherContext)

  if(!context) {
    throw new Error('useWeather must be used inside WeatherProvider')
  }

  return context
}