# AABOH website

Website of the GECCO workshop **AABOH — Analysing algorithmic behaviour of
optimisation heuristics**, built with [Jekyll](https://jekyllrb.com) and
deployed to GitHub Pages by GitHub Actions.

## Structure

```
_config.yml            site settings — `current_edition` picks the home page edition
_editions/2027.md      one file per workshop year (dates, programme, keynotes, links)
_data/organisers.yml   organisers (photo, affiliation, bio)
_data/navigation.yml   main menu
_data/cfp.yml          shared call-for-papers topics + LaTeX header
_includes/cfp/*.md     shared call-for-papers text (introduction, review policy)
_includes/*.html       building blocks (hero, dates timeline, programme, …)
_layouts/              default (shell), page (inner pages), edition (workshop page)
_sass/                 styles; colours and fonts live in _sass/_tokens.scss
assets/                images, fonts, files (e.g. keynote slides), JS
index.html             home page (renders the current edition)
about.html             organisers page        → /about/
history.html           all editions + keynotes → /history/
```

Existing URLs of the old WordPress site (`/about/`, `/history/`,
`/gecco-24-workshop/`, `/gecco-25-workshop/`) are kept.

## Common tasks

**Start a new edition (e.g. 2028)**

1. Copy `_editions/2027.md` to `_editions/2028.md`; update `year`, `number`,
   `permalink` (`/gecco-28-workshop/`), `gecco`, `location`, `logo`, links and `dates`.
2. Optionally add a hero image to `assets/img/heroes/` and set `hero_image`.
3. Set `current_edition: 2028` in `_config.yml`, and replace the favicons in
   `assets/img/` (`favicon-32.png`, `favicon-96.png`, `apple-touch-icon.png`).

The previous edition automatically becomes an archive page and appears on
`/history/`.

**Publish the programme** — fill `program:` in the edition file
(`type: paper | keynote | discussion`, `authors`, `title`, `minutes`).

**Add a keynote** — add it to `keynotes:` in the edition file (slides can go
into `assets/files/` and be linked with `slides:`).

**Organisers** — edit `_data/organisers.yml`; photos go into
`assets/img/organisers/`. An edition can show a subset with
`organisers: [anna-kononova, niki-van-stein]`.

Dates are rendered as a timeline; past dates are greyed out and the next one
is highlighted in the visitor's browser, so no rebuild is needed as time passes.

## Local preview

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open <http://localhost:4000>.

## Deployment

1. In the repository: *Settings → Pages → Build and deployment → Source:
   GitHub Actions*.
2. Every push to `main` builds and deploys the site
   (`.github/workflows/pages.yml`).
3. To serve it on **aaboh.nl**: add the domain under *Settings → Pages →
   Custom domain* (this creates the `CNAME`), then point DNS to GitHub Pages
   (`A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`, or a `CNAME` for `www` to `<user>.github.io`).

Fonts: Montserrat (SIL Open Font License, see `assets/fonts/OFL.txt`), self-hosted
so no third-party requests are made.
