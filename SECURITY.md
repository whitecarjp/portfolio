# Security policy

This repository is the source for a static portfolio. It does not run a server, store accounts, or query a database.

## Reporting a vulnerability

Report a security problem privately through [GitHub security advisories](https://github.com/whitecarjp/portfolio/security/advisories/new). Please do not open a public issue for an unfixed vulnerability.

## What the site exposes

The published site is a client-rendered Vite and React application on GitHub Pages. Page copy, project case studies, images, and videos are compiled into the build. The contact page is a `mailto:` link plus links to LinkedIn, GitHub, and a résumé PDF.

There is no contact form, API route, serverless function, or database. SQL injection does not apply to this repository: nothing interpolates input into a query.

The only value taken from the URL is the project id on `/projects/:id`. It is checked against a fixed slug pattern and used to look up compiled content. It is not rendered as HTML.

## In scope

- The site built and published from this repository
- The GitHub Actions workflow that deploys it
- Dependencies declared in this repository

## Out of scope

- LinkedIn, GitHub, Google Fonts, and other third parties the page links to or loads fonts from
- Reports that assume a backend or database this project does not have

## Hosting

GitHub Pages serves the site and already sends `Strict-Transport-Security`. It does not let the repository set other response headers. The production build therefore adds a Content-Security-Policy meta tag, and `index.html` sets a referrer policy.

`frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`, and a custom HSTS policy cannot be set from this repository on GitHub Pages. `vercel.json` and `netlify.toml` include those headers for the other host configs checked into the repo. They have no effect on the GitHub Pages site.
