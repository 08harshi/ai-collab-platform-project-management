// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔑 Load user on app start (if token exists)
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.getMe();
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch current user:", err.response?.data || err.message);
        localStorage.removeItem("token"); // invalid/expired token cleanup
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.login({ email, password });
      const token = res.data?.token;
      const userData = res.data?.user;

      if (!token || !userData) throw new Error("Invalid response from server");

      localStorage.setItem("token", token);
      setUser(userData);

      return userData;
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      throw new Error(err.response?.data?.message || "Login failed");
    }
  };

  // ✅ SIGNUP
  const signup = async (name, email, password) => {
    try {
      const res = await api.signup({ name, email, password });
      const token = res.data?.token;
      const userData = res.data?.user;

      if (!token || !userData) throw new Error("Signup failed");

      localStorage.setItem("token", token);
      setUser(userData);

      return userData;
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      throw new Error(err.response?.data?.message || "Signup failed");
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
