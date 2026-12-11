# Nightscout.fi

Nightscout Connect (nightscout.fi) was a service that exposed a Nightscout REST API on top of the
[Kanta PHR (Omatietovaranto)](https://kanta.fi/phr). The service was shut down on 30 November 2023.

This branch holds only the service's web pages, kept online as a static single-page app on GitHub
Pages to tell the story of the service. The server code (Nightscout REST API, Tidepool uploader
API, Nightscout Consent Service) is still in the git history: see the last server release,
version 1.4.29.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # static site into dist/
```

## Deployment

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push to
`master`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

The site is built for the root path (`/`), which suits a custom domain such as
`connect.nightscout.fi`. To serve it from `https://sensotrend.github.io/nightscout-fi/` instead,
add a repository variable `BASE_PATH` with the value `/nightscout-fi/`.

`dist/404.html` is a copy of `index.html`, so old deep links (`/instructions`, `/eula`,
`/privacy`, `/shutdown`, ...) still open the app.
