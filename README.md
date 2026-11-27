# Math Problem Solver

A lightweight website for browsing AIME problem summaries and narrated
video solutions. The initial collection
is 2025 AIME I Problems 1 and 2.

## Run locally

From this directory, start a local static server:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

No build step or package installation is required. This is a static front-end
and does not include a hosted database, accounts, or an AI solver backend.

## Adding archive entries

Add one object per problem to the `problems.json` array. Each object needs:
`id`, `year`, `session`, `number`, `topic`, `title`, `description`,
`statement`, and `video`. Use `video` for the relative path to its MP4 file
under the project directory.
The directory page generates problem and video links from
these records.

The current collection includes only Problems 1 and 2 for 2025 AIME I. Add
authorized materials and solutions for more problems or contests, such as
2024 AIME I, as they are prepared.

## Publishing with GitHub Pages

1. Create a GitHub repository and add the contents of this folder to its root,
   including `index.html`, `styles.css`, `app.js`, `problems.json`, and `videos`.
   The free GitHub Pages plan requires a public repository.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**,
   choose **Deploy from a branch**, select `main` and `/(root)`, then save.
3. In the Pages settings, set the custom domain to `math-problem-solver.com`.
   The `CNAME` file in this folder is included for that domain.
4. In GoDaddy's DNS management for the domain, point the apex (`@`) to GitHub
   Pages by setting its A records to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, and `185.199.111.153`. Set `www` as a CNAME to
   `<your-github-username>.github.io`. Remove only conflicting website A/CNAME
   records; do not change mail (MX) records.
5. After DNS updates propagate, return to **Settings → Pages** and enable
   **Enforce HTTPS** when it becomes available.

DNS changes can take time to propagate. The domain must be registered and
managed in GoDaddy, and the repository must be published before the site is
available at the custom domain.
