
'use client';

import React, { createContext, useContext, useState, useEffect } from "react";
import { GlobalRole, User } from "@/lib/types";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, name?: string, role?: GlobalRole) => void;
  register: (name: string, email: string, role: GlobalRole) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("sidra-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, name: string = "User", role: GlobalRole = GlobalRole.FREELANCER) => {
    const newUser: User = { 
      id: "mock-id-" + Date.now(), 
      email, 
      name, 
      role,
      bio: "Synthesizing professional excellence in the SIDRA ecosystem.",
      location: "Global Neural Hub"
    };
    setUser(newUser);
    localStorage.setItem("sidra-user", JSON.stringify(newUser));
  };

  const register = (name: string, email: string, role: GlobalRole) => {
    login(email, name, role);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sidra-user");
    router.push("/");
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("sidra-user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useMockAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useMockAuth must be used within AuthProvider");
  return context;
};
