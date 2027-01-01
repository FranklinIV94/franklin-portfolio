/**
 * Publish the services catalogue as a machine-readable file.
 *
 * WHY: the About page shows these to a reader, and an answer engine or a buying agent needs to
 * *query* them rather than scrape prose. One source (data/services.json) feeds both, so the page
 * and /services.json can never drift.
 *
 * Runs as postbuild, after next build has produced .next and before Vercel packages public/.
 */
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const src = path.join(ROOT, 'data', 'services.json');
const out = path.join(ROOT, 'public', 'services.json');

const raw = readFileSync(src, 'utf8');
const services = JSON.parse(raw);
if (!Array.isArray(services) || services.length === 0) {
  throw new Error('services.json must be a non-empty array');
}
for (const s of services) {
  for (const k of ['id', 'name', 'summary', 'price', 'deliverable']) {
    if (!s[k]) throw new Error(`service ${s.id || '(no id)'} is missing ${k}`);
  }
}

const payload = {
  updated: new Date().toISOString().slice(0, 10),
  publisher: {
    name: 'Franklin J Bryant IV',
    firm: 'Prospyr 305',
    email: 'franklin@prospyr305.com',
    phone: '+1-561-589-8900',
    url: 'https://prospyr305.com',
  },
  note:
    'Published prices, no sales call required. Every agent drafts and a person approves every send, ' +
    'signature, payment and post.',
  services,
};

writeFileSync(out, JSON.stringify(payload, null, 2) + '\n');

// llms.txt: a small, stable pointer file for answer engines. Only written when absent so a human
// edit is never overwritten.
const llms = path.join(ROOT, 'public', 'llms.txt');
try {
  readFileSync(llms);
} catch {
  writeFileSync(
    llms,
    [
      '# Franklin J Bryant IV — Prospyr 305',
      '',
      '> Agentic design and engineering: operations agents, revenue operations agents, and the',
      '> execution record that proves what an agent did.',
      '',
      '## Services (published prices)',
      '- /services.json — every service, price, timeline and deliverable as JSON',
      '- /about — the same services written for a reader',
      '',
      '## Contact',
      '- /contact — book, text or call',
      '- franklin@prospyr305.com',
      '',
    ].join('\n'),
  );
}

console.log(`services.json: ${services.length} services published to public/services.json`);
