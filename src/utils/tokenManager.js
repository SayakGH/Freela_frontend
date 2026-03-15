/**
 * In-memory token manager.
 * Access tokens are NEVER stored in localStorage (XSS risk).
 * Refresh tokens are stored as HTTP-only cookies by the backend.
 */

let _accessToken = null;

const tokenManager = {
  getToken() {
    return _accessToken;
  },

  setToken(token) {
    _accessToken = token;
  },

  clearToken() {
    _accessToken = null;
  },

  hasToken() {
    return _accessToken !== null;
  },
};

export default tokenManager;
