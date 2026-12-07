import { useEffect, useRef, useState } from 'react'
import {
  Activity, ArrowDown, AudioLines, CloudRain, Compass, Disc3, Headphones, Heart,
  Moon, Music2, Pause, Play, Search, Shuffle, SkipBack, SkipForward, Sun,
  Volume2, VolumeX, X, Zap,
} from 'lucide-react'
import { artist, formatTime, getMix, license, moods, tracks } from './catalog.js'
import { usePlayer } from './usePlayer.js'

const moodIcons = { sun: Sun, cloud: CloudRain, zap: Zap, moon: Moon }
const favoriteKey = 'moodmagic:favorites:v1'

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem(favoriteKey))
    return Array.isArray(value) ? [...new Set(value.filter(id => Object.hasOwn(tracks, id)))] : []
  } catch {
    return []
  }
}

function Artwork({ track }) {
  return (
    <span className={'track-art ' + (track?.mood || 'neutral')} aria-hidden="true">
      {track ? <Disc3 size={23} /> : <Music2 size={21} />}
    </span>
  )
}

function TrackList({ list, player, favorites, onFavorite }) {
  return (
    <ol className="track-list">
      {list.map(track => {
        const active = player.track?.id === track.id && player.playing
        const saved = favorites.includes(track.id)
        return (
          <li key={track.id}>
            <button className="track-select" onClick={() => player.select(track, list)}
              aria-label={(active ? 'Pause ' : 'Play ') + track.title}>
              <Artwork track={track} />
              <span className="track-text"><strong>{track.title}</strong><small>{track.artist}</small></span>
              <span className="track-genre">{track.genre}</span>
              {active ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button className={'icon-button favorite ' + (saved ? 'saved' : '')} onClick={() => onFavorite(track.id)}
              aria-label={'Save ' + track.title} aria-pressed={saved}>
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </li>
        )
      })}
    </ol>
  )
}

function PlayerBar({ player, onStart }) {
  const { track, playing, progress, duration, volume, muted, error } = player
  const canSeek = Boolean(track && duration > 0)
  return (
    <section className="player" aria-label="Music player">
      <audio {...player.audioProps} />
      {error && <p className="player-error" role="status">{error}</p>}
      <div className="now-playing">
        <Artwork track={track} />
        <span className="track-text">
          <strong>{track?.title ?? 'Ready to listen'}</strong>
          <small>{track?.artist ?? 'Choose a track or play the mix'}</small>
        </span>
      </div>
      <div className="transport">
        <div className="transport-buttons">
          <button className="icon-button" aria-label="Previous track" disabled={!track} onClick={player.previous}><SkipBack size={19} fill="currentColor" /></button>
          <button className="round-play" onClick={track ? player.toggle : onStart} disabled={!track && !onStart}
            aria-label={playing ? 'Pause playback' : 'Play playback'}>
            {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>
          <button className="icon-button" aria-label="Next track" disabled={!player.next} onClick={player.next ?? undefined}><SkipForward size={19} fill="currentColor" /></button>
        </div>
        <div className="timeline">
          <span>{formatTime(progress)}</span>
          <input type="range" aria-label="Playback position" aria-valuetext={formatTime(progress)}
            min="0" max={duration || 1} step="0.1" value={Math.min(progress, duration)} disabled={!canSeek}
            onChange={event => player.seek(Number(event.target.value))} />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      <div className="volume">
        <button className="icon-button" onClick={player.toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted || !volume ? <VolumeX size={19} /> : <Volume2 size={19} />}
        </button>
        <input type="range" aria-label="Volume" min="0" max="1" step=".01" value={muted ? 0 : volume}
          onChange={event => player.changeVolume(Number(event.target.value))} />
      </div>
    </section>
  )
}

export default function App() {
  const [mood, setMood] = useState('calm')
  const [intent, setIntent] = useState('match')
  const [view, setView] = useState('discover')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(readFavorites)
  const [savedOnDevice, setSavedOnDevice] = useState(true)
  const player = usePlayer()
  const main = useRef(null)
  const selected = moods.find(item => item.id === mood)
  const all = view === 'saved' ? favorites.map(id => tracks[id]) : getMix(mood, intent)
  const search = query.trim().toLowerCase()
  const list = all.filter(track => [track.title, track.artist, track.genre].some(value => value.toLowerCase().includes(search)))
  const playMix = list.length ? () => player.start(list[0], list) : null

  useEffect(() => {
    try {
      localStorage.setItem(favoriteKey, JSON.stringify(favorites))
    } catch {
      setSavedOnDevice(false)
    }
  }, [favorites])

  function changeView(next) {
    setView(next)
    setQuery('')
    main.current.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }

  function randomMood() {
    const options = moods.filter(item => item.id !== mood)
    setMood(options[Math.floor(Math.random() * options.length)].id)
    setQuery('')
  }

  return (
    <div className="app">
      <a href="#main" className="skip-link">Skip to content</a>
      <aside className="sidebar">
        <button className="wordmark" onClick={() => changeView('discover')}>
          <span className="brand-icon"><Activity size={23} /></span>
          <span>Mood<span className="brand-accent">Magic</span></span>
        </button>
        <nav aria-label="Main navigation">
          <button aria-current={view === 'discover' ? 'page' : undefined} onClick={() => changeView('discover')}>
            <Compass size={19} /> <span>Discover</span>
          </button>
          <button aria-current={view === 'saved' ? 'page' : undefined} onClick={() => changeView('saved')}>
            <Heart size={18} /> <span>Saved tracks</span>
            {!!favorites.length && <small>{favorites.length}</small>}
          </button>
        </nav>
        <a className="sidebar-credits" href="#credits"><Headphones size={16} /> Music credits</a>
      </aside>

      <main ref={main} id="main" tabIndex={-1}>
        <div className="content">
          <header className="topbar">
            <span>{view === 'discover' ? 'Discover' : 'Your library'}</span>
            <div className="search">
              <Search size={17} aria-hidden="true" />
              <input type="search" placeholder={view === 'saved' ? 'Find saved tracks' : 'Find in this mix'} aria-label={view === 'saved' ? 'Search saved tracks' : 'Search this mix'}
                value={query} onChange={event => setQuery(event.target.value)} />
              {query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={17} /></button>}
            </div>
          </header>

          {view === 'discover' ? (
            <>
              <section className="hero" aria-labelledby="hero-title">
                <div className="hero-content">
                  <h1 id="hero-title">Find your<br /><em>frequency.</em></h1>
                  <p>Pick how you feel and find a mix to match your mood or lift it.</p>
                  <a className="button primary" href="#moods">Explore moods <ArrowDown size={16} /></a>
                </div>
              </section>

              <section aria-labelledby="moods" className="mood-section">
                <div className="section-heading">
                  <h2 id="moods">How are you feeling?</h2>
                  <button className="button secondary" onClick={randomMood}><Shuffle size={15} /> Surprise me</button>
                </div>
                <div className="mood-grid">
                  {moods.map(item => {
                    const Icon = moodIcons[item.icon]
                    return (
                      <button key={item.id} className={'mood-card ' + item.id} aria-pressed={mood === item.id}
                        onClick={() => { setMood(item.id); setQuery('') }}>
                        <Icon size={23} />
                        <span><strong>{item.name}</strong><small>{item.description}</small></span>
                        <span className="mood-indicator" aria-hidden="true" />
                      </button>
                    )
                  })}
                </div>
              </section>

              <section className="mix" aria-labelledby="mix-title">
                <div className="section-heading mix-heading">
                  <div>
                    <h2 id="mix-title">Your {selected.name.toLowerCase()} mix</h2>
                    <p aria-live="polite">{list.length} {list.length === 1 ? 'track' : 'tracks'}</p>
                  </div>
                  <div className="mix-actions">
                    <div className="segmented" role="group" aria-label="Listening intent">
                      <button aria-pressed={intent === 'match'} onClick={() => setIntent('match')}>Match mood</button>
                      <button aria-pressed={intent === 'uplift'} onClick={() => setIntent('uplift')}>Lift mood</button>
                    </div>
                    <button className="button primary" onClick={playMix ?? undefined} disabled={!playMix}>
                      <Play size={15} fill="currentColor" /> Play mix
                    </button>
                  </div>
                </div>
                {list.length ? <TrackList list={list} player={player} favorites={favorites} onFavorite={toggleFavorite} />
                  : <p className="empty" role="status">No tracks match your search.</p>}
              </section>
            </>
          ) : (
            <section className="library" aria-labelledby="library-title">
              <div className="section-heading">
                <div>
                  <h1 id="library-title">Saved tracks</h1>
                  <p aria-live="polite">{savedOnDevice ? 'Saved in this browser.' : 'Browser storage is unavailable. Saves last until you close this page.'}</p>
                </div>
                <button className="button primary" onClick={playMix ?? undefined} disabled={!playMix}>
                  <Play size={15} fill="currentColor" /> Play saved
                </button>
              </div>
              {list.length ? <TrackList list={list} player={player} favorites={favorites} onFavorite={toggleFavorite} />
                : <div className="empty"><Heart size={27} /><p>{all.length ? 'No saved tracks match your search.' : 'Tap the heart on any track to save it here.'}</p>
                  {!all.length && <button className="button secondary" onClick={() => changeView('discover')}>Discover tracks</button>}
                </div>}
            </section>
          )}

          <footer id="credits">
            <AudioLines size={17} />
            <p>Music by <a href="https://incompetech.com/music/royalty-free/full_list.html">{artist} (Incompetech)</a> · <a href={license}>CC BY 4.0</a></p>
          </footer>
        </div>
      </main>
      <PlayerBar player={player} onStart={playMix} />
    </div>
  )

  function toggleFavorite(id) {
    setFavorites(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id])
  }
}
