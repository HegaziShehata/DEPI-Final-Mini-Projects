import React, { createContext, useContext, useMemo, useState } from "react";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("drivenow-user") || "null"),
  );
  const register = (name, email, password, phone) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("drivenow-users") || "[]");
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail))
      return "This email is already registered.";
    const next = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      phone: phone.trim(),
    };
    localStorage.setItem("drivenow-users", JSON.stringify([...users, next]));
    return "";
  };
  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = JSON.parse(
      localStorage.getItem("drivenow-users") || "[]",
    ).find(
      (u) =>
        u.email.toLowerCase() === normalizedEmail && u.password === password,
    );
    if (!account)
      return "Email or password is incorrect. Please register first if you do not have an account.";
    const next = { name: account.name, email: account.email };
    localStorage.setItem("drivenow-user", JSON.stringify(next));
    setUser(next);
    return "";
  };
  const logout = () => {
    localStorage.removeItem("drivenow-user");
    setUser(null);
  };
  const value = useMemo(() => ({ user, register, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
