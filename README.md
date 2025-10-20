# Futuristic Portfolio (Vite + React + Tailwind + GSAP + Framer Motion)

A calm, futuristic developer portfolio with continuous motion that reacts to scroll and pointer. Light/dark themes, accessible components, filterable projects with modal, skill progress animations, and an accessible contact form.

## Run

```
npm ci
npm run dev
npm run build
npm run preview
```

## Env toggles

Set in your shell or `.env` file.

```
VITE_ENABLE_PARTICLES=false
VITE_PARALLAX_INTENSITY=0.6
PREFER_REDUCED_MOTION=true
```

## Where to change visuals

- Tokens: src/styles/index.css + tailwind.config.cjs
- Replace profile image: public/me.jpg

## Tech

- Vite + React 18
- TailwindCSS (JIT)
- Framer Motion for micro-interactions
- GSAP + ScrollTrigger for scroll-linked timelines and parallax

## Notes

- Theme toggle persists to localStorage and respects system preference on first load.
- Animations respect `prefers-reduced-motion`.
- Left-side nav collapses to a hamburger on mobile and highlights the active section.
- Particles layer is lazy-initialized and disabled on small screens or when reduced motion is preferred.
- Project modal and particles are lazy-loaded to keep initial bundle small.
