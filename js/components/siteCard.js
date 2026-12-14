import { escapeHtml } from "../fn/format.js";
import { getLocalizedValue } from "../i18n/i18n.js";

export function renderSiteCard(site) {
  const name = escapeHtml(getLocalizedValue(site.site_name));
  const local = `./img/sites/${escapeHtml(site.site_code)}.jpg`;
  const src = site.image ? escapeHtml(site.image) : local;

  return `
    <div class="card book-card site-card" data-code="${escapeHtml(site.site_code)}" tabindex="0" role="button">
      <figure class="image">
        <img src="${src}" alt="${name}" class="book-cover" loading="lazy"
             onerror="this.onerror=null;this.src='${local}';" />
      </figure>
      <div class="card-content">
        <p class="title is-6">${name}</p>
        <p class="subtitle is-7">${escapeHtml(getLocalizedValue(site.province))}</p>
        <p class="content">${escapeHtml(getLocalizedValue(site.description))}</p>
      </div>
    </div>`;
}