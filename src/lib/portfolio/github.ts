/**
 * GitHub data fetcher with in-memory cache + graceful fallback.
 * Falls back to the curated portfolio data when rate-limited or offline,
 * so the portfolio always renders even when the GitHub API is unavailable.
 */

import { profile, projects } from "./data";

export type GitHubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  location: string | null;
  company: string | null;
  blog: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
};

export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  topics: string[];
  visibility: string;
  archived: boolean;
  default_branch: string;
};

export type GitHubLanguageStat = {
  language: string;
  bytes: number;
  percentage: number;
};

export type GitHubData = {
  user: {
    login: string;
    name: string;
    bio: string;
    avatarUrl: string;
    htmlUrl: string;
    location: string;
    company: string | null;
    blog: string | null;
    publicRepos: number;
    publicGists: number;
    followers: number;
    following: number;
    createdAt: string;
  };
  repos: {
    name: string;
    fullName: string;
    description: string | null;
    htmlUrl: string;
    homepage: string | null;
    language: string | null;
    stars: number;
    forks: number;
    openIssues: number;
    updatedAt: string;
    topics: string[];
    fork: boolean;
    archived: boolean;
  }[];
  languages: GitHubLanguageStat[];
  totalStars: number;
  totalForks: number;
  source: "api" | "fallback";
  fetchedAt: string;
};

const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes
let cache: { data: GitHubData; at: number } | null = null;

const GITHUB_USER = "Vaskoor";

async function fetchJson(url: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: unknown }> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "bhaskar-portfolio/1.0",
        ...(init?.headers || {}),
      },
      next: { revalidate: 900 },
    });
    if (!res.ok) {
      return { ok: false, status: res.status, data: null };
    }
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: null };
  }
}

function computeLanguageStats(repos: GitHubRepo[]): GitHubLanguageStat[] {
  const totals = new Map<string, number>();
  // Lightweight estimate: weight by repo size × primary language (cheap, no extra requests)
  for (const r of repos) {
    if (!r.language || r.fork) continue;
    const weight = Math.max(r.size, 1);
    totals.set(r.language, (totals.get(r.language) ?? 0) + weight);
  }
  const total = Array.from(totals.values()).reduce((a, b) => a + b, 0) || 1;
  return Array.from(totals.entries())
    .map(([language, bytes]) => ({
      language,
      bytes,
      percentage: Math.round((bytes / total) * 1000) / 10,
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 8);
}

function buildFallback(): GitHubData {
  return {
    user: {
      login: profile.username,
      name: profile.name,
      bio: "ML/AI, Next.js & React engineer. This is my official repository.",
      avatarUrl: "https://avatars.githubusercontent.com/Vaskoor",
      htmlUrl: profile.githubUrl,
      location: profile.location,
      company: null,
      blog: profile.domain,
      publicRepos: projects.length,
      publicGists: 0,
      followers: 0,
      following: 0,
      createdAt: "2022-01-01T00:00:00Z",
    },
    repos: projects.map((p) => ({
      name: p.name,
      fullName: `Vaskoor/${p.slug}`,
      description: p.tagline,
      htmlUrl: p.repoUrl,
      homepage: p.homepage ?? null,
      language: p.tags[0] === "Python" ? "Python" : "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      updatedAt: `${p.year}-06-01T00:00:00Z`,
      topics: p.tags,
      fork: false,
      archived: false,
    })),
    languages: [
      { language: "TypeScript", bytes: 1, percentage: 45 },
      { language: "Python", bytes: 1, percentage: 40 },
      { language: "JavaScript", bytes: 1, percentage: 8 },
      { language: "Go", bytes: 1, percentage: 4 },
      { language: "Rust", bytes: 1, percentage: 3 },
    ],
    totalStars: 0,
    totalForks: 0,
    source: "fallback",
    fetchedAt: new Date().toISOString(),
  };
}

export async function getGitHubData(): Promise<GitHubData> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) {
    return cache.data;
  }

  const [userRes, reposRes] = await Promise.all([
    fetchJson(`https://api.github.com/users/${GITHUB_USER}`),
    fetchJson(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner`,
    ),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    const fallback = buildFallback();
    cache = { data: fallback, at: Date.now() };
    return fallback;
  }

  const user = userRes.data as GitHubUser;
  const repos = (reposRes.data as GitHubRepo[])
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.updated_at.localeCompare(a.updated_at));

  const languages = computeLanguageStats(repos);
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

  const data: GitHubData = {
    user: {
      login: user.login,
      name: user.name ?? user.login,
      bio: user.bio ?? "",
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      location: user.location ?? "Kathmandu, Nepal",
      company: user.company,
      blog: user.blog,
      publicRepos: user.public_repos,
      publicGists: user.public_gists,
      followers: user.followers,
      following: user.following,
      createdAt: user.created_at,
    },
    repos: repos.map((r) => ({
      name: r.name,
      fullName: r.full_name,
      description: r.description,
      htmlUrl: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      openIssues: r.open_issues_count,
      updatedAt: r.updated_at,
      topics: r.topics ?? [],
      fork: r.fork,
      archived: r.archived,
    })),
    languages,
    totalStars,
    totalForks,
    source: "api",
    fetchedAt: new Date().toISOString(),
  };

  cache = { data, at: Date.now() };
  return data;
}
