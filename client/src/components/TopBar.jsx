// client/src/components/TopBar.jsx
import React from "react";

export default function TopBar({ onSearchChange }) {
  return (
    <header className="top-bar" id="home">
      <div>
        <h1>Discover</h1>
        <p>Find your next favorite song.</p>
      </div>
      <div className="search-container">
        <input
          type="search"
          id="search"
          aria-label="Search songs or artists"
          placeholder="Search songs or artists..."
          className="search-input"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </header>
  );
}