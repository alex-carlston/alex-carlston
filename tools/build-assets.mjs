// Generates every SVG in ../assets. Run: node tools/build-assets.mjs
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "assets");
for (const d of ["cards", "sections", "pages"]) rmSync(join(out, d), { recursive: true, force: true });
for (const f of ["banner.svg", "stack.svg"]) rmSync(join(out, f), { force: true });
mkdirSync(join(out, "cards"), { recursive: true });
mkdirSync(join(out, "sections"), { recursive: true });
mkdirSync(join(out, "pages"), { recursive: true });

// cuspire.com palette
const C = {
  bg: "#09090b",
  panel: "#0f0f12",
  chip: "#18181b",
  line: "#27272a",
  text: "#e4e4e7",
  mute: "#a1a1aa",
  dim: "#71717a",
  white: "#fafafa",
  blue: "#3080ff",
  blueDeep: "#155dfc",
  cyan: "#00d3f3",
  green: "#00d492",
  violet: "#a684ff",
  amber: "#fcbb00",
};
const SANS = "Poppins, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'SF Mono', ui-monospace, Consolas, 'Liberation Mono', monospace";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const write = (path, body) => writeFileSync(join(out, path), body);

function wrap(text, max) {
  const lines = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

// ---------- banner ----------
function banner() {
  const W = 1000, H = 330, cx = 810, cy = 165;
  const rings = [
    { r: 58, dur: 38, color: C.cyan, dots: [0, 200] },
    { r: 102, dur: 62, color: C.blue, dots: [60, 170, 290] },
    { r: 146, dur: 96, color: C.violet, dots: [20, 240] },
  ];
  const ringSvg = rings
    .map((g, i) => {
      const dots = g.dots
        .map((a) => {
          const x = cx + g.r * Math.cos((a * Math.PI) / 180);
          const y = cy + g.r * Math.sin((a * Math.PI) / 180);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${g.color}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${g.color}" opacity=".18"/>`;
        })
        .join("");
      return `<g class="spin s${i}" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${g.r}" fill="none" stroke="${g.color}" stroke-opacity=".35" stroke-dasharray="2 7"/>${dots}</g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Alex Carlston. Innovator, technologist, credit union leader. I make the credit union core do things its designers never imagined.">
<title>Alex Carlston</title>
<defs>
  <radialGradient id="glow" cx="${cx}" cy="${cy}" r="420" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${C.blueDeep}" stop-opacity=".55"/>
    <stop offset=".45" stop-color="${C.blueDeep}" stop-opacity=".12"/>
    <stop offset="1" stop-color="${C.blueDeep}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="core" cx="${cx}" cy="${cy}" r="34" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff"/>
    <stop offset=".35" stop-color="${C.cyan}"/>
    <stop offset="1" stop-color="${C.blueDeep}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="name" x1="0" x2="1">
    <stop offset="0" stop-color="#fff"/>
    <stop offset="1" stop-color="#9ec3ff"/>
  </linearGradient>
  <linearGradient id="rule" x1="0" x2="1">
    <stop offset="0" stop-color="${C.blue}"/>
    <stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/>
  </linearGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".05"/>
  </pattern>
  <radialGradient id="fade" cx="${cx}" cy="${cy}" r="620" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
  <linearGradient id="scan" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/>
    <stop offset=".5" stop-color="${C.cyan}" stop-opacity=".10"/>
    <stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/>
  </linearGradient>
</defs>
<style>
  .spin{animation:spin linear infinite}
  .s0{animation-duration:38s}.s1{animation-duration:62s;animation-direction:reverse}.s2{animation-duration:96s}
  .caret{animation:blink 1.1s steps(1) infinite}
  .scan{animation:scan 7s ease-in-out infinite}
  .pulse{animation:pulse 3.2s ease-in-out infinite;transform-origin:${cx}px ${cy}px}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes blink{50%{opacity:0}}
  @keyframes scan{0%{transform:translateY(-120px)}100%{transform:translateY(${H + 120}px)}}
  @keyframes pulse{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.25);opacity:1}}
  @media (prefers-reduced-motion:reduce){.spin,.caret,.scan,.pulse{animation:none}}
</style>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<rect class="scan" x="0" y="0" width="${W}" height="120" fill="url(#scan)"/>
${ringSvg}
<circle class="pulse" cx="${cx}" cy="${cy}" r="34" fill="url(#core)"/>
<circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/>

<text x="58" y="76" font-family="${MONO}" font-size="13" letter-spacing="2.5" fill="${C.cyan}">HEY THERE, I'M</text>
<text x="55" y="146" font-family="${SANS}" font-weight="700" font-size="62" letter-spacing="-1.5" fill="url(#name)">Alex Carlston</text>
<rect x="58" y="166" width="120" height="3" rx="1.5" fill="url(#rule)"/>
<g font-family="${SANS}" font-size="21" fill="${C.text}">
  <text x="58" y="210">I make the credit union core do things</text>
  <text x="58" y="240">its designers never imagined.</text>
</g>
<text x="58" y="288" font-family="${MONO}" font-size="13.5" letter-spacing=".8"><tspan fill="${C.blue}">Innovator</tspan><tspan fill="${C.dim}">  /  </tspan><tspan fill="${C.cyan}">Technologist</tspan><tspan fill="${C.dim}">  /  </tspan><tspan fill="${C.violet}">Credit Union Leader</tspan><tspan class="caret" fill="${C.cyan}"> ▌</tspan></text>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="0" fill="none" stroke="${C.line}"/>
</svg>`;
}

// ---------- section headers ----------
function section(num, label) {
  const W = 1000, H = 48;
  const tx = 62 + label.length * 15 + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<defs>
  <linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="${C.blue}" stop-opacity=".8"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></linearGradient>
  <radialGradient id="g" cx="0" cy="${H / 2}" r="360" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blueDeep}" stop-opacity=".28"/><stop offset="1" stop-color="${C.blueDeep}" stop-opacity="0"/></radialGradient>
</defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="${C.panel}" stroke="${C.line}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="url(#g)"/>
<text x="22" y="30" font-family="${MONO}" font-size="14" fill="${C.cyan}">${num}</text>
<text x="56" y="30" font-family="${MONO}" font-size="14" fill="${C.dim}">//</text>
<text x="84" y="31" font-family="${SANS}" font-size="16" font-weight="600" letter-spacing="3" fill="${C.text}">${esc(label.toUpperCase())}</text>
<rect x="${tx + 22}" y="24" width="${W - tx - 44}" height="1" fill="url(#l)"/>
</svg>`;
}

// ---------- project cards ----------
// tier: how big the codebase is (compact < 10k lines, mid-size < 50k, large < 150k, very large above)
const TIERS = { compact: [1, "COMPACT"], mid: [2, "MID-SIZE"], large: [3, "LARGE"], xl: [4, "VERY LARGE"] };
const cards = [
  {
    id: "cuspire", cat: "Platform", accent: C.blue, title: "CUSpire", sub: "credit unions building together",
    desc: "Credit unions pool ideas and costs to build what none could afford alone. Server-rendered on Workers with D1 and R2 underneath, tickets mirrored to GitHub, and the database migrated on every deploy.",
    stack: "Hono · D1 · R2 · Alpine.js", tier: "mid", size: "27k lines", href: "http://www.cuspire.com",
  },
  {
    id: "engagement", cat: "Symitar", accent: C.cyan, title: "Engagement", sub: "the staff workspace inside Symitar",
    desc: "55 staff tools on one library of about 240 components, driven by 114 PowerOn programs. A call graph of the PowerOn code works out which programs need reinstalling after any change.",
    stack: "PowerOn · Lit · TypeScript", tier: "xl", size: "217k lines", page: "engagement",
  },
  {
    id: "reports", cat: "KPIs + dashboards", accent: C.green, title: "Reports & KPIs", sub: "the board's numbers, inside Symitar",
    desc: "KPI tiles with goals and On / Watch / Off status, 25 months of trends, branch comparisons and account survival curves. Built from nightly extract jobs, drillable, printable, one click to Excel.",
    stack: "Lit · PowerOn · batch extracts", tier: "mid", size: "14k lines", page: "reports",
  },
  {
    id: "banno", cat: "Banno", accent: C.green, title: "Banno Growth Widgets",
    desc: "A rules engine decides what each member sees inside Banno online banking. Versioned publishing with diffs and rollback, A/B tests, funnels, and an emergency-loan flow through to e-sign.",
    stack: "React · Hono · D1 · Drizzle", tier: "mid", size: "35k lines", page: "banno",
  },
  {
    id: "symdev", cat: "Tooling", accent: C.violet, title: "SymDev", sub: "a real toolchain for PowerOn",
    desc: "Tokenizer, analyzer and formatter written from scratch, an SSH session into Symitar, a VS Code extension, and a GitHub Action that checks every pull request on a test Sym.",
    stack: "TypeScript · VS Code API · SSH", tier: "mid", size: "40k lines", page: "symdev",
  },
  {
    id: "opening", cat: "Onboarding", accent: C.cyan, title: "Account Opening", sub: "from first question to funded account",
    desc: "Two questions pick the best-fit account. Texted code, hosted ID check, joint owners and minors with guardians, then writes through Symitar's APIs. Staff get a needs-attention queue and a funnel report.",
    stack: "SvelteKit · D1 · Symitar APIs", tier: "compact", size: "6k lines", page: "account-opening",
  },
  {
    id: "skip", cat: "Symitar + Banno", accent: C.amber, title: "Skip-a-Pay",
    desc: "One rules engine behind both Banno and Episys: the same skip-a-payment logic on the member's phone and on the teller's screen, with every rule a setting.",
    stack: "PowerOn · Banno · configurable", tier: "compact", size: "7k lines", page: "skip-a-pay",
  },
  {
    id: "laravel", cat: "Laravel", accent: C.amber, title: "Cuspire on Laravel", sub: "built twice, then moved to Cloudflare",
    desc: "An accountability layer over the core's API: every posting audited, a needs-attention queue, tickets and a Filament console, on a typed SymXchange client of 1,300+ classes. PHPStan strict and mutation testing.",
    stack: "Laravel · Filament · Postgres", tier: "large", size: "1,700 commits",
  },
  {
    id: "vendors", cat: "AI pipeline", accent: C.violet, title: "Vendor Risk", sub: "third-party risk as a service",
    desc: "Every document gets its own durable workflow: injection screen, classify, extract to a strict schema, verify against the text, match to a vendor. One database and one bucket per credit union.",
    stack: "SvelteKit · Workflows · Queues", tier: "large", size: "76k lines",
  },
  {
    id: "rewardsrefi", cat: "Marketplace", accent: C.green, title: "RewardsRefi", sub: "the comparison site for credit unions",
    desc: "Live auto-refinance rates for 71 of 73 Washington credit unions, with no credit pull on the shopper. Leads route to the best-fit partner, and a shopper who isn't approved is offered the next one.",
    stack: "SvelteKit · D1 · Cloudflare", tier: "large", size: "92k lines",
  },
  {
    id: "expense", cat: "Internal tools", accent: C.blue, title: "Expense Reimbursement",
    desc: "Approval limits, batching, and payouts that post straight to the employee's share at the core.",
    stack: "SolidStart · better-auth · D1", tier: "mid", size: "10k lines",
  },
  {
    id: "voice", cat: "Agents", accent: C.violet, title: "Voice Line", sub: "a phone line to my agents",
    desc: "Speech in and out inside a Durable Object. Agents post questions over HTTP, a bridge relays my answers into their coding sessions, and a Mattermost plugin starts the call.",
    stack: "Workers · Agents SDK · D1", tier: "mid", size: "20k lines",
  },
];
const cardFile = (c, i) => `${String(i + 1).padStart(2, "0")}-${c.id}.svg`;

function card(c, i) {
  const W = 520, H = 292, pad = 30, G = 8;
  const lines = wrap(c.desc, 54);
  if (lines.length > 4) throw new Error(c.id + " desc is " + lines.length + " lines");
  const titleY = 96;
  const descY = c.sub ? 150 : 132;
  // little node motif, seeded by index
  const nodes = [0, 1, 2, 3].map((k) => {
    const a = ((i * 47 + k * 83) % 360) * (Math.PI / 180);
    return [W - 58 + Math.cos(a) * (14 + k * 7), 52 + Math.sin(a) * (14 + k * 6)];
  });
  const motif = c.page
    ? `<rect x="${W - 168}" y="32" width="138" height="26" rx="13" fill="${c.accent}" fill-opacity=".14" stroke="${c.accent}" stroke-opacity=".55"/><text x="${W - 99}" y="49" text-anchor="middle" font-family="${MONO}" font-size="11" letter-spacing="1.2" fill="${c.accent}">SEE HOW ›</text>`
    : nodes.map((n, k) => (k ? `<line x1="${nodes[k - 1][0].toFixed(1)}" y1="${nodes[k - 1][1].toFixed(1)}" x2="${n[0].toFixed(1)}" y2="${n[1].toFixed(1)}" stroke="${c.accent}" stroke-opacity=".5"/>` : "")).join("") +
      nodes.map((n) => `<circle cx="${n[0].toFixed(1)}" cy="${n[1].toFixed(1)}" r="3" fill="${c.accent}"/>`).join("");
  const [level, tierWord] = TIERS[c.tier];
  const metaText = tierWord;
  const mx = W - pad, mw = metaText.length * 7.4;
  const meter = [0, 1, 2, 3].map((k) => `<rect x="${(mx - mw - 12 - (4 - k) * 7).toFixed(1)}" y="${H - 32}" width="4" height="12" rx="1.5" fill="${k < level ? c.accent : C.line}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W + G * 2} ${H + G * 2}" width="${W + G * 2}" height="${H + G * 2}" role="img" aria-label="${esc(c.title)}: ${esc(c.desc)} Stack: ${esc(c.stack)}">
<title>${esc(c.title)}</title>
<g transform="translate(${G} ${G})">
<defs>
  <radialGradient id="g" cx="${W}" cy="0" r="340" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${c.accent}" stop-opacity=".22"/>
    <stop offset="1" stop-color="${c.accent}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="bar" x1="0" x2="1"><stop offset="0" stop-color="${c.accent}"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>
</defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="${C.panel}" stroke="${C.line}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#g)"/>
<rect x="${pad}" y="1" width="90" height="2" fill="url(#bar)"/>
${motif}
<text x="${pad}" y="50" font-family="${MONO}" font-size="12" letter-spacing="2.2" fill="${C.dim}">${esc(c.cat.toUpperCase())}</text>
<text x="${pad}" y="${titleY}" font-family="${SANS}" font-size="26" font-weight="700" letter-spacing="-.4" fill="${C.white}">${esc(c.title)}</text>
${c.sub ? `<text x="${pad}" y="${titleY + 25}" font-family="${SANS}" font-size="14" fill="${c.accent}">${esc(c.sub)}</text>` : ""}
<g font-family="${SANS}" font-size="14.5" fill="${C.mute}">
${lines.map((l, k) => `  <text x="${pad}" y="${descY + k * 22}">${esc(l)}</text>`).join("\n")}
</g>
<rect x="${pad}" y="${H - 52}" width="${W - pad * 2}" height="1" fill="${C.line}"/>
<text x="${pad}" y="${H - 22}" font-family="${MONO}" font-size="13" fill="${C.text}" fill-opacity=".85">${esc(c.stack)}</text>
${meter}<text x="${mx}" y="${H - 22}" text-anchor="end" font-family="${MONO}" font-size="12" letter-spacing=".4" fill="${c.accent}">${esc(metaText)}</text>
</g>
</svg>`;
}

// ---------- stack panel ----------
import { readFileSync } from "node:fs";
const ICONS = JSON.parse(readFileSync(join(root, "tools", "icons.json"), "utf8"));
const lum = (hex) => { const n = parseInt(hex, 16); const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

function stack() {
  // [label, accent, items]; item = [text, iconKey?]
  const rows = [
    ["CORE BANKING", C.cyan, [["Symitar / Episys"], ["PowerOn"], ["SymXchange"], ["Banno plugins"], ["REST"], ["SOAP"]]],
    ["EDGE + BACKEND", C.blue, [["Workers", "cloudflare"], ["D1", "cloudflare"], ["R2", "cloudflare"], ["KV", "cloudflare"], ["Queues", "cloudflare"], ["Workflows", "cloudflare"], ["Durable Objects", "cloudflare"], ["Hono", "hono"], ["Drizzle", "drizzle"], ["Node.js", "nodedotjs"], ["Laravel", "laravel"], ["PHP", "php"], ["Postgres", "postgresql"], ["SQLite", "sqlite"], ["Supabase", "supabase"], ["Pocketbase", "pocketbase"]]],
    ["FRONTEND", C.green, [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["HTML", "html5"], ["CSS", "css"], ["Svelte 5", "svelte"], ["React", "react"], ["Vue", "vuedotjs"], ["SolidStart", "solid"], ["Lit", "lit"], ["Alpine.js", "alpinedotjs"], ["Tailwind", "tailwindcss"], ["Vite", "vite"]]],
    ["QUALITY + OPS", C.violet, [["Vitest", "vitest"], ["Playwright"], ["PHPStan"], ["Mutation testing"], ["GitHub Actions", "githubactions"], ["Self-hosted runners", "github"], ["Docker", "docker"], ["Coolify", "coolify"], ["Mattermost", "mattermost"]]],
    ["AI", C.amber, [["Claude Code", "claudecode"], ["Codex", "codex"], ["Hermes", "hermesagent"], ["Antigravity", "antigravity"], ["Agents SDK", "cloudflare"]]],
  ];
  const W = 1000, labelW = 190, x0 = 30 + labelW, maxX = W - 24, chipH = 34, gap = 10, rowPad = 18;
  let y = 12, body = "";
  rows.forEach(([label, color, items], ri) => {
    let x = x0, line = 0, chips = "";
    items.forEach(([text, key]) => {
      const w = Math.round(text.length * 7.4 + 52);
      if (x + w > maxX) { x = x0; line++; }
      const cy = y + rowPad + line * (chipH + gap);
      let mark;
      if (key) {
        const ic = ICONS[key];
        const fill = lum(ic.hex) < 0.28 ? C.text : "#" + ic.hex;
        mark = ic.inner
          ? `<g transform="translate(${x + 12} ${cy + 9}) scale(.667)" fill="${fill}">${ic.inner}</g>`
          : `<path transform="translate(${x + 12} ${cy + 9}) scale(.667)" d="${ic.path}" fill="${fill}"/>`;
      } else {
        mark = `<rect x="${x + 12}" y="${cy + 9}" width="16" height="16" rx="4" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-opacity=".6"/><text x="${x + 20}" y="${cy + 21}" text-anchor="middle" font-family="${MONO}" font-size="10" font-weight="700" fill="${color}">${esc(text[0])}</text>`;
      }
      chips += `<rect x="${x}" y="${cy}" width="${w}" height="${chipH}" rx="9" fill="${C.chip}" stroke="${C.line}"/>${mark}<text x="${x + 36}" y="${cy + 22}" font-family="${SANS}" font-size="13" fill="${C.text}">${esc(text)}</text>`;
      x += w + gap;
    });
    const rowH = rowPad * 2 + (line + 1) * chipH + line * gap;
    body += `<g><text x="30" y="${y + rowPad + 22}" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${color}">${label}</text>${chips}</g>`;
    if (ri < rows.length - 1) body += `<rect x="30" y="${y + rowH}" width="${W - 60}" height="1" fill="${C.line}"/>`;
    y += rowH;
  });
  const H = y + 12;
  const alt = rows.map(([l, , it]) => `${l}: ${it.map((i) => i[0]).join(", ")}`).join(". ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(alt)}">
<title>Stack</title>
<defs><radialGradient id="g" cx="${W}" cy="0" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blueDeep}" stop-opacity=".22"/><stop offset="1" stop-color="${C.blueDeep}" stop-opacity="0"/></radialGradient></defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="${C.panel}" stroke="${C.line}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#g)"/>
${body}
</svg>`;
}

write("banner.svg", banner());
write("stack.svg", stack());
[
  ["01", "Activity", "activity"],
  ["02", "Selected work", "work"],
  ["03", "Retired, still proud of", "retired"],
  ["04", "Stack", "stack"],
  ["05", "How I work", "how"],
  ["06", "Say hi", "hi"],
].forEach(([n, l, id]) => write(`sections/${id}.svg`, section(n, l)));

// ---------- project page headers ----------
function pageHeader(c) {
  const W = 1000, H = 150;
  const [level, tierWord] = TIERS[c.tier];
  const meta = `${tierWord} CODEBASE`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(c.title)}${c.sub ? ", " + esc(c.sub) : ""}">
<title>${esc(c.title)}</title>
<defs>
  <radialGradient id="g" cx="${W}" cy="0" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c.accent}" stop-opacity=".30"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#fff" stroke-opacity=".04"/></pattern>
  <linearGradient id="bar" x1="0" x2="1"><stop offset="0" stop-color="${c.accent}"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>
</defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="${C.panel}" stroke="${C.line}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#grid)"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#g)"/>
<rect x="36" y="1" width="120" height="2" fill="url(#bar)"/>
<text x="36" y="44" font-family="${MONO}" font-size="12" letter-spacing="2.4" fill="${c.accent}">${esc(c.cat.toUpperCase())}</text>
<text x="34" y="92" font-family="${SANS}" font-size="40" font-weight="700" letter-spacing="-1" fill="${C.white}">${esc(c.title)}</text>
${c.sub ? `<text x="36" y="122" font-family="${SANS}" font-size="16" fill="${C.mute}">${esc(c.sub)}</text>` : ""}
<text x="${W - 36}" y="${H - 26}" text-anchor="end" font-family="${MONO}" font-size="11.5" letter-spacing="1" fill="${C.dim}">${esc(meta)}</text>
</svg>`;
}
cards.filter((c) => c.page).forEach((c) => write(`pages/${c.page}.svg`, pageHeader(c)));
cards.forEach((c, i) => write(`cards/${cardFile(c, i)}`, card(c, i)));
writeFileSync(join(out, "cards.json"), JSON.stringify(cards.map((c, i) => ({ file: cardFile(c, i), title: c.title, desc: c.desc, page: c.page || null, href: c.href || null, size: c.size, tier: c.tier })), null, 1));
console.log("assets written:", cards.length, "cards");

// ---------- keep the README's card grid in step with the cards above ----------
import { readFileSync as _read } from "node:fs";
const readmePath = join(root, "README.md");
const readme = _read(readmePath, "utf8");
if (readme.includes("<!-- cards:start -->")) {
  const imgs = cards
    .map((c, i) => {
      const img = `<img src="assets/cards/${cardFile(c, i)}" alt="${esc(c.title)}. ${esc(c.desc)}" width="49%" />`;
      const href = c.page ? `projects/${c.page}.md` : c.href;
      return href ? `  <a href="${href}">${img}</a>` : `  ${img}`;
    })
    .join("\n");
  writeFileSync(readmePath, readme.replace(/<!-- cards:start -->[\s\S]*<!-- cards:end -->/, `<!-- cards:start -->\n<p align="center">\n${imgs}\n</p>\n<!-- cards:end -->`));
}
