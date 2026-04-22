# Contributing to YouTube Monetization Progress Tracker

First off, thanks for wanting to help. This project stays useful because creators and developers push small improvements into it.

## Ways to Contribute

There's no "only developers" rule here. All of these count:

- Report a bug you hit while using the tool
- Suggest a new feature (Shorts view tracker, dark mode, a regional language version)
- Fix a typo in the README or the UI
- Improve the math or logic in `script.js`
- Translate the tool into another language
- Share the tool on Reddit, Twitter/X, or a creator Discord

## Reporting a Bug

Open a GitHub Issue and include:

1. What you expected to happen
2. What actually happened
3. Your browser and OS (Chrome on Windows 11, Safari on iPhone, etc.)
4. Steps to reproduce it
5. A screenshot if you have one

Issue templates are already set up, so just pick "Bug Report" and fill in the form.

## Suggesting a Feature

Open an Issue using the "Feature Request" template. Keep it short:

- What the feature is
- Why a creator would want it
- A rough idea of how it might look (optional)

If several people upvote it, we'll prioritise the build.

## Submitting Code (Pull Request)

1. Fork this repo.
2. Create a branch off `main` with a short, descriptive name:
   - `feature/shorts-tracker`
   - `fix/mobile-layout`
   - `docs/readme-typo`
3. Make your change.
4. Test it in at least two browsers (Chrome plus Firefox or Safari).
5. Commit with a clear message:
   - `feat: add Shorts views tracker`
   - `fix: progress bar overflow on small screens`
   - `docs: clarify watch-hour steps for phone users`
6. Push your branch and open a Pull Request.
7. Fill in the PR description. If the change is visual, paste a before/after screenshot.

## Code Style

Nothing strict. Please try to:

- Match the existing indentation (2 spaces)
- Keep the tool dependency-free (no frameworks, no npm packages)
- Avoid adding analytics, trackers, or any third-party scripts
- Keep calculations in plain JavaScript, readable to a beginner
- Write CSS that works without a build step

## Things We Won't Merge

- Anything that sends user data off the browser
- Third-party tracking, analytics, or ads
- Features that need a login or API key
- Large frameworks that turn this into a build-required project

The whole point of this tool is: no login, no tracking, no build step. That's the line.

## Adding a New Language

Translations are very welcome. If you want to add Hindi, Tamil, Telugu, Spanish, or any other language:

1. Create a folder like `/hi/` or `/ta/` at the repo root
2. Copy `index.html` into it
3. Translate the text content (leave all `id=""`, class names, and script tags alone)
4. Open a PR

## Questions

Stuck on something? Open a "Question" discussion or tag an issue with `question`. We reply within a day or two.

Thanks for making the tool better.
