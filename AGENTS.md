# AGENTS.md

This document provides an overview of the project architecture for AI agents and developers working on this codebase.

## Project Overview

A single-page marketing and service website for **ABUHUMAID ENTERPRISES**, a Nigerian multi-service company based in Kano. The site serves as the company's digital presence, listing services, accepting property submissions, and providing contact channels.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR/SPA) |
| Router | TanStack Router v1 (file-based) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS variables |
| Forms | Netlify Forms (AJAX submission) |
| Fonts | Google Fonts — Poppins (headings) + Open Sans (body) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
public/
  contact-form.html      # Static Netlify Forms skeleton for contact form
  property-form.html     # Static Netlify Forms skeleton for property listing form
  favicon.ico
src/
  routes/
    __root.tsx           # Root layout: fonts, meta tags, HTML shell
    index.tsx            # Full website — all page sections as function components
  styles.css             # Tailwind import + Google Fonts + base body/heading styles
  router.tsx             # TanStack Router setup with scroll restoration
netlify.toml             # Build config: vite build → dist/client, dev port 8888
package.json
tsconfig.json            # ES2022 strict mode, @/* alias for src/*
vite.config.ts           # Vite + TanStack Start + Tailwind + Netlify plugin
```

## Architecture Decisions

### Single-file page (`src/routes/index.tsx`)
All page sections (Nav, Hero, About, Services, WhyChooseUs, PropertyForm, Gallery, Contact, Footer, FloatingWhatsApp) are function components in one file, composed in `HomePage`. This suits a marketing site with no sub-pages and keeps the code easy to navigate.

### Netlify Forms (AJAX pattern)
TanStack Start is SSR/React, so Netlify cannot detect forms at build time. The pattern used:
1. Static HTML file in `public/` with `netlify` attribute and all field names (e.g. `public/property-form.html`).
2. React form submits via `fetch` to that static file path with `Content-Type: application/x-www-form-urlencoded`.
3. Hidden `<input name="form-name" value="...">` inside the React form maps it to the registered form.

Forms registered:
- `contact` → `public/contact-form.html`
- `property-listing` → `public/property-form.html`

### Styling approach
Brand colors applied as inline `style` props for clarity and type safety. Tailwind handles layout, spacing, and responsive design. No external UI component library.

## Brand Colors

| Token | Value |
|-------|-------|
| Primary Blue | `#0B3D91` |
| Gold Accent | `#F4B400` |
| White | `#FFFFFF` |
| Dark Text | `#222222` |
| WhatsApp Green | `#25D366` |

## Page Sections

| Section | id anchor | Description |
|---------|-----------|-------------|
| Nav | — | Sticky, mobile-responsive, brand blue |
| Hero | `#hero` | Full-screen with stats and CTA buttons |
| About | `#about` | Company overview with service grid |
| Services | `#services` | 6 service cards with hover effects |
| Why Choose Us | `#why` | 4 differentiator cards on blue background |
| List Property | `#list-property` | Netlify Form for property submissions |
| Gallery | `#gallery` | Filterable gallery grid |
| Contact | `#contact` | Contact info + Netlify contact form |
| Footer | — | Links, social icons, copyright |
| Floating WhatsApp | — | Fixed bottom-right button |

## Key Business Info

- Phone: +2348069770711
- WhatsApp: +2349018883988
- HQ: Kano, Nigeria
- Service areas: Kano, Abuja, Lagos, Northern Nigeria

## Development Commands

```bash
npm run dev      # Vite dev server on port 3000
npm run build    # Production build → dist/client
```

Use Netlify CLI for full feature emulation (forms, edge functions):
```bash
netlify dev      # Port 8888
```

## Conventions

- Components: PascalCase function components in `index.tsx`
- Brand colors: inline `style` props
- Layout/spacing: Tailwind utility classes
- `encode()` helper at top of `index.tsx` for URL-encoded form data
- No external state management — `useState` only
- TypeScript strict mode; `@/` path alias maps to `src/`
