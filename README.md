# Samad's Scholar CV 2.0
Privacy-first academic CV review, builder and job keyword matching. Rule-based scores are not validated hiring or ATS predictions.

## Run
Install Node 22, then `npm install` and `npm run dev`. Open the printed localhost URL. `npm run build` produces a static site in dist. PDF.js and Mammoth are bundled locally. Scanned PDFs need external OCR. Review extracted text for accuracy.

## GitHub Pages
Create a repository, upload this directory, and select Settings > Pages > GitHub Actions. The included workflow builds and deploys on main. Do not commit real CVs.

## Optional local AI
Install Ollama and run `ollama pull qwen2.5:3b`. Use the local development site. Configure Ollama to allow only the exact local site origin if necessary, e.g. `OLLAMA_ORIGINS=http://127.0.0.1:5173`. Never expose Ollama publicly. Hosted sites may be blocked by browser local-network policies. Do not use cloud-backed models. The application cannot independently verify model locality.

## Limitations
No verified publication lookup, OCR, real ATS simulation, or independent security audit. Export is plain text or browser print-to-PDF. AI output may be inaccurate. Dependency installation and full browser testing are required before release.
