import React from "react";
import { FaExternalLinkAlt, FaMusic, FaRedo } from "react-icons/fa";

export default function MusicPlayerBar({ player }) {
  const { track, error, audioProps } = player;
  return (
    <section className={"music-player-bar preview-player" + (track ? " has-track" : "")} aria-label="Preview player">
      <audio {...audioProps} controls={Boolean(track)} aria-label="Preview playback controls" />
      {track ? (
        <>
          <div className="preview-now">
            {error ? (
              <button className="track-icon player-toggle" onClick={() => player.toggle(track)} aria-label="Retry preview">
                <FaRedo aria-hidden="true" />
              </button>
            ) : (
              <span className="preview-art" aria-hidden="true"><FaMusic /></span>
            )}
            <span className="preview-copy" aria-live="polite">
              <strong title={track.trackName}>{track.trackName}</strong>
              <small title={track.artistName}>{track.artistName}</small>
            </span>
          </div>
          <div className="player-source">
            <a className="store-link" href={track.trackViewUrl}>
              Apple Music <FaExternalLinkAlt size={11} aria-hidden="true" />
            </a>
            <small>Preview courtesy of iTunes</small>
          </div>
          {error && <p className="preview-error" role="status">{error}</p>}
        </>
      ) : <p className="player-message"><FaMusic aria-hidden="true" /> Choose a track to preview it.</p>}
    </section>
  );
}
