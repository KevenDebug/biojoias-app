import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Role = "admin" | "artesao";

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  role: Role;
}

interface AuthContextType {
  usuario: Usuario | null;
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
  isArtesao: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Restaurar sessão do localStorage ao recarregar
  useEffect(() => {
    const savedToken = localStorage.getItem("biojoias_token");
    const savedUser = localStorage.getItem("biojoias_user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUsuario(JSON.parse(savedUser));
    }
  }, []);

  async function login(email: string, senha: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.erro || "Erro ao fazer login");
    }

    const data = await res.json();
    setToken(data.token);
    setUsuario(data.usuario);
    localStorage.setItem("biojoias_token", data.token);
    localStorage.setItem("biojoias_user", JSON.stringify(data.usuario));
  }

  function logout() {
    setToken(null);
    setUsuario(null);
    localStorage.removeItem("biojoias_token");
    localStorage.removeItem("biojoias_user");
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        token,
        login,
        logout,
        isAdmin: usuario?.role === "admin",
        isArtesao: usuario?.role === "artesao",
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de <AuthProvider>");
  return ctx;
}
