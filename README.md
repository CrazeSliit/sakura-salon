# Sakura Salon — Next.js site

Japanese head spa & beauty salon website. Next.js (App Router) + TypeScript, no UI libraries.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| All text, prices, photos, FAQ, contact details | `lib/data.ts` |
| Colours, type, layout, animations | `app/globals.css` (tokens at the top) |
| Fonts (Bricolage Grotesque, Instrument Sans, Shippori Mincho) | `app/layout.tsx` via `next/font/google` |
| Sections | `components/*.tsx` (one file per section) |
| Booking form endpoint | `app/api/contact/route.ts` |
| Privacy / Terms | `app/privacy`, `app/terms` |
| Motion tokens + live demos (`/motion`) | `app/motion`, `components/MotionDemo.tsx` |
| Two-line headline / text-roll helpers | `components/Title.tsx`, `components/Roll.tsx` |

## Sections

Header · Hero · Philosophy · Signature rituals · Services · Process · Breathing "calm lab" ·
Stats (counted up on scroll) · Treatment ticker · Team badges (flip) + reviews · Petal-catching game ·
FAQ accordion · Booking form · Footer.

Clicking any ritual card or service link pre-selects it in the booking form (`data-ritual` attribute).
All motion respects `prefers-reduced-motion`.

## Before launch — replace placeholders

- **Contact details** in `lib/data.ts` (address, phone, email are the placeholders from the old site).
- **Team**: no team info was supplied — add real names, roles and photos (`/public/team/...`, set `photo`).
- **Reviews**: the three testimonials are the sample ones from the old site — use real reviews, with permission.
- **Privacy policy & terms** pages contain placeholder text.
- **Booking delivery**: `app/api/contact/route.ts` validates and logs requests. Connect an email service
  (e.g. Resend, SMTP) or a database where the `TODO` is.
- **Social links** point to the platforms' home pages.

## Photos

Free photos from [Pexels](https://www.pexels.com/license/), served through `next/image`
(`images.pexels.com` is allowed in `next.config.ts`). For production you can download them into `/public`
and change the `src` values in `lib/data.ts`.
