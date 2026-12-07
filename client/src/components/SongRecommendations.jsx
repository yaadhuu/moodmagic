import React from "react";
import { FaHeart, FaPause, FaPlay, FaRegHeart } from "react-icons/fa";
import TrackArtwork from "./TrackArtwork";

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
            <li className="preview-track" key={track.trackId} data-playing={isPlaying ? "true" : undefined}>
              <button className="preview-select" onClick={() => player.toggle(track)}
                aria-label={(isPlaying ? "Pause " : "Preview ") + track.trackName}>
                <span className="album-cover">
                  <TrackArtwork track={track} large />
                  <span className="preview-control" aria-hidden="true">{isPlaying ? <FaPause /> : <FaPlay />}</span>
                </span>
                <span className="preview-copy">
                  <strong title={track.trackName}>{track.trackName}</strong>
                  <small title={track.artistName}>{track.artistName}</small>
                </span>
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
