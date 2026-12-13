# DANalytics.tech

The home page for Dan's free apps: **danalytics.tech**.
Plain HTML, CSS and a little JavaScript. No build step, no packages, no trackers.
Netlify serves the `site/` folder as it is.

## Try it on your computer

Open a terminal in this folder (`danalytics-tech`), start a tiny web server, then open the link it prints.

**Mac (Terminal):**
```bash
cd ~/Projects/"DANalytics Tech"/danalytics-tech/site
python3 -m http.server 8000
```

**Windows (PowerShell):**
```powershell
cd "$HOME\Projects\DANalytics Tech\danalytics-tech\site"
py -m http.server 8000
```

Then visit http://localhost:8000. Press Ctrl+C in the terminal to stop it (Ctrl+C on both Mac and Windows).

Why a server and not just double-clicking `index.html`? Browsers treat files opened straight from disk more strictly, and links like `/site.css` on the 404 page only work when a server is running. A local server behaves like Netlify will.

The idea form won't send from your computer. Netlify Forms only works once the site is deployed.

## Files

| Path | What it is |
|---|---|
| `site/index.html` | The whole home page: top bar, hero, apps, promise, story, idea form, footer. |
| `site/site.css` | The look. Brand colors are variables at the top. Dark mode follows the visitor's setting. |
| `site/site.js` | Draws the hero's animated river lines from made-up numbers, and counts the app cards. |
| `site/thanks.html` | Shown after someone sends an idea. |
| `site/404.html` | Shown for a page that doesn't exist. Netlify finds it by its name. |
| `site/robots.txt` | Tells search engines they're welcome to list the site. |
| `site/fonts/` | Montserrat, stored locally (OFL license in `OFL.txt`). |
| `site/brand/` | DANalytics mark and the "Powered by DANalytics" lockup (copies from DANalytics-standards). |
| `site/img/` | App icons: Chain Gang, Tally, Jarvis, Tableshed. |
| `netlify.toml` | Tells Netlify to publish `site/` with no build, and adds security headers. |
| `DEPLOY.md` | Step by step: GitHub, Netlify, Squarespace DNS, the idea form email. |
| `CLAUDE.md` | Notes for Claude Code about this project. |

## Common changes

- **An app goes live:** in `site/index.html`, change its card's status line to
  `<p class="status status-live"><span aria-hidden="true">✔</span> Live</p>` and add a link.
  The "1 app live, 3 in the workshop" counter updates itself.
- **Add an app:** copy one `<article class="app-card">` block, change the icon, name and text.
- **Change colors:** edit the variables at the top of `site/site.css`.
