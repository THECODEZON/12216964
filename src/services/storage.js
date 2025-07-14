// storage.js

const URLS_KEY = "shortened_urls";
const CLICKS_KEY = "shortener_clicks";

export function saveShortenedUrls(urls) {
  sessionStorage.setItem(URLS_KEY, JSON.stringify(urls));
}

export function getShortenedUrls() {
  return JSON.parse(sessionStorage.getItem(URLS_KEY) || "[]");
}

export function saveClicks(clicks) {
  sessionStorage.setItem(CLICKS_KEY, JSON.stringify(clicks));
}

export function getClicks() {
  return JSON.parse(sessionStorage.getItem(CLICKS_KEY) || "{}" );
}

export function recordClick(shortUrl, source = "app") {
  const clicks = getClicks();
  const geo = "IN"; // Fake geo for demo; in real app, use IP/location service
  const entry = {
    timestamp: new Date().toLocaleString(),
    source,
    geo,
  };
  if (!clicks[shortUrl]) clicks[shortUrl] = [];
  clicks[shortUrl].push(entry);
  saveClicks(clicks);
} 