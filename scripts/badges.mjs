#!/usr/bin/env node
/**
 * Draws the README badges, so they depend on no outside badge service.
 *
 *   node scripts/badges.mjs                 version badges, into docs/badges/
 *   node scripts/badges.mjs status <folder> CI and Deploy, from their last runs on main
 *
 * The version badges are redrawn with every new version. The Badges workflow
 * redraws the status badges and keeps them on the `badges` branch.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Widths of Verdana's characters at 10px. The image fixes the width of its text to match. */
const REGULAR = {
  'ASV': 6.84,
  'B': 6.86,
  'C': 6.98,
  'D': 7.71,
  'E': 6.32,
  'F': 5.75,
  'G': 7.75,
  'H': 7.51,
  'I': 4.21,
  'J': 4.55,
  'K': 6.93,
  'L': 5.57,
  'M': 8.43,
  'N': 7.48,
  'OQ': 7.87,
  'P': 6.03,
  'R': 6.95,
  'T': 6.16,
  'U': 7.32,
  'W': 9.89,
  'XZ': 6.85,
  'Y': 6.15,
  '0123456789': 6.36,
  ' ': 3.52,
  '.': 3.64,
  '^~': 8.18,
  '-': 4.54,
};
const BOLD = {
  'A': 7.76,
  'B': 7.62,
  'C': 7.24,
  'D': 8.3,
  'E': 6.83,
  'F': 6.5,
  'G': 8.11,
  'H': 8.37,
  'I': 5.46,
  'J': 5.55,
  'K': 7.71,
  'L': 6.37,
  'M': 9.48,
  'N': 8.47,
  'OQ': 8.5,
  'P': 7.33,
  'R': 7.82,
  'S': 7.1,
  'T': 6.82,
  'U': 8.12,
  'VX': 7.64,
  'W': 11.28,
  'Y': 7.37,
  'Z': 6.92,
  '0123456789': 7.11,
  ' ': 3.42,
  '.': 3.61,
  '^~': 8.67,
  '-': 4.8,
};
const LETTER_SPACING = 1.25;
const PADDING = 12;
const LOGO = { x: 9, size: 14, textStart: 29 };

/** 24 x 24 outlines from Simple Icons (CC0). */
const LOGOS = {
  githubActions:
    'M10.984 13.836a.5.5 0 0 1-.353-.146l-.745-.743a.5.5 0 1 1 .706-.708l.392.391 1.181-1.18a.5.5 0 0 1 .708.707l-1.535 1.533a.504.504 0 0 1-.354.146zm9.353-.147l1.534-1.532a.5.5 0 0 0-.707-.707l-1.181 1.18-.392-.391a.5.5 0 1 0-.706.708l.746.743a.497.497 0 0 0 .706-.001zM4.527 7.452l2.557-1.585A1 1 0 0 0 7.09 4.17L4.533 2.56A1 1 0 0 0 3 3.406v3.196a1.001 1.001 0 0 0 1.527.85zm2.03-2.436L4 6.602V3.406l2.557 1.61zM24 12.5c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3h-2.08a3.503 3.503 0 0 1-3.46 3 3.502 3.502 0 0 1-3.46-3h-.558c-.972 0-1.85-.399-2.482-1.042V17c0 1.654 1.346 3 3 3h.04c.244-1.693 1.7-3 3.46-3 1.93 0 3.5 1.57 3.5 3.5S13.43 24 11.5 24a3.502 3.502 0 0 1-3.46-3H8c-2.206 0-4-1.794-4-4V9.899A5.008 5.008 0 0 1 0 5c0-2.757 2.243-5 5-5s5 2.243 5 5a5.005 5.005 0 0 1-4.952 4.998A2.482 2.482 0 0 0 7.482 12h.558c.244-1.693 1.7-3 3.46-3a3.502 3.502 0 0 1 3.46 3h2.08a3.503 3.503 0 0 1 3.46-3c1.93 0 3.5 1.57 3.5 3.5zm-15 8c0 1.378 1.122 2.5 2.5 2.5s2.5-1.122 2.5-2.5-1.122-2.5-2.5-2.5S9 19.122 9 20.5zM5 9c2.206 0 4-1.794 4-4S7.206 1 5 1 1 2.794 1 5s1.794 4 4 4zm9 3.5c0-1.378-1.122-2.5-2.5-2.5S9 11.122 9 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm9 0c0-1.378-1.122-2.5-2.5-2.5S18 11.122 18 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm-13 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm2 0a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm12 0c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3.002c-.007.001-.013.005-.021.005l-.506.017h-.017a.5.5 0 0 1-.016-.999l.506-.017c.018-.002.035.006.052.007A3.503 3.503 0 0 1 20.5 17c1.93 0 3.5 1.57 3.5 3.5zm-1 0c0-1.378-1.122-2.5-2.5-2.5S18 19.122 18 20.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5z',
};

function textWidth(text, widths) {
  let width = 0;
  for (const character of text) {
    const group = Object.keys(widths).find((characters) => characters.includes(character));
    if (!group) throw new Error(`No width known for "${character}"`);
    width += widths[group];
  }
  return Math.trunc(width) + text.length * LETTER_SPACING;
}

function drawText(text, start, width, weight = '') {
  const middle = (start + width / 2) * 10;
  return `<text transform="scale(.1)" x="${middle}" y="175" textLength="${width * 10}"${weight}>${text}</text>`;
}

/** A flat badge in capitals: an optional grey label with a logo, then a coloured message. */
export function badge({ label = '', message, color, logo }) {
  const [left, right] = [label.toUpperCase(), message.toUpperCase()];
  const labelStart = logo ? LOGO.textStart : PADDING;
  const labelWidth = left && textWidth(left, REGULAR);
  const split = left ? labelStart + labelWidth + PADDING : 0;
  const messageWidth = textWidth(right, BOLD);
  const total = split + messageWidth + PADDING * 2;
  const title = left ? `${left}: ${right}` : right;
  const icon = logo
    ? `<path fill="#fff" transform="translate(${LOGO.x} 7) scale(${LOGO.size / 24})" d="${logo}"/>`
    : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="28" role="img" aria-label="${title}">`,
    `<title>${title}</title>`,
    '<g shape-rendering="crispEdges">',
    left ? `<rect width="${split}" height="28" fill="#555"/>` : '',
    `<rect x="${split}" width="${total - split}" height="28" fill="${color}"/></g>`,
    icon,
    '<g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif"',
    ' text-rendering="geometricPrecision" font-size="100">',
    left ? drawText(left, labelStart, labelWidth) : '',
    drawText(right, split + PADDING, messageWidth, ' font-weight="bold"'),
    '</g></svg>\n',
  ].join('');
}

function write(folder, badges) {
  mkdirSync(folder, { recursive: true });
  for (const [name, look] of Object.entries(badges)) {
    writeFileSync(join(folder, `${name}.svg`), badge(look));
  }
}

/** The badges that only change with package.json, the syllabus and the questions. */
export async function writeVersionBadges() {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
  const { QUESTIONS } = await import('../app/js/data/questions.js');
  write(join('docs', 'badges'), {
    version: { label: 'Version', message: `v${version}`, color: '#f59e0b' },
    'version-notes': { message: 'Version notes', color: '#8b5bd1' },
    syllabus: { label: 'CTFL syllabus', message: 'v4.0.1', color: '#24419a' },
    questions: { label: 'Questions', message: String(QUESTIONS.length), color: '#0b5a46' },
  });
}

/** Whether the last finished run of a workflow on main succeeded. Skipped and cancelled runs say nothing. */
async function lastRunPassed(workflow) {
  const { GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
  const response = await fetch(
    `${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/actions/workflows/${workflow}/runs?branch=main&status=completed&per_page=50`,
    { headers: { Authorization: `Bearer ${GITHUB_TOKEN}` } },
  );
  if (!response.ok) throw new Error(`${workflow}: GitHub answered ${response.status}`);
  const { workflow_runs: runs } = await response.json();
  const last = runs.find(
    ({ event, conclusion }) =>
      event !== 'pull_request' && !['skipped', 'cancelled', 'neutral'].includes(conclusion),
  );
  return last?.conclusion === 'success';
}

export function statusBadge(label, passed) {
  return {
    label,
    message: passed ? 'passing' : 'failing',
    color: passed ? '#4b0' : '#dd4343',
    logo: LOGOS.githubActions,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [what, folder] = process.argv.slice(2);
  if (what === 'status') {
    write(folder, {
      ci: statusBadge('CI', await lastRunPassed('test.yml')),
      deploy: statusBadge('Deploy', await lastRunPassed('deploy.yml')),
    });
  } else {
    await writeVersionBadges();
  }
}
