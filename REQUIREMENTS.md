# Requirements

What you need to use or work on Foundation Exam Trainer.

## To use it

- A current browser with JavaScript enabled, on a phone, tablet or computer.
- A network connection for the first visit; afterwards it also works offline.

## To develop it

- Git
- Node.js 22.12 or newer, with npm
- Chromium for the browser tests: `npx playwright install chromium`
- Dependencies: `npm ci` installs the exact versions in `package-lock.json`. Only the browser tests need them.

## To publish your own copy

- A GitHub repository with **Settings → Pages → Source** set to **GitHub Actions**.
