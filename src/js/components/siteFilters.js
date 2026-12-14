import { escapeHtml, floatLabel } from "../fn/format.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

function unique(sites, key) {
  const map = new Map();
  sites.forEach((s) => map.set(s[key].en, getLocalizedValue(s[key])));
  return [...map.entries()];
}

function options(list) {
  return list.map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join("");
}

export function renderSiteFilters(sites) {
  return `
    <p class="menu-label app-menu-label">🔍︎ ${t("sidebar.searchByName")}:</p>
    <div class="form-control">
  <input type="text" id="searchTxt" required />
  <label>${floatLabel(t("sidebar.name"))}</label>
</div>

    <p class="menu-label app-menu-label">${t("sidebar.category")}:</p>
    <div class="field"><div class="select is-fullwidth">
      <select id="catSel"><option value="">${t("sidebar.all")}</option>${options(unique(sites, "category"))}</select>
    </div></div>

    <p class="menu-label app-menu-label">${t("sidebar.province")}:</p>
    <div class="field"><div class="select is-fullwidth">
      <select id="provSel"><option value="">${t("sidebar.all")}</option>${options(unique(sites, "province"))}</select>
    </div></div>

    <label class="checkbox mb-4"><input type="checkbox" id="unescoChk" /> ${t("sidebar.unescoOnly")}</label>

    <div class="buttons">
      <button class="button is-primary" type="button" id="searchBtn">${t("sidebar.searchButton")}</button>
      <button class="button is-light" type="button" id="resetBtn">${t("sidebar.reset")}</button>
    </div>
  `;
}