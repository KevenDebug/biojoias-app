import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Joia { codigo: string; nome: string; artesao: string; origem: string; criado_em: string; }

const EMOJIS = ["💍","📿","✨","💎","🔮","⭐"];

export default function MinhasJoias() {
  const api = useApi();
  const { usuario } = useAuth();

  const { data, isLoading } = useQuery<{ total: number; joias: Joia[] }>({
    queryKey: ["joias"],
    queryFn: () => api.get("/joias"),
  });

  // Filtra apenas as joias do artesão logado
  const minhas = data?.joias.filter(j =>
    j.artesao.toLowerCase() === usuario?.nome.toLowerCase()
  ) ?? [];

  if (isLoading) return <div className="text-[#7A7570] text-sm">Carregando...</div>;

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Minhas joias</h1>
      <p className="text-sm text-[#7A7570] mb-8">{minhas.length} joias cadastradas</p>

      {minhas.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#7A7570] mb-4">Nenhuma joia cadastrada ainda.</p>
          <Link to="/artesao/nova-joia">
            <Button className="bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-semibold">
              Cadastrar primeira joia
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {minhas.map((j, i) => (
            <motion.div key={j.codigo}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-[#161616] border border-[#2E2E2E] rounded-xl overflow-hidden hover:border-[#C9A84C] transition-colors group">
              <div className="h-32 bg-gradient-to-br from-[#1a1508] to-[#2a2008] flex items-center justify-center text-5xl">
                {EMOJIS[i % EMOJIS.length]}
              </div>
              <div className="p-4">
                <p className="text-[11px] text-[#C9A84C] tracking-widest font-mono mb-1">{j.codigo}</p>
                <p className="font-semibold text-sm mb-1">{j.nome}</p>
                <p className="text-xs text-[#7A7570] flex items-center gap-1 mb-3">
                  <MapPin className="w-3 h-3" />{j.origem}
                </p>
                <p className="text-xs text-[#7A7570] flex items-center gap-1 mb-4">
                  <Clock className="w-3 h-3" />{new Date(j.criado_em).toLocaleDateString("pt-BR")}
                </p>
                <Link to={`/artesao/historico?codigo=${j.codigo}`}>
                  <Button size="sm" variant="outline"
                    className="w-full border-[#2E2E2E] text-[#7A7570] hover:border-[#C9A84C] hover:text-[#C9A84C] text-xs h-8">
                    + Adicionar etapa
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
