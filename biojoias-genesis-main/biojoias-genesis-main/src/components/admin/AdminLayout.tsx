import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Gem, Users, UserPlus, ScrollText, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const menu = [
  { to: "/admin",           label: "Dashboard",    icon: LayoutDashboard, end: true },
  { to: "/admin/joias",     label: "Joias",        icon: Gem },
  { to: "/admin/usuarios",  label: "Usuários",     icon: Users },
  { to: "/admin/novo-artesao", label: "Novo Artesão", icon: UserPlus },
  { to: "/admin/logs",      label: "Logs",         icon: ScrollText },
];

export default function AdminLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success("Sessão encerrada.");
    navigate("/login");
  }

  return (
    <div className="flex min-h-screen bg-[#0E0E0E] text-white">
      {/* Sidebar */}
      <aside className="w-56 bg-[#161616] border-r border-[#2E2E2E] flex flex-col">
        <div className="px-6 py-5 border-b border-[#2E2E2E]">
          <span className="font-serif text-xl text-[#C9A84C] tracking-widest">BIOJOIAS</span>
          <p className="text-[10px] text-[#7A7570] mt-0.5 uppercase tracking-widest">Admin</p>
        </div>

        <nav className="flex-1 py-4">
          {menu.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 text-sm border-l-2 transition-all ${
                  isActive
                    ? "text-[#C9A84C] border-[#C9A84C] bg-[#1a1508]"
                    : "text-[#7A7570] border-transparent hover:text-white hover:bg-[#1E1E1E]"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#2E2E2E]">
          <div className="text-xs text-[#7A7570] mb-3 truncate">{usuario?.nome}</div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-[#7A7570] hover:text-red-400 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
