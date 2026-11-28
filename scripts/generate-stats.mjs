#!/usr/bin/env node
/**
 * Generates real GitHub stat cards (dark + light SVGs) from the GitHub GraphQL API.
 * Includes private repository contributions and language totals when run with a PAT
 * that has `repo` + `read:user` scopes, WITHOUT exposing any private repo names or code.
 */

import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "Harshit-Vavaiya";
const TOKEN = process.env.STATS_TOKEN || process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error("Error: STATS_TOKEN or GITHUB_TOKEN environment variable is required.");
  process.exit(1);
}

const ASSETS_DIR = path.resolve(process.cwd(), "assets");
fs.mkdirSync(ASSETS_DIR, { recursive: true });

async function graphql(query, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "github-proof-profile-stats",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub GraphQL HTTP ${res.status}: ${text}`);
  }
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GitHub GraphQL error: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

async function fetchUserOverview(login) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        name
        createdAt
        followers { totalCount }
        contributionsCollection {
          contributionYears
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
        repositories(
          first: 100
          ownerAffiliations: OWNER
          isFork: false
          orderBy: { field: PUSHED_AT, direction: DESC }
        ) {
          totalCount
          nodes {
            isPrivate
            stargazerCount
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node {
                  name
                  color
                }
              }
            }
          }
        }
      }
    }
  `;
  const data = await graphql(query, { login });
  return data.user;
}

async function fetchYearContributions(login, year) {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;
  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;
  const data = await graphql(query, { login, from, to });
  return data.user.contributionsCollection;
}

function computeStreaks(days) {
  // days sorted ascending by date
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0;
  let running = 0;
  for (const d of sorted) {
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak (allowing today to still be 0 if yesterday had activity)
  let current = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    const d = sorted[i];
    if (d.contributionCount > 0) {
      current += 1;
    } else if (i === sorted.length - 1) {
      // Today has 0 so far — check yesterday
      continue;
    } else {
      break;
    }
  }

  const activeDays = sorted.filter((d) => d.contributionCount > 0).length;
  return { current, longest, activeDays };
}

function formatNumber(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const THEMES = {
  dark: {
    bg: "#0d1117",
    border: "#30363d",
    title: "#f0f6fc",
    accent: "#58a6ff",
    accentSoft: "#1f6feb",
    text: "#c9d1d9",
    muted: "#8b949e",
    track: "#21262d",
    badgeBg: "#161b22",
    green: "#3fb950",
  },
  light: {
    bg: "#ffffff",
    border: "#d0d7de",
    title: "#1f2328",
    accent: "#0969da",
    accentSoft: "#218bff",
    text: "#24292f",
    muted: "#656d76",
    track: "#eaeef2",
    badgeBg: "#f6f8fa",
    green: "#1a7f37",
  },
};

function renderStatsCard(stats, themeName) {
  const t = THEMES[themeName];
  const updated = new Date().toISOString().slice(0, 10);

  const rows = [
    { label: "Total Contributions (All-Time)", value: formatNumber(stats.allTimeContributions) },
    { label: "Contributions (Last 12 Months)", value: `${formatNumber(stats.lastYearContributions)} (${stats.privateShare}% private)` },
    { label: "Repositories Built", value: `${stats.totalRepos} (${stats.publicRepos} public · ${stats.privateRepos} private)` },
    { label: "Longest / Current Streak", value: `${stats.longestStreak}d / ${stats.currentStreak}d` },
    { label: "Building on GitHub Since", value: stats.sinceYear },
  ];

  const rowMarkup = rows
    .map((r, i) => {
      const y = 76 + i * 28;
      return `
    <g transform="translate(24, ${y})">
      <text x="0" y="0" fill="${t.muted}" font-size="12.5" font-weight="500">${escapeXml(r.label)}</text>
      <text x="412" y="0" fill="${t.title}" font-size="13" font-weight="600" text-anchor="end">${escapeXml(r.value)}</text>
    </g>`;
    })
    .join("");

  return `<svg width="460" height="232" viewBox="0 0 460 232" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitHub Activity Stats">
  <style>
    text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
  </style>
  <rect x="0.5" y="0.5" width="459" height="231" rx="10" fill="${t.bg}" stroke="${t.border}"/>
  <circle cx="28" cy="30" r="4.5" fill="${t.green}"/>
  <text x="42" y="34" fill="${t.title}" font-size="15" font-weight="700">Activity &amp; Proof</text>
  <text x="436" y="34" fill="${t.muted}" font-size="11" text-anchor="end">Public + Private</text>
  <line x1="24" y1="48" x2="436" y2="48" stroke="${t.border}" stroke-width="1"/>
  ${rowMarkup}
  <text x="24" y="216" fill="${t.muted}" font-size="10.5">Auto-updated via GitHub Actions · ${updated}</text>
  <text x="436" y="216" fill="${t.accent}" font-size="10.5" font-weight="600" text-anchor="end">@${escapeXml(USERNAME)}</text>
</svg>
`;
}

function renderLanguagesCard(languages, totalRepos, themeName) {
  const t = THEMES[themeName];
  const barWidth = 412;
  const barX = 24;
  const barY = 66;
  const barHeight = 10;

  let offset = 0;
  const segments = languages
    .map((lang) => {
      const w = Math.max(2, (lang.pct / 100) * barWidth);
      const seg = `<rect x="${(barX + offset).toFixed(2)}" y="${barY}" width="${w.toFixed(2)}" height="${barHeight}" fill="${lang.color}"/>`;
      offset += w;
      return seg;
    })
    .join("\n    ");

  const legendItems = languages
    .map((lang, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * 212;
      const y = 104 + row * 28;
      return `
    <g transform="translate(${x}, ${y})">
      <circle cx="5" cy="-4" r="4.5" fill="${lang.color}"/>
      <text x="16" y="0" fill="${t.text}" font-size="12.5" font-weight="600">${escapeXml(lang.name)}</text>
      <text x="196" y="0" fill="${t.muted}" font-size="12" text-anchor="end">${lang.pct.toFixed(1)}%</text>
    </g>`;
    })
    .join("");

  return `<svg width="460" height="232" viewBox="0 0 460 232" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top Languages Across Public and Private Repositories">
  <style>
    text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
  </style>
  <defs>
    <clipPath id="lang-bar-clip">
      <rect x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="5"/>
    </clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="459" height="231" rx="10" fill="${t.bg}" stroke="${t.border}"/>
  <text x="24" y="34" fill="${t.title}" font-size="15" font-weight="700">Top Languages</text>
  <text x="436" y="34" fill="${t.muted}" font-size="11" text-anchor="end">Across ${totalRepos} repos</text>
  <line x1="24" y1="48" x2="436" y2="48" stroke="${t.border}" stroke-width="1"/>
  <rect x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="5" fill="${t.track}"/>
  <g clip-path="url(#lang-bar-clip)">
    ${segments}
  </g>
  ${legendItems}
  <text x="24" y="216" fill="${t.muted}" font-size="10.5">Weighted by codebase size (public + private, non-fork)</text>
</svg>
`;
}

async function main() {
  console.log(`Fetching real GitHub stats for ${USERNAME}...`);
  const user = await fetchUserOverview(USERNAME);
  const years = user.contributionsCollection.contributionYears || [];

  let allTimeContributions = 0;
  const allDays = [];

  for (const year of years) {
    const col = await fetchYearContributions(USERNAME, year);
    allTimeContributions += col.contributionCalendar.totalContributions;
    for (const week of col.contributionCalendar.weeks) {
      for (const day of week.contributionDays) {
        allDays.push(day);
      }
    }
  }

  const lastYearCol = user.contributionsCollection;
  const lastYearContributions = lastYearCol.contributionCalendar.totalContributions;
  const privateShare =
    lastYearContributions > 0
      ? Math.round((lastYearCol.restrictedContributionsCount / lastYearContributions) * 100)
      : 0;

  const { current: currentStreak, longest: longestStreak } = computeStreaks(allDays);

  const repos = user.repositories.nodes || [];
  const privateRepos = repos.filter((r) => r.isPrivate).length;
  const publicRepos = repos.length - privateRepos;

  // Aggregate language bytes across all non-fork repos (public + private)
  const langMap = new Map();
  for (const repo of repos) {
    for (const edge of repo.languages?.edges || []) {
      const name = edge.node.name;
      const color = edge.node.color || "#8b949e";
      const prev = langMap.get(name) || { name, color, size: 0 };
      prev.size += edge.size;
      langMap.set(name, prev);
    }
  }

  const totalBytes = [...langMap.values()].reduce((sum, l) => sum + l.size, 0) || 1;
  const sortedLangs = [...langMap.values()]
    .sort((a, b) => b.size - a.size)
    .slice(0, 6)
    .map((l) => ({
      name: l.name,
      color: l.color,
      pct: (l.size / totalBytes) * 100,
    }));

  const stats = {
    allTimeContributions,
    lastYearContributions,
    privateShare,
    totalRepos: repos.length,
    publicRepos,
    privateRepos,
    currentStreak,
    longestStreak,
    sinceYear: new Date(user.createdAt).getUTCFullYear().toString(),
  };

  for (const theme of ["dark", "light"]) {
    fs.writeFileSync(
      path.join(ASSETS_DIR, `stats-${theme}.svg`),
      renderStatsCard(stats, theme),
      "utf8"
    );
    fs.writeFileSync(
      path.join(ASSETS_DIR, `languages-${theme}.svg`),
      renderLanguagesCard(sortedLangs, stats.totalRepos, theme),
      "utf8"
    );
  }

  console.log("Generated real stat cards successfully:", stats);
  console.log(
    "Top languages:",
    sortedLangs.map((l) => `${l.name} (${l.pct.toFixed(1)}%)`).join(", ")
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
