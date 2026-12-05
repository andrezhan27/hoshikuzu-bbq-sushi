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
- [Homepage photography](lib/assets.ts). The homepage menu showcase uses the retouched WebP photos in `public/images/menu-charcoal-v2`.
- [Menu photography](app/menu/page.tsx). The `/menu` page serves responsive WebPs from the width folders in `public/images/menu-charcoal-v3`. Export each width directly from the original at WebP quality 85. Publish replacement photos at a new versioned path and update the cache rule in `next.config.ts` so visitors receive the new files.
- [Menu categories and dishes](lib/menu.ts). Edit the Portuguese and English names, category order, and optional dish details here.
- [Portuguese metadata](app/layout.tsx). The favicon and social preview use artwork from the supplied logo.
- Booking buttons call the restaurant using the phone number set in `lib/content.ts`. The `/reservation` page keeps the Intelis widget for future use. Set `NEXT_PUBLIC_MENU_URL` to add a menu document link at the bottom of `/menu`. For a PDF in `public/`, use a root-relative URL such as `/menu.pdf`.

- Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` on the server to render the legal links. The key needs read access to `terms_and_conditions_url` and `privacy_policy_url` in `restaurants` for the row with `id = hoshikuzu`. The site omits unavailable links and refreshes successful results every five minutes.

## Deploy

Push the project to GitHub and import it in Vercel as a Next.js project using Node.js 22. Add any optional environment variables before building. Social preview URLs default to Vercel's production URL. Set `SITE_URL` to the full public origin (for example, `https://www.example.com`) to use a specific domain or deploy on another Node.js host.
