# Cloud Supply Co.

Weather, delivered.

A fictional luxury cloud shop. The Stage 0 placeholder verifies the build and GitHub Pages pipeline. All future shopping interactions will be simulated.

## Local setup

Use Node 26 and npm 11. From the repository root, run `npm ci`, `npm run browser:install`, and `npm test`. The test builds the production site and verifies that Chromium renders it at `/cloud-supply-co/`. Use `npm run dev` for local development.

The GitHub Pages workflow builds `dist` from `main`. See [project instructions](AGENTS.md) and the [agent skill sources](SKILLS.md).
