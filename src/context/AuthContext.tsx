import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { User } from "../types";

interface AuthContextType {
  user: User | null;
  login: (
    email: string,
    password: string,
    role: "patient" | "hospital_executive" | "health_worker"
  ) => Promise<void>;
  signup: (userData: unknown) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (
    email: string,
    _password: string,
    role: "patient" | "hospital_executive" | "health_worker"
  ) => {
    // TODO: Replace with actual API call
    // const response = await axios.post('/api/auth/login', { email, password, role });

    // Mock login
    const mockUser: User = {
      id: "1",
      email,
      role: role === "health_worker" ? "patient" : role,
      name: email.split("@")[0],
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(mockUser));
  };

  const signup = async (userData: unknown) => {
    // TODO: Replace with actual API call
    // const response = await axios.post('/api/auth/signup', userData);

    // Mock signup
    const data = userData as Record<string, unknown>;
    const mockUser: User = {
      id: "1",
      email: data.email as string,
      role: data.role as "patient" | "hospital_executive",
      name: data.name as string,
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
