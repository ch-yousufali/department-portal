# CHEP Student Portal

An unofficial React and TypeScript design preview for the Centre for High Energy Physics at the University of the Punjab. All notices, dates, events and faculty entries are illustrative. Bookmarks stay in the current browser.

## Run locally

Use Node.js 22.12+ with npm. From the folder containing this README, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No database, tokens or login required.

## Contribute

Fork the repository, create a branch for one change and open a pull request describing how to try it. Include desktop and mobile screenshots for visual changes. Use fictional records only.

- Edit sample content in `src/data.ts`.
- Update navigation and views in `src/main.tsx`.
- Adjust typography, colors and breakpoints in `src/style.css`.
- The particle graphic lives in `src/Collision.tsx`.

Run `npm run build` for type checking and production output. Run `npm test` with Google Chrome installed for the Playwright user journeys. The tests start Vite on port 5197.

## License

ISC applies to this frontend. Dependencies retain their own licenses, including Inter (SIL OFL) and Lucide (ISC and MIT).
