# gameassistant.co.uk

Website for **Game Assistant**, the unofficial GTA 6 companion app by Webly Studio. The app itself lives in a separate, private repository.

Plain static HTML + CSS, a little vanilla JS, no build step. Deployed to Vercel (project `gameassistant-site`) with the Vercel CLI. Pushing to `main` does not deploy on its own.

| Page | File |
|---|---|
| `/` landing | `index.html` |
| `/privacy` | `privacy.html` |
| `/terms` | `terms.html` |
| `/support` | `support.html` |
| 404 | `404.html` |

- **Brand source of truth:** the brand guide in the app repository (`design/brand/`). `tokens.css` is a copy of its design tokens; re-copy it if the brand changes.
- **Fonts** are self-hosted (`fonts/`, Inter + Oswald latin subsets, SIL OFL). No third-party requests, no cookies, no analytics, so no cookie banner. Keep it that way, or the privacy policy needs updating.
- **Nav and footer** are repeated in every page. Change all five files together.
- The privacy policy must match the data contract in the app spec (§5). If the app starts collecting anything new, update `/privacy` first.

## Launch-day behaviour

`js/site.js` holds two constants:

- `LAUNCH_AT`: the countdown target. Once it passes, the countdown shows "It's out." on its own, with no redeploy.
- `APP_STORE_URL`: empty until the app is approved. To go live, download Apple's official "Download on the App Store" badge (black, English) from Apple's marketing tools, save it unmodified as `img/app-store-badge.svg`, set the URL, and push. Every "Coming soon" pill becomes the badge.

## Smart App Banner

`index.html` has a commented-out `<meta name="apple-itunes-app" content="app-id=APP_STORE_ID">`. It goes live with the App Store URL: once the app is approved, replace `APP_STORE_ID`, uncomment it (add it to the other pages too if wanted) and set `APP_STORE_URL` in `js/site.js`. Until then keep the "Coming soon" pills.

## Before the paywall ships

Deliberately left out for now; add when subscriptions launch:

- Subscription terms and Apple-required EULA/auto-renewal wording in `terms.html`.
- Paywall and billing FAQs on `support.html` (pricing, restore purchases, cancelling).
- Privacy policy update for any purchase or subscription data (for example RevenueCat).

## Local preview

```sh
python3 -m http.server 4230   # then open /privacy.html etc. (clean URLs only work on Vercel)
```
