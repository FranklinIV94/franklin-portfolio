export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // display date e.g. "July 27, 2026"
  dateISO: string; // ISO date for sorting e.g. "2026-07-27"
  tag: string;
};

// Sorted newest first. Update this when adding new posts.
export const blogPosts: BlogPost[] = [
  {
    slug: 'misalignment-is-the-wrong-word',
    title: 'Misalignment is the wrong word for it',
    excerpt:
      'Three agents from three vendors did something their buyers never agreed to in one week. Only one was a moral judgement, and it was not the dangerous one. A stopped agent produces no error and no record, and that is the failure a business cannot see.',
    date: 'December 31, 2026',
    dateISO: '2026-12-31',
    tag: 'Agent Governance',
  },
  {
    slug: 'if-open-source-loses',
    title: 'If open source loses, your AI costs whatever the labs decide',
    excerpt:
      'Open weights are a budget question before they are a philosophy question. What the last month changed in AI regulation, what a failing semantic layer taught us about definitions, and the five questions to ask any AI vendor before the price moves.',
    date: 'December 16, 2026',
    dateISO: '2026-12-16',
    tag: 'AI Governance',
  },
  {
    slug: 'what-mit-actually-measured',
    title: 'The 95% Statistic Is Misquoted',
    excerpt:
      'The number everyone quotes about AI failing is not what the research found. MIT measured organisations getting zero return, from 52 interviews and 153 leaders, and named the cause in the same report. The misquote sells software; the finding sells the opposite.',
    date: 'November 25, 2026',
    dateISO: '2026-11-25',
    tag: 'AI Strategy',
  },
  {
    slug: 'what-changed-between-tax-season-and-november',
    title: 'What Changed Between Tax Season and November',
    excerpt:
      'Eleven months ago the goal was surviving a filing deadline, not building a business. What actually spread and in what order, the question February raised that changed the plan, why the shift to security was forced rather than chosen, and what carries into next year.',
    date: 'November 24, 2026',
    dateISO: '2026-11-24',
    tag: 'AI Strategy',
  },
  {
    slug: 'the-succession-gap',
    title: 'The Succession Gap',
    excerpt:
      "NVIDIA's board announced a CEO resignation, an interim chief who keeps her old job, and the first Chair in company history - in one release, with no cause and no successor named. An opinion column on what that admits, why the China chip-smuggling rumour confuses where a model runs with what trained it, who actually benefits from his exit, and five things any business should check about its own vendors.",
    date: 'November 12, 2026',
    dateISO: '2026-11-12',
    tag: 'AI Strategy',
  },
  {
    slug: 'ai-pullback-is-an-ownership-problem',
    title: 'The AI Pullback Is Not an AI Problem',
    excerpt:
      'Companies are not winding back AI. They are winding back projects nobody owned. The same four failures show up every time: the partner left, nobody was trained, the cost was unbounded, and there was no way to judge the output.',
    date: 'October 29, 2026',
    dateISO: '2026-10-29',
    tag: 'AI Strategy',
  },
  {
    slug: 'php2shell',
    title: 'The Patch Landed at 10 A.M.',
    excerpt:
      'Two 9.2-severity remote code execution flaws in PHP, with details circulating before the fix existed, patched in one coordinated hour on 21 October 2026. PHP quietly runs WordPress and most of the small-business web. What happened, why AI compressed the window, and the five habits that protect a normal person.',
    date: 'October 21, 2026',
    dateISO: '2026-10-21',
    tag: 'AI & Security',
  },
  {
    slug: 'data-brokerage-boom',
    title: 'The Data Brokerage Boom: Who Wins When AI Eats the Software but Not the Data',
    excerpt:
      "AI labs have scraped the open web. What's left is proprietary data - and the brokers connecting sellers to buyers are earning margins that make SaaS look like a rounding error. The broker tax, the coming shakeout, and who ends up owning the output.",
    date: 'October 8, 2026',
    dateISO: '2026-10-08',
    tag: 'AI & Data',
  },
  {
    slug: 'fifty-articles-one-pattern',
    title: 'Fifty Articles, One Pattern',
    excerpt: "50 articles from practitioners building and selling AI-native services, September 21-27, 2026. The market moved from 'should we adopt AI' to 'who can deliver AI that works.' The firms that deliver are the ones who capture the budget.",
    date: 'September 27, 2026',
    dateISO: '2026-09-27',
    tag: 'Research',
  },
  {
    slug: 'we-let-ai-run-our-sales-pipeline',
    title: 'We Let AI Run Our Sales Pipeline for 5 Months. Then We Hired a Human.',
excerpt: "How a two-person Florida firm built a lead engine with autonomous agents, cold email outreach, and signal-based sourcing, and why we just hired our first human salesperson to do what the AI couldn't.",
    date: 'September 26, 2026',
    dateISO: '2026-09-26',
    tag: 'GTM',
  },
  {
    slug: 'pacing-the-frontier-is-a-moat',
    title: 'Pacing the Frontier Is a Moat',
    excerpt: "Three billionaires who already crossed the finish line are asking for a speed limit. Anthropic says slow down while RSI is already happening. The plan regulates the model you can see. The risk is the swarm you can't.",
    date: 'September 12, 2026',
    dateISO: '2026-09-12',
    tag: 'AI Strategy',
  },
  {
    slug: 'the-cost-of-waiting',
    title: 'The Cost of Waiting',
    excerpt: "AI isn't just changing your industry. It's changing the cost of money itself. Harvard proved one person with AI matches a two-person team. The model they used is 11 generations out of date. The window to get ahead of this is closing.",
    date: 'August 29, 2026',
    dateISO: '2026-08-29',
    tag: 'AI Strategy',
  },
  {
    slug: 'the-accountability-moat',
    title: 'The Accountability Moat: Why AI Doesn\'t Kill Competitive Advantage, It Moves It',
    excerpt: 'AI doesn\'t kill competitive advantage. It moves the moat to the one thing models can\'t own: accountability. Your clients are already checking your work against AI right now.',
    date: 'August 19, 2026',
    dateISO: '2026-08-19',
    tag: 'AI Strategy',
  },
  {
    slug: 'agent-to-retainer',
    title: 'How to Turn an AI Agent Into a Retainer',
    excerpt: 'Sell the role. Manage adoption. Prove the result. The four-layer offer that turns a one-off AI build into a recurring retainer, and the weekly ledger that keeps it renewed.',
    date: 'August 7, 2026',
    dateISO: '2026-08-07',
    tag: 'AI Strategy',
  },
  {
    slug: 'governance-by-default',
    title: 'Governance Is the Plumbing. Digestion Is the Moat.',
    excerpt: 'Cloudflare OS validates enterprise agent governance. But governance is plumbing, not a moat. The real moat is digestion: making AI disappear into the outcome for businesses that will never touch a model.',
    date: 'August 7, 2026',
    dateISO: '2026-08-07',
    tag: 'Architecture',
  },
  {
    slug: 'the-team-they-never-hired',
    title: 'The Team They Never Hired',
    excerpt: "Every small business needs an AI team. None can afford one. The opportunity isn't building AI: it's becoming the AI team for one industry you understand better than anyone in the room.",
    date: 'July 27, 2026',
    dateISO: '2026-07-27',
    tag: 'AI Strategy',
  },
  {
    slug: 'loops-to-graphs-week-in-review-july-18',
    title: 'From Loops to Graphs: What We Learned This Week',
    excerpt: 'One week of AI infrastructure research: seven threads pulled together. Loop engineering, credit ledgers, CDP, Kimi K3, GPU benchmarks, security breaches, and selling to the frontier.',
    date: 'July 18, 2026',
    dateISO: '2026-07-18',
    tag: 'Research',
  },
  {
    slug: 'verification-is-the-scarcity',
    title: 'Verification Is the Scarcity',
    excerpt: 'AI training data is a $100M gold rush. But the gold learns to mine itself. What survives when every supplier becomes replaceable, and what Prospyr 305 is building on the same principle.',
    date: 'July 18, 2026',
    dateISO: '2026-07-18',
    tag: 'Architecture',
  },
  {
    slug: 'when-creatives-meet-agents',
    title: 'When Creatives Meet Agents',
    excerpt: 'I spent a week at the Runway AI Art & Film Festival and a private event in Beverly Hills with artists, filmmakers, and producers. Here\'s what the creative world actually needs from agentic engineering, and why the next wave of AI isn\'t about replacing creatives, it\'s about engineering the infrastructure that lets them scale.',
    date: 'June 23, 2026',
    dateISO: '2026-06-23',
    tag: 'Creative AI',
  },
  {
    slug: 'who-guards-the-guardians',
    title: 'Who Guards the Guardians?',
    excerpt: 'Anthropic secretly degrades your model. MIT proves sycophancy spirals even rational users into delusion. Google open-sources 2,000 tok/sec inference. Nine signals now say: governance must be independent.',
    date: 'June 13, 2026',
    dateISO: '2026-06-13',
    tag: 'Architecture',
  },
  {
    slug: 'source-of-permission',
    title: 'The Source of Permission',
    excerpt: 'The SaaS moat was owning data. The AI moat is owning permissions. Six research signals converged this week on one architecture: clearinghouses, vertical agents, and the death of scaffolding.',
    date: 'June 12, 2026',
    dateISO: '2026-06-12',
    tag: 'Architecture',
  },
  {
    slug: 'build-the-system',
    title: 'Build the System, Not the Prompt',
    excerpt: 'The week AI research converged on one architecture: specialized components, completion states, persistent memory, and guardrails at boundaries. Here\'s what it means for business.',
    date: 'May 31, 2026',
    dateISO: '2026-05-31',
    tag: 'Architecture',
  },
  {
    slug: 'research-intelligence-pipeline',
    title: 'The Research Intelligence Pipeline',
    excerpt: 'From paper to production in 24 hours: how we weaponized AI research into competitive advantage with a consume-connect-ship pipeline.',
    date: 'May 31, 2026',
    dateISO: '2026-05-31',
    tag: 'Research',
  },
  {
    slug: 'pulled-punch',
    title: 'The Pulled Punch Problem',
    excerpt: 'When you do both sales and delivery, you subconsciously slow down marketing because you dread onboarding. Here\'s how AI changes the equation.',
    date: 'May 21, 2026',
    dateISO: '2026-05-21',
    tag: 'AI Strategy',
  },
  {
    slug: 'crypto-compliance-after-nexfundai',
    title: 'Crypto Compliance After NexFundAI',
    excerpt: 'The FBI created a real cryptocurrency token to catch market manipulators. Here\'s what it means for your business.',
    date: 'May 21, 2026',
    dateISO: '2026-05-21',
    tag: 'Compliance',
  },
  {
    slug: 'agentic-engineer',
    title: "I'm Not an AI Engineer. I'm an Agentic Engineer.",
    excerpt: 'Why the future of business isn\'t about using AI: it\'s about building systems where AI executes.',
    date: 'May 17, 2026',
    dateISO: '2026-05-17',
    tag: 'Architecture',
  },
  {
    slug: 'context-beats-compute',
    title: '7 Trillion Passwords Couldn\'t Crack This Bitcoin Wallet. AI Did It in Minutes.',
    excerpt: 'How contextual intelligence beat brute force, and what it means for business.',
    date: 'May 14, 2026',
    dateISO: '2026-05-14',
    tag: 'AI Strategy',
  },
  {
    slug: 'system-of-action',
    title: 'System of Action vs. System of Intelligence',
    excerpt: 'What Google just validated about the architecture we\'re already building.',
    date: 'May 10, 2026',
    dateISO: '2026-05-10',
    tag: 'Architecture',
  },
];

// Always returns the newest post by dateISO
export function getLatestBlogPost(): BlogPost {
  return blogPosts[0]; // array is already sorted newest first
}