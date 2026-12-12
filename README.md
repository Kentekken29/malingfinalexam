# Laoag & Paoay, Ilocos Norte

Earthquake Baroque & Sand Dunes Heritage Guide, built with Astro and Tailwind CSS v4.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Getting started

```sh
npm install
npm run dev
```

Run `npm run build` to generate the production site.

## Pages

- `/` — Laoag and Paoay overview with three featured landmarks and festivals
- `/landmarks` — six heritage places including Paoay Church, Cape Bojeador Lighthouse, and La Paz Sand Dunes
- `/festivals` — four annual festivals and visitor etiquette
- `/visit` — practical visitor information and a Resend-powered inquiry form
- `/culture` — Ilocano culture, food, and inabel weaving
- `/contact` — general contact form
- `/credits` — photographer attributions and image licenses, kept off the images

Shared destination content, festival etiquette, and visitor information live in `src/data/destination.ts`. The palette uses dune sand, espresso, and burnt sienna/gold accents.

The dark-mode toggle saves the preference in `localStorage`. GSAP animations honor the reduced-motion preference.

## Visitor inquiry email

The `/visit` form posts to the server-rendered `/api/contact` endpoint and sends through Resend. Copy `.env.example` to `.env` for local work, then set:

- `RESEND_API_KEY` — a private Resend API key
- `CONTACT_TO_EMAIL` — the inbox that receives inquiries
- `RESEND_FROM_EMAIL` — optional for testing; defaults to Resend's onboarding sender, which can only deliver to your Resend account email. Set a sender on a Resend-verified domain to deliver to other inboxes.

These are server-only settings. Never prefix them with `PUBLIC_` or commit `.env`. Add them under the Vercel project's Environment Variables for each deployment environment. A verified sender lets Resend deliver to the server-configured `CONTACT_TO_EMAIL`; the public form intentionally cannot choose arbitrary recipients. The form redirects to `/thanks` after delivery or when the honeypot is filled. Invalid input, missing configuration, or delivery failures redirect to `/error`. The Vercel adapter keeps the main pages statically generated while serving the API endpoint on demand.
