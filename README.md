# AUREL — Boutique Hospitality Website

A responsive Next.js App Router showcase website for a fictional boutique resort. Includes premium motion, mobile navigation, room and experience sections, and a server-side booking enquiry API powered by Resend.

## Requirements
- Node.js 20.9+
- npm
- A Resend account and a verified sending domain for live email delivery

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure booking enquiries

Set these values in `.env.local`:

```env
RESEND_API_KEY=re_...
BOOKING_TO_EMAIL=reservations@yourdomain.com
BOOKING_FROM_EMAIL=Aurel Reservations <bookings@yourdomain.com>
```

`BOOKING_FROM_EMAIL` must use a domain verified in Resend. Keep the API key server-side; never prefix it with `NEXT_PUBLIC_`. The form posts to `/api/booking`; the server validates dates and fields with Zod, includes a honeypot, and sends the enquiry through Resend. The email clearly states that an enquiry is not a confirmed reservation.

## Production checklist

1. Add the three environment variables to your hosting provider (for example Vercel).
2. Verify the sending domain in Resend and configure SPF/DKIM as instructed by Resend.
3. Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed rate limiting (five enquiries per IP per minute). The endpoint includes server-side validation and a honeypot as well.
4. Replace fictional resort contact details and `aurel.example` metadata with approved business details.
5. Replace externally hosted Unsplash imagery with licensed, optimized resort photography before a real commercial launch.
6. Connect a property-management or reservation system if you need live room inventory, pricing, payment, or confirmed reservations. This project currently collects booking enquiries only.
7. Add a privacy policy and consent language appropriate to the business's jurisdiction.

## Notes
- This is a fictional concept project for the Devfinity Studio showcase.
- No booking is confirmed and no room availability is queried.
- Images load from Unsplash URLs; replace them with owned/licensed assets for deployment.
