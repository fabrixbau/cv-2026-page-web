# Fabrizio Bautista — Backend Portfolio

A production-oriented, single-page portfolio for José Fabrizio Bautista Jiménez, a Backend Python Developer focused on AWS, APIs, serverless systems and financial integrations.

The interface is designed to communicate the engineering profile quickly: the opening viewport states the role and core stack, while the remaining sections provide public, confidentiality-safe examples of real backend work.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- CSS animations with `prefers-reduced-motion` support

The project intentionally avoids a runtime animation or icon library. This keeps the client-side JavaScript footprint small; only the responsive navigation requires a client component.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

To preview the production build:

```bash
npm start
```

## Project structure

```text
src/
├── app/          # Layout, metadata, page composition and global styles
├── components/   # Navigation, links, icons, headings and flow diagrams
├── data/         # Typed portfolio content and public links
└── sections/     # Page sections kept as focused server components
public/
└── resume/       # Public resume PDFs and profile photo
```

## Architecture decisions

- Most of the page renders as React Server Components. Interactive JavaScript is limited to the mobile menu.
- Portfolio data lives outside JSX to simplify future content changes and keep the project cards reusable.
- Conceptual diagrams use semantic HTML and CSS instead of image assets, remaining sharp, responsive and accessible.
- The visual system uses one accent color, a restrained dark palette and no continuous decorative motion.
- Metadata includes OpenGraph, Twitter, canonical, favicon and Schema.org `Person` data.
- Project descriptions intentionally omit client names, internal endpoints, proprietary architecture and production data.

## Resume and profile assets

The site uses the following files from `public/resume/`:

```text
public/resume/resumen-en.pdf
public/resume/resumen-es.pdf
public/resume/foto_perfil.jpeg
```

The English and Spanish documents are available from both the navigation and hero. The profile image is displayed discreetly in the About section.

## Deployment

The project can be deployed to any platform that supports Next.js, including Vercel. Before publishing, replace the `metadataBase` value in `src/app/layout.tsx` with the final production domain.
