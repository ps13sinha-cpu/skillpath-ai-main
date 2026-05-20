import { motion } from "framer-motion";
import { FileText, Shield, Target, TrendingUp, ArrowLeft, Download, Briefcase, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ScoreCard from "./ScoreCard";
import SkillGapPanel from "./SkillGapPanel";
import CourseEngine from "./CourseEngine";
import ProjectGenerator from "./ProjectGenerator";

interface DashboardProps {
  onBack: () => void;
}

const Dashboard = ({ onBack }: DashboardProps) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            <div className="h-5 w-px bg-border" />
            <h1 className="text-lg font-bold">
              <span className="text-foreground">Path</span>
              <span className="text-gradient-primary">Forge</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => navigate("/jobs")} className="border-border text-foreground hover:bg-secondary">
              <Briefcase className="h-4 w-4 mr-1" /> Jobs
            </Button>
            <Button size="sm" variant="outline" onClick={() => navigate("/resume-analyzer")} className="border-border text-foreground hover:bg-secondary">
              <Sparkles className="h-4 w-4 mr-1" /> Resume AI
            </Button>
            <Button size="sm" className="bg-gradient-primary text-primary-foreground font-semibold rounded-lg shadow-glow hover:opacity-90 transition-opacity">
              <Download className="h-4 w-4 mr-1" /> Download Resume
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Scores row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <ScoreCard title="Resume Score" score={72} maxScore={100} icon={FileText} color="primary" delay={0} />
          <ScoreCard title="Verified Skills" score={5} maxScore={8} icon={Shield} color="success" delay={0.1} />
          <ScoreCard title="Placement Readiness" score={64} maxScore={100} icon={TrendingUp} color="warning" delay={0.2} />
          <ScoreCard title="Job Match" score={58} maxScore={100} icon={Target} color="accent" delay={0.3} />
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkillGapPanel />
          <CourseEngine />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProjectGenerator />

          {/* Feedback loop info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-gradient-card rounded-xl border border-border p-6 shadow-card flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-bold text-foreground mb-1">🔁 Auto Feedback Loop</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Complete courses & build projects — your scores update automatically.
              </p>

              <div className="space-y-4">
                {[
                  { step: "Complete a course", desc: "Skills verified & resume updated" },
                  { step: "Build a project", desc: "Portfolio grows, score increases" },
                  { step: "Push to GitHub", desc: "Shadow tracker re-analyzes" },
                  { step: "Job match recalculated", desc: "New opportunities surface" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.step}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-xs text-primary font-mono text-center">
                "Analyze → Verify → Improve → Learn → Build → Repeat"
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
