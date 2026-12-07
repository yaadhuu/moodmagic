import React from "react";
import { FaHeart } from "react-icons/fa";
import MoodSelector from "./MoodSelector";
import IntentSelector from "./IntentSelector";
import SongRecommendations from "./SongRecommendations";

export default function MoodPage({
  mood, setMood, intent, setIntent, tab, setTab, query, onClearSearch,
  loading, error, tracks, onRetry, saved, onSave, storageFailed, player,
}) {
  const isSaved = tab === "saved";
  const visible = isSaved ? saved : tracks;
  const term = query.trim().toLowerCase();
  const results = visible.filter((track) =>
    [track.trackName, track.artistName].some((name) => name.toLowerCase().includes(term)),
  );

  let message = "";
  let action = null;
  if (isSaved && saved.length === 0) {
    message = "Tap the heart next to a track to save it here.";
    action = <button className="selector-btn" onClick={() => setTab("recommended")}>Discover tracks</button>;
  } else if (!isSaved && (!mood || !intent)) {
    message = mood ? "Choose how you want the music to feel." : "Choose a mood to find music for this moment.";
  } else if (!isSaved && loading) {
    message = "Finding tracks for your mood…";
  } else if (!isSaved && error) {
    message = "Recommendations couldn’t load.";
    action = <button className="selector-btn" onClick={onRetry}>Try again</button>;
  } else if (results.length === 0) {
    message = term ? "No tracks match your search." : "No previews found. Try another mood or intent.";
    if (term) action = <button className="selector-btn" onClick={onClearSearch}>Clear search</button>;
  }

  function pickMood(value) {
    setMood(value);
    setTab("recommended");
  }

  function pickIntent(value) {
    setIntent(value);
    setTab("recommended");
  }

  return (
    <div className="mood-page-content" id="moods" tabIndex={-1}>
      <section className="selector-section-wrapper listening-selectors" aria-label="Mood and listening intent">
        <div className="selector-component">
          <h2>Choose Mood</h2>
          <MoodSelector onSelect={pickMood} selectedMood={mood} />
        </div>
        {mood && (
          <div className="selector-component">
            <h2>Choose Intent</h2>
            <IntentSelector onSelect={pickIntent} selectedIntent={intent} />
          </div>
        )}
      </section>

      <section className="track-results" aria-labelledby="results-title">
        <div className="results-heading">
          <div>
            <h2 id="results-title">{isSaved ? "Saved tracks" : "Recommended for you"}</h2>
            {!message && <p aria-live="polite">{results.length} {results.length === 1 ? "track" : "tracks"}</p>}
          </div>
          <div className="results-switch" role="group" aria-label="Track collection">
            <button type="button" aria-pressed={!isSaved} onClick={() => setTab("recommended")}>For you</button>
            <button type="button" aria-pressed={isSaved} onClick={() => setTab("saved")}>
              <FaHeart size={12} aria-hidden="true" /> Saved{saved.length ? " " + saved.length : ""}
            </button>
          </div>
        </div>
        {isSaved && storageFailed && <p role="status">Browser storage is unavailable. Saves last until you close this page.</p>}
        {message ? (
          <div className="results-state">
            <p role="status">{message}</p>
            {action}
          </div>
        ) : (
          <SongRecommendations tracks={results} saved={saved} player={player} onSave={onSave} />
        )}
      </section>
    </div>
  );
}
