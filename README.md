# Expletive Studios

Site for Expletive Studios, served at <https://www.expletivestudios.com>. React 19 and TypeScript on Vite, with the shared SCSS library of the `vite-react-themed` profile of `web-toolkit`.

## Scripts

- `npm run dev`: development server.
- `npm run build`: type check and production build into `dist/`.
- `npm run lint`: oxlint.
- `npm run preview`: serve `dist/`.

## Pages

- `/`: home (banner, introduction, team, newsletter, social links).
- `/contact`: questions and answers, and the contact form (Formspree).
- Any other path: the not-found page with the breakout game (`404.html` on GitHub Pages).

`vite.config.ts` copies `index.html` to `contact/index.html` and `404.html` after each build, because GitHub Pages serves a file per path.

## Styles

Rules and tables are in `docs/style_profile_expletive_studios.md`; the checker is `scripts/check_styles.py --profile docs/style_profile_expletive_studios.md`.
