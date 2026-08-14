import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, MapPin } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  nome: z.string().min(2, "Obrigatório"),
  origem: z.string().min(2, "Obrigatório"),
  descricao: z.string().optional(),
  url_foto: z.string().url("URL inválida").optional().or(z.literal("")),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
});
type F = z.infer<typeof schema>;

export default function NovaJoia() {
  const api = useApi();
  const { usuario } = useAuth();
  const qc = useQueryClient();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema),
  });

  const criar = useMutation({
    mutationFn: (d: F) => api.post("/joias", {
      nome: d.nome,
      artesao: usuario?.nome,
      origem: d.origem,
      metadados: [{
        tipo: "foto",
        url_foto: d.url_foto || null,
        latitude: d.latitude ? parseFloat(d.latitude) : null,
        longitude: d.longitude ? parseFloat(d.longitude) : null,
        descricao: d.descricao || null,
      }],
    }),
    onSuccess: (res: { codigo: string }) => {
      toast.success(`Joia cadastrada! Código: ${res.codigo}`);
      qc.invalidateQueries({ queryKey: ["joias"] });
      reset();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  function useGeolocalizacao() {
    navigator.geolocation?.getCurrentPosition(pos => {
      toast.success("Localização obtida!");
      (document.getElementById("lat") as HTMLInputElement).value = String(pos.coords.latitude);
      (document.getElementById("lng") as HTMLInputElement).value = String(pos.coords.longitude);
    }, () => toast.error("Não foi possível obter a localização."));
  }

  const field = (label: string, name: keyof F, type = "text", placeholder = "") => (
    <div className="space-y-1.5">
      <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">{label}</Label>
      <Input {...register(name)} type={type} placeholder={placeholder}
        className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C]" />
      {errors[name] && <p className="text-xs text-red-400">{errors[name]?.message}</p>}
    </div>
  );

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Cadastrar joia</h1>
      <p className="text-sm text-[#7A7570] mb-8">Gera a identidade digital da peça</p>

      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl p-6 max-w-2xl">
        <form onSubmit={handleSubmit(d => criar.mutate(d))} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {field("Nome da joia", "nome", "text", "ex: Anel Solitário Ouro 18k")}
            {field("Origem / Cidade", "origem", "text", "ex: Ouro Preto, MG")}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Descrição</Label>
            <Textarea {...register("descricao")} placeholder="Materiais, técnica, características..."
              className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C] resize-none" rows={3} />
          </div>

          {field("URL da foto", "url_foto", "text", "https://...")}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Geolocalização</Label>
              <button type="button" onClick={useGeolocalizacao}
                className="text-xs text-[#C9A84C] flex items-center gap-1 hover:underline">
                <MapPin className="w-3 h-3" /> Usar minha localização
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input id="lat" {...register("latitude")} placeholder="-20.3856"
                className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C]" />
              <Input id="lng" {...register("longitude")} placeholder="-43.5035"
                className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C]" />
            </div>
          </div>

          <Button type="submit" disabled={criar.isPending}
            className="w-full bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-semibold h-11">
            {criar.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "✦ Gerar identidade digital"}
          </Button>
        </form>
      </div>
    </div>
  );
}
