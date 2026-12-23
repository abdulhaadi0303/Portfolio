# Abdul Haadi Qureshi · Portfolio

An English-language Next.js portfolio adapted from the supplied design. The home page includes selected work, education, credentials, and contact information. Each featured project has a case study.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` to check the source and `npm run build` to build the production site.

## Deployment metadata

Set `SITE_URL` to the preferred public origin before building, for example `https://portfolio.example` using your own domain. It controls canonical URLs, share previews, the sitemap, and the sitemap URL in `robots.txt`. When Vercel exposes system environment variables, the site uses the project's Vercel production domain if `SITE_URL` is unset. The explicit setting takes priority when the project has several domains.

Case studies with screenshots use their own share images. The homepage and case studies without screenshots use the portfolio social card. A local build with no production domain omits canonical URLs and public share metadata.

## Website assets

The site serves its own media files from `public/`. Photos, project images, and skill icons are in `public/images/`. Credential images are in `public/certificates/`. Keep `public/` with the project when moving or backing it up.

## Edit content

- `content/profile.ts` holds the biography, experience, education, and contact links.
- `content/projects.ts` holds the project cards and case studies.
- `content/documents.ts` holds awards and credentials.
- `content/highlights.ts` holds the overview and professional direction.
- `content/labels.ts` holds interface and section copy.
# PortfolioSite
