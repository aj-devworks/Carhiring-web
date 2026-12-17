import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // Mock login. The real API will decide the role later.
  const login = (email) => {
    const role = email === "admin@omarraam.com" ? "admin" : "client";
    const loggedIn = { email, role };
    setUser(loggedIn);
    localStorage.setItem("user", JSON.stringify(loggedIn));
    return loggedIn;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
