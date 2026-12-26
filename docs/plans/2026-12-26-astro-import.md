Status: In progress

# Standalone Astro CV

Import the reviewed source snapshot from [the prototype](https://github.com/ibLeDy/ibledy.github.io/commit/2dfc9c1d14d96bc14623542a992321d9112a1c20)
without inheriting Git history or making the user Pages repository a deployment dependency.
Reconcile the September title and bio with the published CV.

## Scope and acceptance

1. Claim the application, assets, tooling, CI, container, licensing and docs in this repository.
2. Update dependencies and verify local-only assets, image metadata and static output.
3. Check formatting, types, audit, hooks, container health, headers and 404 handling.
4. Compare desktop, phone and print output with the published baseline. Attach evidence to the PR.
5. Verify the same build on an isolated preview before requesting final review.

No deployment workflow, DNS, edge configuration, Pages edits or old PR merge.
Retain the existing site as rollback. A future cutover needs separate approval.

## ⚠️ Attention and behavior changes

> [!CAUTION]
> 🔴 **DANGER** — Switching the live origin affects all visitors. Stop before any
> production change and confirm the exact diff and rollback with the owner.

> [!IMPORTANT]
> 🟣 **VISUAL QA** — Inspect layout, legibility, contact links and print pagination
> before replacing the current CV.
