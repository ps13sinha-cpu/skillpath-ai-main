import { motion } from "framer-motion";
import { Linkedin, Briefcase, GraduationCap, Award, Users, RefreshCw, ExternalLink, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LinkedInProfile } from "@/types/profile";
import { calculateLinkedInScore } from "@/services/linkedin";

interface Props {
  data: LinkedInProfile;
  onRefresh?: () => void;
  isSyncing?: boolean;
}

const LinkedInCard = ({ data, onRefresh, isSyncing }: Props) => {
  const score = calculateLinkedInScore(data);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-gradient-card rounded-2xl border border-border p-6 shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10">
            <Linkedin className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">LinkedIn Analysis</h3>
            <p className="text-xs text-muted-foreground">{data.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onRefresh && (
            <Button
              size="sm"
              variant="ghost"
              onClick={onRefresh}
              disabled={isSyncing}
              className="text-muted-foreground hover:text-foreground h-8 w-8 p-0"
            >
              <RefreshCw className={`h-4 w-4 ${isSyncing ? "animate-spin" : ""}`} />
            </Button>
          )}
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-blue-400 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Score + Stats */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="url(#linkedin-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 34}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
              animate={{
                strokeDashoffset: 2 * Math.PI * 34 * (1 - score / 100),
              }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="linkedin-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-black font-mono text-foreground">{score}</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Users className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Connections</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.connections}+</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Briefcase className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Experience</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.experience.length}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Award className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Skills</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.skills.length}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <GraduationCap className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Certs</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.certifications.length}</span>
          </div>
        </div>
      </div>

      {/* Headline & Location */}
      <div className="mb-5 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
        <p className="text-sm font-medium text-foreground mb-1">{data.headline}</p>
        <p className="text-xs text-muted-foreground">📍 {data.location}</p>
      </div>

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Experience
          </h4>
          <div className="space-y-3">
            {data.experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex gap-3"
              >
                <div className="w-1 rounded-full bg-blue-500/30 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{exp.title}</p>
                  <p className="text-xs text-blue-400">{exp.company}</p>
                  <p className="text-[10px] text-muted-foreground">{exp.duration} · {exp.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Top Skills with endorsements */}
      <div className="mb-5">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Top Skills
        </h4>
        <div className="space-y-2.5">
          {data.skills.slice(0, 6).map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className="flex items-center gap-3"
            >
              <span className="text-sm text-foreground flex-1">{skill.name}</span>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <ThumbsUp className="h-3 w-3" />
                <span className="text-xs font-mono">{skill.endorsements}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education */}
      {data.education.length > 0 && (
        <div className="pt-4 border-t border-border">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Education
          </h4>
          {data.education.map((edu, i) => (
            <div key={i} className="flex items-start gap-2">
              <GraduationCap className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">{edu.school}</p>
                <p className="text-xs text-muted-foreground">{edu.degree} in {edu.field}</p>
                <p className="text-[10px] text-muted-foreground">{edu.years}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default LinkedInCard;
