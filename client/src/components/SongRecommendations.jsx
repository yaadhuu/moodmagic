import React from "react";
import { FaHeart, FaMusic, FaPause, FaPlay, FaRegHeart } from "react-icons/fa";

export default function SongRecommendations({ tracks, saved, player, onSave }) {
  const savedIds = new Set(saved.map((track) => track.trackId));
  return (
    <>
      <ul className="preview-list">
        {tracks.map((track) => {
          const active = track.trackId === player.track?.trackId;
          const isPlaying = active && player.playing;
          const isSaved = savedIds.has(track.trackId);
          return (
            <li className="preview-track" key={track.trackId}>
              <button className="preview-select" onClick={() => player.toggle(track)}
                aria-label={(isPlaying ? "Pause " : "Preview ") + track.trackName}>
                <span className="preview-art" aria-hidden="true">
                  <FaMusic />
                  {track.artworkUrl100 && <img alt="" loading="lazy" src={track.artworkUrl100}
                    onError={(event) => { event.currentTarget.hidden = true; }} />}
                </span>
                <span className="preview-copy">
                  <strong title={track.trackName}>{track.trackName}</strong>
                  <small title={track.artistName}>{track.artistName}</small>
                </span>
                <span className="preview-control" aria-hidden="true">{isPlaying ? <FaPause /> : <FaPlay />}</span>
              </button>
              <button className="track-icon save-track" aria-label={"Save " + track.trackName}
                aria-pressed={isSaved} onClick={() => onSave(track)}>
                {isSaved ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="preview-credit">Song previews provided courtesy of iTunes.</p>
    </>
  );
}
