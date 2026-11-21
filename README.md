# Hoshikuzu

Bilingual website for Hoshikuzu Korean BBQ & Sushi in Abóboda. The homepage renders in European Portuguese and visitors can switch to English.

## Develop locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to verify changes. Use `npm start` to serve the production build.

## Edit content

- [Restaurant details and translations](lib/content.ts). Edit the contact details, hours, pricing entries, optional pricing conditions, promotion terms, and sample reviews here. Replace the reviews and set `isSample` to `false` once genuine copy is available.
- [Photography and credits](lib/assets.ts). The supplied photos and brand artwork are in `public/images`. The HEIC photos have WebP derivatives for browser use. The menu includes the supplied sushi photo and locally bundled Unsplash placeholders, with the original Unsplash source recorded on each stock entry.
- [Portuguese metadata](app/layout.tsx). The favicon and social preview use artwork from the supplied logo.
- Copy `.env.example` to `.env.local` to set `NEXT_PUBLIC_RESERVATION_URL` or `NEXT_PUBLIC_MENU_URL`. The reservation link falls back to the Contact section. The menu link appears above the photo showcase when configured. A menu PDF checked into `public/` can be set as a root-relative URL, for example `/menu.pdf`.

## Deploy

Push the project to GitHub and import it in Vercel as a Next.js project using Node.js 22. Add any optional environment variables and deploy. Vercel's production URL is used for the social preview metadata.
