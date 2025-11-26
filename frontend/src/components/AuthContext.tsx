"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

// define a type for User objects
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

// Context (data/variables that is kept tracked across entire webapp)
type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (u: User) => void;
  logout: () => void;
  setUser: (u: User | null) => void;
};

// create a context that will track logged in users
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // state to handle changing User(login/sign ups)
  const [user, setUser] = useState<User | null>(null);
  // loading state
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // restore user from localStorage on mount
    try {
      // get user object that we store in local storage
      const saved = localStorage.getItem("user");
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch (e) {
      // clear local storage if error occurs
      console.error("AuthProvider: failed to parse saved user", e);
      localStorage.removeItem("user");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // login function, store logged in user data into local Storage
  const login = (userData: User) => {
    setUser(userData);
    try {
      localStorage.setItem("user", JSON.stringify(userData));
    } catch (e) {
      console.error("AuthProvider: failed to save user to storage", e);
    }
  };

  // logout function, clears the local storage
  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("user");
    } catch (e) {
      console.error("AuthProvider: failed to remove user from storage", e);
    }
  };

  // warp the authorization context outside of children(root page) so the user context is accessible across all pages
  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// we use useAuth() in other pages to access our global variables and functions: user, isLoading, login(), logout(), setUser()
export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
