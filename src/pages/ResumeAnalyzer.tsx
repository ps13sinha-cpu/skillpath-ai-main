import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, FileText, BookOpen, Beaker, CheckCircle2, AlertTriangle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

interface AnalysisResult {
  resumeSuggestions: { type: "add" | "improve"; text: string }[];
  missingSkills: string[];
  courses: { title: string; provider: string; match: number }[];
  projects: { title: string; description: string; difficulty: 1 | 2 | 3 }[];
  atsKeywords: string[];
}

const mockAnalyze = (jd: string): AnalysisResult => {
  const jdLower = jd.toLowerCase();
  const result: AnalysisResult = {
    resumeSuggestions: [],
    missingSkills: [],
    courses: [],
    projects: [],
    atsKeywords: [],
  };

  if (jdLower.includes("react") || jdLower.includes("frontend")) {
    result.missingSkills.push("React Testing Library", "Next.js", "Performance Optimization");
    result.resumeSuggestions.push(
      { type: "add", text: "Add a section highlighting React projects with measurable outcomes" },
      { type: "improve", text: "Quantify frontend performance improvements (e.g. 'Reduced load time by 40%')" },
    );
    result.courses.push(
      { title: "Epic React by Kent C. Dodds", provider: "epicreact.dev", match: 95 },
      { title: "React Performance Optimization", provider: "Frontend Masters", match: 88 },
    );
    result.projects.push(
      { title: "Real-time Dashboard", description: "Build a dashboard with WebSockets, charts, and live data feeds", difficulty: 2 },
      { title: "Component Library", description: "Create a reusable UI kit with Storybook documentation", difficulty: 3 },
    );
    result.atsKeywords.push("React.js", "TypeScript", "Responsive Design", "REST API", "Git");
  } else if (jdLower.includes("python") || jdLower.includes("machine learning") || jdLower.includes("data")) {
    result.missingSkills.push("MLOps", "Feature Engineering", "Model Deployment");
    result.resumeSuggestions.push(
      { type: "add", text: "Include links to Kaggle notebooks or published models" },
      { type: "improve", text: "Highlight model accuracy metrics and dataset sizes handled" },
    );
    result.courses.push(
      { title: "ML Specialization", provider: "Coursera · Andrew Ng", match: 96 },
      { title: "MLOps Fundamentals", provider: "Google Cloud", match: 85 },
    );
    result.projects.push(
      { title: "Sentiment Analysis API", description: "Build and deploy a sentiment classifier as a REST API", difficulty: 2 },
      { title: "Recommendation Engine", description: "Collaborative filtering system with real-time updates", difficulty: 3 },
    );
    result.atsKeywords.push("Python", "TensorFlow", "Scikit-learn", "SQL", "Data Pipeline");
  } else {
    result.missingSkills.push("Communication Skills", "Problem Solving", "Technical Writing");
    result.resumeSuggestions.push(
      { type: "add", text: "Add a professional summary tailored to this specific role" },
      { type: "improve", text: "Use action verbs and quantify achievements throughout your resume" },
      { type: "add", text: "Include relevant certifications or online course completions" },
    );
    result.courses.push(
      { title: "Technical Interview Prep", provider: "Educative", match: 80 },
      { title: "Professional Communication", provider: "LinkedIn Learning", match: 75 },
    );
    result.projects.push(
      { title: "Portfolio Website", description: "Showcase your work with a professional personal site", difficulty: 1 },
    );
    result.atsKeywords.push("Team Collaboration", "Agile", "Problem Solving", "Communication");
  }

  return result;
};

const ResumeAnalyzer = () => {
  const navigate = useNavigate();
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!jobDescription.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalysis(mockAnalyze(jobDescription));
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            <div className="h-5 w-px bg-border" />
            <h1 className="text-lg font-bold">
              <span className="text-foreground">Path</span>
              <span className="text-gradient-primary">Forge</span>
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-black mb-1">
            <span className="text-gradient-primary">Resume</span> Analyzer
          </h2>
          <p className="text-muted-foreground">Paste a job description and get tailored resume suggestions, courses & projects</p>
        </motion.div>

        {/* Input */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
          <label className="text-sm font-semibold text-foreground mb-2 block">Job Description</label>
          <Textarea
            placeholder="Paste the full job description here... (e.g. 'Looking for a React Frontend Developer with 2+ years experience in TypeScript...')"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-[160px] bg-background/50 border-border resize-none mb-4"
          />
          <Button
            onClick={handleAnalyze}
            disabled={!jobDescription.trim() || analyzing}
            className="bg-gradient-primary text-primary-foreground font-bold rounded-lg shadow-glow hover:opacity-90 transition-opacity"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            {analyzing ? "Analyzing..." : "Analyze & Suggest"}
          </Button>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {analysis && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">

              {/* ATS Keywords */}
              <div className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
                <h3 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" /> ATS Keywords to Include
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.atsKeywords.map((kw) => (
                    <Badge key={kw} className="bg-primary/10 text-primary border-primary/20">{kw}</Badge>
                  ))}
                </div>
              </div>

              {/* Resume Suggestions */}
              <div className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
                <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" /> Resume Suggestions
                </h3>
                <div className="space-y-3">
                  {analysis.resumeSuggestions.map((s, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-background/30">
                      {s.type === "add" ? (
                        <Plus className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <Badge variant="outline" className={`text-[10px] px-2 py-0 mb-1 ${s.type === "add" ? "border-green-500/20 text-green-400" : "border-yellow-500/20 text-yellow-400"}`}>
                          {s.type === "add" ? "Add" : "Improve"}
                        </Badge>
                        <p className="text-sm text-foreground">{s.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
                <h3 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-warning" /> Skills Gap for This Role
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.map((s) => (
                    <Badge key={s} variant="outline" className="border-warning/20 text-warning">{s}</Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Courses */}
                <div className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
                  <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" /> Recommended Courses
                  </h3>
                  <div className="space-y-3">
                    {analysis.courses.map((c) => (
                      <div key={c.title} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors">
                        <div>
                          <p className="text-sm font-semibold text-foreground">{c.title}</p>
                          <p className="text-xs text-muted-foreground">{c.provider}</p>
                        </div>
                        <span className="text-xs font-mono text-primary font-bold">{c.match}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="bg-gradient-card rounded-xl border border-border p-6 shadow-card">
                  <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                    <Beaker className="h-4 w-4 text-accent" /> Suggested Projects
                  </h3>
                  <div className="space-y-3">
                    {analysis.projects.map((p) => (
                      <div key={p.title} className="p-3 rounded-lg border border-border/50 hover:border-accent/30 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-semibold text-foreground">{p.title}</p>
                          <div className="flex gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <div key={s} className={`h-2 w-2 rounded-full ${s <= p.difficulty ? "bg-accent" : "bg-muted"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default ResumeAnalyzer;
