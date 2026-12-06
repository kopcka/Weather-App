import { useWeather } from '../../../5-entities/context'
import searchIcon from '../../../6-shared/assets/icons/search.svg'
import styles from './WeatherSearch.module.scss'

const WeatherSearch = () => {

  const { search, setSearch, cities, handleRenderClick, isCitiesLoading, hasCitiesError } = useWeather()

  return (
    <div className={styles.mainSearchWrap}>
      <label htmlFor="search" className="visually-hidden">Select cities</label>
      <input
        type="search"
        id="search"
        title="Search"
        aria-label="Search"
        placeholder="Select cities..."
        value={search}
        onChange={(c) => setSearch(c.target.value)}
        className={styles.mainSearchInput}
      />
      <img 
        src={searchIcon} 
        alt="search icon"
        className={styles.mainSearchIcon}
        width={16}
        height={16}
      />
      {!isCitiesLoading && cities.length > 0 &&(
        <ul className={styles.mainSearchList}>
          {cities.map(( city ) => (
            <li
              key={city.id}
            >
              <button
                title={`Выбрать город ${city.name}`}
                aria-label={`Выбрать город ${city.name}`}
                className={styles.mainSearchItem}
                onClick={() => handleRenderClick(city)}
              >
                {city.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      {isCitiesLoading && (
        <p className={styles.loadingCities}>Loading...</p>
      )}
      {hasCitiesError && (
        <p className={styles.errorCities}>Cities loading error</p>
      )}
    </div>
  )
}

export default WeatherSearch