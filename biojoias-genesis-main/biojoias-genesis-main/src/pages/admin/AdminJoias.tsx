import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash2, Search } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Joia { codigo: string; nome: string; artesao: string; origem: string; criado_em: string; }

export default function AdminJoias() {
  const api = useApi();
  const qc = useQueryClient();
  const [busca, setBusca] = useState("");

  const { data, isLoading } = useQuery<{ total: number; joias: Joia[] }>({
    queryKey: ["joias"],
    queryFn: () => api.get("/joias"),
  });

  const remover = useMutation({
    mutationFn: (codigo: string) => api.del(`/joias/${codigo}`),
    onSuccess: () => {
      toast.success("Joia removida.");
      qc.invalidateQueries({ queryKey: ["joias"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const joias = data?.joias.filter(j =>
    j.codigo.toLowerCase().includes(busca.toLowerCase()) ||
    j.nome.toLowerCase().includes(busca.toLowerCase())
  ) ?? [];

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Joias</h1>
      <p className="text-sm text-[#7A7570] mb-8">Gerencie todas as joias cadastradas</p>

      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#2E2E2E] flex items-center justify-between">
          <span className="text-sm font-semibold">{data?.total ?? 0} joias</span>
          <div className="relative w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7A7570]" />
            <Input
              value={busca}
              onChange={e => setBusca(e.target.value)}
              placeholder="Buscar por código ou nome..."
              className="pl-8 bg-[#1E1E1E] border-[#2E2E2E] text-white text-sm h-9"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-[#7A7570] text-sm">Carregando...</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                {["Código", "Nome", "Artesão", "Origem", "Data", "Ações"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-[#7A7570] border-b border-[#2E2E2E]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {joias.map(j => (
                <tr key={j.codigo} className="border-b border-[#1a1a1a] hover:bg-[#1E1E1E] transition">
                  <td className="px-4 py-3.5 text-[#C9A84C] text-sm font-mono">{j.codigo}</td>
                  <td className="px-4 py-3.5 text-sm">{j.nome}</td>
                  <td className="px-4 py-3.5 text-sm text-[#7A7570]">{j.artesao}</td>
                  <td className="px-4 py-3.5 text-sm text-[#7A7570]">{j.origem}</td>
                  <td className="px-4 py-3.5 text-xs text-[#7A7570]">
                    {new Date(j.criado_em).toLocaleDateString("pt-BR")}
                  </td>
                  <td className="px-4 py-3.5">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300 hover:bg-red-900/20 h-7 px-2"
                      onClick={() => {
                        if (confirm(`Remover "${j.nome}"?`)) remover.mutate(j.codigo);
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
