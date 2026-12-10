<p align="center"><a href="../README.md">← back to the profile</a></p>

<img src="../assets/pages/symdev.svg" alt="SymDev. A real toolchain for PowerOn." width="100%" />

**PowerOn finally gets an editor, a linter and a CI pipeline.** SymDev is a VS Code extension, a command line and a GitHub Action for writing, checking and releasing PowerOn programs on Symitar, derived from the open-source RepDev.

## What's in the box

- **`core`:** a Symitar session over SSH, ported from RepDev, with a single dependency.
- **`language`:** offline PowerOn language intelligence written from scratch: tokenizer, analyzer, diagnostics and formatter, with no dependencies.
- **`vscode`:** the extension. Highlighting, hover docs and completion for every record, field, function and `@` variable, snippets, and Connect, Open, Upload, Check, Install and Run commands. Ships as one `.vsix`.
- **`cli`:** `symdev check --changed`, `install --changed`, `ls`, `get`, `put` and `run`, for CI runners and the `symdev` GitHub Action.

<p align="center">
  <img src="../assets/shots/symdev/01-record-explorer.png" alt="Record explorer: every record and field in the Symitar data dictionary, searchable" width="49%" />
  <img src="../assets/shots/symdev/02-hover.png" alt="Hover docs on a PowerOn field" width="49%" />
  <img src="../assets/shots/symdev/03-problems.png" alt="An undefined variable flagged in the Problems panel" width="49%" />
  <img src="../assets/shots/symdev/04-formatter.png" alt="The PowerOn formatter" width="49%" />
</p>
<p align="center"><sub>The record explorer searches the whole Symitar data dictionary. Hover shows what a field is, the language service flags mistakes as you type, and the formatter lines code up.</sub></p>

## How a change reaches production

1. **Branch, then pull request.** PowerOn lives in a git repo like any other code.
2. **CI checks it on a test Sym.** The action runs on a self-hosted runner inside the credit union's network, uploads only what changed and runs Symitar's own error check. Results appear as a table in the job summary and as inline errors on the pull request.
3. **Merge.** After the merge, the install to production waits in a `production` environment for change-board approval.
4. **Demand installs.** A repo can list which PowerOns run on demand. CI installs those on the test Sym, plus any listed program that includes a changed file, so regressions show up before production. Pull requests get a reminder if a changed file has a `DEMAND` header but isn't listed.

<p align="center">
  <img src="../assets/shots/symdev/05-run-panel.png" alt="Run panel with queues and recent runs on the test Sym" width="49%" />
  <img src="../assets/shots/symdev/06-diff.png" alt="Diff of a PowerOn file against the version last pulled from the Sym" width="49%" />
</p>
<p align="center"><sub>Run programs and watch the queue from inside the editor, and diff a file against what's on the Sym.</sub></p>

## Details I like

- Passwords are asked for once and kept in VS Code's secret storage, never in settings or the repo.
- **Get Data Files** pulls new and changed batch extracts into the workspace.
- A first-run walkthrough adds your first Sym with a short wizard, so there's no settings JSON to edit.
- It installs without admin rights.

<sub>Screens come from a demo repo on a test Sym.</sub>
