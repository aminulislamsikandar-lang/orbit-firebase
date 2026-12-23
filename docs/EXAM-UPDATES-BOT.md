# Exam updates bot

Twice a day (08:00 and 18:00 IST) a GitHub Action opens the official notice pages listed in `seo-content/exam-sources.json`.
New notices are **published automatically**: the entries are committed to `main` and the site is deployed, so `/exam-updates/` stays fresh
with no manual work. The pages are built by `build-seo.js` during the deploy.

It is a plain script, not an AI model. It only copies what the official page says: the title is the link text (or the notice text written
right before a short "(View)" link), the link is the official link, the category comes from fixed keywords, and a date is used only if the
page prints one. `addedAt` is the day the bot first saw the notice (used for ordering and shown as "Added" when there is no notice date).

## One-time setup
1. GitHub repo > Settings > Actions > General > Workflow permissions: "Read and write permissions", and tick "Allow GitHub Actions to create and approve pull requests".
2. Deploy key: Google Cloud Console > IAM > Service accounts > create one for project `orbitai-9feb8`, give it the role **Firebase Hosting Admin**,
   create a JSON key, and save the whole JSON text as the repository secret `FIREBASE_SERVICE_ACCOUNT`
   (Settings > Secrets and variables > Actions). Without it, notices are still saved to `main`, but the site is not deployed (the run shows a warning).
   If the deploy fails with a permission error, the message names the missing role: add it to the service account.
3. Actions tab > "Exam updates check" > Run workflow. The first run of every NEW source only remembers its current links (baseline, nothing is published).
   From the next run on, new links become notices.
4. Open the run page: the report (summary) lists, per source, links found, notices published, warnings, and "Needs a person" items.

## Safety net
- If one run finds more than 25 new notices (for example the site changed its layout), nothing is published. ONE pull request,
  "Exam updates: review drafts", is opened instead: open each link, fix or delete wrong rows in `seo-content/exam-updates.json`, merge, deploy.
- If no official page can be read at all, the run turns red (GitHub emails you).
- To remove a wrong notice: delete its entry in `seo-content/exam-updates.json`, commit and deploy (the seen-file remembers it, so it stays gone).
- If branch protection stops the bot from pushing to `main`, allow "github-actions" to bypass it, or the bot cannot auto-publish.
- Before you `git push` your own work, run `git pull --rebase` because the bot also commits to `main`.
- Entries older than 180 days are not shown on the site; an exam page shows at most its 40 newest notices.

## What it will not do
- No date found: no `publishedAt` is written. No category keyword matched: the notice goes to "Needs a person" in the report, not into the JSON.
- Only https links on `*.gov.in`, `*.nic.in` or hosts in `allowHosts`. It reads robots.txt and skips a page it may not open.
- It cannot read dates inside a PDF; a PDF link is published without a notice date.

## Adding an exam
Add a source in `exam-sources.json` with the OFFICIAL page that lists that exam's notices:
`{ "name": "apsc-notices", "url": "https://...", "exam": "apsc-cce", "include": ["cce", "combined competitive"] }`
`exam` is a slug from `exam-data.js`. For one page covering several exams use `routes` (regex on the notice title, see the ADRE example).
`include` / `exclude` are words in the link text. Test by hand first: `node scripts/exam-updates-check.js` (dry run, writes nothing).

## If the Action cannot reach a site
Many government sites block foreign servers, and GitHub's runners are outside India. The run then shows a warning ("HTTP 403" or
"fetch failed") and, if every source fails, turns red. Then run the same script from your own computer: Windows Task Scheduler,
twice a day, action `node scripts\exam-updates-check.js --write` in this folder, then commit `seo-content/` and open the PR yourself.

## AI search agent (Gemini + Google Search) - switched off
It is switched off (`"agent": { "enabled": false }`) because Google Search has no free quota: without billing every request fails with HTTP 429.
Turn it on only if you enable billing for the Gemini key.

Besides reading the official pages, `scripts/exam-updates-agent.js` asks Gemini (with Google Search) once per exam in `exam-data.js`:
"which notices were published in the last 45 days on official sites?". The AI only finds LEADS. The script then checks each lead itself:
https on an official host, Gemini really used search sources from the same site, the link opens (robots.txt respected), and for an
HTML page the notice title is on the page. A date is written only if the AI's date is printed on the opened page. A PDF is not read,
so it is drafted without a date. Anything that fails goes to "Needs a person" in the PR and never into `exam-updates.json`.

One-time setup (never send the key to anyone, not even to Claude):
1. Get a key at https://aistudio.google.com/apikey
2. GitHub repo > Settings > Secrets and variables > Actions > New repository secret. Name `GEMINI_API_KEY`, value = the key.
3. Actions > "Exam updates check" > Run workflow. The first run of the agent only remembers links (baseline), like the page checker.
Without the secret the agent is skipped with a warning and the page checker still runs. Tune it in `exam-sources.json` under `"agent"`
(`enabled`, `days`, `maxDrafts`, `maxExams`, `models`). Model names change over time: set a repository variable or edit `models` if
Google retires one (the script also tries `gemini-flash-latest`). Search grounding is billed per search query after the free monthly
allowance; 17 exams x 2 runs a day is about 1000 queries a month. Official hosts: `*.gov.in`, `*.nic.in`, and `allowHosts` (includes `ac.in`).
