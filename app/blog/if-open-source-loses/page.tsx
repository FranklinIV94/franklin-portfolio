import { PostTldr, PostSources } from '@/components/PostEnhancements';

export const metadata = {
  title: 'If Open Source Loses, Your AI Costs Whatever the Labs Decide | Franklin J Bryant IV',
  description:
    'A commercial argument for open weights from a firm that would be squeezed first: what the last month changed in AI regulation, what a failing semantic layer taught us about definitions, and the five questions to ask any AI vendor before the price moves.',
  keywords: [
    'Franklin J Bryant IV', 'Franklin Bryant', 'Prospyr 305', 'open weights', 'open source AI',
    'AI regulation', 'CLAIM Act', 'SAFE AI Act', 'AI Security Institute',
    'local AI', 'semantic layer', 'AI vendor lock-in', 'AI governance', 'AI definitions',
  ],
  alternates: { canonical: '/blog/if-open-source-loses' },
  openGraph: {
    title: 'If open source loses, your AI costs whatever the labs decide',
    description:
      'Open weights are a budget question before they are a philosophy question. What changed in the last month, and what no license protects.',
    type: 'article',
    siteName: 'Franklin J Bryant IV',
    url: 'https://franklin.simplifyingbusinesses.com/blog/if-open-source-loses',
    images: [
      {
        url: 'https://franklin.simplifyingbusinesses.com/blog/if-open-source-loses-hero.jpg',
        width: 1600,
        height: 900,
        alt: 'A thick open dictionary on a dark desk under a single warm light, the page block raised in shadow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@theycallmeking_',
    title: 'If open source loses, your AI costs whatever the labs decide',
    description:
      'A commercial argument for open weights, from a firm that would be squeezed first.',
    images: ['https://franklin.simplifyingbusinesses.com/blog/if-open-source-loses-hero.jpg'],
  },
};

export default function IfOpenSourceLoses() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'If open source loses, your AI costs whatever the labs decide',
    description:
      'A commercial argument for open weights: what the last month changed in AI regulation, what a failing semantic layer taught us about definitions, and the five questions to ask any AI vendor.',
    image: 'https://franklin.simplifyingbusinesses.com/blog/if-open-source-loses-hero.jpg',
    inLanguage: 'en',
    articleSection: 'AI governance',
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
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    publisher: {
      '@type': 'Organization',
      name: 'Franklin J Bryant IV',
      alternateName: 'Franklin Jordan Bryant',
      logo: {
        '@type': 'ImageObject',
        url: 'https://franklin.simplifyingbusinesses.com/logo.png',
      },
    },
    mainEntityOfPage: 'https://franklin.simplifyingbusinesses.com/blog/if-open-source-loses',
    keywords: [
      'open weights', 'open source AI', 'CLAIM Act', 'SAFE AI Act', 'AI Security Institute',
      'semantic layer', 'AI definitions', 'vendor lock-in',
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mb-16">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold text-accent">
          Blog · December 16, 2026 · Open weights
        </div>
        <h1 className="font-display font-bold text-4xl leading-tight tracking-tight sm:text-5xl text-white">
          If open source loses, your AI costs whatever the labs decide
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-lg text-gray-400">
          A commercial argument for open weights, from a firm that would be squeezed first.
        </p>
      </header>

      <figure className="mb-16 mt-10 overflow-hidden rounded-2xl border border-border">
        <img
          src="/blog/if-open-source-loses-hero.jpg"
          alt="A thick open dictionary on a dark desk lit from one side by a single warm light, the raised page block falling into shadow"
          className="w-full"
        />
        <figcaption className="mt-2 text-xs text-gray-500 text-center">
          Definitions are the part of this fight that no license, bill or vendor can settle for you.
        </figcaption>
      </figure>

      <PostTldr slug="if-open-source-loses" />

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p className="text-xl text-white">
          Open source has to win, and I am not making a philosophical argument. A firm our size cannot pay
          frontier prices for every workflow it runs, and neither can the businesses we serve.
        </p>

        <p>
          If open weights lose, the price of doing ordinary work with AI gets set by a handful of companies
          whose interest is to keep it high. That is the whole stake, and it is arithmetic.
        </p>

        <p>
          There is a second thing, though, and it survives whichever way the policy fight goes. Even with
          free weights and free data, a model still has to know what your business means by
          &ldquo;revenue.&rdquo; Nobody can hand you that, and no license protects it.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          What has actually changed since August
        </h2>

        <p>
          Four of the items below are documents I have read. The rest are reports, and the list names the
          publication, because the difference matters more than the headlines do.
        </p>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-gray-200">
              <tr>
                <th className="px-4 py-3 font-semibold">When</th>
                <th className="px-4 py-3 font-semibold">What</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">14 Aug 2026</td>
                <td className="px-4 py-3">
                  Qwen3.8-27B ships with Apache-2.0 weights: a frontier-adjacent model anyone can download
                  and run.
                </td>
                <td className="px-4 py-3">Primary source</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">23 Sep 2026</td>
                <td className="px-4 py-3">
                  OpenAI and Anthropic cut prices on new models within days of publicly warning about
                  frontier risk.
                </td>
                <td className="px-4 py-3">Reported &mdash; Mint</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">15 Oct 2026</td>
                <td className="px-4 py-3">
                  Meta publishes weights for Muse Spark Open while keeping its frontier model, Muse Wonder,
                  closed.
                </td>
                <td className="px-4 py-3">Reported &mdash; The Next Web</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">19 Oct 2026</td>
                <td className="px-4 py-3">
                  Microsoft says it will license the weights of its 2.8 trillion-parameter model to trusted
                  partners rather than release them.
                </td>
                <td className="px-4 py-3">Reported &mdash; TechRepublic</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">20 Nov 2026</td>
                <td className="px-4 py-3">
                  OpenAI requires approval before a router or gateway may offer access to its models.
                </td>
                <td className="px-4 py-3">Terms</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">26 Nov 2026</td>
                <td className="px-4 py-3">
                  We ran NVIDIA&rsquo;s open-source semantic layer against a production-shaped schema.
                </td>
                <td className="px-4 py-3">We did it</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">15 Dec 2026</td>
                <td className="px-4 py-3">
                  CLAIM Act text circulates: a developer of a model &ldquo;the training, development,
                  provision, or deployment of which&rdquo; affects interstate commerce is liable regardless
                  of the degree of care exercised for foreseeable injuries to a nonuser.
                </td>
                <td className="px-4 py-3">Bill text</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">15 Dec 2026</td>
                <td className="px-4 py-3">
                  Google&rsquo;s Workspace AI Tools Addendum, last modified 24 November, requires agents to go
                  through Google&rsquo;s MCP and forbids storing Google technical information beyond 30 days.
                </td>
                <td className="px-4 py-3">Terms</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">16 Dec 2026</td>
                <td className="px-4 py-3">
                  The UK AI Security Institute publishes that Kimi K3.1 Pro matches the performance of
                  Claude Mythos 5 on its cyber ranges.
                </td>
                <td className="px-4 py-3">Primary source</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-4 py-3 whitespace-nowrap">16 Dec 2026</td>
                <td className="px-4 py-3">
                  The SAFE AI Act is described as holding providers liable for damages caused by their
                  models and their derivatives, and an ONCD role in gating access to cyber-capable models
                  is reported.
                </td>
                <td className="px-4 py-3">Reported</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          The stake, in business terms
        </h2>

        <p>
          Run a small firm long enough and you learn what a moat looks like from the outside. A vendor
          raises the price, changes the terms, or withdraws a model, and the work you built on it stops
          being yours. Frontier pricing assumes a customer with a budget line for intelligence. Most of the
          businesses in this country have a budget line for payroll.
        </p>

        <p>
          Free weights change that arithmetic. They let a firm our size build something a client can keep,
          on hardware the client can afford, without asking permission every quarter. The difference it
          makes is commercial: a service you sell, instead of a subscription you resell.
        </p>

        <p>
          So I want open source to win, and you should discount my read accordingly. What follows is the
          evidence I can show, and where it runs out.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          The test that explains the rest
        </h2>

        <p>
          Three weeks ago we deployed NVIDIA&rsquo;s open-source Auto-Ontology against a thirteen-table
          schema built to look like a real business. The schema was built to the tool&rsquo;s own documented
          shape and the tool was run as released. It reads a database&rsquo;s catalogue, drafts a
          description for every column, and answers questions by writing SQL.
        </p>

        <p>
          &ldquo;Which clients have invoices thirty or more days overdue?&rdquo; came back correct. It
          joined the tables, filtered on status and due date, and returned real rows ordered by exposure.
        </p>

        <p>
          &ldquo;What was our revenue last quarter?&rdquo; came back wrong and confident. It returned
          billed revenue when the question was collected revenue, the two differed by nearly half, and
          nothing in the answer mentioned the payments table.
        </p>

        <p>
          That is what makes it expensive. The wrong number arrived in the same format, at the same speed,
          with the same confidence as a right one, so the only person who can catch it is the person who
          already knew the answer. I am not printing a client&rsquo;s revenue to make the point, so the gap
          is described rather than shown. Run the same question on your own books and you will get a figure
          of your own.
        </p>

        <p>
          &ldquo;What is gross margin on our services?&rdquo; was refused cleanly, with &ldquo;SQL could not
          be constructed.&rdquo; It said no, which is the right answer when the terms do not exist.
        </p>

        <p className="text-white">
          The compile output explains it: zero term families, seventy-five column descriptions. The tool
          had built a column dictionary and nobody had ever certified what &ldquo;revenue&rdquo; means in
          this business, so the model picked a definition, and the definition it picked was wrong by nearly
          half the number.
        </p>

        <p>
          Nobody had to be wrong about the facts. The table was correct and the glossary was empty, which
          is the whole failure in one line.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          Three things can be taken from you
        </h2>

        <p>
          The weights can be taken. A benchmark closes the gap and a bill constrains derivatives. A free
          model you can download cannot be repriced, which is exactly why the fight over it is loud.
        </p>

        <p>
          The data can be taken quietly. Your operating records are the corpus nobody can revoke, and
          everyone else would like a license to it.
        </p>

        <p>
          The definitions can be taken by nobody, which is why almost every business has left them undone.
          What is &ldquo;revenue,&rdquo; &ldquo;overdue,&rdquo; &ldquo;complete,&rdquo;
          &ldquo;incident&rdquo;? Each is a decision about one business. A model cannot make it, and a
          vendor&rsquo;s ontology manager can hold it without deciding it. This is the one you cannot lose
          to a policy change.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          What a vendor shipping this means
        </h2>

        <p>
          On 16 December Databricks shipped a governed context layer with a manager for authoritative
          definitions, and its announcement names the same failure we hit in November: companies deploying
          more agents end up with each one holding a partial understanding of the business, reaching
          different answers to the same question.
        </p>

        <p>
          The category is real. The product is not the answer for a business with forty employees and six
          words to define. The pattern is worth copying without the product, and it costs a convention: a
          definition is canonical only when it carries a named human owner and the date it was last
          confirmed; an agent may propose a definition but may not create one; a correction supersedes the
          old entry rather than deleting it; and if a fact is not canonical, the answer is &ldquo;not
          established.&rdquo;
        </p>

        <p>
          We wrote ours down the day we read that announcement. The rule that refuses to accept an agent as
          an owner is the part that matters, because a convention that depends on an agent choosing
          restraint is not a control.
        </p>

        <p>
          The test for any workflow is whether the price doubling tomorrow would make it work you keep or
          work you stop. If it is work you stop, the definition is the part you should have written down
          first.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          Five questions for any AI vendor
        </h2>

        <p>Ask these of anyone you pay, including us. A long answer is the answer.</p>

        <ol className="list-decimal space-y-2 pl-6">
          <li>Which model processed my data, and on whose hardware?</li>
          <li>What leaves my estate when you use AI on my records?</li>
          <li>Where is the record of what was decided, and does it live outside the model?</li>
          <li>If the vendor changes terms or loses access tomorrow, what do I still own?</li>
          <li>Who defined the words this system uses, and when was each one last confirmed?</li>
        </ol>

        <p>
          Question five is the one almost nobody can answer, and it predicts whether you get a wrong number
          delivered with a straight face.
        </p>

        <p>
          A good answer to the second question names the model, the hardware and the retention period in one
          sentence. If the answer is that your data is secure, the question was not answered.
        </p>

        <p>
          If you want to test the first four on your own machine this week, I wrote the map for that:{' '}
          <a
            href="https://prospyr305.com/resources/run-a-model-on-your-own-machine/"
            className="text-accent hover:underline"
            rel="noopener"
          >
            running a model on your own machine
          </a>
          , one page, with the memory arithmetic, the three ways in, and the license check to do before
          anything commercial.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">Where this runs out</h2>

        <p>
          Nothing above is law. The CLAIM Act is an introduced bill. The SAFE AI Act and the ONCD
          arrangement are reported, not enacted. The AI Security Institute result is a comparison on cyber
          ranges, which says nothing about whether a model can summarise a contract. And our own fallback is
          untested: we can switch model providers in hours, and we cannot yet run the work on our own
          hardware. I wrote that down rather than implying otherwise.
        </p>

        <p>
          And the test itself: one run on one synthetic schema is a demonstration, not a study.
        </p>

        <p>
          We measured the gap rather than guessing at it. On the machines we own, the largest model that
          runs honestly is a 14B at four-bit quantization &mdash; about nine gigabytes, on a box with 15 GB
          of RAM and no graphics card. It drafts and it classifies; it does not write production code. The
          next step that would actually substitute is a mixture-of-experts model with about three billion
          active parameters, roughly twenty gigabytes at the same quantization, and that one needs 64 GB of
          RAM and a 16&ndash;24 GB GPU. Every model we actually think with today is somebody else&rsquo;s
          endpoint.
        </p>

        <p className="text-white">
          That is the honest position, and it is also the commercial one: anyone selling you independence
          because the weights are downloadable is selling you a 3B model and calling it a strategy.
        </p>

        <p className="text-white">
          I have a commercial interest in the conclusion. A firm that resells frontier intelligence is a
          franchise; a firm that builds on open weights owns something. Read the argument knowing that.
        </p>

        <div className="rounded-2xl border border-border bg-white/5 p-6 mt-10">
          <p className="text-white font-semibold mb-2">Fifteen minutes, no obligation</p>
          <p className="text-gray-400 text-sm mb-4">
            If the arithmetic says a model will not fit, that is a hardware decision worth pricing before
            you buy. If it says the machine is adequate and the work still is not getting done, the machine
            is not the problem.
          </p>
          <a
            href="/contact"
            className="inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-canvas"
          >
            Book 15 minutes
          </a>
        </div>
      </div>

      <PostSources slug="if-open-source-loses" />
    </article>
  );
}
