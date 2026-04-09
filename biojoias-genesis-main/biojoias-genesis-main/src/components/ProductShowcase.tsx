import { useState } from "react";
import { motion } from "framer-motion";
import productColar from "@/assets/product-colar.jpg";
import productPulseira from "@/assets/product-pulseira.jpg";
import productBrinco from "@/assets/product-brinco.jpg";
import productResina from "@/assets/product-resina.jpg";

interface ProductShowcaseProps {
  onTrack: (id: string) => void;
}

type Category = "Colares" | "Pulseiras" | "Brincos" | "Resina";

const categories: Category[] = ["Colares", "Pulseiras", "Brincos", "Resina"];

const categoryImages: Record<Category, string> = {
  Colares: productColar,
  Pulseiras: productPulseira,
  Brincos: productBrinco,
  Resina: productResina,
};

const products: { name: string; code: string; category: Category }[] = [
  { name: "Colar Floresta Viva", code: "BIO-001", category: "Colares" },
  { name: "Colar Raízes do Tapajós", code: "BIO-007", category: "Colares" },
  { name: "Colar Sementes Douradas", code: "BIO-012", category: "Colares" },
  { name: "Pulseira Eco Amazônia", code: "BIO-002", category: "Pulseiras" },
  { name: "Pulseira Rio Negro", code: "BIO-008", category: "Pulseiras" },
  { name: "Pulseira Jarina Natural", code: "BIO-013", category: "Pulseiras" },
  { name: "Brinco Gota da Floresta", code: "BIO-003", category: "Brincos" },
  { name: "Brinco Orvalho Verde", code: "BIO-009", category: "Brincos" },
  { name: "Brinco Folha Dourada", code: "BIO-014", category: "Brincos" },
  { name: "Anel Resina & Jarina", code: "BIO-004", category: "Resina" },
  { name: "Pingente Resina Âmbar", code: "BIO-010", category: "Resina" },
  { name: "Bracelete Resina Cristal", code: "BIO-015", category: "Resina" },
];

const ProductShowcase = ({ onTrack }: ProductShowcaseProps) => {
  const [active, setActive] = useState<Category>("Colares");
  const filtered = products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Coleção</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Linha de <span className="text-gold-gradient italic">Produtos</span>
          </h2>
          <div className="divider-gold max-w-xs mx-auto" />
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-body text-sm px-5 py-2 rounded-full border transition-all ${
                active === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold"
              }`}
            >
              {cat === "Resina" ? "Incrustação com Resina" : cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {filtered.map((product, i) => (
            <motion.div
              key={product.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => onTrack(product.code)}
              className="glass-card-dark rounded-2xl p-4 text-center group cursor-pointer border border-transparent hover:border-gold/40 hover:shadow-[0_0_20px_hsla(40,50%,55%,0.15)] transition-all duration-300"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden mb-4">
                <img
                  src={categoryImages[product.category]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display font-semibold text-cream text-lg mb-2">{product.name}</h3>
              <span className="font-body text-sm text-gold group-hover:text-gold-light transition-colors">
                {product.code} — Rastrear
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
