// Draws assets/activity.svg: the last 90 days of contributions across the accounts
// below, summed by day, with a 7-day average line and the average per day. Only counts are read, never repo names or code.
//
//   ACTIVITY_TOKEN=<classic PAT, read:user only> node tools/build-activity.mjs
//
// Private contributions only show up for an account that has
// "Include private contributions on my profile" turned on.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ACCOUNTS = ["alexcuspire", "alex-carlston"];
const token = process.env.ACTIVITY_TOKEN || process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
if (!token) throw new Error("Set ACTIVITY_TOKEN (a read:user token)");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "assets"), { recursive: true });

const C = { bg: "#09090b", panel: "#0f0f12", line: "#27272a", text: "#e4e4e7", mute: "#a1a1aa", dim: "#71717a", white: "#fafafa", blue: "#3080ff", blueDeep: "#155dfc", cyan: "#00d3f3" };
const SANS = "Poppins, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'SF Mono', ui-monospace, Consolas, 'Liberation Mono', monospace";
const LEVELS = ["#17171b", "#0e2a66", "#1447b8", "#2f7bff", "#7fd6ff"];

const DAYS = 90;
const to = new Date();
const from = new Date(to.getTime() - (DAYS + 7) * 86400000);
const query = `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;

async function calendar(login) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json", "user-agent": "profile-activity" },
    body: JSON.stringify({ query, variables: { login, from: from.toISOString(), to: to.toISOString() } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`${login}: ${JSON.stringify(json.errors || json)}`);
  return json.data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays);
}

const perDay = new Map();
for (const login of ACCOUNTS) {
  for (const d of await calendar(login)) perDay.set(d.date, (perDay.get(d.date) || 0) + d.contributionCount);
}

const all = [...perDay.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([date, n]) => ({ date, n }));
const days = all.slice(-DAYS);
const total = days.reduce((s, d) => s + d.n, 0);
const perDayAvg = total / days.length;
const active = days.filter((d) => d.n > 0).length;
let run = 0, longest = 0;
for (const d of days) { run = d.n > 0 ? run + 1 : 0; longest = Math.max(longest, run); }

// 7-day trailing average, using the week before the window so the line starts full
const idx0 = all.length - days.length;
const avg7 = days.map((_, i) => {
  const win = all.slice(Math.max(0, idx0 + i - 6), idx0 + i + 1);
  return win.reduce((s, d) => s + d.n, 0) / win.length;
});

// cap the scale at the 95th percentile so one huge day doesn't flatten the rest
const sorted = days.map((d) => d.n).sort((a, b) => a - b);
const cap = Math.max(5, sorted[Math.floor(sorted.length * 0.95)] || 5);
const fmt = (n) => n.toLocaleString("en-US");
const one = (n) => (n >= 100 ? Math.round(n).toString() : n.toFixed(1));

const W = 1000, H = 330, gx = 36, gw = W - gx * 2, top = 138, ch = 116, base = top + ch;
const step = gw / days.length, bw = Math.max(3, step - 3);
let bars = "", ticks = "", lastMonth = -1;
days.forEach((d, i) => {
  const x = gx + i * step;
  const h = d.n === 0 ? 2 : Math.max(3, (Math.min(d.n, cap) / cap) * ch);
  const clipped = d.n > cap;
  bars += `<rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${d.n === 0 ? "#1d1d22" : clipped ? "#7fd6ff" : "#2f7bff"}"><title>${d.date}: ${d.n}</title></rect>`;
  const dt = new Date(d.date + "T00:00:00Z");
  if (dt.getUTCMonth() !== lastMonth && (lastMonth !== -1 || dt.getUTCDate() <= 20)) {
    lastMonth = dt.getUTCMonth();
    ticks += `<rect x="${x.toFixed(1)}" y="${base + 6}" width="1" height="6" fill="${C.dim}"/><text x="${(x + 4).toFixed(1)}" y="${base + 22}" font-family="${MONO}" font-size="11" fill="${C.dim}">${dt.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase()}</text>`;
  }
});
const line = avg7.map((v, i) => `${i ? "L" : "M"}${(gx + i * step + bw / 2).toFixed(1)} ${(base - Math.min(1, v / cap) * ch).toFixed(1)}`).join(" ");

const stat = (x, big, label) => `<text x="${x}" y="68" font-family="${SANS}" font-size="38" font-weight="700" letter-spacing="-1" fill="${C.white}">${big}</text><text x="${x}" y="92" font-family="${MONO}" font-size="11" letter-spacing="1.8" fill="${C.dim}">${label}</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Last 90 days: ${fmt(total)} contributions, an average of ${one(perDayAvg)} per day, active on ${active} of ${days.length} days, longest streak ${longest} days.">
<title>Contributions, last 90 days</title>
<defs>
  <radialGradient id="g" cx="${W}" cy="0" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blueDeep}" stop-opacity=".28"/><stop offset="1" stop-color="${C.blueDeep}" stop-opacity="0"/></radialGradient>
  <linearGradient id="avg" x1="0" x2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity=".55"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
</defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="${C.panel}" stroke="${C.line}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#g)"/>
${stat(36, one(perDayAvg), "CONTRIBUTIONS PER DAY, 90-DAY AVERAGE")}
${stat(440, fmt(total), "LAST 90 DAYS")}
${stat(640, `${active}<tspan font-size="20" fill="${C.dim}" font-weight="500">/${days.length}</tspan>`, "ACTIVE DAYS")}
${stat(830, longest + "d", "LONGEST STREAK")}
<rect x="${gx}" y="${top}" width="${gw}" height="1" fill="${C.line}" opacity=".6"/>
${bars}
<path d="${line}" fill="none" stroke="url(#avg)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
${ticks}
<g font-family="${MONO}" font-size="11" fill="${C.dim}">
  <text x="${gx}" y="${H - 18}">UPDATED ${to.toISOString().slice(0, 10)} · ALL REPOS, PRIVATE INCLUDED, COUNTS ONLY</text>
  <rect x="${W - 330}" y="${H - 28}" width="10" height="10" rx="2" fill="#2f7bff"/><text x="${W - 314}" y="${H - 18}">DAY</text>
  <rect x="${W - 262}" y="${H - 28}" width="10" height="10" rx="2" fill="#7fd6ff"/><text x="${W - 246}" y="${H - 18}">OFF THE SCALE</text>
  <rect x="${W - 130}" y="${H - 24}" width="22" height="3" rx="1.5" fill="${C.cyan}"/><text x="${W - 100}" y="${H - 18}">7-DAY AVG</text>
</g>
</svg>`;

writeFileSync(join(root, "assets", "activity.svg"), svg);
console.log({ total, perDay: +perDayAvg.toFixed(1), active, longest, cap, accounts: ACCOUNTS.length });
