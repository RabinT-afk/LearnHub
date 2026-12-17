# Deployment

LearnHub builds to static files in `dist/`, so any static host works. Netlify is the simplest option; Vercel is the alternative. Both are free for this.

## Option A: Netlify (recommended)

1. Push the repo to GitHub.
2. Sign in at netlify.com with GitHub, choose **Add new site → Import an existing project**, and pick the repo.
3. Netlify reads `netlify.toml` automatically. The build command is `npm run build` and the publish directory is `dist`.
4. Click **Deploy**. Your URL appears in about a minute. You can rename it under **Site configuration → Change site name** (e.g. `learnhub-team7.netlify.app`).
5. Every push to `main` redeploys automatically. Pull requests get their own preview URL, which is handy for reviews.

## Option B: Vercel

1. At vercel.com, choose **Add New → Project** and import the repo.
2. Vercel detects Vite automatically. `vercel.json` adds the SPA rewrite.
3. Click **Deploy**.

## Why the rewrite config matters

React Router handles URLs in the browser. If someone refreshes on `/courses/react-fundamentals`, the host looks for a file at that path, doesn't find one, and returns a 404. The rewrite tells the host to serve `index.html` for any path that isn't a real file, so the router can take over. Without it, deep links break on the live site even though they work locally. The brief specifically says to test routing on the deployed app.

## Post-deploy test (do this on a phone too)

- [ ] Home loads with featured courses
- [ ] `/courses`: search, category, level and sort all work. Refreshing keeps the filters.
- [ ] Refresh directly on `/courses/react-fundamentals`: the page loads (no 404)
- [ ] Quick view opens and closes with Escape
- [ ] Enrol with empty fields: errors show. Enrol with valid data: you're redirected to the dashboard with a toast.
- [ ] Ticking lessons updates progress, and it survives a refresh
- [ ] `/courses?simulateError=1` shows the error state, and **Try again** works once the flag is removed
- [ ] `/anything-else` shows the 404 page
- [ ] The mobile menu opens, navigates and closes

## Alternative: GitHub Pages

This works but needs extra setup: you must set `base` in `vite.config.js` to `/<repo-name>/`, set `basename` on the router, and add a `404.html` copy of `index.html` for deep links. Netlify or Vercel avoids all of that.
