import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { Button } from "@/components/ui/button";

interface Usuario { id: number; nome: string; email: string; role: string; ativo: boolean; criado_em: string; }

export default function AdminUsuarios() {
  const api = useApi();
  const qc = useQueryClient();

  const { data, isLoading } = useQuery<{ usuarios: Usuario[] }>({
    queryKey: ["usuarios"],
    queryFn: () => api.get("/admin/usuarios"),
  });

  const desativar = useMutation({
    mutationFn: (id: number) => api.put(`/admin/usuarios/${id}`, { ativo: false }),
    onSuccess: () => {
      toast.success("Usuário desativado.");
      qc.invalidateQueries({ queryKey: ["usuarios"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const roleStyle: Record<string, string> = {
    admin:   "bg-red-900/30 text-red-400",
    artesao: "bg-amber-900/30 text-amber-400",
  };

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Usuários</h1>
      <p className="text-sm text-[#7A7570] mb-8">Gerencie artesãos e administradores</p>

      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#2E2E2E]">
          <span className="text-sm font-semibold">{data?.usuarios.length ?? 0} usuários</span>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-[#7A7570] text-sm">Carregando...</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                {["Nome", "E-mail", "Perfil", "Status", "Cadastro", "Ações"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-[#7A7570] border-b border-[#2E2E2E]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.usuarios.map(u => (
                <tr key={u.id} className="border-b border-[#1a1a1a] hover:bg-[#1E1E1E] transition">
                  <td className="px-4 py-3.5 text-sm font-medium">{u.nome}</td>
                  <td className="px-4 py-3.5 text-sm text-[#7A7570]">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${roleStyle[u.role] ?? ""}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${u.ativo ? "bg-emerald-900/30 text-emerald-400" : "bg-zinc-800 text-zinc-500"}`}>
                      {u.ativo ? "ativo" : "inativo"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#7A7570]">
                    {new Date(u.criado_em).toLocaleDateString("pt-BR")}
                  </td>
                  <td className="px-4 py-3.5">
                    {u.role !== "admin" && u.ativo && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300 hover:bg-red-900/20 h-7 text-xs"
                        onClick={() => { if (confirm("Desativar usuário?")) desativar.mutate(u.id); }}
                      >
                        Desativar
                      </Button>
                    )}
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
