import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SUITE_SWITCHER_APPS } from '../lib/suite-apps.ts';

test('SuiteSwitcherCapsule includes all 7 core 888 Suite apps plus live david888.com services', () => {
  const coreUrls = [
    'https://wiki.david888.com',
    'https://keep.david888.com',
    'https://ssh.david888.com',
    'https://tool.david888.com',
    'https://2fa.david888.com',
    'https://passwd.david888.com',
    'https://box.david888.com',
  ];

  const suiteEntries = SUITE_SWITCHER_APPS.filter((item) => item.group === 'suite');
  assert.deepEqual(
    suiteEntries.map((item) => item.url),
    coreUrls,
  );

  const serviceEntries = SUITE_SWITCHER_APPS.filter((item) => item.group === 'services');
  assert.ok(serviceEntries.length >= 10);
  assert.ok(SUITE_SWITCHER_APPS.every((item) => item.url.startsWith('https://')));
});

test('SuiteSwitcherCapsule mounts at bottom-left above BottomConciergeDock without colliding with it', () => {
  const capsuleSource = fs.readFileSync(new URL('../components/SuiteSwitcherCapsule.tsx', import.meta.url), 'utf8');
  const appSource = fs.readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');

  assert.match(capsuleSource, /id="suite-switcher-root"/);
  assert.match(capsuleSource, /id="suite-switcher-trigger"/);
  assert.match(capsuleSource, /⊞/);
  assert.match(capsuleSource, /bottom-\[calc\(5\.75rem\+env\(safe-area-inset-bottom\)\)\]/);
  assert.match(capsuleSource, /left-4/);
  assert.match(appSource, /<SuiteSwitcherCapsule\s+locale=\{locale\}\s+isHidden=\{contactOpen\}\s*\/>/);
});
