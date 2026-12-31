# Medfolio accounts — development branch
This is the authentication foundation. Do not merge to main without owner approval.
- Firebase Auth via the pinned modular browser SDK, session persistence by default.
- Password policy: minimum 10 characters, uppercase, lowercase and special.
- Guests' legacy storage remains untouched; signed-in progress is isolated to the current UID and browser session until cloud synchronisation is implemented.
- Email verification is required for planned cloud sync and migration. No administrative credentials are included.
- Account changes reload the course only after pending account operations complete.
- Optional analytics, linking additional password providers, cloud rules, App Check and account-data deletion are integration-stage work. Do not publicly deploy this intermediate branch.

Checks: `node --test tests/auth.test.mjs`. Browser integration: install Playwright and Chromium and run `python tests/browser-auth.py` (mock Firebase; no real accounts). Real Firebase auth, OAuth, verification link and account linking require owner-approved live smoke testing on a test deployment.
