# Dana Okafor for Mayor

A campaign website for a fictional candidate for mayor of North Ridgeway, built as a
web development portfolio project.

> **Note:** Dana Okafor, North Ridgeway, and all people and organizations on this site
> are fictional.

## Built With

- [Eleventy (11ty)](https://www.11ty.dev/) v3, a static site generator
- Nunjucks templates
- HTML, CSS, and JavaScript
- Markdown for news posts

## Features

- Shared layout, header, and footer built once and reused on every page
- Navigation generated from a data file, with the current page and section marked automatically
- Content driven pages built from JSON data and Markdown files
- Events automatically sorted into upcoming and past by date
- Home page that shows the next event and latest news automatically
- Accessible form validation with clear error messages for screen reader and keyboard users
- Demo donation form with a live total (no real payments)
- Mobile navigation menu that still works without JavaScript
- Responsive, mobile first design
- Accessibility: skip link, landmarks, visible focus states, labeled forms,
  and color contrast checked against WCAG 2.2 AA
- Custom 404 page

## Getting Started

Requires [Node.js](https://nodejs.org/) 18 or higher.

```bash
npm install     # install dependencies
npm start       # run a local server at http://localhost:8080
npm run build   # build the site into the _site folder
```

## Project Structure

```
src/
├── _data/          # JSON data (navigation, issues, events)
├── _includes/
│   ├── layouts/    # page layouts (base, post)
│   └── partials/   # header and footer
├── css/            # stylesheet
├── js/             # form validation, donation form, mobile menu
├── news/           # news posts in Markdown
└── *.html          # site pages
```

## Status

- [x] Home
- [x] About
- [x] Issues
- [x] 404 page
- [x] News
- [x] Events
- [x] Volunteer
- [x] Contact
- [x] Donate (demo only; no real payments)
- [x] Form validation
- [x] Mobile navigation menu
- [ ] Home page: next event and latest news
- [ ] Deploy to GitHub Pages