// "use client";

// import { createContext, useContext, useEffect, useState } from "react";

// type User = {
//   user_id: number;
//   first_name: string;
//   last_name: string;
//   email: string;
//   password: string;
//   phone_number?: string;
//   address?: string;
//   user_type: string;
// };

// type AuthContextType = {
//   user: User | null;
//   login: (u: User) => void;
//   logout: () => void;
//   setUser: (u: User | null) => void;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUserState] = useState<User | null>(null);

//   // Load user from localStorage on refresh
//   useEffect(() => {
//     const saved = localStorage.getItem("user");
//     if (saved) setUserState(JSON.parse(saved));
//   }, []);

//   // Keep React state + localStorage in sync
//   const setUser = (u: User | null) => {
//     setUserState(u);
//     if (u) localStorage.setItem("user", JSON.stringify(u));
//     else localStorage.removeItem("user");
//   };

//   // Login function
//   const login = (userData: User) => {
//     setUser(userData);
//   };

//   // Logout function
//   const logout = () => {
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// // Custom hook
// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used within AuthProvider");
//   return ctx;
// }

"use client";
import { createContext, useContext, useEffect, useState } from "react";

type User = {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number?: string;
  address?: string;
  user_type: string;
};

type AuthContextType = {
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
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
};

export const useAuth = () => useContext(AuthContext);
