import { test } from 'node:test';
import assert from 'node:assert/strict';

import { DEFAULT_DEMO_URL, resolveDemoUrl, isDemoConfigured } from '../src/lib/demo.ts';

test('default demo url points to /demo/', () => {
  assert.equal(DEFAULT_DEMO_URL, '/demo/');
});

test('resolveDemoUrl falls back to default for empty/undefined', () => {
  assert.equal(resolveDemoUrl(undefined), '/demo/');
  assert.equal(resolveDemoUrl(null), '/demo/');
  assert.equal(resolveDemoUrl(''), '/demo/');
  assert.equal(resolveDemoUrl('   '), '/demo/');
});

test('resolveDemoUrl keeps absolute and root-relative URLs', () => {
  assert.equal(resolveDemoUrl('/demo/'), '/demo/');
  assert.equal(resolveDemoUrl('/builds/worldgen/'), '/builds/worldgen/');
  assert.equal(resolveDemoUrl('https://example.com/demo/'), 'https://example.com/demo/');
  assert.equal(resolveDemoUrl('http://localhost:8080/'), 'http://localhost:8080/');
});

test('resolveDemoUrl normalizes a bare path to root-relative', () => {
  assert.equal(resolveDemoUrl('demo'), '/demo');
});

test('isDemoConfigured is true for default and explicit values', () => {
  assert.equal(isDemoConfigured(undefined), true);
  assert.equal(isDemoConfigured('https://example.com/demo/'), true);
});
