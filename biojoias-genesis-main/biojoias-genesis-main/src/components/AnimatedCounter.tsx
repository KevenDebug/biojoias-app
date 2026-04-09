import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
  label: string;
  icon: React.ReactNode;
}

const AnimatedCounter = ({ end, duration = 2, suffix = "", decimals = 1, label, icon }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-6 md:p-8 text-center"
    >
      <div className="text-gold mb-3 flex justify-center">{icon}</div>
      <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">
        {count.toFixed(decimals)}{suffix}
      </div>
      <p className="text-muted-foreground font-body text-sm">{label}</p>
    </motion.div>
  );
};

export default AnimatedCounter;
