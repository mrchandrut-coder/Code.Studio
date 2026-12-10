# Code.Studio

A responsive freelance digital studio website for Code.Studio.

## Files
- `index.html` — page structure and copy
- `style.css` — dark purple/blue visual system and responsive styles
- `script.js` — mobile navigation, current year and inquiry form validation/confirmation
- `favicon.svg` — root-level browser icon

## Publish with GitHub Pages
1. Upload all files in this folder to the root of `mrchandrut-coder/Code.Studio`.
2. Commit to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.

## Before launch
- Replace each project link's `href="#contact"` in `index.html` with the real Live Demo or Case Study URL when available.
- Replace the headshot placeholder inside `.headshot-frame` with your own image.
- The inquiry form currently validates in the browser and displays a confirmation state only. It does **not** transmit or store enquiries. Connect a form endpoint (such as Formspree) or a backend before relying on it to receive client submissions.
