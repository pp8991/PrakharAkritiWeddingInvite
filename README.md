# PrAkriti Wedding Website

A standalone Next.js wedding invitation with three shareable page links.

## Routes
- `/main-event` — Haldi + Vivah Sanskar only
- `/complete-event` — Mehndi + Engagement/Sangeet + Haldi + Vivah Sanskar + Reception
- `/reception` — Vivah Sanskar + Reception only
- `/` redirects to `/complete-event`

When deployed, the links will be:
- `https://YOUR-DOMAIN/main-event`
- `https://YOUR-DOMAIN/complete-event`
- `https://YOUR-DOMAIN/reception`

## Add photos and song
See `ASSETS-README.md`. Add photos to `public/images/` and the MP3 to `public/audio/wedding-song.mp3`.

## Run locally
1. Install Node.js 20 or newer.
2. Open a terminal in this project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open `http://localhost:3000`

## Deploy to Vercel
1. Create a GitHub repository and upload this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the default Next.js settings and click **Deploy**.
5. Your three links will be available under your Vercel domain.

## Update event details
Edit `src/data/wedding.ts`. Event dates, titles, timings, notes, venue, names, and page event combinations are configured there.

## Notes
- This is an original implementation, not Wishlys source code.
- Background music starts only after the visitor presses the music button, due to browser autoplay restrictions.
- Replace the placeholder text/time for the reception once the final schedule is confirmed.
- Use only photos, music, and design assets you own or are licensed to use.
