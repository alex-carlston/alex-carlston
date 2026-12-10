<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/engagement.svg" alt="Engagement. The staff workspace inside Symitar." width="100%" />

**A modern staff workspace that lives inside Symitar.** A member service rep opens one screen and sees the whole relationship: what needs attention, what to talk about, shares, loans, cards and notes. About 55 tools hang off it, all built from one shared library of roughly 240 components.

<p align="center">
  <img src="../assets/shots/engagement/01-hub.png" alt="The Member Engagement hub with needs-attention items, offers, shares, loans, cards and notes for a sample member" width="100%" />
</p>
<p align="center"><sub>The Engagement hub for a sample member. Needs attention and Talk about on the left, accounts in the middle, cards and notes on the right.</sub></p>

The numbers side has its own page: [Reports & KPIs](reports.md).

## How a screen works

1. **The PowerOn program stays small.** It reads the member's data, checks the rules, posts, and streams a starter page of about 20 lines plus a block of data.
2. **The screen itself is TypeScript web components,** built with Lit and Tailwind, and published to Cloudflare. The Sym holds no copy of the UI.
3. **Member data never goes to the UI host.** It travels between the page and the core only. The page's content security policy lets it load code from the UI host, post forms to the Symitar client, and connect nowhere else, with three explicit exceptions for specific tools.
4. **Posts are a form back to the program,** which runs the library's action and answers with fresh data. The cached files make the redraw quick.
5. **A data contract keeps the two sides honest.** Each screen names the contract it speaks. If the Sym code is older than the screen, the page says which program to reinstall. If it's newer, the page says the UI needs publishing.

<p align="center">
  <img src="../assets/shots/engagement/02-contacts.png" alt="The Contacts tool opened as a drawer over the hub" width="49%" />
  <img src="../assets/shots/engagement/03-cards.png" alt="Cards tool with limits, card actions and card notes" width="49%" />
  <img src="../assets/shots/engagement/04-history.png" alt="Transaction History search with filters" width="49%" />
  <img src="../assets/shots/engagement/06-warnings.png" alt="Warning code management with a selected warning" width="49%" />
</p>
<p align="center"><sub>Tools open over the hub: contacts for everyone on the account, cards with their limits and actions, transaction history with search, and warning code management.</sub></p>

## One library, many tools

- **Quick, frequent work opens inside the hub** as a drawer or modal: cards, contacts, fees, holds, notes, warnings, coin deposit, courtesy pay and Banno.
- **A complex one-purpose tool is its own program** that the hub starts: donations, direct deposit, CD rate match, the courtesy pay and medical loans.
- **One tool, one set of code,** whichever way staff open it.
- **The library holds the standards:** a note, a warning, a transfer, a fee, an email. A program holds only its own rules.
- **A gallery page for every family of components,** each shown in every state on sample data, which doubles as the visual test bed.

<p align="center">
  <img src="../assets/shots/engagement/08-gallery.png" alt="The component gallery showing the member layer and charts" width="49%" />
  <img src="../assets/shots/engagement/07-collections.png" alt="Collections work screen with a Today's work card" width="49%" />
</p>
<p align="center"><sub>The component gallery, and a collections work screen with a "Today's work" card comparing me to the team.</sub></p>

## The engineering around it

- **A call graph picks the install list.** After any change, a script follows each PowerOn program's calls to work out exactly which programs need reinstalling, and writes the install job. The Sym compiles includes into each program, so this keeps the rest of the credit union running the library it was installed with.
- **The lint knows what the Sym refuses.** Names over 32 characters, lines over 132, a field the record doesn't have, call depth, include count. Checks run in a second or two before a push, and each rule is proven to fire on a scratch copy.
- **CI runs on my own hardware.** Browser checks run on self-hosted runners labelled for the project, three jobs side by side, and a merge script refuses unless both the pull request's run and the main branch's last run are green.
- **One library version,** shown in every page header, so you can always see which build a screen is running.
- **No eval.** The page reads its data block as data, so no inline script is needed or allowed.
- **Dark and light themes** come from one set of tokens.

<sub>All screens use a fixed sample member and sample data.</sub>
