# Akshya Gharat — Portfolio

Responsive developer portfolio (**Modern Interactive Portfolio & DevStudio**, `akshya-dojo-portfolio`) built with HTML5, CSS3, and vanilla JavaScript. Iterated from a Week 1 HTML/CSS-only foundation into a mobile-first interactive build on `week2-js-responsive`, and expanded in Week 3 on `week3-github-api-theme` with live GitHub API integration, language filtering, resilient loading/error states, and a persistent dark/light theme toggle.

## Structure

- `index.html` — Semantic page layout (`header`, `nav#primary-nav`, `main`, `section`, `article`, `aside`, `footer`) and `#theme-toggle` control
- `style.css` — CSS variables (`:root`), Flexbox and Grid layouts, mobile-first media queries, `.is-active` filter styling, and light/dark theme rules
- `script.js` — Mobile hamburger toggle (`aria-expanded`, auto-close on link click), `PROJECTS` dataset, `escapeHtml()` sanitization, dynamic rendering into `#quests-container`, category filtering, GitHub repository fetching (`fetch` + `async/await`), dynamic language filtering, loading/error states, and `localStorage`-backed `applyTheme()`
- `images/` — Profile and project visuals (`avatar.png`)

## Sections

- **Hero & Dojo Dossier** — Introduction, B.Tech ECS overview, and core stack highlights
- **About** — Background and engineering focus
- **Skills** — Technical skills grouped by domain
- **Quests (Projects)** — Dynamically rendered project cards (*AI-Powered Pothole Detection and Analysis System*, *PRAVAAH ERP*, and *Predictive Maintenance*) with category filters (*All Quests*, *Full-Stack & UI*, *Backend & DB*, *ML & Vision*) and expandable notes (`<details>`)
- **My GitHub Repos (Live Archive)** — Fetches public repositories from `https://api.github.com/users/AkshyaGharat/repos?per_page=100` with loading/error states and a dynamic programming language filter dropdown
- **Theme Toggle** — Persistent dark/light mode switch stored in `localStorage` with `aria-pressed` state synchronization
- **Milestones** — Recognitions, certification, education, and team timeline
- **Contact & Footer** — Direct email, phone, GitHub, and LinkedIn links

## Running Locally

Open `index.html` directly in a modern browser, or serve the folder with a local static server (for example, VS Code Live Server on `http://127.0.0.1:5500`) to test API requests, `localStorage` persistence, responsive views, and DevTools console output.
