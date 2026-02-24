# My Portfolio (React + Vite + Tailwind)

A modern, responsive personal portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Features

- Mobile-first responsive layout
- Black and white theme with accent color
- Smooth scroll navigation + responsive mobile menu
- Animated hero, section reveals, and project card hover interactions
- Reusable React components and clean folder structure
- SEO-friendly meta tags in `index.html`
- Vercel-ready configuration for SPA routing

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- React Icons

## Project Structure

```text
.
+- public/
+- src/
¦  +- components/
¦  +- data/
¦  +- App.jsx
¦  +- index.css
¦  +- main.jsx
+- index.html
+- package.json
+- postcss.config.js
+- tailwind.config.js
+- vercel.json
+- vite.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Vercel auto-detects Vite settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

The included `vercel.json` rewrites all routes to `index.html` so client-side routing works correctly.

## Customization

- Update personal details in `src/components/Hero.jsx`, `src/components/About.jsx`, `src/components/Contact.jsx`, and `src/components/Footer.jsx`.
- Replace project links/images in `src/data/projects.js`.
- Change accent color in `tailwind.config.js`.
