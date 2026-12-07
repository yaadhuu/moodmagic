import { useRef, useState } from 'react'

export function usePlayer() {
  const audio = useRef(null)
  const request = useRef(0)
  const [track, setTrack] = useState(null)
  const [queue, setQueue] = useState([])
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.75)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState('')

  async function play() {
    const attempt = ++request.current
    setError('')
    try {
      await audio.current.play()
    } catch (cause) {
      if (attempt !== request.current || cause.name === 'AbortError') return
      setError(cause.name === 'NotAllowedError'
        ? 'Playback was blocked. Press play to try again.'
        : 'This track could not play. Retry or choose another track.')
    }
  }

  function start(next, list) {
    const element = audio.current
    element.volume = volume
    element.muted = muted
    element.src = next.src
    setTrack(next)
    setQueue(list)
    setProgress(0)
    setDuration(0)
    setPlaying(false)
    void play()
  }

  function toggle() {
    const element = audio.current
    if (!element.paused) {
      request.current++
      element.pause()
      return
    }
    if (element.error) element.load()
    void play()
  }

  function select(next, list) {
    if (track?.id === next.id) {
      setQueue(list)
      toggle()
    } else {
      start(next, list)
    }
  }

  const index = queue.findIndex(item => item.id === track?.id)
  const next = queue[index + 1]

  function previous() {
    if (audio.current.currentTime > 3 || index <= 0) seek(0)
    else start(queue[index - 1], queue)
  }

  function seek(value) {
    if (!Number.isFinite(audio.current.duration)) return
    audio.current.currentTime = value
    setProgress(value)
  }

  return {
    track, playing, progress, duration, volume, muted, error, select, start, toggle, previous, seek,
    next: next ? () => start(next, queue) : null,
    changeVolume(value) {
      audio.current.volume = value
      audio.current.muted = false
      setMuted(false)
      setVolume(value)
    },
    toggleMute() {
      audio.current.muted = !muted
      setMuted(!muted)
    },
    audioProps: {
      ref: audio,
      preload: 'none',
      onPlaying: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: () => {
        setPlaying(false)
        if (next) start(next, queue)
      },
      onTimeUpdate: event => setProgress(event.currentTarget.currentTime),
      onDurationChange: event => {
        const value = event.currentTarget.duration
        setDuration(Number.isFinite(value) ? value : 0)
      },
      onError: () => {
        setPlaying(false)
        setError('This track could not load. Retry or choose another track.')
      },
    },
  }
}
