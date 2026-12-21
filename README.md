# Dana Okafor for Mayor

**Live site:** https://molly-gavin.github.io/campaign_site/

![Home page of the Dana Okafor for Mayor website](docs/screenshot-home.png)

> **Note:** Dana Okafor, North Ridgeway, and all people and organizations on this site
> are fictional. This is a web design and development sample.

## About This Project

A complete campaign website for a fictional candidate for mayor. It has eight pages,
including news, events, a volunteer signup, a contact form, and a demo donation page.
I built it to show the kind of fast, accessible, easy to update site I can build for a
small business, nonprofit, or local campaign.

## Results

Lighthouse scores for the live site (mobile):

| Performance | Accessibility | Best Practices | SEO |
|:-:|:-:|:-:|:-:|
| 100 | 100 | 100 | 100 |

Performance started at 85. I found that the mobile menu was causing the page to shift
as it loaded, fixed it, and the score rose to 100.

## Features

- **Easy content updates:** news posts are plain Markdown files, and events live in one
  data file. Adding a post or event updates the home page, the news page, and the
  events page automatically.
- **Events sort themselves:** upcoming and past events are sorted by date, and the site
  rebuilds every morning, so past events move to the right list on their own.
- **Accessible by design:** skip link, labeled forms with clear error messages, keyboard
  friendly navigation, visible focus states, and color contrast checked against
  WCAG 2.2 AA.
- **Mobile menu** that works with a keyboard and screen readers, and still shows the
  full menu if JavaScript fails to load.
- **Link previews:** a custom image, title, and description appear when the site is
  shared on social media or in a text.
- **Demo donation form** with a live total. It never asks for card details.
- **Automatic deployment:** every push to GitHub rebuilds and publishes the site.

## Decisions

- **A static site generator (Eleventy)** so the header, footer, and layouts are written
  once and shared by every page.
- **No web fonts.** Georgia and each device's system font load instantly and avoid text
  shifting while a font downloads.
- **Illustrations instead of a stock photo.** Dana is fictional, and using a real
  person's photo as a political candidate would not be fair to that person.
- **No card fields on the donation page.** A fake payment form could be mistaken for a
  real one, so the page is clearly labeled as a demo.
- **Fixing a failed deployment.** The first GitHub builds failed because the lock file
  listed a Mac only package. I traced the error and removed the unused package.

## Built With

- [Eleventy (11ty)](https://www.11ty.dev/) v3 and Nunjucks templates
- HTML, CSS, and JavaScript
- Markdown for news posts
- GitHub Actions and GitHub Pages for deployment

## Getting Started

Requires [Node.js](https://nodejs.org/) 18 or higher.

```bash
npm install     # install dependencies
npm start       # run a local server at http://localhost:8080
npm run build   # build the site into the _site folder
```

## Project Structure

```
.github/workflows/  # automatic build and deploy
docs/               # README images
src/
├── _data/          # site settings, navigation, issues, and events
├── _includes/
│   ├── layouts/    # page layouts (base, post)
│   └── partials/   # header and footer
├── css/            # stylesheet
├── images/         # favicon, illustrations, link preview image
├── js/             # form validation, donation form, mobile menu
├── news/           # news posts in Markdown
└── *.html          # site pages
```

## Possible Next Steps

- Connect the forms to a form service so submissions are delivered by email
- Add automated tests with Playwright and axe