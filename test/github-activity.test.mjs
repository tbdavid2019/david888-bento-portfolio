import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createStaleGithubActivityPayload,
  parseGithubAtomFeed,
} from '../scripts/github-activity.mjs';

test('filters the portfolio repository from the GitHub activity feed', () => {
  const feed = `<feed>
    <entry>
      <title>tbdavid2019 pushed david888-bento-portfolio</title>
      <link rel="alternate" href="https://github.com/tbdavid2019/david888-bento-portfolio/compare/a...b" />
      <updated>2026-07-14T01:00:00Z</updated>
      <summary>Website update</summary>
    </entry>
    <entry>
      <title>tbdavid2019 pushed another-project</title>
      <link rel="alternate" href="https://github.com/tbdavid2019/another-project/compare/c...d" />
      <updated>2026-07-14T00:00:00Z</updated>
      <summary>Feature update</summary>
    </entry>
  </feed>`;

  const entries = parseGithubAtomFeed(feed);

  assert.equal(entries.length, 1);
  assert.equal(entries[0].title, 'tbdavid2019 pushed another-project');
});

test('preserves the last successful entries when a sync becomes stale', () => {
  const stale = createStaleGithubActivityPayload({
    entries: [{ title: 'Existing activity', url: 'https://github.com/example', updated: '2026-07-13' }],
    lastSyncedAt: '2026-07-13T01:00:00Z',
  });

  assert.equal(stale.syncStatus, 'stale');
  assert.equal(stale.lastSyncedAt, '2026-07-13T01:00:00Z');
  assert.equal(stale.entries[0].title, 'Existing activity');
});

test('deduplicates repeated pushes to the same repository and strips boilerplate prefix', () => {
  const feed = `<feed>
    <entry>
      <title>tbdavid2019 pushed 888keep</title>
      <link rel="alternate" href="https://github.com/tbdavid2019/888keep/compare/a...b" />
      <updated>2026-12-22T12:12:11Z</updated>
      <summary>tbdavid2019 pushed to main in tbdavid2019/888keep · December 22, 2026 12:12 1 commit to main d96a78e perf: GPU-composite note morph</summary>
    </entry>
    <entry>
      <title>tbdavid2019 pushed 888keep</title>
      <link rel="alternate" href="https://github.com/tbdavid2019/888keep/compare/c...d" />
      <updated>2026-12-21T10:57:02Z</updated>
      <summary>tbdavid2019 pushed to main in tbdavid2019/888keep · December 21, 2026 10:57 1 commit to main e3a655b fix: older commit</summary>
    </entry>
    <entry>
      <title>tbdavid2019 pushed fe-3d-xmastree</title>
      <link rel="alternate" href="https://github.com/tbdavid2019/fe-3d-xmastree/compare/e...f" />
      <updated>2026-12-22T13:04:25Z</updated>
      <summary>tbdavid2019 pushed to main in tbdavid2019/fe-3d-xmastree · December 22, 2026 13:04 1 commit to main e4cedbd fix: camera permission</summary>
    </entry>
  </feed>`;

  const entries = parseGithubAtomFeed(feed);

  assert.equal(entries.length, 2);
  assert.equal(entries[0].title, 'tbdavid2019 pushed 888keep');
  assert.equal(entries[0].summary, 'perf: GPU-composite note morph');
  assert.equal(entries[1].title, 'tbdavid2019 pushed fe-3d-xmastree');
  assert.equal(entries[1].summary, 'fix: camera permission');
});

