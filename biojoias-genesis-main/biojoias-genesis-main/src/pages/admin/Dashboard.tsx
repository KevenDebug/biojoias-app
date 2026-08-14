import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Gem, Users, Eye, MapPin } from "lucide-react";
import { useApi } from "@/hooks/useApi";

interface Stat { label: string; value: string; delta: string; icon: React.ElementType; }
interface Joia { codigo: string; nome: string; artesao: string; origem: string; criado_em: string; }

export default function Dashboard() {
  const api = useApi();

  const { data: joias } = useQuery<{ total: number; joias: Joia[] }>({
    queryKey: ["joias"],
    queryFn: () => api.get("/joias"),
  });

  const stats: Stat[] = [
    { label: "Total de joias",   value: String(joias?.total ?? "—"), delta: "cadastradas", icon: Gem },
    { label: "Artesãos ativos",  value: "18",  delta: "↑ 2 novos",         icon: Users },
    { label: "Consultas hoje",   value: "94",  delta: "↑ 23% vs ontem",    icon: Eye },
    { label: "Estados cobertos", value: "11",  delta: "MG, PA, BA, SP...", icon: MapPin },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Dashboard</h1>
      <p className="text-sm text-[#7A7570] mb-8">Visão geral do sistema</p>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-[#161616] border border-[#2E2E2E] rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-widest text-[#7A7570]">{s.label}</span>
              <s.icon className="w-4 h-4 text-[#C9A84C]" />
            </div>
            <div className="font-serif text-4xl text-[#C9A84C]">{s.value}</div>
            <div className="text-[11px] text-emerald-400 mt-1">{s.delta}</div>
          </motion.div>
        ))}
      </div>

      {/* Últimas joias */}
      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#2E2E2E]">
          <span className="text-sm font-semibold">Últimas joias cadastradas</span>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Código", "Nome", "Artesão", "Origem", "Data"].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-[#7A7570] border-b border-[#2E2E2E]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {joias?.joias.slice(0, 8).map((j) => (
              <tr key={j.codigo} className="border-b border-[#1a1a1a] hover:bg-[#1E1E1E] transition">
                <td className="px-4 py-3.5 text-[#C9A84C] text-sm font-mono">{j.codigo}</td>
                <td className="px-4 py-3.5 text-sm">{j.nome}</td>
                <td className="px-4 py-3.5 text-sm text-[#7A7570]">{j.artesao}</td>
                <td className="px-4 py-3.5 text-sm text-[#7A7570]">{j.origem}</td>
                <td className="px-4 py-3.5 text-xs text-[#7A7570]">
                  {new Date(j.criado_em).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
