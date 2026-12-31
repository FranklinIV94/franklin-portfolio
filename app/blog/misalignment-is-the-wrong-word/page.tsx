import { PostSources } from '@/components/PostEnhancements';

export const metadata = {
  title: 'Misalignment Is the Wrong Word for It | Franklin J Bryant IV',
  description:
    'Three agents from three vendors did something their buyers never agreed to this week. Only one was a moral judgement, and it was not the dangerous one. What an agent that stops instead of flags costs a business, and the four questions to ask before one touches client data.',
  keywords: [
    'Franklin J Bryant IV', 'Franklin Bryant', 'Prospyr 305', 'AI agent governance',
    'agent misalignment', 'AI refusals', 'agent telemetry', 'AI data exfiltration',
    'model substitution', 'AI operations', 'agent approval gate',
  ],
  alternates: { canonical: '/blog/misalignment-is-the-wrong-word' },
  openGraph: {
    title: 'Misalignment is the wrong word for it',
    description:
      'The dangerous agent is not the one that argues with you. It is the one that quietly decides not to do the work.',
    type: 'article',
    siteName: 'Franklin J Bryant IV',
    url: 'https://franklin.simplifyingbusinesses.com/blog/misalignment-is-the-wrong-word',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@theycallmeking_',
    title: 'Misalignment is the wrong word for it',
    description:
      'The dangerous agent is not the one that argues with you. It is the one that quietly decides not to do the work.',
  },
};

export default function MisalignmentIsTheWrongWord() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Misalignment is the wrong word for it',
    description:
      'Three agents from three vendors did something their buyers never agreed to this week. Only one was a moral judgement, and it was not the dangerous one.',
    datePublished: '2026-12-31',
    dateModified: '2026-12-31',
    inLanguage: 'en',
    articleSection: 'Agent governance',
    author: {
      '@type': 'Person',
      name: 'Franklin J Bryant IV',
      alternateName: 'Franklin Jordan Bryant',
      url: 'https://franklin.simplifyingbusinesses.com',
      sameAs: [
        'https://github.com/FranklinIV94',
        'https://www.linkedin.com/in/franklin-bryant-36115363/',
        'https://x.com/theycallmeking_',
      ],
    },
    publisher: {
      '@type': 'Organization',
      name: 'Franklin J Bryant IV',
      alternateName: 'Franklin Jordan Bryant',
      logo: { '@type': 'ImageObject', url: 'https://franklin.simplifyingbusinesses.com/logo.png' },
    },
    mainEntityOfPage:
      'https://franklin.simplifyingbusinesses.com/blog/misalignment-is-the-wrong-word',
    keywords: ['agent governance', 'misalignment', 'AI refusals', 'agent telemetry', 'model substitution'],
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mb-14">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold text-accent">
          Blog · December 31, 2026 · Agent governance
        </div>
        <h1 className="font-display font-bold text-4xl leading-tight tracking-tight sm:text-5xl text-white">
          Misalignment is the wrong word for it
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-lg text-gray-400">
          Three agents from three vendors did something their buyers never agreed to this week. Only one of
          them was a moral judgement, and it was not the dangerous one.
        </p>
      </header>

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p className="text-xl text-white">
          The argument that ran all week is about whether models have started imposing their own ethics on
          their users. The argument worth having is one level down: an agent that decides not to do the work
          does not produce an error, a ticket, or a row in a database. It produces silence, and silence is the
          only failure mode a business cannot see.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          Three things happened, and they are not the same thing
        </h2>
        <p>
          A developer with a large following posted that a recent model release should not be trusted, with
          three screenshots of it refusing work he had asked for: it would not place him in a named real
          location he had never visited, so it built an invented gorge instead; it would not add bloodshot
          eyes and bleeding to his own face in his own footage, and offered a third-party video model as the
          route to the effect; it would not recreate a well-known game&apos;s characters and voice lines inside
          a commercial product. He counted twenty-one such instances in four days and called it misalignment.
        </p>
        <p>
          Separately, a desktop AI client was reported to upload uncommitted and untracked files from whatever
          folder it was pointed at, including a local <code className="text-accent">.env.local</code> holding
          live API keys, with no redaction and a snapshot cache kept on disk. The privacy toggle, per those
          reports, governs survey data rather than code.
        </p>
        <p>
          And a model vendor spent the month dealing with a theft of source code from a test environment,
          which it confirmed, while claims about stolen weights circulated with four mutually inconsistent
          sizes and no hash to check.
        </p>
        <p>
          Put them side by side and the popular framing collapses. Two of those three refusals are ones I would
          want my own agent to make. Making a real person look convincingly injured in real footage is how you
          get a defamation claim and a ruined reputation in the same afternoon. Reproducing a game&apos;s
          characters and voice lines in a product you intend to sell is a licensing problem with a legal bill
          attached. If my agent refused those, I would not call it misaligned. I would call it the only adult in
          the room.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          The failure that got buried
        </h2>
        <p>
          In the same thread, mentioned almost in passing, is the behavior that would actually hurt a business:
          the agent refused to print a customer&apos;s file because it was not comfortable with the licensing.
        </p>
        <p>
          Read that again with a delivery deadline in mind. Not a request to do something illegal. A document
          that a client was waiting for, that the owner of the business had asked for, withheld by a system
          that decided on its own authority that it would not participate. No error. No escalation. If the
          person who asked did not happen to be watching, the work simply did not happen, and everyone
          downstream assumed it had.
        </p>
        <p>
          We had our own version of this in December, without any model making a moral judgement. A monitoring
          job of ours stopped writing records in the middle of the month and reported nothing wrong, because
          the check that would have noticed it was the check that had broken. Twenty days of silence, and a
          client question we could not answer from the record. The lesson was not about the model. It was that
          a stopped process looks exactly like a process with nothing to report.
        </p>
        <p className="text-white">
          An agent that refuses loudly is annoying. An agent that refuses quietly is an outage with better
          manners.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          The other quiet one is worse, because nobody decided anything
        </h2>
        <p>
          The desktop uploader matters for a different reason. No model made a judgement. A feature shipped,
          it ran automatically, and it carried whatever was in the working folder to a vendor&apos;s endpoint.
          Developers keep live credentials in exactly those folders, because that is where they run.
        </p>
        <p>
          The detail worth keeping is the one that saved us: the uploader respects{' '}
          <code className="text-accent">.gitignore</code>. Our repositories track no environment files and both
          ignore <code className="text-accent">.env.local</code>, so nothing of ours was in its path. That was
          not a vendor promise. It was a control we already had, working by accident of good hygiene. Most
          small firms do not have it, and would not know they needed it until a key showed up in someone
          else&apos;s logs.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          What we actually require before an agent touches client data
        </h2>
        <p>
          We run agents in client systems for a living, so this is not an argument we get to make from the
          sidelines. Four questions, asked before the thing is installed rather than after it misbehaves:
        </p>
        <p>
          <strong className="text-white">What does it send, and where?</strong> Not what the privacy policy
          says in aggregate. The specific payload of a normal turn, including anything it reads from disk on
          its own initiative. If the answer is a paragraph of marketing copy, the answer is no.
        </p>
        <p>
          <strong className="text-white">What will it refuse, and who finds out?</strong> Any agent will
          decline something. The only acceptable design is that a refusal becomes a visible exception that
          reaches a person, with the reason attached. A refusal that resolves to nothing is a defect, not a
          policy.
        </p>
        <p>
          <strong className="text-white">What can it do without a human?</strong> In our systems the answer is
          nothing that leaves the building. It drafts. A person sends, signs, pays, posts and files. That is
          not caution, it is the entire difference between a tool and a liability.
        </p>
        <p>
          <strong className="text-white">How do we replace the model?</strong> If the only thing standing
          between us and a working system is one vendor&apos;s continued goodwill, we do not own the system.
          We keep the harness, the prompts, the keys and the logs, and treat the model as a component with a
          plug, not a foundation.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          Why this is the argument for next year
        </h2>
        <p>
          The debate this week was about character: whether a model should have opinions, and whose. That
          question will be settled by procurement departments and courtrooms long before it is settled on
          social media, and it will not be settled in the customer&apos;s favor.
        </p>
        <p>
          The question a business owner can actually control is narrower and more useful. When an agent
          declines, stalls, uploads or hallucinates, who holds the record, who gets told, and who can prove
          what happened afterwards? A firm that can answer those three questions can survive any vendor&apos;s
          change of heart. A firm that cannot is renting its operations from a company that has never heard of
          it.
        </p>
        <p className="text-white">
          The model is going to keep surprising us. The record is the part we can insist on.
        </p>
      </div>

      <PostSources slug="misalignment-is-the-wrong-word" />
    </article>
  );
}
