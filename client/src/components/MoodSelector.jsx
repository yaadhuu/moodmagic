import React from "react";
import { FiCloudRain, FiMoon, FiSun, FiZap } from "react-icons/fi";

const moodIcons = {
  Happy: FiSun,
  Sad: FiCloudRain,
  Energetic: FiZap,
  Calm: FiMoon,
};

export default function MoodSelector({ onSelect, selectedMood, placement }) {
  const inHero = placement === "hero";

  return (
    <div className={inHero ? "hero-moods" : "btn-group"} role="group" aria-label="Choose a mood">
      {Object.keys(moodIcons).map((mood) => {
        const Icon = moodIcons[mood];
        const selected = selectedMood === mood;

        return (
          <button key={mood} type="button" onClick={() => onSelect(mood)}
            aria-pressed={selected}
            className={inHero ? "hero-mood" : "selector-btn" + (selected ? " selected" : "")}>
            {inHero && <Icon aria-hidden="true" />}
            {mood}
          </button>
        );
      })}
    </div>
  );
}
