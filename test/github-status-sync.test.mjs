import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeGithubStatus } from '../scripts/github-status-sync.mjs';

test('summarizeGithubStatus extracts public repos, stars, contributions, and top languages', () => {
  const summary = summarizeGithubStatus(
    {
      generatedAt: '2026-12-22T23:17:40.043Z',
      owner: {
        profileUrl: 'https://github.com/tbdavid2019',
        publicRepos: 163,
      },
      totals: {
        stars: 252,
        forks: 60,
      },
      contributions: {
        year: 2026,
        totalContributions: 5836,
        commits: 4712,
      },
      languages: [
        { name: 'JavaScript', percent: 40.774 },
        { name: 'TypeScript', percent: 36.853 },
      ],
      topRepos: [
        { name: 'ai-hedge-fund-API', url: 'https://github.com/tbdavid2019/ai-hedge-fund-API', stars: 64, language: 'Python' },
      ],
    },
    '2026-12-23T00:00:00.000Z',
    'ok',
  );

  assert.equal(summary.publicRepos, 163);
  assert.equal(summary.stars, 252);
  assert.equal(summary.contributions.year, 2026);
  assert.equal(summary.contributions.total, 5836);
  assert.deepEqual(summary.topLanguages, [
    { name: 'JavaScript', percent: 40.8 },
    { name: 'TypeScript', percent: 36.9 },
  ]);
  assert.equal(summary.topRepos.length, 1);
  assert.equal(summary.syncStatus, 'ok');
});
