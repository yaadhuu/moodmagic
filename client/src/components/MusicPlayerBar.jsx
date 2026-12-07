import React from "react";
import { FaExternalLinkAlt, FaPause, FaPlay, FaRedo, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import TrackArtwork from "./TrackArtwork";

function timeLabel(value) {
  const seconds = Math.floor(value);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export default function MusicPlayerBar({ player }) {
  const { track, playing, error, audioProps, elapsed, duration, volume, muted } = player;
  const current = Math.min(elapsed, duration);
  const audible = !muted && volume > 0;
  const playLabel = error ? "Retry preview" : playing ? "Pause preview" : "Play preview";

  return (
    <section className="preview-player" aria-label="Preview player">
      <audio {...audioProps} />
      <div className="preview-now">
        <TrackArtwork track={track} />
        <span className="preview-copy" aria-live="polite">
          <strong title={track?.trackName}>{track?.trackName ?? "Ready to play"}</strong>
          <small title={track?.artistName}>{track?.artistName ?? "Choose a track to preview"}</small>
        </span>
      </div>
      <div className="player-transport">
        <button type="button" className="player-toggle" disabled={!track}
          onClick={() => player.toggle(track)} aria-label={playLabel}>
          {error ? <FaRedo aria-hidden="true" /> : playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
        </button>
        <div className="player-timeline">
          <span aria-hidden="true">{timeLabel(current)}</span>
          <input className="player-range" type="range" aria-label="Playback position"
            aria-valuetext={timeLabel(current) + " of " + timeLabel(duration)} disabled={!duration}
            min="0" max={duration || 1} step="0.1" value={current}
            style={{ "--range-fill": duration ? current / duration * 100 + "%" : "0%" }}
            onChange={(event) => player.seek(Number(event.target.value))} />
          <span aria-hidden="true">{timeLabel(duration)}</span>
        </div>
      </div>
      <div className="player-extras">
        <div className="player-source">
          {track && <>
            <a className="store-link" href={track.trackViewUrl}>
              Apple Music <FaExternalLinkAlt size={10} aria-hidden="true" />
            </a>
            <small>Preview courtesy of iTunes</small>
          </>}
        </div>
        <div className="player-volume">
          <button type="button" className="track-icon" aria-label={audible ? "Mute" : "Unmute"} onClick={player.toggleMute}>
            {audible ? <FaVolumeUp aria-hidden="true" /> : <FaVolumeMute aria-hidden="true" />}
          </button>
          <input className="player-range" type="range" aria-label="Volume" min="0" max="1"
            step="0.01" value={audible ? volume : 0}
            style={{ "--range-fill": audible ? volume * 100 + "%" : "0%" }}
            onChange={(event) => player.changeVolume(Number(event.target.value))} />
        </div>
      </div>
      {error && <p className="preview-error" role="status">{error}</p>}
    </section>
  );
}
