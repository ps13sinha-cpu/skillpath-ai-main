import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Github,
  Linkedin,
  Code2,
  Mail,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Step = "login" | "link-accounts";

const Login = () => {
  const navigate = useNavigate();
  const { login, connectAccount, isSyncing } = useAuth();
  const { toast } = useToast();

  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [showSeparateAccounts, setShowSeparateAccounts] = useState(false);

  // Account linking state
  const [githubUsername, setGithubUsername] = useState("");
  const [leetcodeUsername, setLeetcodeUsername] = useState("");
  const [linkedinUsername, setLinkedinUsername] = useState("");
  const [connectedPlatforms, setConnectedPlatforms] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleGoogleLogin = () => {
    // Simulate Google OAuth
    const mockEmail = "user@gmail.com";
    const mockName = "Piyush";
    const mockAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${mockName}`;

    login(mockEmail, mockName, mockAvatar);
    setEmail(mockEmail);
    setName(mockName);
    setStep("link-accounts");

    toast({
      title: "✅ Signed in successfully",
      description: `Welcome, ${mockName}!`,
    });
  };

  const handleEmailLogin = () => {
    if (!email.trim() || !name.trim()) {
      toast({
        title: "Missing info",
        description: "Please enter both email and name",
        variant: "destructive",
      });
      return;
    }

    const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;
    login(email, name, avatar);
    setStep("link-accounts");

    toast({
      title: "✅ Account created",
      description: `Welcome, ${name}!`,
    });
  };

  const handleConnectPlatform = async (platform: "github" | "leetcode" | "linkedin") => {
    const usernameMap = {
      github: githubUsername,
      leetcode: leetcodeUsername,
      linkedin: linkedinUsername,
    };

    const username = usernameMap[platform];
    if (!username.trim()) {
      setErrors((prev) => ({ ...prev, [platform]: "Please enter a username" }));
      return;
    }

    setErrors((prev) => ({ ...prev, [platform]: "" }));

    try {
      await connectAccount(platform, username.trim());
      setConnectedPlatforms((prev) => ({ ...prev, [platform]: true }));
      toast({
        title: `✅ ${platform.charAt(0).toUpperCase() + platform.slice(1)} connected`,
        description: `Successfully fetched data for @${username}`,
      });
    } catch (err: any) {
      setErrors((prev) => ({
        ...prev,
        [platform]: err.message || "Failed to connect",
      }));
      toast({
        title: "Connection failed",
        description: err.message || "Could not fetch data",
        variant: "destructive",
      });
    }
  };

  const handleContinueToDashboard = () => {
    navigate("/dashboard");
  };

  const hasAnyConnection = Object.values(connectedPlatforms).some(Boolean);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.15)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[150px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-[200px] animate-pulse-glow" style={{ animationDelay: "0.8s" }} />

      <div className="relative z-10 w-full max-w-lg mx-auto px-6">
        <AnimatePresence mode="wait">
          {step === "login" ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo */}
              <div className="text-center mb-10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
                    <span className="text-foreground">Skill</span>
                    <span className="text-gradient-primary">Path</span>
                    <span className="text-foreground"> AI</span>
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Connect your accounts. Get your career intelligence.
                  </p>
                </motion.div>
              </div>

              {/* Login Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-card rounded-2xl border border-border p-8 shadow-card backdrop-blur-sm"
              >
                <h2 className="text-xl font-bold text-foreground mb-2">Welcome back</h2>
                <p className="text-sm text-muted-foreground mb-8">
                  Sign in to analyze your developer profile
                </p>

                {/* Google Sign In */}
                <Button
                  onClick={handleGoogleLogin}
                  className="w-full h-12 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-xl border border-gray-200 shadow-sm transition-all hover:shadow-md mb-4"
                >
                  <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">or</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Email form */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="login-name" className="text-sm text-muted-foreground mb-1.5 block">
                      Full Name
                    </Label>
                    <Input
                      id="login-name"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 bg-background/50 border-border rounded-xl focus:ring-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-email" className="text-sm text-muted-foreground mb-1.5 block">
                      Email Address
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 bg-background/50 border-border rounded-xl focus:ring-primary"
                    />
                  </div>
                  <Button
                    onClick={handleEmailLogin}
                    className="w-full h-11 bg-gradient-primary text-primary-foreground font-semibold rounded-xl shadow-glow hover:opacity-90 transition-opacity"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Continue with Email
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>

                <p className="text-[11px] text-muted-foreground text-center mt-6 leading-relaxed">
                  By signing in, you agree to our Terms of Service
                  and Privacy Policy
                </p>
              </motion.div>

              {/* Platform icons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-center gap-8 mt-8 text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-primary/60" />
                  <span className="text-xs">GitHub</span>
                </div>
                <div className="h-3 w-px bg-border" />
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-primary/60" />
                  <span className="text-xs">LeetCode</span>
                </div>
                <div className="h-3 w-px bg-border" />
                <div className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-primary/60" />
                  <span className="text-xs">LinkedIn</span>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="link-accounts"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              {/* Link accounts header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4"
                >
                  <Sparkles className="h-8 w-8 text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Connect Your Accounts
                </h2>
                <p className="text-sm text-muted-foreground">
                  Link your developer profiles to get a complete analysis
                </p>
              </div>

              {/* Account linking cards */}
              <div className="space-y-4">
                {/* GitHub */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className={`bg-gradient-card rounded-xl border p-5 shadow-card transition-all ${
                    connectedPlatforms.github
                      ? "border-success/40"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-white/10">
                      <Github className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-foreground">GitHub</h3>
                      <p className="text-xs text-muted-foreground">Repos, languages, contributions</p>
                    </div>
                    {connectedPlatforms.github && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                  {!connectedPlatforms.github && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="GitHub username"
                        value={githubUsername}
                        onChange={(e) => setGithubUsername(e.target.value)}
                        className="h-9 bg-background/50 border-border rounded-lg text-sm"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleConnectPlatform("github")}
                        disabled={isSyncing.github}
                        className="bg-gradient-primary text-primary-foreground font-medium rounded-lg px-4 h-9 shrink-0"
                      >
                        {isSyncing.github ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Connect"
                        )}
                      </Button>
                    </div>
                  )}
                  {errors.github && (
                    <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.github}
                    </p>
                  )}
                </motion.div>

                {/* LeetCode */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`bg-gradient-card rounded-xl border p-5 shadow-card transition-all ${
                    connectedPlatforms.leetcode
                      ? "border-success/40"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-amber-500/10">
                      <Code2 className="h-5 w-5 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-foreground">LeetCode</h3>
                      <p className="text-xs text-muted-foreground">Problems solved, ranking, skills</p>
                    </div>
                    {connectedPlatforms.leetcode && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                  {!connectedPlatforms.leetcode && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="LeetCode username"
                        value={leetcodeUsername}
                        onChange={(e) => setLeetcodeUsername(e.target.value)}
                        className="h-9 bg-background/50 border-border rounded-lg text-sm"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleConnectPlatform("leetcode")}
                        disabled={isSyncing.leetcode}
                        className="bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg px-4 h-9 shrink-0"
                      >
                        {isSyncing.leetcode ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Connect"
                        )}
                      </Button>
                    </div>
                  )}
                  {errors.leetcode && (
                    <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.leetcode}
                    </p>
                  )}
                </motion.div>

                {/* LinkedIn */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`bg-gradient-card rounded-xl border p-5 shadow-card transition-all ${
                    connectedPlatforms.linkedin
                      ? "border-success/40"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-blue-500/10">
                      <Linkedin className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-foreground">LinkedIn</h3>
                      <p className="text-xs text-muted-foreground">Experience, skills, network</p>
                    </div>
                    {connectedPlatforms.linkedin && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                  {!connectedPlatforms.linkedin && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="LinkedIn username (from URL)"
                        value={linkedinUsername}
                        onChange={(e) => setLinkedinUsername(e.target.value)}
                        className="h-9 bg-background/50 border-border rounded-lg text-sm"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleConnectPlatform("linkedin")}
                        disabled={isSyncing.linkedin}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-4 h-9 shrink-0"
                      >
                        {isSyncing.linkedin ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Connect"
                        )}
                      </Button>
                    </div>
                  )}
                  {errors.linkedin && (
                    <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.linkedin}
                    </p>
                  )}
                </motion.div>
              </div>

              {/* Continue / Skip */}
              <div className="mt-6 space-y-3">
                <Button
                  onClick={handleContinueToDashboard}
                  className="w-full h-11 bg-gradient-primary text-primary-foreground font-semibold rounded-xl shadow-glow hover:opacity-90 transition-opacity"
                >
                  {hasAnyConnection
                    ? "Continue to Dashboard"
                    : "Skip for now"}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>

                {!hasAnyConnection && (
                  <p className="text-[11px] text-muted-foreground text-center">
                    You can connect accounts later from Settings
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Login;
