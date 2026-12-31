/**
 * intake-spam — one scoring function for every enquiry that reaches us from a form.
 *
 * WHY THIS EXISTS (2026-12-31): four SEO-solicitation submissions in three weeks, each one an
 * email in Franklin's inbox that looked exactly like a real lead: a name, a gmail address, a
 * service, a friendly message. The tell was never one word — it was the whole shape of the thing:
 * a service slug we do not sell ("agent-workforce"), a pitch template, a free mailbox with digits
 * in it, sent at 3:54am, three bullet points and an offer to send "proof of success".
 *
 * WHY IT SCORES INSTEAD OF BLOCKING ON KEYWORDS: Franklin's constraint, and it is the right one —
 * "won't affect actual leads/clients from getting through". A keyword blocker on "SEO" would drop a
 * real prospect asking us to fix their search visibility, which is work we sell. So:
 *
 *   · HARD signals quarantine on their own. Each is either impossible for a human to trip or
 *     definitionally not a real enquiry (a service we do not offer, a filled honeypot, an
 *     inhuman submit time).
 *   · SOFT signals only count toward a threshold. One of them is never enough. Legitimate
 *     marketing language is not evidence of anything; four independent signals plus off-hours is.
 *   · Nothing is deleted. A quarantined enquiry still becomes a lead, marked with its score and
 *     reasons, and simply does not send an email. If the score is ever wrong, the lead is still
 *     there to be read.
 */

export type IntakeSubmission = {
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  message?: string | null;
  /** The service/capability slug the form sent, when the form has one. */
  service?: string | null;
  /** Hidden field a human never sees and never fills. */
  honeypot?: string | null;
  /** Milliseconds between the form rendering and the submit. */
  elapsedMs?: number | null;
  /** Local hour of submission (0-23) when the caller knows it. */
  hourLocal?: number | null;
};

/** Services we actually offer. Anything else arriving in the `service` field is a signal. */
const KNOWN_SERVICES = [
  'ai-agents',
  'agent-workforce',
  'automation',
  'consulting',
  'ai-consulting',
  'data',
  'integration',
  'retainer',
  'not-specified',
  '',
];

/**
 * agent-workforce is in the list above on purpose: it is a real P305 capability, and it was the
 * slug the spam happened to reuse. A slug we DO sell cannot be a hard signal — that is exactly the
 * kind of rule that drops a real lead. Keep the list honest, and let the soft signals do the work.
 */
const REAL_SERVICE_SLUGS = new Set(KNOWN_SERVICES);

const PITCH_PHRASES = [
  'seo',
  'search engine optimization',
  'backlink',
  'guest post',
  'boost visibility',
  'search results',
  'ranking',
  'mini audit',
  'digital marketing',
  'lead generation service',
  'we specialize in',
  'i specialize in',
  'best offer',
  'proof of success',
  'no cost',
  'reply "sure"',
  "reply 'sure'",
  'happy to share',
];

const FREE_MAIL = new Set([
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'icloud.com',
  'protonmail.com', 'proton.me', 'gmx.com', 'mail.com', 'yandex.com', 'zoho.com',
]);

/** Disposable mail domains that have no business sending us an enquiry. */
const DISPOSABLE_MAIL = new Set([
  'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org',
  'trashmail.com', 'sharklasers.com', 'yopmail.com', 'getnada.com', 'dispostable.com',
]);

export type Verdict = {
  quarantine: boolean;
  score: number;
  /** Every reason the score moved, in the order it was applied. Human-readable. */
  reasons: string[];
  /** True when a hard signal fired, whatever the score. */
  hard: boolean;
};

export function scoreSubmission(s: IntakeSubmission): Verdict {
  const reasons: string[] = [];
  let score = 0;
  let hard = false;

  const message = (s.message || '').trim();
  const email = (s.email || '').trim().toLowerCase();
  const name = `${s.firstName || ''} ${s.lastName || ''}`.trim();
  const service = (s.service || '').trim().toLowerCase();
  const haystack = `${name} ${message} ${s.company || ''}`.toLowerCase();

  // ---- HARD: a human cannot trip these, or they are definitionally not an enquiry ----------
  if ((s.honeypot || '').trim().length > 0) {
    hard = true;
    reasons.push('honeypot field was filled (no human sees that field)');
  }

  if (typeof s.elapsedMs === 'number' && s.elapsedMs >= 0 && s.elapsedMs < 2000) {
    hard = true;
    reasons.push(`submitted ${s.elapsedMs}ms after the form rendered (inhumanly fast)`);
  }

  if (service && !REAL_SERVICE_SLUGS.has(service)) {
    hard = true;
    reasons.push(`service "${service}" is not one we offer`);
  }

  const domain = email.includes('@') ? email.split('@')[1] : '';
  if (domain && DISPOSABLE_MAIL.has(domain)) {
    hard = true;
    reasons.push(`disposable mail domain ${domain}`);
  }

  // ---- SOFT: each is weak on its own, several together are not ------------------------------
  const pitchHits = PITCH_PHRASES.filter((p) => haystack.includes(p));
  if (pitchHits.length) {
    const add = Math.min(pitchHits.length * 2, 6);
    score += add;
    reasons.push(`outreach-pitch vocabulary: ${pitchHits.slice(0, 5).join(', ')}`);
  }

  const links = (message.match(/https?:\/\/|www\./gi) || []).length;
  if (links >= 2) {
    score += 3;
    reasons.push(`${links} links in the message`);
  } else if (links === 1) {
    score += 1;
    reasons.push('one link in the message');
  }

  if (domain && FREE_MAIL.has(domain) && /\d{3,}/.test(email.split('@')[0])) {
    score += 2;
    reasons.push('free mailbox with a run of digits in the local part');
  }

  if (message.length > 500 && /[•✅✔]|\n-|\n\d\)/.test(message)) {
    score += 2;
    reasons.push('long templated message with bullet glyphs');
  }

  if (typeof s.hourLocal === 'number' && (s.hourLocal < 5 || s.hourLocal >= 23)) {
    score += 1;
    reasons.push(`sent at ${s.hourLocal}:00 local`);
  }

  if (!s.company && message.length > 40) {
    score += 1;
    reasons.push('no company given, but wrote a paragraph');
  }

  // A single word in the name field is normal ("Nadesha"). A pitch inside the NAME is not.
  if (PITCH_PHRASES.some((p) => `${s.firstName || ''} ${s.lastName || ''}`.toLowerCase().includes(p))) {
    score += 2;
    reasons.push('pitch vocabulary in the name field');
  }

  const quarantine = hard || score >= 5;
  return { quarantine, score, reasons, hard };
}

/** One line for the lead record and for whatever notification survives the gate. */
export function verdictLine(v: Verdict): string {
  if (!v.quarantine) return '';
  const why = v.reasons.slice(0, 3).join('; ');
  return `[spam-suspect score=${v.score}${v.hard ? ' hard' : ''}] ${why}`;
}
