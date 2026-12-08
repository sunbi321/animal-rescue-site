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

Cloudflare proxies the DNS CNAME to GitHub Pages. The `zoopuzzle-version` Worker handles the public `/version.json` and the email-protected `/admin.html` and `/admin/api/` routes. The D1 row is authoritative. The repository JSON is the initial seed. Re-deploying the site or Worker preserves edits. The Worker sets CORS and no-store headers and rejects stale writes.

Open `/admin.html` and request a six-digit code at the registered operator email. Enter it in the same browser within ten minutes. Login lasts up to 24 hours and logout revokes the session. Saving from the dashboard updates the public manifest immediately. The public version URL is read-only. The AdMob selector publishes `admob_mode` (`test` or `live`) for both mobile ad formats on the next app launch. Apply `_cloudflare/seed.sql` once to add the field to an existing release. Re-running the seed preserves the selected mode.

For deployment, apply `_cloudflare/auth.sql` to the existing D1 database once. Set `OTP_EMAIL` and a random 256-bit `OTP_SECRET` as Worker secrets. The configured Cloudflare Email Service sender must belong to a verified sending domain. Deploy with `npx wrangler deploy --config _cloudflare/wrangler.jsonc`. Keep the dashboard template under `_cloudflare/` so GitHub Pages publishes only the sign-in page at the origin.
