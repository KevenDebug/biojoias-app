import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/shared/ProtectedRoute";

// Layouts
import AdminLayout from "@/components/admin/AdminLayout";
import ArtesaoLayout from "@/components/artesao/ArtesaoLayout";

// Páginas públicas
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import SemPermissao from "./pages/SemPermissao";

// Admin
import Dashboard from "./pages/admin/Dashboard";
import AdminJoias from "./pages/admin/AdminJoias";
import AdminUsuarios from "./pages/admin/AdminUsuarios";
import NovoArtesao from "./pages/admin/NovoArtesao";
import Logs from "./pages/admin/Logs";

// Artesão
import MinhasJoias from "./pages/artesao/MinhasJoias";
import NovaJoia from "./pages/artesao/NovaJoia";
import AdicionarHistorico from "./pages/artesao/AdicionarHistorico";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner richColors position="top-right" />
          <BrowserRouter>
            <Routes>
              {/* Pública */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/sem-permissao" element={<SemPermissao />} />

              {/* Admin */}
              <Route path="/admin" element={
                <ProtectedRoute roles={["admin"]}>
                  <AdminLayout />
                </ProtectedRoute>
              }>
                <Route index element={<Dashboard />} />
                <Route path="joias" element={<AdminJoias />} />
                <Route path="usuarios" element={<AdminUsuarios />} />
                <Route path="novo-artesao" element={<NovoArtesao />} />
                <Route path="logs" element={<Logs />} />
              </Route>

              {/* Artesão */}
              <Route path="/artesao" element={
                <ProtectedRoute roles={["artesao", "admin"]}>
                  <ArtesaoLayout />
                </ProtectedRoute>
              }>
                <Route index element={<MinhasJoias />} />
                <Route path="nova-joia" element={<NovaJoia />} />
                <Route path="historico" element={<AdicionarHistorico />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
