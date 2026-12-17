# Team Contribution Plan: LearnHub

**Unit:** ICT930 Advanced Web Application Development · **Assignment 2**
**Due:** Friday 18 December 2026, 11:59pm
**Repository:** https://github.com/RabinT-afk/LearnHub
**Live app:** https://learnhub-ict930.netlify.app

Each member owns one area of the app, makes at least one real improvement to it from **their own GitHub account**, writes one section of the shared reflection, and reviews one teammate's pull request.

> This is the **plan**. The final Team Contribution Statement (`TEAM_CONTRIBUTION_TEMPLATE.md`) must describe what each person **actually** did, because markers compare it with the GitHub commit history.

---

## Summary

| | Rabin | Member B: [name] | Member C: [name] |
| --- | --- | --- | --- |
| **Role** | Platform, UI and deployment | Course discovery | Enrolment and progress |
| **Feature to add** | CI workflow (lint + tests) or dark mode | Duration filter + extra courses | Reset progress button + test |
| **Reflection section** | Industry relevance | Architecture and design decisions | Challenges and solutions |
| **Other writing** | README, screenshots | | Contribution statement draft |
| **Reviews PR of** | Member B | Member C | Rabin |

---

## Rabin: Platform, UI and deployment

**Owns**
- Project setup and tooling: Vite, ESLint, Prettier (`package.json`, `eslint.config.js`)
- Routing (`src/App.jsx`)
- Layout and header (`src/components/layout/`)
- Reusable UI components (`src/components/ui/`)
- Styles and design tokens (`src/styles/`)
- Deployment (`netlify.toml`, Netlify site)

**Done so far**
- Created the GitHub repository and pushed the project
- Deployed to Netlify and made the site public
- Updated the README with the live URL and repo link

**Feature to add** (pick one)
- **CI workflow:** add `.github/workflows/ci.yml` so GitHub runs `npm run lint` and `npm test` on every push and pull request.
- **Dark mode:** a toggle in the header that switches the colour tokens in `src/styles/tokens.css`, remembered in `localStorage`.

**Writes**
- README (team names, AI-use section)
- Screenshots in `screenshots/`
- Reflection: *Industry relevance* (~250 words)
- Individual reflection (~200 words)
- Final submission (ZIP, repo link, live URL)

**Reviews:** Member B's pull request

---

## Member B: Course discovery

**Owns**
- Data layer (`src/api/`, `src/hooks/useAsync.js`, `src/hooks/useCourses.js`)
- Course features (`src/features/courses/`)
- Pages: `HomePage.jsx`, `CoursesPage.jsx`, `CourseDetailPage.jsx`
- Mock data (`public/data/courses.json`)

**Feature to add**
- **Duration filter:** add a "Length" filter (e.g. *Under 3 h*, *3–4 h*, *Over 4 h*) to `CourseFilters.jsx`, with the filtering logic in `useCourseFilters.js`. Keep it in the URL like the other filters.
- **More courses:** add 2–3 new courses to `public/data/courses.json` in the same format.

**Writes**
- Reflection: *Architecture and design decisions* (~500 words)
- Individual reflection (~200 words)

**Reviews:** Member C's pull request

---

## Member C: Enrolment and progress

**Owns**
- Shared state (`src/context/`, including `enrolmentReducer.js`)
- Enrolment form and validation (`src/features/enrolment/`)
- Dashboard and progress chart (`src/features/dashboard/`)
- Pages: `EnrolPage.jsx`, `DashboardPage.jsx`
- Unit tests (`src/__tests__/`)

**Feature to add**
- **Reset progress:** a "Reset progress" button on each course card in the dashboard. It opens a confirmation pop-up (reuse `Modal`) and dispatches a new `RESET_PROGRESS` action in `enrolmentReducer.js`.
- **Test:** add a unit test for `RESET_PROGRESS` in `src/__tests__/enrolmentReducer.test.js`.

**Writes**
- Reflection: *Challenges and solutions* (~450 words)
- First draft of the Team Contribution Statement
- Individual reflection (~200 words)

**Reviews:** Rabin's pull request

---

## Everyone

- Commit from **your own GitHub account** with small, clear commit messages (e.g. `feat(courses): add duration filter`).
- Run `npm.cmd run lint` and `npm.cmd test` before opening a pull request.
- Write your **individual reflection in your own words**.
- Declare any AI use in the reflection, as the brief requires.

---

## How to contribute

1. Accept the GitHub collaborator invite (check your email or GitHub notifications).
2. Get the code and create a branch:
   ```
   git clone https://github.com/RabinT-afk/LearnHub.git
   cd LearnHub
   npm.cmd install
   git checkout -b feature/your-feature-name
   ```
3. Make your change and test it with `npm.cmd run dev` (opens at http://localhost:5173).
4. Commit and push your branch:
   ```
   git add .
   git commit -m "feat: describe your change"
   git push -u origin feature/your-feature-name
   ```
5. On GitHub, click **Compare & pull request**. Your reviewer checks it and merges it into `main`. Netlify then redeploys automatically.

> On Windows PowerShell, use `npm.cmd` instead of `npm` if you see *"running scripts is disabled"*. Plain `npm` works in Command Prompt.

---

## Timeline

| When | Goal |
| --- | --- |
| **Thu 17 Dec, night** | Everyone has the app running locally; features pushed as pull requests; reflection sections drafted |
| **Fri 18 Dec, afternoon** | Pull requests reviewed and merged; live site checked; reflection and contribution statement finalised |
| **Fri 18 Dec, by 9pm** | Rabin submits the ZIP, GitHub link and live URL, with all three names listed |
