import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/auth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const data = await loginUser(credentials);
    setUser(data.user);
    return data;
  }

  async function register(details) {
    return registerUser(details);
  }

  async function logout() {
    await logoutUser();
    setUser(null);
  }

  function updateUser(nextUser) {
    setUser(nextUser);
  }

  const isAdmin = user?.role === "admin";
  const role = user?.role ?? null;

  return (
    <AuthContext.Provider
      value={{ user, loading, isAdmin, role, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
