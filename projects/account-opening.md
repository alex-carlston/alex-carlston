<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/account-opening.svg" alt="Account Opening. From first question to funded account." width="100%" />

**A mobile-first way to become a member, from the first question to a funded account, with a staff side that sees every application and every place it stalls.** It's one SvelteKit app on Cloudflare Workers with D1, and it creates the membership, savings and checking in Symitar through the core's APIs. It runs against a sandbox core today.

<p align="center">
  <img src="../assets/shots/account-opening/01-match.png" alt="Two sliders for monthly debit card spending and usual balance, with a live estimate of what each account would earn per year" width="24%" />
  <img src="../assets/shots/account-opening/02-best-match.png" alt="The best-match account already chosen above first name, phone and email fields" width="24%" />
  <img src="../assets/shots/account-opening/03-picker.png" alt="The account picker with the best match, estimated dollars per year, and the other accounts" width="24%" />
  <img src="../assets/shots/account-opening/04-code.png" alt="Six digit code entry with the phone number masked" width="24%" />
</p>
<p align="center"><sub>Two sliders in, a best-fit account out, with what it would earn the applicant each year. Then name, phone and email, and a texted code.</sub></p>

## The flow

1. **Match.** Two questions about how the person banks feed a small recommendation engine, which opens the next screen with the best account already chosen and an estimate of dollars per year. The other accounts are one tap away.
2. **Confirm the phone.** A 6-digit code by text, or by email if they prefer. Codes are salted and hashed, expire in 10 minutes, allow 5 tries and throttle resends. Arriving by a texted link counts as confirmed.
3. **Verify identity.** A hosted ID check (photo, selfie and liveness) returns the applicant to a verify screen prefilled from their ID: SSN, address, eligibility and a digital banking username.
4. **Open.** The core creates the membership, savings and checking. The applicant lands on a funding step (preset amounts, debit card, link a bank, or later).
5. **Done.** Welcome text and email, digital banking sign-in, routing and account numbers, and a prompt to add a joint owner.

<p align="center">
  <img src="../assets/shots/account-opening/05-verify.png" alt="Verify step prefilled from the ID with eligibility confirmed" width="24%" />
  <img src="../assets/shots/account-opening/06-fund.png" alt="Funding step after the account opens" width="24%" />
  <img src="../assets/shots/account-opening/07-done.png" alt="Finished screen with sign-in prompt, routing and account numbers and next steps" width="24%" />
</p>
<p align="center"><sub>Verify, fund and done. Data in these screens is made up, and the ID result is a stand-in.</sub></p>

## It handles real life

- **Joint owners** get their own link, do their own ID and SSN check, and are added to the core as a joint name.
- **Minors under 16** name a parent or guardian, who verifies and confirms the minor's SSN. The account opens with the minor as primary and the guardian as joint.
- **Businesses** go through a separate path: legal details, 25%+ owners and a control person, then staff review. Nothing is written to the core automatically.
- **Branch mode.** "Member's at my desk?" starts a fresh application on the staff device, with banker wording, and tags the channel and the rep.
- **Resume anywhere.** Resume links, and every form action re-checks the step order on the server.

## Making it safe to write to a core

- **Failures don't lose people.** If the core write fails after the ID check passes, the applicant lands on a review screen and staff see it in a queue. Nothing is lost.
- **Half-succeeded calls are expected.** The account-creation call can create the account and then reject the banking preference. That case is logged with the new account number so staff can finish it.
- **Usernames are checked against the core** before opening, and if one is taken between verify and open, the account still opens and the banking step asks for another.
- **Passwords never pass through the app.** A temporary password is set on the core with a reset forced at first sign-in, and only the password is texted. The app never reads it back.
- **Addresses are standardized,** rejecting undeliverable, missing-unit and mail-service addresses.
- **Privacy by design.** After 60 days idle an application keeps its tracking stats and loses everything personal. Account documents are versioned in object storage, so each member's record points at exactly what they accepted.

## The staff side

<p align="center">
  <img src="../assets/shots/account-opening/08-staff-queue.png" alt="Staff applications list filtered to needs attention" width="49%" />
  <img src="../assets/shots/account-opening/09-staff-detail.png" alt="Application detail with member, account and activity" width="49%" />
</p>
<p align="center"><sub>A "Needs attention" queue (review, banker to finish, digital banking failed) and a detail page with everything but the SSN, plus every message sent.</sub></p>

- Staff can **finish on this device** (texts a fresh code the member reads aloud), re-send a link, mark resolved with a note, or text a member the application.
- Access sits behind **Cloudflare Access plus an email sign-in link**, then three roles: basic, manager (reports and exports) and admin.
- **Reports** show started vs opened by day, the funnel, where applicants came from, campaigns and products, with all attribution captured server-side. There are no ad scripts on the page, and a button exports offline conversions for Google Ads.
- A **"a dollar for your thoughts" survey** goes out 15 minutes after an account opens.

<p align="center">
  <img src="../assets/shots/account-opening/10-staff-reports.png" alt="Reports with started vs opened chart, funnel, sources and campaigns" width="70%" />
</p>

<sub>Screens use sample applicants and a local test build. The identity check and address lookup are stand-ins in these captures.</sub>
