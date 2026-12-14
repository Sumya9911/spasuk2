import { renderTable } from "../layouts/tableLayout.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

export function renderSiteTable(sites) {
  const rows = sites.map((s) => ({
    site_name: getLocalizedValue(s.site_name),
    category: getLocalizedValue(s.category),
    province: getLocalizedValue(s.province),
    year: s.year ?? "-",
    elevation_m: s.elevation_m,
    unesco: s.unesco,
  }));

  return renderTable({
    title: t("search.title"),
    columns: [
      { key: "site_name", label: t("table.siteName") },
      { key: "category", label: t("table.category") },
      { key: "province", label: t("table.province") },
      { key: "year", label: t("table.year") },
      { key: "elevation_m", label: t("table.elevation") },
      {
        key: "unesco",
        label: t("table.unesco"),
        render: (row) => (row.unesco ? `<span class="tag is-success">UNESCO</span>` : "-"),
      },
    ],
    rows,
    emptyMessage: t("notification.noMatchFound"),
  });
}