# LearnHub: Course Discovery & Progress Tracking

LearnHub is a responsive React frontend for an online training platform. Learners can browse and search a course catalogue, view course details and syllabi, enrol through a validated form, and track their progress lesson by lesson on a personal dashboard.

Built for **ICT930 Advanced Web Application Development, Assignment 2** (Problem domain 3: Education / Training Platform).

| | |
| --- | --- |
| **Live demo** | [learnhub-ict930.netlify.app](https://learnhub-ict930.netlify.app) |
| **Repository** | [github.com/RabinT-afk/LearnHub](https://github.com/RabinT-afk/LearnHub) |
| **Hosting** | Netlify, auto-deployed on every push to `main` |

**Team:** Rabin [surname] ([student ID]) · [Member 2 name] ([student ID]) · [Member 3 name] ([student ID])

---

## Features

| Area | What it does |
| --- | --- |
| **Course catalogue** | Search by title, topic or instructor (debounced), filter by category and level, and sort by popularity, rating, length or A–Z. Filters are kept in the URL so views can be shared and bookmarked. |
| **Quick view modal** | Preview a course without leaving the catalogue. The modal is built on the native `<dialog>` element, so focus is trapped, Escape closes it, and focus returns to the button that opened it. |
| **Course details** | Breadcrumbs, learning outcomes, an expandable syllabus, and a sticky summary panel that shows your progress if you're enrolled. |
| **Enrolment form** | Validates name, email, study mode, a future start date, weekly hours (1–40), an optional goal with a character counter, and agreement to terms. Errors appear when you leave a field, and an error summary takes focus on submit. The submission is sent through a simulated async API, with a loading state on the button. |
| **My learning dashboard** | Summary stats, an SVG completion ring, a completion bar for each course, In progress / Completed filter tabs, lesson checklists that update progress instantly, and unenrolment with a confirmation modal. |
| **Feedback** | Toast notifications announced through an `aria-live` region, skeleton loaders, error states with retry, empty states, and a 404 page. |
| **Persistence** | Enrolments and progress are saved to `localStorage`, so they survive a page refresh. |

## Technology stack

- **React 19** with functional components and hooks
- **React Router 7** (`createBrowserRouter`) for client-side routing, with nested layout routes
- **Vite** for the dev server and production build
- **Context API + `useReducer`** for shared state
- **Plain CSS with design tokens** (custom properties), mobile-first
- **Vitest** for unit tests
- **ESLint** (including `jsx-a11y` accessibility rules and `react-hooks`) and **Prettier**
- **Netlify** (or Vercel) for hosting

There are no UI or chart libraries. Every component and the progress chart are hand-built.

## Getting started

Requires **Node.js 20+**.

```bash
git clone https://github.com/RabinT-afk/LearnHub.git
cd LearnHub
npm install
npm run dev          # http://localhost:5173
```

> **Windows PowerShell:** if you see *"running scripts is disabled"*, use `npm.cmd install` and `npm.cmd run dev`, or run the commands in Command Prompt.


| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run unit tests (Vitest) |
| `npm run lint` | Lint with ESLint (including accessibility rules) |
| `npm run format` | Format code with Prettier |

### Demo tips

- Add `?simulateError=1` to any URL (e.g. `/courses?simulateError=1`) to see the error state and the **Try again** button. The same flag makes enrolment submission fail, so you can see the form's server-error handling.
- To reset your progress, clear site data in your browser, or run `localStorage.removeItem('learnhub:enrolments')` in the console.

## Project structure

```
src/
├── api/                 # Data access: HTTP client + course API (mock JSON, simulated latency/errors)
├── components/
│   ├── layout/          # App shell: AppLayout, Header, Footer, PageHeader
│   └── ui/              # Reusable, domain-agnostic UI: Button, Modal, FormField, Badge, ProgressBar, StatusStates…
├── context/             # Shared state: EnrolmentContext (+ pure reducer), ToastContext
├── features/            # Domain features, each self-contained
│   ├── courses/         # CourseCard, CourseFilters, CourseQuickView, CourseSyllabus, useCourseFilters
│   ├── enrolment/       # EnrolmentForm, validateEnrolment
│   └── dashboard/       # EnrolledCourseCard, LessonChecklist, ProgressChart
├── hooks/               # Generic hooks: useAsync, useCourses, useDebouncedValue, useDocumentTitle
├── pages/               # Route-level components (code-split with React.lazy)
├── styles/              # tokens.css → base.css → components.css
├── utils/               # Pure helpers (progress maths, formatting)
└── __tests__/           # Unit tests
public/data/courses.json # Mock backend data
```

## Design decisions

**Layout / UI / feature separation.** `components/ui` knows nothing about courses, so `Button`, `Modal` and `FormField` could be reused in any project. `features/*` holds the domain logic, and `pages/*` only fetches data and composes features. This keeps components small and makes ownership clear when three people work on the code at once.

**State: local first, shared only where needed.** Form values, open modals, filter tabs and the mobile menu are local `useState`. Enrolments are needed in the header (badge count), the catalogue (Enrolled badge), the course page and the dashboard, so they live in `EnrolmentContext`. The context uses `useReducer` so every change is a named action (`ENROL`, `UNENROL`, `TOGGLE_LESSON`), and the reducer is a pure function with its own tests. We chose Context over Redux or Zustand because the shared state is small and adding a library would not pay for itself.

**URL as state for filters.** Search, category, level and sort are stored in the query string (`useSearchParams`). Filtered views can be bookmarked, survive a refresh and work with the browser back button.

**Async data layer.** `useAsync` cancels in-flight requests with `AbortController` and tags each result with its request key. Status (loading, success or error) is worked out from that key instead of being set inside an effect, which avoids extra re-renders and stale responses. The API module caches the catalogue, so moving between pages doesn't re-download it.

**Performance.** Pages are code-split with `React.lazy`. `CourseCard` and `EnrolledCourseCard` are wrapped in `React.memo` and receive stable callbacks. Filtering and dashboard statistics are memoised with `useMemo`, the context value is memoised, and search input is debounced.

**Accessibility (WCAG 2.2 AA).**
- Semantic landmarks, a skip link, and one `<h1>` per page.
- Focus moves to `<main>` on each route change and the document title updates.
- Every input has a label. Errors are linked with `aria-describedby` and `aria-invalid`, and an error summary takes focus on submit.
- The native `<dialog>` handles focus management in modals.
- Toggle buttons use `aria-pressed`.
- The progress chart has a visually hidden data table.
- Text contrast is at least 4.5:1, and focus rings are visible.
- Touch targets are 44px.
- `prefers-reduced-motion` is respected.
- `eslint-plugin-jsx-a11y` runs on every lint.

**Responsive design.** Styles are mobile-first, with breakpoints at 640px, 768px and 960px. The navigation collapses to a toggle menu, and grids switch between `auto-fill` and fixed columns.

## Deployment

The app is a static single-page app. `netlify.toml` and `vercel.json` add the rewrite to `index.html` needed so deep links (e.g. `/courses/react-fundamentals`) don't return a 404 on refresh. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Screenshots

Desktop and mobile screenshots are in [`screenshots/`](screenshots/).

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Home | `desktop-1-home.png` | `mobile-1-home.png` |
| Catalogue (filtered) | `desktop-2-catalogue.png` | `mobile-2-catalogue.png` |
| Quick view modal | `desktop-3-quickview.png` | `mobile-3-quickview.png` |
| Course details | `desktop-4-detail.png` | `mobile-4-detail.png` |
| Enrolment form validation | `desktop-5-form-errors.png` | `mobile-5-form-errors.png` |
| Dashboard | `desktop-6-dashboard.png` | `mobile-6-dashboard.png` |
| Error state | `desktop-7-error.png` | `mobile-7-error.png` |

## Future work

- Connect to a real REST API, replacing `api/client.js` (no component changes needed).
- Add user authentication so progress syncs across devices.
- Add component tests with React Testing Library and an automated axe accessibility audit.
- Add a dark theme using the existing design tokens.

## Acknowledgement of AI use

_Declare any AI assistance here and in your reflection, as required by the CIHE academic integrity policy: which tool you used, what it was used for, and how your team reviewed and changed the output._
