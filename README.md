# Personal portfolio

Open `index.html` directly in a modern browser. No build, package installation, external fonts, or third-party scripts are required. For HTTP testing with Python installed, run `python -m http.server 8000 --bind 127.0.0.1` in this folder and open http://127.0.0.1:8000.

## Replace the samples

Edit `data.js`, save and refresh. Use public information only. All visitors can read the JavaScript.

- Set name, short brand name, role, availability, introduction, location, email, international phone number, GitHub and LinkedIn links. WhatsApp uses the digits from phone. The decorative Z mark is inline in index.html.
- Each project has a category, title (name), status, description, stack, demo URL and source URL. Keep at least one project. Blank links show a sample notice. Use trusted HTTPS links.
- Experience rows contain period, role, organization, Work or Volunteer, and description, in that order.
- Certificate rows contain title, issuer, year and public credential URL. Skills are grouped by heading.
- Download CV builds a plain-text résumé from these fields. To replace it, put a public PDF next to index.html and set `cv: 'resume.pdf'`.
- The default form opens the visitor’s email client. It never sends automatically. For delivery set endpoint to a public HTTPS URL that accepts a JSON POST with name, email and message. Serve the site over HTTP when testing. Allow the site origin and JSON preflight on the server if cross-origin. Validate input and limit spam on the server, use a fixed recipient, and return 2xx on success or an error status on failure. Keep mail credentials in server-side environment variables only.

## Controls

Use the arrows under the artwork to change shape and the adjacent button to pause. The site starts with movement paused when reduced motion is requested. Open the terminal with the header button or Ctrl/Cmd + K. Type help, project 1, go skills, or cv. Arrow keys recall previous commands. Escape closes the panel. Only built-in portfolio commands run.

## Files

- index.html, app.js and style.css provide the shell, navigation, themes and introduction.
- art.js draws procedural particles on a canvas.
- sections.js and sections.css implement the work, credentials and skills.
- contact.js and contact.css handle contact, footer and terminal.

Keep the repository private. Review the sample content, downloadable file and public links before any future publication.
