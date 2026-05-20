import { motion } from "framer-motion";
import { Code2, Trophy, Target, Flame, RefreshCw, ExternalLink, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LeetCodeProfile } from "@/types/profile";
import { calculateLeetCodeScore } from "@/services/leetcode";

interface Props {
  data: LeetCodeProfile;
  onRefresh?: () => void;
  isSyncing?: boolean;
}

const difficultyColors = {
  easy: { bg: "bg-emerald-500/10", text: "text-emerald-400", bar: "bg-emerald-400" },
  medium: { bg: "bg-amber-500/10", text: "text-amber-400", bar: "bg-amber-400" },
  hard: { bg: "bg-red-500/10", text: "text-red-400", bar: "bg-red-400" },
};

const LeetCodeCard = ({ data, onRefresh, isSyncing }: Props) => {
  const score = calculateLeetCodeScore(data);
  const totalProblems = data.totalEasy + data.totalMedium + data.totalHard;
  const solvedPercentage = totalProblems > 0 ? Math.round((data.totalSolved / totalProblems) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-gradient-card rounded-2xl border border-border p-6 shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10">
            <Code2 className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">LeetCode Analysis</h3>
            <p className="text-xs text-muted-foreground">@{data.username}</p>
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
            href={`https://leetcode.com/${data.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-amber-400 transition-colors"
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
              stroke="url(#leetcode-gradient)"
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
              <linearGradient id="leetcode-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ef4444" />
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
              <Target className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Solved</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.totalSolved}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Trophy className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Ranking</span>
            </div>
            <span className="text-lg font-bold text-foreground">
              {data.ranking > 0 ? `#${data.ranking.toLocaleString()}` : "N/A"}
            </span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <TrendingUp className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Accept%</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.acceptanceRate}%</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Flame className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Streak</span>
            </div>
            <span className="text-lg font-bold text-foreground">{data.streak || "–"}</span>
          </div>
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="mb-5">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Difficulty Breakdown
        </h4>
        <div className="space-y-3">
          {[
            { label: "Easy", solved: data.easySolved, total: data.totalEasy, config: difficultyColors.easy },
            { label: "Medium", solved: data.mediumSolved, total: data.totalMedium, config: difficultyColors.medium },
            { label: "Hard", solved: data.hardSolved, total: data.totalHard, config: difficultyColors.hard },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-sm font-medium ${item.config.text}`}>{item.label}</span>
                <span className="text-xs font-mono text-muted-foreground">
                  {item.solved} / {item.total}
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${item.config.bar}`}
                  initial={{ width: 0 }}
                  animate={{
                    width: `${item.total > 0 ? (item.solved / item.total) * 100 : 0}%`,
                  }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skill Tags */}
      {data.skillStats.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Problem Categories
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.skillStats.slice(0, 8).map((skill) => (
              <span
                key={skill.tagName}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/5 border border-amber-500/10 text-xs text-amber-300"
              >
                {skill.tagName}
                <span className="font-mono text-amber-500 font-bold">{skill.problemsSolved}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recent Submissions */}
      {data.recentSubmissions.length > 0 && (
        <div className="mt-5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Recent Submissions
          </h4>
          <div className="space-y-2">
            {data.recentSubmissions.slice(0, 4).map((sub, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 rounded-lg border border-border/50"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${sub.statusDisplay === "Accepted" ? "bg-emerald-400" : "bg-red-400"}`} />
                  <span className="text-sm text-foreground truncate max-w-[180px]">{sub.title}</span>
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">{sub.lang}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LeetCodeCard;
