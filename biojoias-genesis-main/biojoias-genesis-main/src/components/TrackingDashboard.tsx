import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, User, Leaf, Droplets, TreePine, Loader2, AlertCircle } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import ProductionTimeline from "./ProductionTimeline";
import DonutChart from "./DonutChart";
import { buscarJoia } from "@/services/api";
import seedsImage from "@/assets/seeds-origin.jpg";
import artisanCircular from "@/assets/artisan-circular.jpg";

const donutSegments = [
  { label: "Jarina", value: 70, color: "hsl(40, 50%, 55%)" },
  { label: "Prata Reciclada", value: 30, color: "hsl(150, 40%, 22%)" },
];

interface TrackingDashboardProps {
  joiaId: string;
}

const TrackingDashboard = ({ joiaId }: TrackingDashboardProps) => {
  const [dados, setDados] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!joiaId) return;
    setLoading(true);
    setErro("");
    setDados(null);

    buscarJoia(joiaId)
      .then(setDados)
      .catch(() => setErro(`Código "${joiaId}" não encontrado no sistema.`))
      .finally(() => setLoading(false));
  }, [joiaId]);

  // Estado de loading
  if (loading) return (
    <section className="py-32 flex flex-col items-center gap-4 text-muted-foreground">
      <Loader2 className="animate-spin text-gold" size={32} />
      <p className="font-body text-sm">Consultando rastreabilidade...</p>
    </section>
  );

  // Estado de erro
  if (erro) return (
    <section className="py-32 flex flex-col items-center gap-4 text-muted-foreground">
      <AlertCircle className="text-destructive" size={32} />
      <p className="font-body text-sm">{erro}</p>
    </section>
  );

  if (!dados) return null;

  const { joia, historico } = dados;

  return (
    <section id="tracking" className="py-24 md:py-32 bg-cream-dark">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Cabeçalho com dados reais */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Rastreio Completo</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Peça <span className="text-gold-gradient italic">{joia.codigo}</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg mb-4">{joia.nome}</p>
          <div className="divider-gold max-w-xs mx-auto" />
        </motion.div>

        {/* Origem e Artesão com dados reais */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-20">
          {/* Origem */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-2 text-gold mb-4">
              <MapPin size={16} />
              <span className="font-body text-xs tracking-[0.2em] uppercase">Origem</span>
            </div>
            <div className="rounded-2xl overflow-hidden mb-5">
              <img src={seedsImage} alt="Origem" className="w-full h-48 object-cover" />
            </div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-3">
              {joia.origem}
            </h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Colhidas de forma sustentável, com rastreabilidade verificada desde a origem.
            </p>
          </motion.div>

          {/* Artesão */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-2 text-gold mb-6 self-start">
              <User size={16} />
              <span className="font-body text-xs tracking-[0.2em] uppercase">Artesão</span>
            </div>
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-[3px] border-gold mb-5">
              <img src={artisanCircular} alt={joia.artesao} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-2">
              {joia.artesao}
            </h3>
            <p className="text-muted-foreground/60 font-body text-xs mt-3">
              Cadastrado em {new Date(joia.criado_em).toLocaleDateString('pt-BR')}
            </p>
          </motion.div>
        </div>

        {/* Histórico real da API */}
        {historico && historico.length > 0 && (
          <div className="mb-20">
            <p className="text-gold font-body text-xs tracking-[0.2em] uppercase mb-6 text-center">
              Histórico de Etapas
            </p>
            <div className="relative max-w-md mx-auto pl-12">
              <div className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-gold via-gold-light to-gold" />
              <div className="space-y-8">
                {historico.map((h: any, i: number) => (
                  <motion.div
                    key={h.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative flex items-start gap-5"
                  >
                    <div className="absolute -left-12 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 z-10 border-4 border-cream-dark text-xs font-bold">
                      {i + 1}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display font-semibold text-foreground text-base mb-1">{h.etapa}</h3>
                      {h.descricao && <p className="text-muted-foreground font-body text-xs mb-1">{h.descricao}</p>}
                      {h.responsavel && <p className="text-gold font-body text-xs">por {h.responsavel}</p>}
                      <p className="text-muted-foreground/50 font-body text-xs mt-1">
                        {new Date(h.registrado_em).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Composição e impacto — mantidos visuais */}
        <div className="max-w-sm mx-auto mb-20">
          <DonutChart segments={donutSegments} />
        </div>

        <motion.div className="text-center mb-10">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Impacto Positivo</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          <AnimatedCounter end={1.8} suffix="kg" decimals={1} label="CO₂ reduzido" icon={<Leaf size={24} />} />
          <AnimatedCounter end={340} suffix="L" decimals={0} label="Água preservada" icon={<Droplets size={24} />} />
          <motion.div className="text-center py-8 px-6">
            <div className="text-gold mb-3 flex justify-center animate-pulse">
              <TreePine size={24} />
            </div>
            <div className="text-3xl font-display font-bold text-foreground mb-1">3</div>
            <p className="text-muted-foreground font-body text-sm">Árvores protegidas</p>
            <p className="text-gold font-body text-xs mt-2 italic">Equivale a 5 dias de oxigênio</p>
          </motion.div>
        </div>

        <ProductionTimeline />
      </div>
    </section>
  );
};

export default TrackingDashboard;