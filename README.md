# ElectroGyan.in

Electrical Engineering Made Simple.

A mobile-responsive educational website for ITI, Electrical Diploma, EEE and Industrial Automation learners.

## Current website
- Static HTML, CSS and JavaScript (no build step required).
- Responsive navigation for mobile screens.
- Topic discovery sections for ITI, Diploma, Electrical Machines, Automation, Power Systems and Measurements.
- Search and category filters for the sample PDF library.
- Instagram link to [@electrogyan.in](https://www.instagram.com/electrogyan.in/).

## Run locally
Open `index.html` in a browser. No package installation is required.

## Hosting
The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml` to publish the site to GitHub Pages whenever changes are pushed to `main`.

After the first workflow run succeeds, check **Settings → Pages** in the repository for the published URL.

## Important: PDF library and admin security
The resource cards currently show sample/coming-soon content. No real PDF upload or admin login is connected yet.

Do not put an admin password, API secret, or private service key in the HTML or JavaScript. A secure single-admin dashboard needs a backend authentication provider and private file storage with access rules. This will be added as a separate phase; GitHub Pages alone cannot securely process logins or uploads.

## Project files
- `index.html` — page content
- `styles.css` — responsive styling
- `script.js` — navigation and resource filtering
- `.github/workflows/pages.yml` — automatic static deployment
