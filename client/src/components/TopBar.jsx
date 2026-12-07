import React from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

export default function TopBar({ query, onSearchChange }) {
  return (
    <header className="top-bar" id="home">
      <div>
        <h1>Discover</h1>
        <p>Find your next favorite song.</p>
      </div>
      <div className="search-container track-search">
        <FaSearch aria-hidden="true" className="search-icon" />
        <input type="search" id="search" aria-label="Search songs or artists"
          placeholder="Search songs or artists" className="search-input"
          value={query} onChange={(event) => onSearchChange(event.target.value)} />
        {query && (
          <button type="button" className="track-icon search-clear" aria-label="Clear search"
            onClick={() => { onSearchChange(""); document.getElementById("search")?.focus(); }}>
            <FaTimes aria-hidden="true" />
          </button>
        )}
      </div>
    </header>
  );
}
