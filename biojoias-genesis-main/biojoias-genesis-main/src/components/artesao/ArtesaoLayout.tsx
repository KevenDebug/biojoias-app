import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Gem, PlusCircle, ClipboardList, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const menu = [
  { to: "/artesao",              label: "Minhas joias",   icon: Gem,           end: true },
  { to: "/artesao/nova-joia",    label: "Cadastrar joia", icon: PlusCircle },
  { to: "/artesao/historico",    label: "Adicionar etapa",icon: ClipboardList },
];

export default function ArtesaoLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() { logout(); toast.success("Sessão encerrada."); navigate("/login"); }

  return (
    <div className="flex min-h-screen bg-[#0E0E0E] text-white">
      <aside className="w-64 bg-[#161616] border-r border-[#2E2E2E] flex flex-col">
        <div className="px-6 py-5 border-b border-[#2E2E2E]">
          <span className="font-serif text-xl text-[#C9A84C] tracking-widest">BIOJOIAS</span>
          <p className="text-[10px] text-[#7A7570] mt-0.5 uppercase tracking-widest">Artesão</p>
        </div>

        {/* Perfil */}
        <div className="px-6 py-5 border-b border-[#2E2E2E] text-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#8B6914] to-[#C9A84C] flex items-center justify-center text-2xl mx-auto mb-2">
            💎
          </div>
          <p className="font-semibold text-sm">{usuario?.nome}</p>
          <p className="text-[11px] text-[#7A7570]">Artesã</p>
        </div>

        <nav className="flex-1 py-4">
          {menu.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 text-sm rounded-lg mx-2 mb-1 transition-all ${
                  isActive ? "bg-[#1a1508] text-[#C9A84C]" : "text-[#7A7570] hover:text-white hover:bg-[#1E1E1E]"
                }`}>
              <Icon className="w-4 h-4" />{label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#2E2E2E]">
          <button onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-[#7A7570] hover:text-red-400 transition">
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8"><Outlet /></main>
    </div>
  );
}
