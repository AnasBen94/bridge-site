# Bridge — bridge-agency.eu (v9)

Site de Bridge reconstruit sur le template SaaS de Magic UI (Next.js 15, Tailwind CSS 4, Framer Motion).
Fond blanc, texte noir, police Poppins, dégradé cyan → menthe réservé au logo, au bouton principal et à quelques accents.
Aucune photo : les visuels sont des aperçus d’interfaces codés, en fenêtres au style macOS.

## Lancer en local

```bash
npm install
cp .env.example .env.local   # facultatif : clés de Milo et du formulaire
npm run dev                  # http://localhost:3000
```

`npm run build` vérifie les types, le lint et génère le site.

## Où modifier quoi

| Élément | Fichier |
| --- | --- |
| Textes communs, liens, prix, FAQ, choix du formulaire | `src/lib/config.tsx` |
| Ordre des sections | `src/app/page.tsx` |
| Sections | `src/components/sections/*.tsx` |
| Aperçus d’interfaces (tableau de bord, devis, agenda…) | `src/components/visuals.tsx` |
| Logo, icônes en dégradé, Milo, fenêtre macOS | `src/components/brand.tsx` |
| Widget Milo | `src/components/milo.tsx` |
| Mentions légales | `src/lib/legal.ts` |
| Couleurs et styles globaux | `src/app/globals.css` |
| Image d’aperçu (WhatsApp, LinkedIn) | `src/app/opengraph-image.tsx` |

## Milo et formulaire de contact

La logique serveur de l’ancien site est reprise telle quelle :
`src/server/chat.js` (Milo) et `src/server/contact.js` (n8n, HubSpot, Resend),
servies par `src/app/api/chat/route.ts` et `src/app/api/contact/route.ts`.
Les URL (`/api/chat`, `/api/contact`) et les variables d’environnement ne changent pas :
rien à reconfigurer sur Vercel (liste dans `.env.example`).

## Déploiement (Vercel)

`vercel.json` passe le projet en Next.js (au lieu du site statique) et garde les anciennes redirections
(`/tarifs`, `/anas`, `/agent-commercial`, `/metiers`…). Les en-têtes de sécurité sont dans `next.config.mjs`.
Pousser sur une branche crée d’abord un aperçu Vercel, sans toucher au site en ligne.
