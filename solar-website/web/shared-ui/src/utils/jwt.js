// Helpers for the login token (JWT). The token is only read here, never verified:
// the server is the one that checks the signature.

const KEY = "solar_token";

export function saveToken(token) {
  try {
    localStorage.setItem(KEY, token);
  } catch (e) {
    /* storage blocked, ignore */
  }
}

export function getToken() {
  try {
    return localStorage.getItem(KEY);
  } catch (e) {
    return null;
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {
    /* ignore */
  }
}

export function decodeToken(token = getToken()) {
  if (!token) return null;
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(atob(part))));
  } catch (e) {
    return null;
  }
}

export function isLoggedIn() {
  const data = decodeToken();
  if (!data) return false;
  return !data.exp || data.exp * 1000 > Date.now();
}
