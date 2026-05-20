import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

interface Skill {
  name: string;
  status: "verified" | "missing" | "weak";
  level?: number;
}

const skills: Skill[] = [
  { name: "React.js", status: "verified", level: 85 },
  { name: "Python", status: "verified", level: 78 },
  { name: "TypeScript", status: "verified", level: 72 },
  { name: "Machine Learning", status: "weak", level: 35 },
  { name: "Docker", status: "missing" },
  { name: "System Design", status: "missing" },
  { name: "SQL/Databases", status: "verified", level: 60 },
  { name: "NLP", status: "weak", level: 20 },
];

const statusConfig = {
  verified: { icon: CheckCircle2, label: "Verified", className: "text-success" },
  weak: { icon: AlertTriangle, label: "Weak", className: "text-warning" },
  missing: { icon: XCircle, label: "Missing", className: "text-destructive" },
};

const SkillGapPanel = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-gradient-card rounded-xl border border-border p-6 shadow-card"
    >
      <h2 className="text-lg font-bold text-foreground mb-1">Skill Analysis</h2>
      <p className="text-sm text-muted-foreground mb-6">Real skills verified from GitHub activity</p>

      <div className="space-y-3">
        {skills.map((skill, i) => {
          const cfg = statusConfig[skill.status];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="flex items-center gap-3"
            >
              <Icon className={`h-4 w-4 shrink-0 ${cfg.className}`} />
              <span className="text-sm font-medium text-foreground flex-1">{skill.name}</span>
              {skill.level !== undefined ? (
                <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      skill.status === "verified" ? "bg-success" : "bg-warning"
                    }`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              ) : (
                <span className="text-xs text-destructive font-mono">NOT FOUND</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SkillGapPanel;
