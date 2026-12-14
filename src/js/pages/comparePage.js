import { getSites } from "../services/siteService.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderTable } from "../layouts/tableLayout.js";
import { escapeHtml } from "../fn/format.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

function selectHtml(id, label, sites) {
  const opts = sites
    .map((s) => `<option value="${escapeHtml(s.site_code)}">${escapeHtml(getLocalizedValue(s.site_name))}</option>`)
    .join("");

  return `
    <div class="column">
      <label class="label">${label}</label>
      <div class="select is-fullwidth"><select id="${id}"><option value="">${t("compare.choose")}</option>${opts}</select></div>
    </div>`;
}

function buildTable(a, b) {
  const yes = (s) => (s.unesco ? t("table.yes") : t("table.no"));
  const age = (s) => (s.year ? new Date().getFullYear() - s.year : "-");

  const rows = [
    { prop: t("table.category"), a: getLocalizedValue(a.category), b: getLocalizedValue(b.category) },
    { prop: t("table.province"), a: getLocalizedValue(a.province), b: getLocalizedValue(b.province) },
    { prop: t("table.year"), a: a.year ?? "-", b: b.year ?? "-" },
    { prop: t("compare.age"), a: age(a), b: age(b) },
    { prop: t("table.elevation"), a: a.elevation_m, b: b.elevation_m },
    { prop: t("compare.elevationDiff"), a: Math.abs(a.elevation_m - b.elevation_m), b: "" },
    { prop: t("table.unesco"), a: yes(a), b: yes(b) },
  ];

  return renderTable({
    columns: [
      { key: "prop", label: t("compare.property") },
      { key: "a", label: getLocalizedValue(a.site_name) },
      { key: "b", label: getLocalizedValue(b.site_name) },
    ],
    rows,
  });
}

export async function renderComparePage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.loadingData")) });

  try {
    const sites = await getSites();

    app.innerHTML = renderPageLayout({
      id: "compare",
      title: t("compare.title"),
      content: `
        <div class="columns">
          ${selectHtml("siteA", t("compare.first"), sites)}
          ${selectHtml("siteB", t("compare.second"), sites)}
        </div>
        <div id="compareResult">${renderNotification(t("compare.hint"), "info")}</div>`,
    });

    const update = () => {
      const a = sites.find((s) => s.site_code === document.getElementById("siteA").value);
      const b = sites.find((s) => s.site_code === document.getElementById("siteB").value);
      document.getElementById("compareResult").innerHTML =
        a && b ? buildTable(a, b) : renderNotification(t("compare.hint"), "info");
    };

    document.getElementById("siteA").addEventListener("change", update);
    document.getElementById("siteB").addEventListener("change", update);
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.failedToLoadData"), "danger") });
    console.error(error);
  }
}