'use client';

/**
 * /contact — the one page that books the call (merged 2026-12-31).
 *
 * WHY THE MERGE: /book and /contact were two forms doing the same job — same /api/intake/lead
 * contract, same portal lead, two different sets of copy and fields. Franklin: "Book and Contact
 * should be the same page unless there is some benefit I am unaware of them being separate."
 * There was no benefit: two URLs splitting the same funnel, two forms to maintain, and /book's
 * "What isn't finished?" answer was collected into React state and never sent anywhere.
 *
 * So: /book's offer (the 15-minute promise, the three things you leave with) now sits on /contact,
 * /book 308s here, and the free-text answer is finally submitted — as `message`, which the route
 * forwards to the portal lead as `additionalNotes`.
 *
 * The intake contract is unchanged: POST /api/intake/lead, camelCase
 * firstName / lastName / email (+ optional phone, company, message) → { redirect } or { error }.
 * Field names stay non-standard so browser autofill cannot pour one client's details into another's
 * enquiry. Do not "fix" them.
 */

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ContactActions } from '@/components/ContactActions';
import { CONTACT } from '@/lib/site';

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [fields, setFields] = useState({
    fname: '',
    lname: '',
    eaddr: '',
    phoneline: '',
    orgname: '',
  });
  const [what, setWhat] = useState('');
  // Spam gate inputs: a field no human can see, and how long the visitor took to fill the form.
  const [hp, setHp] = useState('');
  const mountedAt = useRef(Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/intake/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.fname,
          lastName: fields.lname,
          email: fields.eaddr,
          phone: fields.phoneline,
          company: fields.orgname,
          message: what,
          company_website: hp,
          elapsedMs: Date.now() - mountedAt.current,
        }),
      });

      const data = await res.json();

      if (res.ok && data.redirect) {
        window.location.href = data.redirect;
        return;
      }
      if (res.ok && data.success) {
        setSent(data.message || 'Thanks — we have your details.');
        setSubmitting(false);
        return;
      }
      alert(data.error || 'Something went wrong. Please try again.');
      setSubmitting(false);
    } catch {
      alert('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const input =
    'w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder:text-muted/60 focus:outline-none focus:border-accent/60 transition-colors';

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.05fr_.95fr]">
        {/* Left: the offer */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            Fifteen minutes
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl leading-[1.04] mt-4">
            Bring the thing that isn&apos;t finished<span className="text-accent">.</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed mt-6 max-w-lg">
            You describe the work that keeps not getting done. You leave with the acceptance test we
            would write for it — the sentence that decides when it is finished. No deck, no discovery
            call, no follow-up sequence.
          </p>

          <ul className="mt-10 space-y-4">
            {[
              [
                'You talk, I take notes in your words',
                'The test is written in the language of the person who has to live with the result.',
              ],
              [
                'You leave with the test, whether or not we work together',
                'It is yours. Run it against anyone, including your current team.',
              ],
              [
                'If it is a fit, the next step is scoped, not sold',
                'A written scope with the acceptance criteria above it, priced per milestone.',
              ],
            ].map(([title, body]) => (
              <li key={title} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <div>
                  <div className="font-semibold text-white">{title}</div>
                  <div className="mt-1 text-sm leading-relaxed text-muted">{body}</div>
                </div>
              </li>
            ))}
          </ul>

          {/* Faster than the form: two one-tap paths. Book scrolls to the fields. */}
          <div className="mt-12 border-t border-border pt-8">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Would rather not type it out
            </div>
            <ContactActions variant="alternatives" bookTarget="#request" />
            <p className="mt-4 text-xs text-muted">
              Or write to{' '}
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent"
              >
                {CONTACT.email}
              </a>
              . Every enquiry reaches me directly, and I answer it myself.
            </p>
          </div>

          {/* The old /book page closed with "Not ready to talk? The free assessment", linked to
              /contact — a self-link promising a product the site does not have. Carried onto the
              merged page it would have pointed at itself. Removed rather than repeated; say the word
              and the assessment becomes a real page. */}
        </motion.div>

        {/* Right: the request */}
        <motion.div
          id="request"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-border bg-surface/40 p-6 md:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-white">Request the time</h2>
          <p className="mt-1 text-sm text-muted">Five fields. You pick a slot on the next screen.</p>

          {sent && (
            <div className="mt-6 rounded-xl border border-accent/40 bg-accent/[0.06] p-5">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-accent">
                Message received
              </div>
              <p className="text-sm text-white">{sent}</p>
              <p className="mt-2 text-xs text-muted">
                If it is urgent, call{' '}
                <a href={CONTACT.phoneHref} className="text-accent">
                  {CONTACT.phone}
                </a>
                .
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-xs text-muted">First name *</label>
                <input
                  type="text"
                  name="fname"
                  autoComplete="off"
                  required
                  value={fields.fname}
                  onChange={handleChange}
                  placeholder="First name"
                  className={input}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs text-muted">Last name *</label>
                <input
                  type="text"
                  name="lname"
                  autoComplete="off"
                  required
                  value={fields.lname}
                  onChange={handleChange}
                  placeholder="Last name"
                  className={input}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs text-muted">Email *</label>
              <input
                type="email"
                name="eaddr"
                autoComplete="off"
                required
                value={fields.eaddr}
                onChange={handleChange}
                placeholder="Email"
                className={input}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-muted">Phone (optional)</label>
              <input
                type="tel"
                name="phoneline"
                autoComplete="off"
                value={fields.phoneline}
                onChange={handleChange}
                placeholder="Phone (optional)"
                className={input}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-muted">Company (optional)</label>
              <input
                type="text"
                name="orgname"
                autoComplete="off"
                value={fields.orgname}
                onChange={handleChange}
                placeholder="Company (optional)"
                className={input}
              />
            </div>

            {/* Honeypot: off-screen, unlabelled, untabbable, and hidden from screen readers. A
                person never sees it; the bots that fill every input do. */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
              <label htmlFor="company_website">Company website</label>
              <input
                id="company_website"
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-muted">
                What isn&apos;t finished? (optional, one line)
              </label>
              <input
                type="text"
                name="what"
                autoComplete="off"
                value={what}
                onChange={(e) => setWhat(e.target.value)}
                placeholder="What isn't finished? (optional, one line)"
                className={input}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-accent px-6 py-3.5 font-semibold text-canvas transition-colors hover:bg-accent/90 disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Book 15 minutes'}
            </button>
            <p className="text-center text-[11px] leading-relaxed text-muted">
              Your details go to my intake system and nowhere else. No newsletter, no sequence. If we
              are not a fit, I will say so on the call.
            </p>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
