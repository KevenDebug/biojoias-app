import { useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onNavigate?: (section: string) => void;
}

const navItems = [
  { label: "Home", section: "hero" },
  { label: "Linha de Produtos", section: "products" },
  { label: "Nossa História", section: "story" },
  { label: "Contato", section: "whatsapp", external: "https://wa.me/?text=Ol%C3%A1!%20Gostaria%20de%20falar%20sobre%20um%20projeto%20de%20biojoia." },
];

const Header = ({ onNavigate }: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (section: string) => {
    setMobileOpen(false);
    onNavigate?.(section);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-forest-deep/60 backdrop-blur-md border-b border-gold-light/10">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); handleNav("hero"); }}
          className="font-display text-xl md:text-2xl font-semibold text-gold tracking-wide"
        >
          Cesarino Biojoias
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.section}
                href={item.external}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-cream/70 hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.section}
                onClick={() => handleNav(item.section)}
                className="font-body text-sm text-cream/70 hover:text-gold transition-colors"
              >
                {item.label}
              </button>
            )
          )}

          {/* Botão Login */}
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 text-gold text-sm font-body hover:bg-gold hover:text-forest-deep transition-all"
          >
            <LogIn size={14} />
            Entrar
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream/70 hover:text-gold transition-colors"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-forest-deep/95 backdrop-blur-md border-t border-gold-light/10 px-4 pb-4">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.section}
                href={item.external}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left font-body text-sm text-cream/70 hover:text-gold py-3 border-b border-gold-light/5 transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.section}
                onClick={() => handleNav(item.section)}
                className="block w-full text-left font-body text-sm text-cream/70 hover:text-gold py-3 border-b border-gold-light/5 transition-colors"
              >
                {item.label}
              </button>
            )
          )}

          {/* Botão Login mobile */}
          <button
            onClick={() => { setMobileOpen(false); navigate("/login"); }}
            className="flex items-center gap-2 mt-3 px-4 py-2 rounded-full border border-gold/40 text-gold text-sm font-body hover:bg-gold hover:text-forest-deep transition-all"
          >
            <LogIn size={14} />
            Entrar
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
