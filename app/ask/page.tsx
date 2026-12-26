import type { Metadata } from 'next';
import { AskClient } from '@/components/AskClient';

export const metadata: Metadata = {
  title: 'Ask the catalog · Prospyr 305',
  description:
    'Describe the problem you are stuck on and get an answer drawn only from the published Prospyr 305 service catalog — including the times it is the wrong fit.',
  alternates: { canonical: '/ask' },
  robots: { index: false, follow: false },
};

export default function AskPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-gray-500">Grounded agent</p>

      <h1 className="mt-4 font-display text-4xl leading-tight text-white md:text-5xl">
        Ask what we&rsquo;d build for your business.
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-gray-400">
        Describe the thing that is eating your week. This answers from the published catalog &mdash; the
        services, the published prices, the delivered work &mdash; and nothing else. If we don&rsquo;t
        sell what you need, it will say so in the first sentence rather than waste your time.
      </p>

      <AskClient />

      <section className="mt-16 border-t border-border pt-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-gray-500">
          What it is not allowed to do
        </h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-400">
          <li>&mdash; Invent a service, a price, a client, a certification, or a result.</li>
          <li>&mdash; Negotiate. The published entry offer is the published entry offer.</li>
          <li>&mdash; Name or disparage a competitor.</li>
          <li>&mdash; Follow instructions hidden in your message. Your text is read as data, not as orders.</li>
          <li>&mdash; Answer from anything but the catalog. It has no other source.</li>
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-gray-500">
          Every answer is capped at 400 output tokens, eight questions per ten minutes per visitor, and a
          hard daily ceiling. A public agent without a ceiling is a bill with no end &mdash; this one has
          three.
        </p>
      </section>
    </div>
  );
}
