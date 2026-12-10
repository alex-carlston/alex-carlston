<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/reports.svg" alt="Reports and KPIs. The board's numbers, inside Symitar." width="100%" />

**The numbers a credit union's board and managers ask for, living inside the core's own screens.** Reports is a full dashboard suite: key ratios with targets, 25 months of trends, branch comparisons, account survival curves, and the batch reports the credit union already prints, all readable without leaving Symitar.

<p align="center">
  <img src="../assets/shots/reports/01-board.png" alt="Board tab with headline tiles, plain-sentence summary, branches and delinquency" width="100%" />
</p>
<p align="center"><sub>The Board tab: headline tiles with change since last month, a plain-sentence summary, branches and delinquency by days late.</sub></p>

## How it works

1. **Nightly and weekly batch jobs do the heavy lifting.** PowerOn extract jobs write compact summary files from the core's data (`EXTRACT.REPORTS`, a weekly trends job, an on-demand account-history job).
2. **The screen never walks records.** The program just sends those files' lines to the page, along with the Sym's date. The page parses them, so opening Reports is fast no matter how big the credit union is.
3. **Everything is built from the shared component library:** tiles, bar and line charts, donuts, sortable tables, and a dialog for drill-downs. A click or Enter on any bar, month, tile or row opens the detail behind it.
4. **The sentences are rules, not AI.** The "In brief" list is made from the numbers by fixed rules, the same every time. Nothing is fetched and nothing is guessed.
5. **Every view prints, copies to Excel and saves as CSV.**

## KPIs with goals

<p align="center">
  <img src="../assets/shots/reports/02-kpis.png" alt="KPI dashboard grouped into growth, balance sheet, loan quality, pricing and members, each tile with a trend line and an on target, watch or off target mark" width="100%" />
</p>
<p align="center"><sub>Key ratios in five groups, each with its change from last month, a trend line, and an On target, Watch or Off target mark.</sub></p>

Each KPI has a goal, a watch level and an owning department, all set by the credit union in an admin screen with starting defaults underneath. The summary at the top counts how many are on target, and tiles can be laid out by group or by department. There are no made-up peer figures: if the data isn't in the files, it isn't shown.

<p align="center">
  <img src="../assets/shots/reports/03-kpi-detail.png" alt="A single KPI opened to show how it is worked out, why it matters, its goal and a 13-month chart with a table" width="100%" />
</p>
<p align="center"><sub>Open any KPI to see how it's worked out, why it matters, and its months as a chart and a table.</sub></p>

## Compare, drill down, find the problem

<p align="center">
  <img src="../assets/shots/reports/04-branches.png" alt="Branches compared in a sortable table with five small charts for one branch against the credit union" width="49%" />
  <img src="../assets/shots/reports/05-delinquency.png" alt="Stacked bars of late loans by loan type and by branch" width="49%" />
  <img src="../assets/shots/reports/06-members.png" alt="Members by age and tenure, products per member, an e-statements donut and the products members hold" width="100%" />
</p>
<p align="center"><sub>Branches side by side with their own trends, delinquency by loan type and by branch, and a profile of who the members are.</sub></p>

## Things I like about it

- **Survival curves for accounts.** The History tab uses an on-demand job over every account there has ever been: of each year's new accounts, what share is still open after 1, 2, 3, 5 and 10 years, why closed accounts closed, and how long they stayed.
- **Honest about gaps.** If the weekly job hasn't run, the screen says which job is missing and still shows the nightly charts.
- **Batch reports without Print Control.** The reports the credit union's jobs already print are readable in the screen, with find, print and copy.
- **One scroll for the page.** No scrolling boxes inside cards. Tables page instead, and the tabs stay in view.

<p align="center">
  <img src="../assets/shots/reports/07-batch-reports.png" alt="Batch report list and a closed accounts report with find highlighting" width="100%" />
</p>

<sub>Every figure shown is sample data from a fictional credit union.</sub>
