# CSE 134B Homework 6
## Portfolio Walkthrough
### Question 1 — Visitor Task and Design Decisions
This website is my personal portfolio. It serves as a living business card and as a home for my projects and my thoughts through my blog. One potential user is a recruiter, who is interested in my projects. Right in my home page, the custom `github-repos` shows at a glance the current projects I am working on. `github-controls` allow the recruiter to filter it down to the languages they are interested in hiring for. 

The dropdown automatically populates with the languages I demonstrated experience in with my projects.

The web component in the homepage makes it front and center for users to interact and make use of. The goal is to impress visitors of the site so it is the perfect place for it. If they want to dig deeper in a project I spent more time on, they can click on my blog in the nav to see if there's a write up on it.

There is one layout for the website for a uniform style across our Multi-Page Application. The Layout in `src/layouts/Layout.astro` is wrapped around all the webpages. The Layout creates the `src/components/Footer` and `src/components/Nav` for all the webpages. This makes it easy to change things in the footer and nav and for it to globally change all of them.

The generator produces the nav, footer, blog posts, project cards at build time. When a user uses a component their local browser uses JavaScript to manipulate the DOM for dynamic changes.

### Question 2 — Testing and Failure Recovery

### Question 3 — Technical Explanation
### Question 4 — Respond to a Changed Requirement
### Question 5 — Evaluate an AI Code Review

## Build and Preview Instructions
Node version tested: `v24.15.0`

Install dependencies:

```bash
npm ci
```

Build:

```bash
npm run build
```

Preview:

```bash
npm run preview
```

Generated output directory: `dist/`

## Rebuild Checks
### Part 1 - Shared Layout

- Shared layout: `src/layouts/Layout.astro`
- Shared navigation: `src/components/Nav.astro`
- Shared footer: `src/components/Footer.astro`

Affected deployed pages:
- [Homepage](https://clinquant-trifle-6caac9.netlify.app/)
- [Profile](https://clinquant-trifle-6caac9.netlify.app/profile/)
- [Contact](https://clinquant-trifle-6caac9.netlify.app/contact-form/)
- [Blog Index](https://clinquant-trifle-6caac9.netlify.app/blog/)
- [Blog Detail](https://clinquant-trifle-6caac9.netlify.app/blog/the-end-of-react/)

### Part 2 - Generated Collection
- Collection source: `src/scripts/data.js`
- Collection index: `src/pages/blog/index.astro`
- Detail page template: `src/pages/blog/[slug].astro`

Affected deployed pages:
- [Collection Index](https://clinquant-trifle-6caac9.netlify.app/blog/)
- [New Detail Page](https://clinquant-trifle-6caac9.netlify.app/blog/test-blog/)

---

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`

Node Version
v24

`v24`

v24.15

`v24.15`

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`

Node Version Tested
v24

`v24`

v24.15

`v24.15`

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`


## Node Version
v24

`v24`

v24.15

`v24.15`

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`

## Node Versions
v24

`v24`

v24.15

`v24.15`

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`


## Node Version Tested
v24

`v24`

v24.15

`v24.15`

24.15.0

v24.15.0

`v24.15.0`

`24.15.0`
