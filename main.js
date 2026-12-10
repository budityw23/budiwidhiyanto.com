// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
}

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// dev.to articles: loaded live from the public dev.to API.
// If the request fails, the static fallback cards already in the HTML stay visible.
const DEVTO_USER = "budiwidhiyanto";
const postGrid = document.querySelector("#post-grid");

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function loadDevto() {
  if (!postGrid) return;
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${DEVTO_USER}&per_page=6`);
    if (!res.ok) throw new Error(res.status);
    const posts = await res.json();
    if (!Array.isArray(posts) || posts.length === 0) return;
    postGrid.innerHTML = posts
      .map((p) => {
        const tags = (p.tag_list || []).slice(0, 3).map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("");
        return `
        <a class="post" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">
          <time datetime="${escapeHtml(p.published_at)}">${escapeHtml(p.readable_publish_date)} · ${p.reading_time_minutes} min read</time>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="tags">${tags}</div>
        </a>`;
      })
      .join("");
  } catch (e) {
    // keep fallback content
  }
}
loadDevto();
