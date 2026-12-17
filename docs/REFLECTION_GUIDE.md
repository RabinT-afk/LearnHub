# Reflection Guide (1,500–2,000 words)

This is a **structure and set of talking points**, not the reflection itself. The rubric rewards *critical* and *insightful* reflection on **your team's** decisions. Markers can tell generic text from a real account, and the individual section must be in each person's own words. Use APA 7 and declare any AI use, as the brief requires.

Rubric target (HD): "highly insightful and critical reflection on the team's architectural decisions, challenges, solutions, and industry relevance… equitable contribution… professional, coherent, error-free… APA referencing and acknowledgement of… AI use accurate and complete."

---

## Suggested structure and word budget

| Section | Words | Who drafts |
| --- | --- | --- |
| 1. Introduction | ~150 | Anyone |
| 2. Architectural choices | ~500 | Member B |
| 3. Challenges and solutions | ~450 | Member C |
| 4. Industry relevance | ~250 | Member A |
| 5. Individual reflections (one each) | ~150–200 × 3 | Each member, in their own words |
| 6. AI-use declaration + references | not counted* | Anyone |

\*Check with your lecturer whether references count toward the word limit.

---

## 1. Introduction
- What problem LearnHub solves and for whom
- Why you picked this domain over the other two options
- One sentence previewing your main architectural idea (layout/UI/feature separation plus a small shared state)

## 2. Architectural choices
To make this *critical*, give the alternative you rejected and the trade-off for each decision.

- **Folder structure by responsibility** (`ui` / `layout` / `features` / `pages`). Alternative: grouping by file type only. Trade-off: more folders, but clear ownership with three people working in parallel.
- **Context + `useReducer` vs Redux Toolkit / Zustand.** The shared state is small (enrolments and toasts). What would make you switch? Many unrelated consumers re-rendering, or a need for devtools or middleware.
- **URL query string as filter state vs component state.** Benefits: shareable links, back button support. Cost: values are strings and need parsing.
- **`useAsync` derives status from a request key** instead of calling `setState` inside the effect. This came from a real lint error (`react-hooks/set-state-in-effect`), and you can discuss why the rule exists (React docs: *You Might Not Need an Effect*).
- **Native `<dialog>` vs a custom modal or library.** You get focus trap, Escape and inert background for free; the cost is older browser support.
- **No UI or chart library.** More control and a smaller bundle, but more of your own code to maintain.
- **Performance choices** (`React.lazy`, `memo`, `useMemo`, debounce). Be honest about which ones measurably matter at 12 courses and which are there for scale.

## 3. Challenges and solutions
Pick 3–4 problems you actually ran into. Possible candidates from this codebase:
- Deep links returning 404 after deploying (SPA rewrite)
- Lint rules flagging `setState` inside effects, and redesigning `useAsync` and the mobile menu to fix it
- Form UX: when to show errors (on blur vs while typing) and moving focus to the error summary
- Keeping shared state consistent between the catalogue badge, course page and dashboard
- Merge conflicts or coordinating three people on one codebase, and how your PR workflow handled it

For each: **problem → what you tried → what worked → what you'd do differently.**

## 4. Industry relevance
- The brief's scenario: the backend exists and the frontend team delivers the user experience. Your `api/` layer is the seam where a real API would plug in.
- Accessibility as a legal and commercial requirement: in Australia, the *Disability Discrimination Act 1992*; internationally, WCAG 2.2 AA.
- Professional workflow: branches, PRs, linting, tests, preview deployments.
- The EdTech and corporate L&D context: why progress visibility matters for learner retention.

## 5. Individual reflection (each member, in their own words)
Prompts:
- What did *I* build, and what am I proudest of?
- What did I learn that I didn't know before Week 1?
- One thing I struggled with and how I got past it
- How did I contribute to the team beyond code (reviews, communication, docs)?
- What would I do differently on a real project?

## 6. AI-use declaration
Your brief requires this. State the tool, what it was used for (e.g. scaffolding, code suggestions, grammar), and how the team **reviewed, tested and changed** the output.

---

## Starter references (APA 7, verify each before you use it)

- Meta Open Source. (n.d.). *React documentation*. https://react.dev/
- Meta Open Source. (n.d.). *You might not need an effect*. React. https://react.dev/learn/you-might-not-need-an-effect
- Remix Software. (n.d.). *React Router documentation*. https://reactrouter.com/
- MDN Web Docs. (n.d.). *\<dialog\>: The Dialog element*. Mozilla. https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
- World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
- Vite. (n.d.). *Vite documentation*. https://vite.dev/guide/

A couple of peer-reviewed or industry sources (e.g. on SPA architecture, accessibility in e-learning, or component-based design) will strengthen the "academic writing and referencing" criterion. Your library database is the best place to find them.
