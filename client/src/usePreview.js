import { useRef, useState } from "react";

export function usePreview() {
  const audio = useRef(null);
  const attempt = useRef(0);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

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
      setElapsed(0);
      setDuration(0);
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

  function seek(value) {
    const element = audio.current;
    if (!Number.isFinite(element.duration)) return;
    const time = Math.max(0, Math.min(value, element.duration));
    element.currentTime = time;
    setElapsed(time);
  }

  function changeVolume(value) {
    audio.current.volume = value;
    audio.current.muted = false;
  }

  function toggleMute() {
    const element = audio.current;
    const silent = element.volume === 0;
    if (silent) element.volume = 0.5;
    element.muted = !element.muted && !silent;
  }

  return {
    track, playing, error, toggle, elapsed, duration, volume, muted, seek, changeVolume, toggleMute,
    audioProps: {
      ref: audio,
      preload: "none",
      onPlaying: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: () => setPlaying(false),
      onTimeUpdate: ({ currentTarget }) => setElapsed(currentTarget.currentTime),
      onDurationChange: ({ currentTarget }) => {
        setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
      },
      onVolumeChange: ({ currentTarget }) => {
        setVolume(currentTarget.volume);
        setMuted(currentTarget.muted);
      },
      onError: (event) => {
        if (!event.currentTarget.error) return;
        setPlaying(false);
        setError("This preview couldn’t load. Try again or open it in Apple Music.");
      },
    },
  };
}
