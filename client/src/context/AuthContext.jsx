import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api, { setAuthToken } from "../lib/api";

const AuthContext = createContext(null);
const TOKEN_STORAGE_KEY = "assignment_auth_token";
const USER_STORAGE_KEY = "assignment_auth_user";

function parseStoredUser(value) {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value);
  } catch (_error) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY),
  );
  const [user, setUser] = useState(() =>
    parseStoredUser(localStorage.getItem(USER_STORAGE_KEY)),
  );

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  const isAuthenticated = Boolean(token);

  const persistSession = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    setAuthToken(nextToken);
    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
  };

  const register = async (payload) => {
    const response = await api.post("/auth/register", payload);
    persistSession(response.data.token, response.data.user);
    return response.data;
  };

  const login = async (payload) => {
    const response = await api.post("/auth/login", payload);
    persistSession(response.data.token, response.data.user);
    return response.data;
  };

  const logout = async () => {
    if (token) {
      try {
        await api.post("/auth/logout");
      } catch (_error) {
      }
    }

    setToken(null);
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  const refreshProfile = async () => {
    const response = await api.get("/profile");
    setUser(response.data);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(response.data));
    return response.data;
  };

  const value = useMemo(
    () => ({
      isAuthenticated,
      login,
      logout,
      refreshProfile,
      register,
      token,
      user,
    }),
    [isAuthenticated, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
