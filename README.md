# Personal portfolio

Open `index.html` directly in a modern browser. No build, package installation, external fonts, or third-party scripts are required. For HTTP testing with Python installed, run `python -m http.server 8000 --bind 127.0.0.1` in this folder and open http://127.0.0.1:8000.

## Replace the samples

Edit `data.js`, save and refresh. Use public information only. All visitors can read the JavaScript.

- Set name, short brand name, role, availability, introduction, location, email, international phone number, GitHub and LinkedIn links. WhatsApp uses the digits from phone. The header and favicon use zn.svg.
- The hero clips the original zain-nadeem.jpg with a custom outline in index.html. For a replacement, use a different filename in data.js so the old outline is skipped. A square transparent WebP or PNG works best. The ZN badge remains if the picture is missing.
- Each project has a category, title (name), status, description, stack, demo URL and source URL. Keep at least one project. Blank links show a sample notice. Use trusted HTTPS links. The skills diagram and terminal match both stack and optional tools, ignoring capitalization.
- For a real project, set `image: 'project.webp'` to replace the interactive sample with your screenshot. Remove preview and its sample data for a text-only card. The optional notes array holds a challenge and your solution. Replace these fictional examples with accurate details.
- The four examples run locally. The sprint sample uses a tasks list. The studio uses pairs of finish names and colors. The trail uses three stops with names and elevations. The build uses rows with the step name, uncached seconds and cached seconds.
- Experience rows contain period, role, organization, Work or Volunteer, description, and optional work arrangement and location, in that order.
- Education entries use dates, program, school, subjects and an optional course project highlight. Replace the sample entries in data.js to update the page, terminal and generated text CV together.
- Certificate rows contain title, issuer, year, public credential URL, related skill and optional image path. For example, `['Web Design','Example Academy','2025','','CSS','certificates/design.webp']`. Place the image in the specified location. Missing images use labeled sample artwork. Set the fourth field to the public verification link when available. Match the skill to a button label. Skills are grouped by heading. Keep at least one skill.
- Set timeZone to your local IANA time zone or leave it empty to hide the clock.
- To update the CV, replace `cv/Zain_Nadeem.pdf` with your new PDF using the same filename and capitalization. The Download CV button and terminal command both use this file. No code changes are needed. Commit and push the updated PDF. Changes to profile data do not edit the PDF.
- Create a form at [Formspree](https://formspree.io), verify the notification inbox and paste the public URL from Integration into `endpoint` in `data.js`. Never put API keys in this file. The separate `email` value controls the public email link. Leaving the endpoint empty enables email drafts only.
- Test over HTTP. Check the submission in Formspree and the notification inbox. The animated confirmation means the service accepted the submission. Inbox delivery may take longer.

## Controls

Select the availability badge to jump to Contact. The location beside it displays local time using timeZone. The three links below the introduction count projects, credentials and distinct technologies in data.js. The handwritten Zain mark is decorative inline SVG in index.html.

Use the arrow keys on project selectors. Pick a skill to reveal matching projects, then select a project to open its card.

Certificates loop from left to right when the row is in view. Hover or focus a card to read it, or use the pause control. Drag, swipe, scroll horizontally, or use the arrow buttons and Left/Right keys. Reduced motion starts the carousel paused.

Open the terminal with the header button or Ctrl/Cmd + K. Try `trace TypeScript`, `open 2`, `art Knot`, `go skills` or `help`. Tap suggestions to run commands. Tab completes a partial command. Arrow keys recall history and Escape closes the panel. Only built-in portfolio commands run.

## Files

- index.html, app.js and style.css provide the shell, navigation, themes and introduction.
- art.js loads on demand to draw still particle illustrations inside the terminal.
- sections.js and sections.css implement the work, credentials and skills.
- previews.js and showcase.css render the interactive samples and project viewer.
- certificates.js and certificates.css handle the carousel, sample artwork and zoomable viewer. Click an image to open it, use Left/Right to browse and Escape to return.
- contact.js and contact.css handle contact, footer and terminal.

## Search and sharing

Use `name` for the short public name in the navigation, search title, description and social cards. Use `fullName` for the main heading, portrait, contact section, footer, terminal biography, sample certificates and generated CV. ProfilePage structured data identifies one person using both names. A custom PDF needs its own name update.

After editing your profile, run `node sync-profile.cjs` in this directory. This updates the static HTML title, hero text, description, social previews and ProfilePage JSON-LD from data.js. The page still opens directly without Node. Check the generated changes with `git diff index.html`.

Keep the repository private. Before any future publication, replace all sample claims and links. Set siteUrl to the exact HTTPS homepage, including the trailing slash for a folder, then rerun the command to add the canonical URL and absolute photo link. The script does not publish anything.

Once you approve a public site, link it from your real profiles, verify the domain in Google Search Console and use URL Inspection to request indexing.
