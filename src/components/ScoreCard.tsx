import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ScoreCardProps {
  title: string;
  score: number;
  maxScore: number;
  icon: LucideIcon;
  color: "primary" | "success" | "warning" | "accent";
  delay?: number;
}

const colorMap = {
  primary: { ring: "text-primary", bg: "bg-primary/10", bar: "bg-gradient-primary" },
  success: { ring: "text-success", bg: "bg-success/10", bar: "bg-success" },
  warning: { ring: "text-warning", bg: "bg-warning/10", bar: "bg-warning" },
  accent: { ring: "text-accent", bg: "bg-accent/10", bar: "bg-accent" },
};

const ScoreCard = ({ title, score, maxScore, icon: Icon, color, delay = 0 }: ScoreCardProps) => {
  const pct = Math.round((score / maxScore) * 100);
  const c = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-gradient-card rounded-xl border border-border p-6 shadow-card glow-border"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-lg ${c.bg}`}>
          <Icon className={`h-5 w-5 ${c.ring}`} />
        </div>
        <span className={`text-3xl font-black font-mono ${c.ring}`}>{pct}%</span>
      </div>
      <h3 className="text-sm font-medium text-muted-foreground mb-3">{title}</h3>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: delay + 0.3, duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${c.bar}`}
        />
      </div>
    </motion.div>
  );
};

export default ScoreCard;
