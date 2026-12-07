import React from "react";
import { FaMusic } from "react-icons/fa";

export default function TrackArtwork({ track, large = false }) {
  const art = track?.artworkUrl100;
  const highResolution = large && art?.replace(/\/100x100bb\./, "/300x300bb.");

  return (
    <span className="preview-art" aria-hidden="true">
      <FaMusic />
      {art && <img key={art} alt="" loading={large ? "lazy" : "eager"} src={art}
        srcSet={highResolution && highResolution !== art ? highResolution + " 300w" : undefined}
        sizes={highResolution && highResolution !== art ? "(max-width: 520px) 48vw, 220px" : undefined}
        onError={(event) => { event.currentTarget.hidden = true; }} />}
    </span>
  );
}
