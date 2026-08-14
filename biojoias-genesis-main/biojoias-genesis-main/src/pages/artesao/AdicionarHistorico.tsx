import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ETAPAS = ["Extração da matéria-prima","Fundição","Lapidação","Polimento","Montagem","Controle de qualidade","Certificação","Entrega ao cliente"];

const schema = z.object({
  codigo: z.string().min(1, "Obrigatório"),
  etapa: z.string().min(1, "Obrigatório"),
  descricao: z.string().optional(),
});
type F = z.infer<typeof schema>;

export default function AdicionarHistorico() {
  const api = useApi();
  const { usuario } = useAuth();
  const [params] = useSearchParams();

  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema),
    defaultValues: { codigo: params.get("codigo") ?? "" },
  });

  const adicionar = useMutation({
    mutationFn: (d: F) => api.post(`/joias/${d.codigo}/historico`, {
      etapa: d.etapa,
      descricao: d.descricao || null,
      responsavel: usuario?.nome,
    }),
    onSuccess: () => { toast.success("Etapa registrada!"); reset(); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Adicionar etapa</h1>
      <p className="text-sm text-[#7A7570] mb-8">Registre uma nova etapa no histórico da joia</p>

      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl p-6 max-w-lg">
        <form onSubmit={handleSubmit(d => adicionar.mutate(d))} className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Código da joia</Label>
            <Input {...register("codigo")} placeholder="BIO-7291"
              className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C] font-mono" />
            {errors.codigo && <p className="text-xs text-red-400">{errors.codigo.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Etapa</Label>
            <Select onValueChange={v => setValue("etapa", v)}>
              <SelectTrigger className="bg-[#1E1E1E] border-[#2E2E2E] text-white">
                <SelectValue placeholder="Selecione a etapa..." />
              </SelectTrigger>
              <SelectContent className="bg-[#1E1E1E] border-[#2E2E2E] text-white">
                {ETAPAS.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.etapa && <p className="text-xs text-red-400">{errors.etapa.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Descrição (opcional)</Label>
            <Textarea {...register("descricao")} placeholder="Detalhe o que foi realizado nesta etapa..."
              className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C] resize-none" rows={3} />
          </div>

          <Button type="submit" disabled={adicionar.isPending}
            className="w-full bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-semibold h-11">
            {adicionar.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Registrar etapa"}
          </Button>
        </form>
      </div>
    </div>
  );
}
