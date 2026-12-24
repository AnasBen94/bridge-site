# Bridge website

**Source code of [bridge-agency.eu](https://bridge-agency.eu), the bilingual website of Bridge, an AI automation agency based in the Paris area.**

It includes Milo, an AI assistant that answers visitors, helps them describe their needs and suggests booking an audit.

## Highlights

- **French and English** versions, with translated URLs under `/en`
- **Milo, the AI assistant,** running on the Claude API through a server-side route
- **Contact form** connected to n8n, HubSpot and Resend
- **Industry landing pages** for construction, real estate, accounting firms and driving schools
- **Interface previews built in code,** with no stock photos

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and Radix UI, deployed on Vercel. The design started from the Magic UI SaaS template.

## How Milo is protected

A public AI endpoint can be abused or become expensive, so `src/server/chat.js` includes:

- **Rate limits** per visitor and a global daily cap, stored in Upstash Redis when configured
- **Signed replies** (HMAC), so a visitor cannot forge assistant messages in the history
- **Input limits** on message size, message count and total length
- **Origin checks** and an upstream timeout
- **No conversation logging:** only technical event codes are recorded

The API key stays on the server. Security headers, including a Content Security Policy, are set in `next.config.mjs`.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: keys for Milo and the contact form
npm run dev                  # http://localhost:3000
```

`npm run build` checks types, runs the linter and builds the site.

## Where to change things

| What | File |
| --- | --- |
| Shared copy, links, prices, FAQ, form options | `src/lib/config.tsx` |
| Section order | `src/components/home-view.tsx` |
| Sections | `src/components/sections/*.tsx` |
| English translations | `src/lib/en.ts`, `src/lib/legal-en.ts` |
| English URLs | `src/lib/i18n.ts` |
| Interface previews | `src/components/visuals.tsx` |
| Logo and brand elements | `src/components/brand.tsx` |
| Milo widget | `src/components/milo.tsx` |
| Milo and contact form logic | `src/server/chat.js`, `src/server/contact.js` |
| Legal notice | `src/lib/legal.ts` |
| Global styles | `src/app/globals.css` |
| Social preview image | `src/lib/og-image.tsx` |

Copy is written in French in the components, and `t("French text")` returns the English version from `src/lib/en.ts`. When a French string changes, update its key there too. Otherwise the English page shows the French text. `npm run dev` logs any missing translation.

## Deployment

Pushing a branch creates a Vercel preview without touching the live site. Redirects from old URLs are in `vercel.json`.

## Author

Anas Ben Abdallah, founder of Bridge
