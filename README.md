# Dr. Samik Sharma — Luxury Editorial

The reviewed SS Aesthetics website, interactive procedure-led homepage, booking popup, admin workspace and persistent image manager.

## Run locally

Requires Node.js 22 or later. No third-party runtime dependencies are required.

```sh
npm run build
npm test
npm run dev
```

Open the local URL reported by the dev server, then use `/#admin` or `/#admin/media`. Development uses isolated, in-memory media storage for testing.

## Deployment

This branch is a Cloudflare Worker implementation, not a drop-in replacement for the existing Vercel/Firestore `main` branch. The build produces `dist/server/index.js`. The hosted Worker requires an R2 binding named `BUCKET` and a trusted authentication/access boundary that restricts all admin mutations to the practice owner. The Sites-specific project ID was omitted for portability; configure the target deployment identity separately. Never expose the current write APIs to a public deployment without proper server-side administrator authorization. The booking workflow uses demo data and does not yet submit real patient information. Text settings remain browser-local. Images and placements persist in R2 on the private hosted preview. No runtime uploaded images, patient records, or credentials are included in this repository export.

## Layout

- `site/`: responsive website, admin workspace, styles, fonts and images
- `worker/`: request handling and persistent media APIs
- `scripts/`: build, local preview and tests
