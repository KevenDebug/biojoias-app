import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const BudgetForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSending(true);

    const subject = encodeURIComponent(`Orçamento Biojoia — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nDescrição do projeto:\n${message}`
    );

    window.location.href = `mailto:lucianorobsonms@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => setSending(false), 1500);
  };

  return (
    <section id="budget" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3">Exclusivo</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Orçamento para <span className="text-gold-gradient italic">Projeto Exclusivo</span>
          </h2>
          <div className="divider-gold max-w-xs mx-auto" />
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gold/30 bg-cream/60 p-8 md:p-10 space-y-6"
        >
          <div>
            <label className="block font-body text-sm text-foreground mb-2">Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              placeholder="Seu nome completo"
            />
          </div>

          <div>
            <label className="block font-body text-sm text-foreground mb-2">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block font-body text-sm text-foreground mb-2">Descreva sua ideia para o artesão</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
              placeholder="Conte-nos sobre o projeto dos seus sonhos..."
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary text-gold font-body font-semibold text-sm py-3.5 hover:bg-forest-light transition-colors disabled:opacity-60"
          >
            <Send size={16} />
            {sending ? "Abrindo e-mail..." : "Enviar Orçamento"}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default BudgetForm;
