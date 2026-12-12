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

- `/` — Laoag and Paoay overview with featured landmarks and festivals
- `/landmarks` — six heritage places including Paoay Church, Cape Bojeador Lighthouse, and La Paz Sand Dunes
- `/festivals` — Pamulinawen, Guling-Guling, Tan-ok ni Ilocano, and Empanada festivals
- `/culture` — Ilocano culture, food, and inabel weaving
- `/contact` — contact form that prepares an email message
- `/credits` — photographer attributions and image licenses, kept off the images

Shared destination content lives in `src/data/destination.ts`. The palette uses dune sand, espresso, and burnt sienna/gold accents.

The dark-mode toggle saves the preference in `localStorage`. The contact form opens the visitor's default email app; set the `recipient` prop on `ContactForm` to prefill a destination email.
