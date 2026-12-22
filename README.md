# Corita K — interactive project demonstrations

A compact showcase of digital-product workflows and design thinking. Each public example is a **new, simplified, independently authored synthetic demo**, not the original private source code or a released installable application. No client, school, personal-account or real file data is included.

## Explore

[Open the interactive website](https://khdodoke-hue.github.io/portfolio-project-demos/)

| Project | What you can try | Preview |
|---|---|---|
| [GitHub Learning Assistant](docs/learning/index.html) | Hover over English GitHub-style interface controls to reveal Traditional Chinese explanations and operation cautions; use keyboard focus or tap in this simulation. | [Screenshot](docs/assets/learning-preview.png) |
| [Local File Reviewer](docs/file-reviewer/index.html) | Choose a sample to keep, validate the synthetic group, inspect a dry-run record, and simulate a changed file. | [Screenshot](docs/assets/file-reviewer-preview.png) |
| [IELTS 7.5 Journey](docs/ielts/index.html) | Explore a fictional streetscape and start a sample reading activity. | [Screenshot](docs/assets/ielts-preview.png) |
| [Photo Studio](docs/photo-studio/index.html) | Filter synthetic color cards; mark review items and check protected samples. | [Screenshot](docs/assets/photo-studio-preview.png) |
| [TrendScout](docs/trendscout/index.html) | Sort/filter fictional opportunities and inspect the evidence status. | [Screenshot](docs/assets/trendscout-preview.png) |
| [Candly](docs/candly/index.html) | Edit fictional token quantities and compare sample arithmetic scenarios. | [Screenshot](docs/assets/candly-preview.png) |
| [Expense Tracker](docs/expense-tracker/index.html) | Filter fictional payment records and inspect computed totals. | [Screenshot](docs/assets/expense-tracker-preview.png) |

## Run the demonstration

Download this repository and serve the `docs` folder using any static web server, or open `docs/index.html` locally. No dependencies, account, API key, or external request is needed. Each example holds state only in the current page.

## Validation boundaries

- In an isolated headless Chromium session, all seven public examples passed interaction and layout checks at 1440, 390 and 320 CSS pixels. The checks produced no HTTP requests or page errors, and detected no horizontal overflow. Screenshots were captured from the actual independent examples, not rendered mockups.
- The real private Learning Assistant candidate is 3.2.0-dev.7. Its recorded 105 JavaScript and 20 Python unit tests passed; complete browser integration and release acceptance have not been verified. The candidate has 254 bilingual glossary terms across six task categories. The public sample does **not** claim that the original extension was installed or accepted.
- The real private Local File Reviewer candidate is v0.2.0-rc.1. Its recorded 93 synthetic workflow/smoke assertions passed; real-file testing, iCloud and native picker acceptance remain unverified. The public simulation does not access or alter files or perform real hash validation; its example match labels are illustrative.

- The remaining five public cases likewise demonstrate only synthetic, limited workflows. They do not use real photographs, official exam questions, financial records, externally sourced metrics, trading functions, or private accounts.

The independent public examples do not publish the original repositories, private commit history, source documents or credentials. The underlying projects remain private.
