# Prachika Agarwal — Portfolio

A React + Vite + Three.js portfolio, deployable as-is to **Streamlit Community Cloud**.

## Local development

```bash
npm install
npm run dev
```

## Deploying to Streamlit Community Cloud

Streamlit Cloud only runs Python, so the React app is pre-built into one
self-contained HTML file (`streamlit_build/index.html`, with JS, CSS and 3D models inlined)
that `streamlit_app.py` shows full-screen.

1. After changing anything in `src/`, rebuild and commit the output:
   ```bash
   npm run build:streamlit
   git add streamlit_build && git commit -m "Rebuild Streamlit bundle"
   git push
   ```
2. On https://share.streamlit.io/deploy choose this repo and branch,
   and set **Main file path** to `streamlit_app.py`.

### Contact form (EmailJS)

The EmailJS keys are baked in at build time. Create a `.env.local` (git-ignored) before running
`npm run build:streamlit`:

```
VITE_APP_EMAILJS_SERVICE_ID=...
VITE_APP_EMAILJS_TEMPLATE_ID=...
VITE_APP_EMAILJS_PUBLIC_KEY=...
```

EmailJS public keys are meant to be used in the browser, but anything in this file ends up in the committed bundle.

## Run the Streamlit version locally

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```
