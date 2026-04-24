import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const DEMO_USERS = {
  "admin@medivault.com": {
    id: "u-admin",
    email: "admin@medivault.com",
    password: "admin123",
    name: "Evelyn Hart",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
    title: "System Administrator",
  },
  "doctor@medivault.com": {
    id: "d-001",
    email: "doctor@medivault.com",
    password: "doctor123",
    name: "Dr. Marcus Okafor",
    role: "doctor",
    avatar: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    title: "Cardiologist",
    specialty: "Cardiology",
  },
  "reception@medivault.com": {
    id: "r-001",
    email: "reception@medivault.com",
    password: "reception123",
    name: "Priya Sharma",
    role: "receptionist",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
    title: "Front Desk Lead",
  },
  "patient@medivault.com": {
    id: "p-001",
    email: "patient@medivault.com",
    password: "patient123",
    name: "Amelia Chen",
    role: "patient",
    avatar: "https://images.unsplash.com/photo-1611690061248-5f8f327e4551?w=200&h=200&fit=crop",
    title: "Patient",
    dob: "1992-04-18",
    gender: "Female",
    phone: "+1 (415) 555-0198",
    bloodGroup: "O+",
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("mv_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem("mv_user", JSON.stringify(user));
    else localStorage.removeItem("mv_user");
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const u = DEMO_USERS[email?.toLowerCase()];
    setLoading(false);
    if (!u || u.password !== password) {
      throw new Error("Invalid email or password");
    }
    const { password: _p, ...safe } = u;
    setUser(safe);
    return safe;
  };

  const loginAs = (role) => {
    const entry = Object.values(DEMO_USERS).find((u) => u.role === role);
    if (entry) {
      const { password: _p, ...safe } = entry;
      setUser(safe);
      return safe;
    }
  };

  const logout = () => setUser(null);

  const register = async (payload) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const newUser = {
      id: "p-" + Math.random().toString(36).slice(2, 8),
      role: "patient",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
      title: "Patient",
      ...payload,
    };
    delete newUser.password;
    setUser(newUser);
    setLoading(false);
    return newUser;
  };

  const updateProfile = (patch) => {
    setUser((u) => ({ ...u, ...patch }));
  };

  return (
    <AuthContext.Provider
      value={{ user, login, loginAs, logout, register, updateProfile, loading, demoUsers: DEMO_USERS }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
