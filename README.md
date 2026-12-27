<div align="center">

<img src="zn.svg" width="82" alt="ZN">

# Muhammad Zain Nadeem

**Mobile & Web Developer · AI Engineer · Islamabad, Pakistan**

[Explore the portfolio](https://zainnadeem.vercel.app/) · [Selected projects](https://zainnadeem.vercel.app/#projects) · [LinkedIn](https://www.linkedin.com/in/zain-nadeem1) · [Get in touch](https://zainnadeem.vercel.app/#contact)

[![Portfolio in dark mode with a cutout portrait, mint accents and navigation](docs/portfolio.png)](https://zainnadeem.vercel.app/)

</div>

> [!IMPORTANT]
> **This is my personal portfolio. I’m Muhammad Zain Nadeem, the owner and maintainer of this repository.** If you reuse my code, keep the [license](LICENSE) and give visible credit linking to [this repository](https://github.com/zain-nadeem1/portfolio). Replace all personal content and branding before publishing your version.

## Take a closer look

I wanted visitors to try a small part of each project before opening its repository. Start with **CulinaX**, add peas to the pantry, and watch the recipe match change. Then select **Gemini** to see where else I used it.

| Project | Try it in the portfolio | Source |
| --- | --- | --- |
| [CulinaX](https://zainnadeem.vercel.app/#projects/culinax) | Choose ingredients and see which Pakistani dish comes closest to your pantry. | [Flutter app](https://github.com/zain-nadeem1/CulinaX) |
| [IGNIS-G](https://zainnadeem.vercel.app/#projects/ignis-g) | Switch between ignition, burning and cooling to compare simulated heat curves. | [Team Astro_Sapien](https://github.com/Qudit-Labs/Astro_Sapien) |
| [AI Image Matching Engine](https://zainnadeem.vercel.app/#projects/ai-image-matching) | Compare a fox, wolf and dog to see why subject checks matter even at high similarity scores. | [FlyRank capstone](https://github.com/zain-nadeem1/flyrank-capstone-imagerelevance) |
| [Enhanced MARS Studio](https://zainnadeem.vercel.app/#projects/enhanced-mars) | Step through a MIPS addition and watch the destination register update at write-back. | [Simulator](https://github.com/zain-nadeem1/enhanced-mars) |

The previews use local examples and illustrative data. They require no AI keys or external compute. Expand a preview, interact with it, and close it to continue in the same state.

## Design and interaction

- **Personal identity.** A custom ZN monogram, a clipped portrait, an animated signature and an Islamabad clock introduce the site. The theme switch remembers your preference.
- **Project navigation.** Numbered controls, arrow keys, swipe gestures and stable URL fragments select projects. The glass card changes its lighting and transition direction with the selection. Projects stay put while you read.
- **Connected skills.** Technology badges highlight related work. SVG lines connect a selected skill to its projects on desktop, while smaller screens show a filtered list.
- **Experience and education.** Filter the timeline by work or volunteering. Education cards pair qualifications with areas of study and distinctions.
- **Certificate gallery.** Drag, swipe, pause or step through the carousel. Each card has a geometric SVG seal. Open any certificate to zoom or browse with the keyboard.
- **Contact.** Floating contact cards reveal their brand colors on interaction. The Formspree form preserves text after an error and draws a confirmation checkmark after a successful response.
- **Accessibility.** Visible focus states, keyboard controls, native dialogs and reduced-motion styles support different ways of navigating.

## A second way to explore

Press **Ctrl + K** or **⌘ + K** to open the side terminal. It runs a fixed set of portfolio commands in the browser. Use Tab for completion, ↑ and ↓ for history, and Escape to close.

| Command | Result |
| --- | --- |
| `help` | List all available commands |
| `about`, `experience`, `education`, `certificates` | Read the corresponding section |
| `projects`, `project 3`, `open 3` | List projects, inspect one or open its preview |
| `trace FastAPI` | Find related projects |
| `art Knot` | Draw a particle illustration on demand |
| `go skills`, `theme`, `cv` | Navigate, change the theme or download my CV |

## How it works

The page runs on HTML, CSS and vanilla JavaScript. It ships without a framework, package installation or client-side build step. CSS handles layout, themes and motion. JavaScript handles navigation, gesture input, dialog state and data-driven sections.

| Files | Responsibility |
| --- | --- |
| [data.js](data.js) | Shared profile, project, education, experience, certificate and skill data |
| [index.html](index.html) · [app.js](app.js) · [style.css](style.css) | Static introduction, navigation, themes, counters and CV |
| [markup.js](markup.js) · [build.cjs](build.cjs) | Shared templates for local preview and the full static HTML in `dist/index.html` |
| [sections.js](sections.js) · [sections.css](sections.css) | Project routing, filters and skill connections |
| [previews.js](previews.js) · [showcase.css](showcase.css) | Interactive project previews and expanded view |
| [certificates.js](certificates.js) · [certificates.css](certificates.css) | Carousel, touch controls, SVG artwork and certificate viewer |
| [contact.js](contact.js) · [contact.css](contact.css) | Contact cards, form submission and terminal |
| [pointer.js](pointer.js) · [art.js](art.js) | Pointer feedback and on-demand terminal drawings |
| [sync-profile.cjs](sync-profile.cjs) | Generates the static introduction, canonical URL, social metadata and ProfilePage JSON-LD |

## Run locally

```sh
git clone https://github.com/zain-nadeem1/portfolio.git
cd portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). For a quick offline look, open `index.html` directly. The contact form points to my real inbox. **Use your own endpoint for testing.**

## Maintaining the site

1. Edit [data.js](data.js). Keep project slugs stable so shared links continue working. Array order determines the display order.
2. Put certificate images in `certificates/`. Each entry uses title, issuer, year, verification URL, related skill and image path. Replace `cv/Zain_Nadeem.pdf` to update both download controls.
3. Run `node sync-profile.cjs` after profile or domain changes. Review `git diff index.html` before committing.
4. Check the phone layout, keyboard navigation, both themes, project deep links and image viewer. For deployment, run `node build.cjs` to prepare the static files in `dist/`.

For an adaptation, use your own portrait, logo, signature, CV, certificates, links, form endpoint and site URL. Remove my portrait outline from the template when replacing the portrait. Browser-visible files must never include passwords or private API keys.

## Search and link previews

The build reads `searchDescription`, `siteUrl`, `shareImage` and the public profiles from `data.js`. It links the website, profile and person in JSON-LD. Only set a project's `credit` to `author` or `contributor` for a verified role. The person's image remains the portrait. Social cards use a separate 1200 × 630 PNG.

To refresh the card after a branding change, run `node sync-profile.cjs` and `node docs/share.cjs` from the repository root. Capture `test-output/share.html` in Chrome at 1200 × 630, scale factor 1, and save the result at the configured image path. Check the crop before committing.

Run `node build.cjs` and `node check-seo.cjs` before publishing. The build reads `data.js` and includes all projects, experience, education, certificates, skills and contact details in the initial HTML. JavaScript activates the selected project and attaches the interactive controls. Edit the source files directly because the next build overwrites generated files in `dist/`.

Keep both Google ownership proofs for this site. If adapting the project for another domain, replace the verification file, its build reference and the verification meta tag with your own.

## Attribution and reuse

**Credit is required.** Include this line in your README and display it in the footer or credits of any public adaptation.

> Original portfolio by [Muhammad Zain Nadeem](https://github.com/zain-nadeem1/portfolio)

Keep the copyright notice, identify your changes and never present the original work as entirely your own. The [code license](LICENSE) excludes my identity, personal documents, images and branding. Linked projects have their own authors and terms.

© 2026 Muhammad Zain Nadeem · [GitHub](https://github.com/zain-nadeem1) · [LinkedIn](https://www.linkedin.com/in/zain-nadeem1)
