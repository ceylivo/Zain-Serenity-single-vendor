# Application Packaging and GitHub Packages

## Distribution format

Zain's Serenity is a runnable Next.js application, not an importable JavaScript library. Its distributable is a Docker/OCI application image in GitHub Container Registry (GHCR). The root `package.json` remains `private: true`; this prevents the application from being mispublished as an npm dependency.

## Personal package identity

```text
ghcr.io/zainshah3464/zain-serenity:latest
ghcr.io/zainshah3464/zain-serenity:sha-<short-commit>
```

The image metadata points to the developer's original source repository:

- Source: https://github.com/zainshah3464/Zain-Serenity
- Developer: Zain Shah
- License: MIT

The package is published under the developer's personal namespace, not the account that hosts the mirror/build workflow.

## Required Actions credential

The workflow in `.github/workflows/quality.yml` requires a repository Actions secret named `ZAIN_GHCR_TOKEN`. It must be a personal access token created by `zainshah3464` with the minimum `write:packages` permission. Add it in repository Settings → Secrets and variables → Actions → New repository secret. The token is used only by the container publish job; it is never written to the repository, image, logs or PDF.

The publish job runs only for a push to `main` and only after the exact commit passes unit tests, type-checking, lint, dependency audit, production build and Playwright browser tests. It authenticates as `zainshah3464` and pushes both `latest` and a short-SHA immutable tag. It includes an SBOM and OCI source/revision/license metadata.

A missing or insufficient `ZAIN_GHCR_TOKEN` must fail the publish step visibly; do not silently fall back to a different account namespace.

## Build and run

```bash
docker pull ghcr.io/zainshah3464/zain-serenity:latest
docker run --env-file .env -p 3000:3000 ghcr.io/zainshah3464/zain-serenity:latest
```

The image contains the web application only. MongoDB, SMTP, Cloudinary, Google OAuth and GA4 remain external services. Supply `MONGODB_URI`, `NEXTAUTH_SECRET` and `NEXTAUTH_URL` at runtime. `NEXT_PUBLIC_BASE_URL` is embedded at build time because it is a public canonical-origin setting; build a property-specific image with the correct origin.

The builder stage supplies non-secret placeholder values for required server environment checks so the Next.js build can complete. Those values are not copied into the final runtime stage. The runtime container runs as a non-root user and uses Next.js standalone output plus local Draco decoder assets.

## Visibility and access

New GHCR packages may be private by default. After the first successful publication, open the package page under the developer's GitHub profile, inspect package settings and explicitly switch visibility to Public when anonymous pulls are intended. Private images require an authenticated registry login.

## Why not npm?

There is no published library entry point or supported package import API. Publishing the app's root package as a public npm module would misrepresent an application deployment as a reusable dependency.
