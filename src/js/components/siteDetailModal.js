import { escapeHtml } from "../fn/format.js";
import { getLike, toggleLike } from "../fn/likes.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

let sitesRef = [];
let bound = false;

export function renderSiteDetailModal() {
  return `
    <div class="modal" id="siteModal">
      <div class="modal-background" data-close-site></div>
      <div class="modal-card site-modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title" id="siteModalTitle"></p>
          <button class="delete" aria-label="close" type="button" data-close-site></button>
        </header>
        <section class="modal-card-body" id="siteModalBody"></section>
      </div>
    </div>`;
}

function openSite(code) {
  const site = sitesRef.find((s) => s.site_code === code);
  if (!site) return;

  const name = escapeHtml(getLocalizedValue(site.site_name));
  const local = `./img/sites/${escapeHtml(site.site_code)}.jpg`;
  const src = site.image ? escapeHtml(site.image) : local;
  const text = getLocalizedValue(site.details) || getLocalizedValue(site.description);
  const elevation = site.elevation_m != null ? `${escapeHtml(site.elevation_m)} м` : "-";
  const like = getLike(site.site_code);

  document.getElementById("siteModalTitle").textContent = getLocalizedValue(site.site_name);
  document.getElementById("siteModalBody").innerHTML = `
    <img src="${src}" alt="${name}" class="site-modal-img"
         onerror="this.onerror=null;this.src='${local}';" />
    <div class="tags mt-3">
      <span class="tag is-light">${escapeHtml(getLocalizedValue(site.category))}</span>
      <span class="tag is-light">${escapeHtml(getLocalizedValue(site.province))}</span>
      ${site.unesco ? `<span class="tag is-success">UNESCO</span>` : ""}
    </div>
    <ul class="site-facts">
      <li><strong>${t("table.year")}:</strong> ${site.year ?? "-"}</li>
      <li><strong>${t("table.elevation")}:</strong> ${elevation}</li>
    </ul>
    <p class="content site-modal-text mt-3">${escapeHtml(text)}</p>
    <div class="like-button">
      <input class="on" id="siteHeart" type="checkbox" ${like.liked ? "checked" : ""} />
      <label class="like" for="siteHeart">
        <svg class="like-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.6 4.5 6.3 4.5c2 0 3.5 1.1 4.2 2.4h3c.7-1.3 2.2-2.4 4.2-2.4 3.7 0 5.4 3.9 3.9 7.3C19.5 16.4 12 21 12 21z"/>
        </svg>
        <span class="like-text">${t("site.likes")}</span>
      </label>
      <span class="like-count" id="siteLikeCount">${like.count}</span>
    </div>`;

  document.getElementById("siteHeart").addEventListener("change", () => {
    const res = toggleLike(site.site_code);
    document.getElementById("siteLikeCount").textContent = res.count;
  });

  document.getElementById("siteModal").classList.add("is-active");
}

function closeSite() {
  document.getElementById("siteModal")?.classList.remove("is-active");
}

export function bindSiteDetailEvents(sites) {
  sitesRef = sites;
  if (bound) return;
  bound = true;

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest("[data-close-site]")) return closeSite();
    const card = target.closest(".site-card");
    if (card) openSite(card.dataset.code);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSite();
    if (e.key === "Enter" && e.target instanceof HTMLElement) {
      const card = e.target.closest(".site-card");
      if (card) openSite(card.dataset.code);
    }
  });
}