# Ehtesham Ali: portfolio

My personal site, built with Next.js, TypeScript and Three.js.

## Highlights

- A 3D ID badge on a lanyard with its own rope physics: drag it, fling it, or flip it.
- A skill map that links each skill to the projects that demonstrate it.
- Works with mouse, touch and keyboard, and respects reduced-motion settings.
- Three.js is loaded after the page text, so the content shows first.

## Run it

    npm install
    npm run dev         # http://localhost:3000

    npm run typecheck
    npm run build

## Project layout

| Path                    | What is in it                                                     |
| ----------------------- | ----------------------------------------------------------------- |
| `lib/data.ts`           | Profile, projects and work history                                |
| `components/badge/`     | 3D badge: artwork (`textures.ts`), scene and physics (`scene.ts`) |
| `components/Router.tsx` | Skill map                                                         |
| `app/`                  | Page, layout and styles                                           |
| `public/`               | Photo and product screenshots                                     |

## Deploy

Import the repository into Vercel or Netlify. Both detect Next.js automatically.
