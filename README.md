# LIPRI SAFARIS

A Vite and React site for Nairobi car hire enquiries. Run `pnpm build` to produce the static site in `dist/`.

## Fleet and enquiries

- Edit `src/content.ts` to update the catalogue. The included examples and generated photos do not represent confirmed rental inventory. Verify vehicle specifications, photography and rates with LIPRI SAFARIS before publishing actual listings.
- Booking and contact forms validate inputs locally and open a prefilled WhatsApp message. The customer must review and send it. The site does not store personal details, check live availability, or confirm bookings. Trip fields from the homepage are temporarily carried to the booking form in session storage and then cleared.
- The catalogue and enquiry form are separated from rendering and navigation so a future CMS and reservation service can replace the local data and add a confirmed booking workflow.

## Launch checklist

1. Set `VITE_SITE_URL` to the official public origin at build time. Route-specific canonical URLs, social URLs and `/sitemap.xml` use that origin.
2. Review the current indexing setting in Make. It starts disabled; enable indexing only when the site and business content are ready for public search.
3. Optionally set `VITE_GOOGLE_SITE_VERIFICATION` to the Search Console HTML tag’s `content` value. After launch, verify the site and submit `/sitemap.xml`.
4. If analytics is needed, set a GA4 measurement ID in Make’s site settings and review consent requirements before enabling tracking.
5. On other static hosts, serve directory index files and use `404.html` for unknown paths. Verify direct URLs and the WhatsApp handoff on desktop and mobile.
