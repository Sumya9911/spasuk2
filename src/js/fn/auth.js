const KEY = "username";

export function getUser() {
  try {
    return localStorage.getItem(KEY) || "";
  } catch {
    return "";
  }
}

export function setUser(name) {
  try {
    localStorage.setItem(KEY, name.trim());
  } catch {}
}

export function logout() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  window.location.reload();
}