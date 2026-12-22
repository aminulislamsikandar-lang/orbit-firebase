# Exam updates bot

Twice a day (08:00 and 18:00 IST) a GitHub Action opens the official notice pages listed in `seo-content/exam-sources.json`.
When it finds a link it has not seen before, it drafts an entry for `seo-content/exam-updates.json` and puts all drafts in ONE pull
request called "Exam updates: review drafts". Nothing goes live until you merge it and deploy (the `/exam-updates/` pages are built
by `build-seo.js` during `firebase deploy`).

It is a plain script, not an AI model. That is on purpose: it only copies what the official page says, so it cannot invent a date.

## One-time setup
1. GitHub repo > Settings > Actions > General > Workflow permissions: tick "Allow GitHub Actions to create and approve pull requests".
2. Actions tab > "Exam updates check" > Run workflow (first run). It only REMEMBERS the links already on each page (baseline) and opens
   a small PR with `exam-updates-seen.json`. Merge it. From the next run on, new notices become drafts.

## Reviewing a PR (2 minutes)
For every row in the PR description: open the source link, confirm the title, category and date, then fix or delete the entry in
`seo-content/exam-updates.json` inside the PR. A row with no date has no `publishedAt`: add it from the notice, or leave it out.
Merge, then deploy as usual. To ignore a notice for good, delete its entry and still merge (the seen-file remembers it).
Closing the PR without merging makes the same drafts come back in the next run.

## What it will not do
- No date found: no `publishedAt` is written. No category keyword matched: the notice goes to "Needs a person", not into the JSON.
- Only https links on `*.gov.in`, `*.nic.in` or hosts in `allowHosts`. It reads robots.txt and skips a page it may not open.
- It never publishes by itself.

## Adding an exam
Add a source in `exam-sources.json` with the OFFICIAL page that lists that exam's notices:
`{ "name": "apsc-notices", "url": "https://...", "exam": "apsc-cce", "include": ["cce", "combined competitive"] }`
`exam` is a slug from `exam-data.js`. For one page covering several exams use `routes` (regex on the notice title, see the ADRE example).
`include` / `exclude` are words in the link text. Test by hand first: `node scripts/exam-updates-check.js` (dry run, writes nothing).

## If the Action cannot reach a site
Many government sites block foreign servers, and GitHub's runners are outside India. The run then shows a warning ("HTTP 403" or
"fetch failed") and, if every source fails, turns red. Then run the same script from your own computer: Windows Task Scheduler,
twice a day, action `node scripts\exam-updates-check.js --write` in this folder, then commit `seo-content/` and open the PR yourself.

## AI search agent (Gemini + Google Search)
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
