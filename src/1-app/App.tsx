import { WeatherProvider } from '../5-entities/context'
import Main from '../2-pages/Main/ui'

const App = () => {
  
  return (
    <>
      <WeatherProvider>
        <Main />
      </WeatherProvider>
    </>
  )
}

export default App