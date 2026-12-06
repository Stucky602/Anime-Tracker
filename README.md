# V7 update

No build command or new configuration. Replace repository files with this archive. Export a backup first. V7 adds an illustrated genre atlas, year-selectable recap, recommendation explanations, shared API caching and timeouts, and focus restoration. Existing storage keys are retained. Browser and live API tests remain unverified.

# Jalen's Anime Watch List
A static, dependency-free anime journal with all 16 entries and original supplied artwork extracted from the final PDF.

## Deploy
1. Unzip and upload the contents (index.html, style.css, app.js, data.js, assets/) to the root of a GitHub repository.
2. In Cloudflare Workers & Pages, create a Pages project and connect that repository.
3. Framework preset: None. Build command: leave blank. Build output directory: `.`. Deploy.

Local preview: `python -m http.server 8000` from the repository root, then open http://localhost:8000.

## Data and future expansion
This single-user version uses browser localStorage, not a server. Export/import JSON to transfer or back up progress. Anyone visiting the public URL sees the same catalog but their own local journal. There is no authentication or cross-device sync. For future multi-user support, replace the storage adapter with authenticated per-user database records (e.g. Supabase with row-level security). Catalog is in data.js with stable numeric IDs and season lengths. Season divisions follow original broadcast seasons, not necessarily streaming service labels. Evangelion's concluding movie is tracked separately. Optional OVAs are excluded from episode progress.

Streaming information is inherited from the supplied PDF, not freshly verified. Artwork is extracted from the supplied PDF; verify redistribution rights before public hosting. No external image calls or build dependencies.

Validation: JavaScript syntax checked; browser interaction and Cloudflare deployment not independently tested.

## Version 2: Discovery
Search AniList from Discover anime, select a result, confirm episode counts per season, and add it to the same journal. AniList treats seasons as separate entries, so related season counts are shown for manual confirmation. New artwork uses AniList-hosted images and requires internet access. Search and images depend on third-party availability and terms. Manual entries are available if search fails. Version 2 backups include custom entries; version 1 backups remain importable. Existing browser progress is retained on the same origin. No backend or cross-device sync is included.

## V5 companion upgrade
Deploy the repository root unchanged (no build command). Existing v1/v2 local storage keys are retained. Export a backup before updating. The Companion tools dialog includes discovery, taste-based picks, episode notes, history, achievements, Elo comparisons, shelves and recommendation packs, release radar, genre journey, related titles and themes. The discover dialog can suggest a linear TV season chain; verify it manually. PWA caches the bundled app and original artwork; live discovery requires internet. Imported artwork remains remote. History begins with new progress changes; earlier activity is not reconstructed. Scorecard artwork may be unavailable due to image-host CORS. Finished airing is not proof of story completion. No accounts or sync. This is a static-site implementation, not a full replacement for AniList. API calls and browser interaction have not been fully end-to-end tested.

## V6 release
Upload **all** files in this archive, including quality.js, companion.js, discover.js, sw.js, manifest.webmanifest and assets. No build step. Export a backup before replacing V5. V6 improves shortcuts, progress normalization, episode notes, spoiler controls, recommendation diversity, collection editing, accessibility and offline caching. Browser and live API behavior are provisionally accepted at the owner's request, not independently verified. Franchise suggestions remain advisory. See RELEASE-REVIEW.md for the review scope and remaining limitations.
