import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('the service worker keeps every file of the app', () => {
  const listed = [...readFileSync('app/sw.js', 'utf8').matchAll(/^ {2}'([^']+)',$/gm)].map(m => m[1]).filter(f => f !== './').sort();
  const files = readdirSync('app', { recursive: true, withFileTypes: true }).filter(f => f.isFile())
    .map(f => `${f.parentPath ?? f.path}/${f.name}`.replaceAll('\\', '/').slice(4)).filter(f => f !== 'sw.js').sort();
  assert.deepEqual(listed, files);
});
