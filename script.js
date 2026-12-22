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
