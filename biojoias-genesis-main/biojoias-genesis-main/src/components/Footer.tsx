import { Leaf, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-forest-deep py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-semibold text-cream mb-3">Cesarino Biojoias</h3>
            <p className="text-cream/50 font-body text-sm leading-relaxed">
              Transformando a natureza em arte, com respeito à floresta e às pessoas que a protegem.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Institucional</h4>
            <ul className="space-y-2">
              {["Sobre nós", "Nossa história", "Impacto ambiental", "Contato"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream/60 hover:text-gold font-body text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Certification */}
          <div>
            <h4 className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Certificação</h4>
            <div className="flex items-center gap-3 bg-forest/50 rounded-xl p-4 border border-gold-light/10">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                <Shield className="text-gold" size={22} />
              </div>
              <div>
                <p className="text-cream font-display text-sm font-semibold">Certificação Biosustentável</p>
                <p className="text-cream/50 font-body text-xs">Selo de rastreabilidade verificada</p>
              </div>
            </div>
          </div>
        </div>

        <div className="divider-gold opacity-30 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 font-body text-xs">
            &copy; 2026 Cesarino Biojoias. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1.5 text-cream/40 font-body text-xs">
            <Leaf size={14} />
            <span>Feito com amor pela floresta</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
