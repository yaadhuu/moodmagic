export const artist = 'Kevin MacLeod'
export const license = 'https://creativecommons.org/licenses/by/4.0/'

export const moods = [
  { id: 'happy', name: 'Happy', description: 'Bright and breezy', icon: 'sun' },
  { id: 'sad', name: 'Sad', description: 'Soft and reflective', icon: 'cloud' },
  { id: 'energetic', name: 'Energetic', description: 'Fast and electric', icon: 'zap' },
  { id: 'calm', name: 'Calm', description: 'Slow and spacious', icon: 'moon' },
]

const entries = [
  ['carefree', 'Carefree', 'Acoustic', 'happy'],
  ['sunshine', 'Sunshine (version 2)', 'Folk', 'happy'],
  ['inspired', 'Inspired', 'Piano', 'sad'],
  ['snowdrop', 'Snowdrop', 'Ambient', 'sad'],
  ['clean-soul', 'Clean Soul', 'Electric piano', 'calm'],
  ['electrodoodle', 'Electrodoodle', 'Electronic', 'energetic'],
  ['blippy-trance', 'Blippy Trance', 'Electronic', 'energetic'],
  ['chill', 'Chill', 'Lounge', 'calm'],
  ['wallpaper', 'Wallpaper', 'Ambient', 'calm'],
  ['dream-culture', 'Dream Culture', 'Piano', 'sad'],
]

export const tracks = Object.fromEntries(entries.map(([id, title, genre, mood]) => [
  id, { id, title, genre, mood, artist, src: '/audio/' + id + '.mp3' },
]))

const mixes = {
  happy: {
    match: ['carefree', 'sunshine', 'dream-culture', 'chill'],
    uplift: ['sunshine', 'electrodoodle', 'carefree', 'blippy-trance'],
  },
  sad: {
    match: ['snowdrop', 'inspired', 'dream-culture', 'clean-soul'],
    uplift: ['dream-culture', 'carefree', 'sunshine', 'chill'],
  },
  energetic: {
    match: ['electrodoodle', 'blippy-trance', 'chill', 'sunshine'],
    uplift: ['blippy-trance', 'sunshine', 'electrodoodle', 'carefree'],
  },
  calm: {
    match: ['clean-soul', 'wallpaper', 'chill', 'dream-culture'],
    uplift: ['chill', 'dream-culture', 'sunshine', 'carefree'],
  },
}

export function getMix(mood, intent) {
  return mixes[mood][intent].map(id => tracks[id])
}

export function formatTime(seconds) {
  const time = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0')
}
