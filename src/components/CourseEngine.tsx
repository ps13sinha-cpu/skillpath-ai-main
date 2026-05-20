import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Course {
  title: string;
  provider: string;
  skill: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  match: number;
}

const courses: Course[] = [
  { title: "Machine Learning Specialization", provider: "Coursera · Andrew Ng", skill: "Machine Learning", difficulty: "Intermediate", match: 95 },
  { title: "Docker & Kubernetes Masterclass", provider: "Udemy", skill: "Docker", difficulty: "Beginner", match: 90 },
  { title: "System Design Interview Prep", provider: "Educative", skill: "System Design", difficulty: "Advanced", match: 88 },
  { title: "NLP with Transformers", provider: "Hugging Face", skill: "NLP", difficulty: "Intermediate", match: 82 },
];

const difficultyColor = {
  Beginner: "bg-success/10 text-success border-success/20",
  Intermediate: "bg-warning/10 text-warning border-warning/20",
  Advanced: "bg-destructive/10 text-destructive border-destructive/20",
};

const CourseEngine = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-gradient-card rounded-xl border border-border p-6 shadow-card"
    >
      <div className="flex items-center gap-2 mb-1">
        <BookOpen className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold text-foreground">Recommended Courses</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-6">Personalized based on your skill gaps</p>

      <div className="space-y-3">
        {courses.map((course, i) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.08 }}
            className="group flex items-start gap-3 p-3 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-primary/10 shrink-0">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-foreground truncate">{course.title}</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
              <p className="text-xs text-muted-foreground">{course.provider}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className={`text-[10px] px-2 py-0 ${difficultyColor[course.difficulty]}`}>
                  {course.difficulty}
                </Badge>
                <span className="text-[10px] text-muted-foreground">Fills: {course.skill}</span>
              </div>
            </div>
            <span className="text-xs font-mono text-primary font-bold shrink-0">{course.match}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CourseEngine;
