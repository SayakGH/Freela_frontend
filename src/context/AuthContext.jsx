import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import authService from "../services/authService";
import tokenManager from "../utils/tokenManager";
import { useToast } from "../context/ToastContext";

// ─── State shape ─────────────────────────────────────────────────────────────
const initialState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  loading: true, // true while we attempt silent refresh on mount
  error: null,
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function authReducer(state, action) {
  switch (action.type) {
    case "AUTH_LOADING":
      return { ...state, loading: true, error: null };

    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case "LOGOUT":
      return {
        ...initialState,
        loading: false,
      };

    case "TOKEN_REFRESHED":
      return {
        ...state,
        accessToken: action.payload.accessToken,
        user: action.payload.user ?? state.user,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case "REFRESH_FAILED":
      return {
        ...initialState,
        loading: false,
      };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const { addToast } = useToast();

  // Attempt silent token refresh on app mount
  useEffect(() => {
    const tryRefresh = async () => {
      try {
        const token = await authService.refreshToken();
        if (token) {
          const userData = await authService.getCurrentUser();
          dispatch({
            type: "TOKEN_REFRESHED",
            payload: { accessToken: token, user: userData.user },
          });
        } else {
          dispatch({ type: "REFRESH_FAILED" });
        }
      } catch {
        dispatch({ type: "REFRESH_FAILED" });
      }
    };
    tryRefresh();
  }, []);

  // Listen for session expiry events from the apiClient interceptor
  useEffect(() => {
    const handleAuthExpired = () => {
      dispatch({ type: "LOGOUT" });
    };
    window.addEventListener("auth:expired", handleAuthExpired);
    return () => window.removeEventListener("auth:expired", handleAuthExpired);
  }, []);

  // ─── Actions ─────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    dispatch({ type: "AUTH_LOADING" });

    try {
      const data = await authService.login(email, password);

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user: data.user,
          accessToken: data.accessToken,
        },
      });

      addToast("Welcome back! Successfully logged in.", "success");
      return { success: true };
    } catch (error) {
      const message = extractErrorMessage(error);
      dispatch({ type: "SET_ERROR", payload: message });
      addToast(message, "error");
      return { success: false, message };
    }
  }, [addToast]);

  const signup = useCallback(async (name, email, password) => {
    dispatch({ type: "AUTH_LOADING" });

    try {
      await authService.signup(name, email, password);

      dispatch({ type: "REFRESH_FAILED" });
      addToast("Account created successfully! Please sign in.", "success");
      return { success: true };
    } catch (error) {
      const message = extractErrorMessage(error);
      dispatch({ type: "SET_ERROR", payload: message });
      addToast(message, "error");
      return { success: false, message };
    }
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    dispatch({ type: "LOGOUT" });
    addToast("Logged out successfully", "info");
  }, [addToast]);

  const refreshAccessToken = useCallback(async () => {
    try {
      const token = await authService.refreshToken();
      if (token) {
        dispatch({ type: "TOKEN_REFRESHED", payload: { accessToken: token } });
      }
      return token;
    } catch {
      dispatch({ type: "LOGOUT" });
      return null;
    }
  }, []);

  const value = {
    ...state,
    login,
    signup,
    logout,
    refreshAccessToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ─── Hook ──────────────────────────────────────────────────────────────────
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// ─── Helpers ──────────────────────────────────────────────────────────────
function extractErrorMessage(error) {
  if (error?.response?.status === 429) {
    return "Too many login attempts. Please try again later.";
  }
  return (
    error?.response?.data?.error?.message ||
    error?.response?.data?.message ||
    error?.message ||
    "An unexpected error occurred."
  );
}

export default AuthContext;
