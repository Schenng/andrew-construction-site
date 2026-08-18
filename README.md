# Andrew's Contracting — Website

A simple marketing website for Andrew's contracting, plumbing, and construction business. Built with [Next.js](https://nextjs.org) (App Router, TypeScript) and Tailwind CSS, ready to deploy on [Vercel](https://vercel.com).

## Pages

- `/` — Home (hero, services overview, featured testimonials)
- `/team` — Team (Andrew & Alisha)
- `/services` — Services (contracting, plumbing, construction)
- `/testimonials` — Customer testimonials
- `/contact` — Contact details, service area, and hours

## Editing the content

**All text on the site lives in one file: [`lib/content.ts`](lib/content.ts).**

Update the business name, phone number, email, hours, service descriptions, testimonials, and team copy there — no need to touch any other file. The current content is placeholder copy; replace it with Andrew's real details before launching (especially `phone`, `phoneHref`, and `email`).

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> Note: this repo has a project-level `.npmrc` pinning the public npm registry.

## Deploying to Vercel

The easiest path:

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new), sign in, and import the repo.
3. Accept the defaults (Vercel auto-detects Next.js) and click **Deploy**.

Every push to `main` will auto-deploy after that. To add a custom domain (e.g. `andrewscontracting.com`), buy the domain and add it under **Project → Settings → Domains** in Vercel.

Alternatively, deploy straight from the command line:

```bash
npx vercel
```
