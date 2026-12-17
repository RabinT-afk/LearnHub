# LearnHub: Team Reflection

ICT930 Advanced Web Application Development · Assignment 2

Team: Rabin [surname], [Member B name], [Member C name] · December 2026

## 1. Introduction

LearnHub is a React frontend for an online training platform. It lets learners discover courses, enrol through a validated form and track their progress lesson by lesson. We chose the Education / Training Platform scenario because its three user flows covered every mandatory requirement in the brief. Discovery needed asynchronous data, filters and a modal, and enrolment needed validated forms and user feedback. Progress tracking needed state shared across pages and a data visualisation.

Our central architectural idea was to separate the code into three layers: route-level pages, domain features and reusable UI components. Shared state was kept small and introduced only where several pages needed the same data. This reflection explains those decisions, the challenges we met while building and deploying the app, its relevance to industry practice, and what each of us learned. The app is live at [learnhub-ict930.netlify.app](https://learnhub-ict930.netlify.app) and the code is at [github.com/RabinT-afk/LearnHub](https://github.com/RabinT-afk/LearnHub).

## 2. Architectural choices

**Folder structure by responsibility.** We organised the code into `pages`, `features`, `components/layout`, `components/ui`, `context`, `hooks` and `api`. UI components such as `Button`, `Modal` and `FormField` know nothing about courses, so they could be reused in any project. Feature folders hold the domain logic, and pages only load data and compose features. The alternative, grouping files by type (all components together, all hooks together), would have meant fewer folders. However, with three people working at once it would have blurred who owned what and made merge conflicts more likely. The trade-off is more files and some indirection, which a newcomer must learn before making changes.

**Shared state with Context and a reducer.** Enrolments and lesson progress are needed by the header badge, the catalogue, the course page and the dashboard. We stored them in a React Context backed by `useReducer`, so every change is a named action (`ENROL`, `UNENROL`, `TOGGLE_LESSON`) handled by a pure function that we could unit test. We considered Redux Toolkit and Zustand, but the shared state is small and an extra library would add setup without clear benefit (Meta Open Source, n.d.-a). The limitation is that every consumer re-renders when enrolments change. We reduced this by memoising the context value and the course cards; a larger app would justify a dedicated store or split contexts.

**Keeping filters in the URL.** Search, category, level and sort are stored in the query string through React Router’s `useSearchParams` (Remix Software, n.d.). Filtered views can therefore be bookmarked and shared, and they survive a refresh and the back button. The cost is that values arrive as strings and must be validated, and the URL becomes part of the public interface.

**A defensive async data layer.** Our `useAsync` hook cancels outdated requests with `AbortController` and tags each result with the request it belongs to. Loading, success and error states are derived from that tag rather than set inside an effect. This design came from a lint rule that flagged calling `setState` directly in effects, which React’s documentation discourages because it causes extra renders (Meta Open Source, n.d.-b). Rewriting the hook made it more robust against stale responses, a common bug in single-page apps.

**Native browser features over libraries.** The modal uses the native `<dialog>` element, which provides focus trapping, Escape-to-close and an inert background (MDN Web Docs, n.d.). The progress chart is plain SVG and CSS. This kept the bundle small and gave us full control, but it means we maintain more of our own code than if we had used a component or charting library.

**Performance.** Pages are code-split with `React.lazy`, list items are wrapped in `React.memo`, filtering is memoised and search input is debounced. With only twelve courses these optimisations have little measurable effect. We included them because they establish patterns that would matter as the catalogue grows.

## 3. Challenges faced and solutions

**Running the project on Windows.** Our first `npm install` failed in PowerShell with the error “running scripts is disabled on this system”. Windows’ default execution policy blocks the `npm.ps1` wrapper script. Rather than lowering the system’s security setting, we ran `npm.cmd install`, which calls the same tool without the blocked script. We added this tip to the README so other team members, and markers, would not lose time on it.

**Pushing to GitHub with the wrong account.** The first `git push` returned a 403 error. Windows Credential Manager had saved a login for a different GitHub account, which had no permission on the repository. Removing the stored credential and signing in again with the correct account solved it. The lesson was that Git authentication is tied to the machine, not the project, which matters when one person uses more than one account.

**A rejected push and an accidental deletion.** A later push was rejected because the repository on GitHub contained a commit we did not have locally. The same commit had also deleted a documentation file we still needed. We restored the file, committed it, and then ran `git pull --rebase` before pushing again. This taught us to pull before pushing and to read the summary Git prints after each commit, where the deletion was visible.

**Deep links and a private deployment.** Single-page apps handle routes in the browser, so refreshing a page such as `/courses/react-fundamentals` on a static host normally returns a 404 error. A rewrite rule in `netlify.toml` serves `index.html` for every path, letting React Router take over. After the first deploy, Netlify also published the site privately, visible only to the account owner. The brief requires a public URL, so we made the site public and tested it in a private browser window, logged out, before submitting.

**Form usability.** Showing every validation error as soon as a user starts typing felt hostile, but showing them only on submit hid problems. We settled on showing errors when a user leaves a field, then updating them live. On submit, an error summary receives focus so keyboard and screen reader users hear what to fix.

## 4. Industry relevance

The brief describes a common industry arrangement: the backend already exists, and a frontend team must deliver a polished user experience on top of it. LearnHub reflects that separation. All data access goes through a small `api` module, so replacing the mock JSON with a real REST API would not require changes to any component.

Accessibility is a legal and commercial requirement, not an optional extra. In Australia, the *Disability Discrimination Act 1992* (Cth) applies to services delivered online, and WCAG 2.2 Level AA is the widely used technical benchmark (World Wide Web Consortium, 2023). Online learning platforms serve diverse users, including people using screen readers, keyboards or small screens. Building semantic HTML, labelled forms, visible focus and sufficient contrast from the start is cheaper than retrofitting them later.

Our workflow also mirrors professional practice. We used feature branches, pull requests reviewed by a teammate, automated linting with accessibility rules, unit tests and continuous deployment, where every merge to `main` updates the live site. These are the habits employers expect junior frontend developers to have, and practising them on a small project made them routine.

## 5. Individual reflections

### Rabin \[surname\]

*Starting draft: rewrite this in your own words before submitting.*

My role was platform, UI and deployment. I set up the project locally, created the GitHub repository and deployed the app to Netlify. Most of what I learned came from problems outside the code itself. I had not realised that PowerShell can block npm, or that Windows stores a GitHub login that can silently belong to the wrong account. Fixing the 403 error and the rejected push made me understand how Git authentication and remote history work, rather than just copying commands. Deploying taught me that “it works on my machine” is not enough: a single-page app needs a rewrite rule for deep links, and the site has to be checked logged out to confirm it is really public. I am proudest of getting a working, public deployment that redeploys on every push. On a real project, I would set up the repository, deployment and team access on the first day rather than near the deadline, so teammates can commit from the start.

### &#91;Member B name\]

*About 200 words, in your own words. Prompts: What did you build (course discovery and your added feature)? What did you learn that you did not know before? What did you struggle with and how did you solve it? How did you contribute to the team beyond code? What would you do differently?*

### &#91;Member C name\]

*About 200 words, in your own words. Prompts: What did you build (enrolment, dashboard and your added feature)? What did you learn that you did not know before? What did you struggle with and how did you solve it? How did you contribute to the team beyond code? What would you do differently?*

## 6. Declaration of AI use

We used Claude (Anthropic) during this assignment. It generated the initial project scaffold and component code, suggested the architecture and team plan, helped us troubleshoot setup, Git and deployment errors, and drafted parts of this reflection. Every team member reviewed, ran and tested the code before committing it, and we \[describe what you changed or extended yourselves, e.g. added the duration filter and reset-progress feature, and rewrote the individual reflections\]. All individual reflections are written in each member’s own words. *\[Edit this statement so it accurately describes how your team used AI.\]*

## References

MDN Web Docs. (n.d.). *&#60;dialog>: The Dialog element*. Mozilla. https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog

Meta Open Source. (n.d.-a). *React documentation*. https://react.dev/

Meta Open Source. (n.d.-b). *You might not need an effect*. React. https://react.dev/learn/you-might-not-need-an-effect

Remix Software. (n.d.). *React Router documentation*. https://reactrouter.com/

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/

*Disability Discrimination Act 1992* (Cth). https://www.legislation.gov.au/C2004A04426/latest
