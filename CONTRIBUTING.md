# Contributing

1. Fork the repository and create a branch.
2. `npm ci`, then `npm run dev`.
3. Before opening a pull request, run `npm test` and `npm run test:e2e`.
4. For interface changes, try a phone-sized screen in light and dark mode.

## A mistake in a question?

Open an issue with the first words of the question, the answer you expect and the syllabus section that supports it. That is the most useful contribution.

## Writing questions

- Write your own. Don't copy official sample exams, real exam questions or questions from other sites.
- Practice questions go into `app/js/data/practice-*.js`, one line each: objective, question, right answer, explanation, then three wrong options with the reason each is wrong.
- Only add at the end. A question's id comes from its place, and people's progress is saved under that id.
- The right answer should not stand out by its length. The tests check this.

## Official pages change

The Freshness workflow opens an issue when the official ISTQB page changed. Check for a new syllabus version, update what needs it, then close the issue. You can also start it by hand under **Actions**.

## Where things go

- Rules for exams, scoring and review belong in `app/js/engine.js` and must not touch the DOM. Add a unit test.
- Notes, examples, questions and terms belong in `app/js/data`.
- A screen is one file in `app/js/views`.
- A new file in `app` also needs a line in `app/sw.js`, so that it works offline. The tests check this too.

Please don't edit version numbers; the Deploy workflow does that and writes the version notes from your commit messages.

`scripts/badges.mjs` draws the README badges; no outside badge service is used. They follow new versions by themselves.
