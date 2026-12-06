import sunnyIcon from '../../../6-shared/assets/icons/sunny.svg'
import cloudyIcon from '../../../6-shared/assets/icons/cloudy.svg'
import rainyIcon from '../../../6-shared/assets/icons/rainy.svg'
import windyIcon from '../../../6-shared/assets/icons/windy.svg'
import humidityIcon from '../../../6-shared/assets/icons/humidity.svg'
import tempIcon from '../../../6-shared/assets/icons/temp.svg'
import windyIcon2 from '../../../6-shared/assets/icons/windy2.svg'
import WeatherSearch from '../../../4-features/weather-search/ui/WeatherSearch'
import { useWeather } from '../../../5-entities/context'
import styles from './Main.module.scss'

const Main = () => {
  
  const { infoCity, infoCityWeather, getIcon, isWeatherLoading, hasWeatherError } = useWeather()

  return (
    <div className={styles.main}>
      <h1 className={styles.mainTitle}>Weather App</h1>

      <WeatherSearch />
      
      {infoCity && infoCityWeather && !isWeatherLoading && !hasWeatherError && (
        <div className={styles.mainCardInfoCity}>
          <div className={styles.mainCardInfoCityWrap}>
            <div className={styles.mainCardInfoCityHeader}>
              <h2 className={styles.mainCardInfoCityTitle}>{infoCity?.name}</h2>
              <p className={styles.mainCardInfoCityTemp}>{Math.round(infoCityWeather.temperature_2m)}°C</p>
            </div>
            <img src={getIcon()} alt="Weather icon" className={styles.mainCardInfoCityImg} width={64} height={64} />
          </div>
          <ul className={styles.mainCardInfoCityWeatherList}>
            <li className={styles.mainCardInfoCityWeatherItem}>
              <img 
                className={styles.mainCardInfoCityWeatherIcon} 
                src={tempIcon} 
                alt='Temp_icon' 
                width={24}
                height={24}
              />
              <p>Feels like: {infoCityWeather.apparent_temperature}°</p>
            </li>
            <li className={styles.mainCardInfoCityWeatherItem}>
              <img 
                className={styles.mainCardInfoCityWeatherIcon} 
                src={windyIcon2} 
                alt='Windy_icon' 
                width={24}
                height={24}
              />
              <p>Wind: {infoCityWeather.wind_speed_10m} km/h</p>
            </li>
            <li className={styles.mainCardInfoCityWeatherItem}>
              <img 
                className={styles.mainCardInfoCityWeatherIcon} 
                src={humidityIcon} 
                alt='Humidity_icon' 
                width={24}
                height={24}
              />
              <p>Humidity: {infoCityWeather.relative_humidity_2m}%</p>
            </li>
          </ul>
        </div>
      )}
      {isWeatherLoading && (
        <p className={styles.loadingWeather}>Loading...</p>
      )}
      {hasWeatherError && (
        <p className={styles.errorWeather}>Weather loading error</p>
      )}
      <div>
        <ul className={styles.mainList}>
          <li>
            <img 
              src={sunnyIcon} 
              alt="Sunny"
              width={80}
              height={80}
            />
          </li>
          <li>
            <img 
              src={cloudyIcon} 
              alt="Cloudy"
              width={80}
              height={80}
            />
          </li>
          <li>
            <img 
              src={rainyIcon} 
              alt="rainy"
              width={80}
              height={80}
            />
          </li>
          <li>
            <img 
              src={windyIcon} 
              alt="windy"
              width={80}
              height={80}
            />
          </li>
        </ul>
      </div>
    </div>
  )
} 

export default Main