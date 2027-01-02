# syntax=docker/dockerfile:1.7

FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# The postinstall script prepares local Draco decoders for the room concept viewer.
FROM base AS deps
COPY package.json package-lock.json .npmrc ./
COPY scripts/copy-draco-decoders.mjs ./scripts/copy-draco-decoders.mjs
COPY third_party/draco/LICENSE ./third_party/draco/LICENSE
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/public/draco ./public/draco
COPY . .
ARG NEXT_PUBLIC_BASE_URL=http://localhost:3000
# Build-only placeholders satisfy module-level configuration guards during
# Next.js compilation. This builder stage is not copied into the runtime image.
ENV NEXT_PUBLIC_BASE_URL=${NEXT_PUBLIC_BASE_URL} \
    MONGODB_URI=mongodb://127.0.0.1:27017/zain-serenity-build \
    NEXTAUTH_SECRET=build-only-placeholder-not-for-runtime \
    NEXTAUTH_URL=http://localhost:3000
RUN npm run build

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
