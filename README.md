# Thermax site audit dashboard
Static site. No build step, no server, no external requests.

**Before publishing:** app.js contains Dealer Manager and TCA company names. Use access-controlled hosting if these are internal.

## Run locally
Open index.html, or run `python -m http.server` in this folder.

## Deploy
- Netlify: drag this folder onto app.netlify.com/drop.
- Vercel: run `npx vercel` in this folder (framework: Other, no build command).
- GitHub Pages: push the folder contents to a repository, then Settings > Pages > Deploy from a branch > main, / (root).

Uploaded files stay in each visitor's own browser (IndexedDB). They are not sent to the host or shared between users.
