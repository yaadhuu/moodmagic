export const savedKey = "mood-magic:saved-tracks:v1";

const searchTerms = {
  Happy: { Match: "feel good pop", Uplift: "upbeat dance pop" },
  Sad: { Match: "melancholy acoustic", Uplift: "uplifting indie pop" },
  Energetic: { Match: "high energy rock", Uplift: "high energy electronic dance" },
  Calm: { Match: "relaxing ambient piano", Uplift: "warm acoustic folk" },
};

function trackUrl(value, domain) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === domain || url.hostname.endsWith("." + domain))
      ? url.href : "";
  } catch {
    return "";
  }
}

function cleanTracks(value) {
  if (!Array.isArray(value)) return [];
  const byId = new Map();
  for (const item of value) {
    if (!Number.isSafeInteger(item?.trackId) || typeof item.trackName !== "string" || typeof item.artistName !== "string") continue;
    const previewUrl = trackUrl(item.previewUrl, "apple.com") || trackUrl(item.previewUrl, "mzstatic.com");
    const trackViewUrl = trackUrl(item.trackViewUrl, "apple.com");
    if (!previewUrl || !trackViewUrl || byId.has(item.trackId)) continue;
    byId.set(item.trackId, {
      trackId: item.trackId,
      trackName: item.trackName,
      artistName: item.artistName,
      artworkUrl100: trackUrl(item.artworkUrl100, "mzstatic.com"),
      previewUrl,
      trackViewUrl,
    });
  }
  return Array.from(byId.values());
}

export function readSavedTracks() {
  try {
    return cleanTracks(JSON.parse(localStorage.getItem(savedKey)));
  } catch {
    return [];
  }
}

export async function getRecommendations(mood, intent, signal) {
  const timeout = AbortSignal.timeout(18000);
  const response = await fetch("/api/song", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood: searchTerms[mood][intent], intent }),
    signal: AbortSignal.any([signal, timeout]),
  });
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("Recommendations unavailable");
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Invalid recommendations response");
  const seen = new Set();
  return cleanTracks(data).filter((track) => {
    const signature = JSON.stringify([track.trackName.trim().toLowerCase(), track.artistName.trim().toLowerCase()]);
    if (seen.has(signature)) return false;
    seen.add(signature);
    return true;
  });
}
