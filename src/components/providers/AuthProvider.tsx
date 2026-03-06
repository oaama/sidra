
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { GlobalRole, User } from "@/lib/types";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, name?: string, role?: GlobalRole) => void;
  register: (name: string, email: string, role: GlobalRole) => void;
  logout: () => void;
  updateUserRole: (role: GlobalRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // محاكاة جلب بيانات المستخدم من localStorage عند التحميل
    const savedUser = localStorage.getItem("sidra-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, name: string = "User", role: GlobalRole = GlobalRole.FREELANCER) => {
    const newUser: User = { id: "mock-id-" + Date.now(), email, name, role };
    setUser(newUser);
    localStorage.setItem("sidra-user", JSON.stringify(newUser));
  };

  const register = (name: string, email: string, role: GlobalRole) => {
    const newUser: User = { id: "mock-id-" + Date.now(), name, email, role };
    setUser(newUser);
    localStorage.setItem("sidra-user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sidra-user");
    router.push("/");
  };

  const updateUserRole = (role: GlobalRole) => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem("sidra-user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUserRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useMockAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useMockAuth must be used within AuthProvider");
  return context;
};
