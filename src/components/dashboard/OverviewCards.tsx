import { motion } from "framer-motion";
import { Github, Code2, Linkedin, TrendingUp, Zap, Shield } from "lucide-react";
import type { UserProfile } from "@/types/profile";
import { calculateLeetCodeScore } from "@/services/leetcode";
import { calculateLinkedInScore } from "@/services/linkedin";

interface Props {
  user: UserProfile;
}

const OverviewCards = ({ user }: Props) => {
  const githubScore = user.github?.contributionScore ?? 0;
  const leetcodeScore = user.leetcode ? calculateLeetCodeScore(user.leetcode) : 0;
  const linkedinScore = user.linkedin ? calculateLinkedInScore(user.linkedin) : 0;

  const connectedCount = user.connectedAccounts.filter((a) => a.connected).length;
  const overallScore = connectedCount > 0
    ? Math.round(
        (githubScore + leetcodeScore + linkedinScore) / connectedCount
      )
    : 0;

  // Determine all unique skills from all platforms
  const allSkills = new Set<string>();
  user.github?.topLanguages.forEach((l) => allSkills.add(l.name));
  user.leetcode?.skillStats.forEach((s) => allSkills.add(s.tagName));
  user.linkedin?.skills.forEach((s) => allSkills.add(s.name));

  const cards = [
    {
      title: "Overall Score",
      value: `${overallScore}`,
      suffix: "/100",
      icon: Zap,
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-primary/10",
      textColor: "text-primary",
      description: `Based on ${connectedCount} platform${connectedCount !== 1 ? "s" : ""}`,
    },
    {
      title: "GitHub",
      value: user.github ? `${githubScore}` : "—",
      suffix: user.github ? "/100" : "",
      icon: Github,
      color: "from-gray-400 to-gray-200",
      bgColor: "bg-white/10",
      textColor: "text-foreground",
      description: user.github
        ? `${user.github.profile.public_repos} repos · ${user.github.totalStars} stars`
        : "Not connected",
    },
    {
      title: "LeetCode",
      value: user.leetcode ? `${leetcodeScore}` : "—",
      suffix: user.leetcode ? "/100" : "",
      icon: Code2,
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-500/10",
      textColor: "text-amber-400",
      description: user.leetcode
        ? `${user.leetcode.totalSolved} solved · ${user.leetcode.acceptanceRate}% rate`
        : "Not connected",
    },
    {
      title: "LinkedIn",
      value: user.linkedin ? `${linkedinScore}` : "—",
      suffix: user.linkedin ? "/100" : "",
      icon: Linkedin,
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-400",
      description: user.linkedin
        ? `${user.linkedin.connections}+ connections · ${user.linkedin.skills.length} skills`
        : "Not connected",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="bg-gradient-card rounded-xl border border-border p-5 shadow-card glow-border group hover:border-primary/20 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <Icon className={`h-4 w-4 ${card.textColor}`} />
              </div>
              {card.value !== "—" && (
                <div className={`text-3xl font-black font-mono ${card.textColor}`}>
                  {card.value}
                  <span className="text-sm font-normal text-muted-foreground">{card.suffix}</span>
                </div>
              )}
              {card.value === "—" && (
                <span className="text-lg text-muted-foreground/50 font-mono">—</span>
              )}
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">{card.title}</h3>
            <p className="text-[11px] text-muted-foreground/70 mt-1">{card.description}</p>

            {/* Animated bottom bar */}
            {card.value !== "—" && (
              <div className="mt-3 h-1 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${card.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${card.value}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

export default OverviewCards;
