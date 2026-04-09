import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-biojoia.jpg";

interface HeroSectionProps {
  onSearch: (id: string) => void;
  searchValue?: string;
}

const HeroSection = ({ onSearch, searchValue: externalValue }: HeroSectionProps) => {
  const [searchId, setSearchId] = useState(externalValue || "");

  useEffect(() => {
    if (externalValue) setSearchId(externalValue);
  }, [externalValue]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) onSearch(searchId.trim());
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Biojoia artesanal feita com sementes naturais"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/50 to-forest-deep/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gold-light font-body text-sm tracking-[0.3em] uppercase mb-6"
        >
          Rastreabilidade &middot; Sustentabilidade &middot; Arte
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold text-cream leading-tight mb-6"
        >
          Cesarino Biojoias:
          <br />
          <span className="text-gold-gradient italic">A beleza que regenera</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-cream/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Cada peça carrega uma história de regeneração. Rastreie a origem da sua joia e descubra seu impacto positivo no planeta.
        </motion.p>

        {/* Search Bar */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto"
        >
          <div className="glass-card-search rounded-full flex items-center p-2 pl-6 gap-3">
            <Search className="text-gold shrink-0" size={20} />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Insira o ID da peça (ex: BIO-001)"
              className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-body text-sm md:text-base outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground font-body font-bold text-sm px-6 py-3 rounded-full hover:bg-forest-light transition-colors shrink-0"
            >
              Rastrear
            </button>
          </div>
        </motion.form>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border-2 border-gold-light/40 flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-gold-light"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
