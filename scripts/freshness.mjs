#!/usr/bin/env node
/**
 * Used by the Freshness workflow. Reads the official pages behind the questions,
 * compares their text with the previous run and writes a report when something
 * changed or disappeared.
 *
 *   node scripts/freshness.mjs <state.json> <report.md>
 *
 * It only tells which pages changed. A person decides whether a question is
 * now out of date.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const PAGES = [
  ['ISTQB Foundation Level v4.0 (syllabus and sample exams)', 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/'],
];

/** The readable text of the article, without menus, scripts and markup. */
export function readable(html) {
  const main = html.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? html;
  // A new syllabus or sample exam shows up as a new file name.
  const files = [...new Set(main.match(/[^"'\s>]+\.pdf\b/gi) ?? [])].sort();
  const text = main
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|nav|aside|form|footer|svg|button|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[#a-z0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return [text, ...files].join('\n').trim();
}

/**
 * results: [title, address, { text } or { error }]. A page seen for the first
 * time is only recorded. A page that could not be read keeps its old record.
 */
export function compare(previous, results) {
  const state = {}, changed = [], unreachable = [];
  for (const [title, url, { text, error }] of results) {
    if (error) {
      unreachable.push({ title, url, error });
      if (previous[url]) state[url] = previous[url];
      continue;
    }
    state[url] = createHash('sha256').update(text).digest('hex');
    if (previous[url] && previous[url] !== state[url]) changed.push({ title, url });
  }
  return { state, changed, unreachable };
}

export function report({ changed, unreachable }) {
  const list = (heading, items) => (items.length ? `## ${heading}\n\n${items.map(({ title, url, error }) => `- [ ] [${title}](${url})${error ? ` (${error})` : ''}`).join('\n')}\n\n` : '');
  const body = list('Changed since the last check', changed) + list('Could not be read', unreachable);
  return body && `${body}Look for a new syllabus or glossary version and compare it with the questions and notes.\n`;
}

async function read(url) {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'exam-trainer-freshness-check', 'Accept-Language': 'en-US' }, signal: AbortSignal.timeout(30000) });
    if (!response.ok) return { error: `HTTP ${response.status}` };
    const text = readable(await response.text());
    return text.length > 200 ? { text } : { error: 'no readable text' };
  } catch (error) {
    return { error: error.name };
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [stateFile, reportFile] = process.argv.slice(2);
  const previous = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : {};
  const results = [];
  for (const [title, url] of PAGES) results.push([title, url, await read(url)]);
  const outcome = compare(previous, results);
  if (outcome.unreachable.length === PAGES.length) throw new Error('No page could be read');
  writeFileSync(stateFile, `${JSON.stringify(outcome.state, null, 2)}\n`);
  writeFileSync(reportFile, report(outcome));
  console.log(`${PAGES.length} pages, ${outcome.changed.length} changed, ${outcome.unreachable.length} unreachable`);
  for (const { url, error } of outcome.unreachable) console.log(`  ${error} ${url}`);
}
