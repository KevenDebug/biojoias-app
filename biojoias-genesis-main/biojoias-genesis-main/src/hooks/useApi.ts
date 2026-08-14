import { useAuth } from "@/contexts/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function useApi() {
  const { token, logout } = useAuth();

  async function request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });

    // Token expirado → desloga
    if (res.status === 401 || res.status === 403) {
      logout();
      throw new Error("Sessão expirada. Faça login novamente.");
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.erro || "Erro na requisição");
    return data;
  }

  return {
    get: <T>(endpoint: string) => request<T>(endpoint),
    post: <T>(endpoint: string, body: unknown) =>
      request<T>(endpoint, { method: "POST", body: JSON.stringify(body) }),
    put: <T>(endpoint: string, body: unknown) =>
      request<T>(endpoint, { method: "PUT", body: JSON.stringify(body) }),
    del: <T>(endpoint: string) =>
      request<T>(endpoint, { method: "DELETE" }),
  };
}
