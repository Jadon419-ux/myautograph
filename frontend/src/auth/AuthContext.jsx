import { createContext, useContext, useEffect, useState } from "react";
import client from "../api/client.js";

const AuthContext = createContext(null);

const TOKEN_KEY = "myautograph_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticatorInvites, setAuthenticatorInvites] = useState([]);
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);

  async function loadUser() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await client.get("/auth/me");
      setUser(data);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function refreshAuthenticatorInvites(currentUser) {
    if (!currentUser) {
      setAuthenticatorInvites([]);
      return;
    }
    try {
      const { data } = await client.get("/authenticators/mine");
      setAuthenticatorInvites(data.filter((a) => a.invitee_user_id === currentUser.id));
    } catch {
      setAuthenticatorInvites([]);
    }
  }

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function refreshUnreadMessageCount(currentUser) {
    if (!currentUser) {
      setUnreadMessageCount(0);
      return;
    }
    try {
      const { data } = await client.get("/messages/unread-count");
      setUnreadMessageCount(data.unread_count);
    } catch {
      setUnreadMessageCount(0);
    }
  }

  useEffect(() => {
    refreshAuthenticatorInvites(user);
    refreshUnreadMessageCount(user);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => refreshUnreadMessageCount(user), 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  async function login(email, password) {
    const body = new URLSearchParams();
    body.set("username", email);
    body.set("password", password);
    const { data } = await client.post("/auth/login", body, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    localStorage.setItem(TOKEN_KEY, data.access_token);
    const { data: me } = await client.get("/auth/me");
    setUser(me);
    return me;
  }

  async function register(payload) {
    await client.post("/auth/register", payload);
    return login(payload.email, payload.password);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  async function refreshUser() {
    const { data } = await client.get("/auth/me");
    setUser(data);
    return data;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser,
        authenticatorInvites,
        refreshAuthenticatorInvites: () => refreshAuthenticatorInvites(user),
        unreadMessageCount,
        refreshUnreadMessageCount: () => refreshUnreadMessageCount(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
