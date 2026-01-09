// validation.js

export function isValidUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidValidity(val) {
  if (val === "" || val === undefined) return true; // allow blank (will default)
  const n = Number(val);
  return Number.isInteger(n) && n > 0;
}

export function isValidShortcode(code) {
  if (!code) return true; // allow blank (will auto-generate)
  return /^[a-zA-Z0-9]{3,20}$/.test(code); // alphanumeric, 3-20 chars
}

export function areShortcodesUnique(entries) {
  const codes = entries.map(e => e.shortcode).filter(Boolean);
  return new Set(codes).size === codes.length;
} 