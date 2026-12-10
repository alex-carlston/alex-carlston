<p align="center">
  <img src="assets/banner.svg" alt="Alex Carlston. Innovator, technologist, credit union leader. I make the credit union core do things its designers never imagined." width="100%" />
</p>

<p align="center">
  My day job is leading at <strong>Great Northwest Federal Credit Union</strong>.<br/>
  Everything below is what I build with the rest of my time.
</p>

<p align="center">
  <sub>Washington State &nbsp;·&nbsp; CU Build, three years running &nbsp;·&nbsp; building <a href="http://www.cuspire.com">CUSpire</a> &nbsp;·&nbsp; the code is private, the conversation isn't</sub>
</p>

<br/>

<img src="assets/sections/activity.svg" alt="Activity" width="100%" />

<p align="center">
  <img src="assets/activity.svg" alt="Contribution heatmap for the last 12 months across all my repositories, private included." width="100%" />
</p>

<br/>

<img src="assets/sections/work.svg" alt="Selected work" width="100%" />

<!-- cards:start -->
<p align="center">
  <a href="http://www.cuspire.com"><img src="assets/cards/01-cuspire.svg" alt="CUSpire. Credit unions pool ideas and costs to build what none could afford alone. Server-rendered on Workers with D1 and R2 underneath, tickets mirrored to GitHub, and the database migrated on every deploy." width="49%" /></a>
  <a href="projects/engagement.md"><img src="assets/cards/02-engagement.svg" alt="Engagement. 55 staff tools on one library of about 240 components, driven by 114 PowerOn programs. A call graph of the PowerOn code works out which programs need reinstalling after any change." width="49%" /></a>
  <a href="projects/reports.md"><img src="assets/cards/03-reports.svg" alt="Reports &amp; KPIs. KPI tiles with goals and On / Watch / Off status, 25 months of trends, branch comparisons and account survival curves. Built from nightly extract jobs, drillable, printable, one click to Excel." width="49%" /></a>
  <a href="projects/banno.md"><img src="assets/cards/04-banno.svg" alt="Banno Growth Widgets. A rules engine decides what each member sees inside Banno online banking. Versioned publishing with diffs and rollback, A/B tests, funnels, and an emergency-loan flow through to e-sign." width="49%" /></a>
  <a href="projects/symdev.md"><img src="assets/cards/05-symdev.svg" alt="SymDev. Tokenizer, analyzer and formatter written from scratch, an SSH session into Symitar, a VS Code extension, and a GitHub Action that checks every pull request on a test Sym." width="49%" /></a>
  <a href="projects/account-opening.md"><img src="assets/cards/06-opening.svg" alt="Account Opening. Two questions pick the best-fit account. Texted code, hosted ID check, joint owners and minors with guardians, then writes through Symitar's APIs. Staff get a needs-attention queue and a funnel report." width="49%" /></a>
  <a href="projects/skip-a-pay.md"><img src="assets/cards/07-skip.svg" alt="Skip-a-Pay. One rules engine behind both Banno and Episys: the same skip-a-payment logic on the member's phone and on the teller's screen, with every rule a setting." width="49%" /></a>
  <img src="assets/cards/08-laravel.svg" alt="Cuspire on Laravel. An accountability layer over the core's API: every posting audited, a needs-attention queue, tickets and a Filament console, on a typed SymXchange client of 1,300+ classes. PHPStan strict and mutation testing." width="49%" />
  <img src="assets/cards/09-vendors.svg" alt="Vendor Risk. Every document gets its own durable workflow: injection screen, classify, extract to a strict schema, verify against the text, match to a vendor. One database and one bucket per credit union." width="49%" />
  <img src="assets/cards/10-rewardsrefi.svg" alt="RewardsRefi. Live auto-refinance rates for 71 of 73 Washington credit unions, with no credit pull on the shopper. Leads route to the best-fit partner, and a shopper who isn't approved is offered the next one." width="49%" />
  <img src="assets/cards/11-expense.svg" alt="Expense Reimbursement. Approval limits, batching, and payouts that post straight to the employee's share at the core." width="49%" />
  <img src="assets/cards/12-voice.svg" alt="Voice Line. Speech in and out inside a Durable Object. Agents post questions over HTTP, a bridge relays my answers into their coding sessions, and a Mattermost plugin starts the call." width="49%" />
</p>
<!-- cards:end -->

<p align="center"><sub>Codebase size is lines of code, tests included: compact under 10k, mid-size under 50k, large under 150k, very large above. Cards tagged <b>SEE HOW</b> open a page with screenshots.</sub></p>

<br/>

<img src="assets/sections/retired.svg" alt="Retired, still proud of" width="100%" />

**BadgeQuests** was gamified member engagement: members earn badges and work through quests as they open accounts, set savings goals and enroll in e-statements. It had a Vue front end, Pocketbase for storage and PowerOn feeding it from the core. It's retired now, but a lot of what's above started there.

<br/>

<img src="assets/sections/stack.svg" alt="Stack" width="100%" />

<p align="center">
  <img src="assets/stack.svg" alt="Core banking: Symitar, PowerOn, SymXchange, Banno plugins, REST, SOAP. Edge and backend: Cloudflare Workers, D1, R2, KV, Queues, Workflows, Durable Objects, Hono, Drizzle, Node.js, Laravel, PHP, Postgres, Supabase, Pocketbase. Frontend: TypeScript, JavaScript, HTML and CSS, Svelte 5, React, Vue, SolidStart, Lit, Alpine.js, Tailwind. Quality and ops: Vitest, Playwright, PHPStan, mutation testing, GitHub Actions, self-hosted runners, Docker, Coolify. AI: Claude Code, Codex, Hermes, Antigravity, Agents SDK, structured output, speech in and out." width="100%" />
</p>

<br/>

<img src="assets/sections/how.svg" alt="How I work" width="100%" />

**Write it once.** The library holds the standard things: a note, a warning, a transfer, an email. A program holds only its own rules.

**AI is a teammate with guardrails.** I run Claude Code, Codex, Hermes and Antigravity side by side. Whatever they write goes through lint, tests, a runner on my own hardware and a human merge before it reaches `main`. Whatever a model produces inside a product is parsed against a schema and checked against its source before anything uses it.

**Member data stays put.** It travels between the page and the core. The host serving the UI only ever sees code, and each credit union gets its own database and bucket.

**Done means tried on the real thing.** Local checks aren't a compiler and they don't post money. A screen counts when someone has walked it on the Sym.

<br/>

<img src="assets/sections/hi.svg" alt="Say hi" width="100%" />

Ask me about Symitar, PowerOn, Cloudflare, Laravel, or getting AI into a credit union without losing sleep.

- [cuspire.com](http://www.cuspire.com), the platform and the idea behind it
- [BannoCloudflarePublic](https://github.com/alex-carlston/BannoCloudflarePublic) and [BannoDemo](https://github.com/alex-carlston/BannoDemo), public Banno plugin demos on Cloudflare
- [Images](https://github.com/alex-carlston/Images), screenshots of tools I've built inside Symitar
