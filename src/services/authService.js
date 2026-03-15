import apiClient from "./apiClient";
import tokenManager from "../utils/tokenManager";

const authService = {
  /**
   * Register a new user
   * @param {string} email
   * @param {string} password
   */
  async signup(name, email, password) {
    const response = await apiClient.post("/api/v1/auth/register", {
      name,
      email,
      password,
    });

    return response.data;
  },

  /**
   * Login with email and password
   * @param {string} email
   * @param {string} password
   * @returns {{ access_token: string, user: object }}
   */
  async login(email, password) {
    const response = await apiClient.post("/api/v1/auth/login", {
      email,
      password,
    });

    const data = response.data?.data;

    const token = data?.accessToken || data?.access_token;

    if (token) {
      tokenManager.setToken(token);
    }

    return data;
  },

  /**
   * Logout — clear in-memory token and call backend
   */
  async logout() {
    try {
      await apiClient.post("/api/v1/auth/logout");
    } catch {
      // Ignore errors; still clear token locally
    } finally {
      tokenManager.clearToken();
    }
  },

  /**
   * Silently refresh the access token using HTTP-only cookie
   * @returns {string|null} New access token or null
   */
  async refreshToken() {
    const response = await apiClient.post("/api/v1/auth/refresh");

    const token =
      response.data?.data?.accessToken || response.data?.data?.access_token;

    if (token) {
      tokenManager.setToken(token);
    }

    return token;
  },

  /**
   * Get current user details
   * @returns {{ user: object }}
   */
  async getCurrentUser() {
    const response = await apiClient.get("/api/v1/auth/me");
    return response.data?.data;
  },
};

export default authService;
