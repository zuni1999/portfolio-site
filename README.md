# Zunaira portfolio

React 19 and Vite portfolio with 13 case-study pages with plain CSS and locally hosted Figma assets and fonts.

## Development

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`

## Structure

- `src/sections/`: homepage sections
- `src/components/`: shared interface components
- `src/data/`: portfolio content and contact links
- `src/data/cases/`: individual Figma case-study layouts and copy, loaded per route
- `src/pages/`: case-study routing and page composition
- `src/styles/`: design tokens, fonts, and component styles
- `public/assets/`: original Figma artwork
- `public/fonts/`: locally hosted fonts

## Contact links

Update `src/data/contact.js` to change the email, WhatsApp number, social profiles, resume PDF, or booking calendar. Booking buttons open https://cal.com/zunaira-naveed. The resume button downloads `public/downloads/Zunaira-Naveed-Resume.pdf`. Project cards open their corresponding `/work/:slug` case study.

## Design and behavior

The desktop layout follows the supplied 1440px Figma frame with original exported artwork and local fonts. Smaller screens use a responsive stacked layout and mobile navigation. Hero artwork uses individually rotating Figma layers with the reference website’s 1.2-second alternating spring rhythm; reduced-motion preferences are respected.

## Hosting

The root `vercel.json` rewrites `/work/:path*` to `/index.html`, so case-study links, direct visits and refreshes load the React app. Commit and deploy this configuration with the source; an existing deployment must be redeployed to pick it up. Static assets and resume downloads keep their original routes. For other hosts, configure the equivalent SPA fallback. Vite handles this during development and preview.

## Verification

Production build and lint pass. Local Chrome checks cover desktop and mobile layout, image loading, mobile navigation, email copying, and the WhatsApp destination.
