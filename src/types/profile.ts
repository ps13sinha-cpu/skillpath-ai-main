// ─── GitHub Types ───────────────────────────────────────────
export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

export interface GitHubLanguageStats {
  [language: string]: number;
}

export interface GitHubAnalysis {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  languages: GitHubLanguageStats;
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  contributionScore: number;
  accountAge: string;
  recentActivity: number; // repos updated in last 30 days
}

// ─── LeetCode Types ────────────────────────────────────────
export interface LeetCodeProfile {
  username: string;
  ranking: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  acceptanceRate: number;
  contributionPoints: number;
  reputation: number;
  streak: number;
  badges: string[];
  recentSubmissions: LeetCodeSubmission[];
  skillStats: LeetCodeSkillStat[];
}

export interface LeetCodeSubmission {
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
}

export interface LeetCodeSkillStat {
  tagName: string;
  problemsSolved: number;
}

// ─── LinkedIn Types ────────────────────────────────────────
export interface LinkedInProfile {
  name: string;
  headline: string;
  location: string;
  connections: number;
  profileUrl: string;
  avatar: string;
  summary: string;
  experience: LinkedInExperience[];
  education: LinkedInEducation[];
  skills: LinkedInSkill[];
  certifications: LinkedInCertification[];
}

export interface LinkedInExperience {
  title: string;
  company: string;
  duration: string;
  location: string;
  description: string;
}

export interface LinkedInEducation {
  school: string;
  degree: string;
  field: string;
  years: string;
}

export interface LinkedInSkill {
  name: string;
  endorsements: number;
}

export interface LinkedInCertification {
  name: string;
  issuer: string;
  date: string;
}

// ─── Auth & User Types ─────────────────────────────────────
export interface ConnectedAccount {
  platform: "github" | "leetcode" | "linkedin";
  username: string;
  connected: boolean;
  lastSynced?: string;
}

export interface UserProfile {
  email: string;
  name: string;
  avatar: string;
  connectedAccounts: ConnectedAccount[];
  github?: GitHubAnalysis;
  leetcode?: LeetCodeProfile;
  linkedin?: LinkedInProfile;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  isLoading: boolean;
}
