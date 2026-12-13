# Norvane website

The website for Norvane, an Australian IT services company. Built with [Astro](https://astro.build) as a fully static site, with motion by [GSAP](https://gsap.com) (ScrollTrigger, SplitText) and [Lenis](https://lenis.darkroom.engineering) smooth scrolling.

## Run it locally

```sh
nvm use      # Node 22, from .nvmrc
npm install
npm run dev       # http://localhost:4321
npm run build     # writes the static site to dist/
npm run preview   # serves dist/ locally
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/services/` and `/services/<slug>/` | Services overview and one page per service |
| `/approach/` | Process, engagement models, working principles, security |
| `/industries/` | Industries served |
| `/about/` | Story, values, company details |
| `/careers/` | Careers and general applications |
| `/contact/` | Consultation form and contact details |
| `/privacy/`, `/terms/` | Privacy policy and website terms |

## Where things live

- `src/config.ts`: company details, email addresses, office hours, navigation. Empty values are hidden on the site.
- `src/data/services.ts`, `src/data/industries.ts`: page content for services and industries
- `src/styles/`: brand tokens (`tokens.css`) and the component styles (`global.css`)
- `src/components/`: nav, footer, page hero, process steps, CTA band, logo
- `src/scripts/`: motion, the hero's bearing field canvas, and the live office status
- `public/`: favicon, app icons, web manifest, robots.txt, security.txt and the Hostinger .htaccess
- `docs/email-setup.md`: setting up company email on Hostinger

## Branches and environments

| Branch | Where it goes |
| --- | --- |
| `staging` | Vercel preview, for reviewing changes |
| `main` | Vercel production |

Work on `staging`, check the Vercel preview, then merge into `main`.

## Moving to Hostinger

The site has no server code. Run `npm run build` and upload the contents of `dist/` (including the hidden `.htaccess` file) to `public_html`.

## Before launch

- Fill in `legalName`, `abn`, `phone`, `address` and `linkedin` in `src/config.ts`
- Set up email and the contact form endpoint (see `docs/email-setup.md`)
- Have the privacy policy and terms reviewed by a lawyer
- Confirm every commitment on the site is one the company will keep (response times, notice periods, careers benefits)
