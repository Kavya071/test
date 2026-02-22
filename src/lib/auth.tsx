import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  phone: string;
  role: "agent" | "broker";
  referralCode: string;
  referredBy?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Persist auth state for prototype feel
  useEffect(() => {
    const storedUser = localStorage.getItem("rivo_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (phone: string) => {
    const referredBy = localStorage.getItem("rivo_referral_code");
    const newUser: User = {
      name: "Siraj",
      phone,
      role: "agent",
      referralCode: "RIVO-HQ1K",
      referredBy: referredBy || undefined,
    };
    setUser(newUser);
    localStorage.setItem("rivo_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rivo_user");
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem("rivo_user", JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
