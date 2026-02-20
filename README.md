# Holi Wishes (site)

This repository contains a small static site (HTML/CSS/JS) for Holi wishes.

How to publish to GitHub Pages

1. Create the remote repository (you already have: https://github.com/Anjali12-4567/holi-wishes).
2. From your local project folder run these commands (replace remote URL if different):

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/Anjali12-4567/holi-wishes.git
git push -u origin main
```

3. On push to `main` the included GitHub Actions workflow will build and deploy the repository root to GitHub Pages automatically.

Published site URL

After the first successful deployment the site will be available at:

`https://Anjali12-4567.github.io/holi-wishes/`

If you prefer a custom domain or different branch, update the repository Pages settings in GitHub.

Notes
- Keep your `index.html` at the repository root.
- If you want to deploy a subfolder instead, update the workflow `path` parameter.
