# CRITICAL POINT

Company website for Critical Point Internet Technology Service Limited.

Live site: https://meetcriticalpoint.com (Netlify) and https://www.meetcriticalpoint.com (Tencent EdgeOne)

## How the site is built

| Part | Addresses | Where it comes from |
| --- | --- | --- |
| Company site | `/`, `/custom`, `/parent-class`, `/cases`, `/team`, `/teen`, `/about`, `/join`, `/faq`, `/contact`, `/terms` | `site/`, finished static pages in Simplified Chinese and English (`?lang=en`) |
| Former consulting pages (retired on 2026-12-24) | `/services`, `/en/services`, `/zh-hant/services` | Redirect pages in `site/` that lead to the services section of the home page. The former pages are still in `app/` |

`pnpm run build` builds the app into `dist/client`, then `scripts/copy-prerendered.mjs` copies `site/` over it. The company site therefore replaces the app's own home pages, 404 page, `robots.txt` and `sitemap.xml`. The app's own scripts and styles (`_next`) are removed at the end, because no page uses them any more. The former home addresses `/zh` and `/zh-hant` lead to the new home page.

Both hosts build from `main`. Canonical links, share cards and the sitemap use the `www` address, because the Netlify copy stops updating whenever the monthly deploy credits run out.

- **Updating the company site:** `site/` is generated from a separate source project. Replace the whole folder with a new copy; do not edit the files in it by hand.
- **Going back to the previous home page:** revert the commit that added `site/` and the later ones. The former home page is still in `app/HomePage.tsx`; its portrait was removed from `public/` and returns with the revert.
- **Bringing the consulting pages back:** delete `services.html`, `en/services.html` and `zh-hant/services.html` from `site/`, remove their three redirects from `netlify.toml`, and in `scripts/copy-prerendered.mjs` copy the `.rsc` files again and keep `_next`.

## Stack of the former consulting pages

These pages are no longer served. The notes below describe the code that remains in `app/`.

- React and vinext, exported as static pages
- Project brief submissions stored in Supabase
- Simplified Chinese, Traditional Chinese and English

## Local development

```bash
pnpm install
pnpm run dev
```

Copy `.env.example` to `.env.local` and provide the public Supabase project values when form submissions should be stored.

## Production

Netlify uses `netlify.toml` to build and publish `dist/client`.

Apply `supabase/schema.sql` once in the Supabase SQL editor before enabling the production form.

## More services and unified contact (retired)

The pages were `/services` (Simplified Chinese), `/en/services` (English) and `/zh-hant/services` (Traditional Chinese). The company site does not link to them. Enterprise AI work is described in the introduction and quoted by project; the page then presents paid consultation, AI/product training, upcoming free AI products, and contact/social accounts without repeating the founder biography.

The unified contact form is now on the service page. Service links preselect a topic using `?service=career#enquiry` (or another valid service ID). Enterprise enquiries retain the original four project stages; other topics store the chosen topic label in `stage`, which matches the existing `supabase/schema.sql` text constraint. Scope, prices and résumé-sharing conditions are unchanged. There is no automatic payment or booking.

`app/ServicesPage.tsx` and `app/services.css` define the page. `app/ServiceEnquiryForm.tsx`, `app/service-enquiry.ts` and `app/service-enquiry.css` define form behaviour and styles. The original Supabase table and Netlify form name/notification endpoint are retained. When storage is not configured, the visitor gets a complete email draft and must send it themselves; a saved enquiry is not treated as failed solely because notification fails. Form tests use mocks and do not send live enquiries.

The unsupplied phone number and product links remain omitted. Résumés are shared only after purpose and identity are verified.

Consultation cards use a three-column desktop layout, compact service descriptions, and a four-region residency list focused on skilled migration, with TTPS noted under Hong Kong. Service CTAs target `#enquiry` directly; the general `#contact` section remains for social accounts. Older service links ending in `#contact` are redirected to the enquiry panel after topic selection. Household finance uses a decorative SVG illustration, while the cat icon is retained; AI education features the supplied product video.

Consultation and both training topics share one hourly rate: HKD 700 / RMB 600. The training rate is displayed once below the introduction. The product catalogue in `app/ProductExperiences.tsx` links to Grammar Quest, Spoken Grammar, Mao Ban and VigorWealth. The VigorWealth entry uses the working root URL. Its local-only privacy feature is explicitly marked as a goal under development. `app/GrammarQuestShowcase.tsx` presents AI Education as one full-width row: both education products on the left and the supplied portrait video on the right. The second row places Mao Ban on the left and a wider finance section on the right, with a single VigorWealth entry. Mobile layouts stack the panels. The full portrait frame is preserved, with a poster, manual playback controls and no autoplay.
