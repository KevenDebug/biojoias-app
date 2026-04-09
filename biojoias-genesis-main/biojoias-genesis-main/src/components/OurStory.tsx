import { motion } from "framer-motion";
import storyImage from "@/assets/seeds-origin.jpg";

const OurStory = () => {
  return (
    <section id="story" className="py-20 md:py-28 bg-cream-dark">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-5xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden"
          >
            <img
              src={storyImage}
              alt="Processo artesanal de criação de biojoias"
              className="w-full h-80 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Nossa História</p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6 leading-tight">
              Beleza que <span className="text-gold-gradient italic">Regenera</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body text-sm leading-relaxed">
              <p>
                A Cesarino Biojoias nasceu de um encontro entre a tradição ancestral dos artesãos da Amazônia e o desejo de criar algo que transcende a estética — uma joia com alma, com raiz, com propósito.
              </p>
              <p>
                Cada peça é esculpida a partir de sementes de Jarina e prata reciclada, materiais que não retiram da floresta, mas celebram sua abundância. Trabalhamos lado a lado com comunidades extrativistas, garantindo que cada etapa da produção gere renda digna e preserve o ecossistema.
              </p>
              <p>
                Acreditamos que a verdadeira beleza é aquela que regenera: que devolve à terra mais do que retira, que transforma a consciência de quem usa e que conta uma história de respeito e cuidado.
              </p>
            </div>
            <div className="divider-gold max-w-[120px] mt-6" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
