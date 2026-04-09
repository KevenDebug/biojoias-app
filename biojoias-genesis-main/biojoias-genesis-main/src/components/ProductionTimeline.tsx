import { motion } from "framer-motion";
import { Sprout, Sun, Palette, Hand } from "lucide-react";

const steps = [
  { icon: <Sprout size={24} />, title: "Coleta Sustentável", desc: "Sementes colhidas sem derrubar árvores" },
  { icon: <Sun size={24} />, title: "Secagem Natural", desc: "Secagem ao sol por 15 dias" },
  { icon: <Palette size={24} />, title: "Design Autoral", desc: "Cada peça é única e feita à mão" },
  { icon: <Hand size={24} />, title: "Sua Mão", desc: "Uma joia com história e propósito" },
];

const ProductionTimeline = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Jornada da Peça</p>
        <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground">Do início ao seu estilo</h2>
      </motion.div>

      {/* Vertical timeline */}
      <div className="relative max-w-md mx-auto pl-12">
        {/* Vertical line */}
        <div className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-gold via-gold-light to-gold" />

        <div className="space-y-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex items-start gap-5"
            >
              {/* Icon node on line */}
              <div className="absolute -left-12 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 z-10 border-4 border-cream-dark">
                {step.icon}
              </div>
              <div className="pt-1">
                <h3 className="font-display font-semibold text-foreground text-base mb-1">{step.title}</h3>
                <p className="text-muted-foreground font-body text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductionTimeline;
