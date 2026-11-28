# Siddique Uniform

A React, TypeScript, Vite and Tailwind website for Siddique Uniform.

## Getting started

Run `npm install`, then `npm run dev`. Run `npm run build` for a production build.

## Business details

WhatsApp enquiries use the business number 0308-6139401 by default. To change it, copy `.env.example` to `.env.local` and set `VITE_WHATSAPP_NUMBER` in international format using digits only. Opening hours remain a placeholder until supplied.

Edit `src/data/schools.ts` to update the school directory. Set `isPartner: true` only for confirmed partners; listings do not imply a customer relationship. The location link, verified address and pin in `src/config.ts` come from the supplied Google listing. The embedded map and directions link do not require an API key; visitors can use the Google listing link if the embed is blocked.
