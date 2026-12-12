# CSE 134B Homework 6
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


## Portfolio Walkthrough
### Question 1 — Visitor Task and Design Decisions
This website is my personal portfolio. It serves as a living business card and as a home for my projects and my thoughts through my blog. One potential user is a recruiter, who is interested in my projects. Right in my home page, the custom `github-repos` shows at a glance the current projects I am working on. `github-controls` allow the recruiter to filter it down to the languages they are interested in hiring for. 

The dropdown automatically populates with the languages I demonstrated experience in with my projects.

The web component in the homepage makes it front and center for users to interact and make use of. The goal is to impress visitors of the site so it is the perfect place for it. If they want to dig deeper in a project I spent more time on, they can click on my blog in the nav to see if there's a write up on it.

There is one layout for the website for a uniform style across our Multi-Page Application. The Layout in `src/layouts/Layout.astro` is wrapped around all the webpages. The Layout creates the `src/components/Footer` and `src/components/Nav` for all the webpages. This makes it easy to change things in the footer and nav and for it to globally change all of them.

The generator produces the nav, footer, blog posts, project cards at build time. When a user uses a component their local browser uses JavaScript to manipulate the DOM for dynamic changes.

### Question 2 — Testing and Failure Recovery
The new web component tries its best to show repo cards when it can. The request chain starts with the real GitHub API, then it caches the results for one hour, then if it fails because repos don't change much I included a bundled data of my current repos for grading purposes. The GitHub API has strict limits that can block you if you use it too much from one IP. Finally if all else fails a message takes the place of the repo boxes saying the request failed. Each way of getting data has a specific message like fetched live data, cached data, bundled data with a timestamp.

The button beneath the component allows users to manually fetch live data. If the request fails it turns into a retry button.

When JavaScript is disabled, a message informing the user that they need to turn on JavaScript to have the repo cards loaded in is shown, but they always directly go to GitHub and check out my profile with the final link at the bottom.

### Question 3 — Technical Explanation
B. Fetch and Error Handling
`fetch()` doesn't go to `catch` on 404 because a 404 is a valid response from the server and isn't a rejection of the Promise. To make it go to `catch` the `github-repo` component explicitly throws when it is not `ok` which means its not in the 200.

### Question 4 — Respond to a Changed Requirement
A. The API Is Frequently Unavailable.
Problem
The GitHub API when unauthenticated has strict limits and blocks fast enough to affect the user experience if nothing is done. Local storage caching and clear communication about which version of the data the user is seeing is already done, but there remains many issues. One issue is that the user can break the API by clicking the refresh button too many times and getting timed out. The API resets once per hour so it is noticeable.
##### Design
User should be able to get live or close to live data without any of their interactions breaking the component. The response from the GitHub API could be passed to the user front end to make it more transparent what is going wrong with the component. A toast message can appear which is common UI component for these kinds of messages. Accessible color coding could also indicate the freshness of the data.

#### Technical
Files that would need to change include `src/pages/index.astro` to include the new UI components. `src/scripts/github-repos.js` needs to capture the responses and headers from the server, store them, and then display them to the user. An important message could be the time until they can make a new request that the GitHub API will respond to. We will keep the time stamps but maybe we could improve the display of the information to be more human readable with messages like "last updated 5 minutes ago" instead of the absolute time. When testing the rate limiting responses were HTTP 403 so that is how we'll differentiate the response types.
### Question 5 — Evaluate an AI Code Review
<!-- <img src="./assets/image-0.png" alt="AI prompt 1" width="250">
<img src="./assets/image-1.png" alt="AI prompt 2" width="250">
<img src="./assets/image-2.png" alt="AI prompt 3" width="250">
<img src="./assets/image-3.png" alt="AI response 1" width="250">
<img src="./assets/image-4.png" alt="AI response 2" width="250"> -->

![AI conversation 1](./assets/image-0.png)
![AI conversation 2](./assets/image-1.png)
![AI conversation 3](./assets/image-2.png)
![AI conversation 4](./assets/image-3.png)
![AI conversation 5](./assets/image-4.png)

The AI recommended that I refactor the handler for the next and previous button of the project card image carousel. Although the suggestion makes sense, I wouldn't touch it unless there's a design decision where this change is necessary. I may keep a note in the code or backlog about this suggestion.

## Extra Credit - Explorer SPA
Deployed SPA: [https://clinquant-trifle-6caac9.netlify.app/explorer/](https://clinquant-trifle-6caac9.netlify.app/explorer/)

Using the same collection of data for my blog index page and project cards, this explorer SPA can search for posts by keywords without reloading the page.

Search is defined in `src/pages/explorer.astro` and the submit handler is in `src/scripts/explorer.js`. The handler calls `event.preventDefault()` and sends a request to https://api.oq-134b.site/validate-inputs with:
```
Method: POST

Header: Content-Type: application/json

Body: JSON.stringify({ inputs: { topic } })
```

The request is checked similar to our other components and then the URL and the collection of posts are filtered based on the keyword. Without `preventDefault()` the browser would submit and reload the page, making the SPA not work. `history.pushState()` is used to support sharable query string search URLs. Error messages of the API are displayed to the user and when JS is off the user is informed it is needed for search but they can still browse all the posts.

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
