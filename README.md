# Medfolio — backup of version 18

This copy contains the static website as published on ChatGPT Sites, source commit `c640c986fcadb5ced022c35048eb7ddde0f897fa`. The original site is unchanged.

## Publish using GitHub Pages

1. Place all files in this directory (including `.nojekyll`) at the root of your repository.
2. Commit and push to the `main` branch.
3. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.

The website does not require a server, dependency installation, or a build. To test locally, run `python -m http.server 8000` from this directory and open `http://localhost:8000`.

Progress and preferences are stored in each user's browser, tied to the website origin. The GitHub Pages copy starts with independent local storage.
