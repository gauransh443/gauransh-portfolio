import { useEffect, useState } from "react";

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
}

export interface GitHubProfileState {
  publicRepos: number;
  bio: string;
  repos: GitHubRepoSummary[];
  isLive: boolean;
}

const FALLBACK_STATE: GitHubProfileState = {
  publicRepos: 13,
  bio: "Learning Cybersecurity and AI/ML | Building in C, C++ & Linux",
  repos: [
    {
      name: "30days-c-programming-challenge",
      description: "Daily C programming challenge solutions including GRIDWATCH and SEATSMART.",
      html_url: "https://github.com/gauransh443/30days-c-programming-challenge",
      language: "C",
      fork: false,
    },
    {
      name: "wateranamoly",
      description: "Community Water-Borne Illness & Outbreak Early Warning hackathon project.",
      html_url: "https://github.com/gauransh443/wateranamoly",
      language: "HTML",
      fork: true,
    },
    {
      name: "crewAI",
      description: "Forked & contributed pull requests and issues to CrewAI.",
      html_url: "https://github.com/gauransh443/crewAI",
      language: "Python",
      fork: true,
    },
    {
      name: "atf",
      description: "Libraries to write tests in C, C++ and shell.",
      html_url: "https://github.com/gauransh443/atf",
      language: "C",
      fork: true,
    },
  ],
  isLive: false,
};

export function useGitHubProfile(username: string): GitHubProfileState {
  const [profile, setProfile] = useState<GitHubProfileState>(FALLBACK_STATE);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userJson = await userRes.json();
        const reposJson = await reposRes.json();

        if (!cancelled && Array.isArray(reposJson)) {
          setProfile({
            publicRepos:
              typeof userJson.public_repos === "number"
                ? userJson.public_repos
                : FALLBACK_STATE.publicRepos,
            bio: typeof userJson.bio === "string" && userJson.bio ? userJson.bio : FALLBACK_STATE.bio,
            repos: reposJson.slice(0, 6).map((r: GitHubRepoSummary) => ({
              name: r.name,
              description: r.description,
              html_url: r.html_url,
              language: r.language,
              fork: r.fork,
            })),
            isLive: true,
          });
        }
      } catch {
        // Keep verified fallback silently
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return profile;
}
