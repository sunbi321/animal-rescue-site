# ZooPuzzle website

## Pages

- `/`: ZooPuzzle introduction and release status.
- `/animal-rescue.html`: Animal Rescue overview, original App Store / Google Play listings, and trailer.
- `/privacy.html`, `/delete-account.html`: existing Animal Rescue store-linked support URLs, with the established English policy wording.
- `/popora/`: POPORA overview. **Coming soon**; internal builds are not a public release.
- `/popora/support.html`, `/popora/privacy.html`, `/popora/delete-account.html`: reviewed English support/privacy/deletion instructions. Support email: `info@anshin-labs.com`. Deletion requests require ownership verification.
- `/popora/notices/`: English notices, supporting direct `?id=...` links. Static JSON mirror first, live published notices second; failed live requests retain the mirror.
- `/app-ads.txt`: existing publisher declaration, unchanged.

## Publishing
GitHub Pages serves the root of `main` at https://zoopuzzle.nyanko.world/. Edit `index.html` and `zoo.css` for the homepage. The existing studio/support pages can still be rebuilt with `python3 tools/build_pages.py`.

Cloudflare proxies the DNS CNAME to GitHub Pages. Only `/version.json` is handled by the `zoopuzzle-version` Worker. The D1 row is authoritative. The repository JSON is the initial seed. Re-deploying the site or Worker preserves edits. The Worker sets CORS and no-store headers and rejects stale writes.

Open `/admin.html`, enter the version operator key and save to publish. Disable maintenance to resume play. Use the download button for a local JSON copy. The key lives in the Worker secret `ADMIN_KEY` and is never included in the site. For a Worker code update run `npx wrangler deploy --config _cloudflare/wrangler.jsonc` with the owning Cloudflare account.
