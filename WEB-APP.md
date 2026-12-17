# Smart-Mess Web

Responsive browser version built from the existing Smart-Mess interface.

## Build locally

Requirements: Node.js 20+

```bash
npm install
npm run build:web
```

Then serve the `www` directory with any static web server. The build creates
`www/app-plugin.bundle.js`, which is loaded by `www/index.html`.

## Deploy

The GitHub Actions workflow `.github/workflows/web-deploy.yml` builds the
browser bundle and publishes `www` to GitHub Pages when changes are pushed
to the `web-app` branch (or manually via workflow_dispatch).

In GitHub, open Settings → Pages and set the publishing source to
**GitHub Actions**. The first deployment will then publish the site.

## Firebase

The web app uses the existing Smart-Mess Firebase project and Firestore data.
No Firestore rules or database records are changed by this web build. Configure
the deployed domain in Firebase Authentication → Settings → Authorized domains
before testing sign-in from that domain.

## Notes

- The Android app's main branch is untouched; all web work is isolated in
  `web-app`.
- Browser support for native-only features (Google native sign-in, file system,
  share sheet, Android system bars) depends on browser APIs and may require
  web-specific fallbacks before production use.
- Test authentication, OTP, Google sign-in, PDF/report export, file upload,
  and account deletion flows before inviting real members.
