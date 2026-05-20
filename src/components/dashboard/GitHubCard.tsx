import { motion } from "framer-motion";
import { Github, Star, GitFork, Users, BookOpen, ExternalLink, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GitHubAnalysis } from "@/types/profile";

interface Props {
  data: GitHubAnalysis;
  onRefresh?: () => void;
  isSyncing?: boolean;
}

const GitHubCard = ({ data, onRefresh, isSyncing }: Props) => {
  const { profile, repos, topLanguages, totalStars, totalForks, contributionScore, accountAge, recentActivity } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-gradient-card rounded-2xl border border-border p-6 shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/10">
            <Github className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">GitHub Analysis</h3>
            <p className="text-xs text-muted-foreground">@{profile.login}</p>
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
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Score Ring */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="url(#github-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 34}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
              animate={{
                strokeDashoffset: 2 * Math.PI * 34 * (1 - contributionScore / 100),
              }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="github-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(187, 92%, 55%)" />
                <stop offset="100%" stopColor="hsl(210, 100%, 60%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-black font-mono text-foreground">{contributionScore}</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <BookOpen className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Repos</span>
            </div>
            <span className="text-lg font-bold text-foreground">{profile.public_repos}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Star className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Stars</span>
            </div>
            <span className="text-lg font-bold text-foreground">{totalStars}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <GitFork className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Forks</span>
            </div>
            <span className="text-lg font-bold text-foreground">{totalForks}</span>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Users className="h-3.5 w-3.5" />
              <span className="text-[10px] uppercase tracking-wider">Followers</span>
            </div>
            <span className="text-lg font-bold text-foreground">{profile.followers}</span>
          </div>
        </div>
      </div>

      {/* Top Languages */}
      <div className="mb-5">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Top Languages
        </h4>
        <div className="space-y-2.5">
          {topLanguages.slice(0, 5).map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: lang.color }}
              />
              <span className="text-sm text-foreground flex-1">{lang.name}</span>
              <div className="w-28 h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: lang.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${lang.percentage}%` }}
                  transition={{ delay: 0.5 + i * 0.06, duration: 0.6 }}
                />
              </div>
              <span className="text-xs font-mono text-muted-foreground w-8 text-right">
                {lang.percentage}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Meta Info */}
      <div className="flex items-center gap-4 pt-4 border-t border-border">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Age:</span>
          <span className="text-xs font-semibold text-foreground">{accountAge}</span>
        </div>
        <div className="h-3 w-px bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Active (30d):</span>
          <span className="text-xs font-semibold text-foreground">{recentActivity} repos</span>
        </div>
      </div>

      {/* Top Repos */}
      {repos.length > 0 && (
        <div className="mt-5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Top Repositories
          </h4>
          <div className="space-y-2">
            {repos
              .sort((a, b) => b.stargazers_count - a.stargazers_count)
              .slice(0, 3)
              .map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {repo.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      {repo.language && (
                        <span className="text-[10px] text-muted-foreground">
                          {repo.language}
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Star className="h-3 w-3" />
                        <span className="text-[10px]">{repo.stargazers_count}</span>
                      </div>
                    </div>
                  </div>
                  {repo.description && (
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {repo.description}
                    </p>
                  )}
                </a>
              ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GitHubCard;
