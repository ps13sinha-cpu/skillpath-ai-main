import type { GitHubProfile, GitHubRepo, GitHubAnalysis, GitHubLanguageStats } from "@/types/profile";

const GITHUB_API = "https://api.github.com";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Scala: "#c22d40",
  R: "#198CE7",
  Lua: "#000080",
};

export async function fetchGitHubProfile(username: string): Promise<GitHubProfile> {
  const res = await fetch(`${GITHUB_API}/users/${username}`);
  if (!res.ok) throw new Error(`GitHub user "${username}" not found`);
  return res.json();
}

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated&type=owner`
  );
  if (!res.ok) throw new Error("Failed to fetch GitHub repos");
  return res.json();
}

function calculateLanguageStats(repos: GitHubRepo[]): GitHubLanguageStats {
  const langCount: GitHubLanguageStats = {};
  repos.forEach((repo) => {
    if (repo.language) {
      langCount[repo.language] = (langCount[repo.language] || 0) + 1;
    }
  });
  return langCount;
}

function getTopLanguages(
  langStats: GitHubLanguageStats
): { name: string; percentage: number; color: string }[] {
  const total = Object.values(langStats).reduce((a, b) => a + b, 0);
  if (total === 0) return [];

  return Object.entries(langStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)
    .map(([name, count]) => ({
      name,
      percentage: Math.round((count / total) * 100),
      color: LANGUAGE_COLORS[name] || "#8b8b8b",
    }));
}

function calculateAccountAge(createdAt: string): string {
  const created = new Date(createdAt);
  const now = new Date();
  const years = now.getFullYear() - created.getFullYear();
  const months = now.getMonth() - created.getMonth();
  const totalMonths = years * 12 + months;

  if (totalMonths < 12) return `${totalMonths} months`;
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;
  return m > 0 ? `${y}y ${m}m` : `${y} years`;
}

function calculateContributionScore(profile: GitHubProfile, repos: GitHubRepo[]): number {
  const repoScore = Math.min(repos.length * 3, 30);
  const starScore = Math.min(
    repos.reduce((sum, r) => sum + r.stargazers_count, 0) * 2,
    25
  );
  const forkScore = Math.min(
    repos.reduce((sum, r) => sum + r.forks_count, 0) * 3,
    15
  );
  const followerScore = Math.min(profile.followers * 1.5, 15);

  // Recent activity bonus
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentRepos = repos.filter(
    (r) => new Date(r.updated_at) > thirtyDaysAgo
  ).length;
  const activityScore = Math.min(recentRepos * 3, 15);

  return Math.min(
    Math.round(repoScore + starScore + forkScore + followerScore + activityScore),
    100
  );
}

export async function analyzeGitHub(username: string): Promise<GitHubAnalysis> {
  const [profile, repos] = await Promise.all([
    fetchGitHubProfile(username),
    fetchGitHubRepos(username),
  ]);

  const languages = calculateLanguageStats(repos);
  const topLanguages = getTopLanguages(languages);
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
  const contributionScore = calculateContributionScore(profile, repos);
  const accountAge = calculateAccountAge(profile.created_at);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentActivity = repos.filter(
    (r) => new Date(r.updated_at) > thirtyDaysAgo
  ).length;

  return {
    profile,
    repos,
    languages,
    totalStars,
    totalForks,
    topLanguages,
    contributionScore,
    accountAge,
    recentActivity,
  };
}
