# Run, test and deploy

## Run locally (Windows PowerShell)

```powershell
cd C:\Users\hp\Documents\nikhil-portfolio
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build into dist/
npm run preview      # serve dist/ at http://localhost:4173
npm run check:links  # verify local assets and every URL in src/data/links.json
```

## Where things live

| What | Where |
| --- | --- |
| Every external URL (live demos, GitHub, docs, LinkedIn, Nexvia verify) | `src/data/links.json` |
| Project text and flow diagrams (three projects; status is derived from whether a demo URL is set) | `src/data/projects.ts` |
| Certificates | `src/data/certifications.ts` and `public/certificates/` |
| Resume PDF (original, unmodified) | `public/resume/Nikhil-Bhomlekar-Resume.pdf` |

A link set to `null` in `links.json` is simply not rendered. To publish a repo link, replace `null`
with the real URL, run `npm run check:links`, then rebuild.

## Deploy for free

**Vercel (recommended).** Push the folder to a GitHub repo, import it at vercel.com/new, accept the Vite defaults
(build `npm run build`, output `dist`). Optional env var: `VITE_SITE_URL` = your final URL, which adds
`og:url`, `og:image` and a canonical tag.

**Netlify.** Same flow at app.netlify.com: build command `npm run build`, publish directory `dist`.

**GitHub Pages.** The repo includes `.github/workflows/deploy.yml`. In the repo go to Settings > Pages > Source and
choose "GitHub Actions", then push to `main`. The workflow sets `VITE_BASE` and `VITE_SITE_URL` for you.
For a manual build on a project site: `$env:VITE_BASE="/repo-name/"; npm run build`.

No secrets or API keys are used anywhere. Nothing needs to be configured server-side.

## Publishing checklist

1. Fix or remove the GitHub profile link (see below) and add real repo/demo URLs to `links.json`.
2. `npm run check:links` passes (LinkedIn may report MANUAL, open it in a browser once).
3. `npm run build` passes with no errors.
4. Open the deployed URL and test: View Resume, Download Resume, each View Certificate, nav on a phone.
5. Open both Live Demo buttons on the deployed site. Streamlit apps sleep when idle, so the first visit may show a wake-up screen; wake each app once before sharing the link.
6. Set `VITE_SITE_URL` and redeploy so link previews pick up the image.
7. Only then add the live URL to your resume and LinkedIn.
