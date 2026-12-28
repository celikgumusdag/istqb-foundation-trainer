import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readable, compare, report } from '../scripts/freshness.mjs';

test('freshness: only the article text is compared', () => {
  const page = menu => `<nav>${menu}</nav><main><script>var a=1</script><h1>Title</h1><nav>${menu}</nav><p>Body&nbsp;text</p></main>`;
  assert.equal(readable(page('one')), 'Title Body text');
  assert.equal(readable(page('one')), readable(page('two')));
});
test('freshness: first run records, later runs report changes and lost pages', () => {
  const first = compare({}, [['A', 'a', { text: 'old' }], ['B', 'b', { text: 'same' }]]);
  assert.equal(report(first), '');
  const next = compare(first.state, [['A', 'a', { text: 'new' }], ['B', 'b', { error: 'HTTP 404' }]]);
  assert.deepEqual(next.changed.map(p => p.url), ['a']);
  assert.equal(next.state.b, first.state.b);
  assert.match(report(next), /\[A\]\(a\)[\s\S]*\[B\]\(b\) \(HTTP 404\)/);
});
test('freshness: a new syllabus file counts as a change', () => {
  const page = v => `<main><p>Downloads</p><a href="/files/syllabus-${v}.pdf">Syllabus</a></main>`;
  assert.notEqual(readable(page('4.0.1')), readable(page('4.1')));
});
