# Application Packaging and GitHub Packages

## Registry selection

Zain's Serenity is a runnable Next.js application, not a reusable JavaScript module with an exported library API. It is therefore distributed as a Docker/OCI application image in GitHub Container Registry (GHCR), not published to npm as a library. The root package.json remains private to prevent accidental npm publication.

## Image identity

~~~text
ghcr.io/ceylivo/zain-serenity-single-vendor:latest
ghcr.io/ceylivo/zain-serenity-single-vendor:sha-<short-commit>
~~~

The namespace follows the GitHub repository owner because the repository's workflow publishes the image. The product's developer credit remains Zain Shah and the source link remains the supplied original developer repository.

## Publishing gate

The `publish-container` job in `.github/workflows/quality.yml` depends on the main `validate` job. It only runs after tests, typecheck, lint, dependency audit, production build and browser workflows have all succeeded, and publishes the exact validated commit. The workflow uses the repository GITHUB_TOKEN with packages: write, adds OCI source metadata and publishes latest plus an immutable commit-specific tag.

## Build and run

~~~bash
docker pull ghcr.io/ceylivo/zain-serenity-single-vendor:latest
docker run --env-file .env -p 3000:3000 ghcr.io/ceylivo/zain-serenity-single-vendor:latest
~~~

The image contains the web application only. MongoDB and optional SMTP, Cloudinary, Google OAuth and GA4 services remain separately configured. Supply MONGODB_URI, NEXTAUTH_SECRET and NEXTAUTH_URL at runtime. NEXT_PUBLIC_BASE_URL is a public build-time setting; build a property-specific image with the correct canonical origin when required.

## Visibility and access

The Dockerfile includes the org.opencontainers.image.source label so GitHub can associate the package with this repository. Publishing through the repository workflow with GITHUB_TOKEN also links the package to the source repository.

On first publication, GHCR commonly creates the package as private. Confirm package visibility and inherited repository access in the package settings. To allow public pulls, change the package visibility to Public after the first successful publish. Public GHCR images can be pulled anonymously; private images require an authorized registry token.

## Why not npm?

This application has no documented importable library entry point or package API. The npm package is intentionally private. Publishing its package.json as a public module would misrepresent the deliverable and encourage consumers to install an application as a dependency.
