import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  LogOut,
  Settings,
  Plus,
  Github,
  Code2,
  Linkedin,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Sparkles,
  User,
  Link2,
  ChevronDown,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import OverviewCards from "@/components/dashboard/OverviewCards";
import GitHubCard from "@/components/dashboard/GitHubCard";
import LeetCodeCard from "@/components/dashboard/LeetCodeCard";
import LinkedInCard from "@/components/dashboard/LinkedInCard";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout, connectAccount, disconnectAccount, refreshPlatformData, isSyncing } = useAuth();
  const { toast } = useToast();

  const [showConnectPanel, setShowConnectPanel] = useState(false);
  const [connectUsername, setConnectUsername] = useState("");
  const [connectPlatform, setConnectPlatform] = useState<"github" | "leetcode" | "linkedin">("github");
  const [connectError, setConnectError] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const hasGithub = !!user.github;
  const hasLeetcode = !!user.leetcode;
  const hasLinkedin = !!user.linkedin;
  const hasAnyPlatform = hasGithub || hasLeetcode || hasLinkedin;

  const handleConnectNew = async () => {
    if (!connectUsername.trim()) {
      setConnectError("Please enter a username");
      return;
    }
    setConnectError("");
    try {
      await connectAccount(connectPlatform, connectUsername.trim());
      setConnectUsername("");
      setShowConnectPanel(false);
      toast({
        title: `✅ ${connectPlatform.charAt(0).toUpperCase() + connectPlatform.slice(1)} connected!`,
        description: `Data synced for @${connectUsername}`,
      });
    } catch (err: any) {
      setConnectError(err.message || "Failed to connect");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const unconnectedPlatforms = (["github", "leetcode", "linkedin"] as const).filter(
    (p) => !user.connectedAccounts.find((a) => a.platform === p)
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold">
              <span className="text-foreground">Skill</span>
              <span className="text-gradient-primary">Path</span>
              <span className="text-foreground"> AI</span>
            </h1>
            <div className="h-5 w-px bg-border hidden sm:block" />
            <span className="text-sm text-muted-foreground hidden sm:block">Dashboard</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Connect account button */}
            {unconnectedPlatforms.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowConnectPanel(!showConnectPanel)}
                className="border-border text-foreground hover:bg-secondary hidden sm:flex"
              >
                <Plus className="h-4 w-4 mr-1" />
                Connect
                <ChevronDown className={`h-3 w-3 ml-1 transition-transform ${showConnectPanel ? "rotate-180" : ""}`} />
              </Button>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate("/jobs")}
              className="border-border text-foreground hover:bg-secondary"
            >
              <Briefcase className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Jobs</span>
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate("/resume-analyzer")}
              className="border-border text-foreground hover:bg-secondary"
            >
              <Sparkles className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Resume AI</span>
            </Button>

            {/* User avatar & logout */}
            <div className="flex items-center gap-2 ml-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-border">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="h-4 w-4 text-primary" />
                )}
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleLogout}
                className="text-muted-foreground hover:text-foreground h-8 w-8 p-0"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Connect Panel (dropdown) */}
        {showConnectPanel && unconnectedPlatforms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-border bg-card/80 backdrop-blur-md"
          >
            <div className="container mx-auto px-6 py-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 max-w-lg">
                <div className="flex gap-1.5">
                  {unconnectedPlatforms.map((p) => (
                    <Button
                      key={p}
                      size="sm"
                      variant={connectPlatform === p ? "default" : "outline"}
                      onClick={() => setConnectPlatform(p)}
                      className={`h-8 text-xs ${
                        connectPlatform === p
                          ? p === "github"
                            ? "bg-white/90 text-black"
                            : p === "leetcode"
                            ? "bg-amber-500 text-white"
                            : "bg-blue-600 text-white"
                          : "border-border"
                      }`}
                    >
                      {p === "github" && <Github className="h-3 w-3 mr-1" />}
                      {p === "leetcode" && <Code2 className="h-3 w-3 mr-1" />}
                      {p === "linkedin" && <Linkedin className="h-3 w-3 mr-1" />}
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </Button>
                  ))}
                </div>
                <div className="flex gap-2 flex-1 w-full">
                  <Input
                    placeholder={`${connectPlatform} username`}
                    value={connectUsername}
                    onChange={(e) => setConnectUsername(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleConnectNew()}
                    className="h-8 bg-background/50 border-border rounded-lg text-sm"
                  />
                  <Button
                    size="sm"
                    onClick={handleConnectNew}
                    disabled={isSyncing[connectPlatform]}
                    className="bg-gradient-primary text-primary-foreground h-8 px-4 shrink-0"
                  >
                    {isSyncing[connectPlatform] ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Link2 className="h-3 w-3" />
                    )}
                  </Button>
                </div>
              </div>
              {connectError && (
                <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {connectError}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Welcome back, <span className="text-gradient-primary">{user.name}</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {hasAnyPlatform
                ? "Here's your developer profile analysis across platforms"
                : "Connect your accounts to get started with your analysis"}
            </p>
          </div>
          {user.connectedAccounts.length > 0 && (
            <div className="flex items-center gap-2">
              {user.connectedAccounts.map((acc) => (
                <div
                  key={acc.platform}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 border border-success/20 text-xs text-success"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {acc.platform}
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Overview Scores */}
        {hasAnyPlatform && <OverviewCards user={user} />}

        {/* Empty State */}
        {!hasAnyPlatform && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-card rounded-2xl border border-border p-12 shadow-card text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-6">
              <Link2 className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No accounts connected yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              Connect your GitHub, LeetCode, or LinkedIn accounts to see a comprehensive analysis of your developer profile.
            </p>
            <Button
              onClick={() => setShowConnectPanel(true)}
              className="bg-gradient-primary text-primary-foreground font-semibold px-6 rounded-xl shadow-glow hover:opacity-90 transition-opacity"
            >
              <Plus className="h-4 w-4 mr-2" />
              Connect Your First Account
            </Button>
          </motion.div>
        )}

        {/* Platform Analysis Cards */}
        {hasAnyPlatform && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {user.github && (
              <GitHubCard
                data={user.github}
                onRefresh={() => refreshPlatformData("github")}
                isSyncing={isSyncing.github}
              />
            )}
            {user.leetcode && (
              <LeetCodeCard
                data={user.leetcode}
                onRefresh={() => refreshPlatformData("leetcode")}
                isSyncing={isSyncing.leetcode}
              />
            )}
            {user.linkedin && (
              <LinkedInCard
                data={user.linkedin}
                onRefresh={() => refreshPlatformData("linkedin")}
                isSyncing={isSyncing.linkedin}
              />
            )}
          </div>
        )}

        {/* Cross-Platform Skills Analysis */}
        {hasAnyPlatform && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-card rounded-2xl border border-border p-6 shadow-card"
          >
            <h3 className="text-lg font-bold text-foreground mb-1">🔍 Cross-Platform Skill Map</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Skills detected across all connected platforms
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* GitHub Skills */}
              {user.github && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Github className="h-4 w-4 text-foreground" />
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      From GitHub
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {user.github.topLanguages.map((lang) => (
                      <span
                        key={lang.name}
                        className="px-2.5 py-1 rounded-md text-xs font-medium border"
                        style={{
                          backgroundColor: `${lang.color}15`,
                          borderColor: `${lang.color}30`,
                          color: lang.color,
                        }}
                      >
                        {lang.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* LeetCode Skills */}
              {user.leetcode && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Code2 className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      From LeetCode
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {user.leetcode.skillStats.slice(0, 6).map((skill) => (
                      <span
                        key={skill.tagName}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 border border-amber-500/20 text-amber-300"
                      >
                        {skill.tagName}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* LinkedIn Skills */}
              {user.linkedin && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Linkedin className="h-4 w-4 text-blue-400" />
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      From LinkedIn
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {user.linkedin.skills.slice(0, 6).map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-300"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* AI Insights */}
        {hasAnyPlatform && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-card rounded-2xl border border-border p-6 shadow-card"
          >
            <h3 className="text-lg font-bold text-foreground mb-1">💡 AI Insights</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Personalized recommendations based on your profile
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {user.github && user.github.contributionScore < 60 && (
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-sm font-medium text-foreground mb-1">📈 Boost GitHub Activity</p>
                  <p className="text-xs text-muted-foreground">
                    Your contribution score is {user.github.contributionScore}. Try contributing to open source projects
                    and maintaining a regular commit streak.
                  </p>
                </div>
              )}

              {user.leetcode && user.leetcode.hardSolved < 20 && (
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                  <p className="text-sm font-medium text-foreground mb-1">🎯 Tackle Hard Problems</p>
                  <p className="text-xs text-muted-foreground">
                    You've solved {user.leetcode.hardSolved} hard problems. Companies like FAANG expect 30+.
                    Focus on DP and Graph problems.
                  </p>
                </div>
              )}

              {user.linkedin && user.linkedin.connections < 500 && (
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                  <p className="text-sm font-medium text-foreground mb-1">🤝 Grow Your Network</p>
                  <p className="text-xs text-muted-foreground">
                    You have {user.linkedin.connections}+ connections. Building to 500+ increases your
                    visibility to recruiters significantly.
                  </p>
                </div>
              )}

              {user.github && user.github.topLanguages.length > 0 && (
                <div className="p-4 rounded-xl bg-success/5 border border-success/10">
                  <p className="text-sm font-medium text-foreground mb-1">✅ Strong in {user.github.topLanguages[0].name}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.github.topLanguages[0].name} is your strongest language at{" "}
                    {user.github.topLanguages[0].percentage}% of your repos. Consider deepening expertise or branching out.
                  </p>
                </div>
              )}

              {user.leetcode && user.leetcode.totalSolved > 100 && (
                <div className="p-4 rounded-xl bg-success/5 border border-success/10">
                  <p className="text-sm font-medium text-foreground mb-1">🏆 Solid Problem Solver</p>
                  <p className="text-xs text-muted-foreground">
                    {user.leetcode.totalSolved} problems solved puts you in a strong position. Focus on
                    mock interviews and system design next.
                  </p>
                </div>
              )}

              {!user.github && (
                <div className="p-4 rounded-xl bg-muted/30 border border-border">
                  <p className="text-sm font-medium text-foreground mb-1">🔗 Connect GitHub</p>
                  <p className="text-xs text-muted-foreground">
                    Add your GitHub to unlock language analysis, contribution tracking, and project insights.
                  </p>
                </div>
              )}

              {!user.leetcode && (
                <div className="p-4 rounded-xl bg-muted/30 border border-border">
                  <p className="text-sm font-medium text-foreground mb-1">🔗 Connect LeetCode</p>
                  <p className="text-xs text-muted-foreground">
                    Add your LeetCode to track problem-solving progress and algorithm proficiency.
                  </p>
                </div>
              )}

              {!user.linkedin && (
                <div className="p-4 rounded-xl bg-muted/30 border border-border">
                  <p className="text-sm font-medium text-foreground mb-1">🔗 Connect LinkedIn</p>
                  <p className="text-xs text-muted-foreground">
                    Add your LinkedIn for professional network analysis and experience insights.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
