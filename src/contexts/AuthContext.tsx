import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { UserProfile, AuthState, ConnectedAccount, GitHubAnalysis, LeetCodeProfile, LinkedInProfile } from "@/types/profile";
import { analyzeGitHub } from "@/services/github";
import { fetchLeetCodeProfile } from "@/services/leetcode";
import { fetchLinkedInProfile } from "@/services/linkedin";

interface AuthContextType extends AuthState {
  login: (email: string, name: string, avatar: string) => void;
  logout: () => void;
  connectAccount: (platform: "github" | "leetcode" | "linkedin", username: string) => Promise<void>;
  disconnectAccount: (platform: "github" | "leetcode" | "linkedin") => void;
  refreshPlatformData: (platform: "github" | "leetcode" | "linkedin") => Promise<void>;
  isSyncing: Record<string, boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "skillpath_user";

function loadUserFromStorage(): UserProfile | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveUserToStorage(user: UserProfile | null) {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const storedUser = loadUserFromStorage();
  const [user, setUser] = useState<UserProfile | null>(storedUser);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState<Record<string, boolean>>({});

  const updateUser = useCallback((updater: (prev: UserProfile) => UserProfile) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = updater(prev);
      saveUserToStorage(updated);
      return updated;
    });
  }, []);

  const login = useCallback((email: string, name: string, avatar: string) => {
    const newUser: UserProfile = {
      email,
      name,
      avatar,
      connectedAccounts: [],
    };
    setUser(newUser);
    saveUserToStorage(newUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    saveUserToStorage(null);
  }, []);

  const connectAccount = useCallback(
    async (platform: "github" | "leetcode" | "linkedin", username: string) => {
      setIsSyncing((prev) => ({ ...prev, [platform]: true }));

      try {
        let githubData: GitHubAnalysis | undefined;
        let leetcodeData: LeetCodeProfile | undefined;
        let linkedinData: LinkedInProfile | undefined;

        switch (platform) {
          case "github":
            githubData = await analyzeGitHub(username);
            break;
          case "leetcode":
            leetcodeData = await fetchLeetCodeProfile(username);
            break;
          case "linkedin":
            linkedinData = await fetchLinkedInProfile(username);
            break;
        }

        updateUser((prev) => {
          const existingAccounts = prev.connectedAccounts.filter(
            (a) => a.platform !== platform
          );
          const newAccount: ConnectedAccount = {
            platform,
            username,
            connected: true,
            lastSynced: new Date().toISOString(),
          };

          return {
            ...prev,
            connectedAccounts: [...existingAccounts, newAccount],
            ...(githubData && { github: githubData }),
            ...(leetcodeData && { leetcode: leetcodeData }),
            ...(linkedinData && { linkedin: linkedinData }),
          };
        });
      } catch (error) {
        throw error;
      } finally {
        setIsSyncing((prev) => ({ ...prev, [platform]: false }));
      }
    },
    [updateUser]
  );

  const disconnectAccount = useCallback(
    (platform: "github" | "leetcode" | "linkedin") => {
      updateUser((prev) => ({
        ...prev,
        connectedAccounts: prev.connectedAccounts.filter(
          (a) => a.platform !== platform
        ),
        ...(platform === "github" && { github: undefined }),
        ...(platform === "leetcode" && { leetcode: undefined }),
        ...(platform === "linkedin" && { linkedin: undefined }),
      }));
    },
    [updateUser]
  );

  const refreshPlatformData = useCallback(
    async (platform: "github" | "leetcode" | "linkedin") => {
      const account = user?.connectedAccounts.find(
        (a) => a.platform === platform
      );
      if (!account) return;
      await connectAccount(platform, account.username);
    },
    [user, connectAccount]
  );

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        user,
        isLoading,
        login,
        logout,
        connectAccount,
        disconnectAccount,
        refreshPlatformData,
        isSyncing,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
