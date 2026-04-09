import { motion } from "framer-motion";

interface DonutChartProps {
  segments: { label: string; value: number; color: string }[];
}

const DonutChart = ({ segments }: DonutChartProps) => {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <p className="text-gold font-body text-xs tracking-[0.2em] uppercase mb-4 text-center">
        Composição da Peça
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <svg viewBox="0 0 128 128" className="w-32 h-32 shrink-0 -rotate-90">
          {segments.map((seg) => {
            const pct = seg.value / total;
            const dashLen = pct * circumference;
            const dashOffset = offset * circumference;
            offset += pct;
            return (
              <circle
                key={seg.label}
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="14"
                strokeDasharray={`${dashLen} ${circumference - dashLen}`}
                strokeDashoffset={-dashOffset}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div className="space-y-3">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="font-body text-sm text-foreground">
                {seg.value}% {seg.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DonutChart;
