# Website deployment

Production: https://tarn.alexbalsillie.com, served by the Cloudflare Worker named `tarn`. GitHub Pages is not used.

- The Worker entry point is `site/worker.mjs`; it imports `site/roadmap-data.mjs`.
- Cloudflare Workers Builds should deploy changes to `site/**` on `main` only, with the Worker name, compatibility date and existing custom domain preserved.
- Run `node --test site/worker-release.test.mjs` and `node site/build.mjs` before deployment. The latter checks the retained static site build; it is not the live Worker.
- The GitHub Actions **Refresh Tarn roadmap statistics** workflow runs every six hours (and manually), uses the repository's temporary GitHub token, and writes only `roadmap-stats.json` on the `website-stats` branch. The token is never published. The live Worker first tries the GitHub API, then uses the newest validated cached, published or embedded snapshot if necessary.
- Do not re-enable GitHub Pages or deploy the static site to it.

