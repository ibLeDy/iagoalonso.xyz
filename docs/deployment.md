# Container verification and release

The build produces static files. CI builds and tests locally on its runner.
There is no automatic publish, Pages binding or production deployment.

## Local check

1. Confirm a local Docker context, unused project name and unused TCP port.
2. Create a private, ignored `.env` with a unique `COMPOSE_PROJECT_NAME` and
   `SITE_PORT` (for example 18181 if free). Do not store credentials here.
3. Inspect `docker compose config` for the expected loopback binding.
4. Run `docker compose up --build --wait --wait-timeout 90`.
5. Run `node --env-file=.env scripts/check-server.mjs`.
6. Inspect desktop, narrow mobile and A4 print. Check keyboard navigation,
   links, image loading and the browser network panel.
7. Run `docker compose down` from the same directory.

## Preview and release gates

1. Record the reviewed commit and immutable image digest. Verify the destination
   environment and confirm no competing rollout. Obtain approval for the
   preview target before installing anything on a server.
2. Serve the same image on an isolated, access-controlled preview. Keep the
   origin on loopback behind a TLS proxy or tunnel. Exclude the preview from
   indexing. Check TLS, health, custom 404, links, metadata and cache headers.
3. Confirm the edge does not inject analytics or cache HTML indefinitely.
   Review proxy and error log retention. Compare the public CV with the
   candidate, including the avatar, phone viewport and print output.
4. Record the current DNS values, TTL, proxy modes, certificate state, redirects
   and Pages publishing source. Keep Pages and its branch intact. Never merge
   the prototype PR into the legacy publishing branch.

> [!CAUTION]
> 🔴 **DANGER** — Changing the origin or redirects affects visitors. Show the
> exact changes, affected hosts and rollback, then wait for separate approval.
> Do not change unrelated records, verification records or mail routing.

5. After an approved change, verify HTTPS on every affected hostname, the
   canonical destination, paths, response headers, missing pages and assets.
   Check for loops with temporary redirects before making them permanent.
6. If checks fail, stop the rollout. With rollback approval, restore the saved
   origin and record values, reverse new redirects, and recheck TLS and content
   after cache expiry. Keep both origins available through the rollback window.
   Retiring Pages requires its own decision.

## ⚠️ Attention and behavior changes

> [!WARNING]
> 🟠 **WARNING** — A passing container test does not validate edge TLS,
> redirects or logging. Cached permanent redirects can outlive a rollback.

> [!IMPORTANT]
> 🔵 **BEHAVIOR CHANGE** — This origin disables access logs and serves no
> visitor analytics. Verify the public response independently after cutover.
