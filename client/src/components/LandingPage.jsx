// client/src/components/LandingPage.jsx
import React, { useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";

export default function LandingPage({ onEnter }) {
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

  function moveReflection(event) {
    if (event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const button = event.currentTarget;
    const bounds = button.getBoundingClientRect();
    button.style.setProperty("--reflection-x", (event.clientX - bounds.left) + "px");
    button.style.setProperty("--reflection-y", (event.clientY - bounds.top) + "px");
  }

  function resetReflection(event) {
    const button = event.currentTarget;
    button.style.removeProperty("--reflection-x");
    button.style.removeProperty("--reflection-y");
  }

  return (
    <main className="landing-section" ref={vantaRef}>
      <div className="landing-content">
        <div className="hero-intro">
          <h1 className="landing-logo">Mood Magic</h1>
          <p className="landing-tagline">Feel the vibe. Choose your mood.</p>
        </div>
        <button type="button" className="enter-btn" onClick={onEnter}
          onPointerMove={moveReflection} onPointerLeave={resetReflection}>
          <span>Enter Experience</span>
          <span className="enter-arrow" aria-hidden="true"><FiArrowRight /></span>
        </button>
      </div>
    </main>
  );
}