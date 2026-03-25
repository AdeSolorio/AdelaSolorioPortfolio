const pinnedRepos = [
  { owner: "AdeSolorio", repo: "LearnIA" },
  { owner: "SwEnt-Universe", repo: "UniVERSE" },
  { owner: "AdeSolorio", repo: "Manos-Expertas--Mobile-App" },
  { owner: "AdeSolorio", repo: "Prolog-Automatic-Code-Generator-" }
];

const projectsGrid = document.getElementById("projectsGrid");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const refreshBtn = document.getElementById("refreshBtn");

document.getElementById("year").textContent = new Date().getFullYear();

function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function cardTemplate(repo) {
  const language = repo.language || "Unknown";
  const stars = repo.stargazers_count ?? 0;
  const updated = formatDate(repo.updated_at);
  const description = repo.description || "No description available yet.";

  return `
    <article class="card">
      <h3>
        <a href="${repo.html_url}" target="_blank" rel="noreferrer">${repo.full_name}</a>
      </h3>
      <p>${description}</p>
      <div class="meta">
        <span class="tag">${language}</span>
        <span class="tag">★ ${stars}</span>
        <span class="tag">Updated ${updated}</span>
      </div>
    </article>
  `;
}

async function fetchRepo(owner, repo) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!res.ok) {
    throw new Error(`Could not load ${owner}/${repo}`);
  }
  return res.json();
}

async function loadProjects() {
  loadingEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
  projectsGrid.innerHTML = "";

  try {
    const data = await Promise.all(
      pinnedRepos.map((item) => fetchRepo(item.owner, item.repo))
    );

    data.forEach((repo) => {
      projectsGrid.insertAdjacentHTML("beforeend", cardTemplate(repo));
    });
  } catch (err) {
    errorEl.textContent =
      "I couldn't load your projects right now. Please try again in a moment.";
    errorEl.classList.remove("hidden");
  } finally {
    loadingEl.classList.add("hidden");
  }
}

refreshBtn.addEventListener("click", loadProjects);
loadProjects();
