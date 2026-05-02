# PRD — Lindqvist & Söner · Premium Barbershop (Växjö, Sweden)

## Original problem statement
Design and build a modern, conversion-optimized premium barbershop website that matches or exceeds top competitors in London / NYC / Stockholm. Light luxury theme (off-white / beige) with warm gold accent. Mandatory: use the provided dark barbershop interior image as fullscreen hero background. Sections: Hero, Services, About, Gallery, Testimonials, Booking, Location & Contact. Functional booking form saved to database.

## User persona
- Men 18–45 in Växjö & surrounding Småland region.
- Values style, status, grooming, personal image.
- Expects premium craftsmanship and clear booking path.

## Architecture
- Frontend: React 19 (CRA + Craco), TailwindCSS, shadcn/ui, sonner toasts, lucide-react, axios, react-day-picker calendar.
- Backend: FastAPI + Motor (async Mongo) with `/api` prefix, Pydantic v2 models.
- DB: MongoDB (UUID string ids, `_id` always excluded from responses).
- Fonts: Playfair Display (headings) + Manrope (body).

## Implemented — 2026-02
- Backend
  - `POST /api/bookings` — create booking (name, phone, service, date, time, notes)
  - `GET /api/bookings` / `GET /api/bookings/{id}` — list / fetch
  - `POST /api/contact` — contact message
  - `GET /api/services` — canonical services list
- Frontend landing page (`/`)
  - Sticky navbar with transparent → light transition on scroll, mobile menu
  - Fullscreen hero with provided dark interior image (ken-burns) + dual CTA
  - Animated marquee dark band
  - Services — editorial list layout (6 services with prices & durations)
  - About — portrait image + stats (27 years, 6 barbers, 4.9 rating)
  - Gallery — bento grid of 6 images with hover zoom
  - Testimonials — dark carousel with 4 quotes + prev/next/dots + autoplay
  - Booking — name/phone/service select/date (shadcn Calendar + Popover)/time/notes; POSTs to `/api/bookings`; success state
  - Contact — address / hours / phone / email + live Google Maps embed (Växjö, Sweden)
  - Footer — navigation, brand, socials
  - SEO meta tags + semantic HTML + smooth anchor scroll
- Testing — 8/8 backend pytest, 100% critical frontend flows passing.

## Backlog
- P1: Wire Services UI to `/api/services` to remove hardcoding.
- P1: Admin dashboard to view / confirm / cancel bookings.
- P1: Email/SMS confirmations on booking (Resend + Twilio).
- P2: Multi-barber selection + availability calendar per barber.
- P2: Swedish / English language toggle.
- P2: Currency in SEK alongside GBP (or replace).
- P2: Gift cards / loyalty / pre-paid packages.
