# LearnHub: Team Reflection

ICT930 Advanced Web Application Development · Assignment 2

Team: Rabin Tharu (260710), Akshar Himmatbhai Jetani (260675), Kader Jahan Sakib (260068) · December 2026

## 1. Introduction

LearnHub is a React application which provides functionality of an e-learning system such as browsing courses, signing up using a validated form and monitoring course progress on a lesson basis.

We selected the Education / Training Platform scenario as it contained all the required requirements for the project in the three different user flows. Asynchronous data, filtering and modal were required for discovery, validated forms and user feedback for enrolment and state sharing between pages and data visualisation for progress tracking.

The main concept behind the application was to have three levels of code - pages (route level), features and components. Also minimal shared state was used only when it was required by multiple pages. This document describes our choices, problems faced during development and deployment, industrial applicability and personal take aways from the project.

The app is live at  and the code is at .

## 2. Architectural choices

**Folder structure by responsibility.** The structure of the code was divided into pages, features, components/layout, components/ui, context, hooks and api by organised. Components like Button, Modal, Form Field etc. are Ui components and are not related to courses and can be used in any project. Features contain the business logic, and pages just fetch data and combine features.

It would have been possible to have less folders if the code was organised by type (all components in one folder, all hooks in another folder etc.) but with three people working simultaneously it would have been difficult to understand ownership and would have caused more merge conflicts. The downside is more files and some indirection which needs to be understood by a new person to make changes.

**Shared state with Context and a reducer.** The information about enrolments and lessons is used by the header badge, the list of courses, the course page and the dashboard. For this we used a React Context with useReducer to have a set of actions (ENROL, UNENROL, TOGGLE_LESSON) which can be easily unit tested. We looked at Redux Toolkit and Zustand but for the size of the shared state there is not much advantage in using another library (Meta Open Source, n.d.-a). The downside is that all the components will re-render on changes to the enrolments. This was mitigated by memoising the context value and the course cards. In a bigger application it would be worth having a separate store or multiple contexts.

**Keeping filters in the URL.** Search, sort, category and level parameters are passed via useSearchParams from React Router (React Router, n.d.) which allows sharing and bookmarking of filtered views. These will persist on refreshing and using the back button. Disadvantages are exposure to url and need for validation of the string-based data.

**A defensive async data layer.**  The useAsync hook uses AbortController to abort outdated requests and associates the response with the request (Mozilla, n.d.). The loading, success and error states are based on the association and not defined in the effect.

This was done due to a lint rule that warns against using setState in effects which is not recommended by React documentation as it leads to additional renders (Meta Open Source, n.d.-b).

The hook has been improved to be more resilient to stale responses which is a frequent issue in single page applications.

**Native browser features over libraries.** The modal is implemented using the built in element with features such as Escape to close, focus trapping and inert background (MDN Web Docs, n.d.). The progress chart is just SVG and CSS. This approach has the advantage of keeping the size down and having complete control over the implementation at the cost of having to write more code we compared to using a library or component.

**Performance.** Code splitting of pages using React.lazy, React.memo for list items, memoisation of filter and debounce on search box. These don't make much difference with just twelve courses but we added them to show how it could be done if the data was larger and changing more often.

## 3. Challenges faced and solutions

**Running the project on Windows.**  The initial npm install did not work in PowerShell due to the error “running scripts is disabled on this system”. This is because of the execution policy of windows. Instead of changing the execution policy we used npm.cmd install which does the same thing but bypasses the script. We put this in the README to save time for other team members (and markers).

**Pushing to GitHub with the wrong account.** The initial git push gave a 403 error because of an entry in Windows Credential Manager for another GitHub account which did not have access to the repository. After deleting that entry and logging in with the right account it worked. This shows that Git authentication is per machine and not per project which can be important if you have multiple accounts.

**A rejected push and an accidental deletion.** A The next attempt failed due to the existence of a commit on GitHub which we didn't have. That commit also removed a file from our documentation which we wanted to keep. So we added the file back, committed it and then did a git pull --rebase and tried to push again. This is a good lesson to pull before you push and to look at the summary that Git gives for each commit (in this case the removal of the file).

**Deep links and a private deployment.** Single page applications manage routing client side which means if you reload e.g. /courses/react-fundamentals on a static server you will get a 404 error. By using a rewrite rule in netlify.toml to always serve index.html we can let React Router deal with this.

The site was also deployed privately (only the owner of the account could see it) after the first deploy. For the purpose of this task we need a public url so we made the site public and tried it in a private browser window (logged out) and then submitted.

**Form usability.**  It was too aggressive to show all the errors while the user is typing but we didn't want to delay until submit either. The compromise was to show the errors when the user tabs out of the field and update them dynamically. At submit time there is a summary of errors which gets focus for accessibility.

## 4. Industry relevance

The scenario for this project is very typical in the industry where there is a backend and the frontend team needs to provide a good user experience. LearnHub follows this pattern. There is a small api module which handles all the data access and therefore one could easily swap the mock json with a real REST API without affecting anything else.

Web accessibility is both a business and legal necessity. For example in Australia web services are covered under the Disability Discrimination Act 1992 (Cth) and the commonly adopted standard for accessibility is WCAG 2.2 Level AA (World Wide Web Consortium, 2023). Web based learning systems can be accessed by many different types of users such as those who use screen readers, keyboard or small screens. It is much easier to implement proper semantic html, form labels, focus indication and contrast at the beginning rather than trying to fix these things afterwards.

We followed best practices in development as well. This included using feature branches, having code reviews via pull request by another developer, running automated checks for linting and accessibility rules, writing unit tests and deploying continuously to production (any commit to main will deploy to the website). These are all skills expected from junior frontend developers and were easy to get into because we did it on a small scale project.



## 5. Individual reflections

### Rabin Tharu

My part was in deployment, UI and platform. I did local setup of the project, github repository creation and netlify deployment. The main learning was from non coding issues. I didn't know about PowerShell blocking npm and Windows having a GitHub login which could be for another account. The 403 error and push rejection gave me good understanding of Git authentication and history. Deployment also gave me the lesson that "it works on my machine" is not sufficient - need to have rewrite rule for deep links for a single page application and need to test the site logged out to make sure it is public. I am most proud of having a public deployment which redeploys on every push. In a real project I would do the repository, deployment and team access setup on the first day instead of close to the deadline.

### Akshar Himmatbhai Jetani

The main part of the LearnHub project that I have been assigned to was the course discovery part, which consisted of an API module, asynchronous loading, course catalogue, searching, filtering, sorting, details view of a particular course and a quick view of it in a pop-up window. Moreover, I implemented the feature of a duration filter for a user to find suitable courses according to his studying time.

This project allowed me to learn how to work with Git in teams. At first, I had some issues of GitHub authentication, because I did not sign in to the GitHub correctly. However, I managed to overcome them. I managed to make one commit and one pull request.

I am also a part of the Architecture and Design Decisions segment of the group reflection. Learning about filtering enabled me to get familiarized with the concept that URL parameters can help in keeping the filters selected as well as sharing particular search results. Also, I learned a lot from the way React components and hooks interact and help in managing application data.

Next time, if I have to work on such an assignment, I would make smaller commits in order to inform my group members at an earlier stage about particular features.

### Kader Jahan Sakib

My role was enrolment and progress monitoring. Developed the enrolment form, the common state to hold enrolments and completed lessons, and the dashboard / progress chart. I created Reset progress as an added feature that will clear a course's lessons when the user clicks yes on a pop-up and I wrote a unit test for it. I don't think I had ever used useReducer before this project. Every change was now in a named action, so it became easier to see what the state was being changed to, and much easier to test, as the reducer is a plain function. I also found that I could draw a simple chart with SVG and CSS, rather than adding a library. The biggest challenge I had was determining when to present form errors. While typing, they would appear and make the form look like it was yelling at the user, but it would be too late when they appeared at submit time. I decided to display errors if the user leaves a field, and an error summary on submit, when the screen reader user will hear it. In addition to code, I checked out the next set of changes on my team's PRs and deployed to the live site after each PR was done. Next time, I would write tests with each feature, rather than after it and agree on additional features earlier in the process to ensure they have time to be refined.

## 6. Declaration of AI use

We used Claude (Anthropic) during this assignment. It generated the initial project scaffold and component code, suggested the architecture and team plan, helped us troubleshoot setup, Git and deployment errors, which we then reworded. Every team member reviewed, ran and tested the code before committing it. Each member wrote their own individual reflection.

## References

*Disability Discrimination Act 1992* (Cth).

MDN Web Docs. (n.d.). *<dialog>: The Dialog element*. Mozilla. https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog

Meta Open Source. (n.d.-a). *React documentation*. https://react.dev/

Meta Open Source. (n.d.-b). *You might not need an effect*. React. https://react.dev/learn/you-might-not-need-an-effect

Mozilla. (n.d.). *AbortController*. MDN Web Docs.

React Router. (n.d.). *useSearchParams*.

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
