import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const schema = z.object({
  nome: z.string().min(2),
  email: z.string().email(),
  senha: z.string().min(8, "Mínimo 8 caracteres"),
  role: z.enum(["artesao", "admin"]),
});
type F = z.infer<typeof schema>;

export default function NovoArtesao() {
  const api = useApi();
  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema),
    defaultValues: { role: "artesao" },
  });

  const criar = useMutation({
    mutationFn: (d: F) => api.post("/auth/registro", d),
    onSuccess: () => { toast.success("Artesão criado!"); reset(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const field = (label: string, name: keyof F, type = "text") => (
    <div className="space-y-1.5">
      <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">{label}</Label>
      <Input {...register(name)} type={type}
        className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C]" />
      {errors[name] && <p className="text-xs text-red-400">{errors[name]?.message}</p>}
    </div>
  );

  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Novo Artesão</h1>
      <p className="text-sm text-[#7A7570] mb-8">Crie um acesso para o artesão</p>
      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl p-6 max-w-lg">
        <form onSubmit={handleSubmit(d => criar.mutate(d))} className="space-y-4">
          {field("Nome completo", "nome")}
          {field("E-mail", "email", "email")}
          {field("Senha provisória", "senha", "password")}
          <div className="space-y-1.5">
            <Label className="text-[10px] uppercase tracking-widest text-[#7A7570]">Perfil</Label>
            <Select defaultValue="artesao" onValueChange={v => setValue("role", v as "artesao" | "admin")}>
              <SelectTrigger className="bg-[#1E1E1E] border-[#2E2E2E] text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1E1E1E] border-[#2E2E2E] text-white">
                <SelectItem value="artesao">Artesão</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" disabled={criar.isPending}
            className="w-full bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-semibold">
            {criar.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Criar artesão"}
          </Button>
        </form>
      </div>
    </div>
  );
}
