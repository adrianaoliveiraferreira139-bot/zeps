Deployment instructions

1) Prepare GitHub repo and push

  - Initialize remote repo on GitHub and add it as `origin`.
  - From this workspace run:

```bash
git remote add origin git@github.com:<your-user>/<your-repo>.git
git push -u origin main
```

2) Vercel (recommended for frontend)

  - In your Vercel project settings set Environment Variable `VITE_API_URL` to your backend public URL (e.g. `https://your-backend.onrender.com`).
  - Set `VERCEL_TOKEN` secret in GitHub Actions if you want GitHub to call `vercel`.

3) Render (recommended for backend)

  - Use the existing `render.yaml` in the repo to create a service on Render.
  - Or push the backend container to GHCR using the workflow `.github/workflows/build-push-backend-ghcr.yml` and point Render to that image.

4) Sitemap & Google

  - Update `client/public/sitemap.template.xml` by replacing `{BASE_URL}` with your production domain and rename to `sitemap.xml`.
  - Deploy; then add the site to Google Search Console and submit the sitemap URL: `https://<your-domain>/sitemap.xml`.
  - To request indexing programmatically you can use the Indexing API (requires site ownership and a Google service account). I cannot run that without your credentials.

If you want, I can:
 - create the sitemap.xml for a given production URL and commit it, and
 - run `vercel --prod --token $VERCEL_TOKEN` here if you provide a `VERCEL_TOKEN` secret.
