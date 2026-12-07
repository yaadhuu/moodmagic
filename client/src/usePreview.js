import { useRef, useState } from "react";

export function usePreview() {
  const audio = useRef(null);
  const attempt = useRef(0);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  function toggle(next) {
    const element = audio.current;
    const active = next.trackId === track?.trackId;
    const request = ++attempt.current;
    setError("");

    if (active && !element.paused) {
      element.pause();
      return;
    }

    if (!active) {
      setTrack(next);
      setPlaying(false);
      element.src = next.previewUrl;
    } else if (element.error) {
      element.load();
    }

    element.play().catch((cause) => {
      if (request !== attempt.current || cause.name === "AbortError") return;
      setError(cause.name === "NotAllowedError"
        ? "Playback was blocked. Press play to try again."
        : "This preview couldn’t play. Try again or open it in Apple Music.");
    });
  }

  return {
    track, playing, error, toggle,
    audioProps: {
      ref: audio,
      preload: "none",
      onPlaying: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: () => setPlaying(false),
      onError: (event) => {
        if (!event.currentTarget.error) return;
        setPlaying(false);
        setError("This preview couldn’t load. Try again or open it in Apple Music.");
      },
    },
  };
}
