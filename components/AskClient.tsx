'use client';

import { useEffect, useRef, useState } from 'react';

type State =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'answer'; text: string }
  | { kind: 'error'; text: string };

const EXAMPLES = [
  'We chase signatures on every contract by email and lose two days each time.',
  'Our bookkeeper reconciles three bank accounts by hand every month.',
  'I have an AI chatbot that hallucinates prices at customers.',
];

/** Answers arrive with catalog URLs in them; a plain text node makes those dead. */
function renderWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
      >
        {part.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
      </a>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function AskClient() {
  const [question, setQuestion] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // The answer lands below the fold on a laptop, so a visitor can ask a question and see nothing.
  // Bring the result into view once it exists, rather than trusting them to scroll.
  useEffect(() => {
    if (state.kind === 'answer' || state.kind === 'error') {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [state]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = question.trim();
    if (q.length < 3) {
      areaRef.current?.focus();
      return;
    }
    setState({ kind: 'loading' });
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState({ kind: 'error', text: data?.error || 'That did not work.' });
        return;
      }
      setState({ kind: 'answer', text: data.answer });
    } catch {
      setState({
        kind: 'error',
        text: 'Could not reach the server. Try again, or email franklin@prospyr305.com.',
      });
    }
  }

  const busy = state.kind === 'loading';

  return (
    <div className="mt-7">
      <form onSubmit={submit}>
        <label htmlFor="ask" className="sr-only">
          What are you stuck on?
        </label>
        <textarea
          id="ask"
          ref={areaRef}
          value={question}
          onChange={(e) => setQuestion(e.target.value.slice(0, 600))}
          rows={3}
          disabled={busy}
          placeholder="The problem, in your own words. One or two sentences is enough."
          className="w-full resize-none rounded-2xl border border-border bg-surface px-5 py-4 text-base leading-relaxed text-white placeholder:text-muted/60 focus:border-accent focus:outline-none disabled:opacity-60"
        />
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-muted/60">{question.length}/600</span>
          <button
            type="submit"
            disabled={busy || question.trim().length < 3}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? 'Reading the catalog…' : 'Ask'}
          </button>
        </div>
      </form>

      {state.kind === 'idle' && (
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted/60">Or try one of these</p>
          <div className="mt-3 flex flex-col gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setQuestion(ex);
                  areaRef.current?.focus();
                }}
                className="rounded-xl border border-border px-4 py-2.5 text-left text-sm text-muted transition-colors hover:border-accent/50 hover:text-white"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      <div ref={resultRef}>
        {state.kind === 'loading' && (
          <div className="mt-7 space-y-2" aria-live="polite">
            <div className="h-3 w-4/5 animate-pulse rounded bg-border" />
            <div className="h-3 w-3/5 animate-pulse rounded bg-border" />
          </div>
        )}

        {state.kind === 'answer' && (
          <div className="mt-7 rounded-2xl border border-border bg-surface p-6" aria-live="polite">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Answered from the published catalog
            </p>
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-white">
              {renderWithLinks(state.text)}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-dashed border-border pt-5">
              <a
                href="/contact"
                className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                Book 15 minutes
              </a>
              <a
                href="https://prospyr305.com/services"
                className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent/50"
              >
                Full catalog →
              </a>
            </div>
          </div>
        )}

        {state.kind === 'error' && (
          <div className="mt-7 rounded-2xl border border-red-900/60 bg-red-950/20 p-5" aria-live="polite">
            <p className="text-sm leading-relaxed text-red-200">{state.text}</p>
          </div>
        )}
      </div>
    </div>
  );
}
