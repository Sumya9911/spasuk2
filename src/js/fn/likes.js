const KEY = "siteLikes";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function getLike(code) {
  const all = read();
  return all[code] || { liked: false, count: 0 };
}

export function toggleLike(code) {
  const all = read();
  const cur = all[code] || { liked: false, count: 0 };
  const next = {
    liked: !cur.liked,
    count: Math.max(0, cur.count + (cur.liked ? -1 : 1)),
  };
  all[code] = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
  return next;
}