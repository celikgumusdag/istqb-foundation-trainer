<p align="center">
  <img src="app/icons/icon-192.png" alt="" width="112">
</p>

<h1 align="center">Foundation Exam Trainer</h1>

<p align="center">
  <a href="https://github.com/celikgumusdag/istqb-foundation-trainer/blob/main/package.json"><img src="docs/badges/version.svg" alt="Version"></a>
  <a href="https://github.com/celikgumusdag/istqb-foundation-trainer/blob/main/VERSIONS.md"><img src="docs/badges/version-notes.svg" alt="Version notes"></a>
</p>

<p align="center">
  Find out where you stand before you book the exam.<br>
  Free practice for ISTQB® Foundation Level (CTFL v4.0), on phone and tablet. No account, no ads.
</p>

<p align="center">
  <a href="https://celikgumusdag.github.io/istqb-foundation-trainer/"><img src="docs/open.svg" alt="Open it" width="180"></a>
</p>

<p align="center">
  <br>
  <a href="https://github.com/celikgumusdag/istqb-foundation-trainer/actions/workflows/test.yml"><img src="../../blob/badges/ci.svg?raw=true" alt="CI status"></a>
  <a href="https://github.com/celikgumusdag/istqb-foundation-trainer/actions/workflows/deploy.yml"><img src="../../blob/badges/deploy.svg?raw=true" alt="Deploy status"></a>
  <br>
</p>

<p align="center">
  <img src="docs/badges/syllabus.svg" alt="CTFL syllabus version">
  <img src="docs/badges/questions.svg" alt="Number of questions">
</p>

## Screenshots

### Phone

| Overview | Practice | Score report |
| :---: | :---: | :---: |
| <img src="docs/screenshots/overview.png" alt="Readiness bar with the pass mark, and a deck of chapter cards" width="220"> | <img src="docs/screenshots/practice.png" alt="An answered question with a reason under each wrong option" width="220"> | <img src="docs/screenshots/report.png" alt="Score report of a passed practice exam" width="220"> |

### Tablet

| Notes | Overview in dark mode |
| :---: | :---: |
| <img src="docs/screenshots/tablet-notes.png" alt="Study notes with a worked example" width="360"> | <img src="docs/screenshots/tablet-dark.png" alt="The six chapter cards in dark mode" width="360"> |

## The trainer

- **Four full practice exams** with the official number of questions per chapter and K-level. Practice never shows their questions.
- **445 questions**, among them long scenarios, matching and "select TWO". Each wrong option says why it is wrong.
- **An honest score.** The report says how many of the 40 questions you had seen before.
- **Calculation exercises** with new numbers every time and the working shown.
- **Notes for all 64 learning objectives**, with a diagram or worked example for every topic.
- **A glossary of 114 terms** with search, spaced review and a term quiz.
- **Yours alone.** Progress stays in your browser. It works offline and can be added to the home screen.

### How the questions are made

They are original, written with the help of AI and checked by automated tests for structure, not by an independent expert. Once a month a workflow compares the official ISTQB page with the month before and opens an issue when it changed. Found a mistake? [Open an issue](https://github.com/celikgumusdag/istqb-foundation-trainer/issues). Before the real exam, also take the free official sample exams on [istqb.org](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/).

## Local development

See [REQUIREMENTS.md](REQUIREMENTS.md) for everything you need.

```bash
git clone https://github.com/celikgumusdag/istqb-foundation-trainer.git
cd istqb-foundation-trainer
npm ci
npm run dev
```

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Serves the app on http://localhost:8080 |
| `npm test` | Checks questions, exams, scoring and offline files |
| `npm run test:e2e` | Browser tests on phone, tablet and desktop sizes (Playwright; run `npx playwright install chromium` once) |

## Architecture

Plain HTML, CSS and JavaScript modules, without a build step. GitHub Pages serves the `app` folder as it is.

```mermaid
flowchart LR
  data["data<br>questions, notes, terms"] --> engine["engine<br>exams, scoring, review"]
  generators["generators<br>calculation exercises"] --> engine
  engine --> views["views<br>one file per screen"]
  store["store<br>browser storage"] <--> views
  views --> main["main<br>routing, input"]
```

### Project structure

```text
app/
├── js/data/    # Syllabus, notes, examples, questions, glossary
├── js/views/   # Overview, study, practice, exams, glossary
├── js/         # Exam rules, exercises, diagrams, storage, routing
├── css/        # Stylesheet
├── fonts/      # Red Hat Display and Text (OFL)
├── icons/      # App icons
└── sw.js       # Offline copy
scripts/        # Local server, versions, badges, freshness check
tests/          # Unit tests, and Playwright in e2e/
```

## Disclaimer

This is an unofficial study aid. It is not affiliated with, endorsed or sponsored by ISTQB®, which is a registered trademark of the International Software Testing Qualifications Board.

All questions are original, written with the help of AI and based on the CTFL v4.0.1 syllabus. They are not real exam questions and were not reviewed by an independent expert. A good score here does not guarantee that you pass the exam. The app is provided as is, without any warranty.

## Support

<p align="center">Finding this useful? You can support its development.</p>

<p align="center">
  <a href="https://github.com/sponsors/celikgumusdag"><img src="docs/sponsor.svg" alt="Sponsor me" width="180"></a>
</p>
