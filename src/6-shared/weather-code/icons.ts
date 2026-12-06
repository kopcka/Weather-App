import { type Group } from './WeatherGroup'
import sunnyIcon from '../assets/icons/sunny.svg'
import cloudyIcon from '../assets/icons/cloudy.svg'
import rainyIcon from '../assets/icons/rainy.svg'
import windyIcon from '../assets/icons/windy.svg'

export const icons: Record<Group, string> = {
  'sun': sunnyIcon,
  'cloud': cloudyIcon, 
  'rain': rainyIcon,
  'windy': windyIcon,
}