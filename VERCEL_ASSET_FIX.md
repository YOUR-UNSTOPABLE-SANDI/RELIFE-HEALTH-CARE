# Relife Health Care — Vercel image repair

The image issue occurs because the source project uses `/manus-storage/...` URLs. Those URLs are not public image files on Vercel. This package includes the required files in the exact directory structure needed by the existing project.

## 1. Upload the files

Extract this ZIP. In your GitHub repository, upload the included `client/public` folder so that these paths exist:

```text
client/public/favicon.png
client/public/assets/relife-logo.png
client/public/assets/relife-hero-care-map.png
client/public/assets/relife-care-detail.png
client/public/assets/relife-appointment-texture.png
```

## 2. Update `client/src/pages/Home.tsx`

Replace each existing `/manus-storage/...` path with the matching static public path below.

| Existing managed-preview path                            | Replace with this Vercel-safe path       |
| -------------------------------------------------------- | ---------------------------------------- |
| `/manus-storage/relife-mark_923ba749.png`                | `/assets/relife-logo.png`                |
| `/manus-storage/relife-hero-care-map_c895ffe4.png`       | `/assets/relife-hero-care-map.png`       |
| `/manus-storage/relife-care-detail_84f90222.png`         | `/assets/relife-care-detail.png`         |
| `/manus-storage/relife-appointment-texture_e327888e.png` | `/assets/relife-appointment-texture.png` |

## 3. Add the favicon

In `client/index.html`, place this line inside the `<head>` element, below the charset line:

```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

## 4. Redeploy on Vercel

Commit the uploaded assets and source changes to GitHub. Vercel automatically creates a new deployment. If it does not, open the project dashboard in Vercel and choose **Deployments → Redeploy**.

After the deployment completes, force-refresh the website with `Ctrl + Shift + R` on Windows or `Cmd + Shift + R` on Mac to clear old cached missing-image requests.
