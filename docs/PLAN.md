# Team Plan: LearnHub (ICT930 Assignment 2)

**Due:** Friday 18 December 2026, 11:59pm · **Weight:** 35% · **Team size:** 3

## 1. Why this domain

We chose the Education / Training Platform because its three core flows each cover a different part of the rubric:

| Flow | Rubric requirements it covers |
| --- | --- |
| Course discovery | Async data loading, loading and error states, search, filters, sort, modal, URL state |
| Enrolment | Forms with validation, async submit, user feedback, accessibility of forms |
| Progress tracking | Shared state across pages, persistence, dynamic UI updates, data visualisation |

## 2. How the requirements map to the code

| Brief requirement | Where it lives |
| --- | --- |
| Client-side routing | `App.jsx` (6 routes, nested layout, lazy pages, 404) |
| Layout / UI / feature separation | `components/layout`, `components/ui`, `features/*` |
| Local + shared state | `useState` in features · `EnrolmentContext` + `ToastContext` |
| Mock JSON + async loading | `public/data/courses.json`, `api/client.js`, `hooks/useAsync.js` |
| Loading + error states | `components/ui/StatusStates.jsx` (skeleton, spinner, error with retry, empty) |
| Forms with validation | `features/enrolment/EnrolmentForm.jsx`, `validateEnrolment.js` |
| Dynamic UI | Search, filter chips, sort, quick-view modal, tabs, lesson checkboxes, toasts, mobile menu |
| Responsive | Mobile-first CSS, `styles/components.css` breakpoints |
| Accessibility | See README "Accessibility". ESLint `jsx-a11y` enforces it on every lint |
| Performance | `React.lazy`, `memo`, `useMemo`, debounced search, cached catalogue |
| Deployment | `netlify.toml` / `vercel.json`, `docs/DEPLOYMENT.md` |
| Testing | `src/__tests__` (Vitest, 18 tests) |

## 3. Who owns what

Each member owns one vertical slice, reviews another member's pull request, and writes one section of the shared reflection.

| | Member A: Platform & UI | Member B: Course discovery | Member C: Enrolment & progress |
| --- | --- | --- | --- |
| **Code** | Vite/ESLint/Prettier setup, `components/layout`, `components/ui`, `styles/`, routing in `App.jsx`, deployment | `api/`, `hooks/useAsync` + `useCourses`, `features/courses/`, `HomePage`, `CoursesPage`, `CourseDetailPage`, mock data | `context/`, `features/enrolment/`, `features/dashboard/`, `EnrolPage`, `DashboardPage`, unit tests |
| **Docs** | README, deployment section, screenshots | Reflection: architecture and data flow | Reflection: challenges and solutions; Team Contribution Statement draft |
| **Reviews** | B's PRs | C's PRs | A's PRs |

## 4. Git workflow

1. Member A creates the GitHub repo, protects `main`, and adds the other two as collaborators.
2. Each piece of work goes on a branch named after the feature (`feature/course-filters`, `feature/enrolment-form`, `chore/deploy-netlify`).
3. Make small commits with clear messages, e.g. `feat(courses): add level filter chips with aria-pressed`, `fix(form): reject start dates in the past`.
4. Open a PR, get one review from a teammate, run `npm run lint && npm test` before merging, and squash-merge or merge.
5. Everyone commits from their **own** GitHub account. Markers check the commit history against the contribution statement.

## 5. Timeline

| Day | Goals |
| --- | --- |
| **Mon 14** | Repo set up. Everyone runs the app locally and reads the code in their slice. Agree on the plan. |
| **Tue 15** | Each member adds their slice via PRs, adapts it and makes it their own: rename or rebrand, adjust the data, extend a feature (ideas below). |
| **Wed 16** | Feature freeze by evening. Deploy to Netlify and test every route on the live URL, on a phone and a desktop. |
| **Thu 17** | Fix bugs, run an accessibility pass (keyboard-only walkthrough, browser Lighthouse/axe), take final screenshots, draft the reflection. |
| **Fri 18** | Finish the reflection and contribution statement. One member zips the project (without `node_modules`) and submits the ZIP, repo link and live URL before 11:59pm. |

### Ideas for making it your own (each adds a talking point for the reflection)

- **B:** "Save for later" wishlist, pagination or infinite scroll, or swap the mock JSON for a public API.
- **C:** Weekly study goal tracker using `weeklyHours`, a dark mode toggle with the design tokens, or an "export progress" button.
- **A:** Theme and branding, a Lighthouse/axe audit with fixes recorded in the README, or a GitHub Actions workflow running lint and tests on every PR.

## 6. Submission checklist

- [ ] App runs from a clean clone with `npm install && npm run dev`
- [ ] Live URL works, including refreshing on `/courses/react-fundamentals` and `/dashboard`
- [ ] README has team names, live URL, repo URL and an AI-use declaration
- [ ] At least 6 screenshots (desktop + mobile) in `screenshots/`
- [ ] Reflection is 1,500–2,000 words, APA 7 references, AI use declared
- [ ] Team Contribution Statement, 1–2 pages
- [ ] Every member has meaningful commits under their own account
- [ ] ZIP excludes `node_modules` and `dist`
