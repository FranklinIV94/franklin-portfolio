/**
 * Proof for lib/intake-spam.ts. Every case below is either a real submission we received or a
 * real-shaped enquiry we must never drop. Run: npx tsx scripts/test-intake-spam.mts
 */
import { scoreSubmission, verdictLine, type IntakeSubmission } from '../lib/intake-spam';

type Case = {
  name: string;
  input: IntakeSubmission;
  expectQuarantine: boolean;
  note?: string;
};

const cases: Case[] = [
  {
    name: 'REAL SPAM 2026-12-31 07:12 (Brown Miller)',
    expectQuarantine: true,
    input: {
      firstName: 'Brown', lastName: 'Miller', email: 'jm0170283@gmail.com',
      company: 'Prospyr 305 Lead', service: 'agent-workforce', hourLocal: 3,
      message:
        "Beautiful website — but it's hidden from search results. I specialize in SEO that actually works. Want me to send you: • Best offer • Pricing • Proof of success?",
    },
  },
  {
    name: 'REAL SPAM 2026-12-31 03:54 (Shiney William)',
    expectQuarantine: true,
    input: {
      firstName: 'Shiney', lastName: 'William', email: 'digital.liamnoah@gmail.com',
      company: 'Prospyr 305 Lead', service: 'agent-workforce', hourLocal: 3,
      message:
        'Quick note — your website looks great, but I noticed it could benefit from some light SEO work to boost visibility. If it’s helpful, I can send: ✅ A mini SEO audit ✅ Suggestions for improvement ✅ My experience & sample results. Just reply "Sure", and I’ll follow up.',
    },
  },
  {
    name: 'BOT: honeypot filled',
    expectQuarantine: true,
    input: { firstName: 'a', lastName: 'b', email: 'x@y.com', honeypot: 'http://spam.example' },
  },
  {
    name: 'BOT: submitted in 900ms',
    expectQuarantine: true,
    input: { firstName: 'Test', lastName: 'User', email: 't@example.com', elapsedMs: 900, message: 'hello' },
  },
  {
    name: 'BOT: service we do not sell',
    expectQuarantine: true,
    input: { firstName: 'Ann', lastName: 'Lee', email: 'ann@acme.com', service: 'crypto-signals' },
  },
  {
    name: 'REAL LEAD: HVAC owner, wants invoice automation',
    expectQuarantine: false,
    note: 'must survive: ordinary operator, gmail address, no links, no pitch words',
    input: {
      firstName: 'Dale', lastName: 'Hutchins', email: 'dale@hutchinshvac.com',
      company: 'Hutchins Heating & Air', phone: '941-555-0142', hourLocal: 14,
      service: 'automation',
      message:
        'We run twelve trucks out of Port Charlotte. My office manager spends most of Monday retyping invoices into QuickBooks. Can you build something that does that part?',
    },
  },
  {
    name: 'REAL LEAD: asks for SEO help (the word that must NOT block)',
    expectQuarantine: false,
    note: 'the whole reason we score instead of keyword-block',
    input: {
      firstName: 'Marisol', lastName: 'Vega', email: 'marisol@vegadental.com',
      company: 'Vega Dental Group', hourLocal: 10, service: 'consulting',
      message:
        'Our site ranks for nothing and our Google Business Profile is a mess. We need help with SEO and local visibility before the new office opens.',
    },
  },
  {
    name: 'REAL LEAD: one link, short question',
    expectQuarantine: false,
    input: {
      firstName: 'Peter', lastName: 'Osei', email: 'peter@oseibuilt.com',
      company: 'Osei Built', hourLocal: 19, service: 'ai-consulting',
      message: 'Here is our site: https://oseibuilt.com — we need help quoting jobs faster. What does the assessment cost?',
    },
  },
  {
    name: 'REAL LEAD: single line, mobile, 11pm',
    expectQuarantine: false,
    input: {
      firstName: 'Ray', lastName: 'Delgado', email: 'ray.delgado@gmail.com',
      hourLocal: 23, service: 'not-specified',
      message: 'Interested. Call me tomorrow.',
    },
  },
];

let fail = 0;
for (const c of cases) {
  const v = scoreSubmission(c.input);
  const ok = v.quarantine === c.expectQuarantine;
  if (!ok) fail++;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${c.name}\n      quarantine=${v.quarantine} score=${v.score} hard=${v.hard}` +
      (v.reasons.length ? `\n      why: ${v.reasons.join('; ')}` : '')
  );
  if (c.note) console.log(`      guard: ${c.note}`);
  if (v.quarantine) console.log(`      record line: ${verdictLine(v)}`);
}

console.log(`\n${cases.length - fail}/${cases.length} cases behaved as intended`);
process.exit(fail === 0 ? 0 : 1);
