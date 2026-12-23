export const GITHUB_STATUS_JSON_URL =
  'https://raw.githubusercontent.com/tbdavid2019/github-status/main/generated/stats.json';
export const GITHUB_STATUS_REPO_URL = 'https://github.com/tbdavid2019/github-status';

export function summarizeGithubStatus(raw, syncedAt, syncStatus = 'ok') {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const languages = Array.isArray(raw.languages)
    ? raw.languages.slice(0, 5).map((lang) => ({
        name: String(lang.name || ''),
        percent: Number(Number(lang.percent || 0).toFixed(1)),
      })).filter((lang) => lang.name && lang.percent > 0)
    : [];

  const topRepos = Array.isArray(raw.topRepos)
    ? raw.topRepos.slice(0, 5).map((repo) => ({
        name: String(repo.name || ''),
        url: String(repo.url || ''),
        stars: Number(repo.stars || 0),
        language: repo.language ? String(repo.language) : null,
      })).filter((repo) => repo.name && repo.url)
    : [];

  return {
    generatedAt: raw.generatedAt || null,
    syncedAt,
    syncStatus,
    profileUrl: raw.owner?.profileUrl || 'https://github.com/tbdavid2019',
    statusRepoUrl: GITHUB_STATUS_REPO_URL,
    publicRepos: Number(raw.owner?.publicRepos ?? raw.repositoryPolicy?.selectedRepoCount ?? 0),
    stars: Number(raw.totals?.stars ?? 0),
    forks: Number(raw.totals?.forks ?? 0),
    contributions: raw.contributions
      ? {
          year: Number(raw.contributions.year || new Date().getUTCFullYear()),
          total: Number(raw.contributions.totalContributions || 0),
          commits: Number(raw.contributions.commits || 0),
        }
      : null,
    topLanguages: languages,
    topRepos,
  };
}

export async function fetchGithubStatusJson({
  fetchImpl = globalThis.fetch,
  timeoutMs = 10_000,
  url = GITHUB_STATUS_JSON_URL,
} = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res || !res.ok) {
      throw new Error(`github-status stats.json HTTP ${res?.status || 'unknown'}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
