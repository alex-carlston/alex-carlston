<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/skip-a-pay.svg" alt="Skip-a-Pay. One rules engine behind Banno and Episys." width="100%" />

**One skip-a-payment that Banno online banking and branch staff both run, with the same rules.** It's built on Jack Henry's own Banno V2 program, and Banno's JSON contract is unchanged, so the Banno front end runs it with no change except the name of the PowerOn it calls.

## The idea

A skip-a-pay program behind the member's app and another that staff run in Episys can drift apart, and then the member gets a different answer depending on who they ask. This turns the rules into one shared library that both channels call.

<p align="center">
  <img src="../assets/shots/skip-a-pay/01-can-skip.png" alt="Branch screen showing which loans can skip and which cannot, with the reason" width="100%" />
</p>
<p align="center"><sub>The branch screen shows exactly what Banno would show the member: the loans that can skip and the loans that can't, with the reason for each.</sub></p>

## How it works

1. **Banno calls the program as it always did.** The V3 program answers in the same JSON, so nothing changes in the app.
2. **Staff open the same code in Episys.** A branch screen runs the same library: look up an account, see what Banno would offer and why, skip, then check the due dates, tracking record, fee, note and automatic payments.
3. **The rules are settings.** Every rule is off until the credit union turns it on: charge-offs on other and joint accounts, share warnings, skip caps for a loan, a loan type or the whole account, a required payment between skips, loans paid too far ahead, and more.
4. **The fee goes where you want it,** from a share or added to each skipped loan. Staff can choose per loan, and override users can waive it.
5. **Automatic payments move with the skip,** so the member isn't charged for the payment they just skipped. If one can't move, the result says so.

<p align="center">
  <img src="../assets/shots/skip-a-pay/02-pick.png" alt="Picking which loans to skip" width="49%" />
  <img src="../assets/shots/skip-a-pay/03-review.png" alt="Review step with new due dates, the fee and the disclosure" width="49%" />
  <img src="../assets/shots/skip-a-pay/04-result.png" alt="Result of a skip showing a payment that posted and an automatic payment that did not move" width="49%" />
  <img src="../assets/shots/skip-a-pay/05-settings.png" alt="Settings screen with help text for how often a member can skip" width="49%" />
</p>
<p align="center"><sub>Pick the loans, review the new dates and the disclosure, then see exactly what happened, including the automatic payment that didn't move. Settings come with help text and checks as you type.</sub></p>

## Things I'm proud of

- **A reason for every refusal, and a trace.** The Tools tab lists every rule for every loan with its setting, what was found, and ok or FAIL, so "why can't I skip?" is answerable in seconds.
- **A settings screen instead of a config file.** Help for each setting, checks as you type, a review of every change before saving, and a backup of the previous file. It can import an existing V1 or V2 settings file and show each setting in V3's names before you commit.
- **Permissions by privilege group.** Who can change settings, who can only look at settings, reports and Tools, and who can override, each as a list or range like `25,30-32`.
- **An audit trail.** A monthly log with a line for every loan skipped, a separate error log for every skip that fails or whose automatic payments didn't move, an email to the team that can fix it, and a Reports tab that reads the year's logs with totals, filters and a CSV copy.
- **116 written test cases,** with a printable acceptance checklist for running them on a test system.

<p align="center">
  <img src="../assets/shots/skip-a-pay/07-tools-trace.png" alt="Tools tab tracing every rule for a loan that cannot skip" width="49%" />
  <img src="../assets/shots/skip-a-pay/06-reports.png" alt="Reports tab with totals, filters and a copyable log" width="49%" />
</p>

<sub>All screens use a sample member and test accounts. Built on Jack Henry's Banno V2 program (R. Robison). Rules that match a credit union's existing staff skip program were written from a description of what it checks, and no licensed Jack Henry code is included.</sub>
