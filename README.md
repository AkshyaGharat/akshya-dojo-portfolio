# Akshya Gharat — Portfolio

Responsive developer portfolio (**Modern Interactive Portfolio & DevStudio**, `akshya-dojo-portfolio`) built with HTML5, CSS3, and vanilla JavaScript. Iterated from a Week 1 HTML/CSS-only foundation into a mobile-first, interactive build on the `week2-js-responsive` branch.

## Structure

- `index.html` — Semantic page layout (`header`, `nav#primary-nav`, `main`, `section`, `article`, `aside`, `footer`)
- `style.css` — CSS variables (`:root`), Flexbox and Grid layouts, mobile-first media queries, hover/focus states, and `.is-active` filter styling
- `script.js` — Mobile hamburger toggle (`aria-expanded`, auto-close on link click), `PROJECTS` dataset, `escapeHtml()` sanitization, dynamic rendering into `#quests-container`, and category filtering
- `images/` — Profile and project visuals (`avatar.png`)

## Sections

- **Hero & Dojo Dossier** — Introduction, B.Tech ECS overview, and core stack highlights
- **About** — Background and engineering focus
- **Skills** — Technical skills grouped by domain
- **Quests (Projects)** — Dynamically rendered project cards (AI-Powered Pothole Detection and Analysis System, PRAVAAH ERP, and Predictive Maintenance) with category filters (`All Quests`, `Full-Stack & UI`, `Backend & DB`, `ML & Vision`) and expandable notes (`<details>`)
- **Milestones** — Recognitions, certification, education, and team timeline
- **Contact & Footer** — Direct email, phone, GitHub, and LinkedIn links

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a local static server (for example, VS Code Live Server on port `5500`) to test responsive views and DevTools console output.
