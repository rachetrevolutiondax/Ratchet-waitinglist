# Ratchet Revolution — Wix landing page

This is a self-contained landing-page build designed for a Wix **Custom Element** or an externally hosted embed.

## Fastest Wix setup

1. Upload this folder to any static host (Wix blocks full-page source replacement on standard pages; Netlify, Cloudflare Pages, or GitHub Pages all work).
2. In Wix, add **Embed Code → Embed a Site** and paste the hosted URL.
3. Stretch the embed to the full content width and set its height to the page height.

## Email waitlist endpoint

Both forms now submit through FormSubmit's AJAX endpoint and send each signup to `Dax@ratchetrevolution.com`.

Important: the first live submission triggers a one-time activation email from FormSubmit. Open that message in the destination inbox and activate the form. Submissions will not be delivered until that step is complete.

The notification subject is `New Ratchet Revolution waitlist signup`, and the visitor remains on the landing page after submitting.

## Optional Wix CMS backup

An optional Wix CMS backend is included in `wix-backend/http-functions.js` if you later want every signup stored in Wix as well as delivered by email.

1. In Wix Studio, enable coding and create a CMS collection with ID `Waitlist`.
2. Add these fields: `email` (Text), `source` (Text), `status` (Text), and `consentedAt` (Date and Time).
3. Keep collection permissions private/admin-only. The backend writes with `suppressAuth`; visitors do not need direct collection access.
4. In **Backend**, create `http-functions.js` and paste the contents of `wix-backend/http-functions.js`.
5. Publish the Wix site at least once. Wix requires publication before production HTTP functions are available.
6. In `app.js`, replace `YOUR-WIX-DOMAIN.com` with the published site domain.

The resulting production endpoint is:

`https://YOUR-WIX-DOMAIN.com/_functions/waitlist`

The endpoint normalizes email addresses, rejects malformed input, quietly drops honeypot submissions, prevents ordinary duplicate signups, and returns JSON with CORS headers. For tighter production security, replace `ALLOWED_ORIGIN = '*'` with the exact domain where this landing page is hosted.

## Assets

The page currently references `../assets/ratchet-mark.png`, `../assets/straight-shooter.png`, and `../assets/garage-texture.png`. When hosting this folder by itself, copy those three files into an `assets` folder beside it and change `../assets/` to `assets/` in `index.html` and `styles.css`.
