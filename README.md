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
