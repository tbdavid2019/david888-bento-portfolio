import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const links = JSON.parse(fs.readFileSync(new URL('../data/bento-links.json', import.meta.url), 'utf8'));
const catalogSource = fs.readFileSync(new URL('../lib/siteCatalog.ts', import.meta.url), 'utf8');

test('searchSiteItems is exported and uses cached searchText index', () => {
  assert.match(catalogSource, /export function searchSiteItems/);
  assert.match(catalogSource, /itemSearchTextCache/);
  assert.match(catalogSource, /WeakMap/);
});

test('bento-links contains Store Pulse flagship with correct metadata', () => {
  const storePulse = links.find((item) => item.url === 'https://storepulse.david888.com/');
  assert.ok(storePulse, 'Store Pulse item exists');
  assert.equal(storePulse.tag, 'products');
  assert.equal(storePulse.flagship, true);
  assert.equal(storePulse.icon, 'store');
  assert.equal(storePulse.docLabel, 'llms.txt 規範');
  assert.equal(storePulse.docUrl, 'https://storepulse.david888.com/llms.txt');
  assert.match(storePulse.title, /Store Pulse/);
  assert.match(storePulse.description, /Cloudflare Workers/);
});

test('bento-links contains 888 Font Workbench (font.david888.com) with correct metadata', () => {
  const fontWorkbench = links.find((item) => item.url === 'https://font.david888.com/');
  assert.ok(fontWorkbench, '888 Font Workbench item exists');
  assert.equal(fontWorkbench.tag, 'products');
  assert.equal(fontWorkbench.featured, true);
  assert.equal(fontWorkbench.icon, 'type');
  assert.equal(fontWorkbench.repoUrl, 'https://github.com/tbdavid2019/OpenCCFontGenerator');
  assert.equal(fontWorkbench.docUrl, 'https://font.david888.com/docs');
  assert.match(fontWorkbench.title, /888 字體檔加工台/);
  assert.match(fontWorkbench.description, /OpenCC 1\.4\.2/);
});

test('bento-links contains WebTalk 333 (webtalk.david888.com) and 888a2a-lite (a2a.david888.com) flagships', () => {
  const webtalk = links.find((item) => item.url === 'https://webtalk.david888.com/');
  assert.ok(webtalk, 'WebTalk 333 item exists with webtalk.david888.com');
  assert.equal(webtalk.tag, 'products');
  assert.equal(webtalk.flagship, true);
  assert.equal(webtalk.repoUrl, 'https://github.com/tbdavid2019/chrome-webtalk');

  const a2a = links.find((item) => item.url === 'https://a2a.david888.com/');
  assert.ok(a2a, '888a2a-lite item exists with a2a.david888.com');
  assert.equal(a2a.tag, 'products');
  assert.equal(a2a.flagship, true);
  assert.equal(a2a.repoUrl, 'https://github.com/tbdavid2019/888a2a-lite');
});
