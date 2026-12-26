'use client';

import { useRef, useState } from 'react';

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

export function AskClient() {
  const [question, setQuestion] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const areaRef = useRef<HTMLTextAreaElement>(null);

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
      setState({ kind: 'error', text: 'Could not reach the server. Try again, or email franklin@prospyr305.com.' });
    }
  }

  const busy = state.kind === 'loading';

  return (
    <div className="mt-10">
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
          className="w-full resize-none rounded-xl border border-border bg-[#101014] px-4 py-3 text-base leading-relaxed text-white placeholder:text-gray-600 focus:border-accent focus:outline-none disabled:opacity-60"
        />
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-gray-600">{question.length}/600</span>
          <button
            type="submit"
            disabled={busy || question.trim().length < 3}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? 'Thinking…' : 'Ask'}
          </button>
        </div>
      </form>

      {state.kind === 'idle' && (
        <div className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-600">Or try one of these</p>
          <div className="mt-3 flex flex-col gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setQuestion(ex);
                  areaRef.current?.focus();
                }}
                className="rounded-lg border border-border px-3 py-2 text-left text-sm text-gray-400 transition-colors hover:border-accent hover:text-gray-200"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {state.kind === 'loading' && (
        <div className="mt-8 space-y-2" aria-live="polite">
          <div className="h-3 w-4/5 animate-pulse rounded bg-[#1a1a20]" />
          <div className="h-3 w-3/5 animate-pulse rounded bg-[#1a1a20]" />
        </div>
      )}

      {state.kind === 'answer' && (
        <div className="mt-8 rounded-xl border border-border bg-[#101014] p-5" aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-600">Answered from the catalog</p>
          <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-gray-200">{state.text}</p>
          <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4">
            <a
              href="/book"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-[#0a0a0f] hover:opacity-90"
            >
              Book 15 minutes
            </a>
            <a
              href="https://prospyr305.com/services"
              className="rounded-lg border border-border px-4 py-2 text-sm text-gray-300 hover:border-accent"
            >
              Read the full catalog
            </a>
          </div>
        </div>
      )}

      {state.kind === 'error' && (
        <div className="mt-8 rounded-xl border border-red-900/60 bg-red-950/20 p-5" aria-live="polite">
          <p className="text-sm leading-relaxed text-red-200">{state.text}</p>
        </div>
      )}
    </div>
  );
}
