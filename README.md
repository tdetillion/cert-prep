# Cert Prep

Study guides for tech certifications. Static site, no build step. Currently has Salesforce, Tableau and Slack exams.

## Edit an exam

Each exam is one file in `content/`:

- `tips`: a list of sentences, shown under "Tips". The section is hidden while the list is empty: `"tips": ["First tip.", "Second tip."]`
- `topics`: name, weight and an optional `focus` note
- `questions`: `topic` and `answer` count from 0, so `"answer": [2]` means the third option. List two numbers for a "choose 2" question.
- `checked`: update this date when you check the facts against the official guide

Use straight quotes, and put a comma between list items but not after the last one.

## Add an exam

Copy a file in `content/`, then add its file name (without `.json`) and card name to `EXAMS` in `assets/common.js`. Add a 4:3 picture with the same name to `assets/art/`, such as `assets/art/slack-consultant.svg`. Give it a color under "Each exam's color" in `assets/theme.css`. Don't use official badges or logos.

## Change the look

Fonts, colors (including one per exam), corner shape and card size are all in `assets/theme.css`, with a note beside each one.

## Preview

Run `python3 -m http.server 8123`, then open http://localhost:8123.

## Question policy

Questions must be original and based on public exam guides and documentation. Never add questions remembered from a real exam.

## Disclaimer

Independent project. Not affiliated with or endorsed by any certification provider.
