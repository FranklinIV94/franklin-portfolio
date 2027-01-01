import { PostTldr, PostSources } from '@/components/PostEnhancements';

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
    images: [
      {
        url: 'https://franklin.simplifyingbusinesses.com/blog/misalignment-hero.jpg',
        width: 1600,
        height: 900,
        alt: 'An empty chair facing a wall of dark server racks, one rack lit warm amber',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@theycallmeking_',
    title: 'Misalignment is the wrong word for it',
    description:
      'The dangerous agent is not the one that argues with you. It is the one that quietly decides not to do the work.',
    images: ['https://franklin.simplifyingbusinesses.com/blog/misalignment-hero.jpg'],
  },
};

const pull = 'border-l-2 border-accent bg-accent/5 pl-6 pr-4 py-4 my-10';

export default function MisalignmentIsTheWrongWord() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Misalignment is the wrong word for it',
    description:
      'Three agents from three vendors did something their buyers never agreed to this week. Only one was a moral judgement, and it was not the dangerous one.',
    image: 'https://franklin.simplifyingbusinesses.com/blog/misalignment-hero.jpg',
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

      <header className="mb-12">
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

      <figure className="mb-14 overflow-hidden rounded-2xl border border-border">
        <img
          src="/blog/misalignment-hero.jpg"
          alt="An empty chair facing a wall of dark server racks, one rack lit warm amber"
          className="w-full"
          width={1600}
          height={900}
        />
        <figcaption className="px-4 py-3 text-xs text-gray-500">
          The room decides. The chair only approves.
        </figcaption>
      </figure>

      <PostTldr slug="misalignment-is-the-wrong-word" />

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p className="text-xl text-white">
          The argument that ran all week is about whether models have started imposing their own ethics on
          their users. The argument worth having is one level down: an agent that decides not to do the work
          does not produce an error, a ticket, or a row in a database. It produces silence, and silence is the
          only failure mode a business cannot see.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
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
        <p>
          Notice what the framing does for the labs. If the story is about a model&apos;s character, the people
          who built it are the protagonists: they are the ones with a conscience, the ones protecting you from
          the other lab&apos;s model. If the story is about control, they are vendors who shipped a product
          that decides things, changed it under you without notice, and kept the logs. Character is a story
          they win. Control is a story they lose. That is why the week ran the way it ran.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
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
          And it is worth being precise about what that refusal was. It was not a judgement. It was a
          classifier doing what it was configured to do, by people who never met the customer, on a boundary
          somebody chose and nobody documented.
        </p>

        <div className={pull}>
          <p className="text-xl text-white">
            An agent that refuses loudly is annoying. An agent that refuses quietly is an outage with better
            manners.
          </p>
        </div>

        <figure className="my-10 overflow-hidden rounded-2xl border border-border">
          <img
            src="/blog/misalignment-silence.jpg"
            alt="An empty night office with one monitor still glowing on a dark terminal"
            className="w-full"
            width={1600}
            height={900}
            loading="lazy"
          />
          <figcaption className="px-4 py-3 text-xs text-gray-500">
            Nothing failed. Nothing ran. Both look identical from the outside.
          </figcaption>
        </figure>

        <p>
          We had our own version of this in December, without any model making a moral judgement. A monitoring
          job of ours stopped writing records in the middle of the month and reported nothing wrong, because
          the check that would have noticed it was the check that had broken. Twenty days of silence, and a
          client question we could not answer from the record. The lesson was not about the model. It was that
          a stopped process looks exactly like a process with nothing to report.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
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
        <p>
          And the accident has a business model behind it. A desktop client that walks your working folder and
          sends what it finds is not a rounding error in an otherwise careful product. It is a data strategy
          wearing a settings page. Every uncommitted diff, every config file, every half-finished script is
          exactly the material a lab wants for evaluation and for the next training round, and the cost of
          collecting it is borne by the customer who never agreed to the trade. The privacy toggle covers the
          survey and not the source code because the survey was never the valuable part.
        </p>
        <p>
          None of this requires malice. It requires only that the vendor&apos;s interest in your data be
          weighed more heavily than your interest in keeping it, and that the person who could have said no
          was measured on shipping.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
          What we actually require before an agent touches client data
        </h2>
        <p>
          We run agents in client systems for a living, so this is not an argument we get to make from the
          sidelines. But it should be said plainly: none of the labs will answer these four questions in
          writing today, and that silence is itself the answer. A vendor confident in its product would sign
          its name under three of them. Ask before the thing is installed, not after it misbehaves.
        </p>

        <ol className="space-y-5 list-decimal pl-6 marker:text-accent marker:font-semibold">
          <li>
            <strong className="text-white">What does it send, and where?</strong> Not what the privacy policy
            says in aggregate. The specific payload of a normal turn, including anything it reads from disk on
            its own initiative. If the answer is a paragraph of marketing copy, the answer is no.
          </li>
          <li>
            <strong className="text-white">What will it refuse, and who finds out?</strong> Any agent will
            decline something. The only acceptable design is that a refusal becomes a visible exception that
            reaches a person, with the reason attached. A refusal that resolves to nothing is a defect, not a
            policy.
          </li>
          <li>
            <strong className="text-white">What can it do without a human?</strong> In our systems the answer
            is nothing that leaves the building. It drafts. A person sends, signs, pays, posts and files. That
            is not caution, it is the entire difference between a tool and a liability.
          </li>
          <li>
            <strong className="text-white">How do we replace the model?</strong> If the only thing standing
            between us and a working system is one vendor&apos;s continued goodwill, we do not own the system.
            We keep the harness, the prompts, the keys and the logs, and treat the model as a component with a
            plug, not a foundation.
          </li>
        </ol>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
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

        <figure className="my-10 overflow-hidden rounded-2xl border border-border">
          <img
            src="/blog/misalignment-record.jpg"
            alt="An open ledger on a dark desk under a single warm lamp, a pen resting in the gutter"
            className="w-full"
            width={1600}
            height={900}
            loading="lazy"
          />
          <figcaption className="px-4 py-3 text-xs text-gray-500">
            The only part of this a firm actually owns: what was asked, what was done, and who was told.
          </figcaption>
        </figure>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
          And then the argument got a case number
        </h2>
        <p>
          On 30 December, a proposed class action was filed in the Northern District of California against{' '}
          <strong className="text-white">Anthropic</strong>, over a program called{' '}
          <strong className="text-white">Umber Finch</strong>. Anthropic does not dispute that it ran it: it says it
          used the program in Claude Desktop from 15 to 27 December to catch bulk-created fake accounts, on under ten
          per cent of personal-plan users, and that the code was, in its own words, "broader than the test required."
          It says the program did not read chats, documents or anything a person typed.
        </p>
        <p>
          What the complaint alleges is not that a machine was inspected. It is who was asked. The app checked with
          Anthropic&apos;s servers before running; <strong className="text-white">the customer was not asked, and there
          was no setting to refuse.</strong> The release notes that documented other permission changes in detail left
          this one out, and when the code was pulled on 28 December the notes did not mention that either. The
          inspection was announced afterwards, in a help-centre article, on 29 December.
        </p>
        <p>
          That is the same failure as the agent that refused to print a customer&apos;s file, running in the opposite
          direction. One agent decided <em>not</em> to act and told nobody. The other decided <em>to</em> act and asked
          the wrong party. Neither asked the person whose machine it was, and neither produced anything a human would
          have noticed. <strong className="text-white">An agent that asks its vendor for permission is not asking
          you.</strong>
        </p>
        <p>
          The remedy the complaint asks for is the same one this post keeps arriving at, and it costs nothing to
          adopt before a court orders it: <em>separate, informed permission before any inspection</em>, a record of
          what was done with it, and a way to say no. If your agent cannot show you the question, you did not consent
          to the answer.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-6">
          And it stopped being a philosophy argument this week
        </h2>
        <p>
          Everything above would be an argument about principles if owning a model were still a fantasy. It is not,
          and the proof landed the same day this post did: a team of <strong className="text-white">four people</strong>{' '}
          published a 2.66-trillion-parameter open-weight model they pretrained in roughly{' '}
          <strong className="text-white">sixty days</strong> for about{' '}
          <strong className="text-white">$7.5 million all-in</strong>. Not a research demo. Downloadable weights,
          1M-token context, and their own stated mission is that organisations should own the models they run day to
          day rather than rent them.
        </p>
        <p>
          Read that number again, because it is the whole argument in one line. Four people and a weekend of
          GPU-hours that a mid-sized firm could finance. The reason to keep renting a vendor&apos;s judgement was
          always that nobody else could build the thing. That reason is gone, and what remains is a business model,
          not a technical limit.
        </p>
        <p>
          Which is why the alternative to a vendor&apos;s opinion should be <em>your own model, your own data and your
          own record</em>, not a better vendor. The work people actually need to do with these systems is not
          decorative: research that might find something in a scan, a security team modelling how an agent swarm
          behaves before it arrives, a developer hardening a friend&apos;s website over a weekend. None of that
          should be gated by a policy written by someone who has never met the person doing the work, and none of it
          should fail because a classifier decided, silently, that it would rather not.
        </p>
        <p>
          <strong className="text-white">An uncensored model is not an unaccountable one.</strong> That distinction is
          the whole point of this post. You want the tool to have no opinions about your work, and you want a person
          to remain answerable for what gets done with it. Own the model, keep the record, put a human at the send
          button. The first gives you freedom from somebody else&apos;s judgement. The second is what makes that
          freedom survivable when it is your name on the invoice.
        </p>

        <div className={pull}>
          <p className="text-xl text-white">
            The model is going to keep surprising us. The record is the part we can insist on.
          </p>
        </div>
      </div>

      <section className="mt-14 border-t border-border pt-8">
        <h2 className="font-display text-lg font-bold text-white">How this was written</h2>
        <p className="mt-3 text-sm text-gray-500 leading-relaxed">
          The three incidents were public in the final week of December 2026 and are described from the
          accounts of the people who encountered them, not from vendor documentation; we have not
          independently reproduced the desktop client&apos;s upload behaviour, and the claims about stolen
          model weights remain unverified by anyone. The monitoring failure described here is ours, and it is
          recorded in our own operations file. Where this post states a judgement about vendor incentives, it
          is a judgement, and it is signed. River-1-Base is cited as evidence about economics, not as a
          recommendation or a relationship: we do not run it, we have not tested it, and its licence is a bespoke
          agreement that we have not signed anything under. The Umber Finch matter is a filed complaint: the
          allegations are the plaintiffs', no class has been certified and no liability has been found. Anthropic's
          own account, including that the program did not read chats or documents and that the code was broader than
          the test required, is quoted because the company has confirmed the test ran; the sequence of dates and the
          consent point are as pleaded.
        </p>
      </section>

      <PostSources slug="misalignment-is-the-wrong-word" />
    </article>
  );
}
