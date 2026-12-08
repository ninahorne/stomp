# client

The stomp frontend: a React single-page app using [TanStack Router](https://tanstack.com/router) (file-based routing, no SSR), [HeroUI](https://heroui.com) components and Tailwind CSS v4, built with Vite.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # outputs static files to dist/
pnpm preview    # serve the production build locally
pnpm lint
pnpm format
```

## Routing

Routes are files in `src/routes/`. The Vite plugin regenerates `src/routeTree.gen.ts` automatically when you add or rename one (don't edit that file by hand).

- `src/routes/index.tsx` → `/`
- `src/routes/about.tsx` → `/about`
- `src/routes/__root.tsx` wraps every page: put shared layout (header, nav) around its `<Outlet />`.

Link between pages with `<Link to="/about">` from `@tanstack/react-router`. Load data for a page with the route's `loader`. See the [TanStack Router docs](https://tanstack.com/router/latest/docs/framework/react/overview).

## Styling

- `src/styles.css` imports Tailwind, then `@heroui/styles`, then the custom HeroUI theme (colors, radius, font). Change theme colors there.
- The font is Figtree, self-hosted via `@fontsource-variable/figtree` (imported in `src/main.tsx`).
- Dark mode: add the `dark` class (or `data-theme="dark"`) to `<html>`.
- HeroUI components: `import { Button } from '@heroui/react'`. See the [HeroUI docs](https://heroui.com/docs/react/getting-started).
