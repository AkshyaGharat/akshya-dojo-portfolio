console.log("Dojo script loaded");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#primary-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
const PROJECTS = [
  {
    id: "QUEST // 01",
    title: "AI-Powered Pothole Detection and Analysis System",
    tags: ["Python", "FastAPI", "React", "Vite", "YOLO11n-Seg", "OpenCV"],
    points: [
      "Trained a YOLO11n-Seg instance segmentation model for pothole detection and integrated it with a Python FastAPI backend and React + Vite frontend.",
      "Built REST API endpoints returning segmentation masks, confidence scores, and annotated output images, paired with image upload, validation, and result visualization.",
    ],
    logNote:
      "Implemented mask-based hazard ranking and pixel-space area estimation, along with physical dimension reporting when valid calibration data is available.",
    categories: ["all", "ml", "fullstack"],
  },
  {
    id: "QUEST // 02",
    title: "PRAVAAH ERP – Course and Schedule Planner Module",
    tags: ["Django", "MySQL", "GitHub"],
    points: [
      "Built course planning and schedule management functionality inside a collaborative 22-member ERP development team mentored by L&T Skill Trainers Academy.",
      "Implemented attendance tracking, timetable generation, and multi-batch and multi-course allocation workflows backed by MySQL.",
    ],
    logNote:
      "Contributed to Django application development and database integration across shared GitHub repositories in a multi-member team setup.",
    categories: ["all", "backend","fullstack"],
  },
  {
    id: "QUEST // 03",
    title: "Predictive Maintenance and Infrastructure Health Monitoring System",
    tags: ["Python", "Streamlit"],
    points: [
      "Built a Python pipeline for sensor time-series processing, anomaly detection, and risk scoring to flag high-risk infrastructure assets.",
      "Created a Streamlit dashboard for asset health monitoring, alerts, risk visualization, and location mapping.",
    ],
    logNote:
      "Included explainable insights highlighting contributing sensor factors so operators can inspect why an asset received a given risk score.",
    categories: ["all", "ml"],
  },
];

const questsContainer = document.querySelector("#quests-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&")
    .replaceAll("<", "<")
    .replaceAll(">", ">")
      .replaceAll('"', "&quot;");

}

function renderProjects(selectedFilter = "all") {
  if (!questsContainer) return;

  const filtered =
    selectedFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedFilter));

  questsContainer.innerHTML = filtered
    .map(
      (project) => `
        <article class="dojo-card quest-card">
          <div class="quest-top">
            <span class="quest-badge">${escapeHtml(project.id)}</span>
            <span class="quest-status">CLEARED</span>
          </div>
          <h3 class="quest-title">${escapeHtml(project.title)}</h3>
          <ul class="quest-stack">
            ${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}
          </ul>
          <ul class="quest-points">
            ${project.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
          <details class="quest-log">
            <summary class="quest-summary">Inspect Quest Log</summary>
            <p class="quest-note">${escapeHtml(project.logNote)}</p>
          </details>
        </article>
      `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderProjects(filter);
  });
});

renderProjects("all");
const THEME_STORAGE_KEY = "dojo-theme";
const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  const isDark = normalized === "dark";

  document.body.classList.remove("dark", "light");
  document.body.classList.add(normalized);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch (err) {
    console.warn("Could not save theme:", err);
  }

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || "dark");

if (themeToggleBtn && !themeToggleBtn.dataset.themeBound) {
  themeToggleBtn.dataset.themeBound = "true";
  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
  });
}


//`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;
// "https://api.github.com/users/AkshyaGharat/repos-broken" ===
const GITHUB_USERNAME = "AkshyaGharat";
const REPOS_API_URL =`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100` ;
const reposStatusEl = document.getElementById("repos-status");
const reposContainerEl = document.getElementById("repos-container");

function safeText(value, fallback) {
  if (!value) return fallback;
  return typeof escapeHtml === "function" ? escapeHtml(value) : String(value);
}

function renderRepos(repos) {
  if (!reposContainerEl) return;

  if (!Array.isArray(repos) || repos.length === 0) {
    reposContainerEl.innerHTML = "";
    if (reposStatusEl) {
      reposStatusEl.textContent = "No public repositories found.";
      reposStatusEl.classList.remove("is-error");
    }
    return;
  }

  const sorted = [...repos].sort((a, b) => {
    if (b.stargazers_count !== a.stargazers_count) {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  reposContainerEl.innerHTML = sorted
    .slice(0, 9)
    .map((repo) => {
      const name = safeText(repo.name, "Untitled Repo");
      const description = safeText(repo.description, "No description yet.");
      const language = safeText(repo.language, "Misc");
      const stars = Number(repo.stargazers_count) || 0;
      const url = safeText(repo.html_url, "#");

      return `
        <article class="repo-card">
          <h3 class="repo-name">${name}</h3>
          <p class="repo-description">${description}</p>
          <div class="repo-meta">
            <span>${language}</span>
            <span>★ ${stars}</span>
          </div>
          <a class="repo-link" href="${url}" target="_blank" rel="noopener noreferrer">
            View on GitHub →
          </a>
        </article>
      `;
    })
    .join("");

  if (reposStatusEl) {
    reposStatusEl.textContent = `Showing ${Math.min(sorted.length, 9)} of ${sorted.length} public repositories.`;
    reposStatusEl.classList.remove("is-error");
  }
}

const repoLanguageFilterEl = document.getElementById("repo-language-filter");
let allRepos = [];

function populateLanguageFilter(repos) {
  if (!repoLanguageFilterEl) return;

  const languages = [
    ...new Set(
      repos
        .map((repo) => repo.language)
        .filter((lang) => typeof lang === "string" && lang.trim().length > 0)
    ),
  ].sort((a, b) => a.localeCompare(b));

  repoLanguageFilterEl.innerHTML =
    '<option value="all">All languages</option>' +
    languages
      .map((lang) => {
        const safeLang = safeText(lang, "");
        return `<option value="${safeLang}">${safeLang}</option>`;
      })
      .join("");

  repoLanguageFilterEl.disabled = languages.length === 0;
  repoLanguageFilterEl.value = "all";
}

function renderRepos(repos) {
  if (!reposContainerEl) return;

  const selectedLanguage = repoLanguageFilterEl ? repoLanguageFilterEl.value : "all";
  const filtered =
    selectedLanguage === "all"
      ? repos
      : repos.filter((repo) => repo.language === selectedLanguage);

  if (!Array.isArray(filtered) || filtered.length === 0) {
    reposContainerEl.innerHTML = "";
    if (reposStatusEl) {
      reposStatusEl.textContent =
        selectedLanguage === "all"
          ? "No public repositories found."
          : `No public repositories found for ${selectedLanguage}.`;
      reposStatusEl.classList.remove("is-error");
    }
    return;
  }

  const sorted = [...filtered].sort((a, b) => {
    if (b.stargazers_count !== a.stargazers_count) {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  reposContainerEl.innerHTML = sorted
    .slice(0, 9)
    .map((repo) => {
      const name = safeText(repo.name, "Untitled Repo");
      const description = safeText(repo.description, "No description yet.");
      const language = safeText(repo.language, "Misc");
      const stars = Number(repo.stargazers_count) || 0;
      const url = safeText(repo.html_url, "#");

      return `
        <article class="repo-card">
          <h3 class="repo-name">${name}</h3>
          <p class="repo-description">${description}</p>
          <div class="repo-meta">
            <span>${language}</span>
            <span>★ ${stars}</span>
          </div>
          <a class="repo-link" href="${url}" target="_blank" rel="noopener noreferrer">
            View on GitHub →
          </a>
        </article>
      `;
    })
    .join("");

  if (reposStatusEl) {
    const shown = Math.min(sorted.length, 9);
    const label = selectedLanguage === "all" ? "public repositories" : `${selectedLanguage} repositories`;
    reposStatusEl.textContent = `Showing ${shown} of ${sorted.length} ${label}.`;
    reposStatusEl.classList.remove("is-error");
  }
}

if (repoLanguageFilterEl) {
  repoLanguageFilterEl.addEventListener("change", () => {
    renderRepos(allRepos);
  });
}

async function loadRepos() {
  if (!reposContainerEl) return;

  if (repoLanguageFilterEl) {
    repoLanguageFilterEl.disabled = true;
  }

  if (reposStatusEl) {
    reposStatusEl.textContent = "Loading...";
    reposStatusEl.classList.remove("is-error");
  }

  try {
    const response = await fetch(REPOS_API_URL);
    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    allRepos = await response.json();
    populateLanguageFilter(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    allRepos = [];
    reposContainerEl.innerHTML = "";
    if (reposStatusEl) {
      reposStatusEl.textContent =
        "Could not load GitHub repositories right now. Please try again later.";
      reposStatusEl.classList.add("is-error");
    }
    console.error("Failed to load GitHub repos:", error);
  }
}

loadRepos();
