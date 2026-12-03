# OPS Security Services website

Plain HTML, CSS and JavaScript. No build step and no install needed.

## Run it
Open `index.html` in a browser, or use the VS Code "Live Server" extension (right-click `index.html` > Open with Live Server).

## Files
- `index.html` : page content (text, sections)
- `css/style.css` : all styling (colors are variables at the top of the file)
- `js/main.js` : hero slider, navbar, step-by-step booking and job forms, counters
- `images/` : team.jpg (home hero), salute.jpg (Why us section), back.jpg (contact section)

## Replace the placeholders
1. **Phone and WhatsApp:** open `js/main.js`, edit the `CFG` block at the top
   (`phoneText`, `tel`, `wa`). `wa` is the number with country code and no plus sign, e.g. `919876543210`.
2. **Company details:** in `index.html` search for `XXXX` (PSARA, GST, registration), `info@yourdomain.com` and `Placeholder address`.
3. **Numbers:** the counters use `data-n="150"`, `data-n="25"`, `data-n="5"` in `index.html`. Use only true figures.
4. **Services, testimonials, text:** edit directly in `index.html`.
5. **Photos:** swap files in `images/` keeping the same names, or add more hero slides by listing image paths in `CFG.hero` in `js/main.js`.
6. **Brand colors:** change `--navy` and `--gold` at the top of `css/style.css`.

## How the forms work
There is no server. "Book security" and "Apply for a job" open WhatsApp with the details filled in.
To receive them by email or in a database later, replace the `send()` function in `js/main.js`.

## Deploying to Vercel
This static site is served directly from the repository root; it does not need a build step. `vercel.json` tells Vercel to skip the build and serve `index.html` plus the `css/`, `js/` and `images/` folders from the root. Import the repository with the root folder as the Vercel Root Directory. The optional local `npm run build` command copies the site into `dist/` for other hosts that require a separate output folder.
