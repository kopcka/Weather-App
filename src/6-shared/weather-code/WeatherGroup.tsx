export type Group = 'sun' | 'cloud' | 'rain' |'windy'

const WINDY_SPEED = 30

export const getWeatherGroup = (code: number, windSpeed: number): Group => {
  if ( code === 0 || code === 1 ) {
    return 'sun'
  }

  if ( code === 2 || code === 3 || code === 45 || code === 48) {
    return 'cloud'
  }

  if ( (51 <= code && code <= 67) || (80 <= code && code <= 82) || code === 95 || code === 96 || code === 99 ) {
    return 'rain'
  }

  if (windSpeed >= WINDY_SPEED) {
    return 'windy'
  }

  return 'cloud'
}