# Muhfaad — independent artist concept

An unofficial, single-project React and Vite website concept using a Kube inspired layout. The page is not affiliated with or endorsed by Muhfaad or RomeTheme.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Deploy to Vercel

Import this folder/repository as one Vercel project. Vercel detects Vite; the API route in `api/contact.ts` deploys as a Node serverless function in the same project. There is no separate Render service.

For contact email delivery, add `RESEND_API_KEY`, `CONTACT_TO`, and optionally `CONTACT_FROM` under Vercel Project Settings → Environment Variables. The form validates on the client and server. Until those variables are present it returns a clear configuration message instead of pretending a message was sent. Resend account/domain configuration is external setup.

## Architecture

- `src/components/KubeSite.tsx`: navigation, hero carousel, biography, discography, shows, media, gallery, news, store and contact.
- `src/data/`: editable artist, track, collaborators, video, gallery, event and social data.
- `src/kube.css`: white and red visual system, responsive layouts, transitions and reduced-motion support.
- `api/contact.ts`: Vercel serverless contact endpoint and input validation.
- `public/assets/manifest.json`: asset sourcing and rights notes.

## Content and assets

The layout follows the publicly visible Kube demo, with Muhfaad content and locally stored images. The carousel, image gallery, video dialogs, store tabs, navigation and parallax backgrounds are implemented in React and GSAP. The artist photographs and video thumbnails have source and rights notes in `public/assets/manifest.json`. Public display does not establish a reuse license. Verify rights with the respective rightsholders before publishing. The official Spotify embed provides audio playback. Shows remain empty until a date is verified.

## Dependencies

React, React DOM, Vite, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, Lucide React and `@vercel/node`.

## Known setup limits

- Contact delivery needs a configured Resend sender/key and destination.
- No locally hosted music or verified merchandise store is included. Spotify and YouTube playback depends on those services and account/region availability.
- The design recreates the visible Kube layout and interactions. It uses different photographs, typography and independently implemented transitions, so a pixel identical match has not been established.
- Artist sources may update after this concept’s catalogue snapshot.
