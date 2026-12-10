# Portfolio Website + CMS

Angular 20 front end (`client/`) and Node/Express/MongoDB API (`server/`) with an admin dashboard.
All demo content ("Alex Morgan", clients, companies) is fictional – replace it from the admin dashboard.

## Run locally

```bash
# 1. API  (http://localhost:4000)
cd server
cp .env.example .env        # set JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, SMTP_* ...
npm install
npm start                   # seeds demo data on first run

# 2. Website (http://localhost:4200)
cd client
npm install
npm start
```

* With `MONGODB_URI` empty the API uses an embedded MongoDB stored in `server/data/` (dev convenience, downloads a
  mongod binary on first run). Set `MONGODB_URI` for a real database (Atlas etc.).
* Admin: http://localhost:4200/admin – default login `admin@portfolio.local` / `Admin@12345`
  (from `.env`; **change it** under Account after first login).
* `npm run seed` in `server/` wipes content and re-seeds the demo data.
* The API origin for the client is in `client/src/app/core/config.ts`.

## What is where

| Area | Location |
|---|---|
| Public pages (home, about, skills, services, portfolio, project details, experience, education, certifications, testimonials, pricing, blog, contact, hire-me, resume, privacy, terms) | `client/src/app/pages` |
| Reusable UI (navbar/layout, project card, lightbox, carousel, enquiry form, counters) | `client/src/app/shared` |
| Admin (dashboard, profile, enquiries, config-driven CRUD for projects/services/skills/experience/education/certifications/testimonials/packages/posts) | `client/src/app/admin` (`resource-config.ts` defines every CRUD form) |
| REST API, models, auth, uploads, sitemap/robots, PDF resume/brochure | `server/src` |

## Notes on behaviour

* **Skill percentages** are self-assessed values set in the admin; each skill can hide its percentage entirely.
* **Resume / brochure**: upload your own PDF in Profile, or leave empty and a PDF is generated from your data.
* **Email** (enquiry notification, auto-reply, admin replies) needs `SMTP_*` in `server/.env`; without it replies are saved
  but not sent (the admin UI says so).
* **Reviews**: public submissions are stored as `pending`; approve them under Admin → Testimonials.
* **Blog**: draft / published / scheduled (goes live automatically at the publish date); comments are moderated.
* **Uploads**: images are validated by MIME type + size, re-encoded to WebP with `sharp`, and stored in `server/uploads`.
  Cloudinary is not wired in; swap `server/src/middleware/upload.js#persist` if you need it.
* **Security**: bcrypt hashing, JWT, role check middleware, helmet, CORS allow-list, rate limits (global, login, forms),
  honeypot + timing spam checks, HTML/`$`-operator sanitising, CSV formula-injection guard.
* **SEO**: per-page title/description/Open Graph/canonical, JSON-LD (Person, BlogPosting), `/sitemap.xml` and
  `/robots.txt` served by the API (point your host at them or proxy them from the site root).
  This is a client-rendered SPA – for best crawling, add Angular SSR/prerendering before launch.

## Before going to production

* Set a strong `JWT_SECRET`, change the admin password, set `CLIENT_URL` to your real origin.
* Use a managed MongoDB and schedule backups (`mongodump` nightly, or Atlas backups) – restore with `mongorestore`.
* Put the API behind HTTPS; `npm run build` in `client/` produces `dist/client`.
* Replace the privacy/terms template text after legal review.
