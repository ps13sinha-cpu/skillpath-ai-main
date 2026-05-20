import { motion } from "framer-motion";
import { Beaker, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  skill: string;
  difficulty: 1 | 2 | 3;
  description: string;
}

const projects: Project[] = [
  { title: "Fake News Detection System", skill: "NLP", difficulty: 2, description: "Build a classifier using transformers to detect misinformation in articles" },
  { title: "Container Orchestration Lab", skill: "Docker", difficulty: 1, description: "Dockerize a full-stack app with multi-stage builds and compose" },
  { title: "URL Shortener at Scale", skill: "System Design", difficulty: 3, description: "Design and implement a distributed URL shortener with analytics" },
  { title: "House Price Predictor", skill: "Machine Learning", difficulty: 1, description: "End-to-end ML pipeline with data cleaning, feature engineering, and deployment" },
];

const ProjectGenerator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-gradient-card rounded-xl border border-border p-6 shadow-card"
    >
      <div className="flex items-center gap-2 mb-1">
        <Beaker className="h-5 w-5 text-accent" />
        <h2 className="text-lg font-bold text-foreground">Suggested Projects</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-6">Build these to prove your skills</p>

      <div className="space-y-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.08 }}
            className="p-3 rounded-lg border border-border/50 hover:border-accent/30 hover:bg-accent/5 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-semibold text-foreground">{project.title}</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`h-3 w-3 ${s <= project.difficulty ? "text-accent fill-accent" : "text-muted"}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{project.description}</p>
            <Badge variant="outline" className="text-[10px] px-2 py-0 border-accent/20 text-accent">
              {project.skill}
            </Badge>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectGenerator;
