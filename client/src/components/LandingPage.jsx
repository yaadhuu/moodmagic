// client/src/components/LandingPage.jsx
import React, { useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";
import MoodSelector from "./MoodSelector";

export default function LandingPage({ mood, onMoodChange, onEnter }) {
  const vantaRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Vanta.js setup for a white background, black net
    const effect = NET({
      el: vantaRef.current,
      THREE,
      mouseControls: true,
      touchControls: false,
      gyroControls: false,
      backgroundColor: 0xfefefe, // Near white background for Vanta
      color: 0x1a1a1a,           // Dark points/lines (nearly black)
      points: 10,                 // Fewer points for cleaner look
      spacing: 15,
      showLines: true,
    });
    return () => effect?.destroy();
  }, []);

  return (
    <main className="landing-section" ref={vantaRef}>
      <div className="landing-content">
        <div className="hero-intro">
          <h1 className="landing-logo">Mood Magic</h1>
          <p className="landing-tagline">Feel the vibe. Choose your mood.</p>
        </div>
        <div className="hero-actions">
          <MoodSelector placement="hero" selectedMood={mood}
            onSelect={(next) => onMoodChange(next === mood ? null : next)} />
          <button type="button" className="enter-btn" onClick={onEnter}>
            Enter Experience <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}