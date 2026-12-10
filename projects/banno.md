<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/banno.svg" alt="Banno Growth Widgets. A rules engine and admin console behind a Banno widget." width="100%" />

**A member growth experience that runs inside Banno online banking, and the admin console that lets a credit union run it without a developer.** The widget is a mobile-first iframe. The whole thing runs on one Cloudflare Worker with D1, and it signs members in through Banno.

<p align="center">
  <img src="../assets/shots/banno/01-home.png" alt="Widget home with a pre-approved loan slide, reward tiles and quick actions" width="24%" />
  <img src="../assets/shots/banno/02-roundup.png" alt="A RoundUp landing page inside the widget" width="24%" />
  <img src="../assets/shots/banno/03-quickcash-terms.png" alt="QuickCash amount slider and term buttons with live pricing" width="24%" />
  <img src="../assets/shots/banno/05-quickcash-funded.png" alt="QuickCash funded confirmation with the loan summary" width="24%" />
</p>
<p align="center"><sub>What the member sees: a home screen that adapts to them, landing pages behind each offer, and a complete emergency-loan flow from the offer to funded.</sub></p>

## How it works

1. **The API builds the member's payload and the widget only renders it.** One shared type file is the contract between the Worker and the UI.
2. **Named rules decide everything.** In the admin, someone defines a rule like "hasMoneyMarket = a share of type 10 that's open", and sees it evaluated live as true or false for a sample member.
3. **Each widget is a list of steps.** Steps run top to bottom and the first match wins, for example *no credit card → show Apply*, *no Cash Back card → show Upgrade*, *$5+ cash back this year → show progress*, otherwise *show an ad encouraging use*.
4. **Every offer has its own "hide when" rule.** Ads hide for members with bad addresses or recent charge-offs, while their own progress keeps showing.
5. **Edits go to a draft.** An admin previews it, then publishes, which keeps it as a version that can be restored.

<p align="center">
  <img src="../assets/shots/banno/06-admin-rules.png" alt="Admin rules with live true or false badges" width="49%" />
  <img src="../assets/shots/banno/07-admin-steps.png" alt="A widget's steps with a live preview of the selected state" width="49%" />
</p>
<p align="center"><sub>Rules in plain language with a live result for the sample member. Each widget's steps, with a live preview of what the member sees in that state.</sub></p>

## The admin console

- **Publish and history.** Admin edits save to a draft that's previewed before it goes live. Publishing keeps a version, shows what changed field by field, and is blocked while anything points at a missing rule, state or page.
- **A/B tests.** A widget state can carry a second version of its copy. Half of members see it, and Analytics compares the two.
- **Persistent tags.** Every offer state, promo, catalog item and page has a tag that never changes (like `promo.promo_auto`), so analytics survive renames.
- **Analytics.** A view → tap → convert funnel for each offer and state, with month-to-date, monthly, year-to-date and last-year views.
- **A payload inspector** with a "Why" tab that shows which step matched and which rule it tested, so "why did this member see that?" always has an answer.

<p align="center">
  <img src="../assets/shots/banno/08-admin-publish.png" alt="Publish and history with a field-by-field diff and a version list" width="49%" />
  <img src="../assets/shots/banno/09-admin-analytics.png" alt="Analytics funnel and an A/B test table" width="49%" />
  <img src="../assets/shots/banno/10-admin-why.png" alt="The Why tab showing which step and rule matched" width="100%" />
</p>
<p align="center"><sub>Publishing with a field-by-field diff, conversion funnels with an A/B comparison, and the "Why" view that explains every decision the engine made.</sub></p>

## An emergency loan, end to end

The QuickCash flow starts with a pre-approved offer and a short education step that splits into two paths: an instant no-credit-check loan, or a personal-loan referral. The amount slider only goes down from the pre-approval, and the term options come from the admin's rate grid. The API checks the chosen terms against that table, prices the loan and books it. Documents are shown, the member signs with a typed name, and funded loans land in "My loans" with their documents.

<p align="center">
  <img src="../assets/shots/banno/04-quickcash-esign.png" alt="Documents list, confirmations and a typed signature" width="32%" />
</p>

## Running it

It runs as a Banno plugin: members sign in through Banno (Jack Henry's Garden test institution), the Worker keeps a small record of conclusions per member, and a stand-in for the in-credit-union executor settles their requests from a queue. A public demo of the plugin is at [BannoCloudflarePublic](https://github.com/alex-carlston/BannoCloudflarePublic).

<sub>Everything shown is sample data for a sample member.</sub>
