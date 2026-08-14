import { useNavigate } from "react-router-dom";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SemPermissao() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0E0E0E] flex items-center justify-center text-center">
      <div>
        <ShieldX className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h1 className="font-serif text-3xl text-white mb-2">Acesso negado</h1>
        <p className="text-[#7A7570] text-sm mb-6">Você não tem permissão para acessar esta página.</p>
        <Button onClick={() => navigate(-1)} variant="outline"
          className="border-[#2E2E2E] text-[#7A7570] hover:border-[#C9A84C] hover:text-[#C9A84C]">
          Voltar
        </Button>
      </div>
    </div>
  );
}
