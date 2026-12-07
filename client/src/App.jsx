import React, { useEffect, useRef, useState } from "react";
import AnimatedCursor from "react-animated-cursor";
import LandingPage from "./components/LandingPage";
import MoodPage from "./components/MoodPage";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import MusicPlayerBar from "./components/MusicPlayerBar";
import { getRecommendations, readSavedTracks, savedKey } from "./tracks";
import { usePreview } from "./usePreview";
import "./App.css";
import "./Listening.css";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [mood, setMood] = useState(null);
  const [intent, setIntent] = useState(null);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("recommended");
  const [retry, setRetry] = useState(0);
  const [response, setResponse] = useState(null);
  const [saved, setSaved] = useState(readSavedTracks);
  const [storageFailed, setStorageFailed] = useState(false);
  const main = useRef(null);
  const player = usePreview();

  const requestKey = mood && intent ? [mood, intent, retry].join("/") : null;
  const current = requestKey && response?.key === requestKey ? response : null;

  useEffect(() => {
    if (!requestKey) return;
    const controller = new AbortController();
    getRecommendations(mood, intent, controller.signal).then(
      (tracks) => {
        if (!controller.signal.aborted) setResponse({ key: requestKey, tracks });
      },
      () => {
        if (!controller.signal.aborted) setResponse({ key: requestKey, error: true });
      },
    );
    return () => controller.abort();
  }, [mood, intent, requestKey]);

  useEffect(() => {
    try {
      localStorage.setItem(savedKey, JSON.stringify(saved));
    } catch {
      setStorageFailed(true);
    }
  }, [saved]);

  useEffect(() => {
    if (entered) main.current.focus({ preventScroll: true });
  }, [entered]);

  function toggleSaved(track) {
    setSaved((items) => items.some((entry) => entry.trackId === track.trackId)
      ? items.filter((entry) => entry.trackId !== track.trackId)
      : [...items, track]);
  }

  if (!entered) {
    return (
      <>
        {window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches && (
          <AnimatedCursor innerSize={8} outerSize={35} color="0, 0, 0" outerAlpha={0.3}
            innerScale={1} outerScale={2} clickables={[".enter-btn", ".hero-mood"]} />
        )}
        <LandingPage mood={mood} onMoodChange={setMood} onEnter={() => setEntered(true)} />
      </>
    );
  }

  return (
    <div className="app-container listening-app">
      <Sidebar />
      <main className="main-content-area" ref={main} tabIndex={-1}>
        <TopBar query={query} onSearchChange={setQuery} />
        <MoodPage
          mood={mood} setMood={setMood} intent={intent} setIntent={setIntent}
          tab={tab} setTab={setTab} query={query} onClearSearch={() => setQuery("")}
          loading={Boolean(requestKey && !current)} error={Boolean(current?.error)}
          tracks={current?.tracks ?? []} onRetry={() => setRetry((count) => count + 1)}
          saved={saved} onSave={toggleSaved} storageFailed={storageFailed} player={player}
        />
      </main>
      <MusicPlayerBar player={player} />
    </div>
  );
}
