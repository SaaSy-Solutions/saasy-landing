# Product screenshots

Marketing screenshots for hellosaasy.ai, captured from the production
demo workspace "Harbor & Finch" so they show real product behavior with
made-up data.

## Re-capture procedure

1. Use the demo workspace signed in with a neutral address. The sidebar
   shows the signed-in address, so never capture from a personal account.
   This folder is published with the site.
2. Set the viewport to the size in the table and capture the viewport as is.
   No cropping or editing afterwards.
3. Check every capture: no real names or addresses, no internal URLs.
4. Copy the PNGs to `video/public/screenshots/`, check the callouts and
   numbers in `video/`, bump `video/media-rev.json` and re-render.

## Files

| Filename              | URL                        | Viewport  |
|-----------------------|----------------------------|-----------|
| `dashboard-hero.png`  | `/dashboard/health`, scrolled to Customer Health | 1195x900  |
| `business-health.png` | `/dashboard/health`, top   | 1195x900  |
| `churn-alerts.png`    | `/dashboard/customers`     | 1195x900  |
| `customer-detail.png` | `/dashboard/crm/companies/<id>` (Meridian Home Services), scrolled to Customer health | 1195x900 |
| `ask-saasy.png`       | `/dashboard/ask-saasy`     | 1440x772  |
| `integrations.png`    | `/dashboard/integrations`, scrolled to the provider list | 1440x1084 |

`public/downloads/sample-customer-health.json` is the body of the
`customer-health` GET the health page makes, saved from the same session.

## Annotations

Annotations are JSX overlays in
`app/components/ScreenshotCallout.tsx`, NOT baked into PNGs. This
lets us re-position labels without re-capturing.
