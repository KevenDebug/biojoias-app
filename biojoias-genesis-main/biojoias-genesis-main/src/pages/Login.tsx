import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
  senha: z.string().min(6, "Senha deve ter ao menos 6 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { login, usuario } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Se já logado, redireciona
  if (usuario) {
    navigate(usuario.role === "admin" ? "/admin" : "/artesao");
  }

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      await login(data.email, data.senha);
      toast.success("Login realizado!");
      // AuthContext atualiza usuário → useEffect redireciona
      setTimeout(() => {
        navigate(data.email.includes("admin") ? "/admin" : "/artesao");
      }, 100);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0E0E0E] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-[#161616] border border-[#2E2E2E] rounded-2xl p-12"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl text-[#C9A84C] tracking-widest mb-1">
            BIOJOIAS
          </h1>
          <p className="text-xs text-[#7A7570] tracking-[.2em] uppercase">
            Identidade Digital de Joias
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-widest text-[#7A7570]">
              E-mail
            </Label>
            <Input
              {...register("email")}
              type="email"
              placeholder="seu@email.com"
              className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C] focus:ring-0"
            />
            {errors.email && (
              <p className="text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-widest text-[#7A7570]">
              Senha
            </Label>
            <Input
              {...register("senha")}
              type="password"
              placeholder="••••••••"
              className="bg-[#1E1E1E] border-[#2E2E2E] text-white focus:border-[#C9A84C] focus:ring-0"
            />
            {errors.senha && (
              <p className="text-xs text-red-400">{errors.senha.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-semibold tracking-wide h-12"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Entrar"}
          </Button>
        </form>

        {/* Atalhos de desenvolvimento */}
        <div className="flex gap-2 mt-6 justify-center">
          <button
            type="button"
            onClick={() => { setValue("email", "admin@biojoias.com"); setValue("senha", "admin123"); }}
            className="text-xs px-3 py-1.5 rounded-full border border-red-800 text-red-400 hover:bg-red-900/20 transition"
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => { setValue("email", "maria@artesao.com"); setValue("senha", "senha123"); }}
            className="text-xs px-3 py-1.5 rounded-full border border-amber-800 text-amber-400 hover:bg-amber-900/20 transition"
          >
            Artesão
          </button>
        </div>
      </motion.div>
    </div>
  );
}
